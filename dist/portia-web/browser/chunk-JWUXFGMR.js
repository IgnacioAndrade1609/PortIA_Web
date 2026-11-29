import{a as Je,c as Ke}from"./chunk-3JVEE6PM.js";import{a as ve}from"./chunk-LUD7R33Q.js";import{a as Xe,b as Qe}from"./chunk-GE4SI6EE.js";import{b as Le,c as Pe,d as Fe,e as Ne,f as qe,g as Ve,h as Be,i as Ue,j as He,k as je,l as $e,m as Ge}from"./chunk-DUQCW7IP.js";import{c as xe}from"./chunk-DA2RNWLA.js";import{a as Ze}from"./chunk-IHISCTUS.js";import"./chunk-ICPK3AJM.js";import"./chunk-3DNA44RB.js";import{a as Oe,b as ze}from"./chunk-Q366FHSI.js";import"./chunk-UF7TA4AN.js";import"./chunk-MORLLCER.js";import"./chunk-SXTOOIUZ.js";import{b as Te,c as Se}from"./chunk-KOPL2D46.js";import{a as ge,c as ye,s as Ce,y as Me,z as Ee}from"./chunk-K72AW25I.js";import"./chunk-2RSXGB52.js";import{a as Re}from"./chunk-YESKPGAC.js";import{a as we,b as De}from"./chunk-GRWFTTTG.js";import{a as Ie,c as Ae}from"./chunk-MX6HGW3E.js";import{G as pe,H as _e,e as be,l as ke,y as ue}from"./chunk-KUFUBEMO.js";import{d as he}from"./chunk-J7A45Z7A.js";import{C as fe,e as se}from"./chunk-OU4S7T5N.js";import{$ as b,$b as z,Ab as a,Bb as i,Bc as me,Cb as u,Ec as p,Fc as le,Gb as C,Hb as M,Jb as W,Kb as Y,Nb as h,Pb as _,Qb as ee,Rb as te,Sa as m,Tb as ne,Ub as D,V as q,Vb as O,X as V,Z as B,Zb as ce,ac as ae,bc as r,cc as x,dc as T,ea as U,fa as H,fb as E,ga as j,gb as Z,ha as $,lb as v,lc as ie,ma as I,na as G,nc as R,oc as oe,pc as re,ra as k,tb as y,ub as A,va as X,vb as w,vc as S,xb as J,xc as de,ya as Q,yb as K,zb as l}from"./chunk-4A6OWH22.js";import"./chunk-CXQG75JR.js";var nt=["input"],ct=["label"],at=["*"],L={color:"accent",clickAction:"check-indeterminate",disabledInteractive:!1},it=new B("mat-checkbox-default-options",{providedIn:"root",factory:()=>L}),s=(function(t){return t[t.Init=0]="Init",t[t.Checked=1]="Checked",t[t.Unchecked=2]="Unchecked",t[t.Indeterminate=3]="Indeterminate",t})(s||{}),P=class{source;checked},F=(()=>{class t{_elementRef=b(Q);_changeDetectorRef=b(me);_ngZone=b(G);_animationsDisabled=be();_options=b(it,{optional:!0});focus(){this._inputElement.nativeElement.focus()}_createChangeEvent(e){let c=new P;return c.source=this,c.checked=e,c}_getAnimationTargetElement(){return this._inputElement?.nativeElement}_animationClasses={uncheckedToChecked:"mdc-checkbox--anim-unchecked-checked",uncheckedToIndeterminate:"mdc-checkbox--anim-unchecked-indeterminate",checkedToUnchecked:"mdc-checkbox--anim-checked-unchecked",checkedToIndeterminate:"mdc-checkbox--anim-checked-indeterminate",indeterminateToChecked:"mdc-checkbox--anim-indeterminate-checked",indeterminateToUnchecked:"mdc-checkbox--anim-indeterminate-unchecked"};ariaLabel="";ariaLabelledby=null;ariaDescribedby;ariaExpanded;ariaControls;ariaOwns;_uniqueId;id;get inputId(){return`${this.id||this._uniqueId}-input`}required=!1;labelPosition="after";name=null;change=new I;indeterminateChange=new I;value;disableRipple=!1;_inputElement;_labelElement;tabIndex;color;disabledInteractive;_onTouched=()=>{};_currentAnimationClass="";_currentCheckState=s.Init;_controlValueAccessorChangeFn=()=>{};_validatorChangeFn=()=>{};constructor(){b(ke).load(_e);let e=b(new de("tabindex"),{optional:!0});this._options=this._options||L,this.color=this._options.color||L.color,this.tabIndex=e==null?0:parseInt(e)||0,this.id=this._uniqueId=b(ue).getId("mat-mdc-checkbox-"),this.disabledInteractive=this._options?.disabledInteractive??!1}ngOnChanges(e){e.required&&this._validatorChangeFn()}ngAfterViewInit(){this._syncIndeterminate(this.indeterminate)}get checked(){return this._checked}set checked(e){e!=this.checked&&(this._checked=e,this._changeDetectorRef.markForCheck())}_checked=!1;get disabled(){return this._disabled}set disabled(e){e!==this.disabled&&(this._disabled=e,this._changeDetectorRef.markForCheck())}_disabled=!1;get indeterminate(){return this._indeterminate()}set indeterminate(e){let c=e!=this._indeterminate();this._indeterminate.set(e),c&&(e?this._transitionCheckState(s.Indeterminate):this._transitionCheckState(this.checked?s.Checked:s.Unchecked),this.indeterminateChange.emit(e)),this._syncIndeterminate(e)}_indeterminate=k(!1);_isRippleDisabled(){return this.disableRipple||this.disabled}_onLabelTextChange(){this._changeDetectorRef.detectChanges()}writeValue(e){this.checked=!!e}registerOnChange(e){this._controlValueAccessorChangeFn=e}registerOnTouched(e){this._onTouched=e}setDisabledState(e){this.disabled=e}validate(e){return this.required&&e.value!==!0?{required:!0}:null}registerOnValidatorChange(e){this._validatorChangeFn=e}_transitionCheckState(e){let c=this._currentCheckState,n=this._getAnimationTargetElement();if(!(c===e||!n)&&(this._currentAnimationClass&&n.classList.remove(this._currentAnimationClass),this._currentAnimationClass=this._getAnimationClassForCheckStateTransition(c,e),this._currentCheckState=e,this._currentAnimationClass.length>0)){n.classList.add(this._currentAnimationClass);let d=this._currentAnimationClass;this._ngZone.runOutsideAngular(()=>{setTimeout(()=>{n.classList.remove(d)},1e3)})}}_emitChangeEvent(){this._controlValueAccessorChangeFn(this.checked),this.change.emit(this._createChangeEvent(this.checked)),this._inputElement&&(this._inputElement.nativeElement.checked=this.checked)}toggle(){this.checked=!this.checked,this._controlValueAccessorChangeFn(this.checked)}_handleInputClick(){let e=this._options?.clickAction;!this.disabled&&e!=="noop"?(this.indeterminate&&e!=="check"&&Promise.resolve().then(()=>{this._indeterminate.set(!1),this.indeterminateChange.emit(!1)}),this._checked=!this._checked,this._transitionCheckState(this._checked?s.Checked:s.Unchecked),this._emitChangeEvent()):(this.disabled&&this.disabledInteractive||!this.disabled&&e==="noop")&&(this._inputElement.nativeElement.checked=this.checked,this._inputElement.nativeElement.indeterminate=this.indeterminate)}_onInteractionEvent(e){e.stopPropagation()}_onBlur(){Promise.resolve().then(()=>{this._onTouched(),this._changeDetectorRef.markForCheck()})}_getAnimationClassForCheckStateTransition(e,c){if(this._animationsDisabled)return"";switch(e){case s.Init:if(c===s.Checked)return this._animationClasses.uncheckedToChecked;if(c==s.Indeterminate)return this._checked?this._animationClasses.checkedToIndeterminate:this._animationClasses.uncheckedToIndeterminate;break;case s.Unchecked:return c===s.Checked?this._animationClasses.uncheckedToChecked:this._animationClasses.uncheckedToIndeterminate;case s.Checked:return c===s.Unchecked?this._animationClasses.checkedToUnchecked:this._animationClasses.checkedToIndeterminate;case s.Indeterminate:return c===s.Checked?this._animationClasses.indeterminateToChecked:this._animationClasses.indeterminateToUnchecked}return""}_syncIndeterminate(e){let c=this._inputElement;c&&(c.nativeElement.indeterminate=e)}_onInputClick(){this._handleInputClick()}_onTouchTargetClick(){this._handleInputClick(),this.disabled||this._inputElement.nativeElement.focus()}_preventBubblingFromLabel(e){e.target&&this._labelElement.nativeElement.contains(e.target)&&e.stopPropagation()}static \u0275fac=function(c){return new(c||t)};static \u0275cmp=E({type:t,selectors:[["mat-checkbox"]],viewQuery:function(c,n){if(c&1&&ne(nt,5)(ct,5),c&2){let d;D(d=O())&&(n._inputElement=d.first),D(d=O())&&(n._labelElement=d.first)}},hostAttrs:[1,"mat-mdc-checkbox"],hostVars:16,hostBindings:function(c,n){c&2&&(Y("id",n.id),y("tabindex",null)("aria-label",null)("aria-labelledby",null),ae(n.color?"mat-"+n.color:"mat-accent"),z("_mat-animation-noopable",n._animationsDisabled)("mdc-checkbox--disabled",n.disabled)("mat-mdc-checkbox-disabled",n.disabled)("mat-mdc-checkbox-checked",n.checked)("mat-mdc-checkbox-disabled-interactive",n.disabledInteractive))},inputs:{ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],ariaDescribedby:[0,"aria-describedby","ariaDescribedby"],ariaExpanded:[2,"aria-expanded","ariaExpanded",p],ariaControls:[0,"aria-controls","ariaControls"],ariaOwns:[0,"aria-owns","ariaOwns"],id:"id",required:[2,"required","required",p],labelPosition:"labelPosition",name:"name",value:"value",disableRipple:[2,"disableRipple","disableRipple",p],tabIndex:[2,"tabIndex","tabIndex",e=>e==null?void 0:le(e)],color:"color",disabledInteractive:[2,"disabledInteractive","disabledInteractive",p],checked:[2,"checked","checked",p],disabled:[2,"disabled","disabled",p],indeterminate:[2,"indeterminate","indeterminate",p]},outputs:{change:"change",indeterminateChange:"indeterminateChange"},exportAs:["matCheckbox"],features:[ie([{provide:ge,useExisting:q(()=>t),multi:!0},{provide:ye,useExisting:t,multi:!0}]),X],ngContentSelectors:at,decls:15,vars:23,consts:[["checkbox",""],["input",""],["label",""],["mat-internal-form-field","",3,"click","labelPosition"],[1,"mdc-checkbox"],["aria-hidden","true",1,"mat-mdc-checkbox-touch-target",3,"click"],["type","checkbox",1,"mdc-checkbox__native-control",3,"blur","click","change","checked","indeterminate","disabled","id","required","tabIndex"],["aria-hidden","true",1,"mdc-checkbox__ripple"],["aria-hidden","true",1,"mdc-checkbox__background"],["focusable","false","viewBox","0 0 24 24",1,"mdc-checkbox__checkmark"],["fill","none","d","M1.73,12.91 8.1,19.28 22.79,4.59",1,"mdc-checkbox__checkmark-path"],[1,"mdc-checkbox__mixedmark"],["mat-ripple","","aria-hidden","true",1,"mat-mdc-checkbox-ripple","mat-focus-indicator",3,"matRippleTrigger","matRippleDisabled","matRippleCentered"],[1,"mdc-label",3,"for"]],template:function(c,n){if(c&1&&(ee(),a(0,"div",3),h("click",function(g){return n._preventBubblingFromLabel(g)}),a(1,"div",4,0)(3,"div",5),h("click",function(){return n._onTouchTargetClick()}),i(),a(4,"input",6,1),h("blur",function(){return n._onBlur()})("click",function(){return n._onInputClick()})("change",function(g){return n._onInteractionEvent(g)}),i(),u(6,"div",7),a(7,"div",8),j(),a(8,"svg",9),u(9,"path",10),i(),$(),u(10,"div",11),i(),u(11,"div",12),i(),a(12,"label",13,2),te(14),i()()),c&2){let d=ce(2);l("labelPosition",n.labelPosition),m(4),z("mdc-checkbox--selected",n.checked),l("checked",n.checked)("indeterminate",n.indeterminate)("disabled",n.disabled&&!n.disabledInteractive)("id",n.inputId)("required",n.required)("tabIndex",n.disabled&&!n.disabledInteractive?-1:n.tabIndex),y("aria-label",n.ariaLabel||null)("aria-labelledby",n.ariaLabelledby)("aria-describedby",n.ariaDescribedby)("aria-checked",n.indeterminate?"mixed":null)("aria-controls",n.ariaControls)("aria-disabled",n.disabled&&n.disabledInteractive?!0:null)("aria-expanded",n.ariaExpanded)("aria-owns",n.ariaOwns)("name",n.name)("value",n.value),m(7),l("matRippleTrigger",d)("matRippleDisabled",n.disableRipple||n.disabled)("matRippleCentered",!0),m(),l("for",n.inputId)}},dependencies:[pe,ve],styles:[`.mdc-checkbox {
  display: inline-block;
  position: relative;
  flex: 0 0 18px;
  box-sizing: content-box;
  width: 18px;
  height: 18px;
  line-height: 0;
  white-space: nowrap;
  cursor: pointer;
  vertical-align: bottom;
  padding: calc((var(--mat-checkbox-state-layer-size, 40px) - 18px) / 2);
  margin: calc((var(--mat-checkbox-state-layer-size, 40px) - var(--mat-checkbox-state-layer-size, 40px)) / 2);
}
.mdc-checkbox:hover > .mdc-checkbox__ripple {
  opacity: var(--mat-checkbox-unselected-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
  background-color: var(--mat-checkbox-unselected-hover-state-layer-color, var(--mat-sys-on-surface));
}
.mdc-checkbox:hover > .mat-mdc-checkbox-ripple > .mat-ripple-element {
  background-color: var(--mat-checkbox-unselected-hover-state-layer-color, var(--mat-sys-on-surface));
}
.mdc-checkbox .mdc-checkbox__native-control:focus + .mdc-checkbox__ripple {
  opacity: var(--mat-checkbox-unselected-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
  background-color: var(--mat-checkbox-unselected-focus-state-layer-color, var(--mat-sys-on-surface));
}
.mdc-checkbox .mdc-checkbox__native-control:focus ~ .mat-mdc-checkbox-ripple .mat-ripple-element {
  background-color: var(--mat-checkbox-unselected-focus-state-layer-color, var(--mat-sys-on-surface));
}
.mdc-checkbox:active > .mdc-checkbox__native-control + .mdc-checkbox__ripple {
  opacity: var(--mat-checkbox-unselected-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
  background-color: var(--mat-checkbox-unselected-pressed-state-layer-color, var(--mat-sys-primary));
}
.mdc-checkbox:active > .mdc-checkbox__native-control ~ .mat-mdc-checkbox-ripple .mat-ripple-element {
  background-color: var(--mat-checkbox-unselected-pressed-state-layer-color, var(--mat-sys-primary));
}
.mdc-checkbox:hover > .mdc-checkbox__native-control:checked + .mdc-checkbox__ripple {
  opacity: var(--mat-checkbox-selected-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
  background-color: var(--mat-checkbox-selected-hover-state-layer-color, var(--mat-sys-primary));
}
.mdc-checkbox:hover > .mdc-checkbox__native-control:checked ~ .mat-mdc-checkbox-ripple .mat-ripple-element {
  background-color: var(--mat-checkbox-selected-hover-state-layer-color, var(--mat-sys-primary));
}
.mdc-checkbox .mdc-checkbox__native-control:focus:checked + .mdc-checkbox__ripple {
  opacity: var(--mat-checkbox-selected-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
  background-color: var(--mat-checkbox-selected-focus-state-layer-color, var(--mat-sys-primary));
}
.mdc-checkbox .mdc-checkbox__native-control:focus:checked ~ .mat-mdc-checkbox-ripple .mat-ripple-element {
  background-color: var(--mat-checkbox-selected-focus-state-layer-color, var(--mat-sys-primary));
}
.mdc-checkbox:active > .mdc-checkbox__native-control:checked + .mdc-checkbox__ripple {
  opacity: var(--mat-checkbox-selected-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
  background-color: var(--mat-checkbox-selected-pressed-state-layer-color, var(--mat-sys-on-surface));
}
.mdc-checkbox:active > .mdc-checkbox__native-control:checked ~ .mat-mdc-checkbox-ripple .mat-ripple-element {
  background-color: var(--mat-checkbox-selected-pressed-state-layer-color, var(--mat-sys-on-surface));
}
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox .mdc-checkbox__native-control ~ .mat-mdc-checkbox-ripple .mat-ripple-element,
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox .mdc-checkbox__native-control + .mdc-checkbox__ripple {
  background-color: var(--mat-checkbox-unselected-hover-state-layer-color, var(--mat-sys-on-surface));
}
.mdc-checkbox .mdc-checkbox__native-control {
  position: absolute;
  margin: 0;
  padding: 0;
  opacity: 0;
  cursor: inherit;
  z-index: 1;
  width: var(--mat-checkbox-state-layer-size, 40px);
  height: var(--mat-checkbox-state-layer-size, 40px);
  top: calc((var(--mat-checkbox-state-layer-size, 40px) - var(--mat-checkbox-state-layer-size, 40px)) / 2);
  right: calc((var(--mat-checkbox-state-layer-size, 40px) - var(--mat-checkbox-state-layer-size, 40px)) / 2);
  left: calc((var(--mat-checkbox-state-layer-size, 40px) - var(--mat-checkbox-state-layer-size, 40px)) / 2);
}

.mdc-checkbox--disabled {
  cursor: default;
  pointer-events: none;
}

.mdc-checkbox__background {
  display: inline-flex;
  position: absolute;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 18px;
  height: 18px;
  border: 2px solid currentColor;
  border-radius: 2px;
  background-color: transparent;
  pointer-events: none;
  will-change: background-color, border-color;
  transition: background-color 90ms cubic-bezier(0.4, 0, 0.6, 1), border-color 90ms cubic-bezier(0.4, 0, 0.6, 1);
  -webkit-print-color-adjust: exact;
  color-adjust: exact;
  border-color: var(--mat-checkbox-unselected-icon-color, var(--mat-sys-on-surface-variant));
  top: calc((var(--mat-checkbox-state-layer-size, 40px) - 18px) / 2);
  left: calc((var(--mat-checkbox-state-layer-size, 40px) - 18px) / 2);
}

.mdc-checkbox__native-control:enabled:checked ~ .mdc-checkbox__background,
.mdc-checkbox__native-control:enabled:indeterminate ~ .mdc-checkbox__background {
  border-color: var(--mat-checkbox-selected-icon-color, var(--mat-sys-primary));
  background-color: var(--mat-checkbox-selected-icon-color, var(--mat-sys-primary));
}

.mdc-checkbox--disabled .mdc-checkbox__background {
  border-color: var(--mat-checkbox-disabled-unselected-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mdc-checkbox--disabled .mdc-checkbox__background {
    border-color: GrayText;
  }
}

.mdc-checkbox__native-control:disabled:checked ~ .mdc-checkbox__background,
.mdc-checkbox__native-control:disabled:indeterminate ~ .mdc-checkbox__background {
  background-color: var(--mat-checkbox-disabled-selected-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  border-color: transparent;
}
@media (forced-colors: active) {
  .mdc-checkbox__native-control:disabled:checked ~ .mdc-checkbox__background,
  .mdc-checkbox__native-control:disabled:indeterminate ~ .mdc-checkbox__background {
    border-color: GrayText;
  }
}

.mdc-checkbox:hover > .mdc-checkbox__native-control:not(:checked) ~ .mdc-checkbox__background,
.mdc-checkbox:hover > .mdc-checkbox__native-control:not(:indeterminate) ~ .mdc-checkbox__background {
  border-color: var(--mat-checkbox-unselected-hover-icon-color, var(--mat-sys-on-surface));
  background-color: transparent;
}

.mdc-checkbox:hover > .mdc-checkbox__native-control:checked ~ .mdc-checkbox__background,
.mdc-checkbox:hover > .mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background {
  border-color: var(--mat-checkbox-selected-hover-icon-color, var(--mat-sys-primary));
  background-color: var(--mat-checkbox-selected-hover-icon-color, var(--mat-sys-primary));
}

.mdc-checkbox__native-control:focus:focus:not(:checked) ~ .mdc-checkbox__background,
.mdc-checkbox__native-control:focus:focus:not(:indeterminate) ~ .mdc-checkbox__background {
  border-color: var(--mat-checkbox-unselected-focus-icon-color, var(--mat-sys-on-surface));
}

.mdc-checkbox__native-control:focus:focus:checked ~ .mdc-checkbox__background,
.mdc-checkbox__native-control:focus:focus:indeterminate ~ .mdc-checkbox__background {
  border-color: var(--mat-checkbox-selected-focus-icon-color, var(--mat-sys-primary));
  background-color: var(--mat-checkbox-selected-focus-icon-color, var(--mat-sys-primary));
}

.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox:hover > .mdc-checkbox__native-control ~ .mdc-checkbox__background,
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox .mdc-checkbox__native-control:focus ~ .mdc-checkbox__background,
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__background {
  border-color: var(--mat-checkbox-disabled-unselected-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox:hover > .mdc-checkbox__native-control ~ .mdc-checkbox__background,
  .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox .mdc-checkbox__native-control:focus ~ .mdc-checkbox__background,
  .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__background {
    border-color: GrayText;
  }
}
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__native-control:checked ~ .mdc-checkbox__background,
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background {
  background-color: var(--mat-checkbox-disabled-selected-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  border-color: transparent;
}

.mdc-checkbox__checkmark {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  width: 100%;
  opacity: 0;
  transition: opacity 180ms cubic-bezier(0.4, 0, 0.6, 1);
  color: var(--mat-checkbox-selected-checkmark-color, var(--mat-sys-on-primary));
}
@media (forced-colors: active) {
  .mdc-checkbox__checkmark {
    color: CanvasText;
  }
}

.mdc-checkbox--disabled .mdc-checkbox__checkmark, .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__checkmark {
  color: var(--mat-checkbox-disabled-selected-checkmark-color, var(--mat-sys-surface));
}
@media (forced-colors: active) {
  .mdc-checkbox--disabled .mdc-checkbox__checkmark, .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__checkmark {
    color: GrayText;
  }
}

.mdc-checkbox__checkmark-path {
  transition: stroke-dashoffset 180ms cubic-bezier(0.4, 0, 0.6, 1);
  stroke: currentColor;
  stroke-width: 3.12px;
  stroke-dashoffset: 29.7833385;
  stroke-dasharray: 29.7833385;
}

.mdc-checkbox__mixedmark {
  width: 100%;
  height: 0;
  transform: scaleX(0) rotate(0deg);
  border-width: 1px;
  border-style: solid;
  opacity: 0;
  transition: opacity 90ms cubic-bezier(0.4, 0, 0.6, 1), transform 90ms cubic-bezier(0.4, 0, 0.6, 1);
  border-color: var(--mat-checkbox-selected-checkmark-color, var(--mat-sys-on-primary));
}
@media (forced-colors: active) {
  .mdc-checkbox__mixedmark {
    margin: 0 1px;
  }
}

.mdc-checkbox--disabled .mdc-checkbox__mixedmark, .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__mixedmark {
  border-color: var(--mat-checkbox-disabled-selected-checkmark-color, var(--mat-sys-surface));
}
@media (forced-colors: active) {
  .mdc-checkbox--disabled .mdc-checkbox__mixedmark, .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__mixedmark {
    border-color: GrayText;
  }
}

.mdc-checkbox--anim-unchecked-checked .mdc-checkbox__background,
.mdc-checkbox--anim-unchecked-indeterminate .mdc-checkbox__background,
.mdc-checkbox--anim-checked-unchecked .mdc-checkbox__background,
.mdc-checkbox--anim-indeterminate-unchecked .mdc-checkbox__background {
  animation-duration: 180ms;
  animation-timing-function: linear;
}

.mdc-checkbox--anim-unchecked-checked .mdc-checkbox__checkmark-path {
  animation: mdc-checkbox-unchecked-checked-checkmark-path 180ms linear;
  transition: none;
}

.mdc-checkbox--anim-unchecked-indeterminate .mdc-checkbox__mixedmark {
  animation: mdc-checkbox-unchecked-indeterminate-mixedmark 90ms linear;
  transition: none;
}

.mdc-checkbox--anim-checked-unchecked .mdc-checkbox__checkmark-path {
  animation: mdc-checkbox-checked-unchecked-checkmark-path 90ms linear;
  transition: none;
}

.mdc-checkbox--anim-checked-indeterminate .mdc-checkbox__checkmark {
  animation: mdc-checkbox-checked-indeterminate-checkmark 90ms linear;
  transition: none;
}
.mdc-checkbox--anim-checked-indeterminate .mdc-checkbox__mixedmark {
  animation: mdc-checkbox-checked-indeterminate-mixedmark 90ms linear;
  transition: none;
}

.mdc-checkbox--anim-indeterminate-checked .mdc-checkbox__checkmark {
  animation: mdc-checkbox-indeterminate-checked-checkmark 500ms linear;
  transition: none;
}
.mdc-checkbox--anim-indeterminate-checked .mdc-checkbox__mixedmark {
  animation: mdc-checkbox-indeterminate-checked-mixedmark 500ms linear;
  transition: none;
}

.mdc-checkbox--anim-indeterminate-unchecked .mdc-checkbox__mixedmark {
  animation: mdc-checkbox-indeterminate-unchecked-mixedmark 300ms linear;
  transition: none;
}

.mdc-checkbox__native-control:checked ~ .mdc-checkbox__background,
.mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background {
  transition: border-color 90ms cubic-bezier(0, 0, 0.2, 1), background-color 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mdc-checkbox__native-control:checked ~ .mdc-checkbox__background > .mdc-checkbox__checkmark > .mdc-checkbox__checkmark-path,
.mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background > .mdc-checkbox__checkmark > .mdc-checkbox__checkmark-path {
  stroke-dashoffset: 0;
}

.mdc-checkbox__native-control:checked ~ .mdc-checkbox__background > .mdc-checkbox__checkmark {
  transition: opacity 180ms cubic-bezier(0, 0, 0.2, 1), transform 180ms cubic-bezier(0, 0, 0.2, 1);
  opacity: 1;
}
.mdc-checkbox__native-control:checked ~ .mdc-checkbox__background > .mdc-checkbox__mixedmark {
  transform: scaleX(1) rotate(-45deg);
}

.mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background > .mdc-checkbox__checkmark {
  transform: rotate(45deg);
  opacity: 0;
  transition: opacity 90ms cubic-bezier(0.4, 0, 0.6, 1), transform 90ms cubic-bezier(0.4, 0, 0.6, 1);
}
.mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background > .mdc-checkbox__mixedmark {
  transform: scaleX(1) rotate(0deg);
  opacity: 1;
}

@keyframes mdc-checkbox-unchecked-checked-checkmark-path {
  0%, 50% {
    stroke-dashoffset: 29.7833385;
  }
  50% {
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  100% {
    stroke-dashoffset: 0;
  }
}
@keyframes mdc-checkbox-unchecked-indeterminate-mixedmark {
  0%, 68.2% {
    transform: scaleX(0);
  }
  68.2% {
    animation-timing-function: cubic-bezier(0, 0, 0, 1);
  }
  100% {
    transform: scaleX(1);
  }
}
@keyframes mdc-checkbox-checked-unchecked-checkmark-path {
  from {
    animation-timing-function: cubic-bezier(0.4, 0, 1, 1);
    opacity: 1;
    stroke-dashoffset: 0;
  }
  to {
    opacity: 0;
    stroke-dashoffset: -29.7833385;
  }
}
@keyframes mdc-checkbox-checked-indeterminate-checkmark {
  from {
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    transform: rotate(0deg);
    opacity: 1;
  }
  to {
    transform: rotate(45deg);
    opacity: 0;
  }
}
@keyframes mdc-checkbox-indeterminate-checked-checkmark {
  from {
    animation-timing-function: cubic-bezier(0.14, 0, 0, 1);
    transform: rotate(45deg);
    opacity: 0;
  }
  to {
    transform: rotate(360deg);
    opacity: 1;
  }
}
@keyframes mdc-checkbox-checked-indeterminate-mixedmark {
  from {
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    transform: rotate(-45deg);
    opacity: 0;
  }
  to {
    transform: rotate(0deg);
    opacity: 1;
  }
}
@keyframes mdc-checkbox-indeterminate-checked-mixedmark {
  from {
    animation-timing-function: cubic-bezier(0.14, 0, 0, 1);
    transform: rotate(0deg);
    opacity: 1;
  }
  to {
    transform: rotate(315deg);
    opacity: 0;
  }
}
@keyframes mdc-checkbox-indeterminate-unchecked-mixedmark {
  0% {
    animation-timing-function: linear;
    transform: scaleX(1);
    opacity: 1;
  }
  32.8%, 100% {
    transform: scaleX(0);
    opacity: 0;
  }
}
.mat-mdc-checkbox {
  display: inline-block;
  position: relative;
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mat-mdc-checkbox-touch-target,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__native-control,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__ripple,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mat-mdc-checkbox-ripple::before,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__background,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__background > .mdc-checkbox__checkmark,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__background > .mdc-checkbox__checkmark > .mdc-checkbox__checkmark-path,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__background > .mdc-checkbox__mixedmark {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-checkbox label {
  cursor: pointer;
}
.mat-mdc-checkbox .mat-internal-form-field {
  color: var(--mat-checkbox-label-text-color, var(--mat-sys-on-surface));
  font-family: var(--mat-checkbox-label-text-font, var(--mat-sys-body-medium-font));
  line-height: var(--mat-checkbox-label-text-line-height, var(--mat-sys-body-medium-line-height));
  font-size: var(--mat-checkbox-label-text-size, var(--mat-sys-body-medium-size));
  letter-spacing: var(--mat-checkbox-label-text-tracking, var(--mat-sys-body-medium-tracking));
  font-weight: var(--mat-checkbox-label-text-weight, var(--mat-sys-body-medium-weight));
}
.mat-mdc-checkbox.mat-mdc-checkbox-disabled.mat-mdc-checkbox-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-checkbox.mat-mdc-checkbox-disabled.mat-mdc-checkbox-disabled-interactive input {
  cursor: default;
}
.mat-mdc-checkbox.mat-mdc-checkbox-disabled label {
  cursor: default;
  color: var(--mat-checkbox-disabled-label-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mat-mdc-checkbox.mat-mdc-checkbox-disabled label {
    color: GrayText;
  }
}
.mat-mdc-checkbox label:empty {
  display: none;
}
.mat-mdc-checkbox .mdc-checkbox__ripple {
  opacity: 0;
}

.mat-mdc-checkbox .mat-mdc-checkbox-ripple,
.mdc-checkbox__ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
}
.mat-mdc-checkbox .mat-mdc-checkbox-ripple:not(:empty),
.mdc-checkbox__ripple:not(:empty) {
  transform: translateZ(0);
}

.mat-mdc-checkbox-ripple .mat-ripple-element {
  opacity: 0.1;
}

.mat-mdc-checkbox-touch-target {
  position: absolute;
  top: 50%;
  left: 50%;
  height: var(--mat-checkbox-touch-target-size, 48px);
  width: var(--mat-checkbox-touch-target-size, 48px);
  transform: translate(-50%, -50%);
  display: var(--mat-checkbox-touch-target-display, block);
}

.mat-mdc-checkbox .mat-mdc-checkbox-ripple::before {
  border-radius: 50%;
}

.mdc-checkbox__native-control:focus-visible ~ .mat-focus-indicator::before {
  content: "";
}
`],encapsulation:2,changeDetection:0})}return t})(),We=(()=>{class t{static \u0275fac=function(c){return new(c||t)};static \u0275mod=Z({type:t});static \u0275inj=V({imports:[F,fe]})}return t})();var et=t=>["/contenedores",t],rt=(t,o)=>o.campo;function dt(t,o){t&1&&(a(0,"th",32),r(1,"Fecha"),i())}function mt(t,o){if(t&1&&(a(0,"td",33),r(1),oe(2,"date"),i()),t&2){let e=o.$implicit;m(),x(re(2,1,e.fecha,"dd-MM-yyyy HH:mm"))}}function lt(t,o){t&1&&(a(0,"th",32),r(1,"Contenedor"),i())}function st(t,o){if(t&1&&(a(0,"a",35),r(1),i()),t&2){let e=_().$implicit;l("routerLink",R(2,et,e.contenedorId)),m(),x(e.contenedorNumero)}}function ht(t,o){if(t&1&&(a(0,"a",35),r(1,"Ver contenedor"),i()),t&2){let e=_().$implicit;l("routerLink",R(1,et,e.contenedorId))}}function bt(t,o){t&1&&r(0," \u2014 ")}function kt(t,o){if(t&1&&(a(0,"td",34),A(1,st,2,4,"a",35)(2,ht,2,3,"a",35)(3,bt,1,0),i()),t&2){let e=o.$implicit;m(),w(e.contenedorId&&e.contenedorNumero?1:e.contenedorId?2:3)}}function ut(t,o){t&1&&(a(0,"th",32),r(1,"Qu\xE9 pas\xF3"),i())}function pt(t,o){if(t&1&&(a(0,"div",39)(1,"span",41),r(2),i(),a(3,"span",42),r(4),i(),a(5,"mat-icon",43),r(6,"arrow_forward"),i(),a(7,"span",44),r(8),i()()),t&2){let e=o.$implicit;m(2),T("",e.campo,":"),m(2),x(e.antes),m(4),x(e.despues)}}function _t(t,o){if(t&1&&(a(0,"pre",40),r(1),i()),t&2){let e=_().$implicit;m(),x(e.tecnico)}}function xt(t,o){if(t&1){let e=W();a(0,"td",36)(1,"div",37),r(2),a(3,"button",38),h("click",function(){let n=U(e).$implicit,d=_();return H(d.alternarTecnico(n.id))}),a(4,"mat-icon"),r(5),i()()(),J(6,pt,9,3,"div",39,rt),A(8,_t,2,1,"pre",40),i()}if(t&2){let e=o.$implicit,c=_();m(2),T(" ",e.titulo," "),m(3),x(c.expandidos().has(e.id)?"expand_less":"data_object"),m(),K(e.cambios),m(2),w(c.expandidos().has(e.id)?8:-1)}}function ft(t,o){t&1&&(a(0,"th",32),r(1,"Origen"),i())}function vt(t,o){if(t&1&&(a(0,"td",34)(1,"app-chip",45),r(2),i()()),t&2){let e=o.$implicit;m(),l("color",e.origen==="SISTEMA"?"neutral":"primary"),m(),T(" ",e.origen==="SISTEMA"?"Sistema":"T\xFA"," ")}}function gt(t,o){t&1&&u(0,"tr",46)}function yt(t,o){t&1&&u(0,"tr",47)}function Ct(t,o){if(t&1&&(a(0,"tr",48)(1,"td",49),r(2,"No hay acciones para mostrar con estos filtros."),i()()),t&2){let e=_();m(),y("colspan",e.columnas.length)}}var Ye=class t{auditService=b(Je);containerService=b(Ze);columnas=["fecha","contenedor","detalle","origen"];logs=k([]);expandidos=k(new Set);busqueda=k("");origen=k("TODOS");categoria=k("TODAS");desde=k("");hasta=k("");mostrarConsultas=k(!1);numeroPorContenedor=S(()=>new Map(this.containerService.lista().map(o=>[o.id,o.numeroContainer])));eventos=S(()=>this.logs().map(o=>Ke(o,this.numeroPorContenedor())));filtrados=S(()=>{let o=this.busqueda().trim().toLowerCase(),e=this.origen(),c=this.categoria(),n=this.desde()?new Date(this.desde()+"T00:00:00").getTime():null,d=this.hasta()?new Date(this.hasta()+"T23:59:59").getTime():null,g=this.mostrarConsultas();return this.eventos().filter(f=>{let N=new Date(f.fecha).getTime();return(g||f.categoria!=="CONSULTA")&&(e==="TODOS"||f.origen===e)&&(c==="TODAS"||f.categoria===c)&&(!n||N>=n)&&(!d||N<=d)&&(!o||(f.contenedorNumero??"").toLowerCase().includes(o)||f.titulo.toLowerCase().includes(o))})});ngOnInit(){this.auditService.getLogs({pageSize:200}).subscribe({next:o=>this.logs.set(o.items)})}limpiar(){this.busqueda.set(""),this.origen.set("TODOS"),this.categoria.set("TODAS"),this.desde.set(""),this.hasta.set(""),this.mostrarConsultas.set(!1)}alternarTecnico(o){this.expandidos.update(e=>{let c=new Set(e);return c.has(o)?c.delete(o):c.add(o),c})}static \u0275fac=function(e){return new(e||t)};static \u0275cmp=E({type:t,selectors:[["app-my-audit"]],decls:62,vars:9,consts:[[1,"pv-page"],[1,"pv-title-row"],[1,"pv-page-title"],[1,"pv-section-subtitle","historial-subtitulo"],[1,"pv-section","no-print"],[1,"pv-form-row"],["appearance","outline","subscriptSizing","dynamic",1,"pv-col-3"],["matInput","",3,"input","value"],["appearance","outline","subscriptSizing","dynamic",1,"pv-col-2"],[3,"selectionChange","value"],["value","TODOS"],["value","USUARIO"],["value","SISTEMA"],["value","TODAS"],["value","CONTENEDOR"],["value","MENSAJE"],["matInput","","type","date",3,"input","value"],[1,"pv-col-1","filter-actions"],["type","button","matIconButton","","matTooltip","Limpiar",1,"btn-icon-dark",3,"click"],[3,"change","checked"],["mat-table","",1,"pv-table-full","mat-elevation-z1",3,"dataSource"],["matColumnDef","fecha"],["mat-header-cell","",4,"matHeaderCellDef"],["mat-cell","","class","celda-fecha",4,"matCellDef"],["matColumnDef","contenedor"],["mat-cell","",4,"matCellDef"],["matColumnDef","detalle"],["mat-cell","","class","celda-detalle",4,"matCellDef"],["matColumnDef","origen"],["mat-header-row","",4,"matHeaderRowDef"],["mat-row","",4,"matRowDef","matRowDefColumns"],["class","mat-row",4,"matNoDataRow"],["mat-header-cell",""],["mat-cell","",1,"celda-fecha"],["mat-cell",""],[3,"routerLink"],["mat-cell","",1,"celda-detalle"],[1,"evento-titulo"],["type","button","matIconButton","","matTooltip","Ver datos t\xE9cnicos",1,"btn-tecnico",3,"click"],[1,"evento-cambio"],[1,"evento-tecnico"],[1,"cambio-campo"],[1,"cambio-antes"],[1,"cambio-flecha"],[1,"cambio-despues"],[3,"color"],["mat-header-row",""],["mat-row",""],[1,"mat-row"],[1,"mat-cell","pv-no-data-cell"]],template:function(e,c){e&1&&(a(0,"div",0)(1,"div",1)(2,"h4",2),r(3,"Mi historial"),i()(),a(4,"p",3),r(5,"Lo que hiciste sobre tus contenedores y lo que el sistema actualiz\xF3 por ti."),i(),a(6,"div",4)(7,"div",5)(8,"mat-form-field",6)(9,"mat-label"),r(10,"N\xB0 Contenedor o texto"),i(),a(11,"input",7),h("input",function(d){return c.busqueda.set(d.target.value)}),i()(),a(12,"mat-form-field",8)(13,"mat-label"),r(14,"Origen"),i(),a(15,"mat-select",9),h("selectionChange",function(d){return c.origen.set(d.value)}),a(16,"mat-option",10),r(17,"Todos"),i(),a(18,"mat-option",11),r(19,"Mis acciones"),i(),a(20,"mat-option",12),r(21,"Sistema"),i()()(),a(22,"mat-form-field",8)(23,"mat-label"),r(24,"Tipo"),i(),a(25,"mat-select",9),h("selectionChange",function(d){return c.categoria.set(d.value)}),a(26,"mat-option",13),r(27,"Todos"),i(),a(28,"mat-option",14),r(29,"Contenedores"),i(),a(30,"mat-option",15),r(31,"Mensajes"),i()()(),a(32,"mat-form-field",8)(33,"mat-label"),r(34,"Desde"),i(),a(35,"input",16),h("input",function(d){return c.desde.set(d.target.value)}),i()(),a(36,"mat-form-field",8)(37,"mat-label"),r(38,"Hasta"),i(),a(39,"input",16),h("input",function(d){return c.hasta.set(d.target.value)}),i()(),a(40,"div",17)(41,"button",18),h("click",function(){return c.limpiar()}),a(42,"mat-icon"),r(43,"filter_alt_off"),i()()()(),a(44,"mat-checkbox",19),h("change",function(d){return c.mostrarConsultas.set(d.checked)}),r(45," Mostrar tambi\xE9n cuando solo consult\xE9 un contenedor "),i()(),a(46,"table",20),C(47,21),v(48,dt,2,0,"th",22)(49,mt,3,4,"td",23),M(),C(50,24),v(51,lt,2,0,"th",22)(52,kt,4,1,"td",25),M(),C(53,26),v(54,ut,2,0,"th",22)(55,xt,9,3,"td",27),M(),C(56,28),v(57,ft,2,0,"th",22)(58,vt,3,2,"td",25),M(),v(59,gt,1,0,"tr",29)(60,yt,1,0,"tr",30)(61,Ct,3,1,"tr",31),i()()),e&2&&(m(11),l("value",c.busqueda()),m(4),l("value",c.origen()),m(10),l("value",c.categoria()),m(10),l("value",c.desde()),m(4),l("value",c.hasta()),m(5),l("checked",c.mostrarConsultas()),m(2),l("dataSource",c.filtrados()),m(13),l("matHeaderRowDef",c.columnas),m(),l("matRowDefColumns",c.columnas))},dependencies:[he,Ge,Le,Fe,Be,Ne,Pe,Ue,qe,Ve,He,je,$e,Ee,Me,Ce,Se,Te,Qe,Xe,xe,We,F,Ae,Ie,De,we,ze,Oe,Re,se],styles:[".historial-subtitulo[_ngcontent-%COMP%]{margin-top:-12px;margin-bottom:16px}.filter-actions[_ngcontent-%COMP%]{display:flex;justify-content:flex-end;align-items:flex-start;gap:.5rem}.celda-fecha[_ngcontent-%COMP%]{white-space:nowrap;vertical-align:top;padding-top:14px}.celda-detalle[_ngcontent-%COMP%]{padding-top:12px;padding-bottom:12px}.evento-titulo[_ngcontent-%COMP%]{display:flex;align-items:center;gap:4px;font-weight:500}.btn-tecnico[_ngcontent-%COMP%]{transform:scale(.8)}.evento-cambio[_ngcontent-%COMP%]{display:flex;align-items:center;flex-wrap:wrap;gap:6px;margin-top:4px;font-size:var(--pv-font-size-base);color:var(--mat-sys-on-surface-variant)}.cambio-campo[_ngcontent-%COMP%]{font-weight:500}.cambio-antes[_ngcontent-%COMP%]{text-decoration:line-through}.cambio-despues[_ngcontent-%COMP%]{color:var(--mat-sys-on-surface);font-weight:500}.cambio-flecha[_ngcontent-%COMP%]{font-size:16px;width:16px;height:16px}.evento-tecnico[_ngcontent-%COMP%]{margin:8px 0 0;padding:10px 12px;max-height:240px;overflow:auto;border-radius:6px;background-color:var(--mat-sys-surface-container);color:var(--mat-sys-on-surface);font-size:12px;white-space:pre-wrap;word-break:break-word}.pv-col-1[_ngcontent-%COMP%]{grid-column:span 1}"]})};export{Ye as MyAuditComponent};
