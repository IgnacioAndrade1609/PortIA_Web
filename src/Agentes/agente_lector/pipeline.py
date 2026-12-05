"""Pipeline de extracción del Agente Lector (Fase 3 + 8 del checklist).

``documento`` → texto → BL (LLM + grounding) → ``DataExtractedEvent``.

Decisiones de esta implementación
---------------------------------
- **Texto nativo primero.** Un PDF con capa de texto se lee con ``pypdfium2`` (milisegundos y
  sin pérdidas). Docling solo entra cuando el PDF es escaneado o el archivo es una imagen.
  Se midió que Docling descarta el cuerpo del BL en una parte del corpus, así que no se usa
  como camino principal.
- **OCR de página completa** (``force_full_page_ocr=True``). Sin esto, Docling detecta la
  página como imagen y devuelve solo el encabezado: un fallo silencioso.
- **Nada de I/O bloqueante en el event loop**: descarga, conversión y normalización corren en
  ``asyncio.to_thread``.
- **Errores clasificados**: :class:`ErrorDocumento` distingue transitorio (red, 5xx) de
  permanente (404, archivo corrupto, formato no soportado) para que el consumidor decida si
  reintentar o mandar a la DLQ.
"""

from __future__ import annotations

import asyncio
import base64
import io
import logging
import os
import threading
import time
from functools import lru_cache
from pathlib import Path
from typing import Any

import requests

from agente_lector.extraction.llm_extractor import (
    LLMClient,
    OpenRouterClient,
    contar_campos_clave_con_valor,
    es_extraccion_vacia,
    extraer_bl_async,
)
from agente_lector.extraction.mapping import a_eventos
from agente_lector.extraction.preprocesor.image_cleaner import SUAVE, limpiar_bytes
from agente_lector.extraction.schemas import BillOfLadingExtraido, ReviewReason
from shared.events import DataExtractedEvent, ExtractionStatus

__all__ = ["ErrorDocumento", "extraer_documento", "texto_documento"]

logger = logging.getLogger("portia.agente_lector")

#: Extensiones tratadas como imagen (siempre necesitan OCR).
SUFIJOS_IMAGEN = frozenset({".png", ".jpg", ".jpeg", ".tif", ".tiff", ".bmp", ".webp"})

#: Formatos que el pipeline acepta.
SUFIJOS_SOPORTADOS = SUFIJOS_IMAGEN | {".pdf"}

#: Firmas de archivo (magic bytes) → extensión canónica.
#: La extensión del nombre miente; el contenido no. ``BM`` se valida además contra los
#: campos reservados en cero del header BMP, porque es una firma de dos bytes muy débil.
_FIRMAS: tuple[tuple[bytes, str], ...] = (
    (b"%PDF-", ".pdf"),
    (b"\x89PNG\r\n\x1a\n", ".png"),
    (b"\xff\xd8\xff", ".jpg"),
    (b"II*\x00", ".tiff"),
    (b"MM\x00*", ".tiff"),
)

#: Campos clave que deben tener al menos un valor para que el resultado sea utilizable.
#: Con 0, el BL no sirve para nada aguas abajo aunque el contrato "cumpla" (el modelo
#: puede declarar los 16 campos como ausentes y pasar el gate de cobertura).
MIN_CAMPOS_CLAVE_CON_VALOR = 1

MAX_FILE_MB = float(os.getenv("MAX_FILE_MB", "50"))
MAX_PAGES = int(os.getenv("MAX_PAGES", "50"))
TIMEOUT_DESCARGA = float(os.getenv("DOCUMENT_TIMEOUT", "120"))
TIMEOUT_DOCUMENTO = float(os.getenv("DOCUMENT_TIMEOUT", "120"))

#: Caracteres mínimos de texto nativo por página para confiar en el PDF digital.
UMBRAL_TEXTO_NATIVO = int(os.getenv("NATIVE_TEXT_THRESHOLD", "100"))

#: Por debajo de esta confianza media el resultado queda en revisión.
UMBRAL_CONFIANZA = float(os.getenv("CONFIDENCE_THRESHOLD", "0.7"))

#: Docling no garantiza uso concurrente del mismo convertidor.
_LOCK_CONVERTIDOR = threading.Lock()


class ErrorDocumento(RuntimeError):
    """Fallo al obtener o interpretar el documento.

    ``transitorio`` indica si conviene reintentar (red, almacenamiento caído) o si el
    documento es irrecuperable (no existe, corrupto, formato no soportado).
    """

    def __init__(self, mensaje: str, *, transitorio: bool) -> None:
        super().__init__(mensaje)
        self.transitorio = transitorio


# ---------------------------------------------------------------------------
# API pública
# ---------------------------------------------------------------------------
async def extraer_documento(
    *,
    url: str,
    shipment_id: int,
    document_id: int,
    document_type: str | None = None,
    cliente: LLMClient | None = None,
) -> list[DataExtractedEvent]:
    """Descarga/lee el documento, lo extrae y devuelve los eventos a publicar.

    Lanza :class:`ErrorDocumento` si el documento no se puede procesar y
    ``ErrorLLM`` si el proveedor falla tras agotar reintentos.
    """
    datos, nombre = await asyncio.to_thread(_leer_documento, url)
    texto = await asyncio.to_thread(texto_documento, datos, nombre)
    if not texto.strip():
        raise ErrorDocumento(
            "el documento no tiene texto extraíble (¿escaneo ilegible?)", transitorio=False
        )

    cliente_llm = cliente or OpenRouterClient()
    bl = await extraer_bl_async(texto, cliente_llm)  # type: ignore[arg-type]
    estado = _estado_extraccion(bl)

    eventos = a_eventos(
        bl,
        shipment_id=shipment_id,
        document_id=document_id,
        document_type=document_type,
        extraction_status=estado,
    )
    logger.info(
        "documento extraído: shipment_id=%s document_id=%s chars=%d eventos=%d estado=%s",
        shipment_id,
        document_id,
        len(texto),
        len(eventos),
        estado.value,
    )
    return eventos


def _tipo_por_contenido(datos: bytes) -> str | None:
    """Extensión deducida de los primeros bytes, o ``None`` si no se reconoce."""
    for firma, sufijo in _FIRMAS:
        if datos.startswith(firma):
            return sufijo
    if datos[:4] == b"RIFF" and datos[8:12] == b"WEBP":
        return ".webp"
    if datos[:2] == b"BM" and len(datos) > 14 and datos[6:10] == b"\x00\x00\x00\x00":
        return ".bmp"
    return None


def texto_documento(datos: bytes, nombre: str) -> str:
    """Texto/Markdown del documento (bloqueante: llamar desde ``to_thread``).

    El tipo se decide por el **contenido** (magic bytes); la extensión solo se usa cuando la
    firma no es reconocible. Con la extensión como única fuente, un PDF subido sin sufijo se
    rechazaba y una imagen renombrada a ``.pdf`` entraba por la rama equivocada.
    """
    sufijo = _tipo_por_contenido(datos) or Path(nombre).suffix.lower()
    if sufijo not in SUFIJOS_SOPORTADOS:
        raise ErrorDocumento(f"formato no soportado: {sufijo or '(sin extensión)'}", transitorio=False)

    # Docling recibe el nombre corregido: si el archivo decía ``.pdf`` pero es una imagen, el
    # nombre original lo haría fallar al inferir el formato.
    nombre_efectivo = f"{Path(nombre).stem or 'documento'}{sufijo}"

    if sufijo in SUFIJOS_IMAGEN:
        texto_vision = _transcribir_imagen_vision(datos, sufijo)
        if texto_vision:
            return texto_vision
        datos_limpios, _ = _limpiar_imagen_para_ocr(datos, sufijo)
        return _markdown_docling(datos_limpios, nombre_efectivo, usar_ocr=True, permitir_imagen=True)

    paginas, nativo = _texto_nativo_pdf(datos)
    if paginas > MAX_PAGES:
        raise ErrorDocumento(f"el PDF tiene {paginas} páginas (máximo {MAX_PAGES})", transitorio=False)
    if len(nativo) >= UMBRAL_TEXTO_NATIVO * max(1, paginas):
        return nativo
    logger.info("PDF sin texto nativo suficiente (%d chars); se usa Docling + OCR", len(nativo))
    return _markdown_docling(datos, nombre_efectivo, usar_ocr=True, permitir_imagen=False)


# ---------------------------------------------------------------------------
# Lectura del documento
# ---------------------------------------------------------------------------
def _leer_documento(url: str) -> tuple[bytes, str]:
    """Devuelve ``(bytes, nombre_archivo)`` desde una URL http(s) o una ruta local."""
    if url.startswith(("http://", "https://")):
        try:
            respuesta = requests.get(url, timeout=TIMEOUT_DESCARGA)
        except requests.RequestException as exc:
            raise ErrorDocumento(
                f"no se pudo descargar el documento ({type(exc).__name__})", transitorio=True
            ) from exc
        if respuesta.status_code >= 500:
            raise ErrorDocumento(
                f"almacenamiento no disponible ({respuesta.status_code})", transitorio=True
            )
        if respuesta.status_code >= 400:
            raise ErrorDocumento(
                f"documento no encontrado ({respuesta.status_code})", transitorio=False
            )
        datos = respuesta.content
        nombre = Path(url.split("?")[0]).name or "documento"
    else:
        ruta = Path(url[7:]) if url.startswith("file://") else Path(url)
        if not ruta.is_file():
            raise ErrorDocumento(f"no existe el archivo {ruta}", transitorio=False)
        datos = ruta.read_bytes()
        nombre = ruta.name

    if not datos:
        raise ErrorDocumento("el documento está vacío", transitorio=False)
    if len(datos) > MAX_FILE_MB * 1024 * 1024:
        raise ErrorDocumento(
            f"el documento supera {MAX_FILE_MB:g} MB", transitorio=False
        )
    return datos, nombre


# ---------------------------------------------------------------------------
# Texto nativo (PDF digital)
# ---------------------------------------------------------------------------
def _texto_nativo_pdf(datos: bytes) -> tuple[int, str]:
    """``(número_de_páginas, texto)`` usando pypdfium2. ``(0, "")`` si no se puede abrir."""
    try:
        import pypdfium2 as pdfium

        pdf = pdfium.PdfDocument(datos)
    except Exception as exc:  # noqa: BLE001 - pdfium lanza tipos variados
        logger.warning("no se pudo abrir el PDF: %s", type(exc).__name__)
        return 0, ""

    partes: list[str] = []
    try:
        for indice in range(len(pdf)):
            pagina = pdf.get_page(indice)
            partes.append(pagina.get_textpage().get_text_bounded())
            pagina.close()
    finally:
        pdf.close()
    return len(partes), "\n".join(partes)


# ---------------------------------------------------------------------------
# Preprocesado y OCR con Visión (imágenes) + respaldo Docling
# ---------------------------------------------------------------------------
_PROMPT_VISION_OCR = (
    "Eres un motor OCR de alta precisión para documentos marítimos (Bill of Lading). "
    "Transcribe literalmente TODO el texto visible en la imagen en formato Markdown limpio, "
    "conservando encabezados, nombres de naviera/emisor, códigos de puerto entre corchetes "
    "(como [CLIQQ], [CLARI], [ESVLC]), números de BL, folio, código de verificación, "
    "números de contenedor, sellos, pesos, bultos, fechas y observaciones/remarks. "
    "No resumas, no traduzcas y no inventes texto ilegible o censurado."
)

_MIME_POR_SUFIJO = {
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
    ".bmp": "image/bmp",
    ".tiff": "image/tiff",
    ".tif": "image/tiff",
}


def _limpiar_imagen_para_ocr(datos: bytes, sufijo: str) -> tuple[bytes, str]:
    """Aplica limpieza suave (enderezado, iluminación, sombras) sin romper tablas ni tests."""
    try:
        resultado = limpiar_bytes(datos, SUAVE)
        return resultado.a_bytes(".png"), ".png"
    except Exception as exc:  # noqa: BLE001 - imagen sintética o formato no decodificable por OpenCV
        logger.debug("limpieza de imagen omitida (%s); se usan bytes originales", type(exc).__name__)
        return datos, sufijo


def _transcribir_imagen_vision(datos: bytes, sufijo: str) -> str | None:
    """Transcribe una imagen BL usando el modelo multimodal configurado (OpenRouter).

    Evita timeouts de 120s y picos de CPU/RAM de EasyOCR+TableFormer en CPU, manteniendo
    intacto el flujo posterior de extracción estructurada y grounding sobre el texto literal.
    Devuelve ``None`` si no hay API key o si falla, para caer al respaldo de Docling.
    """
    if os.getenv("VISION_OCR_ENABLED", "true").strip().lower() in {"0", "false", "no", "off"}:
        return None

    api_key = (
        os.getenv("LLM_API_KEY")
        or os.getenv("OPENROUTER_API_KEY")
        or os.getenv("API_KEY")
        or ""
    ).strip()
    if not api_key:
        return None

    base_url = os.getenv("LLM_BASE_URL", "https://openrouter.ai/api/v1").rstrip("/")
    modelo_principal = os.getenv("VISION_OCR_MODEL") or os.getenv("LLM_MODEL", "openai/gpt-4o-mini")
    respaldos = [
        m.strip()
        for m in os.getenv("LLM_MODEL_FALLBACK", "").split(",")
        if m.strip() and m.strip() != modelo_principal
    ]
    modelos = [modelo_principal, *respaldos]
    timeout = float(os.getenv("LLM_TIMEOUT", "120"))
    intentos = max(1, int(os.getenv("LLM_MAX_RETRIES", "3")))
    mime = _MIME_POR_SUFIJO.get(sufijo.lower(), "image/png")
    b64 = base64.b64encode(datos).decode("ascii")

    headers = {
        "Authorization": f"Bearer {api_key}",
        "Content-Type": "application/json",
    }

    for modelo in modelos:
        payload = {
            "model": modelo,
            "temperature": 0,
            "max_tokens": 2048,
            "reasoning": {"enabled": False},
            "messages": [
                {"role": "system", "content": _PROMPT_VISION_OCR},
                {
                    "role": "user",
                    "content": [
                        {"type": "text", "text": "Transcribe literalmente todo el texto de este Bill of Lading:"},
                        {"type": "image_url", "image_url": {"url": f"data:{mime};base64,{b64}", "detail": "high"}},
                    ],
                },
            ],
        }
        for intento in range(intentos):
            try:
                resp = requests.post(f"{base_url}/chat/completions", json=payload, headers=headers, timeout=timeout)
                if resp.status_code != 200:
                    cuerpo_error = (resp.text or "")[:300]
                    es_in_flight = resp.status_code == 402 and "in_flight_budget_exhausted" in cuerpo_error
                    es_transitorio = resp.status_code in (408, 409, 425, 429) or resp.status_code >= 500 or es_in_flight
                    if es_transitorio and intento + 1 < intentos:
                        retry_after = resp.headers.get("Retry-After")
                        try:
                            espera = max(2.0, min(float(retry_after), 10.0)) if retry_after else float(2 * (intento + 1))
                        except ValueError:
                            espera = float(2 * (intento + 1))
                        logger.warning(
                            "Vision OCR devolvió HTTP %d (modelo=%s); reintento %d/%d en %.1fs",
                            resp.status_code,
                            modelo,
                            intento + 2,
                            intentos,
                            espera,
                        )
                        time.sleep(espera)
                        continue
                    logger.warning("Vision OCR devolvió HTTP %d (modelo=%s)", resp.status_code, modelo)
                    break

                contenido = (
                    resp.json()
                    .get("choices", [{}])[0]
                    .get("message", {})
                    .get("content", "")
                    or ""
                ).strip()
                if len(contenido) < 20:
                    logger.warning(
                        "Vision OCR devolvió texto insuficiente (%d chars, modelo=%s)",
                        len(contenido),
                        modelo,
                    )
                    break
                logger.info("Vision OCR completado: modelo=%s chars=%d", modelo, len(contenido))
                return contenido
            except Exception as exc:  # noqa: BLE001 - cualquier fallo cae al respaldo local
                logger.warning("Vision OCR falló (%s, modelo=%s)", type(exc).__name__, modelo)
                break

    logger.warning("Vision OCR no disponible tras intentar %s; se usa respaldo Docling", modelos)
    return None


def _markdown_docling(
    datos: bytes, nombre: str, *, usar_ocr: bool, permitir_imagen: bool
) -> str:
    from docling.datamodel.base_models import DocumentStream

    convertidor = _convertidor(usar_ocr, permitir_imagen)
    flujo = DocumentStream(name=nombre, stream=io.BytesIO(datos))
    # Un ``DocumentConverter`` comparte estado interno: se serializa el uso entre los
    # hilos del executor para que los mensajes concurrentes no lo corrompan.
    with _LOCK_CONVERTIDOR:
        resultado = convertidor.convert(flujo)
    return resultado.document.export_to_markdown()


@lru_cache(maxsize=4)
def _convertidor(usar_ocr: bool, permitir_imagen: bool) -> Any:
    """``DocumentConverter`` reutilizado por proceso (cargar los modelos es caro)."""
    from docling.datamodel.base_models import InputFormat
    from docling.datamodel.pipeline_options import (
        EasyOcrOptions,
        PdfPipelineOptions,
        TableFormerMode,
    )
    from docling.document_converter import DocumentConverter, PdfFormatOption

    opciones = PdfPipelineOptions()
    opciones.do_ocr = usar_ocr
    opciones.do_table_structure = True
    opciones.table_structure_options.mode = TableFormerMode.FAST
    opciones.table_structure_options.do_cell_matching = True
    opciones.do_picture_description = False
    opciones.generate_page_images = False
    opciones.enable_remote_services = False
    opciones.document_timeout = TIMEOUT_DOCUMENTO
    if usar_ocr:
        opciones.ocr_options = EasyOcrOptions(
            lang=_idiomas_ocr(),
            force_full_page_ocr=True,  # sin esto las imágenes devuelven solo el encabezado
        )

    formatos: dict[Any, Any] = {InputFormat.PDF: PdfFormatOption(pipeline_options=opciones)}
    permitidos = [InputFormat.PDF]
    if permitir_imagen:
        try:
            from docling.document_converter import ImageFormatOption

            formatos[InputFormat.IMAGE] = ImageFormatOption(pipeline_options=opciones)
            permitidos.append(InputFormat.IMAGE)
        except ImportError:  # pragma: no cover - depende de la versión de docling
            logger.warning("esta versión de docling no expone ImageFormatOption")

    return DocumentConverter(format_options=formatos, allowed_formats=permitidos)


def _idiomas_ocr() -> list[str]:
    crudo = os.getenv("OCR_LANG", "es,en")
    return [codigo.strip() for codigo in crudo.split(",") if codigo.strip()] or ["es", "en"]


# ---------------------------------------------------------------------------
# Estado del resultado
# ---------------------------------------------------------------------------
def _estado_extraccion(bl: BillOfLadingExtraido) -> ExtractionStatus:
    """Gate mínimo: sin datos no se publica como OK, y un dato alucinado va a revisión.

    ``MISSING_REQUIRED_FIELD`` lo agrega ``llm_extractor._extraer_con_contrato`` cuando, tras
    el reintento dirigido, algún campo clave quedó sin valor citado ni declaración de ausencia.
    """
    if es_extraccion_vacia(bl):
        return ExtractionStatus.ERROR
    if contar_campos_clave_con_valor(bl) < MIN_CAMPOS_CLAVE_CON_VALOR:
        # Hay texto suelto pero ningún campo clave: el contrato puede "cumplir" (el modelo
        # declaró todo como ausente) y aun así el resultado no sirve para el Core.
        logger.warning(
            "extracción sin campos clave: %s declarados ausentes",
            ", ".join(bl.campos_no_encontrados) or "(sin declarar)",
        )
        return ExtractionStatus.NEEDS_REVIEW
    if ReviewReason.GROUNDING_FAILED in bl.review_reasons:
        return ExtractionStatus.NEEDS_REVIEW
    if ReviewReason.MISSING_REQUIRED_FIELD in bl.review_reasons:
        return ExtractionStatus.NEEDS_REVIEW
    if _confianza_media(bl) < UMBRAL_CONFIANZA:
        return ExtractionStatus.NEEDS_REVIEW
    return ExtractionStatus.OK


def _confianza_media(bl: BillOfLadingExtraido) -> float:
    valores: list[float] = []
    _recolectar_confianzas(bl.model_dump(mode="python"), valores)
    if not valores:
        return 0.0
    return sum(valores) / len(valores)


def _recolectar_confianzas(dato: Any, acumulador: list[float]) -> None:
    if isinstance(dato, dict):
        if set(dato) == {"value", "confidence", "evidence"}:
            if dato.get("value"):
                acumulador.append(float(dato["confidence"]))
            return
        for valor in dato.values():
            _recolectar_confianzas(valor, acumulador)
    elif isinstance(dato, list):
        for elemento in dato:
            _recolectar_confianzas(elemento, acumulador)
