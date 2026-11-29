import{a as At,b as Ht}from"./chunk-CDYEKK3T.js";import"./chunk-LUD7R33Q.js";import{a as Lt,b as Ft}from"./chunk-GE4SI6EE.js";import{b as kt,c as It,d as wt,e as Et,f as St,g as Dt,h as Mt,i as Nt,j as Rt,k as Pt,m as Bt}from"./chunk-DUQCW7IP.js";import{c as Ye}from"./chunk-DA2RNWLA.js";import"./chunk-ICPK3AJM.js";import"./chunk-3DNA44RB.js";import{b as yt,d as Ct,e as ge}from"./chunk-UF7TA4AN.js";import{e as Tt,f as xt}from"./chunk-MORLLCER.js";import{b as pt,c as ut}from"./chunk-KOPL2D46.js";import{b as Je,d as S,f as et,g as tt,j as at,l as nt,m as it,n as rt,o as ot,q as st,r as lt,s as dt,t as mt,y as ct,z as bt}from"./chunk-K72AW25I.js";import"./chunk-2RSXGB52.js";import{a as gt,b as vt}from"./chunk-GRWFTTTG.js";import{a as ht,b as _t,c as ft}from"./chunk-MX6HGW3E.js";import{G as _e,H as Ke,e as se,k as je,l as We,o as Ge,v as qe,x as Ue,y as Ze}from"./chunk-KUFUBEMO.js";import{B as fe,C as Xe,D as le,m as Qe,r as he}from"./chunk-OU4S7T5N.js";import{$ as c,$b as R,Ab as o,Bb as s,Bc as re,Cb as u,E as Ne,Ec as E,Fc as oe,Gb as I,Hb as w,Jb as N,N as Re,Nb as _,O as Y,P as Pe,Pb as p,Q as z,Qb as te,Rb as ae,S as M,Sa as l,Sb as ne,Tb as G,Ub as g,Vb as v,W as Be,X as Le,Xa as J,Ya as ee,Z as O,Zb as ue,_a as be,_b as $e,a as F,ac as ie,bb as He,bc as d,c as we,cc as y,dc as q,e as Z,ea as x,fa as k,fb as A,gb as Oe,hb as H,ia as ce,j as Ee,kb as Q,l as Se,lb as h,lc as U,ma as D,mb as Ve,na as $,ra as f,sb as ze,tb as B,ub as C,va as Fe,vb as T,wa as X,wb as pe,x as De,xb as j,y as K,ya as V,yb as W,z as Me,za as Ae,zb as b}from"./chunk-4A6OWH22.js";import"./chunk-CXQG75JR.js";var xe=["*"];function Yt(a,i){a&1&&ae(0)}var Xt=["tabListContainer"],Jt=["tabList"],ea=["tabListInner"],ta=["nextPaginator"],aa=["previousPaginator"],na=["content"];function ia(a,i){}var ra=["tabBodyWrapper"],oa=["tabHeader"];function sa(a,i){}function la(a,i){if(a&1&&h(0,sa,0,0,"ng-template",12),a&2){let e=p().$implicit;b("cdkPortalOutlet",e.templateLabel)}}function da(a,i){if(a&1&&d(0),a&2){let e=p().$implicit;y(e.textLabel)}}function ma(a,i){if(a&1){let e=N();o(0,"div",7,2),_("click",function(){let n=x(e),r=n.$implicit,m=n.$index,P=p(),L=ue(1);return k(P._handleClick(r,L,m))})("cdkFocusChange",function(n){let r=x(e).$index,m=p();return k(m._tabFocusChanged(n,r))}),u(2,"span",8)(3,"div",9),o(4,"span",10)(5,"span",11),C(6,la,1,1,null,12)(7,da,1,1),s()()()}if(a&2){let e=i.$implicit,t=i.$index,n=ue(1),r=p();ie(e.labelClass),R("mdc-tab--active",r.selectedIndex===t),b("id",r._getTabLabelId(e,t))("disabled",e.disabled)("fitInkBarToContent",r.fitInkBarToContent),B("tabIndex",r._getTabIndex(t))("aria-posinset",t+1)("aria-setsize",r._tabs.length)("aria-controls",r._getTabContentId(t))("aria-selected",r.selectedIndex===t)("aria-label",e.ariaLabel||null)("aria-labelledby",!e.ariaLabel&&e.ariaLabelledby?e.ariaLabelledby:null),l(3),b("matRippleTrigger",n)("matRippleDisabled",e.disabled||r.disableRipple),l(3),T(e.templateLabel?6:7)}}function ca(a,i){a&1&&ae(0)}function ba(a,i){if(a&1){let e=N();o(0,"mat-tab-body",13),_("_onCentered",function(){x(e);let n=p();return k(n._removeTabBodyWrapperHeight())})("_onCentering",function(n){x(e);let r=p();return k(r._setTabBodyWrapperHeight(n))})("_beforeCentering",function(n){x(e);let r=p();return k(r._bodyCentered(n))}),s()}if(a&2){let e=i.$implicit,t=i.$index,n=p();ie(e.bodyClass),b("id",n._getTabContentId(t))("content",e.content)("position",e.position)("animationDuration",n.animationDuration)("preserveContent",n.preserveContent),B("tabindex",n.contentTabIndex!=null&&n.selectedIndex===t?n.contentTabIndex:null)("aria-labelledby",n._getTabLabelId(e,t))("aria-hidden",n.selectedIndex!==t)}}var pa=new O("MatTabContent"),ua=(()=>{class a{template=c(ee);constructor(){}static \u0275fac=function(t){return new(t||a)};static \u0275dir=H({type:a,selectors:[["","matTabContent",""]],features:[U([{provide:pa,useExisting:a}])]})}return a})(),ha=new O("MatTabLabel"),Qt=new O("MAT_TAB"),_a=(()=>{class a extends Ct{_closestTab=c(Qt,{optional:!0});static \u0275fac=(()=>{let e;return function(n){return(e||(e=X(a)))(n||a)}})();static \u0275dir=H({type:a,selectors:[["","mat-tab-label",""],["","matTabLabel",""]],features:[U([{provide:ha,useExisting:a}]),Q]})}return a})(),jt=new O("MAT_TAB_GROUP"),ke=(()=>{class a{_viewContainerRef=c(He);_closestTabGroup=c(jt,{optional:!0});disabled=!1;get templateLabel(){return this._templateLabel}set templateLabel(e){this._setTemplateLabelInput(e)}_templateLabel;_explicitContent=void 0;_implicitContent;textLabel="";ariaLabel;ariaLabelledby;labelClass;bodyClass;id=null;_contentPortal=null;get content(){return this._contentPortal}_stateChanges=new Z;position=null;origin=null;isActive=!1;constructor(){c(We).load(Ke)}ngOnChanges(e){(e.hasOwnProperty("textLabel")||e.hasOwnProperty("disabled"))&&this._stateChanges.next()}ngOnDestroy(){this._stateChanges.complete()}ngOnInit(){this._contentPortal=new yt(this._explicitContent||this._implicitContent,this._viewContainerRef)}_setTemplateLabelInput(e){e&&e._closestTab===this&&(this._templateLabel=e)}static \u0275fac=function(t){return new(t||a)};static \u0275cmp=A({type:a,selectors:[["mat-tab"]],contentQueries:function(t,n,r){if(t&1&&ne(r,_a,5)(r,ua,7,ee),t&2){let m;g(m=v())&&(n.templateLabel=m.first),g(m=v())&&(n._explicitContent=m.first)}},viewQuery:function(t,n){if(t&1&&G(ee,7),t&2){let r;g(r=v())&&(n._implicitContent=r.first)}},hostAttrs:["hidden",""],hostVars:1,hostBindings:function(t,n){t&2&&B("id",null)},inputs:{disabled:[2,"disabled","disabled",E],textLabel:[0,"label","textLabel"],ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],labelClass:"labelClass",bodyClass:"bodyClass",id:"id"},exportAs:["matTab"],features:[U([{provide:Qt,useExisting:a}]),Fe],ngContentSelectors:xe,decls:1,vars:0,template:function(t,n){t&1&&(te(),Ve(0,Yt,1,0,"ng-template"))},encapsulation:2})}return a})(),ve="mdc-tab-indicator--active",Ot="mdc-tab-indicator--no-transition",ye=class{_items;_currentItem;constructor(i){this._items=i}hide(){this._items.forEach(i=>i.deactivateInkBar()),this._currentItem=void 0}alignToElement(i){let e=this._items.find(n=>n.elementRef.nativeElement===i),t=this._currentItem;if(e!==t&&(t?.deactivateInkBar(),e)){let n=t?.elementRef.nativeElement.getBoundingClientRect?.();e.activateInkBar(n),this._currentItem=e}}},fa=(()=>{class a{_elementRef=c(V);_inkBarElement=null;_inkBarContentElement=null;_fitToContent=!1;get fitInkBarToContent(){return this._fitToContent}set fitInkBarToContent(e){this._fitToContent!==e&&(this._fitToContent=e,this._inkBarElement&&this._appendInkBarElement())}activateInkBar(e){let t=this._elementRef.nativeElement;if(!e||!t.getBoundingClientRect||!this._inkBarContentElement){t.classList.add(ve);return}let n=t.getBoundingClientRect(),r=e.width/n.width,m=e.left-n.left;t.classList.add(Ot),this._inkBarContentElement.style.setProperty("transform",`translateX(${m}px) scaleX(${r})`),t.getBoundingClientRect(),t.classList.remove(Ot),t.classList.add(ve),this._inkBarContentElement.style.setProperty("transform","")}deactivateInkBar(){this._elementRef.nativeElement.classList.remove(ve)}ngOnInit(){this._createInkBarElement()}ngOnDestroy(){this._inkBarElement?.remove(),this._inkBarElement=this._inkBarContentElement=null}_createInkBarElement(){let e=this._elementRef.nativeElement.ownerDocument||document,t=this._inkBarElement=e.createElement("span"),n=this._inkBarContentElement=e.createElement("span");t.className="mdc-tab-indicator",n.className="mdc-tab-indicator__content mdc-tab-indicator__content--underline",t.appendChild(this._inkBarContentElement),this._appendInkBarElement()}_appendInkBarElement(){this._inkBarElement;let e=this._fitToContent?this._elementRef.nativeElement.querySelector(".mdc-tab__content"):this._elementRef.nativeElement;e.appendChild(this._inkBarElement)}static \u0275fac=function(t){return new(t||a)};static \u0275dir=H({type:a,inputs:{fitInkBarToContent:[2,"fitInkBarToContent","fitInkBarToContent",E]}})}return a})();var Wt=(()=>{class a extends fa{elementRef=c(V);disabled=!1;focus(){this.elementRef.nativeElement.focus()}getOffsetLeft(){return this.elementRef.nativeElement.offsetLeft}getOffsetWidth(){return this.elementRef.nativeElement.offsetWidth}static \u0275fac=(()=>{let e;return function(n){return(e||(e=X(a)))(n||a)}})();static \u0275dir=H({type:a,selectors:[["","matTabLabelWrapper",""]],hostVars:3,hostBindings:function(t,n){t&2&&(B("aria-disabled",!!n.disabled),R("mat-mdc-tab-disabled",n.disabled))},inputs:{disabled:[2,"disabled","disabled",E]},features:[Q]})}return a})(),Vt={passive:!0},ga=650,va=100,ya=(()=>{class a{_elementRef=c(V);_changeDetectorRef=c(re);_viewportRuler=c(xt);_dir=c(fe,{optional:!0});_ngZone=c($);_platform=c(he);_sharedResizeObserver=c(lt);_injector=c(ce);_renderer=c(be);_animationsDisabled=se();_eventCleanups;_scrollDistance=0;_selectedIndexChanged=!1;_destroyed=new Z;_showPaginationControls=!1;_disableScrollAfter=!0;_disableScrollBefore=!0;_tabLabelCount;_scrollDistanceChanged=!1;_keyManager;_currentTextContent;_stopScrolling=new Z;disablePagination=!1;get selectedIndex(){return this._selectedIndex}set selectedIndex(e){let t=isNaN(e)?0:e;this._selectedIndex!=t&&(this._selectedIndexChanged=!0,this._selectedIndex=t,this._keyManager&&this._keyManager.updateActiveItem(t))}_selectedIndex=0;selectFocusedIndex=new D;indexFocused=new D;constructor(){this._eventCleanups=this._ngZone.runOutsideAngular(()=>[this._renderer.listen(this._elementRef.nativeElement,"mouseleave",()=>this._stopInterval())])}ngAfterViewInit(){this._eventCleanups.push(this._renderer.listen(this._previousPaginator.nativeElement,"touchstart",()=>this._handlePaginatorPress("before"),Vt),this._renderer.listen(this._nextPaginator.nativeElement,"touchstart",()=>this._handlePaginatorPress("after"),Vt))}ngAfterContentInit(){let e=this._dir?this._dir.change:Se("ltr"),t=this._sharedResizeObserver.observe(this._elementRef.nativeElement).pipe(Ne(32),z(this._destroyed)),n=this._viewportRuler.change(150).pipe(z(this._destroyed)),r=()=>{this.updatePagination(),this._alignInkBarToSelectedTab()};this._keyManager=new Ue(this._items).withHorizontalOrientation(this._getLayoutDirection()).withHomeAndEnd().withWrap().skipPredicate(()=>!1),this._keyManager.updateActiveItem(Math.max(this._selectedIndex,0)),J(r,{injector:this._injector}),K(e,n,t,this._items.changes,this._itemsResized()).pipe(z(this._destroyed)).subscribe(()=>{this._ngZone.run(()=>{Promise.resolve().then(()=>{this._scrollDistance=Math.max(0,Math.min(this._getMaxScrollDistance(),this._scrollDistance)),r()})}),this._keyManager?.withHorizontalOrientation(this._getLayoutDirection())}),this._keyManager.change.subscribe(m=>{this.indexFocused.emit(m),this._setTabFocus(m)})}_itemsResized(){return typeof ResizeObserver!="function"?Ee:this._items.changes.pipe(Y(this._items),Pe(e=>new we(t=>this._ngZone.runOutsideAngular(()=>{let n=new ResizeObserver(r=>t.next(r));return e.forEach(r=>n.observe(r.elementRef.nativeElement)),()=>{n.disconnect()}}))),Re(1),Me(e=>e.some(t=>t.contentRect.width>0&&t.contentRect.height>0)))}ngAfterContentChecked(){this._tabLabelCount!=this._items.length&&(this.updatePagination(),this._tabLabelCount=this._items.length,this._changeDetectorRef.markForCheck()),this._selectedIndexChanged&&(this._scrollToLabel(this._selectedIndex),this._checkScrollingControls(),this._alignInkBarToSelectedTab(),this._selectedIndexChanged=!1,this._changeDetectorRef.markForCheck()),this._scrollDistanceChanged&&(this._updateTabScrollPosition(),this._scrollDistanceChanged=!1,this._changeDetectorRef.markForCheck())}ngOnDestroy(){this._eventCleanups.forEach(e=>e()),this._keyManager?.destroy(),this._destroyed.next(),this._destroyed.complete(),this._stopScrolling.complete()}_handleKeydown(e){if(!qe(e))switch(e.keyCode){case 13:case 32:if(this.focusIndex!==this.selectedIndex){let t=this._items.get(this.focusIndex);t&&!t.disabled&&(this.selectFocusedIndex.emit(this.focusIndex),this._itemSelected(e))}break;default:this._keyManager?.onKeydown(e)}}_onContentChanges(){let e=this._elementRef.nativeElement.textContent;e!==this._currentTextContent&&(this._currentTextContent=e||"",this._ngZone.run(()=>{this.updatePagination(),this._alignInkBarToSelectedTab(),this._changeDetectorRef.markForCheck()}))}updatePagination(){this._checkPaginationEnabled(),this._checkScrollingControls(),this._updateTabScrollPosition()}get focusIndex(){return this._keyManager?this._keyManager.activeItemIndex:0}set focusIndex(e){!this._isValidIndex(e)||this.focusIndex===e||!this._keyManager||this._keyManager.setActiveItem(e)}_isValidIndex(e){return this._items?!!this._items.toArray()[e]:!0}_setTabFocus(e){if(this._showPaginationControls&&this._scrollToLabel(e),this._items&&this._items.length){this._items.toArray()[e].focus();let t=this._tabListContainer.nativeElement;this._getLayoutDirection()=="ltr"?t.scrollLeft=0:t.scrollLeft=t.scrollWidth-t.offsetWidth}}_getLayoutDirection(){return this._dir&&this._dir.value==="rtl"?"rtl":"ltr"}_updateTabScrollPosition(){if(this.disablePagination)return;let e=this.scrollDistance,t=this._getLayoutDirection()==="ltr"?-e:e;this._tabList.nativeElement.style.transform=`translateX(${Math.round(t)}px)`,(this._platform.TRIDENT||this._platform.EDGE)&&(this._tabListContainer.nativeElement.scrollLeft=0)}get scrollDistance(){return this._scrollDistance}set scrollDistance(e){this._scrollTo(e)}_scrollHeader(e){let t=this._tabListContainer.nativeElement.offsetWidth,n=(e=="before"?-1:1)*t/3;return this._scrollTo(this._scrollDistance+n)}_handlePaginatorClick(e){this._stopInterval(),this._scrollHeader(e)}_scrollToLabel(e){if(this.disablePagination)return;let t=this._items?this._items.toArray()[e]:null;if(!t)return;let n=this._tabListContainer.nativeElement.offsetWidth,{offsetLeft:r,offsetWidth:m}=t.elementRef.nativeElement,P,L;this._getLayoutDirection()=="ltr"?(P=r,L=P+m):(L=this._tabListInner.nativeElement.offsetWidth-r,P=L-m);let me=this.scrollDistance,Ie=this.scrollDistance+n;P<me?this.scrollDistance-=me-P:L>Ie&&(this.scrollDistance+=Math.min(L-Ie,P-me))}_checkPaginationEnabled(){if(this.disablePagination)this._showPaginationControls=!1;else{let e=this._tabListInner.nativeElement.scrollWidth,t=this._elementRef.nativeElement.offsetWidth,n=e-t>=5;n||(this.scrollDistance=0),n!==this._showPaginationControls&&(this._showPaginationControls=n,this._changeDetectorRef.markForCheck())}}_checkScrollingControls(){this.disablePagination?this._disableScrollAfter=this._disableScrollBefore=!0:(this._disableScrollBefore=this.scrollDistance==0,this._disableScrollAfter=this.scrollDistance==this._getMaxScrollDistance(),this._changeDetectorRef.markForCheck())}_getMaxScrollDistance(){let e=this._tabListInner.nativeElement.scrollWidth,t=this._tabListContainer.nativeElement.offsetWidth;return e-t||0}_alignInkBarToSelectedTab(){let e=this._items&&this._items.length?this._items.toArray()[this.selectedIndex]:null,t=e?e.elementRef.nativeElement:null;t?this._inkBar.alignToElement(t):this._inkBar.hide()}_stopInterval(){this._stopScrolling.next()}_handlePaginatorPress(e,t){t&&t.button!=null&&t.button!==0||(this._stopInterval(),De(ga,va).pipe(z(K(this._stopScrolling,this._destroyed))).subscribe(()=>{let{maxScrollDistance:n,distance:r}=this._scrollHeader(e);(r===0||r>=n)&&this._stopInterval()}))}_scrollTo(e){if(this.disablePagination)return{maxScrollDistance:0,distance:0};let t=this._getMaxScrollDistance();return this._scrollDistance=Math.max(0,Math.min(t,e)),this._scrollDistanceChanged=!0,this._checkScrollingControls(),{maxScrollDistance:t,distance:this._scrollDistance}}static \u0275fac=function(t){return new(t||a)};static \u0275dir=H({type:a,inputs:{disablePagination:[2,"disablePagination","disablePagination",E],selectedIndex:[2,"selectedIndex","selectedIndex",oe]},outputs:{selectFocusedIndex:"selectFocusedIndex",indexFocused:"indexFocused"}})}return a})(),Ca=(()=>{class a extends ya{_items;_tabListContainer;_tabList;_tabListInner;_nextPaginator;_previousPaginator;_inkBar;ariaLabel;ariaLabelledby;disableRipple=!1;ngAfterContentInit(){this._inkBar=new ye(this._items),super.ngAfterContentInit()}_itemSelected(e){e.preventDefault()}static \u0275fac=(()=>{let e;return function(n){return(e||(e=X(a)))(n||a)}})();static \u0275cmp=A({type:a,selectors:[["mat-tab-header"]],contentQueries:function(t,n,r){if(t&1&&ne(r,Wt,4),t&2){let m;g(m=v())&&(n._items=m)}},viewQuery:function(t,n){if(t&1&&G(Xt,7)(Jt,7)(ea,7)(ta,5)(aa,5),t&2){let r;g(r=v())&&(n._tabListContainer=r.first),g(r=v())&&(n._tabList=r.first),g(r=v())&&(n._tabListInner=r.first),g(r=v())&&(n._nextPaginator=r.first),g(r=v())&&(n._previousPaginator=r.first)}},hostAttrs:[1,"mat-mdc-tab-header"],hostVars:4,hostBindings:function(t,n){t&2&&R("mat-mdc-tab-header-pagination-controls-enabled",n._showPaginationControls)("mat-mdc-tab-header-rtl",n._getLayoutDirection()=="rtl")},inputs:{ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],disableRipple:[2,"disableRipple","disableRipple",E]},features:[Q],ngContentSelectors:xe,decls:13,vars:10,consts:[["previousPaginator",""],["tabListContainer",""],["tabList",""],["tabListInner",""],["nextPaginator",""],["mat-ripple","",1,"mat-mdc-tab-header-pagination","mat-mdc-tab-header-pagination-before",3,"click","mousedown","touchend","matRippleDisabled"],[1,"mat-mdc-tab-header-pagination-chevron"],[1,"mat-mdc-tab-label-container",3,"keydown"],["role","tablist",1,"mat-mdc-tab-list",3,"cdkObserveContent"],[1,"mat-mdc-tab-labels"],["mat-ripple","",1,"mat-mdc-tab-header-pagination","mat-mdc-tab-header-pagination-after",3,"mousedown","click","touchend","matRippleDisabled"]],template:function(t,n){t&1&&(te(),o(0,"div",5,0),_("click",function(){return n._handlePaginatorClick("before")})("mousedown",function(m){return n._handlePaginatorPress("before",m)})("touchend",function(){return n._stopInterval()}),u(2,"div",6),s(),o(3,"div",7,1),_("keydown",function(m){return n._handleKeydown(m)}),o(5,"div",8,2),_("cdkObserveContent",function(){return n._onContentChanges()}),o(7,"div",9,3),ae(9),s()()(),o(10,"div",10,4),_("mousedown",function(m){return n._handlePaginatorPress("after",m)})("click",function(){return n._handlePaginatorClick("after")})("touchend",function(){return n._stopInterval()}),u(12,"div",6),s()),t&2&&(R("mat-mdc-tab-header-pagination-disabled",n._disableScrollBefore),b("matRippleDisabled",n._disableScrollBefore||n.disableRipple),l(3),R("_mat-animation-noopable",n._animationsDisabled),l(2),B("aria-label",n.ariaLabel||null)("aria-labelledby",n.ariaLabelledby||null),l(5),R("mat-mdc-tab-header-pagination-disabled",n._disableScrollAfter),b("matRippleDisabled",n._disableScrollAfter||n.disableRipple))},dependencies:[_e,Ge],styles:[`.mat-mdc-tab-header {
  display: flex;
  overflow: hidden;
  position: relative;
  flex-shrink: 0;
}

.mdc-tab-indicator .mdc-tab-indicator__content {
  transition-duration: var(--mat-tab-animation-duration, 250ms);
}

.mat-mdc-tab-header-pagination {
  -webkit-user-select: none;
  user-select: none;
  position: relative;
  display: none;
  justify-content: center;
  align-items: center;
  min-width: 32px;
  cursor: pointer;
  z-index: 2;
  -webkit-tap-highlight-color: transparent;
  touch-action: none;
  box-sizing: content-box;
  outline: 0;
}
.mat-mdc-tab-header-pagination::-moz-focus-inner {
  border: 0;
}
.mat-mdc-tab-header-pagination .mat-ripple-element {
  opacity: 0.12;
  background-color: var(--mat-tab-inactive-ripple-color, var(--mat-sys-on-surface));
}
.mat-mdc-tab-header-pagination-controls-enabled .mat-mdc-tab-header-pagination {
  display: flex;
}

.mat-mdc-tab-header-pagination-before,
.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-after {
  padding-left: 4px;
}
.mat-mdc-tab-header-pagination-before .mat-mdc-tab-header-pagination-chevron,
.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-after .mat-mdc-tab-header-pagination-chevron {
  transform: rotate(-135deg);
}

.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-before,
.mat-mdc-tab-header-pagination-after {
  padding-right: 4px;
}
.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-before .mat-mdc-tab-header-pagination-chevron,
.mat-mdc-tab-header-pagination-after .mat-mdc-tab-header-pagination-chevron {
  transform: rotate(45deg);
}

.mat-mdc-tab-header-pagination-chevron {
  border-style: solid;
  border-width: 2px 2px 0 0;
  height: 8px;
  width: 8px;
  border-color: var(--mat-tab-pagination-icon-color, var(--mat-sys-on-surface));
}

.mat-mdc-tab-header-pagination-disabled {
  box-shadow: none;
  cursor: default;
  pointer-events: none;
}
.mat-mdc-tab-header-pagination-disabled .mat-mdc-tab-header-pagination-chevron {
  opacity: 0.4;
}

.mat-mdc-tab-list {
  flex-grow: 1;
  position: relative;
  transition: transform 500ms cubic-bezier(0.35, 0, 0.25, 1);
}
._mat-animation-noopable .mat-mdc-tab-list {
  transition: none;
}

.mat-mdc-tab-label-container {
  display: flex;
  flex-grow: 1;
  overflow: hidden;
  z-index: 1;
  border-bottom-style: solid;
  border-bottom-width: var(--mat-tab-divider-height, 1px);
  border-bottom-color: var(--mat-tab-divider-color, var(--mat-sys-surface-variant));
}
.mat-mdc-tab-group-inverted-header .mat-mdc-tab-label-container {
  border-bottom: none;
  border-top-style: solid;
  border-top-width: var(--mat-tab-divider-height, 1px);
  border-top-color: var(--mat-tab-divider-color, var(--mat-sys-surface-variant));
}

.mat-mdc-tab-labels {
  display: flex;
  flex: 1 0 auto;
}
[mat-align-tabs=center] > .mat-mdc-tab-header .mat-mdc-tab-labels {
  justify-content: center;
}
[mat-align-tabs=end] > .mat-mdc-tab-header .mat-mdc-tab-labels {
  justify-content: flex-end;
}
.cdk-drop-list .mat-mdc-tab-labels, .mat-mdc-tab-labels.cdk-drop-list {
  min-height: var(--mat-tab-container-height, 48px);
}

.mat-mdc-tab::before {
  margin: 5px;
}
@media (forced-colors: active) {
  .mat-mdc-tab[aria-disabled=true] {
    color: GrayText;
  }
}
`],encapsulation:2})}return a})(),Ta=new O("MAT_TABS_CONFIG"),zt=(()=>{class a extends ge{_host=c(Ce);_ngZone=c($);_centeringSub=F.EMPTY;_leavingSub=F.EMPTY;constructor(){super()}ngOnInit(){super.ngOnInit(),this._centeringSub=this._host._beforeCentering.pipe(Y(this._host._isCenterPosition())).subscribe(e=>{this._host._content&&e&&!this.hasAttached()&&this._ngZone.run(()=>{Promise.resolve().then(),this.attach(this._host._content)})}),this._leavingSub=this._host._afterLeavingCenter.subscribe(()=>{this._host.preserveContent||this._ngZone.run(()=>this.detach())})}ngOnDestroy(){super.ngOnDestroy(),this._centeringSub.unsubscribe(),this._leavingSub.unsubscribe()}static \u0275fac=function(t){return new(t||a)};static \u0275dir=H({type:a,selectors:[["","matTabBodyHost",""]],features:[Q]})}return a})(),Ce=(()=>{class a{_elementRef=c(V);_dir=c(fe,{optional:!0});_ngZone=c($);_injector=c(ce);_renderer=c(be);_diAnimationsDisabled=se();_eventCleanups;_initialized=!1;_fallbackTimer;_positionIndex;_dirChangeSubscription=F.EMPTY;_position;_previousPosition;_onCentering=new D;_beforeCentering=new D;_afterLeavingCenter=new D;_onCentered=new D(!0);_portalHost;_contentElement;_content;animationDuration="500ms";preserveContent=!1;set position(e){this._positionIndex=e,this._computePositionAnimationState()}constructor(){if(this._dir){let e=c(re);this._dirChangeSubscription=this._dir.change.subscribe(t=>{this._computePositionAnimationState(t),e.markForCheck()})}}ngOnInit(){this._bindTransitionEvents(),this._position==="center"&&(this._setActiveClass(!0),J(()=>this._onCentering.emit(this._elementRef.nativeElement.clientHeight),{injector:this._injector})),this._initialized=!0}ngOnDestroy(){clearTimeout(this._fallbackTimer),this._eventCleanups?.forEach(e=>e()),this._dirChangeSubscription.unsubscribe()}_bindTransitionEvents(){this._ngZone.runOutsideAngular(()=>{let e=this._elementRef.nativeElement,t=n=>{n.target===this._contentElement?.nativeElement&&(this._elementRef.nativeElement.classList.remove("mat-tab-body-animating"),n.type==="transitionend"&&this._transitionDone())};this._eventCleanups=[this._renderer.listen(e,"transitionstart",n=>{n.target===this._contentElement?.nativeElement&&(this._elementRef.nativeElement.classList.add("mat-tab-body-animating"),this._transitionStarted())}),this._renderer.listen(e,"transitionend",t),this._renderer.listen(e,"transitioncancel",t)]})}_transitionStarted(){clearTimeout(this._fallbackTimer);let e=this._position==="center";this._beforeCentering.emit(e),e&&this._onCentering.emit(this._elementRef.nativeElement.clientHeight)}_transitionDone(){this._position==="center"?this._onCentered.emit():this._previousPosition==="center"&&this._afterLeavingCenter.emit()}_setActiveClass(e){this._elementRef.nativeElement.classList.toggle("mat-mdc-tab-body-active",e)}_getLayoutDirection(){return this._dir&&this._dir.value==="rtl"?"rtl":"ltr"}_isCenterPosition(){return this._positionIndex===0}_computePositionAnimationState(e=this._getLayoutDirection()){this._previousPosition=this._position,this._positionIndex<0?this._position=e=="ltr"?"left":"right":this._positionIndex>0?this._position=e=="ltr"?"right":"left":this._position="center",this._animationsDisabled()?this._simulateTransitionEvents():this._initialized&&(this._position==="center"||this._previousPosition==="center")&&(clearTimeout(this._fallbackTimer),this._fallbackTimer=this._ngZone.runOutsideAngular(()=>setTimeout(()=>this._simulateTransitionEvents(),100)))}_simulateTransitionEvents(){this._transitionStarted(),J(()=>this._transitionDone(),{injector:this._injector})}_animationsDisabled(){return this._diAnimationsDisabled||this.animationDuration==="0ms"||this.animationDuration==="0s"}static \u0275fac=function(t){return new(t||a)};static \u0275cmp=A({type:a,selectors:[["mat-tab-body"]],viewQuery:function(t,n){if(t&1&&G(zt,5)(na,5),t&2){let r;g(r=v())&&(n._portalHost=r.first),g(r=v())&&(n._contentElement=r.first)}},hostAttrs:[1,"mat-mdc-tab-body"],hostVars:1,hostBindings:function(t,n){t&2&&B("inert",n._position==="center"?null:"")},inputs:{_content:[0,"content","_content"],animationDuration:"animationDuration",preserveContent:"preserveContent",position:"position"},outputs:{_onCentering:"_onCentering",_beforeCentering:"_beforeCentering",_onCentered:"_onCentered"},decls:3,vars:6,consts:[["content",""],["cdkScrollable","",1,"mat-mdc-tab-body-content"],["matTabBodyHost",""]],template:function(t,n){t&1&&(o(0,"div",1,0),h(2,ia,0,0,"ng-template",2),s()),t&2&&R("mat-tab-body-content-left",n._position==="left")("mat-tab-body-content-right",n._position==="right")("mat-tab-body-content-can-animate",n._position==="center"||n._previousPosition==="center")},dependencies:[zt,Tt],styles:[`.mat-mdc-tab-body {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  display: block;
  overflow: hidden;
  outline: 0;
  flex-basis: 100%;
}
.mat-mdc-tab-body.mat-mdc-tab-body-active {
  position: relative;
  overflow-x: hidden;
  overflow-y: auto;
  z-index: 1;
  flex-grow: 1;
}
.mat-mdc-tab-group.mat-mdc-tab-group-dynamic-height .mat-mdc-tab-body.mat-mdc-tab-body-active {
  overflow-y: hidden;
}

.mat-mdc-tab-body-content {
  height: 100%;
  overflow: auto;
  transform: none;
  visibility: hidden;
}
.mat-tab-body-animating > .mat-mdc-tab-body-content, .mat-mdc-tab-body-active > .mat-mdc-tab-body-content {
  visibility: visible;
}
.mat-tab-body-animating > .mat-mdc-tab-body-content {
  min-height: 1px;
}
.mat-mdc-tab-group-dynamic-height .mat-mdc-tab-body-content {
  overflow: hidden;
}

.mat-tab-body-content-can-animate {
  transition: transform var(--mat-tab-animation-duration) 1ms cubic-bezier(0.35, 0, 0.25, 1);
}
.mat-mdc-tab-body-wrapper._mat-animation-noopable .mat-tab-body-content-can-animate {
  transition: none;
}

.mat-tab-body-content-left {
  transform: translate3d(-100%, 0, 0);
}

.mat-tab-body-content-right {
  transform: translate3d(100%, 0, 0);
}
`],encapsulation:2})}return a})(),Gt=(()=>{class a{_elementRef=c(V);_changeDetectorRef=c(re);_ngZone=c($);_tabsSubscription=F.EMPTY;_tabLabelSubscription=F.EMPTY;_tabBodySubscription=F.EMPTY;_diAnimationsDisabled=se();_allTabs;_tabBodies;_tabBodyWrapper;_tabHeader;_tabs=new Ae;_indexToSelect=0;_lastFocusedTabIndex=null;_tabBodyWrapperHeight=0;color;get fitInkBarToContent(){return this._fitInkBarToContent}set fitInkBarToContent(e){this._fitInkBarToContent=e,this._changeDetectorRef.markForCheck()}_fitInkBarToContent=!1;stretchTabs=!0;alignTabs=null;dynamicHeight=!1;get selectedIndex(){return this._selectedIndex}set selectedIndex(e){this._indexToSelect=isNaN(e)?null:e}_selectedIndex=null;headerPosition="above";get animationDuration(){return this._animationDuration}set animationDuration(e){let t=e+"";this._animationDuration=/^\d+$/.test(t)?e+"ms":t}_animationDuration;get contentTabIndex(){return this._contentTabIndex}set contentTabIndex(e){this._contentTabIndex=isNaN(e)?null:e}_contentTabIndex=null;disablePagination=!1;disableRipple=!1;preserveContent=!1;get backgroundColor(){return this._backgroundColor}set backgroundColor(e){let t=this._elementRef.nativeElement.classList;t.remove("mat-tabs-with-background",`mat-background-${this.backgroundColor}`),e&&t.add("mat-tabs-with-background",`mat-background-${e}`),this._backgroundColor=e}_backgroundColor;ariaLabel;ariaLabelledby;selectedIndexChange=new D;focusChange=new D;animationDone=new D;selectedTabChange=new D(!0);_groupId;_isServer=!c(he).isBrowser;constructor(){let e=c(Ta,{optional:!0});this._groupId=c(Ze).getId("mat-tab-group-"),this.animationDuration=e&&e.animationDuration?e.animationDuration:"500ms",this.disablePagination=e&&e.disablePagination!=null?e.disablePagination:!1,this.dynamicHeight=e&&e.dynamicHeight!=null?e.dynamicHeight:!1,e?.contentTabIndex!=null&&(this.contentTabIndex=e.contentTabIndex),this.preserveContent=!!e?.preserveContent,this.fitInkBarToContent=e&&e.fitInkBarToContent!=null?e.fitInkBarToContent:!1,this.stretchTabs=e&&e.stretchTabs!=null?e.stretchTabs:!0,this.alignTabs=e&&e.alignTabs!=null?e.alignTabs:null}ngAfterContentChecked(){let e=this._indexToSelect=this._clampTabIndex(this._indexToSelect);if(this._selectedIndex!=e){let t=this._selectedIndex==null;if(!t){this.selectedTabChange.emit(this._createChangeEvent(e));let n=this._tabBodyWrapper.nativeElement;n.style.minHeight=n.clientHeight+"px"}Promise.resolve().then(()=>{this._tabs.forEach((n,r)=>n.isActive=r===e),t||(this.selectedIndexChange.emit(e),this._tabBodyWrapper.nativeElement.style.minHeight="")})}this._tabs.forEach((t,n)=>{t.position=n-e,this._selectedIndex!=null&&t.position==0&&!t.origin&&(t.origin=e-this._selectedIndex)}),this._selectedIndex!==e&&(this._selectedIndex=e,this._lastFocusedTabIndex=null,this._changeDetectorRef.markForCheck())}ngAfterContentInit(){this._subscribeToAllTabChanges(),this._subscribeToTabLabels(),this._tabsSubscription=this._tabs.changes.subscribe(()=>{let e=this._clampTabIndex(this._indexToSelect);if(e===this._selectedIndex){let t=this._tabs.toArray(),n;for(let r=0;r<t.length;r++)if(t[r].isActive){this._indexToSelect=this._selectedIndex=r,this._lastFocusedTabIndex=null,n=t[r];break}!n&&t[e]&&Promise.resolve().then(()=>{t[e].isActive=!0,this.selectedTabChange.emit(this._createChangeEvent(e))})}this._changeDetectorRef.markForCheck()})}ngAfterViewInit(){this._tabBodySubscription=this._tabBodies.changes.subscribe(()=>this._bodyCentered(!0))}_subscribeToAllTabChanges(){this._allTabs.changes.pipe(Y(this._allTabs)).subscribe(e=>{this._tabs.reset(e.filter(t=>t._closestTabGroup===this||!t._closestTabGroup)),this._tabs.notifyOnChanges()})}ngOnDestroy(){this._tabs.destroy(),this._tabsSubscription.unsubscribe(),this._tabLabelSubscription.unsubscribe(),this._tabBodySubscription.unsubscribe()}realignInkBar(){this._tabHeader&&this._tabHeader._alignInkBarToSelectedTab()}updatePagination(){this._tabHeader&&this._tabHeader.updatePagination()}focusTab(e){let t=this._tabHeader;t&&(t.focusIndex=e)}_focusChanged(e){this._lastFocusedTabIndex=e,this.focusChange.emit(this._createChangeEvent(e))}_createChangeEvent(e){let t=new Te;return t.index=e,this._tabs&&this._tabs.length&&(t.tab=this._tabs.toArray()[e]),t}_subscribeToTabLabels(){this._tabLabelSubscription&&this._tabLabelSubscription.unsubscribe(),this._tabLabelSubscription=K(...this._tabs.map(e=>e._stateChanges)).subscribe(()=>this._changeDetectorRef.markForCheck())}_clampTabIndex(e){return Math.min(this._tabs.length-1,Math.max(e||0,0))}_getTabLabelId(e,t){return e.id||`${this._groupId}-label-${t}`}_getTabContentId(e){return`${this._groupId}-content-${e}`}_setTabBodyWrapperHeight(e){if(!this.dynamicHeight||!this._tabBodyWrapperHeight){this._tabBodyWrapperHeight=e;return}let t=this._tabBodyWrapper.nativeElement;t.style.height=this._tabBodyWrapperHeight+"px",this._tabBodyWrapper.nativeElement.offsetHeight&&(t.style.height=e+"px")}_removeTabBodyWrapperHeight(){let e=this._tabBodyWrapper.nativeElement;this._tabBodyWrapperHeight=e.clientHeight,e.style.height="",this._ngZone.run(()=>this.animationDone.emit())}_handleClick(e,t,n){t.focusIndex=n,e.disabled||(this.selectedIndex=n)}_getTabIndex(e){let t=this._lastFocusedTabIndex??this.selectedIndex;return e===t?0:-1}_tabFocusChanged(e,t){e&&e!=="mouse"&&e!=="touch"&&(this._tabHeader.focusIndex=t)}_bodyCentered(e){e&&this._tabBodies?.forEach((t,n)=>t._setActiveClass(n===this._selectedIndex))}_animationsDisabled(){return this._diAnimationsDisabled||this.animationDuration==="0"||this.animationDuration==="0ms"}static \u0275fac=function(t){return new(t||a)};static \u0275cmp=A({type:a,selectors:[["mat-tab-group"]],contentQueries:function(t,n,r){if(t&1&&ne(r,ke,5),t&2){let m;g(m=v())&&(n._allTabs=m)}},viewQuery:function(t,n){if(t&1&&G(ra,5)(oa,5)(Ce,5),t&2){let r;g(r=v())&&(n._tabBodyWrapper=r.first),g(r=v())&&(n._tabHeader=r.first),g(r=v())&&(n._tabBodies=r)}},hostAttrs:[1,"mat-mdc-tab-group"],hostVars:11,hostBindings:function(t,n){t&2&&(B("mat-align-tabs",n.alignTabs),ie("mat-"+(n.color||"primary")),$e("--mat-tab-animation-duration",n.animationDuration),R("mat-mdc-tab-group-dynamic-height",n.dynamicHeight)("mat-mdc-tab-group-inverted-header",n.headerPosition==="below")("mat-mdc-tab-group-stretch-tabs",n.stretchTabs))},inputs:{color:"color",fitInkBarToContent:[2,"fitInkBarToContent","fitInkBarToContent",E],stretchTabs:[2,"mat-stretch-tabs","stretchTabs",E],alignTabs:[0,"mat-align-tabs","alignTabs"],dynamicHeight:[2,"dynamicHeight","dynamicHeight",E],selectedIndex:[2,"selectedIndex","selectedIndex",oe],headerPosition:"headerPosition",animationDuration:"animationDuration",contentTabIndex:[2,"contentTabIndex","contentTabIndex",oe],disablePagination:[2,"disablePagination","disablePagination",E],disableRipple:[2,"disableRipple","disableRipple",E],preserveContent:[2,"preserveContent","preserveContent",E],backgroundColor:"backgroundColor",ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"]},outputs:{selectedIndexChange:"selectedIndexChange",focusChange:"focusChange",animationDone:"animationDone",selectedTabChange:"selectedTabChange"},exportAs:["matTabGroup"],features:[U([{provide:jt,useExisting:a}])],ngContentSelectors:xe,decls:9,vars:8,consts:[["tabHeader",""],["tabBodyWrapper",""],["tabNode",""],[3,"indexFocused","selectFocusedIndex","selectedIndex","disableRipple","disablePagination","aria-label","aria-labelledby"],["role","tab","matTabLabelWrapper","","cdkMonitorElementFocus","",1,"mdc-tab","mat-mdc-tab","mat-focus-indicator",3,"id","mdc-tab--active","class","disabled","fitInkBarToContent"],[1,"mat-mdc-tab-body-wrapper"],["role","tabpanel",3,"id","class","content","position","animationDuration","preserveContent"],["role","tab","matTabLabelWrapper","","cdkMonitorElementFocus","",1,"mdc-tab","mat-mdc-tab","mat-focus-indicator",3,"click","cdkFocusChange","id","disabled","fitInkBarToContent"],[1,"mdc-tab__ripple"],["mat-ripple","",1,"mat-mdc-tab-ripple",3,"matRippleTrigger","matRippleDisabled"],[1,"mdc-tab__content"],[1,"mdc-tab__text-label"],[3,"cdkPortalOutlet"],["role","tabpanel",3,"_onCentered","_onCentering","_beforeCentering","id","content","position","animationDuration","preserveContent"]],template:function(t,n){t&1&&(te(),o(0,"mat-tab-header",3,0),_("indexFocused",function(m){return n._focusChanged(m)})("selectFocusedIndex",function(m){return n.selectedIndex=m}),j(2,ma,8,17,"div",4,pe),s(),C(4,ca,1,0),o(5,"div",5,1),j(7,ba,1,10,"mat-tab-body",6,pe),s()),t&2&&(b("selectedIndex",n.selectedIndex||0)("disableRipple",n.disableRipple)("disablePagination",n.disablePagination),ze("aria-label",n.ariaLabel)("aria-labelledby",n.ariaLabelledby),l(2),W(n._tabs),l(2),T(n._isServer?4:-1),l(),R("_mat-animation-noopable",n._animationsDisabled()),l(2),W(n._tabs))},dependencies:[Ca,Wt,je,_e,ge,Ce],styles:[`.mdc-tab {
  min-width: 90px;
  padding: 0 24px;
  display: flex;
  flex: 1 0 auto;
  justify-content: center;
  box-sizing: border-box;
  border: none;
  outline: none;
  text-align: center;
  white-space: nowrap;
  cursor: pointer;
  z-index: 1;
  touch-action: manipulation;
}

.mdc-tab__content {
  display: flex;
  align-items: center;
  justify-content: center;
  height: inherit;
  pointer-events: none;
}

.mdc-tab__text-label {
  transition: 150ms color linear;
  display: inline-block;
  line-height: 1;
  z-index: 2;
}

.mdc-tab--active .mdc-tab__text-label {
  transition-delay: 100ms;
}

._mat-animation-noopable .mdc-tab__text-label {
  transition: none;
}

.mdc-tab-indicator {
  display: flex;
  position: absolute;
  top: 0;
  left: 0;
  justify-content: center;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;
}

.mdc-tab-indicator__content {
  transition: var(--mat-tab-animation-duration, 250ms) transform cubic-bezier(0.4, 0, 0.2, 1);
  transform-origin: left;
  opacity: 0;
}

.mdc-tab-indicator__content--underline {
  align-self: flex-end;
  box-sizing: border-box;
  width: 100%;
  border-top-style: solid;
}

.mdc-tab-indicator--active .mdc-tab-indicator__content {
  opacity: 1;
}

._mat-animation-noopable .mdc-tab-indicator__content, .mdc-tab-indicator--no-transition .mdc-tab-indicator__content {
  transition: none;
}

.mat-mdc-tab-ripple.mat-mdc-tab-ripple {
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
  pointer-events: none;
}

.mat-mdc-tab {
  -webkit-tap-highlight-color: transparent;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-decoration: none;
  background: none;
  height: var(--mat-tab-container-height, 48px);
  font-family: var(--mat-tab-label-text-font, var(--mat-sys-title-small-font));
  font-size: var(--mat-tab-label-text-size, var(--mat-sys-title-small-size));
  letter-spacing: var(--mat-tab-label-text-tracking, var(--mat-sys-title-small-tracking));
  line-height: var(--mat-tab-label-text-line-height, var(--mat-sys-title-small-line-height));
  font-weight: var(--mat-tab-label-text-weight, var(--mat-sys-title-small-weight));
}
.mat-mdc-tab.mdc-tab {
  flex-grow: 0;
}
.mat-mdc-tab .mdc-tab-indicator__content--underline {
  border-color: var(--mat-tab-active-indicator-color, var(--mat-sys-primary));
  border-top-width: var(--mat-tab-active-indicator-height, 2px);
  border-radius: var(--mat-tab-active-indicator-shape, 0);
}
.mat-mdc-tab:hover .mdc-tab__text-label {
  color: var(--mat-tab-inactive-hover-label-text-color, var(--mat-sys-on-surface));
}
.mat-mdc-tab:focus .mdc-tab__text-label {
  color: var(--mat-tab-inactive-focus-label-text-color, var(--mat-sys-on-surface));
}
.mat-mdc-tab.mdc-tab--active .mdc-tab__text-label {
  color: var(--mat-tab-active-label-text-color, var(--mat-sys-on-surface));
}
.mat-mdc-tab.mdc-tab--active .mdc-tab__ripple::before,
.mat-mdc-tab.mdc-tab--active .mat-ripple-element {
  background-color: var(--mat-tab-active-ripple-color, var(--mat-sys-on-surface));
}
.mat-mdc-tab.mdc-tab--active:hover .mdc-tab__text-label {
  color: var(--mat-tab-active-hover-label-text-color, var(--mat-sys-on-surface));
}
.mat-mdc-tab.mdc-tab--active:hover .mdc-tab-indicator__content--underline {
  border-color: var(--mat-tab-active-hover-indicator-color, var(--mat-sys-primary));
}
.mat-mdc-tab.mdc-tab--active:focus .mdc-tab__text-label {
  color: var(--mat-tab-active-focus-label-text-color, var(--mat-sys-on-surface));
}
.mat-mdc-tab.mdc-tab--active:focus .mdc-tab-indicator__content--underline {
  border-color: var(--mat-tab-active-focus-indicator-color, var(--mat-sys-primary));
}
.mat-mdc-tab.mat-mdc-tab-disabled {
  opacity: 0.4;
  pointer-events: none;
}
.mat-mdc-tab.mat-mdc-tab-disabled .mdc-tab__content {
  pointer-events: none;
}
.mat-mdc-tab.mat-mdc-tab-disabled .mdc-tab__ripple::before,
.mat-mdc-tab.mat-mdc-tab-disabled .mat-ripple-element {
  background-color: var(--mat-tab-disabled-ripple-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-tab .mdc-tab__ripple::before {
  content: "";
  display: block;
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  opacity: 0;
  pointer-events: none;
  background-color: var(--mat-tab-inactive-ripple-color, var(--mat-sys-on-surface));
}
.mat-mdc-tab .mdc-tab__text-label {
  color: var(--mat-tab-inactive-label-text-color, var(--mat-sys-on-surface));
  display: inline-flex;
  align-items: center;
}
.mat-mdc-tab .mdc-tab__content {
  position: relative;
  pointer-events: auto;
}
.mat-mdc-tab:hover .mdc-tab__ripple::before {
  opacity: 0.04;
}
.mat-mdc-tab.cdk-program-focused .mdc-tab__ripple::before, .mat-mdc-tab.cdk-keyboard-focused .mdc-tab__ripple::before {
  opacity: 0.12;
}
.mat-mdc-tab .mat-ripple-element {
  opacity: 0.12;
  background-color: var(--mat-tab-inactive-ripple-color, var(--mat-sys-on-surface));
}
.mat-mdc-tab-group.mat-mdc-tab-group-stretch-tabs > .mat-mdc-tab-header .mat-mdc-tab {
  flex-grow: 1;
}

.mat-mdc-tab-group {
  display: flex;
  flex-direction: column;
  max-width: 100%;
}
.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination {
  background-color: var(--mat-tab-background-color);
}
.mat-mdc-tab-group.mat-tabs-with-background.mat-primary > .mat-mdc-tab-header .mat-mdc-tab .mdc-tab__text-label {
  color: var(--mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-tabs-with-background.mat-primary > .mat-mdc-tab-header .mdc-tab-indicator__content--underline {
  border-color: var(--mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-tabs-with-background:not(.mat-primary) > .mat-mdc-tab-header .mat-mdc-tab:not(.mdc-tab--active) .mdc-tab__text-label {
  color: var(--mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-tabs-with-background:not(.mat-primary) > .mat-mdc-tab-header .mat-mdc-tab:not(.mdc-tab--active) .mdc-tab-indicator__content--underline {
  border-color: var(--mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header .mat-mdc-tab-header-pagination-chevron,
.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header .mat-focus-indicator::before, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-mdc-tab-header-pagination-chevron,
.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-focus-indicator::before {
  border-color: var(--mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header .mat-ripple-element, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header .mdc-tab__ripple::before, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-ripple-element, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mdc-tab__ripple::before {
  background-color: var(--mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header .mat-mdc-tab-header-pagination-chevron, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-mdc-tab-header-pagination-chevron {
  color: var(--mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-mdc-tab-group-inverted-header {
  flex-direction: column-reverse;
}
.mat-mdc-tab-group.mat-mdc-tab-group-inverted-header .mdc-tab-indicator__content--underline {
  align-self: flex-start;
}

.mat-mdc-tab-body-wrapper {
  position: relative;
  overflow: hidden;
  display: flex;
  transition: height 500ms cubic-bezier(0.35, 0, 0.25, 1);
}
.mat-mdc-tab-body-wrapper._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
`],encapsulation:2})}return a})(),Te=class{index;tab};var qt=(()=>{class a{static \u0275fac=function(t){return new(t||a)};static \u0275mod=Oe({type:a});static \u0275inj=Le({imports:[Xe]})}return a})();var de=class a{http=c(Qe);navierasUrl=`${le.apiUrl}/navieras`;terminalesUrl=`${le.apiUrl}/terminales`;paisesUrl=`${le.apiUrl}/paises`;navierasSignal=f([]);terminalesSignal=f([]);paisesSignal=f([]);navieras=this.navierasSignal.asReadonly();terminales=this.terminalesSignal.asReadonly();paises=this.paisesSignal.asReadonly();cargarNavieras(){return this.http.get(this.navierasUrl).pipe(M(i=>this.navierasSignal.set(i)))}crearNaviera(i){return this.http.post(this.navierasUrl,i).pipe(M(e=>this.navierasSignal.update(t=>this.ordenarNavieras([...t,e]))))}actualizarNaviera(i,e){return this.http.put(`${this.navierasUrl}/${i}`,e).pipe(M(t=>this.reemplazarNaviera(t)))}cambiarVigenciaNaviera(i,e){return this.http.patch(`${this.navierasUrl}/${i}/vigencia`,{vigente:e}).pipe(M(t=>this.reemplazarNaviera(t)))}cargarTerminales(){return this.http.get(this.terminalesUrl).pipe(M(i=>this.terminalesSignal.set(i)))}cargarPaises(){return this.http.get(this.paisesUrl).pipe(M(i=>this.paisesSignal.set(i)))}crearTerminal(i){return this.http.post(this.terminalesUrl,i).pipe(M(e=>this.terminalesSignal.update(t=>this.ordenarTerminales([...t,e]))))}actualizarTerminal(i,e){return this.http.put(`${this.terminalesUrl}/${i}`,e).pipe(M(t=>this.reemplazarTerminal(t)))}cambiarVigenciaTerminal(i,e){return this.http.patch(`${this.terminalesUrl}/${i}/vigencia`,{vigente:e}).pipe(M(t=>this.reemplazarTerminal(t)))}reemplazarNaviera(i){this.navierasSignal.update(e=>this.ordenarNavieras(e.map(t=>t.id===i.id?i:t)))}reemplazarTerminal(i){this.terminalesSignal.update(e=>this.ordenarTerminales(e.map(t=>t.id===i.id?i:t)))}ordenarNavieras(i){return[...i].sort((e,t)=>e.nombreNaviera.localeCompare(t.nombreNaviera))}ordenarTerminales(i){return[...i].sort((e,t)=>e.nombreTerminal.localeCompare(t.nombreTerminal))}static \u0275fac=function(e){return new(e||a)};static \u0275prov=Be({token:a,factory:a.\u0275fac,providedIn:"root"})};var ka=(a,i)=>i.id;function Ia(a,i){if(a&1&&(o(0,"p",7),d(1),s()),a&2){let e=p();l(),y(e.error())}}function wa(a,i){a&1&&(o(0,"mat-error"),d(1,"El nombre es obligatorio."),s())}function Ea(a,i){a&1&&(o(0,"mat-error"),d(1,"El correo no tiene un formato v\xE1lido."),s())}function Sa(a,i){if(a&1){let e=N();o(0,"form",26),_("ngSubmit",function(){x(e);let n=p();return k(n.guardarNaviera())}),o(1,"div",27)(2,"mat-form-field",28)(3,"mat-label"),d(4,"Nombre"),s(),u(5,"input",29),C(6,wa,2,0,"mat-error"),s(),o(7,"mat-form-field",28)(8,"mat-label"),d(9,"C\xF3digo"),s(),u(10,"input",30),s(),o(11,"mat-form-field",28)(12,"mat-label"),d(13,"Correo"),s(),u(14,"input",31),C(15,Ea,2,0,"mat-error"),s(),o(16,"mat-form-field",28)(17,"mat-label"),d(18,"Tel\xE9fono"),s(),u(19,"input",32),s()(),o(20,"div",33)(21,"button",34),d(22),s()()()}if(a&2){let e=p();b("formGroup",e.formNaviera),l(6),T(e.formNaviera.controls.nombreNaviera.hasError("required")?6:-1),l(9),T(e.formNaviera.controls.email.hasError("email")?15:-1),l(6),b("disabled",e.guardando()),l(),q(" ",e.navieraEditandoId()===null?"Crear":"Guardar cambios"," ")}}function Da(a,i){a&1&&(o(0,"p",9),d(1,"Cargando navieras..."),s())}function Ma(a,i){a&1&&(o(0,"th",35),d(1,"Nombre"),s())}function Na(a,i){if(a&1&&(o(0,"td",36),d(1),s()),a&2){let e=i.$implicit;l(),y(e.nombreNaviera)}}function Ra(a,i){a&1&&(o(0,"th",35),d(1,"C\xF3digo"),s())}function Pa(a,i){if(a&1&&(o(0,"td",36),d(1),s()),a&2){let e=i.$implicit;l(),y(e.codigoNaviera??"\u2014")}}function Ba(a,i){a&1&&(o(0,"th",35),d(1,"Correo"),s())}function La(a,i){if(a&1&&(o(0,"td",36),d(1),s()),a&2){let e=i.$implicit;l(),y(e.email??"\u2014")}}function Fa(a,i){a&1&&(o(0,"th",35),d(1,"Tel\xE9fono"),s())}function Aa(a,i){if(a&1&&(o(0,"td",36),d(1),s()),a&2){let e=i.$implicit;l(),y(e.telefono??"\u2014")}}function Ha(a,i){a&1&&(o(0,"th",35),d(1,"Vigente"),s())}function Oa(a,i){if(a&1){let e=N();o(0,"td",36)(1,"mat-slide-toggle",37),_("change",function(n){let r=x(e).$implicit,m=p();return k(m.alternarVigenciaNaviera(r,n))}),s()()}if(a&2){let e=i.$implicit;l(),b("checked",e.vigente)}}function Va(a,i){a&1&&u(0,"th",35)}function za(a,i){if(a&1){let e=N();o(0,"td",36)(1,"button",38),_("click",function(){let n=x(e).$implicit,r=p();return k(r.editarNaviera(n))}),o(2,"mat-icon"),d(3,"edit"),s()()()}}function $a(a,i){a&1&&u(0,"tr",39)}function Qa(a,i){a&1&&u(0,"tr",40)}function ja(a,i){if(a&1&&(o(0,"p",7),d(1),s()),a&2){let e=p();l(),y(e.errorTerminal())}}function Wa(a,i){a&1&&(o(0,"mat-error"),d(1,"El c\xF3digo es obligatorio."),s())}function Ga(a,i){a&1&&(o(0,"mat-error"),d(1,"El nombre es obligatorio."),s())}function qa(a,i){if(a&1&&(o(0,"mat-option",44),d(1),s()),a&2){let e=i.$implicit;b("value",e.id),l(),y(e.nombrePais)}}function Ua(a,i){if(a&1){let e=N();o(0,"form",26),_("ngSubmit",function(){x(e);let n=p();return k(n.guardarTerminal())}),o(1,"div",27)(2,"mat-form-field",28)(3,"mat-label"),d(4,"C\xF3digo"),s(),u(5,"input",41),C(6,Wa,2,0,"mat-error"),s(),o(7,"mat-form-field",28)(8,"mat-label"),d(9,"Nombre"),s(),u(10,"input",42),C(11,Ga,2,0,"mat-error"),s(),o(12,"mat-form-field",28)(13,"mat-label"),d(14,"Pa\xEDs"),s(),o(15,"mat-select",43)(16,"mat-option",44),d(17,"Sin pa\xEDs"),s(),j(18,qa,2,2,"mat-option",44,ka),s()(),o(20,"mat-form-field",28)(21,"mat-label"),d(22,"Sitio / configuraci\xF3n scraper"),s(),u(23,"input",45),s()(),o(24,"div",33)(25,"button",34),d(26),s()()()}if(a&2){let e=p();b("formGroup",e.formTerminal),l(6),T(e.formTerminal.controls.codigoTerminal.hasError("required")?6:-1),l(5),T(e.formTerminal.controls.nombreTerminal.hasError("required")?11:-1),l(5),b("value",null),l(2),W(e.paises()),l(7),b("disabled",e.guardandoTerminal()),l(),q(" ",e.terminalEditandoId()===null?"Crear":"Guardar cambios"," ")}}function Za(a,i){a&1&&(o(0,"p",9),d(1,"Cargando terminales..."),s())}function Ka(a,i){a&1&&(o(0,"th",35),d(1,"C\xF3digo"),s())}function Ya(a,i){if(a&1&&(o(0,"td",36),d(1),s()),a&2){let e=i.$implicit;l(),y(e.codigoTerminal)}}function Xa(a,i){a&1&&(o(0,"th",35),d(1,"Nombre"),s())}function Ja(a,i){if(a&1&&(o(0,"td",36),d(1),s()),a&2){let e=i.$implicit;l(),y(e.nombreTerminal)}}function en(a,i){a&1&&(o(0,"th",35),d(1,"Pa\xEDs"),s())}function tn(a,i){if(a&1&&(o(0,"td",36),d(1),s()),a&2){let e=i.$implicit;l(),y(e.pais??"\u2014")}}function an(a,i){a&1&&(o(0,"th",35),d(1,"Sitio"),s())}function nn(a,i){if(a&1&&(o(0,"td",36),d(1),s()),a&2){let e=i.$implicit;l(),y(e.configScraper??"\u2014")}}function rn(a,i){a&1&&(o(0,"th",35),d(1,"Vigente"),s())}function on(a,i){if(a&1){let e=N();o(0,"td",36)(1,"mat-slide-toggle",37),_("change",function(n){let r=x(e).$implicit,m=p();return k(m.alternarVigenciaTerminal(r,n))}),s()()}if(a&2){let e=i.$implicit;l(),b("checked",e.vigente)}}function sn(a,i){a&1&&u(0,"th",35)}function ln(a,i){if(a&1){let e=N();o(0,"td",36)(1,"button",46),_("click",function(){let n=x(e).$implicit,r=p();return k(r.editarTerminal(n))}),o(2,"mat-icon"),d(3,"edit"),s()()()}}function dn(a,i){a&1&&u(0,"tr",39)}function mn(a,i){a&1&&u(0,"tr",40)}var Ut=class a{fb=c(ot);catalogService=c(de);navieras=this.catalogService.navieras;terminales=this.catalogService.terminales;paises=this.catalogService.paises;columnasNaviera=["nombreNaviera","codigoNaviera","email","telefono","vigente","acciones"];columnasTerminal=["codigoTerminal","nombreTerminal","pais","configScraper","vigente","acciones"];mostrandoFormNaviera=f(!1);navieraEditandoId=f(null);guardando=f(!1);cargando=f(!1);error=f(null);mostrandoFormTerminal=f(!1);terminalEditandoId=f(null);guardandoTerminal=f(!1);cargandoTerminales=f(!1);errorTerminal=f(null);formNaviera=this.fb.nonNullable.group({nombreNaviera:["",[S.required,S.maxLength(150)]],codigoNaviera:["",[S.maxLength(10)]],email:["",[S.email,S.maxLength(250)]],telefono:["",[S.maxLength(50)]]});formTerminal=this.fb.group({codigoTerminal:this.fb.nonNullable.control("",[S.required,S.maxLength(10)]),nombreTerminal:this.fb.nonNullable.control("",[S.required,S.maxLength(150)]),idPais:this.fb.control(null),configScraper:this.fb.nonNullable.control("",[S.maxLength(500)])});ngOnInit(){this.cargarNavieras(),this.cargarTerminales(),this.catalogService.cargarPaises().subscribe({error:()=>this.errorTerminal.set("No se pudieron cargar los pa\xEDses.")})}cargarNavieras(){this.cargando.set(!0),this.catalogService.cargarNavieras().subscribe({next:()=>this.cargando.set(!1),error:()=>{this.cargando.set(!1),this.error.set("No se pudieron cargar las navieras.")}})}cargarTerminales(){this.cargandoTerminales.set(!0),this.catalogService.cargarTerminales().subscribe({next:()=>this.cargandoTerminales.set(!1),error:()=>{this.cargandoTerminales.set(!1),this.errorTerminal.set("No se pudieron cargar los terminales.")}})}alternarFormulario(){if(this.mostrandoFormNaviera()){this.cerrarFormulario();return}this.navieraEditandoId.set(null),this.formNaviera.reset({nombreNaviera:"",codigoNaviera:"",email:"",telefono:""}),this.error.set(null),this.mostrandoFormNaviera.set(!0)}editarNaviera(i){this.navieraEditandoId.set(i.id),this.formNaviera.reset({nombreNaviera:i.nombreNaviera,codigoNaviera:i.codigoNaviera??"",email:i.email??"",telefono:i.telefono??""}),this.error.set(null),this.mostrandoFormNaviera.set(!0)}guardarNaviera(){if(this.formNaviera.invalid){this.formNaviera.markAllAsTouched();return}let i=this.formNaviera.getRawValue(),e={nombreNaviera:i.nombreNaviera.trim(),codigoNaviera:i.codigoNaviera.trim()||null,email:i.email.trim()||null,telefono:i.telefono.trim()||null},t=this.navieraEditandoId(),n=t===null?this.catalogService.crearNaviera(e):this.catalogService.actualizarNaviera(t,e);this.guardando.set(!0),this.error.set(null),n.subscribe({next:()=>{this.guardando.set(!1),this.cerrarFormulario()},error:r=>{this.guardando.set(!1),this.error.set(this.mensajeDeError(r,t===null?"No se pudo crear la naviera.":"No se pudo actualizar la naviera.","naviera"))}})}alternarVigenciaNaviera(i,e){this.error.set(null),this.catalogService.cambiarVigenciaNaviera(i.id,e.checked).subscribe({error:t=>{e.source.checked=i.vigente,this.error.set(this.mensajeDeError(t,"No se pudo actualizar la vigencia de la naviera.","naviera"))}})}alternarFormularioTerminal(){if(this.mostrandoFormTerminal()){this.cerrarFormularioTerminal();return}this.terminalEditandoId.set(null),this.formTerminal.reset({codigoTerminal:"",nombreTerminal:"",idPais:null,configScraper:""}),this.errorTerminal.set(null),this.mostrandoFormTerminal.set(!0)}editarTerminal(i){this.terminalEditandoId.set(i.id),this.formTerminal.reset({codigoTerminal:i.codigoTerminal,nombreTerminal:i.nombreTerminal,idPais:i.idPais,configScraper:i.configScraper??""}),this.errorTerminal.set(null),this.mostrandoFormTerminal.set(!0)}guardarTerminal(){if(this.formTerminal.invalid){this.formTerminal.markAllAsTouched();return}let i=this.formTerminal.getRawValue(),e={codigoTerminal:(i.codigoTerminal??"").trim().toUpperCase(),nombreTerminal:(i.nombreTerminal??"").trim(),idPais:i.idPais,configScraper:(i.configScraper??"").trim()||null},t=this.terminalEditandoId(),n=t===null?this.catalogService.crearTerminal(e):this.catalogService.actualizarTerminal(t,e);this.guardandoTerminal.set(!0),this.errorTerminal.set(null),n.subscribe({next:()=>{this.guardandoTerminal.set(!1),this.cerrarFormularioTerminal()},error:r=>{this.guardandoTerminal.set(!1),this.errorTerminal.set(this.mensajeDeError(r,t===null?"No se pudo crear el terminal.":"No se pudo actualizar el terminal.","terminal"))}})}alternarVigenciaTerminal(i,e){this.errorTerminal.set(null),this.catalogService.cambiarVigenciaTerminal(i.id,e.checked).subscribe({error:t=>{e.source.checked=i.vigente,this.errorTerminal.set(this.mensajeDeError(t,"No se pudo actualizar la vigencia del terminal.","terminal"))}})}cerrarFormulario(){this.mostrandoFormNaviera.set(!1),this.navieraEditandoId.set(null),this.formNaviera.reset({nombreNaviera:"",codigoNaviera:"",email:"",telefono:""})}cerrarFormularioTerminal(){this.mostrandoFormTerminal.set(!1),this.terminalEditandoId.set(null),this.formTerminal.reset({codigoTerminal:"",nombreTerminal:"",idPais:null,configScraper:""})}mensajeDeError(i,e,t){if(i.status===409||i.status===400){let n=i.error?.detail??i.error?.message;if(typeof n=="string"&&n.length>0)return n;if(i.status===409)return`Ya existe ${t==="naviera"?"una naviera":"un terminal"} con ese nombre o c\xF3digo.`}return i.status===403?`No tienes permisos para modificar ${t==="naviera"?"navieras":"terminales"}.`:e}static \u0275fac=function(e){return new(e||a)};static \u0275cmp=A({type:a,selectors:[["app-catalogs"]],decls:67,vars:16,consts:[[1,"pv-page"],[1,"pv-title-row"],[1,"pv-page-title"],["label","Navieras"],[1,"pv-actions-row",2,"margin-top","16px"],[1,"pv-spacer"],["matButton","filled",1,"btn-primary",3,"click"],[1,"login-error"],[1,"pv-box","pv-section",3,"formGroup"],[1,"pv-section-subtitle"],["mat-table","",1,"pv-table-full","mat-elevation-z1",3,"dataSource"],["matColumnDef","nombreNaviera"],["mat-header-cell","",4,"matHeaderCellDef"],["mat-cell","",4,"matCellDef"],["matColumnDef","codigoNaviera"],["matColumnDef","email"],["matColumnDef","telefono"],["matColumnDef","vigente"],["matColumnDef","acciones"],["mat-header-row","",4,"matHeaderRowDef"],["mat-row","",4,"matRowDef","matRowDefColumns"],["label","Terminales"],["matColumnDef","codigoTerminal"],["matColumnDef","nombreTerminal"],["matColumnDef","pais"],["matColumnDef","configScraper"],[1,"pv-box","pv-section",3,"ngSubmit","formGroup"],[1,"pv-form-row"],["appearance","outline","subscriptSizing","dynamic",1,"pv-col-3"],["matInput","","formControlName","nombreNaviera"],["matInput","","formControlName","codigoNaviera","maxlength","10"],["matInput","","type","email","formControlName","email"],["matInput","","formControlName","telefono"],[1,"pv-form-actions"],["matButton","filled","type","submit",1,"btn-primary",3,"disabled"],["mat-header-cell",""],["mat-cell",""],[3,"change","checked"],["matIconButton","","type","button","aria-label","Editar naviera",3,"click"],["mat-header-row",""],["mat-row",""],["matInput","","formControlName","codigoTerminal","maxlength","10"],["matInput","","formControlName","nombreTerminal"],["formControlName","idPais"],[3,"value"],["matInput","","formControlName","configScraper"],["matIconButton","","type","button","aria-label","Editar terminal",3,"click"]],template:function(e,t){e&1&&(o(0,"div",0)(1,"div",1)(2,"h4",2),d(3,"Navieras y terminales"),s()(),o(4,"mat-tab-group")(5,"mat-tab",3)(6,"div",4),u(7,"span",5),o(8,"button",6),_("click",function(){return t.alternarFormulario()}),o(9,"mat-icon"),d(10),s(),d(11),s()(),C(12,Ia,2,1,"p",7),C(13,Sa,23,5,"form",8),C(14,Da,2,0,"p",9),o(15,"table",10),I(16,11),h(17,Ma,2,0,"th",12)(18,Na,2,1,"td",13),w(),I(19,14),h(20,Ra,2,0,"th",12)(21,Pa,2,1,"td",13),w(),I(22,15),h(23,Ba,2,0,"th",12)(24,La,2,1,"td",13),w(),I(25,16),h(26,Fa,2,0,"th",12)(27,Aa,2,1,"td",13),w(),I(28,17),h(29,Ha,2,0,"th",12)(30,Oa,2,1,"td",13),w(),I(31,18),h(32,Va,1,0,"th",12)(33,za,4,0,"td",13),w(),h(34,$a,1,0,"tr",19)(35,Qa,1,0,"tr",20),s()(),o(36,"mat-tab",21)(37,"div",4),u(38,"span",5),o(39,"button",6),_("click",function(){return t.alternarFormularioTerminal()}),o(40,"mat-icon"),d(41),s(),d(42),s()(),C(43,ja,2,1,"p",7),C(44,Ua,27,6,"form",8),C(45,Za,2,0,"p",9),o(46,"table",10),I(47,22),h(48,Ka,2,0,"th",12)(49,Ya,2,1,"td",13),w(),I(50,23),h(51,Xa,2,0,"th",12)(52,Ja,2,1,"td",13),w(),I(53,24),h(54,en,2,0,"th",12)(55,tn,2,1,"td",13),w(),I(56,25),h(57,an,2,0,"th",12)(58,nn,2,1,"td",13),w(),I(59,17),h(60,rn,2,0,"th",12)(61,on,2,1,"td",13),w(),I(62,18),h(63,sn,1,0,"th",12)(64,ln,4,0,"td",13),w(),h(65,dn,1,0,"tr",19)(66,mn,1,0,"tr",20),s()()()()),e&2&&(l(10),y(t.mostrandoFormNaviera()?"close":"add"),l(),q(" ",t.mostrandoFormNaviera()?"Cancelar":"Nueva naviera"," "),l(),T(t.error()?12:-1),l(),T(t.mostrandoFormNaviera()?13:-1),l(),T(t.cargando()?14:-1),l(),b("dataSource",t.navieras()),l(19),b("matHeaderRowDef",t.columnasNaviera),l(),b("matRowDefColumns",t.columnasNaviera),l(6),y(t.mostrandoFormTerminal()?"close":"add"),l(),q(" ",t.mostrandoFormTerminal()?"Cancelar":"Nuevo terminal"," "),l(),T(t.errorTerminal()?43:-1),l(),T(t.mostrandoFormTerminal()?44:-1),l(),T(t.cargandoTerminales()?45:-1),l(),b("dataSource",t.terminales()),l(19),b("matHeaderRowDef",t.columnasTerminal),l(),b("matRowDefColumns",t.columnasTerminal))},dependencies:[st,at,Je,et,tt,rt,it,nt,qt,ke,Gt,Bt,kt,wt,Mt,Et,It,Nt,St,Dt,Rt,Pt,bt,ct,dt,mt,ut,pt,Ft,Lt,Ye,ft,_t,ht,Ht,At,vt,gt],encapsulation:2})};export{Ut as CatalogsComponent};
