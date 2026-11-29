import{b as yt,c as Ot,d as Ft}from"./chunk-4IZTBOJS.js";import{a as Pt}from"./chunk-IHISCTUS.js";import"./chunk-ICPK3AJM.js";import{b as gt}from"./chunk-3DNA44RB.js";import{a as Bt}from"./chunk-FPQPLOUS.js";import{a as zt,b as Rt}from"./chunk-Q366FHSI.js";import"./chunk-UF7TA4AN.js";import"./chunk-MORLLCER.js";import{a as bt}from"./chunk-SXTOOIUZ.js";import{b as Dt,c as Lt}from"./chunk-KOPL2D46.js";import{b as ut,f as vt,i as ft,k as xt,p as kt,s as wt,y as Ct,z as Mt}from"./chunk-K72AW25I.js";import"./chunk-2RSXGB52.js";import"./chunk-YESKPGAC.js";import{a as At,b as Tt}from"./chunk-GRWFTTTG.js";import{a as Et,b as St,c as It}from"./chunk-MX6HGW3E.js";import{E as dt,F as ht,H as pt,I as _t,e as rt,l as st,o as lt,p as mt}from"./chunk-KUFUBEMO.js";import{a as nt,d as at}from"./chunk-J7A45Z7A.js";import{C as V,e as et,r as ot,t as ct,z as S}from"./chunk-OU4S7T5N.js";import{$ as d,$b as F,Ab as o,Bb as a,Cb as O,Jb as M,Nb as p,Pb as l,Qb as N,Rb as y,Sa as c,Sb as Q,Tb as $,Ub as w,Vb as C,X as z,Z as j,a as q,bc as r,cc as h,dc as P,ea as _,ec as J,fa as g,fb as E,gb as B,hb as f,ia as X,kb as A,lc as tt,na as W,oc as D,pc as L,ra as b,tb as T,ub as x,vb as k,vc as it,wa as I,xb as Z,y as K,ya as R,yb as Y,zb as v}from"./chunk-4A6OWH22.js";import"./chunk-CXQG75JR.js";var jt=(()=>{class i{static \u0275fac=function(e){return new(e||i)};static \u0275mod=B({type:i});static \u0275inj=z({imports:[V]})}return i})();var qt=["*"],Kt=`.mdc-list {
  margin: 0;
  padding: 8px 0;
  list-style-type: none;
}
.mdc-list:focus {
  outline: none;
}

.mdc-list-item {
  display: flex;
  position: relative;
  justify-content: flex-start;
  overflow: hidden;
  padding: 0;
  align-items: stretch;
  cursor: pointer;
  padding-left: 16px;
  padding-right: 16px;
  background-color: var(--mat-list-list-item-container-color, transparent);
  border-radius: var(--mat-list-list-item-container-shape, var(--mat-sys-corner-none));
}
.mdc-list-item.mdc-list-item--selected {
  background-color: var(--mat-list-list-item-selected-container-color);
}
.mdc-list-item:focus {
  outline: 0;
}
.mdc-list-item.mdc-list-item--disabled {
  cursor: auto;
}
.mdc-list-item.mdc-list-item--with-one-line {
  height: var(--mat-list-list-item-one-line-container-height, 48px);
}
.mdc-list-item.mdc-list-item--with-one-line .mdc-list-item__start {
  align-self: center;
  margin-top: 0;
}
.mdc-list-item.mdc-list-item--with-one-line .mdc-list-item__end {
  align-self: center;
  margin-top: 0;
}
.mdc-list-item.mdc-list-item--with-two-lines {
  height: var(--mat-list-list-item-two-line-container-height, 64px);
}
.mdc-list-item.mdc-list-item--with-two-lines .mdc-list-item__start {
  align-self: flex-start;
  margin-top: 16px;
}
.mdc-list-item.mdc-list-item--with-two-lines .mdc-list-item__end {
  align-self: center;
  margin-top: 0;
}
.mdc-list-item.mdc-list-item--with-three-lines {
  height: var(--mat-list-list-item-three-line-container-height, 88px);
}
.mdc-list-item.mdc-list-item--with-three-lines .mdc-list-item__start {
  align-self: flex-start;
  margin-top: 16px;
}
.mdc-list-item.mdc-list-item--with-three-lines .mdc-list-item__end {
  align-self: flex-start;
  margin-top: 16px;
}
.mdc-list-item.mdc-list-item--selected::before, .mdc-list-item.mdc-list-item--selected:focus::before, .mdc-list-item:not(.mdc-list-item--selected):focus::before {
  position: absolute;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  content: "";
  pointer-events: none;
}

a.mdc-list-item {
  color: inherit;
  text-decoration: none;
}

.mdc-list-item__start {
  fill: currentColor;
  flex-shrink: 0;
  pointer-events: none;
}
.mdc-list-item--with-leading-icon .mdc-list-item__start {
  color: var(--mat-list-list-item-leading-icon-color, var(--mat-sys-on-surface-variant));
  width: var(--mat-list-list-item-leading-icon-size, 24px);
  height: var(--mat-list-list-item-leading-icon-size, 24px);
  margin-left: 16px;
  margin-right: 32px;
}
[dir=rtl] .mdc-list-item--with-leading-icon .mdc-list-item__start {
  margin-left: 32px;
  margin-right: 16px;
}
.mdc-list-item--with-leading-icon:hover .mdc-list-item__start {
  color: var(--mat-list-list-item-hover-leading-icon-color);
}
.mdc-list-item--with-leading-avatar .mdc-list-item__start {
  width: var(--mat-list-list-item-leading-avatar-size, 40px);
  height: var(--mat-list-list-item-leading-avatar-size, 40px);
  margin-left: 16px;
  margin-right: 16px;
  border-radius: 50%;
}
.mdc-list-item--with-leading-avatar .mdc-list-item__start, [dir=rtl] .mdc-list-item--with-leading-avatar .mdc-list-item__start {
  margin-left: 16px;
  margin-right: 16px;
  border-radius: 50%;
}

.mdc-list-item__end {
  flex-shrink: 0;
  pointer-events: none;
}
.mdc-list-item--with-trailing-meta .mdc-list-item__end {
  font-family: var(--mat-list-list-item-trailing-supporting-text-font, var(--mat-sys-label-small-font));
  line-height: var(--mat-list-list-item-trailing-supporting-text-line-height, var(--mat-sys-label-small-line-height));
  font-size: var(--mat-list-list-item-trailing-supporting-text-size, var(--mat-sys-label-small-size));
  font-weight: var(--mat-list-list-item-trailing-supporting-text-weight, var(--mat-sys-label-small-weight));
  letter-spacing: var(--mat-list-list-item-trailing-supporting-text-tracking, var(--mat-sys-label-small-tracking));
}
.mdc-list-item--with-trailing-icon .mdc-list-item__end {
  color: var(--mat-list-list-item-trailing-icon-color, var(--mat-sys-on-surface-variant));
  width: var(--mat-list-list-item-trailing-icon-size, 24px);
  height: var(--mat-list-list-item-trailing-icon-size, 24px);
}
.mdc-list-item--with-trailing-icon:hover .mdc-list-item__end {
  color: var(--mat-list-list-item-hover-trailing-icon-color);
}
.mdc-list-item.mdc-list-item--with-trailing-meta .mdc-list-item__end {
  color: var(--mat-list-list-item-trailing-supporting-text-color, var(--mat-sys-on-surface-variant));
}
.mdc-list-item--selected.mdc-list-item--with-trailing-icon .mdc-list-item__end {
  color: var(--mat-list-list-item-selected-trailing-icon-color, var(--mat-sys-primary));
}

.mdc-list-item__content {
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  align-self: center;
  flex: 1;
  pointer-events: none;
}
.mdc-list-item--with-two-lines .mdc-list-item__content, .mdc-list-item--with-three-lines .mdc-list-item__content {
  align-self: stretch;
}

.mdc-list-item__primary-text {
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  color: var(--mat-list-list-item-label-text-color, var(--mat-sys-on-surface));
  font-family: var(--mat-list-list-item-label-text-font, var(--mat-sys-body-large-font));
  line-height: var(--mat-list-list-item-label-text-line-height, var(--mat-sys-body-large-line-height));
  font-size: var(--mat-list-list-item-label-text-size, var(--mat-sys-body-large-size));
  font-weight: var(--mat-list-list-item-label-text-weight, var(--mat-sys-body-large-weight));
  letter-spacing: var(--mat-list-list-item-label-text-tracking, var(--mat-sys-body-large-tracking));
}
.mdc-list-item:hover .mdc-list-item__primary-text {
  color: var(--mat-list-list-item-hover-label-text-color, var(--mat-sys-on-surface));
}
.mdc-list-item:focus .mdc-list-item__primary-text {
  color: var(--mat-list-list-item-focus-label-text-color, var(--mat-sys-on-surface));
}
.mdc-list-item--with-two-lines .mdc-list-item__primary-text, .mdc-list-item--with-three-lines .mdc-list-item__primary-text {
  display: block;
  margin-top: 0;
  line-height: normal;
  margin-bottom: -20px;
}
.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before, .mdc-list-item--with-three-lines .mdc-list-item__primary-text::before {
  display: inline-block;
  width: 0;
  height: 28px;
  content: "";
  vertical-align: 0;
}
.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after, .mdc-list-item--with-three-lines .mdc-list-item__primary-text::after {
  display: inline-block;
  width: 0;
  height: 20px;
  content: "";
  vertical-align: -20px;
}

.mdc-list-item__secondary-text {
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  display: block;
  margin-top: 0;
  color: var(--mat-list-list-item-supporting-text-color, var(--mat-sys-on-surface-variant));
  font-family: var(--mat-list-list-item-supporting-text-font, var(--mat-sys-body-medium-font));
  line-height: var(--mat-list-list-item-supporting-text-line-height, var(--mat-sys-body-medium-line-height));
  font-size: var(--mat-list-list-item-supporting-text-size, var(--mat-sys-body-medium-size));
  font-weight: var(--mat-list-list-item-supporting-text-weight, var(--mat-sys-body-medium-weight));
  letter-spacing: var(--mat-list-list-item-supporting-text-tracking, var(--mat-sys-body-medium-tracking));
}
.mdc-list-item__secondary-text::before {
  display: inline-block;
  width: 0;
  height: 20px;
  content: "";
  vertical-align: 0;
}
.mdc-list-item--with-three-lines .mdc-list-item__secondary-text {
  white-space: normal;
  line-height: 20px;
}
.mdc-list-item--with-overline .mdc-list-item__secondary-text {
  white-space: nowrap;
  line-height: auto;
}

.mdc-list-item--with-leading-radio.mdc-list-item,
.mdc-list-item--with-leading-checkbox.mdc-list-item,
.mdc-list-item--with-leading-icon.mdc-list-item,
.mdc-list-item--with-leading-avatar.mdc-list-item {
  padding-left: 0;
  padding-right: 16px;
}
[dir=rtl] .mdc-list-item--with-leading-radio.mdc-list-item,
[dir=rtl] .mdc-list-item--with-leading-checkbox.mdc-list-item,
[dir=rtl] .mdc-list-item--with-leading-icon.mdc-list-item,
[dir=rtl] .mdc-list-item--with-leading-avatar.mdc-list-item {
  padding-left: 16px;
  padding-right: 0;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines .mdc-list-item__primary-text,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines .mdc-list-item__primary-text,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines .mdc-list-item__primary-text,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines .mdc-list-item__primary-text {
  display: block;
  margin-top: 0;
  line-height: normal;
  margin-bottom: -20px;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before {
  display: inline-block;
  width: 0;
  height: 32px;
  content: "";
  vertical-align: 0;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after {
  display: inline-block;
  width: 0;
  height: 20px;
  content: "";
  vertical-align: -20px;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end {
  display: block;
  margin-top: 0;
  line-height: normal;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end::before,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end::before,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end::before,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end::before {
  display: inline-block;
  width: 0;
  height: 32px;
  content: "";
  vertical-align: 0;
}

.mdc-list-item--with-trailing-icon.mdc-list-item, [dir=rtl] .mdc-list-item--with-trailing-icon.mdc-list-item {
  padding-left: 0;
  padding-right: 0;
}
.mdc-list-item--with-trailing-icon .mdc-list-item__end {
  margin-left: 16px;
  margin-right: 16px;
}

.mdc-list-item--with-trailing-meta.mdc-list-item {
  padding-left: 16px;
  padding-right: 0;
}
[dir=rtl] .mdc-list-item--with-trailing-meta.mdc-list-item {
  padding-left: 0;
  padding-right: 16px;
}
.mdc-list-item--with-trailing-meta .mdc-list-item__end {
  -webkit-user-select: none;
  user-select: none;
  margin-left: 28px;
  margin-right: 16px;
}
[dir=rtl] .mdc-list-item--with-trailing-meta .mdc-list-item__end {
  margin-left: 16px;
  margin-right: 28px;
}
.mdc-list-item--with-trailing-meta.mdc-list-item--with-three-lines .mdc-list-item__end, .mdc-list-item--with-trailing-meta.mdc-list-item--with-two-lines .mdc-list-item__end {
  display: block;
  line-height: normal;
  align-self: flex-start;
  margin-top: 0;
}
.mdc-list-item--with-trailing-meta.mdc-list-item--with-three-lines .mdc-list-item__end::before, .mdc-list-item--with-trailing-meta.mdc-list-item--with-two-lines .mdc-list-item__end::before {
  display: inline-block;
  width: 0;
  height: 28px;
  content: "";
  vertical-align: 0;
}

.mdc-list-item--with-leading-radio .mdc-list-item__start,
.mdc-list-item--with-leading-checkbox .mdc-list-item__start {
  margin-left: 8px;
  margin-right: 24px;
}
[dir=rtl] .mdc-list-item--with-leading-radio .mdc-list-item__start,
[dir=rtl] .mdc-list-item--with-leading-checkbox .mdc-list-item__start {
  margin-left: 24px;
  margin-right: 8px;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines .mdc-list-item__start,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines .mdc-list-item__start {
  align-self: flex-start;
  margin-top: 8px;
}

.mdc-list-item--with-trailing-radio.mdc-list-item,
.mdc-list-item--with-trailing-checkbox.mdc-list-item {
  padding-left: 16px;
  padding-right: 0;
}
[dir=rtl] .mdc-list-item--with-trailing-radio.mdc-list-item,
[dir=rtl] .mdc-list-item--with-trailing-checkbox.mdc-list-item {
  padding-left: 0;
  padding-right: 16px;
}
.mdc-list-item--with-trailing-radio.mdc-list-item--with-leading-icon, .mdc-list-item--with-trailing-radio.mdc-list-item--with-leading-avatar,
.mdc-list-item--with-trailing-checkbox.mdc-list-item--with-leading-icon,
.mdc-list-item--with-trailing-checkbox.mdc-list-item--with-leading-avatar {
  padding-left: 0;
}
[dir=rtl] .mdc-list-item--with-trailing-radio.mdc-list-item--with-leading-icon, [dir=rtl] .mdc-list-item--with-trailing-radio.mdc-list-item--with-leading-avatar,
[dir=rtl] .mdc-list-item--with-trailing-checkbox.mdc-list-item--with-leading-icon,
[dir=rtl] .mdc-list-item--with-trailing-checkbox.mdc-list-item--with-leading-avatar {
  padding-right: 0;
}
.mdc-list-item--with-trailing-radio .mdc-list-item__end,
.mdc-list-item--with-trailing-checkbox .mdc-list-item__end {
  margin-left: 24px;
  margin-right: 8px;
}
[dir=rtl] .mdc-list-item--with-trailing-radio .mdc-list-item__end,
[dir=rtl] .mdc-list-item--with-trailing-checkbox .mdc-list-item__end {
  margin-left: 8px;
  margin-right: 24px;
}
.mdc-list-item--with-trailing-radio.mdc-list-item--with-three-lines .mdc-list-item__end,
.mdc-list-item--with-trailing-checkbox.mdc-list-item--with-three-lines .mdc-list-item__end {
  align-self: flex-start;
  margin-top: 8px;
}

.mdc-list-group__subheader {
  margin: 0.75rem 16px;
}

.mdc-list-item--disabled .mdc-list-item__start,
.mdc-list-item--disabled .mdc-list-item__content,
.mdc-list-item--disabled .mdc-list-item__end {
  opacity: 1;
}
.mdc-list-item--disabled .mdc-list-item__primary-text,
.mdc-list-item--disabled .mdc-list-item__secondary-text {
  opacity: var(--mat-list-list-item-disabled-label-text-opacity, 0.3);
}
.mdc-list-item--disabled.mdc-list-item--with-leading-icon .mdc-list-item__start {
  color: var(--mat-list-list-item-disabled-leading-icon-color, var(--mat-sys-on-surface));
  opacity: var(--mat-list-list-item-disabled-leading-icon-opacity, 0.38);
}
.mdc-list-item--disabled.mdc-list-item--with-trailing-icon .mdc-list-item__end {
  color: var(--mat-list-list-item-disabled-trailing-icon-color, var(--mat-sys-on-surface));
  opacity: var(--mat-list-list-item-disabled-trailing-icon-opacity, 0.38);
}

.mat-mdc-list-item.mat-mdc-list-item-both-leading-and-trailing, [dir=rtl] .mat-mdc-list-item.mat-mdc-list-item-both-leading-and-trailing {
  padding-left: 0;
  padding-right: 0;
}

.mdc-list-item.mdc-list-item--disabled .mdc-list-item__primary-text {
  color: var(--mat-list-list-item-disabled-label-text-color, var(--mat-sys-on-surface));
}

.mdc-list-item:hover::before {
  background-color: var(--mat-list-list-item-hover-state-layer-color, var(--mat-sys-on-surface));
  opacity: var(--mat-list-list-item-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}

.mdc-list-item.mdc-list-item--disabled::before {
  background-color: var(--mat-list-list-item-disabled-state-layer-color, var(--mat-sys-on-surface));
  opacity: var(--mat-list-list-item-disabled-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}

.mdc-list-item:focus::before {
  background-color: var(--mat-list-list-item-focus-state-layer-color, var(--mat-sys-on-surface));
  opacity: var(--mat-list-list-item-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}

.mdc-list-item--disabled .mdc-radio,
.mdc-list-item--disabled .mdc-checkbox {
  opacity: var(--mat-list-list-item-disabled-label-text-opacity, 0.3);
}

.mdc-list-item--with-leading-avatar .mat-mdc-list-item-avatar {
  border-radius: var(--mat-list-list-item-leading-avatar-shape, var(--mat-sys-corner-full));
  background-color: var(--mat-list-list-item-leading-avatar-color, var(--mat-sys-primary-container));
}

.mat-mdc-list-item-icon {
  font-size: var(--mat-list-list-item-leading-icon-size, 24px);
}

@media (forced-colors: active) {
  a.mdc-list-item--activated::after {
    content: "";
    position: absolute;
    top: 50%;
    right: 16px;
    transform: translateY(-50%);
    width: 10px;
    height: 0;
    border-bottom: solid 10px;
    border-radius: 10px;
  }
  a.mdc-list-item--activated [dir=rtl]::after {
    right: auto;
    left: 16px;
  }
}

.mat-mdc-list-base {
  display: block;
}
.mat-mdc-list-base .mdc-list-item__start,
.mat-mdc-list-base .mdc-list-item__end,
.mat-mdc-list-base .mdc-list-item__content {
  pointer-events: auto;
}

.mat-mdc-list-item,
.mat-mdc-list-option {
  width: 100%;
  box-sizing: border-box;
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-list-item:not(.mat-mdc-list-item-interactive),
.mat-mdc-list-option:not(.mat-mdc-list-item-interactive) {
  cursor: default;
}
.mat-mdc-list-item .mat-divider-inset,
.mat-mdc-list-option .mat-divider-inset {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
}
.mat-mdc-list-item .mat-mdc-list-item-avatar ~ .mat-divider-inset,
.mat-mdc-list-option .mat-mdc-list-item-avatar ~ .mat-divider-inset {
  margin-left: 72px;
}
[dir=rtl] .mat-mdc-list-item .mat-mdc-list-item-avatar ~ .mat-divider-inset,
[dir=rtl] .mat-mdc-list-option .mat-mdc-list-item-avatar ~ .mat-divider-inset {
  margin-right: 72px;
}

.mat-mdc-list-item-interactive::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  content: "";
  opacity: 0;
  pointer-events: none;
  border-radius: inherit;
}

.mat-mdc-list-item > .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}
.mat-mdc-list-item:focus-visible > .mat-focus-indicator::before {
  content: "";
}

.mat-mdc-list-item.mdc-list-item--with-three-lines .mat-mdc-list-item-line.mdc-list-item__secondary-text {
  white-space: nowrap;
  line-height: normal;
}
.mat-mdc-list-item.mdc-list-item--with-three-lines .mat-mdc-list-item-unscoped-content.mdc-list-item__secondary-text {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

mat-action-list button {
  background: none;
  color: inherit;
  border: none;
  font: inherit;
  outline: inherit;
  -webkit-tap-highlight-color: transparent;
  text-align: start;
}
mat-action-list button::-moz-focus-inner {
  border: 0;
}

.mdc-list-item--with-leading-icon .mdc-list-item__start {
  margin-inline-start: var(--mat-list-list-item-leading-icon-start-space, 16px);
  margin-inline-end: var(--mat-list-list-item-leading-icon-end-space, 16px);
}

.mat-mdc-nav-list .mat-mdc-list-item {
  border-radius: var(--mat-list-active-indicator-shape, var(--mat-sys-corner-full));
  --mat-focus-indicator-border-radius: var(--mat-list-active-indicator-shape, var(--mat-sys-corner-full));
}
.mat-mdc-nav-list .mat-mdc-list-item.mdc-list-item--activated {
  background-color: var(--mat-list-active-indicator-color, var(--mat-sys-secondary-container));
}
`,Xt=["unscopedContent"],Wt=["text"],Zt=[[["","matListItemAvatar",""],["","matListItemIcon",""]],[["","matListItemTitle",""]],[["","matListItemLine",""]],"*",[["","matListItemMeta",""]],[["mat-divider"]]],Yt=["[matListItemAvatar],[matListItemIcon]","[matListItemTitle]","[matListItemLine]","*","[matListItemMeta]","mat-divider"];var $t=new j("ListOption"),G=(()=>{class i{_elementRef=d(R);constructor(){}static \u0275fac=function(e){return new(e||i)};static \u0275dir=f({type:i,selectors:[["","matListItemTitle",""]],hostAttrs:[1,"mat-mdc-list-item-title","mdc-list-item__primary-text"]})}return i})(),U=(()=>{class i{_elementRef=d(R);constructor(){}static \u0275fac=function(e){return new(e||i)};static \u0275dir=f({type:i,selectors:[["","matListItemLine",""]],hostAttrs:[1,"mat-mdc-list-item-line","mdc-list-item__secondary-text"]})}return i})(),Jt=(()=>{class i{static \u0275fac=function(e){return new(e||i)};static \u0275dir=f({type:i,selectors:[["","matListItemMeta",""]],hostAttrs:[1,"mat-mdc-list-item-meta","mdc-list-item__end"]})}return i})(),Nt=(()=>{class i{_listOption=d($t,{optional:!0});constructor(){}_isAlignedAtStart(){return!this._listOption||this._listOption?._getTogglePosition()==="after"}static \u0275fac=function(e){return new(e||i)};static \u0275dir=f({type:i,hostVars:4,hostBindings:function(e,n){e&2&&F("mdc-list-item__start",n._isAlignedAtStart())("mdc-list-item__end",!n._isAlignedAtStart())}})}return i})(),ti=(()=>{class i extends Nt{static \u0275fac=(()=>{let t;return function(n){return(t||(t=I(i)))(n||i)}})();static \u0275dir=f({type:i,selectors:[["","matListItemAvatar",""]],hostAttrs:[1,"mat-mdc-list-item-avatar"],features:[A]})}return i})(),ii=(()=>{class i extends Nt{static \u0275fac=(()=>{let t;return function(n){return(t||(t=I(i)))(n||i)}})();static \u0275dir=f({type:i,selectors:[["","matListItemIcon",""]],hostAttrs:[1,"mat-mdc-list-item-icon"],features:[A]})}return i})(),ei=new j("MAT_LIST_CONFIG"),H=(()=>{class i{_isNonInteractive=!0;get disableRipple(){return this._disableRipple}set disableRipple(t){this._disableRipple=S(t)}_disableRipple=!1;get disabled(){return this._disabled()}set disabled(t){this._disabled.set(S(t))}_disabled=b(!1);_defaultOptions=d(ei,{optional:!0});static \u0275fac=function(e){return new(e||i)};static \u0275dir=f({type:i,hostVars:1,hostBindings:function(e,n){e&2&&T("aria-disabled",n.disabled)},inputs:{disableRipple:"disableRipple",disabled:"disabled"}})}return i})(),ni=(()=>{class i{_elementRef=d(R);_ngZone=d(W);_listBase=d(H,{optional:!0});_platform=d(ot);_hostElement;_isButtonElement;_noopAnimations=rt();_avatars;_icons;set lines(t){this._explicitLines=ct(t,null),this._updateItemLines(!1)}_explicitLines=null;get disableRipple(){return this.disabled||this._disableRipple||this._noopAnimations||!!this._listBase?.disableRipple}set disableRipple(t){this._disableRipple=S(t)}_disableRipple=!1;get disabled(){return this._disabled()||!!this._listBase?.disabled}set disabled(t){this._disabled.set(S(t))}_disabled=b(!1);_subscriptions=new q;_rippleRenderer=null;_hasUnscopedTextContent=!1;rippleConfig;get rippleDisabled(){return this.disableRipple||!!this.rippleConfig.disabled}constructor(){d(st).load(pt);let t=d(ht,{optional:!0});this.rippleConfig=t||{},this._hostElement=this._elementRef.nativeElement,this._isButtonElement=this._hostElement.nodeName.toLowerCase()==="button",this._listBase&&!this._listBase._isNonInteractive&&this._initInteractiveListItem(),this._isButtonElement&&!this._hostElement.hasAttribute("type")&&this._hostElement.setAttribute("type","button")}ngAfterViewInit(){this._monitorProjectedLinesAndTitle(),this._updateItemLines(!0)}ngOnDestroy(){this._subscriptions.unsubscribe(),this._rippleRenderer!==null&&this._rippleRenderer._removeTriggerEvents()}_hasIconOrAvatar(){return!!(this._avatars.length||this._icons.length)}_initInteractiveListItem(){this._hostElement.classList.add("mat-mdc-list-item-interactive"),this._rippleRenderer=new dt(this,this._ngZone,this._hostElement,this._platform,d(X)),this._rippleRenderer.setupTriggerEvents(this._hostElement)}_monitorProjectedLinesAndTitle(){this._ngZone.runOutsideAngular(()=>{this._subscriptions.add(K(this._lines.changes,this._titles.changes).subscribe(()=>this._updateItemLines(!1)))})}_updateItemLines(t){if(!this._lines||!this._titles||!this._unscopedContent)return;t&&this._checkDomForUnscopedTextContent();let e=this._explicitLines??this._inferLinesFromContent(),n=this._unscopedContent.nativeElement;if(this._hostElement.classList.toggle("mat-mdc-list-item-single-line",e<=1),this._hostElement.classList.toggle("mdc-list-item--with-one-line",e<=1),this._hostElement.classList.toggle("mdc-list-item--with-two-lines",e===2),this._hostElement.classList.toggle("mdc-list-item--with-three-lines",e===3),this._hasUnscopedTextContent){let m=this._titles.length===0&&e===1;n.classList.toggle("mdc-list-item__primary-text",m),n.classList.toggle("mdc-list-item__secondary-text",!m)}else n.classList.remove("mdc-list-item__primary-text"),n.classList.remove("mdc-list-item__secondary-text")}_inferLinesFromContent(){let t=this._titles.length+this._lines.length;return this._hasUnscopedTextContent&&(t+=1),t}_checkDomForUnscopedTextContent(){this._hasUnscopedTextContent=Array.from(this._unscopedContent.nativeElement.childNodes).filter(t=>t.nodeType!==t.COMMENT_NODE).some(t=>!!(t.textContent&&t.textContent.trim()))}static \u0275fac=function(e){return new(e||i)};static \u0275dir=f({type:i,contentQueries:function(e,n,m){if(e&1&&Q(m,ti,4)(m,ii,4),e&2){let u;w(u=C())&&(n._avatars=u),w(u=C())&&(n._icons=u)}},hostVars:4,hostBindings:function(e,n){e&2&&(T("aria-disabled",n.disabled)("disabled",n._isButtonElement&&n.disabled||null),F("mdc-list-item--disabled",n.disabled))},inputs:{lines:"lines",disableRipple:"disableRipple",disabled:"disabled"}})}return i})();var Qt=(()=>{class i extends ni{_lines;_titles;_meta;_unscopedContent;_itemText;get activated(){return this._activated}set activated(t){this._activated=S(t)}_activated=!1;_getAriaCurrent(){return this._hostElement.nodeName==="A"&&this._activated?"page":null}_hasBothLeadingAndTrailing(){return this._meta.length!==0&&(this._avatars.length!==0||this._icons.length!==0)}static \u0275fac=(()=>{let t;return function(n){return(t||(t=I(i)))(n||i)}})();static \u0275cmp=E({type:i,selectors:[["mat-list-item"],["a","mat-list-item",""],["button","mat-list-item",""]],contentQueries:function(e,n,m){if(e&1&&Q(m,U,5)(m,G,5)(m,Jt,5),e&2){let u;w(u=C())&&(n._lines=u),w(u=C())&&(n._titles=u),w(u=C())&&(n._meta=u)}},viewQuery:function(e,n){if(e&1&&$(Xt,5)(Wt,5),e&2){let m;w(m=C())&&(n._unscopedContent=m.first),w(m=C())&&(n._itemText=m.first)}},hostAttrs:[1,"mat-mdc-list-item","mdc-list-item"],hostVars:13,hostBindings:function(e,n){e&2&&(T("aria-current",n._getAriaCurrent()),F("mdc-list-item--activated",n.activated)("mdc-list-item--with-leading-avatar",n._avatars.length!==0)("mdc-list-item--with-leading-icon",n._icons.length!==0)("mdc-list-item--with-trailing-meta",n._meta.length!==0)("mat-mdc-list-item-both-leading-and-trailing",n._hasBothLeadingAndTrailing())("_mat-animation-noopable",n._noopAnimations))},inputs:{activated:"activated"},exportAs:["matListItem"],features:[A],ngContentSelectors:Yt,decls:10,vars:0,consts:[["unscopedContent",""],[1,"mdc-list-item__content"],[1,"mat-mdc-list-item-unscoped-content",3,"cdkObserveContent"],[1,"mat-focus-indicator"]],template:function(e,n){e&1&&(N(Zt),y(0),o(1,"span",1),y(2,1),y(3,2),o(4,"span",2,0),p("cdkObserveContent",function(){return n._updateItemLines(!0)}),y(6,3),a()(),y(7,4),y(8,5),O(9,"div",3))},dependencies:[lt],encapsulation:2,changeDetection:0})}return i})();var Ht=(()=>{class i extends H{_isNonInteractive=!1;static \u0275fac=(()=>{let t;return function(n){return(t||(t=I(i)))(n||i)}})();static \u0275cmp=E({type:i,selectors:[["mat-nav-list"]],hostAttrs:["role","navigation",1,"mat-mdc-nav-list","mat-mdc-list-base","mdc-list"],exportAs:["matNavList"],features:[tt([{provide:H,useExisting:i}]),A],ngContentSelectors:qt,decls:1,vars:0,template:function(e,n){e&1&&(N(),y(0))},styles:[Kt],encapsulation:2,changeDetection:0})}return i})();var Gt=(()=>{class i{static \u0275fac=function(e){return new(e||i)};static \u0275mod=B({type:i});static \u0275inj=z({imports:[mt,_t,gt,V,jt]})}return i})();var oi=(i,s)=>s.id;function ri(i,s){i&1&&(o(0,"div",1),O(1,"mat-spinner",2),o(2,"p"),r(3,"Cargando contenedor\u2026"),a()())}function ci(i,s){if(i&1&&(o(0,"p",9),r(1),a()),i&2){let t=l(2);c(),h(t.errorAccion())}}function si(i,s){if(i&1){let t=M();o(0,"button",19),p("click",function(){_(t);let n=l(3);return g(n.mostrarFormArribo())}),o(1,"mat-icon"),r(2,"anchor"),a(),r(3),a()}if(i&2){let t=l(2),e=l();v("disabled",e.accionEnCurso()),c(3),P("",t.fechaArriboReal?"Corregir arribo real":"Confirmar arribo real"," ")}}function li(i,s){if(i&1){let t=M();o(0,"div",21)(1,"mat-form-field",22)(2,"mat-label"),r(3,"Fecha de arribo real"),a(),o(4,"input",23),p("ngModelChange",function(n){_(t);let m=l(3);return g(m.fechaArriboForm.set(n))}),a()(),o(5,"div",24)(6,"button",25),p("click",function(){_(t);let n=l(3);return g(n.confirmarArriboReal())}),r(7,"Guardar"),a(),o(8,"button",26),p("click",function(){_(t);let n=l(3);return g(n.cancelarArribo())}),r(9,"Cancelar"),a()()()}if(i&2){let t=l(3);c(4),v("ngModel",t.fechaArriboForm()),c(2),v("disabled",t.accionEnCurso())}}function mi(i,s){if(i&1){let t=M();o(0,"div",14)(1,"div",16),r(2,"Confirmaciones manuales"),a(),o(3,"p",17),r(4," Usa esto cuando el scraper del terminal no pueda confirmar el dato (hoy no entrega fecha de arribo real ni estado de retiro). "),a(),o(5,"div",18)(6,"button",19),p("click",function(){_(t);let n=l(2);return g(n.marcarRetiro())}),o(7,"mat-icon"),r(8,"local_shipping"),a(),r(9,"Marcar retiro "),a(),o(10,"button",19),p("click",function(){_(t);let n=l(2);return g(n.marcarDevolucionVacia())}),o(11,"mat-icon"),r(12,"assignment_turned_in"),a(),r(13,"Marcar devoluci\xF3n vac\xEDa "),a(),x(14,si,4,2,"button",20),a(),x(15,li,10,2,"div",21),a()}if(i&2){let t=l(),e=l();c(6),v("disabled",e.accionEnCurso()||!!t.fechaRetiroContainer),c(4),v("disabled",e.accionEnCurso()||!t.fechaRetiroContainer),c(4),k(e.mostrandoFormArribo()?-1:14),c(),k(e.mostrandoFormArribo()?15:-1)}}function di(i,s){if(i&1){let t=M();o(0,"div",28)(1,"button",26),p("click",function(){_(t);let n=l(3);return g(n.iniciarEdicion())}),o(2,"mat-icon"),r(3,"edit"),a(),r(4,"Corregir d\xEDas libres "),a()()}}function hi(i,s){if(i&1&&(o(0,"div",27)(1,"div",11)(2,"div",12),r(3,"Demurrage"),a(),o(4,"div",13),r(5),a()(),o(6,"div",11)(7,"div",12),r(8,"Detention"),a(),o(9,"div",13),r(10),a()()(),x(11,di,5,0,"div",28)),i&2){let t=l(),e=l();c(5),P("",t.diasLibresDemurrage," d\xEDas"),c(5),P("",t.diasLibresDetention," d\xEDas"),c(),k(e.puedeEditarDiasLibres()?11:-1)}}function pi(i,s){if(i&1){let t=M();o(0,"div",21)(1,"mat-form-field",22)(2,"mat-label"),r(3,"D\xEDas libres demurrage"),a(),o(4,"input",29),p("ngModelChange",function(n){_(t);let m=l(2);return g(m.diasDemurrageForm.set(n))}),a()(),o(5,"mat-form-field",22)(6,"mat-label"),r(7,"D\xEDas libres detention"),a(),o(8,"input",29),p("ngModelChange",function(n){_(t);let m=l(2);return g(m.diasDetentionForm.set(n))}),a()()(),o(9,"div",24)(10,"button",25),p("click",function(){_(t);let n=l(2);return g(n.guardarDiasLibres())}),r(11,"Guardar"),a(),o(12,"button",26),p("click",function(){_(t);let n=l(2);return g(n.cancelarEdicion())}),r(13,"Cancelar"),a()()}if(i&2){let t=l(2);c(4),v("ngModel",t.diasDemurrageForm()),c(4),v("ngModel",t.diasDetentionForm()),c(2),v("disabled",t.accionEnCurso())}}function _i(i,s){if(i&1&&(o(0,"mat-list-item")(1,"span",30),r(2),a(),o(3,"span",31),r(4),D(5,"date"),a()()),i&2){let t=s.$implicit;c(2),h(t.descripcion),c(2),J("",t.origen," \xB7 ",L(5,3,t.fechaOcurrencia,"dd-MM-yyyy HH:mm"))}}function gi(i,s){i&1&&(o(0,"p",17),r(1,"Todav\xEDa no hay hitos registrados para este contenedor."),a())}function bi(i,s){if(i&1){let t=M();o(0,"div",3)(1,"button",4)(2,"mat-icon"),r(3,"arrow_back"),a()(),o(4,"h4",5),r(5),a(),O(6,"app-risk-badge",6)(7,"span",7),o(8,"button",8),p("click",function(){_(t);let n=l();return g(n.imprimir())}),o(9,"mat-icon"),r(10,"print"),a(),r(11,"Imprimir "),a()(),x(12,ci,2,1,"p",9),o(13,"div",10)(14,"div",11)(15,"div",12),r(16,"Naviera"),a(),o(17,"div",13),r(18),a()(),o(19,"div",11)(20,"div",12),r(21,"Puerto destino"),a(),o(22,"div",13),r(23),a()(),o(24,"div",11)(25,"div",12),r(26,"N\xB0 BL"),a(),o(27,"div",13),r(28),a()(),o(29,"div",11)(30,"div",12),r(31,"Forwarder"),a(),o(32,"div",13),r(33),a()(),o(34,"div",11)(35,"div",12),r(36,"Terminal origen"),a(),o(37,"div",13),r(38),a()(),o(39,"div",11)(40,"div",12),r(41,"Terminal llegada"),a(),o(42,"div",13),r(43),a()(),o(44,"div",11)(45,"div",12),r(46,"Estado puerto"),a(),o(47,"div",13),r(48),a()()(),o(49,"div",10)(50,"div",11)(51,"div",12),r(52,"Llegada estimada"),a(),o(53,"div",13),r(54),D(55,"date"),a()(),o(56,"div",11)(57,"div",12),r(58,"Arribo real"),a(),o(59,"div",13),r(60),D(61,"date"),a()(),o(62,"div",11)(63,"div",12),r(64,"Retiro contenedor"),a(),o(65,"div",13),r(66),D(67,"date"),a()(),o(68,"div",11)(69,"div",12),r(70,"Deadline demurrage"),a(),o(71,"div",13),r(72),D(73,"date"),a()(),o(74,"div",11)(75,"div",12),r(76,"Deadline detention"),a(),o(77,"div",13),r(78),D(79,"date"),a()()(),x(80,mi,16,4,"div",14),o(81,"div",15)(82,"div",16),r(83,"D\xEDas libres"),a(),x(84,hi,12,3)(85,pi,14,3),a(),o(86,"div",15)(87,"div",16),r(88,"Hitos"),a(),o(89,"mat-nav-list"),Z(90,_i,6,6,"mat-list-item",null,oi,!1,gi,2,0,"p",17),a()()}if(i&2){let t=s,e=l();c(5),h(t.numeroContainer),c(),v("nivel",t.nivelRiesgo),c(6),k(e.errorAccion()?12:-1),c(6),h(t.naviera??"\u2014"),c(5),h(t.puertoDestino??"\u2014"),c(5),h(t.numeroBl??"\u2014"),c(5),h(t.nombreForwarder??"\u2014"),c(5),h(t.terminalOrigen??"\u2014"),c(5),h(t.terminalLlegada??"\u2014"),c(5),h(t.estadoPuerto??"\u2014"),c(6),h(t.eta?L(55,18,t.eta,"dd-MM-yyyy HH:mm"):"\u2014"),c(6),h(t.fechaArriboReal?L(61,21,t.fechaArriboReal,"dd-MM-yyyy HH:mm"):"\u2014"),c(6),h(t.fechaRetiroContainer?L(67,24,t.fechaRetiroContainer,"dd-MM-yyyy HH:mm"):"\u2014"),c(6),h(t.deadlineDemurrage?L(73,27,t.deadlineDemurrage,"dd-MM-yyyy HH:mm"):"\u2014"),c(6),h(t.deadlineDetention?L(79,30,t.deadlineDetention,"dd-MM-yyyy HH:mm"):"\u2014"),c(2),k(e.puedeEditarDiasLibres()?80:-1),c(4),k(e.editando()?85:84),c(6),Y(t.hitos)}}function ui(i,s){i&1&&(o(0,"p"),r(1,"No se encontr\xF3 el contenedor solicitado."),a())}var Ut=class i{route=d(nt);containerService=d(Pt);auth=d(bt);id=Number(this.route.snapshot.paramMap.get("id"));detalle=b(void 0);cargando=b(!0);puedeEditarDiasLibres=it(()=>this.auth.rol()==="Analista");editando=b(!1);diasDemurrageForm=b(0);diasDetentionForm=b(0);mostrandoFormArribo=b(!1);fechaArriboForm=b("");accionEnCurso=b(!1);errorAccion=b(null);constructor(){this.cargar()}cargar(){this.cargando.set(!0),this.containerService.getDetalle(this.id).subscribe({next:s=>{this.detalle.set(s),this.cargando.set(!1)},error:()=>{this.cargando.set(!1)}})}iniciarEdicion(){let s=this.detalle();s&&(this.diasDemurrageForm.set(s.diasLibresDemurrage),this.diasDetentionForm.set(s.diasLibresDetention),this.editando.set(!0))}guardarDiasLibres(){this.ejecutarAccion(this.containerService.actualizarDiasLibres(this.id,this.diasDemurrageForm(),this.diasDetentionForm()),()=>this.editando.set(!1))}cancelarEdicion(){this.editando.set(!1)}marcarRetiro(){this.ejecutarAccion(this.containerService.marcarRetiro(this.id))}marcarDevolucionVacia(){this.ejecutarAccion(this.containerService.marcarDevolucionVacia(this.id))}mostrarFormArribo(){this.fechaArriboForm.set(new Date().toISOString().slice(0,10)),this.mostrandoFormArribo.set(!0)}cancelarArribo(){this.mostrandoFormArribo.set(!1)}confirmarArriboReal(){if(!this.fechaArriboForm())return;let s=new Date(this.fechaArriboForm()).toISOString();this.ejecutarAccion(this.containerService.confirmarArriboReal(this.id,s),()=>this.mostrandoFormArribo.set(!1))}imprimir(){window.print()}ejecutarAccion(s,t){this.accionEnCurso.set(!0),this.errorAccion.set(null),s.subscribe({next:()=>{this.accionEnCurso.set(!1),t?.(),this.cargar()},error:e=>{this.accionEnCurso.set(!1),this.errorAccion.set(e?.error?.detail??"Ocurri\xF3 un error al ejecutar la acci\xF3n.")}})}static \u0275fac=function(t){return new(t||i)};static \u0275cmp=E({type:i,selectors:[["app-container-detail"]],decls:4,vars:1,consts:[[1,"pv-page"],[1,"detail-loading"],["diameter","32"],[1,"pv-title-row"],["matIconButton","","matTooltip","Volver al listado","routerLink","/dashboard",1,"no-print"],[1,"pv-page-title"],[3,"nivel"],[1,"pv-spacer"],["matButton","outlined",1,"no-print",3,"click"],[1,"detail-error"],[1,"pv-box","pv-section","resumen-grid"],[1,"detail-col"],[1,"detail-label"],[1,"detail-value"],[1,"pv-box","pv-section","no-print"],[1,"pv-box","pv-section"],[1,"pv-section-title"],[1,"pv-hint-text"],[1,"pv-btn-group"],["matButton","outlined",3,"click","disabled"],["matButton","outlined",3,"disabled"],[1,"pv-form-row"],["appearance","outline","subscriptSizing","dynamic",1,"pv-col-3"],["matInput","","type","date",3,"ngModelChange","ngModel"],[1,"pv-form-actions"],["matButton","filled",1,"btn-primary",3,"click","disabled"],["matButton","outlined",3,"click"],[1,"resumen-grid"],[1,"pv-form-actions","no-print"],["matInput","","type","number",3,"ngModelChange","ngModel"],["matListItemTitle",""],["matListItemLine",""]],template:function(t,e){if(t&1&&(o(0,"div",0),x(1,ri,4,0,"div",1)(2,bi,93,33)(3,ui,2,0,"p"),a()),t&2){let n;c(),k(e.cargando()?1:(n=e.detalle())?2:3,n)}},dependencies:[at,kt,ut,xt,vt,ft,yt,It,St,Et,Tt,At,Gt,Ht,Qt,U,G,Mt,Ct,wt,Lt,Dt,Rt,zt,Ft,Ot,Bt,et],styles:[".resumen-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:1rem 1.5rem}.detail-col[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:.25rem}.detail-label[_ngcontent-%COMP%]{font-size:var(--pv-font-size-base);color:var(--mat-sys-on-surface-variant)}.detail-value[_ngcontent-%COMP%]{font-size:var(--pv-font-size-md);font-weight:500}.detail-loading[_ngcontent-%COMP%]{display:flex;flex-direction:column;align-items:center;gap:12px;padding:48px 0}.detail-error[_ngcontent-%COMP%]{color:var(--mat-sys-error)}"]})};export{Ut as ContainerDetailComponent};
