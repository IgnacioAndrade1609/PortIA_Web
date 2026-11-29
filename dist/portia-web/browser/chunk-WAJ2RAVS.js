import{a as Z,c as gt,e as K,f as Y,g as J,h as W}from"./chunk-YX2ZOQYF.js";import{a as ee,b as ft}from"./chunk-IUTNUQUL.js";import{a as pt,b as ut}from"./chunk-GE4SI6EE.js";import{b as et,c as tt,d as nt,e as it,f as at,g as rt,h as ot,i as st,j as lt,k as dt,l as mt,m as ct}from"./chunk-DUQCW7IP.js";import{c as Xe}from"./chunk-DA2RNWLA.js";import{a as Q}from"./chunk-IHISCTUS.js";import"./chunk-ICPK3AJM.js";import"./chunk-3DNA44RB.js";import{a as Qe}from"./chunk-FPQPLOUS.js";import{a as Je,b as We}from"./chunk-Q366FHSI.js";import"./chunk-UF7TA4AN.js";import"./chunk-MORLLCER.js";import"./chunk-SXTOOIUZ.js";import{b as Ze,c as Ke}from"./chunk-KOPL2D46.js";import{s as qe,y as He,z as Ge}from"./chunk-K72AW25I.js";import"./chunk-2RSXGB52.js";import"./chunk-YESKPGAC.js";import{a as L,b as P}from"./chunk-GRWFTTTG.js";import{a as Ye,b as w,c as B}from"./chunk-MX6HGW3E.js";import{d as ze}from"./chunk-KUFUBEMO.js";import{c as Ue}from"./chunk-J7A45Z7A.js";import{C as $e,D as je,e as Fe,l as ve,m as Ve}from"./chunk-OU4S7T5N.js";import{$ as _,$b as k,Ab as a,B as De,Bb as r,Bc as Ae,C as ge,Cb as x,D as ye,Db as j,Eb as q,Fb as F,Fc as be,Gb as R,Hb as N,Jb as E,Nb as p,Pb as m,S as Se,Sa as l,W as Te,X as Me,Z as Oe,Zb as H,_ as Re,_a as we,_b as fe,ac as I,bc as o,cc as c,dc as Pe,ea as g,ec as G,fa as f,fb as y,gb as Be,k as Ce,l as O,lb as M,ma as Ne,na as ke,oc as V,p as xe,pc as U,q as ue,ra as u,tb as $,u as Ee,ub as b,vb as v,vc as _e,wb as Le,xb as S,ya as Ie,yb as T,zb as h}from"./chunk-4A6OWH22.js";import"./chunk-CXQG75JR.js";function Ft(i,n){i&1&&F(0,"div",2)}var Vt=new Oe("MAT_PROGRESS_BAR_DEFAULT_OPTIONS");var ne=(()=>{class i{_elementRef=_(Ie);_ngZone=_(ke);_changeDetectorRef=_(Ae);_renderer=_(we);_cleanupTransitionEnd;constructor(){let e=ze(),t=_(Vt,{optional:!0});this._isNoopAnimation=e==="di-disabled",e==="reduced-motion"&&this._elementRef.nativeElement.classList.add("mat-progress-bar-reduced-motion"),t&&(t.color&&(this.color=this._defaultColor=t.color),this.mode=t.mode||this.mode)}_isNoopAnimation;get color(){return this._color||this._defaultColor}set color(e){this._color=e}_color;_defaultColor="primary";get value(){return this._value}set value(e){this._value=_t(e||0),this._changeDetectorRef.markForCheck()}_value=0;get bufferValue(){return this._bufferValue||0}set bufferValue(e){this._bufferValue=_t(e||0),this._changeDetectorRef.markForCheck()}_bufferValue=0;animationEnd=new Ne;get mode(){return this._mode}set mode(e){this._mode=e,this._changeDetectorRef.markForCheck()}_mode="determinate";ngAfterViewInit(){this._ngZone.runOutsideAngular(()=>{this._cleanupTransitionEnd=this._renderer.listen(this._elementRef.nativeElement,"transitionend",this._transitionendHandler)})}ngOnDestroy(){this._cleanupTransitionEnd?.()}_getPrimaryBarTransform(){return`scaleX(${this._isIndeterminate()?1:this.value/100})`}_getBufferBarFlexBasis(){return`${this.mode==="buffer"?this.bufferValue:100}%`}_isIndeterminate(){return this.mode==="indeterminate"||this.mode==="query"}_transitionendHandler=e=>{this.animationEnd.observers.length===0||!e.target||!e.target.classList.contains("mdc-linear-progress__primary-bar")||(this.mode==="determinate"||this.mode==="buffer")&&this._ngZone.run(()=>this.animationEnd.next({value:this.value}))};static \u0275fac=function(t){return new(t||i)};static \u0275cmp=y({type:i,selectors:[["mat-progress-bar"]],hostAttrs:["role","progressbar","aria-valuemin","0","aria-valuemax","100","tabindex","-1",1,"mat-mdc-progress-bar","mdc-linear-progress"],hostVars:10,hostBindings:function(t,s){t&2&&($("aria-valuenow",s._isIndeterminate()?null:s.value)("mode",s.mode),I("mat-"+s.color),k("_mat-animation-noopable",s._isNoopAnimation)("mdc-linear-progress--animation-ready",!s._isNoopAnimation)("mdc-linear-progress--indeterminate",s._isIndeterminate()))},inputs:{color:"color",value:[2,"value","value",be],bufferValue:[2,"bufferValue","bufferValue",be],mode:"mode"},outputs:{animationEnd:"animationEnd"},exportAs:["matProgressBar"],decls:7,vars:5,consts:[["aria-hidden","true",1,"mdc-linear-progress__buffer"],[1,"mdc-linear-progress__buffer-bar"],[1,"mdc-linear-progress__buffer-dots"],["aria-hidden","true",1,"mdc-linear-progress__bar","mdc-linear-progress__primary-bar"],[1,"mdc-linear-progress__bar-inner"],["aria-hidden","true",1,"mdc-linear-progress__bar","mdc-linear-progress__secondary-bar"]],template:function(t,s){t&1&&(j(0,"div",0),F(1,"div",1),b(2,Ft,1,0,"div",2),q(),j(3,"div",3),F(4,"span",4),q(),j(5,"div",5),F(6,"span",4),q()),t&2&&(l(),fe("flex-basis",s._getBufferBarFlexBasis()),l(),v(s.mode==="buffer"?2:-1),l(),fe("transform",s._getPrimaryBarTransform()))},styles:[`.mat-mdc-progress-bar {
  --mat-progress-bar-animation-multiplier: 1;
  display: block;
  text-align: start;
}
.mat-mdc-progress-bar[mode=query] {
  transform: scaleX(-1);
}
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__buffer-dots,
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__primary-bar,
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__secondary-bar,
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__bar-inner.mdc-linear-progress__bar-inner {
  animation: none;
}
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__primary-bar,
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__buffer-bar {
  transition: transform 1ms;
}

.mat-progress-bar-reduced-motion {
  --mat-progress-bar-animation-multiplier: 2;
}

.mdc-linear-progress {
  position: relative;
  width: 100%;
  transform: translateZ(0);
  outline: 1px solid transparent;
  overflow-x: hidden;
  transition: opacity 250ms 0ms cubic-bezier(0.4, 0, 0.6, 1);
  height: max(var(--mat-progress-bar-track-height, 4px), var(--mat-progress-bar-active-indicator-height, 4px));
}
@media (forced-colors: active) {
  .mdc-linear-progress {
    outline-color: CanvasText;
  }
}

.mdc-linear-progress__bar {
  position: absolute;
  top: 0;
  bottom: 0;
  margin: auto 0;
  width: 100%;
  animation: none;
  transform-origin: top left;
  transition: transform 250ms 0ms cubic-bezier(0.4, 0, 0.6, 1);
  height: var(--mat-progress-bar-active-indicator-height, 4px);
}
.mdc-linear-progress--indeterminate .mdc-linear-progress__bar {
  transition: none;
}
[dir=rtl] .mdc-linear-progress__bar {
  right: 0;
  transform-origin: center right;
}

.mdc-linear-progress__bar-inner {
  display: inline-block;
  position: absolute;
  width: 100%;
  animation: none;
  border-top-style: solid;
  border-color: var(--mat-progress-bar-active-indicator-color, var(--mat-sys-primary));
  border-top-width: var(--mat-progress-bar-active-indicator-height, 4px);
}

.mdc-linear-progress__buffer {
  display: flex;
  position: absolute;
  top: 0;
  bottom: 0;
  margin: auto 0;
  width: 100%;
  overflow: hidden;
  height: var(--mat-progress-bar-track-height, 4px);
  border-radius: var(--mat-progress-bar-track-shape, var(--mat-sys-corner-none));
}

.mdc-linear-progress__buffer-dots {
  background-image: radial-gradient(circle, var(--mat-progress-bar-track-color, var(--mat-sys-surface-variant)) calc(var(--mat-progress-bar-track-height, 4px) / 2), transparent 0);
  background-repeat: repeat-x;
  background-size: calc(calc(var(--mat-progress-bar-track-height, 4px) / 2) * 5);
  background-position: left;
  flex: auto;
  transform: rotate(180deg);
  animation: mdc-linear-progress-buffering calc(250ms * var(--mat-progress-bar-animation-multiplier)) infinite linear;
}
@media (forced-colors: active) {
  .mdc-linear-progress__buffer-dots {
    background-color: ButtonBorder;
  }
}
[dir=rtl] .mdc-linear-progress__buffer-dots {
  animation: mdc-linear-progress-buffering-reverse calc(250ms * var(--mat-progress-bar-animation-multiplier)) infinite linear;
  transform: rotate(0);
}

.mdc-linear-progress__buffer-bar {
  flex: 0 1 100%;
  transition: flex-basis 250ms 0ms cubic-bezier(0.4, 0, 0.6, 1);
  background-color: var(--mat-progress-bar-track-color, var(--mat-sys-surface-variant));
}

.mdc-linear-progress__primary-bar {
  transform: scaleX(0);
}
.mdc-linear-progress--indeterminate .mdc-linear-progress__primary-bar {
  left: -145.166611%;
}
.mdc-linear-progress--indeterminate.mdc-linear-progress--animation-ready .mdc-linear-progress__primary-bar {
  animation: mdc-linear-progress-primary-indeterminate-translate calc(2s * var(--mat-progress-bar-animation-multiplier)) infinite linear;
}
.mdc-linear-progress--indeterminate.mdc-linear-progress--animation-ready .mdc-linear-progress__primary-bar > .mdc-linear-progress__bar-inner {
  animation: mdc-linear-progress-primary-indeterminate-scale calc(2s * var(--mat-progress-bar-animation-multiplier)) infinite linear;
}
[dir=rtl] .mdc-linear-progress.mdc-linear-progress--animation-ready .mdc-linear-progress__primary-bar {
  animation-name: mdc-linear-progress-primary-indeterminate-translate-reverse;
}
[dir=rtl] .mdc-linear-progress.mdc-linear-progress--indeterminate .mdc-linear-progress__primary-bar {
  right: -145.166611%;
  left: auto;
}

.mdc-linear-progress__secondary-bar {
  display: none;
}
.mdc-linear-progress--indeterminate .mdc-linear-progress__secondary-bar {
  left: -54.888891%;
  display: block;
}
.mdc-linear-progress--indeterminate.mdc-linear-progress--animation-ready .mdc-linear-progress__secondary-bar {
  animation: mdc-linear-progress-secondary-indeterminate-translate calc(2s * var(--mat-progress-bar-animation-multiplier)) infinite linear;
}
.mdc-linear-progress--indeterminate.mdc-linear-progress--animation-ready .mdc-linear-progress__secondary-bar > .mdc-linear-progress__bar-inner {
  animation: mdc-linear-progress-secondary-indeterminate-scale calc(2s * var(--mat-progress-bar-animation-multiplier)) infinite linear;
}
[dir=rtl] .mdc-linear-progress.mdc-linear-progress--animation-ready .mdc-linear-progress__secondary-bar {
  animation-name: mdc-linear-progress-secondary-indeterminate-translate-reverse;
}
[dir=rtl] .mdc-linear-progress.mdc-linear-progress--indeterminate .mdc-linear-progress__secondary-bar {
  right: -54.888891%;
  left: auto;
}

@keyframes mdc-linear-progress-buffering {
  from {
    transform: rotate(180deg) translateX(calc(var(--mat-progress-bar-track-height, 4px) * -2.5));
  }
}
@keyframes mdc-linear-progress-primary-indeterminate-translate {
  0% {
    transform: translateX(0);
  }
  20% {
    animation-timing-function: cubic-bezier(0.5, 0, 0.701732, 0.495819);
    transform: translateX(0);
  }
  59.15% {
    animation-timing-function: cubic-bezier(0.302435, 0.381352, 0.55, 0.956352);
    transform: translateX(83.67142%);
  }
  100% {
    transform: translateX(200.611057%);
  }
}
@keyframes mdc-linear-progress-primary-indeterminate-scale {
  0% {
    transform: scaleX(0.08);
  }
  36.65% {
    animation-timing-function: cubic-bezier(0.334731, 0.12482, 0.785844, 1);
    transform: scaleX(0.08);
  }
  69.15% {
    animation-timing-function: cubic-bezier(0.06, 0.11, 0.6, 1);
    transform: scaleX(0.661479);
  }
  100% {
    transform: scaleX(0.08);
  }
}
@keyframes mdc-linear-progress-secondary-indeterminate-translate {
  0% {
    animation-timing-function: cubic-bezier(0.15, 0, 0.515058, 0.409685);
    transform: translateX(0);
  }
  25% {
    animation-timing-function: cubic-bezier(0.31033, 0.284058, 0.8, 0.733712);
    transform: translateX(37.651913%);
  }
  48.35% {
    animation-timing-function: cubic-bezier(0.4, 0.627035, 0.6, 0.902026);
    transform: translateX(84.386165%);
  }
  100% {
    transform: translateX(160.277782%);
  }
}
@keyframes mdc-linear-progress-secondary-indeterminate-scale {
  0% {
    animation-timing-function: cubic-bezier(0.205028, 0.057051, 0.57661, 0.453971);
    transform: scaleX(0.08);
  }
  19.15% {
    animation-timing-function: cubic-bezier(0.152313, 0.196432, 0.648374, 1.004315);
    transform: scaleX(0.457104);
  }
  44.15% {
    animation-timing-function: cubic-bezier(0.257759, -0.003163, 0.211762, 1.38179);
    transform: scaleX(0.72796);
  }
  100% {
    transform: scaleX(0.08);
  }
}
@keyframes mdc-linear-progress-primary-indeterminate-translate-reverse {
  0% {
    transform: translateX(0);
  }
  20% {
    animation-timing-function: cubic-bezier(0.5, 0, 0.701732, 0.495819);
    transform: translateX(0);
  }
  59.15% {
    animation-timing-function: cubic-bezier(0.302435, 0.381352, 0.55, 0.956352);
    transform: translateX(-83.67142%);
  }
  100% {
    transform: translateX(-200.611057%);
  }
}
@keyframes mdc-linear-progress-secondary-indeterminate-translate-reverse {
  0% {
    animation-timing-function: cubic-bezier(0.15, 0, 0.515058, 0.409685);
    transform: translateX(0);
  }
  25% {
    animation-timing-function: cubic-bezier(0.31033, 0.284058, 0.8, 0.733712);
    transform: translateX(-37.651913%);
  }
  48.35% {
    animation-timing-function: cubic-bezier(0.4, 0.627035, 0.6, 0.902026);
    transform: translateX(-84.386165%);
  }
  100% {
    transform: translateX(-160.277782%);
  }
}
@keyframes mdc-linear-progress-buffering-reverse {
  from {
    transform: translateX(-10px);
  }
}
`],encapsulation:2,changeDetection:0})}return i})();function _t(i,n=0,e=100){return Math.max(n,Math.min(e,i))}var ie=(()=>{class i{static \u0275fac=function(t){return new(t||i)};static \u0275mod=Be({type:i});static \u0275inj=Me({imports:[$e]})}return i})();var ae=class i{constructor(n){this.http=n}http;apiUrl=`${je.apiUrl}/shipments`;uploadFiles(n){let e=new FormData;for(let t of n)e.append("files",t);return this.http.post(this.apiUrl,e,{reportProgress:!0,observe:"events"})}static \u0275fac=function(e){return new(e||i)(Re(Ve))};static \u0275prov=Te({token:i,factory:i.\u0275fac,providedIn:"root"})};var zt=(i,n)=>n.fileName;function Xt(i,n){if(i&1){let e=E();a(0,"div",8),p("dragover",function(s){g(e);let d=m();return f(d.onDragOver(s))})("dragleave",function(){g(e);let s=m();return f(s.onDragLeave())})("drop",function(s){g(e);let d=m();return f(d.onDrop(s))}),a(1,"mat-icon"),o(2,"cloud_upload"),r(),a(3,"p"),o(4,"Arrastra aqu\xED uno o varios documentos en PDF, PNG o JPG, o selecciona los archivos"),r(),a(5,"input",9,0),p("change",function(s){g(e);let d=m();return f(d.onFileSelected(s))}),r(),a(7,"button",10),p("click",function(){g(e);let s=H(6);return f(s.click())}),o(8,"Seleccionar archivos"),r(),a(9,"p",11),o(10,"Formato PDF, PNG o JPG, m\xE1ximo 10 MB por archivo"),r()()}if(i&2){let e=m();k("dropzone--active",e.arrastrando())}}function $t(i,n){if(i&1&&(a(0,"p",3),o(1),r()),i&2){let e=m();l(),c(e.error())}}function jt(i,n){i&1&&o(0," Subiendo documentos\u2026 ")}function qt(i,n){i&1&&o(0," Extrayendo datos con IA (naviera, N\xB0 BL, llegada estimada, d\xEDas libres)\u2026 ")}function Ht(i,n){if(i&1&&(a(0,"div",4)(1,"p"),o(2),r(),x(3,"mat-progress-bar",12),a(4,"p",11),b(5,jt,1,0)(6,qt,1,0),r()()),i&2){let e=m();l(2),G("",e.nombresArchivos().length," archivo(s): ",e.nombresArchivos().join(", ")),l(),h("value",e.progreso()),l(2),v(e.estado()==="SUBIENDO"?5:6)}}function Gt(i,n){if(i&1&&(a(0,"tr")(1,"td"),o(2),r(),a(3,"td"),o(4),r(),a(5,"td",11),o(6),r()()),i&2){let e=n.$implicit;l(2),c(e.fileName),l(),I("status-"+e.status.toLowerCase()),l(),c(e.status),l(2),c(e.reason)}}function Zt(i,n){if(i&1&&(a(0,"div",5)(1,"mat-icon"),o(2,"check_circle"),r(),a(3,"p"),o(4,"Carga registrada. El procesamiento de cada documento contin\xFAa en segundo plano."),r(),a(5,"table",13),S(6,Gt,7,5,"tr",null,zt),r()()),i&2){let e=m();l(6),T(e.resultados())}}function Kt(i,n){if(i&1){let e=E();a(0,"button",10),p("click",function(){g(e);let s=m();return f(s.reiniciar())}),o(1,"Cargar m\xE1s documentos"),r(),a(2,"button",14),p("click",function(){g(e);let s=m();return f(s.cerrar())}),o(3,"Cerrar"),r()}}function Yt(i,n){if(i&1){let e=E();a(0,"button",10),p("click",function(){g(e);let s=m();return f(s.cerrar())}),o(1,"Cancelar"),r()}}var re=class i{uploadService=_(ae);dialogRef=_(Z,{optional:!0});estado=u("IDLE");progreso=u(0);nombresArchivos=u([]);arrastrando=u(!1);error=u(null);resultados=u([]);static TiposPermitidos=["application/pdf","image/png","image/jpeg"];static TamanoMaximoBytes=10*1024*1024;onDragOver(n){n.preventDefault(),this.arrastrando.set(!0)}onDragLeave(){this.arrastrando.set(!1)}onDrop(n){n.preventDefault(),this.arrastrando.set(!1);let e=n.dataTransfer?.files;e?.length&&this.procesar(Array.from(e))}onFileSelected(n){let e=n.target.files;e?.length&&this.procesar(Array.from(e))}procesar(n){this.error.set(null);let e=n.find(s=>!i.TiposPermitidos.includes(s.type));if(e){this.error.set(`"${e.name}": formato no permitido. Solo se aceptan PDF, PNG o JPG (415).`);return}let t=n.find(s=>s.size>i.TamanoMaximoBytes);if(t){this.error.set(`"${t.name}" supera los 10 MB permitidos (413).`);return}this.nombresArchivos.set(n.map(s=>s.name)),this.estado.set("SUBIENDO"),this.progreso.set(0),this.uploadService.uploadFiles(n).subscribe({next:s=>{if(s.type===ve.UploadProgress&&s.total){let d=Math.round(100*s.loaded/s.total);this.progreso.set(d),d>=100&&this.estado.set("EXTRAYENDO")}else s.type===ve.Response&&(this.resultados.set(s.body?.documents??[]),this.estado.set("COMPLETO"))},error:s=>{this.estado.set("IDLE"),this.error.set(s?.error?.detail||s?.error?.message||"Ocurri\xF3 un error al subir los documentos.")}})}reiniciar(){this.estado.set("IDLE"),this.progreso.set(0),this.nombresArchivos.set([]),this.resultados.set([]),this.error.set(null)}cerrar(){this.dialogRef?.close(this.estado()==="COMPLETO")}static \u0275fac=function(e){return new(e||i)};static \u0275cmp=y({type:i,selectors:[["app-upload"]],decls:10,vars:5,consts:[["fileInput",""],["matDialogTitle",""],[1,"dropzone",3,"dropzone--active"],[1,"upload-error"],[1,"upload-progress"],[1,"upload-success"],["align","end"],["matButton","outlined"],[1,"dropzone",3,"dragover","dragleave","drop"],["type","file","accept","application/pdf,image/png,image/jpeg","multiple","","hidden","",3,"change"],["matButton","outlined",3,"click"],[1,"pv-hint-text"],["mode","determinate",3,"value"],[1,"upload-results"],["matButton","filled",1,"btn-primary",3,"click"]],template:function(e,t){e&1&&(a(0,"h2",1),o(1,"Cargar documentos"),r(),a(2,"mat-dialog-content"),b(3,Xt,11,2,"div",2),b(4,$t,2,1,"p",3),b(5,Ht,7,4,"div",4),b(6,Zt,8,0,"div",5),r(),a(7,"mat-dialog-actions",6),b(8,Kt,4,0)(9,Yt,2,0,"button",7),r()),e&2&&(l(3),v(t.estado()==="IDLE"?3:-1),l(),v(t.error()?4:-1),l(),v(t.estado()==="SUBIENDO"||t.estado()==="EXTRAYENDO"?5:-1),l(),v(t.estado()==="COMPLETO"?6:-1),l(2),v(t.estado()==="COMPLETO"?8:9))},dependencies:[B,w,P,L,ie,ne,W,K,J,Y],styles:[".dropzone[_ngcontent-%COMP%]{display:flex;flex-direction:column;align-items:center;gap:8px;padding:40px 24px;border:2px dashed var(--mat-sys-outline);border-radius:4px;text-align:center;transition:border-color .2s,background-color .2s}.dropzone[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{font-size:40px;width:40px;height:40px;color:var(--brand-primary)}.dropzone--active[_ngcontent-%COMP%]{border-color:var(--brand-primary);background-color:color-mix(in srgb,var(--brand-primary) 6%,transparent)}.upload-error[_ngcontent-%COMP%]{color:var(--mat-sys-error);margin-top:12px}.upload-progress[_ngcontent-%COMP%]{margin-top:16px}.upload-success[_ngcontent-%COMP%]{display:flex;flex-direction:column;align-items:center;gap:8px;padding:16px 0}.upload-success[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{font-size:40px;width:40px;height:40px;color:var(--pv-chip-success-fg)}.upload-results[_ngcontent-%COMP%]{width:100%;border-collapse:collapse;text-align:left}.upload-results[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]{padding:6px 12px;border-bottom:1px solid var(--mat-sys-outline-variant)}.status-pendiente[_ngcontent-%COMP%]{color:var(--pv-chip-success-fg)}.status-duplicado[_ngcontent-%COMP%]{color:var(--mat-sys-tertiary)}.status-rechazado[_ngcontent-%COMP%]{color:var(--mat-sys-error)}"]})};var Jt=(i,n)=>n.numeroContainer,Wt=(i,n)=>n.campo;function Qt(i,n){if(i&1){let e=E();a(0,"p",7),o(1," 1. Descarga la plantilla con tus contenedores actuales."),x(2,"br"),o(3,' 2. Edita solo las celdas que quieras cambiar: naviera, terminales, N\xB0 BL, forwarder, llegada estimada, d\xEDas libres, fecha de arribo real, retirado, devuelto vac\xEDo. Las columnas marcadas "NO EDITAR" son solo de referencia (riesgo, deadlines, estado de puerto) \u2014 el sistema las calcula solo.'),x(4,"br"),o(5," 3. Vuelve a subir el archivo \u2014 solo se aplican los campos que realmente cambiaron. "),r(),a(6,"div",8)(7,"button",9),p("click",function(){g(e);let s=m();return f(s.descargarPlantilla())}),a(8,"mat-icon"),o(9,"file_download"),r(),o(10,"Descargar plantilla "),r(),a(11,"input",10,0),p("change",function(s){g(e);let d=m();return f(d.onFileSelected(s))}),r(),a(13,"button",11),p("click",function(){g(e);let s=H(12);return f(s.click())}),a(14,"mat-icon"),o(15,"upload_file"),r(),o(16,"Subir plantilla editada "),r()()}}function en(i,n){if(i&1&&(a(0,"p",2),o(1),r()),i&2){let e=m();l(),c(e.error())}}function tn(i,n){if(i&1&&(a(0,"div",3)(1,"p"),o(2,"Aplicando cambios\u2026"),r(),x(3,"mat-progress-bar",12),r()),i&2){let e=m();l(3),h("value",e.progreso())}}function nn(i,n){if(i&1&&o(0),i&2){let e=m().$implicit;Pe(" \u2014 ",e.detalle," ")}}function an(i,n){if(i&1&&(a(0,"div"),o(1),b(2,nn,1,1),r()),i&2){let e=n.$implicit;I("status-"+e.estado.toLowerCase()),l(),G(" ",e.campo,": ",e.estado),l(),v(e.detalle?2:-1)}}function rn(i,n){if(i&1&&(a(0,"tr")(1,"td",13),o(2),r(),a(3,"td"),S(4,an,3,5,"div",14,Wt),r()()),i&2){let e=n.$implicit;l(2),c(e.numeroContainer),l(2),T(e.campos)}}function on(i,n){if(i&1&&(a(0,"table",4),S(1,rn,6,1,"tr",null,Jt),r()),i&2){let e=m();l(),T(e.resultados())}}function sn(i,n){if(i&1){let e=E();a(0,"button",9),p("click",function(){g(e);let s=m();return f(s.reiniciar())}),o(1,"Subir otro archivo"),r(),a(2,"button",11),p("click",function(){g(e);let s=m();return f(s.cerrar())}),o(3,"Cerrar"),r()}}function ln(i,n){if(i&1){let e=E();a(0,"button",9),p("click",function(){g(e);let s=m();return f(s.cerrar())}),o(1,"Cancelar"),r()}}var he="ID",xt="N\xB0 Contenedor",Et="Naviera",Dt="Terminal origen",yt="Terminal llegada",St="N\xB0 BL",Tt="Forwarder",Mt="Llegada estimada (dd-mm-aaaa)",Ot="D\xEDas libres demurrage",Rt="D\xEDas libres detention",Nt="Fecha arribo real (dd-mm-aaaa)",kt="Retirado (SI/NO)",It="Devuelto vac\xEDo (SI/NO)",dn="Riesgo (NO EDITAR - solo referencia)",mn="Deadline demurrage (NO EDITAR - solo referencia)",cn="Deadline detention (NO EDITAR - solo referencia)",pn="Estado puerto (NO EDITAR - solo referencia)",wt="DEVUELTO_VACIO",oe=class i{containerService=_(Q);dialogRef=_(Z,{optional:!0});estado=u("IDLE");error=u(null);progreso=u(0);resultados=u([]);originales=[];descargarPlantilla(){this.error.set(null),this.containerService.listarCompleto().subscribe({next:n=>{let e=n.map(t=>({[he]:t.id,[xt]:t.containerNumber,[Et]:t.shippingLine?.name&&t.shippingLine.name!=="N/A"?t.shippingLine.name:"",[Dt]:t.originTerminal?.name??"",[yt]:t.destinationTerminal?.name??"",[St]:t.blNumber??"",[Tt]:t.forwarderName??"",[Mt]:t.eta?this.aFechaTexto(t.eta):"",[Ot]:t.demurrageFreeDays,[Rt]:t.detentionFreeDays,[Nt]:t.arrivalDate?this.aFechaTexto(t.arrivalDate):"",[kt]:t.pickupDate?"SI":"NO",[It]:t.estado===wt?"SI":"NO",[dn]:t.riskLevel??"",[mn]:t.demurrageDeadline?this.aFechaTexto(t.demurrageDeadline):"",[cn]:t.detentionDeadline?this.aFechaTexto(t.detentionDeadline):"",[pn]:t.portStatus??""}));ee("plantilla-edicion-masiva",e)},error:()=>this.error.set("No se pudo generar la plantilla.")})}async onFileSelected(n){let e=n.target.files?.[0];if(!e)return;this.error.set(null);let t;try{[t,this.originales]=await Promise.all([ft(e),xe(this.containerService.listarCompleto())])}catch{this.error.set("No se pudo leer el archivo. Verifica que sea la plantilla exportada desde aqu\xED.");return}this.procesarFilas(t.filter(s=>s[he]))}reiniciar(){this.estado.set("IDLE"),this.progreso.set(0),this.resultados.set([]),this.error.set(null)}cerrar(){this.dialogRef?.close(this.estado()==="COMPLETO")}procesarFilas(n){if(n.length===0){this.error.set("El archivo no tiene filas v\xE1lidas (falta la columna ID).");return}this.estado.set("PROCESANDO"),this.progreso.set(0),this.resultados.set([]),Ce(n).pipe(ye((e,t)=>this.procesarFila(e).pipe(Se(()=>this.progreso.set(Math.round((t+1)/n.length*100))))),ge()).subscribe(e=>{this.resultados.set(e),this.estado.set("COMPLETO")})}procesarFila(n){let e=Number(n[he]),t=this.originales.find(D=>D.id===e),s=n[xt]||t?.containerNumber||`#${e}`;if(!t)return O({numeroContainer:s,campos:[{campo:"General",estado:"ERROR",detalle:"No se encontr\xF3 el contenedor (\xBFse edit\xF3 la columna ID?)."}]});let d=[],C={},A=(n[Et]||"").trim(),Lt=t.shippingLine?.name&&t.shippingLine.name!=="N/A"?t.shippingLine.name:"";A&&A!==Lt&&(C.naviera=A);let se=(n[Dt]||"").trim();se&&se!==(t.originTerminal?.name??"")&&(C.terminalOrigen=se);let le=(n[yt]||"").trim();le&&le!==(t.destinationTerminal?.name??"")&&(C.terminalLlegada=le);let de=(n[St]||"").trim();de&&de!==(t.blNumber??"")&&(C.numeroBl=de);let me=(n[Tt]||"").trim();me&&me!==(t.forwarderName??"")&&(C.nombreForwarder=me);let z=(n[Mt]||"").trim(),Pt=t.eta?this.aFechaTexto(t.eta):"";if(z&&z!==Pt){let D=this.aFechaIso(z);D?C.eta=D:d.push(O({campo:"Llegada estimada",estado:"ERROR",detalle:`Fecha inv\xE1lida: "${z}" (usa dd-mm-aaaa).`}))}Object.keys(C).length>0&&d.push(this.ejecutarCampo("Datos extra\xEDdos",this.containerService.actualizarDatosExtraidos(e,C)));let ce=this.aNumero(n[Ot]),pe=this.aNumero(n[Rt]);ce!==null&&pe!==null&&(ce!==t.demurrageFreeDays||pe!==t.detentionFreeDays)&&d.push(this.ejecutarCampo("D\xEDas libres",this.containerService.actualizarDiasLibres(e,ce,pe)));let X=(n[Nt]||"").trim(),At=t.arrivalDate?this.aFechaTexto(t.arrivalDate):"";if(X&&X!==At){let D=this.aFechaIso(X);D?d.push(this.ejecutarCampo("Arribo real",this.containerService.confirmarArriboReal(e,D))):d.push(O({campo:"Arribo real",estado:"ERROR",detalle:`Fecha inv\xE1lida: "${X}" (usa dd-mm-aaaa).`}))}return this.aSiNo(n[kt])&&!t.pickupDate&&d.push(this.ejecutarCampo("Retiro",this.containerService.marcarRetiro(e))),this.aSiNo(n[It])&&t.estado!==wt&&d.push(this.ejecutarCampo("Devoluci\xF3n vac\xEDa",this.containerService.marcarDevolucionVacia(e))),d.length===0?O({numeroContainer:s,campos:[{campo:"General",estado:"SIN_CAMBIOS"}]}):Ee(...d).pipe(ge(),ue(D=>({numeroContainer:s,campos:D})))}ejecutarCampo(n,e){return e.pipe(ue(()=>({campo:n,estado:"OK"})),De(t=>O({campo:n,estado:"ERROR",detalle:t?.error?.detail??"Error al aplicar el cambio."})))}aNumero(n){if(n===void 0||n==="")return null;let e=Number(n);return Number.isFinite(e)?e:null}aSiNo(n){return(n??"").trim().toUpperCase().startsWith("S")}aFechaTexto(n){let e=new Date(n),t=String(e.getUTCDate()).padStart(2,"0"),s=String(e.getUTCMonth()+1).padStart(2,"0"),d=e.getUTCFullYear();return`${t}-${s}-${d}`}aFechaIso(n){let e=/^(\d{2})-(\d{2})-(\d{4})$/.exec(n);if(!e)return null;let[,t,s,d]=e,C=new Date(Date.UTC(Number(d),Number(s)-1,Number(t)));return Number.isNaN(C.getTime())?null:C.toISOString()}static \u0275fac=function(e){return new(e||i)};static \u0275cmp=y({type:i,selectors:[["app-bulk-edit"]],decls:10,vars:5,consts:[["fileInput",""],["matDialogTitle",""],[1,"upload-error"],[1,"upload-progress"],[1,"bulk-edit-results"],["align","end"],["matButton","outlined"],[1,"pv-hint-text"],[1,"pv-btn-group"],["matButton","outlined",3,"click"],["type","file","accept",".xlsx,.xls","hidden","",3,"change"],["matButton","filled",1,"btn-primary",3,"click"],["mode","determinate",3,"value"],[1,"bulk-edit-container"],[3,"class"]],template:function(e,t){e&1&&(a(0,"h2",1),o(1,"Editar contenedores en masa"),r(),a(2,"mat-dialog-content"),b(3,Qt,17,0),b(4,en,2,1,"p",2),b(5,tn,4,1,"div",3),b(6,on,3,0,"table",4),r(),a(7,"mat-dialog-actions",5),b(8,sn,4,0)(9,ln,2,0,"button",6),r()),e&2&&(l(3),v(t.estado()==="IDLE"?3:-1),l(),v(t.error()?4:-1),l(),v(t.estado()==="PROCESANDO"?5:-1),l(),v(t.estado()==="COMPLETO"?6:-1),l(2),v(t.estado()==="COMPLETO"?8:9))},dependencies:[B,w,P,L,ie,ne,W,K,J,Y],styles:[".upload-error[_ngcontent-%COMP%]{color:var(--mat-sys-error);margin-top:12px}.upload-progress[_ngcontent-%COMP%]{margin-top:16px}.bulk-edit-results[_ngcontent-%COMP%]{width:100%;border-collapse:collapse;text-align:left}.bulk-edit-results[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]{padding:8px 12px;border-bottom:1px solid var(--mat-sys-outline-variant);vertical-align:top}.bulk-edit-container[_ngcontent-%COMP%]{font-weight:500;white-space:nowrap}.status-ok[_ngcontent-%COMP%]{color:var(--pv-chip-success-fg)}.status-error[_ngcontent-%COMP%]{color:var(--mat-sys-error)}.status-sin_cambios[_ngcontent-%COMP%]{color:var(--mat-sys-on-surface-variant)}"]})};var un=(i,n)=>n.id;function gn(i,n){if(i&1&&(a(0,"mat-option",15),o(1),r()),i&2){let e=n.$implicit;h("value",e),l(),c(e)}}function fn(i,n){i&1&&(a(0,"th",37),o(1,"N\xB0 Contenedor"),r())}function _n(i,n){if(i&1&&(a(0,"td",38),o(1),r()),i&2){let e=n.$implicit;l(),c(e.numeroContainer)}}function bn(i,n){i&1&&(a(0,"th",37),o(1,"Naviera"),r())}function vn(i,n){if(i&1&&(a(0,"td",38),o(1),r()),i&2){let e=n.$implicit;l(),c(e.naviera??"\u2014")}}function hn(i,n){i&1&&(a(0,"th",37),o(1,"Puerto destino"),r())}function Cn(i,n){if(i&1&&(a(0,"td",38),o(1),r()),i&2){let e=n.$implicit;l(),c(e.puertoDestino??"\u2014")}}function xn(i,n){i&1&&(a(0,"th",37),o(1,"Llegada estimada"),r())}function En(i,n){if(i&1&&(a(0,"td",38),o(1),V(2,"date"),r()),i&2){let e=n.$implicit;l(),c(e.eta?U(2,1,e.eta,"dd-MM-yyyy"):"\u2014")}}function Dn(i,n){i&1&&(a(0,"th",37),o(1,"Riesgo"),r())}function yn(i,n){if(i&1&&(a(0,"td",38),x(1,"app-risk-badge",39),r()),i&2){let e=n.$implicit;l(),h("nivel",e.nivelRiesgo)}}function Sn(i,n){i&1&&x(0,"tr",40)}function Tn(i,n){if(i&1){let e=E();a(0,"tr",41),p("click",function(){let s=g(e).$implicit,d=m();return f(d.toggleSeleccion(s.id))})("dblclick",function(){let s=g(e).$implicit,d=m();return f(d.irADetalle(s.id))}),r()}if(i&2){let e=n.$implicit,t=m();k("selected-row",t.idSeleccionado()===e.id)}}function Mn(i,n){if(i&1&&(a(0,"tr",42)(1,"td",43),o(2,"Sin registros"),r()()),i&2){let e=m();l(),$("colspan",e.columnas.length)}}function On(i,n){if(i&1&&(a(0,"tr")(1,"td"),o(2),r(),a(3,"td"),o(4),r(),a(5,"td"),o(6),r(),a(7,"td"),o(8),r(),a(9,"td"),o(10),r(),a(11,"td"),o(12),r(),a(13,"td"),o(14),V(15,"date"),r(),a(16,"td"),o(17),r(),a(18,"td"),o(19),r(),a(20,"td"),o(21),V(22,"date"),r(),a(23,"td"),o(24),V(25,"date"),r(),a(26,"td"),o(27),r(),a(28,"td"),o(29),r()()),i&2){let e=n.$implicit;l(2),c(e.numeroContainer),l(2),c(e.numeroBl??"\u2014"),l(2),c(e.nombreForwarder??"\u2014"),l(2),c(e.naviera??"\u2014"),l(2),c(e.terminalOrigen??"\u2014"),l(2),c(e.puertoDestino??"\u2014"),l(2),c(e.eta?U(15,13,e.eta,"dd-MM-yyyy"):"\u2014"),l(3),c(e.diasLibresDemurrage),l(2),c(e.diasLibresDetention),l(2),c(e.deadlineDemurrage?U(22,16,e.deadlineDemurrage,"dd-MM-yyyy"):"\u2014"),l(3),c(e.deadlineDetention?U(25,19,e.deadlineDetention,"dd-MM-yyyy"):"\u2014"),l(3),c(e.estadoPuerto??"\u2014"),l(2),c(e.nivelRiesgo)}}var Bt=class i{containerService=_(Q);router=_(Ue);dialog=_(gt);todos=this.containerService.lista;draftBusqueda=u("");draftRiesgo=u("TODOS");draftNaviera=u("TODAS");busqueda=u("");riesgoSeleccionado=u("TODOS");navieraSeleccionada=u("TODAS");idSeleccionado=u(null);columnas=["numeroContainer","naviera","puertoDestino","eta","nivelRiesgo"];navieras=_e(()=>{let n=new Set(this.todos().map(e=>e.naviera).filter(e=>!!e));return Array.from(n)});filtrados=_e(()=>{let n=this.busqueda().trim().toLowerCase(),e=this.riesgoSeleccionado(),t=this.navieraSeleccionada();return this.todos().filter(s=>{let d=!n||s.numeroContainer.toLowerCase().includes(n),C=e==="TODOS"||s.nivelRiesgo===e,A=t==="TODAS"||s.naviera===t;return d&&C&&A})});buscar(){this.busqueda.set(this.draftBusqueda()),this.riesgoSeleccionado.set(this.draftRiesgo()),this.navieraSeleccionada.set(this.draftNaviera()),this.idSeleccionado.set(null)}limpiar(){this.draftBusqueda.set(""),this.draftRiesgo.set("TODOS"),this.draftNaviera.set("TODAS"),this.busqueda.set(""),this.riesgoSeleccionado.set("TODOS"),this.navieraSeleccionada.set("TODAS"),this.idSeleccionado.set(null)}toggleSeleccion(n){this.idSeleccionado.set(this.idSeleccionado()===n?null:n)}verDetalle(){this.idSeleccionado()!==null&&this.irADetalle(this.idSeleccionado())}irADetalle(n){this.router.navigate(["/contenedores",n])}abrirCargaDocumentos(){this.dialog.open(re,{width:"560px",autoFocus:!1}).afterClosed().subscribe(e=>{e&&this.containerService.cargarContenedores()})}abrirEdicionMasiva(){this.dialog.open(oe,{width:"640px",autoFocus:!1}).afterClosed().subscribe(e=>{e&&this.containerService.cargarContenedores()})}exportar(){let n=this.filtrados().map(e=>({"N\xB0 Contenedor":e.numeroContainer,"N\xB0 BL":e.numeroBl??"",Forwarder:e.nombreForwarder??"",Naviera:e.naviera??"","Terminal origen":e.terminalOrigen??"","Terminal destino":e.puertoDestino??"","Llegada estimada":e.eta?new Date(e.eta).toLocaleDateString("es-CL"):"","D\xEDas libres demurrage":e.diasLibresDemurrage,"D\xEDas libres detention":e.diasLibresDetention,"Deadline demurrage":e.deadlineDemurrage?new Date(e.deadlineDemurrage).toLocaleDateString("es-CL"):"","Deadline detention":e.deadlineDetention?new Date(e.deadlineDetention).toLocaleDateString("es-CL"):"","Estado puerto":e.estadoPuerto??"",Riesgo:e.nivelRiesgo}));ee("mis-contenedores",n)}imprimir(){window.print()}static \u0275fac=function(e){return new(e||i)};static \u0275cmp=y({type:i,selectors:[["app-dashboard"]],decls:115,vars:7,consts:[[1,"pv-page"],[1,"pv-title-row"],[1,"pv-page-title"],[1,"pv-section","no-print"],[3,"submit"],[1,"pv-form-row"],["appearance","outline","subscriptSizing","dynamic",1,"pv-col-3"],["matInput","",3,"input","value"],[3,"selectionChange","value"],["value","TODOS"],["value","OK"],["value","WARNING"],["value","CRITICAL"],["value","OVERDUE"],["value","TODAS"],[3,"value"],[1,"pv-col-3","filter-actions"],["type","button","matIconButton","","matTooltip","Limpiar",1,"btn-icon-dark",3,"click"],["type","submit","matIconButton","","matTooltip","Buscar",1,"btn-icon-primary"],[1,"pv-actions-row","no-print"],[1,"pv-btn-group"],["matButton","filled",1,"btn-secondary",3,"click","disabled"],[1,"pv-spacer"],["matButton","outlined",3,"click"],["matButton","filled",1,"btn-primary",3,"click"],["mat-table","",1,"pv-table-full","mat-elevation-z1","screen-only-table",3,"dataSource"],["matColumnDef","numeroContainer"],["mat-header-cell","",4,"matHeaderCellDef"],["mat-cell","",4,"matCellDef"],["matColumnDef","naviera"],["matColumnDef","puertoDestino"],["matColumnDef","eta"],["matColumnDef","nivelRiesgo"],["mat-header-row","",4,"matHeaderRowDef"],["mat-row","",3,"selected-row","click","dblclick",4,"matRowDef","matRowDefColumns"],["class","mat-row",4,"matNoDataRow"],[1,"print-only-table","pv-table-full"],["mat-header-cell",""],["mat-cell",""],[3,"nivel"],["mat-header-row",""],["mat-row","",3,"click","dblclick"],[1,"mat-row"],[1,"mat-cell","pv-no-data-cell"]],template:function(e,t){e&1&&(a(0,"div",0)(1,"div",1)(2,"h4",2),o(3,"Mis contenedores"),r()(),a(4,"div",3)(5,"form",4),p("submit",function(d){return d.preventDefault(),t.buscar()}),a(6,"div",5)(7,"mat-form-field",6)(8,"mat-label"),o(9,"N\xB0 Contenedor"),r(),a(10,"input",7),p("input",function(d){return t.draftBusqueda.set(d.target.value),t.buscar()}),r()(),a(11,"mat-form-field",6)(12,"mat-label"),o(13,"Riesgo"),r(),a(14,"mat-select",8),p("selectionChange",function(d){return t.draftRiesgo.set(d.value),t.buscar()}),a(15,"mat-option",9),o(16,"Todos"),r(),a(17,"mat-option",10),o(18,"OK"),r(),a(19,"mat-option",11),o(20,"Advertencia"),r(),a(21,"mat-option",12),o(22,"Cr\xEDtico"),r(),a(23,"mat-option",13),o(24,"Vencido"),r()()(),a(25,"mat-form-field",6)(26,"mat-label"),o(27,"Naviera"),r(),a(28,"mat-select",8),p("selectionChange",function(d){return t.draftNaviera.set(d.value),t.buscar()}),a(29,"mat-option",14),o(30,"Todas"),r(),S(31,gn,2,2,"mat-option",15,Le),r()(),a(33,"div",16)(34,"button",17),p("click",function(){return t.limpiar()}),a(35,"mat-icon"),o(36,"filter_alt_off"),r()(),a(37,"button",18)(38,"mat-icon"),o(39,"search"),r()()()()()(),a(40,"div",19)(41,"div",20)(42,"button",21),p("click",function(){return t.verDetalle()}),a(43,"mat-icon"),o(44,"visibility"),r(),o(45,"Ver Detalle "),r()(),x(46,"span",22),a(47,"div",20)(48,"button",23),p("click",function(){return t.exportar()}),a(49,"mat-icon"),o(50,"file_download"),r(),o(51,"Exportar a Excel "),r(),a(52,"button",23),p("click",function(){return t.imprimir()}),a(53,"mat-icon"),o(54,"print"),r(),o(55,"Imprimir "),r(),a(56,"button",23),p("click",function(){return t.abrirEdicionMasiva()}),a(57,"mat-icon"),o(58,"edit_note"),r(),o(59,"Editar en masa "),r(),a(60,"button",24),p("click",function(){return t.abrirCargaDocumentos()}),a(61,"mat-icon"),o(62,"upload_file"),r(),o(63,"Cargar documentos "),r()()(),a(64,"table",25),R(65,26),M(66,fn,2,0,"th",27)(67,_n,2,1,"td",28),N(),R(68,29),M(69,bn,2,0,"th",27)(70,vn,2,1,"td",28),N(),R(71,30),M(72,hn,2,0,"th",27)(73,Cn,2,1,"td",28),N(),R(74,31),M(75,xn,2,0,"th",27)(76,En,3,4,"td",28),N(),R(77,32),M(78,Dn,2,0,"th",27)(79,yn,2,1,"td",28),N(),M(80,Sn,1,0,"tr",33)(81,Tn,1,2,"tr",34)(82,Mn,3,1,"tr",35),r(),a(83,"table",36)(84,"thead")(85,"tr")(86,"th"),o(87,"N\xB0 Contenedor"),r(),a(88,"th"),o(89,"N\xB0 BL"),r(),a(90,"th"),o(91,"Forwarder"),r(),a(92,"th"),o(93,"Naviera"),r(),a(94,"th"),o(95,"Terminal origen"),r(),a(96,"th"),o(97,"Terminal destino"),r(),a(98,"th"),o(99,"Llegada estimada"),r(),a(100,"th"),o(101,"D\xEDas libres demurrage"),r(),a(102,"th"),o(103,"D\xEDas libres detention"),r(),a(104,"th"),o(105,"Deadline demurrage"),r(),a(106,"th"),o(107,"Deadline detention"),r(),a(108,"th"),o(109,"Estado puerto"),r(),a(110,"th"),o(111,"Riesgo"),r()()(),a(112,"tbody"),S(113,On,30,22,"tr",null,un),r()()()),e&2&&(l(10),h("value",t.draftBusqueda()),l(4),h("value",t.draftRiesgo()),l(14),h("value",t.draftNaviera()),l(3),T(t.navieras()),l(11),h("disabled",t.idSeleccionado()===null),l(22),h("dataSource",t.filtrados()),l(16),h("matHeaderRowDef",t.columnas),l(),h("matRowDefColumns",t.columnas),l(32),T(t.filtrados()))},dependencies:[ct,et,nt,ot,it,tt,st,at,rt,lt,dt,mt,Ge,He,qe,Ke,Ze,ut,pt,Xe,B,w,Ye,P,L,We,Je,Qe,Fe],styles:[".filter-actions[_ngcontent-%COMP%]{display:flex;justify-content:flex-end;align-items:flex-start;gap:.5rem}"]})};export{Bt as DashboardComponent};
