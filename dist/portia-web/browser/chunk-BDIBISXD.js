import{a as Mt}from"./chunk-RKHB2RWD.js";import"./chunk-UJ67CV2K.js";import{a as dt}from"./chunk-4EICX2KH.js";import{a as Ct}from"./chunk-FPQPLOUS.js";import{a as vt,b as yt}from"./chunk-Q366FHSI.js";import{b as ut,h as gt,i as ht,l as _t,p as ft,s as bt}from"./chunk-UF7TA4AN.js";import{h as pt}from"./chunk-MORLLCER.js";import{a as ct}from"./chunk-SXTOOIUZ.js";import"./chunk-YESKPGAC.js";import{a as re,b as se}from"./chunk-GRWFTTTG.js";import{a as ae,c as oe}from"./chunk-MX6HGW3E.js";import{B as ot,G as rt,H as st,I as mt,e as O,f as Ze,g as Je,j as ve,l as te,m as et,q as tt,u as nt,v as it,x as at,y as ne}from"./chunk-KUFUBEMO.js";import{b as $e,c as J,d as ee,e as Ke}from"./chunk-J7A45Z7A.js";import{B as lt,C as ie,e as Qe}from"./chunk-OU4S7T5N.js";import{$ as o,$b as M,Ab as s,Bb as l,Bc as Z,Cb as y,Db as fe,Eb as ze,Ec as g,F as ke,Jb as R,Kb as Ne,Nb as u,O as H,Ob as Le,P as _e,Pb as p,Q as Ie,Qb as be,Rb as $,Sa as c,Sb as He,Tb as Ve,Ub as A,Vb as B,X as V,Xa as Te,Ya as Re,Z as I,Zb as je,_a as U,a as z,ab as Ae,ac as Ye,bb as Be,bc as d,cc as C,dc as Xe,e as N,ea as f,ec as qe,fa as b,fb as h,ga as Ee,gb as G,hb as E,ia as j,ja as Y,kb as Oe,l as he,lc as Ue,ma as X,mb as Fe,na as q,oc as Ge,pc as We,ra as Se,tb as S,ub as P,vb as T,vc as K,xb as W,y as L,ya as x,yb as Q,z as we,za as Pe,zb as v}from"./chunk-4A6OWH22.js";import{a as ge,b as De}from"./chunk-CXQG75JR.js";var Ft=["mat-menu-item",""],zt=[[["mat-icon"],["","matMenuItemIcon",""]],"*"],Nt=["mat-icon, [matMenuItemIcon]","*"];function Lt(i,m){i&1&&(Ee(),s(0,"svg",2),y(1,"polygon",3),l())}var Ht=["*"];function Vt(i,m){if(i&1){let e=R();fe(0,"div",0),Le("click",function(){f(e);let n=p();return b(n.closed.emit("click"))})("animationstart",function(n){f(e);let a=p();return b(a._onAnimationStart(n.animationName))})("animationend",function(n){f(e);let a=p();return b(a._onAnimationDone(n.animationName))})("animationcancel",function(n){f(e);let a=p();return b(a._onAnimationDone(n.animationName))}),fe(1,"div",1),$(2),ze()()}if(i&2){let e=p();Ye(e._classList),M("mat-menu-panel-animations-disabled",e._animationsDisabled)("mat-menu-panel-exit-animation",e._panelAnimationState==="void")("mat-menu-panel-animating",e._isAnimating()),Ne("id",e.panelId),S("aria-label",e.ariaLabel||null)("aria-labelledby",e.ariaLabelledby||null)("aria-describedby",e.ariaDescribedby||null)}}var Ce=new I("MAT_MENU_PANEL"),F=(()=>{class i{_elementRef=o(x);_document=o(Y);_focusMonitor=o(ve);_parentMenu=o(Ce,{optional:!0});_changeDetectorRef=o(Z);role="menuitem";disabled=!1;disableRipple=!1;_hovered=new N;_focused=new N;_highlighted=!1;_triggersSubmenu=!1;constructor(){o(te).load(st),this._parentMenu?.addItem?.(this)}focus(e,t){this._focusMonitor&&e?this._focusMonitor.focusVia(this._getHostElement(),e,t):this._getHostElement().focus(t),this._focused.next(this)}ngAfterViewInit(){this._focusMonitor&&this._focusMonitor.monitor(this._elementRef,!1)}ngOnDestroy(){this._focusMonitor&&this._focusMonitor.stopMonitoring(this._elementRef),this._parentMenu&&this._parentMenu.removeItem&&this._parentMenu.removeItem(this),this._hovered.complete(),this._focused.complete()}_getTabIndex(){return this.disabled?"-1":"0"}_getHostElement(){return this._elementRef.nativeElement}_checkDisabled(e){this.disabled&&(e.preventDefault(),e.stopPropagation())}_handleMouseEnter(){this._hovered.next(this)}getLabel(){let e=this._elementRef.nativeElement.cloneNode(!0),t=e.querySelectorAll("mat-icon, .material-icons");for(let n=0;n<t.length;n++)t[n].remove();return e.textContent?.trim()||""}_setHighlighted(e){this._highlighted=e,this._changeDetectorRef.markForCheck()}_setTriggersSubmenu(e){this._triggersSubmenu=e,this._changeDetectorRef.markForCheck()}_hasFocus(){return this._document&&this._document.activeElement===this._getHostElement()}static \u0275fac=function(t){return new(t||i)};static \u0275cmp=h({type:i,selectors:[["","mat-menu-item",""]],hostAttrs:[1,"mat-mdc-menu-item","mat-focus-indicator"],hostVars:8,hostBindings:function(t,n){t&1&&u("click",function(r){return n._checkDisabled(r)})("mouseenter",function(){return n._handleMouseEnter()}),t&2&&(S("role",n.role)("tabindex",n._getTabIndex())("aria-disabled",n.disabled)("disabled",n.disabled||null),M("mat-mdc-menu-item-highlighted",n._highlighted)("mat-mdc-menu-item-submenu-trigger",n._triggersSubmenu))},inputs:{role:"role",disabled:[2,"disabled","disabled",g],disableRipple:[2,"disableRipple","disableRipple",g]},exportAs:["matMenuItem"],attrs:Ft,ngContentSelectors:Nt,decls:5,vars:3,consts:[[1,"mat-mdc-menu-item-text"],["matRipple","",1,"mat-mdc-menu-ripple",3,"matRippleDisabled","matRippleTrigger"],["viewBox","0 0 5 10","focusable","false","aria-hidden","true",1,"mat-mdc-menu-submenu-icon"],["points","0,0 5,5 0,10"]],template:function(t,n){t&1&&(be(zt),$(0),s(1,"span",0),$(2,1),l(),y(3,"div",1),P(4,Lt,2,0,":svg:svg",2)),t&2&&(c(3),v("matRippleDisabled",n.disableRipple||n.disabled)("matRippleTrigger",n._getHostElement()),c(),T(n._triggersSubmenu?4:-1))},dependencies:[rt],encapsulation:2,changeDetection:0})}return i})();var jt=new I("MatMenuContent");var Yt=new I("mat-menu-default-options",{providedIn:"root",factory:()=>({overlapTrigger:!1,xPosition:"after",yPosition:"below",backdropClass:"cdk-overlay-transparent-backdrop"})}),ye="_mat-menu-enter",le="_mat-menu-exit",w=(()=>{class i{_elementRef=o(x);_changeDetectorRef=o(Z);_injector=o(j);_keyManager;_xPosition;_yPosition;_firstItemFocusRef;_exitFallbackTimeout;_animationsDisabled=O();_allItems;_directDescendantItems=new Pe;_classList={};_panelAnimationState="void";_animationDone=new N;_isAnimating=Se(!1);parentMenu;direction;overlayPanelClass;backdropClass;ariaLabel;ariaLabelledby;ariaDescribedby;get xPosition(){return this._xPosition}set xPosition(e){this._xPosition=e,this.setPositionClasses()}get yPosition(){return this._yPosition}set yPosition(e){this._yPosition=e,this.setPositionClasses()}templateRef;items;lazyContent;overlapTrigger=!1;hasBackdrop;set panelClass(e){let t=this._previousPanelClass,n=ge({},this._classList);t&&t.length&&t.split(" ").forEach(a=>{n[a]=!1}),this._previousPanelClass=e,e&&e.length&&(e.split(" ").forEach(a=>{n[a]=!0}),this._elementRef.nativeElement.className=""),this._classList=n}_previousPanelClass;get classList(){return this.panelClass}set classList(e){this.panelClass=e}closed=new X;close=this.closed;panelId=o(ne).getId("mat-menu-panel-");constructor(){let e=o(Yt);this.overlayPanelClass=e.overlayPanelClass||"",this._xPosition=e.xPosition,this._yPosition=e.yPosition,this.backdropClass=e.backdropClass,this.overlapTrigger=e.overlapTrigger,this.hasBackdrop=e.hasBackdrop}ngOnInit(){this.setPositionClasses()}ngAfterContentInit(){this._updateDirectDescendants(),this._keyManager=new at(this._directDescendantItems).withWrap().withTypeAhead().withHomeAndEnd(),this._keyManager.tabOut.subscribe(()=>this.closed.emit("tab")),this._directDescendantItems.changes.pipe(H(this._directDescendantItems),_e(e=>L(...e.map(t=>t._focused)))).subscribe(e=>this._keyManager.updateActiveItem(e)),this._directDescendantItems.changes.subscribe(e=>{let t=this._keyManager;if(this._panelAnimationState==="enter"&&t.activeItem?._hasFocus()){let n=e.toArray(),a=Math.max(0,Math.min(n.length-1,t.activeItemIndex||0));n[a]&&!n[a].disabled?t.setActiveItem(a):t.setNextItemActive()}})}ngOnDestroy(){this._keyManager?.destroy(),this._directDescendantItems.destroy(),this.closed.complete(),this._firstItemFocusRef?.destroy(),clearTimeout(this._exitFallbackTimeout)}_hovered(){return this._directDescendantItems.changes.pipe(H(this._directDescendantItems),_e(t=>L(...t.map(n=>n._hovered))))}addItem(e){}removeItem(e){}_handleKeydown(e){let t=e.keyCode,n=this._keyManager;switch(t){case 27:it(e)||(e.preventDefault(),this.closed.emit("keydown"));break;case 37:this.parentMenu&&this.direction==="ltr"&&this.closed.emit("keydown");break;case 39:this.parentMenu&&this.direction==="rtl"&&this.closed.emit("keydown");break;default:(t===38||t===40)&&n.setFocusOrigin("keyboard"),n.onKeydown(e);return}}focusFirstItem(e="program"){this._firstItemFocusRef?.destroy(),this._firstItemFocusRef=Te(()=>{let t=this._resolvePanel();if(!t||!t.contains(document.activeElement)){let n=this._keyManager;n.setFocusOrigin(e).setFirstItemActive(),!n.activeItem&&t&&t.focus()}},{injector:this._injector})}resetActiveItem(){this._keyManager.setActiveItem(-1)}setElevation(e){}setPositionClasses(e=this.xPosition,t=this.yPosition){this._classList=De(ge({},this._classList),{"mat-menu-before":e==="before","mat-menu-after":e==="after","mat-menu-above":t==="above","mat-menu-below":t==="below"}),this._changeDetectorRef.markForCheck()}_onAnimationDone(e){let t=e===le;(t||e===ye)&&(t&&(clearTimeout(this._exitFallbackTimeout),this._exitFallbackTimeout=void 0),this._animationDone.next(t?"void":"enter"),this._isAnimating.set(!1))}_onAnimationStart(e){(e===ye||e===le)&&this._isAnimating.set(!0)}_setIsOpen(e){if(this._panelAnimationState=e?"enter":"void",e){if(this._keyManager.activeItemIndex===0){let t=this._resolvePanel();t&&(t.scrollTop=0)}}else this._animationsDisabled||(this._exitFallbackTimeout=setTimeout(()=>this._onAnimationDone(le),200));this._animationsDisabled&&setTimeout(()=>{this._onAnimationDone(e?ye:le)}),this._changeDetectorRef.markForCheck()}_updateDirectDescendants(){this._allItems.changes.pipe(H(this._allItems)).subscribe(e=>{this._directDescendantItems.reset(e.filter(t=>t._parentMenu===this)),this._directDescendantItems.notifyOnChanges()})}_resolvePanel(){let e=null;return this._directDescendantItems.length&&(e=this._directDescendantItems.first._getHostElement().closest('[role="menu"]')),e}static \u0275fac=function(t){return new(t||i)};static \u0275cmp=h({type:i,selectors:[["mat-menu"]],contentQueries:function(t,n,a){if(t&1&&He(a,jt,5)(a,F,5)(a,F,4),t&2){let r;A(r=B())&&(n.lazyContent=r.first),A(r=B())&&(n._allItems=r),A(r=B())&&(n.items=r)}},viewQuery:function(t,n){if(t&1&&Ve(Re,5),t&2){let a;A(a=B())&&(n.templateRef=a.first)}},hostVars:3,hostBindings:function(t,n){t&2&&S("aria-label",null)("aria-labelledby",null)("aria-describedby",null)},inputs:{backdropClass:"backdropClass",ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],ariaDescribedby:[0,"aria-describedby","ariaDescribedby"],xPosition:"xPosition",yPosition:"yPosition",overlapTrigger:[2,"overlapTrigger","overlapTrigger",g],hasBackdrop:[2,"hasBackdrop","hasBackdrop",e=>e==null?null:g(e)],panelClass:[0,"class","panelClass"],classList:"classList"},outputs:{closed:"closed",close:"close"},exportAs:["matMenu"],features:[Ue([{provide:Ce,useExisting:i}])],ngContentSelectors:Ht,decls:1,vars:0,consts:[["tabindex","-1","role","menu",1,"mat-mdc-menu-panel",3,"click","animationstart","animationend","animationcancel","id"],[1,"mat-mdc-menu-content"]],template:function(t,n){t&1&&(be(),Fe(0,Vt,3,12,"ng-template"))},styles:[`mat-menu {
  display: none;
}

.mat-mdc-menu-content {
  margin: 0;
  padding: 8px 0;
  outline: 0;
}
.mat-mdc-menu-content,
.mat-mdc-menu-content .mat-mdc-menu-item .mat-mdc-menu-item-text {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  flex: 1;
  white-space: normal;
  font-family: var(--mat-menu-item-label-text-font, var(--mat-sys-label-large-font));
  line-height: var(--mat-menu-item-label-text-line-height, var(--mat-sys-label-large-line-height));
  font-size: var(--mat-menu-item-label-text-size, var(--mat-sys-label-large-size));
  letter-spacing: var(--mat-menu-item-label-text-tracking, var(--mat-sys-label-large-tracking));
  font-weight: var(--mat-menu-item-label-text-weight, var(--mat-sys-label-large-weight));
}

@keyframes _mat-menu-enter {
  from {
    opacity: 0;
    transform: scale(0.8);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes _mat-menu-exit {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
.mat-mdc-menu-panel {
  min-width: 112px;
  max-width: 280px;
  overflow: auto;
  box-sizing: border-box;
  outline: 0;
  animation: _mat-menu-enter 120ms cubic-bezier(0, 0, 0.2, 1);
  border-radius: var(--mat-menu-container-shape, var(--mat-sys-corner-extra-small));
  background-color: var(--mat-menu-container-color, var(--mat-sys-surface-container));
  box-shadow: var(--mat-menu-container-elevation-shadow, 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12));
  will-change: transform, opacity;
}
.mat-mdc-menu-panel.mat-menu-panel-exit-animation {
  animation: _mat-menu-exit 100ms 25ms linear forwards;
}
.mat-mdc-menu-panel.mat-menu-panel-animations-disabled {
  animation: none;
}
.mat-mdc-menu-panel.mat-menu-panel-animating {
  pointer-events: none;
}
.mat-mdc-menu-panel.mat-menu-panel-animating:has(.mat-mdc-menu-content:empty) {
  display: none;
}
@media (forced-colors: active) {
  .mat-mdc-menu-panel {
    outline: solid 1px;
  }
}
.mat-mdc-menu-panel .mat-divider {
  border-top-color: var(--mat-menu-divider-color, var(--mat-sys-surface-variant));
  margin-bottom: var(--mat-menu-divider-bottom-spacing, 8px);
  margin-top: var(--mat-menu-divider-top-spacing, 8px);
}

.mat-mdc-menu-item {
  display: flex;
  position: relative;
  align-items: center;
  justify-content: flex-start;
  overflow: hidden;
  padding: 0;
  cursor: pointer;
  width: 100%;
  text-align: left;
  box-sizing: border-box;
  color: inherit;
  font-size: inherit;
  background: none;
  text-decoration: none;
  margin: 0;
  min-height: 48px;
  padding-left: var(--mat-menu-item-leading-spacing, 12px);
  padding-right: var(--mat-menu-item-trailing-spacing, 12px);
  -webkit-user-select: none;
  user-select: none;
  cursor: pointer;
  outline: none;
  border: none;
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-menu-item::-moz-focus-inner {
  border: 0;
}
[dir=rtl] .mat-mdc-menu-item {
  padding-left: var(--mat-menu-item-trailing-spacing, 12px);
  padding-right: var(--mat-menu-item-leading-spacing, 12px);
}
.mat-mdc-menu-item:has(.material-icons, mat-icon, [matButtonIcon]) {
  padding-left: var(--mat-menu-item-with-icon-leading-spacing, 12px);
  padding-right: var(--mat-menu-item-with-icon-trailing-spacing, 12px);
}
[dir=rtl] .mat-mdc-menu-item:has(.material-icons, mat-icon, [matButtonIcon]) {
  padding-left: var(--mat-menu-item-with-icon-trailing-spacing, 12px);
  padding-right: var(--mat-menu-item-with-icon-leading-spacing, 12px);
}
.mat-mdc-menu-item, .mat-mdc-menu-item:visited, .mat-mdc-menu-item:link {
  color: var(--mat-menu-item-label-text-color, var(--mat-sys-on-surface));
}
.mat-mdc-menu-item .mat-icon-no-color,
.mat-mdc-menu-item .mat-mdc-menu-submenu-icon {
  color: var(--mat-menu-item-icon-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-menu-item[disabled] {
  cursor: default;
  opacity: 0.38;
}
.mat-mdc-menu-item[disabled]::after {
  display: block;
  position: absolute;
  content: "";
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
}
.mat-mdc-menu-item:focus {
  outline: 0;
}
.mat-mdc-menu-item .mat-icon {
  flex-shrink: 0;
  margin-right: var(--mat-menu-item-spacing, 12px);
  height: var(--mat-menu-item-icon-size, 24px);
  width: var(--mat-menu-item-icon-size, 24px);
}
[dir=rtl] .mat-mdc-menu-item {
  text-align: right;
}
[dir=rtl] .mat-mdc-menu-item .mat-icon {
  margin-right: 0;
  margin-left: var(--mat-menu-item-spacing, 12px);
}
.mat-mdc-menu-item:not([disabled]):hover {
  background-color: var(--mat-menu-item-hover-state-layer-color, color-mix(in srgb, var(--mat-sys-on-surface) calc(var(--mat-sys-hover-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-menu-item:not([disabled]).cdk-program-focused, .mat-mdc-menu-item:not([disabled]).cdk-keyboard-focused, .mat-mdc-menu-item:not([disabled]).mat-mdc-menu-item-highlighted {
  background-color: var(--mat-menu-item-focus-state-layer-color, color-mix(in srgb, var(--mat-sys-on-surface) calc(var(--mat-sys-focus-state-layer-opacity) * 100%), transparent));
}
@media (forced-colors: active) {
  .mat-mdc-menu-item {
    margin-top: 1px;
  }
}

.mat-mdc-menu-submenu-icon {
  width: var(--mat-menu-item-icon-size, 24px);
  height: 10px;
  fill: currentColor;
  padding-left: var(--mat-menu-item-spacing, 12px);
}
[dir=rtl] .mat-mdc-menu-submenu-icon {
  padding-right: var(--mat-menu-item-spacing, 12px);
  padding-left: 0;
}
[dir=rtl] .mat-mdc-menu-submenu-icon polygon {
  transform: scaleX(-1);
  transform-origin: center;
}
@media (forced-colors: active) {
  .mat-mdc-menu-submenu-icon {
    fill: CanvasText;
  }
}

.mat-mdc-menu-item .mat-mdc-menu-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}
`],encapsulation:2,changeDetection:0})}return i})(),Xt=new I("mat-menu-scroll-strategy",{providedIn:"root",factory:()=>{let i=o(j);return()=>gt(i)}});var D=new WeakMap,qt=(()=>{class i{_canHaveBackdrop;_element=o(x);_viewContainerRef=o(Be);_menuItemInstance=o(F,{optional:!0,self:!0});_dir=o(lt,{optional:!0});_focusMonitor=o(ve);_ngZone=o(q);_injector=o(j);_scrollStrategy=o(Xt);_changeDetectorRef=o(Z);_animationsDisabled=O();_portal;_overlayRef=null;_menuOpen=!1;_closingActionsSubscription=z.EMPTY;_menuCloseSubscription=z.EMPTY;_pendingRemoval;_parentMaterialMenu;_parentInnerPadding;_openedBy=void 0;get _menu(){return this._menuInternal}set _menu(e){e!==this._menuInternal&&(this._menuInternal=e,this._menuCloseSubscription.unsubscribe(),e&&(this._parentMaterialMenu,this._menuCloseSubscription=e.close.subscribe(t=>{this._destroyMenu(t),(t==="click"||t==="tab")&&this._parentMaterialMenu&&this._parentMaterialMenu.closed.emit(t)})),this._menuItemInstance?._setTriggersSubmenu(this._triggersSubmenu()))}_menuInternal=null;constructor(e){this._canHaveBackdrop=e;let t=o(Ce,{optional:!0});this._parentMaterialMenu=t instanceof w?t:void 0}ngOnDestroy(){this._menu&&this._ownsMenu(this._menu)&&D.delete(this._menu),this._pendingRemoval?.unsubscribe(),this._menuCloseSubscription.unsubscribe(),this._closingActionsSubscription.unsubscribe(),this._overlayRef&&(this._overlayRef.dispose(),this._overlayRef=null)}get menuOpen(){return this._menuOpen}get dir(){return this._dir&&this._dir.value==="rtl"?"rtl":"ltr"}_triggersSubmenu(){return!!(this._menuItemInstance&&this._parentMaterialMenu&&this._menu)}_closeMenu(){this._menu?.close.emit()}_openMenu(e){if(this._triggerIsAriaDisabled())return;let t=this._menu;if(this._menuOpen||!t)return;this._pendingRemoval?.unsubscribe();let n=D.get(t);D.set(t,this),n&&n!==this&&n._closeMenu();let a=this._createOverlay(t),r=a.getConfig(),_=r.positionStrategy;this._setPosition(t,_),this._canHaveBackdrop?r.hasBackdrop=t.hasBackdrop==null?!this._triggersSubmenu():t.hasBackdrop:r.hasBackdrop=t.hasBackdrop??!1,a.hasAttached()||(a.attach(this._getPortal(t)),t.lazyContent?.attach(this.menuData)),this._closingActionsSubscription=this._menuClosingActions().subscribe(()=>this._closeMenu()),t.parentMenu=this._triggersSubmenu()?this._parentMaterialMenu:void 0,t.direction=this.dir,e&&t.focusFirstItem(this._openedBy||"program"),this._setIsMenuOpen(!0),t instanceof w&&(t._setIsOpen(!0),t._directDescendantItems.changes.pipe(Ie(t.close)).subscribe(()=>{_.withLockedPosition(!1).reapplyLastPosition(),_.withLockedPosition(!0)}))}focus(e,t){this._focusMonitor&&e?this._focusMonitor.focusVia(this._element,e,t):this._element.nativeElement.focus(t)}_destroyMenu(e){let t=this._overlayRef,n=this._menu;!t||!this.menuOpen||(this._closingActionsSubscription.unsubscribe(),this._pendingRemoval?.unsubscribe(),n instanceof w&&this._ownsMenu(n)?(this._pendingRemoval=n._animationDone.pipe(ke(1)).subscribe(()=>{t.detach(),D.has(n)||n.lazyContent?.detach()}),n._setIsOpen(!1)):(t.detach(),n?.lazyContent?.detach()),n&&this._ownsMenu(n)&&D.delete(n),this.restoreFocus&&(e==="keydown"||!this._openedBy||!this._triggersSubmenu())&&this.focus(this._openedBy),this._openedBy=void 0,this._setIsMenuOpen(!1))}_setIsMenuOpen(e){e!==this._menuOpen&&(this._menuOpen=e,this._menuOpen?this.menuOpened.emit():this.menuClosed.emit(),this._triggersSubmenu()&&this._menuItemInstance._setHighlighted(e),this._changeDetectorRef.markForCheck())}_createOverlay(e){if(!this._overlayRef){let t=this._getOverlayConfig(e);this._subscribeToPositions(e,t.positionStrategy),this._overlayRef=ft(this._injector,t),this._overlayRef.keydownEvents().subscribe(n=>{this._menu instanceof w&&this._menu._handleKeydown(n)})}return this._overlayRef}_getOverlayConfig(e){return new ht({positionStrategy:_t(this._injector,this._getOverlayOrigin()).withLockedPosition().withGrowAfterOpen().withTransformOriginOn(".mat-menu-panel, .mat-mdc-menu-panel"),backdropClass:e.backdropClass||"cdk-overlay-transparent-backdrop",panelClass:e.overlayPanelClass,scrollStrategy:this._scrollStrategy(),direction:this._dir||"ltr",disableAnimations:this._animationsDisabled})}_subscribeToPositions(e,t){e.setPositionClasses&&t.positionChanges.subscribe(n=>{this._ngZone.run(()=>{let a=n.connectionPair.overlayX==="start"?"after":"before",r=n.connectionPair.overlayY==="top"?"below":"above";e.setPositionClasses(a,r)})})}_setPosition(e,t){let[n,a]=e.xPosition==="before"?["end","start"]:["start","end"],[r,_]=e.yPosition==="above"?["bottom","top"]:["top","bottom"],[ce,de]=[r,_],[ue,pe]=[n,a],k=0;if(this._triggersSubmenu()){if(pe=n=e.xPosition==="before"?"start":"end",a=ue=n==="end"?"start":"end",this._parentMaterialMenu){if(this._parentInnerPadding==null){let xe=this._parentMaterialMenu.items.first;this._parentInnerPadding=xe?xe._getHostElement().offsetTop:0}k=r==="bottom"?this._parentInnerPadding:-this._parentInnerPadding}}else e.overlapTrigger||(ce=r==="top"?"bottom":"top",de=_==="top"?"bottom":"top");t.withPositions([{originX:n,originY:ce,overlayX:ue,overlayY:r,offsetY:k},{originX:a,originY:ce,overlayX:pe,overlayY:r,offsetY:k},{originX:n,originY:de,overlayX:ue,overlayY:_,offsetY:-k},{originX:a,originY:de,overlayX:pe,overlayY:_,offsetY:-k}])}_menuClosingActions(){let e=this._getOutsideClickStream(this._overlayRef),t=this._overlayRef.detachments(),n=this._parentMaterialMenu?this._parentMaterialMenu.closed:he(),a=this._parentMaterialMenu?this._parentMaterialMenu._hovered().pipe(we(r=>this._menuOpen&&r!==this._menuItemInstance)):he();return L(e,n,a,t)}_getPortal(e){return(!this._portal||this._portal.templateRef!==e.templateRef)&&(this._portal=new ut(e.templateRef,this._viewContainerRef)),this._portal}_ownsMenu(e){return D.get(e)===this}_triggerIsAriaDisabled(){return g(this._element.nativeElement.getAttribute("aria-disabled"))}static \u0275fac=function(t){Ae()};static \u0275dir=E({type:i})}return i})(),wt=(()=>{class i extends qt{_cleanupTouchstart;_hoverSubscription=z.EMPTY;get _deprecatedMatMenuTriggerFor(){return this.menu}set _deprecatedMatMenuTriggerFor(e){this.menu=e}get menu(){return this._menu}set menu(e){this._menu=e}menuData;restoreFocus=!0;menuOpened=new X;onMenuOpen=this.menuOpened;menuClosed=new X;onMenuClose=this.menuClosed;constructor(){super(!0);let e=o(U);this._cleanupTouchstart=e.listen(this._element.nativeElement,"touchstart",t=>{Je(t)||(this._openedBy="touch")},{passive:!0})}triggersSubmenu(){return super._triggersSubmenu()}toggleMenu(){return this.menuOpen?this.closeMenu():this.openMenu()}openMenu(){this._openMenu(!0)}closeMenu(){this._closeMenu()}updatePosition(){this._overlayRef?.updatePosition()}ngAfterContentInit(){this._handleHover()}ngOnDestroy(){super.ngOnDestroy(),this._cleanupTouchstart(),this._hoverSubscription.unsubscribe()}_getOverlayOrigin(){return this._element}_getOutsideClickStream(e){return e.backdropClick()}_handleMousedown(e){Ze(e)||(this._openedBy=e.button===0?"mouse":void 0,this.triggersSubmenu()&&e.preventDefault())}_handleKeydown(e){let t=e.keyCode;(t===13||t===32)&&(this._openedBy="keyboard"),this.triggersSubmenu()&&(t===39&&this.dir==="ltr"||t===37&&this.dir==="rtl")&&(this._openedBy="keyboard",this.openMenu())}_handleClick(e){this.triggersSubmenu()?(e.stopPropagation(),this.openMenu()):this.toggleMenu()}_handleHover(){this.triggersSubmenu()&&this._parentMaterialMenu&&(this._hoverSubscription=this._parentMaterialMenu._hovered().subscribe(e=>{e===this._menuItemInstance&&!e.disabled&&this._parentMaterialMenu?._panelAnimationState!=="void"&&(this._openedBy="mouse",this._openMenu(!1))}))}static \u0275fac=function(t){return new(t||i)};static \u0275dir=E({type:i,selectors:[["","mat-menu-trigger-for",""],["","matMenuTriggerFor",""]],hostAttrs:[1,"mat-mdc-menu-trigger"],hostVars:3,hostBindings:function(t,n){t&1&&u("click",function(r){return n._handleClick(r)})("mousedown",function(r){return n._handleMousedown(r)})("keydown",function(r){return n._handleKeydown(r)}),t&2&&S("aria-haspopup",n.menu?"menu":null)("aria-expanded",n.menuOpen)("aria-controls",n.menuOpen?n.menu==null?null:n.menu.panelId:null)},inputs:{_deprecatedMatMenuTriggerFor:[0,"mat-menu-trigger-for","_deprecatedMatMenuTriggerFor"],menu:[0,"matMenuTriggerFor","menu"],menuData:[0,"matMenuTriggerData","menuData"],restoreFocus:[0,"matMenuTriggerRestoreFocus","restoreFocus"]},outputs:{menuOpened:"menuOpened",onMenuOpen:"onMenuOpen",menuClosed:"menuClosed",onMenuClose:"onMenuClose"},exportAs:["matMenuTrigger"],features:[Oe]})}return i})();var kt=(()=>{class i{static \u0275fac=function(t){return new(t||i)};static \u0275mod=G({type:i});static \u0275inj=V({imports:[mt,bt,ie,pt]})}return i})();var It="mat-badge-content",Gt=(()=>{class i{static \u0275fac=function(t){return new(t||i)};static \u0275cmp=h({type:i,selectors:[["ng-component"]],decls:0,vars:0,template:function(t,n){},styles:[`.mat-badge {
  position: relative;
}
.mat-badge.mat-badge {
  overflow: visible;
}

.mat-badge-content {
  position: absolute;
  text-align: center;
  display: inline-block;
  transition: transform 200ms ease-in-out;
  transform: scale(0.6);
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  box-sizing: border-box;
  pointer-events: none;
  background-color: var(--mat-badge-background-color, var(--mat-sys-error));
  color: var(--mat-badge-text-color, var(--mat-sys-on-error));
  font-family: var(--mat-badge-text-font, var(--mat-sys-label-small-font));
  font-weight: var(--mat-badge-text-weight, var(--mat-sys-label-small-weight));
  border-radius: var(--mat-badge-container-shape, var(--mat-sys-corner-full));
}
.mat-badge-above .mat-badge-content {
  bottom: 100%;
}
.mat-badge-below .mat-badge-content {
  top: 100%;
}
.mat-badge-before .mat-badge-content {
  right: 100%;
}
[dir=rtl] .mat-badge-before .mat-badge-content {
  right: auto;
  left: 100%;
}
.mat-badge-after .mat-badge-content {
  left: 100%;
}
[dir=rtl] .mat-badge-after .mat-badge-content {
  left: auto;
  right: 100%;
}
@media (forced-colors: active) {
  .mat-badge-content {
    outline: solid 1px;
    border-radius: 0;
  }
}

.mat-badge-disabled .mat-badge-content {
  background-color: var(--mat-badge-disabled-state-background-color, color-mix(in srgb, var(--mat-sys-error) 38%, transparent));
  color: var(--mat-badge-disabled-state-text-color, var(--mat-sys-on-error));
}

.mat-badge-hidden .mat-badge-content {
  display: none;
}

.ng-animate-disabled .mat-badge-content,
.mat-badge-content._mat-animation-noopable {
  transition: none;
}

.mat-badge-content.mat-badge-active {
  transform: none;
}

.mat-badge-small .mat-badge-content {
  width: var(--mat-badge-legacy-small-size-container-size, unset);
  height: var(--mat-badge-legacy-small-size-container-size, unset);
  min-width: var(--mat-badge-small-size-container-size, 6px);
  min-height: var(--mat-badge-small-size-container-size, 6px);
  line-height: var(--mat-badge-small-size-line-height, 6px);
  padding: var(--mat-badge-small-size-container-padding, 0);
  font-size: var(--mat-badge-small-size-text-size, 0);
  margin: var(--mat-badge-small-size-container-offset, -6px 0);
}
.mat-badge-small.mat-badge-overlap .mat-badge-content {
  margin: var(--mat-badge-small-size-container-overlap-offset, -6px);
}

.mat-badge-medium .mat-badge-content {
  width: var(--mat-badge-legacy-container-size, unset);
  height: var(--mat-badge-legacy-container-size, unset);
  min-width: var(--mat-badge-container-size, 16px);
  min-height: var(--mat-badge-container-size, 16px);
  line-height: var(--mat-badge-line-height, 16px);
  padding: var(--mat-badge-container-padding, 0 4px);
  font-size: var(--mat-badge-text-size, var(--mat-sys-label-small-size));
  margin: var(--mat-badge-container-offset, -12px 0);
}
.mat-badge-medium.mat-badge-overlap .mat-badge-content {
  margin: var(--mat-badge-container-overlap-offset, -12px);
}

.mat-badge-large .mat-badge-content {
  width: var(--mat-badge-legacy-large-size-container-size, unset);
  height: var(--mat-badge-legacy-large-size-container-size, unset);
  min-width: var(--mat-badge-large-size-container-size, 16px);
  min-height: var(--mat-badge-large-size-container-size, 16px);
  line-height: var(--mat-badge-large-size-line-height, 16px);
  padding: var(--mat-badge-large-size-container-padding, 0 4px);
  font-size: var(--mat-badge-large-size-text-size, var(--mat-sys-label-small-size));
  margin: var(--mat-badge-large-size-container-offset, -12px 0);
}
.mat-badge-large.mat-badge-overlap .mat-badge-content {
  margin: var(--mat-badge-large-size-container-overlap-offset, -12px);
}
`],encapsulation:2,changeDetection:0})}return i})(),Et=(()=>{class i{_ngZone=o(q);_elementRef=o(x);_ariaDescriber=o(ot);_renderer=o(U);_animationsDisabled=O();_idGenerator=o(ne);get color(){return this._color}set color(e){this._setColor(e),this._color=e}_color="primary";overlap=!0;disabled=!1;position="above after";get content(){return this._content}set content(e){this._updateRenderedContent(e)}_content;get description(){return this._description}set description(e){this._updateDescription(e)}_description;size="medium";hidden=!1;_badgeElement;_inlineBadgeDescription;_isInitialized=!1;_interactivityChecker=o(tt);_document=o(Y);constructor(){let e=o(te);e.load(Gt),e.load(et)}isAbove(){return this.position.indexOf("below")===-1}isAfter(){return this.position.indexOf("before")===-1}getBadgeElement(){return this._badgeElement}ngOnInit(){this._clearExistingBadges(),this.content&&!this._badgeElement&&(this._badgeElement=this._createBadgeElement(),this._updateRenderedContent(this.content)),this._isInitialized=!0}ngAfterViewInit(){}ngOnDestroy(){this._renderer.destroyNode&&(this._renderer.destroyNode(this._badgeElement),this._inlineBadgeDescription?.remove()),this._ariaDescriber.removeDescription(this._elementRef.nativeElement,this.description)}_isHostInteractive(){return this._interactivityChecker.isFocusable(this._elementRef.nativeElement,{ignoreVisibility:!0})}_createBadgeElement(){let e=this._renderer.createElement("span"),t="mat-badge-active";return e.setAttribute("id",this._idGenerator.getId("mat-badge-content-")),e.setAttribute("aria-hidden","true"),e.classList.add(It),this._animationsDisabled&&e.classList.add("_mat-animation-noopable"),this._elementRef.nativeElement.appendChild(e),typeof requestAnimationFrame=="function"&&!this._animationsDisabled?this._ngZone.runOutsideAngular(()=>{requestAnimationFrame(()=>{e.classList.add(t)})}):e.classList.add(t),e}_updateRenderedContent(e){let t=`${e??""}`.trim();this._isInitialized&&t&&!this._badgeElement&&(this._badgeElement=this._createBadgeElement()),this._badgeElement&&(this._badgeElement.textContent=t),this._content=t}_updateDescription(e){this._ariaDescriber.removeDescription(this._elementRef.nativeElement,this.description),(!e||this._isHostInteractive())&&this._removeInlineDescription(),this._description=e,this._isHostInteractive()?this._ariaDescriber.describe(this._elementRef.nativeElement,e):this._updateInlineDescription()}_updateInlineDescription(){this._inlineBadgeDescription||(this._inlineBadgeDescription=this._document.createElement("span"),this._inlineBadgeDescription.classList.add("cdk-visually-hidden")),this._inlineBadgeDescription.textContent=this.description,this._badgeElement?.appendChild(this._inlineBadgeDescription)}_removeInlineDescription(){this._inlineBadgeDescription?.remove(),this._inlineBadgeDescription=void 0}_setColor(e){let t=this._elementRef.nativeElement.classList;t.remove(`mat-badge-${this._color}`),e&&t.add(`mat-badge-${e}`)}_clearExistingBadges(){let e=this._elementRef.nativeElement.querySelectorAll(`:scope > .${It}`);for(let t of Array.from(e))t!==this._badgeElement&&t.remove()}static \u0275fac=function(t){return new(t||i)};static \u0275dir=E({type:i,selectors:[["","matBadge",""]],hostAttrs:[1,"mat-badge"],hostVars:20,hostBindings:function(t,n){t&2&&M("mat-badge-overlap",n.overlap)("mat-badge-above",n.isAbove())("mat-badge-below",!n.isAbove())("mat-badge-before",!n.isAfter())("mat-badge-after",n.isAfter())("mat-badge-small",n.size==="small")("mat-badge-medium",n.size==="medium")("mat-badge-large",n.size==="large")("mat-badge-hidden",n.hidden||!n.content)("mat-badge-disabled",n.disabled)},inputs:{color:[0,"matBadgeColor","color"],overlap:[2,"matBadgeOverlap","overlap",g],disabled:[2,"matBadgeDisabled","disabled",g],position:[0,"matBadgePosition","position"],content:[0,"matBadge","content"],description:[0,"matBadgeDescription","description"],size:[0,"matBadgeSize","size"],hidden:[2,"matBadgeHidden","hidden",g]}})}return i})(),St=(()=>{class i{static \u0275fac=function(t){return new(t||i)};static \u0275mod=G({type:i});static \u0275inj=V({imports:[nt,ie]})}return i})();var Zt=(i,m)=>m.id;function Jt(i,m){i&1&&(s(0,"div",6),u("click",function(t){return t.stopPropagation()}),d(1,"Sin alertas por ahora."),l())}function en(i,m){if(i&1){let e=R();s(0,"button",16),u("click",function(n){f(e);let a=p().$implicit,r=p(2);return b(r.marcarLeida(n,a.id))}),s(1,"mat-icon"),d(2,"mark_email_read"),l()()}}function tn(i,m){if(i&1){let e=R();s(0,"button",8),u("click",function(){let n=f(e).$implicit,a=p(2);return b(a.irAlContenedor(n.containerId))}),s(1,"div",9),y(2,"app-risk-badge",10),s(3,"div",11)(4,"span",12),d(5),l(),s(6,"span",13),d(7),l(),s(8,"span",14),d(9),Ge(10,"date"),l()(),P(11,en,3,0,"button",15),l()()}if(i&2){let e=m.$implicit;M("no-leida",!e.leida),c(2),v("nivel",e.nivelRiesgo),c(3),C(e.numeroContainer),c(2),C(e.mensaje),c(2),C(We(10,7,e.createAt,"dd-MM-yyyy HH:mm")),c(2),T(e.leida?-1:11)}}function nn(i,m){if(i&1&&W(0,tn,12,10,"button",7,Zt),i&2){let e=p();Q(e.visibles())}}var an=8,me=class i{alertService=o(Mt);router=o(J);noLeidas=this.alertService.noLeidas;visibles=K(()=>this.alertService.alertas().slice(0,an));irAlContenedor(m){this.router.navigate(["/contenedores",m])}marcarLeida(m,e){m.stopPropagation(),this.alertService.marcarLeida(e)}static \u0275fac=function(e){return new(e||i)};static \u0275cmp=h({type:i,selectors:[["app-notifications-bell"]],decls:12,vars:3,consts:[["panel","matMenu"],["matIconButton","","matBadgeColor","warn","matBadgeSize","small","title","Notificaciones","aria-label","Notificaciones",1,"theme-toggle-btn",3,"matMenuTriggerFor","matBadge"],["xPosition","before","yPosition","below",1,"notifications-panel"],[1,"notifications-header",3,"click"],[1,"notifications-empty"],["mat-menu-item","","routerLink","/alertas",1,"notifications-footer"],[1,"notifications-empty",3,"click"],["mat-menu-item","",1,"notification-item",3,"no-leida"],["mat-menu-item","",1,"notification-item",3,"click"],[1,"notification-row"],[3,"nivel"],[1,"notification-texto"],[1,"notification-contenedor"],[1,"notification-mensaje"],[1,"notification-fecha"],["matIconButton","","matTooltip","Marcar como le\xEDda"],["matIconButton","","matTooltip","Marcar como le\xEDda",3,"click"]],template:function(e,t){if(e&1&&(s(0,"button",1)(1,"mat-icon"),d(2,"notifications"),l()(),s(3,"mat-menu",2,0)(5,"div",3),u("click",function(a){return a.stopPropagation()}),s(6,"span"),d(7,"Notificaciones"),l()(),P(8,Jt,2,0,"div",4)(9,nn,2,0),s(10,"a",5),d(11,"Ver todas las alertas"),l()()),e&2){let n=je(4);v("matMenuTriggerFor",n)("matBadge",t.noLeidas()>0?t.noLeidas():null),c(8),T(t.visibles().length===0?8:9)}},dependencies:[ee,se,re,oe,ae,kt,w,F,wt,St,Et,yt,vt,Ct,Qe],styles:[".mat-mdc-menu-panel.notifications-panel{width:440px;max-width:92vw}.notifications-header[_ngcontent-%COMP%]{padding:10px 20px;font-weight:600;cursor:default}.notifications-empty[_ngcontent-%COMP%]{padding:16px;color:var(--mat-sys-on-surface-variant);cursor:default}.notification-item[_ngcontent-%COMP%]{height:auto!important;line-height:normal!important;padding:10px 20px!important}.notification-item.no-leida[_ngcontent-%COMP%]{background-color:color-mix(in srgb,var(--brand-primary) 8%,transparent)}.notification-row[_ngcontent-%COMP%]{display:flex;align-items:flex-start;gap:14px;width:100%}.notification-texto[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:2px;text-align:left;white-space:normal;flex:1;min-width:0}.notification-contenedor[_ngcontent-%COMP%]{font-weight:600}.notification-mensaje[_ngcontent-%COMP%]{font-size:var(--pv-font-size-base);color:var(--mat-sys-on-surface-variant);overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}.notification-fecha[_ngcontent-%COMP%]{font-size:11px;color:var(--mat-sys-on-surface-variant)}.notifications-footer[_ngcontent-%COMP%]{text-align:center;color:var(--brand-primary);font-weight:500}"]})};var on=(i,m)=>m.path;function rn(i,m){if(i&1&&(s(0,"li")(1,"a",9)(2,"mat-icon",10),d(3),l(),d(4),l()()),i&2){let e=m.$implicit;c(),v("routerLink",e.path),c(2),C(e.icon),c(),Xe(" ",e.label," ")}}var Pt=class i{auth=o(ct);router=o(J);themeService=o(dt);usuario=this.auth.usuario;rol=this.auth.rol;tema=this.themeService.tema;navItems=K(()=>{switch(this.rol()){case"Analista":return[{path:"/dashboard",label:"Mis contenedores",icon:"dashboard"},{path:"/contenedores/revision",label:"Revisi\xF3n",icon:"fact_check"},{path:"/alertas",label:"Alertas",icon:"notifications"},{path:"/aprobacion-correo",label:"Aprobacion de Mensaje",icon:"mail"},{path:"/auditoria/mia",label:"Mi historial",icon:"history"}];case"Jefe":return[{path:"/equipo/dashboard",label:"Dashboard de equipo",icon:"groups"},{path:"/equipo/documentos",label:"Documentos del equipo",icon:"description"},{path:"/equipo/gestion",label:"Panel de gesti\xF3n",icon:"bar_chart"},{path:"/alertas",label:"Alertas del equipo",icon:"notifications"}];case"Admin":return[{path:"/admin/dashboard-global",label:"Dashboard global",icon:"public"},{path:"/equipo/dashboard",label:"Dashboard de equipo",icon:"groups"},{path:"/equipo/documentos",label:"Documentos del equipo",icon:"description"},{path:"/equipo/gestion",label:"Panel de gesti\xF3n",icon:"bar_chart"},{path:"/alertas",label:"Alertas",icon:"notifications"},{path:"/admin/usuarios",label:"Usuarios",icon:"manage_accounts"},{path:"/admin/catalogos",label:"Navieras y terminales",icon:"warehouse"},{path:"/admin/auditoria",label:"Auditor\xEDa",icon:"fact_check"}];default:return[]}});alternarTema(){this.themeService.alternar()}logout(){this.auth.logout(),this.router.navigate(["/login"])}static \u0275fac=function(e){return new(e||i)};static \u0275cmp=h({type:i,selectors:[["app-shell"]],decls:19,vars:4,consts:[[1,"navbar"],[1,"navbar-left"],[1,"navbar-brand"],[1,"local-menu"],[1,"navbar-right"],[1,"navbar-role"],["matIconButton","","aria-label","Alternar tema",1,"theme-toggle-btn",3,"click","title"],["matIconButton","","title","Cerrar sesi\xF3n","aria-label","Cerrar sesi\xF3n",1,"theme-toggle-btn",3,"click"],[1,"main-content"],["routerLinkActive","nav-active",3,"routerLink"],["inline",""]],template:function(e,t){if(e&1&&(s(0,"nav",0)(1,"div",1)(2,"span",2),d(3,"PortIA"),l(),s(4,"ul",3),W(5,rn,5,3,"li",null,on),l()(),s(7,"div",4),y(8,"app-notifications-bell"),s(9,"span",5),d(10),l(),s(11,"button",6),u("click",function(){return t.alternarTema()}),s(12,"mat-icon"),d(13),l()(),s(14,"button",7),u("click",function(){return t.logout()}),s(15,"mat-icon"),d(16,"logout"),l()()()(),s(17,"main",8),y(18,"router-outlet"),l()),e&2){let n;c(5),Q(t.navItems()),c(5),qe("",t.rol()," \xB7 ",(n=t.usuario())==null?null:n.nombreUsuario),c(),v("title",t.tema()==="dark"?"Cambiar a modo claro":"Cambiar a modo oscuro"),c(2),C(t.tema()==="dark"?"light_mode":"dark_mode")}},dependencies:[$e,ee,Ke,se,re,oe,ae,me],encapsulation:2})};export{Pt as ShellComponent};
