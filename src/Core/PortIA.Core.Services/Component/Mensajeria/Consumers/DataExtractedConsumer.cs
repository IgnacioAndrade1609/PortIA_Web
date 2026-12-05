using System.Globalization;
using System.Text;
using System.Text.Json;
using System.Text.RegularExpressions;
using MassTransit;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using PortIA.Core.Infrastructure.Data.Entities;
using PortIA.Core.Infrastructure.Data.UnitOfWork;
using PortIA.Core.Services.Common;
using PortIA.Core.Services.Component.Mensajeria.Events;
using PortIA.Core.Services.Component.Mensajeria.Publishers.Interfaces;
using PortIA.Core.Services.Component.Shipments.DTOs;

namespace PortIA.Core.Services.Component.Mensajeria.Consumers;

public class DataExtractedConsumer(
    IUnitOfWork unitOfWork,
    IInspectContainerPublisher inspectContainerPublisher,
    ILogger<DataExtractedConsumer> logger) : IConsumer<DataExtracted>
{
    private const string EstadoPendienteRevision = "PENDIENTE_REVISION";
    private const string EstadoCompleto = "COMPLETO";

    private static readonly string[] PrefijosPuerto = ["Puerto del ", "Puerto de ", "Puerto "];
    private static readonly SemaphoreSlim NavieraLock = new(1, 1);

    public async Task Consume(ConsumeContext<DataExtracted> context)
    {
        var evento = context.Message;
        logger.LogInformation("DataExtracted recibido: shipment_id={ShipmentId}, container_number={ContainerNumber}, confidence={Confidence}",
            evento.ShipmentId, evento.ContainerNumber, evento.Confidence);

        var documento = await unitOfWork.Documentos.GetByIdAsync(evento.DocumentId, context.CancellationToken);
        if (documento is null)
        {
            logger.LogWarning("DataExtracted descartado: documento {DocumentId} no existe", evento.DocumentId);
            return;
        }

        documento.Confidence = (float)evento.Confidence;
        documento.DatosExtraidosRaw = JsonSerializer.Serialize(new ExtractedDataSnapshot(
            evento.ContainerNumber,
            evento.BlNumber,
            evento.ShippingLine,
            evento.PortOfDestination,
            evento.Eta,
            evento.DemurrageFreeDays,
            evento.DetentionFreeDays,
            evento.ForwarderName));

        if (evento.Confidence < DocumentExtractionConstants.LowConfidenceThreshold)
        {
            documento.EstadoExtraccion = EstadoPendienteRevision;
            await unitOfWork.SaveChangesAsync(context.CancellationToken);

            logger.LogInformation(
                "Documento {DocumentId} queda pendiente de revisión manual (confianza {Confidence} bajo el umbral), no se crea el contenedor automáticamente",
                documento.Id, evento.Confidence);
            return;
        }

        documento.EstadoExtraccion = EstadoCompleto;

        var terminales = await unitOfWork.Terminales.Query().ToListAsync(context.CancellationToken);
        var idTerminalLlegada = ResolveTerminalId(evento.PortOfDestination, terminales, "PuertoDestino");
        var puertoOrigen = ExtraerValorRaw(evento.ExtractedDataRaw, "port_of_loading");
        var idTerminalOrigen = ResolveTerminalId(puertoOrigen, terminales, "PuertoOrigen");
        var idNaviera = await ResolveOrCreateNavieraIdAsync(evento.ShippingLine, context.CancellationToken);

        var idAnalista = await unitOfWork.CargasDocumentos.Query()
            .Where(c => c.Id == evento.ShipmentId)
            .Select(c => (int?)c.UserId)
            .FirstOrDefaultAsync(context.CancellationToken);

        var container = new Container
        {
            IdCargaDocumentos = evento.ShipmentId,
            NumeroContainer = evento.ContainerNumber,
            IdNaviera = idNaviera,
            PuertoDestino = evento.PortOfDestination,
            NumeroBl = evento.BlNumber,
            NombreForwarder = evento.ForwarderName,
            FechaLlegadaEstimada = evento.Eta,
            DiasLibresDemurrage = evento.DemurrageFreeDays ?? 0,
            DiasLibresDetention = evento.DetentionFreeDays ?? 0,
            IdTerminalOrigen = idTerminalOrigen,
            IdTerminalLlegada = idTerminalLlegada,
            AsignadoA = idAnalista,
        };

        await unitOfWork.Containers.AddAsync(container, context.CancellationToken);
        await unitOfWork.SaveChangesAsync(context.CancellationToken);

        await unitOfWork.Hitos.AddAsync(new Hito
        {
            IdContainer = container.Id,
            Descripcion = $"Datos extraídos por IA (confianza {evento.Confidence:0.00}, estado {evento.ExtractionStatus})",
            Origen = "IA",
            CreadoPor = null,
            FechaOcurrencia = DateTimeOffset.UtcNow,
        }, context.CancellationToken);
        await unitOfWork.SaveChangesAsync(context.CancellationToken);

        var inspectionResult = await inspectContainerPublisher.PublishAsync(container.Id, context.CancellationToken);
        if (!inspectionResult.IsSuccess)
        {
            logger.LogInformation("No se disparó InspectContainer para container_id={ContainerId}: {Error}",
                container.Id, inspectionResult.Error);
        }
    }

    private async Task<int?> ResolveOrCreateNavieraIdAsync(string? shippingLine, CancellationToken ct)
    {
        if (string.IsNullOrWhiteSpace(shippingLine))
        {
            return null;
        }

        var query = unitOfWork.Navieras?.Query();
        if (query is null)
        {
            return null;
        }

        await NavieraLock.WaitAsync(ct);
        try
        {
            var nombreLimpio = shippingLine.Trim();
            var normalizado = NormalizarTexto(nombreLimpio);
            var navieras = await query.ToListAsync(ct);

            var existente = navieras.FirstOrDefault(n =>
                NormalizarTexto(n.NombreNaviera) == normalizado ||
                (!string.IsNullOrWhiteSpace(n.CodigoNaviera) && NormalizarTexto(n.CodigoNaviera) == normalizado));

            existente ??= navieras.FirstOrDefault(n =>
                NormalizarTexto(n.NombreNaviera).Contains(normalizado, StringComparison.Ordinal) ||
                normalizado.Contains(NormalizarTexto(n.NombreNaviera), StringComparison.Ordinal));

            if (existente is not null)
            {
                return existente.Id;
            }

            var nueva = new Naviera
            {
                NombreNaviera = nombreLimpio,
                Vigente = true,
            };
            await unitOfWork.Navieras!.AddAsync(nueva, ct);
            await unitOfWork.SaveChangesAsync(ct);

            logger.LogInformation("Naviera '{Naviera}' registrada automáticamente desde extracción IA (id={NavieraId})",
                nueva.NombreNaviera, nueva.Id);

            return nueva.Id;
        }
        finally
        {
            NavieraLock.Release();
        }
    }

    private int? ResolveTerminalId(string? puerto, List<Terminal> terminales, string etiqueta)
    {
        if (string.IsNullOrWhiteSpace(puerto))
        {
            logger.LogInformation("DataExtracted sin {Etiqueta}, no se puede inferir terminal", etiqueta);
            return null;
        }

        var ciudad = puerto.Trim();
        foreach (var prefijo in PrefijosPuerto)
        {
            if (ciudad.StartsWith(prefijo, StringComparison.OrdinalIgnoreCase))
            {
                ciudad = ciudad[prefijo.Length..];
                break;
            }
        }
        // Quita códigos entre corchetes estén al inicio ("[CLIQQ] - IQUIQUE, Chile") o al final ("Valparaíso [CLVAP]").
        ciudad = Regex.Replace(ciudad, @"\[[^\]]*\]", " ").Trim(' ', '-', '·', '•', '|');
        // Algunos BL traen "Arica, Chile" o "San Antonio (Chile)"; basta con la ciudad.
        ciudad = ciudad.Split([',', '(', '·', '•', '|'])[0].Trim(' ', '-');
        var ciudadNorm = NormalizarTexto(ciudad);

        if (string.IsNullOrWhiteSpace(ciudadNorm))
        {
            return null;
        }

        var candidatos = terminales
            .Where(t => NormalizarTexto(t.NombreTerminal).Contains(ciudadNorm, StringComparison.Ordinal) ||
                        (!string.IsNullOrWhiteSpace(t.CodigoTerminal) && NormalizarTexto(t.CodigoTerminal) == ciudadNorm))
            .ToList();

        if (candidatos.Count == 0)
        {
            logger.LogWarning("No se encontró terminal para {Etiqueta}='{Puerto}' (ciudad='{Ciudad}')", etiqueta, puerto, ciudad);
            return null;
        }

        if (candidatos.Count > 1)
        {
            logger.LogWarning(
                "{Etiqueta}='{Puerto}' coincide con {Count} terminales ({Codigos}); se usa el primero como heurística provisional",
                etiqueta, puerto, candidatos.Count, string.Join(",", candidatos.Select(c => c.CodigoTerminal)));
        }

        return candidatos[0].Id;
    }

    private static string? ExtraerValorRaw(Dictionary<string, object>? raw, string clave)
    {
        if (raw is null || !raw.TryGetValue(clave, out var valor) || valor is null)
        {
            return null;
        }

        if (valor is string s)
        {
            return string.IsNullOrWhiteSpace(s) ? null : s.Trim();
        }

        if (valor is JsonElement el)
        {
            if (el.ValueKind == JsonValueKind.String)
            {
                var str = el.GetString();
                return string.IsNullOrWhiteSpace(str) ? null : str.Trim();
            }
            if (el.ValueKind == JsonValueKind.Object && el.TryGetProperty("value", out var prop) && prop.ValueKind == JsonValueKind.String)
            {
                var str = prop.GetString();
                return string.IsNullOrWhiteSpace(str) ? null : str.Trim();
            }
        }

        if (valor is IDictionary<string, object> dict && dict.TryGetValue("value", out var inner) && inner is string innerStr)
        {
            return string.IsNullOrWhiteSpace(innerStr) ? null : innerStr.Trim();
        }

        return null;
    }

    private static string NormalizarTexto(string texto)
    {
        var descompuesto = texto.Normalize(NormalizationForm.FormD);
        var sb = new StringBuilder(descompuesto.Length);
        foreach (var ch in descompuesto)
        {
            if (CharUnicodeInfo.GetUnicodeCategory(ch) != UnicodeCategory.NonSpacingMark)
            {
                sb.Append(char.ToLowerInvariant(ch));
            }
        }
        return sb.ToString().Normalize(NormalizationForm.FormC).Trim();
    }
}
