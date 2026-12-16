(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/**
* @vue/shared v3.4.34
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**//*! #__NO_SIDE_EFFECTS__ */function Yu(n,e){const t=new Set(n.split(","));return i=>t.has(i)}const ht={},Ts=[],Ln=()=>{},B_=()=>!1,hl=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&(n.charCodeAt(2)>122||n.charCodeAt(2)<97),ju=n=>n.startsWith("onUpdate:"),jt=Object.assign,Ku=(n,e)=>{const t=n.indexOf(e);t>-1&&n.splice(t,1)},z_=Object.prototype.hasOwnProperty,tt=(n,e)=>z_.call(n,e),Fe=Array.isArray,As=n=>No(n)==="[object Map]",pl=n=>No(n)==="[object Set]",Jf=n=>No(n)==="[object Date]",He=n=>typeof n=="function",Rt=n=>typeof n=="string",fi=n=>typeof n=="symbol",dt=n=>n!==null&&typeof n=="object",dp=n=>(dt(n)||He(n))&&He(n.then)&&He(n.catch),hp=Object.prototype.toString,No=n=>hp.call(n),V_=n=>No(n).slice(8,-1),pp=n=>No(n)==="[object Object]",Zu=n=>Rt(n)&&n!=="NaN"&&n[0]!=="-"&&""+parseInt(n,10)===n,fo=Yu(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),ml=n=>{const e=Object.create(null);return t=>e[t]||(e[t]=n(t))},H_=/-(\w)/g,qn=ml(n=>n.replace(H_,(e,t)=>t?t.toUpperCase():"")),G_=/\B([A-Z])/g,Zr=ml(n=>n.replace(G_,"-$1").toLowerCase()),gl=ml(n=>n.charAt(0).toUpperCase()+n.slice(1)),zl=ml(n=>n?`on${gl(n)}`:""),sr=(n,e)=>!Object.is(n,e),Ra=(n,...e)=>{for(let t=0;t<n.length;t++)n[t](...e)},mp=(n,e,t,i=!1)=>{Object.defineProperty(n,e,{configurable:!0,enumerable:!1,writable:i,value:t})},Uc=n=>{const e=parseFloat(n);return isNaN(e)?n:e};let Qf;const gp=()=>Qf||(Qf=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function Oo(n){if(Fe(n)){const e={};for(let t=0;t<n.length;t++){const i=n[t],r=Rt(i)?q_(i):Oo(i);if(r)for(const s in r)e[s]=r[s]}return e}else if(Rt(n)||dt(n))return n}const W_=/;(?![^(]*\))/g,X_=/:([^]+)/,$_=/\/\*[^]*?\*\//g;function q_(n){const e={};return n.replace($_,"").split(W_).forEach(t=>{if(t){const i=t.split(X_);i.length>1&&(e[i[0].trim()]=i[1].trim())}}),e}function Mn(n){let e="";if(Rt(n))e=n;else if(Fe(n))for(let t=0;t<n.length;t++){const i=Mn(n[t]);i&&(e+=i+" ")}else if(dt(n))for(const t in n)n[t]&&(e+=t+" ");return e.trim()}const Y_="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",j_=Yu(Y_);function _p(n){return!!n||n===""}function K_(n,e){if(n.length!==e.length)return!1;let t=!0;for(let i=0;t&&i<n.length;i++)t=_l(n[i],e[i]);return t}function _l(n,e){if(n===e)return!0;let t=Jf(n),i=Jf(e);if(t||i)return t&&i?n.getTime()===e.getTime():!1;if(t=fi(n),i=fi(e),t||i)return n===e;if(t=Fe(n),i=Fe(e),t||i)return t&&i?K_(n,e):!1;if(t=dt(n),i=dt(e),t||i){if(!t||!i)return!1;const r=Object.keys(n).length,s=Object.keys(e).length;if(r!==s)return!1;for(const o in n){const a=n.hasOwnProperty(o),l=e.hasOwnProperty(o);if(a&&!l||!a&&l||!_l(n[o],e[o]))return!1}}return String(n)===String(e)}function vp(n,e){return n.findIndex(t=>_l(t,e))}const xp=n=>!!(n&&n.__v_isRef===!0),Ze=n=>Rt(n)?n:n==null?"":Fe(n)||dt(n)&&(n.toString===hp||!He(n.toString))?xp(n)?Ze(n.value):JSON.stringify(n,yp,2):String(n),yp=(n,e)=>xp(e)?yp(n,e.value):As(e)?{[`Map(${e.size})`]:[...e.entries()].reduce((t,[i,r],s)=>(t[Vl(i,s)+" =>"]=r,t),{})}:pl(e)?{[`Set(${e.size})`]:[...e.values()].map(t=>Vl(t))}:fi(e)?Vl(e):dt(e)&&!Fe(e)&&!pp(e)?String(e):e,Vl=(n,e="")=>{var t;return fi(n)?`Symbol(${(t=n.description)!=null?t:e})`:n};/**
* @vue/reactivity v3.4.34
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Gn;class Z_{constructor(e=!1){this.detached=e,this._active=!0,this.effects=[],this.cleanups=[],this.parent=Gn,!e&&Gn&&(this.index=(Gn.scopes||(Gn.scopes=[])).push(this)-1)}get active(){return this._active}run(e){if(this._active){const t=Gn;try{return Gn=this,e()}finally{Gn=t}}}on(){Gn=this}off(){Gn=this.parent}stop(e){if(this._active){let t,i;for(t=0,i=this.effects.length;t<i;t++)this.effects[t].stop();for(t=0,i=this.cleanups.length;t<i;t++)this.cleanups[t]();if(this.scopes)for(t=0,i=this.scopes.length;t<i;t++)this.scopes[t].stop(!0);if(!this.detached&&this.parent&&!e){const r=this.parent.scopes.pop();r&&r!==this&&(this.parent.scopes[this.index]=r,r.index=this.index)}this.parent=void 0,this._active=!1}}}function J_(n,e=Gn){e&&e.active&&e.effects.push(n)}function Q_(){return Gn}let Br;class Ju{constructor(e,t,i,r){this.fn=e,this.trigger=t,this.scheduler=i,this.active=!0,this.deps=[],this._dirtyLevel=4,this._trackId=0,this._runnings=0,this._shouldSchedule=!1,this._depsLength=0,J_(this,r)}get dirty(){if(this._dirtyLevel===2||this._dirtyLevel===3){this._dirtyLevel=1,fr();for(let e=0;e<this._depsLength;e++){const t=this.deps[e];if(t.computed&&(ev(t.computed),this._dirtyLevel>=4))break}this._dirtyLevel===1&&(this._dirtyLevel=0),dr()}return this._dirtyLevel>=4}set dirty(e){this._dirtyLevel=e?4:0}run(){if(this._dirtyLevel=0,!this.active)return this.fn();let e=Ji,t=Br;try{return Ji=!0,Br=this,this._runnings++,ed(this),this.fn()}finally{td(this),this._runnings--,Br=t,Ji=e}}stop(){this.active&&(ed(this),td(this),this.onStop&&this.onStop(),this.active=!1)}}function ev(n){return n.value}function ed(n){n._trackId++,n._depsLength=0}function td(n){if(n.deps.length>n._depsLength){for(let e=n._depsLength;e<n.deps.length;e++)Sp(n.deps[e],n);n.deps.length=n._depsLength}}function Sp(n,e){const t=n.get(e);t!==void 0&&e._trackId!==t&&(n.delete(e),n.size===0&&n.cleanup())}let Ji=!0,Fc=0;const Mp=[];function fr(){Mp.push(Ji),Ji=!1}function dr(){const n=Mp.pop();Ji=n===void 0?!0:n}function Qu(){Fc++}function ef(){for(Fc--;!Fc&&Nc.length;)Nc.shift()()}function bp(n,e,t){if(e.get(n)!==n._trackId){e.set(n,n._trackId);const i=n.deps[n._depsLength];i!==e?(i&&Sp(i,n),n.deps[n._depsLength++]=e):n._depsLength++}}const Nc=[];function Ep(n,e,t){Qu();for(const i of n.keys()){let r;i._dirtyLevel<e&&(r??(r=n.get(i)===i._trackId))&&(i._shouldSchedule||(i._shouldSchedule=i._dirtyLevel===0),i._dirtyLevel=e),i._shouldSchedule&&(r??(r=n.get(i)===i._trackId))&&(i.trigger(),(!i._runnings||i.allowRecurse)&&i._dirtyLevel!==2&&(i._shouldSchedule=!1,i.scheduler&&Nc.push(i.scheduler)))}ef()}const wp=(n,e)=>{const t=new Map;return t.cleanup=n,t.computed=e,t},Oc=new WeakMap,zr=Symbol(""),kc=Symbol("");function dn(n,e,t){if(Ji&&Br){let i=Oc.get(n);i||Oc.set(n,i=new Map);let r=i.get(t);r||i.set(t,r=wp(()=>i.delete(t))),bp(Br,r)}}function Ti(n,e,t,i,r,s){const o=Oc.get(n);if(!o)return;let a=[];if(e==="clear")a=[...o.values()];else if(t==="length"&&Fe(n)){const l=Number(i);o.forEach((c,u)=>{(u==="length"||!fi(u)&&u>=l)&&a.push(c)})}else switch(t!==void 0&&a.push(o.get(t)),e){case"add":Fe(n)?Zu(t)&&a.push(o.get("length")):(a.push(o.get(zr)),As(n)&&a.push(o.get(kc)));break;case"delete":Fe(n)||(a.push(o.get(zr)),As(n)&&a.push(o.get(kc)));break;case"set":As(n)&&a.push(o.get(zr));break}Qu();for(const l of a)l&&Ep(l,4);ef()}const tv=Yu("__proto__,__v_isRef,__isVue"),Tp=new Set(Object.getOwnPropertyNames(Symbol).filter(n=>n!=="arguments"&&n!=="caller").map(n=>Symbol[n]).filter(fi)),nd=nv();function nv(){const n={};return["includes","indexOf","lastIndexOf"].forEach(e=>{n[e]=function(...t){const i=at(this);for(let s=0,o=this.length;s<o;s++)dn(i,"get",s+"");const r=i[e](...t);return r===-1||r===!1?i[e](...t.map(at)):r}}),["push","pop","shift","unshift","splice"].forEach(e=>{n[e]=function(...t){fr(),Qu();const i=at(this)[e].apply(this,t);return ef(),dr(),i}}),n}function iv(n){fi(n)||(n=String(n));const e=at(this);return dn(e,"has",n),e.hasOwnProperty(n)}class Ap{constructor(e=!1,t=!1){this._isReadonly=e,this._isShallow=t}get(e,t,i){const r=this._isReadonly,s=this._isShallow;if(t==="__v_isReactive")return!r;if(t==="__v_isReadonly")return r;if(t==="__v_isShallow")return s;if(t==="__v_raw")return i===(r?s?gv:Lp:s?Pp:Rp).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(i)?e:void 0;const o=Fe(e);if(!r){if(o&&tt(nd,t))return Reflect.get(nd,t,i);if(t==="hasOwnProperty")return iv}const a=Reflect.get(e,t,i);return(fi(t)?Tp.has(t):tv(t))||(r||dn(e,"get",t),s)?a:hn(a)?o&&Zu(t)?a:a.value:dt(a)?r?Ip(a):xl(a):a}}class Cp extends Ap{constructor(e=!1){super(!1,e)}set(e,t,i,r){let s=e[t];if(!this._isShallow){const l=qr(s);if(!Ns(i)&&!qr(i)&&(s=at(s),i=at(i)),!Fe(e)&&hn(s)&&!hn(i))return l?!1:(s.value=i,!0)}const o=Fe(e)&&Zu(t)?Number(t)<e.length:tt(e,t),a=Reflect.set(e,t,i,r);return e===at(r)&&(o?sr(i,s)&&Ti(e,"set",t,i):Ti(e,"add",t,i)),a}deleteProperty(e,t){const i=tt(e,t);e[t];const r=Reflect.deleteProperty(e,t);return r&&i&&Ti(e,"delete",t,void 0),r}has(e,t){const i=Reflect.has(e,t);return(!fi(t)||!Tp.has(t))&&dn(e,"has",t),i}ownKeys(e){return dn(e,"iterate",Fe(e)?"length":zr),Reflect.ownKeys(e)}}class rv extends Ap{constructor(e=!1){super(!0,e)}set(e,t){return!0}deleteProperty(e,t){return!0}}const sv=new Cp,ov=new rv,av=new Cp(!0);const tf=n=>n,vl=n=>Reflect.getPrototypeOf(n);function Ko(n,e,t=!1,i=!1){n=n.__v_raw;const r=at(n),s=at(e);t||(sr(e,s)&&dn(r,"get",e),dn(r,"get",s));const{has:o}=vl(r),a=i?tf:t?sf:Mo;if(o.call(r,e))return a(n.get(e));if(o.call(r,s))return a(n.get(s));n!==r&&n.get(e)}function Zo(n,e=!1){const t=this.__v_raw,i=at(t),r=at(n);return e||(sr(n,r)&&dn(i,"has",n),dn(i,"has",r)),n===r?t.has(n):t.has(n)||t.has(r)}function Jo(n,e=!1){return n=n.__v_raw,!e&&dn(at(n),"iterate",zr),Reflect.get(n,"size",n)}function id(n,e=!1){!e&&!Ns(n)&&!qr(n)&&(n=at(n));const t=at(this);return vl(t).has.call(t,n)||(t.add(n),Ti(t,"add",n,n)),this}function rd(n,e,t=!1){!t&&!Ns(e)&&!qr(e)&&(e=at(e));const i=at(this),{has:r,get:s}=vl(i);let o=r.call(i,n);o||(n=at(n),o=r.call(i,n));const a=s.call(i,n);return i.set(n,e),o?sr(e,a)&&Ti(i,"set",n,e):Ti(i,"add",n,e),this}function sd(n){const e=at(this),{has:t,get:i}=vl(e);let r=t.call(e,n);r||(n=at(n),r=t.call(e,n)),i&&i.call(e,n);const s=e.delete(n);return r&&Ti(e,"delete",n,void 0),s}function od(){const n=at(this),e=n.size!==0,t=n.clear();return e&&Ti(n,"clear",void 0,void 0),t}function Qo(n,e){return function(i,r){const s=this,o=s.__v_raw,a=at(o),l=e?tf:n?sf:Mo;return!n&&dn(a,"iterate",zr),o.forEach((c,u)=>i.call(r,l(c),l(u),s))}}function ea(n,e,t){return function(...i){const r=this.__v_raw,s=at(r),o=As(s),a=n==="entries"||n===Symbol.iterator&&o,l=n==="keys"&&o,c=r[n](...i),u=t?tf:e?sf:Mo;return!e&&dn(s,"iterate",l?kc:zr),{next(){const{value:f,done:d}=c.next();return d?{value:f,done:d}:{value:a?[u(f[0]),u(f[1])]:u(f),done:d}},[Symbol.iterator](){return this}}}}function ki(n){return function(...e){return n==="delete"?!1:n==="clear"?void 0:this}}function lv(){const n={get(s){return Ko(this,s)},get size(){return Jo(this)},has:Zo,add:id,set:rd,delete:sd,clear:od,forEach:Qo(!1,!1)},e={get(s){return Ko(this,s,!1,!0)},get size(){return Jo(this)},has:Zo,add(s){return id.call(this,s,!0)},set(s,o){return rd.call(this,s,o,!0)},delete:sd,clear:od,forEach:Qo(!1,!0)},t={get(s){return Ko(this,s,!0)},get size(){return Jo(this,!0)},has(s){return Zo.call(this,s,!0)},add:ki("add"),set:ki("set"),delete:ki("delete"),clear:ki("clear"),forEach:Qo(!0,!1)},i={get(s){return Ko(this,s,!0,!0)},get size(){return Jo(this,!0)},has(s){return Zo.call(this,s,!0)},add:ki("add"),set:ki("set"),delete:ki("delete"),clear:ki("clear"),forEach:Qo(!0,!0)};return["keys","values","entries",Symbol.iterator].forEach(s=>{n[s]=ea(s,!1,!1),t[s]=ea(s,!0,!1),e[s]=ea(s,!1,!0),i[s]=ea(s,!0,!0)}),[n,t,e,i]}const[cv,uv,fv,dv]=lv();function nf(n,e){const t=e?n?dv:fv:n?uv:cv;return(i,r,s)=>r==="__v_isReactive"?!n:r==="__v_isReadonly"?n:r==="__v_raw"?i:Reflect.get(tt(t,r)&&r in i?t:i,r,s)}const hv={get:nf(!1,!1)},pv={get:nf(!1,!0)},mv={get:nf(!0,!1)};const Rp=new WeakMap,Pp=new WeakMap,Lp=new WeakMap,gv=new WeakMap;function _v(n){switch(n){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function vv(n){return n.__v_skip||!Object.isExtensible(n)?0:_v(V_(n))}function xl(n){return qr(n)?n:rf(n,!1,sv,hv,Rp)}function xv(n){return rf(n,!1,av,pv,Pp)}function Ip(n){return rf(n,!0,ov,mv,Lp)}function rf(n,e,t,i,r){if(!dt(n)||n.__v_raw&&!(e&&n.__v_isReactive))return n;const s=r.get(n);if(s)return s;const o=vv(n);if(o===0)return n;const a=new Proxy(n,o===2?i:t);return r.set(n,a),a}function ho(n){return qr(n)?ho(n.__v_raw):!!(n&&n.__v_isReactive)}function qr(n){return!!(n&&n.__v_isReadonly)}function Ns(n){return!!(n&&n.__v_isShallow)}function Dp(n){return n?!!n.__v_raw:!1}function at(n){const e=n&&n.__v_raw;return e?at(e):n}function yv(n){return Object.isExtensible(n)&&mp(n,"__v_skip",!0),n}const Mo=n=>dt(n)?xl(n):n,sf=n=>dt(n)?Ip(n):n;class Up{constructor(e,t,i,r){this.getter=e,this._setter=t,this.dep=void 0,this.__v_isRef=!0,this.__v_isReadonly=!1,this.effect=new Ju(()=>e(this._value),()=>Pa(this,this.effect._dirtyLevel===2?2:3)),this.effect.computed=this,this.effect.active=this._cacheable=!r,this.__v_isReadonly=i}get value(){const e=at(this);return(!e._cacheable||e.effect.dirty)&&sr(e._value,e._value=e.effect.run())&&Pa(e,4),Fp(e),e.effect._dirtyLevel>=2&&Pa(e,2),e._value}set value(e){this._setter(e)}get _dirty(){return this.effect.dirty}set _dirty(e){this.effect.dirty=e}}function Sv(n,e,t=!1){let i,r;const s=He(n);return s?(i=n,r=Ln):(i=n.get,r=n.set),new Up(i,r,s||!r,t)}function Fp(n){var e;Ji&&Br&&(n=at(n),bp(Br,(e=n.dep)!=null?e:n.dep=wp(()=>n.dep=void 0,n instanceof Up?n:void 0)))}function Pa(n,e=4,t,i){n=at(n);const r=n.dep;r&&Ep(r,e)}function hn(n){return!!(n&&n.__v_isRef===!0)}function Ye(n){return Np(n,!1)}function Mv(n){return Np(n,!0)}function Np(n,e){return hn(n)?n:new bv(n,e)}class bv{constructor(e,t){this.__v_isShallow=t,this.dep=void 0,this.__v_isRef=!0,this._rawValue=t?e:at(e),this._value=t?e:Mo(e)}get value(){return Fp(this),this._value}set value(e){const t=this.__v_isShallow||Ns(e)||qr(e);e=t?e:at(e),sr(e,this._rawValue)&&(this._rawValue,this._rawValue=e,this._value=t?e:Mo(e),Pa(this,4))}}function Ke(n){return hn(n)?n.value:n}const Ev={get:(n,e,t)=>Ke(Reflect.get(n,e,t)),set:(n,e,t,i)=>{const r=n[e];return hn(r)&&!hn(t)?(r.value=t,!0):Reflect.set(n,e,t,i)}};function Op(n){return ho(n)?n:new Proxy(n,Ev)}/**
* @vue/runtime-core v3.4.34
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Qi(n,e,t,i){try{return i?n(...i):n()}catch(r){yl(r,e,t)}}function $n(n,e,t,i){if(He(n)){const r=Qi(n,e,t,i);return r&&dp(r)&&r.catch(s=>{yl(s,e,t)}),r}if(Fe(n)){const r=[];for(let s=0;s<n.length;s++)r.push($n(n[s],e,t,i));return r}}function yl(n,e,t,i=!0){const r=e?e.vnode:null;if(e){let s=e.parent;const o=e.proxy,a=`https://vuejs.org/error-reference/#runtime-${t}`;for(;s;){const c=s.ec;if(c){for(let u=0;u<c.length;u++)if(c[u](n,o,a)===!1)return}s=s.parent}const l=e.appContext.config.errorHandler;if(l){fr(),Qi(l,null,10,[n,o,a]),dr();return}}wv(n,t,r,i)}function wv(n,e,t,i=!0){console.error(n)}let bo=!1,Bc=!1;const Wt=[];let ii=0;const Cs=[];let Xi=null,Ir=0;const kp=Promise.resolve();let of=null;function af(n){const e=of||kp;return n?e.then(this?n.bind(this):n):e}function Tv(n){let e=ii+1,t=Wt.length;for(;e<t;){const i=e+t>>>1,r=Wt[i],s=Eo(r);s<n||s===n&&r.pre?e=i+1:t=i}return e}function lf(n){(!Wt.length||!Wt.includes(n,bo&&n.allowRecurse?ii+1:ii))&&(n.id==null?Wt.push(n):Wt.splice(Tv(n.id),0,n),Bp())}function Bp(){!bo&&!Bc&&(Bc=!0,of=kp.then(Vp))}function Av(n){const e=Wt.indexOf(n);e>ii&&Wt.splice(e,1)}function Cv(n){Fe(n)?Cs.push(...n):(!Xi||!Xi.includes(n,n.allowRecurse?Ir+1:Ir))&&Cs.push(n),Bp()}function ad(n,e,t=bo?ii+1:0){for(;t<Wt.length;t++){const i=Wt[t];if(i&&i.pre){if(n&&i.id!==n.uid)continue;Wt.splice(t,1),t--,i()}}}function zp(n){if(Cs.length){const e=[...new Set(Cs)].sort((t,i)=>Eo(t)-Eo(i));if(Cs.length=0,Xi){Xi.push(...e);return}for(Xi=e,Ir=0;Ir<Xi.length;Ir++){const t=Xi[Ir];t.active!==!1&&t()}Xi=null,Ir=0}}const Eo=n=>n.id==null?1/0:n.id,Rv=(n,e)=>{const t=Eo(n)-Eo(e);if(t===0){if(n.pre&&!e.pre)return-1;if(e.pre&&!n.pre)return 1}return t};function Vp(n){Bc=!1,bo=!0,Wt.sort(Rv);try{for(ii=0;ii<Wt.length;ii++){const e=Wt[ii];e&&e.active!==!1&&Qi(e,e.i,e.i?15:14)}}finally{ii=0,Wt.length=0,zp(),bo=!1,of=null,(Wt.length||Cs.length)&&Vp()}}let zt=null,Sl=null;function Xa(n){const e=zt;return zt=n,Sl=n&&n.type.__scopeId||null,e}function js(n){Sl=n}function Ks(){Sl=null}function Pv(n,e=zt,t){if(!e||n._n)return n;const i=(...r)=>{i._d&&yd(-1);const s=Xa(e);let o;try{o=n(...r)}finally{Xa(s),i._d&&yd(1)}return o};return i._n=!0,i._c=!0,i._d=!0,i}function ld(n,e){if(zt===null)return n;const t=Cl(zt),i=n.dirs||(n.dirs=[]);for(let r=0;r<e.length;r++){let[s,o,a,l=ht]=e[r];s&&(He(s)&&(s={mounted:s,updated:s}),s.deep&&qi(o),i.push({dir:s,instance:t,value:o,oldValue:void 0,arg:a,modifiers:l}))}return n}function _r(n,e,t,i){const r=n.dirs,s=e&&e.dirs;for(let o=0;o<r.length;o++){const a=r[o];s&&(a.oldValue=s[o].value);let l=a.dir[i];l&&(fr(),$n(l,t,8,[n.el,a,n,e]),dr())}}function Hp(n,e){n.shapeFlag&6&&n.component?Hp(n.component.subTree,e):n.shapeFlag&128?(n.ssContent.transition=e.clone(n.ssContent),n.ssFallback.transition=e.clone(n.ssFallback)):n.transition=e}/*! #__NO_SIDE_EFFECTS__ */function On(n,e){return He(n)?jt({name:n.name},e,{setup:n}):n}const po=n=>!!n.type.__asyncLoader,Gp=n=>n.type.__isKeepAlive;function Lv(n,e){Wp(n,"a",e)}function Iv(n,e){Wp(n,"da",e)}function Wp(n,e,t=Xt){const i=n.__wdc||(n.__wdc=()=>{let r=t;for(;r;){if(r.isDeactivated)return;r=r.parent}return n()});if(Ml(e,i,t),t){let r=t.parent;for(;r&&r.parent;)Gp(r.parent.vnode)&&Dv(i,e,t,r),r=r.parent}}function Dv(n,e,t,i){const r=Ml(e,n,i,!0);Xp(()=>{Ku(i[e],r)},t)}function Ml(n,e,t=Xt,i=!1){if(t){const r=t[n]||(t[n]=[]),s=e.__weh||(e.__weh=(...o)=>{fr();const a=ko(t),l=$n(e,t,n,o);return a(),dr(),l});return i?r.unshift(s):r.push(s),s}}const Fi=n=>(e,t=Xt)=>{(!Al||n==="sp")&&Ml(n,(...i)=>e(...i),t)},Uv=Fi("bm"),Ni=Fi("m"),Fv=Fi("bu"),Nv=Fi("u"),Jr=Fi("bum"),Xp=Fi("um"),Ov=Fi("sp"),kv=Fi("rtg"),Bv=Fi("rtc");function zv(n,e=Xt){Ml("ec",n,e)}const Vv="components",$p=Symbol.for("v-ndc");function Hv(n){return Rt(n)?Gv(Vv,n,!1)||n:n||$p}function Gv(n,e,t=!0,i=!1){const r=zt||Xt;if(r){const s=r.type;{const a=U0(s,!1);if(a&&(a===e||a===qn(e)||a===gl(qn(e))))return s}const o=cd(r[n]||s[n],e)||cd(r.appContext[n],e);return!o&&i?s:o}}function cd(n,e){return n&&(n[e]||n[qn(e)]||n[gl(qn(e))])}function ri(n,e,t,i){let r;const s=t;if(Fe(n)||Rt(n)){r=new Array(n.length);for(let o=0,a=n.length;o<a;o++)r[o]=e(n[o],o,void 0,s)}else if(typeof n=="number"){r=new Array(n);for(let o=0;o<n;o++)r[o]=e(o+1,o,void 0,s)}else if(dt(n))if(n[Symbol.iterator])r=Array.from(n,(o,a)=>e(o,a,void 0,s));else{const o=Object.keys(n);r=new Array(o.length);for(let a=0,l=o.length;a<l;a++){const c=o[a];r[a]=e(n[c],c,a,s)}}else r=[];return r}function qp(n,e,t={},i,r){if(zt.isCE||zt.parent&&po(zt.parent)&&zt.parent.isCE)return Nt("slot",t,i);let s=n[e];s&&s._c&&(s._d=!1),ke();const o=s&&Yp(s(t)),a=wl(yt,{key:(t.key||o&&o.key||`_${e}`)+(!o&&i?"_fb":"")},o||[],o&&n._===1?64:-2);return a.scopeId&&(a.slotScopeIds=[a.scopeId+"-s"]),s&&s._c&&(s._d=!0),a}function Yp(n){return n.some(e=>fm(e)?!(e.type===or||e.type===yt&&!Yp(e.children)):!0)?n:null}const zc=n=>n?hm(n)?Cl(n):zc(n.parent):null,mo=jt(Object.create(null),{$:n=>n,$el:n=>n.vnode.el,$data:n=>n.data,$props:n=>n.props,$attrs:n=>n.attrs,$slots:n=>n.slots,$refs:n=>n.refs,$parent:n=>zc(n.parent),$root:n=>zc(n.root),$emit:n=>n.emit,$options:n=>cf(n),$forceUpdate:n=>n.f||(n.f=()=>{n.effect.dirty=!0,lf(n.update)}),$nextTick:n=>n.n||(n.n=af.bind(n.proxy)),$watch:n=>p0.bind(n)}),Hl=(n,e)=>n!==ht&&!n.__isScriptSetup&&tt(n,e),Wv={get({_:n},e){if(e==="__v_skip")return!0;const{ctx:t,setupState:i,data:r,props:s,accessCache:o,type:a,appContext:l}=n;let c;if(e[0]!=="$"){const p=o[e];if(p!==void 0)switch(p){case 1:return i[e];case 2:return r[e];case 4:return t[e];case 3:return s[e]}else{if(Hl(i,e))return o[e]=1,i[e];if(r!==ht&&tt(r,e))return o[e]=2,r[e];if((c=n.propsOptions[0])&&tt(c,e))return o[e]=3,s[e];if(t!==ht&&tt(t,e))return o[e]=4,t[e];Vc&&(o[e]=0)}}const u=mo[e];let f,d;if(u)return e==="$attrs"&&dn(n.attrs,"get",""),u(n);if((f=a.__cssModules)&&(f=f[e]))return f;if(t!==ht&&tt(t,e))return o[e]=4,t[e];if(d=l.config.globalProperties,tt(d,e))return d[e]},set({_:n},e,t){const{data:i,setupState:r,ctx:s}=n;return Hl(r,e)?(r[e]=t,!0):i!==ht&&tt(i,e)?(i[e]=t,!0):tt(n.props,e)||e[0]==="$"&&e.slice(1)in n?!1:(s[e]=t,!0)},has({_:{data:n,setupState:e,accessCache:t,ctx:i,appContext:r,propsOptions:s}},o){let a;return!!t[o]||n!==ht&&tt(n,o)||Hl(e,o)||(a=s[0])&&tt(a,o)||tt(i,o)||tt(mo,o)||tt(r.config.globalProperties,o)},defineProperty(n,e,t){return t.get!=null?n._.accessCache[e]=0:tt(t,"value")&&this.set(n,e,t.value,null),Reflect.defineProperty(n,e,t)}};function ud(n){return Fe(n)?n.reduce((e,t)=>(e[t]=null,e),{}):n}let Vc=!0;function Xv(n){const e=cf(n),t=n.proxy,i=n.ctx;Vc=!1,e.beforeCreate&&fd(e.beforeCreate,n,"bc");const{data:r,computed:s,methods:o,watch:a,provide:l,inject:c,created:u,beforeMount:f,mounted:d,beforeUpdate:p,updated:v,activated:g,deactivated:m,beforeDestroy:h,beforeUnmount:x,destroyed:_,unmounted:S,render:T,renderTracked:E,renderTriggered:A,errorCaptured:P,serverPrefetch:b,expose:w,inheritAttrs:I,components:Y,directives:V,filters:K}=e;if(c&&$v(c,i,null),o)for(const te in o){const B=o[te];He(B)&&(i[te]=B.bind(t))}if(r){const te=r.call(t,t);dt(te)&&(n.data=xl(te))}if(Vc=!0,s)for(const te in s){const B=s[te],fe=He(B)?B.bind(t,t):He(B.get)?B.get.bind(t,t):Ln,pe=!He(B)&&He(B.set)?B.set.bind(t):Ln,ge=Ri({get:fe,set:pe});Object.defineProperty(i,te,{enumerable:!0,configurable:!0,get:()=>ge.value,set:Se=>ge.value=Se})}if(a)for(const te in a)jp(a[te],i,t,te);if(l){const te=He(l)?l.call(t):l;Reflect.ownKeys(te).forEach(B=>{Jv(B,te[B])})}u&&fd(u,n,"c");function $(te,B){Fe(B)?B.forEach(fe=>te(fe.bind(t))):B&&te(B.bind(t))}if($(Uv,f),$(Ni,d),$(Fv,p),$(Nv,v),$(Lv,g),$(Iv,m),$(zv,P),$(Bv,E),$(kv,A),$(Jr,x),$(Xp,S),$(Ov,b),Fe(w))if(w.length){const te=n.exposed||(n.exposed={});w.forEach(B=>{Object.defineProperty(te,B,{get:()=>t[B],set:fe=>t[B]=fe})})}else n.exposed||(n.exposed={});T&&n.render===Ln&&(n.render=T),I!=null&&(n.inheritAttrs=I),Y&&(n.components=Y),V&&(n.directives=V)}function $v(n,e,t=Ln){Fe(n)&&(n=Hc(n));for(const i in n){const r=n[i];let s;dt(r)?"default"in r?s=La(r.from||i,r.default,!0):s=La(r.from||i):s=La(r),hn(s)?Object.defineProperty(e,i,{enumerable:!0,configurable:!0,get:()=>s.value,set:o=>s.value=o}):e[i]=s}}function fd(n,e,t){$n(Fe(n)?n.map(i=>i.bind(e.proxy)):n.bind(e.proxy),e,t)}function jp(n,e,t,i){const r=i.includes(".")?lm(t,i):()=>t[i];if(Rt(n)){const s=e[n];He(s)&&Ai(r,s)}else if(He(n))Ai(r,n.bind(t));else if(dt(n))if(Fe(n))n.forEach(s=>jp(s,e,t,i));else{const s=He(n.handler)?n.handler.bind(t):e[n.handler];He(s)&&Ai(r,s,n)}}function cf(n){const e=n.type,{mixins:t,extends:i}=e,{mixins:r,optionsCache:s,config:{optionMergeStrategies:o}}=n.appContext,a=s.get(e);let l;return a?l=a:!r.length&&!t&&!i?l=e:(l={},r.length&&r.forEach(c=>$a(l,c,o,!0)),$a(l,e,o)),dt(e)&&s.set(e,l),l}function $a(n,e,t,i=!1){const{mixins:r,extends:s}=e;s&&$a(n,s,t,!0),r&&r.forEach(o=>$a(n,o,t,!0));for(const o in e)if(!(i&&o==="expose")){const a=qv[o]||t&&t[o];n[o]=a?a(n[o],e[o]):e[o]}return n}const qv={data:dd,props:hd,emits:hd,methods:oo,computed:oo,beforeCreate:Kt,created:Kt,beforeMount:Kt,mounted:Kt,beforeUpdate:Kt,updated:Kt,beforeDestroy:Kt,beforeUnmount:Kt,destroyed:Kt,unmounted:Kt,activated:Kt,deactivated:Kt,errorCaptured:Kt,serverPrefetch:Kt,components:oo,directives:oo,watch:jv,provide:dd,inject:Yv};function dd(n,e){return e?n?function(){return jt(He(n)?n.call(this,this):n,He(e)?e.call(this,this):e)}:e:n}function Yv(n,e){return oo(Hc(n),Hc(e))}function Hc(n){if(Fe(n)){const e={};for(let t=0;t<n.length;t++)e[n[t]]=n[t];return e}return n}function Kt(n,e){return n?[...new Set([].concat(n,e))]:e}function oo(n,e){return n?jt(Object.create(null),n,e):e}function hd(n,e){return n?Fe(n)&&Fe(e)?[...new Set([...n,...e])]:jt(Object.create(null),ud(n),ud(e??{})):e}function jv(n,e){if(!n)return e;if(!e)return n;const t=jt(Object.create(null),n);for(const i in e)t[i]=Kt(n[i],e[i]);return t}function Kp(){return{app:null,config:{isNativeTag:B_,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let Kv=0;function Zv(n,e){return function(i,r=null){He(i)||(i=jt({},i)),r!=null&&!dt(r)&&(r=null);const s=Kp(),o=new WeakSet;let a=!1;const l=s.app={_uid:Kv++,_component:i,_props:r,_container:null,_context:s,_instance:null,version:N0,get config(){return s.config},set config(c){},use(c,...u){return o.has(c)||(c&&He(c.install)?(o.add(c),c.install(l,...u)):He(c)&&(o.add(c),c(l,...u))),l},mixin(c){return s.mixins.includes(c)||s.mixins.push(c),l},component(c,u){return u?(s.components[c]=u,l):s.components[c]},directive(c,u){return u?(s.directives[c]=u,l):s.directives[c]},mount(c,u,f){if(!a){const d=Nt(i,r);return d.appContext=s,f===!0?f="svg":f===!1&&(f=void 0),u&&e?e(d,c):n(d,c,f),a=!0,l._container=c,c.__vue_app__=l,Cl(d.component)}},unmount(){a&&(n(null,l._container),delete l._container.__vue_app__)},provide(c,u){return s.provides[c]=u,l},runWithContext(c){const u=go;go=l;try{return c()}finally{go=u}}};return l}}let go=null;function Jv(n,e){if(Xt){let t=Xt.provides;const i=Xt.parent&&Xt.parent.provides;i===t&&(t=Xt.provides=Object.create(i)),t[n]=e}}function La(n,e,t=!1){const i=Xt||zt;if(i||go){const r=i?i.parent==null?i.vnode.appContext&&i.vnode.appContext.provides:i.parent.provides:go._context.provides;if(r&&n in r)return r[n];if(arguments.length>1)return t&&He(e)?e.call(i&&i.proxy):e}}const Zp={},Jp=()=>Object.create(Zp),Qp=n=>Object.getPrototypeOf(n)===Zp;function Qv(n,e,t,i=!1){const r={},s=Jp();n.propsDefaults=Object.create(null),em(n,e,r,s);for(const o in n.propsOptions[0])o in r||(r[o]=void 0);t?n.props=i?r:xv(r):n.type.props?n.props=r:n.props=s,n.attrs=s}function e0(n,e,t,i){const{props:r,attrs:s,vnode:{patchFlag:o}}=n,a=at(r),[l]=n.propsOptions;let c=!1;if((i||o>0)&&!(o&16)){if(o&8){const u=n.vnode.dynamicProps;for(let f=0;f<u.length;f++){let d=u[f];if(bl(n.emitsOptions,d))continue;const p=e[d];if(l)if(tt(s,d))p!==s[d]&&(s[d]=p,c=!0);else{const v=qn(d);r[v]=Gc(l,a,v,p,n,!1)}else p!==s[d]&&(s[d]=p,c=!0)}}}else{em(n,e,r,s)&&(c=!0);let u;for(const f in a)(!e||!tt(e,f)&&((u=Zr(f))===f||!tt(e,u)))&&(l?t&&(t[f]!==void 0||t[u]!==void 0)&&(r[f]=Gc(l,a,f,void 0,n,!0)):delete r[f]);if(s!==a)for(const f in s)(!e||!tt(e,f))&&(delete s[f],c=!0)}c&&Ti(n.attrs,"set","")}function em(n,e,t,i){const[r,s]=n.propsOptions;let o=!1,a;if(e)for(let l in e){if(fo(l))continue;const c=e[l];let u;r&&tt(r,u=qn(l))?!s||!s.includes(u)?t[u]=c:(a||(a={}))[u]=c:bl(n.emitsOptions,l)||(!(l in i)||c!==i[l])&&(i[l]=c,o=!0)}if(s){const l=at(t),c=a||ht;for(let u=0;u<s.length;u++){const f=s[u];t[f]=Gc(r,l,f,c[f],n,!tt(c,f))}}return o}function Gc(n,e,t,i,r,s){const o=n[t];if(o!=null){const a=tt(o,"default");if(a&&i===void 0){const l=o.default;if(o.type!==Function&&!o.skipFactory&&He(l)){const{propsDefaults:c}=r;if(t in c)i=c[t];else{const u=ko(r);i=c[t]=l.call(null,e),u()}}else i=l}o[0]&&(s&&!a?i=!1:o[1]&&(i===""||i===Zr(t))&&(i=!0))}return i}const t0=new WeakMap;function tm(n,e,t=!1){const i=t?t0:e.propsCache,r=i.get(n);if(r)return r;const s=n.props,o={},a=[];let l=!1;if(!He(n)){const u=f=>{l=!0;const[d,p]=tm(f,e,!0);jt(o,d),p&&a.push(...p)};!t&&e.mixins.length&&e.mixins.forEach(u),n.extends&&u(n.extends),n.mixins&&n.mixins.forEach(u)}if(!s&&!l)return dt(n)&&i.set(n,Ts),Ts;if(Fe(s))for(let u=0;u<s.length;u++){const f=qn(s[u]);pd(f)&&(o[f]=ht)}else if(s)for(const u in s){const f=qn(u);if(pd(f)){const d=s[u],p=o[f]=Fe(d)||He(d)?{type:d}:jt({},d);if(p){const v=_d(Boolean,p.type),g=_d(String,p.type);p[0]=v>-1,p[1]=g<0||v<g,(v>-1||tt(p,"default"))&&a.push(f)}}}const c=[o,a];return dt(n)&&i.set(n,c),c}function pd(n){return n[0]!=="$"&&!fo(n)}function md(n){return n===null?"null":typeof n=="function"?n.name||"":typeof n=="object"&&n.constructor&&n.constructor.name||""}function gd(n,e){return md(n)===md(e)}function _d(n,e){return Fe(e)?e.findIndex(t=>gd(t,n)):He(e)&&gd(e,n)?0:-1}const nm=n=>n[0]==="_"||n==="$stable",uf=n=>Fe(n)?n.map(ti):[ti(n)],n0=(n,e,t)=>{if(e._n)return e;const i=Pv((...r)=>uf(e(...r)),t);return i._c=!1,i},im=(n,e,t)=>{const i=n._ctx;for(const r in n){if(nm(r))continue;const s=n[r];if(He(s))e[r]=n0(r,s,i);else if(s!=null){const o=uf(s);e[r]=()=>o}}},rm=(n,e)=>{const t=uf(e);n.slots.default=()=>t},sm=(n,e,t)=>{for(const i in e)(t||i!=="_")&&(n[i]=e[i])},i0=(n,e,t)=>{const i=n.slots=Jp();if(n.vnode.shapeFlag&32){const r=e._;r?(sm(i,e,t),t&&mp(i,"_",r,!0)):im(e,i)}else e&&rm(n,e)},r0=(n,e,t)=>{const{vnode:i,slots:r}=n;let s=!0,o=ht;if(i.shapeFlag&32){const a=e._;a?t&&a===1?s=!1:sm(r,e,t):(s=!e.$stable,im(e,r)),o=e}else e&&(rm(n,e),o={default:1});if(s)for(const a in r)!nm(a)&&o[a]==null&&delete r[a]};function Wc(n,e,t,i,r=!1){if(Fe(n)){n.forEach((d,p)=>Wc(d,e&&(Fe(e)?e[p]:e),t,i,r));return}if(po(i)&&!r)return;const s=i.shapeFlag&4?Cl(i.component):i.el,o=r?null:s,{i:a,r:l}=n,c=e&&e.r,u=a.refs===ht?a.refs={}:a.refs,f=a.setupState;if(c!=null&&c!==l&&(Rt(c)?(u[c]=null,tt(f,c)&&(f[c]=null)):hn(c)&&(c.value=null)),He(l))Qi(l,a,12,[o,u]);else{const d=Rt(l),p=hn(l);if(d||p){const v=()=>{if(n.f){const g=d?tt(f,l)?f[l]:u[l]:l.value;r?Fe(g)&&Ku(g,s):Fe(g)?g.includes(s)||g.push(s):d?(u[l]=[s],tt(f,l)&&(f[l]=u[l])):(l.value=[s],n.k&&(u[n.k]=l.value))}else d?(u[l]=o,tt(f,l)&&(f[l]=o)):p&&(l.value=o,n.k&&(u[n.k]=o))};o?(v.id=-1,nn(v,t)):v()}}}const s0=Symbol("_vte"),o0=n=>n.__isTeleport,nn=M0;function a0(n){return l0(n)}function l0(n,e){const t=gp();t.__VUE__=!0;const{insert:i,remove:r,patchProp:s,createElement:o,createText:a,createComment:l,setText:c,setElementText:u,parentNode:f,nextSibling:d,setScopeId:p=Ln,insertStaticContent:v}=n,g=(L,D,q,j=null,N=null,O=null,F=void 0,M=null,y=!!D.dynamicChildren)=>{if(L===D)return;L&&!Qs(L,D)&&(j=ve(L),Se(L,N,O,!0),L=null),D.patchFlag===-2&&(y=!1,D.dynamicChildren=null);const{type:R,ref:k,shapeFlag:H}=D;switch(R){case El:m(L,D,q,j);break;case or:h(L,D,q,j);break;case Ia:L==null&&x(D,q,j,F);break;case yt:Y(L,D,q,j,N,O,F,M,y);break;default:H&1?T(L,D,q,j,N,O,F,M,y):H&6?V(L,D,q,j,N,O,F,M,y):(H&64||H&128)&&R.process(L,D,q,j,N,O,F,M,y,Ie)}k!=null&&N&&Wc(k,L&&L.ref,O,D||L,!D)},m=(L,D,q,j)=>{if(L==null)i(D.el=a(D.children),q,j);else{const N=D.el=L.el;D.children!==L.children&&c(N,D.children)}},h=(L,D,q,j)=>{L==null?i(D.el=l(D.children||""),q,j):D.el=L.el},x=(L,D,q,j)=>{[L.el,L.anchor]=v(L.children,D,q,j,L.el,L.anchor)},_=({el:L,anchor:D},q,j)=>{let N;for(;L&&L!==D;)N=d(L),i(L,q,j),L=N;i(D,q,j)},S=({el:L,anchor:D})=>{let q;for(;L&&L!==D;)q=d(L),r(L),L=q;r(D)},T=(L,D,q,j,N,O,F,M,y)=>{D.type==="svg"?F="svg":D.type==="math"&&(F="mathml"),L==null?E(D,q,j,N,O,F,M,y):b(L,D,N,O,F,M,y)},E=(L,D,q,j,N,O,F,M)=>{let y,R;const{props:k,shapeFlag:H,transition:W,dirs:re}=L;if(y=L.el=o(L.type,O,k&&k.is,k),H&8?u(y,L.children):H&16&&P(L.children,y,null,j,N,Gl(L,O),F,M),re&&_r(L,null,j,"created"),A(y,L,L.scopeId,F,j),k){for(const ae in k)ae!=="value"&&!fo(ae)&&s(y,ae,null,k[ae],O,j);"value"in k&&s(y,"value",null,k.value,O),(R=k.onVnodeBeforeMount)&&Jn(R,j,L)}re&&_r(L,null,j,"beforeMount");const se=c0(N,W);se&&W.beforeEnter(y),i(y,D,q),((R=k&&k.onVnodeMounted)||se||re)&&nn(()=>{R&&Jn(R,j,L),se&&W.enter(y),re&&_r(L,null,j,"mounted")},N)},A=(L,D,q,j,N)=>{if(q&&p(L,q),j)for(let O=0;O<j.length;O++)p(L,j[O]);if(N){let O=N.subTree;if(D===O){const F=N.vnode;A(L,F,F.scopeId,F.slotScopeIds,N.parent)}}},P=(L,D,q,j,N,O,F,M,y=0)=>{for(let R=y;R<L.length;R++){const k=L[R]=M?$i(L[R]):ti(L[R]);g(null,k,D,q,j,N,O,F,M)}},b=(L,D,q,j,N,O,F)=>{const M=D.el=L.el;let{patchFlag:y,dynamicChildren:R,dirs:k}=D;y|=L.patchFlag&16;const H=L.props||ht,W=D.props||ht;let re;if(q&&vr(q,!1),(re=W.onVnodeBeforeUpdate)&&Jn(re,q,D,L),k&&_r(D,L,q,"beforeUpdate"),q&&vr(q,!0),(H.innerHTML&&W.innerHTML==null||H.textContent&&W.textContent==null)&&u(M,""),R?w(L.dynamicChildren,R,M,q,j,Gl(D,N),O):F||B(L,D,M,null,q,j,Gl(D,N),O,!1),y>0){if(y&16)I(M,H,W,q,N);else if(y&2&&H.class!==W.class&&s(M,"class",null,W.class,N),y&4&&s(M,"style",H.style,W.style,N),y&8){const se=D.dynamicProps;for(let ae=0;ae<se.length;ae++){const ye=se[ae],oe=H[ye],de=W[ye];(de!==oe||ye==="value")&&s(M,ye,oe,de,N,q)}}y&1&&L.children!==D.children&&u(M,D.children)}else!F&&R==null&&I(M,H,W,q,N);((re=W.onVnodeUpdated)||k)&&nn(()=>{re&&Jn(re,q,D,L),k&&_r(D,L,q,"updated")},j)},w=(L,D,q,j,N,O,F)=>{for(let M=0;M<D.length;M++){const y=L[M],R=D[M],k=y.el&&(y.type===yt||!Qs(y,R)||y.shapeFlag&70)?f(y.el):q;g(y,R,k,null,j,N,O,F,!0)}},I=(L,D,q,j,N)=>{if(D!==q){if(D!==ht)for(const O in D)!fo(O)&&!(O in q)&&s(L,O,D[O],null,N,j);for(const O in q){if(fo(O))continue;const F=q[O],M=D[O];F!==M&&O!=="value"&&s(L,O,M,F,N,j)}"value"in q&&s(L,"value",D.value,q.value,N)}},Y=(L,D,q,j,N,O,F,M,y)=>{const R=D.el=L?L.el:a(""),k=D.anchor=L?L.anchor:a("");let{patchFlag:H,dynamicChildren:W,slotScopeIds:re}=D;re&&(M=M?M.concat(re):re),L==null?(i(R,q,j),i(k,q,j),P(D.children||[],q,k,N,O,F,M,y)):H>0&&H&64&&W&&L.dynamicChildren?(w(L.dynamicChildren,W,q,N,O,F,M),(D.key!=null||N&&D===N.subTree)&&om(L,D,!0)):B(L,D,q,k,N,O,F,M,y)},V=(L,D,q,j,N,O,F,M,y)=>{D.slotScopeIds=M,L==null?D.shapeFlag&512?N.ctx.activate(D,q,j,F,y):K(D,q,j,N,O,F,y):ie(L,D,y)},K=(L,D,q,j,N,O,F)=>{const M=L.component=R0(L,j,N);if(Gp(L)&&(M.ctx.renderer=Ie),P0(M,!1,F),M.asyncDep){if(N&&N.registerDep(M,$,F),!L.el){const y=M.subTree=Nt(or);h(null,y,D,q)}}else $(M,L,D,q,N,O,F)},ie=(L,D,q)=>{const j=D.component=L.component;if(x0(L,D,q))if(j.asyncDep&&!j.asyncResolved){te(j,D,q);return}else j.next=D,Av(j.update),j.effect.dirty=!0,j.update();else D.el=L.el,j.vnode=D},$=(L,D,q,j,N,O,F)=>{const M=()=>{if(L.isMounted){let{next:k,bu:H,u:W,parent:re,vnode:se}=L;{const Be=am(L);if(Be){k&&(k.el=se.el,te(L,k,F)),Be.asyncDep.then(()=>{L.isUnmounted||M()});return}}let ae=k,ye;vr(L,!1),k?(k.el=se.el,te(L,k,F)):k=se,H&&Ra(H),(ye=k.props&&k.props.onVnodeBeforeUpdate)&&Jn(ye,re,k,se),vr(L,!0);const oe=Wl(L),de=L.subTree;L.subTree=oe,g(de,oe,f(de.el),ve(de),L,N,O),k.el=oe.el,ae===null&&y0(L,oe.el),W&&nn(W,N),(ye=k.props&&k.props.onVnodeUpdated)&&nn(()=>Jn(ye,re,k,se),N)}else{let k;const{el:H,props:W}=D,{bm:re,m:se,parent:ae}=L,ye=po(D);if(vr(L,!1),re&&Ra(re),!ye&&(k=W&&W.onVnodeBeforeMount)&&Jn(k,ae,D),vr(L,!0),H&&U){const oe=()=>{L.subTree=Wl(L),U(H,L.subTree,L,N,null)};ye?D.type.__asyncLoader().then(()=>!L.isUnmounted&&oe()):oe()}else{const oe=L.subTree=Wl(L);g(null,oe,q,j,L,N,O),D.el=oe.el}if(se&&nn(se,N),!ye&&(k=W&&W.onVnodeMounted)){const oe=D;nn(()=>Jn(k,ae,oe),N)}(D.shapeFlag&256||ae&&po(ae.vnode)&&ae.vnode.shapeFlag&256)&&L.a&&nn(L.a,N),L.isMounted=!0,D=q=j=null}},y=L.effect=new Ju(M,Ln,()=>lf(R),L.scope),R=L.update=()=>{y.dirty&&y.run()};R.i=L,R.id=L.uid,vr(L,!0),R()},te=(L,D,q)=>{D.component=L;const j=L.vnode.props;L.vnode=D,L.next=null,e0(L,D.props,j,q),r0(L,D.children,q),fr(),ad(L),dr()},B=(L,D,q,j,N,O,F,M,y=!1)=>{const R=L&&L.children,k=L?L.shapeFlag:0,H=D.children,{patchFlag:W,shapeFlag:re}=D;if(W>0){if(W&128){pe(R,H,q,j,N,O,F,M,y);return}else if(W&256){fe(R,H,q,j,N,O,F,M,y);return}}re&8?(k&16&&_e(R,N,O),H!==R&&u(q,H)):k&16?re&16?pe(R,H,q,j,N,O,F,M,y):_e(R,N,O,!0):(k&8&&u(q,""),re&16&&P(H,q,j,N,O,F,M,y))},fe=(L,D,q,j,N,O,F,M,y)=>{L=L||Ts,D=D||Ts;const R=L.length,k=D.length,H=Math.min(R,k);let W;for(W=0;W<H;W++){const re=D[W]=y?$i(D[W]):ti(D[W]);g(L[W],re,q,null,N,O,F,M,y)}R>k?_e(L,N,O,!0,!1,H):P(D,q,j,N,O,F,M,y,H)},pe=(L,D,q,j,N,O,F,M,y)=>{let R=0;const k=D.length;let H=L.length-1,W=k-1;for(;R<=H&&R<=W;){const re=L[R],se=D[R]=y?$i(D[R]):ti(D[R]);if(Qs(re,se))g(re,se,q,null,N,O,F,M,y);else break;R++}for(;R<=H&&R<=W;){const re=L[H],se=D[W]=y?$i(D[W]):ti(D[W]);if(Qs(re,se))g(re,se,q,null,N,O,F,M,y);else break;H--,W--}if(R>H){if(R<=W){const re=W+1,se=re<k?D[re].el:j;for(;R<=W;)g(null,D[R]=y?$i(D[R]):ti(D[R]),q,se,N,O,F,M,y),R++}}else if(R>W)for(;R<=H;)Se(L[R],N,O,!0),R++;else{const re=R,se=R,ae=new Map;for(R=se;R<=W;R++){const Ae=D[R]=y?$i(D[R]):ti(D[R]);Ae.key!=null&&ae.set(Ae.key,R)}let ye,oe=0;const de=W-se+1;let Be=!1,Pe=0;const be=new Array(de);for(R=0;R<de;R++)be[R]=0;for(R=re;R<=H;R++){const Ae=L[R];if(oe>=de){Se(Ae,N,O,!0);continue}let Qe;if(Ae.key!=null)Qe=ae.get(Ae.key);else for(ye=se;ye<=W;ye++)if(be[ye-se]===0&&Qs(Ae,D[ye])){Qe=ye;break}Qe===void 0?Se(Ae,N,O,!0):(be[Qe-se]=R+1,Qe>=Pe?Pe=Qe:Be=!0,g(Ae,D[Qe],q,null,N,O,F,M,y),oe++)}const Ue=Be?u0(be):Ts;for(ye=Ue.length-1,R=de-1;R>=0;R--){const Ae=se+R,Qe=D[Ae],z=Ae+1<k?D[Ae+1].el:j;be[R]===0?g(null,Qe,q,z,N,O,F,M,y):Be&&(ye<0||R!==Ue[ye]?ge(Qe,q,z,2):ye--)}}},ge=(L,D,q,j,N=null)=>{const{el:O,type:F,transition:M,children:y,shapeFlag:R}=L;if(R&6){ge(L.component.subTree,D,q,j);return}if(R&128){L.suspense.move(D,q,j);return}if(R&64){F.move(L,D,q,Ie);return}if(F===yt){i(O,D,q);for(let H=0;H<y.length;H++)ge(y[H],D,q,j);i(L.anchor,D,q);return}if(F===Ia){_(L,D,q);return}if(j!==2&&R&1&&M)if(j===0)M.beforeEnter(O),i(O,D,q),nn(()=>M.enter(O),N);else{const{leave:H,delayLeave:W,afterLeave:re}=M,se=()=>i(O,D,q),ae=()=>{H(O,()=>{se(),re&&re()})};W?W(O,se,ae):ae()}else i(O,D,q)},Se=(L,D,q,j=!1,N=!1)=>{const{type:O,props:F,ref:M,children:y,dynamicChildren:R,shapeFlag:k,patchFlag:H,dirs:W,cacheIndex:re}=L;if(H===-2&&(N=!1),M!=null&&Wc(M,null,q,L,!0),re!=null&&(D.renderCache[re]=void 0),k&256){D.ctx.deactivate(L);return}const se=k&1&&W,ae=!po(L);let ye;if(ae&&(ye=F&&F.onVnodeBeforeUnmount)&&Jn(ye,D,L),k&6)ue(L.component,q,j);else{if(k&128){L.suspense.unmount(q,j);return}se&&_r(L,null,D,"beforeUnmount"),k&64?L.type.remove(L,D,q,Ie,j):R&&!R.hasOnce&&(O!==yt||H>0&&H&64)?_e(R,D,q,!1,!0):(O===yt&&H&384||!N&&k&16)&&_e(y,D,q),j&&Ge(L)}(ae&&(ye=F&&F.onVnodeUnmounted)||se)&&nn(()=>{ye&&Jn(ye,D,L),se&&_r(L,null,D,"unmounted")},q)},Ge=L=>{const{type:D,el:q,anchor:j,transition:N}=L;if(D===yt){J(q,j);return}if(D===Ia){S(L);return}const O=()=>{r(q),N&&!N.persisted&&N.afterLeave&&N.afterLeave()};if(L.shapeFlag&1&&N&&!N.persisted){const{leave:F,delayLeave:M}=N,y=()=>F(q,O);M?M(L.el,O,y):y()}else O()},J=(L,D)=>{let q;for(;L!==D;)q=d(L),r(L),L=q;r(D)},ue=(L,D,q)=>{const{bum:j,scope:N,update:O,subTree:F,um:M,m:y,a:R}=L;vd(y),vd(R),j&&Ra(j),N.stop(),O&&(O.active=!1,Se(F,L,D,q)),M&&nn(M,D),nn(()=>{L.isUnmounted=!0},D),D&&D.pendingBranch&&!D.isUnmounted&&L.asyncDep&&!L.asyncResolved&&L.suspenseId===D.pendingId&&(D.deps--,D.deps===0&&D.resolve())},_e=(L,D,q,j=!1,N=!1,O=0)=>{for(let F=O;F<L.length;F++)Se(L[F],D,q,j,N)},ve=L=>{if(L.shapeFlag&6)return ve(L.component.subTree);if(L.shapeFlag&128)return L.suspense.next();const D=d(L.anchor||L.el),q=D&&D[s0];return q?d(q):D};let Le=!1;const Re=(L,D,q)=>{L==null?D._vnode&&Se(D._vnode,null,null,!0):g(D._vnode||null,L,D,null,null,null,q),Le||(Le=!0,ad(),zp(),Le=!1),D._vnode=L},Ie={p:g,um:Se,m:ge,r:Ge,mt:K,mc:P,pc:B,pbc:w,n:ve,o:n};let We,U;return{render:Re,hydrate:We,createApp:Zv(Re,We)}}function Gl({type:n,props:e},t){return t==="svg"&&n==="foreignObject"||t==="mathml"&&n==="annotation-xml"&&e&&e.encoding&&e.encoding.includes("html")?void 0:t}function vr({effect:n,update:e},t){n.allowRecurse=e.allowRecurse=t}function c0(n,e){return(!n||n&&!n.pendingBranch)&&e&&!e.persisted}function om(n,e,t=!1){const i=n.children,r=e.children;if(Fe(i)&&Fe(r))for(let s=0;s<i.length;s++){const o=i[s];let a=r[s];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=r[s]=$i(r[s]),a.el=o.el),!t&&a.patchFlag!==-2&&om(o,a)),a.type===El&&(a.el=o.el)}}function u0(n){const e=n.slice(),t=[0];let i,r,s,o,a;const l=n.length;for(i=0;i<l;i++){const c=n[i];if(c!==0){if(r=t[t.length-1],n[r]<c){e[i]=r,t.push(i);continue}for(s=0,o=t.length-1;s<o;)a=s+o>>1,n[t[a]]<c?s=a+1:o=a;c<n[t[s]]&&(s>0&&(e[i]=t[s-1]),t[s]=i)}}for(s=t.length,o=t[s-1];s-- >0;)t[s]=o,o=e[o];return t}function am(n){const e=n.subTree.component;if(e)return e.asyncDep&&!e.asyncResolved?e:am(e)}function vd(n){if(n)for(let e=0;e<n.length;e++)n[e].active=!1}const f0=Symbol.for("v-scx"),d0=()=>La(f0);function h0(n,e){return ff(n,null,e)}const ta={};function Ai(n,e,t){return ff(n,e,t)}function ff(n,e,{immediate:t,deep:i,flush:r,once:s,onTrack:o,onTrigger:a}=ht){if(e&&s){const E=e;e=(...A)=>{E(...A),T()}}const l=Xt,c=E=>i===!0?E:qi(E,i===!1?1:void 0);let u,f=!1,d=!1;if(hn(n)?(u=()=>n.value,f=Ns(n)):ho(n)?(u=()=>c(n),f=!0):Fe(n)?(d=!0,f=n.some(E=>ho(E)||Ns(E)),u=()=>n.map(E=>{if(hn(E))return E.value;if(ho(E))return c(E);if(He(E))return Qi(E,l,2)})):He(n)?e?u=()=>Qi(n,l,2):u=()=>(p&&p(),$n(n,l,3,[v])):u=Ln,e&&i){const E=u;u=()=>qi(E())}let p,v=E=>{p=_.onStop=()=>{Qi(E,l,4),p=_.onStop=void 0}},g;if(Al)if(v=Ln,e?t&&$n(e,l,3,[u(),d?[]:void 0,v]):u(),r==="sync"){const E=d0();g=E.__watcherHandles||(E.__watcherHandles=[])}else return Ln;let m=d?new Array(n.length).fill(ta):ta;const h=()=>{if(!(!_.active||!_.dirty))if(e){const E=_.run();(i||f||(d?E.some((A,P)=>sr(A,m[P])):sr(E,m)))&&(p&&p(),$n(e,l,3,[E,m===ta?void 0:d&&m[0]===ta?[]:m,v]),m=E)}else _.run()};h.allowRecurse=!!e;let x;r==="sync"?x=h:r==="post"?x=()=>nn(h,l&&l.suspense):(h.pre=!0,l&&(h.id=l.uid),x=()=>lf(h));const _=new Ju(u,Ln,x),S=Q_(),T=()=>{_.stop(),S&&Ku(S.effects,_)};return e?t?h():m=_.run():r==="post"?nn(_.run.bind(_),l&&l.suspense):_.run(),g&&g.push(T),T}function p0(n,e,t){const i=this.proxy,r=Rt(n)?n.includes(".")?lm(i,n):()=>i[n]:n.bind(i,i);let s;He(e)?s=e:(s=e.handler,t=e);const o=ko(this),a=ff(r,s.bind(i),t);return o(),a}function lm(n,e){const t=e.split(".");return()=>{let i=n;for(let r=0;r<t.length&&i;r++)i=i[t[r]];return i}}function qi(n,e=1/0,t){if(e<=0||!dt(n)||n.__v_skip||(t=t||new Set,t.has(n)))return n;if(t.add(n),e--,hn(n))qi(n.value,e,t);else if(Fe(n))for(let i=0;i<n.length;i++)qi(n[i],e,t);else if(pl(n)||As(n))n.forEach(i=>{qi(i,e,t)});else if(pp(n)){for(const i in n)qi(n[i],e,t);for(const i of Object.getOwnPropertySymbols(n))Object.prototype.propertyIsEnumerable.call(n,i)&&qi(n[i],e,t)}return n}const m0=(n,e)=>e==="modelValue"||e==="model-value"?n.modelModifiers:n[`${e}Modifiers`]||n[`${qn(e)}Modifiers`]||n[`${Zr(e)}Modifiers`];function g0(n,e,...t){if(n.isUnmounted)return;const i=n.vnode.props||ht;let r=t;const s=e.startsWith("update:"),o=s&&m0(i,e.slice(7));o&&(o.trim&&(r=t.map(u=>Rt(u)?u.trim():u)),o.number&&(r=t.map(Uc)));let a,l=i[a=zl(e)]||i[a=zl(qn(e))];!l&&s&&(l=i[a=zl(Zr(e))]),l&&$n(l,n,6,r);const c=i[a+"Once"];if(c){if(!n.emitted)n.emitted={};else if(n.emitted[a])return;n.emitted[a]=!0,$n(c,n,6,r)}}function cm(n,e,t=!1){const i=e.emitsCache,r=i.get(n);if(r!==void 0)return r;const s=n.emits;let o={},a=!1;if(!He(n)){const l=c=>{const u=cm(c,e,!0);u&&(a=!0,jt(o,u))};!t&&e.mixins.length&&e.mixins.forEach(l),n.extends&&l(n.extends),n.mixins&&n.mixins.forEach(l)}return!s&&!a?(dt(n)&&i.set(n,null),null):(Fe(s)?s.forEach(l=>o[l]=null):jt(o,s),dt(n)&&i.set(n,o),o)}function bl(n,e){return!n||!hl(e)?!1:(e=e.slice(2).replace(/Once$/,""),tt(n,e[0].toLowerCase()+e.slice(1))||tt(n,Zr(e))||tt(n,e))}function Wl(n){const{type:e,vnode:t,proxy:i,withProxy:r,propsOptions:[s],slots:o,attrs:a,emit:l,render:c,renderCache:u,props:f,data:d,setupState:p,ctx:v,inheritAttrs:g}=n,m=Xa(n);let h,x;try{if(t.shapeFlag&4){const S=r||i,T=S;h=ti(c.call(T,S,u,f,p,d,v)),x=a}else{const S=e;h=ti(S.length>1?S(f,{attrs:a,slots:o,emit:l}):S(f,null)),x=e.props?a:_0(a)}}catch(S){_o.length=0,yl(S,n,1),h=Nt(or)}let _=h;if(x&&g!==!1){const S=Object.keys(x),{shapeFlag:T}=_;S.length&&T&7&&(s&&S.some(ju)&&(x=v0(x,s)),_=Os(_,x,!1,!0))}return t.dirs&&(_=Os(_,null,!1,!0),_.dirs=_.dirs?_.dirs.concat(t.dirs):t.dirs),t.transition&&(_.transition=t.transition),h=_,Xa(m),h}const _0=n=>{let e;for(const t in n)(t==="class"||t==="style"||hl(t))&&((e||(e={}))[t]=n[t]);return e},v0=(n,e)=>{const t={};for(const i in n)(!ju(i)||!(i.slice(9)in e))&&(t[i]=n[i]);return t};function x0(n,e,t){const{props:i,children:r,component:s}=n,{props:o,children:a,patchFlag:l}=e,c=s.emitsOptions;if(e.dirs||e.transition)return!0;if(t&&l>=0){if(l&1024)return!0;if(l&16)return i?xd(i,o,c):!!o;if(l&8){const u=e.dynamicProps;for(let f=0;f<u.length;f++){const d=u[f];if(o[d]!==i[d]&&!bl(c,d))return!0}}}else return(r||a)&&(!a||!a.$stable)?!0:i===o?!1:i?o?xd(i,o,c):!0:!!o;return!1}function xd(n,e,t){const i=Object.keys(e);if(i.length!==Object.keys(n).length)return!0;for(let r=0;r<i.length;r++){const s=i[r];if(e[s]!==n[s]&&!bl(t,s))return!0}return!1}function y0({vnode:n,parent:e},t){for(;e;){const i=e.subTree;if(i.suspense&&i.suspense.activeBranch===n&&(i.el=n.el),i===n)(n=e.vnode).el=t,e=e.parent;else break}}const S0=n=>n.__isSuspense;function M0(n,e){e&&e.pendingBranch?Fe(n)?e.effects.push(...n):e.effects.push(n):Cv(n)}const yt=Symbol.for("v-fgt"),El=Symbol.for("v-txt"),or=Symbol.for("v-cmt"),Ia=Symbol.for("v-stc"),_o=[];let bn=null;function ke(n=!1){_o.push(bn=n?null:[])}function b0(){_o.pop(),bn=_o[_o.length-1]||null}let wo=1;function yd(n){wo+=n,n<0&&bn&&(bn.hasOnce=!0)}function um(n){return n.dynamicChildren=wo>0?bn||Ts:null,b0(),wo>0&&bn&&bn.push(n),n}function Ve(n,e,t,i,r,s){return um(Z(n,e,t,i,r,s,!0))}function wl(n,e,t,i,r){return um(Nt(n,e,t,i,r,!0))}function fm(n){return n?n.__v_isVNode===!0:!1}function Qs(n,e){return n.type===e.type&&n.key===e.key}const dm=({key:n})=>n??null,Da=({ref:n,ref_key:e,ref_for:t})=>(typeof n=="number"&&(n=""+n),n!=null?Rt(n)||hn(n)||He(n)?{i:zt,r:n,k:e,f:!!t}:n:null);function Z(n,e=null,t=null,i=0,r=null,s=n===yt?0:1,o=!1,a=!1){const l={__v_isVNode:!0,__v_skip:!0,type:n,props:e,key:e&&dm(e),ref:e&&Da(e),scopeId:Sl,slotScopeIds:null,children:t,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:s,patchFlag:i,dynamicProps:r,dynamicChildren:null,appContext:null,ctx:zt};return a?(df(l,t),s&128&&n.normalize(l)):t&&(l.shapeFlag|=Rt(t)?8:16),wo>0&&!o&&bn&&(l.patchFlag>0||s&6)&&l.patchFlag!==32&&bn.push(l),l}const Nt=E0;function E0(n,e=null,t=null,i=0,r=null,s=!1){if((!n||n===$p)&&(n=or),fm(n)){const a=Os(n,e,!0);return t&&df(a,t),wo>0&&!s&&bn&&(a.shapeFlag&6?bn[bn.indexOf(n)]=a:bn.push(a)),a.patchFlag=-2,a}if(F0(n)&&(n=n.__vccOpts),e){e=w0(e);let{class:a,style:l}=e;a&&!Rt(a)&&(e.class=Mn(a)),dt(l)&&(Dp(l)&&!Fe(l)&&(l=jt({},l)),e.style=Oo(l))}const o=Rt(n)?1:S0(n)?128:o0(n)?64:dt(n)?4:He(n)?2:0;return Z(n,e,t,i,r,o,s,!0)}function w0(n){return n?Dp(n)||Qp(n)?jt({},n):n:null}function Os(n,e,t=!1,i=!1){const{props:r,ref:s,patchFlag:o,children:a,transition:l}=n,c=e?T0(r||{},e):r,u={__v_isVNode:!0,__v_skip:!0,type:n.type,props:c,key:c&&dm(c),ref:e&&e.ref?t&&s?Fe(s)?s.concat(Da(e)):[s,Da(e)]:Da(e):s,scopeId:n.scopeId,slotScopeIds:n.slotScopeIds,children:a,target:n.target,targetStart:n.targetStart,targetAnchor:n.targetAnchor,staticCount:n.staticCount,shapeFlag:n.shapeFlag,patchFlag:e&&n.type!==yt?o===-1?16:o|16:o,dynamicProps:n.dynamicProps,dynamicChildren:n.dynamicChildren,appContext:n.appContext,dirs:n.dirs,transition:l,component:n.component,suspense:n.suspense,ssContent:n.ssContent&&Os(n.ssContent),ssFallback:n.ssFallback&&Os(n.ssFallback),el:n.el,anchor:n.anchor,ctx:n.ctx,ce:n.ce};return l&&i&&Hp(u,l.clone(u)),u}function xt(n=" ",e=0){return Nt(El,null,n,e)}function Tl(n,e){const t=Nt(Ia,null,n);return t.staticCount=e,t}function In(n="",e=!1){return e?(ke(),wl(or,null,n)):Nt(or,null,n)}function ti(n){return n==null||typeof n=="boolean"?Nt(or):Fe(n)?Nt(yt,null,n.slice()):typeof n=="object"?$i(n):Nt(El,null,String(n))}function $i(n){return n.el===null&&n.patchFlag!==-1||n.memo?n:Os(n)}function df(n,e){let t=0;const{shapeFlag:i}=n;if(e==null)e=null;else if(Fe(e))t=16;else if(typeof e=="object")if(i&65){const r=e.default;r&&(r._c&&(r._d=!1),df(n,r()),r._c&&(r._d=!0));return}else{t=32;const r=e._;!r&&!Qp(e)?e._ctx=zt:r===3&&zt&&(zt.slots._===1?e._=1:(e._=2,n.patchFlag|=1024))}else He(e)?(e={default:e,_ctx:zt},t=32):(e=String(e),i&64?(t=16,e=[xt(e)]):t=8);n.children=e,n.shapeFlag|=t}function T0(...n){const e={};for(let t=0;t<n.length;t++){const i=n[t];for(const r in i)if(r==="class")e.class!==i.class&&(e.class=Mn([e.class,i.class]));else if(r==="style")e.style=Oo([e.style,i.style]);else if(hl(r)){const s=e[r],o=i[r];o&&s!==o&&!(Fe(s)&&s.includes(o))&&(e[r]=s?[].concat(s,o):o)}else r!==""&&(e[r]=i[r])}return e}function Jn(n,e,t,i=null){$n(n,e,7,[t,i])}const A0=Kp();let C0=0;function R0(n,e,t){const i=n.type,r=(e?e.appContext:n.appContext)||A0,s={uid:C0++,vnode:n,type:i,parent:e,appContext:r,root:null,next:null,subTree:null,effect:null,update:null,scope:new Z_(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:e?e.provides:Object.create(r.provides),accessCache:null,renderCache:[],components:null,directives:null,propsOptions:tm(i,r),emitsOptions:cm(i,r),emit:null,emitted:null,propsDefaults:ht,inheritAttrs:i.inheritAttrs,ctx:ht,data:ht,props:ht,attrs:ht,slots:ht,refs:ht,setupState:ht,setupContext:null,suspense:t,suspenseId:t?t.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return s.ctx={_:s},s.root=e?e.root:s,s.emit=g0.bind(null,s),n.ce&&n.ce(s),s}let Xt=null,qa,Xc;{const n=gp(),e=(t,i)=>{let r;return(r=n[t])||(r=n[t]=[]),r.push(i),s=>{r.length>1?r.forEach(o=>o(s)):r[0](s)}};qa=e("__VUE_INSTANCE_SETTERS__",t=>Xt=t),Xc=e("__VUE_SSR_SETTERS__",t=>Al=t)}const ko=n=>{const e=Xt;return qa(n),n.scope.on(),()=>{n.scope.off(),qa(e)}},Sd=()=>{Xt&&Xt.scope.off(),qa(null)};function hm(n){return n.vnode.shapeFlag&4}let Al=!1;function P0(n,e=!1,t=!1){e&&Xc(e);const{props:i,children:r}=n.vnode,s=hm(n);Qv(n,i,s,e),i0(n,r,t);const o=s?L0(n,e):void 0;return e&&Xc(!1),o}function L0(n,e){const t=n.type;n.accessCache=Object.create(null),n.proxy=new Proxy(n.ctx,Wv);const{setup:i}=t;if(i){const r=n.setupContext=i.length>1?D0(n):null,s=ko(n);fr();const o=Qi(i,n,0,[n.props,r]);if(dr(),s(),dp(o)){if(o.then(Sd,Sd),e)return o.then(a=>{Md(n,a,e)}).catch(a=>{yl(a,n,0)});n.asyncDep=o}else Md(n,o,e)}else pm(n,e)}function Md(n,e,t){He(e)?n.type.__ssrInlineRender?n.ssrRender=e:n.render=e:dt(e)&&(n.setupState=Op(e)),pm(n,t)}let bd;function pm(n,e,t){const i=n.type;if(!n.render){if(!e&&bd&&!i.render){const r=i.template||cf(n).template;if(r){const{isCustomElement:s,compilerOptions:o}=n.appContext.config,{delimiters:a,compilerOptions:l}=i,c=jt(jt({isCustomElement:s,delimiters:a},o),l);i.render=bd(r,c)}}n.render=i.render||Ln}{const r=ko(n);fr();try{Xv(n)}finally{dr(),r()}}}const I0={get(n,e){return dn(n,"get",""),n[e]}};function D0(n){const e=t=>{n.exposed=t||{}};return{attrs:new Proxy(n.attrs,I0),slots:n.slots,emit:n.emit,expose:e}}function Cl(n){return n.exposed?n.exposeProxy||(n.exposeProxy=new Proxy(Op(yv(n.exposed)),{get(e,t){if(t in e)return e[t];if(t in mo)return mo[t](n)},has(e,t){return t in e||t in mo}})):n.proxy}function U0(n,e=!0){return He(n)?n.displayName||n.name:n.name||e&&n.__name}function F0(n){return He(n)&&"__vccOpts"in n}const Ri=(n,e)=>Sv(n,e,Al),N0="3.4.34";/**
* @vue/runtime-dom v3.4.34
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/const O0="http://www.w3.org/2000/svg",k0="http://www.w3.org/1998/Math/MathML",yi=typeof document<"u"?document:null,Ed=yi&&yi.createElement("template"),B0={insert:(n,e,t)=>{e.insertBefore(n,t||null)},remove:n=>{const e=n.parentNode;e&&e.removeChild(n)},createElement:(n,e,t,i)=>{const r=e==="svg"?yi.createElementNS(O0,n):e==="mathml"?yi.createElementNS(k0,n):t?yi.createElement(n,{is:t}):yi.createElement(n);return n==="select"&&i&&i.multiple!=null&&r.setAttribute("multiple",i.multiple),r},createText:n=>yi.createTextNode(n),createComment:n=>yi.createComment(n),setText:(n,e)=>{n.nodeValue=e},setElementText:(n,e)=>{n.textContent=e},parentNode:n=>n.parentNode,nextSibling:n=>n.nextSibling,querySelector:n=>yi.querySelector(n),setScopeId(n,e){n.setAttribute(e,"")},insertStaticContent(n,e,t,i,r,s){const o=t?t.previousSibling:e.lastChild;if(r&&(r===s||r.nextSibling))for(;e.insertBefore(r.cloneNode(!0),t),!(r===s||!(r=r.nextSibling)););else{Ed.innerHTML=i==="svg"?`<svg>${n}</svg>`:i==="mathml"?`<math>${n}</math>`:n;const a=Ed.content;if(i==="svg"||i==="mathml"){const l=a.firstChild;for(;l.firstChild;)a.appendChild(l.firstChild);a.removeChild(l)}e.insertBefore(a,t)}return[o?o.nextSibling:e.firstChild,t?t.previousSibling:e.lastChild]}},z0=Symbol("_vtc");function V0(n,e,t){const i=n[z0];i&&(e=(e?[e,...i]:[...i]).join(" ")),e==null?n.removeAttribute("class"):t?n.setAttribute("class",e):n.className=e}const wd=Symbol("_vod"),H0=Symbol("_vsh"),G0=Symbol(""),W0=/(^|;)\s*display\s*:/;function X0(n,e,t){const i=n.style,r=Rt(t);let s=!1;if(t&&!r){if(e)if(Rt(e))for(const o of e.split(";")){const a=o.slice(0,o.indexOf(":")).trim();t[a]==null&&Ua(i,a,"")}else for(const o in e)t[o]==null&&Ua(i,o,"");for(const o in t)o==="display"&&(s=!0),Ua(i,o,t[o])}else if(r){if(e!==t){const o=i[G0];o&&(t+=";"+o),i.cssText=t,s=W0.test(t)}}else e&&n.removeAttribute("style");wd in n&&(n[wd]=s?i.display:"",n[H0]&&(i.display="none"))}const Td=/\s*!important$/;function Ua(n,e,t){if(Fe(t))t.forEach(i=>Ua(n,e,i));else if(t==null&&(t=""),e.startsWith("--"))n.setProperty(e,t);else{const i=$0(n,e);Td.test(t)?n.setProperty(Zr(i),t.replace(Td,""),"important"):n[i]=t}}const Ad=["Webkit","Moz","ms"],Xl={};function $0(n,e){const t=Xl[e];if(t)return t;let i=qn(e);if(i!=="filter"&&i in n)return Xl[e]=i;i=gl(i);for(let r=0;r<Ad.length;r++){const s=Ad[r]+i;if(s in n)return Xl[e]=s}return e}const Cd="http://www.w3.org/1999/xlink";function Rd(n,e,t,i,r,s=j_(e)){i&&e.startsWith("xlink:")?t==null?n.removeAttributeNS(Cd,e.slice(6,e.length)):n.setAttributeNS(Cd,e,t):t==null||s&&!_p(t)?n.removeAttribute(e):n.setAttribute(e,s?"":fi(t)?String(t):t)}function q0(n,e,t,i){if(e==="innerHTML"||e==="textContent"){if(t==null)return;n[e]=t;return}const r=n.tagName;if(e==="value"&&r!=="PROGRESS"&&!r.includes("-")){const o=r==="OPTION"?n.getAttribute("value")||"":n.value,a=t==null?"":String(t);(o!==a||!("_value"in n))&&(n.value=a),t==null&&n.removeAttribute(e),n._value=t;return}let s=!1;if(t===""||t==null){const o=typeof n[e];o==="boolean"?t=_p(t):t==null&&o==="string"?(t="",s=!0):o==="number"&&(t=0,s=!0)}try{n[e]=t}catch{}s&&n.removeAttribute(e)}function Dr(n,e,t,i){n.addEventListener(e,t,i)}function Y0(n,e,t,i){n.removeEventListener(e,t,i)}const Pd=Symbol("_vei");function j0(n,e,t,i,r=null){const s=n[Pd]||(n[Pd]={}),o=s[e];if(i&&o)o.value=i;else{const[a,l]=K0(e);if(i){const c=s[e]=Q0(i,r);Dr(n,a,c,l)}else o&&(Y0(n,a,o,l),s[e]=void 0)}}const Ld=/(?:Once|Passive|Capture)$/;function K0(n){let e;if(Ld.test(n)){e={};let i;for(;i=n.match(Ld);)n=n.slice(0,n.length-i[0].length),e[i[0].toLowerCase()]=!0}return[n[2]===":"?n.slice(3):Zr(n.slice(2)),e]}let $l=0;const Z0=Promise.resolve(),J0=()=>$l||(Z0.then(()=>$l=0),$l=Date.now());function Q0(n,e){const t=i=>{if(!i._vts)i._vts=Date.now();else if(i._vts<=t.attached)return;$n(ex(i,t.value),e,5,[i])};return t.value=n,t.attached=J0(),t}function ex(n,e){if(Fe(e)){const t=n.stopImmediatePropagation;return n.stopImmediatePropagation=()=>{t.call(n),n._stopped=!0},e.map(i=>r=>!r._stopped&&i&&i(r))}else return e}const Id=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&n.charCodeAt(2)>96&&n.charCodeAt(2)<123,tx=(n,e,t,i,r,s)=>{const o=r==="svg";e==="class"?V0(n,i,o):e==="style"?X0(n,t,i):hl(e)?ju(e)||j0(n,e,t,i,s):(e[0]==="."?(e=e.slice(1),!0):e[0]==="^"?(e=e.slice(1),!1):nx(n,e,i,o))?(q0(n,e,i),!n.tagName.includes("-")&&(e==="value"||e==="checked"||e==="selected")&&Rd(n,e,i,o,s,e!=="value")):(e==="true-value"?n._trueValue=i:e==="false-value"&&(n._falseValue=i),Rd(n,e,i,o))};function nx(n,e,t,i){if(i)return!!(e==="innerHTML"||e==="textContent"||e in n&&Id(e)&&He(t));if(e==="spellcheck"||e==="draggable"||e==="translate"||e==="form"||e==="list"&&n.tagName==="INPUT"||e==="type"&&n.tagName==="TEXTAREA")return!1;if(e==="width"||e==="height"){const r=n.tagName;if(r==="IMG"||r==="VIDEO"||r==="CANVAS"||r==="SOURCE")return!1}return Id(e)&&Rt(t)?!1:e in n}const Ya=n=>{const e=n.props["onUpdate:modelValue"]||!1;return Fe(e)?t=>Ra(e,t):e};function ix(n){n.target.composing=!0}function Dd(n){const e=n.target;e.composing&&(e.composing=!1,e.dispatchEvent(new Event("input")))}const Rs=Symbol("_assign"),rx={created(n,{modifiers:{lazy:e,trim:t,number:i}},r){n[Rs]=Ya(r);const s=i||r.props&&r.props.type==="number";Dr(n,e?"change":"input",o=>{if(o.target.composing)return;let a=n.value;t&&(a=a.trim()),s&&(a=Uc(a)),n[Rs](a)}),t&&Dr(n,"change",()=>{n.value=n.value.trim()}),e||(Dr(n,"compositionstart",ix),Dr(n,"compositionend",Dd),Dr(n,"change",Dd))},mounted(n,{value:e}){n.value=e??""},beforeUpdate(n,{value:e,oldValue:t,modifiers:{lazy:i,trim:r,number:s}},o){if(n[Rs]=Ya(o),n.composing)return;const a=(s||n.type==="number")&&!/^0\d/.test(n.value)?Uc(n.value):n.value,l=e??"";a!==l&&(document.activeElement===n&&n.type!=="range"&&(i&&e===t||r&&n.value.trim()===l)||(n.value=l))}},sx={deep:!0,created(n,e,t){n[Rs]=Ya(t),Dr(n,"change",()=>{const i=n._modelValue,r=ox(n),s=n.checked,o=n[Rs];if(Fe(i)){const a=vp(i,r),l=a!==-1;if(s&&!l)o(i.concat(r));else if(!s&&l){const c=[...i];c.splice(a,1),o(c)}}else if(pl(i)){const a=new Set(i);s?a.add(r):a.delete(r),o(a)}else o(mm(n,s))})},mounted:Ud,beforeUpdate(n,e,t){n[Rs]=Ya(t),Ud(n,e,t)}};function Ud(n,{value:e,oldValue:t},i){n._modelValue=e,Fe(e)?n.checked=vp(e,i.props.value)>-1:pl(e)?n.checked=e.has(i.props.value):e!==t&&(n.checked=_l(e,mm(n,!0)))}function ox(n){return"_value"in n?n._value:n.value}function mm(n,e){const t=e?"_trueValue":"_falseValue";return t in n?n[t]:e}const ax=jt({patchProp:tx},B0);let Fd;function lx(){return Fd||(Fd=a0(ax))}const cx=(...n)=>{const e=lx().createApp(...n),{mount:t}=e;return e.mount=i=>{const r=fx(i);if(!r)return;const s=e._component;!He(s)&&!s.render&&!s.template&&(s.template=r.innerHTML),r.innerHTML="";const o=t(r,!1,ux(r));return r instanceof Element&&(r.removeAttribute("v-cloak"),r.setAttribute("data-v-app","")),o},e};function ux(n){if(n instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&n instanceof MathMLElement)return"mathml"}function fx(n){return Rt(n)?document.querySelector(n):n}function dx(n){return{all:n=n||new Map,on:function(e,t){var i=n.get(e);i?i.push(t):n.set(e,[t])},off:function(e,t){var i=n.get(e);i&&(t?i.splice(i.indexOf(t)>>>0,1):n.set(e,[]))},emit:function(e,t){var i=n.get(e);i&&i.slice().map(function(r){r(t)}),(i=n.get("*"))&&i.slice().map(function(r){r(e,t)})}}}const gm=dx();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const hf="166",hx=0,Nd=1,px=2,_m=1,mx=2,xi=3,ar=0,on=1,bi=2,er=0,Ps=1,$c=2,Od=3,kd=4,gx=5,Ur=100,_x=101,vx=102,xx=103,yx=104,Sx=200,Mx=201,bx=202,Ex=203,qc=204,Yc=205,wx=206,Tx=207,Ax=208,Cx=209,Rx=210,Px=211,Lx=212,Ix=213,Dx=214,Ux=0,Fx=1,Nx=2,ja=3,Ox=4,kx=5,Bx=6,zx=7,vm=0,Vx=1,Hx=2,tr=0,Gx=1,Wx=2,Xx=3,$x=4,qx=5,Yx=6,jx=7,xm=300,ks=301,Bs=302,jc=303,Kc=304,Rl=306,Zc=1e3,Nr=1001,Jc=1002,sn=1003,Kx=1004,na=1005,Wn=1006,ql=1007,Or=1008,Pi=1009,ym=1010,Sm=1011,To=1012,pf=1013,Yr=1014,Ei=1015,Bo=1016,mf=1017,gf=1018,zs=1020,Mm=35902,bm=1021,Em=1022,Xn=1023,wm=1024,Tm=1025,Ls=1026,Vs=1027,Am=1028,_f=1029,Cm=1030,vf=1031,xf=1033,Fa=33776,Na=33777,Oa=33778,ka=33779,Qc=35840,eu=35841,tu=35842,nu=35843,iu=36196,ru=37492,su=37496,ou=37808,au=37809,lu=37810,cu=37811,uu=37812,fu=37813,du=37814,hu=37815,pu=37816,mu=37817,gu=37818,_u=37819,vu=37820,xu=37821,Ba=36492,yu=36494,Su=36495,Rm=36283,Mu=36284,bu=36285,Eu=36286,Zx=3200,Jx=3201,Qx=0,ey=1,Yi="",Qn="srgb",hr="srgb-linear",yf="display-p3",Pl="display-p3-linear",Ka="linear",ft="srgb",Za="rec709",Ja="p3",is=7680,Bd=519,ty=512,ny=513,iy=514,Pm=515,ry=516,sy=517,oy=518,ay=519,zd=35044,Vd="300 es",wi=2e3,Qa=2001;class Zs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yl=Math.PI/180,wu=180/Math.PI;function zo(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Vt[n&255]+Vt[n>>8&255]+Vt[n>>16&255]+Vt[n>>24&255]+"-"+Vt[e&255]+Vt[e>>8&255]+"-"+Vt[e>>16&15|64]+Vt[e>>24&255]+"-"+Vt[t&63|128]+Vt[t>>8&255]+"-"+Vt[t>>16&255]+Vt[t>>24&255]+Vt[i&255]+Vt[i>>8&255]+Vt[i>>16&255]+Vt[i>>24&255]).toLowerCase()}function rn(n,e,t){return Math.max(e,Math.min(t,n))}function ly(n,e){return(n%e+e)%e}function jl(n,e,t){return(1-t)*n+t*e}function eo(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function tn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class nt{constructor(e=0,t=0){nt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(rn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class qe{constructor(e,t,i,r,s,o,a,l,c){qe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],d=i[2],p=i[5],v=i[8],g=r[0],m=r[3],h=r[6],x=r[1],_=r[4],S=r[7],T=r[2],E=r[5],A=r[8];return s[0]=o*g+a*x+l*T,s[3]=o*m+a*_+l*E,s[6]=o*h+a*S+l*A,s[1]=c*g+u*x+f*T,s[4]=c*m+u*_+f*E,s[7]=c*h+u*S+f*A,s[2]=d*g+p*x+v*T,s[5]=d*m+p*_+v*E,s[8]=d*h+p*S+v*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,d=a*l-u*s,p=c*s-o*l,v=t*f+i*d+r*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/v;return e[0]=f*g,e[1]=(r*c-u*i)*g,e[2]=(a*i-r*o)*g,e[3]=d*g,e[4]=(u*t-r*l)*g,e[5]=(r*s-a*t)*g,e[6]=p*g,e[7]=(i*l-c*t)*g,e[8]=(o*t-i*s)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Kl.makeScale(e,t)),this}rotate(e){return this.premultiply(Kl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Kl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Kl=new qe;function Lm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function el(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function cy(){const n=el("canvas");return n.style.display="block",n}const Hd={};function Im(n){n in Hd||(Hd[n]=!0,console.warn(n))}function uy(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const Gd=new qe().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Wd=new qe().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ia={[hr]:{transfer:Ka,primaries:Za,toReference:n=>n,fromReference:n=>n},[Qn]:{transfer:ft,primaries:Za,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Pl]:{transfer:Ka,primaries:Ja,toReference:n=>n.applyMatrix3(Wd),fromReference:n=>n.applyMatrix3(Gd)},[yf]:{transfer:ft,primaries:Ja,toReference:n=>n.convertSRGBToLinear().applyMatrix3(Wd),fromReference:n=>n.applyMatrix3(Gd).convertLinearToSRGB()}},fy=new Set([hr,Pl]),lt={enabled:!0,_workingColorSpace:hr,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!fy.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;const i=ia[e].toReference,r=ia[t].fromReference;return r(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return ia[n].primaries},getTransfer:function(n){return n===Yi?Ka:ia[n].transfer}};function Is(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Zl(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let rs;class dy{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{rs===void 0&&(rs=el("canvas")),rs.width=e.width,rs.height=e.height;const i=rs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=rs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=el("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Is(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Is(t[i]/255)*255):t[i]=Is(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let hy=0;class Dm{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hy++}),this.uuid=zo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Jl(r[o].image)):s.push(Jl(r[o]))}else s=Jl(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Jl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?dy.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let py=0;class an extends Zs{constructor(e=an.DEFAULT_IMAGE,t=an.DEFAULT_MAPPING,i=Nr,r=Nr,s=Wn,o=Or,a=Xn,l=Pi,c=an.DEFAULT_ANISOTROPY,u=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:py++}),this.uuid=zo(),this.name="",this.source=new Dm(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zc:e.x=e.x-Math.floor(e.x);break;case Nr:e.x=e.x<0?0:1;break;case Jc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zc:e.y=e.y-Math.floor(e.y);break;case Nr:e.y=e.y<0?0:1;break;case Jc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=xm;an.DEFAULT_ANISOTROPY=1;class Ft{constructor(e=0,t=0,i=0,r=1){Ft.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],f=l[8],d=l[1],p=l[5],v=l[9],g=l[2],m=l[6],h=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-g)<.01&&Math.abs(v-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+g)<.1&&Math.abs(v+m)<.1&&Math.abs(c+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(c+1)/2,S=(p+1)/2,T=(h+1)/2,E=(u+d)/4,A=(f+g)/4,P=(v+m)/4;return _>S&&_>T?_<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(_),r=E/i,s=A/i):S>T?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=E/r,s=P/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=A/s,r=P/s),this.set(i,r,s,t),this}let x=Math.sqrt((m-v)*(m-v)+(f-g)*(f-g)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(m-v)/x,this.y=(f-g)/x,this.z=(d-u)/x,this.w=Math.acos((c+p+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class my extends Zs{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ft(0,0,e,t),this.scissorTest=!1,this.viewport=new Ft(0,0,e,t);const r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new an(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Dm(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class lr extends my{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Um extends an{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=sn,this.minFilter=sn,this.wrapR=Nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class gy extends an{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=sn,this.minFilter=sn,this.wrapR=Nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Vo{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],f=i[r+3];const d=s[o+0],p=s[o+1],v=s[o+2],g=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=v,e[t+3]=g;return}if(f!==g||l!==d||c!==p||u!==v){let m=1-a;const h=l*d+c*p+u*v+f*g,x=h>=0?1:-1,_=1-h*h;if(_>Number.EPSILON){const T=Math.sqrt(_),E=Math.atan2(T,h*x);m=Math.sin(m*E)/T,a=Math.sin(a*E)/T}const S=a*x;if(l=l*m+d*S,c=c*m+p*S,u=u*m+v*S,f=f*m+g*S,m===1-a){const T=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=T,c*=T,u*=T,f*=T}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],f=s[o],d=s[o+1],p=s[o+2],v=s[o+3];return e[t]=a*v+u*f+l*p-c*d,e[t+1]=l*v+u*d+c*f-a*p,e[t+2]=c*v+u*p+a*d-l*f,e[t+3]=u*v-a*f-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),f=a(s/2),d=l(i/2),p=l(r/2),v=l(s/2);switch(o){case"XYZ":this._x=d*u*f+c*p*v,this._y=c*p*f-d*u*v,this._z=c*u*v+d*p*f,this._w=c*u*f-d*p*v;break;case"YXZ":this._x=d*u*f+c*p*v,this._y=c*p*f-d*u*v,this._z=c*u*v-d*p*f,this._w=c*u*f+d*p*v;break;case"ZXY":this._x=d*u*f-c*p*v,this._y=c*p*f+d*u*v,this._z=c*u*v+d*p*f,this._w=c*u*f-d*p*v;break;case"ZYX":this._x=d*u*f-c*p*v,this._y=c*p*f+d*u*v,this._z=c*u*v-d*p*f,this._w=c*u*f+d*p*v;break;case"YZX":this._x=d*u*f+c*p*v,this._y=c*p*f+d*u*v,this._z=c*u*v-d*p*f,this._w=c*u*f-d*p*v;break;case"XZY":this._x=d*u*f-c*p*v,this._y=c*p*f-d*u*v,this._z=c*u*v+d*p*f,this._w=c*u*f+d*p*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],d=i+a+f;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(i>a&&i>f){const p=2*Math.sqrt(1+i-a-f);this._w=(u-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>f){const p=2*Math.sqrt(1+a-i-f);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+f-i-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rn(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ne{constructor(e=0,t=0,i=0){ne.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xd.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+l*c+o*f-a*u,this.y=i+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ql.copy(this).projectOnVector(e),this.sub(Ql)}reflect(e){return this.sub(Ql.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(rn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ql=new ne,Xd=new Vo;class Ho{constructor(e=new ne(1/0,1/0,1/0),t=new ne(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Bn):Bn.fromBufferAttribute(s,o),Bn.applyMatrix4(e.matrixWorld),this.expandByPoint(Bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ra.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ra.copy(i.boundingBox)),ra.applyMatrix4(e.matrixWorld),this.union(ra)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Bn),Bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(to),sa.subVectors(this.max,to),ss.subVectors(e.a,to),os.subVectors(e.b,to),as.subVectors(e.c,to),Bi.subVectors(os,ss),zi.subVectors(as,os),xr.subVectors(ss,as);let t=[0,-Bi.z,Bi.y,0,-zi.z,zi.y,0,-xr.z,xr.y,Bi.z,0,-Bi.x,zi.z,0,-zi.x,xr.z,0,-xr.x,-Bi.y,Bi.x,0,-zi.y,zi.x,0,-xr.y,xr.x,0];return!ec(t,ss,os,as,sa)||(t=[1,0,0,0,1,0,0,0,1],!ec(t,ss,os,as,sa))?!1:(oa.crossVectors(Bi,zi),t=[oa.x,oa.y,oa.z],ec(t,ss,os,as,sa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const pi=[new ne,new ne,new ne,new ne,new ne,new ne,new ne,new ne],Bn=new ne,ra=new Ho,ss=new ne,os=new ne,as=new ne,Bi=new ne,zi=new ne,xr=new ne,to=new ne,sa=new ne,oa=new ne,yr=new ne;function ec(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){yr.fromArray(n,s);const a=r.x*Math.abs(yr.x)+r.y*Math.abs(yr.y)+r.z*Math.abs(yr.z),l=e.dot(yr),c=t.dot(yr),u=i.dot(yr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const _y=new Ho,no=new ne,tc=new ne;class Sf{constructor(e=new ne,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):_y.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;no.subVectors(e,this.center);const t=no.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(no,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(tc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(no.copy(e.center).add(tc)),this.expandByPoint(no.copy(e.center).sub(tc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const mi=new ne,nc=new ne,aa=new ne,Vi=new ne,ic=new ne,la=new ne,rc=new ne;class vy{constructor(e=new ne,t=new ne(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mi.copy(this.origin).addScaledVector(this.direction,t),mi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){nc.copy(e).add(t).multiplyScalar(.5),aa.copy(t).sub(e).normalize(),Vi.copy(this.origin).sub(nc);const s=e.distanceTo(t)*.5,o=-this.direction.dot(aa),a=Vi.dot(this.direction),l=-Vi.dot(aa),c=Vi.lengthSq(),u=Math.abs(1-o*o);let f,d,p,v;if(u>0)if(f=o*l-a,d=o*a-l,v=s*u,f>=0)if(d>=-v)if(d<=v){const g=1/u;f*=g,d*=g,p=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d<=-v?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-l),s),p=-f*f+d*(d+2*l)+c):d<=v?(f=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-l),s),p=-f*f+d*(d+2*l)+c);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(nc).addScaledVector(aa,d),p}intersectSphere(e,t){mi.subVectors(e.center,this.origin);const i=mi.dot(this.direction),r=mi.dot(mi)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,mi)!==null}intersectTriangle(e,t,i,r,s){ic.subVectors(t,e),la.subVectors(i,e),rc.crossVectors(ic,la);let o=this.direction.dot(rc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Vi.subVectors(this.origin,e);const l=a*this.direction.dot(la.crossVectors(Vi,la));if(l<0)return null;const c=a*this.direction.dot(ic.cross(Vi));if(c<0||l+c>o)return null;const u=-a*Vi.dot(rc);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Pt{constructor(e,t,i,r,s,o,a,l,c,u,f,d,p,v,g,m){Pt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,f,d,p,v,g,m)}set(e,t,i,r,s,o,a,l,c,u,f,d,p,v,g,m){const h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=r,h[1]=s,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=u,h[10]=f,h[14]=d,h[3]=p,h[7]=v,h[11]=g,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Pt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/ls.setFromMatrixColumn(e,0).length(),s=1/ls.setFromMatrixColumn(e,1).length(),o=1/ls.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const d=o*u,p=o*f,v=a*u,g=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=p+v*c,t[5]=d-g*c,t[9]=-a*l,t[2]=g-d*c,t[6]=v+p*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*u,p=l*f,v=c*u,g=c*f;t[0]=d+g*a,t[4]=v*a-p,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=p*a-v,t[6]=g+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*u,p=l*f,v=c*u,g=c*f;t[0]=d-g*a,t[4]=-o*f,t[8]=v+p*a,t[1]=p+v*a,t[5]=o*u,t[9]=g-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*u,p=o*f,v=a*u,g=a*f;t[0]=l*u,t[4]=v*c-p,t[8]=d*c+g,t[1]=l*f,t[5]=g*c+d,t[9]=p*c-v,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,p=o*c,v=a*l,g=a*c;t[0]=l*u,t[4]=g-d*f,t[8]=v*f+p,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*f+v,t[10]=d-g*f}else if(e.order==="XZY"){const d=o*l,p=o*c,v=a*l,g=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=d*f+g,t[5]=o*u,t[9]=p*f-v,t[2]=v*f-p,t[6]=a*u,t[10]=g*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xy,e,yy)}lookAt(e,t,i){const r=this.elements;return _n.subVectors(e,t),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Hi.crossVectors(i,_n),Hi.lengthSq()===0&&(Math.abs(i.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Hi.crossVectors(i,_n)),Hi.normalize(),ca.crossVectors(_n,Hi),r[0]=Hi.x,r[4]=ca.x,r[8]=_n.x,r[1]=Hi.y,r[5]=ca.y,r[9]=_n.y,r[2]=Hi.z,r[6]=ca.z,r[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],d=i[9],p=i[13],v=i[2],g=i[6],m=i[10],h=i[14],x=i[3],_=i[7],S=i[11],T=i[15],E=r[0],A=r[4],P=r[8],b=r[12],w=r[1],I=r[5],Y=r[9],V=r[13],K=r[2],ie=r[6],$=r[10],te=r[14],B=r[3],fe=r[7],pe=r[11],ge=r[15];return s[0]=o*E+a*w+l*K+c*B,s[4]=o*A+a*I+l*ie+c*fe,s[8]=o*P+a*Y+l*$+c*pe,s[12]=o*b+a*V+l*te+c*ge,s[1]=u*E+f*w+d*K+p*B,s[5]=u*A+f*I+d*ie+p*fe,s[9]=u*P+f*Y+d*$+p*pe,s[13]=u*b+f*V+d*te+p*ge,s[2]=v*E+g*w+m*K+h*B,s[6]=v*A+g*I+m*ie+h*fe,s[10]=v*P+g*Y+m*$+h*pe,s[14]=v*b+g*V+m*te+h*ge,s[3]=x*E+_*w+S*K+T*B,s[7]=x*A+_*I+S*ie+T*fe,s[11]=x*P+_*Y+S*$+T*pe,s[15]=x*b+_*V+S*te+T*ge,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],d=e[10],p=e[14],v=e[3],g=e[7],m=e[11],h=e[15];return v*(+s*l*f-r*c*f-s*a*d+i*c*d+r*a*p-i*l*p)+g*(+t*l*p-t*c*d+s*o*d-r*o*p+r*c*u-s*l*u)+m*(+t*c*f-t*a*p-s*o*f+i*o*p+s*a*u-i*c*u)+h*(-r*a*u-t*l*f+t*a*d+r*o*f-i*o*d+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],d=e[10],p=e[11],v=e[12],g=e[13],m=e[14],h=e[15],x=f*m*c-g*d*c+g*l*p-a*m*p-f*l*h+a*d*h,_=v*d*c-u*m*c-v*l*p+o*m*p+u*l*h-o*d*h,S=u*g*c-v*f*c+v*a*p-o*g*p-u*a*h+o*f*h,T=v*f*l-u*g*l-v*a*d+o*g*d+u*a*m-o*f*m,E=t*x+i*_+r*S+s*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/E;return e[0]=x*A,e[1]=(g*d*s-f*m*s-g*r*p+i*m*p+f*r*h-i*d*h)*A,e[2]=(a*m*s-g*l*s+g*r*c-i*m*c-a*r*h+i*l*h)*A,e[3]=(f*l*s-a*d*s-f*r*c+i*d*c+a*r*p-i*l*p)*A,e[4]=_*A,e[5]=(u*m*s-v*d*s+v*r*p-t*m*p-u*r*h+t*d*h)*A,e[6]=(v*l*s-o*m*s-v*r*c+t*m*c+o*r*h-t*l*h)*A,e[7]=(o*d*s-u*l*s+u*r*c-t*d*c-o*r*p+t*l*p)*A,e[8]=S*A,e[9]=(v*f*s-u*g*s-v*i*p+t*g*p+u*i*h-t*f*h)*A,e[10]=(o*g*s-v*a*s+v*i*c-t*g*c-o*i*h+t*a*h)*A,e[11]=(u*a*s-o*f*s-u*i*c+t*f*c+o*i*p-t*a*p)*A,e[12]=T*A,e[13]=(u*g*r-v*f*r+v*i*d-t*g*d-u*i*m+t*f*m)*A,e[14]=(v*a*r-o*g*r-v*i*l+t*g*l+o*i*m-t*a*m)*A,e[15]=(o*f*r-u*a*r+u*i*l-t*f*l-o*i*d+t*a*d)*A,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,f=a+a,d=s*c,p=s*u,v=s*f,g=o*u,m=o*f,h=a*f,x=l*c,_=l*u,S=l*f,T=i.x,E=i.y,A=i.z;return r[0]=(1-(g+h))*T,r[1]=(p+S)*T,r[2]=(v-_)*T,r[3]=0,r[4]=(p-S)*E,r[5]=(1-(d+h))*E,r[6]=(m+x)*E,r[7]=0,r[8]=(v+_)*A,r[9]=(m-x)*A,r[10]=(1-(d+g))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=ls.set(r[0],r[1],r[2]).length();const o=ls.set(r[4],r[5],r[6]).length(),a=ls.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],zn.copy(this);const c=1/s,u=1/o,f=1/a;return zn.elements[0]*=c,zn.elements[1]*=c,zn.elements[2]*=c,zn.elements[4]*=u,zn.elements[5]*=u,zn.elements[6]*=u,zn.elements[8]*=f,zn.elements[9]*=f,zn.elements[10]*=f,t.setFromRotationMatrix(zn),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=wi){const l=this.elements,c=2*s/(t-e),u=2*s/(i-r),f=(t+e)/(t-e),d=(i+r)/(i-r);let p,v;if(a===wi)p=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===Qa)p=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=wi){const l=this.elements,c=1/(t-e),u=1/(i-r),f=1/(o-s),d=(t+e)*c,p=(i+r)*u;let v,g;if(a===wi)v=(o+s)*f,g=-2*f;else if(a===Qa)v=s*f,g=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=g,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const ls=new ne,zn=new Pt,xy=new ne(0,0,0),yy=new ne(1,1,1),Hi=new ne,ca=new ne,_n=new ne,$d=new Pt,qd=new Vo;class Li{constructor(e=0,t=0,i=0,r=Li.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(rn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(rn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-rn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(rn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-rn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return $d.makeRotationFromQuaternion(e),this.setFromRotationMatrix($d,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qd.setFromEuler(this),this.setFromQuaternion(qd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Li.DEFAULT_ORDER="XYZ";class Fm{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Sy=0;const Yd=new ne,cs=new Vo,gi=new Pt,ua=new ne,io=new ne,My=new ne,by=new Vo,jd=new ne(1,0,0),Kd=new ne(0,1,0),Zd=new ne(0,0,1),Jd={type:"added"},Ey={type:"removed"},us={type:"childadded",child:null},sc={type:"childremoved",child:null};class wn extends Zs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sy++}),this.uuid=zo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=wn.DEFAULT_UP.clone();const e=new ne,t=new Li,i=new Vo,r=new ne(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Pt},normalMatrix:{value:new qe}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=wn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return cs.setFromAxisAngle(e,t),this.quaternion.multiply(cs),this}rotateOnWorldAxis(e,t){return cs.setFromAxisAngle(e,t),this.quaternion.premultiply(cs),this}rotateX(e){return this.rotateOnAxis(jd,e)}rotateY(e){return this.rotateOnAxis(Kd,e)}rotateZ(e){return this.rotateOnAxis(Zd,e)}translateOnAxis(e,t){return Yd.copy(e).applyQuaternion(this.quaternion),this.position.add(Yd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jd,e)}translateY(e){return this.translateOnAxis(Kd,e)}translateZ(e){return this.translateOnAxis(Zd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ua.copy(e):ua.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(io,ua,this.up):gi.lookAt(ua,io,this.up),this.quaternion.setFromRotationMatrix(gi),r&&(gi.extractRotation(r.matrixWorld),cs.setFromRotationMatrix(gi),this.quaternion.premultiply(cs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jd),us.child=e,this.dispatchEvent(us),us.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ey),sc.child=e,this.dispatchEvent(sc),sc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jd),us.child=e,this.dispatchEvent(us),us.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,e,My),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,by,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),d=o(e.skeletons),p=o(e.animations),v=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),v.length>0&&(i.nodes=v)}return i.object=r,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}wn.DEFAULT_UP=new ne(0,1,0);wn.DEFAULT_MATRIX_AUTO_UPDATE=!0;wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Vn=new ne,_i=new ne,oc=new ne,vi=new ne,fs=new ne,ds=new ne,Qd=new ne,ac=new ne,lc=new ne,cc=new ne;class si{constructor(e=new ne,t=new ne,i=new ne){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Vn.subVectors(e,t),r.cross(Vn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Vn.subVectors(r,t),_i.subVectors(i,t),oc.subVectors(e,t);const o=Vn.dot(Vn),a=Vn.dot(_i),l=Vn.dot(oc),c=_i.dot(_i),u=_i.dot(oc),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;const d=1/f,p=(c*l-a*u)*d,v=(o*u-a*l)*d;return s.set(1-p-v,v,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,vi.x),l.addScaledVector(o,vi.y),l.addScaledVector(a,vi.z),l)}static isFrontFacing(e,t,i,r){return Vn.subVectors(i,t),_i.subVectors(e,t),Vn.cross(_i).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),Vn.cross(_i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return si.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return si.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return si.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return si.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return si.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;fs.subVectors(r,i),ds.subVectors(s,i),ac.subVectors(e,i);const l=fs.dot(ac),c=ds.dot(ac);if(l<=0&&c<=0)return t.copy(i);lc.subVectors(e,r);const u=fs.dot(lc),f=ds.dot(lc);if(u>=0&&f<=u)return t.copy(r);const d=l*f-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(fs,o);cc.subVectors(e,s);const p=fs.dot(cc),v=ds.dot(cc);if(v>=0&&p<=v)return t.copy(s);const g=p*c-l*v;if(g<=0&&c>=0&&v<=0)return a=c/(c-v),t.copy(i).addScaledVector(ds,a);const m=u*v-p*f;if(m<=0&&f-u>=0&&p-v>=0)return Qd.subVectors(s,r),a=(f-u)/(f-u+(p-v)),t.copy(r).addScaledVector(Qd,a);const h=1/(m+g+d);return o=g*h,a=d*h,t.copy(i).addScaledVector(fs,o).addScaledVector(ds,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Nm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},fa={h:0,s:0,l:0};function uc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Xe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=lt.workingColorSpace){return this.r=e,this.g=t,this.b=i,lt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=lt.workingColorSpace){if(e=ly(e,1),t=rn(t,0,1),i=rn(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=uc(o,s,e+1/3),this.g=uc(o,s,e),this.b=uc(o,s,e-1/3)}return lt.toWorkingColorSpace(this,r),this}setStyle(e,t=Qn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qn){const i=Nm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Is(e.r),this.g=Is(e.g),this.b=Is(e.b),this}copyLinearToSRGB(e){return this.r=Zl(e.r),this.g=Zl(e.g),this.b=Zl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qn){return lt.fromWorkingColorSpace(Ht.copy(this),e),Math.round(rn(Ht.r*255,0,255))*65536+Math.round(rn(Ht.g*255,0,255))*256+Math.round(rn(Ht.b*255,0,255))}getHexString(e=Qn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.fromWorkingColorSpace(Ht.copy(this),t);const i=Ht.r,r=Ht.g,s=Ht.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=lt.workingColorSpace){return lt.fromWorkingColorSpace(Ht.copy(this),t),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=Qn){lt.fromWorkingColorSpace(Ht.copy(this),e);const t=Ht.r,i=Ht.g,r=Ht.b;return e!==Qn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Gi),this.setHSL(Gi.h+e,Gi.s+t,Gi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Gi),e.getHSL(fa);const i=jl(Gi.h,fa.h,t),r=jl(Gi.s,fa.s,t),s=jl(Gi.l,fa.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ht=new Xe;Xe.NAMES=Nm;let wy=0;class Ll extends Zs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wy++}),this.uuid=zo(),this.name="",this.type="Material",this.blending=Ps,this.side=ar,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qc,this.blendDst=Yc,this.blendEquation=Ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=ja,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=is,this.stencilZFail=is,this.stencilZPass=is,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ps&&(i.blending=this.blending),this.side!==ar&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==qc&&(i.blendSrc=this.blendSrc),this.blendDst!==Yc&&(i.blendDst=this.blendDst),this.blendEquation!==Ur&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ja&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==is&&(i.stencilFail=this.stencilFail),this.stencilZFail!==is&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==is&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}onBeforeRender(){console.warn("Material: onBeforeRender() has been removed.")}}class Om extends Ll{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=vm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const At=new ne,da=new nt;class ci{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=zd,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ei,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return Im("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)da.fromBufferAttribute(this,t),da.applyMatrix3(e),this.setXY(t,da.x,da.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=eo(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=tn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=eo(t,this.array)),t}setX(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=eo(t,this.array)),t}setY(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=eo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=eo(t,this.array)),t}setW(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),i=tn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),i=tn(i,this.array),r=tn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),i=tn(i,this.array),r=tn(r,this.array),s=tn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==zd&&(e.usage=this.usage),e}}class km extends ci{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Bm extends ci{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Vr extends ci{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Ty=0;const Rn=new Pt,fc=new wn,hs=new ne,vn=new Ho,ro=new Ho,Dt=new ne;class Qr extends Zs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ty++}),this.uuid=zo(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Lm(e)?Bm:km)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new qe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Rn.makeRotationFromQuaternion(e),this.applyMatrix4(Rn),this}rotateX(e){return Rn.makeRotationX(e),this.applyMatrix4(Rn),this}rotateY(e){return Rn.makeRotationY(e),this.applyMatrix4(Rn),this}rotateZ(e){return Rn.makeRotationZ(e),this.applyMatrix4(Rn),this}translate(e,t,i){return Rn.makeTranslation(e,t,i),this.applyMatrix4(Rn),this}scale(e,t,i){return Rn.makeScale(e,t,i),this.applyMatrix4(Rn),this}lookAt(e){return fc.lookAt(e),fc.updateMatrix(),this.applyMatrix4(fc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(e){const t=[];for(let i=0,r=e.length;i<r;i++){const s=e[i];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Vr(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ho);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ne(-1/0,-1/0,-1/0),new ne(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];vn.setFromBufferAttribute(s),this.morphTargetsRelative?(Dt.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(Dt),Dt.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Dt)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sf);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ne,1/0);return}if(e){const i=this.boundingSphere.center;if(vn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];ro.setFromBufferAttribute(a),this.morphTargetsRelative?(Dt.addVectors(vn.min,ro.min),vn.expandByPoint(Dt),Dt.addVectors(vn.max,ro.max),vn.expandByPoint(Dt)):(vn.expandByPoint(ro.min),vn.expandByPoint(ro.max))}vn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Dt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Dt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Dt.fromBufferAttribute(a,c),l&&(hs.fromBufferAttribute(e,c),Dt.add(hs)),r=Math.max(r,i.distanceToSquared(Dt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ci(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<i.count;P++)a[P]=new ne,l[P]=new ne;const c=new ne,u=new ne,f=new ne,d=new nt,p=new nt,v=new nt,g=new ne,m=new ne;function h(P,b,w){c.fromBufferAttribute(i,P),u.fromBufferAttribute(i,b),f.fromBufferAttribute(i,w),d.fromBufferAttribute(s,P),p.fromBufferAttribute(s,b),v.fromBufferAttribute(s,w),u.sub(c),f.sub(c),p.sub(d),v.sub(d);const I=1/(p.x*v.y-v.x*p.y);isFinite(I)&&(g.copy(u).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(I),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(I),a[P].add(g),a[b].add(g),a[w].add(g),l[P].add(m),l[b].add(m),l[w].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let P=0,b=x.length;P<b;++P){const w=x[P],I=w.start,Y=w.count;for(let V=I,K=I+Y;V<K;V+=3)h(e.getX(V+0),e.getX(V+1),e.getX(V+2))}const _=new ne,S=new ne,T=new ne,E=new ne;function A(P){T.fromBufferAttribute(r,P),E.copy(T);const b=a[P];_.copy(b),_.sub(T.multiplyScalar(T.dot(b))).normalize(),S.crossVectors(E,b);const I=S.dot(l[P])<0?-1:1;o.setXYZW(P,_.x,_.y,_.z,I)}for(let P=0,b=x.length;P<b;++P){const w=x[P],I=w.start,Y=w.count;for(let V=I,K=I+Y;V<K;V+=3)A(e.getX(V+0)),A(e.getX(V+1)),A(e.getX(V+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ci(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const r=new ne,s=new ne,o=new ne,a=new ne,l=new ne,c=new ne,u=new ne,f=new ne;if(e)for(let d=0,p=e.count;d<p;d+=3){const v=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,v),s.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(i,v),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Dt.fromBufferAttribute(e,t),Dt.normalize(),e.setXYZ(t,Dt.x,Dt.y,Dt.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,f=a.normalized,d=new c.constructor(l.length*u);let p=0,v=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?p=l[g]*a.data.stride+a.offset:p=l[g]*u;for(let h=0;h<u;h++)d[v++]=c[p++]}return new ci(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Qr,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){const d=c[u],p=e(d,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){const p=c[f];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],f=s[c];for(let d=0,p=f.length;d<p;d++)u.push(f[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const eh=new Pt,Sr=new vy,ha=new Sf,th=new ne,ps=new ne,ms=new ne,gs=new ne,dc=new ne,pa=new ne,ma=new nt,ga=new nt,_a=new nt,nh=new ne,ih=new ne,rh=new ne,va=new ne,xa=new ne;class Dn extends wn{constructor(e=new Qr,t=new Om){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){pa.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],f=s[l];u!==0&&(dc.fromBufferAttribute(f,e),o?pa.addScaledVector(dc,u):pa.addScaledVector(dc.sub(t),u))}t.add(pa)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ha.copy(i.boundingSphere),ha.applyMatrix4(s),Sr.copy(e.ray).recast(e.near),!(ha.containsPoint(Sr.origin)===!1&&(Sr.intersectSphere(ha,th)===null||Sr.origin.distanceToSquared(th)>(e.far-e.near)**2))&&(eh.copy(s).invert(),Sr.copy(e.ray).applyMatrix4(eh),!(i.boundingBox!==null&&Sr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Sr)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,g=d.length;v<g;v++){const m=d[v],h=o[m.materialIndex],x=Math.max(m.start,p.start),_=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let S=x,T=_;S<T;S+=3){const E=a.getX(S),A=a.getX(S+1),P=a.getX(S+2);r=ya(this,h,e,i,c,u,f,E,A,P),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const v=Math.max(0,p.start),g=Math.min(a.count,p.start+p.count);for(let m=v,h=g;m<h;m+=3){const x=a.getX(m),_=a.getX(m+1),S=a.getX(m+2);r=ya(this,o,e,i,c,u,f,x,_,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,g=d.length;v<g;v++){const m=d[v],h=o[m.materialIndex],x=Math.max(m.start,p.start),_=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let S=x,T=_;S<T;S+=3){const E=S,A=S+1,P=S+2;r=ya(this,h,e,i,c,u,f,E,A,P),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const v=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);for(let m=v,h=g;m<h;m+=3){const x=m,_=m+1,S=m+2;r=ya(this,o,e,i,c,u,f,x,_,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function Ay(n,e,t,i,r,s,o,a){let l;if(e.side===on?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===ar,a),l===null)return null;xa.copy(a),xa.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(xa);return c<t.near||c>t.far?null:{distance:c,point:xa.clone(),object:n}}function ya(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,ps),n.getVertexPosition(l,ms),n.getVertexPosition(c,gs);const u=Ay(n,e,t,i,ps,ms,gs,va);if(u){r&&(ma.fromBufferAttribute(r,a),ga.fromBufferAttribute(r,l),_a.fromBufferAttribute(r,c),u.uv=si.getInterpolation(va,ps,ms,gs,ma,ga,_a,new nt)),s&&(ma.fromBufferAttribute(s,a),ga.fromBufferAttribute(s,l),_a.fromBufferAttribute(s,c),u.uv1=si.getInterpolation(va,ps,ms,gs,ma,ga,_a,new nt)),o&&(nh.fromBufferAttribute(o,a),ih.fromBufferAttribute(o,l),rh.fromBufferAttribute(o,c),u.normal=si.getInterpolation(va,ps,ms,gs,nh,ih,rh,new ne),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new ne,materialIndex:0};si.getNormal(ps,ms,gs,f.normal),u.face=f}return u}class Go extends Qr{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],f=[];let d=0,p=0;v("z","y","x",-1,-1,i,t,e,o,s,0),v("z","y","x",1,-1,i,t,-e,o,s,1),v("x","z","y",1,1,e,i,t,r,o,2),v("x","z","y",1,-1,e,i,-t,r,o,3),v("x","y","z",1,-1,e,t,i,r,s,4),v("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Vr(c,3)),this.setAttribute("normal",new Vr(u,3)),this.setAttribute("uv",new Vr(f,2));function v(g,m,h,x,_,S,T,E,A,P,b){const w=S/A,I=T/P,Y=S/2,V=T/2,K=E/2,ie=A+1,$=P+1;let te=0,B=0;const fe=new ne;for(let pe=0;pe<$;pe++){const ge=pe*I-V;for(let Se=0;Se<ie;Se++){const Ge=Se*w-Y;fe[g]=Ge*x,fe[m]=ge*_,fe[h]=K,c.push(fe.x,fe.y,fe.z),fe[g]=0,fe[m]=0,fe[h]=E>0?1:-1,u.push(fe.x,fe.y,fe.z),f.push(Se/A),f.push(1-pe/P),te+=1}}for(let pe=0;pe<P;pe++)for(let ge=0;ge<A;ge++){const Se=d+ge+ie*pe,Ge=d+ge+ie*(pe+1),J=d+(ge+1)+ie*(pe+1),ue=d+(ge+1)+ie*pe;l.push(Se,Ge,ue),l.push(Ge,J,ue),B+=6}a.addGroup(p,B,b),p+=B,d+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Go(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Hs(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Zt(n){const e={};for(let t=0;t<n.length;t++){const i=Hs(n[t]);for(const r in i)e[r]=i[r]}return e}function Cy(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function zm(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}const Ry={clone:Hs,merge:Zt};var Py=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ly=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Yn extends Ll{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Py,this.fragmentShader=Ly,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Hs(e.uniforms),this.uniformsGroups=Cy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Vm extends wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=wi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Wi=new ne,sh=new nt,oh=new nt;class yn extends Vm{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=wu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Yl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wu*2*Math.atan(Math.tan(Yl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z)}getViewSize(e,t){return this.getViewBounds(e,sh,oh),t.subVectors(oh,sh)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Yl*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const _s=-90,vs=1;class Iy extends wn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new yn(_s,vs,e,t);r.layers=this.layers,this.add(r);const s=new yn(_s,vs,e,t);s.layers=this.layers,this.add(s);const o=new yn(_s,vs,e,t);o.layers=this.layers,this.add(o);const a=new yn(_s,vs,e,t);a.layers=this.layers,this.add(a);const l=new yn(_s,vs,e,t);l.layers=this.layers,this.add(l);const c=new yn(_s,vs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===wi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Qa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(f,d,p),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class Hm extends an{constructor(e,t,i,r,s,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:ks,super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Dy extends lr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Hm(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Wn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Go(5,5,5),s=new Yn({name:"CubemapFromEquirect",uniforms:Hs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:on,blending:er});s.uniforms.tEquirect.value=t;const o=new Dn(r,s),a=t.minFilter;return t.minFilter===Or&&(t.minFilter=Wn),new Iy(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,r){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const hc=new ne,Uy=new ne,Fy=new qe;class Cr{constructor(e=new ne(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=hc.subVectors(i,t).cross(Uy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(hc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Fy.getNormalMatrix(e),r=this.coplanarPoint(hc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Mr=new Sf,Sa=new ne;class Gm{constructor(e=new Cr,t=new Cr,i=new Cr,r=new Cr,s=new Cr,o=new Cr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=wi){const i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],u=r[5],f=r[6],d=r[7],p=r[8],v=r[9],g=r[10],m=r[11],h=r[12],x=r[13],_=r[14],S=r[15];if(i[0].setComponents(l-s,d-c,m-p,S-h).normalize(),i[1].setComponents(l+s,d+c,m+p,S+h).normalize(),i[2].setComponents(l+o,d+u,m+v,S+x).normalize(),i[3].setComponents(l-o,d-u,m-v,S-x).normalize(),i[4].setComponents(l-a,d-f,m-g,S-_).normalize(),t===wi)i[5].setComponents(l+a,d+f,m+g,S+_).normalize();else if(t===Qa)i[5].setComponents(a,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Mr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Mr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Mr)}intersectsSprite(e){return Mr.center.set(0,0,0),Mr.radius=.7071067811865476,Mr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Mr)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Sa.x=r.normal.x>0?e.max.x:e.min.x,Sa.y=r.normal.y>0?e.max.y:e.min.y,Sa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Sa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Wm(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Ny(n){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,f=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){const u=l.array,f=l._updateRange,d=l.updateRanges;if(n.bindBuffer(c,a),f.count===-1&&d.length===0&&n.bufferSubData(c,0,u),d.length!==0){for(let p=0,v=d.length;p<v;p++){const g=d[p];n.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}f.count!==-1&&(n.bufferSubData(c,f.offset*u.BYTES_PER_ELEMENT,u,f.offset,f.count),f.count=-1),l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}class es extends Qr{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,f=e/a,d=t/l,p=[],v=[],g=[],m=[];for(let h=0;h<u;h++){const x=h*d-o;for(let _=0;_<c;_++){const S=_*f-s;v.push(S,-x,0),g.push(0,0,1),m.push(_/a),m.push(1-h/l)}}for(let h=0;h<l;h++)for(let x=0;x<a;x++){const _=x+c*h,S=x+c*(h+1),T=x+1+c*(h+1),E=x+1+c*h;p.push(_,S,E),p.push(S,T,E)}this.setIndex(p),this.setAttribute("position",new Vr(v,3)),this.setAttribute("normal",new Vr(g,3)),this.setAttribute("uv",new Vr(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new es(e.width,e.height,e.widthSegments,e.heightSegments)}}var Oy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ky=`#ifdef USE_ALPHAHASH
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
#endif`,By=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gy=`#ifdef USE_AOMAP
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
#endif`,Wy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xy=`#ifdef USE_BATCHING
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
#endif`,$y=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ky=`#ifdef USE_IRIDESCENCE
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
#endif`,Zy=`#ifdef USE_BUMPMAP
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
#endif`,Jy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,eS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nS=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,iS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,rS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,sS=`#if defined( USE_COLOR_ALPHA )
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
#endif`,oS=`#define PI 3.141592653589793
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
} // validated`,aS=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,lS=`vec3 transformedNormal = objectNormal;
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
#endif`,cS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,uS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hS="gl_FragColor = linearToOutputTexel( gl_FragColor );",pS=`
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
}`,mS=`#ifdef USE_ENVMAP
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
#endif`,gS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_S=`#ifdef USE_ENVMAP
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
#endif`,vS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xS=`#ifdef USE_ENVMAP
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
#endif`,yS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,SS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,MS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ES=`#ifdef USE_GRADIENTMAP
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
}`,wS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,TS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,AS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,CS=`uniform bool receiveShadow;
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
#endif`,RS=`#ifdef USE_ENVMAP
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
#endif`,PS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,LS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,IS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,DS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,US=`PhysicalMaterial material;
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
#endif`,FS=`struct PhysicalMaterial {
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
}`,NS=`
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
#endif`,OS=`#if defined( RE_IndirectDiffuse )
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
#endif`,kS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,BS=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zS=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,VS=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,HS=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,GS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,WS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,XS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$S=`#if defined( USE_POINTS_UV )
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
#endif`,qS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,YS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,KS=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ZS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,JS=`#ifdef USE_MORPHTARGETS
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
#endif`,QS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,nM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,sM=`#ifdef USE_NORMALMAP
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
#endif`,oM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,aM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,uM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_M=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,SM=`float getShadowMask() {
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
}`,MM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bM=`#ifdef USE_SKINNING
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
#endif`,EM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wM=`#ifdef USE_SKINNING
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
#endif`,TM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,AM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,CM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,RM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,PM=`#ifdef USE_TRANSMISSION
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
#endif`,LM=`#ifdef USE_TRANSMISSION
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
#endif`,IM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,DM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,UM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,FM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const NM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,OM=`uniform sampler2D t2D;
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
}`,kM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,BM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,zM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,VM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,HM=`#include <common>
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
}`,GM=`#if DEPTH_PACKING == 3200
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
}`,WM=`#define DISTANCE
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
}`,XM=`#define DISTANCE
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
}`,$M=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,YM=`uniform float scale;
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
}`,jM=`uniform vec3 diffuse;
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
}`,KM=`#include <common>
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
}`,ZM=`uniform vec3 diffuse;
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
}`,JM=`#define LAMBERT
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
}`,QM=`#define LAMBERT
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
}`,eb=`#define MATCAP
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
}`,tb=`#define MATCAP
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
}`,nb=`#define NORMAL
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
}`,ib=`#define NORMAL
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
}`,rb=`#define PHONG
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
}`,sb=`#define PHONG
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
}`,ob=`#define STANDARD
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
}`,ab=`#define STANDARD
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
}`,lb=`#define TOON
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
}`,cb=`#define TOON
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
}`,ub=`uniform float size;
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
}`,fb=`uniform vec3 diffuse;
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
}`,db=`#include <common>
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
}`,hb=`uniform vec3 color;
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
}`,pb=`uniform float rotation;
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
}`,mb=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:Oy,alphahash_pars_fragment:ky,alphamap_fragment:By,alphamap_pars_fragment:zy,alphatest_fragment:Vy,alphatest_pars_fragment:Hy,aomap_fragment:Gy,aomap_pars_fragment:Wy,batching_pars_vertex:Xy,batching_vertex:$y,begin_vertex:qy,beginnormal_vertex:Yy,bsdfs:jy,iridescence_fragment:Ky,bumpmap_pars_fragment:Zy,clipping_planes_fragment:Jy,clipping_planes_pars_fragment:Qy,clipping_planes_pars_vertex:eS,clipping_planes_vertex:tS,color_fragment:nS,color_pars_fragment:iS,color_pars_vertex:rS,color_vertex:sS,common:oS,cube_uv_reflection_fragment:aS,defaultnormal_vertex:lS,displacementmap_pars_vertex:cS,displacementmap_vertex:uS,emissivemap_fragment:fS,emissivemap_pars_fragment:dS,colorspace_fragment:hS,colorspace_pars_fragment:pS,envmap_fragment:mS,envmap_common_pars_fragment:gS,envmap_pars_fragment:_S,envmap_pars_vertex:vS,envmap_physical_pars_fragment:RS,envmap_vertex:xS,fog_vertex:yS,fog_pars_vertex:SS,fog_fragment:MS,fog_pars_fragment:bS,gradientmap_pars_fragment:ES,lightmap_pars_fragment:wS,lights_lambert_fragment:TS,lights_lambert_pars_fragment:AS,lights_pars_begin:CS,lights_toon_fragment:PS,lights_toon_pars_fragment:LS,lights_phong_fragment:IS,lights_phong_pars_fragment:DS,lights_physical_fragment:US,lights_physical_pars_fragment:FS,lights_fragment_begin:NS,lights_fragment_maps:OS,lights_fragment_end:kS,logdepthbuf_fragment:BS,logdepthbuf_pars_fragment:zS,logdepthbuf_pars_vertex:VS,logdepthbuf_vertex:HS,map_fragment:GS,map_pars_fragment:WS,map_particle_fragment:XS,map_particle_pars_fragment:$S,metalnessmap_fragment:qS,metalnessmap_pars_fragment:YS,morphinstance_vertex:jS,morphcolor_vertex:KS,morphnormal_vertex:ZS,morphtarget_pars_vertex:JS,morphtarget_vertex:QS,normal_fragment_begin:eM,normal_fragment_maps:tM,normal_pars_fragment:nM,normal_pars_vertex:iM,normal_vertex:rM,normalmap_pars_fragment:sM,clearcoat_normal_fragment_begin:oM,clearcoat_normal_fragment_maps:aM,clearcoat_pars_fragment:lM,iridescence_pars_fragment:cM,opaque_fragment:uM,packing:fM,premultiplied_alpha_fragment:dM,project_vertex:hM,dithering_fragment:pM,dithering_pars_fragment:mM,roughnessmap_fragment:gM,roughnessmap_pars_fragment:_M,shadowmap_pars_fragment:vM,shadowmap_pars_vertex:xM,shadowmap_vertex:yM,shadowmask_pars_fragment:SM,skinbase_vertex:MM,skinning_pars_vertex:bM,skinning_vertex:EM,skinnormal_vertex:wM,specularmap_fragment:TM,specularmap_pars_fragment:AM,tonemapping_fragment:CM,tonemapping_pars_fragment:RM,transmission_fragment:PM,transmission_pars_fragment:LM,uv_pars_fragment:IM,uv_pars_vertex:DM,uv_vertex:UM,worldpos_vertex:FM,background_vert:NM,background_frag:OM,backgroundCube_vert:kM,backgroundCube_frag:BM,cube_vert:zM,cube_frag:VM,depth_vert:HM,depth_frag:GM,distanceRGBA_vert:WM,distanceRGBA_frag:XM,equirect_vert:$M,equirect_frag:qM,linedashed_vert:YM,linedashed_frag:jM,meshbasic_vert:KM,meshbasic_frag:ZM,meshlambert_vert:JM,meshlambert_frag:QM,meshmatcap_vert:eb,meshmatcap_frag:tb,meshnormal_vert:nb,meshnormal_frag:ib,meshphong_vert:rb,meshphong_frag:sb,meshphysical_vert:ob,meshphysical_frag:ab,meshtoon_vert:lb,meshtoon_frag:cb,points_vert:ub,points_frag:fb,shadow_vert:db,shadow_frag:hb,sprite_vert:pb,sprite_frag:mb},Me={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},ni={basic:{uniforms:Zt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:Zt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Xe(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:Zt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:Zt([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:Zt([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new Xe(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:Zt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:Zt([Me.points,Me.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:Zt([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:Zt([Me.common,Me.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:Zt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:Zt([Me.sprite,Me.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:Zt([Me.common,Me.displacementmap,{referencePosition:{value:new ne},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:Zt([Me.lights,Me.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};ni.physical={uniforms:Zt([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};const Ma={r:0,b:0,g:0},br=new Li,gb=new Pt;function _b(n,e,t,i,r,s,o){const a=new Xe(0);let l=s===!0?0:1,c,u,f=null,d=0,p=null;function v(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?t:e).get(_)),_}function g(x){let _=!1;const S=v(x);S===null?h(a,l):S&&S.isColor&&(h(S,1),_=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(x,_){const S=v(_);S&&(S.isCubeTexture||S.mapping===Rl)?(u===void 0&&(u=new Dn(new Go(1,1,1),new Yn({name:"BackgroundCubeMaterial",uniforms:Hs(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),br.copy(_.backgroundRotation),br.x*=-1,br.y*=-1,br.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(br.y*=-1,br.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(gb.makeRotationFromEuler(br)),u.material.toneMapped=lt.getTransfer(S.colorSpace)!==ft,(f!==S||d!==S.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,f=S,d=S.version,p=n.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Dn(new es(2,2),new Yn({name:"BackgroundMaterial",uniforms:Hs(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:ar,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=lt.getTransfer(S.colorSpace)!==ft,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(f!==S||d!==S.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,f=S,d=S.version,p=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function h(x,_){x.getRGB(Ma,zm(n)),i.buffers.color.setClear(Ma.r,Ma.g,Ma.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(x,_=1){a.set(x),l=_,h(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,h(a,l)},render:g,addToRenderList:m}}function vb(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,o=!1;function a(w,I,Y,V,K){let ie=!1;const $=f(V,Y,I);s!==$&&(s=$,c(s.object)),ie=p(w,V,Y,K),ie&&v(w,V,Y,K),K!==null&&e.update(K,n.ELEMENT_ARRAY_BUFFER),(ie||o)&&(o=!1,S(w,I,Y,V),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function l(){return n.createVertexArray()}function c(w){return n.bindVertexArray(w)}function u(w){return n.deleteVertexArray(w)}function f(w,I,Y){const V=Y.wireframe===!0;let K=i[w.id];K===void 0&&(K={},i[w.id]=K);let ie=K[I.id];ie===void 0&&(ie={},K[I.id]=ie);let $=ie[V];return $===void 0&&($=d(l()),ie[V]=$),$}function d(w){const I=[],Y=[],V=[];for(let K=0;K<t;K++)I[K]=0,Y[K]=0,V[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:Y,attributeDivisors:V,object:w,attributes:{},index:null}}function p(w,I,Y,V){const K=s.attributes,ie=I.attributes;let $=0;const te=Y.getAttributes();for(const B in te)if(te[B].location>=0){const pe=K[B];let ge=ie[B];if(ge===void 0&&(B==="instanceMatrix"&&w.instanceMatrix&&(ge=w.instanceMatrix),B==="instanceColor"&&w.instanceColor&&(ge=w.instanceColor)),pe===void 0||pe.attribute!==ge||ge&&pe.data!==ge.data)return!0;$++}return s.attributesNum!==$||s.index!==V}function v(w,I,Y,V){const K={},ie=I.attributes;let $=0;const te=Y.getAttributes();for(const B in te)if(te[B].location>=0){let pe=ie[B];pe===void 0&&(B==="instanceMatrix"&&w.instanceMatrix&&(pe=w.instanceMatrix),B==="instanceColor"&&w.instanceColor&&(pe=w.instanceColor));const ge={};ge.attribute=pe,pe&&pe.data&&(ge.data=pe.data),K[B]=ge,$++}s.attributes=K,s.attributesNum=$,s.index=V}function g(){const w=s.newAttributes;for(let I=0,Y=w.length;I<Y;I++)w[I]=0}function m(w){h(w,0)}function h(w,I){const Y=s.newAttributes,V=s.enabledAttributes,K=s.attributeDivisors;Y[w]=1,V[w]===0&&(n.enableVertexAttribArray(w),V[w]=1),K[w]!==I&&(n.vertexAttribDivisor(w,I),K[w]=I)}function x(){const w=s.newAttributes,I=s.enabledAttributes;for(let Y=0,V=I.length;Y<V;Y++)I[Y]!==w[Y]&&(n.disableVertexAttribArray(Y),I[Y]=0)}function _(w,I,Y,V,K,ie,$){$===!0?n.vertexAttribIPointer(w,I,Y,K,ie):n.vertexAttribPointer(w,I,Y,V,K,ie)}function S(w,I,Y,V){g();const K=V.attributes,ie=Y.getAttributes(),$=I.defaultAttributeValues;for(const te in ie){const B=ie[te];if(B.location>=0){let fe=K[te];if(fe===void 0&&(te==="instanceMatrix"&&w.instanceMatrix&&(fe=w.instanceMatrix),te==="instanceColor"&&w.instanceColor&&(fe=w.instanceColor)),fe!==void 0){const pe=fe.normalized,ge=fe.itemSize,Se=e.get(fe);if(Se===void 0)continue;const Ge=Se.buffer,J=Se.type,ue=Se.bytesPerElement,_e=J===n.INT||J===n.UNSIGNED_INT||fe.gpuType===pf;if(fe.isInterleavedBufferAttribute){const ve=fe.data,Le=ve.stride,Re=fe.offset;if(ve.isInstancedInterleavedBuffer){for(let Ie=0;Ie<B.locationSize;Ie++)h(B.location+Ie,ve.meshPerAttribute);w.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Ie=0;Ie<B.locationSize;Ie++)m(B.location+Ie);n.bindBuffer(n.ARRAY_BUFFER,Ge);for(let Ie=0;Ie<B.locationSize;Ie++)_(B.location+Ie,ge/B.locationSize,J,pe,Le*ue,(Re+ge/B.locationSize*Ie)*ue,_e)}else{if(fe.isInstancedBufferAttribute){for(let ve=0;ve<B.locationSize;ve++)h(B.location+ve,fe.meshPerAttribute);w.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let ve=0;ve<B.locationSize;ve++)m(B.location+ve);n.bindBuffer(n.ARRAY_BUFFER,Ge);for(let ve=0;ve<B.locationSize;ve++)_(B.location+ve,ge/B.locationSize,J,pe,ge*ue,ge/B.locationSize*ve*ue,_e)}}else if($!==void 0){const pe=$[te];if(pe!==void 0)switch(pe.length){case 2:n.vertexAttrib2fv(B.location,pe);break;case 3:n.vertexAttrib3fv(B.location,pe);break;case 4:n.vertexAttrib4fv(B.location,pe);break;default:n.vertexAttrib1fv(B.location,pe)}}}}x()}function T(){P();for(const w in i){const I=i[w];for(const Y in I){const V=I[Y];for(const K in V)u(V[K].object),delete V[K];delete I[Y]}delete i[w]}}function E(w){if(i[w.id]===void 0)return;const I=i[w.id];for(const Y in I){const V=I[Y];for(const K in V)u(V[K].object),delete V[K];delete I[Y]}delete i[w.id]}function A(w){for(const I in i){const Y=i[I];if(Y[w.id]===void 0)continue;const V=Y[w.id];for(const K in V)u(V[K].object),delete V[K];delete Y[w.id]}}function P(){b(),o=!0,s!==r&&(s=r,c(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:P,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:g,enableAttribute:m,disableUnusedAttributes:x}}function xb(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,f){f!==0&&(n.drawArraysInstanced(i,c,u,f),t.update(u,i,f))}function a(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let p=0;for(let v=0;v<f;v++)p+=u[v];t.update(p,i,1)}function l(c,u,f,d){if(f===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<c.length;v++)o(c[v],u[v],d[v]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,u,0,d,0,f);let v=0;for(let g=0;g<f;g++)v+=u[g];for(let g=0;g<d.length;g++)t.update(v,i,d[g])}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function yb(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(E){return!(E!==Xn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const A=E===Bo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Pi&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Ei&&!A)}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=t.logarithmicDepthBuffer===!0,d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),h=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=p>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:h,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:S,maxSamples:T}}function Sb(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Cr,a=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const p=f.length!==0||d||i!==0||r;return r=d,i=f.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,p){const v=f.clippingPlanes,g=f.clipIntersection,m=f.clipShadows,h=n.get(f);if(!r||v===null||v.length===0||s&&!m)s?u(null):c();else{const x=s?0:i,_=x*4;let S=h.clippingState||null;l.value=S,S=u(v,d,_,p);for(let T=0;T!==_;++T)S[T]=t[T];h.clippingState=S,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,d,p,v){const g=f!==null?f.length:0;let m=null;if(g!==0){if(m=l.value,v!==!0||m===null){const h=p+g*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<h)&&(m=new Float32Array(h));for(let _=0,S=p;_!==g;++_,S+=4)o.copy(f[_]).applyMatrix4(x,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function Mb(n){let e=new WeakMap;function t(o,a){return a===jc?o.mapping=ks:a===Kc&&(o.mapping=Bs),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===jc||a===Kc)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Dy(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class Xm extends Vm{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const bs=4,ah=[.125,.215,.35,.446,.526,.582],Fr=20,pc=new Xm,lh=new Xe;let mc=null,gc=0,_c=0,vc=!1;const Rr=(1+Math.sqrt(5))/2,xs=1/Rr,ch=[new ne(-Rr,xs,0),new ne(Rr,xs,0),new ne(-xs,0,Rr),new ne(xs,0,Rr),new ne(0,Rr,-xs),new ne(0,Rr,xs),new ne(-1,1,-1),new ne(1,1,-1),new ne(-1,1,1),new ne(1,1,1)];class uh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){mc=this._renderer.getRenderTarget(),gc=this._renderer.getActiveCubeFace(),_c=this._renderer.getActiveMipmapLevel(),vc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(mc,gc,_c),this._renderer.xr.enabled=vc,e.scissorTest=!1,ba(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ks||e.mapping===Bs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),mc=this._renderer.getRenderTarget(),gc=this._renderer.getActiveCubeFace(),_c=this._renderer.getActiveMipmapLevel(),vc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Wn,minFilter:Wn,generateMipmaps:!1,type:Bo,format:Xn,colorSpace:hr,depthBuffer:!1},r=fh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fh(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=bb(s)),this._blurMaterial=Eb(s,e,t)}return r}_compileMaterial(e){const t=new Dn(this._lodPlanes[0],e);this._renderer.compile(t,pc)}_sceneToCubeUV(e,t,i,r){const a=new yn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(lh),u.toneMapping=tr,u.autoClear=!1;const p=new Om({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),v=new Dn(new Go,p);let g=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,g=!0):(p.color.copy(lh),g=!0);for(let h=0;h<6;h++){const x=h%3;x===0?(a.up.set(0,l[h],0),a.lookAt(c[h],0,0)):x===1?(a.up.set(0,0,l[h]),a.lookAt(0,c[h],0)):(a.up.set(0,l[h],0),a.lookAt(0,0,c[h]));const _=this._cubeSize;ba(r,x*_,h>2?_:0,_,_),u.setRenderTarget(r),g&&u.render(v,a),u.render(e,a)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=m}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===ks||e.mapping===Bs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=hh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=dh());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new Dn(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;ba(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,pc)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=ch[(r-s-1)%ch.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new Dn(this._lodPlanes[r],c),d=c.uniforms,p=this._sizeLods[i]-1,v=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Fr-1),g=s/v,m=isFinite(s)?1+Math.floor(u*g):Fr;m>Fr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Fr}`);const h=[];let x=0;for(let A=0;A<Fr;++A){const P=A/g,b=Math.exp(-P*P/2);h.push(b),A===0?x+=b:A<m&&(x+=2*b)}for(let A=0;A<h.length;A++)h[A]=h[A]/x;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=h,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:_}=this;d.dTheta.value=v,d.mipInt.value=_-i;const S=this._sizeLods[r],T=3*S*(r>_-bs?r-_+bs:0),E=4*(this._cubeSize-S);ba(t,T,E,3*S,2*S),l.setRenderTarget(t),l.render(f,pc)}}function bb(n){const e=[],t=[],i=[];let r=n;const s=n-bs+1+ah.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let l=1/a;o>n-bs?l=ah[o-n+bs-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,f=1+c,d=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,v=6,g=3,m=2,h=1,x=new Float32Array(g*v*p),_=new Float32Array(m*v*p),S=new Float32Array(h*v*p);for(let E=0;E<p;E++){const A=E%3*2/3-1,P=E>2?0:-1,b=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];x.set(b,g*v*E),_.set(d,m*v*E);const w=[E,E,E,E,E,E];S.set(w,h*v*E)}const T=new Qr;T.setAttribute("position",new ci(x,g)),T.setAttribute("uv",new ci(_,m)),T.setAttribute("faceIndex",new ci(S,h)),e.push(T),r>bs&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function fh(n,e,t){const i=new lr(n,e,t);return i.texture.mapping=Rl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ba(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Eb(n,e,t){const i=new Float32Array(Fr),r=new ne(0,1,0);return new Yn({name:"SphericalGaussianBlur",defines:{n:Fr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Mf(),fragmentShader:`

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
		`,blending:er,depthTest:!1,depthWrite:!1})}function dh(){return new Yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Mf(),fragmentShader:`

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
		`,blending:er,depthTest:!1,depthWrite:!1})}function hh(){return new Yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Mf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:er,depthTest:!1,depthWrite:!1})}function Mf(){return`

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
	`}function wb(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===jc||l===Kc,u=l===ks||l===Bs;if(c||u){let f=e.get(a);const d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new uh(n)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const p=a.image;return c&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new uh(n)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Tb(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Im("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Ab(n,e,t,i){const r={},s=new WeakMap;function o(f){const d=f.target;d.index!==null&&e.remove(d.index);for(const v in d.attributes)e.remove(d.attributes[v]);for(const v in d.morphAttributes){const g=d.morphAttributes[v];for(let m=0,h=g.length;m<h;m++)e.remove(g[m])}d.removeEventListener("dispose",o),delete r[d.id];const p=s.get(d);p&&(e.remove(p),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function l(f){const d=f.attributes;for(const v in d)e.update(d[v],n.ARRAY_BUFFER);const p=f.morphAttributes;for(const v in p){const g=p[v];for(let m=0,h=g.length;m<h;m++)e.update(g[m],n.ARRAY_BUFFER)}}function c(f){const d=[],p=f.index,v=f.attributes.position;let g=0;if(p!==null){const x=p.array;g=p.version;for(let _=0,S=x.length;_<S;_+=3){const T=x[_+0],E=x[_+1],A=x[_+2];d.push(T,E,E,A,A,T)}}else if(v!==void 0){const x=v.array;g=v.version;for(let _=0,S=x.length/3-1;_<S;_+=3){const T=_+0,E=_+1,A=_+2;d.push(T,E,E,A,A,T)}}else return;const m=new(Lm(d)?Bm:km)(d,1);m.version=g;const h=s.get(f);h&&e.remove(h),s.set(f,m)}function u(f){const d=s.get(f);if(d){const p=f.index;p!==null&&d.version<p.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function Cb(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,p){n.drawElements(i,p,s,d*o),t.update(p,i,1)}function c(d,p,v){v!==0&&(n.drawElementsInstanced(i,p,s,d*o,v),t.update(p,i,v))}function u(d,p,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,d,0,v);let m=0;for(let h=0;h<v;h++)m+=p[h];t.update(m,i,1)}function f(d,p,v,g){if(v===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<d.length;h++)c(d[h]/o,p[h],g[h]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,d,0,g,0,v);let h=0;for(let x=0;x<v;x++)h+=p[x];for(let x=0;x<g.length;x++)t.update(h,i,g[x])}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Rb(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Pb(n,e,t){const i=new WeakMap,r=new Ft;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let d=i.get(a);if(d===void 0||d.count!==f){let b=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();const p=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let _=0;p===!0&&(_=1),v===!0&&(_=2),g===!0&&(_=3);let S=a.attributes.position.count*_,T=1;S>e.maxTextureSize&&(T=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const E=new Float32Array(S*T*4*f),A=new Um(E,S,T,f);A.type=Ei,A.needsUpdate=!0;const P=_*4;for(let w=0;w<f;w++){const I=m[w],Y=h[w],V=x[w],K=S*T*4*w;for(let ie=0;ie<I.count;ie++){const $=ie*P;p===!0&&(r.fromBufferAttribute(I,ie),E[K+$+0]=r.x,E[K+$+1]=r.y,E[K+$+2]=r.z,E[K+$+3]=0),v===!0&&(r.fromBufferAttribute(Y,ie),E[K+$+4]=r.x,E[K+$+5]=r.y,E[K+$+6]=r.z,E[K+$+7]=0),g===!0&&(r.fromBufferAttribute(V,ie),E[K+$+8]=r.x,E[K+$+9]=r.y,E[K+$+10]=r.z,E[K+$+11]=V.itemSize===4?r.w:1)}}d={count:f,texture:A,size:new nt(S,T)},i.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];const v=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function Lb(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return f}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}class $m extends an{constructor(e,t,i,r,s,o,a,l,c,u=Ls){if(u!==Ls&&u!==Vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Ls&&(i=Yr),i===void 0&&u===Vs&&(i=zs),super(null,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:sn,this.minFilter=l!==void 0?l:sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const qm=new an,ph=new $m(1,1),Ym=new Um,jm=new gy,Km=new Hm,mh=[],gh=[],_h=new Float32Array(16),vh=new Float32Array(9),xh=new Float32Array(4);function Js(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=mh[r];if(s===void 0&&(s=new Float32Array(r),mh[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Lt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function It(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Il(n,e){let t=gh[e];t===void 0&&(t=new Int32Array(e),gh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Ib(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Db(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2fv(this.addr,e),It(t,e)}}function Ub(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;n.uniform3fv(this.addr,e),It(t,e)}}function Fb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4fv(this.addr,e),It(t,e)}}function Nb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),It(t,e)}else{if(Lt(t,i))return;xh.set(i),n.uniformMatrix2fv(this.addr,!1,xh),It(t,i)}}function Ob(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),It(t,e)}else{if(Lt(t,i))return;vh.set(i),n.uniformMatrix3fv(this.addr,!1,vh),It(t,i)}}function kb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),It(t,e)}else{if(Lt(t,i))return;_h.set(i),n.uniformMatrix4fv(this.addr,!1,_h),It(t,i)}}function Bb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function zb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2iv(this.addr,e),It(t,e)}}function Vb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;n.uniform3iv(this.addr,e),It(t,e)}}function Hb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4iv(this.addr,e),It(t,e)}}function Gb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Wb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2uiv(this.addr,e),It(t,e)}}function Xb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;n.uniform3uiv(this.addr,e),It(t,e)}}function $b(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4uiv(this.addr,e),It(t,e)}}function qb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(ph.compareFunction=Pm,s=ph):s=qm,t.setTexture2D(e||s,r)}function Yb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||jm,r)}function jb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Km,r)}function Kb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Ym,r)}function Zb(n){switch(n){case 5126:return Ib;case 35664:return Db;case 35665:return Ub;case 35666:return Fb;case 35674:return Nb;case 35675:return Ob;case 35676:return kb;case 5124:case 35670:return Bb;case 35667:case 35671:return zb;case 35668:case 35672:return Vb;case 35669:case 35673:return Hb;case 5125:return Gb;case 36294:return Wb;case 36295:return Xb;case 36296:return $b;case 35678:case 36198:case 36298:case 36306:case 35682:return qb;case 35679:case 36299:case 36307:return Yb;case 35680:case 36300:case 36308:case 36293:return jb;case 36289:case 36303:case 36311:case 36292:return Kb}}function Jb(n,e){n.uniform1fv(this.addr,e)}function Qb(n,e){const t=Js(e,this.size,2);n.uniform2fv(this.addr,t)}function e1(n,e){const t=Js(e,this.size,3);n.uniform3fv(this.addr,t)}function t1(n,e){const t=Js(e,this.size,4);n.uniform4fv(this.addr,t)}function n1(n,e){const t=Js(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function i1(n,e){const t=Js(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function r1(n,e){const t=Js(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function s1(n,e){n.uniform1iv(this.addr,e)}function o1(n,e){n.uniform2iv(this.addr,e)}function a1(n,e){n.uniform3iv(this.addr,e)}function l1(n,e){n.uniform4iv(this.addr,e)}function c1(n,e){n.uniform1uiv(this.addr,e)}function u1(n,e){n.uniform2uiv(this.addr,e)}function f1(n,e){n.uniform3uiv(this.addr,e)}function d1(n,e){n.uniform4uiv(this.addr,e)}function h1(n,e,t){const i=this.cache,r=e.length,s=Il(t,r);Lt(i,s)||(n.uniform1iv(this.addr,s),It(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||qm,s[o])}function p1(n,e,t){const i=this.cache,r=e.length,s=Il(t,r);Lt(i,s)||(n.uniform1iv(this.addr,s),It(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||jm,s[o])}function m1(n,e,t){const i=this.cache,r=e.length,s=Il(t,r);Lt(i,s)||(n.uniform1iv(this.addr,s),It(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Km,s[o])}function g1(n,e,t){const i=this.cache,r=e.length,s=Il(t,r);Lt(i,s)||(n.uniform1iv(this.addr,s),It(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Ym,s[o])}function _1(n){switch(n){case 5126:return Jb;case 35664:return Qb;case 35665:return e1;case 35666:return t1;case 35674:return n1;case 35675:return i1;case 35676:return r1;case 5124:case 35670:return s1;case 35667:case 35671:return o1;case 35668:case 35672:return a1;case 35669:case 35673:return l1;case 5125:return c1;case 36294:return u1;case 36295:return f1;case 36296:return d1;case 35678:case 36198:case 36298:case 36306:case 35682:return h1;case 35679:case 36299:case 36307:return p1;case 35680:case 36300:case 36308:case 36293:return m1;case 36289:case 36303:case 36311:case 36292:return g1}}class v1{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Zb(t.type)}}class x1{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_1(t.type)}}class y1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const xc=/(\w+)(\])?(\[|\.)?/g;function yh(n,e){n.seq.push(e),n.map[e.id]=e}function S1(n,e,t){const i=n.name,r=i.length;for(xc.lastIndex=0;;){const s=xc.exec(i),o=xc.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){yh(t,c===void 0?new v1(a,n,e):new x1(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new y1(a),yh(t,f)),t=f}}}class za{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);S1(s,o,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function Sh(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const M1=37297;let b1=0;function E1(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function w1(n){const e=lt.getPrimaries(lt.workingColorSpace),t=lt.getPrimaries(n);let i;switch(e===t?i="":e===Ja&&t===Za?i="LinearDisplayP3ToLinearSRGB":e===Za&&t===Ja&&(i="LinearSRGBToLinearDisplayP3"),n){case hr:case Pl:return[i,"LinearTransferOETF"];case Qn:case yf:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Mh(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+E1(n.getShaderSource(e),o)}else return r}function T1(n,e){const t=w1(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function A1(n,e){let t;switch(e){case Gx:t="Linear";break;case Wx:t="Reinhard";break;case Xx:t="OptimizedCineon";break;case $x:t="ACESFilmic";break;case Yx:t="AgX";break;case jx:t="Neutral";break;case qx:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function C1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ao).join(`
`)}function R1(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function P1(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ao(n){return n!==""}function bh(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Eh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const L1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tu(n){return n.replace(L1,D1)}const I1=new Map;function D1(n,e){let t=$e[e];if(t===void 0){const i=I1.get(e);if(i!==void 0)t=$e[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Tu(t)}const U1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wh(n){return n.replace(U1,F1)}function F1(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Th(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function N1(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===_m?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===mx?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===xi&&(e="SHADOWMAP_TYPE_VSM"),e}function O1(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ks:case Bs:e="ENVMAP_TYPE_CUBE";break;case Rl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function k1(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Bs:e="ENVMAP_MODE_REFRACTION";break}return e}function B1(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case vm:e="ENVMAP_BLENDING_MULTIPLY";break;case Vx:e="ENVMAP_BLENDING_MIX";break;case Hx:e="ENVMAP_BLENDING_ADD";break}return e}function z1(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function V1(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=N1(t),c=O1(t),u=k1(t),f=B1(t),d=z1(t),p=C1(t),v=R1(s),g=r.createProgram();let m,h,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(ao).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(ao).join(`
`),h.length>0&&(h+=`
`)):(m=[Th(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ao).join(`
`),h=[Th(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==tr?"#define TONE_MAPPING":"",t.toneMapping!==tr?$e.tonemapping_pars_fragment:"",t.toneMapping!==tr?A1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,T1("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ao).join(`
`)),o=Tu(o),o=bh(o,t),o=Eh(o,t),a=Tu(a),a=bh(a,t),a=Eh(a,t),o=wh(o),a=wh(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",t.glslVersion===Vd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const _=x+m+o,S=x+h+a,T=Sh(r,r.VERTEX_SHADER,_),E=Sh(r,r.FRAGMENT_SHADER,S);r.attachShader(g,T),r.attachShader(g,E),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function A(I){if(n.debug.checkShaderErrors){const Y=r.getProgramInfoLog(g).trim(),V=r.getShaderInfoLog(T).trim(),K=r.getShaderInfoLog(E).trim();let ie=!0,$=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(ie=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,T,E);else{const te=Mh(r,T,"vertex"),B=Mh(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+Y+`
`+te+`
`+B)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(V===""||K==="")&&($=!1);$&&(I.diagnostics={runnable:ie,programLog:Y,vertexShader:{log:V,prefix:m},fragmentShader:{log:K,prefix:h}})}r.deleteShader(T),r.deleteShader(E),P=new za(r,g),b=P1(r,g)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=r.getProgramParameter(g,M1)),w},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=b1++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=E,this}let H1=0;class G1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new W1(e),t.set(e,i)),i}}class W1{constructor(e){this.id=H1++,this.code=e,this.usedTimes=0}}function X1(n,e,t,i,r,s,o){const a=new Fm,l=new G1,c=new Set,u=[],f=r.logarithmicDepthBuffer,d=r.vertexTextures;let p=r.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,w,I,Y,V){const K=Y.fog,ie=V.geometry,$=b.isMeshStandardMaterial?Y.environment:null,te=(b.isMeshStandardMaterial?t:e).get(b.envMap||$),B=te&&te.mapping===Rl?te.image.height:null,fe=v[b.type];b.precision!==null&&(p=r.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));const pe=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,ge=pe!==void 0?pe.length:0;let Se=0;ie.morphAttributes.position!==void 0&&(Se=1),ie.morphAttributes.normal!==void 0&&(Se=2),ie.morphAttributes.color!==void 0&&(Se=3);let Ge,J,ue,_e;if(fe){const it=ni[fe];Ge=it.vertexShader,J=it.fragmentShader}else Ge=b.vertexShader,J=b.fragmentShader,l.update(b),ue=l.getVertexShaderID(b),_e=l.getFragmentShaderID(b);const ve=n.getRenderTarget(),Le=V.isInstancedMesh===!0,Re=V.isBatchedMesh===!0,Ie=!!b.map,We=!!b.matcap,U=!!te,L=!!b.aoMap,D=!!b.lightMap,q=!!b.bumpMap,j=!!b.normalMap,N=!!b.displacementMap,O=!!b.emissiveMap,F=!!b.metalnessMap,M=!!b.roughnessMap,y=b.anisotropy>0,R=b.clearcoat>0,k=b.dispersion>0,H=b.iridescence>0,W=b.sheen>0,re=b.transmission>0,se=y&&!!b.anisotropyMap,ae=R&&!!b.clearcoatMap,ye=R&&!!b.clearcoatNormalMap,oe=R&&!!b.clearcoatRoughnessMap,de=H&&!!b.iridescenceMap,Be=H&&!!b.iridescenceThicknessMap,Pe=W&&!!b.sheenColorMap,be=W&&!!b.sheenRoughnessMap,Ue=!!b.specularMap,Ae=!!b.specularColorMap,Qe=!!b.specularIntensityMap,z=re&&!!b.transmissionMap,he=re&&!!b.thicknessMap,le=!!b.gradientMap,ce=!!b.alphaMap,xe=b.alphaTest>0,Ne=!!b.alphaHash,et=!!b.extensions;let wt=tr;b.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(wt=n.toneMapping);const kt={shaderID:fe,shaderType:b.type,shaderName:b.name,vertexShader:Ge,fragmentShader:J,defines:b.defines,customVertexShaderID:ue,customFragmentShaderID:_e,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Re,batchingColor:Re&&V._colorsTexture!==null,instancing:Le,instancingColor:Le&&V.instanceColor!==null,instancingMorph:Le&&V.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ve===null?n.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:hr,alphaToCoverage:!!b.alphaToCoverage,map:Ie,matcap:We,envMap:U,envMapMode:U&&te.mapping,envMapCubeUVHeight:B,aoMap:L,lightMap:D,bumpMap:q,normalMap:j,displacementMap:d&&N,emissiveMap:O,normalMapObjectSpace:j&&b.normalMapType===ey,normalMapTangentSpace:j&&b.normalMapType===Qx,metalnessMap:F,roughnessMap:M,anisotropy:y,anisotropyMap:se,clearcoat:R,clearcoatMap:ae,clearcoatNormalMap:ye,clearcoatRoughnessMap:oe,dispersion:k,iridescence:H,iridescenceMap:de,iridescenceThicknessMap:Be,sheen:W,sheenColorMap:Pe,sheenRoughnessMap:be,specularMap:Ue,specularColorMap:Ae,specularIntensityMap:Qe,transmission:re,transmissionMap:z,thicknessMap:he,gradientMap:le,opaque:b.transparent===!1&&b.blending===Ps&&b.alphaToCoverage===!1,alphaMap:ce,alphaTest:xe,alphaHash:Ne,combine:b.combine,mapUv:Ie&&g(b.map.channel),aoMapUv:L&&g(b.aoMap.channel),lightMapUv:D&&g(b.lightMap.channel),bumpMapUv:q&&g(b.bumpMap.channel),normalMapUv:j&&g(b.normalMap.channel),displacementMapUv:N&&g(b.displacementMap.channel),emissiveMapUv:O&&g(b.emissiveMap.channel),metalnessMapUv:F&&g(b.metalnessMap.channel),roughnessMapUv:M&&g(b.roughnessMap.channel),anisotropyMapUv:se&&g(b.anisotropyMap.channel),clearcoatMapUv:ae&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:ye&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&g(b.clearcoatRoughnessMap.channel),iridescenceMapUv:de&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:be&&g(b.sheenRoughnessMap.channel),specularMapUv:Ue&&g(b.specularMap.channel),specularColorMapUv:Ae&&g(b.specularColorMap.channel),specularIntensityMapUv:Qe&&g(b.specularIntensityMap.channel),transmissionMapUv:z&&g(b.transmissionMap.channel),thicknessMapUv:he&&g(b.thicknessMap.channel),alphaMapUv:ce&&g(b.alphaMap.channel),vertexTangents:!!ie.attributes.tangent&&(j||y),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!ie.attributes.uv&&(Ie||ce),fog:!!K,useFog:b.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:V.isSkinnedMesh===!0,morphTargets:ie.morphAttributes.position!==void 0,morphNormals:ie.morphAttributes.normal!==void 0,morphColors:ie.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:Se,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:wt,decodeVideoTexture:Ie&&b.map.isVideoTexture===!0&&lt.getTransfer(b.map.colorSpace)===ft,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===bi,flipSided:b.side===on,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:et&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&b.extensions.multiDraw===!0||Re)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return kt.vertexUv1s=c.has(1),kt.vertexUv2s=c.has(2),kt.vertexUv3s=c.has(3),c.clear(),kt}function h(b){const w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(const I in b.defines)w.push(I),w.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(x(w,b),_(w,b),w.push(n.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function x(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function _(b,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.skinning&&a.enable(4),w.morphTargets&&a.enable(5),w.morphNormals&&a.enable(6),w.morphColors&&a.enable(7),w.premultipliedAlpha&&a.enable(8),w.shadowMapEnabled&&a.enable(9),w.doubleSided&&a.enable(10),w.flipSided&&a.enable(11),w.useDepthPacking&&a.enable(12),w.dithering&&a.enable(13),w.transmission&&a.enable(14),w.sheen&&a.enable(15),w.opaque&&a.enable(16),w.pointsUvs&&a.enable(17),w.decodeVideoTexture&&a.enable(18),w.alphaToCoverage&&a.enable(19),b.push(a.mask)}function S(b){const w=v[b.type];let I;if(w){const Y=ni[w];I=Ry.clone(Y.uniforms)}else I=b.uniforms;return I}function T(b,w){let I;for(let Y=0,V=u.length;Y<V;Y++){const K=u[Y];if(K.cacheKey===w){I=K,++I.usedTimes;break}}return I===void 0&&(I=new V1(n,w,b,s),u.push(I)),I}function E(b){if(--b.usedTimes===0){const w=u.indexOf(b);u[w]=u[u.length-1],u.pop(),b.destroy()}}function A(b){l.remove(b)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:S,acquireProgram:T,releaseProgram:E,releaseShaderCache:A,programs:u,dispose:P}}function $1(){let n=new WeakMap;function e(s){let o=n.get(s);return o===void 0&&(o={},n.set(s,o)),o}function t(s){n.delete(s)}function i(s,o,a){n.get(s)[o]=a}function r(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:r}}function q1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Ah(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ch(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f,d,p,v,g,m){let h=n[e];return h===void 0?(h={id:f.id,object:f,geometry:d,material:p,groupOrder:v,renderOrder:f.renderOrder,z:g,group:m},n[e]=h):(h.id=f.id,h.object=f,h.geometry=d,h.material=p,h.groupOrder=v,h.renderOrder=f.renderOrder,h.z=g,h.group=m),e++,h}function a(f,d,p,v,g,m){const h=o(f,d,p,v,g,m);p.transmission>0?i.push(h):p.transparent===!0?r.push(h):t.push(h)}function l(f,d,p,v,g,m){const h=o(f,d,p,v,g,m);p.transmission>0?i.unshift(h):p.transparent===!0?r.unshift(h):t.unshift(h)}function c(f,d){t.length>1&&t.sort(f||q1),i.length>1&&i.sort(d||Ah),r.length>1&&r.sort(d||Ah)}function u(){for(let f=e,d=n.length;f<d;f++){const p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function Y1(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new Ch,n.set(i,[o])):r>=s.length?(o=new Ch,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function j1(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new ne,color:new Xe};break;case"SpotLight":t={position:new ne,direction:new ne,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ne,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ne,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new ne,halfWidth:new ne,halfHeight:new ne};break}return n[e.id]=t,t}}}function K1(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Z1=0;function J1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Q1(n){const e=new j1,t=K1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new ne);const r=new ne,s=new Pt,o=new Pt;function a(c){let u=0,f=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,v=0,g=0,m=0,h=0,x=0,_=0,S=0,T=0,E=0,A=0;c.sort(J1);for(let b=0,w=c.length;b<w;b++){const I=c[b],Y=I.color,V=I.intensity,K=I.distance,ie=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=Y.r*V,f+=Y.g*V,d+=Y.b*V;else if(I.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(I.sh.coefficients[$],V);A++}else if(I.isDirectionalLight){const $=e.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const te=I.shadow,B=t.get(I);B.shadowIntensity=te.intensity,B.shadowBias=te.bias,B.shadowNormalBias=te.normalBias,B.shadowRadius=te.radius,B.shadowMapSize=te.mapSize,i.directionalShadow[p]=B,i.directionalShadowMap[p]=ie,i.directionalShadowMatrix[p]=I.shadow.matrix,x++}i.directional[p]=$,p++}else if(I.isSpotLight){const $=e.get(I);$.position.setFromMatrixPosition(I.matrixWorld),$.color.copy(Y).multiplyScalar(V),$.distance=K,$.coneCos=Math.cos(I.angle),$.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),$.decay=I.decay,i.spot[g]=$;const te=I.shadow;if(I.map&&(i.spotLightMap[T]=I.map,T++,te.updateMatrices(I),I.castShadow&&E++),i.spotLightMatrix[g]=te.matrix,I.castShadow){const B=t.get(I);B.shadowIntensity=te.intensity,B.shadowBias=te.bias,B.shadowNormalBias=te.normalBias,B.shadowRadius=te.radius,B.shadowMapSize=te.mapSize,i.spotShadow[g]=B,i.spotShadowMap[g]=ie,S++}g++}else if(I.isRectAreaLight){const $=e.get(I);$.color.copy(Y).multiplyScalar(V),$.halfWidth.set(I.width*.5,0,0),$.halfHeight.set(0,I.height*.5,0),i.rectArea[m]=$,m++}else if(I.isPointLight){const $=e.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),$.distance=I.distance,$.decay=I.decay,I.castShadow){const te=I.shadow,B=t.get(I);B.shadowIntensity=te.intensity,B.shadowBias=te.bias,B.shadowNormalBias=te.normalBias,B.shadowRadius=te.radius,B.shadowMapSize=te.mapSize,B.shadowCameraNear=te.camera.near,B.shadowCameraFar=te.camera.far,i.pointShadow[v]=B,i.pointShadowMap[v]=ie,i.pointShadowMatrix[v]=I.shadow.matrix,_++}i.point[v]=$,v++}else if(I.isHemisphereLight){const $=e.get(I);$.skyColor.copy(I.color).multiplyScalar(V),$.groundColor.copy(I.groundColor).multiplyScalar(V),i.hemi[h]=$,h++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Me.LTC_FLOAT_1,i.rectAreaLTC2=Me.LTC_FLOAT_2):(i.rectAreaLTC1=Me.LTC_HALF_1,i.rectAreaLTC2=Me.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;const P=i.hash;(P.directionalLength!==p||P.pointLength!==v||P.spotLength!==g||P.rectAreaLength!==m||P.hemiLength!==h||P.numDirectionalShadows!==x||P.numPointShadows!==_||P.numSpotShadows!==S||P.numSpotMaps!==T||P.numLightProbes!==A)&&(i.directional.length=p,i.spot.length=g,i.rectArea.length=m,i.point.length=v,i.hemi.length=h,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=S+T-E,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=A,P.directionalLength=p,P.pointLength=v,P.spotLength=g,P.rectAreaLength=m,P.hemiLength=h,P.numDirectionalShadows=x,P.numPointShadows=_,P.numSpotShadows=S,P.numSpotMaps=T,P.numLightProbes=A,i.version=Z1++)}function l(c,u){let f=0,d=0,p=0,v=0,g=0;const m=u.matrixWorldInverse;for(let h=0,x=c.length;h<x;h++){const _=c[h];if(_.isDirectionalLight){const S=i.directional[f];S.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(m),f++}else if(_.isSpotLight){const S=i.spot[p];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(m),p++}else if(_.isRectAreaLight){const S=i.rectArea[v];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),o.identity(),s.copy(_.matrixWorld),s.premultiply(m),o.extractRotation(s),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),v++}else if(_.isPointLight){const S=i.point[d];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){const S=i.hemi[g];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:i}}function Rh(n){const e=new Q1(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function eE(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Rh(n),e.set(r,[a])):s>=o.length?(a=new Rh(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}class tE extends Ll{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class nE extends Ll{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const iE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rE=`uniform sampler2D shadow_pass;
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
}`;function sE(n,e,t){let i=new Gm;const r=new nt,s=new nt,o=new Ft,a=new tE({depthPacking:Jx}),l=new nE,c={},u=t.maxTextureSize,f={[ar]:on,[on]:ar,[bi]:bi},d=new Yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:iE,fragmentShader:rE}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const v=new Qr;v.setAttribute("position",new ci(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Dn(v,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_m;let h=this.type;this.render=function(E,A,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const b=n.getRenderTarget(),w=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),Y=n.state;Y.setBlending(er),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);const V=h!==xi&&this.type===xi,K=h===xi&&this.type!==xi;for(let ie=0,$=E.length;ie<$;ie++){const te=E[ie],B=te.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);const fe=B.getFrameExtents();if(r.multiply(fe),s.copy(B.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/fe.x),r.x=s.x*fe.x,B.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/fe.y),r.y=s.y*fe.y,B.mapSize.y=s.y)),B.map===null||V===!0||K===!0){const ge=this.type!==xi?{minFilter:sn,magFilter:sn}:{};B.map!==null&&B.map.dispose(),B.map=new lr(r.x,r.y,ge),B.map.texture.name=te.name+".shadowMap",B.camera.updateProjectionMatrix()}n.setRenderTarget(B.map),n.clear();const pe=B.getViewportCount();for(let ge=0;ge<pe;ge++){const Se=B.getViewport(ge);o.set(s.x*Se.x,s.y*Se.y,s.x*Se.z,s.y*Se.w),Y.viewport(o),B.updateMatrices(te,ge),i=B.getFrustum(),S(A,P,B.camera,te,this.type)}B.isPointLightShadow!==!0&&this.type===xi&&x(B,P),B.needsUpdate=!1}h=this.type,m.needsUpdate=!1,n.setRenderTarget(b,w,I)};function x(E,A){const P=e.update(g);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new lr(r.x,r.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(A,null,P,d,g,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(A,null,P,p,g,null)}function _(E,A,P,b){let w=null;const I=P.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)w=I;else if(w=P.isPointLight===!0?l:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const Y=w.uuid,V=A.uuid;let K=c[Y];K===void 0&&(K={},c[Y]=K);let ie=K[V];ie===void 0&&(ie=w.clone(),K[V]=ie,A.addEventListener("dispose",T)),w=ie}if(w.visible=A.visible,w.wireframe=A.wireframe,b===xi?w.side=A.shadowSide!==null?A.shadowSide:A.side:w.side=A.shadowSide!==null?A.shadowSide:f[A.side],w.alphaMap=A.alphaMap,w.alphaTest=A.alphaTest,w.map=A.map,w.clipShadows=A.clipShadows,w.clippingPlanes=A.clippingPlanes,w.clipIntersection=A.clipIntersection,w.displacementMap=A.displacementMap,w.displacementScale=A.displacementScale,w.displacementBias=A.displacementBias,w.wireframeLinewidth=A.wireframeLinewidth,w.linewidth=A.linewidth,P.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const Y=n.properties.get(w);Y.light=P}return w}function S(E,A,P,b,w){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&w===xi)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,E.matrixWorld);const V=e.update(E),K=E.material;if(Array.isArray(K)){const ie=V.groups;for(let $=0,te=ie.length;$<te;$++){const B=ie[$],fe=K[B.materialIndex];if(fe&&fe.visible){const pe=_(E,fe,b,w);E.onBeforeShadow(n,E,A,P,V,pe,B),n.renderBufferDirect(P,null,V,pe,E,B),E.onAfterShadow(n,E,A,P,V,pe,B)}}}else if(K.visible){const ie=_(E,K,b,w);E.onBeforeShadow(n,E,A,P,V,ie,null),n.renderBufferDirect(P,null,V,ie,E,null),E.onAfterShadow(n,E,A,P,V,ie,null)}}const Y=E.children;for(let V=0,K=Y.length;V<K;V++)S(Y[V],A,P,b,w)}function T(E){E.target.removeEventListener("dispose",T);for(const P in c){const b=c[P],w=E.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}function oE(n){function e(){let z=!1;const he=new Ft;let le=null;const ce=new Ft(0,0,0,0);return{setMask:function(xe){le!==xe&&!z&&(n.colorMask(xe,xe,xe,xe),le=xe)},setLocked:function(xe){z=xe},setClear:function(xe,Ne,et,wt,kt){kt===!0&&(xe*=wt,Ne*=wt,et*=wt),he.set(xe,Ne,et,wt),ce.equals(he)===!1&&(n.clearColor(xe,Ne,et,wt),ce.copy(he))},reset:function(){z=!1,le=null,ce.set(-1,0,0,0)}}}function t(){let z=!1,he=null,le=null,ce=null;return{setTest:function(xe){xe?_e(n.DEPTH_TEST):ve(n.DEPTH_TEST)},setMask:function(xe){he!==xe&&!z&&(n.depthMask(xe),he=xe)},setFunc:function(xe){if(le!==xe){switch(xe){case Ux:n.depthFunc(n.NEVER);break;case Fx:n.depthFunc(n.ALWAYS);break;case Nx:n.depthFunc(n.LESS);break;case ja:n.depthFunc(n.LEQUAL);break;case Ox:n.depthFunc(n.EQUAL);break;case kx:n.depthFunc(n.GEQUAL);break;case Bx:n.depthFunc(n.GREATER);break;case zx:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}le=xe}},setLocked:function(xe){z=xe},setClear:function(xe){ce!==xe&&(n.clearDepth(xe),ce=xe)},reset:function(){z=!1,he=null,le=null,ce=null}}}function i(){let z=!1,he=null,le=null,ce=null,xe=null,Ne=null,et=null,wt=null,kt=null;return{setTest:function(it){z||(it?_e(n.STENCIL_TEST):ve(n.STENCIL_TEST))},setMask:function(it){he!==it&&!z&&(n.stencilMask(it),he=it)},setFunc:function(it,hi,Zn){(le!==it||ce!==hi||xe!==Zn)&&(n.stencilFunc(it,hi,Zn),le=it,ce=hi,xe=Zn)},setOp:function(it,hi,Zn){(Ne!==it||et!==hi||wt!==Zn)&&(n.stencilOp(it,hi,Zn),Ne=it,et=hi,wt=Zn)},setLocked:function(it){z=it},setClear:function(it){kt!==it&&(n.clearStencil(it),kt=it)},reset:function(){z=!1,he=null,le=null,ce=null,xe=null,Ne=null,et=null,wt=null,kt=null}}}const r=new e,s=new t,o=new i,a=new WeakMap,l=new WeakMap;let c={},u={},f=new WeakMap,d=[],p=null,v=!1,g=null,m=null,h=null,x=null,_=null,S=null,T=null,E=new Xe(0,0,0),A=0,P=!1,b=null,w=null,I=null,Y=null,V=null;const K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ie=!1,$=0;const te=n.getParameter(n.VERSION);te.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(te)[1]),ie=$>=1):te.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),ie=$>=2);let B=null,fe={};const pe=n.getParameter(n.SCISSOR_BOX),ge=n.getParameter(n.VIEWPORT),Se=new Ft().fromArray(pe),Ge=new Ft().fromArray(ge);function J(z,he,le,ce){const xe=new Uint8Array(4),Ne=n.createTexture();n.bindTexture(z,Ne),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let et=0;et<le;et++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(he,0,n.RGBA,1,1,ce,0,n.RGBA,n.UNSIGNED_BYTE,xe):n.texImage2D(he+et,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xe);return Ne}const ue={};ue[n.TEXTURE_2D]=J(n.TEXTURE_2D,n.TEXTURE_2D,1),ue[n.TEXTURE_CUBE_MAP]=J(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[n.TEXTURE_2D_ARRAY]=J(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ue[n.TEXTURE_3D]=J(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),o.setClear(0),_e(n.DEPTH_TEST),s.setFunc(ja),q(!1),j(Nd),_e(n.CULL_FACE),L(er);function _e(z){c[z]!==!0&&(n.enable(z),c[z]=!0)}function ve(z){c[z]!==!1&&(n.disable(z),c[z]=!1)}function Le(z,he){return u[z]!==he?(n.bindFramebuffer(z,he),u[z]=he,z===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=he),z===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=he),!0):!1}function Re(z,he){let le=d,ce=!1;if(z){le=f.get(he),le===void 0&&(le=[],f.set(he,le));const xe=z.textures;if(le.length!==xe.length||le[0]!==n.COLOR_ATTACHMENT0){for(let Ne=0,et=xe.length;Ne<et;Ne++)le[Ne]=n.COLOR_ATTACHMENT0+Ne;le.length=xe.length,ce=!0}}else le[0]!==n.BACK&&(le[0]=n.BACK,ce=!0);ce&&n.drawBuffers(le)}function Ie(z){return p!==z?(n.useProgram(z),p=z,!0):!1}const We={[Ur]:n.FUNC_ADD,[_x]:n.FUNC_SUBTRACT,[vx]:n.FUNC_REVERSE_SUBTRACT};We[xx]=n.MIN,We[yx]=n.MAX;const U={[Sx]:n.ZERO,[Mx]:n.ONE,[bx]:n.SRC_COLOR,[qc]:n.SRC_ALPHA,[Rx]:n.SRC_ALPHA_SATURATE,[Ax]:n.DST_COLOR,[wx]:n.DST_ALPHA,[Ex]:n.ONE_MINUS_SRC_COLOR,[Yc]:n.ONE_MINUS_SRC_ALPHA,[Cx]:n.ONE_MINUS_DST_COLOR,[Tx]:n.ONE_MINUS_DST_ALPHA,[Px]:n.CONSTANT_COLOR,[Lx]:n.ONE_MINUS_CONSTANT_COLOR,[Ix]:n.CONSTANT_ALPHA,[Dx]:n.ONE_MINUS_CONSTANT_ALPHA};function L(z,he,le,ce,xe,Ne,et,wt,kt,it){if(z===er){v===!0&&(ve(n.BLEND),v=!1);return}if(v===!1&&(_e(n.BLEND),v=!0),z!==gx){if(z!==g||it!==P){if((m!==Ur||_!==Ur)&&(n.blendEquation(n.FUNC_ADD),m=Ur,_=Ur),it)switch(z){case Ps:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $c:n.blendFunc(n.ONE,n.ONE);break;case Od:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case kd:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Ps:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $c:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Od:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case kd:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}h=null,x=null,S=null,T=null,E.set(0,0,0),A=0,g=z,P=it}return}xe=xe||he,Ne=Ne||le,et=et||ce,(he!==m||xe!==_)&&(n.blendEquationSeparate(We[he],We[xe]),m=he,_=xe),(le!==h||ce!==x||Ne!==S||et!==T)&&(n.blendFuncSeparate(U[le],U[ce],U[Ne],U[et]),h=le,x=ce,S=Ne,T=et),(wt.equals(E)===!1||kt!==A)&&(n.blendColor(wt.r,wt.g,wt.b,kt),E.copy(wt),A=kt),g=z,P=!1}function D(z,he){z.side===bi?ve(n.CULL_FACE):_e(n.CULL_FACE);let le=z.side===on;he&&(le=!le),q(le),z.blending===Ps&&z.transparent===!1?L(er):L(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),s.setFunc(z.depthFunc),s.setTest(z.depthTest),s.setMask(z.depthWrite),r.setMask(z.colorWrite);const ce=z.stencilWrite;o.setTest(ce),ce&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),O(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?_e(n.SAMPLE_ALPHA_TO_COVERAGE):ve(n.SAMPLE_ALPHA_TO_COVERAGE)}function q(z){b!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),b=z)}function j(z){z!==hx?(_e(n.CULL_FACE),z!==w&&(z===Nd?n.cullFace(n.BACK):z===px?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ve(n.CULL_FACE),w=z}function N(z){z!==I&&(ie&&n.lineWidth(z),I=z)}function O(z,he,le){z?(_e(n.POLYGON_OFFSET_FILL),(Y!==he||V!==le)&&(n.polygonOffset(he,le),Y=he,V=le)):ve(n.POLYGON_OFFSET_FILL)}function F(z){z?_e(n.SCISSOR_TEST):ve(n.SCISSOR_TEST)}function M(z){z===void 0&&(z=n.TEXTURE0+K-1),B!==z&&(n.activeTexture(z),B=z)}function y(z,he,le){le===void 0&&(B===null?le=n.TEXTURE0+K-1:le=B);let ce=fe[le];ce===void 0&&(ce={type:void 0,texture:void 0},fe[le]=ce),(ce.type!==z||ce.texture!==he)&&(B!==le&&(n.activeTexture(le),B=le),n.bindTexture(z,he||ue[z]),ce.type=z,ce.texture=he)}function R(){const z=fe[B];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function k(){try{n.compressedTexImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function H(){try{n.compressedTexImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function W(){try{n.texSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function re(){try{n.texSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function se(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ae(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ye(){try{n.texStorage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function oe(){try{n.texStorage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function de(){try{n.texImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Be(){try{n.texImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Pe(z){Se.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),Se.copy(z))}function be(z){Ge.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),Ge.copy(z))}function Ue(z,he){let le=l.get(he);le===void 0&&(le=new WeakMap,l.set(he,le));let ce=le.get(z);ce===void 0&&(ce=n.getUniformBlockIndex(he,z.name),le.set(z,ce))}function Ae(z,he){const ce=l.get(he).get(z);a.get(he)!==ce&&(n.uniformBlockBinding(he,ce,z.__bindingPointIndex),a.set(he,ce))}function Qe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},B=null,fe={},u={},f=new WeakMap,d=[],p=null,v=!1,g=null,m=null,h=null,x=null,_=null,S=null,T=null,E=new Xe(0,0,0),A=0,P=!1,b=null,w=null,I=null,Y=null,V=null,Se.set(0,0,n.canvas.width,n.canvas.height),Ge.set(0,0,n.canvas.width,n.canvas.height),r.reset(),s.reset(),o.reset()}return{buffers:{color:r,depth:s,stencil:o},enable:_e,disable:ve,bindFramebuffer:Le,drawBuffers:Re,useProgram:Ie,setBlending:L,setMaterial:D,setFlipSided:q,setCullFace:j,setLineWidth:N,setPolygonOffset:O,setScissorTest:F,activeTexture:M,bindTexture:y,unbindTexture:R,compressedTexImage2D:k,compressedTexImage3D:H,texImage2D:de,texImage3D:Be,updateUBOMapping:Ue,uniformBlockBinding:Ae,texStorage2D:ye,texStorage3D:oe,texSubImage2D:W,texSubImage3D:re,compressedTexSubImage2D:se,compressedTexSubImage3D:ae,scissor:Pe,viewport:be,reset:Qe}}function Ph(n,e,t,i){const r=aE(i);switch(t){case bm:return n*e;case wm:return n*e;case Tm:return n*e*2;case Am:return n*e/r.components*r.byteLength;case _f:return n*e/r.components*r.byteLength;case Cm:return n*e*2/r.components*r.byteLength;case vf:return n*e*2/r.components*r.byteLength;case Em:return n*e*3/r.components*r.byteLength;case Xn:return n*e*4/r.components*r.byteLength;case xf:return n*e*4/r.components*r.byteLength;case Fa:case Na:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Oa:case ka:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case eu:case nu:return Math.max(n,16)*Math.max(e,8)/4;case Qc:case tu:return Math.max(n,8)*Math.max(e,8)/2;case iu:case ru:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case su:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ou:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case au:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case lu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case cu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case uu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case fu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case du:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case hu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case pu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case mu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case gu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case _u:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case vu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case xu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ba:case yu:case Su:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Rm:case Mu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case bu:case Eu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function aE(n){switch(n){case Pi:case ym:return{byteLength:1,components:1};case To:case Sm:case Bo:return{byteLength:2,components:1};case mf:case gf:return{byteLength:2,components:4};case Yr:case pf:case Ei:return{byteLength:4,components:1};case Mm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function lE(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new nt,u=new WeakMap;let f;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(M,y){return p?new OffscreenCanvas(M,y):el("canvas")}function g(M,y,R){let k=1;const H=F(M);if((H.width>R||H.height>R)&&(k=R/Math.max(H.width,H.height)),k<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){const W=Math.floor(k*H.width),re=Math.floor(k*H.height);f===void 0&&(f=v(W,re));const se=y?v(W,re):f;return se.width=W,se.height=re,se.getContext("2d").drawImage(M,0,0,W,re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+H.width+"x"+H.height+") to ("+W+"x"+re+")."),se}else return"data"in M&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+H.width+"x"+H.height+")."),M;return M}function m(M){return M.generateMipmaps&&M.minFilter!==sn&&M.minFilter!==Wn}function h(M){n.generateMipmap(M)}function x(M,y,R,k,H=!1){if(M!==null){if(n[M]!==void 0)return n[M];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let W=y;if(y===n.RED&&(R===n.FLOAT&&(W=n.R32F),R===n.HALF_FLOAT&&(W=n.R16F),R===n.UNSIGNED_BYTE&&(W=n.R8)),y===n.RED_INTEGER&&(R===n.UNSIGNED_BYTE&&(W=n.R8UI),R===n.UNSIGNED_SHORT&&(W=n.R16UI),R===n.UNSIGNED_INT&&(W=n.R32UI),R===n.BYTE&&(W=n.R8I),R===n.SHORT&&(W=n.R16I),R===n.INT&&(W=n.R32I)),y===n.RG&&(R===n.FLOAT&&(W=n.RG32F),R===n.HALF_FLOAT&&(W=n.RG16F),R===n.UNSIGNED_BYTE&&(W=n.RG8)),y===n.RG_INTEGER&&(R===n.UNSIGNED_BYTE&&(W=n.RG8UI),R===n.UNSIGNED_SHORT&&(W=n.RG16UI),R===n.UNSIGNED_INT&&(W=n.RG32UI),R===n.BYTE&&(W=n.RG8I),R===n.SHORT&&(W=n.RG16I),R===n.INT&&(W=n.RG32I)),y===n.RGB&&R===n.UNSIGNED_INT_5_9_9_9_REV&&(W=n.RGB9_E5),y===n.RGBA){const re=H?Ka:lt.getTransfer(k);R===n.FLOAT&&(W=n.RGBA32F),R===n.HALF_FLOAT&&(W=n.RGBA16F),R===n.UNSIGNED_BYTE&&(W=re===ft?n.SRGB8_ALPHA8:n.RGBA8),R===n.UNSIGNED_SHORT_4_4_4_4&&(W=n.RGBA4),R===n.UNSIGNED_SHORT_5_5_5_1&&(W=n.RGB5_A1)}return(W===n.R16F||W===n.R32F||W===n.RG16F||W===n.RG32F||W===n.RGBA16F||W===n.RGBA32F)&&e.get("EXT_color_buffer_float"),W}function _(M,y){let R;return M?y===null||y===Yr||y===zs?R=n.DEPTH24_STENCIL8:y===Ei?R=n.DEPTH32F_STENCIL8:y===To&&(R=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Yr||y===zs?R=n.DEPTH_COMPONENT24:y===Ei?R=n.DEPTH_COMPONENT32F:y===To&&(R=n.DEPTH_COMPONENT16),R}function S(M,y){return m(M)===!0||M.isFramebufferTexture&&M.minFilter!==sn&&M.minFilter!==Wn?Math.log2(Math.max(y.width,y.height))+1:M.mipmaps!==void 0&&M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?y.mipmaps.length:1}function T(M){const y=M.target;y.removeEventListener("dispose",T),A(y),y.isVideoTexture&&u.delete(y)}function E(M){const y=M.target;y.removeEventListener("dispose",E),b(y)}function A(M){const y=i.get(M);if(y.__webglInit===void 0)return;const R=M.source,k=d.get(R);if(k){const H=k[y.__cacheKey];H.usedTimes--,H.usedTimes===0&&P(M),Object.keys(k).length===0&&d.delete(R)}i.remove(M)}function P(M){const y=i.get(M);n.deleteTexture(y.__webglTexture);const R=M.source,k=d.get(R);delete k[y.__cacheKey],o.memory.textures--}function b(M){const y=i.get(M);if(M.depthTexture&&M.depthTexture.dispose(),M.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(y.__webglFramebuffer[k]))for(let H=0;H<y.__webglFramebuffer[k].length;H++)n.deleteFramebuffer(y.__webglFramebuffer[k][H]);else n.deleteFramebuffer(y.__webglFramebuffer[k]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[k])}else{if(Array.isArray(y.__webglFramebuffer))for(let k=0;k<y.__webglFramebuffer.length;k++)n.deleteFramebuffer(y.__webglFramebuffer[k]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let k=0;k<y.__webglColorRenderbuffer.length;k++)y.__webglColorRenderbuffer[k]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[k]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const R=M.textures;for(let k=0,H=R.length;k<H;k++){const W=i.get(R[k]);W.__webglTexture&&(n.deleteTexture(W.__webglTexture),o.memory.textures--),i.remove(R[k])}i.remove(M)}let w=0;function I(){w=0}function Y(){const M=w;return M>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+M+" texture units while this GPU supports only "+r.maxTextures),w+=1,M}function V(M){const y=[];return y.push(M.wrapS),y.push(M.wrapT),y.push(M.wrapR||0),y.push(M.magFilter),y.push(M.minFilter),y.push(M.anisotropy),y.push(M.internalFormat),y.push(M.format),y.push(M.type),y.push(M.generateMipmaps),y.push(M.premultiplyAlpha),y.push(M.flipY),y.push(M.unpackAlignment),y.push(M.colorSpace),y.join()}function K(M,y){const R=i.get(M);if(M.isVideoTexture&&N(M),M.isRenderTargetTexture===!1&&M.version>0&&R.__version!==M.version){const k=M.image;if(k===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(k.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ge(R,M,y);return}}t.bindTexture(n.TEXTURE_2D,R.__webglTexture,n.TEXTURE0+y)}function ie(M,y){const R=i.get(M);if(M.version>0&&R.__version!==M.version){Ge(R,M,y);return}t.bindTexture(n.TEXTURE_2D_ARRAY,R.__webglTexture,n.TEXTURE0+y)}function $(M,y){const R=i.get(M);if(M.version>0&&R.__version!==M.version){Ge(R,M,y);return}t.bindTexture(n.TEXTURE_3D,R.__webglTexture,n.TEXTURE0+y)}function te(M,y){const R=i.get(M);if(M.version>0&&R.__version!==M.version){J(R,M,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+y)}const B={[Zc]:n.REPEAT,[Nr]:n.CLAMP_TO_EDGE,[Jc]:n.MIRRORED_REPEAT},fe={[sn]:n.NEAREST,[Kx]:n.NEAREST_MIPMAP_NEAREST,[na]:n.NEAREST_MIPMAP_LINEAR,[Wn]:n.LINEAR,[ql]:n.LINEAR_MIPMAP_NEAREST,[Or]:n.LINEAR_MIPMAP_LINEAR},pe={[ty]:n.NEVER,[ay]:n.ALWAYS,[ny]:n.LESS,[Pm]:n.LEQUAL,[iy]:n.EQUAL,[oy]:n.GEQUAL,[ry]:n.GREATER,[sy]:n.NOTEQUAL};function ge(M,y){if(y.type===Ei&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Wn||y.magFilter===ql||y.magFilter===na||y.magFilter===Or||y.minFilter===Wn||y.minFilter===ql||y.minFilter===na||y.minFilter===Or)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(M,n.TEXTURE_WRAP_S,B[y.wrapS]),n.texParameteri(M,n.TEXTURE_WRAP_T,B[y.wrapT]),(M===n.TEXTURE_3D||M===n.TEXTURE_2D_ARRAY)&&n.texParameteri(M,n.TEXTURE_WRAP_R,B[y.wrapR]),n.texParameteri(M,n.TEXTURE_MAG_FILTER,fe[y.magFilter]),n.texParameteri(M,n.TEXTURE_MIN_FILTER,fe[y.minFilter]),y.compareFunction&&(n.texParameteri(M,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(M,n.TEXTURE_COMPARE_FUNC,pe[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===sn||y.minFilter!==na&&y.minFilter!==Or||y.type===Ei&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const R=e.get("EXT_texture_filter_anisotropic");n.texParameterf(M,R.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Se(M,y){let R=!1;M.__webglInit===void 0&&(M.__webglInit=!0,y.addEventListener("dispose",T));const k=y.source;let H=d.get(k);H===void 0&&(H={},d.set(k,H));const W=V(y);if(W!==M.__cacheKey){H[W]===void 0&&(H[W]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,R=!0),H[W].usedTimes++;const re=H[M.__cacheKey];re!==void 0&&(H[M.__cacheKey].usedTimes--,re.usedTimes===0&&P(y)),M.__cacheKey=W,M.__webglTexture=H[W].texture}return R}function Ge(M,y,R){let k=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(k=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(k=n.TEXTURE_3D);const H=Se(M,y),W=y.source;t.bindTexture(k,M.__webglTexture,n.TEXTURE0+R);const re=i.get(W);if(W.version!==re.__version||H===!0){t.activeTexture(n.TEXTURE0+R);const se=lt.getPrimaries(lt.workingColorSpace),ae=y.colorSpace===Yi?null:lt.getPrimaries(y.colorSpace),ye=y.colorSpace===Yi||se===ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let oe=g(y.image,!1,r.maxTextureSize);oe=O(y,oe);const de=s.convert(y.format,y.colorSpace),Be=s.convert(y.type);let Pe=x(y.internalFormat,de,Be,y.colorSpace,y.isVideoTexture);ge(k,y);let be;const Ue=y.mipmaps,Ae=y.isVideoTexture!==!0,Qe=re.__version===void 0||H===!0,z=W.dataReady,he=S(y,oe);if(y.isDepthTexture)Pe=_(y.format===Vs,y.type),Qe&&(Ae?t.texStorage2D(n.TEXTURE_2D,1,Pe,oe.width,oe.height):t.texImage2D(n.TEXTURE_2D,0,Pe,oe.width,oe.height,0,de,Be,null));else if(y.isDataTexture)if(Ue.length>0){Ae&&Qe&&t.texStorage2D(n.TEXTURE_2D,he,Pe,Ue[0].width,Ue[0].height);for(let le=0,ce=Ue.length;le<ce;le++)be=Ue[le],Ae?z&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,be.width,be.height,de,Be,be.data):t.texImage2D(n.TEXTURE_2D,le,Pe,be.width,be.height,0,de,Be,be.data);y.generateMipmaps=!1}else Ae?(Qe&&t.texStorage2D(n.TEXTURE_2D,he,Pe,oe.width,oe.height),z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,oe.width,oe.height,de,Be,oe.data)):t.texImage2D(n.TEXTURE_2D,0,Pe,oe.width,oe.height,0,de,Be,oe.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Ae&&Qe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,he,Pe,Ue[0].width,Ue[0].height,oe.depth);for(let le=0,ce=Ue.length;le<ce;le++)if(be=Ue[le],y.format!==Xn)if(de!==null)if(Ae){if(z)if(y.layerUpdates.size>0){const xe=Ph(be.width,be.height,y.format,y.type);for(const Ne of y.layerUpdates){const et=be.data.subarray(Ne*xe/be.data.BYTES_PER_ELEMENT,(Ne+1)*xe/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,Ne,be.width,be.height,1,de,et,0,0)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,be.width,be.height,oe.depth,de,be.data,0,0)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,Pe,be.width,be.height,oe.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ae?z&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,be.width,be.height,oe.depth,de,Be,be.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,Pe,be.width,be.height,oe.depth,0,de,Be,be.data)}else{Ae&&Qe&&t.texStorage2D(n.TEXTURE_2D,he,Pe,Ue[0].width,Ue[0].height);for(let le=0,ce=Ue.length;le<ce;le++)be=Ue[le],y.format!==Xn?de!==null?Ae?z&&t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,be.width,be.height,de,be.data):t.compressedTexImage2D(n.TEXTURE_2D,le,Pe,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ae?z&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,be.width,be.height,de,Be,be.data):t.texImage2D(n.TEXTURE_2D,le,Pe,be.width,be.height,0,de,Be,be.data)}else if(y.isDataArrayTexture)if(Ae){if(Qe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,he,Pe,oe.width,oe.height,oe.depth),z)if(y.layerUpdates.size>0){const le=Ph(oe.width,oe.height,y.format,y.type);for(const ce of y.layerUpdates){const xe=oe.data.subarray(ce*le/oe.data.BYTES_PER_ELEMENT,(ce+1)*le/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ce,oe.width,oe.height,1,de,Be,xe)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,de,Be,oe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Pe,oe.width,oe.height,oe.depth,0,de,Be,oe.data);else if(y.isData3DTexture)Ae?(Qe&&t.texStorage3D(n.TEXTURE_3D,he,Pe,oe.width,oe.height,oe.depth),z&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,de,Be,oe.data)):t.texImage3D(n.TEXTURE_3D,0,Pe,oe.width,oe.height,oe.depth,0,de,Be,oe.data);else if(y.isFramebufferTexture){if(Qe)if(Ae)t.texStorage2D(n.TEXTURE_2D,he,Pe,oe.width,oe.height);else{let le=oe.width,ce=oe.height;for(let xe=0;xe<he;xe++)t.texImage2D(n.TEXTURE_2D,xe,Pe,le,ce,0,de,Be,null),le>>=1,ce>>=1}}else if(Ue.length>0){if(Ae&&Qe){const le=F(Ue[0]);t.texStorage2D(n.TEXTURE_2D,he,Pe,le.width,le.height)}for(let le=0,ce=Ue.length;le<ce;le++)be=Ue[le],Ae?z&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,de,Be,be):t.texImage2D(n.TEXTURE_2D,le,Pe,de,Be,be);y.generateMipmaps=!1}else if(Ae){if(Qe){const le=F(oe);t.texStorage2D(n.TEXTURE_2D,he,Pe,le.width,le.height)}z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,de,Be,oe)}else t.texImage2D(n.TEXTURE_2D,0,Pe,de,Be,oe);m(y)&&h(k),re.__version=W.version,y.onUpdate&&y.onUpdate(y)}M.__version=y.version}function J(M,y,R){if(y.image.length!==6)return;const k=Se(M,y),H=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,M.__webglTexture,n.TEXTURE0+R);const W=i.get(H);if(H.version!==W.__version||k===!0){t.activeTexture(n.TEXTURE0+R);const re=lt.getPrimaries(lt.workingColorSpace),se=y.colorSpace===Yi?null:lt.getPrimaries(y.colorSpace),ae=y.colorSpace===Yi||re===se?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);const ye=y.isCompressedTexture||y.image[0].isCompressedTexture,oe=y.image[0]&&y.image[0].isDataTexture,de=[];for(let ce=0;ce<6;ce++)!ye&&!oe?de[ce]=g(y.image[ce],!0,r.maxCubemapSize):de[ce]=oe?y.image[ce].image:y.image[ce],de[ce]=O(y,de[ce]);const Be=de[0],Pe=s.convert(y.format,y.colorSpace),be=s.convert(y.type),Ue=x(y.internalFormat,Pe,be,y.colorSpace),Ae=y.isVideoTexture!==!0,Qe=W.__version===void 0||k===!0,z=H.dataReady;let he=S(y,Be);ge(n.TEXTURE_CUBE_MAP,y);let le;if(ye){Ae&&Qe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,he,Ue,Be.width,Be.height);for(let ce=0;ce<6;ce++){le=de[ce].mipmaps;for(let xe=0;xe<le.length;xe++){const Ne=le[xe];y.format!==Xn?Pe!==null?Ae?z&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,xe,0,0,Ne.width,Ne.height,Pe,Ne.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,xe,Ue,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ae?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,xe,0,0,Ne.width,Ne.height,Pe,be,Ne.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,xe,Ue,Ne.width,Ne.height,0,Pe,be,Ne.data)}}}else{if(le=y.mipmaps,Ae&&Qe){le.length>0&&he++;const ce=F(de[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,he,Ue,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(oe){Ae?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,de[ce].width,de[ce].height,Pe,be,de[ce].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Ue,de[ce].width,de[ce].height,0,Pe,be,de[ce].data);for(let xe=0;xe<le.length;xe++){const et=le[xe].image[ce].image;Ae?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,xe+1,0,0,et.width,et.height,Pe,be,et.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,xe+1,Ue,et.width,et.height,0,Pe,be,et.data)}}else{Ae?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Pe,be,de[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Ue,Pe,be,de[ce]);for(let xe=0;xe<le.length;xe++){const Ne=le[xe];Ae?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,xe+1,0,0,Pe,be,Ne.image[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,xe+1,Ue,Pe,be,Ne.image[ce])}}}m(y)&&h(n.TEXTURE_CUBE_MAP),W.__version=H.version,y.onUpdate&&y.onUpdate(y)}M.__version=y.version}function ue(M,y,R,k,H,W){const re=s.convert(R.format,R.colorSpace),se=s.convert(R.type),ae=x(R.internalFormat,re,se,R.colorSpace);if(!i.get(y).__hasExternalTextures){const oe=Math.max(1,y.width>>W),de=Math.max(1,y.height>>W);H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?t.texImage3D(H,W,ae,oe,de,y.depth,0,re,se,null):t.texImage2D(H,W,ae,oe,de,0,re,se,null)}t.bindFramebuffer(n.FRAMEBUFFER,M),j(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,k,H,i.get(R).__webglTexture,0,q(y)):(H===n.TEXTURE_2D||H>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&H<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,k,H,i.get(R).__webglTexture,W),t.bindFramebuffer(n.FRAMEBUFFER,null)}function _e(M,y,R){if(n.bindRenderbuffer(n.RENDERBUFFER,M),y.depthBuffer){const k=y.depthTexture,H=k&&k.isDepthTexture?k.type:null,W=_(y.stencilBuffer,H),re=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=q(y);j(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,se,W,y.width,y.height):R?n.renderbufferStorageMultisample(n.RENDERBUFFER,se,W,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,W,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,M)}else{const k=y.textures;for(let H=0;H<k.length;H++){const W=k[H],re=s.convert(W.format,W.colorSpace),se=s.convert(W.type),ae=x(W.internalFormat,re,se,W.colorSpace),ye=q(y);R&&j(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ye,ae,y.width,y.height):j(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ye,ae,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,ae,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ve(M,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,M),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(y.depthTexture).__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),K(y.depthTexture,0);const k=i.get(y.depthTexture).__webglTexture,H=q(y);if(y.depthTexture.format===Ls)j(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,k,0,H):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,k,0);else if(y.depthTexture.format===Vs)j(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,k,0,H):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,k,0);else throw new Error("Unknown depthTexture format")}function Le(M){const y=i.get(M),R=M.isWebGLCubeRenderTarget===!0;if(M.depthTexture&&!y.__autoAllocateDepthBuffer){if(R)throw new Error("target.depthTexture not supported in Cube render targets");ve(y.__webglFramebuffer,M)}else if(R){y.__webglDepthbuffer=[];for(let k=0;k<6;k++)t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[k]),y.__webglDepthbuffer[k]=n.createRenderbuffer(),_e(y.__webglDepthbuffer[k],M,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer=n.createRenderbuffer(),_e(y.__webglDepthbuffer,M,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function Re(M,y,R){const k=i.get(M);y!==void 0&&ue(k.__webglFramebuffer,M,M.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),R!==void 0&&Le(M)}function Ie(M){const y=M.texture,R=i.get(M),k=i.get(y);M.addEventListener("dispose",E);const H=M.textures,W=M.isWebGLCubeRenderTarget===!0,re=H.length>1;if(re||(k.__webglTexture===void 0&&(k.__webglTexture=n.createTexture()),k.__version=y.version,o.memory.textures++),W){R.__webglFramebuffer=[];for(let se=0;se<6;se++)if(y.mipmaps&&y.mipmaps.length>0){R.__webglFramebuffer[se]=[];for(let ae=0;ae<y.mipmaps.length;ae++)R.__webglFramebuffer[se][ae]=n.createFramebuffer()}else R.__webglFramebuffer[se]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){R.__webglFramebuffer=[];for(let se=0;se<y.mipmaps.length;se++)R.__webglFramebuffer[se]=n.createFramebuffer()}else R.__webglFramebuffer=n.createFramebuffer();if(re)for(let se=0,ae=H.length;se<ae;se++){const ye=i.get(H[se]);ye.__webglTexture===void 0&&(ye.__webglTexture=n.createTexture(),o.memory.textures++)}if(M.samples>0&&j(M)===!1){R.__webglMultisampledFramebuffer=n.createFramebuffer(),R.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,R.__webglMultisampledFramebuffer);for(let se=0;se<H.length;se++){const ae=H[se];R.__webglColorRenderbuffer[se]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,R.__webglColorRenderbuffer[se]);const ye=s.convert(ae.format,ae.colorSpace),oe=s.convert(ae.type),de=x(ae.internalFormat,ye,oe,ae.colorSpace,M.isXRRenderTarget===!0),Be=q(M);n.renderbufferStorageMultisample(n.RENDERBUFFER,Be,de,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,R.__webglColorRenderbuffer[se])}n.bindRenderbuffer(n.RENDERBUFFER,null),M.depthBuffer&&(R.__webglDepthRenderbuffer=n.createRenderbuffer(),_e(R.__webglDepthRenderbuffer,M,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(W){t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture),ge(n.TEXTURE_CUBE_MAP,y);for(let se=0;se<6;se++)if(y.mipmaps&&y.mipmaps.length>0)for(let ae=0;ae<y.mipmaps.length;ae++)ue(R.__webglFramebuffer[se][ae],M,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,ae);else ue(R.__webglFramebuffer[se],M,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);m(y)&&h(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(re){for(let se=0,ae=H.length;se<ae;se++){const ye=H[se],oe=i.get(ye);t.bindTexture(n.TEXTURE_2D,oe.__webglTexture),ge(n.TEXTURE_2D,ye),ue(R.__webglFramebuffer,M,ye,n.COLOR_ATTACHMENT0+se,n.TEXTURE_2D,0),m(ye)&&h(n.TEXTURE_2D)}t.unbindTexture()}else{let se=n.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(se=M.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(se,k.__webglTexture),ge(se,y),y.mipmaps&&y.mipmaps.length>0)for(let ae=0;ae<y.mipmaps.length;ae++)ue(R.__webglFramebuffer[ae],M,y,n.COLOR_ATTACHMENT0,se,ae);else ue(R.__webglFramebuffer,M,y,n.COLOR_ATTACHMENT0,se,0);m(y)&&h(se),t.unbindTexture()}M.depthBuffer&&Le(M)}function We(M){const y=M.textures;for(let R=0,k=y.length;R<k;R++){const H=y[R];if(m(H)){const W=M.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,re=i.get(H).__webglTexture;t.bindTexture(W,re),h(W),t.unbindTexture()}}}const U=[],L=[];function D(M){if(M.samples>0){if(j(M)===!1){const y=M.textures,R=M.width,k=M.height;let H=n.COLOR_BUFFER_BIT;const W=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=i.get(M),se=y.length>1;if(se)for(let ae=0;ae<y.length;ae++)t.bindFramebuffer(n.FRAMEBUFFER,re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,re.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,re.__webglFramebuffer);for(let ae=0;ae<y.length;ae++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(H|=n.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(H|=n.STENCIL_BUFFER_BIT)),se){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,re.__webglColorRenderbuffer[ae]);const ye=i.get(y[ae]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ye,0)}n.blitFramebuffer(0,0,R,k,0,0,R,k,H,n.NEAREST),l===!0&&(U.length=0,L.length=0,U.push(n.COLOR_ATTACHMENT0+ae),M.depthBuffer&&M.resolveDepthBuffer===!1&&(U.push(W),L.push(W),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,L)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,U))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),se)for(let ae=0;ae<y.length;ae++){t.bindFramebuffer(n.FRAMEBUFFER,re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.RENDERBUFFER,re.__webglColorRenderbuffer[ae]);const ye=i.get(y[ae]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.TEXTURE_2D,ye,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,re.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.resolveDepthBuffer===!1&&l){const y=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function q(M){return Math.min(r.maxSamples,M.samples)}function j(M){const y=i.get(M);return M.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function N(M){const y=o.render.frame;u.get(M)!==y&&(u.set(M,y),M.update())}function O(M,y){const R=M.colorSpace,k=M.format,H=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||R!==hr&&R!==Yi&&(lt.getTransfer(R)===ft?(k!==Xn||H!==Pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",R)),y}function F(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(c.width=M.naturalWidth||M.width,c.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(c.width=M.displayWidth,c.height=M.displayHeight):(c.width=M.width,c.height=M.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=I,this.setTexture2D=K,this.setTexture2DArray=ie,this.setTexture3D=$,this.setTextureCube=te,this.rebindTextures=Re,this.setupRenderTarget=Ie,this.updateRenderTargetMipmap=We,this.updateMultisampleRenderTarget=D,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=j}function cE(n,e){function t(i,r=Yi){let s;const o=lt.getTransfer(r);if(i===Pi)return n.UNSIGNED_BYTE;if(i===mf)return n.UNSIGNED_SHORT_4_4_4_4;if(i===gf)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Mm)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ym)return n.BYTE;if(i===Sm)return n.SHORT;if(i===To)return n.UNSIGNED_SHORT;if(i===pf)return n.INT;if(i===Yr)return n.UNSIGNED_INT;if(i===Ei)return n.FLOAT;if(i===Bo)return n.HALF_FLOAT;if(i===bm)return n.ALPHA;if(i===Em)return n.RGB;if(i===Xn)return n.RGBA;if(i===wm)return n.LUMINANCE;if(i===Tm)return n.LUMINANCE_ALPHA;if(i===Ls)return n.DEPTH_COMPONENT;if(i===Vs)return n.DEPTH_STENCIL;if(i===Am)return n.RED;if(i===_f)return n.RED_INTEGER;if(i===Cm)return n.RG;if(i===vf)return n.RG_INTEGER;if(i===xf)return n.RGBA_INTEGER;if(i===Fa||i===Na||i===Oa||i===ka)if(o===ft)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Fa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Na)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Oa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ka)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Fa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Na)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Oa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ka)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Qc||i===eu||i===tu||i===nu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Qc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===eu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===tu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===nu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===iu||i===ru||i===su)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===iu||i===ru)return o===ft?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===su)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ou||i===au||i===lu||i===cu||i===uu||i===fu||i===du||i===hu||i===pu||i===mu||i===gu||i===_u||i===vu||i===xu)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===ou)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===au)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===lu)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===cu)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===uu)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===fu)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===du)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===hu)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===pu)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===mu)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===gu)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===_u)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===vu)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===xu)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ba||i===yu||i===Su)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Ba)return o===ft?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===yu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Su)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Rm||i===Mu||i===bu||i===Eu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ba)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Mu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===bu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Eu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===zs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class uE extends yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Ea extends wn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const fE={type:"move"};class yc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ea,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ea,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ne,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ne),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ea,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ne,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ne),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const g of e.hand.values()){const m=t.getJointPose(g,i),h=this._getHandJoint(c,g);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),p=.02,v=.005;c.inputState.pinching&&d>p+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(fE)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Ea;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const dE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hE=`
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

}`;class pE{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const r=new an,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Yn({vertexShader:dE,fragmentShader:hE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Dn(new es(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class mE extends Zs{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,d=null,p=null,v=null;const g=new pE,m=t.getContextAttributes();let h=null,x=null;const _=[],S=[],T=new nt;let E=null;const A=new yn;A.layers.enable(1),A.viewport=new Ft;const P=new yn;P.layers.enable(2),P.viewport=new Ft;const b=[A,P],w=new uE;w.layers.enable(1),w.layers.enable(2);let I=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ue=_[J];return ue===void 0&&(ue=new yc,_[J]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(J){let ue=_[J];return ue===void 0&&(ue=new yc,_[J]=ue),ue.getGripSpace()},this.getHand=function(J){let ue=_[J];return ue===void 0&&(ue=new yc,_[J]=ue),ue.getHandSpace()};function V(J){const ue=S.indexOf(J.inputSource);if(ue===-1)return;const _e=_[ue];_e!==void 0&&(_e.update(J.inputSource,J.frame,c||o),_e.dispatchEvent({type:J.type,data:J.inputSource}))}function K(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",K),r.removeEventListener("inputsourceschange",ie);for(let J=0;J<_.length;J++){const ue=S[J];ue!==null&&(S[J]=null,_[J].disconnect(ue))}I=null,Y=null,g.reset(),e.setRenderTarget(h),p=null,d=null,f=null,r=null,x=null,Ge.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(h=e.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",K),r.addEventListener("inputsourceschange",ie),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),r.renderState.layers===void 0){const ue={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ue),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new lr(p.framebufferWidth,p.framebufferHeight,{format:Xn,type:Pi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ue=null,_e=null,ve=null;m.depth&&(ve=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=m.stencil?Vs:Ls,_e=m.stencil?zs:Yr);const Le={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:s};f=new XRWebGLBinding(r,t),d=f.createProjectionLayer(Le),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new lr(d.textureWidth,d.textureHeight,{format:Xn,type:Pi,depthTexture:new $m(d.textureWidth,d.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Ge.setContext(r),Ge.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ie(J){for(let ue=0;ue<J.removed.length;ue++){const _e=J.removed[ue],ve=S.indexOf(_e);ve>=0&&(S[ve]=null,_[ve].disconnect(_e))}for(let ue=0;ue<J.added.length;ue++){const _e=J.added[ue];let ve=S.indexOf(_e);if(ve===-1){for(let Re=0;Re<_.length;Re++)if(Re>=S.length){S.push(_e),ve=Re;break}else if(S[Re]===null){S[Re]=_e,ve=Re;break}if(ve===-1)break}const Le=_[ve];Le&&Le.connect(_e)}}const $=new ne,te=new ne;function B(J,ue,_e){$.setFromMatrixPosition(ue.matrixWorld),te.setFromMatrixPosition(_e.matrixWorld);const ve=$.distanceTo(te),Le=ue.projectionMatrix.elements,Re=_e.projectionMatrix.elements,Ie=Le[14]/(Le[10]-1),We=Le[14]/(Le[10]+1),U=(Le[9]+1)/Le[5],L=(Le[9]-1)/Le[5],D=(Le[8]-1)/Le[0],q=(Re[8]+1)/Re[0],j=Ie*D,N=Ie*q,O=ve/(-D+q),F=O*-D;ue.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(F),J.translateZ(O),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert();const M=Ie+O,y=We+O,R=j-F,k=N+(ve-F),H=U*We/y*M,W=L*We/y*M;J.projectionMatrix.makePerspective(R,k,H,W,M,y),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}function fe(J,ue){ue===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ue.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;g.texture!==null&&(J.near=g.depthNear,J.far=g.depthFar),w.near=P.near=A.near=J.near,w.far=P.far=A.far=J.far,(I!==w.near||Y!==w.far)&&(r.updateRenderState({depthNear:w.near,depthFar:w.far}),I=w.near,Y=w.far,A.near=I,A.far=Y,P.near=I,P.far=Y,A.updateProjectionMatrix(),P.updateProjectionMatrix(),J.updateProjectionMatrix());const ue=J.parent,_e=w.cameras;fe(w,ue);for(let ve=0;ve<_e.length;ve++)fe(_e[ve],ue);_e.length===2?B(w,A,P):w.projectionMatrix.copy(A.projectionMatrix),pe(J,w,ue)};function pe(J,ue,_e){_e===null?J.matrix.copy(ue.matrixWorld):(J.matrix.copy(_e.matrixWorld),J.matrix.invert(),J.matrix.multiply(ue.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ue.projectionMatrix),J.projectionMatrixInverse.copy(ue.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=wu*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(w)};let ge=null;function Se(J,ue){if(u=ue.getViewerPose(c||o),v=ue,u!==null){const _e=u.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let ve=!1;_e.length!==w.cameras.length&&(w.cameras.length=0,ve=!0);for(let Re=0;Re<_e.length;Re++){const Ie=_e[Re];let We=null;if(p!==null)We=p.getViewport(Ie);else{const L=f.getViewSubImage(d,Ie);We=L.viewport,Re===0&&(e.setRenderTargetTextures(x,L.colorTexture,d.ignoreDepthValues?void 0:L.depthStencilTexture),e.setRenderTarget(x))}let U=b[Re];U===void 0&&(U=new yn,U.layers.enable(Re),U.viewport=new Ft,b[Re]=U),U.matrix.fromArray(Ie.transform.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale),U.projectionMatrix.fromArray(Ie.projectionMatrix),U.projectionMatrixInverse.copy(U.projectionMatrix).invert(),U.viewport.set(We.x,We.y,We.width,We.height),Re===0&&(w.matrix.copy(U.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),ve===!0&&w.cameras.push(U)}const Le=r.enabledFeatures;if(Le&&Le.includes("depth-sensing")){const Re=f.getDepthInformation(_e[0]);Re&&Re.isValid&&Re.texture&&g.init(e,Re,r.renderState)}}for(let _e=0;_e<_.length;_e++){const ve=S[_e],Le=_[_e];ve!==null&&Le!==void 0&&Le.update(ve,ue,c||o)}ge&&ge(J,ue),ue.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ue}),v=null}const Ge=new Wm;Ge.setAnimationLoop(Se),this.setAnimationLoop=function(J){ge=J},this.dispose=function(){}}}const Er=new Li,gE=new Pt;function _E(n,e){function t(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function i(m,h){h.color.getRGB(m.fogColor.value,zm(n)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function r(m,h,x,_,S){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(m,h):h.isMeshToonMaterial?(s(m,h),f(m,h)):h.isMeshPhongMaterial?(s(m,h),u(m,h)):h.isMeshStandardMaterial?(s(m,h),d(m,h),h.isMeshPhysicalMaterial&&p(m,h,S)):h.isMeshMatcapMaterial?(s(m,h),v(m,h)):h.isMeshDepthMaterial?s(m,h):h.isMeshDistanceMaterial?(s(m,h),g(m,h)):h.isMeshNormalMaterial?s(m,h):h.isLineBasicMaterial?(o(m,h),h.isLineDashedMaterial&&a(m,h)):h.isPointsMaterial?l(m,h,x,_):h.isSpriteMaterial?c(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,t(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===on&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,t(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===on&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,t(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,t(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);const x=e.get(h),_=x.envMap,S=x.envMapRotation;_&&(m.envMap.value=_,Er.copy(S),Er.x*=-1,Er.y*=-1,Er.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Er.y*=-1,Er.z*=-1),m.envMapRotation.value.setFromMatrix4(gE.makeRotationFromEuler(Er)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,m.aoMapTransform))}function o(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform))}function a(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function l(m,h,x,_){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*x,m.scale.value=_*.5,h.map&&(m.map.value=h.map,t(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function c(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function u(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function f(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function d(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,x){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===on&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,h){h.matcap&&(m.matcap.value=h.matcap)}function g(m,h){const x=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function vE(n,e,t,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,_){const S=_.program;i.uniformBlockBinding(x,S)}function c(x,_){let S=r[x.id];S===void 0&&(v(x),S=u(x),r[x.id]=S,x.addEventListener("dispose",m));const T=_.program;i.updateUBOMapping(x,T);const E=e.render.frame;s[x.id]!==E&&(d(x),s[x.id]=E)}function u(x){const _=f();x.__bindingPointIndex=_;const S=n.createBuffer(),T=x.__size,E=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,T,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,S),S}function f(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const _=r[x.id],S=x.uniforms,T=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let E=0,A=S.length;E<A;E++){const P=Array.isArray(S[E])?S[E]:[S[E]];for(let b=0,w=P.length;b<w;b++){const I=P[b];if(p(I,E,b,T)===!0){const Y=I.__offset,V=Array.isArray(I.value)?I.value:[I.value];let K=0;for(let ie=0;ie<V.length;ie++){const $=V[ie],te=g($);typeof $=="number"||typeof $=="boolean"?(I.__data[0]=$,n.bufferSubData(n.UNIFORM_BUFFER,Y+K,I.__data)):$.isMatrix3?(I.__data[0]=$.elements[0],I.__data[1]=$.elements[1],I.__data[2]=$.elements[2],I.__data[3]=0,I.__data[4]=$.elements[3],I.__data[5]=$.elements[4],I.__data[6]=$.elements[5],I.__data[7]=0,I.__data[8]=$.elements[6],I.__data[9]=$.elements[7],I.__data[10]=$.elements[8],I.__data[11]=0):($.toArray(I.__data,K),K+=te.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,Y,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(x,_,S,T){const E=x.value,A=_+"_"+S;if(T[A]===void 0)return typeof E=="number"||typeof E=="boolean"?T[A]=E:T[A]=E.clone(),!0;{const P=T[A];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return T[A]=E,!0}else if(P.equals(E)===!1)return P.copy(E),!0}return!1}function v(x){const _=x.uniforms;let S=0;const T=16;for(let A=0,P=_.length;A<P;A++){const b=Array.isArray(_[A])?_[A]:[_[A]];for(let w=0,I=b.length;w<I;w++){const Y=b[w],V=Array.isArray(Y.value)?Y.value:[Y.value];for(let K=0,ie=V.length;K<ie;K++){const $=V[K],te=g($),B=S%T;B!==0&&T-B<te.boundary&&(S+=T-B),Y.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=S,S+=te.storage}}}const E=S%T;return E>0&&(S+=T-E),x.__size=S,x.__cache={},this}function g(x){const _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function m(x){const _=x.target;_.removeEventListener("dispose",m);const S=o.indexOf(_.__bindingPointIndex);o.splice(S,1),n.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function h(){for(const x in r)n.deleteBuffer(r[x]);o=[],r={},s={}}return{bind:l,update:c,dispose:h}}class bf{constructor(e={}){const{canvas:t=cy(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const p=new Uint32Array(4),v=new Int32Array(4);let g=null,m=null;const h=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Qn,this.toneMapping=tr,this.toneMappingExposure=1;const _=this;let S=!1,T=0,E=0,A=null,P=-1,b=null;const w=new Ft,I=new Ft;let Y=null;const V=new Xe(0);let K=0,ie=t.width,$=t.height,te=1,B=null,fe=null;const pe=new Ft(0,0,ie,$),ge=new Ft(0,0,ie,$);let Se=!1;const Ge=new Gm;let J=!1,ue=!1;const _e=new Pt,ve=new ne,Le=new Ft,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ie=!1;function We(){return A===null?te:1}let U=i;function L(C,G){return t.getContext(C,G)}try{const C={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${hf}`),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",ce,!1),t.addEventListener("webglcontextcreationerror",xe,!1),U===null){const G="webgl2";if(U=L(G,C),U===null)throw L(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let D,q,j,N,O,F,M,y,R,k,H,W,re,se,ae,ye,oe,de,Be,Pe,be,Ue,Ae,Qe;function z(){D=new Tb(U),D.init(),Ue=new cE(U,D),q=new yb(U,D,e,Ue),j=new oE(U),N=new Rb(U),O=new $1,F=new lE(U,D,j,O,q,Ue,N),M=new Mb(_),y=new wb(_),R=new Ny(U),Ae=new vb(U,R),k=new Ab(U,R,N,Ae),H=new Lb(U,k,R,N),Be=new Pb(U,q,F),ye=new Sb(O),W=new X1(_,M,y,D,q,Ae,ye),re=new _E(_,O),se=new Y1,ae=new eE(D),de=new _b(_,M,y,j,H,d,l),oe=new sE(_,H,q),Qe=new vE(U,N,q,j),Pe=new xb(U,D,N),be=new Cb(U,D,N),N.programs=W.programs,_.capabilities=q,_.extensions=D,_.properties=O,_.renderLists=se,_.shadowMap=oe,_.state=j,_.info=N}z();const he=new mE(_,U);this.xr=he,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const C=D.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=D.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(C){C!==void 0&&(te=C,this.setSize(ie,$,!1))},this.getSize=function(C){return C.set(ie,$)},this.setSize=function(C,G,Q=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ie=C,$=G,t.width=Math.floor(C*te),t.height=Math.floor(G*te),Q===!0&&(t.style.width=C+"px",t.style.height=G+"px"),this.setViewport(0,0,C,G)},this.getDrawingBufferSize=function(C){return C.set(ie*te,$*te).floor()},this.setDrawingBufferSize=function(C,G,Q){ie=C,$=G,te=Q,t.width=Math.floor(C*Q),t.height=Math.floor(G*Q),this.setViewport(0,0,C,G)},this.getCurrentViewport=function(C){return C.copy(w)},this.getViewport=function(C){return C.copy(pe)},this.setViewport=function(C,G,Q,ee){C.isVector4?pe.set(C.x,C.y,C.z,C.w):pe.set(C,G,Q,ee),j.viewport(w.copy(pe).multiplyScalar(te).round())},this.getScissor=function(C){return C.copy(ge)},this.setScissor=function(C,G,Q,ee){C.isVector4?ge.set(C.x,C.y,C.z,C.w):ge.set(C,G,Q,ee),j.scissor(I.copy(ge).multiplyScalar(te).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(C){j.setScissorTest(Se=C)},this.setOpaqueSort=function(C){B=C},this.setTransparentSort=function(C){fe=C},this.getClearColor=function(C){return C.copy(de.getClearColor())},this.setClearColor=function(){de.setClearColor.apply(de,arguments)},this.getClearAlpha=function(){return de.getClearAlpha()},this.setClearAlpha=function(){de.setClearAlpha.apply(de,arguments)},this.clear=function(C=!0,G=!0,Q=!0){let ee=0;if(C){let X=!1;if(A!==null){const me=A.texture.format;X=me===xf||me===vf||me===_f}if(X){const me=A.texture.type,Ee=me===Pi||me===Yr||me===To||me===zs||me===mf||me===gf,we=de.getClearColor(),Te=de.getClearAlpha(),Oe=we.r,ze=we.g,De=we.b;Ee?(p[0]=Oe,p[1]=ze,p[2]=De,p[3]=Te,U.clearBufferuiv(U.COLOR,0,p)):(v[0]=Oe,v[1]=ze,v[2]=De,v[3]=Te,U.clearBufferiv(U.COLOR,0,v))}else ee|=U.COLOR_BUFFER_BIT}G&&(ee|=U.DEPTH_BUFFER_BIT),Q&&(ee|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",ce,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),se.dispose(),ae.dispose(),O.dispose(),M.dispose(),y.dispose(),H.dispose(),Ae.dispose(),Qe.dispose(),W.dispose(),he.dispose(),he.removeEventListener("sessionstart",Zn),he.removeEventListener("sessionend",Xf),gr.stop()};function le(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function ce(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const C=N.autoReset,G=oe.enabled,Q=oe.autoUpdate,ee=oe.needsUpdate,X=oe.type;z(),N.autoReset=C,oe.enabled=G,oe.autoUpdate=Q,oe.needsUpdate=ee,oe.type=X}function xe(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ne(C){const G=C.target;G.removeEventListener("dispose",Ne),et(G)}function et(C){wt(C),O.remove(C)}function wt(C){const G=O.get(C).programs;G!==void 0&&(G.forEach(function(Q){W.releaseProgram(Q)}),C.isShaderMaterial&&W.releaseShaderCache(C))}this.renderBufferDirect=function(C,G,Q,ee,X,me){G===null&&(G=Re);const Ee=X.isMesh&&X.matrixWorld.determinant()<0,we=F_(C,G,Q,ee,X);j.setMaterial(ee,Ee);let Te=Q.index,Oe=1;if(ee.wireframe===!0){if(Te=k.getWireframeAttribute(Q),Te===void 0)return;Oe=2}const ze=Q.drawRange,De=Q.attributes.position;let rt=ze.start*Oe,_t=(ze.start+ze.count)*Oe;me!==null&&(rt=Math.max(rt,me.start*Oe),_t=Math.min(_t,(me.start+me.count)*Oe)),Te!==null?(rt=Math.max(rt,0),_t=Math.min(_t,Te.count)):De!=null&&(rt=Math.max(rt,0),_t=Math.min(_t,De.count));const vt=_t-rt;if(vt<0||vt===1/0)return;Ae.setup(X,ee,we,Q,Te);let mn,st=Pe;if(Te!==null&&(mn=R.get(Te),st=be,st.setIndex(mn)),X.isMesh)ee.wireframe===!0?(j.setLineWidth(ee.wireframeLinewidth*We()),st.setMode(U.LINES)):st.setMode(U.TRIANGLES);else if(X.isLine){let Ce=ee.linewidth;Ce===void 0&&(Ce=1),j.setLineWidth(Ce*We()),X.isLineSegments?st.setMode(U.LINES):X.isLineLoop?st.setMode(U.LINE_LOOP):st.setMode(U.LINE_STRIP)}else X.isPoints?st.setMode(U.POINTS):X.isSprite&&st.setMode(U.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)st.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(D.get("WEBGL_multi_draw"))st.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Ce=X._multiDrawStarts,Bt=X._multiDrawCounts,ot=X._multiDrawCount,kn=Te?R.get(Te).bytesPerElement:1,ns=O.get(ee).currentProgram.getUniforms();for(let gn=0;gn<ot;gn++)ns.setValue(U,"_gl_DrawID",gn),st.render(Ce[gn]/kn,Bt[gn])}else if(X.isInstancedMesh)st.renderInstances(rt,vt,X.count);else if(Q.isInstancedBufferGeometry){const Ce=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Bt=Math.min(Q.instanceCount,Ce);st.renderInstances(rt,vt,Bt)}else st.render(rt,vt)};function kt(C,G,Q){C.transparent===!0&&C.side===bi&&C.forceSinglePass===!1?(C.side=on,C.needsUpdate=!0,jo(C,G,Q),C.side=ar,C.needsUpdate=!0,jo(C,G,Q),C.side=bi):jo(C,G,Q)}this.compile=function(C,G,Q=null){Q===null&&(Q=C),m=ae.get(Q),m.init(G),x.push(m),Q.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),C!==Q&&C.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),m.setupLights();const ee=new Set;return C.traverse(function(X){const me=X.material;if(me)if(Array.isArray(me))for(let Ee=0;Ee<me.length;Ee++){const we=me[Ee];kt(we,Q,X),ee.add(we)}else kt(me,Q,X),ee.add(me)}),x.pop(),m=null,ee},this.compileAsync=function(C,G,Q=null){const ee=this.compile(C,G,Q);return new Promise(X=>{function me(){if(ee.forEach(function(Ee){O.get(Ee).currentProgram.isReady()&&ee.delete(Ee)}),ee.size===0){X(C);return}setTimeout(me,10)}D.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let it=null;function hi(C){it&&it(C)}function Zn(){gr.stop()}function Xf(){gr.start()}const gr=new Wm;gr.setAnimationLoop(hi),typeof self<"u"&&gr.setContext(self),this.setAnimationLoop=function(C){it=C,he.setAnimationLoop(C),C===null?gr.stop():gr.start()},he.addEventListener("sessionstart",Zn),he.addEventListener("sessionend",Xf),this.render=function(C,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(G),G=he.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,G,A),m=ae.get(C,x.length),m.init(G),x.push(m),_e.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Ge.setFromProjectionMatrix(_e),ue=this.localClippingEnabled,J=ye.init(this.clippingPlanes,ue),g=se.get(C,h.length),g.init(),h.push(g),he.enabled===!0&&he.isPresenting===!0){const me=_.xr.getDepthSensingMesh();me!==null&&Nl(me,G,-1/0,_.sortObjects)}Nl(C,G,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(B,fe),Ie=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,Ie&&de.addToRenderList(g,C),this.info.render.frame++,J===!0&&ye.beginShadows();const Q=m.state.shadowsArray;oe.render(Q,C,G),J===!0&&ye.endShadows(),this.info.autoReset===!0&&this.info.reset();const ee=g.opaque,X=g.transmissive;if(m.setupLights(),G.isArrayCamera){const me=G.cameras;if(X.length>0)for(let Ee=0,we=me.length;Ee<we;Ee++){const Te=me[Ee];qf(ee,X,C,Te)}Ie&&de.render(C);for(let Ee=0,we=me.length;Ee<we;Ee++){const Te=me[Ee];$f(g,C,Te,Te.viewport)}}else X.length>0&&qf(ee,X,C,G),Ie&&de.render(C),$f(g,C,G);A!==null&&(F.updateMultisampleRenderTarget(A),F.updateRenderTargetMipmap(A)),C.isScene===!0&&C.onAfterRender(_,C,G),Ae.resetDefaultState(),P=-1,b=null,x.pop(),x.length>0?(m=x[x.length-1],J===!0&&ye.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,h.pop(),h.length>0?g=h[h.length-1]:g=null};function Nl(C,G,Q,ee){if(C.visible===!1)return;if(C.layers.test(G.layers)){if(C.isGroup)Q=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(G);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Ge.intersectsSprite(C)){ee&&Le.setFromMatrixPosition(C.matrixWorld).applyMatrix4(_e);const Ee=H.update(C),we=C.material;we.visible&&g.push(C,Ee,we,Q,Le.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Ge.intersectsObject(C))){const Ee=H.update(C),we=C.material;if(ee&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Le.copy(C.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),Le.copy(Ee.boundingSphere.center)),Le.applyMatrix4(C.matrixWorld).applyMatrix4(_e)),Array.isArray(we)){const Te=Ee.groups;for(let Oe=0,ze=Te.length;Oe<ze;Oe++){const De=Te[Oe],rt=we[De.materialIndex];rt&&rt.visible&&g.push(C,Ee,rt,Q,Le.z,De)}}else we.visible&&g.push(C,Ee,we,Q,Le.z,null)}}const me=C.children;for(let Ee=0,we=me.length;Ee<we;Ee++)Nl(me[Ee],G,Q,ee)}function $f(C,G,Q,ee){const X=C.opaque,me=C.transmissive,Ee=C.transparent;m.setupLightsView(Q),J===!0&&ye.setGlobalState(_.clippingPlanes,Q),ee&&j.viewport(w.copy(ee)),X.length>0&&Yo(X,G,Q),me.length>0&&Yo(me,G,Q),Ee.length>0&&Yo(Ee,G,Q),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function qf(C,G,Q,ee){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[ee.id]===void 0&&(m.state.transmissionRenderTarget[ee.id]=new lr(1,1,{generateMipmaps:!0,type:D.has("EXT_color_buffer_half_float")||D.has("EXT_color_buffer_float")?Bo:Pi,minFilter:Or,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));const me=m.state.transmissionRenderTarget[ee.id],Ee=ee.viewport||w;me.setSize(Ee.z,Ee.w);const we=_.getRenderTarget();_.setRenderTarget(me),_.getClearColor(V),K=_.getClearAlpha(),K<1&&_.setClearColor(16777215,.5),Ie?de.render(Q):_.clear();const Te=_.toneMapping;_.toneMapping=tr;const Oe=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),m.setupLightsView(ee),J===!0&&ye.setGlobalState(_.clippingPlanes,ee),Yo(C,Q,ee),F.updateMultisampleRenderTarget(me),F.updateRenderTargetMipmap(me),D.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let De=0,rt=G.length;De<rt;De++){const _t=G[De],vt=_t.object,mn=_t.geometry,st=_t.material,Ce=_t.group;if(st.side===bi&&vt.layers.test(ee.layers)){const Bt=st.side;st.side=on,st.needsUpdate=!0,Yf(vt,Q,ee,mn,st,Ce),st.side=Bt,st.needsUpdate=!0,ze=!0}}ze===!0&&(F.updateMultisampleRenderTarget(me),F.updateRenderTargetMipmap(me))}_.setRenderTarget(we),_.setClearColor(V,K),Oe!==void 0&&(ee.viewport=Oe),_.toneMapping=Te}function Yo(C,G,Q){const ee=G.isScene===!0?G.overrideMaterial:null;for(let X=0,me=C.length;X<me;X++){const Ee=C[X],we=Ee.object,Te=Ee.geometry,Oe=ee===null?Ee.material:ee,ze=Ee.group;we.layers.test(Q.layers)&&Yf(we,G,Q,Te,Oe,ze)}}function Yf(C,G,Q,ee,X,me){C.onBeforeRender(_,G,Q,ee,X,me),C.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),X.transparent===!0&&X.side===bi&&X.forceSinglePass===!1?(X.side=on,X.needsUpdate=!0,_.renderBufferDirect(Q,G,ee,X,C,me),X.side=ar,X.needsUpdate=!0,_.renderBufferDirect(Q,G,ee,X,C,me),X.side=bi):_.renderBufferDirect(Q,G,ee,X,C,me),C.onAfterRender(_,G,Q,ee,X,me)}function jo(C,G,Q){G.isScene!==!0&&(G=Re);const ee=O.get(C),X=m.state.lights,me=m.state.shadowsArray,Ee=X.state.version,we=W.getParameters(C,X.state,me,G,Q),Te=W.getProgramCacheKey(we);let Oe=ee.programs;ee.environment=C.isMeshStandardMaterial?G.environment:null,ee.fog=G.fog,ee.envMap=(C.isMeshStandardMaterial?y:M).get(C.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&C.envMap===null?G.environmentRotation:C.envMapRotation,Oe===void 0&&(C.addEventListener("dispose",Ne),Oe=new Map,ee.programs=Oe);let ze=Oe.get(Te);if(ze!==void 0){if(ee.currentProgram===ze&&ee.lightsStateVersion===Ee)return Kf(C,we),ze}else we.uniforms=W.getUniforms(C),C.onBeforeCompile(we,_),ze=W.acquireProgram(we,Te),Oe.set(Te,ze),ee.uniforms=we.uniforms;const De=ee.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(De.clippingPlanes=ye.uniform),Kf(C,we),ee.needsLights=O_(C),ee.lightsStateVersion=Ee,ee.needsLights&&(De.ambientLightColor.value=X.state.ambient,De.lightProbe.value=X.state.probe,De.directionalLights.value=X.state.directional,De.directionalLightShadows.value=X.state.directionalShadow,De.spotLights.value=X.state.spot,De.spotLightShadows.value=X.state.spotShadow,De.rectAreaLights.value=X.state.rectArea,De.ltc_1.value=X.state.rectAreaLTC1,De.ltc_2.value=X.state.rectAreaLTC2,De.pointLights.value=X.state.point,De.pointLightShadows.value=X.state.pointShadow,De.hemisphereLights.value=X.state.hemi,De.directionalShadowMap.value=X.state.directionalShadowMap,De.directionalShadowMatrix.value=X.state.directionalShadowMatrix,De.spotShadowMap.value=X.state.spotShadowMap,De.spotLightMatrix.value=X.state.spotLightMatrix,De.spotLightMap.value=X.state.spotLightMap,De.pointShadowMap.value=X.state.pointShadowMap,De.pointShadowMatrix.value=X.state.pointShadowMatrix),ee.currentProgram=ze,ee.uniformsList=null,ze}function jf(C){if(C.uniformsList===null){const G=C.currentProgram.getUniforms();C.uniformsList=za.seqWithValue(G.seq,C.uniforms)}return C.uniformsList}function Kf(C,G){const Q=O.get(C);Q.outputColorSpace=G.outputColorSpace,Q.batching=G.batching,Q.batchingColor=G.batchingColor,Q.instancing=G.instancing,Q.instancingColor=G.instancingColor,Q.instancingMorph=G.instancingMorph,Q.skinning=G.skinning,Q.morphTargets=G.morphTargets,Q.morphNormals=G.morphNormals,Q.morphColors=G.morphColors,Q.morphTargetsCount=G.morphTargetsCount,Q.numClippingPlanes=G.numClippingPlanes,Q.numIntersection=G.numClipIntersection,Q.vertexAlphas=G.vertexAlphas,Q.vertexTangents=G.vertexTangents,Q.toneMapping=G.toneMapping}function F_(C,G,Q,ee,X){G.isScene!==!0&&(G=Re),F.resetTextureUnits();const me=G.fog,Ee=ee.isMeshStandardMaterial?G.environment:null,we=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:hr,Te=(ee.isMeshStandardMaterial?y:M).get(ee.envMap||Ee),Oe=ee.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,ze=!!Q.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),De=!!Q.morphAttributes.position,rt=!!Q.morphAttributes.normal,_t=!!Q.morphAttributes.color;let vt=tr;ee.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(vt=_.toneMapping);const mn=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,st=mn!==void 0?mn.length:0,Ce=O.get(ee),Bt=m.state.lights;if(J===!0&&(ue===!0||C!==b)){const Cn=C===b&&ee.id===P;ye.setState(ee,C,Cn)}let ot=!1;ee.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==Bt.state.version||Ce.outputColorSpace!==we||X.isBatchedMesh&&Ce.batching===!1||!X.isBatchedMesh&&Ce.batching===!0||X.isBatchedMesh&&Ce.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Ce.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Ce.instancing===!1||!X.isInstancedMesh&&Ce.instancing===!0||X.isSkinnedMesh&&Ce.skinning===!1||!X.isSkinnedMesh&&Ce.skinning===!0||X.isInstancedMesh&&Ce.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ce.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ce.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ce.instancingMorph===!1&&X.morphTexture!==null||Ce.envMap!==Te||ee.fog===!0&&Ce.fog!==me||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==ye.numPlanes||Ce.numIntersection!==ye.numIntersection)||Ce.vertexAlphas!==Oe||Ce.vertexTangents!==ze||Ce.morphTargets!==De||Ce.morphNormals!==rt||Ce.morphColors!==_t||Ce.toneMapping!==vt||Ce.morphTargetsCount!==st)&&(ot=!0):(ot=!0,Ce.__version=ee.version);let kn=Ce.currentProgram;ot===!0&&(kn=jo(ee,G,X));let ns=!1,gn=!1,Ol=!1;const Tt=kn.getUniforms(),Oi=Ce.uniforms;if(j.useProgram(kn.program)&&(ns=!0,gn=!0,Ol=!0),ee.id!==P&&(P=ee.id,gn=!0),ns||b!==C){Tt.setValue(U,"projectionMatrix",C.projectionMatrix),Tt.setValue(U,"viewMatrix",C.matrixWorldInverse);const Cn=Tt.map.cameraPosition;Cn!==void 0&&Cn.setValue(U,ve.setFromMatrixPosition(C.matrixWorld)),q.logarithmicDepthBuffer&&Tt.setValue(U,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Tt.setValue(U,"isOrthographic",C.isOrthographicCamera===!0),b!==C&&(b=C,gn=!0,Ol=!0)}if(X.isSkinnedMesh){Tt.setOptional(U,X,"bindMatrix"),Tt.setOptional(U,X,"bindMatrixInverse");const Cn=X.skeleton;Cn&&(Cn.boneTexture===null&&Cn.computeBoneTexture(),Tt.setValue(U,"boneTexture",Cn.boneTexture,F))}X.isBatchedMesh&&(Tt.setOptional(U,X,"batchingTexture"),Tt.setValue(U,"batchingTexture",X._matricesTexture,F),Tt.setOptional(U,X,"batchingIdTexture"),Tt.setValue(U,"batchingIdTexture",X._indirectTexture,F),Tt.setOptional(U,X,"batchingColorTexture"),X._colorsTexture!==null&&Tt.setValue(U,"batchingColorTexture",X._colorsTexture,F));const kl=Q.morphAttributes;if((kl.position!==void 0||kl.normal!==void 0||kl.color!==void 0)&&Be.update(X,Q,kn),(gn||Ce.receiveShadow!==X.receiveShadow)&&(Ce.receiveShadow=X.receiveShadow,Tt.setValue(U,"receiveShadow",X.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(Oi.envMap.value=Te,Oi.flipEnvMap.value=Te.isCubeTexture&&Te.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&G.environment!==null&&(Oi.envMapIntensity.value=G.environmentIntensity),gn&&(Tt.setValue(U,"toneMappingExposure",_.toneMappingExposure),Ce.needsLights&&N_(Oi,Ol),me&&ee.fog===!0&&re.refreshFogUniforms(Oi,me),re.refreshMaterialUniforms(Oi,ee,te,$,m.state.transmissionRenderTarget[C.id]),za.upload(U,jf(Ce),Oi,F)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(za.upload(U,jf(Ce),Oi,F),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Tt.setValue(U,"center",X.center),Tt.setValue(U,"modelViewMatrix",X.modelViewMatrix),Tt.setValue(U,"normalMatrix",X.normalMatrix),Tt.setValue(U,"modelMatrix",X.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){const Cn=ee.uniformsGroups;for(let Bl=0,k_=Cn.length;Bl<k_;Bl++){const Zf=Cn[Bl];Qe.update(Zf,kn),Qe.bind(Zf,kn)}}return kn}function N_(C,G){C.ambientLightColor.needsUpdate=G,C.lightProbe.needsUpdate=G,C.directionalLights.needsUpdate=G,C.directionalLightShadows.needsUpdate=G,C.pointLights.needsUpdate=G,C.pointLightShadows.needsUpdate=G,C.spotLights.needsUpdate=G,C.spotLightShadows.needsUpdate=G,C.rectAreaLights.needsUpdate=G,C.hemisphereLights.needsUpdate=G}function O_(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(C,G,Q){O.get(C.texture).__webglTexture=G,O.get(C.depthTexture).__webglTexture=Q;const ee=O.get(C);ee.__hasExternalTextures=!0,ee.__autoAllocateDepthBuffer=Q===void 0,ee.__autoAllocateDepthBuffer||D.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ee.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,G){const Q=O.get(C);Q.__webglFramebuffer=G,Q.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(C,G=0,Q=0){A=C,T=G,E=Q;let ee=!0,X=null,me=!1,Ee=!1;if(C){const Te=O.get(C);Te.__useDefaultFramebuffer!==void 0?(j.bindFramebuffer(U.FRAMEBUFFER,null),ee=!1):Te.__webglFramebuffer===void 0?F.setupRenderTarget(C):Te.__hasExternalTextures&&F.rebindTextures(C,O.get(C.texture).__webglTexture,O.get(C.depthTexture).__webglTexture);const Oe=C.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Ee=!0);const ze=O.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ze[G])?X=ze[G][Q]:X=ze[G],me=!0):C.samples>0&&F.useMultisampledRTT(C)===!1?X=O.get(C).__webglMultisampledFramebuffer:Array.isArray(ze)?X=ze[Q]:X=ze,w.copy(C.viewport),I.copy(C.scissor),Y=C.scissorTest}else w.copy(pe).multiplyScalar(te).floor(),I.copy(ge).multiplyScalar(te).floor(),Y=Se;if(j.bindFramebuffer(U.FRAMEBUFFER,X)&&ee&&j.drawBuffers(C,X),j.viewport(w),j.scissor(I),j.setScissorTest(Y),me){const Te=O.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+G,Te.__webglTexture,Q)}else if(Ee){const Te=O.get(C.texture),Oe=G||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Te.__webglTexture,Q||0,Oe)}P=-1},this.readRenderTargetPixels=function(C,G,Q,ee,X,me,Ee){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=O.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ee!==void 0&&(we=we[Ee]),we){j.bindFramebuffer(U.FRAMEBUFFER,we);try{const Te=C.texture,Oe=Te.format,ze=Te.type;if(!q.textureFormatReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!q.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=C.width-ee&&Q>=0&&Q<=C.height-X&&U.readPixels(G,Q,ee,X,Ue.convert(Oe),Ue.convert(ze),me)}finally{const Te=A!==null?O.get(A).__webglFramebuffer:null;j.bindFramebuffer(U.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(C,G,Q,ee,X,me,Ee){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=O.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ee!==void 0&&(we=we[Ee]),we){j.bindFramebuffer(U.FRAMEBUFFER,we);try{const Te=C.texture,Oe=Te.format,ze=Te.type;if(!q.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!q.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=C.width-ee&&Q>=0&&Q<=C.height-X){const De=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,De),U.bufferData(U.PIXEL_PACK_BUFFER,me.byteLength,U.STREAM_READ),U.readPixels(G,Q,ee,X,Ue.convert(Oe),Ue.convert(ze),0),U.flush();const rt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);await uy(U,rt,4);try{U.bindBuffer(U.PIXEL_PACK_BUFFER,De),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,me)}finally{U.deleteBuffer(De),U.deleteSync(rt)}return me}}finally{const Te=A!==null?O.get(A).__webglFramebuffer:null;j.bindFramebuffer(U.FRAMEBUFFER,Te)}}},this.copyFramebufferToTexture=function(C,G=null,Q=0){C.isTexture!==!0&&(console.warn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,C=arguments[1]);const ee=Math.pow(2,-Q),X=Math.floor(C.image.width*ee),me=Math.floor(C.image.height*ee),Ee=G!==null?G.x:0,we=G!==null?G.y:0;F.setTexture2D(C,0),U.copyTexSubImage2D(U.TEXTURE_2D,Q,0,0,Ee,we,X,me),j.unbindTexture()},this.copyTextureToTexture=function(C,G,Q=null,ee=null,X=0){C.isTexture!==!0&&(console.warn("WebGLRenderer: copyTextureToTexture function signature has changed."),ee=arguments[0]||null,C=arguments[1],G=arguments[2],X=arguments[3]||0,Q=null);let me,Ee,we,Te,Oe,ze;Q!==null?(me=Q.max.x-Q.min.x,Ee=Q.max.y-Q.min.y,we=Q.min.x,Te=Q.min.y):(me=C.image.width,Ee=C.image.height,we=0,Te=0),ee!==null?(Oe=ee.x,ze=ee.y):(Oe=0,ze=0);const De=Ue.convert(G.format),rt=Ue.convert(G.type);F.setTexture2D(G,0),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,G.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,G.unpackAlignment);const _t=U.getParameter(U.UNPACK_ROW_LENGTH),vt=U.getParameter(U.UNPACK_IMAGE_HEIGHT),mn=U.getParameter(U.UNPACK_SKIP_PIXELS),st=U.getParameter(U.UNPACK_SKIP_ROWS),Ce=U.getParameter(U.UNPACK_SKIP_IMAGES),Bt=C.isCompressedTexture?C.mipmaps[X]:C.image;U.pixelStorei(U.UNPACK_ROW_LENGTH,Bt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Bt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,we),U.pixelStorei(U.UNPACK_SKIP_ROWS,Te),C.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,X,Oe,ze,me,Ee,De,rt,Bt.data):C.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,X,Oe,ze,Bt.width,Bt.height,De,Bt.data):U.texSubImage2D(U.TEXTURE_2D,X,Oe,ze,me,Ee,De,rt,Bt),U.pixelStorei(U.UNPACK_ROW_LENGTH,_t),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,vt),U.pixelStorei(U.UNPACK_SKIP_PIXELS,mn),U.pixelStorei(U.UNPACK_SKIP_ROWS,st),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ce),X===0&&G.generateMipmaps&&U.generateMipmap(U.TEXTURE_2D),j.unbindTexture()},this.copyTextureToTexture3D=function(C,G,Q=null,ee=null,X=0){C.isTexture!==!0&&(console.warn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Q=arguments[0]||null,ee=arguments[1]||null,C=arguments[2],G=arguments[3],X=arguments[4]||0);let me,Ee,we,Te,Oe,ze,De,rt,_t;const vt=C.isCompressedTexture?C.mipmaps[X]:C.image;Q!==null?(me=Q.max.x-Q.min.x,Ee=Q.max.y-Q.min.y,we=Q.max.z-Q.min.z,Te=Q.min.x,Oe=Q.min.y,ze=Q.min.z):(me=vt.width,Ee=vt.height,we=vt.depth,Te=0,Oe=0,ze=0),ee!==null?(De=ee.x,rt=ee.y,_t=ee.z):(De=0,rt=0,_t=0);const mn=Ue.convert(G.format),st=Ue.convert(G.type);let Ce;if(G.isData3DTexture)F.setTexture3D(G,0),Ce=U.TEXTURE_3D;else if(G.isDataArrayTexture||G.isCompressedArrayTexture)F.setTexture2DArray(G,0),Ce=U.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,G.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,G.unpackAlignment);const Bt=U.getParameter(U.UNPACK_ROW_LENGTH),ot=U.getParameter(U.UNPACK_IMAGE_HEIGHT),kn=U.getParameter(U.UNPACK_SKIP_PIXELS),ns=U.getParameter(U.UNPACK_SKIP_ROWS),gn=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,vt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,vt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Te),U.pixelStorei(U.UNPACK_SKIP_ROWS,Oe),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ze),C.isDataTexture||C.isData3DTexture?U.texSubImage3D(Ce,X,De,rt,_t,me,Ee,we,mn,st,vt.data):G.isCompressedArrayTexture?U.compressedTexSubImage3D(Ce,X,De,rt,_t,me,Ee,we,mn,vt.data):U.texSubImage3D(Ce,X,De,rt,_t,me,Ee,we,mn,st,vt),U.pixelStorei(U.UNPACK_ROW_LENGTH,Bt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ot),U.pixelStorei(U.UNPACK_SKIP_PIXELS,kn),U.pixelStorei(U.UNPACK_SKIP_ROWS,ns),U.pixelStorei(U.UNPACK_SKIP_IMAGES,gn),X===0&&G.generateMipmaps&&U.generateMipmap(Ce),j.unbindTexture()},this.initRenderTarget=function(C){O.get(C).__webglFramebuffer===void 0&&F.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?F.setTextureCube(C,0):C.isData3DTexture?F.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?F.setTexture2DArray(C,0):F.setTexture2D(C,0),j.unbindTexture()},this.resetState=function(){T=0,E=0,A=null,j.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===yf?"display-p3":"srgb",t.unpackColorSpace=lt.workingColorSpace===Pl?"display-p3":"srgb"}}class Ef extends wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Li,this.environmentIntensity=1,this.environmentRotation=new Li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class xE{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Lh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Lh();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Lh(){return(typeof performance>"u"?Date:performance).now()}class Mt{constructor(e){this.value=e}clone(){return new Mt(this.value.clone===void 0?this.value:this.value.clone())}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:hf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=hf);var yE=`varying vec2 vUv;
uniform float uProgress;

precision mediump float;

void main()
{
    vec3 newPos = position;
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPos, 1.0);
    vUv = uv;
}`,SE=`varying vec2 vUv;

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

    
    

    
}`,ME=`varying vec2 vUv;
uniform float uProgress;

precision mediump float;

void main()
{
    vec3 newPos = position;
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPos, 1.0);
    vUv = uv;
}`,bE=`varying vec2 vUv;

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
}`,Zm=`varying vec2 vUv;
uniform float uProgress;

precision mediump float;

void main()
{
    vec3 newPos = position;
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPos, 1.0);
    vUv = uv;
}`,Jm=`varying vec2 vUv;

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
}`,Qm=`varying vec2 vUv;
uniform float uProgress;

precision mediump float;

void main()
{
    vec3 newPos = position;
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPos, 1.0);
    vUv = uv;
}`,eg=`varying vec2 vUv;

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
}`,tg=`varying vec2 vUv;
uniform float uProgress;

precision mediump float;

void main()
{
    vec3 newPos = position;
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPos, 1.0);
    vUv = uv;
}`,ng=`varying vec2 vUv;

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
}`,ig=`varying vec2 vUv;
uniform float uProgress;

precision mediump float;

void main()
{
    vec3 newPos = position;
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPos, 1.0);
    vUv = uv;
}`,rg=`varying vec2 vUv;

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
}`,EE=`varying vec2 vUv;
uniform float uProgress;

precision mediump float;

void main()
{
    vec3 newPos = position;
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPos, 1.0);
    vUv = uv;
}`,wE=`varying vec2 vUv;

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
}`,TE=`varying vec2 vUv;
uniform float uProgress;

precision mediump float;

void main()
{
    vec3 newPos = position;
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPos, 1.0);
    vUv = uv;
}`,AE=`varying vec2 vUv;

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
}`,sg=`varying vec2 vUv;
uniform float uProgress;

precision mediump float;

void main()
{
    vec3 newPos = position;
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPos, 1.0);
    vUv = uv;
}`,og=`varying vec2 vUv;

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
}`,CE=`varying vec2 vUv;
uniform float uProgress;

precision mediump float;

void main()
{
    vec3 newPos = position;
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPos, 1.0);
    vUv = uv;
}`,RE=`varying vec2 vUv;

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
}`,ag=`varying vec2 vUv;
uniform float uProgress;

precision mediump float;

void main()
{
    vec3 newPos = position;
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPos, 1.0);
    vUv = uv;
}`,lg=`varying vec2 vUv;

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
}`,cg=`varying vec2 vUv;
uniform float uProgress;

precision mediump float;

void main()
{
    vec3 newPos = position;
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPos, 1.0);
    vUv = uv;
}`,ug=`varying vec2 vUv;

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
}`,fg=`varying vec2 vUv;
uniform float uProgress;

precision mediump float;

void main()
{
    vec3 newPos = position;
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPos, 1.0);
    vUv = uv;
}`,dg=`varying vec2 vUv;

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
}`;const je=(n,e,t)=>new Mt(new Xe(n,e,t)),ys={pink:new Xe(1,.55,.64),maize:new Xe(1,.95,.4),babyblue:new Xe(.5,.8,.96),purpleblue:new Xe(.4,.4,.8)},PE={about:{edge:ys.babyblue,center:ys.purpleblue},writing:{edge:ys.purpleblue,center:ys.pink},projects:{edge:ys.maize,center:ys.pink,light:{edge:new Xe(.85,.66,.1)}}};function vo(n,e){const{light:t,...i}=PE[n];return e==="light"?{...i,...t}:i}const hg=[];function Et(n){return hg.push(n),n}const LE=Et({id:"sunset",name:"Sunset",vertexShader:yE,fragmentShader:SE,mode:"dark"}),IE=Et({id:"dark_dither",name:"Dark Dither",vertexShader:ME,fragmentShader:bE,mode:"dark",uniforms:{uBg:je(.025,.025,.025),uFg:je(.13,.13,.13)}}),DE=Et({id:"light_crosses",name:"Light Crosses",vertexShader:Zm,fragmentShader:Jm,mode:"light",uniforms:{uBg:je(.92,.92,.92),uFg:je(.7,.7,.7)}}),UE=Et({id:"dark_crosses",name:"Dark Crosses",vertexShader:Zm,fragmentShader:Jm,mode:"dark",uniforms:{uBg:je(.02,.02,.02),uFg:je(.3,.3,.3)}}),FE=Et({id:"light_topography",name:"Light Topography",vertexShader:Qm,fragmentShader:eg,mode:"light",uniforms:{uBg:je(.92,.91,.89),uFg:je(.66,.65,.63)}}),NE=Et({id:"dark_topography",name:"Dark Topography",vertexShader:Qm,fragmentShader:eg,mode:"dark",uniforms:{uBg:je(.02,.02,.02),uFg:je(.24,.24,.24)}});Et({id:"light_truchet",name:"Light Truchet",vertexShader:tg,fragmentShader:ng,mode:"light",uniforms:{uBg:je(.92,.92,.91),uFg:je(.7,.7,.69)}});Et({id:"dark_truchet",name:"Dark Truchet",vertexShader:tg,fragmentShader:ng,mode:"dark",uniforms:{uBg:je(.02,.02,.02),uFg:je(.2,.2,.2)}});const OE=Et({id:"light_moire",name:"Light Moiré",vertexShader:ig,fragmentShader:rg,mode:"light",uniforms:{uBg:je(.92,.92,.91),uFg:je(.76,.76,.75)}}),kE=Et({id:"dark_moire",name:"Dark Moiré",vertexShader:ig,fragmentShader:rg,mode:"dark",uniforms:{uBg:je(.02,.02,.02),uFg:je(.13,.13,.13)}}),BE=Et({id:"starfield",name:"Starfield",vertexShader:EE,fragmentShader:wE,mode:"dark",uniforms:{uBg:je(.012,.014,.022),uFg:je(.75,.76,.8)}}),zE=Et({id:"dusk",name:"Dusk",vertexShader:TE,fragmentShader:AE,mode:"dark",uniforms:{uBrightness:new Mt(.2),uSaturation:new Mt(.7)}}),VE=Et({id:"light_ascii",name:"Light ASCII",vertexShader:sg,fragmentShader:og,mode:"light",uniforms:{uBg:je(.92,.92,.91),uFg:je(.82,.82,.81)}}),HE=Et({id:"dark_ascii",name:"Dark ASCII",vertexShader:sg,fragmentShader:og,mode:"dark",uniforms:{uBg:je(.02,.02,.02),uFg:je(.12,.12,.12)}}),GE=Et({id:"aurora",name:"Aurora",vertexShader:CE,fragmentShader:RE,mode:"dark",animated:!0,uniforms:{uBg:je(.012,.015,.024),uTeal:je(.025,.16,.13),uViolet:je(.1,.05,.16)}}),WE=Et({id:"graph_paper",name:"Graph Paper",vertexShader:ag,fragmentShader:lg,mode:"light",uniforms:{uBg:je(.94,.93,.9),uFg:je(.62,.76,.8)}}),XE=Et({id:"blueprint",name:"Blueprint",vertexShader:ag,fragmentShader:lg,mode:"dark",uniforms:{uBg:je(.035,.075,.15),uFg:je(.3,.42,.58)}}),$E=Et({id:"light_voronoi",name:"Light Voronoi",vertexShader:cg,fragmentShader:ug,mode:"light",uniforms:{uBg:je(.92,.92,.91),uFg:je(.74,.74,.73)}}),qE=Et({id:"dark_voronoi",name:"Dark Voronoi",vertexShader:cg,fragmentShader:ug,mode:"dark",uniforms:{uBg:je(.025,.025,.03),uFg:je(.15,.15,.16)}}),YE=Et({id:"light_julia",name:"Light Julia",vertexShader:fg,fragmentShader:dg,mode:"light",uniforms:{uBg:je(.92,.92,.91),uFg:je(.7,.7,.69)}}),jE=Et({id:"dark_julia",name:"Dark Julia",vertexShader:fg,fragmentShader:dg,mode:"dark",uniforms:{uBg:je(.02,.02,.025),uFg:je(.17,.17,.18)}}),pg=[LE,IE,DE,UE,FE,NE,OE,kE,BE,zE,VE,HE,GE,WE,XE,$E,qE,YE,jE];hg.filter(n=>!pg.includes(n)).map(n=>({...n,name:`${n.name} (dev)`}));const tl=pg,mg="themeId",KE="dark_crosses";function ZE(){const n=Math.max(0,tl.findIndex(e=>e.id===KE));try{const e=tl.findIndex(t=>t.id===localStorage.getItem(mg));return e===-1?n:e}catch{return n}}const Au=Ye(ZE()),Gt=Ri(()=>tl[Au.value]);function JE(){Au.value=(Au.value+1)%tl.length}Ai(Gt,n=>{try{localStorage.setItem(mg,n.id)}catch{}});function Si(n){if(n===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return n}function gg(n,e){n.prototype=Object.create(e.prototype),n.prototype.constructor=n,n.__proto__=e}/*!
 * GSAP 3.12.5
 * https://gsap.com
 *
 * @license Copyright 2008-2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for
 * Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
*/var Tn={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Gs={duration:.5,overwrite:!1,delay:0},wf,qt,pt,Un=1e8,ut=1/Un,Cu=Math.PI*2,QE=Cu/4,ew=0,_g=Math.sqrt,tw=Math.cos,nw=Math.sin,Ot=function(e){return typeof e=="string"},St=function(e){return typeof e=="function"},Ii=function(e){return typeof e=="number"},Tf=function(e){return typeof e>"u"},di=function(e){return typeof e=="object"},ln=function(e){return e!==!1},Af=function(){return typeof window<"u"},wa=function(e){return St(e)||Ot(e)},vg=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Yt=Array.isArray,Ru=/(?:-?\.?\d|\.)+/gi,xg=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Es=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Sc=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,yg=/[+-]=-?[.\d]+/,Sg=/[^,'"\[\]\s]+/gi,iw=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,mt,ei,Pu,Cf,An={},nl={},Mg,bg=function(e){return(nl=jr(e,An))&&pn},Rf=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},Ao=function(e,t){return!t&&console.warn(e)},Eg=function(e,t){return e&&(An[e]=t)&&nl&&(nl[e]=t)||An},Co=function(){return 0},rw={suppressEvents:!0,isStart:!0,kill:!1},Va={suppressEvents:!0,kill:!1},sw={suppressEvents:!0},Pf={},nr=[],Lu={},wg,xn={},Mc={},Ih=30,Ha=[],Lf="",If=function(e){var t=e[0],i,r;if(di(t)||St(t)||(e=[e]),!(i=(t._gsap||{}).harness)){for(r=Ha.length;r--&&!Ha[r].targetTest(t););i=Ha[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new jg(e[r],i)))||e.splice(r,1);return e},Hr=function(e){return e._gsap||If(Fn(e))[0]._gsap},Tg=function(e,t,i){return(i=e[t])&&St(i)?e[t]():Tf(i)&&e.getAttribute&&e.getAttribute(t)||i},cn=function(e,t){return(e=e.split(",")).forEach(t)||e},bt=function(e){return Math.round(e*1e5)/1e5||0},Ut=function(e){return Math.round(e*1e7)/1e7||0},Ds=function(e,t){var i=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),i==="+"?e+r:i==="-"?e-r:i==="*"?e*r:e/r},ow=function(e,t){for(var i=t.length,r=0;e.indexOf(t[r])<0&&++r<i;);return r<i},il=function(){var e=nr.length,t=nr.slice(0),i,r;for(Lu={},nr.length=0,i=0;i<e;i++)r=t[i],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},Ag=function(e,t,i,r){nr.length&&!qt&&il(),e.render(t,i,qt&&t<0&&(e._initted||e._startAt)),nr.length&&!qt&&il()},Cg=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(Sg).length<2?t:Ot(e)?e.trim():e},Rg=function(e){return e},Nn=function(e,t){for(var i in t)i in e||(e[i]=t[i]);return e},aw=function(e){return function(t,i){for(var r in i)r in t||r==="duration"&&e||r==="ease"||(t[r]=i[r])}},jr=function(e,t){for(var i in t)e[i]=t[i];return e},Dh=function n(e,t){for(var i in t)i!=="__proto__"&&i!=="constructor"&&i!=="prototype"&&(e[i]=di(t[i])?n(e[i]||(e[i]={}),t[i]):t[i]);return e},rl=function(e,t){var i={},r;for(r in e)r in t||(i[r]=e[r]);return i},xo=function(e){var t=e.parent||mt,i=e.keyframes?aw(Yt(e.keyframes)):Nn;if(ln(e.inherit))for(;t;)i(e,t.vars.defaults),t=t.parent||t._dp;return e},lw=function(e,t){for(var i=e.length,r=i===t.length;r&&i--&&e[i]===t[i];);return i<0},Pg=function(e,t,i,r,s){var o=e[r],a;if(s)for(a=t[s];o&&o[s]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[i],e[i]=t),t._next?t._next._prev=t:e[r]=t,t._prev=o,t.parent=t._dp=e,t},Dl=function(e,t,i,r){i===void 0&&(i="_first"),r===void 0&&(r="_last");var s=t._prev,o=t._next;s?s._next=o:e[i]===t&&(e[i]=o),o?o._prev=s:e[r]===t&&(e[r]=s),t._next=t._prev=t.parent=null},cr=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Gr=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var i=e;i;)i._dirty=1,i=i.parent;return e},cw=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Iu=function(e,t,i,r){return e._startAt&&(qt?e._startAt.revert(Va):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},uw=function n(e){return!e||e._ts&&n(e.parent)},Uh=function(e){return e._repeat?Ws(e._tTime,e=e.duration()+e._rDelay)*e:0},Ws=function(e,t){var i=Math.floor(e/=t);return e&&i===e?i-1:i},sl=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Ul=function(e){return e._end=Ut(e._start+(e._tDur/Math.abs(e._ts||e._rts||ut)||0))},Fl=function(e,t){var i=e._dp;return i&&i.smoothChildTiming&&e._ts&&(e._start=Ut(i._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Ul(e),i._dirty||Gr(i,e)),e},Lg=function(e,t){var i;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(i=sl(e.rawTime(),t),(!t._dur||Wo(0,t.totalDuration(),i)-t._tTime>ut)&&t.render(i,!0)),Gr(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(i=e;i._dp;)i.rawTime()>=0&&i.totalTime(i._tTime),i=i._dp;e._zTime=-ut}},oi=function(e,t,i,r){return t.parent&&cr(t),t._start=Ut((Ii(i)?i:i||e!==mt?Pn(e,i,t):e._time)+t._delay),t._end=Ut(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),Pg(e,t,"_first","_last",e._sort?"_start":0),Du(t)||(e._recent=t),r||Lg(e,t),e._ts<0&&Fl(e,e._tTime),e},Ig=function(e,t){return(An.ScrollTrigger||Rf("scrollTrigger",t))&&An.ScrollTrigger.create(t,e)},Dg=function(e,t,i,r,s){if(Uf(e,t,s),!e._initted)return 1;if(!i&&e._pt&&!qt&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&wg!==Sn.frame)return nr.push(e),e._lazy=[s,r],1},fw=function n(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||n(t))},Du=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},dw=function(e,t,i,r){var s=e.ratio,o=t<0||!t&&(!e._start&&fw(e)&&!(!e._initted&&Du(e))||(e._ts<0||e._dp._ts<0)&&!Du(e))?0:1,a=e._rDelay,l=0,c,u,f;if(a&&e._repeat&&(l=Wo(0,e._tDur,t),u=Ws(l,a),e._yoyo&&u&1&&(o=1-o),u!==Ws(e._tTime,a)&&(s=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==s||qt||r||e._zTime===ut||!t&&e._zTime){if(!e._initted&&Dg(e,t,r,i,l))return;for(f=e._zTime,e._zTime=t||(i?ut:0),i||(i=t&&!f),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,c=e._pt;c;)c.r(o,c.d),c=c._next;t<0&&Iu(e,t,i,!0),e._onUpdate&&!i&&En(e,"onUpdate"),l&&e._repeat&&!i&&e.parent&&En(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&cr(e,1),!i&&!qt&&(En(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},hw=function(e,t,i){var r;if(i>t)for(r=e._first;r&&r._start<=i;){if(r.data==="isPause"&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=i;){if(r.data==="isPause"&&r._start<t)return r;r=r._prev}},Xs=function(e,t,i,r){var s=e._repeat,o=Ut(t)||0,a=e._tTime/e._tDur;return a&&!r&&(e._time*=o/e._dur),e._dur=o,e._tDur=s?s<0?1e10:Ut(o*(s+1)+e._rDelay*s):o,a>0&&!r&&Fl(e,e._tTime=e._tDur*a),e.parent&&Ul(e),i||Gr(e.parent,e),e},Fh=function(e){return e instanceof Jt?Gr(e):Xs(e,e._dur)},pw={_start:0,endTime:Co,totalDuration:Co},Pn=function n(e,t,i){var r=e.labels,s=e._recent||pw,o=e.duration()>=Un?s.endTime(!1):e._dur,a,l,c;return Ot(t)&&(isNaN(t)||t in r)?(l=t.charAt(0),c=t.substr(-1)==="%",a=t.indexOf("="),l==="<"||l===">"?(a>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(a<0?s:i).totalDuration()/100:1)):a<0?(t in r||(r[t]=o),r[t]):(l=parseFloat(t.charAt(a-1)+t.substr(a+1)),c&&i&&(l=l/100*(Yt(i)?i[0]:i).totalDuration()),a>1?n(e,t.substr(0,a-1),i)+l:o+l)):t==null?o:+t},yo=function(e,t,i){var r=Ii(t[1]),s=(r?2:1)+(e<2?0:1),o=t[s],a,l;if(r&&(o.duration=t[1]),o.parent=i,e){for(a=o,l=i;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=ln(l.vars.inherit)&&l.parent;o.immediateRender=ln(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[s-1]}return new Ct(t[0],o,t[s+1])},pr=function(e,t){return e||e===0?t(e):t},Wo=function(e,t,i){return i<e?e:i>t?t:i},$t=function(e,t){return!Ot(e)||!(t=iw.exec(e))?"":t[1]},mw=function(e,t,i){return pr(i,function(r){return Wo(e,t,r)})},Uu=[].slice,Ug=function(e,t){return e&&di(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&di(e[0]))&&!e.nodeType&&e!==ei},gw=function(e,t,i){return i===void 0&&(i=[]),e.forEach(function(r){var s;return Ot(r)&&!t||Ug(r,1)?(s=i).push.apply(s,Fn(r)):i.push(r)})||i},Fn=function(e,t,i){return pt&&!t&&pt.selector?pt.selector(e):Ot(e)&&!i&&(Pu||!$s())?Uu.call((t||Cf).querySelectorAll(e),0):Yt(e)?gw(e,i):Ug(e)?Uu.call(e,0):e?[e]:[]},Fu=function(e){return e=Fn(e)[0]||Ao("Invalid scope")||{},function(t){var i=e.current||e.nativeElement||e;return Fn(t,i.querySelectorAll?i:i===e?Ao("Invalid scope")||Cf.createElement("div"):e)}},Fg=function(e){return e.sort(function(){return .5-Math.random()})},Ng=function(e){if(St(e))return e;var t=di(e)?e:{each:e},i=Wr(t.ease),r=t.from||0,s=parseFloat(t.base)||0,o={},a=r>0&&r<1,l=isNaN(r)||a,c=t.axis,u=r,f=r;return Ot(r)?u=f={center:.5,edges:.5,end:1}[r]||0:!a&&l&&(u=r[0],f=r[1]),function(d,p,v){var g=(v||t).length,m=o[g],h,x,_,S,T,E,A,P,b;if(!m){if(b=t.grid==="auto"?0:(t.grid||[1,Un])[1],!b){for(A=-Un;A<(A=v[b++].getBoundingClientRect().left)&&b<g;);b<g&&b--}for(m=o[g]=[],h=l?Math.min(b,g)*u-.5:r%b,x=b===Un?0:l?g*f/b-.5:r/b|0,A=0,P=Un,E=0;E<g;E++)_=E%b-h,S=x-(E/b|0),m[E]=T=c?Math.abs(c==="y"?S:_):_g(_*_+S*S),T>A&&(A=T),T<P&&(P=T);r==="random"&&Fg(m),m.max=A-P,m.min=P,m.v=g=(parseFloat(t.amount)||parseFloat(t.each)*(b>g?g-1:c?c==="y"?g/b:b:Math.max(b,g/b))||0)*(r==="edges"?-1:1),m.b=g<0?s-g:s,m.u=$t(t.amount||t.each)||0,i=i&&g<0?$g(i):i}return g=(m[d]-m.min)/m.max||0,Ut(m.b+(i?i(g):g)*m.v)+m.u}},Nu=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(i){var r=Ut(Math.round(parseFloat(i)/e)*e*t);return(r-r%1)/t+(Ii(i)?0:$t(i))}},Og=function(e,t){var i=Yt(e),r,s;return!i&&di(e)&&(r=i=e.radius||Un,e.values?(e=Fn(e.values),(s=!Ii(e[0]))&&(r*=r)):e=Nu(e.increment)),pr(t,i?St(e)?function(o){return s=e(o),Math.abs(s-o)<=r?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=Un,u=0,f=e.length,d,p;f--;)s?(d=e[f].x-a,p=e[f].y-l,d=d*d+p*p):d=Math.abs(e[f]-a),d<c&&(c=d,u=f);return u=!r||c<=r?e[u]:o,s||u===o||Ii(o)?u:u+$t(o)}:Nu(e))},kg=function(e,t,i,r){return pr(Yt(e)?!t:i===!0?!!(i=0):!r,function(){return Yt(e)?e[~~(Math.random()*e.length)]:(i=i||1e-5)&&(r=i<1?Math.pow(10,(i+"").length-2):1)&&Math.floor(Math.round((e-i/2+Math.random()*(t-e+i*.99))/i)*i*r)/r})},_w=function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];return function(r){return t.reduce(function(s,o){return o(s)},r)}},vw=function(e,t){return function(i){return e(parseFloat(i))+(t||$t(i))}},xw=function(e,t,i){return zg(e,t,0,1,i)},Bg=function(e,t,i){return pr(i,function(r){return e[~~t(r)]})},yw=function n(e,t,i){var r=t-e;return Yt(e)?Bg(e,n(0,e.length),t):pr(i,function(s){return(r+(s-e)%r)%r+e})},Sw=function n(e,t,i){var r=t-e,s=r*2;return Yt(e)?Bg(e,n(0,e.length-1),t):pr(i,function(o){return o=(s+(o-e)%s)%s||0,e+(o>r?s-o:o)})},Ro=function(e){for(var t=0,i="",r,s,o,a;~(r=e.indexOf("random(",t));)o=e.indexOf(")",r),a=e.charAt(r+7)==="[",s=e.substr(r+7,o-r-7).match(a?Sg:Ru),i+=e.substr(t,r-t)+kg(a?s:+s[0],a?0:+s[1],+s[2]||1e-5),t=o+1;return i+e.substr(t,e.length-t)},zg=function(e,t,i,r,s){var o=t-e,a=r-i;return pr(s,function(l){return i+((l-e)/o*a||0)})},Mw=function n(e,t,i,r){var s=isNaN(e+t)?0:function(p){return(1-p)*e+p*t};if(!s){var o=Ot(e),a={},l,c,u,f,d;if(i===!0&&(r=1)&&(i=null),o)e={p:e},t={p:t};else if(Yt(e)&&!Yt(t)){for(u=[],f=e.length,d=f-2,c=1;c<f;c++)u.push(n(e[c-1],e[c]));f--,s=function(v){v*=f;var g=Math.min(d,~~v);return u[g](v-g)},i=t}else r||(e=jr(Yt(e)?[]:{},e));if(!u){for(l in t)Df.call(a,e,l,"get",t[l]);s=function(v){return Of(v,a)||(o?e.p:e)}}}return pr(i,s)},Nh=function(e,t,i){var r=e.labels,s=Un,o,a,l;for(o in r)a=r[o]-t,a<0==!!i&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},En=function(e,t,i){var r=e.vars,s=r[t],o=pt,a=e._ctx,l,c,u;if(s)return l=r[t+"Params"],c=r.callbackScope||e,i&&nr.length&&il(),a&&(pt=a),u=l?s.apply(c,l):s.call(c),pt=o,u},lo=function(e){return cr(e),e.scrollTrigger&&e.scrollTrigger.kill(!!qt),e.progress()<1&&En(e,"onInterrupt"),e},ws,Vg=[],Hg=function(e){if(e)if(e=!e.name&&e.default||e,Af()||e.headless){var t=e.name,i=St(e),r=t&&!i&&e.init?function(){this._props=[]}:e,s={init:Co,render:Of,add:Df,kill:kw,modifier:Ow,rawVars:0},o={targetTest:0,get:0,getSetter:Nf,aliases:{},register:0};if($s(),e!==r){if(xn[t])return;Nn(r,Nn(rl(e,s),o)),jr(r.prototype,jr(s,rl(e,o))),xn[r.prop=t]=r,e.targetTest&&(Ha.push(r),Pf[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}Eg(t,r),e.register&&e.register(pn,r,un)}else Vg.push(e)},ct=255,co={aqua:[0,ct,ct],lime:[0,ct,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,ct],navy:[0,0,128],white:[ct,ct,ct],olive:[128,128,0],yellow:[ct,ct,0],orange:[ct,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[ct,0,0],pink:[ct,192,203],cyan:[0,ct,ct],transparent:[ct,ct,ct,0]},bc=function(e,t,i){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(i-t)*e*6:e<.5?i:e*3<2?t+(i-t)*(2/3-e)*6:t)*ct+.5|0},Gg=function(e,t,i){var r=e?Ii(e)?[e>>16,e>>8&ct,e&ct]:0:co.black,s,o,a,l,c,u,f,d,p,v;if(!r){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),co[e])r=co[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+s+s+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&ct,r&ct,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&ct,e&ct]}else if(e.substr(0,3)==="hsl"){if(r=v=e.match(Ru),!t)l=+r[0]%360/360,c=+r[1]/100,u=+r[2]/100,o=u<=.5?u*(c+1):u+c-u*c,s=u*2-o,r.length>3&&(r[3]*=1),r[0]=bc(l+1/3,s,o),r[1]=bc(l,s,o),r[2]=bc(l-1/3,s,o);else if(~e.indexOf("="))return r=e.match(xg),i&&r.length<4&&(r[3]=1),r}else r=e.match(Ru)||co.transparent;r=r.map(Number)}return t&&!v&&(s=r[0]/ct,o=r[1]/ct,a=r[2]/ct,f=Math.max(s,o,a),d=Math.min(s,o,a),u=(f+d)/2,f===d?l=c=0:(p=f-d,c=u>.5?p/(2-f-d):p/(f+d),l=f===s?(o-a)/p+(o<a?6:0):f===o?(a-s)/p+2:(s-o)/p+4,l*=60),r[0]=~~(l+.5),r[1]=~~(c*100+.5),r[2]=~~(u*100+.5)),i&&r.length<4&&(r[3]=1),r},Wg=function(e){var t=[],i=[],r=-1;return e.split(ir).forEach(function(s){var o=s.match(Es)||[];t.push.apply(t,o),i.push(r+=o.length+1)}),t.c=i,t},Oh=function(e,t,i){var r="",s=(e+r).match(ir),o=t?"hsla(":"rgba(",a=0,l,c,u,f;if(!s)return e;if(s=s.map(function(d){return(d=Gg(d,t,1))&&o+(t?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),i&&(u=Wg(e),l=i.c,l.join(r)!==u.c.join(r)))for(c=e.replace(ir,"1").split(Es),f=c.length-1;a<f;a++)r+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(u.length?u:s.length?s:i).shift());if(!c)for(c=e.split(ir),f=c.length-1;a<f;a++)r+=c[a]+s[a];return r+c[f]},ir=function(){var n="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in co)n+="|"+e+"\\b";return new RegExp(n+")","gi")}(),bw=/hsl[a]?\(/,Xg=function(e){var t=e.join(" "),i;if(ir.lastIndex=0,ir.test(t))return i=bw.test(t),e[1]=Oh(e[1],i),e[0]=Oh(e[0],i,Wg(e[1])),!0},Po,Sn=function(){var n=Date.now,e=500,t=33,i=n(),r=i,s=1e3/240,o=s,a=[],l,c,u,f,d,p,v=function g(m){var h=n()-r,x=m===!0,_,S,T,E;if((h>e||h<0)&&(i+=h-t),r+=h,T=r-i,_=T-o,(_>0||x)&&(E=++f.frame,d=T-f.time*1e3,f.time=T=T/1e3,o+=_+(_>=s?4:s-_),S=1),x||(l=c(g)),S)for(p=0;p<a.length;p++)a[p](T,d,E,m)};return f={time:0,frame:0,tick:function(){v(!0)},deltaRatio:function(m){return d/(1e3/(m||60))},wake:function(){Mg&&(!Pu&&Af()&&(ei=Pu=window,Cf=ei.document||{},An.gsap=pn,(ei.gsapVersions||(ei.gsapVersions=[])).push(pn.version),bg(nl||ei.GreenSockGlobals||!ei.gsap&&ei||{}),Vg.forEach(Hg)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&f.sleep(),c=u||function(m){return setTimeout(m,o-f.time*1e3+1|0)},Po=1,v(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),Po=0,c=Co},lagSmoothing:function(m,h){e=m||1/0,t=Math.min(h||33,e)},fps:function(m){s=1e3/(m||240),o=f.time*1e3+s},add:function(m,h,x){var _=h?function(S,T,E,A){m(S,T,E,A),f.remove(_)}:m;return f.remove(m),a[x?"unshift":"push"](_),$s(),_},remove:function(m,h){~(h=a.indexOf(m))&&a.splice(h,1)&&p>=h&&p--},_listeners:a},f}(),$s=function(){return!Po&&Sn.wake()},Je={},Ew=/^[\d.\-M][\d.\-,\s]/,ww=/["']/g,Tw=function(e){for(var t={},i=e.substr(1,e.length-3).split(":"),r=i[0],s=1,o=i.length,a,l,c;s<o;s++)l=i[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),t[r]=isNaN(c)?c.replace(ww,"").trim():+c,r=l.substr(a+1).trim();return t},Aw=function(e){var t=e.indexOf("(")+1,i=e.indexOf(")"),r=e.indexOf("(",t);return e.substring(t,~r&&r<i?e.indexOf(")",i+1):i)},Cw=function(e){var t=(e+"").split("("),i=Je[t[0]];return i&&t.length>1&&i.config?i.config.apply(null,~e.indexOf("{")?[Tw(t[1])]:Aw(e).split(",").map(Cg)):Je._CE&&Ew.test(e)?Je._CE("",e):i},$g=function(e){return function(t){return 1-e(1-t)}},qg=function n(e,t){for(var i=e._first,r;i;)i instanceof Jt?n(i,t):i.vars.yoyoEase&&(!i._yoyo||!i._repeat)&&i._yoyo!==t&&(i.timeline?n(i.timeline,t):(r=i._ease,i._ease=i._yEase,i._yEase=r,i._yoyo=t)),i=i._next},Wr=function(e,t){return e&&(St(e)?e:Je[e]||Cw(e))||t},ts=function(e,t,i,r){i===void 0&&(i=function(l){return 1-t(1-l)}),r===void 0&&(r=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:i,easeInOut:r},o;return cn(e,function(a){Je[a]=An[a]=s,Je[o=a.toLowerCase()]=i;for(var l in s)Je[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=Je[a+"."+l]=s[l]}),s},Yg=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Ec=function n(e,t,i){var r=t>=1?t:1,s=(i||(e?.3:.45))/(t<1?t:1),o=s/Cu*(Math.asin(1/r)||0),a=function(u){return u===1?1:r*Math.pow(2,-10*u)*nw((u-o)*s)+1},l=e==="out"?a:e==="in"?function(c){return 1-a(1-c)}:Yg(a);return s=Cu/s,l.config=function(c,u){return n(e,c,u)},l},wc=function n(e,t){t===void 0&&(t=1.70158);var i=function(o){return o?--o*o*((t+1)*o+t)+1:0},r=e==="out"?i:e==="in"?function(s){return 1-i(1-s)}:Yg(i);return r.config=function(s){return n(e,s)},r};cn("Linear,Quad,Cubic,Quart,Quint,Strong",function(n,e){var t=e<5?e+1:e;ts(n+",Power"+(t-1),e?function(i){return Math.pow(i,t)}:function(i){return i},function(i){return 1-Math.pow(1-i,t)},function(i){return i<.5?Math.pow(i*2,t)/2:1-Math.pow((1-i)*2,t)/2})});Je.Linear.easeNone=Je.none=Je.Linear.easeIn;ts("Elastic",Ec("in"),Ec("out"),Ec());(function(n,e){var t=1/e,i=2*t,r=2.5*t,s=function(a){return a<t?n*a*a:a<i?n*Math.pow(a-1.5/e,2)+.75:a<r?n*(a-=2.25/e)*a+.9375:n*Math.pow(a-2.625/e,2)+.984375};ts("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);ts("Expo",function(n){return n?Math.pow(2,10*(n-1)):0});ts("Circ",function(n){return-(_g(1-n*n)-1)});ts("Sine",function(n){return n===1?1:-tw(n*QE)+1});ts("Back",wc("in"),wc("out"),wc());Je.SteppedEase=Je.steps=An.SteppedEase={config:function(e,t){e===void 0&&(e=1);var i=1/e,r=e+(t?0:1),s=t?1:0,o=1-ut;return function(a){return((r*Wo(0,o,a)|0)+s)*i}}};Gs.ease=Je["quad.out"];cn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(n){return Lf+=n+","+n+"Params,"});var jg=function(e,t){this.id=ew++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Tg,this.set=t?t.getSetter:Nf},Lo=function(){function n(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,Xs(this,+t.duration,1,1),this.data=t.data,pt&&(this._ctx=pt,pt.data.push(this)),Po||Sn.wake()}var e=n.prototype;return e.delay=function(i){return i||i===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+i-this._delay),this._delay=i,this):this._delay},e.duration=function(i){return arguments.length?this.totalDuration(this._repeat>0?i+(i+this._rDelay)*this._repeat:i):this.totalDuration()&&this._dur},e.totalDuration=function(i){return arguments.length?(this._dirty=0,Xs(this,this._repeat<0?i:(i-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(i,r){if($s(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(Fl(this,i),!s._dp||s.parent||Lg(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&i<this._tDur||this._ts<0&&i>0||!this._tDur&&!i)&&oi(this._dp,this,this._start-this._delay)}return(this._tTime!==i||!this._dur&&!r||this._initted&&Math.abs(this._zTime)===ut||!i&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=i),Ag(this,i,r)),this},e.time=function(i,r){return arguments.length?this.totalTime(Math.min(this.totalDuration(),i+Uh(this))%(this._dur+this._rDelay)||(i?this._dur:0),r):this._time},e.totalProgress=function(i,r){return arguments.length?this.totalTime(this.totalDuration()*i,r):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>0?1:0},e.progress=function(i,r){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-i:i)+Uh(this),r):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(i,r){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(i-1)*s,r):this._repeat?Ws(this._tTime,s)+1:1},e.timeScale=function(i,r){if(!arguments.length)return this._rts===-ut?0:this._rts;if(this._rts===i)return this;var s=this.parent&&this._ts?sl(this.parent._time,this):this._tTime;return this._rts=+i||0,this._ts=this._ps||i===-ut?0:this._rts,this.totalTime(Wo(-Math.abs(this._delay),this._tDur,s),r!==!1),Ul(this),cw(this)},e.paused=function(i){return arguments.length?(this._ps!==i&&(this._ps=i,i?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):($s(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==ut&&(this._tTime-=ut)))),this):this._ps},e.startTime=function(i){if(arguments.length){this._start=i;var r=this.parent||this._dp;return r&&(r._sort||!this.parent)&&oi(r,this,i-this._delay),this}return this._start},e.endTime=function(i){return this._start+(ln(i)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(i){var r=this.parent||this._dp;return r?i&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?sl(r.rawTime(i),this):this._tTime:this._tTime},e.revert=function(i){i===void 0&&(i=sw);var r=qt;return qt=i,(this._initted||this._startAt)&&(this.timeline&&this.timeline.revert(i),this.totalTime(-.01,i.suppressEvents)),this.data!=="nested"&&i.kill!==!1&&this.kill(),qt=r,this},e.globalTime=function(i){for(var r=this,s=arguments.length?i:r.rawTime();r;)s=r._start+s/(Math.abs(r._ts)||1),r=r._dp;return!this.parent&&this._sat?this._sat.globalTime(i):s},e.repeat=function(i){return arguments.length?(this._repeat=i===1/0?-2:i,Fh(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(i){if(arguments.length){var r=this._time;return this._rDelay=i,Fh(this),r?this.time(r):this}return this._rDelay},e.yoyo=function(i){return arguments.length?(this._yoyo=i,this):this._yoyo},e.seek=function(i,r){return this.totalTime(Pn(this,i),ln(r))},e.restart=function(i,r){return this.play().totalTime(i?-this._delay:0,ln(r))},e.play=function(i,r){return i!=null&&this.seek(i,r),this.reversed(!1).paused(!1)},e.reverse=function(i,r){return i!=null&&this.seek(i||this.totalDuration(),r),this.reversed(!0).paused(!1)},e.pause=function(i,r){return i!=null&&this.seek(i,r),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(i){return arguments.length?(!!i!==this.reversed()&&this.timeScale(-this._rts||(i?-ut:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-ut,this},e.isActive=function(){var i=this.parent||this._dp,r=this._start,s;return!!(!i||this._ts&&this._initted&&i.isActive()&&(s=i.rawTime(!0))>=r&&s<this.endTime(!0)-ut)},e.eventCallback=function(i,r,s){var o=this.vars;return arguments.length>1?(r?(o[i]=r,s&&(o[i+"Params"]=s),i==="onUpdate"&&(this._onUpdate=r)):delete o[i],this):o[i]},e.then=function(i){var r=this;return new Promise(function(s){var o=St(i)?i:Rg,a=function(){var c=r.then;r.then=null,St(o)&&(o=o(r))&&(o.then||o===r)&&(r.then=c),s(o),r.then=c};r._initted&&r.totalProgress()===1&&r._ts>=0||!r._tTime&&r._ts<0?a():r._prom=a})},e.kill=function(){lo(this)},n}();Nn(Lo.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-ut,_prom:0,_ps:!1,_rts:1});var Jt=function(n){gg(e,n);function e(i,r){var s;return i===void 0&&(i={}),s=n.call(this,i)||this,s.labels={},s.smoothChildTiming=!!i.smoothChildTiming,s.autoRemoveChildren=!!i.autoRemoveChildren,s._sort=ln(i.sortChildren),mt&&oi(i.parent||mt,Si(s),r),i.reversed&&s.reverse(),i.paused&&s.paused(!0),i.scrollTrigger&&Ig(Si(s),i.scrollTrigger),s}var t=e.prototype;return t.to=function(r,s,o){return yo(0,arguments,this),this},t.from=function(r,s,o){return yo(1,arguments,this),this},t.fromTo=function(r,s,o,a){return yo(2,arguments,this),this},t.set=function(r,s,o){return s.duration=0,s.parent=this,xo(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new Ct(r,s,Pn(this,o),1),this},t.call=function(r,s,o){return oi(this,Ct.delayedCall(0,r,s),o)},t.staggerTo=function(r,s,o,a,l,c,u){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new Ct(r,o,Pn(this,l)),this},t.staggerFrom=function(r,s,o,a,l,c,u){return o.runBackwards=1,xo(o).immediateRender=ln(o.immediateRender),this.staggerTo(r,s,o,a,l,c,u)},t.staggerFromTo=function(r,s,o,a,l,c,u,f){return a.startAt=o,xo(a).immediateRender=ln(a.immediateRender),this.staggerTo(r,s,a,l,c,u,f)},t.render=function(r,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=r<=0?0:Ut(r),f=this._zTime<0!=r<0&&(this._initted||!c),d,p,v,g,m,h,x,_,S,T,E,A;if(this!==mt&&u>l&&r>=0&&(u=l),u!==this._tTime||o||f){if(a!==this._time&&c&&(u+=this._time-a,r+=this._time-a),d=u,S=this._start,_=this._ts,h=!_,f&&(c||(a=this._zTime),(r||!s)&&(this._zTime=r)),this._repeat){if(E=this._yoyo,m=c+this._rDelay,this._repeat<-1&&r<0)return this.totalTime(m*100+r,s,o);if(d=Ut(u%m),u===l?(g=this._repeat,d=c):(g=~~(u/m),g&&g===u/m&&(d=c,g--),d>c&&(d=c)),T=Ws(this._tTime,m),!a&&this._tTime&&T!==g&&this._tTime-T*m-this._dur<=0&&(T=g),E&&g&1&&(d=c-d,A=1),g!==T&&!this._lock){var P=E&&T&1,b=P===(E&&g&1);if(g<T&&(P=!P),a=P?0:u%c?c:u,this._lock=1,this.render(a||(A?0:Ut(g*m)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&En(this,"onRepeat"),this.vars.repeatRefresh&&!A&&(this.invalidate()._lock=1),a&&a!==this._time||h!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,b&&(this._lock=2,a=P?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!A&&this.invalidate()),this._lock=0,!this._ts&&!h)return this;qg(this,A)}}if(this._hasPause&&!this._forcing&&this._lock<2&&(x=hw(this,Ut(a),Ut(d)),x&&(u-=d-(d=x._start))),this._tTime=u,this._time=d,this._act=!_,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=r,a=0),!a&&d&&!s&&!g&&(En(this,"onStart"),this._tTime!==u))return this;if(d>=a&&r>=0)for(p=this._first;p;){if(v=p._next,(p._act||d>=p._start)&&p._ts&&x!==p){if(p.parent!==this)return this.render(r,s,o);if(p.render(p._ts>0?(d-p._start)*p._ts:(p._dirty?p.totalDuration():p._tDur)+(d-p._start)*p._ts,s,o),d!==this._time||!this._ts&&!h){x=0,v&&(u+=this._zTime=-ut);break}}p=v}else{p=this._last;for(var w=r<0?r:d;p;){if(v=p._prev,(p._act||w<=p._end)&&p._ts&&x!==p){if(p.parent!==this)return this.render(r,s,o);if(p.render(p._ts>0?(w-p._start)*p._ts:(p._dirty?p.totalDuration():p._tDur)+(w-p._start)*p._ts,s,o||qt&&(p._initted||p._startAt)),d!==this._time||!this._ts&&!h){x=0,v&&(u+=this._zTime=w?-ut:ut);break}}p=v}}if(x&&!s&&(this.pause(),x.render(d>=a?0:-ut)._zTime=d>=a?1:-1,this._ts))return this._start=S,Ul(this),this.render(r,s,o);this._onUpdate&&!s&&En(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(S===this._start||Math.abs(_)!==Math.abs(this._ts))&&(this._lock||((r||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&cr(this,1),!s&&!(r<0&&!a)&&(u||a||!l)&&(En(this,u===l&&r>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(r,s){var o=this;if(Ii(s)||(s=Pn(this,s,r)),!(r instanceof Lo)){if(Yt(r))return r.forEach(function(a){return o.add(a,s)}),this;if(Ot(r))return this.addLabel(r,s);if(St(r))r=Ct.delayedCall(0,r);else return this}return this!==r?oi(this,r,s):this},t.getChildren=function(r,s,o,a){r===void 0&&(r=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-Un);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof Ct?s&&l.push(c):(o&&l.push(c),r&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},t.getById=function(r){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===r)return s[o]},t.remove=function(r){return Ot(r)?this.removeLabel(r):St(r)?this.killTweensOf(r):(Dl(this,r),r===this._recent&&(this._recent=this._last),Gr(this))},t.totalTime=function(r,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Ut(Sn.time-(this._ts>0?r/this._ts:(this.totalDuration()-r)/-this._ts))),n.prototype.totalTime.call(this,r,s),this._forcing=0,this):this._tTime},t.addLabel=function(r,s){return this.labels[r]=Pn(this,s),this},t.removeLabel=function(r){return delete this.labels[r],this},t.addPause=function(r,s,o){var a=Ct.delayedCall(0,s||Co,o);return a.data="isPause",this._hasPause=1,oi(this,a,Pn(this,r))},t.removePause=function(r){var s=this._first;for(r=Pn(this,r);s;)s._start===r&&s.data==="isPause"&&cr(s),s=s._next},t.killTweensOf=function(r,s,o){for(var a=this.getTweensOf(r,o),l=a.length;l--;)ji!==a[l]&&a[l].kill(r,s);return this},t.getTweensOf=function(r,s){for(var o=[],a=Fn(r),l=this._first,c=Ii(s),u;l;)l instanceof Ct?ow(l._targets,a)&&(c?(!ji||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(u=l.getTweensOf(a,s)).length&&o.push.apply(o,u),l=l._next;return o},t.tweenTo=function(r,s){s=s||{};var o=this,a=Pn(o,r),l=s,c=l.startAt,u=l.onStart,f=l.onStartParams,d=l.immediateRender,p,v=Ct.to(o,Nn({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||ut,onStart:function(){if(o.pause(),!p){var m=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());v._dur!==m&&Xs(v,m,0,1).render(v._time,!0,!0),p=1}u&&u.apply(v,f||[])}},s));return d?v.render(0):v},t.tweenFromTo=function(r,s,o){return this.tweenTo(s,Nn({startAt:{time:Pn(this,r)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(r){return r===void 0&&(r=this._time),Nh(this,Pn(this,r))},t.previousLabel=function(r){return r===void 0&&(r=this._time),Nh(this,Pn(this,r),1)},t.currentLabel=function(r){return arguments.length?this.seek(r,!0):this.previousLabel(this._time+ut)},t.shiftChildren=function(r,s,o){o===void 0&&(o=0);for(var a=this._first,l=this.labels,c;a;)a._start>=o&&(a._start+=r,a._end+=r),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=r);return Gr(this)},t.invalidate=function(r){var s=this._first;for(this._lock=0;s;)s.invalidate(r),s=s._next;return n.prototype.invalidate.call(this,r)},t.clear=function(r){r===void 0&&(r=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),r&&(this.labels={}),Gr(this)},t.totalDuration=function(r){var s=0,o=this,a=o._last,l=Un,c,u,f;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-r:r));if(o._dirty){for(f=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,oi(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(s-=u,(!f&&!o._dp||f&&f.smoothChildTiming)&&(o._start+=u/o._ts,o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;Xs(o,o===mt&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(r){if(mt._ts&&(Ag(mt,sl(r,mt)),wg=Sn.frame),Sn.frame>=Ih){Ih+=Tn.autoSleep||120;var s=mt._first;if((!s||!s._ts)&&Tn.autoSleep&&Sn._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||Sn.sleep()}}},e}(Lo);Nn(Jt.prototype,{_lock:0,_hasPause:0,_forcing:0});var Rw=function(e,t,i,r,s,o,a){var l=new un(this._pt,e,t,0,1,t_,null,s),c=0,u=0,f,d,p,v,g,m,h,x;for(l.b=i,l.e=r,i+="",r+="",(h=~r.indexOf("random("))&&(r=Ro(r)),o&&(x=[i,r],o(x,e,t),i=x[0],r=x[1]),d=i.match(Sc)||[];f=Sc.exec(r);)v=f[0],g=r.substring(c,f.index),p?p=(p+1)%5:g.substr(-5)==="rgba("&&(p=1),v!==d[u++]&&(m=parseFloat(d[u-1])||0,l._pt={_next:l._pt,p:g||u===1?g:",",s:m,c:v.charAt(1)==="="?Ds(m,v)-m:parseFloat(v)-m,m:p&&p<4?Math.round:0},c=Sc.lastIndex);return l.c=c<r.length?r.substring(c,r.length):"",l.fp=a,(yg.test(r)||h)&&(l.e=0),this._pt=l,l},Df=function(e,t,i,r,s,o,a,l,c,u){St(r)&&(r=r(s||0,e,o));var f=e[t],d=i!=="get"?i:St(f)?c?e[t.indexOf("set")||!St(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():f,p=St(f)?c?Uw:Qg:Ff,v;if(Ot(r)&&(~r.indexOf("random(")&&(r=Ro(r)),r.charAt(1)==="="&&(v=Ds(d,r)+($t(d)||0),(v||v===0)&&(r=v))),!u||d!==r||Ou)return!isNaN(d*r)&&r!==""?(v=new un(this._pt,e,t,+d||0,r-(d||0),typeof f=="boolean"?Nw:e_,0,p),c&&(v.fp=c),a&&v.modifier(a,this,e),this._pt=v):(!f&&!(t in e)&&Rf(t,r),Rw.call(this,e,t,d,r,p,l||Tn.stringFilter,c))},Pw=function(e,t,i,r,s){if(St(e)&&(e=So(e,s,t,i,r)),!di(e)||e.style&&e.nodeType||Yt(e)||vg(e))return Ot(e)?So(e,s,t,i,r):e;var o={},a;for(a in e)o[a]=So(e[a],s,t,i,r);return o},Kg=function(e,t,i,r,s,o){var a,l,c,u;if(xn[e]&&(a=new xn[e]).init(s,a.rawVars?t[e]:Pw(t[e],r,s,o,i),i,r,o)!==!1&&(i._pt=l=new un(i._pt,s,e,0,1,a.render,a,0,a.priority),i!==ws))for(c=i._ptLookup[i._targets.indexOf(s)],u=a._props.length;u--;)c[a._props[u]]=l;return a},ji,Ou,Uf=function n(e,t,i){var r=e.vars,s=r.ease,o=r.startAt,a=r.immediateRender,l=r.lazy,c=r.onUpdate,u=r.runBackwards,f=r.yoyoEase,d=r.keyframes,p=r.autoRevert,v=e._dur,g=e._startAt,m=e._targets,h=e.parent,x=h&&h.data==="nested"?h.vars.targets:m,_=e._overwrite==="auto"&&!wf,S=e.timeline,T,E,A,P,b,w,I,Y,V,K,ie,$,te;if(S&&(!d||!s)&&(s="none"),e._ease=Wr(s,Gs.ease),e._yEase=f?$g(Wr(f===!0?s:f,Gs.ease)):0,f&&e._yoyo&&!e._repeat&&(f=e._yEase,e._yEase=e._ease,e._ease=f),e._from=!S&&!!r.runBackwards,!S||d&&!r.stagger){if(Y=m[0]?Hr(m[0]).harness:0,$=Y&&r[Y.prop],T=rl(r,Pf),g&&(g._zTime<0&&g.progress(1),t<0&&u&&a&&!p?g.render(-1,!0):g.revert(u&&v?Va:rw),g._lazy=0),o){if(cr(e._startAt=Ct.set(m,Nn({data:"isStart",overwrite:!1,parent:h,immediateRender:!0,lazy:!g&&ln(l),startAt:null,delay:0,onUpdate:c&&function(){return En(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(qt||!a&&!p)&&e._startAt.revert(Va),a&&v&&t<=0&&i<=0){t&&(e._zTime=t);return}}else if(u&&v&&!g){if(t&&(a=!1),A=Nn({overwrite:!1,data:"isFromStart",lazy:a&&!g&&ln(l),immediateRender:a,stagger:0,parent:h},T),$&&(A[Y.prop]=$),cr(e._startAt=Ct.set(m,A)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(qt?e._startAt.revert(Va):e._startAt.render(-1,!0)),e._zTime=t,!a)n(e._startAt,ut,ut);else if(!t)return}for(e._pt=e._ptCache=0,l=v&&ln(l)||l&&!v,E=0;E<m.length;E++){if(b=m[E],I=b._gsap||If(m)[E]._gsap,e._ptLookup[E]=K={},Lu[I.id]&&nr.length&&il(),ie=x===m?E:x.indexOf(b),Y&&(V=new Y).init(b,$||T,e,ie,x)!==!1&&(e._pt=P=new un(e._pt,b,V.name,0,1,V.render,V,0,V.priority),V._props.forEach(function(B){K[B]=P}),V.priority&&(w=1)),!Y||$)for(A in T)xn[A]&&(V=Kg(A,T,e,ie,b,x))?V.priority&&(w=1):K[A]=P=Df.call(e,b,A,"get",T[A],ie,x,0,r.stringFilter);e._op&&e._op[E]&&e.kill(b,e._op[E]),_&&e._pt&&(ji=e,mt.killTweensOf(b,K,e.globalTime(t)),te=!e.parent,ji=0),e._pt&&l&&(Lu[I.id]=1)}w&&n_(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!te,d&&t<=0&&S.render(Un,!0,!0)},Lw=function(e,t,i,r,s,o,a,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,f,d,p;if(!c)for(c=e._ptCache[t]=[],d=e._ptLookup,p=e._targets.length;p--;){if(u=d[p][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return Ou=1,e.vars[t]="+=0",Uf(e,a),Ou=0,l?Ao(t+" not eligible for reset"):1;c.push(u)}for(p=c.length;p--;)f=c[p],u=f._pt||f,u.s=(r||r===0)&&!s?r:u.s+(r||0)+o*u.c,u.c=i-u.s,f.e&&(f.e=bt(i)+$t(f.e)),f.b&&(f.b=u.s+$t(f.b))},Iw=function(e,t){var i=e[0]?Hr(e[0]).harness:0,r=i&&i.aliases,s,o,a,l;if(!r)return t;s=jr({},t);for(o in r)if(o in s)for(l=r[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},Dw=function(e,t,i,r){var s=t.ease||r||"power1.inOut",o,a;if(Yt(t))a=i[e]||(i[e]=[]),t.forEach(function(l,c){return a.push({t:c/(t.length-1)*100,v:l,e:s})});else for(o in t)a=i[o]||(i[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:s})},So=function(e,t,i,r,s){return St(e)?e.call(t,i,r,s):Ot(e)&&~e.indexOf("random(")?Ro(e):e},Zg=Lf+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert",Jg={};cn(Zg+",id,stagger,delay,duration,paused,scrollTrigger",function(n){return Jg[n]=1});var Ct=function(n){gg(e,n);function e(i,r,s,o){var a;typeof r=="number"&&(s.duration=r,r=s,s=null),a=n.call(this,o?r:xo(r))||this;var l=a.vars,c=l.duration,u=l.delay,f=l.immediateRender,d=l.stagger,p=l.overwrite,v=l.keyframes,g=l.defaults,m=l.scrollTrigger,h=l.yoyoEase,x=r.parent||mt,_=(Yt(i)||vg(i)?Ii(i[0]):"length"in r)?[i]:Fn(i),S,T,E,A,P,b,w,I;if(a._targets=_.length?If(_):Ao("GSAP target "+i+" not found. https://gsap.com",!Tn.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=p,v||d||wa(c)||wa(u)){if(r=a.vars,S=a.timeline=new Jt({data:"nested",defaults:g||{},targets:x&&x.data==="nested"?x.vars.targets:_}),S.kill(),S.parent=S._dp=Si(a),S._start=0,d||wa(c)||wa(u)){if(A=_.length,w=d&&Ng(d),di(d))for(P in d)~Zg.indexOf(P)&&(I||(I={}),I[P]=d[P]);for(T=0;T<A;T++)E=rl(r,Jg),E.stagger=0,h&&(E.yoyoEase=h),I&&jr(E,I),b=_[T],E.duration=+So(c,Si(a),T,b,_),E.delay=(+So(u,Si(a),T,b,_)||0)-a._delay,!d&&A===1&&E.delay&&(a._delay=u=E.delay,a._start+=u,E.delay=0),S.to(b,E,w?w(T,b,_):0),S._ease=Je.none;S.duration()?c=u=0:a.timeline=0}else if(v){xo(Nn(S.vars.defaults,{ease:"none"})),S._ease=Wr(v.ease||r.ease||"none");var Y=0,V,K,ie;if(Yt(v))v.forEach(function($){return S.to(_,$,">")}),S.duration();else{E={};for(P in v)P==="ease"||P==="easeEach"||Dw(P,v[P],E,v.easeEach);for(P in E)for(V=E[P].sort(function($,te){return $.t-te.t}),Y=0,T=0;T<V.length;T++)K=V[T],ie={ease:K.e,duration:(K.t-(T?V[T-1].t:0))/100*c},ie[P]=K.v,S.to(_,ie,Y),Y+=ie.duration;S.duration()<c&&S.to({},{duration:c-S.duration()})}}c||a.duration(c=S.duration())}else a.timeline=0;return p===!0&&!wf&&(ji=Si(a),mt.killTweensOf(_),ji=0),oi(x,Si(a),s),r.reversed&&a.reverse(),r.paused&&a.paused(!0),(f||!c&&!v&&a._start===Ut(x._time)&&ln(f)&&uw(Si(a))&&x.data!=="nested")&&(a._tTime=-ut,a.render(Math.max(0,-u)||0)),m&&Ig(Si(a),m),a}var t=e.prototype;return t.render=function(r,s,o){var a=this._time,l=this._tDur,c=this._dur,u=r<0,f=r>l-ut&&!u?l:r<ut?0:r,d,p,v,g,m,h,x,_,S;if(!c)dw(this,r,s,o);else if(f!==this._tTime||!r||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u){if(d=f,_=this.timeline,this._repeat){if(g=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(g*100+r,s,o);if(d=Ut(f%g),f===l?(v=this._repeat,d=c):(v=~~(f/g),v&&v===Ut(f/g)&&(d=c,v--),d>c&&(d=c)),h=this._yoyo&&v&1,h&&(S=this._yEase,d=c-d),m=Ws(this._tTime,g),d===a&&!o&&this._initted&&v===m)return this._tTime=f,this;v!==m&&(_&&this._yEase&&qg(_,h),this.vars.repeatRefresh&&!h&&!this._lock&&this._time!==g&&this._initted&&(this._lock=o=1,this.render(Ut(g*v),!0).invalidate()._lock=0))}if(!this._initted){if(Dg(this,u?r:d,o,s,f))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&v!==m))return this;if(c!==this._dur)return this.render(r,s,o)}if(this._tTime=f,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),this.ratio=x=(S||this._ease)(d/c),this._from&&(this.ratio=x=1-x),d&&!a&&!s&&!v&&(En(this,"onStart"),this._tTime!==f))return this;for(p=this._pt;p;)p.r(x,p.d),p=p._next;_&&_.render(r<0?r:_._dur*_._ease(d/this._dur),s,o)||this._startAt&&(this._zTime=r),this._onUpdate&&!s&&(u&&Iu(this,r,s,o),En(this,"onUpdate")),this._repeat&&v!==m&&this.vars.onRepeat&&!s&&this.parent&&En(this,"onRepeat"),(f===this._tDur||!f)&&this._tTime===f&&(u&&!this._onUpdate&&Iu(this,r,!0,!0),(r||!c)&&(f===this._tDur&&this._ts>0||!f&&this._ts<0)&&cr(this,1),!s&&!(u&&!a)&&(f||a||h)&&(En(this,f===l?"onComplete":"onReverseComplete",!0),this._prom&&!(f<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(r){return(!r||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(r),n.prototype.invalidate.call(this,r)},t.resetTo=function(r,s,o,a,l){Po||Sn.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||Uf(this,c),u=this._ease(c/this._dur),Lw(this,r,s,o,a,u,c,l)?this.resetTo(r,s,o,a,1):(Fl(this,0),this.parent||Pg(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(r,s){if(s===void 0&&(s="all"),!r&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?lo(this):this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(r,s,ji&&ji.vars.overwrite!==!0)._first||lo(this),this.parent&&o!==this.timeline.totalDuration()&&Xs(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=r?Fn(r):a,c=this._ptLookup,u=this._pt,f,d,p,v,g,m,h;if((!s||s==="all")&&lw(a,l))return s==="all"&&(this._pt=0),lo(this);for(f=this._op=this._op||[],s!=="all"&&(Ot(s)&&(g={},cn(s,function(x){return g[x]=1}),s=g),s=Iw(a,s)),h=a.length;h--;)if(~l.indexOf(a[h])){d=c[h],s==="all"?(f[h]=s,v=d,p={}):(p=f[h]=f[h]||{},v=s);for(g in v)m=d&&d[g],m&&((!("kill"in m.d)||m.d.kill(g)===!0)&&Dl(this,m,"_pt"),delete d[g]),p!=="all"&&(p[g]=1)}return this._initted&&!this._pt&&u&&lo(this),this},e.to=function(r,s){return new e(r,s,arguments[2])},e.from=function(r,s){return yo(1,arguments)},e.delayedCall=function(r,s,o,a){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:r,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(r,s,o){return yo(2,arguments)},e.set=function(r,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(r,s)},e.killTweensOf=function(r,s,o){return mt.killTweensOf(r,s,o)},e}(Lo);Nn(Ct.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});cn("staggerTo,staggerFrom,staggerFromTo",function(n){Ct[n]=function(){var e=new Jt,t=Uu.call(arguments,0);return t.splice(n==="staggerFromTo"?5:4,0,0),e[n].apply(e,t)}});var Ff=function(e,t,i){return e[t]=i},Qg=function(e,t,i){return e[t](i)},Uw=function(e,t,i,r){return e[t](r.fp,i)},Fw=function(e,t,i){return e.setAttribute(t,i)},Nf=function(e,t){return St(e[t])?Qg:Tf(e[t])&&e.setAttribute?Fw:Ff},e_=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},Nw=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},t_=function(e,t){var i=t._pt,r="";if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;i;)r=i.p+(i.m?i.m(i.s+i.c*e):Math.round((i.s+i.c*e)*1e4)/1e4)+r,i=i._next;r+=t.c}t.set(t.t,t.p,r,t)},Of=function(e,t){for(var i=t._pt;i;)i.r(e,i.d),i=i._next},Ow=function(e,t,i,r){for(var s=this._pt,o;s;)o=s._next,s.p===r&&s.modifier(e,t,i),s=o},kw=function(e){for(var t=this._pt,i,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?Dl(this,t,"_pt"):t.dep||(i=1),t=r;return!i},Bw=function(e,t,i,r){r.mSet(e,t,r.m.call(r.tween,i,r.mt),r)},n_=function(e){for(var t=e._pt,i,r,s,o;t;){for(i=t._next,r=s;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:o)?t._prev._next=t:s=t,(t._next=r)?r._prev=t:o=t,t=i}e._pt=s},un=function(){function n(t,i,r,s,o,a,l,c,u){this.t=i,this.s=s,this.c=o,this.p=r,this.r=a||e_,this.d=l||this,this.set=c||Ff,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=n.prototype;return e.modifier=function(i,r,s){this.mSet=this.mSet||this.set,this.set=Bw,this.m=i,this.mt=s,this.tween=r},n}();cn(Lf+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger",function(n){return Pf[n]=1});An.TweenMax=An.TweenLite=Ct;An.TimelineLite=An.TimelineMax=Jt;mt=new Jt({sortChildren:!1,defaults:Gs,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Tn.stringFilter=Xg;var Xr=[],Ga={},zw=[],kh=0,Vw=0,Tc=function(e){return(Ga[e]||zw).map(function(t){return t()})},ku=function(){var e=Date.now(),t=[];e-kh>2&&(Tc("matchMediaInit"),Xr.forEach(function(i){var r=i.queries,s=i.conditions,o,a,l,c;for(a in r)o=ei.matchMedia(r[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(i.revert(),l&&t.push(i))}),Tc("matchMediaRevert"),t.forEach(function(i){return i.onMatch(i,function(r){return i.add(null,r)})}),kh=e,Tc("matchMedia"))},i_=function(){function n(t,i){this.selector=i&&Fu(i),this.data=[],this._r=[],this.isReverted=!1,this.id=Vw++,t&&this.add(t)}var e=n.prototype;return e.add=function(i,r,s){St(i)&&(s=r,r=i,i=St);var o=this,a=function(){var c=pt,u=o.selector,f;return c&&c!==o&&c.data.push(o),s&&(o.selector=Fu(s)),pt=o,f=r.apply(o,arguments),St(f)&&o._r.push(f),pt=c,o.selector=u,o.isReverted=!1,f};return o.last=a,i===St?a(o,function(l){return o.add(null,l)}):i?o[i]=a:a},e.ignore=function(i){var r=pt;pt=null,i(this),pt=r},e.getTweens=function(){var i=[];return this.data.forEach(function(r){return r instanceof n?i.push.apply(i,r.getTweens()):r instanceof Ct&&!(r.parent&&r.parent.data==="nested")&&i.push(r)}),i},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(i,r){var s=this;if(i?function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,f){return f.g-u.g||-1/0}).forEach(function(u){return u.t.revert(i)}),l=s.data.length;l--;)c=s.data[l],c instanceof Jt?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Ct)&&c.revert&&c.revert(i);s._r.forEach(function(u){return u(i,s)}),s.isReverted=!0}():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),r)for(var o=Xr.length;o--;)Xr[o].id===this.id&&Xr.splice(o,1)},e.revert=function(i){this.kill(i||{})},n}(),Hw=function(){function n(t){this.contexts=[],this.scope=t,pt&&pt.data.push(this)}var e=n.prototype;return e.add=function(i,r,s){di(i)||(i={matches:i});var o=new i_(0,s||this.scope),a=o.conditions={},l,c,u;pt&&!o.selector&&(o.selector=pt.selector),this.contexts.push(o),r=o.add("onMatch",r),o.queries=i;for(c in i)c==="all"?u=1:(l=ei.matchMedia(i[c]),l&&(Xr.indexOf(o)<0&&Xr.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(ku):l.addEventListener("change",ku)));return u&&r(o,function(f){return o.add(null,f)}),this},e.revert=function(i){this.kill(i||{})},e.kill=function(i){this.contexts.forEach(function(r){return r.kill(i,!0)})},n}(),ol={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];t.forEach(function(r){return Hg(r)})},timeline:function(e){return new Jt(e)},getTweensOf:function(e,t){return mt.getTweensOf(e,t)},getProperty:function(e,t,i,r){Ot(e)&&(e=Fn(e)[0]);var s=Hr(e||{}).get,o=i?Rg:Cg;return i==="native"&&(i=""),e&&(t?o((xn[t]&&xn[t].get||s)(e,t,i,r)):function(a,l,c){return o((xn[a]&&xn[a].get||s)(e,a,l,c))})},quickSetter:function(e,t,i){if(e=Fn(e),e.length>1){var r=e.map(function(u){return pn.quickSetter(u,t,i)}),s=r.length;return function(u){for(var f=s;f--;)r[f](u)}}e=e[0]||{};var o=xn[t],a=Hr(e),l=a.harness&&(a.harness.aliases||{})[t]||t,c=o?function(u){var f=new o;ws._pt=0,f.init(e,i?u+i:u,ws,0,[e]),f.render(1,f),ws._pt&&Of(1,ws)}:a.set(e,l);return o?c:function(u){return c(e,l,i?u+i:u,a,1)}},quickTo:function(e,t,i){var r,s=pn.to(e,jr((r={},r[t]="+=0.1",r.paused=!0,r),i||{})),o=function(l,c,u){return s.resetTo(t,l,c,u)};return o.tween=s,o},isTweening:function(e){return mt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Wr(e.ease,Gs.ease)),Dh(Gs,e||{})},config:function(e){return Dh(Tn,e||{})},registerEffect:function(e){var t=e.name,i=e.effect,r=e.plugins,s=e.defaults,o=e.extendTimeline;(r||"").split(",").forEach(function(a){return a&&!xn[a]&&!An[a]&&Ao(t+" effect requires "+a+" plugin.")}),Mc[t]=function(a,l,c){return i(Fn(a),Nn(l||{},s),c)},o&&(Jt.prototype[t]=function(a,l,c){return this.add(Mc[t](a,di(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){Je[e]=Wr(t)},parseEase:function(e,t){return arguments.length?Wr(e,t):Je},getById:function(e){return mt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var i=new Jt(e),r,s;for(i.smoothChildTiming=ln(e.smoothChildTiming),mt.remove(i),i._dp=0,i._time=i._tTime=mt._time,r=mt._first;r;)s=r._next,(t||!(!r._dur&&r instanceof Ct&&r.vars.onComplete===r._targets[0]))&&oi(i,r,r._start-r._delay),r=s;return oi(mt,i,0),i},context:function(e,t){return e?new i_(e,t):pt},matchMedia:function(e){return new Hw(e)},matchMediaRefresh:function(){return Xr.forEach(function(e){var t=e.conditions,i,r;for(r in t)t[r]&&(t[r]=!1,i=1);i&&e.revert()})||ku()},addEventListener:function(e,t){var i=Ga[e]||(Ga[e]=[]);~i.indexOf(t)||i.push(t)},removeEventListener:function(e,t){var i=Ga[e],r=i&&i.indexOf(t);r>=0&&i.splice(r,1)},utils:{wrap:yw,wrapYoyo:Sw,distribute:Ng,random:kg,snap:Og,normalize:xw,getUnit:$t,clamp:mw,splitColor:Gg,toArray:Fn,selector:Fu,mapRange:zg,pipe:_w,unitize:vw,interpolate:Mw,shuffle:Fg},install:bg,effects:Mc,ticker:Sn,updateRoot:Jt.updateRoot,plugins:xn,globalTimeline:mt,core:{PropTween:un,globals:Eg,Tween:Ct,Timeline:Jt,Animation:Lo,getCache:Hr,_removeLinkedListItem:Dl,reverting:function(){return qt},context:function(e){return e&&pt&&(pt.data.push(e),e._ctx=pt),pt},suppressOverwrites:function(e){return wf=e}}};cn("to,from,fromTo,delayedCall,set,killTweensOf",function(n){return ol[n]=Ct[n]});Sn.add(Jt.updateRoot);ws=ol.to({},{duration:0});var Gw=function(e,t){for(var i=e._pt;i&&i.p!==t&&i.op!==t&&i.fp!==t;)i=i._next;return i},Ww=function(e,t){var i=e._targets,r,s,o;for(r in t)for(s=i.length;s--;)o=e._ptLookup[s][r],o&&(o=o.d)&&(o._pt&&(o=Gw(o,r)),o&&o.modifier&&o.modifier(t[r],e,i[s],r))},Ac=function(e,t){return{name:e,rawVars:1,init:function(r,s,o){o._onInit=function(a){var l,c;if(Ot(s)&&(l={},cn(s,function(u){return l[u]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}Ww(a,s)}}}},pn=ol.registerPlugin({name:"attr",init:function(e,t,i,r,s){var o,a,l;this.tween=i;for(o in t)l=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(l||0)+"",t[o],r,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(e,t){for(var i=t._pt;i;)qt?i.set(i.t,i.p,i.b,i):i.r(e,i.d),i=i._next}},{name:"endArray",init:function(e,t){for(var i=t.length;i--;)this.add(e,i,e[i]||0,t[i],0,0,0,0,0,1)}},Ac("roundProps",Nu),Ac("modifiers"),Ac("snap",Og))||ol;Ct.version=Jt.version=pn.version="3.12.5";Mg=1;Af()&&$s();Je.Power0;Je.Power1;Je.Power2;Je.Power3;Je.Power4;Je.Linear;Je.Quad;Je.Cubic;Je.Quart;Je.Quint;Je.Strong;Je.Elastic;Je.Back;Je.SteppedEase;Je.Bounce;Je.Sine;Je.Expo;Je.Circ;/*!
 * CSSPlugin 3.12.5
 * https://gsap.com
 *
 * Copyright 2008-2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for
 * Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
*/var Bh,Ki,Us,kf,kr,zh,Bf,Xw=function(){return typeof window<"u"},Di={},Pr=180/Math.PI,Fs=Math.PI/180,Ss=Math.atan2,Vh=1e8,zf=/([A-Z])/g,$w=/(left|right|width|margin|padding|x)/i,qw=/[\s,\(]\S/,ai={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Bu=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},Yw=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},jw=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},Kw=function(e,t){var i=t.s+t.c*e;t.set(t.t,t.p,~~(i+(i<0?-.5:.5))+t.u,t)},r_=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},s_=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},Zw=function(e,t,i){return e.style[t]=i},Jw=function(e,t,i){return e.style.setProperty(t,i)},Qw=function(e,t,i){return e._gsap[t]=i},eT=function(e,t,i){return e._gsap.scaleX=e._gsap.scaleY=i},tT=function(e,t,i,r,s){var o=e._gsap;o.scaleX=o.scaleY=i,o.renderTransform(s,o)},nT=function(e,t,i,r,s){var o=e._gsap;o[t]=i,o.renderTransform(s,o)},gt="transform",fn=gt+"Origin",iT=function n(e,t){var i=this,r=this.target,s=r.style,o=r._gsap;if(e in Di&&s){if(this.tfm=this.tfm||{},e!=="transform")e=ai[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return i.tfm[a]=Mi(r,a)}):this.tfm[e]=o.x?o[e]:Mi(r,e),e===fn&&(this.tfm.zOrigin=o.zOrigin);else return ai.transform.split(",").forEach(function(a){return n.call(i,a,t)});if(this.props.indexOf(gt)>=0)return;o.svg&&(this.svgo=r.getAttribute("data-svg-origin"),this.props.push(fn,t,"")),e=gt}(s||t)&&this.props.push(e,t,s[e])},o_=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},rT=function(){var e=this.props,t=this.target,i=t.style,r=t._gsap,s,o;for(s=0;s<e.length;s+=3)e[s+1]?t[e[s]]=e[s+2]:e[s+2]?i[e[s]]=e[s+2]:i.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(zf,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)r[o]=this.tfm[o];r.svg&&(r.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=Bf(),(!s||!s.isStart)&&!i[gt]&&(o_(i),r.zOrigin&&i[fn]&&(i[fn]+=" "+r.zOrigin+"px",r.zOrigin=0,r.renderTransform()),r.uncache=1)}},a_=function(e,t){var i={target:e,props:[],revert:rT,save:iT};return e._gsap||pn.core.getCache(e),t&&t.split(",").forEach(function(r){return i.save(r)}),i},l_,zu=function(e,t){var i=Ki.createElementNS?Ki.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Ki.createElement(e);return i&&i.style?i:Ki.createElement(e)},ui=function n(e,t,i){var r=getComputedStyle(e);return r[t]||r.getPropertyValue(t.replace(zf,"-$1").toLowerCase())||r.getPropertyValue(t)||!i&&n(e,qs(t)||t,1)||""},Hh="O,Moz,ms,Ms,Webkit".split(","),qs=function(e,t,i){var r=t||kr,s=r.style,o=5;if(e in s&&!i)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(Hh[o]+e in s););return o<0?null:(o===3?"ms":o>=0?Hh[o]:"")+e},Vu=function(){Xw()&&window.document&&(Bh=window,Ki=Bh.document,Us=Ki.documentElement,kr=zu("div")||{style:{}},zu("div"),gt=qs(gt),fn=gt+"Origin",kr.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",l_=!!qs("perspective"),Bf=pn.core.reverting,kf=1)},Cc=function n(e){var t=zu("svg",this.ownerSVGElement&&this.ownerSVGElement.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=this.parentNode,r=this.nextSibling,s=this.style.cssText,o;if(Us.appendChild(t),t.appendChild(this),this.style.display="block",e)try{o=this.getBBox(),this._gsapBBox=this.getBBox,this.getBBox=n}catch{}else this._gsapBBox&&(o=this._gsapBBox());return i&&(r?i.insertBefore(this,r):i.appendChild(this)),Us.removeChild(t),this.style.cssText=s,o},Gh=function(e,t){for(var i=t.length;i--;)if(e.hasAttribute(t[i]))return e.getAttribute(t[i])},c_=function(e){var t;try{t=e.getBBox()}catch{t=Cc.call(e,!0)}return t&&(t.width||t.height)||e.getBBox===Cc||(t=Cc.call(e,!0)),t&&!t.width&&!t.x&&!t.y?{x:+Gh(e,["x","cx","x1"])||0,y:+Gh(e,["y","cy","y1"])||0,width:0,height:0}:t},u_=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&c_(e))},Kr=function(e,t){if(t){var i=e.style,r;t in Di&&t!==fn&&(t=gt),i.removeProperty?(r=t.substr(0,2),(r==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),i.removeProperty(r==="--"?t:t.replace(zf,"-$1").toLowerCase())):i.removeAttribute(t)}},Zi=function(e,t,i,r,s,o){var a=new un(e._pt,t,i,0,1,o?s_:r_);return e._pt=a,a.b=r,a.e=s,e._props.push(i),a},Wh={deg:1,rad:1,turn:1},sT={grid:1,flex:1},ur=function n(e,t,i,r){var s=parseFloat(i)||0,o=(i+"").trim().substr((s+"").length)||"px",a=kr.style,l=$w.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),f=100,d=r==="px",p=r==="%",v,g,m,h;if(r===o||!s||Wh[r]||Wh[o])return s;if(o!=="px"&&!d&&(s=n(e,t,i,"px")),h=e.getCTM&&u_(e),(p||o==="%")&&(Di[t]||~t.indexOf("adius")))return v=h?e.getBBox()[l?"width":"height"]:e[u],bt(p?s/v*f:s/100*v);if(a[l?"width":"height"]=f+(d?o:r),g=~t.indexOf("adius")||r==="em"&&e.appendChild&&!c?e:e.parentNode,h&&(g=(e.ownerSVGElement||{}).parentNode),(!g||g===Ki||!g.appendChild)&&(g=Ki.body),m=g._gsap,m&&p&&m.width&&l&&m.time===Sn.time&&!m.uncache)return bt(s/m.width*f);if(p&&(t==="height"||t==="width")){var x=e.style[t];e.style[t]=f+r,v=e[u],x?e.style[t]=x:Kr(e,t)}else(p||o==="%")&&!sT[ui(g,"display")]&&(a.position=ui(e,"position")),g===e&&(a.position="static"),g.appendChild(kr),v=kr[u],g.removeChild(kr),a.position="absolute";return l&&p&&(m=Hr(g),m.time=Sn.time,m.width=g[u]),bt(d?v*s/f:v&&s?f/v*s:0)},Mi=function(e,t,i,r){var s;return kf||Vu(),t in ai&&t!=="transform"&&(t=ai[t],~t.indexOf(",")&&(t=t.split(",")[0])),Di[t]&&t!=="transform"?(s=Do(e,r),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:ll(ui(e,fn))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||r||~(s+"").indexOf("calc("))&&(s=al[t]&&al[t](e,t,i)||ui(e,t)||Tg(e,t)||(t==="opacity"?1:0))),i&&!~(s+"").trim().indexOf(" ")?ur(e,t,s,i)+i:s},oT=function(e,t,i,r){if(!i||i==="none"){var s=qs(t,e,1),o=s&&ui(e,s,1);o&&o!==i?(t=s,i=o):t==="borderColor"&&(i=ui(e,"borderTopColor"))}var a=new un(this._pt,e.style,t,0,1,t_),l=0,c=0,u,f,d,p,v,g,m,h,x,_,S,T;if(a.b=i,a.e=r,i+="",r+="",r==="auto"&&(g=e.style[t],e.style[t]=r,r=ui(e,t)||r,g?e.style[t]=g:Kr(e,t)),u=[i,r],Xg(u),i=u[0],r=u[1],d=i.match(Es)||[],T=r.match(Es)||[],T.length){for(;f=Es.exec(r);)m=f[0],x=r.substring(l,f.index),v?v=(v+1)%5:(x.substr(-5)==="rgba("||x.substr(-5)==="hsla(")&&(v=1),m!==(g=d[c++]||"")&&(p=parseFloat(g)||0,S=g.substr((p+"").length),m.charAt(1)==="="&&(m=Ds(p,m)+S),h=parseFloat(m),_=m.substr((h+"").length),l=Es.lastIndex-_.length,_||(_=_||Tn.units[t]||S,l===r.length&&(r+=_,a.e+=_)),S!==_&&(p=ur(e,t,g,_)||0),a._pt={_next:a._pt,p:x||c===1?x:",",s:p,c:h-p,m:v&&v<4||t==="zIndex"?Math.round:0});a.c=l<r.length?r.substring(l,r.length):""}else a.r=t==="display"&&r==="none"?s_:r_;return yg.test(r)&&(a.e=0),this._pt=a,a},Xh={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},aT=function(e){var t=e.split(" "),i=t[0],r=t[1]||"50%";return(i==="top"||i==="bottom"||r==="left"||r==="right")&&(e=i,i=r,r=e),t[0]=Xh[i]||i,t[1]=Xh[r]||r,t.join(" ")},lT=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var i=t.t,r=i.style,s=t.u,o=i._gsap,a,l,c;if(s==="all"||s===!0)r.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],Di[a]&&(l=1,a=a==="transformOrigin"?fn:gt),Kr(i,a);l&&(Kr(i,gt),o&&(o.svg&&i.removeAttribute("transform"),Do(i,1),o.uncache=1,o_(r)))}},al={clearProps:function(e,t,i,r,s){if(s.data!=="isFromStart"){var o=e._pt=new un(e._pt,t,i,0,0,lT);return o.u=r,o.pr=-10,o.tween=s,e._props.push(i),1}}},Io=[1,0,0,1,0,0],f_={},d_=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},$h=function(e){var t=ui(e,gt);return d_(t)?Io:t.substr(7).match(xg).map(bt)},Vf=function(e,t){var i=e._gsap||Hr(e),r=e.style,s=$h(e),o,a,l,c;return i.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?Io:s):(s===Io&&!e.offsetParent&&e!==Us&&!i.svg&&(l=r.display,r.display="block",o=e.parentNode,(!o||!e.offsetParent)&&(c=1,a=e.nextElementSibling,Us.appendChild(e)),s=$h(e),l?r.display=l:Kr(e,"display"),c&&(a?o.insertBefore(e,a):o?o.appendChild(e):Us.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},Hu=function(e,t,i,r,s,o){var a=e._gsap,l=s||Vf(e,!0),c=a.xOrigin||0,u=a.yOrigin||0,f=a.xOffset||0,d=a.yOffset||0,p=l[0],v=l[1],g=l[2],m=l[3],h=l[4],x=l[5],_=t.split(" "),S=parseFloat(_[0])||0,T=parseFloat(_[1])||0,E,A,P,b;i?l!==Io&&(A=p*m-v*g)&&(P=S*(m/A)+T*(-g/A)+(g*x-m*h)/A,b=S*(-v/A)+T*(p/A)-(p*x-v*h)/A,S=P,T=b):(E=c_(e),S=E.x+(~_[0].indexOf("%")?S/100*E.width:S),T=E.y+(~(_[1]||_[0]).indexOf("%")?T/100*E.height:T)),r||r!==!1&&a.smooth?(h=S-c,x=T-u,a.xOffset=f+(h*p+x*g)-h,a.yOffset=d+(h*v+x*m)-x):a.xOffset=a.yOffset=0,a.xOrigin=S,a.yOrigin=T,a.smooth=!!r,a.origin=t,a.originIsAbsolute=!!i,e.style[fn]="0px 0px",o&&(Zi(o,a,"xOrigin",c,S),Zi(o,a,"yOrigin",u,T),Zi(o,a,"xOffset",f,a.xOffset),Zi(o,a,"yOffset",d,a.yOffset)),e.setAttribute("data-svg-origin",S+" "+T)},Do=function(e,t){var i=e._gsap||new jg(e);if("x"in i&&!t&&!i.uncache)return i;var r=e.style,s=i.scaleX<0,o="px",a="deg",l=getComputedStyle(e),c=ui(e,fn)||"0",u,f,d,p,v,g,m,h,x,_,S,T,E,A,P,b,w,I,Y,V,K,ie,$,te,B,fe,pe,ge,Se,Ge,J,ue;return u=f=d=g=m=h=x=_=S=0,p=v=1,i.svg=!!(e.getCTM&&u_(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(r[gt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[gt]!=="none"?l[gt]:"")),r.scale=r.rotate=r.translate="none"),A=Vf(e,i.svg),i.svg&&(i.uncache?(B=e.getBBox(),c=i.xOrigin-B.x+"px "+(i.yOrigin-B.y)+"px",te=""):te=!t&&e.getAttribute("data-svg-origin"),Hu(e,te||c,!!te||i.originIsAbsolute,i.smooth!==!1,A)),T=i.xOrigin||0,E=i.yOrigin||0,A!==Io&&(I=A[0],Y=A[1],V=A[2],K=A[3],u=ie=A[4],f=$=A[5],A.length===6?(p=Math.sqrt(I*I+Y*Y),v=Math.sqrt(K*K+V*V),g=I||Y?Ss(Y,I)*Pr:0,x=V||K?Ss(V,K)*Pr+g:0,x&&(v*=Math.abs(Math.cos(x*Fs))),i.svg&&(u-=T-(T*I+E*V),f-=E-(T*Y+E*K))):(ue=A[6],Ge=A[7],pe=A[8],ge=A[9],Se=A[10],J=A[11],u=A[12],f=A[13],d=A[14],P=Ss(ue,Se),m=P*Pr,P&&(b=Math.cos(-P),w=Math.sin(-P),te=ie*b+pe*w,B=$*b+ge*w,fe=ue*b+Se*w,pe=ie*-w+pe*b,ge=$*-w+ge*b,Se=ue*-w+Se*b,J=Ge*-w+J*b,ie=te,$=B,ue=fe),P=Ss(-V,Se),h=P*Pr,P&&(b=Math.cos(-P),w=Math.sin(-P),te=I*b-pe*w,B=Y*b-ge*w,fe=V*b-Se*w,J=K*w+J*b,I=te,Y=B,V=fe),P=Ss(Y,I),g=P*Pr,P&&(b=Math.cos(P),w=Math.sin(P),te=I*b+Y*w,B=ie*b+$*w,Y=Y*b-I*w,$=$*b-ie*w,I=te,ie=B),m&&Math.abs(m)+Math.abs(g)>359.9&&(m=g=0,h=180-h),p=bt(Math.sqrt(I*I+Y*Y+V*V)),v=bt(Math.sqrt($*$+ue*ue)),P=Ss(ie,$),x=Math.abs(P)>2e-4?P*Pr:0,S=J?1/(J<0?-J:J):0),i.svg&&(te=e.getAttribute("transform"),i.forceCSS=e.setAttribute("transform","")||!d_(ui(e,gt)),te&&e.setAttribute("transform",te))),Math.abs(x)>90&&Math.abs(x)<270&&(s?(p*=-1,x+=g<=0?180:-180,g+=g<=0?180:-180):(v*=-1,x+=x<=0?180:-180)),t=t||i.uncache,i.x=u-((i.xPercent=u&&(!t&&i.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*i.xPercent/100:0)+o,i.y=f-((i.yPercent=f&&(!t&&i.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-f)?-50:0)))?e.offsetHeight*i.yPercent/100:0)+o,i.z=d+o,i.scaleX=bt(p),i.scaleY=bt(v),i.rotation=bt(g)+a,i.rotationX=bt(m)+a,i.rotationY=bt(h)+a,i.skewX=x+a,i.skewY=_+a,i.transformPerspective=S+o,(i.zOrigin=parseFloat(c.split(" ")[2])||!t&&i.zOrigin||0)&&(r[fn]=ll(c)),i.xOffset=i.yOffset=0,i.force3D=Tn.force3D,i.renderTransform=i.svg?uT:l_?h_:cT,i.uncache=0,i},ll=function(e){return(e=e.split(" "))[0]+" "+e[1]},Rc=function(e,t,i){var r=$t(t);return bt(parseFloat(t)+parseFloat(ur(e,"x",i+"px",r)))+r},cT=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,h_(e,t)},wr="0deg",so="0px",Tr=") ",h_=function(e,t){var i=t||this,r=i.xPercent,s=i.yPercent,o=i.x,a=i.y,l=i.z,c=i.rotation,u=i.rotationY,f=i.rotationX,d=i.skewX,p=i.skewY,v=i.scaleX,g=i.scaleY,m=i.transformPerspective,h=i.force3D,x=i.target,_=i.zOrigin,S="",T=h==="auto"&&e&&e!==1||h===!0;if(_&&(f!==wr||u!==wr)){var E=parseFloat(u)*Fs,A=Math.sin(E),P=Math.cos(E),b;E=parseFloat(f)*Fs,b=Math.cos(E),o=Rc(x,o,A*b*-_),a=Rc(x,a,-Math.sin(E)*-_),l=Rc(x,l,P*b*-_+_)}m!==so&&(S+="perspective("+m+Tr),(r||s)&&(S+="translate("+r+"%, "+s+"%) "),(T||o!==so||a!==so||l!==so)&&(S+=l!==so||T?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Tr),c!==wr&&(S+="rotate("+c+Tr),u!==wr&&(S+="rotateY("+u+Tr),f!==wr&&(S+="rotateX("+f+Tr),(d!==wr||p!==wr)&&(S+="skew("+d+", "+p+Tr),(v!==1||g!==1)&&(S+="scale("+v+", "+g+Tr),x.style[gt]=S||"translate(0, 0)"},uT=function(e,t){var i=t||this,r=i.xPercent,s=i.yPercent,o=i.x,a=i.y,l=i.rotation,c=i.skewX,u=i.skewY,f=i.scaleX,d=i.scaleY,p=i.target,v=i.xOrigin,g=i.yOrigin,m=i.xOffset,h=i.yOffset,x=i.forceCSS,_=parseFloat(o),S=parseFloat(a),T,E,A,P,b;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=Fs,c*=Fs,T=Math.cos(l)*f,E=Math.sin(l)*f,A=Math.sin(l-c)*-d,P=Math.cos(l-c)*d,c&&(u*=Fs,b=Math.tan(c-u),b=Math.sqrt(1+b*b),A*=b,P*=b,u&&(b=Math.tan(u),b=Math.sqrt(1+b*b),T*=b,E*=b)),T=bt(T),E=bt(E),A=bt(A),P=bt(P)):(T=f,P=d,E=A=0),(_&&!~(o+"").indexOf("px")||S&&!~(a+"").indexOf("px"))&&(_=ur(p,"x",o,"px"),S=ur(p,"y",a,"px")),(v||g||m||h)&&(_=bt(_+v-(v*T+g*A)+m),S=bt(S+g-(v*E+g*P)+h)),(r||s)&&(b=p.getBBox(),_=bt(_+r/100*b.width),S=bt(S+s/100*b.height)),b="matrix("+T+","+E+","+A+","+P+","+_+","+S+")",p.setAttribute("transform",b),x&&(p.style[gt]=b)},fT=function(e,t,i,r,s){var o=360,a=Ot(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?Pr:1),c=l-r,u=r+c+"deg",f,d;return a&&(f=s.split("_")[1],f==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),f==="cw"&&c<0?c=(c+o*Vh)%o-~~(c/o)*o:f==="ccw"&&c>0&&(c=(c-o*Vh)%o-~~(c/o)*o)),e._pt=d=new un(e._pt,t,i,r,c,Yw),d.e=u,d.u="deg",e._props.push(i),d},qh=function(e,t){for(var i in t)e[i]=t[i];return e},dT=function(e,t,i){var r=qh({},i._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=i.style,a,l,c,u,f,d,p,v;r.svg?(c=i.getAttribute("transform"),i.setAttribute("transform",""),o[gt]=t,a=Do(i,1),Kr(i,gt),i.setAttribute("transform",c)):(c=getComputedStyle(i)[gt],o[gt]=t,a=Do(i,1),o[gt]=c);for(l in Di)c=r[l],u=a[l],c!==u&&s.indexOf(l)<0&&(p=$t(c),v=$t(u),f=p!==v?ur(i,l,c,v):parseFloat(c),d=parseFloat(u),e._pt=new un(e._pt,a,l,f,d-f,Bu),e._pt.u=v||0,e._props.push(l));qh(a,r)};cn("padding,margin,Width,Radius",function(n,e){var t="Top",i="Right",r="Bottom",s="Left",o=(e<3?[t,i,r,s]:[t+s,t+i,r+i,r+s]).map(function(a){return e<2?n+a:"border"+a+n});al[e>1?"border"+n:n]=function(a,l,c,u,f){var d,p;if(arguments.length<4)return d=o.map(function(v){return Mi(a,v,c)}),p=d.join(" "),p.split(d[0]).length===5?d[0]:p;d=(u+"").split(" "),p={},o.forEach(function(v,g){return p[v]=d[g]=d[g]||d[(g-1)/2|0]}),a.init(l,p,f)}});var p_={name:"css",register:Vu,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,i,r,s){var o=this._props,a=e.style,l=i.vars.startAt,c,u,f,d,p,v,g,m,h,x,_,S,T,E,A,P;kf||Vu(),this.styles=this.styles||a_(e),P=this.styles.props,this.tween=i;for(g in t)if(g!=="autoRound"&&(u=t[g],!(xn[g]&&Kg(g,t,i,r,e,s)))){if(p=typeof u,v=al[g],p==="function"&&(u=u.call(i,r,e,s),p=typeof u),p==="string"&&~u.indexOf("random(")&&(u=Ro(u)),v)v(this,e,g,u,i)&&(A=1);else if(g.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(g)+"").trim(),u+="",ir.lastIndex=0,ir.test(c)||(m=$t(c),h=$t(u)),h?m!==h&&(c=ur(e,g,c,h)+h):m&&(u+=m),this.add(a,"setProperty",c,u,r,s,0,0,g),o.push(g),P.push(g,0,a[g]);else if(p!=="undefined"){if(l&&g in l?(c=typeof l[g]=="function"?l[g].call(i,r,e,s):l[g],Ot(c)&&~c.indexOf("random(")&&(c=Ro(c)),$t(c+"")||c==="auto"||(c+=Tn.units[g]||$t(Mi(e,g))||""),(c+"").charAt(1)==="="&&(c=Mi(e,g))):c=Mi(e,g),d=parseFloat(c),x=p==="string"&&u.charAt(1)==="="&&u.substr(0,2),x&&(u=u.substr(2)),f=parseFloat(u),g in ai&&(g==="autoAlpha"&&(d===1&&Mi(e,"visibility")==="hidden"&&f&&(d=0),P.push("visibility",0,a.visibility),Zi(this,a,"visibility",d?"inherit":"hidden",f?"inherit":"hidden",!f)),g!=="scale"&&g!=="transform"&&(g=ai[g],~g.indexOf(",")&&(g=g.split(",")[0]))),_=g in Di,_){if(this.styles.save(g),S||(T=e._gsap,T.renderTransform&&!t.parseTransform||Do(e,t.parseTransform),E=t.smoothOrigin!==!1&&T.smooth,S=this._pt=new un(this._pt,a,gt,0,1,T.renderTransform,T,0,-1),S.dep=1),g==="scale")this._pt=new un(this._pt,T,"scaleY",T.scaleY,(x?Ds(T.scaleY,x+f):f)-T.scaleY||0,Bu),this._pt.u=0,o.push("scaleY",g),g+="X";else if(g==="transformOrigin"){P.push(fn,0,a[fn]),u=aT(u),T.svg?Hu(e,u,0,E,0,this):(h=parseFloat(u.split(" ")[2])||0,h!==T.zOrigin&&Zi(this,T,"zOrigin",T.zOrigin,h),Zi(this,a,g,ll(c),ll(u)));continue}else if(g==="svgOrigin"){Hu(e,u,1,E,0,this);continue}else if(g in f_){fT(this,T,g,d,x?Ds(d,x+u):u);continue}else if(g==="smoothOrigin"){Zi(this,T,"smooth",T.smooth,u);continue}else if(g==="force3D"){T[g]=u;continue}else if(g==="transform"){dT(this,u,e);continue}}else g in a||(g=qs(g)||g);if(_||(f||f===0)&&(d||d===0)&&!qw.test(u)&&g in a)m=(c+"").substr((d+"").length),f||(f=0),h=$t(u)||(g in Tn.units?Tn.units[g]:m),m!==h&&(d=ur(e,g,c,h)),this._pt=new un(this._pt,_?T:a,g,d,(x?Ds(d,x+f):f)-d,!_&&(h==="px"||g==="zIndex")&&t.autoRound!==!1?Kw:Bu),this._pt.u=h||0,m!==h&&h!=="%"&&(this._pt.b=c,this._pt.r=jw);else if(g in a)oT.call(this,e,g,c,x?x+u:u);else if(g in e)this.add(e,g,c||e[g],x?x+u:u,r,s);else if(g!=="parseTransform"){Rf(g,u);continue}_||(g in a?P.push(g,0,a[g]):P.push(g,1,c||e[g])),o.push(g)}}A&&n_(this)},render:function(e,t){if(t.tween._time||!Bf())for(var i=t._pt;i;)i.r(e,i.d),i=i._next;else t.styles.revert()},get:Mi,aliases:ai,getSetter:function(e,t,i){var r=ai[t];return r&&r.indexOf(",")<0&&(t=r),t in Di&&t!==fn&&(e._gsap.x||Mi(e,"x"))?i&&zh===i?t==="scale"?eT:Qw:(zh=i||{})&&(t==="scale"?tT:nT):e.style&&!Tf(e.style[t])?Zw:~t.indexOf("-")?Jw:Nf(e,t)},core:{_removeProperty:Kr,_getMatrix:Vf}};pn.utils.checkPrefix=qs;pn.core.getStyleSaver=a_;(function(n,e,t,i){var r=cn(n+","+e+","+t,function(s){Di[s]=1});cn(e,function(s){Tn.units[s]="deg",f_[s]=1}),ai[r[13]]=n+","+e,cn(i,function(s){var o=s.split(":");ai[o[1]]=r[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");cn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(n){Tn.units[n]="px"});pn.registerPlugin(p_);var Ui=pn.registerPlugin(p_)||pn;Ui.core.Tween;const Yh=Ye(0),Gu={value:0};function hT(){Yh.value+=1,Ui.to(Gu,{value:Yh.value,duration:.9,ease:"power2.inOut",overwrite:!0})}const Xo=n=>(js("data-v-38ead0c6"),n=n(),Ks(),n),pT={class:"fixed top-0 left-0 w-full h-[15vh] flex justify-between items-center gap-4 z-[1000] header"},mT=Xo(()=>Z("span",{class:"max-[500px]:hidden"},"ZACK STOUT",-1)),gT=Xo(()=>Z("span",{class:"hidden max-[500px]:inline"},"ZS",-1)),_T=[mT,gT],vT={key:1,href:"#start",class:"flex justify-center items-center shrink-0 whitespace-nowrap cursor-pointer opacity-80 hover:opacity-90","aria-label":"Zack Stout, home"},xT=Xo(()=>Z("span",{class:"max-[500px]:hidden"},"ZACK STOUT",-1)),yT=Xo(()=>Z("span",{class:"hidden max-[500px]:inline"},"ZS",-1)),ST=[xT,yT],MT={class:"nav"},bT=["title","aria-label"],ET=Xo(()=>Z("span",{class:"text-lg leading-none"},"↻",-1)),wT={class:"max-[500px]:hidden"},TT=On({__name:"Header",props:{bgAction:{}},setup(n){const e=n,t=Ri(()=>e.bgAction==="reroll"?{label:"Reroll",title:"Reroll the scenery",onClick:hT}:{label:Gt.value.name,title:`Change background (current: ${Gt.value.name})`,onClick:JE});function i(){gm.emit("scrollTop",null)}const r=["blog","resume","projects","photos","/villages","/phyllotaxis"],s=Ye(!r.some(l=>window.location.href.includes(l))),o=Ye(window.location.href);window.addEventListener("hashchange",()=>{s.value=!r.some(l=>window.location.href.includes(l)),o.value=window.location.href});function a(l){return l==="home"?s.value?"opacity-90 underline underline-offset-4":"opacity-60":o.value.includes(l)?"opacity-90 underline underline-offset-4":"opacity-60"}return Ni(()=>{console.log(window.innerWidth)}),(l,c)=>(ke(),Ve("div",pT,[s.value?(ke(),Ve("div",{key:0,onClick:i,class:"flex justify-center items-center shrink-0 whitespace-nowrap cursor-pointer opacity-80 hover:opacity-90","aria-label":"Zack Stout, back to top"},_T)):(ke(),Ve("a",vT,ST)),Z("div",MT,[Z("a",{href:"#start",class:Mn(["cursor-pointer hover:opacity-90",a("home")])},"Home ",2),Z("a",{href:"#/blog",class:Mn(["cursor-pointer hover:opacity-90",a("blog")])},"Writing ",2),Z("a",{href:"#/projects",class:Mn(["cursor-pointer hover:opacity-90",a("projects")])},"Projects",2),Z("a",{href:"#/resume",class:Mn(["cursor-pointer hover:opacity-90",a("resume")])},"About",2),l.bgAction?(ke(),Ve("button",{key:0,class:"inline-flex items-center gap-1.5 uppercase opacity-60 hover:opacity-90 border border-current rounded-md px-2 py-1",title:t.value.title,"aria-label":t.value.title,onClick:c[0]||(c[0]=(...u)=>t.value.onClick&&t.value.onClick(...u))},[ET,Z("span",wT,Ze(t.value.label),1)],8,bT)):In("",!0)])]))}}),mr=(n,e)=>{const t=n.__vccOpts||n;for(const[i,r]of e)t[i]=r;return t},AT=mr(TT,[["__scopeId","data-v-38ead0c6"]]);var CT=`varying vec2 vUv;

void main()
{
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    vUv = uv;
}`,RT=`varying vec2 vUv;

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

}`;function Hf(n){for(;n.children.length>0;)Hf(n.children[0]),n.remove(n.children[0]);n.geometry&&n.geometry.dispose(),n.material&&(Object.keys(n.material).forEach(e=>{n.material[e]&&n.material[e]!==null&&typeof n.material[e].dispose=="function"&&n.material[e].dispose()}),n.material.dispose())}const cl={x:.5,y:.55},Qt={end:0,burst:0,seed:0,pulse:0,hover:0},ul=Ye(!1),m_=()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches;let Wu=null,fl=null,uo=!1;function PT(n){Qt.end=n;const e=n>.95;if(e!==ul.value){if(!e){g_(),Qt.end=n;return}ul.value=!0,m_()||(Wu=Ui.fromTo(Qt,{pulse:0},{pulse:.6,duration:1.4,ease:"sine.inOut",yoyo:!0,repeat:-1}))}}function Ta(n){Ui.to(Qt,{hover:n?1:0,duration:.3,overwrite:"auto"})}function jh(){if(!uo){if(uo=!0,m_()){fl=Ui.fromTo(Qt,{hover:2},{hover:0,duration:1.2,ease:"power2.out",onComplete:()=>void(uo=!1)});return}Qt.seed+=1,fl=Ui.fromTo(Qt,{burst:0},{burst:1,duration:2.2,ease:"none",onComplete:()=>{Qt.burst=0,uo=!1}})}}function g_(){fl?.kill(),fl=null,uo=!1,Wu?.kill(),Wu=null,Ui.killTweensOf(Qt),Object.assign(Qt,{end:0,burst:0,seed:0,pulse:0,hover:0}),ul.value=!1}const LT=On({__name:"Background",props:{progress:{}},setup(n){let e=null;const t=Ye(null);let i;const r=n,s=new Xe("rgb(10, 10, 10)");let o=null;function a(u){if(t.value!=null){u||(i=document.createElement("canvas"),t.value?.appendChild(i)),i.width=window.innerWidth*window.devicePixelRatio,i.height=window.innerHeight*window.devicePixelRatio,i.style.width=`${window.innerWidth}px`,i.style.height=`${window.innerHeight}px`,e=new Ef;let f=window.innerWidth/window.innerHeight;e.background=s;const d=window.innerWidth<500?1.8:2.4,p=new es(d*f,d,1,1),v=new Yn({vertexShader:CT,fragmentShader:RT,uniforms:{uTime:new Mt(0),uAspect:new Mt(f),uProgress:new Mt(r.progress),uIsMobile:new Mt(window.innerWidth<500?1:0),uSeed:new Mt(Gu.value),uEnd:new Mt(0),uBurst:new Mt(0),uBurstSeed:new Mt(0),uGlow:new Mt(0),uFireworkCenter:new Mt(new nt(cl.x,cl.y))},transparent:!1}),g=new Dn(p,v);g.rotation.x=-Math.PI/2,e.add(g);const m={width:window.innerWidth,height:window.innerHeight},h=new yn(75,m.width/m.height,.1,100);h.position.set(0,1,0),h.lookAt(0,0,0),e.add(h);const x=new bf({canvas:i});x.setSize(m.width,m.height),x.setPixelRatio(Math.min(window.devicePixelRatio,2));const _=()=>{v.uniforms.uProgress.value=r.progress,v.uniforms.uSeed.value=Gu.value,v.uniforms.uEnd.value=Qt.end,v.uniforms.uBurst.value=Qt.burst,v.uniforms.uBurstSeed.value=Qt.seed,v.uniforms.uGlow.value=Math.max(Qt.pulse,Qt.hover),x.render(e,h),o=window.requestAnimationFrame(_)};_()}}const l=Ri(()=>({position:"absolute",right:0,top:0,width:"100%",height:"100%",zIndex:1,overflowX:"hidden"}));function c(){a(!0),console.log("call updateBG")}return Ni(()=>{a(),window.addEventListener("resize",c)}),Jr(()=>{window.removeEventListener("resize",c),o&&window.cancelAnimationFrame(o),Hf(e)}),(u,f)=>(ke(),Ve("div",{ref_key:"bg",ref:t,style:Oo(l.value)},[qp(u.$slots,"default")],4))}}),Gf=[{id:"start",label:"Start"},{id:"stars",label:"Stars"},{id:"mountains",label:"Mountains"},{id:"forests",label:"Forests"},{id:"villages",label:"Villages"},{id:"tidepools",label:"Tide pools"},{id:"depths",label:"Depths"}],dl=["zackstout","gmail.com"].join("@"),Xu=`mailto:${dl}`,$u="https://www.linkedin.com/in/zack-stout-01/",IT="https://www.github.com/zackstout";/*!
 * ScrollToPlugin 3.12.5
 * https://gsap.com
 *
 * @license Copyright 2008-2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for
 * Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
 */let en,__,Ci,li,rr,v_,x_,Aa,y_=()=>typeof window<"u",S_=()=>en||y_()&&(en=window.gsap)&&en.registerPlugin&&en,M_=n=>typeof n=="string",Kh=n=>typeof n=="function",Uo=(n,e)=>{let t=e==="x"?"Width":"Height",i="scroll"+t,r="client"+t;return n===Ci||n===li||n===rr?Math.max(li[i],rr[i])-(Ci["inner"+t]||li[r]||rr[r]):n[i]-n["offset"+t]},Fo=(n,e)=>{let t="scroll"+(e==="x"?"Left":"Top");return n===Ci&&(n.pageXOffset!=null?t="page"+e.toUpperCase()+"Offset":n=li[t]!=null?li:rr),()=>n[t]},DT=(n,e,t,i)=>{if(Kh(n)&&(n=n(e,t,i)),typeof n!="object")return M_(n)&&n!=="max"&&n.charAt(1)!=="="?{x:n,y:n}:{y:n};if(n.nodeType)return{y:n,x:n};{let r={},s;for(s in n)r[s]=s!=="onAutoKill"&&Kh(n[s])?n[s](e,t,i):n[s];return r}},b_=(n,e)=>{if(n=v_(n)[0],!n||!n.getBoundingClientRect)return console.warn("scrollTo target doesn't exist. Using 0")||{x:0,y:0};let t=n.getBoundingClientRect(),i=!e||e===Ci||e===rr,r=i?{top:li.clientTop-(Ci.pageYOffset||li.scrollTop||rr.scrollTop||0),left:li.clientLeft-(Ci.pageXOffset||li.scrollLeft||rr.scrollLeft||0)}:e.getBoundingClientRect(),s={x:t.left-r.left,y:t.top-r.top};return!i&&e&&(s.x+=Fo(e,"x")(),s.y+=Fo(e,"y")()),s},Zh=(n,e,t,i,r)=>!isNaN(n)&&typeof n!="object"?parseFloat(n)-r:M_(n)&&n.charAt(1)==="="?parseFloat(n.substr(2))*(n.charAt(0)==="-"?-1:1)+i-r:n==="max"?Uo(e,t)-r:Math.min(Uo(e,t),b_(n,e)[t]-r),Jh=()=>{en=S_(),y_()&&en&&typeof document<"u"&&document.body&&(Ci=window,rr=document.body,li=document.documentElement,v_=en.utils.toArray,en.config({autoKillThreshold:7}),x_=en.config(),__=1)};const $o={version:"3.12.5",name:"scrollTo",rawVars:1,register(n){en=n,Jh()},init(n,e,t,i,r){__||Jh();let s=this,o=en.getProperty(n,"scrollSnapType");s.isWin=n===Ci,s.target=n,s.tween=t,e=DT(e,i,n,r),s.vars=e,s.autoKill=!!e.autoKill,s.getX=Fo(n,"x"),s.getY=Fo(n,"y"),s.x=s.xPrev=s.getX(),s.y=s.yPrev=s.getY(),Aa||(Aa=en.core.globals().ScrollTrigger),en.getProperty(n,"scrollBehavior")==="smooth"&&en.set(n,{scrollBehavior:"auto"}),o&&o!=="none"&&(s.snap=1,s.snapInline=n.style.scrollSnapType,n.style.scrollSnapType="none"),e.x!=null?(s.add(s,"x",s.x,Zh(e.x,n,"x",s.x,e.offsetX||0),i,r),s._props.push("scrollTo_x")):s.skipX=1,e.y!=null?(s.add(s,"y",s.y,Zh(e.y,n,"y",s.y,e.offsetY||0),i,r),s._props.push("scrollTo_y")):s.skipY=1},render(n,e){let t=e._pt,{target:i,tween:r,autoKill:s,xPrev:o,yPrev:a,isWin:l,snap:c,snapInline:u}=e,f,d,p,v,g;for(;t;)t.r(n,t.d),t=t._next;f=l||!e.skipX?e.getX():o,d=l||!e.skipY?e.getY():a,p=d-a,v=f-o,g=x_.autoKillThreshold,e.x<0&&(e.x=0),e.y<0&&(e.y=0),s&&(!e.skipX&&(v>g||v<-g)&&f<Uo(i,"x")&&(e.skipX=1),!e.skipY&&(p>g||p<-g)&&d<Uo(i,"y")&&(e.skipY=1),e.skipX&&e.skipY&&(r.kill(),e.vars.onAutoKill&&e.vars.onAutoKill.apply(r,e.vars.onAutoKillParams||[]))),l?Ci.scrollTo(e.skipX?f:e.x,e.skipY?d:e.y):(e.skipY||(i.scrollTop=e.y),e.skipX||(i.scrollLeft=e.x)),c&&(n===1||n===0)&&(d=i.scrollTop,f=i.scrollLeft,u?i.style.scrollSnapType=u:i.style.removeProperty("scroll-snap-type"),i.scrollTop=d+1,i.scrollLeft=f+1,i.scrollTop=d,i.scrollLeft=f),e.xPrev=e.x,e.yPrev=e.y,Aa&&Aa.update()},kill(n){let e=n==="scrollTo",t=this._props.indexOf(n);return(e||n==="scrollTo_x")&&(this.skipX=1),(e||n==="scrollTo_y")&&(this.skipY=1),t>-1&&this._props.splice(t,1),!this._props.length}};$o.max=Uo;$o.getOffset=b_;$o.buildGetter=Fo;S_()&&en.registerPlugin($o);const jn=n=>(js("data-v-2eeef33e"),n=n(),Ks(),n),UT={class:"fixed left-0 top-0 h-full z-20 sidebar flex items-center justify-center pointer-events-none","aria-label":"Sections"},FT={class:"relative flex flex-col items-center space-y-3 pointer-events-auto"},NT=jn(()=>Z("div",{class:"absolute top-3 bottom-3 left-1/2 -translate-x-1/2 w-px bg-white/25"},null,-1)),OT=["title","aria-label","aria-current","onClick"],kT={id:"start",class:"section"},BT={class:"text-5xl max-[500px]:text-4xl font-bold uppercase"},zT=jn(()=>Z("p",{class:"text-2xl opacity-90 leading-tight"},"Creative front-end developer",-1)),VT=jn(()=>Z("p",{class:"text-lg opacity-90 leading-snug"}," 8 years building digital signage software at Screenfeed, most recently as a senior developer. Looking for my next role. ",-1)),HT={class:"headline-links flex flex-wrap gap-x-5 gap-y-1"},GT=["href"],WT=jn(()=>Z("a",{href:"#/projects"},"See my work →",-1)),XT=["href"],$T={class:"section-body"},qT=jn(()=>Z("p",null," I like work where careful logic meets visual craft: interfaces that are clear to use, and animation and graphics that make them feel alive. ",-1)),YT=Tl('<div id="stars" class="section" data-v-2eeef33e><p class="text-5xl max-[500px]:text-4xl font-bold uppercase" data-v-2eeef33e>the stars</p><p class="text-2xl font-normal" data-v-2eeef33e>Beginnings</p><div class="section-body" data-v-2eeef33e><p data-v-2eeef33e> ✨ I studied mathematics and philosophy, and for me both began with the night sky. It invites wonder, but it also invites analysis: we can chart orbits, gorgeous conic sections, with precision. </p><p data-v-2eeef33e> The first time I wrote code that sent a circle along a perfect parabola, I was hooked. That math still drives my animation work, like <a class="p-link" href="#/blog" data-v-2eeef33e>drawing the phases of the moon →</a></p></div></div><div id="mountains" class="section" data-v-2eeef33e><p class="text-5xl max-[500px]:text-4xl font-bold uppercase" data-v-2eeef33e>Mountains</p><p class="text-2xl" data-v-2eeef33e>A rocky ascent</p><div class="section-body" data-v-2eeef33e><p data-v-2eeef33e> ⛰️ Learning to code was a climb: a bootcamp, then teaching at one, then eight years on the job at Screenfeed. Every new vista opens paths you couldn&#39;t see from below. </p><p data-v-2eeef33e> I&#39;m still climbing. Lately that means WebGL shaders (like this site&#39;s backgrounds) and <a class="p-link" href="https://github.com/zackstout/advent-of-code-2026" target="_blank" rel="noopener" data-v-2eeef33e>Advent of Code every December →</a></p></div></div>',2),jT={id:"forests",class:"section"},KT=jn(()=>Z("p",{class:"text-5xl max-[500px]:text-4xl font-bold uppercase"},"Forests",-1)),ZT=jn(()=>Z("p",{class:"text-2xl"},"Growth, and finding patterns",-1)),JT={class:"section-body"},QT=jn(()=>Z("p",null," 🌳 A forest is a system: every part is connected, and growth in one place changes what's around it. ",-1)),eA={key:0,class:"todo"},tA=Tl('<div id="villages" class="section relative" data-v-2eeef33e><p class="text-5xl max-[500px]:text-4xl font-bold uppercase" data-v-2eeef33e>Villages</p><p class="text-2xl" data-v-2eeef33e>The need for community</p><div class="section-body" data-v-2eeef33e><p data-v-2eeef33e> 🏛️ No one accomplishes anything alone. I am so grateful for my fiancé Malika, our dog Apollo, our friends and family. </p><p data-v-2eeef33e> At work, my best results have come from working closely with others: shaping data structures with back-end developers, turning designs into working products, and, as a bootcamp TA, helping new developers get unstuck. </p></div></div><div id="tidepools" class="section" data-v-2eeef33e><p class="text-5xl max-[500px]:text-4xl font-bold uppercase" data-v-2eeef33e>Tide Pools</p><p class="text-2xl" data-v-2eeef33e>Microcosms, tiny worlds</p><div class="section-body" data-v-2eeef33e><p data-v-2eeef33e> 🔍 I love getting lost in small worlds until I understand them well enough to build something: <a class="p-link" href="https://github.com/zackstout/Music-Theory-Guitar" data-v-2eeef33e>music theory</a>, <a class="p-link" href="https://github.com/zackstout/bard" data-v-2eeef33e>Shakespeare</a>, <a class="p-link" href="https://github.com/zackstout/learn-flags" data-v-2eeef33e>flags of the world</a>, <a class="p-link" href="https://github.com/zackstout/three-shaders" data-v-2eeef33e>shaders</a>, <a class="p-link" href="https://github.com/zackstout/aoc-2023" data-v-2eeef33e>algorithm puzzles</a>. Also Greek tragedy, checkmating patterns, tilings of the plane, seabirds, gardening and <i data-v-2eeef33e>Sonnets to Orpheus</i>. </p></div></div>',2),nA={id:"depths",class:"section mb-64"},iA=jn(()=>Z("p",{class:"text-5xl max-[500px]:text-4xl font-bold uppercase"},"The Depths",-1)),rA=jn(()=>Z("p",{class:"text-2xl"},"Diving below",-1)),sA={class:"section-body"},oA=jn(()=>Z("p",null," 🤿 One of my greatest joys has been learning to scuba dive. Underwater, I have learned to truly relax and perceive my surroundings. ",-1)),aA=["href"],lA=["href"],cA=On({__name:"Journey",setup(n){Ui.registerPlugin($o);const e=Ye(null),t=Ye(null),i=Ye(0);function r(h){const x=e.value?.getBoundingClientRect().height;i.value=h.target?.scrollTop/x,d(),s()}function s(){const h=t.value,x=document.getElementById(u[u.length-1].id);if(!h||!x)return;const S=x.getBoundingClientRect().top-h.getBoundingClientRect().top+h.scrollTop-h.clientHeight/2,T=h.scrollHeight-h.clientHeight,E=(h.scrollTop-S)/Math.max(T-S,1);PT(Math.min(Math.max(E,0),1))}function o(h){t.value?.scrollBy({top:h.deltaY})}const a={left:`${cl.x*100}%`,top:`${(1-cl.y)*100}%`},l=!1,c="Zack Stout".toUpperCase().split(""),u=Gf,f=Ye(u[0].id);function d(){const h=t.value;if(!h)return;const x=h.getBoundingClientRect().top+h.clientHeight/2;let _=u[0].id;for(const{id:S}of u){const T=document.getElementById(S);T&&T.getBoundingClientRect().top<=x&&(_=S)}f.value=_}function p(h){return Ui.to(t.value,{scrollTo:`#${h}`,overwrite:!0})}let v=null;function g(h){const _=(v??u.findIndex(S=>S.id===f.value))+h;_<0||_>=u.length||(v=_,p(u[_].id).eventCallback("onComplete",()=>{v=null}))}function m(h){if(h.altKey||h.ctrlKey||h.metaKey||h.shiftKey)return;const x={ArrowDown:1,PageDown:1,ArrowUp:-1,PageUp:-1}[h.key];x&&(h.preventDefault(),g(x))}return Ni(()=>{d(),s(),gm.on("scrollTop",()=>{p("start")}),window.addEventListener("keydown",m)}),Jr(()=>{window.removeEventListener("keydown",m),g_()}),(h,x)=>(ke(),Ve(yt,null,[Nt(LT,{progress:i.value},null,8,["progress"]),Z("nav",UT,[Z("div",FT,[NT,(ke(!0),Ve(yt,null,ri(Ke(u),_=>(ke(),Ve("button",{key:_.id,class:"dot-button group",title:_.label,"aria-label":_.label,"aria-current":_.id===f.value?"true":void 0,onClick:S=>p(_.id)},[Z("span",{class:Mn(["dot",{"dot-active":_.id===f.value}])},null,2)],8,OT))),128))])]),Ke(ul)?(ke(),Ve("button",{key:0,class:"firework-button",style:a,"aria-label":"Set off a firework",onClick:x[0]||(x[0]=(..._)=>Ke(jh)&&Ke(jh)(..._)),onMouseenter:x[1]||(x[1]=_=>Ke(Ta)(!0)),onMouseleave:x[2]||(x[2]=_=>Ke(Ta)(!1)),onFocus:x[3]||(x[3]=_=>Ke(Ta)(!0)),onBlur:x[4]||(x[4]=_=>Ke(Ta)(!1)),onWheelPassive:o},null,32)):In("",!0),Z("div",{class:"w-full overflow-scroll absolute inset-0 z-10 fade-under-header",ref_key:"scrollWrapper",ref:t,onScroll:r},[Z("div",{class:"flex relative items-start justify-start flex-col w-1/2 content-container pb-[50vh]",ref_key:"mainContent",ref:e},[Z("div",kT,[Z("p",BT,Ze(Ke(c).join("")),1),zT,VT,Z("div",HT,[Z("a",{href:Ke(Xu)},Ze(Ke(dl)),9,GT),WT,Z("a",{href:Ke($u),target:"_blank",rel:"noopener"},"LinkedIn",8,XT)]),Z("div",$T,[qT,Z("button",{class:"start-button",onClick:x[5]||(x[5]=_=>p("stars"))}," Start the journey ↓ ")])]),YT,Z("div",jT,[KT,ZT,Z("div",JT,[QT,Z("p",null,[xt(" Good front-end code works the same way. At Screenfeed I built the nested widgets in our signage editor: groups inside groups, each passing data and layout down to what's inside it. "),Ke(l)?(ke(),Ve("span",eA,"[TODO: one sentence on what made nested widgets hard and how you solved it.]")):In("",!0)])])]),tA,Z("div",nA,[iA,rA,Z("div",sA,[oA,Z("p",null,[xt(" I'm looking for my next role in front-end or creative web development. If that sounds like a fit, let's talk: "),Z("a",{class:"p-link",href:Ke(Xu)},Ze(Ke(dl)),9,aA),xt(" · "),Z("a",{class:"p-link",href:Ke($u),target:"_blank",rel:"noopener"},"LinkedIn",8,lA)])])]),Z("div",{class:"absolute bottom-16 rounded-md border border-white px-3 py-1 opacity-80 hover:opacity-100 cursor-pointer",onClick:x[6]||(x[6]=_=>p("start"))}," Return to Top ")],512)],544)],64))}}),Pc=mr(cA,[["__scopeId","data-v-2eeef33e"]]),uA=""+new URL("1-dB0US39I.jpg",import.meta.url).href,fA=""+new URL("5-DtGb-zdx.jpeg",import.meta.url).href,dA=""+new URL("6-D9m-ARYI.jpeg",import.meta.url).href;var Qh=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function hA(n){return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n}var E_={exports:{}};(function(n){var e=typeof window<"u"?window:typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope?self:{};/**
 * Prism: Lightweight, robust, elegant syntax highlighting
 *
 * @license MIT <https://opensource.org/licenses/MIT>
 * @author Lea Verou <https://lea.verou.me>
 * @namespace
 * @public
 */var t=function(i){var r=/(?:^|\s)lang(?:uage)?-([\w-]+)(?=\s|$)/i,s=0,o={},a={manual:i.Prism&&i.Prism.manual,disableWorkerMessageHandler:i.Prism&&i.Prism.disableWorkerMessageHandler,util:{encode:function x(_){return _ instanceof l?new l(_.type,x(_.content),_.alias):Array.isArray(_)?_.map(x):_.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/\u00a0/g," ")},type:function(x){return Object.prototype.toString.call(x).slice(8,-1)},objId:function(x){return x.__id||Object.defineProperty(x,"__id",{value:++s}),x.__id},clone:function x(_,S){S=S||{};var T,E;switch(a.util.type(_)){case"Object":if(E=a.util.objId(_),S[E])return S[E];T={},S[E]=T;for(var A in _)_.hasOwnProperty(A)&&(T[A]=x(_[A],S));return T;case"Array":return E=a.util.objId(_),S[E]?S[E]:(T=[],S[E]=T,_.forEach(function(P,b){T[b]=x(P,S)}),T);default:return _}},getLanguage:function(x){for(;x;){var _=r.exec(x.className);if(_)return _[1].toLowerCase();x=x.parentElement}return"none"},setLanguage:function(x,_){x.className=x.className.replace(RegExp(r,"gi"),""),x.classList.add("language-"+_)},currentScript:function(){if(typeof document>"u")return null;if(document.currentScript&&document.currentScript.tagName==="SCRIPT")return document.currentScript;try{throw new Error}catch(T){var x=(/at [^(\r\n]*\((.*):[^:]+:[^:]+\)$/i.exec(T.stack)||[])[1];if(x){var _=document.getElementsByTagName("script");for(var S in _)if(_[S].src==x)return _[S]}return null}},isActive:function(x,_,S){for(var T="no-"+_;x;){var E=x.classList;if(E.contains(_))return!0;if(E.contains(T))return!1;x=x.parentElement}return!!S}},languages:{plain:o,plaintext:o,text:o,txt:o,extend:function(x,_){var S=a.util.clone(a.languages[x]);for(var T in _)S[T]=_[T];return S},insertBefore:function(x,_,S,T){T=T||a.languages;var E=T[x],A={};for(var P in E)if(E.hasOwnProperty(P)){if(P==_)for(var b in S)S.hasOwnProperty(b)&&(A[b]=S[b]);S.hasOwnProperty(P)||(A[P]=E[P])}var w=T[x];return T[x]=A,a.languages.DFS(a.languages,function(I,Y){Y===w&&I!=x&&(this[I]=A)}),A},DFS:function x(_,S,T,E){E=E||{};var A=a.util.objId;for(var P in _)if(_.hasOwnProperty(P)){S.call(_,P,_[P],T||P);var b=_[P],w=a.util.type(b);w==="Object"&&!E[A(b)]?(E[A(b)]=!0,x(b,S,null,E)):w==="Array"&&!E[A(b)]&&(E[A(b)]=!0,x(b,S,P,E))}}},plugins:{},highlightAll:function(x,_){a.highlightAllUnder(document,x,_)},highlightAllUnder:function(x,_,S){var T={callback:S,container:x,selector:'code[class*="language-"], [class*="language-"] code, code[class*="lang-"], [class*="lang-"] code'};a.hooks.run("before-highlightall",T),T.elements=Array.prototype.slice.apply(T.container.querySelectorAll(T.selector)),a.hooks.run("before-all-elements-highlight",T);for(var E=0,A;A=T.elements[E++];)a.highlightElement(A,_===!0,T.callback)},highlightElement:function(x,_,S){var T=a.util.getLanguage(x),E=a.languages[T];a.util.setLanguage(x,T);var A=x.parentElement;A&&A.nodeName.toLowerCase()==="pre"&&a.util.setLanguage(A,T);var P=x.textContent,b={element:x,language:T,grammar:E,code:P};function w(Y){b.highlightedCode=Y,a.hooks.run("before-insert",b),b.element.innerHTML=b.highlightedCode,a.hooks.run("after-highlight",b),a.hooks.run("complete",b),S&&S.call(b.element)}if(a.hooks.run("before-sanity-check",b),A=b.element.parentElement,A&&A.nodeName.toLowerCase()==="pre"&&!A.hasAttribute("tabindex")&&A.setAttribute("tabindex","0"),!b.code){a.hooks.run("complete",b),S&&S.call(b.element);return}if(a.hooks.run("before-highlight",b),!b.grammar){w(a.util.encode(b.code));return}if(_&&i.Worker){var I=new Worker(a.filename);I.onmessage=function(Y){w(Y.data)},I.postMessage(JSON.stringify({language:b.language,code:b.code,immediateClose:!0}))}else w(a.highlight(b.code,b.grammar,b.language))},highlight:function(x,_,S){var T={code:x,grammar:_,language:S};if(a.hooks.run("before-tokenize",T),!T.grammar)throw new Error('The language "'+T.language+'" has no grammar.');return T.tokens=a.tokenize(T.code,T.grammar),a.hooks.run("after-tokenize",T),l.stringify(a.util.encode(T.tokens),T.language)},tokenize:function(x,_){var S=_.rest;if(S){for(var T in S)_[T]=S[T];delete _.rest}var E=new f;return d(E,E.head,x),u(x,E,_,E.head,0),v(E)},hooks:{all:{},add:function(x,_){var S=a.hooks.all;S[x]=S[x]||[],S[x].push(_)},run:function(x,_){var S=a.hooks.all[x];if(!(!S||!S.length))for(var T=0,E;E=S[T++];)E(_)}},Token:l};i.Prism=a;function l(x,_,S,T){this.type=x,this.content=_,this.alias=S,this.length=(T||"").length|0}l.stringify=function x(_,S){if(typeof _=="string")return _;if(Array.isArray(_)){var T="";return _.forEach(function(w){T+=x(w,S)}),T}var E={type:_.type,content:x(_.content,S),tag:"span",classes:["token",_.type],attributes:{},language:S},A=_.alias;A&&(Array.isArray(A)?Array.prototype.push.apply(E.classes,A):E.classes.push(A)),a.hooks.run("wrap",E);var P="";for(var b in E.attributes)P+=" "+b+'="'+(E.attributes[b]||"").replace(/"/g,"&quot;")+'"';return"<"+E.tag+' class="'+E.classes.join(" ")+'"'+P+">"+E.content+"</"+E.tag+">"};function c(x,_,S,T){x.lastIndex=_;var E=x.exec(S);if(E&&T&&E[1]){var A=E[1].length;E.index+=A,E[0]=E[0].slice(A)}return E}function u(x,_,S,T,E,A){for(var P in S)if(!(!S.hasOwnProperty(P)||!S[P])){var b=S[P];b=Array.isArray(b)?b:[b];for(var w=0;w<b.length;++w){if(A&&A.cause==P+","+w)return;var I=b[w],Y=I.inside,V=!!I.lookbehind,K=!!I.greedy,ie=I.alias;if(K&&!I.pattern.global){var $=I.pattern.toString().match(/[imsuy]*$/)[0];I.pattern=RegExp(I.pattern.source,$+"g")}for(var te=I.pattern||I,B=T.next,fe=E;B!==_.tail&&!(A&&fe>=A.reach);fe+=B.value.length,B=B.next){var pe=B.value;if(_.length>x.length)return;if(!(pe instanceof l)){var ge=1,Se;if(K){if(Se=c(te,fe,x,V),!Se||Se.index>=x.length)break;var _e=Se.index,Ge=Se.index+Se[0].length,J=fe;for(J+=B.value.length;_e>=J;)B=B.next,J+=B.value.length;if(J-=B.value.length,fe=J,B.value instanceof l)continue;for(var ue=B;ue!==_.tail&&(J<Ge||typeof ue.value=="string");ue=ue.next)ge++,J+=ue.value.length;ge--,pe=x.slice(fe,J),Se.index-=fe}else if(Se=c(te,0,pe,V),!Se)continue;var _e=Se.index,ve=Se[0],Le=pe.slice(0,_e),Re=pe.slice(_e+ve.length),Ie=fe+pe.length;A&&Ie>A.reach&&(A.reach=Ie);var We=B.prev;Le&&(We=d(_,We,Le),fe+=Le.length),p(_,We,ge);var U=new l(P,Y?a.tokenize(ve,Y):ve,ie,ve);if(B=d(_,We,U),Re&&d(_,B,Re),ge>1){var L={cause:P+","+w,reach:Ie};u(x,_,S,B.prev,fe,L),A&&L.reach>A.reach&&(A.reach=L.reach)}}}}}}function f(){var x={value:null,prev:null,next:null},_={value:null,prev:x,next:null};x.next=_,this.head=x,this.tail=_,this.length=0}function d(x,_,S){var T=_.next,E={value:S,prev:_,next:T};return _.next=E,T.prev=E,x.length++,E}function p(x,_,S){for(var T=_.next,E=0;E<S&&T!==x.tail;E++)T=T.next;_.next=T,T.prev=_,x.length-=E}function v(x){for(var _=[],S=x.head.next;S!==x.tail;)_.push(S.value),S=S.next;return _}if(!i.document)return i.addEventListener&&(a.disableWorkerMessageHandler||i.addEventListener("message",function(x){var _=JSON.parse(x.data),S=_.language,T=_.code,E=_.immediateClose;i.postMessage(a.highlight(T,a.languages[S],S)),E&&i.close()},!1)),a;var g=a.util.currentScript();g&&(a.filename=g.src,g.hasAttribute("data-manual")&&(a.manual=!0));function m(){a.manual||a.highlightAll()}if(!a.manual){var h=document.readyState;h==="loading"||h==="interactive"&&g&&g.defer?document.addEventListener("DOMContentLoaded",m):window.requestAnimationFrame?window.requestAnimationFrame(m):window.setTimeout(m,16)}return a}(e);n.exports&&(n.exports=t),typeof Qh<"u"&&(Qh.Prism=t),t.languages.markup={comment:{pattern:/<!--(?:(?!<!--)[\s\S])*?-->/,greedy:!0},prolog:{pattern:/<\?[\s\S]+?\?>/,greedy:!0},doctype:{pattern:/<!DOCTYPE(?:[^>"'[\]]|"[^"]*"|'[^']*')+(?:\[(?:[^<"'\]]|"[^"]*"|'[^']*'|<(?!!--)|<!--(?:[^-]|-(?!->))*-->)*\]\s*)?>/i,greedy:!0,inside:{"internal-subset":{pattern:/(^[^\[]*\[)[\s\S]+(?=\]>$)/,lookbehind:!0,greedy:!0,inside:null},string:{pattern:/"[^"]*"|'[^']*'/,greedy:!0},punctuation:/^<!|>$|[[\]]/,"doctype-tag":/^DOCTYPE/i,name:/[^\s<>'"]+/}},cdata:{pattern:/<!\[CDATA\[[\s\S]*?\]\]>/i,greedy:!0},tag:{pattern:/<\/?(?!\d)[^\s>\/=$<%]+(?:\s(?:\s*[^\s>\/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s'">=]+(?=[\s>]))|(?=[\s/>])))+)?\s*\/?>/,greedy:!0,inside:{tag:{pattern:/^<\/?[^\s>\/]+/,inside:{punctuation:/^<\/?/,namespace:/^[^\s>\/:]+:/}},"special-attr":[],"attr-value":{pattern:/=\s*(?:"[^"]*"|'[^']*'|[^\s'">=]+)/,inside:{punctuation:[{pattern:/^=/,alias:"attr-equals"},{pattern:/^(\s*)["']|["']$/,lookbehind:!0}]}},punctuation:/\/?>/,"attr-name":{pattern:/[^\s>\/]+/,inside:{namespace:/^[^\s>\/:]+:/}}}},entity:[{pattern:/&[\da-z]{1,8};/i,alias:"named-entity"},/&#x?[\da-f]{1,8};/i]},t.languages.markup.tag.inside["attr-value"].inside.entity=t.languages.markup.entity,t.languages.markup.doctype.inside["internal-subset"].inside=t.languages.markup,t.hooks.add("wrap",function(i){i.type==="entity"&&(i.attributes.title=i.content.replace(/&amp;/,"&"))}),Object.defineProperty(t.languages.markup.tag,"addInlined",{value:function(r,s){var o={};o["language-"+s]={pattern:/(^<!\[CDATA\[)[\s\S]+?(?=\]\]>$)/i,lookbehind:!0,inside:t.languages[s]},o.cdata=/^<!\[CDATA\[|\]\]>$/i;var a={"included-cdata":{pattern:/<!\[CDATA\[[\s\S]*?\]\]>/i,inside:o}};a["language-"+s]={pattern:/[\s\S]+/,inside:t.languages[s]};var l={};l[r]={pattern:RegExp(/(<__[^>]*>)(?:<!\[CDATA\[(?:[^\]]|\](?!\]>))*\]\]>|(?!<!\[CDATA\[)[\s\S])*?(?=<\/__>)/.source.replace(/__/g,function(){return r}),"i"),lookbehind:!0,greedy:!0,inside:a},t.languages.insertBefore("markup","cdata",l)}}),Object.defineProperty(t.languages.markup.tag,"addAttribute",{value:function(i,r){t.languages.markup.tag.inside["special-attr"].push({pattern:RegExp(/(^|["'\s])/.source+"(?:"+i+")"+/\s*=\s*(?:"[^"]*"|'[^']*'|[^\s'">=]+(?=[\s>]))/.source,"i"),lookbehind:!0,inside:{"attr-name":/^[^\s=]+/,"attr-value":{pattern:/=[\s\S]+/,inside:{value:{pattern:/(^=\s*(["']|(?!["'])))\S[\s\S]*(?=\2$)/,lookbehind:!0,alias:[r,"language-"+r],inside:t.languages[r]},punctuation:[{pattern:/^=/,alias:"attr-equals"},/"|'/]}}}})}}),t.languages.html=t.languages.markup,t.languages.mathml=t.languages.markup,t.languages.svg=t.languages.markup,t.languages.xml=t.languages.extend("markup",{}),t.languages.ssml=t.languages.xml,t.languages.atom=t.languages.xml,t.languages.rss=t.languages.xml,function(i){var r=/(?:"(?:\\(?:\r\n|[\s\S])|[^"\\\r\n])*"|'(?:\\(?:\r\n|[\s\S])|[^'\\\r\n])*')/;i.languages.css={comment:/\/\*[\s\S]*?\*\//,atrule:{pattern:RegExp("@[\\w-](?:"+/[^;{\s"']|\s+(?!\s)/.source+"|"+r.source+")*?"+/(?:;|(?=\s*\{))/.source),inside:{rule:/^@[\w-]+/,"selector-function-argument":{pattern:/(\bselector\s*\(\s*(?![\s)]))(?:[^()\s]|\s+(?![\s)])|\((?:[^()]|\([^()]*\))*\))+(?=\s*\))/,lookbehind:!0,alias:"selector"},keyword:{pattern:/(^|[^\w-])(?:and|not|only|or)(?![\w-])/,lookbehind:!0}}},url:{pattern:RegExp("\\burl\\((?:"+r.source+"|"+/(?:[^\\\r\n()"']|\\[\s\S])*/.source+")\\)","i"),greedy:!0,inside:{function:/^url/i,punctuation:/^\(|\)$/,string:{pattern:RegExp("^"+r.source+"$"),alias:"url"}}},selector:{pattern:RegExp(`(^|[{}\\s])[^{}\\s](?:[^{};"'\\s]|\\s+(?![\\s{])|`+r.source+")*(?=\\s*\\{)"),lookbehind:!0},string:{pattern:r,greedy:!0},property:{pattern:/(^|[^-\w\xA0-\uFFFF])(?!\s)[-_a-z\xA0-\uFFFF](?:(?!\s)[-\w\xA0-\uFFFF])*(?=\s*:)/i,lookbehind:!0},important:/!important\b/i,function:{pattern:/(^|[^-a-z0-9])[-a-z0-9]+(?=\()/i,lookbehind:!0},punctuation:/[(){};:,]/},i.languages.css.atrule.inside.rest=i.languages.css;var s=i.languages.markup;s&&(s.tag.addInlined("style","css"),s.tag.addAttribute("style","css"))}(t),t.languages.clike={comment:[{pattern:/(^|[^\\])\/\*[\s\S]*?(?:\*\/|$)/,lookbehind:!0,greedy:!0},{pattern:/(^|[^\\:])\/\/.*/,lookbehind:!0,greedy:!0}],string:{pattern:/(["'])(?:\\(?:\r\n|[\s\S])|(?!\1)[^\\\r\n])*\1/,greedy:!0},"class-name":{pattern:/(\b(?:class|extends|implements|instanceof|interface|new|trait)\s+|\bcatch\s+\()[\w.\\]+/i,lookbehind:!0,inside:{punctuation:/[.\\]/}},keyword:/\b(?:break|catch|continue|do|else|finally|for|function|if|in|instanceof|new|null|return|throw|try|while)\b/,boolean:/\b(?:false|true)\b/,function:/\b\w+(?=\()/,number:/\b0x[\da-f]+\b|(?:\b\d+(?:\.\d*)?|\B\.\d+)(?:e[+-]?\d+)?/i,operator:/[<>]=?|[!=]=?=?|--?|\+\+?|&&?|\|\|?|[?*/~^%]/,punctuation:/[{}[\];(),.:]/},t.languages.javascript=t.languages.extend("clike",{"class-name":[t.languages.clike["class-name"],{pattern:/(^|[^$\w\xA0-\uFFFF])(?!\s)[_$A-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\.(?:constructor|prototype))/,lookbehind:!0}],keyword:[{pattern:/((?:^|\})\s*)catch\b/,lookbehind:!0},{pattern:/(^|[^.]|\.\.\.\s*)\b(?:as|assert(?=\s*\{)|async(?=\s*(?:function\b|\(|[$\w\xA0-\uFFFF]|$))|await|break|case|class|const|continue|debugger|default|delete|do|else|enum|export|extends|finally(?=\s*(?:\{|$))|for|from(?=\s*(?:['"]|$))|function|(?:get|set)(?=\s*(?:[#\[$\w\xA0-\uFFFF]|$))|if|implements|import|in|instanceof|interface|let|new|null|of|package|private|protected|public|return|static|super|switch|this|throw|try|typeof|undefined|var|void|while|with|yield)\b/,lookbehind:!0}],function:/#?(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*(?:\.\s*(?:apply|bind|call)\s*)?\()/,number:{pattern:RegExp(/(^|[^\w$])/.source+"(?:"+(/NaN|Infinity/.source+"|"+/0[bB][01]+(?:_[01]+)*n?/.source+"|"+/0[oO][0-7]+(?:_[0-7]+)*n?/.source+"|"+/0[xX][\dA-Fa-f]+(?:_[\dA-Fa-f]+)*n?/.source+"|"+/\d+(?:_\d+)*n/.source+"|"+/(?:\d+(?:_\d+)*(?:\.(?:\d+(?:_\d+)*)?)?|\.\d+(?:_\d+)*)(?:[Ee][+-]?\d+(?:_\d+)*)?/.source)+")"+/(?![\w$])/.source),lookbehind:!0},operator:/--|\+\+|\*\*=?|=>|&&=?|\|\|=?|[!=]==|<<=?|>>>?=?|[-+*/%&|^!=<>]=?|\.{3}|\?\?=?|\?\.?|[~:]/}),t.languages.javascript["class-name"][0].pattern=/(\b(?:class|extends|implements|instanceof|interface|new)\s+)[\w.\\]+/,t.languages.insertBefore("javascript","keyword",{regex:{pattern:RegExp(/((?:^|[^$\w\xA0-\uFFFF."'\])\s]|\b(?:return|yield))\s*)/.source+/\//.source+"(?:"+/(?:\[(?:[^\]\\\r\n]|\\.)*\]|\\.|[^/\\\[\r\n])+\/[dgimyus]{0,7}/.source+"|"+/(?:\[(?:[^[\]\\\r\n]|\\.|\[(?:[^[\]\\\r\n]|\\.|\[(?:[^[\]\\\r\n]|\\.)*\])*\])*\]|\\.|[^/\\\[\r\n])+\/[dgimyus]{0,7}v[dgimyus]{0,7}/.source+")"+/(?=(?:\s|\/\*(?:[^*]|\*(?!\/))*\*\/)*(?:$|[\r\n,.;:})\]]|\/\/))/.source),lookbehind:!0,greedy:!0,inside:{"regex-source":{pattern:/^(\/)[\s\S]+(?=\/[a-z]*$)/,lookbehind:!0,alias:"language-regex",inside:t.languages.regex},"regex-delimiter":/^\/|\/$/,"regex-flags":/^[a-z]+$/}},"function-variable":{pattern:/#?(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*[=:]\s*(?:async\s*)?(?:\bfunction\b|(?:\((?:[^()]|\([^()]*\))*\)|(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*)\s*=>))/,alias:"function"},parameter:[{pattern:/(function(?:\s+(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*)?\s*\(\s*)(?!\s)(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\))/,lookbehind:!0,inside:t.languages.javascript},{pattern:/(^|[^$\w\xA0-\uFFFF])(?!\s)[_$a-z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*=>)/i,lookbehind:!0,inside:t.languages.javascript},{pattern:/(\(\s*)(?!\s)(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\)\s*=>)/,lookbehind:!0,inside:t.languages.javascript},{pattern:/((?:\b|\s|^)(?!(?:as|async|await|break|case|catch|class|const|continue|debugger|default|delete|do|else|enum|export|extends|finally|for|from|function|get|if|implements|import|in|instanceof|interface|let|new|null|of|package|private|protected|public|return|set|static|super|switch|this|throw|try|typeof|undefined|var|void|while|with|yield)(?![$\w\xA0-\uFFFF]))(?:(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*\s*)\(\s*|\]\s*\(\s*)(?!\s)(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\)\s*\{)/,lookbehind:!0,inside:t.languages.javascript}],constant:/\b[A-Z](?:[A-Z_]|\dx?)*\b/}),t.languages.insertBefore("javascript","string",{hashbang:{pattern:/^#!.*/,greedy:!0,alias:"comment"},"template-string":{pattern:/`(?:\\[\s\S]|\$\{(?:[^{}]|\{(?:[^{}]|\{[^}]*\})*\})+\}|(?!\$\{)[^\\`])*`/,greedy:!0,inside:{"template-punctuation":{pattern:/^`|`$/,alias:"string"},interpolation:{pattern:/((?:^|[^\\])(?:\\{2})*)\$\{(?:[^{}]|\{(?:[^{}]|\{[^}]*\})*\})+\}/,lookbehind:!0,inside:{"interpolation-punctuation":{pattern:/^\$\{|\}$/,alias:"punctuation"},rest:t.languages.javascript}},string:/[\s\S]+/}},"string-property":{pattern:/((?:^|[,{])[ \t]*)(["'])(?:\\(?:\r\n|[\s\S])|(?!\2)[^\\\r\n])*\2(?=\s*:)/m,lookbehind:!0,greedy:!0,alias:"property"}}),t.languages.insertBefore("javascript","operator",{"literal-property":{pattern:/((?:^|[,{])[ \t]*)(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*:)/m,lookbehind:!0,alias:"property"}}),t.languages.markup&&(t.languages.markup.tag.addInlined("script","javascript"),t.languages.markup.tag.addAttribute(/on(?:abort|blur|change|click|composition(?:end|start|update)|dblclick|error|focus(?:in|out)?|key(?:down|up)|load|mouse(?:down|enter|leave|move|out|over|up)|reset|resize|scroll|select|slotchange|submit|unload|wheel)/.source,"javascript")),t.languages.js=t.languages.javascript,function(){if(typeof t>"u"||typeof document>"u")return;Element.prototype.matches||(Element.prototype.matches=Element.prototype.msMatchesSelector||Element.prototype.webkitMatchesSelector);var i="Loading…",r=function(g,m){return"✖ Error "+g+" while fetching file: "+m},s="✖ Error: File does not exist or is empty",o={js:"javascript",py:"python",rb:"ruby",ps1:"powershell",psm1:"powershell",sh:"bash",bat:"batch",h:"c",tex:"latex"},a="data-src-status",l="loading",c="loaded",u="failed",f="pre[data-src]:not(["+a+'="'+c+'"]):not(['+a+'="'+l+'"])';function d(g,m,h){var x=new XMLHttpRequest;x.open("GET",g,!0),x.onreadystatechange=function(){x.readyState==4&&(x.status<400&&x.responseText?m(x.responseText):x.status>=400?h(r(x.status,x.statusText)):h(s))},x.send(null)}function p(g){var m=/^\s*(\d+)\s*(?:(,)\s*(?:(\d+)\s*)?)?$/.exec(g||"");if(m){var h=Number(m[1]),x=m[2],_=m[3];return x?_?[h,Number(_)]:[h,void 0]:[h,h]}}t.hooks.add("before-highlightall",function(g){g.selector+=", "+f}),t.hooks.add("before-sanity-check",function(g){var m=g.element;if(m.matches(f)){g.code="",m.setAttribute(a,l);var h=m.appendChild(document.createElement("CODE"));h.textContent=i;var x=m.getAttribute("data-src"),_=g.language;if(_==="none"){var S=(/\.(\w+)$/.exec(x)||[,"none"])[1];_=o[S]||S}t.util.setLanguage(h,_),t.util.setLanguage(m,_);var T=t.plugins.autoloader;T&&T.loadLanguages(_),d(x,function(E){m.setAttribute(a,c);var A=p(m.getAttribute("data-range"));if(A){var P=E.split(/\r\n?|\n/g),b=A[0],w=A[1]==null?P.length:A[1];b<0&&(b+=P.length),b=Math.max(0,Math.min(b-1,P.length)),w<0&&(w+=P.length),w=Math.max(0,Math.min(w,P.length)),E=P.slice(b,w).join(`
`),m.hasAttribute("data-start")||m.setAttribute("data-start",String(b+1))}h.textContent=E,t.highlightElement(h)},function(E){m.setAttribute(a,u),h.textContent=E})}}),t.plugins.fileHighlight={highlight:function(m){for(var h=(m||document).querySelectorAll(f),x=0,_;_=h[x++];)t.highlightElement(_)}};var v=!1;t.fileHighlight=function(){v||(console.warn("Prism.fileHighlight is deprecated. Use `Prism.plugins.fileHighlight.highlight` instead."),v=!0),t.plugins.fileHighlight.highlight.apply(this,arguments)}}()})(E_);var pA=E_.exports;const ep=hA(pA);Prism.languages.javascript=Prism.languages.extend("clike",{"class-name":[Prism.languages.clike["class-name"],{pattern:/(^|[^$\w\xA0-\uFFFF])(?!\s)[_$A-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\.(?:constructor|prototype))/,lookbehind:!0}],keyword:[{pattern:/((?:^|\})\s*)catch\b/,lookbehind:!0},{pattern:/(^|[^.]|\.\.\.\s*)\b(?:as|assert(?=\s*\{)|async(?=\s*(?:function\b|\(|[$\w\xA0-\uFFFF]|$))|await|break|case|class|const|continue|debugger|default|delete|do|else|enum|export|extends|finally(?=\s*(?:\{|$))|for|from(?=\s*(?:['"]|$))|function|(?:get|set)(?=\s*(?:[#\[$\w\xA0-\uFFFF]|$))|if|implements|import|in|instanceof|interface|let|new|null|of|package|private|protected|public|return|static|super|switch|this|throw|try|typeof|undefined|var|void|while|with|yield)\b/,lookbehind:!0}],function:/#?(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*(?:\.\s*(?:apply|bind|call)\s*)?\()/,number:{pattern:RegExp(/(^|[^\w$])/.source+"(?:"+(/NaN|Infinity/.source+"|"+/0[bB][01]+(?:_[01]+)*n?/.source+"|"+/0[oO][0-7]+(?:_[0-7]+)*n?/.source+"|"+/0[xX][\dA-Fa-f]+(?:_[\dA-Fa-f]+)*n?/.source+"|"+/\d+(?:_\d+)*n/.source+"|"+/(?:\d+(?:_\d+)*(?:\.(?:\d+(?:_\d+)*)?)?|\.\d+(?:_\d+)*)(?:[Ee][+-]?\d+(?:_\d+)*)?/.source)+")"+/(?![\w$])/.source),lookbehind:!0},operator:/--|\+\+|\*\*=?|=>|&&=?|\|\|=?|[!=]==|<<=?|>>>?=?|[-+*/%&|^!=<>]=?|\.{3}|\?\?=?|\?\.?|[~:]/});Prism.languages.javascript["class-name"][0].pattern=/(\b(?:class|extends|implements|instanceof|interface|new)\s+)[\w.\\]+/;Prism.languages.insertBefore("javascript","keyword",{regex:{pattern:RegExp(/((?:^|[^$\w\xA0-\uFFFF."'\])\s]|\b(?:return|yield))\s*)/.source+/\//.source+"(?:"+/(?:\[(?:[^\]\\\r\n]|\\.)*\]|\\.|[^/\\\[\r\n])+\/[dgimyus]{0,7}/.source+"|"+/(?:\[(?:[^[\]\\\r\n]|\\.|\[(?:[^[\]\\\r\n]|\\.|\[(?:[^[\]\\\r\n]|\\.)*\])*\])*\]|\\.|[^/\\\[\r\n])+\/[dgimyus]{0,7}v[dgimyus]{0,7}/.source+")"+/(?=(?:\s|\/\*(?:[^*]|\*(?!\/))*\*\/)*(?:$|[\r\n,.;:})\]]|\/\/))/.source),lookbehind:!0,greedy:!0,inside:{"regex-source":{pattern:/^(\/)[\s\S]+(?=\/[a-z]*$)/,lookbehind:!0,alias:"language-regex",inside:Prism.languages.regex},"regex-delimiter":/^\/|\/$/,"regex-flags":/^[a-z]+$/}},"function-variable":{pattern:/#?(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*[=:]\s*(?:async\s*)?(?:\bfunction\b|(?:\((?:[^()]|\([^()]*\))*\)|(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*)\s*=>))/,alias:"function"},parameter:[{pattern:/(function(?:\s+(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*)?\s*\(\s*)(?!\s)(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\))/,lookbehind:!0,inside:Prism.languages.javascript},{pattern:/(^|[^$\w\xA0-\uFFFF])(?!\s)[_$a-z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*=>)/i,lookbehind:!0,inside:Prism.languages.javascript},{pattern:/(\(\s*)(?!\s)(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\)\s*=>)/,lookbehind:!0,inside:Prism.languages.javascript},{pattern:/((?:\b|\s|^)(?!(?:as|async|await|break|case|catch|class|const|continue|debugger|default|delete|do|else|enum|export|extends|finally|for|from|function|get|if|implements|import|in|instanceof|interface|let|new|null|of|package|private|protected|public|return|set|static|super|switch|this|throw|try|typeof|undefined|var|void|while|with|yield)(?![$\w\xA0-\uFFFF]))(?:(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*\s*)\(\s*|\]\s*\(\s*)(?!\s)(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\)\s*\{)/,lookbehind:!0,inside:Prism.languages.javascript}],constant:/\b[A-Z](?:[A-Z_]|\dx?)*\b/});Prism.languages.insertBefore("javascript","string",{hashbang:{pattern:/^#!.*/,greedy:!0,alias:"comment"},"template-string":{pattern:/`(?:\\[\s\S]|\$\{(?:[^{}]|\{(?:[^{}]|\{[^}]*\})*\})+\}|(?!\$\{)[^\\`])*`/,greedy:!0,inside:{"template-punctuation":{pattern:/^`|`$/,alias:"string"},interpolation:{pattern:/((?:^|[^\\])(?:\\{2})*)\$\{(?:[^{}]|\{(?:[^{}]|\{[^}]*\})*\})+\}/,lookbehind:!0,inside:{"interpolation-punctuation":{pattern:/^\$\{|\}$/,alias:"punctuation"},rest:Prism.languages.javascript}},string:/[\s\S]+/}},"string-property":{pattern:/((?:^|[,{])[ \t]*)(["'])(?:\\(?:\r\n|[\s\S])|(?!\2)[^\\\r\n])*\2(?=\s*:)/m,lookbehind:!0,greedy:!0,alias:"property"}});Prism.languages.insertBefore("javascript","operator",{"literal-property":{pattern:/((?:^|[,{])[ \t]*)(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*:)/m,lookbehind:!0,alias:"property"}});Prism.languages.markup&&(Prism.languages.markup.tag.addInlined("script","javascript"),Prism.languages.markup.tag.addAttribute(/on(?:abort|blur|change|click|composition(?:end|start|update)|dblclick|error|focus(?:in|out)?|key(?:down|up)|load|mouse(?:down|enter|leave|move|out|over|up)|reset|resize|scroll|select|slotchange|submit|unload|wheel)/.source,"javascript"));Prism.languages.js=Prism.languages.javascript;const qo=On({__name:"ThemeBackground",props:{progress:{},page:{}},setup(n){const e=n,t=Ye(null);let i,r,s,o,a=null;const l=new xE,c=()=>window.innerWidth<500,u=window.matchMedia("(prefers-reduced-motion: reduce)"),f=()=>!!Gt.value.animated&&!u.matches,d=()=>window.innerWidth/window.innerHeight,p={uTime:new Mt(0),uAspect:new Mt(d()),uProgress:new Mt(e.progress),uIsMobile:new Mt(c()?1:0),uAccent:new Mt(vo(e.page,Gt.value.mode).center),uAccentEdge:new Mt(vo(e.page,Gt.value.mode).edge)};function v(){const T=c()?1.5:1.6;return new es(T*d(),T,80,80)}function g(){const T=new Yn({vertexShader:Gt.value.vertexShader,fragmentShader:Gt.value.fragmentShader,uniforms:{...p,...Gt.value.uniforms},transparent:!0});return T.blending=$c,T}function m(){p.uProgress.value=e.progress,f()&&(p.uTime.value=l.getElapsedTime()),s.render(i,r)}function h(){if(x(),!f()){m();return}const T=()=>{m(),a=window.requestAnimationFrame(T)};T()}function x(){a!=null&&(window.cancelAnimationFrame(a),a=null)}function _(){p.uAspect.value=d(),p.uIsMobile.value=c()?1:0,o.geometry.dispose(),o.geometry=v(),r.aspect=d(),r.updateProjectionMatrix(),s.setSize(window.innerWidth,window.innerHeight),m()}Ni(()=>{if(!t.value)return;const T=document.createElement("canvas");t.value.appendChild(T),i=new Ef,i.background=new Xe("rgb(10, 10, 10)"),o=new Dn(v(),g()),o.rotation.x=-Math.PI/2,i.add(o),r=new yn(75,d(),.1,100),r.position.set(0,1,0),r.lookAt(0,0,0),i.add(r),s=new bf({canvas:T}),s.setSize(window.innerWidth,window.innerHeight),s.setPixelRatio(Math.min(window.devicePixelRatio,2)),h(),window.addEventListener("resize",_),u.addEventListener("change",h)}),Ai(()=>e.progress,()=>{s&&!f()&&m()}),Ai(Gt,()=>{const T=vo(e.page,Gt.value.mode);p.uAccent.value=T.center,p.uAccentEdge.value=T.edge,o&&(o.material.dispose(),o.material=g(),h())}),Jr(()=>{window.removeEventListener("resize",_),u.removeEventListener("change",h),x(),Hf(i),s?.dispose()});const S={position:"absolute",right:0,top:0,width:"100%",height:"100%",zIndex:1,overflowX:"hidden"};return(T,E)=>(ke(),Ve("div",{ref_key:"bg",ref:t,style:S},[qp(T.$slots,"default")],512))}}),mA={class:"h-full w-full relative"},gA=Tl('<div class="text-4xl uppercase font-bold mb-8" data-v-8adedd51>writing</div><hr class="w-full mb-8" data-v-8adedd51><div class="post" data-v-8adedd51><h1 data-v-8adedd51>Lunar Phases: Let&#39;s Draw the Moon</h1><h2 data-v-8adedd51>July 26, 2024</h2><div id="moon-blog" class="flex flex-col space-y-8 mb-8" data-v-8adedd51><p data-v-8adedd51> I found a hoodie recently with the phases of the moon depicted on the front. I love it. I wanted to recreate the design myself. </p><img src="'+uA+'" data-v-8adedd51><p data-v-8adedd51> I know that in real life, this effect is caused by differences in the moon&#39;s position in relation to the sun and the earth resulting from its orbit. So we could solve the problem in 3d and project the solution into 2d. </p><p data-v-8adedd51> But, looking at this problem, it seems like we can pretend that everything is just happening on a plane. The moon is just a circle. And the shadow cut occurs along some other circle that intersects with the moon at its exact top and bottom. </p><p data-v-8adedd51> We can imagine the entire family of these circles, all of their centers lying along some line through the center of the &quot;moon&quot;. </p><img src="'+fA+'" data-v-8adedd51><p data-v-8adedd51> (In the extreme case, we can imagine the center of the second circle wandering off further and further to the left, all the way to infinity, at which point we get a perfect diameter cutting the moon.) </p><p data-v-8adedd51> Our strategy will be to (a) find some way to parameterize the progression of the shadow. (Imagine the second circle moving toward or away from the &quot;moon&quot;.) It doesn&#39;t really matter if we think of this parameter as time, or whatever. It&#39;s just the variable whose value we are going to &quot;snapshot&quot; at 28 (or however many) different points, to generate our final output. </p><p data-v-8adedd51> And once we know how far away to draw the circle, we want to (b) know how large to draw second circle, given its distance away from the moon. Let&#39;s start with (b). Call the radius of moon R<sub data-v-8adedd51>2</sub> and the radius that we are seeking R<sub data-v-8adedd51>1</sub>. Call the distance between the circle&#39;s centers D. </p><img src="'+dA+`" data-v-8adedd51><p data-v-8adedd51> A little trigonometry reveals the crucial relationship between the second circle&#39;s radius (R<sub data-v-8adedd51>1</sub>) and its distance from the &quot;moon&quot; (D). We have a right triangle with hypotenuse R<sub data-v-8adedd51>1</sub> and legs D and R<sub data-v-8adedd51>2</sub> (the moon&#39;s radius). (We know the triangle is right because we chose the intersection point of R<sub data-v-8adedd51>1</sub> and R<sub data-v-8adedd51>2</sub> to be the top/bottom of the moon.) </p><p data-v-8adedd51> So we have <code data-v-8adedd51>R<sub data-v-8adedd51>1</sub><sup data-v-8adedd51>2</sup> = R<sub data-v-8adedd51>2</sub><sup data-v-8adedd51>2</sup> + D<sup data-v-8adedd51>2</sup></code>. We can take the square root of the right-hand side, that that will be an expression for R<sub data-v-8adedd51>1</sub> in terms of D. (The moon&#39;s radius, R<sub data-v-8adedd51>2</sub>, is just a constant whose value we can control.) Part (b) solved! </p><p data-v-8adedd51> If we knew how to drive the changing distance D, we could move on to rendering. So let&#39;s resolve that: that&#39;s part (a). </p><p data-v-8adedd51> Part (a) is a bit more hand-wavey. We can imagine that at the start of the cycle, the two circles are perfectly aligned. What happens as we nudge our circle out in one direction, say the left? </p><p data-v-8adedd51> As time (our parameter) goes on, the second circle moves away from the moon. Eventually, it goes all the way out to infinity, <i data-v-8adedd51>wraps around to the other side</i>, and comes back from the other direction, to ultimately align with the moon again. </p><p data-v-8adedd51> Is there a function that behaves that way in the ambit of trigonometry? That follows such a wild path, shooting out to infinity and then, as if by magic, blasting back from the other side? </p><p data-v-8adedd51>Fortunately there is! It is the tangent function!</p><canvas id="tangent-graph-canvas" height="500" width="800" data-v-8adedd51></canvas><p data-v-8adedd51> So I took a guess that we want to let D vary with the tangent of the parameterized variable. That&#39;s our tentative solution to part (a). Let&#39;s see how it looks. </p><p data-v-8adedd51> The final part of the problem, call it (c) for good measure, is to handle SVG masking to let us render the circles with the &quot;shadow&quot; regions cut out. (I suppose WebGL would have worked well for this purpose too.) </p><p data-v-8adedd51> In my approach, we start with either a black or white circle (more on that in a second). Then we draw a second circle over the top of it, fill it with the opposite color, and offset and scale it by a certain amount (which we found in (a) and (b)). But this second circle must be &quot;masked&quot; so that we only render the part of it that overlaps with the original circle. </p><p data-v-8adedd51> The final wrinkle was that we need to swap between using a black or white circle as the &quot;base&quot; circle, halfway through the cycle. (We swap at the first and last quarters of the moon.) </p><p data-v-8adedd51> (One other wrinkle involved allowing the circle&#39;s distance and radius to grow toward infinity. Computers don&#39;t love infinite values. So I just capped them at some large number.) </p><p data-v-8adedd51> So in code, we have a dynamically generated SVG (created with a nested loop, running through the rows and columns of our grid), each &quot;cell&quot; of which contains three elements: </p><ul data-v-8adedd51><li data-v-8adedd51>a circle to represent the moon</li><li data-v-8adedd51> a mask element (containing a circle coinciding with the original circle) </li><li data-v-8adedd51> and a circle (offset and scaled) to represent the shadow (or lit part), who uses the masking element as a mask </li></ul><p data-v-8adedd51> (We couldn&#39;t just re-use the moon circle as the mask, because of the fill-related wrinkle mentioned above. SVG masks are a bit finicky, requiring a specific &quot;fill&quot; of black or white to determine how the masking is applied.) </p><p data-v-8adedd51> To pull it all together, this is basically how it looks in code: </p><pre class="code-block" data-v-8adedd51><code class="language-javascript" data-v-8adedd51>const dayPercent = dayCounter / 28;

// Part (a), paramaterize the motion of the shadow:
const xOffsetScale = Math.tan(dayPercent * 2 * Math.PI);

// Offset the mask according to the paramaterized variable:
const xOffset = MOON_RADIUS * xOffsetScale;

// Part (b), determine the size of the shadow:
let moonShadowRadius = Math.sqrt(xOffset * xOffset + MOON_RADIUS * MOON_RADIUS);

// Cap the size of the shadow to avoid antics with infinity:
moonShadowRadius = Math.min(moonShadowRadius, 99_999);

// Part (c), handle rendering:
const moonShadow = document.createElement(&quot;circle&quot;);
moonShadow.setAttribute(&quot;cx&quot;, MOON_RADIUS + i * MOON_RADIUS * 2 + xOffset);
moonShadow.setAttribute(&quot;cy&quot;, MOON_RADIUS + j * MOON_RADIUS * 2);
moonShadow.setAttribute(&quot;r&quot;, moonShadowRadius);
moonShadow.setAttribute(&quot;fill&quot;, invert ? &quot;black&quot; : &quot;white&quot;);
moonShadow.setAttribute(&quot;mask&quot;, \`url(#moon-mask-\${i}-\${j})\`);

svg.appendChild(moonShadow);</code></pre><p data-v-8adedd51> The final result is a grid of circles, each of which represents a different phase of the moon. The shadow moves across the moon in a way that is consistent with the real-life phenomenon -- or at least, close enough for me, for now. </p><p data-v-8adedd51> The full code (messy as it is) can be found <a href="https://github.com/zackstout/lunar-phases/blob/master/index.html" data-v-8adedd51>here</a>. </p></div></div><hr class="w-full mb-4" data-v-8adedd51>`,4),_A=[gA],vA=On({__name:"Blog",setup(n){globalThis.Prism=ep;const e=Ye(0),t=Ye(null);function i(c){const u=t.value?.getBoundingClientRect().height;e.value=c.target?.scrollTop/u}const r=window.innerWidth<500,s=r?40:50,o=r?25:35,a=()=>{const c=document.createElementNS("http://www.w3.org/2000/svg","svg");for(let u=0;u<7;u++)for(let f=0;f<4;f++){const d=document.createElementNS("http://www.w3.org/2000/svg","circle");d.setAttribute("cx",(s+f*(s*2)).toString()),d.setAttribute("cy",(s+u*(s*2)).toString()),d.setAttribute("r",o.toString()),d.setAttribute("fill","white");const p=document.createElementNS("http://www.w3.org/2000/svg","mask");p.setAttribute("id",`moon-mask-${f}-${u}`),p.appendChild(d),c.appendChild(p),p.setAttribute("id",`moon-mask-${f}-${u}`);const v=document.createElementNS("http://www.w3.org/2000/svg","circle"),g=u*4+f;let m=!1;g>=7&&g<=20&&(m=!0),v.setAttribute("cx",(s+f*(s*2)).toString()),v.setAttribute("cy",(s+u*(s*2)).toString()),v.setAttribute("r",o.toString()),v.setAttribute("fill",m?"white":"black"),v.setAttribute("stroke","white"),v.setAttribute("stroke-width","2"),c.appendChild(v);const h=g/28,x=Math.tan(h*2*Math.PI);let _=s*x,S=Math.sqrt(_*_+s*s);_>99999&&(_=-99999,S=99999);const T=document.createElementNS("http://www.w3.org/2000/svg","circle");T.setAttribute("cx",(s+f*(s*2)+_).toString()),T.setAttribute("cy",(s+u*(s*2)).toString()),T.setAttribute("r",S.toString()),T.setAttribute("fill",m?"black":"white"),T.setAttribute("mask",`url(#moon-mask-${f}-${u})`),c.appendChild(T)}return c},l=c=>{const u=c.getContext("2d"),f=c.width,d=c.height,p=-2*Math.PI,v=2*Math.PI,g=-5,m=5;function h(T){return(T-p)/(v-p)*f}function x(T){return d-(T-g)/(m-g)*d}u.fillStyle="#fafafa",u.fillRect(0,0,f,d),u.strokeStyle="#ddd",u.lineWidth=1;for(let T=Math.ceil(p);T<=v;T++){const E=h(T);u.beginPath(),u.moveTo(E,0),u.lineTo(E,d),u.stroke()}for(let T=Math.ceil(g);T<=m;T++){const E=x(T);u.beginPath(),u.moveTo(0,E),u.lineTo(f,E),u.stroke()}u.strokeStyle="#333",u.lineWidth=2,u.beginPath(),u.moveTo(0,x(0)),u.lineTo(f,x(0)),u.stroke(),u.beginPath(),u.moveTo(h(0),0),u.lineTo(h(0),d),u.stroke(),u.strokeStyle="#2563eb",u.lineWidth=2.5,u.beginPath();let _=!1;const S=.005;for(let T=p;T<=v;T+=S){const E=Math.tan(T);if(!Number.isFinite(E)||Math.abs(E)>m){_=!1;continue}const A=h(T),P=x(E);_?u.lineTo(A,P):(u.moveTo(A,P),_=!0)}u.stroke()};return Ni(async()=>{if(!document.getElementById("moon-svg")){const c=a();c.id="moon-svg",c.style.width=(s*8).toString(),c.style.height=(s*14).toString(),document.getElementById("moon-blog")?.appendChild(c)}await af(),l(document.getElementById("tangent-graph-canvas")),ep.highlightAll()}),(c,u)=>(ke(),Ve("div",mA,[Nt(qo,{progress:e.value,page:"writing"},null,8,["progress"]),Z("div",{class:"w-full h-full flex flex-col justify-start items-start overflow-scroll absolute inset-0 z-[5] main pb-40 top-padding fade-under-header",ref_key:"mainContent",ref:t,onScroll:i},_A,544)]))}}),tp=mr(vA,[["__scopeId","data-v-8adedd51"]]),Kn=n=>(js("data-v-02846dab"),n=n(),Ks(),n),xA={class:"w-full h-full relative"},yA=Kn(()=>Z("div",{class:"text-4xl uppercase font-bold"},"about",-1)),SA={class:"flex flex-col mt-8 space-y-8"},MA=Kn(()=>Z("hr",null,null,-1)),bA=Kn(()=>Z("div",{class:"px-2 space-y-4"},[Z("p",null," I'm a front-end developer with eight years at Screenfeed, most recently as a senior developer, building Vue and TypeScript apps for digital signage. I'm at my best where product UI meets graphics and motion. "),Z("p",null," I love exploring where math, art and nature meet: crafting animations, simulating natural processes and making art with code. "),Z("p",null," I live in Minneapolis with my fiancé and our wonderful dog, Apollo, and I enjoy playing guitar, carving linoleum block prints, photographing insects and plants, and scuba diving. ")],-1)),EA=Kn(()=>Z("hr",null,null,-1)),wA={class:"p-2 space-y-8"},TA={class:"space-y-2"},AA=Kn(()=>Z("div",{class:"text-lg uppercase font-bold"},"skills",-1)),CA={class:"space-y-4"},RA={class:"w-44 shrink-0 font-bold"},PA={class:"space-y-2"},LA=Kn(()=>Z("div",{class:"text-lg uppercase font-bold"},"work experience",-1)),IA={class:"space-y-4"},DA={class:"flex justify-between"},UA=Kn(()=>Z("div",null,[Z("b",null,"Senior Developer"),xt(" - Screenfeed, Minneapolis, MN")],-1)),FA={class:"italic opacity-80"},NA={key:0,class:"todo"},OA=Kn(()=>Z("div",{class:"italic shrink-0 pl-4"},"Oct 2018 - Nov 2026",-1)),kA=Kn(()=>Z("div",{class:"flex justify-between"},[Z("div",null,[Z("div",null,[Z("b",null,"Web Dev Bootcamp Teaching Assistant"),xt(" - University of Minnesota, Minneapolis, MN")])]),Z("div",{class:"italic shrink-0 pl-4"},"Feb 2018 - Oct 2018")],-1)),BA={key:0,class:"todo"},zA=Tl('<div class="space-y-2" data-v-02846dab><div class="text-lg uppercase font-bold" data-v-02846dab>education</div><div class="space-y-4" data-v-02846dab><div class="flex justify-between" data-v-02846dab><div data-v-02846dab><div data-v-02846dab><b data-v-02846dab>Web Development Bootcamp</b> - Prime Digital Academy, Minneapolis, MN</div></div><div class="italic shrink-0 pl-4" data-v-02846dab>Aug 2017 - Jan 2018</div></div><div class="flex justify-between" data-v-02846dab><div data-v-02846dab><div data-v-02846dab><b data-v-02846dab>BA Mathematics and Philosophy</b> - Reed College, Portland, OR</div></div><div class="italic shrink-0 pl-4" data-v-02846dab>Sep 2012 - Jan 2015</div></div><div class="flex justify-between" data-v-02846dab><div data-v-02846dab><div data-v-02846dab><b data-v-02846dab>Undergraduate Work (Liberal Arts)</b> - Deep Springs College, Deep Springs, CA</div></div><div class="italic shrink-0 pl-4" data-v-02846dab>Sep 2010 - Jun 2012</div></div></div></div>',1),VA=Kn(()=>Z("hr",null,null,-1)),HA={class:"p-2 space-y-4"},GA=Kn(()=>Z("p",null," I'm looking for my next full-time role in front-end or creative web development, and I'm also open to freelance projects. I'd love to hear from you. ",-1)),WA={key:0,class:"todo"},XA=["href"],$A={key:0,class:"todo"},qA=["href"],YA=["href"],jA=On({__name:"Resume",setup(n){const e=Ye(0),t=Ye(null);function i(a){const l=t.value?.getBoundingClientRect().height;e.value=a.target?.scrollTop/l}const r=!1,s=[{label:"Languages",items:["TypeScript","JavaScript","HTML","CSS / Sass","Python"]},{label:"Front end",items:["Vue 3","Pinia","Vue Router","React","Tailwind CSS","Responsive design"]},{label:"Graphics & motion",items:["WebGL","Three.js","GLSL shaders","GSAP","SVG","HTML Canvas","D3.js"]},{label:"Back end",items:["Node","Express","REST APIs"]},{label:"Problem solving",items:["Data structures & algorithms","Algorithm puzzles (Advent of Code)","Mathematics (geometry, linear algebra)"]},{label:"Tools & practice",items:["Git & GitHub","Vite","Webpack","Vitest","Jest","Performance optimization"]}],o=["Built a Canva-style editor that lets customers design their own digital signage: a canvas of drag-and-drop widgets, each configurable in many ways.","Designed and built the editor's data connections, so widget text and values update live from sources like Google Sheets and uploaded CSVs. This included the UX for attaching a data source to any element on the canvas.","Built the editor's recursive, nested widgets: groups inside groups, each passing data and layout down to what's inside it.","Implemented designs for digital signage products, working with back-end developers to shape the data structures behind them.","Kept products responsive across screen sizes and fast on low-powered signage playback devices.","Built shared solutions used across products, such as data refreshing, and migrated state management from Vuex to Pinia.","Created detailed SVG and Canvas animations with GSAP."];return(a,l)=>(ke(),Ve("div",xA,[Nt(qo,{progress:e.value,page:"about"},null,8,["progress"]),Z("div",{ref_key:"mainContent",ref:t,class:"w-full h-full flex flex-col justify-start items-start top-padding pb-24 overflow-scroll absolute inset-0 z-[5] main fade-under-header",onScroll:i},[yA,Z("div",SA,[MA,bA,EA,Z("div",wA,[Z("div",TA,[AA,Z("div",CA,[(ke(),Ve(yt,null,ri(s,c=>Z("div",{key:c.label,class:"flex max-[500px]:flex-col max-[500px]:space-y-1"},[Z("div",RA,Ze(c.label),1),Z("div",null,Ze(c.items.join(", ")),1)])),64))])]),Z("div",PA,[LA,Z("div",IA,[Z("div",null,[Z("div",DA,[Z("div",null,[UA,Z("div",FA,[xt(" Promoted from Front End Developer"),Ke(r)?(ke(),Ve("span",NA," [TODO: in what year?]")):In("",!0)])]),OA]),Z("ul",null,[(ke(),Ve(yt,null,ri(o,c=>Z("li",{key:c,class:Mn({todo:c.startsWith("[TODO")})},Ze(c),3)),64))])]),Z("div",null,[kA,Z("ul",null,[Z("li",null,[xt(" Helped bootcamp students debug full-stack JavaScript projects."),Ke(r)?(ke(),Ve("span",BA," [TODO: what else? e.g. review sessions, lectures, grading]")):In("",!0)])])])])]),zA]),VA,Z("div",HA,[GA,Z("p",null,[xt(" I'm based in Minneapolis"),Ke(r)?(ke(),Ve("span",WA," [TODO: and open to remote, hybrid or on-site?]")):In("",!0),xt(". ")]),Z("p",null,[xt(" You can email me at "),Z("a",{href:Ke(Xu)},Ze(Ke(dl)),9,XA),xt(". ")]),Ke(r)?(ke(),Ve("p",$A,"[TODO: link a downloadable résumé (PDF) here]")):In("",!0),Z("p",null,[xt(" Here I am on "),Z("a",{href:Ke($u)},"LinkedIn",8,qA),xt(" and "),Z("a",{href:Ke(IT)},"GitHub",8,YA),xt(". ")])])])],544)]))}}),np=mr(jA,[["__scopeId","data-v-02846dab"]]),ip=n=>/\.(mp4|webm)$/i.test(n.src),Ms=(n,e)=>e.map(({file:t,poster:i,...r})=>({...r,src:`media/${n}/${t}`,poster:i&&`media/${n}/${i}`})),KA=[{id:"moon-phases",section:"stars",title:"Lunar Phases: Let's Draw the Moon",summary:"A post about recreating the phases of the moon in code: modeling each phase as one circle cutting another, driving the motion with the tangent function, and rendering it with SVG masks.",tech:["SVG","TypeScript","Trigonometry"],links:[{label:"Read the post",href:"#/blog"}],mediaAspect:"1 / 1",media:Ms("moon-phases",[{file:"phases.mp4",poster:"phases.jpg",alt:"The moon cycling from new to full and back, one circle sliding across another",pending:!0}]),year:2024},{id:"advent-of-code-2026",section:"mountains",title:"Advent of Code 2026",summary:"My solutions to this year's Advent of Code (in progress), a yearly set of increasingly hard algorithm puzzles, with a written reflection on each day. I write them by hand to keep my fundamentals sharp.",tech:["JavaScript","Data structures & algorithms"],links:[{label:"Code",href:"https://github.com/zackstout/advent-of-code-2026"}],mediaAspect:"16 / 10",media:Ms("advent-of-code-2026",[{file:"solution.webp",alt:"One day's solution beside its written reflection",pending:!0}]),year:2026},{id:"screenfeed-editor",kind:"professional",context:"Screenfeed · 2018–2026",title:"Signage Editor",summary:"A Canva-style editor for building digital signage: drag configurable widgets onto a canvas, then connect their text and values to live data from Google Sheets or uploaded CSVs. I designed and built the data connections and their UX, and solved the tricky cases of nested, recursive widgets. The code is proprietary, so there's no repo to share.",tech:["Vue","Pinia","Recursive data structures","UX design"],links:[{label:"More on my About page",href:"#/resume"}],mediaAspect:"16 / 10",media:Ms("screenfeed-editor",[{file:"canvas.webp",alt:"The editor canvas with widgets placed on a sign, and the widget panel beside it",pending:!0},{file:"data-connection.webp",alt:"Connecting a widget's text to a column in a Google Sheet",pending:!0}])},{id:"screenfeed-intros",kind:"professional",draft:!0,context:"Screenfeed",title:"Intro Icon Animations",summary:"TODO: a sentence or two on what these are, where they played, and how they were made.",tech:[],links:[],media:[1,2,3,4,5,6].map(n=>({src:`media/screenfeed-intros/intro-${n}.mp4`,poster:`media/screenfeed-intros/intro-${n}.jpg`,alt:`TODO: describe animation ${n}`,pending:!0}))},{id:"cinematic-weather",kind:"professional",draft:!0,context:"Screenfeed · TODO: years",title:"Cinematic Weather",summary:"TODO: what the product is, who used it, and what I built: the parts I owned and the hardest problem I solved.",tech:[],links:[],mediaAspect:"16 / 9",media:[1,2].map(n=>({src:`media/cinematic-weather/clip-${n}.mp4`,poster:`media/cinematic-weather/clip-${n}.jpg`,alt:`TODO: describe clip ${n}`,pending:!0}))},{id:"bard",section:"tidepools",title:"Bard: Visualizing Shakespeare",summary:"Interactive D3 visualizations of Shakespeare's plays: who speaks when, scene by scene, and how the characters interact.",tech:["Vue","TypeScript","D3.js"],links:[{label:"Code",href:"https://github.com/zackstout/bard"}],mediaAspect:"16 / 10",media:Ms("bard",[{file:"timeline.webp",alt:"A play's speakers laid out scene by scene, showing who talks when",pending:!0},{file:"interactions.webp",alt:"A network of characters, linked by how often they speak to each other",pending:!0}])},{id:"music-theory-guitar",section:"tidepools",title:"Music Theory for Guitar",summary:"A tool for visualizing music theory on the guitar neck and finding new chord voicings. Building it taught me most of the music theory I know.",tech:["Vue","TypeScript"],links:[{label:"Code",href:"https://github.com/zackstout/Music-Theory-Guitar"}],mediaAspect:"16 / 10",media:Ms("music-theory-guitar",[{file:"fretboard.webp",alt:"A guitar neck with the notes of a chord highlighted and an alternate voicing marked",pending:!0}])},{id:"shaders",section:"depths",title:"Shader Backgrounds",summary:"The backgrounds on this site are GLSL fragment shaders rendered with Three.js. The home page is a single shader driven by scroll position, and its Reroll button reseeds the noise to make new scenery. They grew out of earlier experiments: an underwater scene, wood grain from noise, and particles tracing a Lorenz attractor.",tech:["GLSL","Three.js","WebGL"],links:[{label:"This site's shaders",href:"https://github.com/zackstout/personal-webgl/tree/master/src/components/shaders"},{label:"Experiments",href:"https://github.com/zackstout/three-shaders"}],mediaAspect:"16 / 9",media:Ms("shaders",[{file:"home-scroll.mp4",poster:"home-scroll.jpg",alt:"Scrolling the home page as the scenery shifts from section to section",pending:!0},{file:"reroll.mp4",poster:"reroll.jpg",alt:"Pressing Reroll a few times, each press reseeding the noise into new scenery",pending:!0}])}],w_=KA.filter(n=>!n.draft).map(n=>({...n,media:n.media?.filter(e=>!e.pending)})),rp=Gf.map(n=>n.id),ZA=w_.filter(n=>n.kind==="professional"),sp=w_.filter(n=>n.kind!=="professional"),JA=[{title:"Professional work",projects:ZA},{title:"From the journey",projects:sp.filter(n=>n.section).sort((n,e)=>rp.indexOf(n.section)-rp.indexOf(e.section))},{title:"More projects",projects:sp.filter(n=>!n.section).sort((n,e)=>(e.year??0)-(n.year??0))}].filter(n=>n.projects.length>0);function op(n){return n.context?n.context:Gf.find(e=>e.id===n.section)?.label??""}const QA={key:0,class:"placeholder"},e2={class:"font-bold uppercase tracking-wider"},t2={class:"path"},n2=["src","poster","aria-label","controls"],i2=["src","alt"],r2=On({__name:"MediaTile",props:{media:{},aspect:{}},setup(n){const e=n,t=Ye(null),i=Ye(!1),r=!1,s=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let o=null;return Ni(()=>{s||!t.value||(o=new IntersectionObserver(([a])=>{const l=t.value;l&&(a.isIntersecting?l.play().catch(()=>{}):l.pause())},{threshold:.25}),o.observe(t.value))}),Jr(()=>o?.disconnect()),(a,l)=>Ke(r)||!i.value?(ke(),Ve("div",{key:0,class:"frame",style:Oo({aspectRatio:e.aspect??"1 / 1"})},[e.media.pending||i.value?(ke(),Ve("div",QA,[Z("div",e2,Ze(Ke(ip)(e.media)?"Video":"Screenshot")+Ze(i.value&&!e.media.pending?" missing":""),1),Z("div",null,Ze(e.media.alt),1),Z("div",t2,Ze(e.media.src),1)])):Ke(ip)(e.media)?(ke(),Ve("video",{key:1,ref_key:"video",ref:t,src:e.media.src,poster:e.media.poster,"aria-label":e.media.alt,controls:Ke(s),muted:"",loop:"",playsinline:"",preload:"metadata",onError:l[0]||(l[0]=c=>i.value=!0)},null,40,n2)):(ke(),Ve("img",{key:2,src:e.media.src,alt:e.media.alt,loading:"lazy",decoding:"async",onError:l[1]||(l[1]=c=>i.value=!0)},null,40,i2))],4)):In("",!0)}}),s2=mr(r2,[["__scopeId","data-v-672829ae"]]),T_=n=>(js("data-v-fe4c75f1"),n=n(),Ks(),n),o2={class:"w-full h-full relative"},a2=T_(()=>Z("div",{class:"text-4xl uppercase font-bold mb-6"},"Projects",-1)),l2=T_(()=>Z("p",{class:"max-w-3xl mb-8"},[xt(" Professional work first, then personal projects, each tied to a section of the story on the "),Z("a",{href:"#start"},"home page"),xt(". More experiments are on my "),Z("a",{href:"https://github.com/zackstout",target:"_blank",rel:"noopener"},"GitHub"),xt(". ")],-1)),c2={class:"text-lg uppercase font-bold mt-10 mb-4"},u2={class:"flex flex-col space-y-5"},f2=["id"],d2={key:0,class:"text-xs uppercase tracking-wider opacity-60"},h2={class:"text-base font-bold"},p2={key:2,class:"flex flex-wrap gap-2"},m2={key:3,class:"flex flex-wrap gap-x-5 gap-y-1"},g2=["href","target","rel"],_2=On({__name:"Projects",setup(n){const e=Ye(0),t=Ye(null);function i(a){const l=t.value?.getBoundingClientRect().height;e.value=a.target?.scrollTop/l}const r=a=>!a.startsWith("#"),s=a=>(a.mediaAspect??"1 / 1")==="1 / 1",o=a=>Math.min(a.media?.length??1,s(a)?3:2);return(a,l)=>(ke(),Ve("div",o2,[Nt(qo,{progress:e.value,page:"projects"},null,8,["progress"]),Z("div",{class:"top-padding w-full h-full flex justify-start items-start pb-24 flex-col space-y-2 overflow-scroll absolute inset-0 z-[5] main fade-under-header",ref_key:"mainContent",ref:t,onScroll:i},[a2,l2,(ke(!0),Ve(yt,null,ri(Ke(JA),(c,u)=>(ke(),Ve("section",{key:c.title,class:"w-full max-w-3xl mb-12"},[Z("hr",{class:Mn(["divider",{"mt-8":u>0}])},null,2),Z("div",c2,Ze(c.title),1),Z("div",u2,[(ke(!0),Ve(yt,null,ri(c.projects,f=>(ke(),Ve("article",{id:f.id,key:f.id,class:"card"},[Ke(op)(f)?(ke(),Ve("div",d2,Ze(Ke(op)(f)),1)):In("",!0),Z("div",h2,Ze(f.title),1),Z("p",null,Ze(f.summary),1),f.media?.length?(ke(),Ve("div",{key:1,class:Mn(["media-grid",[`cols-${o(f)}`,{square:s(f)}]])},[(ke(!0),Ve(yt,null,ri(f.media,d=>(ke(),wl(s2,{key:d.src,media:d,aspect:f.mediaAspect},null,8,["media","aspect"]))),128))],2)):In("",!0),f.tech.length?(ke(),Ve("div",p2,[(ke(!0),Ve(yt,null,ri(f.tech,d=>(ke(),Ve("span",{key:d,class:"tag"},Ze(d),1))),128))])):In("",!0),f.links.length?(ke(),Ve("div",m2,[(ke(!0),Ve(yt,null,ri(f.links,d=>(ke(),Ve("a",{key:d.href,href:d.href,target:r(d.href)?"_blank":void 0,rel:r(d.href)?"noopener":void 0},Ze(d.label)+" →",9,g2))),128))])):In("",!0)],8,f2))),128))])]))),128))],544)]))}}),ap=mr(_2,[["__scopeId","data-v-fe4c75f1"]]),v2={class:"w-full h-full flex justify-start items-start p-40"},x2=Z("div",{class:"text-5xl uppercase font-bold"},"Oops! not found",-1),y2=[x2],S2=On({__name:"NotFound",setup(n){return(e,t)=>(ke(),Ve("div",v2,y2))}});function A_(n){let e=n*2654435769;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var M2=`varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,b2=`uniform sampler2D uState;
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
}`,E2=`uniform sampler2D uState;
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
}`,w2=`uniform sampler2D uState;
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
}`,T2=`uniform sampler2D uRoles;
uniform float uN;
uniform vec3 uGround;
uniform vec3 uCourt;
uniform vec3 uWall;
uniform vec3 uRoof;

uniform vec3 uNew;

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
    color = uGround;
  } else if (role < 0.375) {
    
    color = uCourt * (1.0 + grain * 0.25);
  } else {
    color = (role < 0.625 ? uWall : uRoof) * (1.0 + grain * 0.08);
    
    if (roles.b > 0.5) color = mix(uNew, color, smoothstep(0.0, 10.0, age));
  }

  gl_FragColor = vec4(color, 1.0);
}`;const C_=n=>(js("data-v-358c8d57"),n=n(),Ks(),n),A2={class:"w-full h-full relative"},C2=C_(()=>Z("div",{class:"text-4xl uppercase font-bold mb-2"},"Villages",-1)),R2=C_(()=>Z("p",{class:"max-w-2xl mb-6 opacity-80"}," A town that builds itself. Every cell follows the same rule and only looks at its eight neighbors. Click or drag on the map to found a settlement. ",-1)),P2={class:"w-full max-w-2xl"},L2={class:"flex flex-wrap gap-2 mb-3",role:"group","aria-label":"Rule"},I2=["aria-pressed","title","onClick"],D2=["aria-label"],U2={class:"flex flex-wrap items-center gap-2 mt-3"},F2={class:"ml-auto text-xs opacity-60 tabular-nums"},Hn=192,N2=12,Lc=400,O2=150,k2="anneal",B2=On({__name:"Villages",setup(n){const e=[{id:"walled",name:"Walled Cities",birth:[4,5,6,7,8],survive:[2,3,4,5],blurb:"B45678/S2345",seeding:{count:16,radius:[6,14],density:[.5,.6]}},{id:"coral",name:"Coral",birth:[3],survive:[4,5,6,7,8],blurb:"B3/S45678",seeding:{count:12,radius:[4,10],density:[.45,.6]}},{id:"maze",name:"Maze",birth:[3],survive:[1,2,3,4,5],blurb:"B3/S12345",seeding:{count:5,radius:[3,6],density:[.4,.5]}},{id:"daynight",name:"Day & Night",birth:[3,6,7,8],survive:[3,4,6,7,8],blurb:"B3678/S34678",seeding:{count:7,radius:[18,34],density:[.48,.55]}},{id:"anneal",name:"Islands",birth:[4,6,7,8],survive:[3,5,6,7,8],blurb:"B4678/S35678",seeding:{count:30,radius:[5,20],density:[.3,.55]}}],t=M=>M.reduce((y,R)=>y|1<<R,0),i=window.matchMedia("(prefers-reduced-motion: reduce)").matches,r=Ye(0),s=Ye(null),o=Ye(null),a=Ye(Math.max(0,e.findIndex(M=>M.id===k2))),l=Ri(()=>e[a.value]),c=Ye(!i),u=Ye(0),f=Ye(1);function d(M){const y=s.value?.getBoundingClientRect().height??1;r.value=M.target.scrollTop/y}let p,v,g,m,h,x,_=null,S=null,T=0,E=0,A=0;const P=()=>new lr(Hn,Hn,{minFilter:sn,magFilter:sn,depthBuffer:!1}),b=(M,y)=>new Yn({vertexShader:M2,fragmentShader:M,uniforms:y}),w=b(b2,{uState:{value:null},uN:{value:Hn},uBirth:{value:0},uSurvive:{value:0}}),I=b(E2,{uState:{value:null},uN:{value:Hn},uCenter:{value:new nt},uRadius:{value:6},uDensity:{value:.5},uSalt:{value:0}}),Y=b(w2,{uState:{value:null},uN:{value:Hn}}),V=b(T2,{uRoles:{value:null},uN:{value:Hn},uGround:{value:new Xe},uCourt:{value:new Xe},uWall:{value:new Xe},uRoof:{value:new Xe},uNew:{value:new Xe}}),K={dark:{ground:"#141519",court:"#f0b45c",wall:"#a49c90",roof:"#4c4741"},light:{ground:"#ebe7df",court:"#e39a3b",wall:"#5d554c",roof:"#b3a693"}};function ie(M,y){const R=parseInt(y.slice(1),16);M.setRGB((R>>16&255)/255,(R>>8&255)/255,(R&255)/255)}function $(){const M=Gt.value.mode,y=K[M],R=V.uniforms;ie(R.uGround.value,y.ground),ie(R.uCourt.value,y.court),ie(R.uWall.value,y.wall),ie(R.uRoof.value,y.roof),R.uNew.value.copy(vo("projects",M).center)}function te(){w.uniforms.uBirth.value=t(l.value.birth),w.uniforms.uSurvive.value=t(l.value.survive)}const B=()=>h[0];function fe(M,y){m.material=M,p.setRenderTarget(y),p.render(v,g)}function pe(M){M.uniforms.uState.value=h[0].texture,fe(M,h[1]),h.reverse()}function ge(){pe(w),u.value+=1}function Se(){Y.uniforms.uState.value=B().texture,fe(Y,x),V.uniforms.uRoles.value=x.texture,fe(V,null)}function Ge(M,y,R,k){const H=I.uniforms;H.uCenter.value.set(M,y),H.uRadius.value=R,H.uDensity.value=k,H.uSalt.value=A=(A+1)%1e3,pe(I)}function J(){for(const M of h)p.setRenderTarget(M),p.setClearColor(0,0),p.clear()}function ue(){if(i){for(let M=0;M<O2;M++)ge();T=0}else T=Lc;Se()}function _e(){const M=A_(f.value);J(),u.value=0;const y=Hn*.12,{count:R,radius:k,density:H}=l.value.seeding,W=([re,se])=>re+M()*(se-re);for(let re=0;re<R;re++){const se=y+M()*(Hn-2*y),ae=y+M()*(Hn-2*y);Ge(se,ae,W(k),W(H))}ue()}function ve(){f.value+=1,_e()}function Le(){c.value=!1,ge(),Se()}function Re(){c.value=!c.value,c.value&&T===0&&(T=Lc)}function Ie(M){a.value=M,te(),_e()}function We(M){_=requestAnimationFrame(We),!(!c.value||T<=0)&&(M-E<1e3/N2||(E=M,ge(),T-=1,Se()))}let U=!1,L=null;function D(M){const y=M.currentTarget.getBoundingClientRect();return{x:(M.clientX-y.left)/y.width*Hn,y:(1-(M.clientY-y.top)/y.height)*Hn}}function q(M){const y=D(M);L&&Math.hypot(y.x-L.x,y.y-L.y)<4||(L=y,Ge(y.x,y.y,5,.55),i?Se():(T=Lc,c.value||Se()))}function j(M){U=!0,L=null,M.currentTarget.setPointerCapture(M.pointerId),q(M)}function N(M){U&&q(M)}function O(){U=!1}function F(){if(!o.value)return;const M=o.value.clientWidth;p.setSize(M,M,!1),Se()}return Ni(()=>{if(!o.value)return;const M=document.createElement("canvas");M.className="map-canvas",o.value.appendChild(M),p=new bf({canvas:M,antialias:!1}),p.setPixelRatio(Math.min(window.devicePixelRatio,2)),p.autoClear=!1,v=new Ef,g=new Xm(-1,1,1,-1,0,1),m=new Dn(new es(2,2),w),v.add(m),h=[P(),P()],x=P(),$(),te(),F(),_e(),S=new ResizeObserver(F),S.observe(o.value),_=requestAnimationFrame(We)}),Ai(Gt,()=>{$(),p&&Se()}),Jr(()=>{_!=null&&cancelAnimationFrame(_),S?.disconnect(),h?.forEach(M=>M.dispose()),x?.dispose(),m?.geometry.dispose(),[w,I,Y,V].forEach(M=>M.dispose()),p?.dispose()}),(M,y)=>(ke(),Ve("div",A2,[Nt(qo,{progress:r.value,page:"projects"},null,8,["progress"]),Z("div",{class:"top-padding w-full h-full flex justify-start items-start pb-24 flex-col overflow-scroll absolute inset-0 z-[5] main fade-under-header",ref_key:"mainContent",ref:s,onScroll:d},[C2,R2,Z("div",P2,[Z("div",L2,[(ke(),Ve(yt,null,ri(e,(R,k)=>Z("button",{key:R.id,class:Mn(["btn",{active:k===a.value}]),"aria-pressed":k===a.value,title:R.blurb,onClick:H=>Ie(k)},Ze(R.name),11,I2)),64))]),Z("div",{ref_key:"mapEl",ref:o,class:"map",onPointerdown:j,onPointermove:N,onPointerup:O,onPointercancel:O,role:"img","aria-label":`Town map grown by the ${l.value.name} rule`},null,40,D2),Z("div",U2,[Z("button",{class:"btn",onClick:Re},Ze(c.value?"Pause":"Play"),1),Z("button",{class:"btn",onClick:Le},"Step"),Z("button",{class:"btn",onClick:_e},"Reset"),Z("button",{class:"btn",onClick:ve},"Reroll"),Z("span",F2,Ze(l.value.blurb)+" · generation "+Ze(u.value),1)])])],544)]))}}),lp=mr(B2,[["__scopeId","data-v-358c8d57"]]),R_=Math.PI/180,P_=Math.sqrt(2*Math.PI/Math.sqrt(3));function z2(n,e){const t=[];for(let i=0;i<e;i++){const r=Math.sqrt(i+.5),s=i*n*R_;t.push({x:r*Math.cos(s),y:r*Math.sin(s)})}return t}let $r=new Float64Array(0),Ys=new Float64Array(0),Lr=new Float64Array(0);function L_(n,e){$r.length<e&&($r=new Float64Array(e),Ys=new Float64Array(e),Lr=new Float64Array(e));for(let t=0;t<e;t++){const i=Math.sqrt(t+.5),r=t*n*R_;$r[t]=i*Math.cos(r),Ys[t]=i*Math.sin(r)}}function I_(n,e){L_(n,e);let t=1/0;for(let i=1;i<e;i++){const r=$r[i],s=Ys[i];for(let o=0;o<i;o++){const a=$r[o]-r,l=Ys[o]-s,c=a*a+l*l;c<t&&(t=c)}}return Math.sqrt(t)/P_}function V2(n,e){L_(n,e),Lr.fill(1/0,0,e);for(let i=1;i<e;i++)for(let r=0;r<i;r++){const s=$r[r]-$r[i],o=Ys[r]-Ys[i],a=s*s+o*o;a<Lr[r]&&(Lr[r]=a),a<Lr[i]&&(Lr[i]=a)}const t=new Float64Array(e);for(let i=0;i<e;i++)t[i]=Math.sqrt(Lr[i])/P_;return t}const Ar=180*(3-Math.sqrt(5)),Wa={population:50,seedsStart:30,seeds:300,growGenerations:100,elite:2,tournament:3,mutation:6,mutationFloor:.02,mutationDecay:.94};function H2(n){const e=(n%360+360)%360;return e>180?360-e:e}function D_(n){return n.sort((e,t)=>t.fitness-e.fitness)}function qu(n,e){return{theta:n,fitness:I_(n,e)}}function U_(n,e){const t=e.growGenerations>0?Math.min(1,n/e.growGenerations):1;return Math.round(e.seedsStart+(e.seeds-e.seedsStart)*t)}function G2(n){return Math.sqrt(-2*Math.log(1-n()))*Math.cos(2*Math.PI*n())}function cp(n,e=Wa){const t=A_(n),i=U_(0,e),r=[];for(let s=0;s<e.population;s++)r.push(qu(t()*180,i));return{settings:e,generation:0,seeds:i,plants:D_(r),mutation:e.mutation,random:t}}function up(n){let e=n.plants[Math.floor(n.random()*n.plants.length)];for(let t=1;t<n.settings.tournament;t++){const i=n.plants[Math.floor(n.random()*n.plants.length)];i.fitness>e.fitness&&(e=i)}return e}function W2(n){const{settings:e,random:t}=n,i=U_(n.generation+1,e),r=n.plants.slice(0,e.elite),s=i===n.seeds?r:r.map(o=>qu(o.theta,i));for(;s.length<e.population;){const o=up(n).theta,a=up(n).theta,l=-.25+1.5*t(),c=o+(a-o)*l+G2(t)*n.mutation;s.push(qu(H2(c),i))}return{...n,generation:n.generation+1,seeds:i,plants:D_(s),mutation:Math.max(e.mutationFloor,n.mutation*e.mutationDecay)}}function X2(n){const e=n.plants[0],t=n.plants.reduce((i,r)=>i+r.theta,0)/n.plants.length;return{generation:n.generation,seeds:n.seeds,bestTheta:e.theta,bestFitness:e.fitness,meanTheta:t}}const Wf=n=>(js("data-v-c2e369eb"),n=n(),Ks(),n),$2={class:"w-full h-full relative"},q2=Wf(()=>Z("div",{class:"text-4xl uppercase font-bold mb-2"},"Phyllotaxis",-1)),Y2=Wf(()=>Z("p",{class:"max-w-2xl mb-6 opacity-80"}," Sunflowers turn about 137.5° between one seed and the next. Here, each plant's DNA is just that angle, and the plants whose seeds pack tightest get to breed. Nobody tells them about the golden ratio. ",-1)),j2={class:"w-full max-w-5xl"},K2={class:"flex flex-wrap items-center gap-2 mb-4"},Z2=["disabled"],J2=["disabled"],Q2={class:"flex gap-1 ml-2",role:"group","aria-label":"Speed"},eC=["aria-pressed","onClick"],tC={class:"flex flex-wrap items-center gap-x-6 gap-y-2 mb-6 text-sm"},nC={class:"flex items-center gap-2"},iC={class:"tabular-nums w-8"},rC={class:"flex items-center gap-2"},sC={class:"grid gap-8 md:grid-cols-2"},oC=["aria-label"],aC={class:"caption"},lC={class:"text-base opacity-100"},cC={class:"tabular-nums font-bold"},uC=Wf(()=>Z("span",{class:"block"},"Pink seeds are crowded by a neighbor.",-1)),fC={class:"flex flex-col gap-6"},dC={class:"caption"},hC={class:"caption"},pC=["aria-label"],mC={class:"caption"},gC={class:"mt-8"},_C={class:"caption"},Ca=150,Ic=.05,vC=4,xC=On({__name:"Phyllotaxis",setup(n){const e=[{label:"Slow",rate:2},{label:"Medium",rate:6},{label:"Fast",rate:24}],t=window.matchMedia("(prefers-reduced-motion: reduce)").matches,i=Ye(0),r=Ye(null),s=Ye(null),o=Ye(null),a=Ye(null),l=Ye(null),c=Ye(null),u=Ye(1),f=Ye(!t),d=Ye(1),p=Ye(Wa.seeds),v=Ye(!0),g=Mv(cp(u.value,_())),m=xl([]),h=Ri(()=>g.value.plants[0]),x=Ri(()=>g.value.generation>=Ca);function _(){return{...Wa,seeds:p.value,seedsStart:v.value?Math.min(Wa.seedsStart,p.value):p.value}}function S(N){const O=r.value?.getBoundingClientRect().height??1;i.value=N.target.scrollTop/O}function T(){const N=X2(g.value);m.push({best:N.bestTheta,mean:N.meanTheta,mutation:g.value.mutation})}function E(){g.value=cp(u.value,_()),m.splice(0),T(),ie(g.value.seeds),f.value=!t,We()}function A(){u.value+=1,E()}function P(){x.value||(g.value=W2(g.value),T())}function b(){f.value=!1,P(),We()}function w(){for(f.value=!1;!x.value;)P();We()}function I(){x.value?E():f.value=!f.value}Ai([p,v],E);const Y=Math.round(180/Ic)+1;let V=null,K=null;function ie(N,O=!1){V?.seeds===N||K?.seeds===N||(K={seeds:N,fitness:new Float32Array(Y),next:0},O&&$(1/0))}function $(N){if(!K)return!1;const O=performance.now()+N;for(;K.next<Y;)if(K.fitness[K.next]=I_(K.next*Ic,K.seeds),K.next++,!(K.next&15)&&performance.now()>O)return!1;return V={seeds:K.seeds,fitness:K.fitness,max:K.fitness.reduce((F,M)=>Math.max(F,M),0)},K=null,!0}function te(){const N=Gt.value.mode,O=vo("projects",N);return{ink:r.value?getComputedStyle(r.value).color:"#888",seed:N==="dark"?"#9cc46b":"#4b7d35",crowded:`#${O.center.getHexString()}`,golden:`#${O.edge.getHexString()}`}}function B(N){if(!N)return null;const O=Math.min(window.devicePixelRatio,2),F=N.clientWidth,M=N.clientHeight;(N.width!==Math.round(F*O)||N.height!==Math.round(M*O))&&(N.width=Math.round(F*O),N.height=Math.round(M*O));const y=N.getContext("2d");return y.setTransform(O,0,0,O,0,0),y.clearRect(0,0,F,M),{ctx:y,w:F,h:M}}const fe=Math.sqrt(2*Math.PI/Math.sqrt(3))*.92;function pe(N,O,F,M,y,R,k){const H=R/(Math.sqrt(F)+fe/2),W=fe/2*H;z2(O,F).forEach((re,se)=>{N.fillStyle=k(se),N.beginPath(),N.arc(M+re.x*H,y+re.y*H,W,0,Math.PI*2),N.fill()})}function ge(N,O,F){const M=parseInt(N.slice(1),16),y=parseInt(O.slice(1),16),R=k=>Math.round((M>>k&255)*(1-F)+(y>>k&255)*F);return`rgb(${R(16)}, ${R(8)}, ${R(0)})`}function Se(N){const O=B(s.value);if(!O)return;const{theta:F}=h.value,M=g.value.seeds,y=V2(F,M),R=Array.from(y,H=>ge(N.crowded,N.seed,Math.min(1,Math.max(0,(H-.45)/.4)))),k=Math.min(O.w,O.h);pe(O.ctx,F,M,O.w/2,O.h/2,k/2-6,H=>R[H])}function Ge(N){const O=B(o.value);if(!O)return;const F=g.value.plants,M=10,y=Math.ceil(F.length/M),R=Math.min(O.w/M,O.h/y),k=(O.w-R*M)/2;F.forEach((H,W)=>{const re=k+W%M*R+R/2,se=Math.floor(W/M)*R+R/2;pe(O.ctx,H.theta,g.value.seeds,re,se,R/2-3,()=>N.seed)})}const J={left:8,right:8,top:10,bottom:22};function ue(N,O,F,M,y){N.fillStyle=O.ink,N.font="11px sans-serif",N.globalAlpha=.6;for(const R of[0,45,90,135,180])N.textAlign=R===0?"left":R===180?"right":"center",N.fillText(`${R}°`,y(R),M-6);N.globalAlpha=.25,N.fillRect(J.left,M-J.bottom,F-J.left-J.right,1),N.globalAlpha=1}function _e(N,O,F,M,y){N.strokeStyle=O.golden,N.lineWidth=1,N.setLineDash([3,3]),N.beginPath(),N.moveTo(F,M),N.lineTo(F,y),N.stroke(),N.setLineDash([])}function ve(N){const O=B(a.value);if(!O||!V)return;const{ctx:F,w:M,h:y}=O,R=re=>J.left+re/180*(M-J.left-J.right),k=y-J.bottom,H=re=>k-re/V.max*(k-J.top);ue(F,N,M,y,R),_e(F,N,R(Ar),J.top,k),F.fillStyle=N.seed,F.globalAlpha=.35;const W=new Float32Array(Math.ceil(M)+1);V.fitness.forEach((re,se)=>{const ae=Math.round(R(se*Ic));re>W[ae]&&(W[ae]=re)}),F.beginPath(),F.moveTo(R(0),k);for(let re=Math.round(R(0));re<=Math.round(R(180));re++)F.lineTo(re,H(W[re]));F.lineTo(R(180),k),F.closePath(),F.fill(),F.globalAlpha=1,F.fillStyle=N.crowded,F.strokeStyle=N.ink,F.lineWidth=1;for(const re of g.value.plants)F.beginPath(),F.arc(R(re.theta),Math.max(J.top,H(re.fitness)),3.5,0,Math.PI*2),F.fill(),F.globalAlpha=.5,F.stroke(),F.globalAlpha=1}function Le(N){const O=B(l.value);if(!O)return;const{ctx:F,w:M,h:y}=O,R=6,k=y-6,H=34,W=ae=>H+ae/Ca*(M-H-J.right),re=ae=>k-ae/180*(k-R);F.fillStyle=N.ink,F.font="11px sans-serif",F.textAlign="right",F.globalAlpha=.6;for(const ae of[0,90,180])F.fillText(`${ae}°`,H-6,re(ae)+4);F.globalAlpha=1,F.strokeStyle=N.golden,F.setLineDash([3,3]),F.beginPath(),F.moveTo(H,re(Ar)),F.lineTo(M-J.right,re(Ar)),F.stroke(),F.setLineDash([]);const se=(ae,ye,oe,de)=>{F.strokeStyle=ye,F.globalAlpha=oe,F.lineWidth=de,F.beginPath(),m.forEach((Be,Pe)=>Pe?F.lineTo(W(Pe),re(Be[ae])):F.moveTo(W(Pe),re(Be[ae]))),F.stroke(),F.globalAlpha=1};se("mean",N.ink,.35,1.5),se("best",N.seed,1,2)}const Re=[100,10,1,.1,.01,.001];function Ie(N){const O=B(c.value);if(!O)return;const{ctx:F,w:M,h:y}=O,R=6,k=y-6,H=34,W=Math.log10(Re[0]),re=Math.log10(Re[Re.length-1]),se=oe=>H+oe/Ca*(M-H-J.right),ae=oe=>{const de=Math.log10(Math.min(Re[0],Math.max(Re[Re.length-1],oe)));return R+(W-de)/(W-re)*(k-R)};F.font="11px sans-serif",F.textAlign="right",Re.forEach((oe,de)=>{F.fillStyle=N.ink,F.globalAlpha=.1,F.fillRect(H,Math.round(ae(oe)),M-H-J.right,1),de%2===0&&(F.globalAlpha=.6,F.fillText(`${oe}°`,H-6,ae(oe)+4))}),F.globalAlpha=1;const ye=(oe,de,Be,Pe,be)=>{F.strokeStyle=de,F.globalAlpha=Be,F.lineWidth=Pe,F.setLineDash(be),F.beginPath(),m.forEach((Ue,Ae)=>Ae?F.lineTo(se(Ae),ae(oe(Ue))):F.moveTo(se(Ae),ae(oe(Ue)))),F.stroke(),F.setLineDash([]),F.globalAlpha=1};ye(oe=>oe.mutation,N.ink,.4,1.5,[3,3]),ye(oe=>Math.abs(oe.best-Ar),N.seed,1,2,[])}function We(){const N=te();Se(N),Ge(N),ve(N),Le(N),Ie(N)}let U=null,L=0;function D(N){U=requestAnimationFrame(D);let O=!1;if(!K&&V&&V.seeds!==g.value.seeds&&ie(g.value.seeds),$(vC)){const F=te();ve(F)}f.value&&!x.value&&N-L>=1e3/e[d.value].rate&&(L=N,P(),O=!0,x.value&&(f.value=!1)),O&&We()}let q=null;Ni(()=>{T(),ie(g.value.seeds,!0),We(),q=new ResizeObserver(()=>We()),[s,o,a,l,c].forEach(N=>N.value&&q.observe(N.value)),U=requestAnimationFrame(D)}),Ai(Gt,()=>af(We)),Jr(()=>{U!=null&&cancelAnimationFrame(U),q?.disconnect()});const j=(N,O=3)=>N.toFixed(O);return(N,O)=>(ke(),Ve("div",$2,[Nt(qo,{progress:i.value,page:"projects"},null,8,["progress"]),Z("div",{class:"top-padding w-full h-full flex justify-start items-start pb-24 flex-col overflow-scroll absolute inset-0 z-[5] main fade-under-header",ref_key:"mainContent",ref:r,onScroll:S},[q2,Y2,Z("div",j2,[Z("div",K2,[Z("button",{class:"btn",onClick:I},Ze(x.value?"Run again":f.value?"Pause":"Play"),1),Z("button",{class:"btn",disabled:x.value,onClick:b},"Step",8,Z2),Z("button",{class:"btn",disabled:x.value,onClick:w},"Skip to end",8,J2),Z("button",{class:"btn",onClick:E},"Restart"),Z("button",{class:"btn",onClick:A},"New run"),Z("div",Q2,[(ke(),Ve(yt,null,ri(e,(F,M)=>Z("button",{key:F.label,class:Mn(["btn",{active:M===d.value}]),"aria-pressed":M===d.value,onClick:y=>d.value=M},Ze(F.label),11,eC)),64))])]),Z("div",tC,[Z("label",nC,[xt(" Seeds in a full-grown head "),ld(Z("input",{"onUpdate:modelValue":O[0]||(O[0]=F=>p.value=F),type:"range",min:"30",max:"400",step:"10"},null,512),[[rx,p.value,void 0,{number:!0}]]),Z("span",iC,Ze(p.value),1)]),Z("label",rC,[ld(Z("input",{"onUpdate:modelValue":O[1]||(O[1]=F=>v.value=F),type:"checkbox"},null,512),[[sx,v.value]]),xt(" Start with small heads (30 seeds) and grow them ")])]),Z("div",sC,[Z("figure",null,[Z("canvas",{ref_key:"headCanvas",ref:s,class:"w-full aspect-square",role:"img","aria-label":`Best flower head: ${j(h.value.theta)} degrees between seeds`},null,8,oC),Z("figcaption",aC,[Z("div",lC,[xt(" Best: "),Z("span",cC,Ze(j(h.value.theta))+"°",1)]),xt(" Seeds pack "+Ze(Math.round(h.value.fitness*100))+"% as far apart as a perfect honeycomb · "+Ze(g.value.seeds)+" seeds · generation "+Ze(g.value.generation)+" of "+Ze(Ca)+" ",1),uC])]),Z("div",fC,[Z("figure",null,[Z("canvas",{ref_key:"gridCanvas",ref:o,class:"w-full aspect-[2/1]",role:"img","aria-label":"Every plant in the population"},null,512),Z("figcaption",dC," The population, fittest first. Mutation: ±"+Ze(j(g.value.mutation,2))+"° ",1)]),Z("figure",null,[Z("canvas",{ref_key:"historyCanvas",ref:l,class:"w-full h-28",role:"img","aria-label":"Best and average angle by generation"},null,512),Z("figcaption",hC," Best angle (green) and average angle (faint) by generation. Dashed: the golden angle, "+Ze(j(Ke(Ar)))+"°. ",1),Z("canvas",{ref_key:"zoomCanvas",ref:c,class:"w-full h-24 mt-3",role:"img","aria-label":`Best plant's distance from the golden angle: ${j(Math.abs(h.value.theta-Ke(Ar)))} degrees`},null,8,pC),Z("figcaption",mC," Zoomed in: how far the best plant is from the golden angle (green, log scale), and the mutation size (dashed). Now "+Ze(j(Math.abs(h.value.theta-Ke(Ar))))+"° away. ",1)])])]),Z("figure",gC,[Z("canvas",{ref_key:"landscapeCanvas",ref:a,class:"w-full h-44",role:"img","aria-label":"How well seeds pack at every angle from 0 to 180 degrees, with the population marked"},null,512),Z("figcaption",_C," The landscape: how well "+Ze(g.value.seeds)+" seeds pack at every angle from 0° to 180°. The GA never sees this curve, only the scores of its own plants (the dots). ",1)])])],544)]))}}),fp=mr(xC,[["__scopeId","data-v-c2e369eb"]]),yC={class:"w-full h-full relative"},SC=On({__name:"App",setup(n){const e=["start","stars","mountains","forests","villages","tidepools","depths"],t={"/":Pc,"/resume":np,"/blog":tp,"/projects":ap,"/villages":lp,"/phyllotaxis":fp},i=Ye(window.location.hash);window.addEventListener("hashchange",()=>{i.value=window.location.hash});const r=Ri(()=>{const a=t[i.value.slice(1)||"/"];return a||(e.some(l=>i.value.includes(l))?Pc:S2)}),s=[np,tp,ap,lp,fp],o=Ri(()=>s.includes(r.value)?"theme":r.value===Pc?"reroll":null);return h0(()=>{const a=s.includes(r.value)?Gt.value.mode:"dark";document.documentElement.dataset.mode=a}),(a,l)=>(ke(),Ve("div",yC,[(ke(),wl(Hv(r.value))),Nt(AT,{"bg-action":o.value},null,8,["bg-action"])]))}});let Dc;const MC=()=>(Dc||(Dc=cx(SC),Dc.mount("#app")),Promise.resolve());MC();
