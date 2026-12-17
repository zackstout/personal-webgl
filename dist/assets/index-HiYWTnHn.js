const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./MoonPost-DZmHFHUH.js","./CodeBlock--SKGSMKn.js","./CodeBlock-CpkHc1ny.css","./Footnote-Ci2cPHCB.js","./Footnote-QNMOfMfE.css","./CramerPost-CyFsz7rt.js","./CramerPost-DQN7Zqaa.css","./CellularAutomataPost-DC_NuaTp.js","./CellularAutomataPost-B0ybst46.css","./ShadersPost-CJoYZ67X.js","./ShadersPost-CsWqU08l.css","./NestedWidgetsPost-D5EI3a8X.js","./NestedWidgetsPost-CnXjubCl.css"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/**
* @vue/shared v3.4.34
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**//*! #__NO_SIDE_EFFECTS__ */function df(n,e){const t=new Set(n.split(","));return i=>t.has(i)}const St={},Os=[],Gn=()=>{},fv=()=>!1,Cl=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&(n.charCodeAt(2)>122||n.charCodeAt(2)<97),hf=n=>n.startsWith("onUpdate:"),sn=Object.assign,pf=(n,e)=>{const t=n.indexOf(e);t>-1&&n.splice(t,1)},dv=Object.prototype.hasOwnProperty,rt=(n,e)=>dv.call(n,e),Ge=Array.isArray,ks=n=>Zo(n)==="[object Map]",Rl=n=>Zo(n)==="[object Set]",_d=n=>Zo(n)==="[object Date]",Ye=n=>typeof n=="function",It=n=>typeof n=="string",yi=n=>typeof n=="symbol",yt=n=>n!==null&&typeof n=="object",Dp=n=>(yt(n)||Ye(n))&&Ye(n.then)&&Ye(n.catch),Up=Object.prototype.toString,Zo=n=>Up.call(n),hv=n=>Zo(n).slice(8,-1),Np=n=>Zo(n)==="[object Object]",mf=n=>It(n)&&n!=="NaN"&&n[0]!=="-"&&""+parseInt(n,10)===n,To=df(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),Pl=n=>{const e=Object.create(null);return t=>e[t]||(e[t]=n(t))},pv=/-(\w)/g,ni=Pl(n=>n.replace(pv,(e,t)=>t?t.toUpperCase():"")),mv=/\B([A-Z])/g,Mr=Pl(n=>n.replace(mv,"-$1").toLowerCase()),Ll=Pl(n=>n.charAt(0).toUpperCase()+n.slice(1)),Zl=Pl(n=>n?`on${Ll(n)}`:""),gr=(n,e)=>!Object.is(n,e),Ga=(n,...e)=>{for(let t=0;t<n.length;t++)n[t](...e)},Fp=(n,e,t,i=!1)=>{Object.defineProperty(n,e,{configurable:!0,enumerable:!1,writable:i,value:t})},Yc=n=>{const e=parseFloat(n);return isNaN(e)?n:e};let vd;const Op=()=>vd||(vd=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function lr(n){if(Ge(n)){const e={};for(let t=0;t<n.length;t++){const i=n[t],r=It(i)?xv(i):lr(i);if(r)for(const s in r)e[s]=r[s]}return e}else if(It(n)||yt(n))return n}const gv=/;(?![^(]*\))/g,_v=/:([^]+)/,vv=/\/\*[^]*?\*\//g;function xv(n){const e={};return n.replace(vv,"").split(gv).forEach(t=>{if(t){const i=t.split(_v);i.length>1&&(e[i[0].trim()]=i[1].trim())}}),e}function mt(n){let e="";if(It(n))e=n;else if(Ge(n))for(let t=0;t<n.length;t++){const i=mt(n[t]);i&&(e+=i+" ")}else if(yt(n))for(const t in n)n[t]&&(e+=t+" ");return e.trim()}const yv="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",Sv=df(yv);function kp(n){return!!n||n===""}function Mv(n,e){if(n.length!==e.length)return!1;let t=!0;for(let i=0;t&&i<n.length;i++)t=Il(n[i],e[i]);return t}function Il(n,e){if(n===e)return!0;let t=_d(n),i=_d(e);if(t||i)return t&&i?n.getTime()===e.getTime():!1;if(t=yi(n),i=yi(e),t||i)return n===e;if(t=Ge(n),i=Ge(e),t||i)return t&&i?Mv(n,e):!1;if(t=yt(n),i=yt(e),t||i){if(!t||!i)return!1;const r=Object.keys(n).length,s=Object.keys(e).length;if(r!==s)return!1;for(const o in n){const a=n.hasOwnProperty(o),l=e.hasOwnProperty(o);if(a&&!l||!a&&l||!Il(n[o],e[o]))return!1}}return String(n)===String(e)}function Bp(n,e){return n.findIndex(t=>Il(t,e))}const zp=n=>!!(n&&n.__v_isRef===!0),Ne=n=>It(n)?n:n==null?"":Ge(n)||yt(n)&&(n.toString===Up||!Ye(n.toString))?zp(n)?Ne(n.value):JSON.stringify(n,Vp,2):String(n),Vp=(n,e)=>zp(e)?Vp(n,e.value):ks(e)?{[`Map(${e.size})`]:[...e.entries()].reduce((t,[i,r],s)=>(t[Jl(i,s)+" =>"]=r,t),{})}:Rl(e)?{[`Set(${e.size})`]:[...e.values()].map(t=>Jl(t))}:yi(e)?Jl(e):yt(e)&&!Ge(e)&&!Np(e)?String(e):e,Jl=(n,e="")=>{var t;return yi(n)?`Symbol(${(t=n.description)!=null?t:e})`:n};/**
* @vue/reactivity v3.4.34
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Qn;class bv{constructor(e=!1){this.detached=e,this._active=!0,this.effects=[],this.cleanups=[],this.parent=Qn,!e&&Qn&&(this.index=(Qn.scopes||(Qn.scopes=[])).push(this)-1)}get active(){return this._active}run(e){if(this._active){const t=Qn;try{return Qn=this,e()}finally{Qn=t}}}on(){Qn=this}off(){Qn=this.parent}stop(e){if(this._active){let t,i;for(t=0,i=this.effects.length;t<i;t++)this.effects[t].stop();for(t=0,i=this.cleanups.length;t<i;t++)this.cleanups[t]();if(this.scopes)for(t=0,i=this.scopes.length;t<i;t++)this.scopes[t].stop(!0);if(!this.detached&&this.parent&&!e){const r=this.parent.scopes.pop();r&&r!==this&&(this.parent.scopes[this.index]=r,r.index=this.index)}this.parent=void 0,this._active=!1}}}function Ev(n,e=Qn){e&&e.active&&e.effects.push(n)}function Tv(){return Qn}let jr;class gf{constructor(e,t,i,r){this.fn=e,this.trigger=t,this.scheduler=i,this.active=!0,this.deps=[],this._dirtyLevel=4,this._trackId=0,this._runnings=0,this._shouldSchedule=!1,this._depsLength=0,Ev(this,r)}get dirty(){if(this._dirtyLevel===2||this._dirtyLevel===3){this._dirtyLevel=1,br();for(let e=0;e<this._depsLength;e++){const t=this.deps[e];if(t.computed&&(wv(t.computed),this._dirtyLevel>=4))break}this._dirtyLevel===1&&(this._dirtyLevel=0),Er()}return this._dirtyLevel>=4}set dirty(e){this._dirtyLevel=e?4:0}run(){if(this._dirtyLevel=0,!this.active)return this.fn();let e=cr,t=jr;try{return cr=!0,jr=this,this._runnings++,xd(this),this.fn()}finally{yd(this),this._runnings--,jr=t,cr=e}}stop(){this.active&&(xd(this),yd(this),this.onStop&&this.onStop(),this.active=!1)}}function wv(n){return n.value}function xd(n){n._trackId++,n._depsLength=0}function yd(n){if(n.deps.length>n._depsLength){for(let e=n._depsLength;e<n.deps.length;e++)Hp(n.deps[e],n);n.deps.length=n._depsLength}}function Hp(n,e){const t=n.get(e);t!==void 0&&e._trackId!==t&&(n.delete(e),n.size===0&&n.cleanup())}let cr=!0,Kc=0;const Gp=[];function br(){Gp.push(cr),cr=!1}function Er(){const n=Gp.pop();cr=n===void 0?!0:n}function _f(){Kc++}function vf(){for(Kc--;!Kc&&jc.length;)jc.shift()()}function Wp(n,e,t){if(e.get(n)!==n._trackId){e.set(n,n._trackId);const i=n.deps[n._depsLength];i!==e?(i&&Hp(i,n),n.deps[n._depsLength++]=e):n._depsLength++}}const jc=[];function Xp(n,e,t){_f();for(const i of n.keys()){let r;i._dirtyLevel<e&&(r??(r=n.get(i)===i._trackId))&&(i._shouldSchedule||(i._shouldSchedule=i._dirtyLevel===0),i._dirtyLevel=e),i._shouldSchedule&&(r??(r=n.get(i)===i._trackId))&&(i.trigger(),(!i._runnings||i.allowRecurse)&&i._dirtyLevel!==2&&(i._shouldSchedule=!1,i.scheduler&&jc.push(i.scheduler)))}vf()}const $p=(n,e)=>{const t=new Map;return t.cleanup=n,t.computed=e,t},Zc=new WeakMap,Zr=Symbol(""),Jc=Symbol("");function Mn(n,e,t){if(cr&&jr){let i=Zc.get(n);i||Zc.set(n,i=new Map);let r=i.get(t);r||i.set(t,r=$p(()=>i.delete(t))),Wp(jr,r)}}function Fi(n,e,t,i,r,s){const o=Zc.get(n);if(!o)return;let a=[];if(e==="clear")a=[...o.values()];else if(t==="length"&&Ge(n)){const l=Number(i);o.forEach((c,u)=>{(u==="length"||!yi(u)&&u>=l)&&a.push(c)})}else switch(t!==void 0&&a.push(o.get(t)),e){case"add":Ge(n)?mf(t)&&a.push(o.get("length")):(a.push(o.get(Zr)),ks(n)&&a.push(o.get(Jc)));break;case"delete":Ge(n)||(a.push(o.get(Zr)),ks(n)&&a.push(o.get(Jc)));break;case"set":ks(n)&&a.push(o.get(Zr));break}_f();for(const l of a)l&&Xp(l,4);vf()}const Av=df("__proto__,__v_isRef,__isVue"),qp=new Set(Object.getOwnPropertyNames(Symbol).filter(n=>n!=="arguments"&&n!=="caller").map(n=>Symbol[n]).filter(yi)),Sd=Cv();function Cv(){const n={};return["includes","indexOf","lastIndexOf"].forEach(e=>{n[e]=function(...t){const i=ut(this);for(let s=0,o=this.length;s<o;s++)Mn(i,"get",s+"");const r=i[e](...t);return r===-1||r===!1?i[e](...t.map(ut)):r}}),["push","pop","shift","unshift","splice"].forEach(e=>{n[e]=function(...t){br(),_f();const i=ut(this)[e].apply(this,t);return vf(),Er(),i}}),n}function Rv(n){yi(n)||(n=String(n));const e=ut(this);return Mn(e,"has",n),e.hasOwnProperty(n)}class Yp{constructor(e=!1,t=!1){this._isReadonly=e,this._isShallow=t}get(e,t,i){const r=this._isReadonly,s=this._isShallow;if(t==="__v_isReactive")return!r;if(t==="__v_isReadonly")return r;if(t==="__v_isShallow")return s;if(t==="__v_raw")return i===(r?s?Hv:Jp:s?Zp:jp).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(i)?e:void 0;const o=Ge(e);if(!r){if(o&&rt(Sd,t))return Reflect.get(Sd,t,i);if(t==="hasOwnProperty")return Rv}const a=Reflect.get(e,t,i);return(yi(t)?qp.has(t):Av(t))||(r||Mn(e,"get",t),s)?a:bn(a)?o&&mf(t)?a:a.value:yt(a)?r?Qp(a):Ul(a):a}}class Kp extends Yp{constructor(e=!1){super(!1,e)}set(e,t,i,r){let s=e[t];if(!this._isShallow){const l=rs(s);if(!qs(i)&&!rs(i)&&(s=ut(s),i=ut(i)),!Ge(e)&&bn(s)&&!bn(i))return l?!1:(s.value=i,!0)}const o=Ge(e)&&mf(t)?Number(t)<e.length:rt(e,t),a=Reflect.set(e,t,i,r);return e===ut(r)&&(o?gr(i,s)&&Fi(e,"set",t,i):Fi(e,"add",t,i)),a}deleteProperty(e,t){const i=rt(e,t);e[t];const r=Reflect.deleteProperty(e,t);return r&&i&&Fi(e,"delete",t,void 0),r}has(e,t){const i=Reflect.has(e,t);return(!yi(t)||!qp.has(t))&&Mn(e,"has",t),i}ownKeys(e){return Mn(e,"iterate",Ge(e)?"length":Zr),Reflect.ownKeys(e)}}class Pv extends Yp{constructor(e=!1){super(!0,e)}set(e,t){return!0}deleteProperty(e,t){return!0}}const Lv=new Kp,Iv=new Pv,Dv=new Kp(!0);const xf=n=>n,Dl=n=>Reflect.getPrototypeOf(n);function ca(n,e,t=!1,i=!1){n=n.__v_raw;const r=ut(n),s=ut(e);t||(gr(e,s)&&Mn(r,"get",e),Mn(r,"get",s));const{has:o}=Dl(r),a=i?xf:t?Mf:Oo;if(o.call(r,e))return a(n.get(e));if(o.call(r,s))return a(n.get(s));n!==r&&n.get(e)}function ua(n,e=!1){const t=this.__v_raw,i=ut(t),r=ut(n);return e||(gr(n,r)&&Mn(i,"has",n),Mn(i,"has",r)),n===r?t.has(n):t.has(n)||t.has(r)}function fa(n,e=!1){return n=n.__v_raw,!e&&Mn(ut(n),"iterate",Zr),Reflect.get(n,"size",n)}function Md(n,e=!1){!e&&!qs(n)&&!rs(n)&&(n=ut(n));const t=ut(this);return Dl(t).has.call(t,n)||(t.add(n),Fi(t,"add",n,n)),this}function bd(n,e,t=!1){!t&&!qs(e)&&!rs(e)&&(e=ut(e));const i=ut(this),{has:r,get:s}=Dl(i);let o=r.call(i,n);o||(n=ut(n),o=r.call(i,n));const a=s.call(i,n);return i.set(n,e),o?gr(e,a)&&Fi(i,"set",n,e):Fi(i,"add",n,e),this}function Ed(n){const e=ut(this),{has:t,get:i}=Dl(e);let r=t.call(e,n);r||(n=ut(n),r=t.call(e,n)),i&&i.call(e,n);const s=e.delete(n);return r&&Fi(e,"delete",n,void 0),s}function Td(){const n=ut(this),e=n.size!==0,t=n.clear();return e&&Fi(n,"clear",void 0,void 0),t}function da(n,e){return function(i,r){const s=this,o=s.__v_raw,a=ut(o),l=e?xf:n?Mf:Oo;return!n&&Mn(a,"iterate",Zr),o.forEach((c,u)=>i.call(r,l(c),l(u),s))}}function ha(n,e,t){return function(...i){const r=this.__v_raw,s=ut(r),o=ks(s),a=n==="entries"||n===Symbol.iterator&&o,l=n==="keys"&&o,c=r[n](...i),u=t?xf:e?Mf:Oo;return!e&&Mn(s,"iterate",l?Jc:Zr),{next(){const{value:f,done:d}=c.next();return d?{value:f,done:d}:{value:a?[u(f[0]),u(f[1])]:u(f),done:d}},[Symbol.iterator](){return this}}}}function Yi(n){return function(...e){return n==="delete"?!1:n==="clear"?void 0:this}}function Uv(){const n={get(s){return ca(this,s)},get size(){return fa(this)},has:ua,add:Md,set:bd,delete:Ed,clear:Td,forEach:da(!1,!1)},e={get(s){return ca(this,s,!1,!0)},get size(){return fa(this)},has:ua,add(s){return Md.call(this,s,!0)},set(s,o){return bd.call(this,s,o,!0)},delete:Ed,clear:Td,forEach:da(!1,!0)},t={get(s){return ca(this,s,!0)},get size(){return fa(this,!0)},has(s){return ua.call(this,s,!0)},add:Yi("add"),set:Yi("set"),delete:Yi("delete"),clear:Yi("clear"),forEach:da(!0,!1)},i={get(s){return ca(this,s,!0,!0)},get size(){return fa(this,!0)},has(s){return ua.call(this,s,!0)},add:Yi("add"),set:Yi("set"),delete:Yi("delete"),clear:Yi("clear"),forEach:da(!0,!0)};return["keys","values","entries",Symbol.iterator].forEach(s=>{n[s]=ha(s,!1,!1),t[s]=ha(s,!0,!1),e[s]=ha(s,!1,!0),i[s]=ha(s,!0,!0)}),[n,t,e,i]}const[Nv,Fv,Ov,kv]=Uv();function yf(n,e){const t=e?n?kv:Ov:n?Fv:Nv;return(i,r,s)=>r==="__v_isReactive"?!n:r==="__v_isReadonly"?n:r==="__v_raw"?i:Reflect.get(rt(t,r)&&r in i?t:i,r,s)}const Bv={get:yf(!1,!1)},zv={get:yf(!1,!0)},Vv={get:yf(!0,!1)};const jp=new WeakMap,Zp=new WeakMap,Jp=new WeakMap,Hv=new WeakMap;function Gv(n){switch(n){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function Wv(n){return n.__v_skip||!Object.isExtensible(n)?0:Gv(hv(n))}function Ul(n){return rs(n)?n:Sf(n,!1,Lv,Bv,jp)}function Xv(n){return Sf(n,!1,Dv,zv,Zp)}function Qp(n){return Sf(n,!0,Iv,Vv,Jp)}function Sf(n,e,t,i,r){if(!yt(n)||n.__v_raw&&!(e&&n.__v_isReactive))return n;const s=r.get(n);if(s)return s;const o=Wv(n);if(o===0)return n;const a=new Proxy(n,o===2?i:t);return r.set(n,a),a}function wo(n){return rs(n)?wo(n.__v_raw):!!(n&&n.__v_isReactive)}function rs(n){return!!(n&&n.__v_isReadonly)}function qs(n){return!!(n&&n.__v_isShallow)}function em(n){return n?!!n.__v_raw:!1}function ut(n){const e=n&&n.__v_raw;return e?ut(e):n}function $v(n){return Object.isExtensible(n)&&Fp(n,"__v_skip",!0),n}const Oo=n=>yt(n)?Ul(n):n,Mf=n=>yt(n)?Qp(n):n;class tm{constructor(e,t,i,r){this.getter=e,this._setter=t,this.dep=void 0,this.__v_isRef=!0,this.__v_isReadonly=!1,this.effect=new gf(()=>e(this._value),()=>Wa(this,this.effect._dirtyLevel===2?2:3)),this.effect.computed=this,this.effect.active=this._cacheable=!r,this.__v_isReadonly=i}get value(){const e=ut(this);return(!e._cacheable||e.effect.dirty)&&gr(e._value,e._value=e.effect.run())&&Wa(e,4),nm(e),e.effect._dirtyLevel>=2&&Wa(e,2),e._value}set value(e){this._setter(e)}get _dirty(){return this.effect.dirty}set _dirty(e){this.effect.dirty=e}}function qv(n,e,t=!1){let i,r;const s=Ye(n);return s?(i=n,r=Gn):(i=n.get,r=n.set),new tm(i,r,s||!r,t)}function nm(n){var e;cr&&jr&&(n=ut(n),Wp(jr,(e=n.dep)!=null?e:n.dep=$p(()=>n.dep=void 0,n instanceof tm?n:void 0)))}function Wa(n,e=4,t,i){n=ut(n);const r=n.dep;r&&Xp(r,e)}function bn(n){return!!(n&&n.__v_isRef===!0)}function Fe(n){return im(n,!1)}function Yv(n){return im(n,!0)}function im(n,e){return bn(n)?n:new Kv(n,e)}class Kv{constructor(e,t){this.__v_isShallow=t,this.dep=void 0,this.__v_isRef=!0,this._rawValue=t?e:ut(e),this._value=t?e:Oo(e)}get value(){return nm(this),this._value}set value(e){const t=this.__v_isShallow||qs(e)||rs(e);e=t?e:ut(e),gr(e,this._rawValue)&&(this._rawValue,this._rawValue=e,this._value=t?e:Oo(e),Wa(this,4))}}function je(n){return bn(n)?n.value:n}const jv={get:(n,e,t)=>je(Reflect.get(n,e,t)),set:(n,e,t,i)=>{const r=n[e];return bn(r)&&!bn(t)?(r.value=t,!0):Reflect.set(n,e,t,i)}};function rm(n){return wo(n)?n:new Proxy(n,jv)}/**
* @vue/runtime-core v3.4.34
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function ur(n,e,t,i){try{return i?n(...i):n()}catch(r){Jo(r,e,t)}}function ti(n,e,t,i){if(Ye(n)){const r=ur(n,e,t,i);return r&&Dp(r)&&r.catch(s=>{Jo(s,e,t)}),r}if(Ge(n)){const r=[];for(let s=0;s<n.length;s++)r.push(ti(n[s],e,t,i));return r}}function Jo(n,e,t,i=!0){const r=e?e.vnode:null;if(e){let s=e.parent;const o=e.proxy,a=`https://vuejs.org/error-reference/#runtime-${t}`;for(;s;){const c=s.ec;if(c){for(let u=0;u<c.length;u++)if(c[u](n,o,a)===!1)return}s=s.parent}const l=e.appContext.config.errorHandler;if(l){br(),ur(l,null,10,[n,o,a]),Er();return}}Zv(n,t,r,i)}function Zv(n,e,t,i=!0){console.error(n)}let ko=!1,Qc=!1;const Jt=[];let di=0;const Bs=[];let tr=null,Gr=0;const sm=Promise.resolve();let bf=null;function Ef(n){const e=bf||sm;return n?e.then(this?n.bind(this):n):e}function Jv(n){let e=di+1,t=Jt.length;for(;e<t;){const i=e+t>>>1,r=Jt[i],s=Bo(r);s<n||s===n&&r.pre?e=i+1:t=i}return e}function Nl(n){(!Jt.length||!Jt.includes(n,ko&&n.allowRecurse?di+1:di))&&(n.id==null?Jt.push(n):Jt.splice(Jv(n.id),0,n),om())}function om(){!ko&&!Qc&&(Qc=!0,bf=sm.then(lm))}function Qv(n){const e=Jt.indexOf(n);e>di&&Jt.splice(e,1)}function e0(n){Ge(n)?Bs.push(...n):(!tr||!tr.includes(n,n.allowRecurse?Gr+1:Gr))&&Bs.push(n),om()}function wd(n,e,t=ko?di+1:0){for(;t<Jt.length;t++){const i=Jt[t];if(i&&i.pre){if(n&&i.id!==n.uid)continue;Jt.splice(t,1),t--,i()}}}function am(n){if(Bs.length){const e=[...new Set(Bs)].sort((t,i)=>Bo(t)-Bo(i));if(Bs.length=0,tr){tr.push(...e);return}for(tr=e,Gr=0;Gr<tr.length;Gr++){const t=tr[Gr];t.active!==!1&&t()}tr=null,Gr=0}}const Bo=n=>n.id==null?1/0:n.id,t0=(n,e)=>{const t=Bo(n)-Bo(e);if(t===0){if(n.pre&&!e.pre)return-1;if(e.pre&&!n.pre)return 1}return t};function lm(n){Qc=!1,ko=!0,Jt.sort(t0);try{for(di=0;di<Jt.length;di++){const e=Jt[di];e&&e.active!==!1&&ur(e,e.i,e.i?15:14)}}finally{di=0,Jt.length=0,am(),ko=!1,bf=null,(Jt.length||Bs.length)&&lm()}}let Yt=null,Fl=null;function sl(n){const e=Yt;return Yt=n,Fl=n&&n.type.__scopeId||null,e}function Gi(n){Fl=n}function Wi(){Fl=null}function cm(n,e=Yt,t){if(!e||n._n)return n;const i=(...r)=>{i._d&&zd(-1);const s=sl(e);let o;try{o=n(...r)}finally{sl(s),i._d&&zd(1)}return o};return i._n=!0,i._c=!0,i._d=!0,i}function ol(n,e){if(Yt===null)return n;const t=zl(Yt),i=n.dirs||(n.dirs=[]);for(let r=0;r<e.length;r++){let[s,o,a,l=St]=e[r];s&&(Ye(s)&&(s={mounted:s,updated:s}),s.deep&&ir(o),i.push({dir:s,instance:t,value:o,oldValue:void 0,arg:a,modifiers:l}))}return n}function Cr(n,e,t,i){const r=n.dirs,s=e&&e.dirs;for(let o=0;o<r.length;o++){const a=r[o];s&&(a.oldValue=s[o].value);let l=a.dir[i];l&&(br(),ti(l,t,8,[n.el,a,n,e]),Er())}}function um(n,e){n.shapeFlag&6&&n.component?um(n.component.subTree,e):n.shapeFlag&128?(n.ssContent.transition=e.clone(n.ssContent),n.ssFallback.transition=e.clone(n.ssFallback)):n.transition=e}/*! #__NO_SIDE_EFFECTS__ */function on(n,e){return Ye(n)?sn({name:n.name},e,{setup:n}):n}const Ao=n=>!!n.type.__asyncLoader;/*! #__NO_SIDE_EFFECTS__ */function An(n){Ye(n)&&(n={loader:n});const{loader:e,loadingComponent:t,errorComponent:i,delay:r=200,timeout:s,suspensible:o=!0,onError:a}=n;let l=null,c,u=0;const f=()=>(u++,l=null,d()),d=()=>{let h;return l||(h=l=e().catch(_=>{if(_=_ instanceof Error?_:new Error(String(_)),a)return new Promise((g,m)=>{a(_,()=>g(f()),()=>m(_),u+1)});throw _}).then(_=>h!==l&&l?l:(_&&(_.__esModule||_[Symbol.toStringTag]==="Module")&&(_=_.default),c=_,_)))};return on({name:"AsyncComponentWrapper",__asyncLoader:d,get __asyncResolved(){return c},setup(){const h=qt;if(c)return()=>Ql(c,h);const _=y=>{l=null,Jo(y,h,13,!i)};if(o&&h.suspense||ea)return d().then(y=>()=>Ql(y,h)).catch(y=>(_(y),()=>i?xt(i,{error:y}):null));const g=Fe(!1),m=Fe(),p=Fe(!!r);return r&&setTimeout(()=>{p.value=!1},r),s!=null&&setTimeout(()=>{if(!g.value&&!m.value){const y=new Error(`Async component timed out after ${s}ms.`);_(y),m.value=y}},s),d().then(()=>{g.value=!0,h.parent&&Tf(h.parent.vnode)&&(h.parent.effect.dirty=!0,Nl(h.parent.update))}).catch(y=>{_(y),m.value=y}),()=>{if(g.value&&c)return Ql(c,h);if(m.value&&i)return xt(i,{error:m.value});if(t&&!p.value)return xt(t)}}})}function Ql(n,e){const{ref:t,props:i,children:r,ce:s}=e.vnode,o=xt(n,i,r);return o.ref=t,o.ce=s,delete e.vnode.ce,o}const Tf=n=>n.type.__isKeepAlive;function n0(n,e){fm(n,"a",e)}function i0(n,e){fm(n,"da",e)}function fm(n,e,t=qt){const i=n.__wdc||(n.__wdc=()=>{let r=t;for(;r;){if(r.isDeactivated)return;r=r.parent}return n()});if(Ol(e,i,t),t){let r=t.parent;for(;r&&r.parent;)Tf(r.parent.vnode)&&r0(i,e,t,r),r=r.parent}}function r0(n,e,t,i){const r=Ol(e,n,i,!0);dm(()=>{pf(i[e],r)},t)}function Ol(n,e,t=qt,i=!1){if(t){const r=t[n]||(t[n]=[]),s=e.__weh||(e.__weh=(...o)=>{br();const a=Qo(t),l=ti(e,t,n,o);return a(),Er(),l});return i?r.unshift(s):r.push(s),s}}const Xi=n=>(e,t=qt)=>{(!ea||n==="sp")&&Ol(n,(...i)=>e(...i),t)},s0=Xi("bm"),$i=Xi("m"),o0=Xi("bu"),a0=Xi("u"),Tr=Xi("bum"),dm=Xi("um"),l0=Xi("sp"),c0=Xi("rtg"),u0=Xi("rtc");function f0(n,e=qt){Ol("ec",n,e)}const d0="components",hm=Symbol.for("v-ndc");function pm(n){return It(n)?h0(d0,n,!1)||n:n||hm}function h0(n,e,t=!0,i=!1){const r=Yt||qt;if(r){const s=r.type;{const a=rx(s,!1);if(a&&(a===e||a===ni(e)||a===Ll(ni(e))))return s}const o=Ad(r[n]||s[n],e)||Ad(r.appContext[n],e);return!o&&i?s:o}}function Ad(n,e){return n&&(n[e]||n[ni(e)]||n[Ll(ni(e))])}function cn(n,e,t,i){let r;const s=t;if(Ge(n)||It(n)){r=new Array(n.length);for(let o=0,a=n.length;o<a;o++)r[o]=e(n[o],o,void 0,s)}else if(typeof n=="number"){r=new Array(n);for(let o=0;o<n;o++)r[o]=e(o+1,o,void 0,s)}else if(yt(n))if(n[Symbol.iterator])r=Array.from(n,(o,a)=>e(o,a,void 0,s));else{const o=Object.keys(n);r=new Array(o.length);for(let a=0,l=o.length;a<l;a++){const c=o[a];r[a]=e(n[c],c,a,s)}}else r=[];return r}function wf(n,e,t={},i,r){if(Yt.isCE||Yt.parent&&Ao(Yt.parent)&&Yt.parent.isCE)return e!=="default"&&(t.name=e),xt("slot",t,i);let s=n[e];s&&s._c&&(s._d=!1),ye();const o=s&&mm(s(t)),a=Ys(ot,{key:(t.key||o&&o.key||`_${e}`)+(!o&&i?"_fb":"")},o||[],o&&n._===1?64:-2);return!r&&a.scopeId&&(a.slotScopeIds=[a.scopeId+"-s"]),s&&s._c&&(s._d=!0),a}function mm(n){return n.some(e=>Um(e)?!(e.type===_r||e.type===ot&&!mm(e.children)):!0)?n:null}const eu=n=>n?Om(n)?zl(n):eu(n.parent):null,Co=sn(Object.create(null),{$:n=>n,$el:n=>n.vnode.el,$data:n=>n.data,$props:n=>n.props,$attrs:n=>n.attrs,$slots:n=>n.slots,$refs:n=>n.refs,$parent:n=>eu(n.parent),$root:n=>eu(n.root),$emit:n=>n.emit,$options:n=>Af(n),$forceUpdate:n=>n.f||(n.f=()=>{n.effect.dirty=!0,Nl(n.update)}),$nextTick:n=>n.n||(n.n=Ef.bind(n.proxy)),$watch:n=>k0.bind(n)}),ec=(n,e)=>n!==St&&!n.__isScriptSetup&&rt(n,e),p0={get({_:n},e){if(e==="__v_skip")return!0;const{ctx:t,setupState:i,data:r,props:s,accessCache:o,type:a,appContext:l}=n;let c;if(e[0]!=="$"){const h=o[e];if(h!==void 0)switch(h){case 1:return i[e];case 2:return r[e];case 4:return t[e];case 3:return s[e]}else{if(ec(i,e))return o[e]=1,i[e];if(r!==St&&rt(r,e))return o[e]=2,r[e];if((c=n.propsOptions[0])&&rt(c,e))return o[e]=3,s[e];if(t!==St&&rt(t,e))return o[e]=4,t[e];tu&&(o[e]=0)}}const u=Co[e];let f,d;if(u)return e==="$attrs"&&Mn(n.attrs,"get",""),u(n);if((f=a.__cssModules)&&(f=f[e]))return f;if(t!==St&&rt(t,e))return o[e]=4,t[e];if(d=l.config.globalProperties,rt(d,e))return d[e]},set({_:n},e,t){const{data:i,setupState:r,ctx:s}=n;return ec(r,e)?(r[e]=t,!0):i!==St&&rt(i,e)?(i[e]=t,!0):rt(n.props,e)||e[0]==="$"&&e.slice(1)in n?!1:(s[e]=t,!0)},has({_:{data:n,setupState:e,accessCache:t,ctx:i,appContext:r,propsOptions:s}},o){let a;return!!t[o]||n!==St&&rt(n,o)||ec(e,o)||(a=s[0])&&rt(a,o)||rt(i,o)||rt(Co,o)||rt(r.config.globalProperties,o)},defineProperty(n,e,t){return t.get!=null?n._.accessCache[e]=0:rt(t,"value")&&this.set(n,e,t.value,null),Reflect.defineProperty(n,e,t)}};function Cd(n){return Ge(n)?n.reduce((e,t)=>(e[t]=null,e),{}):n}let tu=!0;function m0(n){const e=Af(n),t=n.proxy,i=n.ctx;tu=!1,e.beforeCreate&&Rd(e.beforeCreate,n,"bc");const{data:r,computed:s,methods:o,watch:a,provide:l,inject:c,created:u,beforeMount:f,mounted:d,beforeUpdate:h,updated:_,activated:g,deactivated:m,beforeDestroy:p,beforeUnmount:y,destroyed:x,unmounted:T,render:C,renderTracked:M,renderTriggered:w,errorCaptured:I,serverPrefetch:S,expose:b,inheritAttrs:U,components:j,directives:V,filters:Z}=e;if(c&&g0(c,i,null),o)for(const te in o){const X=o[te];Ye(X)&&(i[te]=X.bind(t))}if(r){const te=r.call(t,t);yt(te)&&(n.data=Ul(te))}if(tu=!0,s)for(const te in s){const X=s[te],pe=Ye(X)?X.bind(t,t):Ye(X.get)?X.get.bind(t,t):Gn,_e=!Ye(X)&&Ye(X.set)?X.set.bind(t):Gn,ve=Kt({get:pe,set:_e});Object.defineProperty(i,te,{enumerable:!0,configurable:!0,get:()=>ve.value,set:Ie=>ve.value=Ie})}if(a)for(const te in a)gm(a[te],i,t,te);if(l){const te=Ye(l)?l.call(t):l;Reflect.ownKeys(te).forEach(X=>{vm(X,te[X])})}u&&Rd(u,n,"c");function $(te,X){Ge(X)?X.forEach(pe=>te(pe.bind(t))):X&&te(X.bind(t))}if($(s0,f),$($i,d),$(o0,h),$(a0,_),$(n0,g),$(i0,m),$(f0,I),$(u0,M),$(c0,w),$(Tr,y),$(dm,T),$(l0,S),Ge(b))if(b.length){const te=n.exposed||(n.exposed={});b.forEach(X=>{Object.defineProperty(te,X,{get:()=>t[X],set:pe=>t[X]=pe})})}else n.exposed||(n.exposed={});C&&n.render===Gn&&(n.render=C),U!=null&&(n.inheritAttrs=U),j&&(n.components=j),V&&(n.directives=V)}function g0(n,e,t=Gn){Ge(n)&&(n=nu(n));for(const i in n){const r=n[i];let s;yt(r)?"default"in r?s=Xa(r.from||i,r.default,!0):s=Xa(r.from||i):s=Xa(r),bn(s)?Object.defineProperty(e,i,{enumerable:!0,configurable:!0,get:()=>s.value,set:o=>s.value=o}):e[i]=s}}function Rd(n,e,t){ti(Ge(n)?n.map(i=>i.bind(e.proxy)):n.bind(e.proxy),e,t)}function gm(n,e,t,i){const r=i.includes(".")?Lm(t,i):()=>t[i];if(It(n)){const s=e[n];Ye(s)&&_i(r,s)}else if(Ye(n))_i(r,n.bind(t));else if(yt(n))if(Ge(n))n.forEach(s=>gm(s,e,t,i));else{const s=Ye(n.handler)?n.handler.bind(t):e[n.handler];Ye(s)&&_i(r,s,n)}}function Af(n){const e=n.type,{mixins:t,extends:i}=e,{mixins:r,optionsCache:s,config:{optionMergeStrategies:o}}=n.appContext,a=s.get(e);let l;return a?l=a:!r.length&&!t&&!i?l=e:(l={},r.length&&r.forEach(c=>al(l,c,o,!0)),al(l,e,o)),yt(e)&&s.set(e,l),l}function al(n,e,t,i=!1){const{mixins:r,extends:s}=e;s&&al(n,s,t,!0),r&&r.forEach(o=>al(n,o,t,!0));for(const o in e)if(!(i&&o==="expose")){const a=_0[o]||t&&t[o];n[o]=a?a(n[o],e[o]):e[o]}return n}const _0={data:Pd,props:Ld,emits:Ld,methods:yo,computed:yo,beforeCreate:an,created:an,beforeMount:an,mounted:an,beforeUpdate:an,updated:an,beforeDestroy:an,beforeUnmount:an,destroyed:an,unmounted:an,activated:an,deactivated:an,errorCaptured:an,serverPrefetch:an,components:yo,directives:yo,watch:x0,provide:Pd,inject:v0};function Pd(n,e){return e?n?function(){return sn(Ye(n)?n.call(this,this):n,Ye(e)?e.call(this,this):e)}:e:n}function v0(n,e){return yo(nu(n),nu(e))}function nu(n){if(Ge(n)){const e={};for(let t=0;t<n.length;t++)e[n[t]]=n[t];return e}return n}function an(n,e){return n?[...new Set([].concat(n,e))]:e}function yo(n,e){return n?sn(Object.create(null),n,e):e}function Ld(n,e){return n?Ge(n)&&Ge(e)?[...new Set([...n,...e])]:sn(Object.create(null),Cd(n),Cd(e??{})):e}function x0(n,e){if(!n)return e;if(!e)return n;const t=sn(Object.create(null),n);for(const i in e)t[i]=an(n[i],e[i]);return t}function _m(){return{app:null,config:{isNativeTag:fv,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let y0=0;function S0(n,e){return function(i,r=null){Ye(i)||(i=sn({},i)),r!=null&&!yt(r)&&(r=null);const s=_m(),o=new WeakSet;let a=!1;const l=s.app={_uid:y0++,_component:i,_props:r,_container:null,_context:s,_instance:null,version:ox,get config(){return s.config},set config(c){},use(c,...u){return o.has(c)||(c&&Ye(c.install)?(o.add(c),c.install(l,...u)):Ye(c)&&(o.add(c),c(l,...u))),l},mixin(c){return s.mixins.includes(c)||s.mixins.push(c),l},component(c,u){return u?(s.components[c]=u,l):s.components[c]},directive(c,u){return u?(s.directives[c]=u,l):s.directives[c]},mount(c,u,f){if(!a){const d=xt(i,r);return d.appContext=s,f===!0?f="svg":f===!1&&(f=void 0),u&&e?e(d,c):n(d,c,f),a=!0,l._container=c,c.__vue_app__=l,zl(d.component)}},unmount(){a&&(n(null,l._container),delete l._container.__vue_app__)},provide(c,u){return s.provides[c]=u,l},runWithContext(c){const u=Ro;Ro=l;try{return c()}finally{Ro=u}}};return l}}let Ro=null;function vm(n,e){if(qt){let t=qt.provides;const i=qt.parent&&qt.parent.provides;i===t&&(t=qt.provides=Object.create(i)),t[n]=e}}function Xa(n,e,t=!1){const i=qt||Yt;if(i||Ro){const r=i?i.parent==null?i.vnode.appContext&&i.vnode.appContext.provides:i.parent.provides:Ro._context.provides;if(r&&n in r)return r[n];if(arguments.length>1)return t&&Ye(e)?e.call(i&&i.proxy):e}}const xm={},ym=()=>Object.create(xm),Sm=n=>Object.getPrototypeOf(n)===xm;function M0(n,e,t,i=!1){const r={},s=ym();n.propsDefaults=Object.create(null),Mm(n,e,r,s);for(const o in n.propsOptions[0])o in r||(r[o]=void 0);t?n.props=i?r:Xv(r):n.type.props?n.props=r:n.props=s,n.attrs=s}function b0(n,e,t,i){const{props:r,attrs:s,vnode:{patchFlag:o}}=n,a=ut(r),[l]=n.propsOptions;let c=!1;if((i||o>0)&&!(o&16)){if(o&8){const u=n.vnode.dynamicProps;for(let f=0;f<u.length;f++){let d=u[f];if(kl(n.emitsOptions,d))continue;const h=e[d];if(l)if(rt(s,d))h!==s[d]&&(s[d]=h,c=!0);else{const _=ni(d);r[_]=iu(l,a,_,h,n,!1)}else h!==s[d]&&(s[d]=h,c=!0)}}}else{Mm(n,e,r,s)&&(c=!0);let u;for(const f in a)(!e||!rt(e,f)&&((u=Mr(f))===f||!rt(e,u)))&&(l?t&&(t[f]!==void 0||t[u]!==void 0)&&(r[f]=iu(l,a,f,void 0,n,!0)):delete r[f]);if(s!==a)for(const f in s)(!e||!rt(e,f))&&(delete s[f],c=!0)}c&&Fi(n.attrs,"set","")}function Mm(n,e,t,i){const[r,s]=n.propsOptions;let o=!1,a;if(e)for(let l in e){if(To(l))continue;const c=e[l];let u;r&&rt(r,u=ni(l))?!s||!s.includes(u)?t[u]=c:(a||(a={}))[u]=c:kl(n.emitsOptions,l)||(!(l in i)||c!==i[l])&&(i[l]=c,o=!0)}if(s){const l=ut(t),c=a||St;for(let u=0;u<s.length;u++){const f=s[u];t[f]=iu(r,l,f,c[f],n,!rt(c,f))}}return o}function iu(n,e,t,i,r,s){const o=n[t];if(o!=null){const a=rt(o,"default");if(a&&i===void 0){const l=o.default;if(o.type!==Function&&!o.skipFactory&&Ye(l)){const{propsDefaults:c}=r;if(t in c)i=c[t];else{const u=Qo(r);i=c[t]=l.call(null,e),u()}}else i=l}o[0]&&(s&&!a?i=!1:o[1]&&(i===""||i===Mr(t))&&(i=!0))}return i}const E0=new WeakMap;function bm(n,e,t=!1){const i=t?E0:e.propsCache,r=i.get(n);if(r)return r;const s=n.props,o={},a=[];let l=!1;if(!Ye(n)){const u=f=>{l=!0;const[d,h]=bm(f,e,!0);sn(o,d),h&&a.push(...h)};!t&&e.mixins.length&&e.mixins.forEach(u),n.extends&&u(n.extends),n.mixins&&n.mixins.forEach(u)}if(!s&&!l)return yt(n)&&i.set(n,Os),Os;if(Ge(s))for(let u=0;u<s.length;u++){const f=ni(s[u]);Id(f)&&(o[f]=St)}else if(s)for(const u in s){const f=ni(u);if(Id(f)){const d=s[u],h=o[f]=Ge(d)||Ye(d)?{type:d}:sn({},d);if(h){const _=Nd(Boolean,h.type),g=Nd(String,h.type);h[0]=_>-1,h[1]=g<0||_<g,(_>-1||rt(h,"default"))&&a.push(f)}}}const c=[o,a];return yt(n)&&i.set(n,c),c}function Id(n){return n[0]!=="$"&&!To(n)}function Dd(n){return n===null?"null":typeof n=="function"?n.name||"":typeof n=="object"&&n.constructor&&n.constructor.name||""}function Ud(n,e){return Dd(n)===Dd(e)}function Nd(n,e){return Ge(e)?e.findIndex(t=>Ud(t,n)):Ye(e)&&Ud(e,n)?0:-1}const Em=n=>n[0]==="_"||n==="$stable",Cf=n=>Ge(n)?n.map(ui):[ui(n)],T0=(n,e,t)=>{if(e._n)return e;const i=cm((...r)=>Cf(e(...r)),t);return i._c=!1,i},Tm=(n,e,t)=>{const i=n._ctx;for(const r in n){if(Em(r))continue;const s=n[r];if(Ye(s))e[r]=T0(r,s,i);else if(s!=null){const o=Cf(s);e[r]=()=>o}}},wm=(n,e)=>{const t=Cf(e);n.slots.default=()=>t},Am=(n,e,t)=>{for(const i in e)(t||i!=="_")&&(n[i]=e[i])},w0=(n,e,t)=>{const i=n.slots=ym();if(n.vnode.shapeFlag&32){const r=e._;r?(Am(i,e,t),t&&Fp(i,"_",r,!0)):Tm(e,i)}else e&&wm(n,e)},A0=(n,e,t)=>{const{vnode:i,slots:r}=n;let s=!0,o=St;if(i.shapeFlag&32){const a=e._;a?t&&a===1?s=!1:Am(r,e,t):(s=!e.$stable,Tm(e,r)),o=e}else e&&(wm(n,e),o={default:1});if(s)for(const a in r)!Em(a)&&o[a]==null&&delete r[a]};function ru(n,e,t,i,r=!1){if(Ge(n)){n.forEach((d,h)=>ru(d,e&&(Ge(e)?e[h]:e),t,i,r));return}if(Ao(i)&&!r)return;const s=i.shapeFlag&4?zl(i.component):i.el,o=r?null:s,{i:a,r:l}=n,c=e&&e.r,u=a.refs===St?a.refs={}:a.refs,f=a.setupState;if(c!=null&&c!==l&&(It(c)?(u[c]=null,rt(f,c)&&(f[c]=null)):bn(c)&&(c.value=null)),Ye(l))ur(l,a,12,[o,u]);else{const d=It(l),h=bn(l);if(d||h){const _=()=>{if(n.f){const g=d?rt(f,l)?f[l]:u[l]:l.value;r?Ge(g)&&pf(g,s):Ge(g)?g.includes(s)||g.push(s):d?(u[l]=[s],rt(f,l)&&(f[l]=u[l])):(l.value=[s],n.k&&(u[n.k]=l.value))}else d?(u[l]=o,rt(f,l)&&(f[l]=o)):h&&(l.value=o,n.k&&(u[n.k]=o))};o?(_.id=-1,mn(_,t)):_()}}}const Cm=Symbol("_vte"),C0=n=>n.__isTeleport,Po=n=>n&&(n.disabled||n.disabled===""),Fd=n=>typeof SVGElement<"u"&&n instanceof SVGElement,Od=n=>typeof MathMLElement=="function"&&n instanceof MathMLElement,su=(n,e)=>{const t=n&&n.to;return It(t)?e?e(t):null:t},R0={name:"Teleport",__isTeleport:!0,process(n,e,t,i,r,s,o,a,l,c){const{mc:u,pc:f,pbc:d,o:{insert:h,querySelector:_,createText:g,createComment:m}}=c,p=Po(e.props);let{shapeFlag:y,children:x,dynamicChildren:T}=e;if(n==null){const C=e.el=g(""),M=e.anchor=g(""),w=e.target=su(e.props,_),I=e.targetStart=g(""),S=e.targetAnchor=g("");h(C,t,i),h(M,t,i),I[Cm]=S,w&&(h(I,w),h(S,w),o==="svg"||Fd(w)?o="svg":(o==="mathml"||Od(w))&&(o="mathml"));const b=(U,j)=>{y&16&&u(x,U,j,r,s,o,a,l)};p?b(t,M):w&&b(w,S)}else{e.el=n.el,e.targetStart=n.targetStart;const C=e.anchor=n.anchor,M=e.target=n.target,w=e.targetAnchor=n.targetAnchor,I=Po(n.props),S=I?t:M,b=I?C:w;if(o==="svg"||Fd(M)?o="svg":(o==="mathml"||Od(M))&&(o="mathml"),T?(d(n.dynamicChildren,T,S,r,s,o,a),Rf(n,e,!0)):l||f(n,e,S,b,r,s,o,a,!1),p)I?e.props&&n.props&&e.props.to!==n.props.to&&(e.props.to=n.props.to):pa(e,t,C,c,1);else if((e.props&&e.props.to)!==(n.props&&n.props.to)){const U=e.target=su(e.props,_);U&&pa(e,U,null,c,0)}else I&&pa(e,M,w,c,1)}Rm(e)},remove(n,e,t,{um:i,o:{remove:r}},s){const{shapeFlag:o,children:a,anchor:l,targetStart:c,targetAnchor:u,target:f,props:d}=n;if(f&&(r(c),r(u)),s&&r(l),o&16){const h=s||!Po(d);for(let _=0;_<a.length;_++){const g=a[_];i(g,e,t,h,!!g.dynamicChildren)}}},move:pa,hydrate:P0};function pa(n,e,t,{o:{insert:i},m:r},s=2){s===0&&i(n.targetAnchor,e,t);const{el:o,anchor:a,shapeFlag:l,children:c,props:u}=n,f=s===2;if(f&&i(o,e,t),(!f||Po(u))&&l&16)for(let d=0;d<c.length;d++)r(c[d],e,t,2);f&&i(a,e,t)}function P0(n,e,t,i,r,s,{o:{nextSibling:o,parentNode:a,querySelector:l}},c){const u=e.target=su(e.props,l);if(u){const f=u._lpa||u.firstChild;if(e.shapeFlag&16)if(Po(e.props))e.anchor=c(o(n),e,a(n),t,i,r,s),e.targetAnchor=f;else{e.anchor=o(n);let d=f;for(;d;)if(d=o(d),d&&d.nodeType===8&&d.data==="teleport anchor"){e.targetAnchor=d,u._lpa=e.targetAnchor&&o(e.targetAnchor);break}c(f,e,u,t,i,r,s)}Rm(e)}return e.anchor&&o(e.anchor)}const EP=R0;function Rm(n){const e=n.ctx;if(e&&e.ut){let t=n.children[0].el;for(;t&&t!==n.targetAnchor;)t.nodeType===1&&t.setAttribute("data-v-owner",e.uid),t=t.nextSibling;e.ut()}}const mn=$0;function L0(n){return I0(n)}function I0(n,e){const t=Op();t.__VUE__=!0;const{insert:i,remove:r,patchProp:s,createElement:o,createText:a,createComment:l,setText:c,setElementText:u,parentNode:f,nextSibling:d,setScopeId:h=Gn,insertStaticContent:_}=n,g=(P,D,Y,K=null,O=null,k=null,N=void 0,E=null,v=!!D.dynamicChildren)=>{if(P===D)return;P&&!uo(P,D)&&(K=Se(P),Ie(P,O,k,!0),P=null),D.patchFlag===-2&&(v=!1,D.dynamicChildren=null);const{type:R,ref:z,shapeFlag:W}=D;switch(R){case Bl:m(P,D,Y,K);break;case _r:p(P,D,Y,K);break;case $a:P==null&&y(D,Y,K,N);break;case ot:j(P,D,Y,K,O,k,N,E,v);break;default:W&1?C(P,D,Y,K,O,k,N,E,v):W&6?V(P,D,Y,K,O,k,N,E,v):(W&64||W&128)&&R.process(P,D,Y,K,O,k,N,E,v,Xe)}z!=null&&O&&ru(z,P&&P.ref,k,D||P,!D)},m=(P,D,Y,K)=>{if(P==null)i(D.el=a(D.children),Y,K);else{const O=D.el=P.el;D.children!==P.children&&c(O,D.children)}},p=(P,D,Y,K)=>{P==null?i(D.el=l(D.children||""),Y,K):D.el=P.el},y=(P,D,Y,K)=>{[P.el,P.anchor]=_(P.children,D,Y,K,P.el,P.anchor)},x=({el:P,anchor:D},Y,K)=>{let O;for(;P&&P!==D;)O=d(P),i(P,Y,K),P=O;i(D,Y,K)},T=({el:P,anchor:D})=>{let Y;for(;P&&P!==D;)Y=d(P),r(P),P=Y;r(D)},C=(P,D,Y,K,O,k,N,E,v)=>{D.type==="svg"?N="svg":D.type==="math"&&(N="mathml"),P==null?M(D,Y,K,O,k,N,E,v):S(P,D,O,k,N,E,v)},M=(P,D,Y,K,O,k,N,E)=>{let v,R;const{props:z,shapeFlag:W,transition:G,dirs:re}=P;if(v=P.el=o(P.type,k,z&&z.is,z),W&8?u(v,P.children):W&16&&I(P.children,v,null,K,O,tc(P,k),N,E),re&&Cr(P,null,K,"created"),w(v,P,P.scopeId,N,K),z){for(const ce in z)ce!=="value"&&!To(ce)&&s(v,ce,null,z[ce],k,K);"value"in z&&s(v,"value",null,z.value,k),(R=z.onVnodeBeforeMount)&&ai(R,K,P)}re&&Cr(P,null,K,"beforeMount");const se=D0(O,G);se&&G.beforeEnter(v),i(v,D,Y),((R=z&&z.onVnodeMounted)||se||re)&&mn(()=>{R&&ai(R,K,P),se&&G.enter(v),re&&Cr(P,null,K,"mounted")},O)},w=(P,D,Y,K,O)=>{if(Y&&h(P,Y),K)for(let k=0;k<K.length;k++)h(P,K[k]);if(O){let k=O.subTree;if(D===k){const N=O.vnode;w(P,N,N.scopeId,N.slotScopeIds,O.parent)}}},I=(P,D,Y,K,O,k,N,E,v=0)=>{for(let R=v;R<P.length;R++){const z=P[R]=E?nr(P[R]):ui(P[R]);g(null,z,D,Y,K,O,k,N,E)}},S=(P,D,Y,K,O,k,N)=>{const E=D.el=P.el;let{patchFlag:v,dynamicChildren:R,dirs:z}=D;v|=P.patchFlag&16;const W=P.props||St,G=D.props||St;let re;if(Y&&Rr(Y,!1),(re=G.onVnodeBeforeUpdate)&&ai(re,Y,D,P),z&&Cr(D,P,Y,"beforeUpdate"),Y&&Rr(Y,!0),(W.innerHTML&&G.innerHTML==null||W.textContent&&G.textContent==null)&&u(E,""),R?b(P.dynamicChildren,R,E,Y,K,tc(D,O),k):N||X(P,D,E,null,Y,K,tc(D,O),k,!1),v>0){if(v&16)U(E,W,G,Y,O);else if(v&2&&W.class!==G.class&&s(E,"class",null,G.class,O),v&4&&s(E,"style",W.style,G.style,O),v&8){const se=D.dynamicProps;for(let ce=0;ce<se.length;ce++){const xe=se[ce],oe=W[xe],he=G[xe];(he!==oe||xe==="value")&&s(E,xe,oe,he,O,Y)}}v&1&&P.children!==D.children&&u(E,D.children)}else!N&&R==null&&U(E,W,G,Y,O);((re=G.onVnodeUpdated)||z)&&mn(()=>{re&&ai(re,Y,D,P),z&&Cr(D,P,Y,"updated")},K)},b=(P,D,Y,K,O,k,N)=>{for(let E=0;E<D.length;E++){const v=P[E],R=D[E],z=v.el&&(v.type===ot||!uo(v,R)||v.shapeFlag&70)?f(v.el):Y;g(v,R,z,null,K,O,k,N,!0)}},U=(P,D,Y,K,O)=>{if(D!==Y){if(D!==St)for(const k in D)!To(k)&&!(k in Y)&&s(P,k,D[k],null,O,K);for(const k in Y){if(To(k))continue;const N=Y[k],E=D[k];N!==E&&k!=="value"&&s(P,k,E,N,O,K)}"value"in Y&&s(P,"value",D.value,Y.value,O)}},j=(P,D,Y,K,O,k,N,E,v)=>{const R=D.el=P?P.el:a(""),z=D.anchor=P?P.anchor:a("");let{patchFlag:W,dynamicChildren:G,slotScopeIds:re}=D;re&&(E=E?E.concat(re):re),P==null?(i(R,Y,K),i(z,Y,K),I(D.children||[],Y,z,O,k,N,E,v)):W>0&&W&64&&G&&P.dynamicChildren?(b(P.dynamicChildren,G,Y,O,k,N,E),(D.key!=null||O&&D===O.subTree)&&Rf(P,D,!0)):X(P,D,Y,z,O,k,N,E,v)},V=(P,D,Y,K,O,k,N,E,v)=>{D.slotScopeIds=E,P==null?D.shapeFlag&512?O.ctx.activate(D,Y,K,N,v):Z(D,Y,K,O,k,N,v):ie(P,D,v)},Z=(P,D,Y,K,O,k,N)=>{const E=P.component=Q0(P,K,O);if(Tf(P)&&(E.ctx.renderer=Xe),ex(E,!1,N),E.asyncDep){if(O&&O.registerDep(E,$,N),!P.el){const v=E.subTree=xt(_r);p(null,v,D,Y)}}else $(E,P,D,Y,O,k,N)},ie=(P,D,Y)=>{const K=D.component=P.component;if(G0(P,D,Y))if(K.asyncDep&&!K.asyncResolved){te(K,D,Y);return}else K.next=D,Qv(K.update),K.effect.dirty=!0,K.update();else D.el=P.el,K.vnode=D},$=(P,D,Y,K,O,k,N)=>{const E=()=>{if(P.isMounted){let{next:z,bu:W,u:G,parent:re,vnode:se}=P;{const Ve=Pm(P);if(Ve){z&&(z.el=se.el,te(P,z,N)),Ve.asyncDep.then(()=>{P.isUnmounted||E()});return}}let ce=z,xe;Rr(P,!1),z?(z.el=se.el,te(P,z,N)):z=se,W&&Ga(W),(xe=z.props&&z.props.onVnodeBeforeUpdate)&&ai(xe,re,z,se),Rr(P,!0);const oe=nc(P),he=P.subTree;P.subTree=oe,g(he,oe,f(he.el),Se(he),P,O,k),z.el=oe.el,ce===null&&W0(P,oe.el),G&&mn(G,O),(xe=z.props&&z.props.onVnodeUpdated)&&mn(()=>ai(xe,re,z,se),O)}else{let z;const{el:W,props:G}=D,{bm:re,m:se,parent:ce}=P,xe=Ao(D);if(Rr(P,!1),re&&Ga(re),!xe&&(z=G&&G.onVnodeBeforeMount)&&ai(z,ce,D),Rr(P,!0),W&&F){const oe=()=>{P.subTree=nc(P),F(W,P.subTree,P,O,null)};xe?D.type.__asyncLoader().then(()=>!P.isUnmounted&&oe()):oe()}else{const oe=P.subTree=nc(P);g(null,oe,Y,K,P,O,k),D.el=oe.el}if(se&&mn(se,O),!xe&&(z=G&&G.onVnodeMounted)){const oe=D;mn(()=>ai(z,ce,oe),O)}(D.shapeFlag&256||ce&&Ao(ce.vnode)&&ce.vnode.shapeFlag&256)&&P.a&&mn(P.a,O),P.isMounted=!0,D=Y=K=null}},v=P.effect=new gf(E,Gn,()=>Nl(R),P.scope),R=P.update=()=>{v.dirty&&v.run()};R.i=P,R.id=P.uid,Rr(P,!0),R()},te=(P,D,Y)=>{D.component=P;const K=P.vnode.props;P.vnode=D,P.next=null,b0(P,D.props,K,Y),A0(P,D.children,Y),br(),wd(P),Er()},X=(P,D,Y,K,O,k,N,E,v=!1)=>{const R=P&&P.children,z=P?P.shapeFlag:0,W=D.children,{patchFlag:G,shapeFlag:re}=D;if(G>0){if(G&128){_e(R,W,Y,K,O,k,N,E,v);return}else if(G&256){pe(R,W,Y,K,O,k,N,E,v);return}}re&8?(z&16&&be(R,O,k),W!==R&&u(Y,W)):z&16?re&16?_e(R,W,Y,K,O,k,N,E,v):be(R,O,k,!0):(z&8&&u(Y,""),re&16&&I(W,Y,K,O,k,N,E,v))},pe=(P,D,Y,K,O,k,N,E,v)=>{P=P||Os,D=D||Os;const R=P.length,z=D.length,W=Math.min(R,z);let G;for(G=0;G<W;G++){const re=D[G]=v?nr(D[G]):ui(D[G]);g(P[G],re,Y,null,O,k,N,E,v)}R>z?be(P,O,k,!0,!1,W):I(D,Y,K,O,k,N,E,v,W)},_e=(P,D,Y,K,O,k,N,E,v)=>{let R=0;const z=D.length;let W=P.length-1,G=z-1;for(;R<=W&&R<=G;){const re=P[R],se=D[R]=v?nr(D[R]):ui(D[R]);if(uo(re,se))g(re,se,Y,null,O,k,N,E,v);else break;R++}for(;R<=W&&R<=G;){const re=P[W],se=D[G]=v?nr(D[G]):ui(D[G]);if(uo(re,se))g(re,se,Y,null,O,k,N,E,v);else break;W--,G--}if(R>W){if(R<=G){const re=G+1,se=re<z?D[re].el:K;for(;R<=G;)g(null,D[R]=v?nr(D[R]):ui(D[R]),Y,se,O,k,N,E,v),R++}}else if(R>G)for(;R<=W;)Ie(P[R],O,k,!0),R++;else{const re=R,se=R,ce=new Map;for(R=se;R<=G;R++){const De=D[R]=v?nr(D[R]):ui(D[R]);De.key!=null&&ce.set(De.key,R)}let xe,oe=0;const he=G-se+1;let Ve=!1,Pe=0;const Ee=new Array(he);for(R=0;R<he;R++)Ee[R]=0;for(R=re;R<=W;R++){const De=P[R];if(oe>=he){Ie(De,O,k,!0);continue}let tt;if(De.key!=null)tt=ce.get(De.key);else for(xe=se;xe<=G;xe++)if(Ee[xe-se]===0&&uo(De,D[xe])){tt=xe;break}tt===void 0?Ie(De,O,k,!0):(Ee[tt-se]=R+1,tt>=Pe?Pe=tt:Ve=!0,g(De,D[tt],Y,null,O,k,N,E,v),oe++)}const ke=Ve?U0(Ee):Os;for(xe=ke.length-1,R=he-1;R>=0;R--){const De=se+R,tt=D[De],B=De+1<z?D[De+1].el:K;Ee[R]===0?g(null,tt,Y,B,O,k,N,E,v):Ve&&(xe<0||R!==ke[xe]?ve(tt,Y,B,2):xe--)}}},ve=(P,D,Y,K,O=null)=>{const{el:k,type:N,transition:E,children:v,shapeFlag:R}=P;if(R&6){ve(P.component.subTree,D,Y,K);return}if(R&128){P.suspense.move(D,Y,K);return}if(R&64){N.move(P,D,Y,Xe);return}if(N===ot){i(k,D,Y);for(let W=0;W<v.length;W++)ve(v[W],D,Y,K);i(P.anchor,D,Y);return}if(N===$a){x(P,D,Y);return}if(K!==2&&R&1&&E)if(K===0)E.beforeEnter(k),i(k,D,Y),mn(()=>E.enter(k),O);else{const{leave:W,delayLeave:G,afterLeave:re}=E,se=()=>i(k,D,Y),ce=()=>{W(k,()=>{se(),re&&re()})};G?G(k,se,ce):ce()}else i(k,D,Y)},Ie=(P,D,Y,K=!1,O=!1)=>{const{type:k,props:N,ref:E,children:v,dynamicChildren:R,shapeFlag:z,patchFlag:W,dirs:G,cacheIndex:re}=P;if(W===-2&&(O=!1),E!=null&&ru(E,null,Y,P,!0),re!=null&&(D.renderCache[re]=void 0),z&256){D.ctx.deactivate(P);return}const se=z&1&&G,ce=!Ao(P);let xe;if(ce&&(xe=N&&N.onVnodeBeforeUnmount)&&ai(xe,D,P),z&6)fe(P.component,Y,K);else{if(z&128){P.suspense.unmount(Y,K);return}se&&Cr(P,null,D,"beforeUnmount"),z&64?P.type.remove(P,D,Y,Xe,K):R&&!R.hasOnce&&(k!==ot||W>0&&W&64)?be(R,D,Y,!1,!0):(k===ot&&W&384||!O&&z&16)&&be(v,D,Y),K&&Ze(P)}(ce&&(xe=N&&N.onVnodeUnmounted)||se)&&mn(()=>{xe&&ai(xe,D,P),se&&Cr(P,null,D,"unmounted")},Y)},Ze=P=>{const{type:D,el:Y,anchor:K,transition:O}=P;if(D===ot){J(Y,K);return}if(D===$a){T(P);return}const k=()=>{r(Y),O&&!O.persisted&&O.afterLeave&&O.afterLeave()};if(P.shapeFlag&1&&O&&!O.persisted){const{leave:N,delayLeave:E}=O,v=()=>N(Y,k);E?E(P.el,k,v):v()}else k()},J=(P,D)=>{let Y;for(;P!==D;)Y=d(P),r(P),P=Y;r(D)},fe=(P,D,Y)=>{const{bum:K,scope:O,update:k,subTree:N,um:E,m:v,a:R}=P;kd(v),kd(R),K&&Ga(K),O.stop(),k&&(k.active=!1,Ie(N,P,D,Y)),E&&mn(E,D),mn(()=>{P.isUnmounted=!0},D),D&&D.pendingBranch&&!D.isUnmounted&&P.asyncDep&&!P.asyncResolved&&P.suspenseId===D.pendingId&&(D.deps--,D.deps===0&&D.resolve())},be=(P,D,Y,K=!1,O=!1,k=0)=>{for(let N=k;N<P.length;N++)Ie(P[N],D,Y,K,O)},Se=P=>{if(P.shapeFlag&6)return Se(P.component.subTree);if(P.shapeFlag&128)return P.suspense.next();const D=d(P.anchor||P.el),Y=D&&D[Cm];return Y?d(Y):D};let Be=!1;const Oe=(P,D,Y)=>{P==null?D._vnode&&Ie(D._vnode,null,null,!0):g(D._vnode||null,P,D,null,null,null,Y),Be||(Be=!0,wd(),am(),Be=!1),D._vnode=P},Xe={p:g,um:Ie,m:ve,r:Ze,mt:Z,mc:I,pc:X,pbc:b,n:Se,o:n};let Ke,F;return{render:Oe,hydrate:Ke,createApp:S0(Oe,Ke)}}function tc({type:n,props:e},t){return t==="svg"&&n==="foreignObject"||t==="mathml"&&n==="annotation-xml"&&e&&e.encoding&&e.encoding.includes("html")?void 0:t}function Rr({effect:n,update:e},t){n.allowRecurse=e.allowRecurse=t}function D0(n,e){return(!n||n&&!n.pendingBranch)&&e&&!e.persisted}function Rf(n,e,t=!1){const i=n.children,r=e.children;if(Ge(i)&&Ge(r))for(let s=0;s<i.length;s++){const o=i[s];let a=r[s];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=r[s]=nr(r[s]),a.el=o.el),!t&&a.patchFlag!==-2&&Rf(o,a)),a.type===Bl&&(a.el=o.el)}}function U0(n){const e=n.slice(),t=[0];let i,r,s,o,a;const l=n.length;for(i=0;i<l;i++){const c=n[i];if(c!==0){if(r=t[t.length-1],n[r]<c){e[i]=r,t.push(i);continue}for(s=0,o=t.length-1;s<o;)a=s+o>>1,n[t[a]]<c?s=a+1:o=a;c<n[t[s]]&&(s>0&&(e[i]=t[s-1]),t[s]=i)}}for(s=t.length,o=t[s-1];s-- >0;)t[s]=o,o=e[o];return t}function Pm(n){const e=n.subTree.component;if(e)return e.asyncDep&&!e.asyncResolved?e:Pm(e)}function kd(n){if(n)for(let e=0;e<n.length;e++)n[e].active=!1}const N0=Symbol.for("v-scx"),F0=()=>Xa(N0);function O0(n,e){return Pf(n,null,e)}const ma={};function _i(n,e,t){return Pf(n,e,t)}function Pf(n,e,{immediate:t,deep:i,flush:r,once:s,onTrack:o,onTrigger:a}=St){if(e&&s){const M=e;e=(...w)=>{M(...w),C()}}const l=qt,c=M=>i===!0?M:ir(M,i===!1?1:void 0);let u,f=!1,d=!1;if(bn(n)?(u=()=>n.value,f=qs(n)):wo(n)?(u=()=>c(n),f=!0):Ge(n)?(d=!0,f=n.some(M=>wo(M)||qs(M)),u=()=>n.map(M=>{if(bn(M))return M.value;if(wo(M))return c(M);if(Ye(M))return ur(M,l,2)})):Ye(n)?e?u=()=>ur(n,l,2):u=()=>(h&&h(),ti(n,l,3,[_])):u=Gn,e&&i){const M=u;u=()=>ir(M())}let h,_=M=>{h=x.onStop=()=>{ur(M,l,4),h=x.onStop=void 0}},g;if(ea)if(_=Gn,e?t&&ti(e,l,3,[u(),d?[]:void 0,_]):u(),r==="sync"){const M=F0();g=M.__watcherHandles||(M.__watcherHandles=[])}else return Gn;let m=d?new Array(n.length).fill(ma):ma;const p=()=>{if(!(!x.active||!x.dirty))if(e){const M=x.run();(i||f||(d?M.some((w,I)=>gr(w,m[I])):gr(M,m)))&&(h&&h(),ti(e,l,3,[M,m===ma?void 0:d&&m[0]===ma?[]:m,_]),m=M)}else x.run()};p.allowRecurse=!!e;let y;r==="sync"?y=p:r==="post"?y=()=>mn(p,l&&l.suspense):(p.pre=!0,l&&(p.id=l.uid),y=()=>Nl(p));const x=new gf(u,Gn,y),T=Tv(),C=()=>{x.stop(),T&&pf(T.effects,x)};return e?t?p():m=x.run():r==="post"?mn(x.run.bind(x),l&&l.suspense):x.run(),g&&g.push(C),C}function k0(n,e,t){const i=this.proxy,r=It(n)?n.includes(".")?Lm(i,n):()=>i[n]:n.bind(i,i);let s;Ye(e)?s=e:(s=e.handler,t=e);const o=Qo(this),a=Pf(r,s.bind(i),t);return o(),a}function Lm(n,e){const t=e.split(".");return()=>{let i=n;for(let r=0;r<t.length&&i;r++)i=i[t[r]];return i}}function ir(n,e=1/0,t){if(e<=0||!yt(n)||n.__v_skip||(t=t||new Set,t.has(n)))return n;if(t.add(n),e--,bn(n))ir(n.value,e,t);else if(Ge(n))for(let i=0;i<n.length;i++)ir(n[i],e,t);else if(Rl(n)||ks(n))n.forEach(i=>{ir(i,e,t)});else if(Np(n)){for(const i in n)ir(n[i],e,t);for(const i of Object.getOwnPropertySymbols(n))Object.prototype.propertyIsEnumerable.call(n,i)&&ir(n[i],e,t)}return n}const B0=(n,e)=>e==="modelValue"||e==="model-value"?n.modelModifiers:n[`${e}Modifiers`]||n[`${ni(e)}Modifiers`]||n[`${Mr(e)}Modifiers`];function z0(n,e,...t){if(n.isUnmounted)return;const i=n.vnode.props||St;let r=t;const s=e.startsWith("update:"),o=s&&B0(i,e.slice(7));o&&(o.trim&&(r=t.map(u=>It(u)?u.trim():u)),o.number&&(r=t.map(Yc)));let a,l=i[a=Zl(e)]||i[a=Zl(ni(e))];!l&&s&&(l=i[a=Zl(Mr(e))]),l&&ti(l,n,6,r);const c=i[a+"Once"];if(c){if(!n.emitted)n.emitted={};else if(n.emitted[a])return;n.emitted[a]=!0,ti(c,n,6,r)}}function Im(n,e,t=!1){const i=e.emitsCache,r=i.get(n);if(r!==void 0)return r;const s=n.emits;let o={},a=!1;if(!Ye(n)){const l=c=>{const u=Im(c,e,!0);u&&(a=!0,sn(o,u))};!t&&e.mixins.length&&e.mixins.forEach(l),n.extends&&l(n.extends),n.mixins&&n.mixins.forEach(l)}return!s&&!a?(yt(n)&&i.set(n,null),null):(Ge(s)?s.forEach(l=>o[l]=null):sn(o,s),yt(n)&&i.set(n,o),o)}function kl(n,e){return!n||!Cl(e)?!1:(e=e.slice(2).replace(/Once$/,""),rt(n,e[0].toLowerCase()+e.slice(1))||rt(n,Mr(e))||rt(n,e))}function nc(n){const{type:e,vnode:t,proxy:i,withProxy:r,propsOptions:[s],slots:o,attrs:a,emit:l,render:c,renderCache:u,props:f,data:d,setupState:h,ctx:_,inheritAttrs:g}=n,m=sl(n);let p,y;try{if(t.shapeFlag&4){const T=r||i,C=T;p=ui(c.call(C,T,u,f,h,d,_)),y=a}else{const T=e;p=ui(T.length>1?T(f,{attrs:a,slots:o,emit:l}):T(f,null)),y=e.props?a:V0(a)}}catch(T){Lo.length=0,Jo(T,n,1),p=xt(_r)}let x=p;if(y&&g!==!1){const T=Object.keys(y),{shapeFlag:C}=x;T.length&&C&7&&(s&&T.some(hf)&&(y=H0(y,s)),x=Ks(x,y,!1,!0))}return t.dirs&&(x=Ks(x,null,!1,!0),x.dirs=x.dirs?x.dirs.concat(t.dirs):t.dirs),t.transition&&(x.transition=t.transition),p=x,sl(m),p}const V0=n=>{let e;for(const t in n)(t==="class"||t==="style"||Cl(t))&&((e||(e={}))[t]=n[t]);return e},H0=(n,e)=>{const t={};for(const i in n)(!hf(i)||!(i.slice(9)in e))&&(t[i]=n[i]);return t};function G0(n,e,t){const{props:i,children:r,component:s}=n,{props:o,children:a,patchFlag:l}=e,c=s.emitsOptions;if(e.dirs||e.transition)return!0;if(t&&l>=0){if(l&1024)return!0;if(l&16)return i?Bd(i,o,c):!!o;if(l&8){const u=e.dynamicProps;for(let f=0;f<u.length;f++){const d=u[f];if(o[d]!==i[d]&&!kl(c,d))return!0}}}else return(r||a)&&(!a||!a.$stable)?!0:i===o?!1:i?o?Bd(i,o,c):!0:!!o;return!1}function Bd(n,e,t){const i=Object.keys(e);if(i.length!==Object.keys(n).length)return!0;for(let r=0;r<i.length;r++){const s=i[r];if(e[s]!==n[s]&&!kl(t,s))return!0}return!1}function W0({vnode:n,parent:e},t){for(;e;){const i=e.subTree;if(i.suspense&&i.suspense.activeBranch===n&&(i.el=n.el),i===n)(n=e.vnode).el=t,e=e.parent;else break}}const X0=n=>n.__isSuspense;function $0(n,e){e&&e.pendingBranch?Ge(n)?e.effects.push(...n):e.effects.push(n):e0(n)}const ot=Symbol.for("v-fgt"),Bl=Symbol.for("v-txt"),_r=Symbol.for("v-cmt"),$a=Symbol.for("v-stc"),Lo=[];let Un=null;function ye(n=!1){Lo.push(Un=n?null:[])}function q0(){Lo.pop(),Un=Lo[Lo.length-1]||null}let zo=1;function zd(n){zo+=n,n<0&&Un&&(Un.hasOnce=!0)}function Dm(n){return n.dynamicChildren=zo>0?Un||Os:null,q0(),zo>0&&Un&&Un.push(n),n}function Te(n,e,t,i,r,s){return Dm(L(n,e,t,i,r,s,!0))}function Ys(n,e,t,i,r){return Dm(xt(n,e,t,i,r,!0))}function Um(n){return n?n.__v_isVNode===!0:!1}function uo(n,e){return n.type===e.type&&n.key===e.key}const Nm=({key:n})=>n??null,qa=({ref:n,ref_key:e,ref_for:t})=>(typeof n=="number"&&(n=""+n),n!=null?It(n)||bn(n)||Ye(n)?{i:Yt,r:n,k:e,f:!!t}:n:null);function L(n,e=null,t=null,i=0,r=null,s=n===ot?0:1,o=!1,a=!1){const l={__v_isVNode:!0,__v_skip:!0,type:n,props:e,key:e&&Nm(e),ref:e&&qa(e),scopeId:Fl,slotScopeIds:null,children:t,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:s,patchFlag:i,dynamicProps:r,dynamicChildren:null,appContext:null,ctx:Yt};return a?(Lf(l,t),s&128&&n.normalize(l)):t&&(l.shapeFlag|=It(t)?8:16),zo>0&&!o&&Un&&(l.patchFlag>0||s&6)&&l.patchFlag!==32&&Un.push(l),l}const xt=Y0;function Y0(n,e=null,t=null,i=0,r=null,s=!1){if((!n||n===hm)&&(n=_r),Um(n)){const a=Ks(n,e,!0);return t&&Lf(a,t),zo>0&&!s&&Un&&(a.shapeFlag&6?Un[Un.indexOf(n)]=a:Un.push(a)),a.patchFlag=-2,a}if(sx(n)&&(n=n.__vccOpts),e){e=K0(e);let{class:a,style:l}=e;a&&!It(a)&&(e.class=mt(a)),yt(l)&&(em(l)&&!Ge(l)&&(l=sn({},l)),e.style=lr(l))}const o=It(n)?1:X0(n)?128:C0(n)?64:yt(n)?4:Ye(n)?2:0;return L(n,e,t,i,r,o,s,!0)}function K0(n){return n?em(n)||Sm(n)?sn({},n):n:null}function Ks(n,e,t=!1,i=!1){const{props:r,ref:s,patchFlag:o,children:a,transition:l}=n,c=e?j0(r||{},e):r,u={__v_isVNode:!0,__v_skip:!0,type:n.type,props:c,key:c&&Nm(c),ref:e&&e.ref?t&&s?Ge(s)?s.concat(qa(e)):[s,qa(e)]:qa(e):s,scopeId:n.scopeId,slotScopeIds:n.slotScopeIds,children:a,target:n.target,targetStart:n.targetStart,targetAnchor:n.targetAnchor,staticCount:n.staticCount,shapeFlag:n.shapeFlag,patchFlag:e&&n.type!==ot?o===-1?16:o|16:o,dynamicProps:n.dynamicProps,dynamicChildren:n.dynamicChildren,appContext:n.appContext,dirs:n.dirs,transition:l,component:n.component,suspense:n.suspense,ssContent:n.ssContent&&Ks(n.ssContent),ssFallback:n.ssFallback&&Ks(n.ssFallback),el:n.el,anchor:n.anchor,ctx:n.ctx,ce:n.ce};return l&&i&&um(u,l.clone(u)),u}function dt(n=" ",e=0){return xt(Bl,null,n,e)}function Fm(n,e){const t=xt($a,null,n);return t.staticCount=e,t}function en(n="",e=!1){return e?(ye(),Ys(_r,null,n)):xt(_r,null,n)}function ui(n){return n==null||typeof n=="boolean"?xt(_r):Ge(n)?xt(ot,null,n.slice()):typeof n=="object"?nr(n):xt(Bl,null,String(n))}function nr(n){return n.el===null&&n.patchFlag!==-1||n.memo?n:Ks(n)}function Lf(n,e){let t=0;const{shapeFlag:i}=n;if(e==null)e=null;else if(Ge(e))t=16;else if(typeof e=="object")if(i&65){const r=e.default;r&&(r._c&&(r._d=!1),Lf(n,r()),r._c&&(r._d=!0));return}else{t=32;const r=e._;!r&&!Sm(e)?e._ctx=Yt:r===3&&Yt&&(Yt.slots._===1?e._=1:(e._=2,n.patchFlag|=1024))}else Ye(e)?(e={default:e,_ctx:Yt},t=32):(e=String(e),i&64?(t=16,e=[dt(e)]):t=8);n.children=e,n.shapeFlag|=t}function j0(...n){const e={};for(let t=0;t<n.length;t++){const i=n[t];for(const r in i)if(r==="class")e.class!==i.class&&(e.class=mt([e.class,i.class]));else if(r==="style")e.style=lr([e.style,i.style]);else if(Cl(r)){const s=e[r],o=i[r];o&&s!==o&&!(Ge(s)&&s.includes(o))&&(e[r]=s?[].concat(s,o):o)}else r!==""&&(e[r]=i[r])}return e}function ai(n,e,t,i=null){ti(n,e,7,[t,i])}const Z0=_m();let J0=0;function Q0(n,e,t){const i=n.type,r=(e?e.appContext:n.appContext)||Z0,s={uid:J0++,vnode:n,type:i,parent:e,appContext:r,root:null,next:null,subTree:null,effect:null,update:null,scope:new bv(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:e?e.provides:Object.create(r.provides),accessCache:null,renderCache:[],components:null,directives:null,propsOptions:bm(i,r),emitsOptions:Im(i,r),emit:null,emitted:null,propsDefaults:St,inheritAttrs:i.inheritAttrs,ctx:St,data:St,props:St,attrs:St,slots:St,refs:St,setupState:St,setupContext:null,suspense:t,suspenseId:t?t.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return s.ctx={_:s},s.root=e?e.root:s,s.emit=z0.bind(null,s),n.ce&&n.ce(s),s}let qt=null,ll,ou;{const n=Op(),e=(t,i)=>{let r;return(r=n[t])||(r=n[t]=[]),r.push(i),s=>{r.length>1?r.forEach(o=>o(s)):r[0](s)}};ll=e("__VUE_INSTANCE_SETTERS__",t=>qt=t),ou=e("__VUE_SSR_SETTERS__",t=>ea=t)}const Qo=n=>{const e=qt;return ll(n),n.scope.on(),()=>{n.scope.off(),ll(e)}},Vd=()=>{qt&&qt.scope.off(),ll(null)};function Om(n){return n.vnode.shapeFlag&4}let ea=!1;function ex(n,e=!1,t=!1){e&&ou(e);const{props:i,children:r}=n.vnode,s=Om(n);M0(n,i,s,e),w0(n,r,t);const o=s?tx(n,e):void 0;return e&&ou(!1),o}function tx(n,e){const t=n.type;n.accessCache=Object.create(null),n.proxy=new Proxy(n.ctx,p0);const{setup:i}=t;if(i){const r=n.setupContext=i.length>1?ix(n):null,s=Qo(n);br();const o=ur(i,n,0,[n.props,r]);if(Er(),s(),Dp(o)){if(o.then(Vd,Vd),e)return o.then(a=>{Hd(n,a,e)}).catch(a=>{Jo(a,n,0)});n.asyncDep=o}else Hd(n,o,e)}else km(n,e)}function Hd(n,e,t){Ye(e)?n.type.__ssrInlineRender?n.ssrRender=e:n.render=e:yt(e)&&(n.setupState=rm(e)),km(n,t)}let Gd;function km(n,e,t){const i=n.type;if(!n.render){if(!e&&Gd&&!i.render){const r=i.template||Af(n).template;if(r){const{isCustomElement:s,compilerOptions:o}=n.appContext.config,{delimiters:a,compilerOptions:l}=i,c=sn(sn({isCustomElement:s,delimiters:a},o),l);i.render=Gd(r,c)}}n.render=i.render||Gn}{const r=Qo(n);br();try{m0(n)}finally{Er(),r()}}}const nx={get(n,e){return Mn(n,"get",""),n[e]}};function ix(n){const e=t=>{n.exposed=t||{}};return{attrs:new Proxy(n.attrs,nx),slots:n.slots,emit:n.emit,expose:e}}function zl(n){return n.exposed?n.exposeProxy||(n.exposeProxy=new Proxy(rm($v(n.exposed)),{get(e,t){if(t in e)return e[t];if(t in Co)return Co[t](n)},has(e,t){return t in e||t in Co}})):n.proxy}function rx(n,e=!0){return Ye(n)?n.displayName||n.name:n.name||e&&n.__name}function sx(n){return Ye(n)&&"__vccOpts"in n}const Kt=(n,e)=>qv(n,e,ea),ox="3.4.34";/**
* @vue/runtime-dom v3.4.34
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/const ax="http://www.w3.org/2000/svg",lx="http://www.w3.org/1998/Math/MathML",Pi=typeof document<"u"?document:null,Wd=Pi&&Pi.createElement("template"),cx={insert:(n,e,t)=>{e.insertBefore(n,t||null)},remove:n=>{const e=n.parentNode;e&&e.removeChild(n)},createElement:(n,e,t,i)=>{const r=e==="svg"?Pi.createElementNS(ax,n):e==="mathml"?Pi.createElementNS(lx,n):t?Pi.createElement(n,{is:t}):Pi.createElement(n);return n==="select"&&i&&i.multiple!=null&&r.setAttribute("multiple",i.multiple),r},createText:n=>Pi.createTextNode(n),createComment:n=>Pi.createComment(n),setText:(n,e)=>{n.nodeValue=e},setElementText:(n,e)=>{n.textContent=e},parentNode:n=>n.parentNode,nextSibling:n=>n.nextSibling,querySelector:n=>Pi.querySelector(n),setScopeId(n,e){n.setAttribute(e,"")},insertStaticContent(n,e,t,i,r,s){const o=t?t.previousSibling:e.lastChild;if(r&&(r===s||r.nextSibling))for(;e.insertBefore(r.cloneNode(!0),t),!(r===s||!(r=r.nextSibling)););else{Wd.innerHTML=i==="svg"?`<svg>${n}</svg>`:i==="mathml"?`<math>${n}</math>`:n;const a=Wd.content;if(i==="svg"||i==="mathml"){const l=a.firstChild;for(;l.firstChild;)a.appendChild(l.firstChild);a.removeChild(l)}e.insertBefore(a,t)}return[o?o.nextSibling:e.firstChild,t?t.previousSibling:e.lastChild]}},ux=Symbol("_vtc");function fx(n,e,t){const i=n[ux];i&&(e=(e?[e,...i]:[...i]).join(" ")),e==null?n.removeAttribute("class"):t?n.setAttribute("class",e):n.className=e}const Xd=Symbol("_vod"),dx=Symbol("_vsh"),hx=Symbol(""),px=/(^|;)\s*display\s*:/;function mx(n,e,t){const i=n.style,r=It(t);let s=!1;if(t&&!r){if(e)if(It(e))for(const o of e.split(";")){const a=o.slice(0,o.indexOf(":")).trim();t[a]==null&&Ya(i,a,"")}else for(const o in e)t[o]==null&&Ya(i,o,"");for(const o in t)o==="display"&&(s=!0),Ya(i,o,t[o])}else if(r){if(e!==t){const o=i[hx];o&&(t+=";"+o),i.cssText=t,s=px.test(t)}}else e&&n.removeAttribute("style");Xd in n&&(n[Xd]=s?i.display:"",n[dx]&&(i.display="none"))}const $d=/\s*!important$/;function Ya(n,e,t){if(Ge(t))t.forEach(i=>Ya(n,e,i));else if(t==null&&(t=""),e.startsWith("--"))n.setProperty(e,t);else{const i=gx(n,e);$d.test(t)?n.setProperty(Mr(i),t.replace($d,""),"important"):n[i]=t}}const qd=["Webkit","Moz","ms"],ic={};function gx(n,e){const t=ic[e];if(t)return t;let i=ni(e);if(i!=="filter"&&i in n)return ic[e]=i;i=Ll(i);for(let r=0;r<qd.length;r++){const s=qd[r]+i;if(s in n)return ic[e]=s}return e}const Yd="http://www.w3.org/1999/xlink";function Kd(n,e,t,i,r,s=Sv(e)){i&&e.startsWith("xlink:")?t==null?n.removeAttributeNS(Yd,e.slice(6,e.length)):n.setAttributeNS(Yd,e,t):t==null||s&&!kp(t)?n.removeAttribute(e):n.setAttribute(e,s?"":yi(t)?String(t):t)}function _x(n,e,t,i){if(e==="innerHTML"||e==="textContent"){if(t==null)return;n[e]=t;return}const r=n.tagName;if(e==="value"&&r!=="PROGRESS"&&!r.includes("-")){const o=r==="OPTION"?n.getAttribute("value")||"":n.value,a=t==null?"":String(t);(o!==a||!("_value"in n))&&(n.value=a),t==null&&n.removeAttribute(e),n._value=t;return}let s=!1;if(t===""||t==null){const o=typeof n[e];o==="boolean"?t=kp(t):t==null&&o==="string"?(t="",s=!0):o==="number"&&(t=0,s=!0)}try{n[e]=t}catch{}s&&n.removeAttribute(e)}function Wr(n,e,t,i){n.addEventListener(e,t,i)}function vx(n,e,t,i){n.removeEventListener(e,t,i)}const jd=Symbol("_vei");function xx(n,e,t,i,r=null){const s=n[jd]||(n[jd]={}),o=s[e];if(i&&o)o.value=i;else{const[a,l]=yx(e);if(i){const c=s[e]=bx(i,r);Wr(n,a,c,l)}else o&&(vx(n,a,o,l),s[e]=void 0)}}const Zd=/(?:Once|Passive|Capture)$/;function yx(n){let e;if(Zd.test(n)){e={};let i;for(;i=n.match(Zd);)n=n.slice(0,n.length-i[0].length),e[i[0].toLowerCase()]=!0}return[n[2]===":"?n.slice(3):Mr(n.slice(2)),e]}let rc=0;const Sx=Promise.resolve(),Mx=()=>rc||(Sx.then(()=>rc=0),rc=Date.now());function bx(n,e){const t=i=>{if(!i._vts)i._vts=Date.now();else if(i._vts<=t.attached)return;ti(Ex(i,t.value),e,5,[i])};return t.value=n,t.attached=Mx(),t}function Ex(n,e){if(Ge(e)){const t=n.stopImmediatePropagation;return n.stopImmediatePropagation=()=>{t.call(n),n._stopped=!0},e.map(i=>r=>!r._stopped&&i&&i(r))}else return e}const Jd=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&n.charCodeAt(2)>96&&n.charCodeAt(2)<123,Tx=(n,e,t,i,r,s)=>{const o=r==="svg";e==="class"?fx(n,i,o):e==="style"?mx(n,t,i):Cl(e)?hf(e)||xx(n,e,t,i,s):(e[0]==="."?(e=e.slice(1),!0):e[0]==="^"?(e=e.slice(1),!1):wx(n,e,i,o))?(_x(n,e,i),!n.tagName.includes("-")&&(e==="value"||e==="checked"||e==="selected")&&Kd(n,e,i,o,s,e!=="value")):(e==="true-value"?n._trueValue=i:e==="false-value"&&(n._falseValue=i),Kd(n,e,i,o))};function wx(n,e,t,i){if(i)return!!(e==="innerHTML"||e==="textContent"||e in n&&Jd(e)&&Ye(t));if(e==="spellcheck"||e==="draggable"||e==="translate"||e==="form"||e==="list"&&n.tagName==="INPUT"||e==="type"&&n.tagName==="TEXTAREA")return!1;if(e==="width"||e==="height"){const r=n.tagName;if(r==="IMG"||r==="VIDEO"||r==="CANVAS"||r==="SOURCE")return!1}return Jd(e)&&It(t)?!1:e in n}const cl=n=>{const e=n.props["onUpdate:modelValue"]||!1;return Ge(e)?t=>Ga(e,t):e};function Ax(n){n.target.composing=!0}function Qd(n){const e=n.target;e.composing&&(e.composing=!1,e.dispatchEvent(new Event("input")))}const zs=Symbol("_assign"),Bm={created(n,{modifiers:{lazy:e,trim:t,number:i}},r){n[zs]=cl(r);const s=i||r.props&&r.props.type==="number";Wr(n,e?"change":"input",o=>{if(o.target.composing)return;let a=n.value;t&&(a=a.trim()),s&&(a=Yc(a)),n[zs](a)}),t&&Wr(n,"change",()=>{n.value=n.value.trim()}),e||(Wr(n,"compositionstart",Ax),Wr(n,"compositionend",Qd),Wr(n,"change",Qd))},mounted(n,{value:e}){n.value=e??""},beforeUpdate(n,{value:e,oldValue:t,modifiers:{lazy:i,trim:r,number:s}},o){if(n[zs]=cl(o),n.composing)return;const a=(s||n.type==="number")&&!/^0\d/.test(n.value)?Yc(n.value):n.value,l=e??"";a!==l&&(document.activeElement===n&&n.type!=="range"&&(i&&e===t||r&&n.value.trim()===l)||(n.value=l))}},zm={deep:!0,created(n,e,t){n[zs]=cl(t),Wr(n,"change",()=>{const i=n._modelValue,r=Cx(n),s=n.checked,o=n[zs];if(Ge(i)){const a=Bp(i,r),l=a!==-1;if(s&&!l)o(i.concat(r));else if(!s&&l){const c=[...i];c.splice(a,1),o(c)}}else if(Rl(i)){const a=new Set(i);s?a.add(r):a.delete(r),o(a)}else o(Vm(n,s))})},mounted:eh,beforeUpdate(n,e,t){n[zs]=cl(t),eh(n,e,t)}};function eh(n,{value:e,oldValue:t},i){n._modelValue=e,Ge(e)?n.checked=Bp(e,i.props.value)>-1:Rl(e)?n.checked=e.has(i.props.value):e!==t&&(n.checked=Il(e,Vm(n,!0)))}function Cx(n){return"_value"in n?n._value:n.value}function Vm(n,e){const t=e?"_trueValue":"_falseValue";return t in n?n[t]:e}const Rx=["ctrl","shift","alt","meta"],Px={stop:n=>n.stopPropagation(),prevent:n=>n.preventDefault(),self:n=>n.target!==n.currentTarget,ctrl:n=>!n.ctrlKey,shift:n=>!n.shiftKey,alt:n=>!n.altKey,meta:n=>!n.metaKey,left:n=>"button"in n&&n.button!==0,middle:n=>"button"in n&&n.button!==1,right:n=>"button"in n&&n.button!==2,exact:(n,e)=>Rx.some(t=>n[`${t}Key`]&&!e.includes(t))},TP=(n,e)=>{const t=n._withMods||(n._withMods={}),i=e.join(".");return t[i]||(t[i]=(r,...s)=>{for(let o=0;o<e.length;o++){const a=Px[e[o]];if(a&&a(r,e))return}return n(r,...s)})},Lx={esc:"escape",space:" ",up:"arrow-up",left:"arrow-left",right:"arrow-right",down:"arrow-down",delete:"backspace"},wP=(n,e)=>{const t=n._withKeys||(n._withKeys={}),i=e.join(".");return t[i]||(t[i]=r=>{if(!("key"in r))return;const s=Mr(r.key);if(e.some(o=>o===s||Lx[o]===s))return n(r)})},Ix=sn({patchProp:Tx},cx);let th;function Dx(){return th||(th=L0(Ix))}const Ux=(...n)=>{const e=Dx().createApp(...n),{mount:t}=e;return e.mount=i=>{const r=Fx(i);if(!r)return;const s=e._component;!Ye(s)&&!s.render&&!s.template&&(s.template=r.innerHTML),r.innerHTML="";const o=t(r,!1,Nx(r));return r instanceof Element&&(r.removeAttribute("v-cloak"),r.setAttribute("data-v-app","")),o},e};function Nx(n){if(n instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&n instanceof MathMLElement)return"mathml"}function Fx(n){return It(n)?document.querySelector(n):n}function Ox(n){return{all:n=n||new Map,on:function(e,t){var i=n.get(e);i?i.push(t):n.set(e,[t])},off:function(e,t){var i=n.get(e);i&&(t?i.splice(i.indexOf(t)>>>0,1):n.set(e,[]))},emit:function(e,t){var i=n.get(e);i&&i.slice().map(function(r){r(t)}),(i=n.get("*"))&&i.slice().map(function(r){r(e,t)})}}}const Hm=Ox();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const If="166",kx=0,nh=1,Bx=2,Gm=1,zx=2,Ri=3,vr=0,_n=1,Di=2,fr=0,Vs=1,au=2,ih=3,rh=4,Vx=5,Xr=100,Hx=101,Gx=102,Wx=103,Xx=104,$x=200,qx=201,Yx=202,Kx=203,lu=204,cu=205,jx=206,Zx=207,Jx=208,Qx=209,ey=210,ty=211,ny=212,iy=213,ry=214,sy=0,oy=1,ay=2,ul=3,ly=4,cy=5,uy=6,fy=7,Wm=0,dy=1,hy=2,dr=0,py=1,my=2,gy=3,_y=4,vy=5,xy=6,yy=7,Xm=300,js=301,Zs=302,uu=303,fu=304,Vl=306,du=1e3,qr=1001,hu=1002,tn=1003,Sy=1004,ga=1005,ei=1006,sc=1007,Yr=1008,ki=1009,$m=1010,qm=1011,Vo=1012,Df=1013,ss=1014,Ui=1015,ta=1016,Uf=1017,Nf=1018,Js=1020,Ym=35902,Km=1021,jm=1022,Nn=1023,Zm=1024,Jm=1025,Hs=1026,Qs=1027,Qm=1028,Ff=1029,eg=1030,Of=1031,kf=1033,Ka=33776,ja=33777,Za=33778,Ja=33779,pu=35840,mu=35841,gu=35842,_u=35843,vu=36196,xu=37492,yu=37496,Su=37808,Mu=37809,bu=37810,Eu=37811,Tu=37812,wu=37813,Au=37814,Cu=37815,Ru=37816,Pu=37817,Lu=37818,Iu=37819,Du=37820,Uu=37821,Qa=36492,Nu=36494,Fu=36495,tg=36283,Ou=36284,ku=36285,Bu=36286,My=3200,by=3201,Ey=0,Ty=1,rr="",li="srgb",wr="srgb-linear",Bf="display-p3",Hl="display-p3-linear",fl="linear",vt="srgb",dl="rec709",hl="p3",ms=7680,sh=519,wy=512,Ay=513,Cy=514,ng=515,Ry=516,Py=517,Ly=518,Iy=519,oh=35044,ah="300 es",Ni=2e3,pl=2001;class ao{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],oc=Math.PI/180,zu=180/Math.PI;function na(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(jt[n&255]+jt[n>>8&255]+jt[n>>16&255]+jt[n>>24&255]+"-"+jt[e&255]+jt[e>>8&255]+"-"+jt[e>>16&15|64]+jt[e>>24&255]+"-"+jt[t&63|128]+jt[t>>8&255]+"-"+jt[t>>16&255]+jt[t>>24&255]+jt[i&255]+jt[i>>8&255]+jt[i>>16&255]+jt[i>>24&255]).toLowerCase()}function gn(n,e,t){return Math.max(e,Math.min(t,n))}function Dy(n,e){return(n%e+e)%e}function ac(n,e,t){return(1-t)*n+t*e}function fo(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function pn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class st{constructor(e=0,t=0){st.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(gn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Qe{constructor(e,t,i,r,s,o,a,l,c){Qe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],d=i[2],h=i[5],_=i[8],g=r[0],m=r[3],p=r[6],y=r[1],x=r[4],T=r[7],C=r[2],M=r[5],w=r[8];return s[0]=o*g+a*y+l*C,s[3]=o*m+a*x+l*M,s[6]=o*p+a*T+l*w,s[1]=c*g+u*y+f*C,s[4]=c*m+u*x+f*M,s[7]=c*p+u*T+f*w,s[2]=d*g+h*y+_*C,s[5]=d*m+h*x+_*M,s[8]=d*p+h*T+_*w,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,d=a*l-u*s,h=c*s-o*l,_=t*f+i*d+r*h;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/_;return e[0]=f*g,e[1]=(r*c-u*i)*g,e[2]=(a*i-r*o)*g,e[3]=d*g,e[4]=(u*t-r*l)*g,e[5]=(r*s-a*t)*g,e[6]=h*g,e[7]=(i*l-c*t)*g,e[8]=(o*t-i*s)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(lc.makeScale(e,t)),this}rotate(e){return this.premultiply(lc.makeRotation(-e)),this}translate(e,t){return this.premultiply(lc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const lc=new Qe;function ig(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ml(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Uy(){const n=ml("canvas");return n.style.display="block",n}const lh={};function rg(n){n in lh||(lh[n]=!0,console.warn(n))}function Ny(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const ch=new Qe().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),uh=new Qe().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),_a={[wr]:{transfer:fl,primaries:dl,toReference:n=>n,fromReference:n=>n},[li]:{transfer:vt,primaries:dl,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Hl]:{transfer:fl,primaries:hl,toReference:n=>n.applyMatrix3(uh),fromReference:n=>n.applyMatrix3(ch)},[Bf]:{transfer:vt,primaries:hl,toReference:n=>n.convertSRGBToLinear().applyMatrix3(uh),fromReference:n=>n.applyMatrix3(ch).convertLinearToSRGB()}},Fy=new Set([wr,Hl]),ft={enabled:!0,_workingColorSpace:wr,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Fy.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;const i=_a[e].toReference,r=_a[t].fromReference;return r(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return _a[n].primaries},getTransfer:function(n){return n===rr?fl:_a[n].transfer}};function Gs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function cc(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let gs;class Oy{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{gs===void 0&&(gs=ml("canvas")),gs.width=e.width,gs.height=e.height;const i=gs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=gs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ml("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Gs(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Gs(t[i]/255)*255):t[i]=Gs(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ky=0;class sg{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ky++}),this.uuid=na(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(uc(r[o].image)):s.push(uc(r[o]))}else s=uc(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function uc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Oy.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let By=0;class hn extends ao{constructor(e=hn.DEFAULT_IMAGE,t=hn.DEFAULT_MAPPING,i=qr,r=qr,s=ei,o=Yr,a=Nn,l=ki,c=hn.DEFAULT_ANISOTROPY,u=rr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:By++}),this.uuid=na(),this.name="",this.source=new sg(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case du:e.x=e.x-Math.floor(e.x);break;case qr:e.x=e.x<0?0:1;break;case hu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case du:e.y=e.y-Math.floor(e.y);break;case qr:e.y=e.y<0?0:1;break;case hu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=Xm;hn.DEFAULT_ANISOTROPY=1;class Gt{constructor(e=0,t=0,i=0,r=1){Gt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],f=l[8],d=l[1],h=l[5],_=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-g)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+g)<.1&&Math.abs(_+m)<.1&&Math.abs(c+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,T=(h+1)/2,C=(p+1)/2,M=(u+d)/4,w=(f+g)/4,I=(_+m)/4;return x>T&&x>C?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=M/i,s=w/i):T>C?T<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(T),i=M/r,s=I/r):C<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(C),i=w/s,r=I/s),this.set(i,r,s,t),this}let y=Math.sqrt((m-_)*(m-_)+(f-g)*(f-g)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(m-_)/y,this.y=(f-g)/y,this.z=(d-u)/y,this.w=Math.acos((c+h+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class zy extends ao{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Gt(0,0,e,t),this.scissorTest=!1,this.viewport=new Gt(0,0,e,t);const r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ei,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new hn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new sg(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class xr extends zy{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class og extends hn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=tn,this.minFilter=tn,this.wrapR=qr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Vy extends hn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=tn,this.minFilter=tn,this.wrapR=qr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ia{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],f=i[r+3];const d=s[o+0],h=s[o+1],_=s[o+2],g=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=h,e[t+2]=_,e[t+3]=g;return}if(f!==g||l!==d||c!==h||u!==_){let m=1-a;const p=l*d+c*h+u*_+f*g,y=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const C=Math.sqrt(x),M=Math.atan2(C,p*y);m=Math.sin(m*M)/C,a=Math.sin(a*M)/C}const T=a*y;if(l=l*m+d*T,c=c*m+h*T,u=u*m+_*T,f=f*m+g*T,m===1-a){const C=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=C,c*=C,u*=C,f*=C}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],f=s[o],d=s[o+1],h=s[o+2],_=s[o+3];return e[t]=a*_+u*f+l*h-c*d,e[t+1]=l*_+u*d+c*f-a*h,e[t+2]=c*_+u*h+a*d-l*f,e[t+3]=u*_-a*f-l*d-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),f=a(s/2),d=l(i/2),h=l(r/2),_=l(s/2);switch(o){case"XYZ":this._x=d*u*f+c*h*_,this._y=c*h*f-d*u*_,this._z=c*u*_+d*h*f,this._w=c*u*f-d*h*_;break;case"YXZ":this._x=d*u*f+c*h*_,this._y=c*h*f-d*u*_,this._z=c*u*_-d*h*f,this._w=c*u*f+d*h*_;break;case"ZXY":this._x=d*u*f-c*h*_,this._y=c*h*f+d*u*_,this._z=c*u*_+d*h*f,this._w=c*u*f-d*h*_;break;case"ZYX":this._x=d*u*f-c*h*_,this._y=c*h*f+d*u*_,this._z=c*u*_-d*h*f,this._w=c*u*f+d*h*_;break;case"YZX":this._x=d*u*f+c*h*_,this._y=c*h*f+d*u*_,this._z=c*u*_-d*h*f,this._w=c*u*f-d*h*_;break;case"XZY":this._x=d*u*f-c*h*_,this._y=c*h*f-d*u*_,this._z=c*u*_+d*h*f,this._w=c*u*f+d*h*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],d=i+a+f;if(d>0){const h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-l)*h,this._y=(s-c)*h,this._z=(o-r)*h}else if(i>a&&i>f){const h=2*Math.sqrt(1+i-a-f);this._w=(u-l)/h,this._x=.25*h,this._y=(r+o)/h,this._z=(s+c)/h}else if(a>f){const h=2*Math.sqrt(1+a-i-f);this._w=(s-c)/h,this._x=(r+o)/h,this._y=.25*h,this._z=(l+u)/h}else{const h=2*Math.sqrt(1+f-i-a);this._w=(o-r)/h,this._x=(s+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gn(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const h=1-t;return this._w=h*o+t*this._w,this._x=h*i+t*this._x,this._y=h*r+t*this._y,this._z=h*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ne{constructor(e=0,t=0,i=0){ne.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+l*c+o*f-a*u,this.y=i+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return fc.copy(this).projectOnVector(e),this.sub(fc)}reflect(e){return this.sub(fc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(gn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const fc=new ne,fh=new ia;class ra{constructor(e=new ne(1/0,1/0,1/0),t=new ne(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Kn):Kn.fromBufferAttribute(s,o),Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),va.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),va.copy(i.boundingBox)),va.applyMatrix4(e.matrixWorld),this.union(va)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ho),xa.subVectors(this.max,ho),_s.subVectors(e.a,ho),vs.subVectors(e.b,ho),xs.subVectors(e.c,ho),Ki.subVectors(vs,_s),ji.subVectors(xs,vs),Pr.subVectors(_s,xs);let t=[0,-Ki.z,Ki.y,0,-ji.z,ji.y,0,-Pr.z,Pr.y,Ki.z,0,-Ki.x,ji.z,0,-ji.x,Pr.z,0,-Pr.x,-Ki.y,Ki.x,0,-ji.y,ji.x,0,-Pr.y,Pr.x,0];return!dc(t,_s,vs,xs,xa)||(t=[1,0,0,0,1,0,0,0,1],!dc(t,_s,vs,xs,xa))?!1:(ya.crossVectors(Ki,ji),t=[ya.x,ya.y,ya.z],dc(t,_s,vs,xs,xa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const bi=[new ne,new ne,new ne,new ne,new ne,new ne,new ne,new ne],Kn=new ne,va=new ra,_s=new ne,vs=new ne,xs=new ne,Ki=new ne,ji=new ne,Pr=new ne,ho=new ne,xa=new ne,ya=new ne,Lr=new ne;function dc(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Lr.fromArray(n,s);const a=r.x*Math.abs(Lr.x)+r.y*Math.abs(Lr.y)+r.z*Math.abs(Lr.z),l=e.dot(Lr),c=t.dot(Lr),u=i.dot(Lr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Hy=new ra,po=new ne,hc=new ne;class zf{constructor(e=new ne,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Hy.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;po.subVectors(e,this.center);const t=po.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(po,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(po.copy(e.center).add(hc)),this.expandByPoint(po.copy(e.center).sub(hc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ei=new ne,pc=new ne,Sa=new ne,Zi=new ne,mc=new ne,Ma=new ne,gc=new ne;class Gy{constructor(e=new ne,t=new ne(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ei.copy(this.origin).addScaledVector(this.direction,t),Ei.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){pc.copy(e).add(t).multiplyScalar(.5),Sa.copy(t).sub(e).normalize(),Zi.copy(this.origin).sub(pc);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Sa),a=Zi.dot(this.direction),l=-Zi.dot(Sa),c=Zi.lengthSq(),u=Math.abs(1-o*o);let f,d,h,_;if(u>0)if(f=o*l-a,d=o*a-l,_=s*u,f>=0)if(d>=-_)if(d<=_){const g=1/u;f*=g,d*=g,h=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;else d<=-_?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-l),s),h=-f*f+d*(d+2*l)+c):d<=_?(f=0,d=Math.min(Math.max(-s,-l),s),h=d*(d+2*l)+c):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-l),s),h=-f*f+d*(d+2*l)+c);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(pc).addScaledVector(Sa,d),h}intersectSphere(e,t){Ei.subVectors(e.center,this.origin);const i=Ei.dot(this.direction),r=Ei.dot(Ei)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Ei)!==null}intersectTriangle(e,t,i,r,s){mc.subVectors(t,e),Ma.subVectors(i,e),gc.crossVectors(mc,Ma);let o=this.direction.dot(gc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Zi.subVectors(this.origin,e);const l=a*this.direction.dot(Ma.crossVectors(Zi,Ma));if(l<0)return null;const c=a*this.direction.dot(mc.cross(Zi));if(c<0||l+c>o)return null;const u=-a*Zi.dot(gc);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class kt{constructor(e,t,i,r,s,o,a,l,c,u,f,d,h,_,g,m){kt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,f,d,h,_,g,m)}set(e,t,i,r,s,o,a,l,c,u,f,d,h,_,g,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=f,p[14]=d,p[3]=h,p[7]=_,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new kt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/ys.setFromMatrixColumn(e,0).length(),s=1/ys.setFromMatrixColumn(e,1).length(),o=1/ys.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const d=o*u,h=o*f,_=a*u,g=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=h+_*c,t[5]=d-g*c,t[9]=-a*l,t[2]=g-d*c,t[6]=_+h*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*u,h=l*f,_=c*u,g=c*f;t[0]=d+g*a,t[4]=_*a-h,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=h*a-_,t[6]=g+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*u,h=l*f,_=c*u,g=c*f;t[0]=d-g*a,t[4]=-o*f,t[8]=_+h*a,t[1]=h+_*a,t[5]=o*u,t[9]=g-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*u,h=o*f,_=a*u,g=a*f;t[0]=l*u,t[4]=_*c-h,t[8]=d*c+g,t[1]=l*f,t[5]=g*c+d,t[9]=h*c-_,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,h=o*c,_=a*l,g=a*c;t[0]=l*u,t[4]=g-d*f,t[8]=_*f+h,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=h*f+_,t[10]=d-g*f}else if(e.order==="XZY"){const d=o*l,h=o*c,_=a*l,g=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=d*f+g,t[5]=o*u,t[9]=h*f-_,t[2]=_*f-h,t[6]=a*u,t[10]=g*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wy,e,Xy)}lookAt(e,t,i){const r=this.elements;return Cn.subVectors(e,t),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Ji.crossVectors(i,Cn),Ji.lengthSq()===0&&(Math.abs(i.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Ji.crossVectors(i,Cn)),Ji.normalize(),ba.crossVectors(Cn,Ji),r[0]=Ji.x,r[4]=ba.x,r[8]=Cn.x,r[1]=Ji.y,r[5]=ba.y,r[9]=Cn.y,r[2]=Ji.z,r[6]=ba.z,r[10]=Cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],d=i[9],h=i[13],_=i[2],g=i[6],m=i[10],p=i[14],y=i[3],x=i[7],T=i[11],C=i[15],M=r[0],w=r[4],I=r[8],S=r[12],b=r[1],U=r[5],j=r[9],V=r[13],Z=r[2],ie=r[6],$=r[10],te=r[14],X=r[3],pe=r[7],_e=r[11],ve=r[15];return s[0]=o*M+a*b+l*Z+c*X,s[4]=o*w+a*U+l*ie+c*pe,s[8]=o*I+a*j+l*$+c*_e,s[12]=o*S+a*V+l*te+c*ve,s[1]=u*M+f*b+d*Z+h*X,s[5]=u*w+f*U+d*ie+h*pe,s[9]=u*I+f*j+d*$+h*_e,s[13]=u*S+f*V+d*te+h*ve,s[2]=_*M+g*b+m*Z+p*X,s[6]=_*w+g*U+m*ie+p*pe,s[10]=_*I+g*j+m*$+p*_e,s[14]=_*S+g*V+m*te+p*ve,s[3]=y*M+x*b+T*Z+C*X,s[7]=y*w+x*U+T*ie+C*pe,s[11]=y*I+x*j+T*$+C*_e,s[15]=y*S+x*V+T*te+C*ve,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],d=e[10],h=e[14],_=e[3],g=e[7],m=e[11],p=e[15];return _*(+s*l*f-r*c*f-s*a*d+i*c*d+r*a*h-i*l*h)+g*(+t*l*h-t*c*d+s*o*d-r*o*h+r*c*u-s*l*u)+m*(+t*c*f-t*a*h-s*o*f+i*o*h+s*a*u-i*c*u)+p*(-r*a*u-t*l*f+t*a*d+r*o*f-i*o*d+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],d=e[10],h=e[11],_=e[12],g=e[13],m=e[14],p=e[15],y=f*m*c-g*d*c+g*l*h-a*m*h-f*l*p+a*d*p,x=_*d*c-u*m*c-_*l*h+o*m*h+u*l*p-o*d*p,T=u*g*c-_*f*c+_*a*h-o*g*h-u*a*p+o*f*p,C=_*f*l-u*g*l-_*a*d+o*g*d+u*a*m-o*f*m,M=t*y+i*x+r*T+s*C;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/M;return e[0]=y*w,e[1]=(g*d*s-f*m*s-g*r*h+i*m*h+f*r*p-i*d*p)*w,e[2]=(a*m*s-g*l*s+g*r*c-i*m*c-a*r*p+i*l*p)*w,e[3]=(f*l*s-a*d*s-f*r*c+i*d*c+a*r*h-i*l*h)*w,e[4]=x*w,e[5]=(u*m*s-_*d*s+_*r*h-t*m*h-u*r*p+t*d*p)*w,e[6]=(_*l*s-o*m*s-_*r*c+t*m*c+o*r*p-t*l*p)*w,e[7]=(o*d*s-u*l*s+u*r*c-t*d*c-o*r*h+t*l*h)*w,e[8]=T*w,e[9]=(_*f*s-u*g*s-_*i*h+t*g*h+u*i*p-t*f*p)*w,e[10]=(o*g*s-_*a*s+_*i*c-t*g*c-o*i*p+t*a*p)*w,e[11]=(u*a*s-o*f*s-u*i*c+t*f*c+o*i*h-t*a*h)*w,e[12]=C*w,e[13]=(u*g*r-_*f*r+_*i*d-t*g*d-u*i*m+t*f*m)*w,e[14]=(_*a*r-o*g*r-_*i*l+t*g*l+o*i*m-t*a*m)*w,e[15]=(o*f*r-u*a*r+u*i*l-t*f*l-o*i*d+t*a*d)*w,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,f=a+a,d=s*c,h=s*u,_=s*f,g=o*u,m=o*f,p=a*f,y=l*c,x=l*u,T=l*f,C=i.x,M=i.y,w=i.z;return r[0]=(1-(g+p))*C,r[1]=(h+T)*C,r[2]=(_-x)*C,r[3]=0,r[4]=(h-T)*M,r[5]=(1-(d+p))*M,r[6]=(m+y)*M,r[7]=0,r[8]=(_+x)*w,r[9]=(m-y)*w,r[10]=(1-(d+g))*w,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=ys.set(r[0],r[1],r[2]).length();const o=ys.set(r[4],r[5],r[6]).length(),a=ys.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],jn.copy(this);const c=1/s,u=1/o,f=1/a;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=u,jn.elements[5]*=u,jn.elements[6]*=u,jn.elements[8]*=f,jn.elements[9]*=f,jn.elements[10]*=f,t.setFromRotationMatrix(jn),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=Ni){const l=this.elements,c=2*s/(t-e),u=2*s/(i-r),f=(t+e)/(t-e),d=(i+r)/(i-r);let h,_;if(a===Ni)h=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===pl)h=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=h,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Ni){const l=this.elements,c=1/(t-e),u=1/(i-r),f=1/(o-s),d=(t+e)*c,h=(i+r)*u;let _,g;if(a===Ni)_=(o+s)*f,g=-2*f;else if(a===pl)_=s*f,g=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-h,l[2]=0,l[6]=0,l[10]=g,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const ys=new ne,jn=new kt,Wy=new ne(0,0,0),Xy=new ne(1,1,1),Ji=new ne,ba=new ne,Cn=new ne,dh=new kt,hh=new ia;class Bi{constructor(e=0,t=0,i=0,r=Bi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],d=r[6],h=r[10];switch(t){case"XYZ":this._y=Math.asin(gn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-gn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(gn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-gn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(gn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-gn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return dh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hh.setFromEuler(this),this.setFromQuaternion(hh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Bi.DEFAULT_ORDER="XYZ";class ag{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let $y=0;const ph=new ne,Ss=new ia,Ti=new kt,Ea=new ne,mo=new ne,qy=new ne,Yy=new ia,mh=new ne(1,0,0),gh=new ne(0,1,0),_h=new ne(0,0,1),vh={type:"added"},Ky={type:"removed"},Ms={type:"childadded",child:null},_c={type:"childremoved",child:null};class On extends ao{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$y++}),this.uuid=na(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=On.DEFAULT_UP.clone();const e=new ne,t=new Bi,i=new ia,r=new ne(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new kt},normalMatrix:{value:new Qe}}),this.matrix=new kt,this.matrixWorld=new kt,this.matrixAutoUpdate=On.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=On.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ag,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ss.setFromAxisAngle(e,t),this.quaternion.multiply(Ss),this}rotateOnWorldAxis(e,t){return Ss.setFromAxisAngle(e,t),this.quaternion.premultiply(Ss),this}rotateX(e){return this.rotateOnAxis(mh,e)}rotateY(e){return this.rotateOnAxis(gh,e)}rotateZ(e){return this.rotateOnAxis(_h,e)}translateOnAxis(e,t){return ph.copy(e).applyQuaternion(this.quaternion),this.position.add(ph.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mh,e)}translateY(e){return this.translateOnAxis(gh,e)}translateZ(e){return this.translateOnAxis(_h,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ea.copy(e):Ea.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(mo,Ea,this.up):Ti.lookAt(Ea,mo,this.up),this.quaternion.setFromRotationMatrix(Ti),r&&(Ti.extractRotation(r.matrixWorld),Ss.setFromRotationMatrix(Ti),this.quaternion.premultiply(Ss.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vh),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ky),_c.child=e,this.dispatchEvent(_c),_c.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vh),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,e,qy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,Yy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),d=o(e.skeletons),h=o(e.animations),_=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),h.length>0&&(i.animations=h),_.length>0&&(i.nodes=_)}return i.object=r,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}On.DEFAULT_UP=new ne(0,1,0);On.DEFAULT_MATRIX_AUTO_UPDATE=!0;On.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Zn=new ne,wi=new ne,vc=new ne,Ai=new ne,bs=new ne,Es=new ne,xh=new ne,xc=new ne,yc=new ne,Sc=new ne;class hi{constructor(e=new ne,t=new ne,i=new ne){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Zn.subVectors(e,t),r.cross(Zn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Zn.subVectors(r,t),wi.subVectors(i,t),vc.subVectors(e,t);const o=Zn.dot(Zn),a=Zn.dot(wi),l=Zn.dot(vc),c=wi.dot(wi),u=wi.dot(vc),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;const d=1/f,h=(c*l-a*u)*d,_=(o*u-a*l)*d;return s.set(1-h-_,_,h)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ai.x),l.addScaledVector(o,Ai.y),l.addScaledVector(a,Ai.z),l)}static isFrontFacing(e,t,i,r){return Zn.subVectors(i,t),wi.subVectors(e,t),Zn.cross(wi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Zn.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return hi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return hi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return hi.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return hi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return hi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;bs.subVectors(r,i),Es.subVectors(s,i),xc.subVectors(e,i);const l=bs.dot(xc),c=Es.dot(xc);if(l<=0&&c<=0)return t.copy(i);yc.subVectors(e,r);const u=bs.dot(yc),f=Es.dot(yc);if(u>=0&&f<=u)return t.copy(r);const d=l*f-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(bs,o);Sc.subVectors(e,s);const h=bs.dot(Sc),_=Es.dot(Sc);if(_>=0&&h<=_)return t.copy(s);const g=h*c-l*_;if(g<=0&&c>=0&&_<=0)return a=c/(c-_),t.copy(i).addScaledVector(Es,a);const m=u*_-h*f;if(m<=0&&f-u>=0&&h-_>=0)return xh.subVectors(s,r),a=(f-u)/(f-u+(h-_)),t.copy(r).addScaledVector(xh,a);const p=1/(m+g+d);return o=g*p,a=d*p,t.copy(i).addScaledVector(bs,o).addScaledVector(Es,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const lg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},Ta={h:0,s:0,l:0};function Mc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class qe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=li){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=ft.workingColorSpace){return this.r=e,this.g=t,this.b=i,ft.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=ft.workingColorSpace){if(e=Dy(e,1),t=gn(t,0,1),i=gn(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Mc(o,s,e+1/3),this.g=Mc(o,s,e),this.b=Mc(o,s,e-1/3)}return ft.toWorkingColorSpace(this,r),this}setStyle(e,t=li){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=li){const i=lg[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gs(e.r),this.g=Gs(e.g),this.b=Gs(e.b),this}copyLinearToSRGB(e){return this.r=cc(e.r),this.g=cc(e.g),this.b=cc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=li){return ft.fromWorkingColorSpace(Zt.copy(this),e),Math.round(gn(Zt.r*255,0,255))*65536+Math.round(gn(Zt.g*255,0,255))*256+Math.round(gn(Zt.b*255,0,255))}getHexString(e=li){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.fromWorkingColorSpace(Zt.copy(this),t);const i=Zt.r,r=Zt.g,s=Zt.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ft.workingColorSpace){return ft.fromWorkingColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e=li){ft.fromWorkingColorSpace(Zt.copy(this),e);const t=Zt.r,i=Zt.g,r=Zt.b;return e!==li?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Qi),this.setHSL(Qi.h+e,Qi.s+t,Qi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Qi),e.getHSL(Ta);const i=ac(Qi.h,Ta.h,t),r=ac(Qi.s,Ta.s,t),s=ac(Qi.l,Ta.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Zt=new qe;qe.NAMES=lg;let jy=0;class Gl extends ao{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jy++}),this.uuid=na(),this.name="",this.type="Material",this.blending=Vs,this.side=vr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lu,this.blendDst=cu,this.blendEquation=Xr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=ul,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ms,this.stencilZFail=ms,this.stencilZPass=ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Vs&&(i.blending=this.blending),this.side!==vr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==lu&&(i.blendSrc=this.blendSrc),this.blendDst!==cu&&(i.blendDst=this.blendDst),this.blendEquation!==Xr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ul&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ms&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ms&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ms&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}onBeforeRender(){console.warn("Material: onBeforeRender() has been removed.")}}class cg extends Gl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=Wm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ft=new ne,wa=new st;class vi{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=oh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ui,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return rg("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)wa.fromBufferAttribute(this,t),wa.applyMatrix3(e),this.setXY(t,wa.x,wa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=fo(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=pn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=fo(t,this.array)),t}setX(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=fo(t,this.array)),t}setY(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=fo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=fo(t,this.array)),t}setW(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=pn(t,this.array),i=pn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=pn(t,this.array),i=pn(i,this.array),r=pn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=pn(t,this.array),i=pn(i,this.array),r=pn(r,this.array),s=pn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==oh&&(e.usage=this.usage),e}}class ug extends vi{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class fg extends vi{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Jr extends vi{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Zy=0;const Vn=new kt,bc=new On,Ts=new ne,Rn=new ra,go=new ra,Vt=new ne;class ls extends ao{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zy++}),this.uuid=na(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ig(e)?fg:ug)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Qe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,t,i){return Vn.makeTranslation(e,t,i),this.applyMatrix4(Vn),this}scale(e,t,i){return Vn.makeScale(e,t,i),this.applyMatrix4(Vn),this}lookAt(e){return bc.lookAt(e),bc.updateMatrix(),this.applyMatrix4(bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(e){const t=[];for(let i=0,r=e.length;i<r;i++){const s=e[i];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Jr(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ra);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ne(-1/0,-1/0,-1/0),new ne(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Rn.setFromBufferAttribute(s),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zf);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ne,1/0);return}if(e){const i=this.boundingSphere.center;if(Rn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];go.setFromBufferAttribute(a),this.morphTargetsRelative?(Vt.addVectors(Rn.min,go.min),Rn.expandByPoint(Vt),Vt.addVectors(Rn.max,go.max),Rn.expandByPoint(Vt)):(Rn.expandByPoint(go.min),Rn.expandByPoint(go.max))}Rn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Vt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Vt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Vt.fromBufferAttribute(a,c),l&&(Ts.fromBufferAttribute(e,c),Vt.add(Ts)),r=Math.max(r,i.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new vi(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<i.count;I++)a[I]=new ne,l[I]=new ne;const c=new ne,u=new ne,f=new ne,d=new st,h=new st,_=new st,g=new ne,m=new ne;function p(I,S,b){c.fromBufferAttribute(i,I),u.fromBufferAttribute(i,S),f.fromBufferAttribute(i,b),d.fromBufferAttribute(s,I),h.fromBufferAttribute(s,S),_.fromBufferAttribute(s,b),u.sub(c),f.sub(c),h.sub(d),_.sub(d);const U=1/(h.x*_.y-_.x*h.y);isFinite(U)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(f,-h.y).multiplyScalar(U),m.copy(f).multiplyScalar(h.x).addScaledVector(u,-_.x).multiplyScalar(U),a[I].add(g),a[S].add(g),a[b].add(g),l[I].add(m),l[S].add(m),l[b].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let I=0,S=y.length;I<S;++I){const b=y[I],U=b.start,j=b.count;for(let V=U,Z=U+j;V<Z;V+=3)p(e.getX(V+0),e.getX(V+1),e.getX(V+2))}const x=new ne,T=new ne,C=new ne,M=new ne;function w(I){C.fromBufferAttribute(r,I),M.copy(C);const S=a[I];x.copy(S),x.sub(C.multiplyScalar(C.dot(S))).normalize(),T.crossVectors(M,S);const U=T.dot(l[I])<0?-1:1;o.setXYZW(I,x.x,x.y,x.z,U)}for(let I=0,S=y.length;I<S;++I){const b=y[I],U=b.start,j=b.count;for(let V=U,Z=U+j;V<Z;V+=3)w(e.getX(V+0)),w(e.getX(V+1)),w(e.getX(V+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new vi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,h=i.count;d<h;d++)i.setXYZ(d,0,0,0);const r=new ne,s=new ne,o=new ne,a=new ne,l=new ne,c=new ne,u=new ne,f=new ne;if(e)for(let d=0,h=e.count;d<h;d+=3){const _=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,_),s.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,h=t.count;d<h;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Vt.fromBufferAttribute(e,t),Vt.normalize(),e.setXYZ(t,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,f=a.normalized,d=new c.constructor(l.length*u);let h=0,_=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?h=l[g]*a.data.stride+a.offset:h=l[g]*u;for(let p=0;p<u;p++)d[_++]=c[h++]}return new vi(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ls,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){const d=c[u],h=e(d,i);l.push(h)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){const h=c[f];u.push(h.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],f=s[c];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const yh=new kt,Ir=new Gy,Aa=new zf,Sh=new ne,ws=new ne,As=new ne,Cs=new ne,Ec=new ne,Ca=new ne,Ra=new st,Pa=new st,La=new st,Mh=new ne,bh=new ne,Eh=new ne,Ia=new ne,Da=new ne;class Wn extends On{constructor(e=new ls,t=new cg){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Ca.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],f=s[l];u!==0&&(Ec.fromBufferAttribute(f,e),o?Ca.addScaledVector(Ec,u):Ca.addScaledVector(Ec.sub(t),u))}t.add(Ca)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Aa.copy(i.boundingSphere),Aa.applyMatrix4(s),Ir.copy(e.ray).recast(e.near),!(Aa.containsPoint(Ir.origin)===!1&&(Ir.intersectSphere(Aa,Sh)===null||Ir.origin.distanceToSquared(Sh)>(e.far-e.near)**2))&&(yh.copy(s).invert(),Ir.copy(e.ray).applyMatrix4(yh),!(i.boundingBox!==null&&Ir.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ir)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,d=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,g=d.length;_<g;_++){const m=d[_],p=o[m.materialIndex],y=Math.max(m.start,h.start),x=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let T=y,C=x;T<C;T+=3){const M=a.getX(T),w=a.getX(T+1),I=a.getX(T+2);r=Ua(this,p,e,i,c,u,f,M,w,I),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const _=Math.max(0,h.start),g=Math.min(a.count,h.start+h.count);for(let m=_,p=g;m<p;m+=3){const y=a.getX(m),x=a.getX(m+1),T=a.getX(m+2);r=Ua(this,o,e,i,c,u,f,y,x,T),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,g=d.length;_<g;_++){const m=d[_],p=o[m.materialIndex],y=Math.max(m.start,h.start),x=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let T=y,C=x;T<C;T+=3){const M=T,w=T+1,I=T+2;r=Ua(this,p,e,i,c,u,f,M,w,I),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const _=Math.max(0,h.start),g=Math.min(l.count,h.start+h.count);for(let m=_,p=g;m<p;m+=3){const y=m,x=m+1,T=m+2;r=Ua(this,o,e,i,c,u,f,y,x,T),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function Jy(n,e,t,i,r,s,o,a){let l;if(e.side===_n?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===vr,a),l===null)return null;Da.copy(a),Da.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Da);return c<t.near||c>t.far?null:{distance:c,point:Da.clone(),object:n}}function Ua(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,ws),n.getVertexPosition(l,As),n.getVertexPosition(c,Cs);const u=Jy(n,e,t,i,ws,As,Cs,Ia);if(u){r&&(Ra.fromBufferAttribute(r,a),Pa.fromBufferAttribute(r,l),La.fromBufferAttribute(r,c),u.uv=hi.getInterpolation(Ia,ws,As,Cs,Ra,Pa,La,new st)),s&&(Ra.fromBufferAttribute(s,a),Pa.fromBufferAttribute(s,l),La.fromBufferAttribute(s,c),u.uv1=hi.getInterpolation(Ia,ws,As,Cs,Ra,Pa,La,new st)),o&&(Mh.fromBufferAttribute(o,a),bh.fromBufferAttribute(o,l),Eh.fromBufferAttribute(o,c),u.normal=hi.getInterpolation(Ia,ws,As,Cs,Mh,bh,Eh,new ne),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new ne,materialIndex:0};hi.getNormal(ws,As,Cs,f.normal),u.face=f}return u}class sa extends ls{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],f=[];let d=0,h=0;_("z","y","x",-1,-1,i,t,e,o,s,0),_("z","y","x",1,-1,i,t,-e,o,s,1),_("x","z","y",1,1,e,i,t,r,o,2),_("x","z","y",1,-1,e,i,-t,r,o,3),_("x","y","z",1,-1,e,t,i,r,s,4),_("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Jr(c,3)),this.setAttribute("normal",new Jr(u,3)),this.setAttribute("uv",new Jr(f,2));function _(g,m,p,y,x,T,C,M,w,I,S){const b=T/w,U=C/I,j=T/2,V=C/2,Z=M/2,ie=w+1,$=I+1;let te=0,X=0;const pe=new ne;for(let _e=0;_e<$;_e++){const ve=_e*U-V;for(let Ie=0;Ie<ie;Ie++){const Ze=Ie*b-j;pe[g]=Ze*y,pe[m]=ve*x,pe[p]=Z,c.push(pe.x,pe.y,pe.z),pe[g]=0,pe[m]=0,pe[p]=M>0?1:-1,u.push(pe.x,pe.y,pe.z),f.push(Ie/w),f.push(1-_e/I),te+=1}}for(let _e=0;_e<I;_e++)for(let ve=0;ve<w;ve++){const Ie=d+ve+ie*_e,Ze=d+ve+ie*(_e+1),J=d+(ve+1)+ie*(_e+1),fe=d+(ve+1)+ie*_e;l.push(Ie,Ze,fe),l.push(Ze,J,fe),X+=6}a.addGroup(h,X,S),h+=X,d+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sa(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function eo(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function ln(n){const e={};for(let t=0;t<n.length;t++){const i=eo(n[t]);for(const r in i)e[r]=i[r]}return e}function Qy(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function dg(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}const eS={clone:eo,merge:ln};var tS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ii extends Gl{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tS,this.fragmentShader=nS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=eo(e.uniforms),this.uniformsGroups=Qy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class hg extends On{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new kt,this.projectionMatrix=new kt,this.projectionMatrixInverse=new kt,this.coordinateSystem=Ni}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const er=new ne,Th=new st,wh=new st;class In extends hg{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=zu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(oc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zu*2*Math.atan(Math.tan(oc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){er.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(er.x,er.y).multiplyScalar(-e/er.z),er.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(er.x,er.y).multiplyScalar(-e/er.z)}getViewSize(e,t){return this.getViewBounds(e,Th,wh),t.subVectors(wh,Th)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(oc*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Rs=-90,Ps=1;class iS extends On{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new In(Rs,Ps,e,t);r.layers=this.layers,this.add(r);const s=new In(Rs,Ps,e,t);s.layers=this.layers,this.add(s);const o=new In(Rs,Ps,e,t);o.layers=this.layers,this.add(o);const a=new In(Rs,Ps,e,t);a.layers=this.layers,this.add(a);const l=new In(Rs,Ps,e,t);l.layers=this.layers,this.add(l);const c=new In(Rs,Ps,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===Ni)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===pl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(f,d,h),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class pg extends hn{constructor(e,t,i,r,s,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:js,super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class rS extends xr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new pg(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ei}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new sa(5,5,5),s=new ii({name:"CubemapFromEquirect",uniforms:eo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:_n,blending:fr});s.uniforms.tEquirect.value=t;const o=new Wn(r,s),a=t.minFilter;return t.minFilter===Yr&&(t.minFilter=ei),new iS(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,r){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const Tc=new ne,sS=new ne,oS=new Qe;class Br{constructor(e=new ne(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Tc.subVectors(i,t).cross(sS.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Tc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||oS.getNormalMatrix(e),r=this.coplanarPoint(Tc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Dr=new zf,Na=new ne;class mg{constructor(e=new Br,t=new Br,i=new Br,r=new Br,s=new Br,o=new Br){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ni){const i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],u=r[5],f=r[6],d=r[7],h=r[8],_=r[9],g=r[10],m=r[11],p=r[12],y=r[13],x=r[14],T=r[15];if(i[0].setComponents(l-s,d-c,m-h,T-p).normalize(),i[1].setComponents(l+s,d+c,m+h,T+p).normalize(),i[2].setComponents(l+o,d+u,m+_,T+y).normalize(),i[3].setComponents(l-o,d-u,m-_,T-y).normalize(),i[4].setComponents(l-a,d-f,m-g,T-x).normalize(),t===Ni)i[5].setComponents(l+a,d+f,m+g,T+x).normalize();else if(t===pl)i[5].setComponents(a,f,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Dr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Dr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Dr)}intersectsSprite(e){return Dr.center.set(0,0,0),Dr.radius=.7071067811865476,Dr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Dr)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Na.x=r.normal.x>0?e.max.x:e.min.x,Na.y=r.normal.y>0?e.max.y:e.min.y,Na.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Na)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function gg(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function aS(n){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,f=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),a.onUploadCallback();let h;if(c instanceof Float32Array)h=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=n.SHORT;else if(c instanceof Uint32Array)h=n.UNSIGNED_INT;else if(c instanceof Int32Array)h=n.INT;else if(c instanceof Int8Array)h=n.BYTE;else if(c instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){const u=l.array,f=l._updateRange,d=l.updateRanges;if(n.bindBuffer(c,a),f.count===-1&&d.length===0&&n.bufferSubData(c,0,u),d.length!==0){for(let h=0,_=d.length;h<_;h++){const g=d[h];n.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}f.count!==-1&&(n.bufferSubData(c,f.offset*u.BYTES_PER_ELEMENT,u,f.offset,f.count),f.count=-1),l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}class cs extends ls{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,f=e/a,d=t/l,h=[],_=[],g=[],m=[];for(let p=0;p<u;p++){const y=p*d-o;for(let x=0;x<c;x++){const T=x*f-s;_.push(T,-y,0),g.push(0,0,1),m.push(x/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){const x=y+c*p,T=y+c*(p+1),C=y+1+c*(p+1),M=y+1+c*p;h.push(x,T,M),h.push(T,C,M)}this.setIndex(h),this.setAttribute("position",new Jr(_,3)),this.setAttribute("normal",new Jr(g,3)),this.setAttribute("uv",new Jr(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cs(e.width,e.height,e.widthSegments,e.heightSegments)}}var lS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cS=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,uS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pS=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,mS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gS=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,_S=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yS=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,SS=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,MS=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,bS=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,ES=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,TS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,AS=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,CS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,RS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,PS=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,LS=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,IS=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,DS=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,US=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,NS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,FS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,OS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kS="gl_FragColor = linearToOutputTexel( gl_FragColor );",BS=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,zS=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,VS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,HS=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,GS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,WS=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,XS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$S=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,YS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,KS=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,jS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ZS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,JS=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,QS=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,eM=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,tM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nM=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,iM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rM=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sM=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,oM=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,aM=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lM=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,cM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,uM=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fM=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dM=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hM=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,_M=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,SM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,MM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bM=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,EM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,TM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,wM=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,AM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,CM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,RM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,PM=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,LM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,IM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,DM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,UM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,NM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,FM=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,OM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,BM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,VM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,HM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,GM=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,WM=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,XM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,$M=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,qM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,YM=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,KM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jM=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,ZM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,JM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,QM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,eb=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,tb=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,nb=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ib=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,rb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,sb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,ob=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ab=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lb=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ub=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,db=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,pb=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,mb=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,gb=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,_b=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xb=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,yb=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Sb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Mb=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bb=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Eb=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tb=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,wb=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ab=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Cb=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Rb=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Pb=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lb=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Ib=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Db=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ub=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Nb=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Fb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ob=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,kb=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Bb=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,zb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Je={alphahash_fragment:lS,alphahash_pars_fragment:cS,alphamap_fragment:uS,alphamap_pars_fragment:fS,alphatest_fragment:dS,alphatest_pars_fragment:hS,aomap_fragment:pS,aomap_pars_fragment:mS,batching_pars_vertex:gS,batching_vertex:_S,begin_vertex:vS,beginnormal_vertex:xS,bsdfs:yS,iridescence_fragment:SS,bumpmap_pars_fragment:MS,clipping_planes_fragment:bS,clipping_planes_pars_fragment:ES,clipping_planes_pars_vertex:TS,clipping_planes_vertex:wS,color_fragment:AS,color_pars_fragment:CS,color_pars_vertex:RS,color_vertex:PS,common:LS,cube_uv_reflection_fragment:IS,defaultnormal_vertex:DS,displacementmap_pars_vertex:US,displacementmap_vertex:NS,emissivemap_fragment:FS,emissivemap_pars_fragment:OS,colorspace_fragment:kS,colorspace_pars_fragment:BS,envmap_fragment:zS,envmap_common_pars_fragment:VS,envmap_pars_fragment:HS,envmap_pars_vertex:GS,envmap_physical_pars_fragment:eM,envmap_vertex:WS,fog_vertex:XS,fog_pars_vertex:$S,fog_fragment:qS,fog_pars_fragment:YS,gradientmap_pars_fragment:KS,lightmap_pars_fragment:jS,lights_lambert_fragment:ZS,lights_lambert_pars_fragment:JS,lights_pars_begin:QS,lights_toon_fragment:tM,lights_toon_pars_fragment:nM,lights_phong_fragment:iM,lights_phong_pars_fragment:rM,lights_physical_fragment:sM,lights_physical_pars_fragment:oM,lights_fragment_begin:aM,lights_fragment_maps:lM,lights_fragment_end:cM,logdepthbuf_fragment:uM,logdepthbuf_pars_fragment:fM,logdepthbuf_pars_vertex:dM,logdepthbuf_vertex:hM,map_fragment:pM,map_pars_fragment:mM,map_particle_fragment:gM,map_particle_pars_fragment:_M,metalnessmap_fragment:vM,metalnessmap_pars_fragment:xM,morphinstance_vertex:yM,morphcolor_vertex:SM,morphnormal_vertex:MM,morphtarget_pars_vertex:bM,morphtarget_vertex:EM,normal_fragment_begin:TM,normal_fragment_maps:wM,normal_pars_fragment:AM,normal_pars_vertex:CM,normal_vertex:RM,normalmap_pars_fragment:PM,clearcoat_normal_fragment_begin:LM,clearcoat_normal_fragment_maps:IM,clearcoat_pars_fragment:DM,iridescence_pars_fragment:UM,opaque_fragment:NM,packing:FM,premultiplied_alpha_fragment:OM,project_vertex:kM,dithering_fragment:BM,dithering_pars_fragment:zM,roughnessmap_fragment:VM,roughnessmap_pars_fragment:HM,shadowmap_pars_fragment:GM,shadowmap_pars_vertex:WM,shadowmap_vertex:XM,shadowmask_pars_fragment:$M,skinbase_vertex:qM,skinning_pars_vertex:YM,skinning_vertex:KM,skinnormal_vertex:jM,specularmap_fragment:ZM,specularmap_pars_fragment:JM,tonemapping_fragment:QM,tonemapping_pars_fragment:eb,transmission_fragment:tb,transmission_pars_fragment:nb,uv_pars_fragment:ib,uv_pars_vertex:rb,uv_vertex:sb,worldpos_vertex:ob,background_vert:ab,background_frag:lb,backgroundCube_vert:cb,backgroundCube_frag:ub,cube_vert:fb,cube_frag:db,depth_vert:hb,depth_frag:pb,distanceRGBA_vert:mb,distanceRGBA_frag:gb,equirect_vert:_b,equirect_frag:vb,linedashed_vert:xb,linedashed_frag:yb,meshbasic_vert:Sb,meshbasic_frag:Mb,meshlambert_vert:bb,meshlambert_frag:Eb,meshmatcap_vert:Tb,meshmatcap_frag:wb,meshnormal_vert:Ab,meshnormal_frag:Cb,meshphong_vert:Rb,meshphong_frag:Pb,meshphysical_vert:Lb,meshphysical_frag:Ib,meshtoon_vert:Db,meshtoon_frag:Ub,points_vert:Nb,points_frag:Fb,shadow_vert:Ob,shadow_frag:kb,sprite_vert:Bb,sprite_frag:zb},Me={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},fi={basic:{uniforms:ln([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:ln([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new qe(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:ln([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:ln([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:ln([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new qe(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:ln([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:ln([Me.points,Me.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:ln([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:ln([Me.common,Me.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:ln([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:ln([Me.sprite,Me.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:ln([Me.common,Me.displacementmap,{referencePosition:{value:new ne},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:ln([Me.lights,Me.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};fi.physical={uniforms:ln([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};const Fa={r:0,b:0,g:0},Ur=new Bi,Vb=new kt;function Hb(n,e,t,i,r,s,o){const a=new qe(0);let l=s===!0?0:1,c,u,f=null,d=0,h=null;function _(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?t:e).get(x)),x}function g(y){let x=!1;const T=_(y);T===null?p(a,l):T&&T.isColor&&(p(T,1),x=!0);const C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(y,x){const T=_(x);T&&(T.isCubeTexture||T.mapping===Vl)?(u===void 0&&(u=new Wn(new sa(1,1,1),new ii({name:"BackgroundCubeMaterial",uniforms:eo(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,M,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Ur.copy(x.backgroundRotation),Ur.x*=-1,Ur.y*=-1,Ur.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ur.y*=-1,Ur.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Vb.makeRotationFromEuler(Ur)),u.material.toneMapped=ft.getTransfer(T.colorSpace)!==vt,(f!==T||d!==T.version||h!==n.toneMapping)&&(u.material.needsUpdate=!0,f=T,d=T.version,h=n.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new Wn(new cs(2,2),new ii({name:"BackgroundMaterial",uniforms:eo(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:vr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=ft.getTransfer(T.colorSpace)!==vt,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(f!==T||d!==T.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,f=T,d=T.version,h=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,x){y.getRGB(Fa,dg(n)),i.buffers.color.setClear(Fa.r,Fa.g,Fa.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:g,addToRenderList:m}}function Gb(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,o=!1;function a(b,U,j,V,Z){let ie=!1;const $=f(V,j,U);s!==$&&(s=$,c(s.object)),ie=h(b,V,j,Z),ie&&_(b,V,j,Z),Z!==null&&e.update(Z,n.ELEMENT_ARRAY_BUFFER),(ie||o)&&(o=!1,T(b,U,j,V),Z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function u(b){return n.deleteVertexArray(b)}function f(b,U,j){const V=j.wireframe===!0;let Z=i[b.id];Z===void 0&&(Z={},i[b.id]=Z);let ie=Z[U.id];ie===void 0&&(ie={},Z[U.id]=ie);let $=ie[V];return $===void 0&&($=d(l()),ie[V]=$),$}function d(b){const U=[],j=[],V=[];for(let Z=0;Z<t;Z++)U[Z]=0,j[Z]=0,V[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:j,attributeDivisors:V,object:b,attributes:{},index:null}}function h(b,U,j,V){const Z=s.attributes,ie=U.attributes;let $=0;const te=j.getAttributes();for(const X in te)if(te[X].location>=0){const _e=Z[X];let ve=ie[X];if(ve===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(ve=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(ve=b.instanceColor)),_e===void 0||_e.attribute!==ve||ve&&_e.data!==ve.data)return!0;$++}return s.attributesNum!==$||s.index!==V}function _(b,U,j,V){const Z={},ie=U.attributes;let $=0;const te=j.getAttributes();for(const X in te)if(te[X].location>=0){let _e=ie[X];_e===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(_e=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(_e=b.instanceColor));const ve={};ve.attribute=_e,_e&&_e.data&&(ve.data=_e.data),Z[X]=ve,$++}s.attributes=Z,s.attributesNum=$,s.index=V}function g(){const b=s.newAttributes;for(let U=0,j=b.length;U<j;U++)b[U]=0}function m(b){p(b,0)}function p(b,U){const j=s.newAttributes,V=s.enabledAttributes,Z=s.attributeDivisors;j[b]=1,V[b]===0&&(n.enableVertexAttribArray(b),V[b]=1),Z[b]!==U&&(n.vertexAttribDivisor(b,U),Z[b]=U)}function y(){const b=s.newAttributes,U=s.enabledAttributes;for(let j=0,V=U.length;j<V;j++)U[j]!==b[j]&&(n.disableVertexAttribArray(j),U[j]=0)}function x(b,U,j,V,Z,ie,$){$===!0?n.vertexAttribIPointer(b,U,j,Z,ie):n.vertexAttribPointer(b,U,j,V,Z,ie)}function T(b,U,j,V){g();const Z=V.attributes,ie=j.getAttributes(),$=U.defaultAttributeValues;for(const te in ie){const X=ie[te];if(X.location>=0){let pe=Z[te];if(pe===void 0&&(te==="instanceMatrix"&&b.instanceMatrix&&(pe=b.instanceMatrix),te==="instanceColor"&&b.instanceColor&&(pe=b.instanceColor)),pe!==void 0){const _e=pe.normalized,ve=pe.itemSize,Ie=e.get(pe);if(Ie===void 0)continue;const Ze=Ie.buffer,J=Ie.type,fe=Ie.bytesPerElement,be=J===n.INT||J===n.UNSIGNED_INT||pe.gpuType===Df;if(pe.isInterleavedBufferAttribute){const Se=pe.data,Be=Se.stride,Oe=pe.offset;if(Se.isInstancedInterleavedBuffer){for(let Xe=0;Xe<X.locationSize;Xe++)p(X.location+Xe,Se.meshPerAttribute);b.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let Xe=0;Xe<X.locationSize;Xe++)m(X.location+Xe);n.bindBuffer(n.ARRAY_BUFFER,Ze);for(let Xe=0;Xe<X.locationSize;Xe++)x(X.location+Xe,ve/X.locationSize,J,_e,Be*fe,(Oe+ve/X.locationSize*Xe)*fe,be)}else{if(pe.isInstancedBufferAttribute){for(let Se=0;Se<X.locationSize;Se++)p(X.location+Se,pe.meshPerAttribute);b.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Se=0;Se<X.locationSize;Se++)m(X.location+Se);n.bindBuffer(n.ARRAY_BUFFER,Ze);for(let Se=0;Se<X.locationSize;Se++)x(X.location+Se,ve/X.locationSize,J,_e,ve*fe,ve/X.locationSize*Se*fe,be)}}else if($!==void 0){const _e=$[te];if(_e!==void 0)switch(_e.length){case 2:n.vertexAttrib2fv(X.location,_e);break;case 3:n.vertexAttrib3fv(X.location,_e);break;case 4:n.vertexAttrib4fv(X.location,_e);break;default:n.vertexAttrib1fv(X.location,_e)}}}}y()}function C(){I();for(const b in i){const U=i[b];for(const j in U){const V=U[j];for(const Z in V)u(V[Z].object),delete V[Z];delete U[j]}delete i[b]}}function M(b){if(i[b.id]===void 0)return;const U=i[b.id];for(const j in U){const V=U[j];for(const Z in V)u(V[Z].object),delete V[Z];delete U[j]}delete i[b.id]}function w(b){for(const U in i){const j=i[U];if(j[b.id]===void 0)continue;const V=j[b.id];for(const Z in V)u(V[Z].object),delete V[Z];delete j[b.id]}}function I(){S(),o=!0,s!==r&&(s=r,c(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:I,resetDefaultState:S,dispose:C,releaseStatesOfGeometry:M,releaseStatesOfProgram:w,initAttributes:g,enableAttribute:m,disableUnusedAttributes:y}}function Wb(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,f){f!==0&&(n.drawArraysInstanced(i,c,u,f),t.update(u,i,f))}function a(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let h=0;for(let _=0;_<f;_++)h+=u[_];t.update(h,i,1)}function l(c,u,f,d){if(f===0)return;const h=e.get("WEBGL_multi_draw");if(h===null)for(let _=0;_<c.length;_++)o(c[_],u[_],d[_]);else{h.multiDrawArraysInstancedWEBGL(i,c,0,u,0,d,0,f);let _=0;for(let g=0;g<f;g++)_+=u[g];for(let g=0;g<d.length;g++)t.update(_,i,d[g])}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Xb(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const M=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(M){return!(M!==Nn&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){const w=M===ta&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==ki&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&M!==Ui&&!w)}function l(M){if(M==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=t.logarithmicDepthBuffer===!0,d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),h=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),p=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=h>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,maxTextures:d,maxVertexTextures:h,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:p,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:T,maxSamples:C}}function $b(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Br,a=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const h=f.length!==0||d||i!==0||r;return r=d,i=f.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,h){const _=f.clippingPlanes,g=f.clipIntersection,m=f.clipShadows,p=n.get(f);if(!r||_===null||_.length===0||s&&!m)s?u(null):c();else{const y=s?0:i,x=y*4;let T=p.clippingState||null;l.value=T,T=u(_,d,x,h);for(let C=0;C!==x;++C)T[C]=t[C];p.clippingState=T,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,d,h,_){const g=f!==null?f.length:0;let m=null;if(g!==0){if(m=l.value,_!==!0||m===null){const p=h+g*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,T=h;x!==g;++x,T+=4)o.copy(f[x]).applyMatrix4(y,a),o.normal.toArray(m,T),m[T+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function qb(n){let e=new WeakMap;function t(o,a){return a===uu?o.mapping=js:a===fu&&(o.mapping=Zs),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===uu||a===fu)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new rS(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class _g extends hg{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Us=4,Ah=[.125,.215,.35,.446,.526,.582],$r=20,wc=new _g,Ch=new qe;let Ac=null,Cc=0,Rc=0,Pc=!1;const zr=(1+Math.sqrt(5))/2,Ls=1/zr,Rh=[new ne(-zr,Ls,0),new ne(zr,Ls,0),new ne(-Ls,0,zr),new ne(Ls,0,zr),new ne(0,zr,-Ls),new ne(0,zr,Ls),new ne(-1,1,-1),new ne(1,1,-1),new ne(-1,1,1),new ne(1,1,1)];class Ph{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Ac=this._renderer.getRenderTarget(),Cc=this._renderer.getActiveCubeFace(),Rc=this._renderer.getActiveMipmapLevel(),Pc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ih(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ac,Cc,Rc),this._renderer.xr.enabled=Pc,e.scissorTest=!1,Oa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===js||e.mapping===Zs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ac=this._renderer.getRenderTarget(),Cc=this._renderer.getActiveCubeFace(),Rc=this._renderer.getActiveMipmapLevel(),Pc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ei,minFilter:ei,generateMipmaps:!1,type:ta,format:Nn,colorSpace:wr,depthBuffer:!1},r=Lh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lh(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Yb(s)),this._blurMaterial=Kb(s,e,t)}return r}_compileMaterial(e){const t=new Wn(this._lodPlanes[0],e);this._renderer.compile(t,wc)}_sceneToCubeUV(e,t,i,r){const a=new In(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Ch),u.toneMapping=dr,u.autoClear=!1;const h=new cg({name:"PMREM.Background",side:_n,depthWrite:!1,depthTest:!1}),_=new Wn(new sa,h);let g=!1;const m=e.background;m?m.isColor&&(h.color.copy(m),e.background=null,g=!0):(h.color.copy(Ch),g=!0);for(let p=0;p<6;p++){const y=p%3;y===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):y===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const x=this._cubeSize;Oa(r,y*x,p>2?x:0,x,x),u.setRenderTarget(r),g&&u.render(_,a),u.render(e,a)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=m}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===js||e.mapping===Zs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ih());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new Wn(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;Oa(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,wc)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Rh[(r-s-1)%Rh.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new Wn(this._lodPlanes[r],c),d=c.uniforms,h=this._sizeLods[i]-1,_=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*$r-1),g=s/_,m=isFinite(s)?1+Math.floor(u*g):$r;m>$r&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${$r}`);const p=[];let y=0;for(let w=0;w<$r;++w){const I=w/g,S=Math.exp(-I*I/2);p.push(S),w===0?y+=S:w<m&&(y+=2*S)}for(let w=0;w<p.length;w++)p[w]=p[w]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:x}=this;d.dTheta.value=_,d.mipInt.value=x-i;const T=this._sizeLods[r],C=3*T*(r>x-Us?r-x+Us:0),M=4*(this._cubeSize-T);Oa(t,C,M,3*T,2*T),l.setRenderTarget(t),l.render(f,wc)}}function Yb(n){const e=[],t=[],i=[];let r=n;const s=n-Us+1+Ah.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let l=1/a;o>n-Us?l=Ah[o-n+Us-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,f=1+c,d=[u,u,f,u,f,f,u,u,f,f,u,f],h=6,_=6,g=3,m=2,p=1,y=new Float32Array(g*_*h),x=new Float32Array(m*_*h),T=new Float32Array(p*_*h);for(let M=0;M<h;M++){const w=M%3*2/3-1,I=M>2?0:-1,S=[w,I,0,w+2/3,I,0,w+2/3,I+1,0,w,I,0,w+2/3,I+1,0,w,I+1,0];y.set(S,g*_*M),x.set(d,m*_*M);const b=[M,M,M,M,M,M];T.set(b,p*_*M)}const C=new ls;C.setAttribute("position",new vi(y,g)),C.setAttribute("uv",new vi(x,m)),C.setAttribute("faceIndex",new vi(T,p)),e.push(C),r>Us&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Lh(n,e,t){const i=new xr(n,e,t);return i.texture.mapping=Vl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Oa(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Kb(n,e,t){const i=new Float32Array($r),r=new ne(0,1,0);return new ii({name:"SphericalGaussianBlur",defines:{n:$r,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Vf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:fr,depthTest:!1,depthWrite:!1})}function Ih(){return new ii({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:fr,depthTest:!1,depthWrite:!1})}function Dh(){return new ii({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fr,depthTest:!1,depthWrite:!1})}function Vf(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function jb(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===uu||l===fu,u=l===js||l===Zs;if(c||u){let f=e.get(a);const d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Ph(n)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const h=a.image;return c&&h&&h.height>0||u&&h&&r(h)?(t===null&&(t=new Ph(n)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Zb(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&rg("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Jb(n,e,t,i){const r={},s=new WeakMap;function o(f){const d=f.target;d.index!==null&&e.remove(d.index);for(const _ in d.attributes)e.remove(d.attributes[_]);for(const _ in d.morphAttributes){const g=d.morphAttributes[_];for(let m=0,p=g.length;m<p;m++)e.remove(g[m])}d.removeEventListener("dispose",o),delete r[d.id];const h=s.get(d);h&&(e.remove(h),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function l(f){const d=f.attributes;for(const _ in d)e.update(d[_],n.ARRAY_BUFFER);const h=f.morphAttributes;for(const _ in h){const g=h[_];for(let m=0,p=g.length;m<p;m++)e.update(g[m],n.ARRAY_BUFFER)}}function c(f){const d=[],h=f.index,_=f.attributes.position;let g=0;if(h!==null){const y=h.array;g=h.version;for(let x=0,T=y.length;x<T;x+=3){const C=y[x+0],M=y[x+1],w=y[x+2];d.push(C,M,M,w,w,C)}}else if(_!==void 0){const y=_.array;g=_.version;for(let x=0,T=y.length/3-1;x<T;x+=3){const C=x+0,M=x+1,w=x+2;d.push(C,M,M,w,w,C)}}else return;const m=new(ig(d)?fg:ug)(d,1);m.version=g;const p=s.get(f);p&&e.remove(p),s.set(f,m)}function u(f){const d=s.get(f);if(d){const h=f.index;h!==null&&d.version<h.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function Qb(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,h){n.drawElements(i,h,s,d*o),t.update(h,i,1)}function c(d,h,_){_!==0&&(n.drawElementsInstanced(i,h,s,d*o,_),t.update(h,i,_))}function u(d,h,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,d,0,_);let m=0;for(let p=0;p<_;p++)m+=h[p];t.update(m,i,1)}function f(d,h,_,g){if(_===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,h[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(i,h,0,s,d,0,g,0,_);let p=0;for(let y=0;y<_;y++)p+=h[y];for(let y=0;y<g.length;y++)t.update(p,i,g[y])}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function e1(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function t1(n,e,t){const i=new WeakMap,r=new Gt;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let d=i.get(a);if(d===void 0||d.count!==f){let S=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();const h=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let x=0;h===!0&&(x=1),_===!0&&(x=2),g===!0&&(x=3);let T=a.attributes.position.count*x,C=1;T>e.maxTextureSize&&(C=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const M=new Float32Array(T*C*4*f),w=new og(M,T,C,f);w.type=Ui,w.needsUpdate=!0;const I=x*4;for(let b=0;b<f;b++){const U=m[b],j=p[b],V=y[b],Z=T*C*4*b;for(let ie=0;ie<U.count;ie++){const $=ie*I;h===!0&&(r.fromBufferAttribute(U,ie),M[Z+$+0]=r.x,M[Z+$+1]=r.y,M[Z+$+2]=r.z,M[Z+$+3]=0),_===!0&&(r.fromBufferAttribute(j,ie),M[Z+$+4]=r.x,M[Z+$+5]=r.y,M[Z+$+6]=r.z,M[Z+$+7]=0),g===!0&&(r.fromBufferAttribute(V,ie),M[Z+$+8]=r.x,M[Z+$+9]=r.y,M[Z+$+10]=r.z,M[Z+$+11]=V.itemSize===4?r.w:1)}}d={count:f,texture:w,size:new st(T,C)},i.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let h=0;for(let g=0;g<c.length;g++)h+=c[g];const _=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function n1(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return f}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}class vg extends hn{constructor(e,t,i,r,s,o,a,l,c,u=Hs){if(u!==Hs&&u!==Qs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Hs&&(i=ss),i===void 0&&u===Qs&&(i=Js),super(null,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:tn,this.minFilter=l!==void 0?l:tn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const xg=new hn,Uh=new vg(1,1),yg=new og,Sg=new Vy,Mg=new pg,Nh=[],Fh=[],Oh=new Float32Array(16),kh=new Float32Array(9),Bh=new Float32Array(4);function lo(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Nh[r];if(s===void 0&&(s=new Float32Array(r),Nh[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Bt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function zt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Wl(n,e){let t=Fh[e];t===void 0&&(t=new Int32Array(e),Fh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function i1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function r1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2fv(this.addr,e),zt(t,e)}}function s1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;n.uniform3fv(this.addr,e),zt(t,e)}}function o1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4fv(this.addr,e),zt(t,e)}}function a1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,i))return;Bh.set(i),n.uniformMatrix2fv(this.addr,!1,Bh),zt(t,i)}}function l1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,i))return;kh.set(i),n.uniformMatrix3fv(this.addr,!1,kh),zt(t,i)}}function c1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,i))return;Oh.set(i),n.uniformMatrix4fv(this.addr,!1,Oh),zt(t,i)}}function u1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function f1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2iv(this.addr,e),zt(t,e)}}function d1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;n.uniform3iv(this.addr,e),zt(t,e)}}function h1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4iv(this.addr,e),zt(t,e)}}function p1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function m1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2uiv(this.addr,e),zt(t,e)}}function g1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;n.uniform3uiv(this.addr,e),zt(t,e)}}function _1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4uiv(this.addr,e),zt(t,e)}}function v1(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Uh.compareFunction=ng,s=Uh):s=xg,t.setTexture2D(e||s,r)}function x1(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Sg,r)}function y1(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Mg,r)}function S1(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||yg,r)}function M1(n){switch(n){case 5126:return i1;case 35664:return r1;case 35665:return s1;case 35666:return o1;case 35674:return a1;case 35675:return l1;case 35676:return c1;case 5124:case 35670:return u1;case 35667:case 35671:return f1;case 35668:case 35672:return d1;case 35669:case 35673:return h1;case 5125:return p1;case 36294:return m1;case 36295:return g1;case 36296:return _1;case 35678:case 36198:case 36298:case 36306:case 35682:return v1;case 35679:case 36299:case 36307:return x1;case 35680:case 36300:case 36308:case 36293:return y1;case 36289:case 36303:case 36311:case 36292:return S1}}function b1(n,e){n.uniform1fv(this.addr,e)}function E1(n,e){const t=lo(e,this.size,2);n.uniform2fv(this.addr,t)}function T1(n,e){const t=lo(e,this.size,3);n.uniform3fv(this.addr,t)}function w1(n,e){const t=lo(e,this.size,4);n.uniform4fv(this.addr,t)}function A1(n,e){const t=lo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function C1(n,e){const t=lo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function R1(n,e){const t=lo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function P1(n,e){n.uniform1iv(this.addr,e)}function L1(n,e){n.uniform2iv(this.addr,e)}function I1(n,e){n.uniform3iv(this.addr,e)}function D1(n,e){n.uniform4iv(this.addr,e)}function U1(n,e){n.uniform1uiv(this.addr,e)}function N1(n,e){n.uniform2uiv(this.addr,e)}function F1(n,e){n.uniform3uiv(this.addr,e)}function O1(n,e){n.uniform4uiv(this.addr,e)}function k1(n,e,t){const i=this.cache,r=e.length,s=Wl(t,r);Bt(i,s)||(n.uniform1iv(this.addr,s),zt(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||xg,s[o])}function B1(n,e,t){const i=this.cache,r=e.length,s=Wl(t,r);Bt(i,s)||(n.uniform1iv(this.addr,s),zt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Sg,s[o])}function z1(n,e,t){const i=this.cache,r=e.length,s=Wl(t,r);Bt(i,s)||(n.uniform1iv(this.addr,s),zt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Mg,s[o])}function V1(n,e,t){const i=this.cache,r=e.length,s=Wl(t,r);Bt(i,s)||(n.uniform1iv(this.addr,s),zt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||yg,s[o])}function H1(n){switch(n){case 5126:return b1;case 35664:return E1;case 35665:return T1;case 35666:return w1;case 35674:return A1;case 35675:return C1;case 35676:return R1;case 5124:case 35670:return P1;case 35667:case 35671:return L1;case 35668:case 35672:return I1;case 35669:case 35673:return D1;case 5125:return U1;case 36294:return N1;case 36295:return F1;case 36296:return O1;case 35678:case 36198:case 36298:case 36306:case 35682:return k1;case 35679:case 36299:case 36307:return B1;case 35680:case 36300:case 36308:case 36293:return z1;case 36289:case 36303:case 36311:case 36292:return V1}}class G1{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=M1(t.type)}}class W1{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=H1(t.type)}}class X1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const Lc=/(\w+)(\])?(\[|\.)?/g;function zh(n,e){n.seq.push(e),n.map[e.id]=e}function $1(n,e,t){const i=n.name,r=i.length;for(Lc.lastIndex=0;;){const s=Lc.exec(i),o=Lc.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){zh(t,c===void 0?new G1(a,n,e):new W1(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new X1(a),zh(t,f)),t=f}}}class el{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);$1(s,o,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function Vh(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const q1=37297;let Y1=0;function K1(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function j1(n){const e=ft.getPrimaries(ft.workingColorSpace),t=ft.getPrimaries(n);let i;switch(e===t?i="":e===hl&&t===dl?i="LinearDisplayP3ToLinearSRGB":e===dl&&t===hl&&(i="LinearSRGBToLinearDisplayP3"),n){case wr:case Hl:return[i,"LinearTransferOETF"];case li:case Bf:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Hh(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+K1(n.getShaderSource(e),o)}else return r}function Z1(n,e){const t=j1(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function J1(n,e){let t;switch(e){case py:t="Linear";break;case my:t="Reinhard";break;case gy:t="OptimizedCineon";break;case _y:t="ACESFilmic";break;case xy:t="AgX";break;case yy:t="Neutral";break;case vy:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Q1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(So).join(`
`)}function eE(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function tE(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function So(n){return n!==""}function Gh(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Wh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const nE=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vu(n){return n.replace(nE,rE)}const iE=new Map;function rE(n,e){let t=Je[e];if(t===void 0){const i=iE.get(e);if(i!==void 0)t=Je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Vu(t)}const sE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xh(n){return n.replace(sE,oE)}function oE(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function $h(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function aE(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Gm?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===zx?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ri&&(e="SHADOWMAP_TYPE_VSM"),e}function lE(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case js:case Zs:e="ENVMAP_TYPE_CUBE";break;case Vl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function cE(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Zs:e="ENVMAP_MODE_REFRACTION";break}return e}function uE(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Wm:e="ENVMAP_BLENDING_MULTIPLY";break;case dy:e="ENVMAP_BLENDING_MIX";break;case hy:e="ENVMAP_BLENDING_ADD";break}return e}function fE(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function dE(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=aE(t),c=lE(t),u=cE(t),f=uE(t),d=fE(t),h=Q1(t),_=eE(s),g=r.createProgram();let m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(So).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(So).join(`
`),p.length>0&&(p+=`
`)):(m=[$h(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(So).join(`
`),p=[$h(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==dr?"#define TONE_MAPPING":"",t.toneMapping!==dr?Je.tonemapping_pars_fragment:"",t.toneMapping!==dr?J1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,Z1("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(So).join(`
`)),o=Vu(o),o=Gh(o,t),o=Wh(o,t),a=Vu(a),a=Gh(a,t),a=Wh(a,t),o=Xh(o),a=Xh(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===ah?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ah?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=y+m+o,T=y+p+a,C=Vh(r,r.VERTEX_SHADER,x),M=Vh(r,r.FRAGMENT_SHADER,T);r.attachShader(g,C),r.attachShader(g,M),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function w(U){if(n.debug.checkShaderErrors){const j=r.getProgramInfoLog(g).trim(),V=r.getShaderInfoLog(C).trim(),Z=r.getShaderInfoLog(M).trim();let ie=!0,$=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(ie=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,C,M);else{const te=Hh(r,C,"vertex"),X=Hh(r,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+j+`
`+te+`
`+X)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):(V===""||Z==="")&&($=!1);$&&(U.diagnostics={runnable:ie,programLog:j,vertexShader:{log:V,prefix:m},fragmentShader:{log:Z,prefix:p}})}r.deleteShader(C),r.deleteShader(M),I=new el(r,g),S=tE(r,g)}let I;this.getUniforms=function(){return I===void 0&&w(this),I};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(g,q1)),b},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Y1++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=C,this.fragmentShader=M,this}let hE=0;class pE{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new mE(e),t.set(e,i)),i}}class mE{constructor(e){this.id=hE++,this.code=e,this.usedTimes=0}}function gE(n,e,t,i,r,s,o){const a=new ag,l=new pE,c=new Set,u=[],f=r.logarithmicDepthBuffer,d=r.vertexTextures;let h=r.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,b,U,j,V){const Z=j.fog,ie=V.geometry,$=S.isMeshStandardMaterial?j.environment:null,te=(S.isMeshStandardMaterial?t:e).get(S.envMap||$),X=te&&te.mapping===Vl?te.image.height:null,pe=_[S.type];S.precision!==null&&(h=r.getMaxPrecision(S.precision),h!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",h,"instead."));const _e=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,ve=_e!==void 0?_e.length:0;let Ie=0;ie.morphAttributes.position!==void 0&&(Ie=1),ie.morphAttributes.normal!==void 0&&(Ie=2),ie.morphAttributes.color!==void 0&&(Ie=3);let Ze,J,fe,be;if(pe){const ae=fi[pe];Ze=ae.vertexShader,J=ae.fragmentShader}else Ze=S.vertexShader,J=S.fragmentShader,l.update(S),fe=l.getVertexShaderID(S),be=l.getFragmentShaderID(S);const Se=n.getRenderTarget(),Be=V.isInstancedMesh===!0,Oe=V.isBatchedMesh===!0,Xe=!!S.map,Ke=!!S.matcap,F=!!te,P=!!S.aoMap,D=!!S.lightMap,Y=!!S.bumpMap,K=!!S.normalMap,O=!!S.displacementMap,k=!!S.emissiveMap,N=!!S.metalnessMap,E=!!S.roughnessMap,v=S.anisotropy>0,R=S.clearcoat>0,z=S.dispersion>0,W=S.iridescence>0,G=S.sheen>0,re=S.transmission>0,se=v&&!!S.anisotropyMap,ce=R&&!!S.clearcoatMap,xe=R&&!!S.clearcoatNormalMap,oe=R&&!!S.clearcoatRoughnessMap,he=W&&!!S.iridescenceMap,Ve=W&&!!S.iridescenceThicknessMap,Pe=G&&!!S.sheenColorMap,Ee=G&&!!S.sheenRoughnessMap,ke=!!S.specularMap,De=!!S.specularColorMap,tt=!!S.specularIntensityMap,B=re&&!!S.transmissionMap,de=re&&!!S.thicknessMap,le=!!S.gradientMap,ue=!!S.alphaMap,ge=S.alphaTest>0,He=!!S.alphaHash,nt=!!S.extensions;let bt=dr;S.toneMapped&&(Se===null||Se.isXRRenderTarget===!0)&&(bt=n.toneMapping);const Ut={shaderID:pe,shaderType:S.type,shaderName:S.name,vertexShader:Ze,fragmentShader:J,defines:S.defines,customVertexShaderID:fe,customFragmentShaderID:be,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:h,batching:Oe,batchingColor:Oe&&V._colorsTexture!==null,instancing:Be,instancingColor:Be&&V.instanceColor!==null,instancingMorph:Be&&V.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Se===null?n.outputColorSpace:Se.isXRRenderTarget===!0?Se.texture.colorSpace:wr,alphaToCoverage:!!S.alphaToCoverage,map:Xe,matcap:Ke,envMap:F,envMapMode:F&&te.mapping,envMapCubeUVHeight:X,aoMap:P,lightMap:D,bumpMap:Y,normalMap:K,displacementMap:d&&O,emissiveMap:k,normalMapObjectSpace:K&&S.normalMapType===Ty,normalMapTangentSpace:K&&S.normalMapType===Ey,metalnessMap:N,roughnessMap:E,anisotropy:v,anisotropyMap:se,clearcoat:R,clearcoatMap:ce,clearcoatNormalMap:xe,clearcoatRoughnessMap:oe,dispersion:z,iridescence:W,iridescenceMap:he,iridescenceThicknessMap:Ve,sheen:G,sheenColorMap:Pe,sheenRoughnessMap:Ee,specularMap:ke,specularColorMap:De,specularIntensityMap:tt,transmission:re,transmissionMap:B,thicknessMap:de,gradientMap:le,opaque:S.transparent===!1&&S.blending===Vs&&S.alphaToCoverage===!1,alphaMap:ue,alphaTest:ge,alphaHash:He,combine:S.combine,mapUv:Xe&&g(S.map.channel),aoMapUv:P&&g(S.aoMap.channel),lightMapUv:D&&g(S.lightMap.channel),bumpMapUv:Y&&g(S.bumpMap.channel),normalMapUv:K&&g(S.normalMap.channel),displacementMapUv:O&&g(S.displacementMap.channel),emissiveMapUv:k&&g(S.emissiveMap.channel),metalnessMapUv:N&&g(S.metalnessMap.channel),roughnessMapUv:E&&g(S.roughnessMap.channel),anisotropyMapUv:se&&g(S.anisotropyMap.channel),clearcoatMapUv:ce&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:xe&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:he&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ve&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&g(S.sheenRoughnessMap.channel),specularMapUv:ke&&g(S.specularMap.channel),specularColorMapUv:De&&g(S.specularColorMap.channel),specularIntensityMapUv:tt&&g(S.specularIntensityMap.channel),transmissionMapUv:B&&g(S.transmissionMap.channel),thicknessMapUv:de&&g(S.thicknessMap.channel),alphaMapUv:ue&&g(S.alphaMap.channel),vertexTangents:!!ie.attributes.tangent&&(K||v),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!ie.attributes.uv&&(Xe||ue),fog:!!Z,useFog:S.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:V.isSkinnedMesh===!0,morphTargets:ie.morphAttributes.position!==void 0,morphNormals:ie.morphAttributes.normal!==void 0,morphColors:ie.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:Ie,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:bt,decodeVideoTexture:Xe&&S.map.isVideoTexture===!0&&ft.getTransfer(S.map.colorSpace)===vt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Di,flipSided:S.side===_n,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:nt&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&S.extensions.multiDraw===!0||Oe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ut.vertexUv1s=c.has(1),Ut.vertexUv2s=c.has(2),Ut.vertexUv3s=c.has(3),c.clear(),Ut}function p(S){const b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(const U in S.defines)b.push(U),b.push(S.defines[U]);return S.isRawShaderMaterial===!1&&(y(b,S),x(b,S),b.push(n.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function y(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function x(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.skinning&&a.enable(4),b.morphTargets&&a.enable(5),b.morphNormals&&a.enable(6),b.morphColors&&a.enable(7),b.premultipliedAlpha&&a.enable(8),b.shadowMapEnabled&&a.enable(9),b.doubleSided&&a.enable(10),b.flipSided&&a.enable(11),b.useDepthPacking&&a.enable(12),b.dithering&&a.enable(13),b.transmission&&a.enable(14),b.sheen&&a.enable(15),b.opaque&&a.enable(16),b.pointsUvs&&a.enable(17),b.decodeVideoTexture&&a.enable(18),b.alphaToCoverage&&a.enable(19),S.push(a.mask)}function T(S){const b=_[S.type];let U;if(b){const j=fi[b];U=eS.clone(j.uniforms)}else U=S.uniforms;return U}function C(S,b){let U;for(let j=0,V=u.length;j<V;j++){const Z=u[j];if(Z.cacheKey===b){U=Z,++U.usedTimes;break}}return U===void 0&&(U=new dE(n,b,S,s),u.push(U)),U}function M(S){if(--S.usedTimes===0){const b=u.indexOf(S);u[b]=u[u.length-1],u.pop(),S.destroy()}}function w(S){l.remove(S)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:T,acquireProgram:C,releaseProgram:M,releaseShaderCache:w,programs:u,dispose:I}}function _E(){let n=new WeakMap;function e(s){let o=n.get(s);return o===void 0&&(o={},n.set(s,o)),o}function t(s){n.delete(s)}function i(s,o,a){n.get(s)[o]=a}function r(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:r}}function vE(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function qh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Yh(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f,d,h,_,g,m){let p=n[e];return p===void 0?(p={id:f.id,object:f,geometry:d,material:h,groupOrder:_,renderOrder:f.renderOrder,z:g,group:m},n[e]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=h,p.groupOrder=_,p.renderOrder=f.renderOrder,p.z=g,p.group=m),e++,p}function a(f,d,h,_,g,m){const p=o(f,d,h,_,g,m);h.transmission>0?i.push(p):h.transparent===!0?r.push(p):t.push(p)}function l(f,d,h,_,g,m){const p=o(f,d,h,_,g,m);h.transmission>0?i.unshift(p):h.transparent===!0?r.unshift(p):t.unshift(p)}function c(f,d){t.length>1&&t.sort(f||vE),i.length>1&&i.sort(d||qh),r.length>1&&r.sort(d||qh)}function u(){for(let f=e,d=n.length;f<d;f++){const h=n[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function xE(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new Yh,n.set(i,[o])):r>=s.length?(o=new Yh,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function yE(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new ne,color:new qe};break;case"SpotLight":t={position:new ne,direction:new ne,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ne,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ne,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new ne,halfWidth:new ne,halfHeight:new ne};break}return n[e.id]=t,t}}}function SE(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let ME=0;function bE(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function EE(n){const e=new yE,t=SE(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new ne);const r=new ne,s=new kt,o=new kt;function a(c){let u=0,f=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let h=0,_=0,g=0,m=0,p=0,y=0,x=0,T=0,C=0,M=0,w=0;c.sort(bE);for(let S=0,b=c.length;S<b;S++){const U=c[S],j=U.color,V=U.intensity,Z=U.distance,ie=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)u+=j.r*V,f+=j.g*V,d+=j.b*V;else if(U.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(U.sh.coefficients[$],V);w++}else if(U.isDirectionalLight){const $=e.get(U);if($.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const te=U.shadow,X=t.get(U);X.shadowIntensity=te.intensity,X.shadowBias=te.bias,X.shadowNormalBias=te.normalBias,X.shadowRadius=te.radius,X.shadowMapSize=te.mapSize,i.directionalShadow[h]=X,i.directionalShadowMap[h]=ie,i.directionalShadowMatrix[h]=U.shadow.matrix,y++}i.directional[h]=$,h++}else if(U.isSpotLight){const $=e.get(U);$.position.setFromMatrixPosition(U.matrixWorld),$.color.copy(j).multiplyScalar(V),$.distance=Z,$.coneCos=Math.cos(U.angle),$.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),$.decay=U.decay,i.spot[g]=$;const te=U.shadow;if(U.map&&(i.spotLightMap[C]=U.map,C++,te.updateMatrices(U),U.castShadow&&M++),i.spotLightMatrix[g]=te.matrix,U.castShadow){const X=t.get(U);X.shadowIntensity=te.intensity,X.shadowBias=te.bias,X.shadowNormalBias=te.normalBias,X.shadowRadius=te.radius,X.shadowMapSize=te.mapSize,i.spotShadow[g]=X,i.spotShadowMap[g]=ie,T++}g++}else if(U.isRectAreaLight){const $=e.get(U);$.color.copy(j).multiplyScalar(V),$.halfWidth.set(U.width*.5,0,0),$.halfHeight.set(0,U.height*.5,0),i.rectArea[m]=$,m++}else if(U.isPointLight){const $=e.get(U);if($.color.copy(U.color).multiplyScalar(U.intensity),$.distance=U.distance,$.decay=U.decay,U.castShadow){const te=U.shadow,X=t.get(U);X.shadowIntensity=te.intensity,X.shadowBias=te.bias,X.shadowNormalBias=te.normalBias,X.shadowRadius=te.radius,X.shadowMapSize=te.mapSize,X.shadowCameraNear=te.camera.near,X.shadowCameraFar=te.camera.far,i.pointShadow[_]=X,i.pointShadowMap[_]=ie,i.pointShadowMatrix[_]=U.shadow.matrix,x++}i.point[_]=$,_++}else if(U.isHemisphereLight){const $=e.get(U);$.skyColor.copy(U.color).multiplyScalar(V),$.groundColor.copy(U.groundColor).multiplyScalar(V),i.hemi[p]=$,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Me.LTC_FLOAT_1,i.rectAreaLTC2=Me.LTC_FLOAT_2):(i.rectAreaLTC1=Me.LTC_HALF_1,i.rectAreaLTC2=Me.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;const I=i.hash;(I.directionalLength!==h||I.pointLength!==_||I.spotLength!==g||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==y||I.numPointShadows!==x||I.numSpotShadows!==T||I.numSpotMaps!==C||I.numLightProbes!==w)&&(i.directional.length=h,i.spot.length=g,i.rectArea.length=m,i.point.length=_,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=T+C-M,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=w,I.directionalLength=h,I.pointLength=_,I.spotLength=g,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=y,I.numPointShadows=x,I.numSpotShadows=T,I.numSpotMaps=C,I.numLightProbes=w,i.version=ME++)}function l(c,u){let f=0,d=0,h=0,_=0,g=0;const m=u.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){const x=c[p];if(x.isDirectionalLight){const T=i.directional[f];T.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(m),f++}else if(x.isSpotLight){const T=i.spot[h];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(m),h++}else if(x.isRectAreaLight){const T=i.rectArea[_];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(m),o.identity(),s.copy(x.matrixWorld),s.premultiply(m),o.extractRotation(s),T.halfWidth.set(x.width*.5,0,0),T.halfHeight.set(0,x.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),_++}else if(x.isPointLight){const T=i.point[d];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){const T=i.hemi[g];T.direction.setFromMatrixPosition(x.matrixWorld),T.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:i}}function Kh(n){const e=new EE(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function TE(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Kh(n),e.set(r,[a])):s>=o.length?(a=new Kh(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}class wE extends Gl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=My,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class AE extends Gl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const CE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,RE=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function PE(n,e,t){let i=new mg;const r=new st,s=new st,o=new Gt,a=new wE({depthPacking:by}),l=new AE,c={},u=t.maxTextureSize,f={[vr]:_n,[_n]:vr,[Di]:Di},d=new ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:CE,fragmentShader:RE}),h=d.clone();h.defines.HORIZONTAL_PASS=1;const _=new ls;_.setAttribute("position",new vi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Wn(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gm;let p=this.type;this.render=function(M,w,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;const S=n.getRenderTarget(),b=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),j=n.state;j.setBlending(fr),j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);const V=p!==Ri&&this.type===Ri,Z=p===Ri&&this.type!==Ri;for(let ie=0,$=M.length;ie<$;ie++){const te=M[ie],X=te.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;r.copy(X.mapSize);const pe=X.getFrameExtents();if(r.multiply(pe),s.copy(X.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/pe.x),r.x=s.x*pe.x,X.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/pe.y),r.y=s.y*pe.y,X.mapSize.y=s.y)),X.map===null||V===!0||Z===!0){const ve=this.type!==Ri?{minFilter:tn,magFilter:tn}:{};X.map!==null&&X.map.dispose(),X.map=new xr(r.x,r.y,ve),X.map.texture.name=te.name+".shadowMap",X.camera.updateProjectionMatrix()}n.setRenderTarget(X.map),n.clear();const _e=X.getViewportCount();for(let ve=0;ve<_e;ve++){const Ie=X.getViewport(ve);o.set(s.x*Ie.x,s.y*Ie.y,s.x*Ie.z,s.y*Ie.w),j.viewport(o),X.updateMatrices(te,ve),i=X.getFrustum(),T(w,I,X.camera,te,this.type)}X.isPointLightShadow!==!0&&this.type===Ri&&y(X,I),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(S,b,U)};function y(M,w){const I=e.update(g);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,h.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new xr(r.x,r.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(w,null,I,d,g,null),h.uniforms.shadow_pass.value=M.mapPass.texture,h.uniforms.resolution.value=M.mapSize,h.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(w,null,I,h,g,null)}function x(M,w,I,S){let b=null;const U=I.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(U!==void 0)b=U;else if(b=I.isPointLight===!0?l:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const j=b.uuid,V=w.uuid;let Z=c[j];Z===void 0&&(Z={},c[j]=Z);let ie=Z[V];ie===void 0&&(ie=b.clone(),Z[V]=ie,w.addEventListener("dispose",C)),b=ie}if(b.visible=w.visible,b.wireframe=w.wireframe,S===Ri?b.side=w.shadowSide!==null?w.shadowSide:w.side:b.side=w.shadowSide!==null?w.shadowSide:f[w.side],b.alphaMap=w.alphaMap,b.alphaTest=w.alphaTest,b.map=w.map,b.clipShadows=w.clipShadows,b.clippingPlanes=w.clippingPlanes,b.clipIntersection=w.clipIntersection,b.displacementMap=w.displacementMap,b.displacementScale=w.displacementScale,b.displacementBias=w.displacementBias,b.wireframeLinewidth=w.wireframeLinewidth,b.linewidth=w.linewidth,I.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const j=n.properties.get(b);j.light=I}return b}function T(M,w,I,S,b){if(M.visible===!1)return;if(M.layers.test(w.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&b===Ri)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,M.matrixWorld);const V=e.update(M),Z=M.material;if(Array.isArray(Z)){const ie=V.groups;for(let $=0,te=ie.length;$<te;$++){const X=ie[$],pe=Z[X.materialIndex];if(pe&&pe.visible){const _e=x(M,pe,S,b);M.onBeforeShadow(n,M,w,I,V,_e,X),n.renderBufferDirect(I,null,V,_e,M,X),M.onAfterShadow(n,M,w,I,V,_e,X)}}}else if(Z.visible){const ie=x(M,Z,S,b);M.onBeforeShadow(n,M,w,I,V,ie,null),n.renderBufferDirect(I,null,V,ie,M,null),M.onAfterShadow(n,M,w,I,V,ie,null)}}const j=M.children;for(let V=0,Z=j.length;V<Z;V++)T(j[V],w,I,S,b)}function C(M){M.target.removeEventListener("dispose",C);for(const I in c){const S=c[I],b=M.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}function LE(n){function e(){let B=!1;const de=new Gt;let le=null;const ue=new Gt(0,0,0,0);return{setMask:function(ge){le!==ge&&!B&&(n.colorMask(ge,ge,ge,ge),le=ge)},setLocked:function(ge){B=ge},setClear:function(ge,He,nt,bt,Ut){Ut===!0&&(ge*=bt,He*=bt,nt*=bt),de.set(ge,He,nt,bt),ue.equals(de)===!1&&(n.clearColor(ge,He,nt,bt),ue.copy(de))},reset:function(){B=!1,le=null,ue.set(-1,0,0,0)}}}function t(){let B=!1,de=null,le=null,ue=null;return{setTest:function(ge){ge?be(n.DEPTH_TEST):Se(n.DEPTH_TEST)},setMask:function(ge){de!==ge&&!B&&(n.depthMask(ge),de=ge)},setFunc:function(ge){if(le!==ge){switch(ge){case sy:n.depthFunc(n.NEVER);break;case oy:n.depthFunc(n.ALWAYS);break;case ay:n.depthFunc(n.LESS);break;case ul:n.depthFunc(n.LEQUAL);break;case ly:n.depthFunc(n.EQUAL);break;case cy:n.depthFunc(n.GEQUAL);break;case uy:n.depthFunc(n.GREATER);break;case fy:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}le=ge}},setLocked:function(ge){B=ge},setClear:function(ge){ue!==ge&&(n.clearDepth(ge),ue=ge)},reset:function(){B=!1,de=null,le=null,ue=null}}}function i(){let B=!1,de=null,le=null,ue=null,ge=null,He=null,nt=null,bt=null,Ut=null;return{setTest:function(ae){B||(ae?be(n.STENCIL_TEST):Se(n.STENCIL_TEST))},setMask:function(ae){de!==ae&&!B&&(n.stencilMask(ae),de=ae)},setFunc:function(ae,we,Ce){(le!==ae||ue!==we||ge!==Ce)&&(n.stencilFunc(ae,we,Ce),le=ae,ue=we,ge=Ce)},setOp:function(ae,we,Ce){(He!==ae||nt!==we||bt!==Ce)&&(n.stencilOp(ae,we,Ce),He=ae,nt=we,bt=Ce)},setLocked:function(ae){B=ae},setClear:function(ae){Ut!==ae&&(n.clearStencil(ae),Ut=ae)},reset:function(){B=!1,de=null,le=null,ue=null,ge=null,He=null,nt=null,bt=null,Ut=null}}}const r=new e,s=new t,o=new i,a=new WeakMap,l=new WeakMap;let c={},u={},f=new WeakMap,d=[],h=null,_=!1,g=null,m=null,p=null,y=null,x=null,T=null,C=null,M=new qe(0,0,0),w=0,I=!1,S=null,b=null,U=null,j=null,V=null;const Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ie=!1,$=0;const te=n.getParameter(n.VERSION);te.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(te)[1]),ie=$>=1):te.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),ie=$>=2);let X=null,pe={};const _e=n.getParameter(n.SCISSOR_BOX),ve=n.getParameter(n.VIEWPORT),Ie=new Gt().fromArray(_e),Ze=new Gt().fromArray(ve);function J(B,de,le,ue){const ge=new Uint8Array(4),He=n.createTexture();n.bindTexture(B,He),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let nt=0;nt<le;nt++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(de,0,n.RGBA,1,1,ue,0,n.RGBA,n.UNSIGNED_BYTE,ge):n.texImage2D(de+nt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ge);return He}const fe={};fe[n.TEXTURE_2D]=J(n.TEXTURE_2D,n.TEXTURE_2D,1),fe[n.TEXTURE_CUBE_MAP]=J(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[n.TEXTURE_2D_ARRAY]=J(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),fe[n.TEXTURE_3D]=J(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),o.setClear(0),be(n.DEPTH_TEST),s.setFunc(ul),Y(!1),K(nh),be(n.CULL_FACE),P(fr);function be(B){c[B]!==!0&&(n.enable(B),c[B]=!0)}function Se(B){c[B]!==!1&&(n.disable(B),c[B]=!1)}function Be(B,de){return u[B]!==de?(n.bindFramebuffer(B,de),u[B]=de,B===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=de),B===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=de),!0):!1}function Oe(B,de){let le=d,ue=!1;if(B){le=f.get(de),le===void 0&&(le=[],f.set(de,le));const ge=B.textures;if(le.length!==ge.length||le[0]!==n.COLOR_ATTACHMENT0){for(let He=0,nt=ge.length;He<nt;He++)le[He]=n.COLOR_ATTACHMENT0+He;le.length=ge.length,ue=!0}}else le[0]!==n.BACK&&(le[0]=n.BACK,ue=!0);ue&&n.drawBuffers(le)}function Xe(B){return h!==B?(n.useProgram(B),h=B,!0):!1}const Ke={[Xr]:n.FUNC_ADD,[Hx]:n.FUNC_SUBTRACT,[Gx]:n.FUNC_REVERSE_SUBTRACT};Ke[Wx]=n.MIN,Ke[Xx]=n.MAX;const F={[$x]:n.ZERO,[qx]:n.ONE,[Yx]:n.SRC_COLOR,[lu]:n.SRC_ALPHA,[ey]:n.SRC_ALPHA_SATURATE,[Jx]:n.DST_COLOR,[jx]:n.DST_ALPHA,[Kx]:n.ONE_MINUS_SRC_COLOR,[cu]:n.ONE_MINUS_SRC_ALPHA,[Qx]:n.ONE_MINUS_DST_COLOR,[Zx]:n.ONE_MINUS_DST_ALPHA,[ty]:n.CONSTANT_COLOR,[ny]:n.ONE_MINUS_CONSTANT_COLOR,[iy]:n.CONSTANT_ALPHA,[ry]:n.ONE_MINUS_CONSTANT_ALPHA};function P(B,de,le,ue,ge,He,nt,bt,Ut,ae){if(B===fr){_===!0&&(Se(n.BLEND),_=!1);return}if(_===!1&&(be(n.BLEND),_=!0),B!==Vx){if(B!==g||ae!==I){if((m!==Xr||x!==Xr)&&(n.blendEquation(n.FUNC_ADD),m=Xr,x=Xr),ae)switch(B){case Vs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case au:n.blendFunc(n.ONE,n.ONE);break;case ih:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case rh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Vs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case au:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case ih:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case rh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}p=null,y=null,T=null,C=null,M.set(0,0,0),w=0,g=B,I=ae}return}ge=ge||de,He=He||le,nt=nt||ue,(de!==m||ge!==x)&&(n.blendEquationSeparate(Ke[de],Ke[ge]),m=de,x=ge),(le!==p||ue!==y||He!==T||nt!==C)&&(n.blendFuncSeparate(F[le],F[ue],F[He],F[nt]),p=le,y=ue,T=He,C=nt),(bt.equals(M)===!1||Ut!==w)&&(n.blendColor(bt.r,bt.g,bt.b,Ut),M.copy(bt),w=Ut),g=B,I=!1}function D(B,de){B.side===Di?Se(n.CULL_FACE):be(n.CULL_FACE);let le=B.side===_n;de&&(le=!le),Y(le),B.blending===Vs&&B.transparent===!1?P(fr):P(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),s.setFunc(B.depthFunc),s.setTest(B.depthTest),s.setMask(B.depthWrite),r.setMask(B.colorWrite);const ue=B.stencilWrite;o.setTest(ue),ue&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),k(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?be(n.SAMPLE_ALPHA_TO_COVERAGE):Se(n.SAMPLE_ALPHA_TO_COVERAGE)}function Y(B){S!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),S=B)}function K(B){B!==kx?(be(n.CULL_FACE),B!==b&&(B===nh?n.cullFace(n.BACK):B===Bx?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Se(n.CULL_FACE),b=B}function O(B){B!==U&&(ie&&n.lineWidth(B),U=B)}function k(B,de,le){B?(be(n.POLYGON_OFFSET_FILL),(j!==de||V!==le)&&(n.polygonOffset(de,le),j=de,V=le)):Se(n.POLYGON_OFFSET_FILL)}function N(B){B?be(n.SCISSOR_TEST):Se(n.SCISSOR_TEST)}function E(B){B===void 0&&(B=n.TEXTURE0+Z-1),X!==B&&(n.activeTexture(B),X=B)}function v(B,de,le){le===void 0&&(X===null?le=n.TEXTURE0+Z-1:le=X);let ue=pe[le];ue===void 0&&(ue={type:void 0,texture:void 0},pe[le]=ue),(ue.type!==B||ue.texture!==de)&&(X!==le&&(n.activeTexture(le),X=le),n.bindTexture(B,de||fe[B]),ue.type=B,ue.texture=de)}function R(){const B=pe[X];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function z(){try{n.compressedTexImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function W(){try{n.compressedTexImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function G(){try{n.texSubImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function re(){try{n.texSubImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function se(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ce(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function xe(){try{n.texStorage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function oe(){try{n.texStorage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function he(){try{n.texImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ve(){try{n.texImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Pe(B){Ie.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),Ie.copy(B))}function Ee(B){Ze.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),Ze.copy(B))}function ke(B,de){let le=l.get(de);le===void 0&&(le=new WeakMap,l.set(de,le));let ue=le.get(B);ue===void 0&&(ue=n.getUniformBlockIndex(de,B.name),le.set(B,ue))}function De(B,de){const ue=l.get(de).get(B);a.get(de)!==ue&&(n.uniformBlockBinding(de,ue,B.__bindingPointIndex),a.set(de,ue))}function tt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},X=null,pe={},u={},f=new WeakMap,d=[],h=null,_=!1,g=null,m=null,p=null,y=null,x=null,T=null,C=null,M=new qe(0,0,0),w=0,I=!1,S=null,b=null,U=null,j=null,V=null,Ie.set(0,0,n.canvas.width,n.canvas.height),Ze.set(0,0,n.canvas.width,n.canvas.height),r.reset(),s.reset(),o.reset()}return{buffers:{color:r,depth:s,stencil:o},enable:be,disable:Se,bindFramebuffer:Be,drawBuffers:Oe,useProgram:Xe,setBlending:P,setMaterial:D,setFlipSided:Y,setCullFace:K,setLineWidth:O,setPolygonOffset:k,setScissorTest:N,activeTexture:E,bindTexture:v,unbindTexture:R,compressedTexImage2D:z,compressedTexImage3D:W,texImage2D:he,texImage3D:Ve,updateUBOMapping:ke,uniformBlockBinding:De,texStorage2D:xe,texStorage3D:oe,texSubImage2D:G,texSubImage3D:re,compressedTexSubImage2D:se,compressedTexSubImage3D:ce,scissor:Pe,viewport:Ee,reset:tt}}function jh(n,e,t,i){const r=IE(i);switch(t){case Km:return n*e;case Zm:return n*e;case Jm:return n*e*2;case Qm:return n*e/r.components*r.byteLength;case Ff:return n*e/r.components*r.byteLength;case eg:return n*e*2/r.components*r.byteLength;case Of:return n*e*2/r.components*r.byteLength;case jm:return n*e*3/r.components*r.byteLength;case Nn:return n*e*4/r.components*r.byteLength;case kf:return n*e*4/r.components*r.byteLength;case Ka:case ja:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Za:case Ja:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case mu:case _u:return Math.max(n,16)*Math.max(e,8)/4;case pu:case gu:return Math.max(n,8)*Math.max(e,8)/2;case vu:case xu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case yu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Su:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Mu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case bu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Eu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Tu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case wu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Au:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Cu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ru:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Pu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Lu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Iu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Du:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Uu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Qa:case Nu:case Fu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case tg:case Ou:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ku:case Bu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function IE(n){switch(n){case ki:case $m:return{byteLength:1,components:1};case Vo:case qm:case ta:return{byteLength:2,components:1};case Uf:case Nf:return{byteLength:2,components:4};case ss:case Df:case Ui:return{byteLength:4,components:1};case Ym:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function DE(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new st,u=new WeakMap;let f;const d=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(E,v){return h?new OffscreenCanvas(E,v):ml("canvas")}function g(E,v,R){let z=1;const W=N(E);if((W.width>R||W.height>R)&&(z=R/Math.max(W.width,W.height)),z<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const G=Math.floor(z*W.width),re=Math.floor(z*W.height);f===void 0&&(f=_(G,re));const se=v?_(G,re):f;return se.width=G,se.height=re,se.getContext("2d").drawImage(E,0,0,G,re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+W.width+"x"+W.height+") to ("+G+"x"+re+")."),se}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+W.width+"x"+W.height+")."),E;return E}function m(E){return E.generateMipmaps&&E.minFilter!==tn&&E.minFilter!==ei}function p(E){n.generateMipmap(E)}function y(E,v,R,z,W=!1){if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let G=v;if(v===n.RED&&(R===n.FLOAT&&(G=n.R32F),R===n.HALF_FLOAT&&(G=n.R16F),R===n.UNSIGNED_BYTE&&(G=n.R8)),v===n.RED_INTEGER&&(R===n.UNSIGNED_BYTE&&(G=n.R8UI),R===n.UNSIGNED_SHORT&&(G=n.R16UI),R===n.UNSIGNED_INT&&(G=n.R32UI),R===n.BYTE&&(G=n.R8I),R===n.SHORT&&(G=n.R16I),R===n.INT&&(G=n.R32I)),v===n.RG&&(R===n.FLOAT&&(G=n.RG32F),R===n.HALF_FLOAT&&(G=n.RG16F),R===n.UNSIGNED_BYTE&&(G=n.RG8)),v===n.RG_INTEGER&&(R===n.UNSIGNED_BYTE&&(G=n.RG8UI),R===n.UNSIGNED_SHORT&&(G=n.RG16UI),R===n.UNSIGNED_INT&&(G=n.RG32UI),R===n.BYTE&&(G=n.RG8I),R===n.SHORT&&(G=n.RG16I),R===n.INT&&(G=n.RG32I)),v===n.RGB&&R===n.UNSIGNED_INT_5_9_9_9_REV&&(G=n.RGB9_E5),v===n.RGBA){const re=W?fl:ft.getTransfer(z);R===n.FLOAT&&(G=n.RGBA32F),R===n.HALF_FLOAT&&(G=n.RGBA16F),R===n.UNSIGNED_BYTE&&(G=re===vt?n.SRGB8_ALPHA8:n.RGBA8),R===n.UNSIGNED_SHORT_4_4_4_4&&(G=n.RGBA4),R===n.UNSIGNED_SHORT_5_5_5_1&&(G=n.RGB5_A1)}return(G===n.R16F||G===n.R32F||G===n.RG16F||G===n.RG32F||G===n.RGBA16F||G===n.RGBA32F)&&e.get("EXT_color_buffer_float"),G}function x(E,v){let R;return E?v===null||v===ss||v===Js?R=n.DEPTH24_STENCIL8:v===Ui?R=n.DEPTH32F_STENCIL8:v===Vo&&(R=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===ss||v===Js?R=n.DEPTH_COMPONENT24:v===Ui?R=n.DEPTH_COMPONENT32F:v===Vo&&(R=n.DEPTH_COMPONENT16),R}function T(E,v){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==tn&&E.minFilter!==ei?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function C(E){const v=E.target;v.removeEventListener("dispose",C),w(v),v.isVideoTexture&&u.delete(v)}function M(E){const v=E.target;v.removeEventListener("dispose",M),S(v)}function w(E){const v=i.get(E);if(v.__webglInit===void 0)return;const R=E.source,z=d.get(R);if(z){const W=z[v.__cacheKey];W.usedTimes--,W.usedTimes===0&&I(E),Object.keys(z).length===0&&d.delete(R)}i.remove(E)}function I(E){const v=i.get(E);n.deleteTexture(v.__webglTexture);const R=E.source,z=d.get(R);delete z[v.__cacheKey],o.memory.textures--}function S(E){const v=i.get(E);if(E.depthTexture&&E.depthTexture.dispose(),E.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(v.__webglFramebuffer[z]))for(let W=0;W<v.__webglFramebuffer[z].length;W++)n.deleteFramebuffer(v.__webglFramebuffer[z][W]);else n.deleteFramebuffer(v.__webglFramebuffer[z]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[z])}else{if(Array.isArray(v.__webglFramebuffer))for(let z=0;z<v.__webglFramebuffer.length;z++)n.deleteFramebuffer(v.__webglFramebuffer[z]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let z=0;z<v.__webglColorRenderbuffer.length;z++)v.__webglColorRenderbuffer[z]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[z]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const R=E.textures;for(let z=0,W=R.length;z<W;z++){const G=i.get(R[z]);G.__webglTexture&&(n.deleteTexture(G.__webglTexture),o.memory.textures--),i.remove(R[z])}i.remove(E)}let b=0;function U(){b=0}function j(){const E=b;return E>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+r.maxTextures),b+=1,E}function V(E){const v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function Z(E,v){const R=i.get(E);if(E.isVideoTexture&&O(E),E.isRenderTargetTexture===!1&&E.version>0&&R.__version!==E.version){const z=E.image;if(z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ze(R,E,v);return}}t.bindTexture(n.TEXTURE_2D,R.__webglTexture,n.TEXTURE0+v)}function ie(E,v){const R=i.get(E);if(E.version>0&&R.__version!==E.version){Ze(R,E,v);return}t.bindTexture(n.TEXTURE_2D_ARRAY,R.__webglTexture,n.TEXTURE0+v)}function $(E,v){const R=i.get(E);if(E.version>0&&R.__version!==E.version){Ze(R,E,v);return}t.bindTexture(n.TEXTURE_3D,R.__webglTexture,n.TEXTURE0+v)}function te(E,v){const R=i.get(E);if(E.version>0&&R.__version!==E.version){J(R,E,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+v)}const X={[du]:n.REPEAT,[qr]:n.CLAMP_TO_EDGE,[hu]:n.MIRRORED_REPEAT},pe={[tn]:n.NEAREST,[Sy]:n.NEAREST_MIPMAP_NEAREST,[ga]:n.NEAREST_MIPMAP_LINEAR,[ei]:n.LINEAR,[sc]:n.LINEAR_MIPMAP_NEAREST,[Yr]:n.LINEAR_MIPMAP_LINEAR},_e={[wy]:n.NEVER,[Iy]:n.ALWAYS,[Ay]:n.LESS,[ng]:n.LEQUAL,[Cy]:n.EQUAL,[Ly]:n.GEQUAL,[Ry]:n.GREATER,[Py]:n.NOTEQUAL};function ve(E,v){if(v.type===Ui&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===ei||v.magFilter===sc||v.magFilter===ga||v.magFilter===Yr||v.minFilter===ei||v.minFilter===sc||v.minFilter===ga||v.minFilter===Yr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,X[v.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,X[v.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,X[v.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,pe[v.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,pe[v.minFilter]),v.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,_e[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===tn||v.minFilter!==ga&&v.minFilter!==Yr||v.type===Ui&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){const R=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,R.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function Ie(E,v){let R=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",C));const z=v.source;let W=d.get(z);W===void 0&&(W={},d.set(z,W));const G=V(v);if(G!==E.__cacheKey){W[G]===void 0&&(W[G]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,R=!0),W[G].usedTimes++;const re=W[E.__cacheKey];re!==void 0&&(W[E.__cacheKey].usedTimes--,re.usedTimes===0&&I(v)),E.__cacheKey=G,E.__webglTexture=W[G].texture}return R}function Ze(E,v,R){let z=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(z=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(z=n.TEXTURE_3D);const W=Ie(E,v),G=v.source;t.bindTexture(z,E.__webglTexture,n.TEXTURE0+R);const re=i.get(G);if(G.version!==re.__version||W===!0){t.activeTexture(n.TEXTURE0+R);const se=ft.getPrimaries(ft.workingColorSpace),ce=v.colorSpace===rr?null:ft.getPrimaries(v.colorSpace),xe=v.colorSpace===rr||se===ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let oe=g(v.image,!1,r.maxTextureSize);oe=k(v,oe);const he=s.convert(v.format,v.colorSpace),Ve=s.convert(v.type);let Pe=y(v.internalFormat,he,Ve,v.colorSpace,v.isVideoTexture);ve(z,v);let Ee;const ke=v.mipmaps,De=v.isVideoTexture!==!0,tt=re.__version===void 0||W===!0,B=G.dataReady,de=T(v,oe);if(v.isDepthTexture)Pe=x(v.format===Qs,v.type),tt&&(De?t.texStorage2D(n.TEXTURE_2D,1,Pe,oe.width,oe.height):t.texImage2D(n.TEXTURE_2D,0,Pe,oe.width,oe.height,0,he,Ve,null));else if(v.isDataTexture)if(ke.length>0){De&&tt&&t.texStorage2D(n.TEXTURE_2D,de,Pe,ke[0].width,ke[0].height);for(let le=0,ue=ke.length;le<ue;le++)Ee=ke[le],De?B&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,Ee.width,Ee.height,he,Ve,Ee.data):t.texImage2D(n.TEXTURE_2D,le,Pe,Ee.width,Ee.height,0,he,Ve,Ee.data);v.generateMipmaps=!1}else De?(tt&&t.texStorage2D(n.TEXTURE_2D,de,Pe,oe.width,oe.height),B&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,oe.width,oe.height,he,Ve,oe.data)):t.texImage2D(n.TEXTURE_2D,0,Pe,oe.width,oe.height,0,he,Ve,oe.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){De&&tt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,de,Pe,ke[0].width,ke[0].height,oe.depth);for(let le=0,ue=ke.length;le<ue;le++)if(Ee=ke[le],v.format!==Nn)if(he!==null)if(De){if(B)if(v.layerUpdates.size>0){const ge=jh(Ee.width,Ee.height,v.format,v.type);for(const He of v.layerUpdates){const nt=Ee.data.subarray(He*ge/Ee.data.BYTES_PER_ELEMENT,(He+1)*ge/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,He,Ee.width,Ee.height,1,he,nt,0,0)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,Ee.width,Ee.height,oe.depth,he,Ee.data,0,0)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,Pe,Ee.width,Ee.height,oe.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else De?B&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,Ee.width,Ee.height,oe.depth,he,Ve,Ee.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,Pe,Ee.width,Ee.height,oe.depth,0,he,Ve,Ee.data)}else{De&&tt&&t.texStorage2D(n.TEXTURE_2D,de,Pe,ke[0].width,ke[0].height);for(let le=0,ue=ke.length;le<ue;le++)Ee=ke[le],v.format!==Nn?he!==null?De?B&&t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,Ee.width,Ee.height,he,Ee.data):t.compressedTexImage2D(n.TEXTURE_2D,le,Pe,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):De?B&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,Ee.width,Ee.height,he,Ve,Ee.data):t.texImage2D(n.TEXTURE_2D,le,Pe,Ee.width,Ee.height,0,he,Ve,Ee.data)}else if(v.isDataArrayTexture)if(De){if(tt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,de,Pe,oe.width,oe.height,oe.depth),B)if(v.layerUpdates.size>0){const le=jh(oe.width,oe.height,v.format,v.type);for(const ue of v.layerUpdates){const ge=oe.data.subarray(ue*le/oe.data.BYTES_PER_ELEMENT,(ue+1)*le/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ue,oe.width,oe.height,1,he,Ve,ge)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,he,Ve,oe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Pe,oe.width,oe.height,oe.depth,0,he,Ve,oe.data);else if(v.isData3DTexture)De?(tt&&t.texStorage3D(n.TEXTURE_3D,de,Pe,oe.width,oe.height,oe.depth),B&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,he,Ve,oe.data)):t.texImage3D(n.TEXTURE_3D,0,Pe,oe.width,oe.height,oe.depth,0,he,Ve,oe.data);else if(v.isFramebufferTexture){if(tt)if(De)t.texStorage2D(n.TEXTURE_2D,de,Pe,oe.width,oe.height);else{let le=oe.width,ue=oe.height;for(let ge=0;ge<de;ge++)t.texImage2D(n.TEXTURE_2D,ge,Pe,le,ue,0,he,Ve,null),le>>=1,ue>>=1}}else if(ke.length>0){if(De&&tt){const le=N(ke[0]);t.texStorage2D(n.TEXTURE_2D,de,Pe,le.width,le.height)}for(let le=0,ue=ke.length;le<ue;le++)Ee=ke[le],De?B&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,he,Ve,Ee):t.texImage2D(n.TEXTURE_2D,le,Pe,he,Ve,Ee);v.generateMipmaps=!1}else if(De){if(tt){const le=N(oe);t.texStorage2D(n.TEXTURE_2D,de,Pe,le.width,le.height)}B&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,he,Ve,oe)}else t.texImage2D(n.TEXTURE_2D,0,Pe,he,Ve,oe);m(v)&&p(z),re.__version=G.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function J(E,v,R){if(v.image.length!==6)return;const z=Ie(E,v),W=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+R);const G=i.get(W);if(W.version!==G.__version||z===!0){t.activeTexture(n.TEXTURE0+R);const re=ft.getPrimaries(ft.workingColorSpace),se=v.colorSpace===rr?null:ft.getPrimaries(v.colorSpace),ce=v.colorSpace===rr||re===se?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);const xe=v.isCompressedTexture||v.image[0].isCompressedTexture,oe=v.image[0]&&v.image[0].isDataTexture,he=[];for(let ue=0;ue<6;ue++)!xe&&!oe?he[ue]=g(v.image[ue],!0,r.maxCubemapSize):he[ue]=oe?v.image[ue].image:v.image[ue],he[ue]=k(v,he[ue]);const Ve=he[0],Pe=s.convert(v.format,v.colorSpace),Ee=s.convert(v.type),ke=y(v.internalFormat,Pe,Ee,v.colorSpace),De=v.isVideoTexture!==!0,tt=G.__version===void 0||z===!0,B=W.dataReady;let de=T(v,Ve);ve(n.TEXTURE_CUBE_MAP,v);let le;if(xe){De&&tt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,de,ke,Ve.width,Ve.height);for(let ue=0;ue<6;ue++){le=he[ue].mipmaps;for(let ge=0;ge<le.length;ge++){const He=le[ge];v.format!==Nn?Pe!==null?De?B&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ge,0,0,He.width,He.height,Pe,He.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ge,ke,He.width,He.height,0,He.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ge,0,0,He.width,He.height,Pe,Ee,He.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ge,ke,He.width,He.height,0,Pe,Ee,He.data)}}}else{if(le=v.mipmaps,De&&tt){le.length>0&&de++;const ue=N(he[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,de,ke,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(oe){De?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,he[ue].width,he[ue].height,Pe,Ee,he[ue].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,ke,he[ue].width,he[ue].height,0,Pe,Ee,he[ue].data);for(let ge=0;ge<le.length;ge++){const nt=le[ge].image[ue].image;De?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ge+1,0,0,nt.width,nt.height,Pe,Ee,nt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ge+1,ke,nt.width,nt.height,0,Pe,Ee,nt.data)}}else{De?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Pe,Ee,he[ue]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,ke,Pe,Ee,he[ue]);for(let ge=0;ge<le.length;ge++){const He=le[ge];De?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ge+1,0,0,Pe,Ee,He.image[ue]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ge+1,ke,Pe,Ee,He.image[ue])}}}m(v)&&p(n.TEXTURE_CUBE_MAP),G.__version=W.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function fe(E,v,R,z,W,G){const re=s.convert(R.format,R.colorSpace),se=s.convert(R.type),ce=y(R.internalFormat,re,se,R.colorSpace);if(!i.get(v).__hasExternalTextures){const oe=Math.max(1,v.width>>G),he=Math.max(1,v.height>>G);W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?t.texImage3D(W,G,ce,oe,he,v.depth,0,re,se,null):t.texImage2D(W,G,ce,oe,he,0,re,se,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),K(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,z,W,i.get(R).__webglTexture,0,Y(v)):(W===n.TEXTURE_2D||W>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&W<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,z,W,i.get(R).__webglTexture,G),t.bindFramebuffer(n.FRAMEBUFFER,null)}function be(E,v,R){if(n.bindRenderbuffer(n.RENDERBUFFER,E),v.depthBuffer){const z=v.depthTexture,W=z&&z.isDepthTexture?z.type:null,G=x(v.stencilBuffer,W),re=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=Y(v);K(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,se,G,v.width,v.height):R?n.renderbufferStorageMultisample(n.RENDERBUFFER,se,G,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,G,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,E)}else{const z=v.textures;for(let W=0;W<z.length;W++){const G=z[W],re=s.convert(G.format,G.colorSpace),se=s.convert(G.type),ce=y(G.internalFormat,re,se,G.colorSpace),xe=Y(v);R&&K(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,xe,ce,v.width,v.height):K(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xe,ce,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,ce,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Se(E,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(v.depthTexture).__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),Z(v.depthTexture,0);const z=i.get(v.depthTexture).__webglTexture,W=Y(v);if(v.depthTexture.format===Hs)K(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,z,0,W):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,z,0);else if(v.depthTexture.format===Qs)K(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,z,0,W):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,z,0);else throw new Error("Unknown depthTexture format")}function Be(E){const v=i.get(E),R=E.isWebGLCubeRenderTarget===!0;if(E.depthTexture&&!v.__autoAllocateDepthBuffer){if(R)throw new Error("target.depthTexture not supported in Cube render targets");Se(v.__webglFramebuffer,E)}else if(R){v.__webglDepthbuffer=[];for(let z=0;z<6;z++)t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[z]),v.__webglDepthbuffer[z]=n.createRenderbuffer(),be(v.__webglDepthbuffer[z],E,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer=n.createRenderbuffer(),be(v.__webglDepthbuffer,E,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function Oe(E,v,R){const z=i.get(E);v!==void 0&&fe(z.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),R!==void 0&&Be(E)}function Xe(E){const v=E.texture,R=i.get(E),z=i.get(v);E.addEventListener("dispose",M);const W=E.textures,G=E.isWebGLCubeRenderTarget===!0,re=W.length>1;if(re||(z.__webglTexture===void 0&&(z.__webglTexture=n.createTexture()),z.__version=v.version,o.memory.textures++),G){R.__webglFramebuffer=[];for(let se=0;se<6;se++)if(v.mipmaps&&v.mipmaps.length>0){R.__webglFramebuffer[se]=[];for(let ce=0;ce<v.mipmaps.length;ce++)R.__webglFramebuffer[se][ce]=n.createFramebuffer()}else R.__webglFramebuffer[se]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){R.__webglFramebuffer=[];for(let se=0;se<v.mipmaps.length;se++)R.__webglFramebuffer[se]=n.createFramebuffer()}else R.__webglFramebuffer=n.createFramebuffer();if(re)for(let se=0,ce=W.length;se<ce;se++){const xe=i.get(W[se]);xe.__webglTexture===void 0&&(xe.__webglTexture=n.createTexture(),o.memory.textures++)}if(E.samples>0&&K(E)===!1){R.__webglMultisampledFramebuffer=n.createFramebuffer(),R.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,R.__webglMultisampledFramebuffer);for(let se=0;se<W.length;se++){const ce=W[se];R.__webglColorRenderbuffer[se]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,R.__webglColorRenderbuffer[se]);const xe=s.convert(ce.format,ce.colorSpace),oe=s.convert(ce.type),he=y(ce.internalFormat,xe,oe,ce.colorSpace,E.isXRRenderTarget===!0),Ve=Y(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve,he,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,R.__webglColorRenderbuffer[se])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(R.__webglDepthRenderbuffer=n.createRenderbuffer(),be(R.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(G){t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture),ve(n.TEXTURE_CUBE_MAP,v);for(let se=0;se<6;se++)if(v.mipmaps&&v.mipmaps.length>0)for(let ce=0;ce<v.mipmaps.length;ce++)fe(R.__webglFramebuffer[se][ce],E,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,ce);else fe(R.__webglFramebuffer[se],E,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);m(v)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(re){for(let se=0,ce=W.length;se<ce;se++){const xe=W[se],oe=i.get(xe);t.bindTexture(n.TEXTURE_2D,oe.__webglTexture),ve(n.TEXTURE_2D,xe),fe(R.__webglFramebuffer,E,xe,n.COLOR_ATTACHMENT0+se,n.TEXTURE_2D,0),m(xe)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let se=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(se=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(se,z.__webglTexture),ve(se,v),v.mipmaps&&v.mipmaps.length>0)for(let ce=0;ce<v.mipmaps.length;ce++)fe(R.__webglFramebuffer[ce],E,v,n.COLOR_ATTACHMENT0,se,ce);else fe(R.__webglFramebuffer,E,v,n.COLOR_ATTACHMENT0,se,0);m(v)&&p(se),t.unbindTexture()}E.depthBuffer&&Be(E)}function Ke(E){const v=E.textures;for(let R=0,z=v.length;R<z;R++){const W=v[R];if(m(W)){const G=E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,re=i.get(W).__webglTexture;t.bindTexture(G,re),p(G),t.unbindTexture()}}}const F=[],P=[];function D(E){if(E.samples>0){if(K(E)===!1){const v=E.textures,R=E.width,z=E.height;let W=n.COLOR_BUFFER_BIT;const G=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=i.get(E),se=v.length>1;if(se)for(let ce=0;ce<v.length;ce++)t.bindFramebuffer(n.FRAMEBUFFER,re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,re.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,re.__webglFramebuffer);for(let ce=0;ce<v.length;ce++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(W|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(W|=n.STENCIL_BUFFER_BIT)),se){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,re.__webglColorRenderbuffer[ce]);const xe=i.get(v[ce]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,xe,0)}n.blitFramebuffer(0,0,R,z,0,0,R,z,W,n.NEAREST),l===!0&&(F.length=0,P.length=0,F.push(n.COLOR_ATTACHMENT0+ce),E.depthBuffer&&E.resolveDepthBuffer===!1&&(F.push(G),P.push(G),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,P)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,F))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),se)for(let ce=0;ce<v.length;ce++){t.bindFramebuffer(n.FRAMEBUFFER,re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,re.__webglColorRenderbuffer[ce]);const xe=i.get(v[ce]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,xe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,re.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){const v=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function Y(E){return Math.min(r.maxSamples,E.samples)}function K(E){const v=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function O(E){const v=o.render.frame;u.get(E)!==v&&(u.set(E,v),E.update())}function k(E,v){const R=E.colorSpace,z=E.format,W=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||R!==wr&&R!==rr&&(ft.getTransfer(R)===vt?(z!==Nn||W!==ki)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",R)),v}function N(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=j,this.resetTextureUnits=U,this.setTexture2D=Z,this.setTexture2DArray=ie,this.setTexture3D=$,this.setTextureCube=te,this.rebindTextures=Oe,this.setupRenderTarget=Xe,this.updateRenderTargetMipmap=Ke,this.updateMultisampleRenderTarget=D,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=K}function UE(n,e){function t(i,r=rr){let s;const o=ft.getTransfer(r);if(i===ki)return n.UNSIGNED_BYTE;if(i===Uf)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Nf)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ym)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===$m)return n.BYTE;if(i===qm)return n.SHORT;if(i===Vo)return n.UNSIGNED_SHORT;if(i===Df)return n.INT;if(i===ss)return n.UNSIGNED_INT;if(i===Ui)return n.FLOAT;if(i===ta)return n.HALF_FLOAT;if(i===Km)return n.ALPHA;if(i===jm)return n.RGB;if(i===Nn)return n.RGBA;if(i===Zm)return n.LUMINANCE;if(i===Jm)return n.LUMINANCE_ALPHA;if(i===Hs)return n.DEPTH_COMPONENT;if(i===Qs)return n.DEPTH_STENCIL;if(i===Qm)return n.RED;if(i===Ff)return n.RED_INTEGER;if(i===eg)return n.RG;if(i===Of)return n.RG_INTEGER;if(i===kf)return n.RGBA_INTEGER;if(i===Ka||i===ja||i===Za||i===Ja)if(o===vt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ka)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ja)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Za)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ja)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ka)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ja)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Za)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ja)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===pu||i===mu||i===gu||i===_u)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===pu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===mu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===gu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===_u)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===vu||i===xu||i===yu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===vu||i===xu)return o===vt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===yu)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Su||i===Mu||i===bu||i===Eu||i===Tu||i===wu||i===Au||i===Cu||i===Ru||i===Pu||i===Lu||i===Iu||i===Du||i===Uu)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Su)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Mu)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===bu)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Eu)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Tu)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===wu)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Au)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Cu)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ru)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Pu)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Lu)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Iu)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Du)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Uu)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Qa||i===Nu||i===Fu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Qa)return o===vt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Nu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Fu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===tg||i===Ou||i===ku||i===Bu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Qa)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Ou)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ku)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Bu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Js?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class NE extends In{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class ka extends On{constructor(){super(),this.isGroup=!0,this.type="Group"}}const FE={type:"move"};class Ic{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ka,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ka,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ne,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ne),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ka,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ne,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ne),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const g of e.hand.values()){const m=t.getJointPose(g,i),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,_=.005;c.inputState.pinching&&d>h+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=h-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(FE)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new ka;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const OE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kE=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class BE{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const r=new hn,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new ii({vertexShader:OE,fragmentShader:kE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Wn(new cs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class zE extends ao{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,d=null,h=null,_=null;const g=new BE,m=t.getContextAttributes();let p=null,y=null;const x=[],T=[],C=new st;let M=null;const w=new In;w.layers.enable(1),w.viewport=new Gt;const I=new In;I.layers.enable(2),I.viewport=new Gt;const S=[w,I],b=new NE;b.layers.enable(1),b.layers.enable(2);let U=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let fe=x[J];return fe===void 0&&(fe=new Ic,x[J]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(J){let fe=x[J];return fe===void 0&&(fe=new Ic,x[J]=fe),fe.getGripSpace()},this.getHand=function(J){let fe=x[J];return fe===void 0&&(fe=new Ic,x[J]=fe),fe.getHandSpace()};function V(J){const fe=T.indexOf(J.inputSource);if(fe===-1)return;const be=x[fe];be!==void 0&&(be.update(J.inputSource,J.frame,c||o),be.dispatchEvent({type:J.type,data:J.inputSource}))}function Z(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",Z),r.removeEventListener("inputsourceschange",ie);for(let J=0;J<x.length;J++){const fe=T[J];fe!==null&&(T[J]=null,x[J].disconnect(fe))}U=null,j=null,g.reset(),e.setRenderTarget(p),h=null,d=null,f=null,r=null,y=null,Ze.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",Z),r.addEventListener("inputsourceschange",ie),m.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(C),r.renderState.layers===void 0){const fe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,t,fe),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new xr(h.framebufferWidth,h.framebufferHeight,{format:Nn,type:ki,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let fe=null,be=null,Se=null;m.depth&&(Se=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=m.stencil?Qs:Hs,be=m.stencil?Js:ss);const Be={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:s};f=new XRWebGLBinding(r,t),d=f.createProjectionLayer(Be),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new xr(d.textureWidth,d.textureHeight,{format:Nn,type:ki,depthTexture:new vg(d.textureWidth,d.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Ze.setContext(r),Ze.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ie(J){for(let fe=0;fe<J.removed.length;fe++){const be=J.removed[fe],Se=T.indexOf(be);Se>=0&&(T[Se]=null,x[Se].disconnect(be))}for(let fe=0;fe<J.added.length;fe++){const be=J.added[fe];let Se=T.indexOf(be);if(Se===-1){for(let Oe=0;Oe<x.length;Oe++)if(Oe>=T.length){T.push(be),Se=Oe;break}else if(T[Oe]===null){T[Oe]=be,Se=Oe;break}if(Se===-1)break}const Be=x[Se];Be&&Be.connect(be)}}const $=new ne,te=new ne;function X(J,fe,be){$.setFromMatrixPosition(fe.matrixWorld),te.setFromMatrixPosition(be.matrixWorld);const Se=$.distanceTo(te),Be=fe.projectionMatrix.elements,Oe=be.projectionMatrix.elements,Xe=Be[14]/(Be[10]-1),Ke=Be[14]/(Be[10]+1),F=(Be[9]+1)/Be[5],P=(Be[9]-1)/Be[5],D=(Be[8]-1)/Be[0],Y=(Oe[8]+1)/Oe[0],K=Xe*D,O=Xe*Y,k=Se/(-D+Y),N=k*-D;fe.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(N),J.translateZ(k),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert();const E=Xe+k,v=Ke+k,R=K-N,z=O+(Se-N),W=F*Ke/v*E,G=P*Ke/v*E;J.projectionMatrix.makePerspective(R,z,W,G,E,v),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}function pe(J,fe){fe===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(fe.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;g.texture!==null&&(J.near=g.depthNear,J.far=g.depthFar),b.near=I.near=w.near=J.near,b.far=I.far=w.far=J.far,(U!==b.near||j!==b.far)&&(r.updateRenderState({depthNear:b.near,depthFar:b.far}),U=b.near,j=b.far,w.near=U,w.far=j,I.near=U,I.far=j,w.updateProjectionMatrix(),I.updateProjectionMatrix(),J.updateProjectionMatrix());const fe=J.parent,be=b.cameras;pe(b,fe);for(let Se=0;Se<be.length;Se++)pe(be[Se],fe);be.length===2?X(b,w,I):b.projectionMatrix.copy(w.projectionMatrix),_e(J,b,fe)};function _e(J,fe,be){be===null?J.matrix.copy(fe.matrixWorld):(J.matrix.copy(be.matrixWorld),J.matrix.invert(),J.matrix.multiply(fe.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(fe.projectionMatrix),J.projectionMatrixInverse.copy(fe.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=zu*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(b)};let ve=null;function Ie(J,fe){if(u=fe.getViewerPose(c||o),_=fe,u!==null){const be=u.views;h!==null&&(e.setRenderTargetFramebuffer(y,h.framebuffer),e.setRenderTarget(y));let Se=!1;be.length!==b.cameras.length&&(b.cameras.length=0,Se=!0);for(let Oe=0;Oe<be.length;Oe++){const Xe=be[Oe];let Ke=null;if(h!==null)Ke=h.getViewport(Xe);else{const P=f.getViewSubImage(d,Xe);Ke=P.viewport,Oe===0&&(e.setRenderTargetTextures(y,P.colorTexture,d.ignoreDepthValues?void 0:P.depthStencilTexture),e.setRenderTarget(y))}let F=S[Oe];F===void 0&&(F=new In,F.layers.enable(Oe),F.viewport=new Gt,S[Oe]=F),F.matrix.fromArray(Xe.transform.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale),F.projectionMatrix.fromArray(Xe.projectionMatrix),F.projectionMatrixInverse.copy(F.projectionMatrix).invert(),F.viewport.set(Ke.x,Ke.y,Ke.width,Ke.height),Oe===0&&(b.matrix.copy(F.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Se===!0&&b.cameras.push(F)}const Be=r.enabledFeatures;if(Be&&Be.includes("depth-sensing")){const Oe=f.getDepthInformation(be[0]);Oe&&Oe.isValid&&Oe.texture&&g.init(e,Oe,r.renderState)}}for(let be=0;be<x.length;be++){const Se=T[be],Be=x[be];Se!==null&&Be!==void 0&&Be.update(Se,fe,c||o)}ve&&ve(J,fe),fe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:fe}),_=null}const Ze=new gg;Ze.setAnimationLoop(Ie),this.setAnimationLoop=function(J){ve=J},this.dispose=function(){}}}const Nr=new Bi,VE=new kt;function HE(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,dg(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,y,x,T){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),f(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&h(m,p,T)):p.isMeshMatcapMaterial?(s(m,p),_(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),g(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===_n&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===_n&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=e.get(p),x=y.envMap,T=y.envMapRotation;x&&(m.envMap.value=x,Nr.copy(T),Nr.x*=-1,Nr.y*=-1,Nr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Nr.y*=-1,Nr.z*=-1),m.envMapRotation.value.setFromMatrix4(VE.makeRotationFromEuler(Nr)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===_n&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){const y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function GE(n,e,t,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,x){const T=x.program;i.uniformBlockBinding(y,T)}function c(y,x){let T=r[y.id];T===void 0&&(_(y),T=u(y),r[y.id]=T,y.addEventListener("dispose",m));const C=x.program;i.updateUBOMapping(y,C);const M=e.render.frame;s[y.id]!==M&&(d(y),s[y.id]=M)}function u(y){const x=f();y.__bindingPointIndex=x;const T=n.createBuffer(),C=y.__size,M=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,C,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,T),T}function f(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const x=r[y.id],T=y.uniforms,C=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let M=0,w=T.length;M<w;M++){const I=Array.isArray(T[M])?T[M]:[T[M]];for(let S=0,b=I.length;S<b;S++){const U=I[S];if(h(U,M,S,C)===!0){const j=U.__offset,V=Array.isArray(U.value)?U.value:[U.value];let Z=0;for(let ie=0;ie<V.length;ie++){const $=V[ie],te=g($);typeof $=="number"||typeof $=="boolean"?(U.__data[0]=$,n.bufferSubData(n.UNIFORM_BUFFER,j+Z,U.__data)):$.isMatrix3?(U.__data[0]=$.elements[0],U.__data[1]=$.elements[1],U.__data[2]=$.elements[2],U.__data[3]=0,U.__data[4]=$.elements[3],U.__data[5]=$.elements[4],U.__data[6]=$.elements[5],U.__data[7]=0,U.__data[8]=$.elements[6],U.__data[9]=$.elements[7],U.__data[10]=$.elements[8],U.__data[11]=0):($.toArray(U.__data,Z),Z+=te.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,j,U.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,x,T,C){const M=y.value,w=x+"_"+T;if(C[w]===void 0)return typeof M=="number"||typeof M=="boolean"?C[w]=M:C[w]=M.clone(),!0;{const I=C[w];if(typeof M=="number"||typeof M=="boolean"){if(I!==M)return C[w]=M,!0}else if(I.equals(M)===!1)return I.copy(M),!0}return!1}function _(y){const x=y.uniforms;let T=0;const C=16;for(let w=0,I=x.length;w<I;w++){const S=Array.isArray(x[w])?x[w]:[x[w]];for(let b=0,U=S.length;b<U;b++){const j=S[b],V=Array.isArray(j.value)?j.value:[j.value];for(let Z=0,ie=V.length;Z<ie;Z++){const $=V[Z],te=g($),X=T%C;X!==0&&C-X<te.boundary&&(T+=C-X),j.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),j.__offset=T,T+=te.storage}}}const M=T%C;return M>0&&(T+=C-M),y.__size=T,y.__cache={},this}function g(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){const x=y.target;x.removeEventListener("dispose",m);const T=o.indexOf(x.__bindingPointIndex);o.splice(T,1),n.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function p(){for(const y in r)n.deleteBuffer(r[y]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}class Hf{constructor(e={}){const{canvas:t=Uy(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const h=new Uint32Array(4),_=new Int32Array(4);let g=null,m=null;const p=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=li,this.toneMapping=dr,this.toneMappingExposure=1;const x=this;let T=!1,C=0,M=0,w=null,I=-1,S=null;const b=new Gt,U=new Gt;let j=null;const V=new qe(0);let Z=0,ie=t.width,$=t.height,te=1,X=null,pe=null;const _e=new Gt(0,0,ie,$),ve=new Gt(0,0,ie,$);let Ie=!1;const Ze=new mg;let J=!1,fe=!1;const be=new kt,Se=new ne,Be=new Gt,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xe=!1;function Ke(){return w===null?te:1}let F=i;function P(A,H){return t.getContext(A,H)}try{const A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${If}`),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",ue,!1),t.addEventListener("webglcontextcreationerror",ge,!1),F===null){const H="webgl2";if(F=P(H,A),F===null)throw P(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let D,Y,K,O,k,N,E,v,R,z,W,G,re,se,ce,xe,oe,he,Ve,Pe,Ee,ke,De,tt;function B(){D=new Zb(F),D.init(),ke=new UE(F,D),Y=new Xb(F,D,e,ke),K=new LE(F),O=new e1(F),k=new _E,N=new DE(F,D,K,k,Y,ke,O),E=new qb(x),v=new jb(x),R=new aS(F),De=new Gb(F,R),z=new Jb(F,R,O,De),W=new n1(F,z,R,O),Ve=new t1(F,Y,N),xe=new $b(k),G=new gE(x,E,v,D,Y,De,xe),re=new HE(x,k),se=new xE,ce=new TE(D),he=new Hb(x,E,v,K,W,d,l),oe=new PE(x,W,Y),tt=new GE(F,O,Y,K),Pe=new Wb(F,D,O),Ee=new Qb(F,D,O),O.programs=G.programs,x.capabilities=Y,x.extensions=D,x.properties=k,x.renderLists=se,x.shadowMap=oe,x.state=K,x.info=O}B();const de=new zE(x,F);this.xr=de,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const A=D.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=D.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(A){A!==void 0&&(te=A,this.setSize(ie,$,!1))},this.getSize=function(A){return A.set(ie,$)},this.setSize=function(A,H,Q=!0){if(de.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ie=A,$=H,t.width=Math.floor(A*te),t.height=Math.floor(H*te),Q===!0&&(t.style.width=A+"px",t.style.height=H+"px"),this.setViewport(0,0,A,H)},this.getDrawingBufferSize=function(A){return A.set(ie*te,$*te).floor()},this.setDrawingBufferSize=function(A,H,Q){ie=A,$=H,te=Q,t.width=Math.floor(A*Q),t.height=Math.floor(H*Q),this.setViewport(0,0,A,H)},this.getCurrentViewport=function(A){return A.copy(b)},this.getViewport=function(A){return A.copy(_e)},this.setViewport=function(A,H,Q,ee){A.isVector4?_e.set(A.x,A.y,A.z,A.w):_e.set(A,H,Q,ee),K.viewport(b.copy(_e).multiplyScalar(te).round())},this.getScissor=function(A){return A.copy(ve)},this.setScissor=function(A,H,Q,ee){A.isVector4?ve.set(A.x,A.y,A.z,A.w):ve.set(A,H,Q,ee),K.scissor(U.copy(ve).multiplyScalar(te).round())},this.getScissorTest=function(){return Ie},this.setScissorTest=function(A){K.setScissorTest(Ie=A)},this.setOpaqueSort=function(A){X=A},this.setTransparentSort=function(A){pe=A},this.getClearColor=function(A){return A.copy(he.getClearColor())},this.setClearColor=function(){he.setClearColor.apply(he,arguments)},this.getClearAlpha=function(){return he.getClearAlpha()},this.setClearAlpha=function(){he.setClearAlpha.apply(he,arguments)},this.clear=function(A=!0,H=!0,Q=!0){let ee=0;if(A){let q=!1;if(w!==null){const me=w.texture.format;q=me===kf||me===Of||me===Ff}if(q){const me=w.texture.type,Ae=me===ki||me===ss||me===Vo||me===Js||me===Uf||me===Nf,Re=he.getClearColor(),Le=he.getClearAlpha(),We=Re.r,$e=Re.g,ze=Re.b;Ae?(h[0]=We,h[1]=$e,h[2]=ze,h[3]=Le,F.clearBufferuiv(F.COLOR,0,h)):(_[0]=We,_[1]=$e,_[2]=ze,_[3]=Le,F.clearBufferiv(F.COLOR,0,_))}else ee|=F.COLOR_BUFFER_BIT}H&&(ee|=F.DEPTH_BUFFER_BIT),Q&&(ee|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",ue,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),se.dispose(),ce.dispose(),k.dispose(),E.dispose(),v.dispose(),W.dispose(),De.dispose(),tt.dispose(),G.dispose(),de.dispose(),de.removeEventListener("sessionstart",Ce),de.removeEventListener("sessionend",_t),wt.stop()};function le(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function ue(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const A=O.autoReset,H=oe.enabled,Q=oe.autoUpdate,ee=oe.needsUpdate,q=oe.type;B(),O.autoReset=A,oe.enabled=H,oe.autoUpdate=Q,oe.needsUpdate=ee,oe.type=q}function ge(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function He(A){const H=A.target;H.removeEventListener("dispose",He),nt(H)}function nt(A){bt(A),k.remove(A)}function bt(A){const H=k.get(A).programs;H!==void 0&&(H.forEach(function(Q){G.releaseProgram(Q)}),A.isShaderMaterial&&G.releaseShaderCache(A))}this.renderBufferDirect=function(A,H,Q,ee,q,me){H===null&&(H=Oe);const Ae=q.isMesh&&q.matrixWorld.determinant()<0,Re=av(A,H,Q,ee,q);K.setMaterial(ee,Ae);let Le=Q.index,We=1;if(ee.wireframe===!0){if(Le=z.getWireframeAttribute(Q),Le===void 0)return;We=2}const $e=Q.drawRange,ze=Q.attributes.position;let at=$e.start*We,At=($e.start+$e.count)*We;me!==null&&(at=Math.max(at,me.start*We),At=Math.min(At,(me.start+me.count)*We)),Le!==null?(at=Math.max(at,0),At=Math.min(At,Le.count)):ze!=null&&(at=Math.max(at,0),At=Math.min(At,ze.count));const Ct=At-at;if(Ct<0||Ct===1/0)return;De.setup(q,ee,Re,Q,Le);let Tn,lt=Pe;if(Le!==null&&(Tn=R.get(Le),lt=Ee,lt.setIndex(Tn)),q.isMesh)ee.wireframe===!0?(K.setLineWidth(ee.wireframeLinewidth*Ke()),lt.setMode(F.LINES)):lt.setMode(F.TRIANGLES);else if(q.isLine){let Ue=ee.linewidth;Ue===void 0&&(Ue=1),K.setLineWidth(Ue*Ke()),q.isLineSegments?lt.setMode(F.LINES):q.isLineLoop?lt.setMode(F.LINE_LOOP):lt.setMode(F.LINE_STRIP)}else q.isPoints?lt.setMode(F.POINTS):q.isSprite&&lt.setMode(F.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)lt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(D.get("WEBGL_multi_draw"))lt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const Ue=q._multiDrawStarts,Xt=q._multiDrawCounts,ct=q._multiDrawCount,Yn=Le?R.get(Le).bytesPerElement:1,ps=k.get(ee).currentProgram.getUniforms();for(let wn=0;wn<ct;wn++)ps.setValue(F,"_gl_DrawID",wn),lt.render(Ue[wn]/Yn,Xt[wn])}else if(q.isInstancedMesh)lt.renderInstances(at,Ct,q.count);else if(Q.isInstancedBufferGeometry){const Ue=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Xt=Math.min(Q.instanceCount,Ue);lt.renderInstances(at,Ct,Xt)}else lt.render(at,Ct)};function Ut(A,H,Q){A.transparent===!0&&A.side===Di&&A.forceSinglePass===!1?(A.side=_n,A.needsUpdate=!0,la(A,H,Q),A.side=vr,A.needsUpdate=!0,la(A,H,Q),A.side=Di):la(A,H,Q)}this.compile=function(A,H,Q=null){Q===null&&(Q=A),m=ce.get(Q),m.init(H),y.push(m),Q.traverseVisible(function(q){q.isLight&&q.layers.test(H.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),A!==Q&&A.traverseVisible(function(q){q.isLight&&q.layers.test(H.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),m.setupLights();const ee=new Set;return A.traverse(function(q){const me=q.material;if(me)if(Array.isArray(me))for(let Ae=0;Ae<me.length;Ae++){const Re=me[Ae];Ut(Re,Q,q),ee.add(Re)}else Ut(me,Q,q),ee.add(me)}),y.pop(),m=null,ee},this.compileAsync=function(A,H,Q=null){const ee=this.compile(A,H,Q);return new Promise(q=>{function me(){if(ee.forEach(function(Ae){k.get(Ae).currentProgram.isReady()&&ee.delete(Ae)}),ee.size===0){q(A);return}setTimeout(me,10)}D.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let ae=null;function we(A){ae&&ae(A)}function Ce(){wt.stop()}function _t(){wt.start()}const wt=new gg;wt.setAnimationLoop(we),typeof self<"u"&&wt.setContext(self),this.setAnimationLoop=function(A){ae=A,de.setAnimationLoop(A),A===null?wt.stop():wt.start()},de.addEventListener("sessionstart",Ce),de.addEventListener("sessionend",_t),this.render=function(A,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(de.cameraAutoUpdate===!0&&de.updateCamera(H),H=de.getCamera()),A.isScene===!0&&A.onBeforeRender(x,A,H,w),m=ce.get(A,y.length),m.init(H),y.push(m),be.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Ze.setFromProjectionMatrix(be),fe=this.localClippingEnabled,J=xe.init(this.clippingPlanes,fe),g=se.get(A,p.length),g.init(),p.push(g),de.enabled===!0&&de.isPresenting===!0){const me=x.xr.getDepthSensingMesh();me!==null&&si(me,H,-1/0,x.sortObjects)}si(A,H,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(X,pe),Xe=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,Xe&&he.addToRenderList(g,A),this.info.render.frame++,J===!0&&xe.beginShadows();const Q=m.state.shadowsArray;oe.render(Q,A,H),J===!0&&xe.endShadows(),this.info.autoReset===!0&&this.info.reset();const ee=g.opaque,q=g.transmissive;if(m.setupLights(),H.isArrayCamera){const me=H.cameras;if(q.length>0)for(let Ae=0,Re=me.length;Ae<Re;Ae++){const Le=me[Ae];ds(ee,q,A,Le)}Xe&&he.render(A);for(let Ae=0,Re=me.length;Ae<Re;Ae++){const Le=me[Ae];oi(g,A,Le,Le.viewport)}}else q.length>0&&ds(ee,q,A,H),Xe&&he.render(A),oi(g,A,H);w!==null&&(N.updateMultisampleRenderTarget(w),N.updateRenderTargetMipmap(w)),A.isScene===!0&&A.onAfterRender(x,A,H),De.resetDefaultState(),I=-1,S=null,y.pop(),y.length>0?(m=y[y.length-1],J===!0&&xe.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,p.pop(),p.length>0?g=p[p.length-1]:g=null};function si(A,H,Q,ee){if(A.visible===!1)return;if(A.layers.test(H.layers)){if(A.isGroup)Q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(H);else if(A.isLight)m.pushLight(A),A.castShadow&&m.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Ze.intersectsSprite(A)){ee&&Be.setFromMatrixPosition(A.matrixWorld).applyMatrix4(be);const Ae=W.update(A),Re=A.material;Re.visible&&g.push(A,Ae,Re,Q,Be.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Ze.intersectsObject(A))){const Ae=W.update(A),Re=A.material;if(ee&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Be.copy(A.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),Be.copy(Ae.boundingSphere.center)),Be.applyMatrix4(A.matrixWorld).applyMatrix4(be)),Array.isArray(Re)){const Le=Ae.groups;for(let We=0,$e=Le.length;We<$e;We++){const ze=Le[We],at=Re[ze.materialIndex];at&&at.visible&&g.push(A,Ae,at,Q,Be.z,ze)}}else Re.visible&&g.push(A,Ae,Re,Q,Be.z,null)}}const me=A.children;for(let Ae=0,Re=me.length;Ae<Re;Ae++)si(me[Ae],H,Q,ee)}function oi(A,H,Q,ee){const q=A.opaque,me=A.transmissive,Ae=A.transparent;m.setupLightsView(Q),J===!0&&xe.setGlobalState(x.clippingPlanes,Q),ee&&K.viewport(b.copy(ee)),q.length>0&&hs(q,H,Q),me.length>0&&hs(me,H,Q),Ae.length>0&&hs(Ae,H,Q),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function ds(A,H,Q,ee){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[ee.id]===void 0&&(m.state.transmissionRenderTarget[ee.id]=new xr(1,1,{generateMipmaps:!0,type:D.has("EXT_color_buffer_half_float")||D.has("EXT_color_buffer_float")?ta:ki,minFilter:Yr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ft.workingColorSpace}));const me=m.state.transmissionRenderTarget[ee.id],Ae=ee.viewport||b;me.setSize(Ae.z,Ae.w);const Re=x.getRenderTarget();x.setRenderTarget(me),x.getClearColor(V),Z=x.getClearAlpha(),Z<1&&x.setClearColor(16777215,.5),Xe?he.render(Q):x.clear();const Le=x.toneMapping;x.toneMapping=dr;const We=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),m.setupLightsView(ee),J===!0&&xe.setGlobalState(x.clippingPlanes,ee),hs(A,Q,ee),N.updateMultisampleRenderTarget(me),N.updateRenderTargetMipmap(me),D.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let ze=0,at=H.length;ze<at;ze++){const At=H[ze],Ct=At.object,Tn=At.geometry,lt=At.material,Ue=At.group;if(lt.side===Di&&Ct.layers.test(ee.layers)){const Xt=lt.side;lt.side=_n,lt.needsUpdate=!0,hd(Ct,Q,ee,Tn,lt,Ue),lt.side=Xt,lt.needsUpdate=!0,$e=!0}}$e===!0&&(N.updateMultisampleRenderTarget(me),N.updateRenderTargetMipmap(me))}x.setRenderTarget(Re),x.setClearColor(V,Z),We!==void 0&&(ee.viewport=We),x.toneMapping=Le}function hs(A,H,Q){const ee=H.isScene===!0?H.overrideMaterial:null;for(let q=0,me=A.length;q<me;q++){const Ae=A[q],Re=Ae.object,Le=Ae.geometry,We=ee===null?Ae.material:ee,$e=Ae.group;Re.layers.test(Q.layers)&&hd(Re,H,Q,Le,We,$e)}}function hd(A,H,Q,ee,q,me){A.onBeforeRender(x,H,Q,ee,q,me),A.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),q.transparent===!0&&q.side===Di&&q.forceSinglePass===!1?(q.side=_n,q.needsUpdate=!0,x.renderBufferDirect(Q,H,ee,q,A,me),q.side=vr,q.needsUpdate=!0,x.renderBufferDirect(Q,H,ee,q,A,me),q.side=Di):x.renderBufferDirect(Q,H,ee,q,A,me),A.onAfterRender(x,H,Q,ee,q,me)}function la(A,H,Q){H.isScene!==!0&&(H=Oe);const ee=k.get(A),q=m.state.lights,me=m.state.shadowsArray,Ae=q.state.version,Re=G.getParameters(A,q.state,me,H,Q),Le=G.getProgramCacheKey(Re);let We=ee.programs;ee.environment=A.isMeshStandardMaterial?H.environment:null,ee.fog=H.fog,ee.envMap=(A.isMeshStandardMaterial?v:E).get(A.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&A.envMap===null?H.environmentRotation:A.envMapRotation,We===void 0&&(A.addEventListener("dispose",He),We=new Map,ee.programs=We);let $e=We.get(Le);if($e!==void 0){if(ee.currentProgram===$e&&ee.lightsStateVersion===Ae)return md(A,Re),$e}else Re.uniforms=G.getUniforms(A),A.onBeforeCompile(Re,x),$e=G.acquireProgram(Re,Le),We.set(Le,$e),ee.uniforms=Re.uniforms;const ze=ee.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ze.clippingPlanes=xe.uniform),md(A,Re),ee.needsLights=cv(A),ee.lightsStateVersion=Ae,ee.needsLights&&(ze.ambientLightColor.value=q.state.ambient,ze.lightProbe.value=q.state.probe,ze.directionalLights.value=q.state.directional,ze.directionalLightShadows.value=q.state.directionalShadow,ze.spotLights.value=q.state.spot,ze.spotLightShadows.value=q.state.spotShadow,ze.rectAreaLights.value=q.state.rectArea,ze.ltc_1.value=q.state.rectAreaLTC1,ze.ltc_2.value=q.state.rectAreaLTC2,ze.pointLights.value=q.state.point,ze.pointLightShadows.value=q.state.pointShadow,ze.hemisphereLights.value=q.state.hemi,ze.directionalShadowMap.value=q.state.directionalShadowMap,ze.directionalShadowMatrix.value=q.state.directionalShadowMatrix,ze.spotShadowMap.value=q.state.spotShadowMap,ze.spotLightMatrix.value=q.state.spotLightMatrix,ze.spotLightMap.value=q.state.spotLightMap,ze.pointShadowMap.value=q.state.pointShadowMap,ze.pointShadowMatrix.value=q.state.pointShadowMatrix),ee.currentProgram=$e,ee.uniformsList=null,$e}function pd(A){if(A.uniformsList===null){const H=A.currentProgram.getUniforms();A.uniformsList=el.seqWithValue(H.seq,A.uniforms)}return A.uniformsList}function md(A,H){const Q=k.get(A);Q.outputColorSpace=H.outputColorSpace,Q.batching=H.batching,Q.batchingColor=H.batchingColor,Q.instancing=H.instancing,Q.instancingColor=H.instancingColor,Q.instancingMorph=H.instancingMorph,Q.skinning=H.skinning,Q.morphTargets=H.morphTargets,Q.morphNormals=H.morphNormals,Q.morphColors=H.morphColors,Q.morphTargetsCount=H.morphTargetsCount,Q.numClippingPlanes=H.numClippingPlanes,Q.numIntersection=H.numClipIntersection,Q.vertexAlphas=H.vertexAlphas,Q.vertexTangents=H.vertexTangents,Q.toneMapping=H.toneMapping}function av(A,H,Q,ee,q){H.isScene!==!0&&(H=Oe),N.resetTextureUnits();const me=H.fog,Ae=ee.isMeshStandardMaterial?H.environment:null,Re=w===null?x.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:wr,Le=(ee.isMeshStandardMaterial?v:E).get(ee.envMap||Ae),We=ee.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,$e=!!Q.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),ze=!!Q.morphAttributes.position,at=!!Q.morphAttributes.normal,At=!!Q.morphAttributes.color;let Ct=dr;ee.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Ct=x.toneMapping);const Tn=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,lt=Tn!==void 0?Tn.length:0,Ue=k.get(ee),Xt=m.state.lights;if(J===!0&&(fe===!0||A!==S)){const zn=A===S&&ee.id===I;xe.setState(ee,A,zn)}let ct=!1;ee.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==Xt.state.version||Ue.outputColorSpace!==Re||q.isBatchedMesh&&Ue.batching===!1||!q.isBatchedMesh&&Ue.batching===!0||q.isBatchedMesh&&Ue.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Ue.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Ue.instancing===!1||!q.isInstancedMesh&&Ue.instancing===!0||q.isSkinnedMesh&&Ue.skinning===!1||!q.isSkinnedMesh&&Ue.skinning===!0||q.isInstancedMesh&&Ue.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ue.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ue.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ue.instancingMorph===!1&&q.morphTexture!==null||Ue.envMap!==Le||ee.fog===!0&&Ue.fog!==me||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==xe.numPlanes||Ue.numIntersection!==xe.numIntersection)||Ue.vertexAlphas!==We||Ue.vertexTangents!==$e||Ue.morphTargets!==ze||Ue.morphNormals!==at||Ue.morphColors!==At||Ue.toneMapping!==Ct||Ue.morphTargetsCount!==lt)&&(ct=!0):(ct=!0,Ue.__version=ee.version);let Yn=Ue.currentProgram;ct===!0&&(Yn=la(ee,H,q));let ps=!1,wn=!1,Yl=!1;const Nt=Yn.getUniforms(),qi=Ue.uniforms;if(K.useProgram(Yn.program)&&(ps=!0,wn=!0,Yl=!0),ee.id!==I&&(I=ee.id,wn=!0),ps||S!==A){Nt.setValue(F,"projectionMatrix",A.projectionMatrix),Nt.setValue(F,"viewMatrix",A.matrixWorldInverse);const zn=Nt.map.cameraPosition;zn!==void 0&&zn.setValue(F,Se.setFromMatrixPosition(A.matrixWorld)),Y.logarithmicDepthBuffer&&Nt.setValue(F,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Nt.setValue(F,"isOrthographic",A.isOrthographicCamera===!0),S!==A&&(S=A,wn=!0,Yl=!0)}if(q.isSkinnedMesh){Nt.setOptional(F,q,"bindMatrix"),Nt.setOptional(F,q,"bindMatrixInverse");const zn=q.skeleton;zn&&(zn.boneTexture===null&&zn.computeBoneTexture(),Nt.setValue(F,"boneTexture",zn.boneTexture,N))}q.isBatchedMesh&&(Nt.setOptional(F,q,"batchingTexture"),Nt.setValue(F,"batchingTexture",q._matricesTexture,N),Nt.setOptional(F,q,"batchingIdTexture"),Nt.setValue(F,"batchingIdTexture",q._indirectTexture,N),Nt.setOptional(F,q,"batchingColorTexture"),q._colorsTexture!==null&&Nt.setValue(F,"batchingColorTexture",q._colorsTexture,N));const Kl=Q.morphAttributes;if((Kl.position!==void 0||Kl.normal!==void 0||Kl.color!==void 0)&&Ve.update(q,Q,Yn),(wn||Ue.receiveShadow!==q.receiveShadow)&&(Ue.receiveShadow=q.receiveShadow,Nt.setValue(F,"receiveShadow",q.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(qi.envMap.value=Le,qi.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&H.environment!==null&&(qi.envMapIntensity.value=H.environmentIntensity),wn&&(Nt.setValue(F,"toneMappingExposure",x.toneMappingExposure),Ue.needsLights&&lv(qi,Yl),me&&ee.fog===!0&&re.refreshFogUniforms(qi,me),re.refreshMaterialUniforms(qi,ee,te,$,m.state.transmissionRenderTarget[A.id]),el.upload(F,pd(Ue),qi,N)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(el.upload(F,pd(Ue),qi,N),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Nt.setValue(F,"center",q.center),Nt.setValue(F,"modelViewMatrix",q.modelViewMatrix),Nt.setValue(F,"normalMatrix",q.normalMatrix),Nt.setValue(F,"modelMatrix",q.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){const zn=ee.uniformsGroups;for(let jl=0,uv=zn.length;jl<uv;jl++){const gd=zn[jl];tt.update(gd,Yn),tt.bind(gd,Yn)}}return Yn}function lv(A,H){A.ambientLightColor.needsUpdate=H,A.lightProbe.needsUpdate=H,A.directionalLights.needsUpdate=H,A.directionalLightShadows.needsUpdate=H,A.pointLights.needsUpdate=H,A.pointLightShadows.needsUpdate=H,A.spotLights.needsUpdate=H,A.spotLightShadows.needsUpdate=H,A.rectAreaLights.needsUpdate=H,A.hemisphereLights.needsUpdate=H}function cv(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(A,H,Q){k.get(A.texture).__webglTexture=H,k.get(A.depthTexture).__webglTexture=Q;const ee=k.get(A);ee.__hasExternalTextures=!0,ee.__autoAllocateDepthBuffer=Q===void 0,ee.__autoAllocateDepthBuffer||D.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ee.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,H){const Q=k.get(A);Q.__webglFramebuffer=H,Q.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(A,H=0,Q=0){w=A,C=H,M=Q;let ee=!0,q=null,me=!1,Ae=!1;if(A){const Le=k.get(A);Le.__useDefaultFramebuffer!==void 0?(K.bindFramebuffer(F.FRAMEBUFFER,null),ee=!1):Le.__webglFramebuffer===void 0?N.setupRenderTarget(A):Le.__hasExternalTextures&&N.rebindTextures(A,k.get(A.texture).__webglTexture,k.get(A.depthTexture).__webglTexture);const We=A.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Ae=!0);const $e=k.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray($e[H])?q=$e[H][Q]:q=$e[H],me=!0):A.samples>0&&N.useMultisampledRTT(A)===!1?q=k.get(A).__webglMultisampledFramebuffer:Array.isArray($e)?q=$e[Q]:q=$e,b.copy(A.viewport),U.copy(A.scissor),j=A.scissorTest}else b.copy(_e).multiplyScalar(te).floor(),U.copy(ve).multiplyScalar(te).floor(),j=Ie;if(K.bindFramebuffer(F.FRAMEBUFFER,q)&&ee&&K.drawBuffers(A,q),K.viewport(b),K.scissor(U),K.setScissorTest(j),me){const Le=k.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+H,Le.__webglTexture,Q)}else if(Ae){const Le=k.get(A.texture),We=H||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Le.__webglTexture,Q||0,We)}I=-1},this.readRenderTargetPixels=function(A,H,Q,ee,q,me,Ae){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=k.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ae!==void 0&&(Re=Re[Ae]),Re){K.bindFramebuffer(F.FRAMEBUFFER,Re);try{const Le=A.texture,We=Le.format,$e=Le.type;if(!Y.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Y.textureTypeReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=A.width-ee&&Q>=0&&Q<=A.height-q&&F.readPixels(H,Q,ee,q,ke.convert(We),ke.convert($e),me)}finally{const Le=w!==null?k.get(w).__webglFramebuffer:null;K.bindFramebuffer(F.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(A,H,Q,ee,q,me,Ae){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=k.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ae!==void 0&&(Re=Re[Ae]),Re){K.bindFramebuffer(F.FRAMEBUFFER,Re);try{const Le=A.texture,We=Le.format,$e=Le.type;if(!Y.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Y.textureTypeReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=A.width-ee&&Q>=0&&Q<=A.height-q){const ze=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ze),F.bufferData(F.PIXEL_PACK_BUFFER,me.byteLength,F.STREAM_READ),F.readPixels(H,Q,ee,q,ke.convert(We),ke.convert($e),0),F.flush();const at=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);await Ny(F,at,4);try{F.bindBuffer(F.PIXEL_PACK_BUFFER,ze),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,me)}finally{F.deleteBuffer(ze),F.deleteSync(at)}return me}}finally{const Le=w!==null?k.get(w).__webglFramebuffer:null;K.bindFramebuffer(F.FRAMEBUFFER,Le)}}},this.copyFramebufferToTexture=function(A,H=null,Q=0){A.isTexture!==!0&&(console.warn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,A=arguments[1]);const ee=Math.pow(2,-Q),q=Math.floor(A.image.width*ee),me=Math.floor(A.image.height*ee),Ae=H!==null?H.x:0,Re=H!==null?H.y:0;N.setTexture2D(A,0),F.copyTexSubImage2D(F.TEXTURE_2D,Q,0,0,Ae,Re,q,me),K.unbindTexture()},this.copyTextureToTexture=function(A,H,Q=null,ee=null,q=0){A.isTexture!==!0&&(console.warn("WebGLRenderer: copyTextureToTexture function signature has changed."),ee=arguments[0]||null,A=arguments[1],H=arguments[2],q=arguments[3]||0,Q=null);let me,Ae,Re,Le,We,$e;Q!==null?(me=Q.max.x-Q.min.x,Ae=Q.max.y-Q.min.y,Re=Q.min.x,Le=Q.min.y):(me=A.image.width,Ae=A.image.height,Re=0,Le=0),ee!==null?(We=ee.x,$e=ee.y):(We=0,$e=0);const ze=ke.convert(H.format),at=ke.convert(H.type);N.setTexture2D(H,0),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,H.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,H.unpackAlignment);const At=F.getParameter(F.UNPACK_ROW_LENGTH),Ct=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Tn=F.getParameter(F.UNPACK_SKIP_PIXELS),lt=F.getParameter(F.UNPACK_SKIP_ROWS),Ue=F.getParameter(F.UNPACK_SKIP_IMAGES),Xt=A.isCompressedTexture?A.mipmaps[q]:A.image;F.pixelStorei(F.UNPACK_ROW_LENGTH,Xt.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Xt.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Re),F.pixelStorei(F.UNPACK_SKIP_ROWS,Le),A.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,q,We,$e,me,Ae,ze,at,Xt.data):A.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,q,We,$e,Xt.width,Xt.height,ze,Xt.data):F.texSubImage2D(F.TEXTURE_2D,q,We,$e,me,Ae,ze,at,Xt),F.pixelStorei(F.UNPACK_ROW_LENGTH,At),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ct),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Tn),F.pixelStorei(F.UNPACK_SKIP_ROWS,lt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ue),q===0&&H.generateMipmaps&&F.generateMipmap(F.TEXTURE_2D),K.unbindTexture()},this.copyTextureToTexture3D=function(A,H,Q=null,ee=null,q=0){A.isTexture!==!0&&(console.warn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Q=arguments[0]||null,ee=arguments[1]||null,A=arguments[2],H=arguments[3],q=arguments[4]||0);let me,Ae,Re,Le,We,$e,ze,at,At;const Ct=A.isCompressedTexture?A.mipmaps[q]:A.image;Q!==null?(me=Q.max.x-Q.min.x,Ae=Q.max.y-Q.min.y,Re=Q.max.z-Q.min.z,Le=Q.min.x,We=Q.min.y,$e=Q.min.z):(me=Ct.width,Ae=Ct.height,Re=Ct.depth,Le=0,We=0,$e=0),ee!==null?(ze=ee.x,at=ee.y,At=ee.z):(ze=0,at=0,At=0);const Tn=ke.convert(H.format),lt=ke.convert(H.type);let Ue;if(H.isData3DTexture)N.setTexture3D(H,0),Ue=F.TEXTURE_3D;else if(H.isDataArrayTexture||H.isCompressedArrayTexture)N.setTexture2DArray(H,0),Ue=F.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,H.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,H.unpackAlignment);const Xt=F.getParameter(F.UNPACK_ROW_LENGTH),ct=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Yn=F.getParameter(F.UNPACK_SKIP_PIXELS),ps=F.getParameter(F.UNPACK_SKIP_ROWS),wn=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Ct.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ct.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Le),F.pixelStorei(F.UNPACK_SKIP_ROWS,We),F.pixelStorei(F.UNPACK_SKIP_IMAGES,$e),A.isDataTexture||A.isData3DTexture?F.texSubImage3D(Ue,q,ze,at,At,me,Ae,Re,Tn,lt,Ct.data):H.isCompressedArrayTexture?F.compressedTexSubImage3D(Ue,q,ze,at,At,me,Ae,Re,Tn,Ct.data):F.texSubImage3D(Ue,q,ze,at,At,me,Ae,Re,Tn,lt,Ct),F.pixelStorei(F.UNPACK_ROW_LENGTH,Xt),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ct),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Yn),F.pixelStorei(F.UNPACK_SKIP_ROWS,ps),F.pixelStorei(F.UNPACK_SKIP_IMAGES,wn),q===0&&H.generateMipmaps&&F.generateMipmap(Ue),K.unbindTexture()},this.initRenderTarget=function(A){k.get(A).__webglFramebuffer===void 0&&N.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?N.setTextureCube(A,0):A.isData3DTexture?N.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?N.setTexture2DArray(A,0):N.setTexture2D(A,0),K.unbindTexture()},this.resetState=function(){C=0,M=0,w=null,K.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===Bf?"display-p3":"srgb",t.unpackColorSpace=ft.workingColorSpace===Hl?"display-p3":"srgb"}}class Gf extends On{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bi,this.environmentIntensity=1,this.environmentRotation=new Bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Zh extends hn{constructor(e=null,t=1,i=1,r,s,o,a,l,c=tn,u=tn,f,d){super(null,o,a,l,c,u,r,s,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class WE{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Jh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Jh();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Jh(){return(typeof performance>"u"?Date:performance).now()}class Pt{constructor(e){this.value=e}clone(){return new Pt(this.value.clone===void 0?this.value:this.value.clone())}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:If}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=If);var XE=`varying vec2 vUv;
uniform float uProgress;

precision mediump float;

void main()
{
    vec3 newPos = position;
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPos, 1.0);
    vUv = uv;
}`,$E=`varying vec2 vUv;

precision mediump float;

uniform float uAspect;
uniform float uProgress;

void main()
{
    vec2 uv = vUv * gl_FragCoord.y / gl_FragCoord.x;
     uv = vUv;
     uv.x *= uAspect;
    
    vec3 bgColor = vec3(0.02);
    float spacing = 0.04;
    
    vec2 cell = fract(uv / spacing) - 0.5;

    
    float thickness = 0.035;
    float armLength = 0.22;

    
    float horizontal = step(abs(cell.y), thickness * 0.5)
                     * step(abs(cell.x), armLength * 0.5);

    float vertical = step(abs(cell.x), thickness * 0.5)
                   * step(abs(cell.y), armLength * 0.5);

    float plus = max(horizontal, vertical);

    vec3 pink = vec3(1., 0.55, 0.64);
    vec3 orange = vec3(1., 0.55, 0.);
    vec3 maize = vec3(1., .95, .4);
    vec3 babyblue = vec3(.5, .8, .96);
    vec3 purpleblue = vec3(.4, .4, .8);

    vec3 skycolor1 = mix(pink, maize, vUv.y - .5);
    vec3 skycolor2 = mix(orange, babyblue, vUv.y + 0.2);
    vec3 skycolor3 = mix(babyblue, purpleblue, vUv.y - .1);
    vec3 skycolor4 = mix(purpleblue, pink, -1.*(vUv.y - .5));

    vec3 skycolors[4] = vec3[4](skycolor1, skycolor2, skycolor3, skycolor4);
    float t = fract(uProgress * .2 + .7) * 4.0;
    int index = int(floor(t));
    int nextIndex = (index + 1) % 4;
    float blend = fract(t);
    vec3 finalskycolor = mix(skycolors[index], skycolors[nextIndex], blend);

    
    vec3 plusColor = vec3(0.3);

    vec3 skycolor = mix(skycolor1, skycolor2, uProgress);
    skycolor = finalskycolor;

    
    plusColor = mix(plusColor, skycolor, .5);

    vec3 color = mix(bgColor, plusColor, plus);

    gl_FragColor = vec4(skycolor, 1.0);

    
    

    
}`,qE=`varying vec2 vUv;
uniform float uProgress;

precision mediump float;

void main()
{
    vec3 newPos = position;
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPos, 1.0);
    vUv = uv;
}`,YE=`varying vec2 vUv;

precision highp float;

uniform float uAspect;
uniform float uProgress;
uniform float uTime;
uniform float uIsMobile;

uniform vec3 uBg;
uniform vec3 uFg;

uniform vec3 uAccent;
uniform vec3 uAccentEdge;

float hash12(vec2 p)
{
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
}

float valueNoise(vec2 p)
{
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);

    float a = hash12(i);
    float b = hash12(i + vec2(1.0, 0.0));
    float c = hash12(i + vec2(0.0, 1.0));
    float d = hash12(i + vec2(1.0, 1.0));

    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p, int octaves)
{
    const mat2 octaveTurn = mat2(0.8, 0.6, -0.6, 0.8);
    float sum = 0.0;
    float amplitude = 0.5;
    float total = 0.0;
    
    for (int i = 0; i < 6; i++)
    {
        if (i >= octaves) break;
        sum += amplitude * valueNoise(p);
        total += amplitude;
        p = octaveTurn * p * 2.03 + 17.1;
        amplitude *= 0.5;
    }
    return sum / total;
}

float fbm(vec2 p)
{
    return fbm(p, 5);
}

const float DOT = 2.0;

float bayer2(vec2 a)
{
    a = floor(a);
    return fract(a.x / 2.0 + a.y * a.y * 0.75);
}

float bayer4(vec2 a)
{
    return bayer2(0.5 * a) * 0.25 + bayer2(a);
}

float bayer8(vec2 a)
{
    return bayer4(0.5 * a) * 0.25 + bayer2(a);
}

void main()
{
    vec2 uv = vUv;
    uv.x *= uAspect;

    
    
    vec2 p = uv * 1.3 - vec2(0.0, uProgress * 0.3);
    float field = fbm(p + vec2(uProgress * 0.07, 0.0), 2);
    
    float light = smoothstep(0.38, 0.68, field);

    
    float threshold = bayer8(gl_FragCoord.xy / DOT);
    float on = step(threshold + 0.001, light);

    
    vec3 accent = mix(uAccentEdge, uAccent, light);
    
    vec3 tint = uBg + accent * (uFg.g - uBg.g);
    vec3 fg = mix(uFg, tint, 0.4);

    gl_FragColor = vec4(mix(uBg, fg, on), 1.0);
}`,bg=`varying vec2 vUv;
uniform float uProgress;

precision mediump float;

void main()
{
    vec3 newPos = position;
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPos, 1.0);
    vUv = uv;
}`,Eg=`varying vec2 vUv;

precision mediump float;

uniform float uAspect;
uniform float uProgress;
uniform float uTime;
uniform float uIsMobile;

uniform vec3 uBg;
uniform vec3 uFg;

uniform vec3 uAccent;
uniform vec3 uAccentEdge;

const float PI = 3.14159265;

float sdBox(vec2 p, vec2 halfSize)
{
    vec2 d = abs(p) - halfSize;
    return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}

float hash(vec2 p)
{
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(float x)
{
    float i = floor(x);
    float f = fract(x);
    float u = f * f * (3.0 - 2.0 * f);
    return mix(hash(vec2(i, 0.0)), hash(vec2(i + 1.0, 0.0)), u);
}

mat2 rotate(float a)
{
    float c = cos(a);
    float s = sin(a);
    return mat2(c, -s, s, c);
}

void main()
{
    vec2 uv = vUv;
    uv.x *= uAspect;

    float spacing = 0.04;

    
    
    float bandCenter = mix(-0.25, 1.25, fract(uProgress * 0.5));
    
    vec2 cellId = floor(uv / spacing);
    vec2 cellCenter = (cellId + 0.5) * spacing;

    
    
    float bend = 0.06 * sin(cellCenter.x * 3.0 + uProgress * 2.0)
               + 0.05 * (noise(cellCenter.x * 5.0 + uProgress * 1.5) - 0.5)
               + 0.03 * (hash(cellId) - 0.5);
    float band = exp(-pow((cellCenter.y + bend - bandCenter) / 0.12, 2.0));

    
    vec2 cell = fract(uv / spacing) - 0.5;
    cell = rotate(band * PI * 0.25) * cell;
    cell /= 1.0 + 0.25 * band;

    
    float thickness = 0.035;
    float armLength = 0.22;

    float d = min(
        sdBox(cell, vec2(armLength, thickness) * 0.5),
        sdBox(cell, vec2(thickness, armLength) * 0.5)
    );
    
    float aa = fwidth(d);
    float crossMask = 1.0 - smoothstep(-aa, aa, d);

    
    
    vec3 fg = mix(uFg, uFg + (uFg - uBg) * 0.35, band);
    
    
    vec3 accent = mix(uAccentEdge, uAccent, smoothstep(0.35, 0.9, band));
    fg = mix(fg, accent, smoothstep(0.0, 0.45, band) * 0.85);

    vec3 color = mix(uBg, fg, crossMask);

    gl_FragColor = vec4(color, 1.0);
}`,Tg=`varying vec2 vUv;
uniform float uProgress;

precision mediump float;

void main()
{
    vec3 newPos = position;
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPos, 1.0);
    vUv = uv;
}`,wg=`varying vec2 vUv;

precision highp float;

uniform float uAspect;
uniform float uProgress;
uniform float uTime;
uniform float uIsMobile;

uniform vec3 uBg;
uniform vec3 uFg;

uniform vec3 uAccentEdge;

float hash12(vec2 p)
{
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
}

float valueNoise(vec2 p)
{
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);

    float a = hash12(i);
    float b = hash12(i + vec2(1.0, 0.0));
    float c = hash12(i + vec2(0.0, 1.0));
    float d = hash12(i + vec2(1.0, 1.0));

    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p, int octaves)
{
    const mat2 octaveTurn = mat2(0.8, 0.6, -0.6, 0.8);
    float sum = 0.0;
    float amplitude = 0.5;
    float total = 0.0;
    
    for (int i = 0; i < 6; i++)
    {
        if (i >= octaves) break;
        sum += amplitude * valueNoise(p);
        total += amplitude;
        p = octaveTurn * p * 2.03 + 17.1;
        amplitude *= 0.5;
    }
    return sum / total;
}

float fbm(vec2 p)
{
    return fbm(p, 5);
}

const float LEVELS = 16.0;

const float INDEX_EVERY = 5.0;

float contour(float level, float halfWidth)
{
    
    float d = abs(fract(level - 0.5) - 0.5) / max(fwidth(level), 1e-4);
    return 1.0 - smoothstep(halfWidth - 0.5, halfWidth + 0.5, d);
}

void main()
{
    vec2 uv = vUv;
    uv.x *= uAspect;

    
    
    vec2 p = uv * 2.2 - vec2(0.0, uProgress * 0.25);
    
    p += 0.35 * vec2(fbm(p + 3.7, 2), fbm(p - 8.3, 2));
    
    float height = fbm(p, 3);

    
    float level = height * LEVELS - uProgress * 0.6;

    float minor = contour(level, 0.5);
    float index = contour(level / INDEX_EVERY, 0.8);

    
    vec3 color = mix(uBg, uFg, 0.1 * height);
    
    color = mix(color, uFg, minor * 0.5);
    vec3 indexColor = mix(uFg, uAccentEdge, 0.15);
    color = mix(color, indexColor, index * 0.8);

    gl_FragColor = vec4(color, 1.0);
}`,Ag=`varying vec2 vUv;
uniform float uProgress;

precision mediump float;

void main()
{
    vec3 newPos = position;
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPos, 1.0);
    vUv = uv;
}`,Cg=`varying vec2 vUv;

precision highp float;

uniform float uAspect;
uniform float uProgress;
uniform float uTime;
uniform float uIsMobile;

uniform vec3 uBg;
uniform vec3 uFg;

uniform vec3 uAccent;
uniform vec3 uAccentEdge;

float hash12(vec2 p)
{
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
}

float valueNoise(vec2 p)
{
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);

    float a = hash12(i);
    float b = hash12(i + vec2(1.0, 0.0));
    float c = hash12(i + vec2(0.0, 1.0));
    float d = hash12(i + vec2(1.0, 1.0));

    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p, int octaves)
{
    const mat2 octaveTurn = mat2(0.8, 0.6, -0.6, 0.8);
    float sum = 0.0;
    float amplitude = 0.5;
    float total = 0.0;
    
    for (int i = 0; i < 6; i++)
    {
        if (i >= octaves) break;
        sum += amplitude * valueNoise(p);
        total += amplitude;
        p = octaveTurn * p * 2.03 + 17.1;
        amplitude *= 0.5;
    }
    return sum / total;
}

float fbm(vec2 p)
{
    return fbm(p, 5);
}

const float CELL = 0.11;

const float HALF_WIDTH = 0.014;

const float FLIP_RATE = 0.3;

float tileLine(vec2 q)
{
    float d = min(
        abs(length(q - vec2(0.5)) - 0.5),
        abs(length(q + vec2(0.5)) - 0.5)
    );
    float aa = fwidth(d);
    return 1.0 - smoothstep(HALF_WIDTH - aa, HALF_WIDTH + aa, d);
}

void main()
{
    vec2 uv = vUv;
    uv.x *= uAspect;
    
    uv.y -= uProgress * 0.2;

    vec2 cellId = floor(uv / CELL);
    
    vec2 q = fract(uv / CELL) - 0.5;

    
    
    
    float phase = uProgress * FLIP_RATE + hash12(cellId + 7.3);
    float flips = floor(phase) + step(0.5, hash12(cellId));
    float fade = smoothstep(0.8, 1.0, fract(phase));

    
    float current = tileLine(mod(flips, 2.0) < 0.5 ? q : vec2(-q.x, q.y));
    float next = tileLine(mod(flips, 2.0) < 0.5 ? vec2(-q.x, q.y) : q);
    float line = mix(current, next, fade);

    
    float tint = smoothstep(0.55, 0.75, fbm(uv * 1.5 + 2.0, 2));
    vec3 accent = mix(uAccentEdge, uAccent, tint);
    vec3 fg = mix(uFg, uBg + accent * (uFg.g - uBg.g) * 1.4, tint * 0.7);

    gl_FragColor = vec4(mix(uBg, fg, line), 1.0);
}`,Rg=`varying vec2 vUv;
uniform float uProgress;

precision mediump float;

void main()
{
    vec3 newPos = position;
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPos, 1.0);
    vUv = uv;
}`,Pg=`varying vec2 vUv;

precision highp float;

uniform float uAspect;
uniform float uProgress;
uniform float uTime;
uniform float uIsMobile;

uniform vec3 uBg;
uniform vec3 uFg;

uniform vec3 uAccentEdge;

const float RING = 0.009;

const float TAU = 6.2831853;

float rings(float r)
{
    
    float d = abs(fract(r) - 0.5);
    float aa = fwidth(r);
    
    return smoothstep(0.3 - aa, 0.3 + aa, d);
}

void main()
{
    vec2 uv = vUv;
    uv.x *= uAspect;

    
    
    
    
    float stretch = 0.02 + 0.008 * sin(uProgress * 0.6);
    float angle = 0.6 + uProgress * 0.35;
    vec2 offset = 0.006 * vec2(cos(angle), sin(angle));
    
    vec2 origin = vec2(-0.35, 0.55);

    
    float rA = length(uv - origin + offset) / RING;
    float rB = length(uv - origin - offset) / (RING * (1.0 + stretch));

    
    
    float band = 0.5 - 0.5 * cos(TAU * (rA - rB));

    
    float fine = max(rings(rA), rings(rB));

    
    vec3 bandColor = mix(uFg, uBg + uAccentEdge * (uFg.g - uBg.g) * 1.3, 0.4);
    vec3 color = mix(uBg, bandColor, band * 0.6);
    color = mix(color, uFg, fine * mix(0.15, 0.4, band));

    gl_FragColor = vec4(color, 1.0);
}`,KE=`varying vec2 vUv;
uniform float uProgress;

precision mediump float;

void main()
{
    vec3 newPos = position;
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPos, 1.0);
    vUv = uv;
}`,jE=`varying vec2 vUv;

precision highp float;

uniform float uAspect;
uniform float uProgress;
uniform float uTime;
uniform float uIsMobile;

uniform vec3 uBg;
uniform vec3 uFg;

uniform vec3 uAccent;
uniform vec3 uAccentEdge;

float hash12(vec2 p)
{
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
}

float valueNoise(vec2 p)
{
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);

    float a = hash12(i);
    float b = hash12(i + vec2(1.0, 0.0));
    float c = hash12(i + vec2(0.0, 1.0));
    float d = hash12(i + vec2(1.0, 1.0));

    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p, int octaves)
{
    const mat2 octaveTurn = mat2(0.8, 0.6, -0.6, 0.8);
    float sum = 0.0;
    float amplitude = 0.5;
    float total = 0.0;
    
    for (int i = 0; i < 6; i++)
    {
        if (i >= octaves) break;
        sum += amplitude * valueNoise(p);
        total += amplitude;
        p = octaveTurn * p * 2.03 + 17.1;
        amplitude *= 0.5;
    }
    return sum / total;
}

float fbm(vec2 p)
{
    return fbm(p, 5);
}

const float TAU = 6.2831853;

vec3 starLayer(vec2 uv, float px, float cell, float density, float radius, float speed, float bright, float seed)
{
    uv.y -= uProgress * speed;
    vec2 id = floor(uv / cell);
    vec2 local = fract(uv / cell);

    float h = hash12(id + seed);
    if (h > density) return vec3(0.0);

    
    vec2 pos = 0.25 + 0.5 * vec2(hash12(id + seed + 1.7), hash12(id + seed + 4.1));
    float d = length(local - pos) * cell;

    
    float h2 = hash12(id + seed + 9.3);
    float level = mix(0.25, 1.0, h2 * h2 * h2);
    
    level *= 0.8 + 0.2 * sin(h2 * TAU * 7.0 + uProgress * 3.0);

    float r = radius * mix(0.7, 1.3, h2);
    float core = 1.0 - smoothstep(r - px, r + px, d);
    
    float halo = exp(-d / (r * 3.0)) * 0.12 * step(0.6, h2);

    
    vec3 tint = hash12(id + seed + 2.9) < 0.25 ? mix(uFg, uAccentEdge, 0.6) : uFg;
    return tint * (core + halo) * level * bright;
}

void main()
{
    vec2 uv = vUv;
    uv.x *= uAspect;

    
    float haze = smoothstep(0.45, 0.8, fbm(uv * 0.9 - vec2(0.0, uProgress * 0.03), 3));
    vec3 color = uBg + mix(uAccentEdge, uAccent, haze) * haze * 0.025;

    float px = fwidth(uv.y);

    
    color += starLayer(uv, px, 0.03, 0.45, 0.0011, 0.03, 0.45, 0.0);
    color += starLayer(uv, px, 0.06, 0.35, 0.0015, 0.1, 0.7, 31.0);
    color += starLayer(uv, px, 0.13, 0.3, 0.002, 0.25, 1.0, 57.0);

    gl_FragColor = vec4(color, 1.0);
}`,ZE=`varying vec2 vUv;
uniform float uProgress;

precision mediump float;

void main()
{
    vec3 newPos = position;
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPos, 1.0);
    vUv = uv;
}`,JE=`varying vec2 vUv;

precision highp float;

uniform float uAspect;
uniform float uProgress;
uniform float uTime;
uniform float uIsMobile;

uniform float uBrightness;
uniform float uSaturation;

float hash12(vec2 p)
{
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
}

float valueNoise(vec2 p)
{
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);

    float a = hash12(i);
    float b = hash12(i + vec2(1.0, 0.0));
    float c = hash12(i + vec2(0.0, 1.0));
    float d = hash12(i + vec2(1.0, 1.0));

    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p, int octaves)
{
    const mat2 octaveTurn = mat2(0.8, 0.6, -0.6, 0.8);
    float sum = 0.0;
    float amplitude = 0.5;
    float total = 0.0;
    
    for (int i = 0; i < 6; i++)
    {
        if (i >= octaves) break;
        sum += amplitude * valueNoise(p);
        total += amplitude;
        p = octaveTurn * p * 2.03 + 17.1;
        amplitude *= 0.5;
    }
    return sum / total;
}

float fbm(vec2 p)
{
    return fbm(p, 5);
}

const vec3 PINK = vec3(1.0, 0.55, 0.64);
const vec3 ORANGE = vec3(1.0, 0.55, 0.0);
const vec3 MAIZE = vec3(1.0, 0.95, 0.4);
const vec3 BABYBLUE = vec3(0.5, 0.8, 0.96);
const vec3 PURPLEBLUE = vec3(0.4, 0.4, 0.8);

vec3 skyState(float i, float y)
{
    if (i < 0.5) return mix(PINK, MAIZE, clamp(y - 0.5, 0.0, 1.0));
    if (i < 1.5) return mix(ORANGE, BABYBLUE, clamp(y + 0.2, 0.0, 1.0));
    if (i < 2.5) return mix(BABYBLUE, PURPLEBLUE, clamp(y - 0.1, 0.0, 1.0));
    return mix(PURPLEBLUE, PINK, clamp(0.5 - y, 0.0, 1.0));
}

void main()
{
    float y = vUv.y;

    
    float t = fract(uProgress * 0.2 + 0.7) * 4.0;
    float i = floor(t);
    vec3 sky = mix(skyState(i, y), skyState(mod(i + 1.0, 4.0), y), fract(t));

    
    
    float grey = dot(sky, vec3(0.299, 0.587, 0.114));
    sky = mix(vec3(grey), sky, uSaturation);
    sky *= uBrightness * mix(0.6, 1.0, smoothstep(0.0, 0.8, y));

    
    vec2 uv = vUv;
    uv.x *= uAspect;
    float glow = exp(-pow(length((uv - vec2(0.5 * uAspect, -0.15)) * vec2(0.6, 1.4)), 2.0) * 3.0);
    sky += skyState(i, 0.0) * glow * uBrightness * 0.35;

    
    sky += (hash12(gl_FragCoord.xy) - 0.5) / 255.0;

    gl_FragColor = vec4(sky, 1.0);
}`,Lg=`varying vec2 vUv;
uniform float uProgress;

precision mediump float;

void main()
{
    vec3 newPos = position;
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPos, 1.0);
    vUv = uv;
}`,Ig=`varying vec2 vUv;

precision highp float;

uniform float uAspect;
uniform float uProgress;
uniform float uTime;
uniform float uIsMobile;

uniform vec3 uBg;
uniform vec3 uFg;

uniform vec3 uAccent;
uniform vec3 uAccentEdge;

float hash12(vec2 p)
{
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
}

float valueNoise(vec2 p)
{
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);

    float a = hash12(i);
    float b = hash12(i + vec2(1.0, 0.0));
    float c = hash12(i + vec2(0.0, 1.0));
    float d = hash12(i + vec2(1.0, 1.0));

    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p, int octaves)
{
    const mat2 octaveTurn = mat2(0.8, 0.6, -0.6, 0.8);
    float sum = 0.0;
    float amplitude = 0.5;
    float total = 0.0;
    
    for (int i = 0; i < 6; i++)
    {
        if (i >= octaves) break;
        sum += amplitude * valueNoise(p);
        total += amplitude;
        p = octaveTurn * p * 2.03 + 17.1;
        amplitude *= 0.5;
    }
    return sum / total;
}

float fbm(vec2 p)
{
    return fbm(p, 5);
}

const float ROWS_DESKTOP = 60.0;
const float ROWS_MOBILE = 48.0;
const vec2 CELL_DOTS = vec2(6.0, 9.0);

const float LEVELS = 10.0;

const float ROWS_PER_SCREEN = 15.0;

vec2 glyph(float level)
{
    if (level < 0.5) return vec2(0.0, 0.0);              
    if (level < 1.5) return vec2(0.0, 396.0);            
    if (level < 2.5) return vec2(31.0, 0.0);             
    if (level < 3.5) return vec2(12672.0, 12672.0);      
    if (level < 4.5) return vec2(4255.0, 4224.0);        
    if (level < 5.5) return vec2(992.0, 31744.0);        
    if (level < 6.5) return vec2(4782.0, 21632.0);       
    if (level < 7.5) return vec2(812100.0, 8803.0);      
    if (level < 8.5) return vec2(338922.0, 32074.0);     
    return vec2(476917.0, 24078.0);                      
}

float glyphBit(vec2 bits, float col, float row)
{
    float pack = row < 3.5 ? bits.x : bits.y;
    float rowInPack = row < 3.5 ? row : row - 4.0;
    float rowsBelow = (row < 3.5 ? 3.0 : 2.0) - rowInPack;
    float rowBits = mod(floor(pack / exp2(5.0 * rowsBelow)), 32.0);
    return mod(floor(rowBits / exp2(4.0 - col)), 2.0);
}

void main()
{
    vec2 uv = vUv;
    uv.x *= uAspect;

    
    float px = fwidth(uv.y);

    float rows = mix(ROWS_DESKTOP, ROWS_MOBILE, uIsMobile);
    vec2 cellSize = vec2(CELL_DOTS.x / CELL_DOTS.y, 1.0) / rows;

    
    vec2 screenCell = floor(vec2(uv.x, 1.0 - uv.y) / cellSize);
    vec2 local = fract(vec2(uv.x, 1.0 - uv.y) / cellSize);

    
    vec2 cell = screenCell + vec2(0.0, floor(uProgress * ROWS_PER_SCREEN));

    
    
    float redraw = floor(uProgress * 3.0 + hash12(vec2(cell.y, 7.3)));

    
    
    vec2 p = (cell + 0.5) * cellSize * vec2(1.0, -1.0) * 2.2;
    float field = fbm(p + vec2(redraw * 0.035, redraw * 0.02), 3);
    
    float light = smoothstep(0.34, 0.74, field);

    
    float jitter = hash12(cell + redraw * 13.1) - 0.5;
    float level = clamp(floor(light * LEVELS + jitter * 1.2), 0.0, LEVELS - 1.0);

    
    vec2 dotPos = local * CELL_DOTS;
    vec2 dotId = floor(dotPos);
    float col = dotId.x;
    float row = dotId.y - 1.0;
    float inGlyph = step(0.0, row) * step(row, 6.0) * step(col, 4.0);
    float lit = inGlyph * glyphBit(glyph(level), col, clamp(row, 0.0, 6.0));

    
    float dotSize = cellSize.y / CELL_DOTS.y;
    vec2 d = abs(fract(dotPos) - 0.5) * dotSize;
    float sd = length(max(d - dotSize * 0.22, 0.0)) - dotSize * 0.18;
    float dotMask = 1.0 - smoothstep(-px * 0.5, px * 0.5, sd);

    
    float strength = mix(0.55, 1.0, level / (LEVELS - 1.0));
    vec3 accent = mix(uAccentEdge, uAccent, light);
    
    
    float delta = uFg.g - uBg.g;
    vec3 tint = uBg + (delta > 0.0 ? accent : accent - 1.0) * abs(delta);
    vec3 fg = mix(uFg, tint, 0.35 * light);

    vec3 color = mix(uBg, fg, lit * dotMask * strength);
    gl_FragColor = vec4(color, 1.0);
}`,QE=`varying vec2 vUv;
uniform float uProgress;

precision mediump float;

void main()
{
    vec3 newPos = position;
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPos, 1.0);
    vUv = uv;
}`,eT=`varying vec2 vUv;

precision highp float;

uniform float uAspect;
uniform float uProgress;
uniform float uTime;
uniform float uIsMobile;

uniform vec3 uBg;
uniform vec3 uTeal;
uniform vec3 uViolet;

float hash12(vec2 p)
{
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
}

float valueNoise(vec2 p)
{
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);

    float a = hash12(i);
    float b = hash12(i + vec2(1.0, 0.0));
    float c = hash12(i + vec2(0.0, 1.0));
    float d = hash12(i + vec2(1.0, 1.0));

    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p, int octaves)
{
    const mat2 octaveTurn = mat2(0.8, 0.6, -0.6, 0.8);
    float sum = 0.0;
    float amplitude = 0.5;
    float total = 0.0;
    
    for (int i = 0; i < 6; i++)
    {
        if (i >= octaves) break;
        sum += amplitude * valueNoise(p);
        total += amplitude;
        p = octaveTurn * p * 2.03 + 17.1;
        amplitude *= 0.5;
    }
    return sum / total;
}

float fbm(vec2 p)
{
    return fbm(p, 5);
}

float curtain(vec2 uv, float baseY, float height, float t, float seed)
{
    
    float warp = fbm(vec2(uv.x * 0.6 + t * 0.3, seed + t * 0.1), 3);
    float edgeY = baseY
        + 0.35 * (fbm(vec2(uv.x * 0.9 + warp * 1.5 - t * 0.2, seed + 3.7), 3) - 0.5)
        + 0.02 * sin(uv.x * 7.0 + t * 1.3 + seed);

    float above = uv.y - edgeY;
    
    float body = smoothstep(-0.03, 0.015, above) * exp(-max(above, 0.0) / height);

    
    
    float rx = (uv.x + warp * 0.4 + above * 0.3) - t * 0.05;
    float rays = 0.6 * valueNoise(vec2(rx * 14.0, seed)) + 0.4 * valueNoise(vec2(rx * 37.0, seed + 5.0));
    rays = mix(0.3, 1.0, smoothstep(0.25, 0.8, rays));

    
    float strength = smoothstep(0.25, 0.7, fbm(vec2(uv.x * 0.7 - t * 0.15, seed + 9.1), 2));

    return body * rays * strength;
}

void main()
{
    vec2 uv = vUv;
    uv.x *= uAspect;

    
    float t = uTime * 0.015 + uProgress * 0.6;

    
    
    float top = curtain(uv, 0.74, 0.12, t, 0.0);
    float bottom = curtain(uv, 0.02, 0.09, t * 0.8, 21.0);
    
    top *= smoothstep(0.55, 0.8, uv.y);
    bottom *= 1.0 - smoothstep(0.15, 0.4, uv.y);

    
    vec3 topColor = mix(uTeal, uViolet, smoothstep(0.85, 1.05, uv.y) * 0.6);
    vec3 bottomColor = mix(uViolet, uTeal, smoothstep(0.0, 0.25, uv.y) * 0.35);

    vec3 color = uBg + topColor * top + bottomColor * bottom;

    
    color += (hash12(gl_FragCoord.xy) - 0.5) / 255.0;

    gl_FragColor = vec4(color, 1.0);
}`,Dg=`varying vec2 vUv;
uniform float uProgress;

precision mediump float;

void main()
{
    vec3 newPos = position;
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPos, 1.0);
    vUv = uv;
}`,Ug=`varying vec2 vUv;

precision highp float;

uniform float uAspect;
uniform float uProgress;
uniform float uTime;
uniform float uIsMobile;

uniform vec3 uBg;
uniform vec3 uFg;

float hash12(vec2 p)
{
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
}

float valueNoise(vec2 p)
{
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);

    float a = hash12(i);
    float b = hash12(i + vec2(1.0, 0.0));
    float c = hash12(i + vec2(0.0, 1.0));
    float d = hash12(i + vec2(1.0, 1.0));

    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p, int octaves)
{
    const mat2 octaveTurn = mat2(0.8, 0.6, -0.6, 0.8);
    float sum = 0.0;
    float amplitude = 0.5;
    float total = 0.0;
    
    for (int i = 0; i < 6; i++)
    {
        if (i >= octaves) break;
        sum += amplitude * valueNoise(p);
        total += amplitude;
        p = octaveTurn * p * 2.03 + 17.1;
        amplitude *= 0.5;
    }
    return sum / total;
}

float fbm(vec2 p)
{
    return fbm(p, 5);
}

const float CELL = 0.025;

const float MAJOR = 5.0;

const float MINOR_WIDTH = 0.5;
const float MAJOR_WIDTH = 0.9;

const float MINOR_INK = 0.4;
const float MAJOR_INK = 0.85;

float gridLines(vec2 g, float halfWidth)
{
    
    vec2 d = abs(fract(g - 0.5) - 0.5) / max(fwidth(g), 1e-4);
    vec2 line = 1.0 - smoothstep(halfWidth - 0.5, halfWidth + 0.5, d);
    return max(line.x, line.y);
}

void main()
{
    vec2 uv = vUv;
    uv.x *= uAspect;

    
    vec2 p = uv + vec2(0.0, -uProgress * 0.25);

    float minor = gridLines(p / CELL, MINOR_WIDTH);
    float major = gridLines(p / (CELL * MAJOR), MAJOR_WIDTH);

    
    float evenness = mix(0.75, 1.0, valueNoise(p * 9.0));
    float ink = max(minor * MINOR_INK, major * MAJOR_INK) * evenness;

    vec3 color = mix(uBg, uFg, ink);

    
    
    float mottle = fbm(p * 2.5, 3) - 0.5;
    float grain = hash12(gl_FragCoord.xy) - 0.5;
    color *= 1.0 + mottle * 0.06 + grain * 0.025;

    gl_FragColor = vec4(color, 1.0);
}`,Ng=`varying vec2 vUv;
uniform float uProgress;

precision mediump float;

void main()
{
    vec3 newPos = position;
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPos, 1.0);
    vUv = uv;
}`,Fg=`varying vec2 vUv;

precision highp float;

uniform float uAspect;
uniform float uProgress;
uniform float uTime;
uniform float uIsMobile;

uniform vec3 uBg;
uniform vec3 uFg;

uniform vec3 uAccent;
uniform vec3 uAccentEdge;

float hash12(vec2 p)
{
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
}

float valueNoise(vec2 p)
{
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);

    float a = hash12(i);
    float b = hash12(i + vec2(1.0, 0.0));
    float c = hash12(i + vec2(0.0, 1.0));
    float d = hash12(i + vec2(1.0, 1.0));

    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p, int octaves)
{
    const mat2 octaveTurn = mat2(0.8, 0.6, -0.6, 0.8);
    float sum = 0.0;
    float amplitude = 0.5;
    float total = 0.0;
    
    for (int i = 0; i < 6; i++)
    {
        if (i >= octaves) break;
        sum += amplitude * valueNoise(p);
        total += amplitude;
        p = octaveTurn * p * 2.03 + 17.1;
        amplitude *= 0.5;
    }
    return sum / total;
}

float fbm(vec2 p)
{
    return fbm(p, 5);
}

const float TAU = 6.2831853;

const float CELL = 0.16;

const float TINT = 0.5;

const float SATURATION = 0.8;

vec2 seedPoint(vec2 id)
{
    vec2 h = vec2(hash12(id), hash12(id + 17.3));
    return 0.5 + 0.32 * sin(h * TAU + uProgress * mix(vec2(0.4), vec2(0.9), h.yx));
}

float voronoi(vec2 x, out vec2 cellId, out vec2 toSeed)
{
    vec2 n = floor(x);
    vec2 f = fract(x);

    vec2 mg = vec2(0.0);
    vec2 mr = vec2(0.0);
    float md = 8.0;
    for (int j = -1; j <= 1; j++)
    for (int i = -1; i <= 1; i++)
    {
        vec2 g = vec2(float(i), float(j));
        vec2 r = g + seedPoint(n + g) - f;
        float d = dot(r, r);
        if (d < md)
        {
            md = d;
            mr = r;
            mg = g;
        }
    }

    md = 8.0;
    for (int j = -2; j <= 2; j++)
    for (int i = -2; i <= 2; i++)
    {
        vec2 g = mg + vec2(float(i), float(j));
        vec2 r = g + seedPoint(n + g) - f;
        if (dot(mr - r, mr - r) > 1e-5)
            md = min(md, dot(0.5 * (mr + r), normalize(r - mr)));
    }

    cellId = n + mg;
    toSeed = mr;
    return md;
}

void main()
{
    vec2 uv = vUv;
    uv.x *= uAspect;

    
    vec2 p = (uv - vec2(0.0, uProgress * 0.2)) / CELL;
    
    float px = fwidth(p.y);

    vec2 cellId;
    vec2 toSeed;
    float edge = voronoi(p, cellId, toSeed);

    
    
    float h = hash12(cellId + 3.1);
    vec3 accent = mix(uAccentEdge, uAccent, 0.5 + 0.5 * sin(h * TAU + uProgress * 0.6));
    float grey = dot(accent, vec3(0.299, 0.587, 0.114));
    accent = mix(vec3(grey), accent, SATURATION);
    float amount = TINT * step(0.25, hash12(cellId + 8.7));

    
    amount *= mix(0.6, 1.0, smoothstep(0.0, 0.7, length(toSeed)));
    amount *= mix(0.7, 1.0, valueNoise(p * 2.3 + h * 10.0));

    
    
    float delta = uFg.g - uBg.g;
    vec3 color = uBg + (delta > 0.0 ? accent : accent - 1.0) * abs(delta) * amount;

    
    float line = 1.0 - smoothstep(0.6 * px, 1.6 * px, edge);
    float glow = exp(-edge / 0.06) * 0.15;
    color = mix(color, uFg, clamp(line + glow, 0.0, 1.0));

    
    color += (hash12(gl_FragCoord.xy) - 0.5) / 255.0;

    gl_FragColor = vec4(color, 1.0);
}`,Og=`varying vec2 vUv;
uniform float uProgress;

precision mediump float;

void main()
{
    vec3 newPos = position;
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPos, 1.0);
    vUv = uv;
}`,kg=`varying vec2 vUv;

precision highp float;

uniform float uAspect;
uniform float uProgress;
uniform float uTime;
uniform float uIsMobile;

uniform vec3 uBg;
uniform vec3 uFg;

uniform vec3 uAccent;
uniform vec3 uAccentEdge;

float hash12(vec2 p)
{
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
}

float valueNoise(vec2 p)
{
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);

    float a = hash12(i);
    float b = hash12(i + vec2(1.0, 0.0));
    float c = hash12(i + vec2(0.0, 1.0));
    float d = hash12(i + vec2(1.0, 1.0));

    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p, int octaves)
{
    const mat2 octaveTurn = mat2(0.8, 0.6, -0.6, 0.8);
    float sum = 0.0;
    float amplitude = 0.5;
    float total = 0.0;
    
    for (int i = 0; i < 6; i++)
    {
        if (i >= octaves) break;
        sum += amplitude * valueNoise(p);
        total += amplitude;
        p = octaveTurn * p * 2.03 + 17.1;
        amplitude *= 0.5;
    }
    return sum / total;
}

float fbm(vec2 p)
{
    return fbm(p, 5);
}

const int MAX_ITER = 80;

const float BAILOUT = 256.0;

vec2 cmul(vec2 a, vec2 b)
{
    return vec2(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);
}

vec2 juliaC(float progress)
{
    float theta = 2.1 + progress * 0.25;
    vec2 e1 = vec2(cos(theta), sin(theta));
    vec2 e2 = vec2(cos(2.0 * theta), sin(2.0 * theta));
    
    vec2 edge = 0.5 * e1 - 0.25 * e2;
    float r = 0.99 + 0.025 * sin(progress * 0.7);
    return edge * r;
}

void main()
{
    vec2 uv = vUv;
    uv.x *= uAspect;

    
    
    float scale = mix(2.8, 3.6, uIsMobile);
    vec2 p = (uv - vec2(0.5 * uAspect, 0.5)) * scale;
    float a = uProgress * 0.04;
    p = mat2(cos(a), sin(a), -sin(a), cos(a)) * p;

    
    float px = fwidth(p.y);

    vec2 c = juliaC(uProgress);
    vec2 z = p;
    vec2 dz = vec2(1.0, 0.0);
    float n = 0.0;
    float zz = dot(z, z);
    for (int i = 0; i < MAX_ITER; i++)
    {
        if (zz > BAILOUT) break;
        dz = 2.0 * cmul(z, dz);
        z = cmul(z, z) + c;
        zz = dot(z, z);
        n += 1.0;
    }
    float escaped = step(BAILOUT, zz);
    
    
    float zzSafe = max(zz, BAILOUT);

    
    float dist = 0.25 * sqrt(zzSafe / max(dot(dz, dz), 1e-20)) * log(zzSafe);
    float distPx = dist / px;

    
    float line = escaped * (1.0 - smoothstep(0.5, 1.5, distPx));
    float glow = escaped * exp(-dist / 0.04);

    
    
    float smoothN = n - log2(log2(zzSafe)) + 3.0;
    float bands = smoothN * 0.5;
    float bandPx = abs(fract(bands - 0.5) - 0.5) / max(fwidth(bands), 1e-4);
    float contour = escaped * (1.0 - smoothstep(0.3, 1.3, bandPx));
    contour *= 1.0 - smoothstep(0.08, 0.3, fwidth(bands));
    
    contour *= smoothstep(14.0, 4.0, smoothN);

    
    float fill = 1.0 - escaped;

    
    
    float delta = uFg.g - uBg.g;
    vec3 accent = mix(uAccentEdge, uAccent, glow);
    vec3 tint = (delta > 0.0 ? accent : accent - 1.0) * abs(delta);

    vec3 color = uBg;
    color += tint * (glow * 0.35 + fill * 0.12);
    color += (uFg - uBg) * contour * 0.3;
    color = mix(color, uFg, line * 0.9);

    
    color += (hash12(gl_FragCoord.xy) - 0.5) / 255.0;

    gl_FragColor = vec4(color, 1.0);
}`;const et=(n,e,t)=>new Pt(new qe(n,e,t)),Is={pink:new qe(1,.55,.64),maize:new qe(1,.95,.4),babyblue:new qe(.5,.8,.96),purpleblue:new qe(.4,.4,.8)},tT={about:{edge:Is.babyblue,center:Is.purpleblue},writing:{edge:Is.purpleblue,center:Is.pink},projects:{edge:Is.maize,center:Is.pink,light:{edge:new qe(.85,.66,.1)}}};function Io(n,e){const{light:t,...i}=tT[n];return e==="light"?{...i,...t}:i}const Bg=[];function Dt(n){return Bg.push(n),n}const nT=Dt({id:"sunset",name:"Sunset",vertexShader:XE,fragmentShader:$E,mode:"dark"}),iT=Dt({id:"dark_dither",name:"Dark Dither",vertexShader:qE,fragmentShader:YE,mode:"dark",uniforms:{uBg:et(.025,.025,.025),uFg:et(.13,.13,.13)}}),rT=Dt({id:"light_crosses",name:"Light Crosses",vertexShader:bg,fragmentShader:Eg,mode:"light",uniforms:{uBg:et(.92,.92,.92),uFg:et(.7,.7,.7)}}),sT=Dt({id:"dark_crosses",name:"Dark Crosses",vertexShader:bg,fragmentShader:Eg,mode:"dark",uniforms:{uBg:et(.02,.02,.02),uFg:et(.3,.3,.3)}}),oT=Dt({id:"light_topography",name:"Light Topography",vertexShader:Tg,fragmentShader:wg,mode:"light",uniforms:{uBg:et(.92,.91,.89),uFg:et(.66,.65,.63)}}),aT=Dt({id:"dark_topography",name:"Dark Topography",vertexShader:Tg,fragmentShader:wg,mode:"dark",uniforms:{uBg:et(.02,.02,.02),uFg:et(.24,.24,.24)}});Dt({id:"light_truchet",name:"Light Truchet",vertexShader:Ag,fragmentShader:Cg,mode:"light",uniforms:{uBg:et(.92,.92,.91),uFg:et(.7,.7,.69)}});Dt({id:"dark_truchet",name:"Dark Truchet",vertexShader:Ag,fragmentShader:Cg,mode:"dark",uniforms:{uBg:et(.02,.02,.02),uFg:et(.2,.2,.2)}});const lT=Dt({id:"light_moire",name:"Light Moiré",vertexShader:Rg,fragmentShader:Pg,mode:"light",uniforms:{uBg:et(.92,.92,.91),uFg:et(.76,.76,.75)}}),cT=Dt({id:"dark_moire",name:"Dark Moiré",vertexShader:Rg,fragmentShader:Pg,mode:"dark",uniforms:{uBg:et(.02,.02,.02),uFg:et(.13,.13,.13)}}),uT=Dt({id:"starfield",name:"Starfield",vertexShader:KE,fragmentShader:jE,mode:"dark",uniforms:{uBg:et(.012,.014,.022),uFg:et(.75,.76,.8)}}),fT=Dt({id:"dusk",name:"Dusk",vertexShader:ZE,fragmentShader:JE,mode:"dark",uniforms:{uBrightness:new Pt(.2),uSaturation:new Pt(.7)}}),dT=Dt({id:"light_ascii",name:"Light ASCII",vertexShader:Lg,fragmentShader:Ig,mode:"light",uniforms:{uBg:et(.92,.92,.91),uFg:et(.82,.82,.81)}}),hT=Dt({id:"dark_ascii",name:"Dark ASCII",vertexShader:Lg,fragmentShader:Ig,mode:"dark",uniforms:{uBg:et(.02,.02,.02),uFg:et(.12,.12,.12)}}),pT=Dt({id:"aurora",name:"Aurora",vertexShader:QE,fragmentShader:eT,mode:"dark",animated:!0,uniforms:{uBg:et(.012,.015,.024),uTeal:et(.025,.16,.13),uViolet:et(.1,.05,.16)}}),mT=Dt({id:"graph_paper",name:"Graph Paper",vertexShader:Dg,fragmentShader:Ug,mode:"light",uniforms:{uBg:et(.94,.93,.9),uFg:et(.62,.76,.8)}}),gT=Dt({id:"blueprint",name:"Blueprint",vertexShader:Dg,fragmentShader:Ug,mode:"dark",uniforms:{uBg:et(.035,.075,.15),uFg:et(.3,.42,.58)}}),_T=Dt({id:"light_voronoi",name:"Light Voronoi",vertexShader:Ng,fragmentShader:Fg,mode:"light",uniforms:{uBg:et(.92,.92,.91),uFg:et(.74,.74,.73)}}),vT=Dt({id:"dark_voronoi",name:"Dark Voronoi",vertexShader:Ng,fragmentShader:Fg,mode:"dark",uniforms:{uBg:et(.025,.025,.03),uFg:et(.15,.15,.16)}}),xT=Dt({id:"light_julia",name:"Light Julia",vertexShader:Og,fragmentShader:kg,mode:"light",uniforms:{uBg:et(.92,.92,.91),uFg:et(.7,.7,.69)}}),yT=Dt({id:"dark_julia",name:"Dark Julia",vertexShader:Og,fragmentShader:kg,mode:"dark",uniforms:{uBg:et(.02,.02,.025),uFg:et(.17,.17,.18)}}),zg=[nT,iT,rT,sT,oT,aT,lT,cT,uT,fT,dT,hT,pT,mT,gT,_T,vT,xT,yT];Bg.filter(n=>!zg.includes(n)).map(n=>({...n,name:`${n.name} (dev)`}));const gl=zg,Vg="themeId",ST="dark_crosses";function MT(){const n=Math.max(0,gl.findIndex(e=>e.id===ST));try{const e=gl.findIndex(t=>t.id===localStorage.getItem(Vg));return e===-1?n:e}catch{return n}}const Hu=Fe(MT()),$t=Kt(()=>gl[Hu.value]);function bT(){Hu.value=(Hu.value+1)%gl.length}_i($t,n=>{try{localStorage.setItem(Vg,n.id)}catch{}});function Li(n){if(n===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return n}function Hg(n,e){n.prototype=Object.create(e.prototype),n.prototype.constructor=n,n.__proto__=e}/*!
 * GSAP 3.12.5
 * https://gsap.com
 *
 * @license Copyright 2008-2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for
 * Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
*/var kn={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},to={duration:.5,overwrite:!1,delay:0},Wf,nn,Mt,Xn=1e8,gt=1/Xn,Gu=Math.PI*2,ET=Gu/4,TT=0,Gg=Math.sqrt,wT=Math.cos,AT=Math.sin,Wt=function(e){return typeof e=="string"},Rt=function(e){return typeof e=="function"},zi=function(e){return typeof e=="number"},Xf=function(e){return typeof e>"u"},Si=function(e){return typeof e=="object"},vn=function(e){return e!==!1},$f=function(){return typeof window<"u"},Ba=function(e){return Rt(e)||Wt(e)},Wg=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},rn=Array.isArray,Wu=/(?:-?\.?\d|\.)+/gi,Xg=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Ns=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Dc=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,$g=/[+-]=-?[.\d]+/,qg=/[^,'"\[\]\s]+/gi,CT=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Et,ci,Xu,qf,Bn={},_l={},Yg,Kg=function(e){return(_l=os(e,Bn))&&En},Yf=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},Ho=function(e,t){return!t&&console.warn(e)},jg=function(e,t){return e&&(Bn[e]=t)&&_l&&(_l[e]=t)||Bn},Go=function(){return 0},RT={suppressEvents:!0,isStart:!0,kill:!1},tl={suppressEvents:!0,kill:!1},PT={suppressEvents:!0},Kf={},hr=[],$u={},Zg,Ln={},Uc={},Qh=30,nl=[],jf="",Zf=function(e){var t=e[0],i,r;if(Si(t)||Rt(t)||(e=[e]),!(i=(t._gsap||{}).harness)){for(r=nl.length;r--&&!nl[r].targetTest(t););i=nl[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new S_(e[r],i)))||e.splice(r,1);return e},Qr=function(e){return e._gsap||Zf($n(e))[0]._gsap},Jg=function(e,t,i){return(i=e[t])&&Rt(i)?e[t]():Xf(i)&&e.getAttribute&&e.getAttribute(t)||i},xn=function(e,t){return(e=e.split(",")).forEach(t)||e},Lt=function(e){return Math.round(e*1e5)/1e5||0},Ht=function(e){return Math.round(e*1e7)/1e7||0},Ws=function(e,t){var i=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),i==="+"?e+r:i==="-"?e-r:i==="*"?e*r:e/r},LT=function(e,t){for(var i=t.length,r=0;e.indexOf(t[r])<0&&++r<i;);return r<i},vl=function(){var e=hr.length,t=hr.slice(0),i,r;for($u={},hr.length=0,i=0;i<e;i++)r=t[i],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},Qg=function(e,t,i,r){hr.length&&!nn&&vl(),e.render(t,i,nn&&t<0&&(e._initted||e._startAt)),hr.length&&!nn&&vl()},e_=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(qg).length<2?t:Wt(e)?e.trim():e},t_=function(e){return e},qn=function(e,t){for(var i in t)i in e||(e[i]=t[i]);return e},IT=function(e){return function(t,i){for(var r in i)r in t||r==="duration"&&e||r==="ease"||(t[r]=i[r])}},os=function(e,t){for(var i in t)e[i]=t[i];return e},ep=function n(e,t){for(var i in t)i!=="__proto__"&&i!=="constructor"&&i!=="prototype"&&(e[i]=Si(t[i])?n(e[i]||(e[i]={}),t[i]):t[i]);return e},xl=function(e,t){var i={},r;for(r in e)r in t||(i[r]=e[r]);return i},Do=function(e){var t=e.parent||Et,i=e.keyframes?IT(rn(e.keyframes)):qn;if(vn(e.inherit))for(;t;)i(e,t.vars.defaults),t=t.parent||t._dp;return e},DT=function(e,t){for(var i=e.length,r=i===t.length;r&&i--&&e[i]===t[i];);return i<0},n_=function(e,t,i,r,s){var o=e[r],a;if(s)for(a=t[s];o&&o[s]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[i],e[i]=t),t._next?t._next._prev=t:e[r]=t,t._prev=o,t.parent=t._dp=e,t},Xl=function(e,t,i,r){i===void 0&&(i="_first"),r===void 0&&(r="_last");var s=t._prev,o=t._next;s?s._next=o:e[i]===t&&(e[i]=o),o?o._prev=s:e[r]===t&&(e[r]=s),t._next=t._prev=t.parent=null},yr=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},es=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var i=e;i;)i._dirty=1,i=i.parent;return e},UT=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},qu=function(e,t,i,r){return e._startAt&&(nn?e._startAt.revert(tl):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},NT=function n(e){return!e||e._ts&&n(e.parent)},tp=function(e){return e._repeat?no(e._tTime,e=e.duration()+e._rDelay)*e:0},no=function(e,t){var i=Math.floor(e/=t);return e&&i===e?i-1:i},yl=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},$l=function(e){return e._end=Ht(e._start+(e._tDur/Math.abs(e._ts||e._rts||gt)||0))},ql=function(e,t){var i=e._dp;return i&&i.smoothChildTiming&&e._ts&&(e._start=Ht(i._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),$l(e),i._dirty||es(i,e)),e},i_=function(e,t){var i;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(i=yl(e.rawTime(),t),(!t._dur||oa(0,t.totalDuration(),i)-t._tTime>gt)&&t.render(i,!0)),es(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(i=e;i._dp;)i.rawTime()>=0&&i.totalTime(i._tTime),i=i._dp;e._zTime=-gt}},pi=function(e,t,i,r){return t.parent&&yr(t),t._start=Ht((zi(i)?i:i||e!==Et?Hn(e,i,t):e._time)+t._delay),t._end=Ht(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),n_(e,t,"_first","_last",e._sort?"_start":0),Yu(t)||(e._recent=t),r||i_(e,t),e._ts<0&&ql(e,e._tTime),e},r_=function(e,t){return(Bn.ScrollTrigger||Yf("scrollTrigger",t))&&Bn.ScrollTrigger.create(t,e)},s_=function(e,t,i,r,s){if(Qf(e,t,s),!e._initted)return 1;if(!i&&e._pt&&!nn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&Zg!==Dn.frame)return hr.push(e),e._lazy=[s,r],1},FT=function n(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||n(t))},Yu=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},OT=function(e,t,i,r){var s=e.ratio,o=t<0||!t&&(!e._start&&FT(e)&&!(!e._initted&&Yu(e))||(e._ts<0||e._dp._ts<0)&&!Yu(e))?0:1,a=e._rDelay,l=0,c,u,f;if(a&&e._repeat&&(l=oa(0,e._tDur,t),u=no(l,a),e._yoyo&&u&1&&(o=1-o),u!==no(e._tTime,a)&&(s=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==s||nn||r||e._zTime===gt||!t&&e._zTime){if(!e._initted&&s_(e,t,r,i,l))return;for(f=e._zTime,e._zTime=t||(i?gt:0),i||(i=t&&!f),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,c=e._pt;c;)c.r(o,c.d),c=c._next;t<0&&qu(e,t,i,!0),e._onUpdate&&!i&&Fn(e,"onUpdate"),l&&e._repeat&&!i&&e.parent&&Fn(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&yr(e,1),!i&&!nn&&(Fn(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},kT=function(e,t,i){var r;if(i>t)for(r=e._first;r&&r._start<=i;){if(r.data==="isPause"&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=i;){if(r.data==="isPause"&&r._start<t)return r;r=r._prev}},io=function(e,t,i,r){var s=e._repeat,o=Ht(t)||0,a=e._tTime/e._tDur;return a&&!r&&(e._time*=o/e._dur),e._dur=o,e._tDur=s?s<0?1e10:Ht(o*(s+1)+e._rDelay*s):o,a>0&&!r&&ql(e,e._tTime=e._tDur*a),e.parent&&$l(e),i||es(e.parent,e),e},np=function(e){return e instanceof un?es(e):io(e,e._dur)},BT={_start:0,endTime:Go,totalDuration:Go},Hn=function n(e,t,i){var r=e.labels,s=e._recent||BT,o=e.duration()>=Xn?s.endTime(!1):e._dur,a,l,c;return Wt(t)&&(isNaN(t)||t in r)?(l=t.charAt(0),c=t.substr(-1)==="%",a=t.indexOf("="),l==="<"||l===">"?(a>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(a<0?s:i).totalDuration()/100:1)):a<0?(t in r||(r[t]=o),r[t]):(l=parseFloat(t.charAt(a-1)+t.substr(a+1)),c&&i&&(l=l/100*(rn(i)?i[0]:i).totalDuration()),a>1?n(e,t.substr(0,a-1),i)+l:o+l)):t==null?o:+t},Uo=function(e,t,i){var r=zi(t[1]),s=(r?2:1)+(e<2?0:1),o=t[s],a,l;if(r&&(o.duration=t[1]),o.parent=i,e){for(a=o,l=i;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=vn(l.vars.inherit)&&l.parent;o.immediateRender=vn(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[s-1]}return new Ot(t[0],o,t[s+1])},Ar=function(e,t){return e||e===0?t(e):t},oa=function(e,t,i){return i<e?e:i>t?t:i},Qt=function(e,t){return!Wt(e)||!(t=CT.exec(e))?"":t[1]},zT=function(e,t,i){return Ar(i,function(r){return oa(e,t,r)})},Ku=[].slice,o_=function(e,t){return e&&Si(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Si(e[0]))&&!e.nodeType&&e!==ci},VT=function(e,t,i){return i===void 0&&(i=[]),e.forEach(function(r){var s;return Wt(r)&&!t||o_(r,1)?(s=i).push.apply(s,$n(r)):i.push(r)})||i},$n=function(e,t,i){return Mt&&!t&&Mt.selector?Mt.selector(e):Wt(e)&&!i&&(Xu||!ro())?Ku.call((t||qf).querySelectorAll(e),0):rn(e)?VT(e,i):o_(e)?Ku.call(e,0):e?[e]:[]},ju=function(e){return e=$n(e)[0]||Ho("Invalid scope")||{},function(t){var i=e.current||e.nativeElement||e;return $n(t,i.querySelectorAll?i:i===e?Ho("Invalid scope")||qf.createElement("div"):e)}},a_=function(e){return e.sort(function(){return .5-Math.random()})},l_=function(e){if(Rt(e))return e;var t=Si(e)?e:{each:e},i=ts(t.ease),r=t.from||0,s=parseFloat(t.base)||0,o={},a=r>0&&r<1,l=isNaN(r)||a,c=t.axis,u=r,f=r;return Wt(r)?u=f={center:.5,edges:.5,end:1}[r]||0:!a&&l&&(u=r[0],f=r[1]),function(d,h,_){var g=(_||t).length,m=o[g],p,y,x,T,C,M,w,I,S;if(!m){if(S=t.grid==="auto"?0:(t.grid||[1,Xn])[1],!S){for(w=-Xn;w<(w=_[S++].getBoundingClientRect().left)&&S<g;);S<g&&S--}for(m=o[g]=[],p=l?Math.min(S,g)*u-.5:r%S,y=S===Xn?0:l?g*f/S-.5:r/S|0,w=0,I=Xn,M=0;M<g;M++)x=M%S-p,T=y-(M/S|0),m[M]=C=c?Math.abs(c==="y"?T:x):Gg(x*x+T*T),C>w&&(w=C),C<I&&(I=C);r==="random"&&a_(m),m.max=w-I,m.min=I,m.v=g=(parseFloat(t.amount)||parseFloat(t.each)*(S>g?g-1:c?c==="y"?g/S:S:Math.max(S,g/S))||0)*(r==="edges"?-1:1),m.b=g<0?s-g:s,m.u=Qt(t.amount||t.each)||0,i=i&&g<0?v_(i):i}return g=(m[d]-m.min)/m.max||0,Ht(m.b+(i?i(g):g)*m.v)+m.u}},Zu=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(i){var r=Ht(Math.round(parseFloat(i)/e)*e*t);return(r-r%1)/t+(zi(i)?0:Qt(i))}},c_=function(e,t){var i=rn(e),r,s;return!i&&Si(e)&&(r=i=e.radius||Xn,e.values?(e=$n(e.values),(s=!zi(e[0]))&&(r*=r)):e=Zu(e.increment)),Ar(t,i?Rt(e)?function(o){return s=e(o),Math.abs(s-o)<=r?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=Xn,u=0,f=e.length,d,h;f--;)s?(d=e[f].x-a,h=e[f].y-l,d=d*d+h*h):d=Math.abs(e[f]-a),d<c&&(c=d,u=f);return u=!r||c<=r?e[u]:o,s||u===o||zi(o)?u:u+Qt(o)}:Zu(e))},u_=function(e,t,i,r){return Ar(rn(e)?!t:i===!0?!!(i=0):!r,function(){return rn(e)?e[~~(Math.random()*e.length)]:(i=i||1e-5)&&(r=i<1?Math.pow(10,(i+"").length-2):1)&&Math.floor(Math.round((e-i/2+Math.random()*(t-e+i*.99))/i)*i*r)/r})},HT=function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];return function(r){return t.reduce(function(s,o){return o(s)},r)}},GT=function(e,t){return function(i){return e(parseFloat(i))+(t||Qt(i))}},WT=function(e,t,i){return d_(e,t,0,1,i)},f_=function(e,t,i){return Ar(i,function(r){return e[~~t(r)]})},XT=function n(e,t,i){var r=t-e;return rn(e)?f_(e,n(0,e.length),t):Ar(i,function(s){return(r+(s-e)%r)%r+e})},$T=function n(e,t,i){var r=t-e,s=r*2;return rn(e)?f_(e,n(0,e.length-1),t):Ar(i,function(o){return o=(s+(o-e)%s)%s||0,e+(o>r?s-o:o)})},Wo=function(e){for(var t=0,i="",r,s,o,a;~(r=e.indexOf("random(",t));)o=e.indexOf(")",r),a=e.charAt(r+7)==="[",s=e.substr(r+7,o-r-7).match(a?qg:Wu),i+=e.substr(t,r-t)+u_(a?s:+s[0],a?0:+s[1],+s[2]||1e-5),t=o+1;return i+e.substr(t,e.length-t)},d_=function(e,t,i,r,s){var o=t-e,a=r-i;return Ar(s,function(l){return i+((l-e)/o*a||0)})},qT=function n(e,t,i,r){var s=isNaN(e+t)?0:function(h){return(1-h)*e+h*t};if(!s){var o=Wt(e),a={},l,c,u,f,d;if(i===!0&&(r=1)&&(i=null),o)e={p:e},t={p:t};else if(rn(e)&&!rn(t)){for(u=[],f=e.length,d=f-2,c=1;c<f;c++)u.push(n(e[c-1],e[c]));f--,s=function(_){_*=f;var g=Math.min(d,~~_);return u[g](_-g)},i=t}else r||(e=os(rn(e)?[]:{},e));if(!u){for(l in t)Jf.call(a,e,l,"get",t[l]);s=function(_){return nd(_,a)||(o?e.p:e)}}}return Ar(i,s)},ip=function(e,t,i){var r=e.labels,s=Xn,o,a,l;for(o in r)a=r[o]-t,a<0==!!i&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},Fn=function(e,t,i){var r=e.vars,s=r[t],o=Mt,a=e._ctx,l,c,u;if(s)return l=r[t+"Params"],c=r.callbackScope||e,i&&hr.length&&vl(),a&&(Mt=a),u=l?s.apply(c,l):s.call(c),Mt=o,u},Mo=function(e){return yr(e),e.scrollTrigger&&e.scrollTrigger.kill(!!nn),e.progress()<1&&Fn(e,"onInterrupt"),e},Fs,h_=[],p_=function(e){if(e)if(e=!e.name&&e.default||e,$f()||e.headless){var t=e.name,i=Rt(e),r=t&&!i&&e.init?function(){this._props=[]}:e,s={init:Go,render:nd,add:Jf,kill:cw,modifier:lw,rawVars:0},o={targetTest:0,get:0,getSetter:td,aliases:{},register:0};if(ro(),e!==r){if(Ln[t])return;qn(r,qn(xl(e,s),o)),os(r.prototype,os(s,xl(e,o))),Ln[r.prop=t]=r,e.targetTest&&(nl.push(r),Kf[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}jg(t,r),e.register&&e.register(En,r,yn)}else h_.push(e)},pt=255,bo={aqua:[0,pt,pt],lime:[0,pt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,pt],navy:[0,0,128],white:[pt,pt,pt],olive:[128,128,0],yellow:[pt,pt,0],orange:[pt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[pt,0,0],pink:[pt,192,203],cyan:[0,pt,pt],transparent:[pt,pt,pt,0]},Nc=function(e,t,i){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(i-t)*e*6:e<.5?i:e*3<2?t+(i-t)*(2/3-e)*6:t)*pt+.5|0},m_=function(e,t,i){var r=e?zi(e)?[e>>16,e>>8&pt,e&pt]:0:bo.black,s,o,a,l,c,u,f,d,h,_;if(!r){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),bo[e])r=bo[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+s+s+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&pt,r&pt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&pt,e&pt]}else if(e.substr(0,3)==="hsl"){if(r=_=e.match(Wu),!t)l=+r[0]%360/360,c=+r[1]/100,u=+r[2]/100,o=u<=.5?u*(c+1):u+c-u*c,s=u*2-o,r.length>3&&(r[3]*=1),r[0]=Nc(l+1/3,s,o),r[1]=Nc(l,s,o),r[2]=Nc(l-1/3,s,o);else if(~e.indexOf("="))return r=e.match(Xg),i&&r.length<4&&(r[3]=1),r}else r=e.match(Wu)||bo.transparent;r=r.map(Number)}return t&&!_&&(s=r[0]/pt,o=r[1]/pt,a=r[2]/pt,f=Math.max(s,o,a),d=Math.min(s,o,a),u=(f+d)/2,f===d?l=c=0:(h=f-d,c=u>.5?h/(2-f-d):h/(f+d),l=f===s?(o-a)/h+(o<a?6:0):f===o?(a-s)/h+2:(s-o)/h+4,l*=60),r[0]=~~(l+.5),r[1]=~~(c*100+.5),r[2]=~~(u*100+.5)),i&&r.length<4&&(r[3]=1),r},g_=function(e){var t=[],i=[],r=-1;return e.split(pr).forEach(function(s){var o=s.match(Ns)||[];t.push.apply(t,o),i.push(r+=o.length+1)}),t.c=i,t},rp=function(e,t,i){var r="",s=(e+r).match(pr),o=t?"hsla(":"rgba(",a=0,l,c,u,f;if(!s)return e;if(s=s.map(function(d){return(d=m_(d,t,1))&&o+(t?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),i&&(u=g_(e),l=i.c,l.join(r)!==u.c.join(r)))for(c=e.replace(pr,"1").split(Ns),f=c.length-1;a<f;a++)r+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(u.length?u:s.length?s:i).shift());if(!c)for(c=e.split(pr),f=c.length-1;a<f;a++)r+=c[a]+s[a];return r+c[f]},pr=function(){var n="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in bo)n+="|"+e+"\\b";return new RegExp(n+")","gi")}(),YT=/hsl[a]?\(/,__=function(e){var t=e.join(" "),i;if(pr.lastIndex=0,pr.test(t))return i=YT.test(t),e[1]=rp(e[1],i),e[0]=rp(e[0],i,g_(e[1])),!0},Xo,Dn=function(){var n=Date.now,e=500,t=33,i=n(),r=i,s=1e3/240,o=s,a=[],l,c,u,f,d,h,_=function g(m){var p=n()-r,y=m===!0,x,T,C,M;if((p>e||p<0)&&(i+=p-t),r+=p,C=r-i,x=C-o,(x>0||y)&&(M=++f.frame,d=C-f.time*1e3,f.time=C=C/1e3,o+=x+(x>=s?4:s-x),T=1),y||(l=c(g)),T)for(h=0;h<a.length;h++)a[h](C,d,M,m)};return f={time:0,frame:0,tick:function(){_(!0)},deltaRatio:function(m){return d/(1e3/(m||60))},wake:function(){Yg&&(!Xu&&$f()&&(ci=Xu=window,qf=ci.document||{},Bn.gsap=En,(ci.gsapVersions||(ci.gsapVersions=[])).push(En.version),Kg(_l||ci.GreenSockGlobals||!ci.gsap&&ci||{}),h_.forEach(p_)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&f.sleep(),c=u||function(m){return setTimeout(m,o-f.time*1e3+1|0)},Xo=1,_(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),Xo=0,c=Go},lagSmoothing:function(m,p){e=m||1/0,t=Math.min(p||33,e)},fps:function(m){s=1e3/(m||240),o=f.time*1e3+s},add:function(m,p,y){var x=p?function(T,C,M,w){m(T,C,M,w),f.remove(x)}:m;return f.remove(m),a[y?"unshift":"push"](x),ro(),x},remove:function(m,p){~(p=a.indexOf(m))&&a.splice(p,1)&&h>=p&&h--},_listeners:a},f}(),ro=function(){return!Xo&&Dn.wake()},it={},KT=/^[\d.\-M][\d.\-,\s]/,jT=/["']/g,ZT=function(e){for(var t={},i=e.substr(1,e.length-3).split(":"),r=i[0],s=1,o=i.length,a,l,c;s<o;s++)l=i[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),t[r]=isNaN(c)?c.replace(jT,"").trim():+c,r=l.substr(a+1).trim();return t},JT=function(e){var t=e.indexOf("(")+1,i=e.indexOf(")"),r=e.indexOf("(",t);return e.substring(t,~r&&r<i?e.indexOf(")",i+1):i)},QT=function(e){var t=(e+"").split("("),i=it[t[0]];return i&&t.length>1&&i.config?i.config.apply(null,~e.indexOf("{")?[ZT(t[1])]:JT(e).split(",").map(e_)):it._CE&&KT.test(e)?it._CE("",e):i},v_=function(e){return function(t){return 1-e(1-t)}},x_=function n(e,t){for(var i=e._first,r;i;)i instanceof un?n(i,t):i.vars.yoyoEase&&(!i._yoyo||!i._repeat)&&i._yoyo!==t&&(i.timeline?n(i.timeline,t):(r=i._ease,i._ease=i._yEase,i._yEase=r,i._yoyo=t)),i=i._next},ts=function(e,t){return e&&(Rt(e)?e:it[e]||QT(e))||t},us=function(e,t,i,r){i===void 0&&(i=function(l){return 1-t(1-l)}),r===void 0&&(r=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:i,easeInOut:r},o;return xn(e,function(a){it[a]=Bn[a]=s,it[o=a.toLowerCase()]=i;for(var l in s)it[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=it[a+"."+l]=s[l]}),s},y_=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Fc=function n(e,t,i){var r=t>=1?t:1,s=(i||(e?.3:.45))/(t<1?t:1),o=s/Gu*(Math.asin(1/r)||0),a=function(u){return u===1?1:r*Math.pow(2,-10*u)*AT((u-o)*s)+1},l=e==="out"?a:e==="in"?function(c){return 1-a(1-c)}:y_(a);return s=Gu/s,l.config=function(c,u){return n(e,c,u)},l},Oc=function n(e,t){t===void 0&&(t=1.70158);var i=function(o){return o?--o*o*((t+1)*o+t)+1:0},r=e==="out"?i:e==="in"?function(s){return 1-i(1-s)}:y_(i);return r.config=function(s){return n(e,s)},r};xn("Linear,Quad,Cubic,Quart,Quint,Strong",function(n,e){var t=e<5?e+1:e;us(n+",Power"+(t-1),e?function(i){return Math.pow(i,t)}:function(i){return i},function(i){return 1-Math.pow(1-i,t)},function(i){return i<.5?Math.pow(i*2,t)/2:1-Math.pow((1-i)*2,t)/2})});it.Linear.easeNone=it.none=it.Linear.easeIn;us("Elastic",Fc("in"),Fc("out"),Fc());(function(n,e){var t=1/e,i=2*t,r=2.5*t,s=function(a){return a<t?n*a*a:a<i?n*Math.pow(a-1.5/e,2)+.75:a<r?n*(a-=2.25/e)*a+.9375:n*Math.pow(a-2.625/e,2)+.984375};us("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);us("Expo",function(n){return n?Math.pow(2,10*(n-1)):0});us("Circ",function(n){return-(Gg(1-n*n)-1)});us("Sine",function(n){return n===1?1:-wT(n*ET)+1});us("Back",Oc("in"),Oc("out"),Oc());it.SteppedEase=it.steps=Bn.SteppedEase={config:function(e,t){e===void 0&&(e=1);var i=1/e,r=e+(t?0:1),s=t?1:0,o=1-gt;return function(a){return((r*oa(0,o,a)|0)+s)*i}}};to.ease=it["quad.out"];xn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(n){return jf+=n+","+n+"Params,"});var S_=function(e,t){this.id=TT++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Jg,this.set=t?t.getSetter:td},$o=function(){function n(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,io(this,+t.duration,1,1),this.data=t.data,Mt&&(this._ctx=Mt,Mt.data.push(this)),Xo||Dn.wake()}var e=n.prototype;return e.delay=function(i){return i||i===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+i-this._delay),this._delay=i,this):this._delay},e.duration=function(i){return arguments.length?this.totalDuration(this._repeat>0?i+(i+this._rDelay)*this._repeat:i):this.totalDuration()&&this._dur},e.totalDuration=function(i){return arguments.length?(this._dirty=0,io(this,this._repeat<0?i:(i-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(i,r){if(ro(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(ql(this,i),!s._dp||s.parent||i_(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&i<this._tDur||this._ts<0&&i>0||!this._tDur&&!i)&&pi(this._dp,this,this._start-this._delay)}return(this._tTime!==i||!this._dur&&!r||this._initted&&Math.abs(this._zTime)===gt||!i&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=i),Qg(this,i,r)),this},e.time=function(i,r){return arguments.length?this.totalTime(Math.min(this.totalDuration(),i+tp(this))%(this._dur+this._rDelay)||(i?this._dur:0),r):this._time},e.totalProgress=function(i,r){return arguments.length?this.totalTime(this.totalDuration()*i,r):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>0?1:0},e.progress=function(i,r){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-i:i)+tp(this),r):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(i,r){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(i-1)*s,r):this._repeat?no(this._tTime,s)+1:1},e.timeScale=function(i,r){if(!arguments.length)return this._rts===-gt?0:this._rts;if(this._rts===i)return this;var s=this.parent&&this._ts?yl(this.parent._time,this):this._tTime;return this._rts=+i||0,this._ts=this._ps||i===-gt?0:this._rts,this.totalTime(oa(-Math.abs(this._delay),this._tDur,s),r!==!1),$l(this),UT(this)},e.paused=function(i){return arguments.length?(this._ps!==i&&(this._ps=i,i?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(ro(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==gt&&(this._tTime-=gt)))),this):this._ps},e.startTime=function(i){if(arguments.length){this._start=i;var r=this.parent||this._dp;return r&&(r._sort||!this.parent)&&pi(r,this,i-this._delay),this}return this._start},e.endTime=function(i){return this._start+(vn(i)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(i){var r=this.parent||this._dp;return r?i&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?yl(r.rawTime(i),this):this._tTime:this._tTime},e.revert=function(i){i===void 0&&(i=PT);var r=nn;return nn=i,(this._initted||this._startAt)&&(this.timeline&&this.timeline.revert(i),this.totalTime(-.01,i.suppressEvents)),this.data!=="nested"&&i.kill!==!1&&this.kill(),nn=r,this},e.globalTime=function(i){for(var r=this,s=arguments.length?i:r.rawTime();r;)s=r._start+s/(Math.abs(r._ts)||1),r=r._dp;return!this.parent&&this._sat?this._sat.globalTime(i):s},e.repeat=function(i){return arguments.length?(this._repeat=i===1/0?-2:i,np(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(i){if(arguments.length){var r=this._time;return this._rDelay=i,np(this),r?this.time(r):this}return this._rDelay},e.yoyo=function(i){return arguments.length?(this._yoyo=i,this):this._yoyo},e.seek=function(i,r){return this.totalTime(Hn(this,i),vn(r))},e.restart=function(i,r){return this.play().totalTime(i?-this._delay:0,vn(r))},e.play=function(i,r){return i!=null&&this.seek(i,r),this.reversed(!1).paused(!1)},e.reverse=function(i,r){return i!=null&&this.seek(i||this.totalDuration(),r),this.reversed(!0).paused(!1)},e.pause=function(i,r){return i!=null&&this.seek(i,r),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(i){return arguments.length?(!!i!==this.reversed()&&this.timeScale(-this._rts||(i?-gt:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-gt,this},e.isActive=function(){var i=this.parent||this._dp,r=this._start,s;return!!(!i||this._ts&&this._initted&&i.isActive()&&(s=i.rawTime(!0))>=r&&s<this.endTime(!0)-gt)},e.eventCallback=function(i,r,s){var o=this.vars;return arguments.length>1?(r?(o[i]=r,s&&(o[i+"Params"]=s),i==="onUpdate"&&(this._onUpdate=r)):delete o[i],this):o[i]},e.then=function(i){var r=this;return new Promise(function(s){var o=Rt(i)?i:t_,a=function(){var c=r.then;r.then=null,Rt(o)&&(o=o(r))&&(o.then||o===r)&&(r.then=c),s(o),r.then=c};r._initted&&r.totalProgress()===1&&r._ts>=0||!r._tTime&&r._ts<0?a():r._prom=a})},e.kill=function(){Mo(this)},n}();qn($o.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-gt,_prom:0,_ps:!1,_rts:1});var un=function(n){Hg(e,n);function e(i,r){var s;return i===void 0&&(i={}),s=n.call(this,i)||this,s.labels={},s.smoothChildTiming=!!i.smoothChildTiming,s.autoRemoveChildren=!!i.autoRemoveChildren,s._sort=vn(i.sortChildren),Et&&pi(i.parent||Et,Li(s),r),i.reversed&&s.reverse(),i.paused&&s.paused(!0),i.scrollTrigger&&r_(Li(s),i.scrollTrigger),s}var t=e.prototype;return t.to=function(r,s,o){return Uo(0,arguments,this),this},t.from=function(r,s,o){return Uo(1,arguments,this),this},t.fromTo=function(r,s,o,a){return Uo(2,arguments,this),this},t.set=function(r,s,o){return s.duration=0,s.parent=this,Do(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new Ot(r,s,Hn(this,o),1),this},t.call=function(r,s,o){return pi(this,Ot.delayedCall(0,r,s),o)},t.staggerTo=function(r,s,o,a,l,c,u){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new Ot(r,o,Hn(this,l)),this},t.staggerFrom=function(r,s,o,a,l,c,u){return o.runBackwards=1,Do(o).immediateRender=vn(o.immediateRender),this.staggerTo(r,s,o,a,l,c,u)},t.staggerFromTo=function(r,s,o,a,l,c,u,f){return a.startAt=o,Do(a).immediateRender=vn(a.immediateRender),this.staggerTo(r,s,a,l,c,u,f)},t.render=function(r,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=r<=0?0:Ht(r),f=this._zTime<0!=r<0&&(this._initted||!c),d,h,_,g,m,p,y,x,T,C,M,w;if(this!==Et&&u>l&&r>=0&&(u=l),u!==this._tTime||o||f){if(a!==this._time&&c&&(u+=this._time-a,r+=this._time-a),d=u,T=this._start,x=this._ts,p=!x,f&&(c||(a=this._zTime),(r||!s)&&(this._zTime=r)),this._repeat){if(M=this._yoyo,m=c+this._rDelay,this._repeat<-1&&r<0)return this.totalTime(m*100+r,s,o);if(d=Ht(u%m),u===l?(g=this._repeat,d=c):(g=~~(u/m),g&&g===u/m&&(d=c,g--),d>c&&(d=c)),C=no(this._tTime,m),!a&&this._tTime&&C!==g&&this._tTime-C*m-this._dur<=0&&(C=g),M&&g&1&&(d=c-d,w=1),g!==C&&!this._lock){var I=M&&C&1,S=I===(M&&g&1);if(g<C&&(I=!I),a=I?0:u%c?c:u,this._lock=1,this.render(a||(w?0:Ht(g*m)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&Fn(this,"onRepeat"),this.vars.repeatRefresh&&!w&&(this.invalidate()._lock=1),a&&a!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,S&&(this._lock=2,a=I?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!w&&this.invalidate()),this._lock=0,!this._ts&&!p)return this;x_(this,w)}}if(this._hasPause&&!this._forcing&&this._lock<2&&(y=kT(this,Ht(a),Ht(d)),y&&(u-=d-(d=y._start))),this._tTime=u,this._time=d,this._act=!x,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=r,a=0),!a&&d&&!s&&!g&&(Fn(this,"onStart"),this._tTime!==u))return this;if(d>=a&&r>=0)for(h=this._first;h;){if(_=h._next,(h._act||d>=h._start)&&h._ts&&y!==h){if(h.parent!==this)return this.render(r,s,o);if(h.render(h._ts>0?(d-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(d-h._start)*h._ts,s,o),d!==this._time||!this._ts&&!p){y=0,_&&(u+=this._zTime=-gt);break}}h=_}else{h=this._last;for(var b=r<0?r:d;h;){if(_=h._prev,(h._act||b<=h._end)&&h._ts&&y!==h){if(h.parent!==this)return this.render(r,s,o);if(h.render(h._ts>0?(b-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(b-h._start)*h._ts,s,o||nn&&(h._initted||h._startAt)),d!==this._time||!this._ts&&!p){y=0,_&&(u+=this._zTime=b?-gt:gt);break}}h=_}}if(y&&!s&&(this.pause(),y.render(d>=a?0:-gt)._zTime=d>=a?1:-1,this._ts))return this._start=T,$l(this),this.render(r,s,o);this._onUpdate&&!s&&Fn(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(T===this._start||Math.abs(x)!==Math.abs(this._ts))&&(this._lock||((r||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&yr(this,1),!s&&!(r<0&&!a)&&(u||a||!l)&&(Fn(this,u===l&&r>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(r,s){var o=this;if(zi(s)||(s=Hn(this,s,r)),!(r instanceof $o)){if(rn(r))return r.forEach(function(a){return o.add(a,s)}),this;if(Wt(r))return this.addLabel(r,s);if(Rt(r))r=Ot.delayedCall(0,r);else return this}return this!==r?pi(this,r,s):this},t.getChildren=function(r,s,o,a){r===void 0&&(r=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-Xn);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof Ot?s&&l.push(c):(o&&l.push(c),r&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},t.getById=function(r){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===r)return s[o]},t.remove=function(r){return Wt(r)?this.removeLabel(r):Rt(r)?this.killTweensOf(r):(Xl(this,r),r===this._recent&&(this._recent=this._last),es(this))},t.totalTime=function(r,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Ht(Dn.time-(this._ts>0?r/this._ts:(this.totalDuration()-r)/-this._ts))),n.prototype.totalTime.call(this,r,s),this._forcing=0,this):this._tTime},t.addLabel=function(r,s){return this.labels[r]=Hn(this,s),this},t.removeLabel=function(r){return delete this.labels[r],this},t.addPause=function(r,s,o){var a=Ot.delayedCall(0,s||Go,o);return a.data="isPause",this._hasPause=1,pi(this,a,Hn(this,r))},t.removePause=function(r){var s=this._first;for(r=Hn(this,r);s;)s._start===r&&s.data==="isPause"&&yr(s),s=s._next},t.killTweensOf=function(r,s,o){for(var a=this.getTweensOf(r,o),l=a.length;l--;)sr!==a[l]&&a[l].kill(r,s);return this},t.getTweensOf=function(r,s){for(var o=[],a=$n(r),l=this._first,c=zi(s),u;l;)l instanceof Ot?LT(l._targets,a)&&(c?(!sr||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(u=l.getTweensOf(a,s)).length&&o.push.apply(o,u),l=l._next;return o},t.tweenTo=function(r,s){s=s||{};var o=this,a=Hn(o,r),l=s,c=l.startAt,u=l.onStart,f=l.onStartParams,d=l.immediateRender,h,_=Ot.to(o,qn({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||gt,onStart:function(){if(o.pause(),!h){var m=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());_._dur!==m&&io(_,m,0,1).render(_._time,!0,!0),h=1}u&&u.apply(_,f||[])}},s));return d?_.render(0):_},t.tweenFromTo=function(r,s,o){return this.tweenTo(s,qn({startAt:{time:Hn(this,r)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(r){return r===void 0&&(r=this._time),ip(this,Hn(this,r))},t.previousLabel=function(r){return r===void 0&&(r=this._time),ip(this,Hn(this,r),1)},t.currentLabel=function(r){return arguments.length?this.seek(r,!0):this.previousLabel(this._time+gt)},t.shiftChildren=function(r,s,o){o===void 0&&(o=0);for(var a=this._first,l=this.labels,c;a;)a._start>=o&&(a._start+=r,a._end+=r),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=r);return es(this)},t.invalidate=function(r){var s=this._first;for(this._lock=0;s;)s.invalidate(r),s=s._next;return n.prototype.invalidate.call(this,r)},t.clear=function(r){r===void 0&&(r=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),r&&(this.labels={}),es(this)},t.totalDuration=function(r){var s=0,o=this,a=o._last,l=Xn,c,u,f;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-r:r));if(o._dirty){for(f=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,pi(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(s-=u,(!f&&!o._dp||f&&f.smoothChildTiming)&&(o._start+=u/o._ts,o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;io(o,o===Et&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(r){if(Et._ts&&(Qg(Et,yl(r,Et)),Zg=Dn.frame),Dn.frame>=Qh){Qh+=kn.autoSleep||120;var s=Et._first;if((!s||!s._ts)&&kn.autoSleep&&Dn._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||Dn.sleep()}}},e}($o);qn(un.prototype,{_lock:0,_hasPause:0,_forcing:0});var ew=function(e,t,i,r,s,o,a){var l=new yn(this._pt,e,t,0,1,A_,null,s),c=0,u=0,f,d,h,_,g,m,p,y;for(l.b=i,l.e=r,i+="",r+="",(p=~r.indexOf("random("))&&(r=Wo(r)),o&&(y=[i,r],o(y,e,t),i=y[0],r=y[1]),d=i.match(Dc)||[];f=Dc.exec(r);)_=f[0],g=r.substring(c,f.index),h?h=(h+1)%5:g.substr(-5)==="rgba("&&(h=1),_!==d[u++]&&(m=parseFloat(d[u-1])||0,l._pt={_next:l._pt,p:g||u===1?g:",",s:m,c:_.charAt(1)==="="?Ws(m,_)-m:parseFloat(_)-m,m:h&&h<4?Math.round:0},c=Dc.lastIndex);return l.c=c<r.length?r.substring(c,r.length):"",l.fp=a,($g.test(r)||p)&&(l.e=0),this._pt=l,l},Jf=function(e,t,i,r,s,o,a,l,c,u){Rt(r)&&(r=r(s||0,e,o));var f=e[t],d=i!=="get"?i:Rt(f)?c?e[t.indexOf("set")||!Rt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():f,h=Rt(f)?c?sw:T_:ed,_;if(Wt(r)&&(~r.indexOf("random(")&&(r=Wo(r)),r.charAt(1)==="="&&(_=Ws(d,r)+(Qt(d)||0),(_||_===0)&&(r=_))),!u||d!==r||Ju)return!isNaN(d*r)&&r!==""?(_=new yn(this._pt,e,t,+d||0,r-(d||0),typeof f=="boolean"?aw:w_,0,h),c&&(_.fp=c),a&&_.modifier(a,this,e),this._pt=_):(!f&&!(t in e)&&Yf(t,r),ew.call(this,e,t,d,r,h,l||kn.stringFilter,c))},tw=function(e,t,i,r,s){if(Rt(e)&&(e=No(e,s,t,i,r)),!Si(e)||e.style&&e.nodeType||rn(e)||Wg(e))return Wt(e)?No(e,s,t,i,r):e;var o={},a;for(a in e)o[a]=No(e[a],s,t,i,r);return o},M_=function(e,t,i,r,s,o){var a,l,c,u;if(Ln[e]&&(a=new Ln[e]).init(s,a.rawVars?t[e]:tw(t[e],r,s,o,i),i,r,o)!==!1&&(i._pt=l=new yn(i._pt,s,e,0,1,a.render,a,0,a.priority),i!==Fs))for(c=i._ptLookup[i._targets.indexOf(s)],u=a._props.length;u--;)c[a._props[u]]=l;return a},sr,Ju,Qf=function n(e,t,i){var r=e.vars,s=r.ease,o=r.startAt,a=r.immediateRender,l=r.lazy,c=r.onUpdate,u=r.runBackwards,f=r.yoyoEase,d=r.keyframes,h=r.autoRevert,_=e._dur,g=e._startAt,m=e._targets,p=e.parent,y=p&&p.data==="nested"?p.vars.targets:m,x=e._overwrite==="auto"&&!Wf,T=e.timeline,C,M,w,I,S,b,U,j,V,Z,ie,$,te;if(T&&(!d||!s)&&(s="none"),e._ease=ts(s,to.ease),e._yEase=f?v_(ts(f===!0?s:f,to.ease)):0,f&&e._yoyo&&!e._repeat&&(f=e._yEase,e._yEase=e._ease,e._ease=f),e._from=!T&&!!r.runBackwards,!T||d&&!r.stagger){if(j=m[0]?Qr(m[0]).harness:0,$=j&&r[j.prop],C=xl(r,Kf),g&&(g._zTime<0&&g.progress(1),t<0&&u&&a&&!h?g.render(-1,!0):g.revert(u&&_?tl:RT),g._lazy=0),o){if(yr(e._startAt=Ot.set(m,qn({data:"isStart",overwrite:!1,parent:p,immediateRender:!0,lazy:!g&&vn(l),startAt:null,delay:0,onUpdate:c&&function(){return Fn(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(nn||!a&&!h)&&e._startAt.revert(tl),a&&_&&t<=0&&i<=0){t&&(e._zTime=t);return}}else if(u&&_&&!g){if(t&&(a=!1),w=qn({overwrite:!1,data:"isFromStart",lazy:a&&!g&&vn(l),immediateRender:a,stagger:0,parent:p},C),$&&(w[j.prop]=$),yr(e._startAt=Ot.set(m,w)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(nn?e._startAt.revert(tl):e._startAt.render(-1,!0)),e._zTime=t,!a)n(e._startAt,gt,gt);else if(!t)return}for(e._pt=e._ptCache=0,l=_&&vn(l)||l&&!_,M=0;M<m.length;M++){if(S=m[M],U=S._gsap||Zf(m)[M]._gsap,e._ptLookup[M]=Z={},$u[U.id]&&hr.length&&vl(),ie=y===m?M:y.indexOf(S),j&&(V=new j).init(S,$||C,e,ie,y)!==!1&&(e._pt=I=new yn(e._pt,S,V.name,0,1,V.render,V,0,V.priority),V._props.forEach(function(X){Z[X]=I}),V.priority&&(b=1)),!j||$)for(w in C)Ln[w]&&(V=M_(w,C,e,ie,S,y))?V.priority&&(b=1):Z[w]=I=Jf.call(e,S,w,"get",C[w],ie,y,0,r.stringFilter);e._op&&e._op[M]&&e.kill(S,e._op[M]),x&&e._pt&&(sr=e,Et.killTweensOf(S,Z,e.globalTime(t)),te=!e.parent,sr=0),e._pt&&l&&($u[U.id]=1)}b&&C_(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!te,d&&t<=0&&T.render(Xn,!0,!0)},nw=function(e,t,i,r,s,o,a,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,f,d,h;if(!c)for(c=e._ptCache[t]=[],d=e._ptLookup,h=e._targets.length;h--;){if(u=d[h][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return Ju=1,e.vars[t]="+=0",Qf(e,a),Ju=0,l?Ho(t+" not eligible for reset"):1;c.push(u)}for(h=c.length;h--;)f=c[h],u=f._pt||f,u.s=(r||r===0)&&!s?r:u.s+(r||0)+o*u.c,u.c=i-u.s,f.e&&(f.e=Lt(i)+Qt(f.e)),f.b&&(f.b=u.s+Qt(f.b))},iw=function(e,t){var i=e[0]?Qr(e[0]).harness:0,r=i&&i.aliases,s,o,a,l;if(!r)return t;s=os({},t);for(o in r)if(o in s)for(l=r[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},rw=function(e,t,i,r){var s=t.ease||r||"power1.inOut",o,a;if(rn(t))a=i[e]||(i[e]=[]),t.forEach(function(l,c){return a.push({t:c/(t.length-1)*100,v:l,e:s})});else for(o in t)a=i[o]||(i[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:s})},No=function(e,t,i,r,s){return Rt(e)?e.call(t,i,r,s):Wt(e)&&~e.indexOf("random(")?Wo(e):e},b_=jf+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert",E_={};xn(b_+",id,stagger,delay,duration,paused,scrollTrigger",function(n){return E_[n]=1});var Ot=function(n){Hg(e,n);function e(i,r,s,o){var a;typeof r=="number"&&(s.duration=r,r=s,s=null),a=n.call(this,o?r:Do(r))||this;var l=a.vars,c=l.duration,u=l.delay,f=l.immediateRender,d=l.stagger,h=l.overwrite,_=l.keyframes,g=l.defaults,m=l.scrollTrigger,p=l.yoyoEase,y=r.parent||Et,x=(rn(i)||Wg(i)?zi(i[0]):"length"in r)?[i]:$n(i),T,C,M,w,I,S,b,U;if(a._targets=x.length?Zf(x):Ho("GSAP target "+i+" not found. https://gsap.com",!kn.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=h,_||d||Ba(c)||Ba(u)){if(r=a.vars,T=a.timeline=new un({data:"nested",defaults:g||{},targets:y&&y.data==="nested"?y.vars.targets:x}),T.kill(),T.parent=T._dp=Li(a),T._start=0,d||Ba(c)||Ba(u)){if(w=x.length,b=d&&l_(d),Si(d))for(I in d)~b_.indexOf(I)&&(U||(U={}),U[I]=d[I]);for(C=0;C<w;C++)M=xl(r,E_),M.stagger=0,p&&(M.yoyoEase=p),U&&os(M,U),S=x[C],M.duration=+No(c,Li(a),C,S,x),M.delay=(+No(u,Li(a),C,S,x)||0)-a._delay,!d&&w===1&&M.delay&&(a._delay=u=M.delay,a._start+=u,M.delay=0),T.to(S,M,b?b(C,S,x):0),T._ease=it.none;T.duration()?c=u=0:a.timeline=0}else if(_){Do(qn(T.vars.defaults,{ease:"none"})),T._ease=ts(_.ease||r.ease||"none");var j=0,V,Z,ie;if(rn(_))_.forEach(function($){return T.to(x,$,">")}),T.duration();else{M={};for(I in _)I==="ease"||I==="easeEach"||rw(I,_[I],M,_.easeEach);for(I in M)for(V=M[I].sort(function($,te){return $.t-te.t}),j=0,C=0;C<V.length;C++)Z=V[C],ie={ease:Z.e,duration:(Z.t-(C?V[C-1].t:0))/100*c},ie[I]=Z.v,T.to(x,ie,j),j+=ie.duration;T.duration()<c&&T.to({},{duration:c-T.duration()})}}c||a.duration(c=T.duration())}else a.timeline=0;return h===!0&&!Wf&&(sr=Li(a),Et.killTweensOf(x),sr=0),pi(y,Li(a),s),r.reversed&&a.reverse(),r.paused&&a.paused(!0),(f||!c&&!_&&a._start===Ht(y._time)&&vn(f)&&NT(Li(a))&&y.data!=="nested")&&(a._tTime=-gt,a.render(Math.max(0,-u)||0)),m&&r_(Li(a),m),a}var t=e.prototype;return t.render=function(r,s,o){var a=this._time,l=this._tDur,c=this._dur,u=r<0,f=r>l-gt&&!u?l:r<gt?0:r,d,h,_,g,m,p,y,x,T;if(!c)OT(this,r,s,o);else if(f!==this._tTime||!r||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u){if(d=f,x=this.timeline,this._repeat){if(g=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(g*100+r,s,o);if(d=Ht(f%g),f===l?(_=this._repeat,d=c):(_=~~(f/g),_&&_===Ht(f/g)&&(d=c,_--),d>c&&(d=c)),p=this._yoyo&&_&1,p&&(T=this._yEase,d=c-d),m=no(this._tTime,g),d===a&&!o&&this._initted&&_===m)return this._tTime=f,this;_!==m&&(x&&this._yEase&&x_(x,p),this.vars.repeatRefresh&&!p&&!this._lock&&this._time!==g&&this._initted&&(this._lock=o=1,this.render(Ht(g*_),!0).invalidate()._lock=0))}if(!this._initted){if(s_(this,u?r:d,o,s,f))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&_!==m))return this;if(c!==this._dur)return this.render(r,s,o)}if(this._tTime=f,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),this.ratio=y=(T||this._ease)(d/c),this._from&&(this.ratio=y=1-y),d&&!a&&!s&&!_&&(Fn(this,"onStart"),this._tTime!==f))return this;for(h=this._pt;h;)h.r(y,h.d),h=h._next;x&&x.render(r<0?r:x._dur*x._ease(d/this._dur),s,o)||this._startAt&&(this._zTime=r),this._onUpdate&&!s&&(u&&qu(this,r,s,o),Fn(this,"onUpdate")),this._repeat&&_!==m&&this.vars.onRepeat&&!s&&this.parent&&Fn(this,"onRepeat"),(f===this._tDur||!f)&&this._tTime===f&&(u&&!this._onUpdate&&qu(this,r,!0,!0),(r||!c)&&(f===this._tDur&&this._ts>0||!f&&this._ts<0)&&yr(this,1),!s&&!(u&&!a)&&(f||a||p)&&(Fn(this,f===l?"onComplete":"onReverseComplete",!0),this._prom&&!(f<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(r){return(!r||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(r),n.prototype.invalidate.call(this,r)},t.resetTo=function(r,s,o,a,l){Xo||Dn.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||Qf(this,c),u=this._ease(c/this._dur),nw(this,r,s,o,a,u,c,l)?this.resetTo(r,s,o,a,1):(ql(this,0),this.parent||n_(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(r,s){if(s===void 0&&(s="all"),!r&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?Mo(this):this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(r,s,sr&&sr.vars.overwrite!==!0)._first||Mo(this),this.parent&&o!==this.timeline.totalDuration()&&io(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=r?$n(r):a,c=this._ptLookup,u=this._pt,f,d,h,_,g,m,p;if((!s||s==="all")&&DT(a,l))return s==="all"&&(this._pt=0),Mo(this);for(f=this._op=this._op||[],s!=="all"&&(Wt(s)&&(g={},xn(s,function(y){return g[y]=1}),s=g),s=iw(a,s)),p=a.length;p--;)if(~l.indexOf(a[p])){d=c[p],s==="all"?(f[p]=s,_=d,h={}):(h=f[p]=f[p]||{},_=s);for(g in _)m=d&&d[g],m&&((!("kill"in m.d)||m.d.kill(g)===!0)&&Xl(this,m,"_pt"),delete d[g]),h!=="all"&&(h[g]=1)}return this._initted&&!this._pt&&u&&Mo(this),this},e.to=function(r,s){return new e(r,s,arguments[2])},e.from=function(r,s){return Uo(1,arguments)},e.delayedCall=function(r,s,o,a){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:r,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(r,s,o){return Uo(2,arguments)},e.set=function(r,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(r,s)},e.killTweensOf=function(r,s,o){return Et.killTweensOf(r,s,o)},e}($o);qn(Ot.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});xn("staggerTo,staggerFrom,staggerFromTo",function(n){Ot[n]=function(){var e=new un,t=Ku.call(arguments,0);return t.splice(n==="staggerFromTo"?5:4,0,0),e[n].apply(e,t)}});var ed=function(e,t,i){return e[t]=i},T_=function(e,t,i){return e[t](i)},sw=function(e,t,i,r){return e[t](r.fp,i)},ow=function(e,t,i){return e.setAttribute(t,i)},td=function(e,t){return Rt(e[t])?T_:Xf(e[t])&&e.setAttribute?ow:ed},w_=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},aw=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},A_=function(e,t){var i=t._pt,r="";if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;i;)r=i.p+(i.m?i.m(i.s+i.c*e):Math.round((i.s+i.c*e)*1e4)/1e4)+r,i=i._next;r+=t.c}t.set(t.t,t.p,r,t)},nd=function(e,t){for(var i=t._pt;i;)i.r(e,i.d),i=i._next},lw=function(e,t,i,r){for(var s=this._pt,o;s;)o=s._next,s.p===r&&s.modifier(e,t,i),s=o},cw=function(e){for(var t=this._pt,i,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?Xl(this,t,"_pt"):t.dep||(i=1),t=r;return!i},uw=function(e,t,i,r){r.mSet(e,t,r.m.call(r.tween,i,r.mt),r)},C_=function(e){for(var t=e._pt,i,r,s,o;t;){for(i=t._next,r=s;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:o)?t._prev._next=t:s=t,(t._next=r)?r._prev=t:o=t,t=i}e._pt=s},yn=function(){function n(t,i,r,s,o,a,l,c,u){this.t=i,this.s=s,this.c=o,this.p=r,this.r=a||w_,this.d=l||this,this.set=c||ed,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=n.prototype;return e.modifier=function(i,r,s){this.mSet=this.mSet||this.set,this.set=uw,this.m=i,this.mt=s,this.tween=r},n}();xn(jf+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger",function(n){return Kf[n]=1});Bn.TweenMax=Bn.TweenLite=Ot;Bn.TimelineLite=Bn.TimelineMax=un;Et=new un({sortChildren:!1,defaults:to,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});kn.stringFilter=__;var ns=[],il={},fw=[],sp=0,dw=0,kc=function(e){return(il[e]||fw).map(function(t){return t()})},Qu=function(){var e=Date.now(),t=[];e-sp>2&&(kc("matchMediaInit"),ns.forEach(function(i){var r=i.queries,s=i.conditions,o,a,l,c;for(a in r)o=ci.matchMedia(r[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(i.revert(),l&&t.push(i))}),kc("matchMediaRevert"),t.forEach(function(i){return i.onMatch(i,function(r){return i.add(null,r)})}),sp=e,kc("matchMedia"))},R_=function(){function n(t,i){this.selector=i&&ju(i),this.data=[],this._r=[],this.isReverted=!1,this.id=dw++,t&&this.add(t)}var e=n.prototype;return e.add=function(i,r,s){Rt(i)&&(s=r,r=i,i=Rt);var o=this,a=function(){var c=Mt,u=o.selector,f;return c&&c!==o&&c.data.push(o),s&&(o.selector=ju(s)),Mt=o,f=r.apply(o,arguments),Rt(f)&&o._r.push(f),Mt=c,o.selector=u,o.isReverted=!1,f};return o.last=a,i===Rt?a(o,function(l){return o.add(null,l)}):i?o[i]=a:a},e.ignore=function(i){var r=Mt;Mt=null,i(this),Mt=r},e.getTweens=function(){var i=[];return this.data.forEach(function(r){return r instanceof n?i.push.apply(i,r.getTweens()):r instanceof Ot&&!(r.parent&&r.parent.data==="nested")&&i.push(r)}),i},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(i,r){var s=this;if(i?function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,f){return f.g-u.g||-1/0}).forEach(function(u){return u.t.revert(i)}),l=s.data.length;l--;)c=s.data[l],c instanceof un?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Ot)&&c.revert&&c.revert(i);s._r.forEach(function(u){return u(i,s)}),s.isReverted=!0}():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),r)for(var o=ns.length;o--;)ns[o].id===this.id&&ns.splice(o,1)},e.revert=function(i){this.kill(i||{})},n}(),hw=function(){function n(t){this.contexts=[],this.scope=t,Mt&&Mt.data.push(this)}var e=n.prototype;return e.add=function(i,r,s){Si(i)||(i={matches:i});var o=new R_(0,s||this.scope),a=o.conditions={},l,c,u;Mt&&!o.selector&&(o.selector=Mt.selector),this.contexts.push(o),r=o.add("onMatch",r),o.queries=i;for(c in i)c==="all"?u=1:(l=ci.matchMedia(i[c]),l&&(ns.indexOf(o)<0&&ns.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(Qu):l.addEventListener("change",Qu)));return u&&r(o,function(f){return o.add(null,f)}),this},e.revert=function(i){this.kill(i||{})},e.kill=function(i){this.contexts.forEach(function(r){return r.kill(i,!0)})},n}(),Sl={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];t.forEach(function(r){return p_(r)})},timeline:function(e){return new un(e)},getTweensOf:function(e,t){return Et.getTweensOf(e,t)},getProperty:function(e,t,i,r){Wt(e)&&(e=$n(e)[0]);var s=Qr(e||{}).get,o=i?t_:e_;return i==="native"&&(i=""),e&&(t?o((Ln[t]&&Ln[t].get||s)(e,t,i,r)):function(a,l,c){return o((Ln[a]&&Ln[a].get||s)(e,a,l,c))})},quickSetter:function(e,t,i){if(e=$n(e),e.length>1){var r=e.map(function(u){return En.quickSetter(u,t,i)}),s=r.length;return function(u){for(var f=s;f--;)r[f](u)}}e=e[0]||{};var o=Ln[t],a=Qr(e),l=a.harness&&(a.harness.aliases||{})[t]||t,c=o?function(u){var f=new o;Fs._pt=0,f.init(e,i?u+i:u,Fs,0,[e]),f.render(1,f),Fs._pt&&nd(1,Fs)}:a.set(e,l);return o?c:function(u){return c(e,l,i?u+i:u,a,1)}},quickTo:function(e,t,i){var r,s=En.to(e,os((r={},r[t]="+=0.1",r.paused=!0,r),i||{})),o=function(l,c,u){return s.resetTo(t,l,c,u)};return o.tween=s,o},isTweening:function(e){return Et.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=ts(e.ease,to.ease)),ep(to,e||{})},config:function(e){return ep(kn,e||{})},registerEffect:function(e){var t=e.name,i=e.effect,r=e.plugins,s=e.defaults,o=e.extendTimeline;(r||"").split(",").forEach(function(a){return a&&!Ln[a]&&!Bn[a]&&Ho(t+" effect requires "+a+" plugin.")}),Uc[t]=function(a,l,c){return i($n(a),qn(l||{},s),c)},o&&(un.prototype[t]=function(a,l,c){return this.add(Uc[t](a,Si(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){it[e]=ts(t)},parseEase:function(e,t){return arguments.length?ts(e,t):it},getById:function(e){return Et.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var i=new un(e),r,s;for(i.smoothChildTiming=vn(e.smoothChildTiming),Et.remove(i),i._dp=0,i._time=i._tTime=Et._time,r=Et._first;r;)s=r._next,(t||!(!r._dur&&r instanceof Ot&&r.vars.onComplete===r._targets[0]))&&pi(i,r,r._start-r._delay),r=s;return pi(Et,i,0),i},context:function(e,t){return e?new R_(e,t):Mt},matchMedia:function(e){return new hw(e)},matchMediaRefresh:function(){return ns.forEach(function(e){var t=e.conditions,i,r;for(r in t)t[r]&&(t[r]=!1,i=1);i&&e.revert()})||Qu()},addEventListener:function(e,t){var i=il[e]||(il[e]=[]);~i.indexOf(t)||i.push(t)},removeEventListener:function(e,t){var i=il[e],r=i&&i.indexOf(t);r>=0&&i.splice(r,1)},utils:{wrap:XT,wrapYoyo:$T,distribute:l_,random:u_,snap:c_,normalize:WT,getUnit:Qt,clamp:zT,splitColor:m_,toArray:$n,selector:ju,mapRange:d_,pipe:HT,unitize:GT,interpolate:qT,shuffle:a_},install:Kg,effects:Uc,ticker:Dn,updateRoot:un.updateRoot,plugins:Ln,globalTimeline:Et,core:{PropTween:yn,globals:jg,Tween:Ot,Timeline:un,Animation:$o,getCache:Qr,_removeLinkedListItem:Xl,reverting:function(){return nn},context:function(e){return e&&Mt&&(Mt.data.push(e),e._ctx=Mt),Mt},suppressOverwrites:function(e){return Wf=e}}};xn("to,from,fromTo,delayedCall,set,killTweensOf",function(n){return Sl[n]=Ot[n]});Dn.add(un.updateRoot);Fs=Sl.to({},{duration:0});var pw=function(e,t){for(var i=e._pt;i&&i.p!==t&&i.op!==t&&i.fp!==t;)i=i._next;return i},mw=function(e,t){var i=e._targets,r,s,o;for(r in t)for(s=i.length;s--;)o=e._ptLookup[s][r],o&&(o=o.d)&&(o._pt&&(o=pw(o,r)),o&&o.modifier&&o.modifier(t[r],e,i[s],r))},Bc=function(e,t){return{name:e,rawVars:1,init:function(r,s,o){o._onInit=function(a){var l,c;if(Wt(s)&&(l={},xn(s,function(u){return l[u]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}mw(a,s)}}}},En=Sl.registerPlugin({name:"attr",init:function(e,t,i,r,s){var o,a,l;this.tween=i;for(o in t)l=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(l||0)+"",t[o],r,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(e,t){for(var i=t._pt;i;)nn?i.set(i.t,i.p,i.b,i):i.r(e,i.d),i=i._next}},{name:"endArray",init:function(e,t){for(var i=t.length;i--;)this.add(e,i,e[i]||0,t[i],0,0,0,0,0,1)}},Bc("roundProps",Zu),Bc("modifiers"),Bc("snap",c_))||Sl;Ot.version=un.version=En.version="3.12.5";Yg=1;$f()&&ro();it.Power0;it.Power1;it.Power2;it.Power3;it.Power4;it.Linear;it.Quad;it.Cubic;it.Quart;it.Quint;it.Strong;it.Elastic;it.Back;it.SteppedEase;it.Bounce;it.Sine;it.Expo;it.Circ;/*!
 * CSSPlugin 3.12.5
 * https://gsap.com
 *
 * Copyright 2008-2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for
 * Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
*/var op,or,Xs,id,Kr,ap,rd,gw=function(){return typeof window<"u"},Vi={},Vr=180/Math.PI,$s=Math.PI/180,Ds=Math.atan2,lp=1e8,sd=/([A-Z])/g,_w=/(left|right|width|margin|padding|x)/i,vw=/[\s,\(]\S/,mi={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},ef=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},xw=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},yw=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},Sw=function(e,t){var i=t.s+t.c*e;t.set(t.t,t.p,~~(i+(i<0?-.5:.5))+t.u,t)},P_=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},L_=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},Mw=function(e,t,i){return e.style[t]=i},bw=function(e,t,i){return e.style.setProperty(t,i)},Ew=function(e,t,i){return e._gsap[t]=i},Tw=function(e,t,i){return e._gsap.scaleX=e._gsap.scaleY=i},ww=function(e,t,i,r,s){var o=e._gsap;o.scaleX=o.scaleY=i,o.renderTransform(s,o)},Aw=function(e,t,i,r,s){var o=e._gsap;o[t]=i,o.renderTransform(s,o)},Tt="transform",Sn=Tt+"Origin",Cw=function n(e,t){var i=this,r=this.target,s=r.style,o=r._gsap;if(e in Vi&&s){if(this.tfm=this.tfm||{},e!=="transform")e=mi[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return i.tfm[a]=Ii(r,a)}):this.tfm[e]=o.x?o[e]:Ii(r,e),e===Sn&&(this.tfm.zOrigin=o.zOrigin);else return mi.transform.split(",").forEach(function(a){return n.call(i,a,t)});if(this.props.indexOf(Tt)>=0)return;o.svg&&(this.svgo=r.getAttribute("data-svg-origin"),this.props.push(Sn,t,"")),e=Tt}(s||t)&&this.props.push(e,t,s[e])},I_=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},Rw=function(){var e=this.props,t=this.target,i=t.style,r=t._gsap,s,o;for(s=0;s<e.length;s+=3)e[s+1]?t[e[s]]=e[s+2]:e[s+2]?i[e[s]]=e[s+2]:i.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(sd,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)r[o]=this.tfm[o];r.svg&&(r.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=rd(),(!s||!s.isStart)&&!i[Tt]&&(I_(i),r.zOrigin&&i[Sn]&&(i[Sn]+=" "+r.zOrigin+"px",r.zOrigin=0,r.renderTransform()),r.uncache=1)}},D_=function(e,t){var i={target:e,props:[],revert:Rw,save:Cw};return e._gsap||En.core.getCache(e),t&&t.split(",").forEach(function(r){return i.save(r)}),i},U_,tf=function(e,t){var i=or.createElementNS?or.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):or.createElement(e);return i&&i.style?i:or.createElement(e)},xi=function n(e,t,i){var r=getComputedStyle(e);return r[t]||r.getPropertyValue(t.replace(sd,"-$1").toLowerCase())||r.getPropertyValue(t)||!i&&n(e,so(t)||t,1)||""},cp="O,Moz,ms,Ms,Webkit".split(","),so=function(e,t,i){var r=t||Kr,s=r.style,o=5;if(e in s&&!i)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(cp[o]+e in s););return o<0?null:(o===3?"ms":o>=0?cp[o]:"")+e},nf=function(){gw()&&window.document&&(op=window,or=op.document,Xs=or.documentElement,Kr=tf("div")||{style:{}},tf("div"),Tt=so(Tt),Sn=Tt+"Origin",Kr.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",U_=!!so("perspective"),rd=En.core.reverting,id=1)},zc=function n(e){var t=tf("svg",this.ownerSVGElement&&this.ownerSVGElement.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=this.parentNode,r=this.nextSibling,s=this.style.cssText,o;if(Xs.appendChild(t),t.appendChild(this),this.style.display="block",e)try{o=this.getBBox(),this._gsapBBox=this.getBBox,this.getBBox=n}catch{}else this._gsapBBox&&(o=this._gsapBBox());return i&&(r?i.insertBefore(this,r):i.appendChild(this)),Xs.removeChild(t),this.style.cssText=s,o},up=function(e,t){for(var i=t.length;i--;)if(e.hasAttribute(t[i]))return e.getAttribute(t[i])},N_=function(e){var t;try{t=e.getBBox()}catch{t=zc.call(e,!0)}return t&&(t.width||t.height)||e.getBBox===zc||(t=zc.call(e,!0)),t&&!t.width&&!t.x&&!t.y?{x:+up(e,["x","cx","x1"])||0,y:+up(e,["y","cy","y1"])||0,width:0,height:0}:t},F_=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&N_(e))},as=function(e,t){if(t){var i=e.style,r;t in Vi&&t!==Sn&&(t=Tt),i.removeProperty?(r=t.substr(0,2),(r==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),i.removeProperty(r==="--"?t:t.replace(sd,"-$1").toLowerCase())):i.removeAttribute(t)}},ar=function(e,t,i,r,s,o){var a=new yn(e._pt,t,i,0,1,o?L_:P_);return e._pt=a,a.b=r,a.e=s,e._props.push(i),a},fp={deg:1,rad:1,turn:1},Pw={grid:1,flex:1},Sr=function n(e,t,i,r){var s=parseFloat(i)||0,o=(i+"").trim().substr((s+"").length)||"px",a=Kr.style,l=_w.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),f=100,d=r==="px",h=r==="%",_,g,m,p;if(r===o||!s||fp[r]||fp[o])return s;if(o!=="px"&&!d&&(s=n(e,t,i,"px")),p=e.getCTM&&F_(e),(h||o==="%")&&(Vi[t]||~t.indexOf("adius")))return _=p?e.getBBox()[l?"width":"height"]:e[u],Lt(h?s/_*f:s/100*_);if(a[l?"width":"height"]=f+(d?o:r),g=~t.indexOf("adius")||r==="em"&&e.appendChild&&!c?e:e.parentNode,p&&(g=(e.ownerSVGElement||{}).parentNode),(!g||g===or||!g.appendChild)&&(g=or.body),m=g._gsap,m&&h&&m.width&&l&&m.time===Dn.time&&!m.uncache)return Lt(s/m.width*f);if(h&&(t==="height"||t==="width")){var y=e.style[t];e.style[t]=f+r,_=e[u],y?e.style[t]=y:as(e,t)}else(h||o==="%")&&!Pw[xi(g,"display")]&&(a.position=xi(e,"position")),g===e&&(a.position="static"),g.appendChild(Kr),_=Kr[u],g.removeChild(Kr),a.position="absolute";return l&&h&&(m=Qr(g),m.time=Dn.time,m.width=g[u]),Lt(d?_*s/f:_&&s?f/_*s:0)},Ii=function(e,t,i,r){var s;return id||nf(),t in mi&&t!=="transform"&&(t=mi[t],~t.indexOf(",")&&(t=t.split(",")[0])),Vi[t]&&t!=="transform"?(s=Yo(e,r),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:bl(xi(e,Sn))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||r||~(s+"").indexOf("calc("))&&(s=Ml[t]&&Ml[t](e,t,i)||xi(e,t)||Jg(e,t)||(t==="opacity"?1:0))),i&&!~(s+"").trim().indexOf(" ")?Sr(e,t,s,i)+i:s},Lw=function(e,t,i,r){if(!i||i==="none"){var s=so(t,e,1),o=s&&xi(e,s,1);o&&o!==i?(t=s,i=o):t==="borderColor"&&(i=xi(e,"borderTopColor"))}var a=new yn(this._pt,e.style,t,0,1,A_),l=0,c=0,u,f,d,h,_,g,m,p,y,x,T,C;if(a.b=i,a.e=r,i+="",r+="",r==="auto"&&(g=e.style[t],e.style[t]=r,r=xi(e,t)||r,g?e.style[t]=g:as(e,t)),u=[i,r],__(u),i=u[0],r=u[1],d=i.match(Ns)||[],C=r.match(Ns)||[],C.length){for(;f=Ns.exec(r);)m=f[0],y=r.substring(l,f.index),_?_=(_+1)%5:(y.substr(-5)==="rgba("||y.substr(-5)==="hsla(")&&(_=1),m!==(g=d[c++]||"")&&(h=parseFloat(g)||0,T=g.substr((h+"").length),m.charAt(1)==="="&&(m=Ws(h,m)+T),p=parseFloat(m),x=m.substr((p+"").length),l=Ns.lastIndex-x.length,x||(x=x||kn.units[t]||T,l===r.length&&(r+=x,a.e+=x)),T!==x&&(h=Sr(e,t,g,x)||0),a._pt={_next:a._pt,p:y||c===1?y:",",s:h,c:p-h,m:_&&_<4||t==="zIndex"?Math.round:0});a.c=l<r.length?r.substring(l,r.length):""}else a.r=t==="display"&&r==="none"?L_:P_;return $g.test(r)&&(a.e=0),this._pt=a,a},dp={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},Iw=function(e){var t=e.split(" "),i=t[0],r=t[1]||"50%";return(i==="top"||i==="bottom"||r==="left"||r==="right")&&(e=i,i=r,r=e),t[0]=dp[i]||i,t[1]=dp[r]||r,t.join(" ")},Dw=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var i=t.t,r=i.style,s=t.u,o=i._gsap,a,l,c;if(s==="all"||s===!0)r.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],Vi[a]&&(l=1,a=a==="transformOrigin"?Sn:Tt),as(i,a);l&&(as(i,Tt),o&&(o.svg&&i.removeAttribute("transform"),Yo(i,1),o.uncache=1,I_(r)))}},Ml={clearProps:function(e,t,i,r,s){if(s.data!=="isFromStart"){var o=e._pt=new yn(e._pt,t,i,0,0,Dw);return o.u=r,o.pr=-10,o.tween=s,e._props.push(i),1}}},qo=[1,0,0,1,0,0],O_={},k_=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},hp=function(e){var t=xi(e,Tt);return k_(t)?qo:t.substr(7).match(Xg).map(Lt)},od=function(e,t){var i=e._gsap||Qr(e),r=e.style,s=hp(e),o,a,l,c;return i.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?qo:s):(s===qo&&!e.offsetParent&&e!==Xs&&!i.svg&&(l=r.display,r.display="block",o=e.parentNode,(!o||!e.offsetParent)&&(c=1,a=e.nextElementSibling,Xs.appendChild(e)),s=hp(e),l?r.display=l:as(e,"display"),c&&(a?o.insertBefore(e,a):o?o.appendChild(e):Xs.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},rf=function(e,t,i,r,s,o){var a=e._gsap,l=s||od(e,!0),c=a.xOrigin||0,u=a.yOrigin||0,f=a.xOffset||0,d=a.yOffset||0,h=l[0],_=l[1],g=l[2],m=l[3],p=l[4],y=l[5],x=t.split(" "),T=parseFloat(x[0])||0,C=parseFloat(x[1])||0,M,w,I,S;i?l!==qo&&(w=h*m-_*g)&&(I=T*(m/w)+C*(-g/w)+(g*y-m*p)/w,S=T*(-_/w)+C*(h/w)-(h*y-_*p)/w,T=I,C=S):(M=N_(e),T=M.x+(~x[0].indexOf("%")?T/100*M.width:T),C=M.y+(~(x[1]||x[0]).indexOf("%")?C/100*M.height:C)),r||r!==!1&&a.smooth?(p=T-c,y=C-u,a.xOffset=f+(p*h+y*g)-p,a.yOffset=d+(p*_+y*m)-y):a.xOffset=a.yOffset=0,a.xOrigin=T,a.yOrigin=C,a.smooth=!!r,a.origin=t,a.originIsAbsolute=!!i,e.style[Sn]="0px 0px",o&&(ar(o,a,"xOrigin",c,T),ar(o,a,"yOrigin",u,C),ar(o,a,"xOffset",f,a.xOffset),ar(o,a,"yOffset",d,a.yOffset)),e.setAttribute("data-svg-origin",T+" "+C)},Yo=function(e,t){var i=e._gsap||new S_(e);if("x"in i&&!t&&!i.uncache)return i;var r=e.style,s=i.scaleX<0,o="px",a="deg",l=getComputedStyle(e),c=xi(e,Sn)||"0",u,f,d,h,_,g,m,p,y,x,T,C,M,w,I,S,b,U,j,V,Z,ie,$,te,X,pe,_e,ve,Ie,Ze,J,fe;return u=f=d=g=m=p=y=x=T=0,h=_=1,i.svg=!!(e.getCTM&&F_(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(r[Tt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Tt]!=="none"?l[Tt]:"")),r.scale=r.rotate=r.translate="none"),w=od(e,i.svg),i.svg&&(i.uncache?(X=e.getBBox(),c=i.xOrigin-X.x+"px "+(i.yOrigin-X.y)+"px",te=""):te=!t&&e.getAttribute("data-svg-origin"),rf(e,te||c,!!te||i.originIsAbsolute,i.smooth!==!1,w)),C=i.xOrigin||0,M=i.yOrigin||0,w!==qo&&(U=w[0],j=w[1],V=w[2],Z=w[3],u=ie=w[4],f=$=w[5],w.length===6?(h=Math.sqrt(U*U+j*j),_=Math.sqrt(Z*Z+V*V),g=U||j?Ds(j,U)*Vr:0,y=V||Z?Ds(V,Z)*Vr+g:0,y&&(_*=Math.abs(Math.cos(y*$s))),i.svg&&(u-=C-(C*U+M*V),f-=M-(C*j+M*Z))):(fe=w[6],Ze=w[7],_e=w[8],ve=w[9],Ie=w[10],J=w[11],u=w[12],f=w[13],d=w[14],I=Ds(fe,Ie),m=I*Vr,I&&(S=Math.cos(-I),b=Math.sin(-I),te=ie*S+_e*b,X=$*S+ve*b,pe=fe*S+Ie*b,_e=ie*-b+_e*S,ve=$*-b+ve*S,Ie=fe*-b+Ie*S,J=Ze*-b+J*S,ie=te,$=X,fe=pe),I=Ds(-V,Ie),p=I*Vr,I&&(S=Math.cos(-I),b=Math.sin(-I),te=U*S-_e*b,X=j*S-ve*b,pe=V*S-Ie*b,J=Z*b+J*S,U=te,j=X,V=pe),I=Ds(j,U),g=I*Vr,I&&(S=Math.cos(I),b=Math.sin(I),te=U*S+j*b,X=ie*S+$*b,j=j*S-U*b,$=$*S-ie*b,U=te,ie=X),m&&Math.abs(m)+Math.abs(g)>359.9&&(m=g=0,p=180-p),h=Lt(Math.sqrt(U*U+j*j+V*V)),_=Lt(Math.sqrt($*$+fe*fe)),I=Ds(ie,$),y=Math.abs(I)>2e-4?I*Vr:0,T=J?1/(J<0?-J:J):0),i.svg&&(te=e.getAttribute("transform"),i.forceCSS=e.setAttribute("transform","")||!k_(xi(e,Tt)),te&&e.setAttribute("transform",te))),Math.abs(y)>90&&Math.abs(y)<270&&(s?(h*=-1,y+=g<=0?180:-180,g+=g<=0?180:-180):(_*=-1,y+=y<=0?180:-180)),t=t||i.uncache,i.x=u-((i.xPercent=u&&(!t&&i.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*i.xPercent/100:0)+o,i.y=f-((i.yPercent=f&&(!t&&i.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-f)?-50:0)))?e.offsetHeight*i.yPercent/100:0)+o,i.z=d+o,i.scaleX=Lt(h),i.scaleY=Lt(_),i.rotation=Lt(g)+a,i.rotationX=Lt(m)+a,i.rotationY=Lt(p)+a,i.skewX=y+a,i.skewY=x+a,i.transformPerspective=T+o,(i.zOrigin=parseFloat(c.split(" ")[2])||!t&&i.zOrigin||0)&&(r[Sn]=bl(c)),i.xOffset=i.yOffset=0,i.force3D=kn.force3D,i.renderTransform=i.svg?Nw:U_?B_:Uw,i.uncache=0,i},bl=function(e){return(e=e.split(" "))[0]+" "+e[1]},Vc=function(e,t,i){var r=Qt(t);return Lt(parseFloat(t)+parseFloat(Sr(e,"x",i+"px",r)))+r},Uw=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,B_(e,t)},Fr="0deg",_o="0px",Or=") ",B_=function(e,t){var i=t||this,r=i.xPercent,s=i.yPercent,o=i.x,a=i.y,l=i.z,c=i.rotation,u=i.rotationY,f=i.rotationX,d=i.skewX,h=i.skewY,_=i.scaleX,g=i.scaleY,m=i.transformPerspective,p=i.force3D,y=i.target,x=i.zOrigin,T="",C=p==="auto"&&e&&e!==1||p===!0;if(x&&(f!==Fr||u!==Fr)){var M=parseFloat(u)*$s,w=Math.sin(M),I=Math.cos(M),S;M=parseFloat(f)*$s,S=Math.cos(M),o=Vc(y,o,w*S*-x),a=Vc(y,a,-Math.sin(M)*-x),l=Vc(y,l,I*S*-x+x)}m!==_o&&(T+="perspective("+m+Or),(r||s)&&(T+="translate("+r+"%, "+s+"%) "),(C||o!==_o||a!==_o||l!==_o)&&(T+=l!==_o||C?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Or),c!==Fr&&(T+="rotate("+c+Or),u!==Fr&&(T+="rotateY("+u+Or),f!==Fr&&(T+="rotateX("+f+Or),(d!==Fr||h!==Fr)&&(T+="skew("+d+", "+h+Or),(_!==1||g!==1)&&(T+="scale("+_+", "+g+Or),y.style[Tt]=T||"translate(0, 0)"},Nw=function(e,t){var i=t||this,r=i.xPercent,s=i.yPercent,o=i.x,a=i.y,l=i.rotation,c=i.skewX,u=i.skewY,f=i.scaleX,d=i.scaleY,h=i.target,_=i.xOrigin,g=i.yOrigin,m=i.xOffset,p=i.yOffset,y=i.forceCSS,x=parseFloat(o),T=parseFloat(a),C,M,w,I,S;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=$s,c*=$s,C=Math.cos(l)*f,M=Math.sin(l)*f,w=Math.sin(l-c)*-d,I=Math.cos(l-c)*d,c&&(u*=$s,S=Math.tan(c-u),S=Math.sqrt(1+S*S),w*=S,I*=S,u&&(S=Math.tan(u),S=Math.sqrt(1+S*S),C*=S,M*=S)),C=Lt(C),M=Lt(M),w=Lt(w),I=Lt(I)):(C=f,I=d,M=w=0),(x&&!~(o+"").indexOf("px")||T&&!~(a+"").indexOf("px"))&&(x=Sr(h,"x",o,"px"),T=Sr(h,"y",a,"px")),(_||g||m||p)&&(x=Lt(x+_-(_*C+g*w)+m),T=Lt(T+g-(_*M+g*I)+p)),(r||s)&&(S=h.getBBox(),x=Lt(x+r/100*S.width),T=Lt(T+s/100*S.height)),S="matrix("+C+","+M+","+w+","+I+","+x+","+T+")",h.setAttribute("transform",S),y&&(h.style[Tt]=S)},Fw=function(e,t,i,r,s){var o=360,a=Wt(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?Vr:1),c=l-r,u=r+c+"deg",f,d;return a&&(f=s.split("_")[1],f==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),f==="cw"&&c<0?c=(c+o*lp)%o-~~(c/o)*o:f==="ccw"&&c>0&&(c=(c-o*lp)%o-~~(c/o)*o)),e._pt=d=new yn(e._pt,t,i,r,c,xw),d.e=u,d.u="deg",e._props.push(i),d},pp=function(e,t){for(var i in t)e[i]=t[i];return e},Ow=function(e,t,i){var r=pp({},i._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=i.style,a,l,c,u,f,d,h,_;r.svg?(c=i.getAttribute("transform"),i.setAttribute("transform",""),o[Tt]=t,a=Yo(i,1),as(i,Tt),i.setAttribute("transform",c)):(c=getComputedStyle(i)[Tt],o[Tt]=t,a=Yo(i,1),o[Tt]=c);for(l in Vi)c=r[l],u=a[l],c!==u&&s.indexOf(l)<0&&(h=Qt(c),_=Qt(u),f=h!==_?Sr(i,l,c,_):parseFloat(c),d=parseFloat(u),e._pt=new yn(e._pt,a,l,f,d-f,ef),e._pt.u=_||0,e._props.push(l));pp(a,r)};xn("padding,margin,Width,Radius",function(n,e){var t="Top",i="Right",r="Bottom",s="Left",o=(e<3?[t,i,r,s]:[t+s,t+i,r+i,r+s]).map(function(a){return e<2?n+a:"border"+a+n});Ml[e>1?"border"+n:n]=function(a,l,c,u,f){var d,h;if(arguments.length<4)return d=o.map(function(_){return Ii(a,_,c)}),h=d.join(" "),h.split(d[0]).length===5?d[0]:h;d=(u+"").split(" "),h={},o.forEach(function(_,g){return h[_]=d[g]=d[g]||d[(g-1)/2|0]}),a.init(l,h,f)}});var z_={name:"css",register:nf,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,i,r,s){var o=this._props,a=e.style,l=i.vars.startAt,c,u,f,d,h,_,g,m,p,y,x,T,C,M,w,I;id||nf(),this.styles=this.styles||D_(e),I=this.styles.props,this.tween=i;for(g in t)if(g!=="autoRound"&&(u=t[g],!(Ln[g]&&M_(g,t,i,r,e,s)))){if(h=typeof u,_=Ml[g],h==="function"&&(u=u.call(i,r,e,s),h=typeof u),h==="string"&&~u.indexOf("random(")&&(u=Wo(u)),_)_(this,e,g,u,i)&&(w=1);else if(g.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(g)+"").trim(),u+="",pr.lastIndex=0,pr.test(c)||(m=Qt(c),p=Qt(u)),p?m!==p&&(c=Sr(e,g,c,p)+p):m&&(u+=m),this.add(a,"setProperty",c,u,r,s,0,0,g),o.push(g),I.push(g,0,a[g]);else if(h!=="undefined"){if(l&&g in l?(c=typeof l[g]=="function"?l[g].call(i,r,e,s):l[g],Wt(c)&&~c.indexOf("random(")&&(c=Wo(c)),Qt(c+"")||c==="auto"||(c+=kn.units[g]||Qt(Ii(e,g))||""),(c+"").charAt(1)==="="&&(c=Ii(e,g))):c=Ii(e,g),d=parseFloat(c),y=h==="string"&&u.charAt(1)==="="&&u.substr(0,2),y&&(u=u.substr(2)),f=parseFloat(u),g in mi&&(g==="autoAlpha"&&(d===1&&Ii(e,"visibility")==="hidden"&&f&&(d=0),I.push("visibility",0,a.visibility),ar(this,a,"visibility",d?"inherit":"hidden",f?"inherit":"hidden",!f)),g!=="scale"&&g!=="transform"&&(g=mi[g],~g.indexOf(",")&&(g=g.split(",")[0]))),x=g in Vi,x){if(this.styles.save(g),T||(C=e._gsap,C.renderTransform&&!t.parseTransform||Yo(e,t.parseTransform),M=t.smoothOrigin!==!1&&C.smooth,T=this._pt=new yn(this._pt,a,Tt,0,1,C.renderTransform,C,0,-1),T.dep=1),g==="scale")this._pt=new yn(this._pt,C,"scaleY",C.scaleY,(y?Ws(C.scaleY,y+f):f)-C.scaleY||0,ef),this._pt.u=0,o.push("scaleY",g),g+="X";else if(g==="transformOrigin"){I.push(Sn,0,a[Sn]),u=Iw(u),C.svg?rf(e,u,0,M,0,this):(p=parseFloat(u.split(" ")[2])||0,p!==C.zOrigin&&ar(this,C,"zOrigin",C.zOrigin,p),ar(this,a,g,bl(c),bl(u)));continue}else if(g==="svgOrigin"){rf(e,u,1,M,0,this);continue}else if(g in O_){Fw(this,C,g,d,y?Ws(d,y+u):u);continue}else if(g==="smoothOrigin"){ar(this,C,"smooth",C.smooth,u);continue}else if(g==="force3D"){C[g]=u;continue}else if(g==="transform"){Ow(this,u,e);continue}}else g in a||(g=so(g)||g);if(x||(f||f===0)&&(d||d===0)&&!vw.test(u)&&g in a)m=(c+"").substr((d+"").length),f||(f=0),p=Qt(u)||(g in kn.units?kn.units[g]:m),m!==p&&(d=Sr(e,g,c,p)),this._pt=new yn(this._pt,x?C:a,g,d,(y?Ws(d,y+f):f)-d,!x&&(p==="px"||g==="zIndex")&&t.autoRound!==!1?Sw:ef),this._pt.u=p||0,m!==p&&p!=="%"&&(this._pt.b=c,this._pt.r=yw);else if(g in a)Lw.call(this,e,g,c,y?y+u:u);else if(g in e)this.add(e,g,c||e[g],y?y+u:u,r,s);else if(g!=="parseTransform"){Yf(g,u);continue}x||(g in a?I.push(g,0,a[g]):I.push(g,1,c||e[g])),o.push(g)}}w&&C_(this)},render:function(e,t){if(t.tween._time||!rd())for(var i=t._pt;i;)i.r(e,i.d),i=i._next;else t.styles.revert()},get:Ii,aliases:mi,getSetter:function(e,t,i){var r=mi[t];return r&&r.indexOf(",")<0&&(t=r),t in Vi&&t!==Sn&&(e._gsap.x||Ii(e,"x"))?i&&ap===i?t==="scale"?Tw:Ew:(ap=i||{})&&(t==="scale"?ww:Aw):e.style&&!Xf(e.style[t])?Mw:~t.indexOf("-")?bw:td(e,t)},core:{_removeProperty:as,_getMatrix:od}};En.utils.checkPrefix=so;En.core.getStyleSaver=D_;(function(n,e,t,i){var r=xn(n+","+e+","+t,function(s){Vi[s]=1});xn(e,function(s){kn.units[s]="deg",O_[s]=1}),mi[r[13]]=n+","+e,xn(i,function(s){var o=s.split(":");mi[o[1]]=r[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");xn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(n){kn.units[n]="px"});En.registerPlugin(z_);var Hi=En.registerPlugin(z_)||En;Hi.core.Tween;const mp=Fe(0),sf=Fe(!1),of={value:0};function kw(){mp.value+=1,Hi.to(of,{value:mp.value,duration:.9,ease:"power2.inOut",overwrite:!0})}const V_=n=>(Gi("data-v-da963110"),n=n(),Wi(),n),Bw={class:"fixed top-0 left-0 w-full h-[15vh] flex justify-between items-center gap-4 z-[1000] header"},zw={key:1,href:"#start",class:"flex justify-center items-center shrink-0 whitespace-nowrap cursor-pointer opacity-80 hover:opacity-90 max-[500px]:hidden","aria-label":"Zack Stout, home"},Vw={class:"hidden max-[500px]:flex shrink-0"},Hw=["aria-hidden","title","aria-label"],Gw=V_(()=>L("span",{class:"text-lg leading-none"},"↻",-1)),Ww={class:"max-[360px]:hidden"},Xw={class:"nav"},$w=["aria-hidden","title","aria-label"],qw=V_(()=>L("span",{class:"text-lg leading-none"},"↻",-1)),Yw=on({__name:"Header",props:{bgAction:{}},setup(n){const e=n,t=Kt(()=>e.bgAction==="reroll"?{label:"Reroll",shortLabel:"Reroll",title:"Reroll the scenery",onClick:kw}:{label:$t.value.name,shortLabel:"Theme",title:`Change background (current: ${$t.value.name})`,onClick:bT}),i=Kt(()=>e.bgAction==="reroll"&&!sf.value);function r(){Hm.emit("scrollTop",null)}const s=["blog","resume","projects","photos","/villages","/phyllotaxis","/moon"],o=Fe(!s.some(c=>window.location.href.includes(c))),a=Fe(window.location.href);window.addEventListener("hashchange",()=>{o.value=!s.some(c=>window.location.href.includes(c)),a.value=window.location.href});function l(c){return c==="home"?o.value?"opacity-90 underline underline-offset-4":"opacity-60":a.value.includes(c)?"opacity-90 underline underline-offset-4":"opacity-60"}return $i(()=>{console.log(window.innerWidth)}),(c,u)=>(ye(),Te("div",Bw,[o.value?(ye(),Te("div",{key:0,onClick:r,class:"flex justify-center items-center shrink-0 whitespace-nowrap cursor-pointer opacity-80 hover:opacity-90 max-[500px]:hidden","aria-label":"Zack Stout, back to top"}," ZACK STOUT ")):(ye(),Te("a",zw," ZACK STOUT ")),L("span",Vw,[c.bgAction?(ye(),Te("button",{key:0,class:mt(["bg-btn",{"invisible !opacity-0":i.value}]),"aria-hidden":i.value,title:t.value.title,"aria-label":t.value.title,onClick:u[0]||(u[0]=(...f)=>t.value.onClick&&t.value.onClick(...f))},[Gw,L("span",Ww,Ne(t.value.shortLabel),1)],10,Hw)):en("",!0)]),L("div",Xw,[L("a",{href:"#start",class:mt(["cursor-pointer hover:opacity-90",l("home")])},"Home ",2),L("a",{href:"#/blog",class:mt(["cursor-pointer hover:opacity-90",l("blog")])},"Writing ",2),L("a",{href:"#/projects",class:mt(["cursor-pointer hover:opacity-90",l("projects")])},"Projects",2),L("a",{href:"#/resume",class:mt(["cursor-pointer hover:opacity-90",l("resume")])},"About",2),c.bgAction?(ye(),Te("button",{key:0,class:mt(["bg-btn max-[500px]:!hidden",{"invisible !opacity-0":i.value}]),"aria-hidden":i.value,title:t.value.title,"aria-label":t.value.title,onClick:u[1]||(u[1]=(...f)=>t.value.onClick&&t.value.onClick(...f))},[qw,L("span",null,Ne(t.value.label),1)],10,$w)):en("",!0)])]))}}),Mi=(n,e)=>{const t=n.__vccOpts||n;for(const[i,r]of e)t[i]=r;return t},Kw=Mi(Yw,[["__scopeId","data-v-da963110"]]);var jw=`varying vec2 vUv;

void main()
{
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    vUv = uv;
}`,Zw=`varying vec2 vUv;

uniform float uTime;
uniform float uAspect;
uniform float uProgress;
uniform float uIsMobile;

uniform float uSeed;

uniform float uEnd;
uniform float uBurst;
uniform float uBurstSeed;
uniform float uGlow;
uniform vec2 uFireworkCenter;

mat2 rotate2D(const in float r){
    float c = cos(r);
    float s = sin(r);
    return mat2(c, -s, s, c);
}

float random(in vec2 st) {

    return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453);

}

float wavelet(vec2 p, float phase, float k) {
    float d = 0.0, s = 1.0, m=0.0, a = 0.0;
    for (float i = 0.0; i < 4.0; i++) {
        vec2 q = p*s;
        a = random(floor(q)) * 1e3;
        
        
        
        q = (fract(q) - 0.5) * rotate2D(a);
        d += sin(q.x * 10.0 + phase) * smoothstep(.25, 0.0, dot(q,q)) / s;
        p = p * mat2(0.54,-0.84, 0.84, 0.54) + i;
        m += 1.0 / s;
        s *= k; 
    }
    return d / m;
}

float wavelet(vec3 p, float k) {
    return wavelet(p.xy, p.z, k);
}

float wavelet(vec3 p) {
    return wavelet(p, 1.24);
} 

float wavelet(vec2 p, float phase) {
    return wavelet(p, phase, 1.24);
} 

float wavelet(vec2 p) {
    return wavelet(p, 0.0, 1.24);
} 

vec3 mod289(vec3 x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 mod289(vec4 x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 permute(vec4 x) {
     return mod289(((x*34.0)+1.0)*x);
}

vec4 taylorInvSqrt(vec4 r)
{
  return 1.79284291400159 - 0.85373472095314 * r;
}

float snoise(vec3 v)
  {
  const vec2  C = vec2(1.0/6.0, 1.0/3.0) ;
  const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);

  vec3 i  = floor(v + dot(v, C.yyy) );
  vec3 x0 =   v - i + dot(i, C.xxx) ;

  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min( g.xyz, l.zxy );
  vec3 i2 = max( g.xyz, l.zxy );

  
  
  
  
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy; 
  vec3 x3 = x0 - D.yyy;      

  i = mod289(i);
  vec4 p = permute( permute( permute(
             i.z + vec4(0.0, i1.z, i2.z, 1.0 ))
           + i.y + vec4(0.0, i1.y, i2.y, 1.0 ))
           + i.x + vec4(0.0, i1.x, i2.x, 1.0 ));

  float n_ = 0.142857142857; 
  vec3  ns = n_ * D.wyz - D.xzx;

  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);  

  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_ );    

  vec4 x = x_ *ns.x + ns.yyyy;
  vec4 y = y_ *ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);

  vec4 b0 = vec4( x.xy, y.xy );
  vec4 b1 = vec4( x.zw, y.zw );

  
  
  vec4 s0 = floor(b0)*2.0 + 1.0;
  vec4 s1 = floor(b1)*2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy ;
  vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww ;

  vec3 p0 = vec3(a0.xy,h.x);
  vec3 p1 = vec3(a0.zw,h.y);
  vec3 p2 = vec3(a1.xy,h.z);
  vec3 p3 = vec3(a1.zw,h.w);

  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;

  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot( m*m, vec4( dot(p0,x0), dot(p1,x1),
                                dot(p2,x2), dot(p3,x3) ) );
  }

float rand(vec2 co){
    return fract(sin(dot(co, vec2(12.9898, 78.233))) * 43758.5453);
}

float srand(vec2 co){
    return rand(co + floor(uSeed + .5) * vec2(17.13, 31.7));
}

float ssnoise(vec3 v){
    return snoise(v + vec3(0., 0., uSeed * 1.7));
}

vec3 hsv2rgb(vec3 c)
{
    vec4 K = vec4(1.0, 2.0 / 3.0, 1.0 / 3.0, 3.0);
    vec3 p = abs(fract(c.xxx + K.xyz) * 6.0 - K.www);
    return c.z * mix(K.xxx, clamp(p - K.xxx, 0.0, 1.0), c.y);
}

void main()
{
    vec2 uv = vUv;
    uv.x *= uAspect;

    
    
    float planeSize = uIsMobile > .5 ? 1.8 : 2.4;
    vec2 suv = (vUv - .5) * planeSize / 1.535 + .5;

    
    
    vec2 fireP = vec2(suv.x * uAspect, suv.y);
    vec2 fireCenter = vec2(uFireworkCenter.x * uAspect, uFireworkCenter.y);

    
    
    float ringLight = 0.;
    if (uBurst > 0.) {
        vec2 toP = fireP - fireCenter;
        float dist = length(toP);
        vec2 outward = toP / max(dist, 1e-4);
        float push = 0.;
        for (int k = 0; k < 3; k++){
            float fk = float(k);
            
            float tk = uBurst - fk * .07;
            if (tk <= 0.) continue;
            
            float offset = dist - tk * 2.2;
            float strength = (1. - smoothstep(0., .45, tk)) * (1. - fk * .3);
            float band = exp(-offset * offset / .0016);
            push += sin(offset * 70.) * band * strength * .012;
            ringLight += band * strength;
        }
        
        vec2 shift = outward * push;
        suv -= vec2(shift.x / uAspect, shift.y);
        uv -= shift * 1.535 / planeSize;
    }
    float sx = suv.x * uAspect;

    
    vec3 sky = vec3(.7, .8, .9);
    vec3 darksky = vec3(.2, .2, .9);

    vec3 gold = vec3(.8, .5, .2); 
    vec3 mag = vec3(.9, .1, .9); 

    vec3 c = vec3(0.0);

    for (int i=0; i < 9; i++){
        vec2 tgt = vec2(.5 + rand(uv), .5 + rand(uv));
        tgt.x *= uAspect;

        float x = .002 / distance(uv, tgt);
        

        c += hsv2rgb(vec3(.7 + uProgress * 1.15, 1., x));
    }

    
    float timeInterval = 1./7.;
    timeInterval *= .9;

    
    float starTime = timeInterval * 1.;
    float starTransition = .1;

   

    if (uProgress < starTime + starTransition){
       
    

    for (int i=0; i < 12; i++){
        

        float offset = -1. * srand(vec2(i * 7)) * .1;

        
        float s1 = smoothstep(starTime - starTransition, starTime + offset, uProgress);
        float s2 = smoothstep(starTime + starTransition, starTime + offset, uProgress);

        
        vec2 ctr = vec2(1.5 - srand(vec2(i * 30)), srand(vec2(i + 12)));

        float xOffset = uIsMobile > .5 ? .01 : .75;
        float xScl = uIsMobile > .5 ? .3 : .5;
        ctr.x = ctr.x * xScl + xOffset;
        ctr.y = ctr.y * .5 + 0.25;

        
        ctr = mix(vec2(.5 * uAspect, .5), ctr, s1);

        float e1 = distance(uv,ctr);
        
        e1 = step(e1, .15);

        float r = 0.0005 + 0.0015 * srand(vec2(i + 3));
        r += .0003 * sin(uTime * 2. + float(i) * 3.);

        vec3 c1 = hsv2rgb(vec3(.6 + .25 * srand(vec2(i)), 1., r / distance(uv, ctr)));

        
        c += c1 * e1 * s1 * s2;
    }

    }
   
   
   

   
    float mtnTime = timeInterval * 2.;
    float mtnTransition = .1;

    if (uProgress < mtnTime + mtnTransition && uProgress > mtnTime - mtnTransition){
    
    vec2 uvC = uv;
    uvC *= 40.;
    uvC = floor(uvC);
    float offset = uvC.x + uvC.y;
    offset = floor(offset);

    float t = mtnTime + 0.01 * 0.;

    float ms1 = smoothstep(t - mtnTransition, t, uProgress);
    float ms2 = smoothstep(t + mtnTransition, t, uProgress);

    
   

    vec3 mtn = gold;
    mtn = mix(mtn, mag, uv.y - .2); 

    float d = distance(uv, vec2(.5 * uAspect, .5));
    float sunSize = .2;
    sunSize = mix(0., sunSize, ms1);

    
    float distort = 1.;
    
    distort = ssnoise(vec3(20. * vec2(uv.x - .5 * uAspect, uv.y - .5), 1.)) * .2;
    sunSize += mix(0., distort, 1. - ms2);

    float drawMtn = 1.;

    
    for (int i=0; i < 6; i++){
      float y = .5 - pow(float(i) / 6., 2.) * .25;
      y += mix(0., distort * .08, 1. - ms2);
      float h = .1 + pow(float(i) / 6., 4.) * .005;
      if (abs(uv.y - y) < h * .05 && distance(uv, vec2(.5 * uAspect, .5)) < sunSize){
        
        drawMtn = 0.;
        mtn = vec3(.05);
        break;
      } 
      
    }

    if (drawMtn > .5){
      mtn = mix(mtn, vec3(0.05), 1. - step(d, sunSize));
    }

    
    
    
    
    
    
    
    

    for (int i=0; i < 16; i++){
        float w = .6 + srand(vec2(i)) * .4;
        float xx = srand(vec2(i + 2)) * 2.;
        float y = .1 + srand(vec2(i + 1)) * .1;

        y += mix(0., .2, pow(ms1, .5));
        y -= mix(.2, 0., pow(ms2, .5));

        vec3 bg = vec3(.3, .8, .6);
        bg.b += srand(vec2(i + 20)) * .6 * cos(uTime * .3 + float(i));

        
        float amt = step(abs(uv.x - xx), w);

        
        amt = step(abs(uv.x -xx), w * -1. * (uv.y - y));

        

        
        c = mix(c, bg, ms1 * ms2 * amt);
    }

    
    c += mtn * ms1 * ms2;

  }

   

    
    float treeTime = timeInterval * 3.;
    float treeTransition = .1;

    if (uProgress < treeTime + treeTransition && uProgress > treeTime - treeTransition){

    float ts1 = smoothstep(treeTime - treeTransition, treeTime, uProgress);
    float ts2 = smoothstep(treeTime + treeTransition, treeTime, uProgress);

    float timeOffset = cos(uTime * .2 + uv.x * uv.x) * .4;
    vec3 tree = mix(sky, darksky, 1. - uv.y + timeOffset);

    
    float hill = cos(uv.x * 4.) * .1;
    vec3 hillColor = vec3(.3, .8, .6);

    float hill3 = cos(uv.x * 2.) * .07;
    float hill3Cut = .4 - uv.y;
    
    hill3Cut += abs(fract(uv.x * 40.) - .5) * (ts1) * .05;
    hill3 = step(hill3, hill3Cut);
    tree = mix(tree, hillColor * .7, hill3);

    

    tree = mix(tree, hillColor, .4 - pow(ts1, 20.) - uv.y + hill);

float hillCut = -.6 + pow(ts1, .02) - uv.y;
     
    hillCut += abs(fract(uv.x * 20.) - .5) * (ts1) * .1;

    hill = step(hill, hillCut);

    tree = mix(tree, hillColor * .85, hill);

   

    
    
    
    
    

    
    
    
    

    

    
    float limit = (ts1  -.3) * (ts2 +.3);
    limit = pow(limit, 8.);
    limit *= 60.;
    
    limit = min(limit, 20.);

    
    
    
    
    
    
    
    
    
    
    
    
    
    

     float hill2 = cos(uv.x * 6.) * .08;
     float hill2Cut = -.6 + ts2 * .9 - uv.y;

     
    hill2Cut += abs(fract(uv.x * 10.) - .5) * (ts1) * .2;

    hill2 = step(hill2, hill2Cut);

    
    
    

    tree = mix(tree, hillColor * 1., hill2);

    
    
    float size = ssnoise(vec3(uv, 1. + (ts1 + ts2) * .3));
    vec3 treeBg = vec3(.7, .3, .3);
    float treeBg2 = ssnoise(vec3(floor(uv * size * (8. + 4. * cos((ts1 + ts2) * .3))), 1.)) * .5;
    treeBg.g += treeBg2 * .2;

    
    

    
    
    

    vec3 darkbrown = vec3(.3, .2, .1);
    vec3 tan = vec3(.8, .6, .4);
    
    float barkEdge = snoise(vec3(uv * .1, 1. + (ts1 + ts2) * .4));
    
    barkEdge += snoise(vec3(uv * 50., 1. + (ts1 + ts2) * .4)) * .005;

    float edge = uIsMobile > .5 ? .3 : 1.1;
    float barkEdge2 = step(barkEdge, edge - uv.x);
    float barkEdgeTan = step(barkEdge, edge + .01 - uv.x);
    float barkEdge3 = step(barkEdge, edge + .02 - uv.x);
    tree = mix( tree, darkbrown, barkEdge3);
    tree = mix(tree, tan, barkEdgeTan);
    tree = mix(tree, treeBg, barkEdge2);

    c += tree * ts1 * ts2;
    }

   

    
    float villageTime = timeInterval * 4.;
    float villageTransition = .1;

    if (uProgress < villageTime + villageTransition && uProgress > villageTime - villageTransition){

    float vs1 = smoothstep(villageTime - villageTransition, villageTime, uProgress);
    float vs2 = smoothstep(villageTime + villageTransition, villageTime, uProgress);

    vec3 village = mix(darksky, sky, 1. - uv.y);

    float goldOffset = .3;
    float magOffset = .6;
    village = mix(village, gold, goldOffset + (1.2 * vs1 - uv.y) * 1.);

    village = mix(village, vec3(1., .2, .1), magOffset + 2.5 * pow(1. - vs2, 4.) - uv.y * 3.);

    
    

    
    float cityY = snoise(vec3(uv.x * 10., 1., 1.)) * 3.;
    
    float pp = uProgress * 3.;

    cityY = ssnoise(vec3(floor(uv.x * 100. + 50. * cos(pp * .1)) * (.02 + .01 * cos(pp * .2)), 2., 3. + .2 * cos(pp))* 3.);

    village = mix(village, vec3(.05), step(uv.y, cityY));

    c += village * vs1 * vs2;

    }

   

    
    
    float tideTime = timeInterval * 5. * .95;
    float tideTransition = .1;

    if (uProgress < tideTime + tideTransition && uProgress > tideTime - tideTransition){

    float tps1 = smoothstep(tideTime - tideTransition, tideTime, uProgress);
    float tps2 = smoothstep(tideTime + tideTransition, tideTime, uProgress);

    vec3 tide = vec3(uv, .5);
    vec3 slate = vec3(.44, .5, .86);
    vec3 seaweed = vec3(.2, .5, .1);
    vec3 cerulean = vec3(0., .48, .65);
    vec3 slate2 = vec3(.2, .3, .3);

    float rockyNoise = ssnoise(vec3(uv * 15., .5));
    rockyNoise = step(rockyNoise, .6);
    vec3 rock = mix(seaweed, slate2, rockyNoise);

    
    float edgeNoise = snoise(vec3(uv.y * 70., 1., 2.));
    edgeNoise += snoise(vec3(uv.y * 2., 3., 4. + uProgress * 2.)) * 7.;

    
    float rockEdge = uIsMobile > .5 ? .4 : 1.;
    edgeNoise = step(edgeNoise * .005, uv.x - rockEdge);
    vec3 bg = mix(seaweed, vec3(1.) - vec3(.8,.8,.9), edgeNoise);

    float bgNoise = ssnoise(vec3(uv * 4., 1.));
    bgNoise += ssnoise(vec3(uv * 10., 2. + uProgress * 3.)) * (tps1);
    bgNoise = pow(bgNoise, 3.);
    bgNoise = abs(bgNoise);
    bgNoise = smoothstep(.25, .26, bgNoise);
    
    tide = mix(rock, cerulean * 1.1, bgNoise);

    vec3 edge = vec3(1.) - vec3(.8, .8, .9);
    float waterNoise = ssnoise(vec3(uv * 4., 1. + uProgress * 5.));
    waterNoise += ssnoise(vec3(uv * 60., 3. + uProgress * 2.));
    waterNoise = step(waterNoise, 1.2);

    
    vec3 cloud = vec3(1.);
    cloud = mix(cloud, vec3(1., .8, .8), rand(floor(uv * 8.)));

  
    edge = mix(cloud, cerulean, waterNoise);

    
    
    tide = mix(edge, tide, edgeNoise);

    c += tide * tps1 * tps2;

    }

   

    
    float diveTime = timeInterval * 6. * .99;
    float diveTransition = .1;

    if (uProgress < diveTime + diveTransition && uProgress > diveTime - diveTransition){

    float ds1 = smoothstep(diveTime - diveTransition, diveTime, uProgress);
    float ds2 = smoothstep(diveTime + diveTransition, diveTime, uProgress);

    
    float descent = smoothstep(diveTime - diveTransition, diveTime + diveTransition, uProgress);

    
    vec3 surfaceColor = mix(vec3(.10, .28, .55), vec3(.04, .10, .30), descent);
    vec3 deepColor = vec3(.01, .02, .10);
    vec3 dive = mix(deepColor, surfaceColor, smoothstep(-.1, 1.1, suv.y));

    
    float shaftX = sx + suv.y * .35;
    float shaft = ssnoise(vec3(shaftX * 3.5, 0., 21. + descent * .8)) * .5 + .5;
    shaft = smoothstep(.5, .9, shaft) * smoothstep(.15, 1., suv.y);
    dive += vec3(.30, .55, .85) * shaft * .26 * (1. - descent * .7);

    
    
    for (int i = 0; i < 4; i++){
        float near = float(i) / 3.;
        float x = sx * mix(1.4, 3.2, near) + float(i) * 13.7;
        float ridge = ssnoise(vec3(x, float(i) * 3.1, 7.)) * .5
            + ssnoise(vec3(x * 2.3, float(i) * 3.1, 9.)) * .3
            + ssnoise(vec3(x * 6., float(i) * 3.1, 11.)) * .12;
        float base = mix(.34, .04, near) + descent * mix(.05, .28, near);
        float h = base + ridge * mix(.06, .2, near);
        float inside = smoothstep(h + .004, h - .004, suv.y);
        
        vec3 ridgeColor = mix(vec3(.07, .17, .38), vec3(.005, .01, .04), near);
        ridgeColor = mix(ridgeColor, surfaceColor, .25 * (1. - near));
        dive = mix(dive, ridgeColor, inside);
    }

    c += dive * ds1 * ds2;

    }

   

    

    if (uEnd > 0.) {
        
        vec2 p = fireP;
        vec2 center = fireCenter;
        float gather = smoothstep(0., 1., uEnd);

        
        float lightsShown = uBurst > 0. ? smoothstep(.8, 1., uBurst) : 1.;
        float bright = smoothstep(0., .4, uEnd) * lightsShown * (1. + uGlow);

        for (int i = 0; i < 20; i++){
            float fi = float(i);
            
            vec2 start = vec2(srand(vec2(fi, 3.)) * uAspect, srand(vec2(fi, 5.)));
            
            float a = 6.2831 * rand(vec2(fi, 7. + uBurstSeed * 3.1));
            float rr = .055 * sqrt(rand(vec2(fi, 11. + uBurstSeed * 3.1)));
            vec2 home = center + vec2(cos(a), sin(a)) * rr;
            vec2 pos = mix(start, home, gather);

            float d = distance(p, pos);
            float r = .0012 + .0016 * srand(vec2(fi, 13.));
            vec3 col = hsv2rgb(vec3(.08 + .07 * srand(vec2(fi, 17.)), .85, 1.));
            c += col * (r / d) * exp(-d * 25.) * bright;
        }

        if (uBurst > 0.) {
            float t = uBurst;

            
            float dc = distance(p, center);
            c += vec3(1., .9, .7) * exp(-dc * 22.) * pow(1. - t, 6.) * .9;

            
            c += vec3(.35, .6, .9) * ringLight * .07;

            
            
            for (int i = 0; i < 36; i++){
                float fi = float(i);
                float r1 = rand(vec2(fi, 23. + uBurstSeed));
                float r2 = rand(vec2(fi, 29. + uBurstSeed));
                float r3 = rand(vec2(fi, 31. + uBurstSeed));
                float r4 = rand(vec2(fi, 37. + uBurstSeed));
                
                float size = rand(vec2(fi, 43. + uBurstSeed)) < .4 ? .5 : 1.;

                float heading = 6.2831 * (fi / 36. + .3 * r1);
                
                float curl = (r2 - .5) * 6.;
                float bodyLength = (.07 + .07 * r3) * size;
                
                float swum = (.22 + .2 * r4) * (1. - pow(1. - t, 5.));
                float fade = 1. - smoothstep(.2, .5, t);

                
                vec2 headDir = vec2(cos(heading + curl * swum * .5), sin(heading + curl * swum * .5));
                if (distance(p, center + headDir * swum) > bodyLength + .08) continue;

                float waveSize = (.01 + .008 * r1) * size;
                float bodyGlow = 0.;
                vec2 prev = vec2(0.);
                for (int j = 0; j <= 12; j++){
                    float along = float(j) / 12.;
                    float u = max(swum - bodyLength * along, 0.);
                    float h = heading + curl * u * .5;
                    vec2 dir = vec2(cos(h), sin(h));
                    vec2 normal = vec2(-dir.y, dir.x);
                    
                    float wave = sin(u * 42. / size - t * 24. + r2 * 6.2831) * waveSize * smoothstep(0., .06, u);
                    vec2 point = center + dir * u + normal * wave;

                    if (j > 0) {
                        vec2 pa = p - point;
                        vec2 ba = prev - point;
                        float k = clamp(dot(pa, ba) / (dot(ba, ba) + 1e-6), 0., 1.);
                        
                        float segAlong = (float(j) - 1. + k) / 12.;
                        float width = mix(.0035, .0004, segAlong) * size;
                        float d = max(length(pa - ba * k) - width, 0.);
                        float taper = mix(1., .25, segAlong);
                        bodyGlow = max(bodyGlow, taper * (.0011 * size / max(d, .0006)) * exp(-d * 55. / size));
                    }
                    prev = point;
                }

                
                
                float r5 = rand(vec2(fi, 41. + uBurstSeed));
                vec3 swimCol = r5 < .333 ? vec3(.45, .8, 1.)
                    : r5 < .667 ? vec3(.55, .85, .3)
                    : vec3(.75, .5, 1.);
                vec3 col = mix(vec3(1., .78, .35), swimCol, smoothstep(.05, .3, t));
                c += col * bodyGlow * fade * 1.6;
            }
        }
    }

    
    gl_FragColor = vec4(c, 1.);

}`;function ad(n){for(;n.children.length>0;)ad(n.children[0]),n.remove(n.children[0]);n.geometry&&n.geometry.dispose(),n.material&&(Object.keys(n.material).forEach(e=>{n.material[e]&&n.material[e]!==null&&typeof n.material[e].dispose=="function"&&n.material[e].dispose()}),n.material.dispose())}const El={x:.5,y:.55},fn={end:0,burst:0,seed:0,pulse:0,hover:0},Tl=Fe(!1),H_=()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches;let af=null,wl=null,Eo=!1;function Jw(n){fn.end=n;const e=n>.95;if(e!==Tl.value){if(!e){G_(),fn.end=n;return}Tl.value=!0,H_()||(af=Hi.fromTo(fn,{pulse:0},{pulse:.6,duration:1.4,ease:"sine.inOut",yoyo:!0,repeat:-1}))}}function za(n){Hi.to(fn,{hover:n?1:0,duration:.3,overwrite:"auto"})}function gp(){if(!Eo){if(Eo=!0,H_()){wl=Hi.fromTo(fn,{hover:2},{hover:0,duration:1.2,ease:"power2.out",onComplete:()=>void(Eo=!1)});return}fn.seed+=1,wl=Hi.fromTo(fn,{burst:0},{burst:1,duration:2.2,ease:"none",onComplete:()=>{fn.burst=0,Eo=!1}})}}function G_(){wl?.kill(),wl=null,Eo=!1,af?.kill(),af=null,Hi.killTweensOf(fn),Object.assign(fn,{end:0,burst:0,seed:0,pulse:0,hover:0}),Tl.value=!1}const Qw=on({__name:"Background",props:{progress:{}},setup(n){let e=null;const t=Fe(null);let i;const r=n,s=new qe("rgb(10, 10, 10)");let o=null;function a(u){if(t.value!=null){u||(i=document.createElement("canvas"),t.value?.appendChild(i)),i.width=window.innerWidth*window.devicePixelRatio,i.height=window.innerHeight*window.devicePixelRatio,i.style.width=`${window.innerWidth}px`,i.style.height=`${window.innerHeight}px`,e=new Gf;let f=window.innerWidth/window.innerHeight;e.background=s;const d=window.innerWidth<500?1.8:2.4,h=new cs(d*f,d,1,1),_=new ii({vertexShader:jw,fragmentShader:Zw,uniforms:{uTime:new Pt(0),uAspect:new Pt(f),uProgress:new Pt(r.progress),uIsMobile:new Pt(window.innerWidth<500?1:0),uSeed:new Pt(of.value),uEnd:new Pt(0),uBurst:new Pt(0),uBurstSeed:new Pt(0),uGlow:new Pt(0),uFireworkCenter:new Pt(new st(El.x,El.y))},transparent:!1}),g=new Wn(h,_);g.rotation.x=-Math.PI/2,e.add(g);const m={width:window.innerWidth,height:window.innerHeight},p=new In(75,m.width/m.height,.1,100);p.position.set(0,1,0),p.lookAt(0,0,0),e.add(p);const y=new Hf({canvas:i});y.setSize(m.width,m.height),y.setPixelRatio(Math.min(window.devicePixelRatio,2));const x=()=>{_.uniforms.uProgress.value=r.progress,_.uniforms.uSeed.value=of.value,_.uniforms.uEnd.value=fn.end,_.uniforms.uBurst.value=fn.burst,_.uniforms.uBurstSeed.value=fn.seed,_.uniforms.uGlow.value=Math.max(fn.pulse,fn.hover),y.render(e,p),o=window.requestAnimationFrame(x)};x()}}const l=Kt(()=>({position:"absolute",right:0,top:0,width:"100%",height:"100%",zIndex:1,overflowX:"hidden"}));function c(){a(!0),console.log("call updateBG")}return $i(()=>{a(),window.addEventListener("resize",c)}),Tr(()=>{window.removeEventListener("resize",c),o&&window.cancelAnimationFrame(o),ad(e)}),(u,f)=>(ye(),Te("div",{ref_key:"bg",ref:t,style:lr(l.value)},[wf(u.$slots,"default")],4))}}),ld=[{id:"start",label:"Start"},{id:"stars",label:"Stars"},{id:"mountains",label:"Mountains"},{id:"forests",label:"Forests"},{id:"villages",label:"Villages"},{id:"tidepools",label:"Tide pools"},{id:"depths",label:"Depths"}],Al=["zackstout","gmail.com"].join("@"),lf=`mailto:${Al}`,cf="https://www.linkedin.com/in/zack-stout-01/",eA="https://www.github.com/zackstout",tA="modulepreload",nA=function(n,e){return new URL(n,e).href},_p={},Pn=function(e,t,i){let r=Promise.resolve();if(t&&t.length>0){const s=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),a=o?.nonce||o?.getAttribute("nonce");r=Promise.all(t.map(l=>{if(l=nA(l,i),l in _p)return;_p[l]=!0;const c=l.endsWith(".css"),u=c?'[rel="stylesheet"]':"";if(!!i)for(let h=s.length-1;h>=0;h--){const _=s[h];if(_.href===l&&(!c||_.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${l}"]${u}`))return;const d=document.createElement("link");if(d.rel=c?"stylesheet":tA,c||(d.as="script",d.crossOrigin=""),d.href=l,a&&d.setAttribute("nonce",a),document.head.appendChild(d),c)return new Promise((h,_)=>{d.addEventListener("load",h),d.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${l}`)))})}))}return r.then(()=>e()).catch(s=>{const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=s,window.dispatchEvent(o),!o.defaultPrevented)throw s})},iA=[{slug:"moon",title:"Lunar Phases: Let's Draw the Moon",date:"2024-07-26",summary:"Recreating the phases of the moon in code: one circle cutting another, driven by the tangent function and rendered with SVG masks.",section:"stars",component:An(()=>Pn(()=>import("./MoonPost-DZmHFHUH.js"),__vite__mapDeps([0,1,2,3,4]),import.meta.url))},{slug:"cramer",title:"Claw Machines and Cramer's Rule",date:"2026-10-08",summary:"Advent of Code 2024, Day 13: each claw machine is a 2×2 linear system, and Cramer's rule solves it in one step, even when the prize is 10 trillion units away.",section:"mountains",component:An(()=>Pn(()=>import("./CramerPost-CyFsz7rt.js"),__vite__mapDeps([5,1,2,3,4,6]),import.meta.url))},{slug:"phyllotaxis",title:"Evolving the Golden Angle",date:"2026-12-16",summary:"A genetic algorithm where each plant's only gene is the turn between seeds. It never hears about φ, yet most runs settle on 137.5°, the angle sunflowers use.",section:"forests",draft:!0,component:An(()=>Pn(()=>import("./PhyllotaxisPost-DMyozMbx.js"),[],import.meta.url))},{slug:"cellular-automata",title:"Cellular Automaton Towns",date:"2026-11-19",summary:"Every cell follows one rule and sees only its eight neighbors, yet together they build walls, streets and courtyards. Towns from a cellular automaton, on the GPU.",section:"villages",component:An(()=>Pn(()=>import("./CellularAutomataPost-DC_NuaTp.js"),__vite__mapDeps([7,3,4,8]),import.meta.url))},{slug:"shaders",title:"An Intro to Shaders",date:"2026-08-20",summary:"A fragment shader draws by asking every pixel the same question at once. A circle, an animation and the Mandelbrot set, drawn the familiar way and the shader way, with a live race at the end.",section:"depths",component:An(()=>Pn(()=>import("./ShadersPost-CJoYZ67X.js"),__vite__mapDeps([9,1,2,3,4,10]),import.meta.url))},{slug:"painting-behind-the-words",title:"Painting Behind the Words",date:"2026-12-16",summary:"How the shader backgrounds on this site work, and the rules I learned for making a background interesting without getting in the way of the text.",section:"depths",draft:!0,component:An(()=>Pn(()=>import("./PaintingPost-hQpx-7hb.js"),[],import.meta.url))},{slug:"nested-widgets",title:"Groups of Groups",date:"2026-12-16",summary:"Nested widgets in the Screenfeed editor: one problem I solved, and one I didn't.",section:"forests",draft:!0,component:An(()=>Pn(()=>import("./NestedWidgetsPost-D5EI3a8X.js"),__vite__mapDeps([11,1,2,12]),import.meta.url))},{slug:"bayes",title:"Bayes' Theorem and Intuition",date:"2026-12-16",summary:"Why a positive test can mean less than you think, and how to update a belief one clue at a time.",section:"mountains",draft:!0,component:An(()=>Pn(()=>import("./BayesPost-C29EJ_EU.js"),[],import.meta.url))},{slug:"information-theory",title:"Measuring Surprise",date:"2026-12-16",summary:"Information theory from Twenty Questions to Huffman codes, and Shannon's limit on how far a message can be compressed.",draft:!0,component:An(()=>Pn(()=>import("./InformationTheoryPost-BEjyEaWN.js"),[],import.meta.url))},{slug:"hanoi",title:"The Towers of Hanoi in Binary",date:"2026-12-16",summary:"The Towers of Hanoi puzzle, and the binary counter hiding inside its solution.",draft:!0,component:An(()=>Pn(()=>import("./HanoiPost-v1ADIThi.js"),[],import.meta.url))},{slug:"lorenz",title:"The Lorenz Attractor",date:"2026-12-16",summary:"Chaos, the butterfly effect, and simulating thousands of particles on the GPU.",draft:!0,component:An(()=>Pn(()=>import("./LorenzPost-Df6m_tvz.js"),[],import.meta.url))},{slug:"hyperbolic",title:"Hyperbolic Geometry by Inversion",date:"2026-12-16",summary:"The infinite hyperbolic plane inside a disk, tiled by inverting circles, one pixel at a time.",draft:!0,component:An(()=>Pn(()=>import("./HyperbolicPost-DBBOM8Du.js"),[],import.meta.url))},{slug:"paths",title:"Finding the Shortest Path",date:"2026-12-16",summary:"BFS, Dijkstra and A* are one algorithm with three different queues. What each one is for, and why A* can guess and still be exact.",section:"mountains",draft:!0,component:An(()=>Pn(()=>import("./PathsPost-DL2t0itG.js"),[],import.meta.url))}],W_=iA.filter(n=>!n.draft).sort((n,e)=>e.date.localeCompare(n.date)),cd=n=>W_.find(e=>e.slug===n),X_=n=>{const[e,t,i]=n.split("-").map(Number);return new Date(e,t-1,i).toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"})},Hc=n=>/\.(mp4|webm)$/i.test(n.src),Jn=(n,e)=>e.map(({file:t,poster:i,...r})=>({...r,src:`media/${n}/${t}`,poster:i&&`media/${n}/${i}`})),rA=n=>{const e=cd(n);return!!e&&!e.draft},sA=[{id:"moon-phases",section:"stars",title:"Lunar Phases: Let's Draw the Moon",summary:"A post about recreating the phases of the moon in code: modeling each phase as one circle cutting another, driving the motion with the tangent function, and rendering it with SVG masks.",tech:["SVG","TypeScript","Trigonometry"],links:[{label:"Read the post",href:"#/blog/moon"},{label:"Try it",href:"#/moon"}],mediaAspect:"16 / 9",media:Jn("moon-phases",[{file:"phases.mp4",poster:"phases.jpg",alt:"The moon cycling through its phases, its shadow cut by a second circle that slides out to infinity and back"}]),year:2024},{id:"advent-of-code",section:"mountains",title:"Advent of Code",summary:"Five Decembers of Advent of Code, a yearly set of increasingly hard algorithm puzzles, solved by hand to keep my fundamentals sharp. This year's solutions come with a written reflection on each day.",tech:["JavaScript","TypeScript","Data structures & algorithms"],links:[...rA("cramer")?[{label:"Read: Cramer's rule",href:"#/blog/cramer"}]:[],{label:"2026",href:"https://github.com/zackstout/advent-of-code-2026"},{label:"2025",href:"https://github.com/zackstout/aoc-2025"},{label:"2024",href:"https://github.com/zackstout/advent-of-code-2024"},{label:"2023",href:"https://github.com/zackstout/aoc-2023"},{label:"2022",href:"https://github.com/zackstout/advent-of-code-2022"}],mediaAspect:"4 / 3",media:Jn("advent-of-code",[{file:"cramer.webp",alt:"Cramer's rule as geometry, from the 2024 Day 13 post: two gold parallelograms of equal area, built from the button vectors A and B and the prize C"},{file:"cramer-post.png",alt:"The opening of the Cramer's rule post: the claw machine puzzle's input, explained in prose and rewritten as a system of two equations"}]),year:2026},{id:"screenfeed-editor",kind:"professional",context:"Screenfeed · 2018–2026",title:"Signage Editor",summary:"A Canva-style editor for building digital signage: drag configurable widgets onto a canvas, then connect their text and values to live data from Google Sheets or uploaded CSVs. I designed and built the data connections and their UX, and solved the tricky cases of nested, recursive widgets. The code is proprietary, so there's no repo to share.",tech:["Vue","Pinia","Recursive data structures","UX design"],links:[{label:"More on my About page",href:"#/resume"}],mediaAspect:"16 / 10",media:Jn("screenfeed-editor",[{file:"canvas.webp",alt:"The editor canvas with widgets placed on a sign, and the widget panel beside it",pending:!0},{file:"data-connection.webp",alt:"Connecting a widget's text to a column in a Google Sheet",pending:!0}])},{id:"screenfeed-intros",kind:"professional",context:"Screenfeed",title:"Intro Icon Animations",summary:"Short animated intros that open each signage template: the template's icon animates inside a rounded frame before the live content appears, whether stock prices, flight times, traffic, weather maps, Power BI dashboards or TikTok feeds.",tech:[],links:[],media:Jn("screenfeed-intros",[{file:"financial-graphics.webm",fit:{scale:.914,shift:[.67,-.67],fill:"#fff"},poster:"financial-graphics.jpg",alt:"A candlestick chart icon animating inside a rounded frame on white"},{file:"flight-status-board.webm",fit:{scale:.87,fill:"rgb(46 112 137)"},poster:"flight-status-board.jpg",alt:"A white airplane icon animates inside a rounded frame on a teal background, introducing a flight status board"},{file:"power-bi.webm",poster:"power-bi.jpg",alt:"A rounded frame on white that cycles through blue chart icons: bars, a line, a pie"},{file:"tiktok.webm",fit:{scale:.819,fill:"rgb(46 112 137)"},poster:"tiktok.jpg",alt:"A phone outline that shrinks into a rounded frame and trades places with the TikTok note logo, on a teal background"},{file:"weather-maps.webm",fit:{scale:1.222},poster:"weather-maps.jpg",alt:"A sun and cloud icon animates into a rounded frame, introducing a weather map"},{file:"traffic-maps.webm",fit:{scale:1.2},poster:"traffic-maps.jpg",alt:"A traffic cone icon building up inside a rounded frame on a teal background"}])},{id:"cinematic-weather",kind:"professional",context:"Screenfeed · 2025–2026",title:"Cinematic Weather",summary:"A full-screen weather display for digital signage, where the sky behind the forecast matches the conditions: falling snow through pink clouds at dusk, lightning and rain at night. Over it sit the city, the current temperature, a written outlook, and the next five hours. The hardest parts were performance and asset optimization.",tech:[],links:[],media:Jn("cinematic-weather",[{file:"dusk-snow.webm",poster:"dusk-snow.jpg",alt:"Minneapolis at 25° with snow falling through pink dusk clouds, and snow in every hour of the forecast"},{file:"night-storm.webm",poster:"night-storm.jpg",alt:"Kansas City at 64° on a stormy night: rain, dark clouds and the moon, with lightning forking down the right side"}])},{id:"phyllotaxis",section:"forests",draft:!0,title:"Evolving the Golden Angle",summary:"A genetic algorithm where each plant's only gene is how far to turn between seeds, and plants that pack their seeds most evenly get to breed. The code never mentions φ, yet about three runs in four settle on 137.5°, the golden angle sunflowers use. The rest get stuck at 99.5°, another angle real plants occasionally use.",tech:["TypeScript","Genetic algorithms","Canvas"],links:[{label:"Try it",href:"#/phyllotaxis"}],mediaAspect:"16 / 9",media:Jn("phyllotaxis",[{file:"converge.mp4",poster:"converge.jpg",alt:"A run from start to finish: the best plant's flower head grows from 30 seeds to 300 and settles into sunflower spirals, as the population of 50 plants converges and the charts close in on the golden angle"}]),year:2026},{id:"villages",section:"villages",title:"Cellular Automaton Towns",summary:"Towns that grow from a cellular automaton. Every cell follows one simple rule and sees only its eight neighbors, yet together they build walls, streets and courtyards. Click to found a settlement, and switch rules to see different kinds of towns.",tech:["WebGL","GLSL","Three.js","Cellular automata"],links:[{label:"Read the post",href:"#/blog/cellular-automata"},{label:"Try it",href:"#/villages"}],mediaAspect:"1 / 1",media:Jn("villages",[{file:"growth.mp4",poster:"growth.jpg",alt:"The Islands rule at work: scattered reefs of random cells pull together into smooth green islands with white surf, in a blue sea"},{file:"rule30.png",alt:"Rule 30, the simpler 1D case: one live cell at the top grows row by row into a chaotic triangle, each cell tinted by the neighborhood that made it"}]),year:2026},{id:"bard",section:"tidepools",title:"Bard: Visualizing Shakespeare",summary:"Interactive D3 visualizations of Shakespeare's plays: who speaks when, scene by scene, and how the characters interact.",tech:["Vue","TypeScript","D3.js"],links:[{label:"Code",href:"https://github.com/zackstout/bard"}],mediaAspect:"16 / 10",media:Jn("bard",[{file:"hamlet.webp",alt:"Hamlet's page: a list of the plays down the side, and each character's lines charted as ridges across the five acts, so you can see who speaks when"},{file:"characters.webp",alt:"Two bar charts for Hamlet: how many lines each character speaks, led by Hamlet, and which pairs of characters talk to each other most, led by Hamlet and Horatio"}])},{id:"music-theory-guitar",section:"tidepools",title:"Music Theory for Guitar",summary:"A tool for visualizing music theory on the guitar neck and finding new chord voicings. Building it taught me most of the music theory I know.",tech:["Vue","TypeScript"],links:[{label:"Code",href:"https://github.com/zackstout/Music-Theory-Guitar"}],mediaAspect:"1600 / 567",media:Jn("music-theory-guitar",[{file:"chords.webp",alt:"Major 7th chosen from a row of chord types, with A as the root: its notes, A, C#, E and Ab, are lit up in color across the whole guitar neck"}])},{id:"learn-flags",section:"tidepools",title:"Flags of the World",summary:"A spaced-practice trainer for the flags of 250 countries and territories. You unlock flags a few at a time, quiz yourself on them to build a score for each one, and work your way across every region of the world.",tech:["Vue","TypeScript"],links:[{label:"Code",href:"https://github.com/zackstout/learn-flags"}],mediaAspect:"16 / 10",media:Jn("learn-flags",[{file:"regions.webp",alt:"The top of the page: progress across all 250 flags and each region, then Eastern Asia's flags with each one's capital, languages, bordering countries and score"},{file:"quiz.webp",alt:"A review quiz asking which country Suriname's flag belongs to, with four nearby countries as the choices"}])},{id:"shaders",section:"depths",title:"Shader Backgrounds",summary:"The backgrounds on this site are GLSL fragment shaders rendered with Three.js. The home page is a single shader driven by scroll position, and its Reroll button reseeds the noise to make new scenery. They grew out of earlier experiments: an underwater scene, wood grain from noise, and particles tracing a Lorenz attractor.",tech:["GLSL","Three.js","WebGL"],links:[{label:"Read: An Intro to Shaders",href:"#/blog/shaders"},{label:"This site's shaders",href:"https://github.com/zackstout/personal-webgl/tree/master/src/components/shaders"},{label:"Experiments",href:"https://github.com/zackstout/three-shaders"}],mediaAspect:"16 / 9",media:Jn("shaders",[{file:"mandelbrot.webp",alt:"The Mandelbrot set drawn by a fragment shader, from the post An Intro to Shaders: the black set, its edge lit in blue and gold where nearby points escape"},{file:"home-scroll.mp4",poster:"home-scroll.jpg",alt:"Scrolling the home page as the scenery shifts from section to section",pending:!0},{file:"reroll.mp4",poster:"reroll.jpg",alt:"Pressing Reroll a few times, each press reseeding the noise into new scenery",pending:!0}])}],ud=sA.filter(n=>!n.draft).map(n=>({...n,media:n.media?.filter(e=>!e.pending)})).filter(n=>n.media&&n.media.length>0),vp=ld.map(n=>n.id),oA=ud.filter(n=>n.kind==="professional"),xp=ud.filter(n=>n.kind!=="professional"),yp=n=>ud.some(e=>e.id===n),aA=[{title:"Professional work",projects:oA},{title:"From the journey",projects:xp.filter(n=>n.section).sort((n,e)=>vp.indexOf(n.section)-vp.indexOf(e.section))},{title:"More projects",projects:xp.filter(n=>!n.section).sort((n,e)=>(e.year??0)-(n.year??0))}].filter(n=>n.projects.length>0);function Sp(n){return n.context?n.context:ld.find(e=>e.id===n.section)?.label??""}/*!
 * ScrollToPlugin 3.12.5
 * https://gsap.com
 *
 * @license Copyright 2008-2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for
 * Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
 */let dn,$_,Oi,gi,mr,q_,Y_,Va,K_=()=>typeof window<"u",j_=()=>dn||K_()&&(dn=window.gsap)&&dn.registerPlugin&&dn,Z_=n=>typeof n=="string",Mp=n=>typeof n=="function",Ko=(n,e)=>{let t=e==="x"?"Width":"Height",i="scroll"+t,r="client"+t;return n===Oi||n===gi||n===mr?Math.max(gi[i],mr[i])-(Oi["inner"+t]||gi[r]||mr[r]):n[i]-n["offset"+t]},jo=(n,e)=>{let t="scroll"+(e==="x"?"Left":"Top");return n===Oi&&(n.pageXOffset!=null?t="page"+e.toUpperCase()+"Offset":n=gi[t]!=null?gi:mr),()=>n[t]},lA=(n,e,t,i)=>{if(Mp(n)&&(n=n(e,t,i)),typeof n!="object")return Z_(n)&&n!=="max"&&n.charAt(1)!=="="?{x:n,y:n}:{y:n};if(n.nodeType)return{y:n,x:n};{let r={},s;for(s in n)r[s]=s!=="onAutoKill"&&Mp(n[s])?n[s](e,t,i):n[s];return r}},J_=(n,e)=>{if(n=q_(n)[0],!n||!n.getBoundingClientRect)return console.warn("scrollTo target doesn't exist. Using 0")||{x:0,y:0};let t=n.getBoundingClientRect(),i=!e||e===Oi||e===mr,r=i?{top:gi.clientTop-(Oi.pageYOffset||gi.scrollTop||mr.scrollTop||0),left:gi.clientLeft-(Oi.pageXOffset||gi.scrollLeft||mr.scrollLeft||0)}:e.getBoundingClientRect(),s={x:t.left-r.left,y:t.top-r.top};return!i&&e&&(s.x+=jo(e,"x")(),s.y+=jo(e,"y")()),s},bp=(n,e,t,i,r)=>!isNaN(n)&&typeof n!="object"?parseFloat(n)-r:Z_(n)&&n.charAt(1)==="="?parseFloat(n.substr(2))*(n.charAt(0)==="-"?-1:1)+i-r:n==="max"?Ko(e,t)-r:Math.min(Ko(e,t),J_(n,e)[t]-r),Ep=()=>{dn=j_(),K_()&&dn&&typeof document<"u"&&document.body&&(Oi=window,mr=document.body,gi=document.documentElement,q_=dn.utils.toArray,dn.config({autoKillThreshold:7}),Y_=dn.config(),$_=1)};const aa={version:"3.12.5",name:"scrollTo",rawVars:1,register(n){dn=n,Ep()},init(n,e,t,i,r){$_||Ep();let s=this,o=dn.getProperty(n,"scrollSnapType");s.isWin=n===Oi,s.target=n,s.tween=t,e=lA(e,i,n,r),s.vars=e,s.autoKill=!!e.autoKill,s.getX=jo(n,"x"),s.getY=jo(n,"y"),s.x=s.xPrev=s.getX(),s.y=s.yPrev=s.getY(),Va||(Va=dn.core.globals().ScrollTrigger),dn.getProperty(n,"scrollBehavior")==="smooth"&&dn.set(n,{scrollBehavior:"auto"}),o&&o!=="none"&&(s.snap=1,s.snapInline=n.style.scrollSnapType,n.style.scrollSnapType="none"),e.x!=null?(s.add(s,"x",s.x,bp(e.x,n,"x",s.x,e.offsetX||0),i,r),s._props.push("scrollTo_x")):s.skipX=1,e.y!=null?(s.add(s,"y",s.y,bp(e.y,n,"y",s.y,e.offsetY||0),i,r),s._props.push("scrollTo_y")):s.skipY=1},render(n,e){let t=e._pt,{target:i,tween:r,autoKill:s,xPrev:o,yPrev:a,isWin:l,snap:c,snapInline:u}=e,f,d,h,_,g;for(;t;)t.r(n,t.d),t=t._next;f=l||!e.skipX?e.getX():o,d=l||!e.skipY?e.getY():a,h=d-a,_=f-o,g=Y_.autoKillThreshold,e.x<0&&(e.x=0),e.y<0&&(e.y=0),s&&(!e.skipX&&(_>g||_<-g)&&f<Ko(i,"x")&&(e.skipX=1),!e.skipY&&(h>g||h<-g)&&d<Ko(i,"y")&&(e.skipY=1),e.skipX&&e.skipY&&(r.kill(),e.vars.onAutoKill&&e.vars.onAutoKill.apply(r,e.vars.onAutoKillParams||[]))),l?Oi.scrollTo(e.skipX?f:e.x,e.skipY?d:e.y):(e.skipY||(i.scrollTop=e.y),e.skipX||(i.scrollLeft=e.x)),c&&(n===1||n===0)&&(d=i.scrollTop,f=i.scrollLeft,u?i.style.scrollSnapType=u:i.style.removeProperty("scroll-snap-type"),i.scrollTop=d+1,i.scrollLeft=f+1,i.scrollTop=d,i.scrollLeft=f),e.xPrev=e.x,e.yPrev=e.y,Va&&Va.update()},kill(n){let e=n==="scrollTo",t=this._props.indexOf(n);return(e||n==="scrollTo_x")&&(this.skipX=1),(e||n==="scrollTo_y")&&(this.skipY=1),t>-1&&this._props.splice(t,1),!this._props.length}};aa.max=Ko;aa.getOffset=J_;aa.buildGetter=jo;j_()&&dn.registerPlugin(aa);const ht=n=>(Gi("data-v-681547b9"),n=n(),Wi(),n),cA={class:"fixed left-0 top-0 h-full z-20 sidebar flex items-center justify-center pointer-events-none","aria-label":"Sections"},uA={class:"relative flex flex-col items-center space-y-3 pointer-events-auto"},fA=ht(()=>L("div",{class:"absolute top-3 bottom-3 left-1/2 -translate-x-1/2 w-px bg-white/25"},null,-1)),dA=["title","aria-label","aria-current","onClick"],hA={id:"start",class:"section"},pA={class:"text-5xl max-[500px]:text-4xl font-bold uppercase"},mA=ht(()=>L("p",{class:"text-2xl opacity-90 leading-tight"},"Creative front-end developer",-1)),gA=ht(()=>L("p",{class:"text-lg opacity-90 leading-snug"}," 8 years building digital signage software at Screenfeed, most recently as a senior developer. Looking for my next role. ",-1)),_A={class:"headline-links flex flex-wrap gap-x-5 gap-y-1"},vA=["href"],xA=ht(()=>L("a",{href:"#/projects"},"See my work →",-1)),yA=["href"],SA={class:"section-body"},MA=ht(()=>L("p",null," I like work where careful logic meets visual craft: interfaces that are clear to use, and animation and graphics that make them feel alive. ",-1)),bA={id:"stars",class:"section"},EA=ht(()=>L("p",{class:"text-5xl max-[500px]:text-4xl font-bold uppercase"},"the stars",-1)),TA=ht(()=>L("p",{class:"text-2xl font-normal"},"Beginnings",-1)),wA={class:"section-body"},AA=ht(()=>L("p",null," ✨ I studied mathematics and philosophy, and for me both began with the night sky. It invites wonder, but it also invites analysis: we can chart orbits, gorgeous conic sections, with precision. ",-1)),CA=ht(()=>L("p",null,[dt(" The first time I wrote code that sent a circle along a perfect parabola, I was hooked. That math still drives my animation work, like "),L("a",{class:"p-link",href:"#/blog/moon"},"drawing the phases of the moon →")],-1)),RA={id:"mountains",class:"section"},PA=ht(()=>L("p",{class:"text-5xl max-[500px]:text-4xl font-bold uppercase"},"Mountains",-1)),LA=ht(()=>L("p",{class:"text-2xl"},"A rocky ascent",-1)),IA={class:"section-body"},DA=ht(()=>L("p",null," ⛰️ Learning to code was a climb: a bootcamp, then teaching at one, then eight years on the job at Screenfeed. Every new vista opens paths you couldn't see from below. ",-1)),UA=ht(()=>L("a",{class:"p-link",href:"https://github.com/zackstout/advent-of-code-2026",target:"_blank",rel:"noopener"},"Advent of Code every December",-1)),NA=ht(()=>L("a",{class:"p-link",href:"#/blog/cramer"},"claw machines and Cramer's rule →",-1)),FA={id:"forests",class:"section"},OA=ht(()=>L("p",{class:"text-5xl max-[500px]:text-4xl font-bold uppercase"},"Forests",-1)),kA=ht(()=>L("p",{class:"text-2xl"},"Growth, and finding patterns",-1)),BA={class:"section-body"},zA=ht(()=>L("p",null," 🌳 A forest is a system: every part is connected, and growth in one place changes what's around it. ",-1)),VA={key:0,class:"todo"},HA={key:0},GA=ht(()=>L("a",{class:"p-link",href:"#/phyllotaxis"},"evolve from scratch →",-1)),WA={id:"villages",class:"section relative"},XA=ht(()=>L("p",{class:"text-5xl max-[500px]:text-4xl font-bold uppercase"},"Villages",-1)),$A=ht(()=>L("p",{class:"text-2xl"},"The need for community",-1)),qA={class:"section-body"},YA=ht(()=>L("p",null," 🏛️ No one accomplishes anything alone. I am so grateful for my fiancé Malika, our dog Apollo, our friends and family. ",-1)),KA=ht(()=>L("p",null," At work, my best results have come from working closely with others: shaping data structures with back-end developers, turning designs into working products, and, as a bootcamp TA, helping new developers get unstuck. ",-1)),jA={key:0},ZA=ht(()=>L("a",{class:"p-link",href:"#/villages"},"build towns and islands →",-1)),JA={id:"tidepools",class:"section"},QA=ht(()=>L("p",{class:"text-5xl max-[500px]:text-4xl font-bold uppercase"},"Tide Pools",-1)),e2=ht(()=>L("p",{class:"text-2xl"},"Microcosms, tiny worlds",-1)),t2={class:"section-body"},n2=Fm('<p data-v-681547b9> 🔍 I love getting lost in small worlds until I understand them well enough to build something: <a class="p-link" href="https://github.com/zackstout/Music-Theory-Guitar" data-v-681547b9>music theory</a>, <a class="p-link" href="https://github.com/zackstout/bard" data-v-681547b9>Shakespeare</a>, <a class="p-link" href="https://github.com/zackstout/learn-flags" data-v-681547b9>flags of the world</a>, <a class="p-link" href="https://github.com/zackstout/three-shaders" data-v-681547b9>shaders</a>, <a class="p-link" href="https://github.com/zackstout/advent-of-code-2026" data-v-681547b9>algorithm puzzles</a>. Also Greek tragedy, checkmating patterns, tilings of the plane, seabirds, gardening and <i data-v-681547b9>Sonnets to Orpheus</i>. </p>',1),i2={id:"depths",class:"section mb-64"},r2=ht(()=>L("p",{class:"text-5xl max-[500px]:text-4xl font-bold uppercase"},"The Depths",-1)),s2=ht(()=>L("p",{class:"text-2xl"},"Diving below",-1)),o2={class:"section-body"},a2=ht(()=>L("p",null," 🤿 One of my greatest joys has been learning to scuba dive. Underwater, I have learned to truly relax and perceive my surroundings. ",-1)),l2=["href"],c2=["href"],u2=on({__name:"Journey",setup(n){Hi.registerPlugin(aa);const e=Fe(null),t=Fe(null),i=Fe(0);function r(C){const M=e.value?.getBoundingClientRect().height;i.value=C.target?.scrollTop/M,g(),s()}function s(){const C=t.value,M=document.getElementById(h[h.length-1].id);if(!C||!M)return;const I=M.getBoundingClientRect().top-C.getBoundingClientRect().top+C.scrollTop-C.clientHeight/2,S=C.scrollHeight-C.clientHeight,b=(C.scrollTop-I)/Math.max(S-I,1);Jw(Math.min(Math.max(b,0),1))}function o(C){t.value?.scrollBy({top:C.deltaY})}const a={left:`${El.x*100}%`,top:`${(1-El.y)*100}%`},l=!1,c=!!cd("cramer"),u=yp("phyllotaxis"),f=yp("villages"),d="Zack Stout".toUpperCase().split(""),h=ld,_=Fe(h[0].id);function g(){const C=t.value;if(!C)return;const M=C.getBoundingClientRect().top+C.clientHeight/2;let w=h[0].id;for(const{id:I}of h){const S=document.getElementById(I);S&&S.getBoundingClientRect().top<=M&&(w=I)}_.value=w,sf.value=w!==h[0].id}function m(C){return Hi.to(t.value,{scrollTo:`#${C}`,overwrite:!0})}function p(C){return h[h.findIndex(M=>M.id===C)+1]}let y=null;function x(C){const w=(y??h.findIndex(I=>I.id===_.value))+C;w<0||w>=h.length||(y=w,m(h[w].id).eventCallback("onComplete",()=>{y=null}))}function T(C){if(C.altKey||C.ctrlKey||C.metaKey||C.shiftKey)return;const M={ArrowDown:1,PageDown:1,ArrowUp:-1,PageUp:-1}[C.key];M&&(C.preventDefault(),x(M))}return $i(()=>{g(),s(),Hm.on("scrollTop",()=>{m("start")}),window.addEventListener("keydown",T)}),Tr(()=>{window.removeEventListener("keydown",T),G_(),sf.value=!1}),(C,M)=>(ye(),Te(ot,null,[xt(Qw,{progress:i.value},null,8,["progress"]),L("nav",cA,[L("div",uA,[fA,(ye(!0),Te(ot,null,cn(je(h),w=>(ye(),Te("button",{key:w.id,class:"dot-button group",title:w.label,"aria-label":w.label,"aria-current":w.id===_.value?"true":void 0,onClick:I=>m(w.id)},[L("span",{class:mt(["dot",{"dot-active":w.id===_.value}])},null,2)],8,dA))),128))])]),je(Tl)?(ye(),Te("button",{key:0,class:"firework-button",style:a,"aria-label":"Set off a firework",onClick:M[0]||(M[0]=(...w)=>je(gp)&&je(gp)(...w)),onMouseenter:M[1]||(M[1]=w=>je(za)(!0)),onMouseleave:M[2]||(M[2]=w=>je(za)(!1)),onFocus:M[3]||(M[3]=w=>je(za)(!0)),onBlur:M[4]||(M[4]=w=>je(za)(!1)),onWheelPassive:o},null,32)):en("",!0),L("div",{class:"w-full overflow-scroll absolute inset-0 z-10 fade-under-header",ref_key:"scrollWrapper",ref:t,onScroll:r},[L("div",{class:"flex relative items-start justify-start flex-col w-1/2 content-container pb-[50vh]",ref_key:"mainContent",ref:e},[L("div",hA,[L("p",pA,Ne(je(d).join("")),1),mA,gA,L("div",_A,[L("a",{href:je(lf)},Ne(je(Al)),9,vA),xA,L("a",{href:je(cf),target:"_blank",rel:"noopener"},"LinkedIn",8,yA)]),L("div",SA,[MA,L("button",{class:"start-button",onClick:M[5]||(M[5]=w=>m("stars"))}," Start the journey ↓ ")])]),L("div",bA,[EA,TA,L("div",wA,[AA,CA,L("button",{class:"next-button",onClick:M[6]||(M[6]=w=>m(p("stars").id))}," Next: "+Ne(p("stars").label)+" ↓ ",1)])]),L("div",RA,[PA,LA,L("div",IA,[DA,L("p",null,[dt(" I'm still climbing. Lately that means WebGL shaders (like this site's backgrounds) and "),UA,c?(ye(),Te(ot,{key:0},[dt(". One favorite: "),NA],64)):(ye(),Te(ot,{key:1},[dt(" →")],64))]),L("button",{class:"next-button",onClick:M[7]||(M[7]=w=>m(p("mountains").id))}," Next: "+Ne(p("mountains").label)+" ↓ ",1)])]),L("div",FA,[OA,kA,L("div",BA,[zA,L("p",null,[dt(" Good front-end code works the same way. At Screenfeed I built the nested widgets in our signage editor: groups inside groups, each passing data and layout down to what's inside it. "),je(l)?(ye(),Te("span",VA,"[TODO: one sentence on what made nested widgets hard and how you solved it.]")):en("",!0)]),je(u)?(ye(),Te("p",HA,[dt(" Some patterns in nature are hiding in plain sight: a sunflower packs its seeds by the golden angle, an angle you can "),GA])):en("",!0),L("button",{class:"next-button",onClick:M[8]||(M[8]=w=>m(p("forests").id))}," Next: "+Ne(p("forests").label)+" ↓ ",1)])]),L("div",WA,[XA,$A,L("div",qA,[YA,KA,je(f)?(ye(),Te("p",jA,[dt(" Good structure comes from local cooperation, not a master plan. In a cellular automaton, every cell follows one simple rule and sees only its neighbors, yet together they "),ZA])):en("",!0),L("button",{class:"next-button",onClick:M[9]||(M[9]=w=>m(p("villages").id))}," Next: "+Ne(p("villages").label)+" ↓ ",1)])]),L("div",JA,[QA,e2,L("div",t2,[n2,L("button",{class:"next-button",onClick:M[10]||(M[10]=w=>m(p("tidepools").id))}," Next: "+Ne(p("tidepools").label)+" ↓ ",1)])]),L("div",i2,[r2,s2,L("div",o2,[a2,L("p",null,[dt(" I'm looking for my next role in front-end or creative web development. If that sounds like a fit, let's talk: "),L("a",{class:"p-link",href:je(lf)},Ne(je(Al)),9,l2),dt(" · "),L("a",{class:"p-link",href:je(cf),target:"_blank",rel:"noopener"},"LinkedIn",8,c2)])])]),L("div",{class:"absolute bottom-16 rounded-md border border-white px-3 py-1 opacity-80 hover:opacity-100 cursor-pointer",onClick:M[11]||(M[11]=w=>m("start"))}," Return to Top ")],512)],544)],64))}}),Gc=Mi(u2,[["__scopeId","data-v-681547b9"]]),co=on({__name:"ThemeBackground",props:{progress:{},page:{}},setup(n){const e=n,t=Fe(null);let i,r,s,o,a=null;const l=new WE,c=()=>window.innerWidth<500,u=window.matchMedia("(prefers-reduced-motion: reduce)"),f=()=>!!$t.value.animated&&!u.matches,d=()=>window.innerWidth/window.innerHeight,h={uTime:new Pt(0),uAspect:new Pt(d()),uProgress:new Pt(e.progress),uIsMobile:new Pt(c()?1:0),uAccent:new Pt(Io(e.page,$t.value.mode).center),uAccentEdge:new Pt(Io(e.page,$t.value.mode).edge)};function _(){const C=c()?1.5:1.6;return new cs(C*d(),C,80,80)}function g(){const C=new ii({vertexShader:$t.value.vertexShader,fragmentShader:$t.value.fragmentShader,uniforms:{...h,...$t.value.uniforms},transparent:!0});return C.blending=au,C}function m(){h.uProgress.value=e.progress,f()&&(h.uTime.value=l.getElapsedTime()),s.render(i,r)}function p(){if(y(),!f()){m();return}const C=()=>{m(),a=window.requestAnimationFrame(C)};C()}function y(){a!=null&&(window.cancelAnimationFrame(a),a=null)}function x(){h.uAspect.value=d(),h.uIsMobile.value=c()?1:0,o.geometry.dispose(),o.geometry=_(),r.aspect=d(),r.updateProjectionMatrix(),s.setSize(window.innerWidth,window.innerHeight),m()}$i(()=>{if(!t.value)return;const C=document.createElement("canvas");t.value.appendChild(C),i=new Gf,i.background=new qe("rgb(10, 10, 10)"),o=new Wn(_(),g()),o.rotation.x=-Math.PI/2,i.add(o),r=new In(75,d(),.1,100),r.position.set(0,1,0),r.lookAt(0,0,0),i.add(r),s=new Hf({canvas:C}),s.setSize(window.innerWidth,window.innerHeight),s.setPixelRatio(Math.min(window.devicePixelRatio,2)),p(),window.addEventListener("resize",x),u.addEventListener("change",p)}),_i(()=>e.progress,()=>{s&&!f()&&m()}),_i($t,()=>{const C=Io(e.page,$t.value.mode);h.uAccent.value=C.center,h.uAccentEdge.value=C.edge,o&&(o.material.dispose(),o.material=g(),p())}),Tr(()=>{window.removeEventListener("resize",x),u.removeEventListener("change",p),y(),ad(i),s?.dispose()});const T={position:"absolute",right:0,top:0,width:"100%",height:"100%",zIndex:1,overflowX:"hidden"};return(C,M)=>(ye(),Te("div",{ref_key:"bg",ref:t,style:T},[wf(C.$slots,"default")],512))}}),f2=Symbol("footnotes");function AP(n){n&&(n.scrollIntoView({behavior:"smooth",block:"center"}),n.classList.remove("flash"),n.offsetWidth,n.classList.add("flash"))}const d2=n=>(Gi("data-v-9eb9154e"),n=n(),Wi(),n),h2={class:"post"},p2={class:"notes","aria-label":"Notes"},m2=d2(()=>L("h3",null,"Notes",-1)),g2=on({__name:"PostLayout",props:{post:{}},setup(n){const e=Fe(null);return vm(f2,{count:0,list:e}),(t,i)=>(ye(),Te("article",h2,[L("h1",null,Ne(t.post.title),1),L("h2",null,Ne(je(X_)(t.post.date)),1),wf(t.$slots,"default",{},void 0,!0),L("section",p2,[m2,L("ol",{ref_key:"notesList",ref:e},null,512)])]))}}),_2=Mi(g2,[["__scopeId","data-v-9eb9154e"]]),Fo=Fe(window.location.hash);window.addEventListener("hashchange",()=>{Fo.value=window.location.hash});const fs=n=>(Gi("data-v-3fae74be"),n=n(),Wi(),n),v2={class:"h-full w-full relative"},x2=fs(()=>L("div",{class:"text-4xl uppercase font-bold mb-8"},"writing",-1)),y2=fs(()=>L("hr",{class:"w-full mb-8"},null,-1)),S2=fs(()=>L("a",{href:"#/blog",class:"back mb-6"},"← All writing",-1)),M2=fs(()=>L("hr",{class:"w-full mb-4"},null,-1)),b2=fs(()=>L("a",{href:"#/blog",class:"back"},"← All writing",-1)),E2={key:1,class:"flex flex-col space-y-4"},T2=fs(()=>L("p",null,"There's no post here.",-1)),w2=fs(()=>L("a",{href:"#/blog"},"← All writing",-1)),A2=[T2,w2],C2={key:2,class:"index"},R2=["href"],P2={key:0,class:"draft"},L2={class:"date"},I2={class:"summary"},D2=on({__name:"Blog",setup(n){const e=Fe(0),t=Fe();function i(o){const a=t.value?.getBoundingClientRect().height??1;e.value=o.target.scrollTop/a}const r=Kt(()=>Fo.value.match(/^#\/blog\/([^/?#]+)/)?.[1]??null),s=Kt(()=>r.value?cd(r.value):void 0);return _i(r,async()=>{await Ef(),t.value?.scrollTo(0,0)}),(o,a)=>(ye(),Te("div",v2,[xt(co,{progress:e.value,page:"writing"},null,8,["progress"]),L("div",{class:"w-full h-full flex flex-col justify-start items-start overflow-scroll absolute inset-0 z-[5] main pb-40 top-padding fade-under-header",ref_key:"mainContent",ref:t,onScroll:i},[x2,y2,s.value?(ye(),Te(ot,{key:0},[S2,(ye(),Ys(_2,{post:s.value,key:s.value.slug},{default:cm(()=>[(ye(),Ys(pm(s.value.component)))]),_:1},8,["post"])),M2,b2],64)):r.value?(ye(),Te("div",E2,A2)):(ye(),Te("ul",C2,[(ye(!0),Te(ot,null,cn(je(W_),l=>(ye(),Te("li",{key:l.slug},[L("a",{href:`#/blog/${l.slug}`,class:"title"},Ne(l.title),9,R2),l.draft?(ye(),Te("span",P2,"draft")):en("",!0),L("div",L2,Ne(je(X_)(l.date)),1),L("p",I2,Ne(l.summary),1)]))),128))]))],544)]))}}),Wc=Mi(D2,[["__scopeId","data-v-3fae74be"]]),ri=n=>(Gi("data-v-2d5441dd"),n=n(),Wi(),n),U2={class:"w-full h-full relative"},N2=ri(()=>L("div",{class:"text-4xl uppercase font-bold"},"about",-1)),F2={class:"flex flex-col mt-8 space-y-8"},O2=ri(()=>L("hr",null,null,-1)),k2=ri(()=>L("div",{class:"px-2 space-y-4"},[L("p",null," I'm a front-end developer with eight years at Screenfeed, most recently as a senior developer, building Vue and TypeScript apps for digital signage. I'm at my best where product UI meets graphics and motion. "),L("p",null," I love exploring where math, art and nature meet: crafting animations, simulating natural processes and making art with code. "),L("p",null," I live in Minneapolis with my fiancé and our wonderful dog, Apollo, and I enjoy playing guitar, carving linoleum block prints, photographing insects and plants, and scuba diving. ")],-1)),B2=ri(()=>L("hr",null,null,-1)),z2={class:"p-2 space-y-8"},V2={class:"space-y-2"},H2=ri(()=>L("div",{class:"text-lg uppercase font-bold"},"skills",-1)),G2={class:"space-y-4"},W2={class:"w-44 shrink-0 font-bold"},X2={class:"space-y-2"},$2=ri(()=>L("div",{class:"text-lg uppercase font-bold"},"work experience",-1)),q2={class:"space-y-4"},Y2=ri(()=>L("div",{class:"flex justify-between"},[L("div",null,[L("div",null,[L("b",null,"Senior Developer"),dt(" - Screenfeed, Minneapolis, MN")]),L("div",{class:"italic opacity-80"}," Promoted from Front End Developer in 2025 ")]),L("div",{class:"italic shrink-0 pl-4"},"Oct 2018 - Nov 2026")],-1)),K2=ri(()=>L("div",null,[L("div",{class:"flex justify-between"},[L("div",null,[L("div",null,[L("b",null,"Web Dev Bootcamp Teaching Assistant"),dt(" - University of Minnesota, Minneapolis, MN")])]),L("div",{class:"italic shrink-0 pl-4"},"Feb 2018 - Oct 2018")]),L("ul",null,[L("li",null," Helped bootcamp students debug full-stack JavaScript projects, led review sessions and graded assignments. ")])],-1)),j2=Fm('<div class="space-y-2" data-v-2d5441dd><div class="text-lg uppercase font-bold" data-v-2d5441dd>education</div><div class="space-y-4" data-v-2d5441dd><div class="flex justify-between" data-v-2d5441dd><div data-v-2d5441dd><div data-v-2d5441dd><b data-v-2d5441dd>Web Development Bootcamp</b> - Prime Digital Academy, Minneapolis, MN</div></div><div class="italic shrink-0 pl-4" data-v-2d5441dd>Aug 2017 - Jan 2018</div></div><div class="flex justify-between" data-v-2d5441dd><div data-v-2d5441dd><div data-v-2d5441dd><b data-v-2d5441dd>BA Mathematics and Philosophy</b> - Reed College, Portland, OR</div></div><div class="italic shrink-0 pl-4" data-v-2d5441dd>Sep 2012 - Jan 2015</div></div><div class="flex justify-between" data-v-2d5441dd><div data-v-2d5441dd><div data-v-2d5441dd><b data-v-2d5441dd>Undergraduate Work (Liberal Arts)</b> - Deep Springs College, Deep Springs, CA</div></div><div class="italic shrink-0 pl-4" data-v-2d5441dd>Sep 2010 - Jun 2012</div></div></div></div>',1),Z2=ri(()=>L("hr",null,null,-1)),J2={class:"p-2 space-y-4"},Q2=ri(()=>L("p",null," I'm looking for my next full-time role in front-end or creative web development, and I'm also open to freelance projects. I'd love to hear from you. ",-1)),eC=ri(()=>L("p",null," I'm based in Minneapolis and open to remote, hybrid or on-site work. ",-1)),tC=["href"],nC={key:0,class:"todo"},iC=["href"],rC=["href"],sC=on({__name:"Resume",setup(n){const e=Fe(0),t=Fe(null);function i(a){const l=t.value?.getBoundingClientRect().height;e.value=a.target?.scrollTop/l}const r=!1,s=[{label:"Languages",items:["TypeScript","JavaScript","HTML","CSS / Sass","Python"]},{label:"Front end",items:["Vue 3","Pinia","Vue Router","React","Tailwind CSS","Responsive design"]},{label:"Graphics & motion",items:["WebGL","Three.js","GLSL shaders","GSAP","SVG","HTML Canvas","D3.js"]},{label:"Back end",items:["Node","Express","REST APIs"]},{label:"Problem solving",items:["Data structures & algorithms","Algorithm puzzles (Advent of Code)","Mathematics (geometry, linear algebra)"]},{label:"Tools & practice",items:["Git & GitHub","Vite","Webpack","Vitest","Jest","Performance optimization"]}],o=["Built a Canva-style editor that lets customers design their own digital signage: a canvas of drag-and-drop widgets, each configurable in many ways.","Designed and built the editor's data connections, so widget text and values update live from sources like Google Sheets and uploaded CSVs. This included the UX for attaching a data source to any element on the canvas.","Built the editor's recursive, nested widgets: groups inside groups, each passing data and layout down to what's inside it.","Implemented designs for digital signage products, working with back-end developers to shape the data structures behind them.","Kept products responsive across screen sizes and fast on low-powered signage playback devices.","Built shared solutions used across products, such as data refreshing, and migrated state management from Vuex to Pinia.","Created detailed SVG and Canvas animations with GSAP."];return(a,l)=>(ye(),Te("div",U2,[xt(co,{progress:e.value,page:"about"},null,8,["progress"]),L("div",{ref_key:"mainContent",ref:t,class:"w-full h-full flex flex-col justify-start items-start top-padding pb-24 overflow-scroll absolute inset-0 z-[5] main fade-under-header",onScroll:i},[N2,L("div",F2,[O2,k2,B2,L("div",z2,[L("div",V2,[H2,L("div",G2,[(ye(),Te(ot,null,cn(s,c=>L("div",{key:c.label,class:"flex max-[500px]:flex-col max-[500px]:space-y-1"},[L("div",W2,Ne(c.label),1),L("div",null,Ne(c.items.join(", ")),1)])),64))])]),L("div",X2,[$2,L("div",q2,[L("div",null,[Y2,L("ul",null,[(ye(),Te(ot,null,cn(o,c=>L("li",{key:c,class:mt({todo:c.startsWith("[TODO")})},Ne(c),3)),64))])]),K2])]),j2]),Z2,L("div",J2,[Q2,eC,L("p",null,[dt(" You can email me at "),L("a",{href:je(lf)},Ne(je(Al)),9,tC),dt(". ")]),je(r)?(ye(),Te("p",nC,"[TODO: link a downloadable résumé (PDF) here]")):en("",!0),L("p",null,[dt(" Here I am on "),L("a",{href:je(cf)},"LinkedIn",8,iC),dt(" and "),L("a",{href:je(eA)},"GitHub",8,rC),dt(". ")])])])],544)]))}}),Tp=Mi(sC,[["__scopeId","data-v-2d5441dd"]]),oC={key:0,class:"placeholder"},aC={class:"font-bold uppercase tracking-wider"},lC={class:"path"},cC=["src","poster","aria-label","controls"],uC=["src","alt"],fC=on({__name:"MediaTile",props:{media:{},aspect:{}},setup(n){const e=n,t=Fe(null),i=Fe(!1),r=!1,s=window.matchMedia("(prefers-reduced-motion: reduce)").matches,o=e.media.fit&&!(s&&Hc(e.media))?e.media.fit:void 0,a=o&&{transform:`translate(${o.shift?.[0]??0}%, ${o.shift?.[1]??0}%) scale(${o.scale})`};let l=null;return $i(()=>{s||!t.value||(l=new IntersectionObserver(([c])=>{const u=t.value;u&&(c.isIntersecting?u.play().catch(()=>{}):u.pause())},{threshold:.25}),l.observe(t.value))}),Tr(()=>l?.disconnect()),(c,u)=>je(r)||!i.value?(ye(),Te("div",{key:0,class:"frame",style:lr({aspectRatio:e.aspect??"1 / 1",background:je(o)?.fill})},[e.media.pending||i.value?(ye(),Te("div",oC,[L("div",aC,Ne(je(Hc)(e.media)?"Video":"Screenshot")+Ne(i.value&&!e.media.pending?" missing":""),1),L("div",null,Ne(e.media.alt),1),L("div",lC,Ne(e.media.src),1)])):je(Hc)(e.media)?(ye(),Te("video",{key:1,ref_key:"video",ref:t,src:e.media.src,poster:e.media.poster,"aria-label":e.media.alt,controls:je(s),style:lr(je(a)),muted:"",loop:"",playsinline:"",preload:"metadata",onError:u[0]||(u[0]=f=>i.value=!0)},null,44,cC)):(ye(),Te("img",{key:2,src:e.media.src,alt:e.media.alt,loading:"lazy",decoding:"async",style:lr(je(a)),onError:u[1]||(u[1]=f=>i.value=!0)},null,44,uC))],4)):en("",!0)}}),dC=Mi(fC,[["__scopeId","data-v-29730737"]]),Q_=n=>(Gi("data-v-d243d943"),n=n(),Wi(),n),hC={class:"w-full h-full relative"},pC=Q_(()=>L("div",{class:"text-4xl uppercase font-bold mb-6"},"Projects",-1)),mC=Q_(()=>L("p",{class:"max-w-3xl mb-8"},[dt(" Professional work first, then personal projects, each tied to a section of the story on the "),L("a",{href:"#start"},"home page"),dt(". More experiments are on my "),L("a",{href:"https://github.com/zackstout",target:"_blank",rel:"noopener"},"GitHub"),dt(". ")],-1)),gC={class:"text-lg uppercase font-bold mt-10 mb-4"},_C={class:"flex flex-col space-y-5"},vC=["id"],xC={key:0,class:"text-xs uppercase tracking-wider opacity-60"},yC={class:"text-base font-bold"},SC={key:2,class:"flex flex-wrap gap-2"},MC={key:3,class:"flex flex-wrap gap-x-5 gap-y-1"},bC=["href","target","rel"],EC=on({__name:"Projects",setup(n){const e=Fe(0),t=Fe(null);function i(a){const l=t.value?.getBoundingClientRect().height;e.value=a.target?.scrollTop/l}const r=a=>!a.startsWith("#"),s=a=>(a.mediaAspect??"1 / 1")==="1 / 1",o=a=>Math.min(a.media?.length??1,s(a)?3:2);return(a,l)=>(ye(),Te("div",hC,[xt(co,{progress:e.value,page:"projects"},null,8,["progress"]),L("div",{class:"top-padding w-full h-full flex justify-start items-start pb-24 flex-col space-y-2 overflow-scroll absolute inset-0 z-[5] main fade-under-header",ref_key:"mainContent",ref:t,onScroll:i},[pC,mC,(ye(!0),Te(ot,null,cn(je(aA),(c,u)=>(ye(),Te("section",{key:c.title,class:"w-full max-w-3xl mb-12"},[L("hr",{class:mt(["divider",{"mt-8":u>0}])},null,2),L("div",gC,Ne(c.title),1),L("div",_C,[(ye(!0),Te(ot,null,cn(c.projects,f=>(ye(),Te("article",{id:f.id,key:f.id,class:"card"},[je(Sp)(f)?(ye(),Te("div",xC,Ne(je(Sp)(f)),1)):en("",!0),L("div",yC,Ne(f.title),1),L("p",null,Ne(f.summary),1),f.media?.length?(ye(),Te("div",{key:1,class:mt(["media-grid",[`cols-${o(f)}`,{square:s(f)}]])},[(ye(!0),Te(ot,null,cn(f.media,d=>(ye(),Ys(dC,{key:d.src,media:d,aspect:f.mediaAspect},null,8,["media","aspect"]))),128))],2)):en("",!0),f.tech.length?(ye(),Te("div",SC,[(ye(!0),Te(ot,null,cn(f.tech,d=>(ye(),Te("span",{key:d,class:"tag"},Ne(d),1))),128))])):en("",!0),f.links.length?(ye(),Te("div",MC,[(ye(!0),Te(ot,null,cn(f.links,d=>(ye(),Te("a",{key:d.href,href:d.href,target:r(d.href)?"_blank":void 0,rel:r(d.href)?"noopener":void 0},Ne(d.label)+" →",9,bC))),128))])):en("",!0)],8,vC))),128))])]))),128))],544)]))}}),wp=Mi(EC,[["__scopeId","data-v-d243d943"]]),TC={class:"w-full h-full flex justify-start items-start p-40"},wC=L("div",{class:"text-5xl uppercase font-bold"},"Oops! not found",-1),AC=[wC],CC=on({__name:"NotFound",setup(n){return(e,t)=>(ye(),Te("div",TC,AC))}});function uf(n){let e=n*2654435769;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var RC=`varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,PC=`uniform sampler2D uState;
uniform float uN;

uniform float uBirth;
uniform float uSurvive;

varying vec2 vUv;

float alive(vec2 cell) {
  if (cell.x < 0.0 || cell.y < 0.0 || cell.x >= uN || cell.y >= uN) return 0.0;
  return step(0.5, texture2D(uState, (cell + 0.5) / uN).r);
}

float bit(float mask, float n) {
  return mod(floor(mask / exp2(n) + 0.001), 2.0);
}

void main() {
  vec2 cell = floor(vUv * uN);
  vec4 state = texture2D(uState, (cell + 0.5) / uN);
  float self = step(0.5, state.r);

  float n = 0.0;
  for (int dx = -1; dx <= 1; dx++) {
    for (int dy = -1; dy <= 1; dy++) {
      if (dx == 0 && dy == 0) continue;
      n += alive(cell + vec2(float(dx), float(dy)));
    }
  }

  float next = self > 0.5 ? bit(uSurvive, n) : bit(uBirth, n);
  float age = next == self ? min(state.g + 1.0 / 255.0, 1.0) : 0.0;
  gl_FragColor = vec4(next, age, 0.0, 1.0);
}`,LC=`uniform sampler2D uState;
uniform float uN;
uniform vec2 uCenter; 
uniform float uRadius; 
uniform float uDensity;
uniform float uSalt;

varying vec2 vUv;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7)) + uSalt * 17.13) * 43758.5453);
}

void main() {
  vec2 cell = floor(vUv * uN);
  vec4 state = texture2D(uState, (cell + 0.5) / uN);
  if (length(cell + 0.5 - uCenter) < uRadius && hash(cell) < uDensity) {
    state = vec4(1.0, 0.0, 0.0, 1.0);
  }
  gl_FragColor = state;
}`,IC=`uniform sampler2D uState;
uniform float uN;

varying vec2 vUv;

#define ROLE_GROUND 0.0
#define ROLE_COURT 0.25
#define ROLE_WALL 0.5
#define ROLE_ROOF 0.75

#define REACH 32

float alive(vec2 cell) {
  if (cell.x < 0.0 || cell.y < 0.0 || cell.x >= uN || cell.y >= uN) return 0.0;
  return step(0.5, texture2D(uState, (cell + 0.5) / uN).r);
}

float hitsWall(vec2 cell, vec2 dir) {
  bool diagonal = dir.x != 0.0 && dir.y != 0.0;
  for (int k = 1; k <= REACH; k++) {
    vec2 p = cell + dir * float(k);
    if (alive(p) > 0.5) return 1.0;
    if (diagonal && alive(p - vec2(dir.x, 0.0)) > 0.5) return 1.0;
  }
  return 0.0;
}

float settledGround(vec2 cell) {
  if (cell.x < 0.0 || cell.y < 0.0 || cell.x >= uN || cell.y >= uN) return 1.0;
  vec4 s = texture2D(uState, (cell + 0.5) / uN);
  return s.r < 0.5 && s.g * 255.0 > 6.0 ? 1.0 : 0.0;
}

void main() {
  vec2 cell = floor(vUv * uN);
  vec4 state = texture2D(uState, (cell + 0.5) / uN);
  float role;
  float frontier = 0.0;

  if (state.r > 0.5) {
    
    float n4 = alive(cell + vec2(1.0, 0.0)) + alive(cell - vec2(1.0, 0.0))
      + alive(cell + vec2(0.0, 1.0)) + alive(cell - vec2(0.0, 1.0));
    role = n4 < 4.0 ? ROLE_WALL : ROLE_ROOF;
    frontier = max(
      max(settledGround(cell + vec2(1.0, 0.0)), settledGround(cell - vec2(1.0, 0.0))),
      max(settledGround(cell + vec2(0.0, 1.0)), settledGround(cell - vec2(0.0, 1.0))));
  } else {
    
    float hits = hitsWall(cell, vec2(1.0, 0.0)) + hitsWall(cell, vec2(-1.0, 0.0))
      + hitsWall(cell, vec2(0.0, 1.0)) + hitsWall(cell, vec2(0.0, -1.0))
      + hitsWall(cell, vec2(1.0, 1.0)) + hitsWall(cell, vec2(-1.0, 1.0))
      + hitsWall(cell, vec2(1.0, -1.0)) + hitsWall(cell, vec2(-1.0, -1.0));
    role = hits > 7.5 ? ROLE_COURT : ROLE_GROUND;
  }

  gl_FragColor = vec4(role, state.g, frontier, 1.0);
}`,DC=`uniform sampler2D uRoles;
uniform float uN;
uniform vec3 uGround;
uniform vec3 uCourt;
uniform vec3 uWall;
uniform vec3 uRoof;

uniform vec3 uNew;

uniform float uGroundGrain;

varying vec2 vUv;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
}

void main() {
  vec2 cell = floor(vUv * uN);
  vec4 roles = texture2D(uRoles, (cell + 0.5) / uN);
  float role = roles.r;
  float age = roles.g * 255.0;
  float grain = hash(cell) - 0.5;

  vec3 color;
  if (role < 0.125) {
    color = uGround * (1.0 + grain * uGroundGrain);
  } else if (role < 0.375) {
    
    color = uCourt * (1.0 + grain * 0.25);
  } else {
    color = (role < 0.625 ? uWall : uRoof) * (1.0 + grain * 0.08);
    
    if (roles.b > 0.5) color = mix(uNew, color, smoothstep(0.0, 10.0, age));
  }

  gl_FragColor = vec4(color, 1.0);
}`,UC=`uniform sampler2D uState;

uniform sampler2D uSeed;
uniform float uN;

uniform float uRow;

uniform float uRule;

varying vec2 vUv;

float alive(float x, float y) {
  x = mod(x + uN, uN);
  return step(0.5, texture2D(uState, (vec2(x, y) + 0.5) / uN).r);
}

float bit(float mask, float n) {
  return mod(floor(mask / exp2(n) + 0.001), 2.0);
}

void main() {
  vec2 cell = floor(vUv * uN);
  
  float row = uN - 1.0 - cell.y;

  if (row < uRow - 0.5) {
    
    gl_FragColor = texture2D(uState, (cell + 0.5) / uN);
  } else if (row > uRow + 0.5) {
    
    gl_FragColor = vec4(0.0, 1.0, 0.0, 1.0);
  } else if (row < 0.5) {
    float s = step(0.5, texture2D(uSeed, vec2((cell.x + 0.5) / uN, 0.5)).r);
    gl_FragColor = vec4(s, 1.0, 0.0, 1.0);
  } else {
    float above = cell.y + 1.0;
    float pattern = 4.0 * alive(cell.x - 1.0, above) + 2.0 * alive(cell.x, above) + alive(cell.x + 1.0, above);
    gl_FragColor = vec4(bit(uRule, pattern), 1.0, pattern / 7.0, 1.0);
  }
}`,NC=`uniform sampler2D uState;
uniform float uN;
uniform vec3 uGround;

uniform vec3 uSeedColor;

uniform vec3 uColors[8];

varying vec2 vUv;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
}

void main() {
  vec2 cell = floor(vUv * uN);
  vec4 state = texture2D(uState, (cell + 0.5) / uN);
  vec3 color = uGround;

  if (state.r > 0.5) {
    if (cell.y > uN - 1.5) {
      color = uSeedColor;
    } else {
      int pattern = int(floor(state.b * 7.0 + 0.5));
      for (int i = 0; i < 8; i++) {
        if (i == pattern) color = uColors[i];
      }
    }
    color *= 1.0 + (hash(cell) - 0.5) * 0.1;

    
    vec2 f = fract(vUv * uN);
    float edge = min(min(f.x, 1.0 - f.x), min(f.y, 1.0 - f.y));
    float px = fwidth(vUv.x * uN);
    color = mix(uGround, color, smoothstep(0.0, px, edge - 0.08));
  }

  gl_FragColor = vec4(color, 1.0);
}`;const fd=n=>(Gi("data-v-2e42bc76"),n=n(),Wi(),n),FC={class:"w-full h-full relative"},OC=fd(()=>L("div",{class:"text-4xl uppercase font-bold mb-2"},"Villages",-1)),kC={key:0,class:"max-w-2xl mb-6 opacity-80"},BC={key:1,class:"max-w-2xl mb-6 opacity-80"},zC={class:"w-full max-w-2xl"},VC={class:"flex flex-wrap gap-2 mb-3",role:"group","aria-label":"Mode"},HC=["aria-pressed"],GC=["aria-pressed"],WC={key:0,class:"flex flex-wrap gap-2 mb-3",role:"group","aria-label":"Rule"},XC=["aria-pressed","title","onClick"],$C={class:"flex flex-wrap items-center gap-2 mb-3",role:"group","aria-label":"Rule"},qC=["aria-pressed","title","onClick"],YC={class:"ml-auto text-sm flex items-center gap-2"},KC=["value"],jC=["aria-label"],ZC=["aria-pressed","title","onClick"],JC={class:"flex gap-px"},QC={class:"text-[10px] opacity-60 tabular-nums"},eR={class:"flex flex-wrap items-center gap-2 mb-3"},tR=fd(()=>L("span",{class:"text-sm opacity-70"},"Start",-1)),nR=fd(()=>L("span",{class:"text-sm opacity-70 ml-4"},"Color",-1)),iR=["aria-label"],rR={class:"flex flex-wrap items-center gap-2 mt-3"},sR={key:1,class:"ml-auto text-xs opacity-60 tabular-nums"},oR={key:2,class:"ml-auto text-xs opacity-60 tabular-nums"},aR=12,Xc=400,lR=150,cR=60,uR="anneal",fR=on({__name:"Villages",setup(n){const e=[{id:"anneal",name:"Islands",birth:[4,6,7,8],survive:[3,5,6,7,8],blurb:"B4678/S35678",seeding:{count:30,radius:[5,20],density:[.3,.55]},palette:{dark:{ground:"#123247",court:"#2f9c9a",wall:"#86b86a",roof:"#3d7448",fresh:"#d9f2ec",groundGrain:.14},light:{ground:"#a9cfe0",court:"#5fbcb4",wall:"#5d9a4a",roof:"#8cbf72",fresh:"#ffffff",groundGrain:.06}}},{id:"maze",name:"Maze",birth:[3],survive:[1,2,3,4,5],blurb:"B3/S12345",seeding:{count:5,radius:[3,6],density:[.4,.5]}},{id:"morley",name:"Dancers",birth:[3,6,8],survive:[2,4,5],blurb:"B368/S245",seeding:{count:25,radius:[5,9],density:[.2,.55]}},{id:"diamonds",name:"Caverns",birth:[3,5,6,7,8],survive:[5,6,7,8],blurb:"B35678/S5678",seeding:{count:12,radius:[5,34],density:[.48,.8]}},{id:"walled",name:"Enclaves",birth:[4,5,6,7,8],survive:[2,3,4,5],blurb:"B45678/S2345",seeding:{count:16,radius:[6,14],density:[.5,.6]}}],t=ae=>ae.reduce((we,Ce)=>we|1<<Ce,0),i=[{rule:30,name:"Chaos"},{rule:90,name:"Sierpinski"},{rule:110,name:"Computer"},{rule:184,name:"Traffic"},{rule:150,name:"Fractal"},{rule:45,name:"Weave"}],r=[7,6,5,4,3,2,1,0].map(ae=>({p:ae,bits:[ae>>2&1,ae>>1&1,ae&1]})),s={"2d":192,"1d":128};let o=s["2d"];const a=window.matchMedia("(prefers-reduced-motion: reduce)").matches,l=Fe(0),c=Fe(null),u=Fe(null),f=Fe(Math.max(0,e.findIndex(ae=>ae.id===uR))),d=Kt(()=>e[f.value]),h=Fe(!a),_=Fe(0),g=Fe(1),m=Fe("2d"),p=Fe(30),y=Fe("single"),x=Fe("pattern"),T=Kt(()=>p.value.toString(2).padStart(8,"0"));function C(ae){const we=c.value?.getBoundingClientRect().height??1;l.value=ae.target.scrollTop/we}let M,w,I,S,b,U,j=new Uint8Array(o*4),V=new Zh(j,o,1,Nn),Z=null,ie=null,$=0,te=0,X=0;const pe=()=>new xr(o,o,{minFilter:tn,magFilter:tn,depthBuffer:!1}),_e=(ae,we)=>new ii({vertexShader:RC,fragmentShader:ae,uniforms:we}),ve=_e(PC,{uState:{value:null},uN:{value:o},uBirth:{value:0},uSurvive:{value:0}}),Ie=_e(LC,{uState:{value:null},uN:{value:o},uCenter:{value:new st},uRadius:{value:6},uDensity:{value:.5},uSalt:{value:0}}),Ze=_e(IC,{uState:{value:null},uN:{value:o}}),J=_e(DC,{uRoles:{value:null},uN:{value:o},uGround:{value:new qe},uCourt:{value:new qe},uWall:{value:new qe},uRoof:{value:new qe},uNew:{value:new qe},uGroundGrain:{value:0}}),fe=_e(UC,{uState:{value:null},uSeed:{value:V},uN:{value:o},uRow:{value:0},uRule:{value:30}}),be=_e(NC,{uState:{value:null},uN:{value:o},uGround:{value:new qe},uSeedColor:{value:new qe},uColors:{value:Array.from({length:8},()=>new qe)}}),Se=[ve,Ie,Ze,J,fe,be],Be={dark:["#e07cc2","#f0a04b","#4fc1b0","#e8645a","#5b9cf0","#e8d35a","#9a7cf0","#7cc96b"],light:["#b8478f","#d07a1e","#1f8f82","#c8423a","#2f6fc4","#a88a0c","#6e4fc8","#4f9a3e"]},Oe=Kt(()=>Be[$t.value.mode]),Xe={dark:{ground:"#141519",court:"#f0b45c",wall:"#a49c90",roof:"#4c4741"},light:{ground:"#ebe7df",court:"#e39a3b",wall:"#5d554c",roof:"#b3a693"}};function Ke(ae,we){const Ce=parseInt(we.slice(1),16);ae.setRGB((Ce>>16&255)/255,(Ce>>8&255)/255,(Ce&255)/255)}const F=()=>m.value==="2d";function P(){const ae=$t.value.mode,we=Xe[ae],Ce=F()&&d.value.palette?.[ae]||we,_t=J.uniforms;Ke(_t.uGround.value,Ce.ground),Ke(_t.uCourt.value,Ce.court),Ke(_t.uWall.value,Ce.wall),Ke(_t.uRoof.value,Ce.roof),Ce.fresh?Ke(_t.uNew.value,Ce.fresh):_t.uNew.value.copy(Io("projects",ae).center),_t.uGroundGrain.value=Ce.groundGrain??0;const wt=be.uniforms;Ke(wt.uGround.value,we.ground),Ke(wt.uSeedColor.value,we.wall),Be[ae].forEach((si,oi)=>Ke(wt.uColors.value[oi],si))}function D(){ve.uniforms.uBirth.value=t(d.value.birth),ve.uniforms.uSurvive.value=t(d.value.survive),fe.uniforms.uRule.value=p.value}const Y=()=>b[0];function K(ae,we){S.material=ae,M.setRenderTarget(we),M.render(w,I)}function O(ae){ae.uniforms.uState.value=b[0].texture,K(ae,b[1]),b.reverse()}function k(){if(m.value==="1d"){if(_.value>=o)return;fe.uniforms.uRow.value=_.value,O(fe)}else O(ve);_.value+=1}function N(){if(m.value==="1d"&&x.value==="pattern"){be.uniforms.uState.value=Y().texture,K(be,null);return}Ze.uniforms.uState.value=Y().texture,K(Ze,U),J.uniforms.uRoles.value=U.texture,K(J,null)}function E(ae,we,Ce,_t){const wt=Ie.uniforms;wt.uCenter.value.set(ae,we),wt.uRadius.value=Ce,wt.uDensity.value=_t,wt.uSalt.value=X=(X+1)%1e3,O(Ie)}function v(){for(const ae of b)M.setRenderTarget(ae),M.setClearColor(0,0),M.clear()}function R(){if(a){for(let ae=0;ae<lR;ae++)k();$=0}else $=Xc;N()}function z(){j.fill(0);const ae=uf(g.value);for(let we=0;we<o;we++){const Ce=y.value==="single"?we===o>>1:ae()<.5;j[we*4]=Ce?255:0}V.needsUpdate=!0}function W(ae){if(v(),_.value=0,ae){for(let we=0;we<o;we++)k();$=0}else $=o;N()}function G(){z(),W(a)}function re(ae){p.value=Math.max(0,Math.min(255,Math.round(ae)||0)),D(),W(!0)}function se(ae){re(p.value^1<<ae)}function ce(ae){y.value=ae,G()}function xe(ae){x.value=ae,N()}function oe(ae){const we=Math.max(0,Math.min(o-1,Math.floor(ae)))*4;j[we]=j[we]?0:255,V.needsUpdate=!0,W(!0)}function he(){o=s[m.value];for(const ae of[...b,U])ae.setSize(o,o);for(const ae of Se)ae.uniforms.uN&&(ae.uniforms.uN.value=o);V.dispose(),j=new Uint8Array(o*4),V=new Zh(j,o,1,Nn),fe.uniforms.uSeed.value=V}function Ve(ae){m.value!==ae&&(m.value=ae,he(),P(),Pe())}function Pe(){if(m.value==="1d")return G();const ae=uf(g.value);v(),_.value=0;const we=o*.12,{count:Ce,radius:_t,density:wt}=d.value.seeding,si=([oi,ds])=>oi+ae()*(ds-oi);for(let oi=0;oi<Ce;oi++){const ds=we+ae()*(o-2*we),hs=we+ae()*(o-2*we);E(ds,hs,si(_t),si(wt))}R()}function Ee(){g.value+=1,Pe()}function ke(){h.value=!1,k(),N()}function De(){h.value=!h.value,h.value&&$===0&&($=m.value==="1d"?o-_.value:Xc)}function tt(ae){f.value=ae,D(),P(),Pe()}function B(ae){if(Z=requestAnimationFrame(B),!h.value||$<=0){te=ae;return}const we=m.value==="1d"?cR:aR,Ce=Math.min(Math.floor((ae-te)*we/1e3),4,$);if(!(Ce<1)){te=Ce===4?ae:te+Ce*1e3/we;for(let _t=0;_t<Ce;_t++)k();$-=Ce,N()}}let de=!1,le=null;function ue(ae){const we=ae.currentTarget.getBoundingClientRect();return{x:(ae.clientX-we.left)/we.width*o,y:(1-(ae.clientY-we.top)/we.height)*o}}function ge(ae){const we=ue(ae);le&&Math.hypot(we.x-le.x,we.y-le.y)<4||(le=we,E(we.x,we.y,5,.55),a?N():($=Xc,h.value||N()))}function He(ae){if(m.value==="1d")return oe(ue(ae).x);de=!0,le=null,ae.currentTarget.setPointerCapture(ae.pointerId),ge(ae)}function nt(ae){de&&ge(ae)}function bt(){de=!1}function Ut(){if(!u.value)return;const ae=u.value.clientWidth;M.setSize(ae,ae,!1),N()}return $i(()=>{if(!u.value)return;const ae=document.createElement("canvas");ae.className="map-canvas",u.value.appendChild(ae),M=new Hf({canvas:ae,antialias:!1}),M.setPixelRatio(Math.min(window.devicePixelRatio,2)),M.autoClear=!1,w=new Gf,I=new _g(-1,1,1,-1,0,1),S=new Wn(new cs(2,2),ve),w.add(S),b=[pe(),pe()],U=pe(),P(),D(),Ut(),Pe(),ie=new ResizeObserver(Ut),ie.observe(u.value),Z=requestAnimationFrame(B)}),_i($t,()=>{P(),M&&N()}),Tr(()=>{Z!=null&&cancelAnimationFrame(Z),ie?.disconnect(),b?.forEach(ae=>ae.dispose()),U?.dispose(),V.dispose(),S?.geometry.dispose(),Se.forEach(ae=>ae.dispose()),M?.dispose()}),(ae,we)=>(ye(),Te("div",FC,[xt(co,{progress:l.value,page:"projects"},null,8,["progress"]),L("div",{class:"top-padding w-full h-full flex justify-start items-start pb-24 flex-col overflow-scroll absolute inset-0 z-[5] main fade-under-header",ref_key:"mainContent",ref:c,onScroll:C},[OC,m.value==="2d"?(ye(),Te("p",kC," A town that builds itself. Every cell follows the same rule and only looks at its eight neighbors. Click or drag on the map to found a settlement. ")):(ye(),Te("p",BC," The simpler case: one row of cells, where each cell looks only at itself and its two neighbors. Each row below is the next generation. Click a box in the rule to flip it, or click the map to flip a cell in the starting row. ")),L("div",zC,[L("div",VC,[L("button",{class:mt(["btn",{active:m.value==="1d"}]),"aria-pressed":m.value==="1d",onClick:we[0]||(we[0]=Ce=>Ve("1d"))},"1D · two neighbors",10,HC),L("button",{class:mt(["btn",{active:m.value==="2d"}]),"aria-pressed":m.value==="2d",onClick:we[1]||(we[1]=Ce=>Ve("2d"))},"2D · eight neighbors",10,GC)]),m.value==="2d"?(ye(),Te("div",WC,[(ye(),Te(ot,null,cn(e,(Ce,_t)=>L("button",{key:Ce.id,class:mt(["btn",{active:_t===f.value}]),"aria-pressed":_t===f.value,title:Ce.blurb,onClick:wt=>tt(_t)},Ne(Ce.name),11,XC)),64))])):(ye(),Te(ot,{key:1},[L("div",$C,[(ye(),Te(ot,null,cn(i,Ce=>L("button",{key:Ce.rule,class:mt(["btn",{active:Ce.rule===p.value}]),"aria-pressed":Ce.rule===p.value,title:Ce.name,onClick:_t=>re(Ce.rule)},Ne(Ce.rule),11,qC)),64)),L("label",YC,[dt(" Rule "),L("input",{type:"number",min:"0",max:"255",class:"btn w-20 tabular-nums",value:p.value,onChange:we[2]||(we[2]=Ce=>re(+Ce.target.value))},null,40,KC)])]),L("div",{class:"legend mb-3",role:"group","aria-label":`Rule ${p.value} table`},[(ye(!0),Te(ot,null,cn(je(r),({p:Ce,bits:_t})=>(ye(),Te("button",{key:Ce,class:"case","aria-pressed":!!(p.value>>Ce&1),title:`${_t.join("")} → ${p.value>>Ce&1}`,onClick:wt=>se(Ce)},[L("span",JC,[(ye(!0),Te(ot,null,cn(_t,(wt,si)=>(ye(),Te("span",{key:si,class:mt(["tile",{on:wt}])},null,2))),128))]),L("span",{class:mt(["tile",{on:p.value>>Ce&1}]),style:lr(p.value>>Ce&1?{background:Oe.value[Ce]}:{})},null,6),L("span",QC,Ne(p.value>>Ce&1),1)],8,ZC))),128))],8,jC),L("div",eR,[tR,L("button",{class:mt(["btn",{active:y.value==="single"}]),onClick:we[3]||(we[3]=Ce=>ce("single"))},"One cell",2),L("button",{class:mt(["btn",{active:y.value==="random"}]),onClick:we[4]||(we[4]=Ce=>ce("random"))},"Random",2),nR,L("button",{class:mt(["btn",{active:x.value==="pattern"}]),onClick:we[5]||(we[5]=Ce=>xe("pattern"))},"By neighborhood",2),L("button",{class:mt(["btn",{active:x.value==="town"}]),onClick:we[6]||(we[6]=Ce=>xe("town"))},"Town",2)])],64)),L("div",{ref_key:"mapEl",ref:u,class:mt(["map",{"map-1d":m.value==="1d"}]),onPointerdown:He,onPointermove:nt,onPointerup:bt,onPointercancel:bt,role:"img","aria-label":m.value==="1d"?`Elementary automaton, rule ${p.value}`:`Town map grown by the ${d.value.name} rule`},null,42,iR),L("div",rR,[L("button",{class:"btn",onClick:De},Ne(h.value?"Pause":"Play"),1),L("button",{class:"btn",onClick:ke},"Step"),L("button",{class:"btn",onClick:Pe},"Reset"),m.value==="2d"||y.value==="random"?(ye(),Te("button",{key:0,class:"btn",onClick:Ee},"Reroll")):en("",!0),m.value==="2d"?(ye(),Te("span",sR,Ne(d.value.blurb)+" · generation "+Ne(_.value),1)):(ye(),Te("span",oR," Rule "+Ne(p.value)+" = "+Ne(T.value)+" in binary · row "+Ne(_.value),1))])])],544)]))}}),Ap=Mi(fR,[["__scopeId","data-v-2e42bc76"]]),ev=Math.PI/180,tv=Math.sqrt(2*Math.PI/Math.sqrt(3));function dR(n,e){const t=[];for(let i=0;i<e;i++){const r=Math.sqrt(i+.5),s=i*n*ev;t.push({x:r*Math.cos(s),y:r*Math.sin(s)})}return t}let is=new Float64Array(0),oo=new Float64Array(0),Hr=new Float64Array(0);function nv(n,e){is.length<e&&(is=new Float64Array(e),oo=new Float64Array(e),Hr=new Float64Array(e));for(let t=0;t<e;t++){const i=Math.sqrt(t+.5),r=t*n*ev;is[t]=i*Math.cos(r),oo[t]=i*Math.sin(r)}}function iv(n,e){nv(n,e);let t=1/0;for(let i=1;i<e;i++){const r=is[i],s=oo[i];for(let o=0;o<i;o++){const a=is[o]-r,l=oo[o]-s,c=a*a+l*l;c<t&&(t=c)}}return Math.sqrt(t)/tv}function hR(n,e){nv(n,e),Hr.fill(1/0,0,e);for(let i=1;i<e;i++)for(let r=0;r<i;r++){const s=is[r]-is[i],o=oo[r]-oo[i],a=s*s+o*o;a<Hr[r]&&(Hr[r]=a),a<Hr[i]&&(Hr[i]=a)}const t=new Float64Array(e);for(let i=0;i<e;i++)t[i]=Math.sqrt(Hr[i])/tv;return t}const kr=180*(3-Math.sqrt(5)),rl={population:50,seedsStart:30,seeds:300,growGenerations:100,elite:2,tournament:3,mutation:6,mutationFloor:.02,mutationDecay:.94};function pR(n){const e=(n%360+360)%360;return e>180?360-e:e}function rv(n){return n.sort((e,t)=>t.fitness-e.fitness)}function ff(n,e){return{theta:n,fitness:iv(n,e)}}function sv(n,e){const t=e.growGenerations>0?Math.min(1,n/e.growGenerations):1;return Math.round(e.seedsStart+(e.seeds-e.seedsStart)*t)}function mR(n){return Math.sqrt(-2*Math.log(1-n()))*Math.cos(2*Math.PI*n())}function Cp(n,e=rl){const t=uf(n),i=sv(0,e),r=[];for(let s=0;s<e.population;s++)r.push(ff(t()*180,i));return{settings:e,generation:0,seeds:i,plants:rv(r),mutation:e.mutation,random:t}}function Rp(n){let e=n.plants[Math.floor(n.random()*n.plants.length)];for(let t=1;t<n.settings.tournament;t++){const i=n.plants[Math.floor(n.random()*n.plants.length)];i.fitness>e.fitness&&(e=i)}return e}function gR(n){const{settings:e,random:t}=n,i=sv(n.generation+1,e),r=n.plants.slice(0,e.elite),s=i===n.seeds?r:r.map(o=>ff(o.theta,i));for(;s.length<e.population;){const o=Rp(n).theta,a=Rp(n).theta,l=-.25+1.5*t(),c=o+(a-o)*l+mR(t)*n.mutation;s.push(ff(pR(c),i))}return{...n,generation:n.generation+1,seeds:i,plants:rv(s),mutation:Math.max(e.mutationFloor,n.mutation*e.mutationDecay)}}function _R(n){const e=n.plants[0],t=n.plants.reduce((i,r)=>i+r.theta,0)/n.plants.length;return{generation:n.generation,seeds:n.seeds,bestTheta:e.theta,bestFitness:e.fitness,meanTheta:t}}const dd=n=>(Gi("data-v-c2e369eb"),n=n(),Wi(),n),vR={class:"w-full h-full relative"},xR=dd(()=>L("div",{class:"text-4xl uppercase font-bold mb-2"},"Phyllotaxis",-1)),yR=dd(()=>L("p",{class:"max-w-2xl mb-6 opacity-80"}," Sunflowers turn about 137.5° between one seed and the next. Here, each plant's DNA is just that angle, and the plants whose seeds pack tightest get to breed. Nobody tells them about the golden ratio. ",-1)),SR={class:"w-full max-w-5xl"},MR={class:"flex flex-wrap items-center gap-2 mb-4"},bR=["disabled"],ER=["disabled"],TR={class:"flex gap-1 ml-2",role:"group","aria-label":"Speed"},wR=["aria-pressed","onClick"],AR={class:"flex flex-wrap items-center gap-x-6 gap-y-2 mb-6 text-sm"},CR={class:"flex items-center gap-2"},RR={class:"tabular-nums w-8"},PR={class:"flex items-center gap-2"},LR={class:"grid gap-8 md:grid-cols-2"},IR=["aria-label"],DR={class:"caption"},UR={class:"text-base opacity-100"},NR={class:"tabular-nums font-bold"},FR=dd(()=>L("span",{class:"block"},"Pink seeds are crowded by a neighbor.",-1)),OR={class:"flex flex-col gap-6"},kR={class:"caption"},BR={class:"caption"},zR=["aria-label"],VR={class:"caption"},HR={class:"mt-8"},GR={class:"caption"},Ha=150,$c=.05,WR=4,XR=on({__name:"Phyllotaxis",setup(n){const e=[{label:"Slow",rate:2},{label:"Medium",rate:6},{label:"Fast",rate:24}],t=window.matchMedia("(prefers-reduced-motion: reduce)").matches,i=Fe(0),r=Fe(null),s=Fe(null),o=Fe(null),a=Fe(null),l=Fe(null),c=Fe(null),u=Fe(1),f=Fe(!t),d=Fe(1),h=Fe(rl.seeds),_=Fe(!0),g=Yv(Cp(u.value,x())),m=Ul([]),p=Kt(()=>g.value.plants[0]),y=Kt(()=>g.value.generation>=Ha);function x(){return{...rl,seeds:h.value,seedsStart:_.value?Math.min(rl.seedsStart,h.value):h.value}}function T(O){const k=r.value?.getBoundingClientRect().height??1;i.value=O.target.scrollTop/k}function C(){const O=_R(g.value);m.push({best:O.bestTheta,mean:O.meanTheta,mutation:g.value.mutation})}function M(){g.value=Cp(u.value,x()),m.splice(0),C(),ie(g.value.seeds),f.value=!t,Ke()}function w(){u.value+=1,M()}function I(){y.value||(g.value=gR(g.value),C())}function S(){f.value=!1,I(),Ke()}function b(){for(f.value=!1;!y.value;)I();Ke()}function U(){y.value?M():f.value=!f.value}_i([h,_],M);const j=Math.round(180/$c)+1;let V=null,Z=null;function ie(O,k=!1){V?.seeds===O||Z?.seeds===O||(Z={seeds:O,fitness:new Float32Array(j),next:0},k&&$(1/0))}function $(O){if(!Z)return!1;const k=performance.now()+O;for(;Z.next<j;)if(Z.fitness[Z.next]=iv(Z.next*$c,Z.seeds),Z.next++,!(Z.next&15)&&performance.now()>k)return!1;return V={seeds:Z.seeds,fitness:Z.fitness,max:Z.fitness.reduce((N,E)=>Math.max(N,E),0)},Z=null,!0}function te(){const O=$t.value.mode,k=Io("projects",O);return{ink:r.value?getComputedStyle(r.value).color:"#888",seed:O==="dark"?"#9cc46b":"#4b7d35",crowded:`#${k.center.getHexString()}`,golden:`#${k.edge.getHexString()}`}}function X(O){if(!O)return null;const k=Math.min(window.devicePixelRatio,2),N=O.clientWidth,E=O.clientHeight;(O.width!==Math.round(N*k)||O.height!==Math.round(E*k))&&(O.width=Math.round(N*k),O.height=Math.round(E*k));const v=O.getContext("2d");return v.setTransform(k,0,0,k,0,0),v.clearRect(0,0,N,E),{ctx:v,w:N,h:E}}const pe=Math.sqrt(2*Math.PI/Math.sqrt(3))*.92;function _e(O,k,N,E,v,R,z){const W=R/(Math.sqrt(N)+pe/2),G=pe/2*W;dR(k,N).forEach((re,se)=>{O.fillStyle=z(se),O.beginPath(),O.arc(E+re.x*W,v+re.y*W,G,0,Math.PI*2),O.fill()})}function ve(O,k,N){const E=parseInt(O.slice(1),16),v=parseInt(k.slice(1),16),R=z=>Math.round((E>>z&255)*(1-N)+(v>>z&255)*N);return`rgb(${R(16)}, ${R(8)}, ${R(0)})`}function Ie(O){const k=X(s.value);if(!k)return;const{theta:N}=p.value,E=g.value.seeds,v=hR(N,E),R=Array.from(v,W=>ve(O.crowded,O.seed,Math.min(1,Math.max(0,(W-.45)/.4)))),z=Math.min(k.w,k.h);_e(k.ctx,N,E,k.w/2,k.h/2,z/2-6,W=>R[W])}function Ze(O){const k=X(o.value);if(!k)return;const N=g.value.plants,E=10,v=Math.ceil(N.length/E),R=Math.min(k.w/E,k.h/v),z=(k.w-R*E)/2;N.forEach((W,G)=>{const re=z+G%E*R+R/2,se=Math.floor(G/E)*R+R/2;_e(k.ctx,W.theta,g.value.seeds,re,se,R/2-3,()=>O.seed)})}const J={left:8,right:8,top:10,bottom:22};function fe(O,k,N,E,v){O.fillStyle=k.ink,O.font="11px sans-serif",O.globalAlpha=.6;for(const R of[0,45,90,135,180])O.textAlign=R===0?"left":R===180?"right":"center",O.fillText(`${R}°`,v(R),E-6);O.globalAlpha=.25,O.fillRect(J.left,E-J.bottom,N-J.left-J.right,1),O.globalAlpha=1}function be(O,k,N,E,v){O.strokeStyle=k.golden,O.lineWidth=1,O.setLineDash([3,3]),O.beginPath(),O.moveTo(N,E),O.lineTo(N,v),O.stroke(),O.setLineDash([])}function Se(O){const k=X(a.value);if(!k||!V)return;const{ctx:N,w:E,h:v}=k,R=re=>J.left+re/180*(E-J.left-J.right),z=v-J.bottom,W=re=>z-re/V.max*(z-J.top);fe(N,O,E,v,R),be(N,O,R(kr),J.top,z),N.fillStyle=O.seed,N.globalAlpha=.35;const G=new Float32Array(Math.ceil(E)+1);V.fitness.forEach((re,se)=>{const ce=Math.round(R(se*$c));re>G[ce]&&(G[ce]=re)}),N.beginPath(),N.moveTo(R(0),z);for(let re=Math.round(R(0));re<=Math.round(R(180));re++)N.lineTo(re,W(G[re]));N.lineTo(R(180),z),N.closePath(),N.fill(),N.globalAlpha=1,N.fillStyle=O.crowded,N.strokeStyle=O.ink,N.lineWidth=1;for(const re of g.value.plants)N.beginPath(),N.arc(R(re.theta),Math.max(J.top,W(re.fitness)),3.5,0,Math.PI*2),N.fill(),N.globalAlpha=.5,N.stroke(),N.globalAlpha=1}function Be(O){const k=X(l.value);if(!k)return;const{ctx:N,w:E,h:v}=k,R=6,z=v-6,W=34,G=ce=>W+ce/Ha*(E-W-J.right),re=ce=>z-ce/180*(z-R);N.fillStyle=O.ink,N.font="11px sans-serif",N.textAlign="right",N.globalAlpha=.6;for(const ce of[0,90,180])N.fillText(`${ce}°`,W-6,re(ce)+4);N.globalAlpha=1,N.strokeStyle=O.golden,N.setLineDash([3,3]),N.beginPath(),N.moveTo(W,re(kr)),N.lineTo(E-J.right,re(kr)),N.stroke(),N.setLineDash([]);const se=(ce,xe,oe,he)=>{N.strokeStyle=xe,N.globalAlpha=oe,N.lineWidth=he,N.beginPath(),m.forEach((Ve,Pe)=>Pe?N.lineTo(G(Pe),re(Ve[ce])):N.moveTo(G(Pe),re(Ve[ce]))),N.stroke(),N.globalAlpha=1};se("mean",O.ink,.35,1.5),se("best",O.seed,1,2)}const Oe=[100,10,1,.1,.01,.001];function Xe(O){const k=X(c.value);if(!k)return;const{ctx:N,w:E,h:v}=k,R=6,z=v-6,W=34,G=Math.log10(Oe[0]),re=Math.log10(Oe[Oe.length-1]),se=oe=>W+oe/Ha*(E-W-J.right),ce=oe=>{const he=Math.log10(Math.min(Oe[0],Math.max(Oe[Oe.length-1],oe)));return R+(G-he)/(G-re)*(z-R)};N.font="11px sans-serif",N.textAlign="right",Oe.forEach((oe,he)=>{N.fillStyle=O.ink,N.globalAlpha=.1,N.fillRect(W,Math.round(ce(oe)),E-W-J.right,1),he%2===0&&(N.globalAlpha=.6,N.fillText(`${oe}°`,W-6,ce(oe)+4))}),N.globalAlpha=1;const xe=(oe,he,Ve,Pe,Ee)=>{N.strokeStyle=he,N.globalAlpha=Ve,N.lineWidth=Pe,N.setLineDash(Ee),N.beginPath(),m.forEach((ke,De)=>De?N.lineTo(se(De),ce(oe(ke))):N.moveTo(se(De),ce(oe(ke)))),N.stroke(),N.setLineDash([]),N.globalAlpha=1};xe(oe=>oe.mutation,O.ink,.4,1.5,[3,3]),xe(oe=>Math.abs(oe.best-kr),O.seed,1,2,[])}function Ke(){const O=te();Ie(O),Ze(O),Se(O),Be(O),Xe(O)}let F=null,P=0;function D(O){F=requestAnimationFrame(D);let k=!1;if(!Z&&V&&V.seeds!==g.value.seeds&&ie(g.value.seeds),$(WR)){const N=te();Se(N)}f.value&&!y.value&&O-P>=1e3/e[d.value].rate&&(P=O,I(),k=!0,y.value&&(f.value=!1)),k&&Ke()}let Y=null;$i(()=>{C(),ie(g.value.seeds,!0),Ke(),Y=new ResizeObserver(()=>Ke()),[s,o,a,l,c].forEach(O=>O.value&&Y.observe(O.value)),F=requestAnimationFrame(D)}),_i($t,()=>Ef(Ke)),Tr(()=>{F!=null&&cancelAnimationFrame(F),Y?.disconnect()});const K=(O,k=3)=>O.toFixed(k);return(O,k)=>(ye(),Te("div",vR,[xt(co,{progress:i.value,page:"projects"},null,8,["progress"]),L("div",{class:"top-padding w-full h-full flex justify-start items-start pb-24 flex-col overflow-scroll absolute inset-0 z-[5] main fade-under-header",ref_key:"mainContent",ref:r,onScroll:T},[xR,yR,L("div",SR,[L("div",MR,[L("button",{class:"btn",onClick:U},Ne(y.value?"Run again":f.value?"Pause":"Play"),1),L("button",{class:"btn",disabled:y.value,onClick:S},"Step",8,bR),L("button",{class:"btn",disabled:y.value,onClick:b},"Skip to end",8,ER),L("button",{class:"btn",onClick:M},"Restart"),L("button",{class:"btn",onClick:w},"New run"),L("div",TR,[(ye(),Te(ot,null,cn(e,(N,E)=>L("button",{key:N.label,class:mt(["btn",{active:E===d.value}]),"aria-pressed":E===d.value,onClick:v=>d.value=E},Ne(N.label),11,wR)),64))])]),L("div",AR,[L("label",CR,[dt(" Seeds in a full-grown head "),ol(L("input",{"onUpdate:modelValue":k[0]||(k[0]=N=>h.value=N),type:"range",min:"30",max:"400",step:"10"},null,512),[[Bm,h.value,void 0,{number:!0}]]),L("span",RR,Ne(h.value),1)]),L("label",PR,[ol(L("input",{"onUpdate:modelValue":k[1]||(k[1]=N=>_.value=N),type:"checkbox"},null,512),[[zm,_.value]]),dt(" Start with small heads (30 seeds) and grow them ")])]),L("div",LR,[L("figure",null,[L("canvas",{ref_key:"headCanvas",ref:s,class:"w-full aspect-square",role:"img","aria-label":`Best flower head: ${K(p.value.theta)} degrees between seeds`},null,8,IR),L("figcaption",DR,[L("div",UR,[dt(" Best: "),L("span",NR,Ne(K(p.value.theta))+"°",1)]),dt(" Seeds pack "+Ne(Math.round(p.value.fitness*100))+"% as far apart as a perfect honeycomb · "+Ne(g.value.seeds)+" seeds · generation "+Ne(g.value.generation)+" of "+Ne(Ha)+" ",1),FR])]),L("div",OR,[L("figure",null,[L("canvas",{ref_key:"gridCanvas",ref:o,class:"w-full aspect-[2/1]",role:"img","aria-label":"Every plant in the population"},null,512),L("figcaption",kR," The population, fittest first. Mutation: ±"+Ne(K(g.value.mutation,2))+"° ",1)]),L("figure",null,[L("canvas",{ref_key:"historyCanvas",ref:l,class:"w-full h-28",role:"img","aria-label":"Best and average angle by generation"},null,512),L("figcaption",BR," Best angle (green) and average angle (faint) by generation. Dashed: the golden angle, "+Ne(K(je(kr)))+"°. ",1),L("canvas",{ref_key:"zoomCanvas",ref:c,class:"w-full h-24 mt-3",role:"img","aria-label":`Best plant's distance from the golden angle: ${K(Math.abs(p.value.theta-je(kr)))} degrees`},null,8,zR),L("figcaption",VR," Zoomed in: how far the best plant is from the golden angle (green, log scale), and the mutation size (dashed). Now "+Ne(K(Math.abs(p.value.theta-je(kr))))+"° away. ",1)])])]),L("figure",HR,[L("canvas",{ref_key:"landscapeCanvas",ref:a,class:"w-full h-44",role:"img","aria-label":"How well seeds pack at every angle from 0 to 180 degrees, with the population marked"},null,512),L("figcaption",GR," The landscape: how well "+Ne(g.value.seeds)+" seeds pack at every angle from 0° to 180°. The GA never sees this curve, only the scores of its own plants (the dots). ",1)])])],544)]))}}),Pp=Mi(XR,[["__scopeId","data-v-c2e369eb"]]),vo="http://www.w3.org/2000/svg",CP=(n,e)=>{const t=document.createElementNS(vo,"svg");for(let i=0;i<7;i++)for(let r=0;r<4;r++){const s=document.createElementNS(vo,"circle");s.setAttribute("cx",(n+r*(n*2)).toString()),s.setAttribute("cy",(n+i*(n*2)).toString()),s.setAttribute("r",e.toString()),s.setAttribute("fill","white");const o=document.createElementNS(vo,"mask");o.setAttribute("id",`moon-mask-${r}-${i}`),o.appendChild(s),t.appendChild(o);const a=document.createElementNS(vo,"circle"),l=i*4+r;let c=!1;l>=7&&l<=20&&(c=!0),a.setAttribute("cx",(n+r*(n*2)).toString()),a.setAttribute("cy",(n+i*(n*2)).toString()),a.setAttribute("r",e.toString()),a.setAttribute("fill",c?"white":"black"),a.setAttribute("stroke","white"),a.setAttribute("stroke-width","2"),t.appendChild(a);const u=l/28,f=Math.tan(u*2*Math.PI);let d=n*f,h=Math.sqrt(d*d+n*n);d>99999&&(d=-99999,h=99999);const _=document.createElementNS(vo,"circle");_.setAttribute("cx",(n+r*(n*2)+d).toString()),_.setAttribute("cy",(n+i*(n*2)).toString()),_.setAttribute("r",h.toString()),_.setAttribute("fill",c?"black":"white"),_.setAttribute("mask",`url(#moon-mask-${r}-${i})`),t.appendChild(_)}return t},RP=n=>{const e=n.getContext("2d"),t=n.width,i=n.height,r=-2*Math.PI,s=2*Math.PI,o=-5,a=5;function l(d){return(d-r)/(s-r)*t}function c(d){return i-(d-o)/(a-o)*i}e.fillStyle="#fafafa",e.fillRect(0,0,t,i),e.strokeStyle="#ddd",e.lineWidth=1;for(let d=Math.ceil(r);d<=s;d++){const h=l(d);e.beginPath(),e.moveTo(h,0),e.lineTo(h,i),e.stroke()}for(let d=Math.ceil(o);d<=a;d++){const h=c(d);e.beginPath(),e.moveTo(0,h),e.lineTo(t,h),e.stroke()}e.strokeStyle="#333",e.lineWidth=2,e.beginPath(),e.moveTo(0,c(0)),e.lineTo(t,c(0)),e.stroke(),e.beginPath(),e.moveTo(l(0),0),e.lineTo(l(0),i),e.stroke(),e.strokeStyle="#2563eb",e.lineWidth=2.5,e.beginPath();let u=!1;const f=.005;for(let d=r;d<=s;d+=f){const h=Math.tan(d);if(!Number.isFinite(h)||Math.abs(h)>a){u=!1;continue}const _=l(d),g=c(h);u?e.lineTo(_,g):(e.moveTo(_,g),u=!0)}e.stroke()},$R=(n,e)=>{const t=(n%1+1)%1,i=t>=.25&&t<.75,r=e*500,s=Math.max(-r,Math.min(r,e*Math.tan(2*Math.PI*t)));return{invert:i,offset:s,radius:Math.hypot(s,e)}},qR=["cx","cy","r"],YR=["cx","cy","r","fill"],KR=["clip-path"],jR=["cx","cy","r","fill"],ZR=["cx","cy","r","fill"],JR=["cx","cy","r","stroke","stroke-width"],QR={key:0},eP=["cx","cy","r","stroke","stroke-width"],tP=["x1","y1","x2","y2","stroke","stroke-width"],nP=["cx","cy","r","fill"],iP=["cx","cy","r","fill"],rP=["cx","cy","r","fill"],Lp=on({__name:"MoonDisk",props:{t:{},r:{},x:{default:0},y:{default:0},construction:{type:Boolean,default:!1},lit:{default:"#f4f1e8"},dark:{default:"#24242c"},accent:{default:"#fbbf24"}},setup(n){const e=n,t=`moon-clip-${Math.random().toString(36).slice(2)}`,i=Kt(()=>$R(e.t,e.r));return(r,s)=>(ye(),Te("g",null,[L("defs",null,[L("clipPath",{id:t},[L("circle",{cx:r.x,cy:r.y,r:r.r},null,8,qR)])]),L("circle",{cx:r.x,cy:r.y,r:r.r,fill:r.dark},null,8,YR),L("g",{"clip-path":`url(#${t})`},[i.value.invert?(ye(),Te("circle",{key:0,cx:r.x,cy:r.y,r:r.r,fill:r.lit},null,8,jR)):en("",!0),L("circle",{cx:r.x+i.value.offset,cy:r.y,r:i.value.radius,fill:i.value.invert?r.dark:r.lit},null,8,ZR)],8,KR),L("circle",{cx:r.x,cy:r.y,r:r.r,fill:"none",stroke:r.lit,"stroke-width":r.r*.03,"stroke-opacity":"0.6"},null,8,JR),r.construction?(ye(),Te("g",QR,[L("circle",{cx:r.x+i.value.offset,cy:r.y,r:i.value.radius,fill:"none",stroke:r.accent,"stroke-width":r.r*.025},null,8,eP),L("line",{x1:r.x,y1:r.y,x2:r.x+i.value.offset,y2:r.y,stroke:r.accent,"stroke-width":r.r*.02,"stroke-dasharray":"6 6","stroke-opacity":"0.7"},null,8,tP),L("circle",{cx:r.x+i.value.offset,cy:r.y,r:r.r*.05,fill:r.accent},null,8,nP),L("circle",{cx:r.x,cy:r.y-r.r,r:r.r*.04,fill:r.accent},null,8,iP),L("circle",{cx:r.x,cy:r.y+r.r,r:r.r*.04,fill:r.accent},null,8,rP)])):en("",!0)]))}}),ov=n=>(Gi("data-v-d460d6b6"),n=n(),Wi(),n),sP={class:"w-full h-full relative"},oP=ov(()=>L("div",{class:"text-4xl uppercase font-bold mb-2"},"Lunar Phases",-1)),aP=ov(()=>L("p",{class:"max-w-2xl mb-6 opacity-80"},[dt(" Every phase of the moon is one circle cutting another. The second circle always meets the moon at its top and bottom, and its center slides out along the tangent function: off to infinity at the half moons, and back in from the other side. "),L("a",{href:"#/blog/moon"},"Read how it works →")],-1)),lP={class:"w-full max-w-4xl"},cP={class:"flex flex-wrap items-center gap-x-4 gap-y-2 mb-4 text-sm"},uP={class:"flex items-center gap-2 grow"},fP={class:"tabular-nums w-24"},dP={class:"flex items-center gap-2"},hP={class:"stage"},pP=["viewBox","aria-label"],mP=["x","y","width","height"],gP={class:"days",role:"group","aria-label":"Pick a day"},_P=["aria-label","aria-pressed","onClick"],vP={viewBox:"-12 -12 24 24"},Ci=28,xP=8,xo=100,yP=on({__name:"Moon",setup(n){const e=window.matchMedia("(prefers-reduced-motion: reduce)").matches,t=Fe(0),i=Fe(null);function r(g){const m=i.value?.getBoundingClientRect().height??1;t.value=g.target.scrollTop/m}const s=Fe(e?10:0),o=Fe(!e),a=Fe(!0),l=Kt(()=>s.value/Ci),c=Kt(()=>Math.round(s.value)%Ci),u={x:-3.2*xo,y:-1.8*xo,w:6.4*xo,h:3.6*xo};let f=0,d=0;function h(g){o.value&&d&&(s.value=(s.value+(g-d)/1e3*(Ci/xP))%Ci),d=g,f=requestAnimationFrame(h)}$i(()=>f=requestAnimationFrame(h)),Tr(()=>cancelAnimationFrame(f));function _(g){o.value=!1,s.value=g}return(g,m)=>(ye(),Te("div",sP,[xt(co,{progress:t.value,page:"projects"},null,8,["progress"]),L("div",{class:"top-padding w-full h-full flex justify-start items-start pb-24 flex-col overflow-scroll absolute inset-0 z-[5] main fade-under-header",ref_key:"mainContent",ref:i,onScroll:r},[oP,aP,L("div",lP,[L("div",cP,[L("button",{class:"btn",onClick:m[0]||(m[0]=p=>o.value=!o.value)},Ne(o.value?"Pause":"Play"),1),L("label",uP,[dt(" Day "),ol(L("input",{"onUpdate:modelValue":m[1]||(m[1]=p=>s.value=p),class:"grow",type:"range",min:"0",max:Ci,step:"0.01","aria-label":"Day of the cycle",onInput:m[2]||(m[2]=p=>o.value=!1)},null,544),[[Bm,s.value,void 0,{number:!0}]]),L("span",fP,Ne(s.value.toFixed(1))+" of "+Ne(Ci),1)]),L("label",dP,[ol(L("input",{"onUpdate:modelValue":m[3]||(m[3]=p=>a.value=p),type:"checkbox"},null,512),[[zm,a.value]]),dt(" Show the sliding circle ")])]),L("figure",hP,[(ye(),Te("svg",{viewBox:`${u.x} ${u.y} ${u.w} ${u.h}`,xmlns:"http://www.w3.org/2000/svg",role:"img","aria-label":`The moon on day ${s.value.toFixed(1)} of ${Ci}`},[L("rect",{x:u.x,y:u.y,width:u.w,height:u.h,fill:"#0b0b10"},null,8,mP),xt(Lp,{t:l.value,r:xo,construction:a.value},null,8,["t","construction"])],8,pP))]),L("div",gP,[(ye(),Te(ot,null,cn(Ci,p=>L("button",{key:p,type:"button",class:mt(["day",{active:p-1===c.value}]),"aria-label":`Day ${p-1}`,"aria-pressed":p-1===c.value,onClick:y=>_(p-1)},[(ye(),Te("svg",vP,[xt(Lp,{t:(p-1)/Ci,r:10},null,8,["t"])]))],10,_P)),64))])])],544)]))}}),Ip=Mi(yP,[["__scopeId","data-v-d460d6b6"]]),SP={class:"w-full h-full relative"},MP=on({__name:"App",setup(n){const e=["start","stars","mountains","forests","villages","tidepools","depths"],t={"/":Gc,"/resume":Tp,"/blog":Wc,"/projects":wp,"/villages":Ap,"/phyllotaxis":Pp,"/moon":Ip},i=Kt(()=>{const o=t[Fo.value.slice(1)||"/"];return o||(Fo.value.startsWith("#/blog/")?Wc:e.some(a=>Fo.value.includes(a))?Gc:CC)}),r=[Tp,Wc,wp,Ap,Pp,Ip],s=Kt(()=>r.includes(i.value)?"theme":i.value===Gc?"reroll":null);return O0(()=>{const o=r.includes(i.value)?$t.value.mode:"dark";document.documentElement.dataset.mode=o}),(o,a)=>(ye(),Te("div",SP,[(ye(),Ys(pm(i.value))),xt(Kw,{"bg-action":s.value},null,8,["bg-action"])]))}});let qc;const bP=()=>(qc||(qc=Ux(MP),qc.mount("#app")),Promise.resolve());bP();export{Ys as A,pm as B,Tr as C,_i as D,Ef as E,ot as F,Xa as G,f2 as H,AP as I,wP as J,TP as K,EP as T,Mi as _,RP as a,ye as b,Te as c,on as d,L as e,dt as f,xt as g,Fm as h,cn as i,lr as j,Ul as k,Kt as l,CP as m,mt as n,$i as o,en as p,j0 as q,Fe as r,wf as s,Ne as t,je as u,Gi as v,cm as w,Wi as x,ol as y,Bm as z};
