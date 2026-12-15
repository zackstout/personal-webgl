(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/**
* @vue/shared v3.4.34
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**//*! #__NO_SIDE_EFFECTS__ */function au(i,e){const t=new Set(i.split(","));return n=>t.has(n)}const ut={},ls=[],wn=()=>{},r_=()=>!1,Fa=i=>i.charCodeAt(0)===111&&i.charCodeAt(1)===110&&(i.charCodeAt(2)>122||i.charCodeAt(2)<97),lu=i=>i.startsWith("onUpdate:"),Vt=Object.assign,cu=(i,e)=>{const t=i.indexOf(e);t>-1&&i.splice(t,1)},s_=Object.prototype.hasOwnProperty,$e=(i,e)=>s_.call(i,e),Be=Array.isArray,cs=i=>Na(i)==="[object Map]",ad=i=>Na(i)==="[object Set]",ze=i=>typeof i=="function",Mt=i=>typeof i=="string",$i=i=>typeof i=="symbol",dt=i=>i!==null&&typeof i=="object",ld=i=>(dt(i)||ze(i))&&ze(i.then)&&ze(i.catch),cd=Object.prototype.toString,Na=i=>cd.call(i),o_=i=>Na(i).slice(8,-1),ud=i=>Na(i)==="[object Object]",uu=i=>Mt(i)&&i!=="NaN"&&i[0]!=="-"&&""+parseInt(i,10)===i,Xs=au(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),Oa=i=>{const e=Object.create(null);return t=>e[t]||(e[t]=i(t))},a_=/-(\w)/g,zn=Oa(i=>i.replace(a_,(e,t)=>t?t.toUpperCase():"")),l_=/\B([A-Z])/g,Fr=Oa(i=>i.replace(l_,"-$1").toLowerCase()),Ba=Oa(i=>i.charAt(0).toUpperCase()+i.slice(1)),al=Oa(i=>i?`on${Ba(i)}`:""),Gi=(i,e)=>!Object.is(i,e),ll=(i,...e)=>{for(let t=0;t<i.length;t++)i[t](...e)},fd=(i,e,t,n=!1)=>{Object.defineProperty(i,e,{configurable:!0,enumerable:!1,writable:n,value:t})},c_=i=>{const e=parseFloat(i);return isNaN(e)?i:e};let uf;const hd=()=>uf||(uf=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function Nr(i){if(Be(i)){const e={};for(let t=0;t<i.length;t++){const n=i[t],r=Mt(n)?d_(n):Nr(n);if(r)for(const s in r)e[s]=r[s]}return e}else if(Mt(i)||dt(i))return i}const u_=/;(?![^(]*\))/g,f_=/:([^]+)/,h_=/\/\*[^]*?\*\//g;function d_(i){const e={};return i.replace(h_,"").split(u_).forEach(t=>{if(t){const n=t.split(f_);n.length>1&&(e[n[0].trim()]=n[1].trim())}}),e}function xr(i){let e="";if(Mt(i))e=i;else if(Be(i))for(let t=0;t<i.length;t++){const n=xr(i[t]);n&&(e+=n+" ")}else if(dt(i))for(const t in i)i[t]&&(e+=t+" ");return e.trim()}const p_="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",m_=au(p_);function dd(i){return!!i||i===""}const pd=i=>!!(i&&i.__v_isRef===!0),rs=i=>Mt(i)?i:i==null?"":Be(i)||dt(i)&&(i.toString===cd||!ze(i.toString))?pd(i)?rs(i.value):JSON.stringify(i,md,2):String(i),md=(i,e)=>pd(e)?md(i,e.value):cs(e)?{[`Map(${e.size})`]:[...e.entries()].reduce((t,[n,r],s)=>(t[cl(n,s)+" =>"]=r,t),{})}:ad(e)?{[`Set(${e.size})`]:[...e.values()].map(t=>cl(t))}:$i(e)?cl(e):dt(e)&&!Be(e)&&!ud(e)?String(e):e,cl=(i,e="")=>{var t;return $i(i)?`Symbol(${(t=i.description)!=null?t:e})`:i};/**
* @vue/reactivity v3.4.34
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Nn;class __{constructor(e=!1){this.detached=e,this._active=!0,this.effects=[],this.cleanups=[],this.parent=Nn,!e&&Nn&&(this.index=(Nn.scopes||(Nn.scopes=[])).push(this)-1)}get active(){return this._active}run(e){if(this._active){const t=Nn;try{return Nn=this,e()}finally{Nn=t}}}on(){Nn=this}off(){Nn=this.parent}stop(e){if(this._active){let t,n;for(t=0,n=this.effects.length;t<n;t++)this.effects[t].stop();for(t=0,n=this.cleanups.length;t<n;t++)this.cleanups[t]();if(this.scopes)for(t=0,n=this.scopes.length;t<n;t++)this.scopes[t].stop(!0);if(!this.detached&&this.parent&&!e){const r=this.parent.scopes.pop();r&&r!==this&&(this.parent.scopes[this.index]=r,r.index=this.index)}this.parent=void 0,this._active=!1}}}function g_(i,e=Nn){e&&e.active&&e.effects.push(i)}function v_(){return Nn}let br;class fu{constructor(e,t,n,r){this.fn=e,this.trigger=t,this.scheduler=n,this.active=!0,this.deps=[],this._dirtyLevel=4,this._trackId=0,this._runnings=0,this._shouldSchedule=!1,this._depsLength=0,g_(this,r)}get dirty(){if(this._dirtyLevel===2||this._dirtyLevel===3){this._dirtyLevel=1,Yi();for(let e=0;e<this._depsLength;e++){const t=this.deps[e];if(t.computed&&(x_(t.computed),this._dirtyLevel>=4))break}this._dirtyLevel===1&&(this._dirtyLevel=0),Ki()}return this._dirtyLevel>=4}set dirty(e){this._dirtyLevel=e?4:0}run(){if(this._dirtyLevel=0,!this.active)return this.fn();let e=Ni,t=br;try{return Ni=!0,br=this,this._runnings++,ff(this),this.fn()}finally{hf(this),this._runnings--,br=t,Ni=e}}stop(){this.active&&(ff(this),hf(this),this.onStop&&this.onStop(),this.active=!1)}}function x_(i){return i.value}function ff(i){i._trackId++,i._depsLength=0}function hf(i){if(i.deps.length>i._depsLength){for(let e=i._depsLength;e<i.deps.length;e++)_d(i.deps[e],i);i.deps.length=i._depsLength}}function _d(i,e){const t=i.get(e);t!==void 0&&e._trackId!==t&&(i.delete(e),i.size===0&&i.cleanup())}let Ni=!0,tc=0;const gd=[];function Yi(){gd.push(Ni),Ni=!1}function Ki(){const i=gd.pop();Ni=i===void 0?!0:i}function hu(){tc++}function du(){for(tc--;!tc&&nc.length;)nc.shift()()}function vd(i,e,t){if(e.get(i)!==i._trackId){e.set(i,i._trackId);const n=i.deps[i._depsLength];n!==e?(n&&_d(n,i),i.deps[i._depsLength++]=e):i._depsLength++}}const nc=[];function xd(i,e,t){hu();for(const n of i.keys()){let r;n._dirtyLevel<e&&(r??(r=i.get(n)===n._trackId))&&(n._shouldSchedule||(n._shouldSchedule=n._dirtyLevel===0),n._dirtyLevel=e),n._shouldSchedule&&(r??(r=i.get(n)===n._trackId))&&(n.trigger(),(!n._runnings||n.allowRecurse)&&n._dirtyLevel!==2&&(n._shouldSchedule=!1,n.scheduler&&nc.push(n.scheduler)))}du()}const yd=(i,e)=>{const t=new Map;return t.cleanup=i,t.computed=e,t},ic=new WeakMap,Er=Symbol(""),rc=Symbol("");function on(i,e,t){if(Ni&&br){let n=ic.get(i);n||ic.set(i,n=new Map);let r=n.get(t);r||n.set(t,r=yd(()=>n.delete(t))),vd(br,r)}}function pi(i,e,t,n,r,s){const o=ic.get(i);if(!o)return;let a=[];if(e==="clear")a=[...o.values()];else if(t==="length"&&Be(i)){const l=Number(n);o.forEach((c,u)=>{(u==="length"||!$i(u)&&u>=l)&&a.push(c)})}else switch(t!==void 0&&a.push(o.get(t)),e){case"add":Be(i)?uu(t)&&a.push(o.get("length")):(a.push(o.get(Er)),cs(i)&&a.push(o.get(rc)));break;case"delete":Be(i)||(a.push(o.get(Er)),cs(i)&&a.push(o.get(rc)));break;case"set":cs(i)&&a.push(o.get(Er));break}hu();for(const l of a)l&&xd(l,4);du()}const y_=au("__proto__,__v_isRef,__isVue"),Sd=new Set(Object.getOwnPropertyNames(Symbol).filter(i=>i!=="arguments"&&i!=="caller").map(i=>Symbol[i]).filter($i)),df=S_();function S_(){const i={};return["includes","indexOf","lastIndexOf"].forEach(e=>{i[e]=function(...t){const n=nt(this);for(let s=0,o=this.length;s<o;s++)on(n,"get",s+"");const r=n[e](...t);return r===-1||r===!1?n[e](...t.map(nt)):r}}),["push","pop","shift","unshift","splice"].forEach(e=>{i[e]=function(...t){Yi(),hu();const n=nt(this)[e].apply(this,t);return du(),Ki(),n}}),i}function M_(i){$i(i)||(i=String(i));const e=nt(this);return on(e,"has",i),e.hasOwnProperty(i)}class Md{constructor(e=!1,t=!1){this._isReadonly=e,this._isShallow=t}get(e,t,n){const r=this._isReadonly,s=this._isShallow;if(t==="__v_isReactive")return!r;if(t==="__v_isReadonly")return r;if(t==="__v_isShallow")return s;if(t==="__v_raw")return n===(r?s?F_:Td:s?wd:Ed).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(n)?e:void 0;const o=Be(e);if(!r){if(o&&$e(df,t))return Reflect.get(df,t,n);if(t==="hasOwnProperty")return M_}const a=Reflect.get(e,t,n);return($i(t)?Sd.has(t):y_(t))||(r||on(e,"get",t),s)?a:an(a)?o&&uu(t)?a:a.value:dt(a)?r?Ad(a):_u(a):a}}class bd extends Md{constructor(e=!1){super(!1,e)}set(e,t,n,r){let s=e[t];if(!this._isShallow){const l=Pr(s);if(!gs(n)&&!Pr(n)&&(s=nt(s),n=nt(n)),!Be(e)&&an(s)&&!an(n))return l?!1:(s.value=n,!0)}const o=Be(e)&&uu(t)?Number(t)<e.length:$e(e,t),a=Reflect.set(e,t,n,r);return e===nt(r)&&(o?Gi(n,s)&&pi(e,"set",t,n):pi(e,"add",t,n)),a}deleteProperty(e,t){const n=$e(e,t);e[t];const r=Reflect.deleteProperty(e,t);return r&&n&&pi(e,"delete",t,void 0),r}has(e,t){const n=Reflect.has(e,t);return(!$i(t)||!Sd.has(t))&&on(e,"has",t),n}ownKeys(e){return on(e,"iterate",Be(e)?"length":Er),Reflect.ownKeys(e)}}class b_ extends Md{constructor(e=!1){super(!0,e)}set(e,t){return!0}deleteProperty(e,t){return!0}}const E_=new bd,w_=new b_,T_=new bd(!0);const pu=i=>i,ka=i=>Reflect.getPrototypeOf(i);function Ro(i,e,t=!1,n=!1){i=i.__v_raw;const r=nt(i),s=nt(e);t||(Gi(e,s)&&on(r,"get",e),on(r,"get",s));const{has:o}=ka(r),a=n?pu:t?vu:eo;if(o.call(r,e))return a(i.get(e));if(o.call(r,s))return a(i.get(s));i!==r&&i.get(e)}function Co(i,e=!1){const t=this.__v_raw,n=nt(t),r=nt(i);return e||(Gi(i,r)&&on(n,"has",i),on(n,"has",r)),i===r?t.has(i):t.has(i)||t.has(r)}function Po(i,e=!1){return i=i.__v_raw,!e&&on(nt(i),"iterate",Er),Reflect.get(i,"size",i)}function pf(i,e=!1){!e&&!gs(i)&&!Pr(i)&&(i=nt(i));const t=nt(this);return ka(t).has.call(t,i)||(t.add(i),pi(t,"add",i,i)),this}function mf(i,e,t=!1){!t&&!gs(e)&&!Pr(e)&&(e=nt(e));const n=nt(this),{has:r,get:s}=ka(n);let o=r.call(n,i);o||(i=nt(i),o=r.call(n,i));const a=s.call(n,i);return n.set(i,e),o?Gi(e,a)&&pi(n,"set",i,e):pi(n,"add",i,e),this}function _f(i){const e=nt(this),{has:t,get:n}=ka(e);let r=t.call(e,i);r||(i=nt(i),r=t.call(e,i)),n&&n.call(e,i);const s=e.delete(i);return r&&pi(e,"delete",i,void 0),s}function gf(){const i=nt(this),e=i.size!==0,t=i.clear();return e&&pi(i,"clear",void 0,void 0),t}function Lo(i,e){return function(n,r){const s=this,o=s.__v_raw,a=nt(o),l=e?pu:i?vu:eo;return!i&&on(a,"iterate",Er),o.forEach((c,u)=>n.call(r,l(c),l(u),s))}}function Do(i,e,t){return function(...n){const r=this.__v_raw,s=nt(r),o=cs(s),a=i==="entries"||i===Symbol.iterator&&o,l=i==="keys"&&o,c=r[i](...n),u=t?pu:e?vu:eo;return!e&&on(s,"iterate",l?rc:Er),{next(){const{value:f,done:h}=c.next();return h?{value:f,done:h}:{value:a?[u(f[0]),u(f[1])]:u(f),done:h}},[Symbol.iterator](){return this}}}}function Mi(i){return function(...e){return i==="delete"?!1:i==="clear"?void 0:this}}function A_(){const i={get(s){return Ro(this,s)},get size(){return Po(this)},has:Co,add:pf,set:mf,delete:_f,clear:gf,forEach:Lo(!1,!1)},e={get(s){return Ro(this,s,!1,!0)},get size(){return Po(this)},has:Co,add(s){return pf.call(this,s,!0)},set(s,o){return mf.call(this,s,o,!0)},delete:_f,clear:gf,forEach:Lo(!1,!0)},t={get(s){return Ro(this,s,!0)},get size(){return Po(this,!0)},has(s){return Co.call(this,s,!0)},add:Mi("add"),set:Mi("set"),delete:Mi("delete"),clear:Mi("clear"),forEach:Lo(!0,!1)},n={get(s){return Ro(this,s,!0,!0)},get size(){return Po(this,!0)},has(s){return Co.call(this,s,!0)},add:Mi("add"),set:Mi("set"),delete:Mi("delete"),clear:Mi("clear"),forEach:Lo(!0,!0)};return["keys","values","entries",Symbol.iterator].forEach(s=>{i[s]=Do(s,!1,!1),t[s]=Do(s,!0,!1),e[s]=Do(s,!1,!0),n[s]=Do(s,!0,!0)}),[i,t,e,n]}const[R_,C_,P_,L_]=A_();function mu(i,e){const t=e?i?L_:P_:i?C_:R_;return(n,r,s)=>r==="__v_isReactive"?!i:r==="__v_isReadonly"?i:r==="__v_raw"?n:Reflect.get($e(t,r)&&r in n?t:n,r,s)}const D_={get:mu(!1,!1)},I_={get:mu(!1,!0)},U_={get:mu(!0,!1)};const Ed=new WeakMap,wd=new WeakMap,Td=new WeakMap,F_=new WeakMap;function N_(i){switch(i){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function O_(i){return i.__v_skip||!Object.isExtensible(i)?0:N_(o_(i))}function _u(i){return Pr(i)?i:gu(i,!1,E_,D_,Ed)}function B_(i){return gu(i,!1,T_,I_,wd)}function Ad(i){return gu(i,!0,w_,U_,Td)}function gu(i,e,t,n,r){if(!dt(i)||i.__v_raw&&!(e&&i.__v_isReactive))return i;const s=r.get(i);if(s)return s;const o=O_(i);if(o===0)return i;const a=new Proxy(i,o===2?n:t);return r.set(i,a),a}function js(i){return Pr(i)?js(i.__v_raw):!!(i&&i.__v_isReactive)}function Pr(i){return!!(i&&i.__v_isReadonly)}function gs(i){return!!(i&&i.__v_isShallow)}function Rd(i){return i?!!i.__v_raw:!1}function nt(i){const e=i&&i.__v_raw;return e?nt(e):i}function k_(i){return Object.isExtensible(i)&&fd(i,"__v_skip",!0),i}const eo=i=>dt(i)?_u(i):i,vu=i=>dt(i)?Ad(i):i;class Cd{constructor(e,t,n,r){this.getter=e,this._setter=t,this.dep=void 0,this.__v_isRef=!0,this.__v_isReadonly=!1,this.effect=new fu(()=>e(this._value),()=>sa(this,this.effect._dirtyLevel===2?2:3)),this.effect.computed=this,this.effect.active=this._cacheable=!r,this.__v_isReadonly=n}get value(){const e=nt(this);return(!e._cacheable||e.effect.dirty)&&Gi(e._value,e._value=e.effect.run())&&sa(e,4),Pd(e),e.effect._dirtyLevel>=2&&sa(e,2),e._value}set value(e){this._setter(e)}get _dirty(){return this.effect.dirty}set _dirty(e){this.effect.dirty=e}}function z_(i,e,t=!1){let n,r;const s=ze(i);return s?(n=i,r=wn):(n=i.get,r=i.set),new Cd(n,r,s||!r,t)}function Pd(i){var e;Ni&&br&&(i=nt(i),vd(br,(e=i.dep)!=null?e:i.dep=yd(()=>i.dep=void 0,i instanceof Cd?i:void 0)))}function sa(i,e=4,t,n){i=nt(i);const r=i.dep;r&&xd(r,e)}function an(i){return!!(i&&i.__v_isRef===!0)}function It(i){return H_(i,!1)}function H_(i,e){return an(i)?i:new V_(i,e)}class V_{constructor(e,t){this.__v_isShallow=t,this.dep=void 0,this.__v_isRef=!0,this._rawValue=t?e:nt(e),this._value=t?e:eo(e)}get value(){return Pd(this),this._value}set value(e){const t=this.__v_isShallow||gs(e)||Pr(e);e=t?e:nt(e),Gi(e,this._rawValue)&&(this._rawValue,this._rawValue=e,this._value=t?e:eo(e),sa(this,4))}}function Ld(i){return an(i)?i.value:i}const G_={get:(i,e,t)=>Ld(Reflect.get(i,e,t)),set:(i,e,t,n)=>{const r=i[e];return an(r)&&!an(t)?(r.value=t,!0):Reflect.set(i,e,t,n)}};function Dd(i){return js(i)?i:new Proxy(i,G_)}/**
* @vue/runtime-core v3.4.34
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Oi(i,e,t,n){try{return n?i(...n):i()}catch(r){za(r,e,t)}}function kn(i,e,t,n){if(ze(i)){const r=Oi(i,e,t,n);return r&&ld(r)&&r.catch(s=>{za(s,e,t)}),r}if(Be(i)){const r=[];for(let s=0;s<i.length;s++)r.push(kn(i[s],e,t,n));return r}}function za(i,e,t,n=!0){const r=e?e.vnode:null;if(e){let s=e.parent;const o=e.proxy,a=`https://vuejs.org/error-reference/#runtime-${t}`;for(;s;){const c=s.ec;if(c){for(let u=0;u<c.length;u++)if(c[u](i,o,a)===!1)return}s=s.parent}const l=e.appContext.config.errorHandler;if(l){Yi(),Oi(l,null,10,[i,o,a]),Ki();return}}W_(i,t,r,n)}function W_(i,e,t,n=!0){console.error(i)}let to=!1,sc=!1;const Nt=[];let qn=0;const us=[];let Pi=null,mr=0;const Id=Promise.resolve();let xu=null;function Ud(i){const e=xu||Id;return i?e.then(this?i.bind(this):i):e}function X_(i){let e=qn+1,t=Nt.length;for(;e<t;){const n=e+t>>>1,r=Nt[n],s=no(r);s<i||s===i&&r.pre?e=n+1:t=n}return e}function yu(i){(!Nt.length||!Nt.includes(i,to&&i.allowRecurse?qn+1:qn))&&(i.id==null?Nt.push(i):Nt.splice(X_(i.id),0,i),Fd())}function Fd(){!to&&!sc&&(sc=!0,xu=Id.then(Od))}function j_(i){const e=Nt.indexOf(i);e>qn&&Nt.splice(e,1)}function q_(i){Be(i)?us.push(...i):(!Pi||!Pi.includes(i,i.allowRecurse?mr+1:mr))&&us.push(i),Fd()}function vf(i,e,t=to?qn+1:0){for(;t<Nt.length;t++){const n=Nt[t];if(n&&n.pre){if(i&&n.id!==i.uid)continue;Nt.splice(t,1),t--,n()}}}function Nd(i){if(us.length){const e=[...new Set(us)].sort((t,n)=>no(t)-no(n));if(us.length=0,Pi){Pi.push(...e);return}for(Pi=e,mr=0;mr<Pi.length;mr++){const t=Pi[mr];t.active!==!1&&t()}Pi=null,mr=0}}const no=i=>i.id==null?1/0:i.id,$_=(i,e)=>{const t=no(i)-no(e);if(t===0){if(i.pre&&!e.pre)return-1;if(e.pre&&!i.pre)return 1}return t};function Od(i){sc=!1,to=!0,Nt.sort($_);try{for(qn=0;qn<Nt.length;qn++){const e=Nt[qn];e&&e.active!==!1&&Oi(e,e.i,e.i?15:14)}}finally{qn=0,Nt.length=0,Nd(),to=!1,xu=null,(Nt.length||us.length)&&Od()}}let Yt=null,Ha=null;function xa(i){const e=Yt;return Yt=i,Ha=i&&i.type.__scopeId||null,e}function Bd(i){Ha=i}function kd(){Ha=null}function Y_(i,e=Yt,t){if(!e||i._n)return i;const n=(...r)=>{n._d&&Pf(-1);const s=xa(e);let o;try{o=i(...r)}finally{xa(s),n._d&&Pf(1)}return o};return n._n=!0,n._c=!0,n._d=!0,n}function nr(i,e,t,n){const r=i.dirs,s=e&&e.dirs;for(let o=0;o<r.length;o++){const a=r[o];s&&(a.oldValue=s[o].value);let l=a.dir[n];l&&(Yi(),kn(l,t,8,[i.el,a,i,e]),Ki())}}function zd(i,e){i.shapeFlag&6&&i.component?zd(i.component.subTree,e):i.shapeFlag&128?(i.ssContent.transition=e.clone(i.ssContent),i.ssFallback.transition=e.clone(i.ssFallback)):i.transition=e}/*! #__NO_SIDE_EFFECTS__ */function Ln(i,e){return ze(i)?Vt({name:i.name},e,{setup:i}):i}const qs=i=>!!i.type.__asyncLoader,Hd=i=>i.type.__isKeepAlive;function K_(i,e){Vd(i,"a",e)}function Z_(i,e){Vd(i,"da",e)}function Vd(i,e,t=Ot){const n=i.__wdc||(i.__wdc=()=>{let r=t;for(;r;){if(r.isDeactivated)return;r=r.parent}return i()});if(Va(e,n,t),t){let r=t.parent;for(;r&&r.parent;)Hd(r.parent.vnode)&&J_(n,e,t,r),r=r.parent}}function J_(i,e,t,n){const r=Va(e,i,n,!0);Gd(()=>{cu(n[e],r)},t)}function Va(i,e,t=Ot,n=!1){if(t){const r=t[i]||(t[i]=[]),s=e.__weh||(e.__weh=(...o)=>{Yi();const a=vo(t),l=kn(e,t,i,o);return a(),Ki(),l});return n?r.unshift(s):r.push(s),s}}const yi=i=>(e,t=Ot)=>{(!ja||i==="sp")&&Va(i,(...n)=>e(...n),t)},Q_=yi("bm"),Zi=yi("m"),eg=yi("bu"),tg=yi("u"),go=yi("bum"),Gd=yi("um"),ng=yi("sp"),ig=yi("rtg"),rg=yi("rtc");function sg(i,e=Ot){Va("ec",i,e)}const og="components",Wd=Symbol.for("v-ndc");function ag(i){return Mt(i)?lg(og,i,!1)||i:i||Wd}function lg(i,e,t=!0,n=!1){const r=Yt||Ot;if(r){const s=r.type;{const a=Jg(s,!1);if(a&&(a===e||a===zn(e)||a===Ba(zn(e))))return s}const o=xf(r[i]||s[i],e)||xf(r.appContext[i],e);return!o&&n?s:o}}function xf(i,e){return i&&(i[e]||i[zn(e)]||i[Ba(zn(e))])}function ul(i,e,t,n){let r;const s=t;if(Be(i)||Mt(i)){r=new Array(i.length);for(let o=0,a=i.length;o<a;o++)r[o]=e(i[o],o,void 0,s)}else if(typeof i=="number"){r=new Array(i);for(let o=0;o<i;o++)r[o]=e(o+1,o,void 0,s)}else if(dt(i))if(i[Symbol.iterator])r=Array.from(i,(o,a)=>e(o,a,void 0,s));else{const o=Object.keys(i);r=new Array(o.length);for(let a=0,l=o.length;a<l;a++){const c=o[a];r[a]=e(i[c],c,a,s)}}else r=[];return r}function Ga(i,e,t={},n,r){if(Yt.isCE||Yt.parent&&qs(Yt.parent)&&Yt.parent.isCE)return kt("slot",t,n);let s=i[e];s&&s._c&&(s._d=!1),je();const o=s&&Xd(s(t)),a=bu(Xt,{key:(t.key||o&&o.key||`_${e}`)+(!o&&n?"_fb":"")},o||[],o&&i._===1?64:-2);return a.scopeId&&(a.slotScopeIds=[a.scopeId+"-s"]),s&&s._c&&(s._d=!0),a}function Xd(i){return i.some(e=>cp(e)?!(e.type===Wi||e.type===Xt&&!Xd(e.children)):!0)?i:null}const oc=i=>i?fp(i)?Tu(i):oc(i.parent):null,$s=Vt(Object.create(null),{$:i=>i,$el:i=>i.vnode.el,$data:i=>i.data,$props:i=>i.props,$attrs:i=>i.attrs,$slots:i=>i.slots,$refs:i=>i.refs,$parent:i=>oc(i.parent),$root:i=>oc(i.root),$emit:i=>i.emit,$options:i=>Su(i),$forceUpdate:i=>i.f||(i.f=()=>{i.effect.dirty=!0,yu(i.update)}),$nextTick:i=>i.n||(i.n=Ud.bind(i.proxy)),$watch:i=>Dg.bind(i)}),fl=(i,e)=>i!==ut&&!i.__isScriptSetup&&$e(i,e),cg={get({_:i},e){if(e==="__v_skip")return!0;const{ctx:t,setupState:n,data:r,props:s,accessCache:o,type:a,appContext:l}=i;let c;if(e[0]!=="$"){const m=o[e];if(m!==void 0)switch(m){case 1:return n[e];case 2:return r[e];case 4:return t[e];case 3:return s[e]}else{if(fl(n,e))return o[e]=1,n[e];if(r!==ut&&$e(r,e))return o[e]=2,r[e];if((c=i.propsOptions[0])&&$e(c,e))return o[e]=3,s[e];if(t!==ut&&$e(t,e))return o[e]=4,t[e];ac&&(o[e]=0)}}const u=$s[e];let f,h;if(u)return e==="$attrs"&&on(i.attrs,"get",""),u(i);if((f=a.__cssModules)&&(f=f[e]))return f;if(t!==ut&&$e(t,e))return o[e]=4,t[e];if(h=l.config.globalProperties,$e(h,e))return h[e]},set({_:i},e,t){const{data:n,setupState:r,ctx:s}=i;return fl(r,e)?(r[e]=t,!0):n!==ut&&$e(n,e)?(n[e]=t,!0):$e(i.props,e)||e[0]==="$"&&e.slice(1)in i?!1:(s[e]=t,!0)},has({_:{data:i,setupState:e,accessCache:t,ctx:n,appContext:r,propsOptions:s}},o){let a;return!!t[o]||i!==ut&&$e(i,o)||fl(e,o)||(a=s[0])&&$e(a,o)||$e(n,o)||$e($s,o)||$e(r.config.globalProperties,o)},defineProperty(i,e,t){return t.get!=null?i._.accessCache[e]=0:$e(t,"value")&&this.set(i,e,t.value,null),Reflect.defineProperty(i,e,t)}};function yf(i){return Be(i)?i.reduce((e,t)=>(e[t]=null,e),{}):i}let ac=!0;function ug(i){const e=Su(i),t=i.proxy,n=i.ctx;ac=!1,e.beforeCreate&&Sf(e.beforeCreate,i,"bc");const{data:r,computed:s,methods:o,watch:a,provide:l,inject:c,created:u,beforeMount:f,mounted:h,beforeUpdate:m,updated:v,activated:_,deactivated:d,beforeDestroy:p,beforeUnmount:x,destroyed:g,unmounted:S,render:w,renderTracked:b,renderTriggered:T,errorCaptured:C,serverPrefetch:M,expose:E,inheritAttrs:D,components:W,directives:k,filters:K}=e;if(c&&fg(c,n,null),o)for(const Q in o){const N=o[Q];ze(N)&&(n[Q]=N.bind(t))}if(r){const Q=r.call(t,t);dt(Q)&&(i.data=_u(Q))}if(ac=!0,s)for(const Q in s){const N=s[Q],ue=ze(N)?N.bind(t,t):ze(N.get)?N.get.bind(t,t):wn,pe=!ze(N)&&ze(N.set)?N.set.bind(t):wn,ge=Cs({get:ue,set:pe});Object.defineProperty(n,Q,{enumerable:!0,configurable:!0,get:()=>ge.value,set:Ee=>ge.value=Ee})}if(a)for(const Q in a)jd(a[Q],n,t,Q);if(l){const Q=ze(l)?l.call(t):l;Reflect.ownKeys(Q).forEach(N=>{gg(N,Q[N])})}u&&Sf(u,i,"c");function V(Q,N){Be(N)?N.forEach(ue=>Q(ue.bind(t))):N&&Q(N.bind(t))}if(V(Q_,f),V(Zi,h),V(eg,m),V(tg,v),V(K_,_),V(Z_,d),V(sg,C),V(rg,b),V(ig,T),V(go,x),V(Gd,S),V(ng,M),Be(E))if(E.length){const Q=i.exposed||(i.exposed={});E.forEach(N=>{Object.defineProperty(Q,N,{get:()=>t[N],set:ue=>t[N]=ue})})}else i.exposed||(i.exposed={});w&&i.render===wn&&(i.render=w),D!=null&&(i.inheritAttrs=D),W&&(i.components=W),k&&(i.directives=k)}function fg(i,e,t=wn){Be(i)&&(i=lc(i));for(const n in i){const r=i[n];let s;dt(r)?"default"in r?s=oa(r.from||n,r.default,!0):s=oa(r.from||n):s=oa(r),an(s)?Object.defineProperty(e,n,{enumerable:!0,configurable:!0,get:()=>s.value,set:o=>s.value=o}):e[n]=s}}function Sf(i,e,t){kn(Be(i)?i.map(n=>n.bind(e.proxy)):i.bind(e.proxy),e,t)}function jd(i,e,t,n){const r=n.includes(".")?op(t,n):()=>t[n];if(Mt(i)){const s=e[i];ze(s)&&dl(r,s)}else if(ze(i))dl(r,i.bind(t));else if(dt(i))if(Be(i))i.forEach(s=>jd(s,e,t,n));else{const s=ze(i.handler)?i.handler.bind(t):e[i.handler];ze(s)&&dl(r,s,i)}}function Su(i){const e=i.type,{mixins:t,extends:n}=e,{mixins:r,optionsCache:s,config:{optionMergeStrategies:o}}=i.appContext,a=s.get(e);let l;return a?l=a:!r.length&&!t&&!n?l=e:(l={},r.length&&r.forEach(c=>ya(l,c,o,!0)),ya(l,e,o)),dt(e)&&s.set(e,l),l}function ya(i,e,t,n=!1){const{mixins:r,extends:s}=e;s&&ya(i,s,t,!0),r&&r.forEach(o=>ya(i,o,t,!0));for(const o in e)if(!(n&&o==="expose")){const a=hg[o]||t&&t[o];i[o]=a?a(i[o],e[o]):e[o]}return i}const hg={data:Mf,props:bf,emits:bf,methods:Hs,computed:Hs,beforeCreate:Gt,created:Gt,beforeMount:Gt,mounted:Gt,beforeUpdate:Gt,updated:Gt,beforeDestroy:Gt,beforeUnmount:Gt,destroyed:Gt,unmounted:Gt,activated:Gt,deactivated:Gt,errorCaptured:Gt,serverPrefetch:Gt,components:Hs,directives:Hs,watch:pg,provide:Mf,inject:dg};function Mf(i,e){return e?i?function(){return Vt(ze(i)?i.call(this,this):i,ze(e)?e.call(this,this):e)}:e:i}function dg(i,e){return Hs(lc(i),lc(e))}function lc(i){if(Be(i)){const e={};for(let t=0;t<i.length;t++)e[i[t]]=i[t];return e}return i}function Gt(i,e){return i?[...new Set([].concat(i,e))]:e}function Hs(i,e){return i?Vt(Object.create(null),i,e):e}function bf(i,e){return i?Be(i)&&Be(e)?[...new Set([...i,...e])]:Vt(Object.create(null),yf(i),yf(e??{})):e}function pg(i,e){if(!i)return e;if(!e)return i;const t=Vt(Object.create(null),i);for(const n in e)t[n]=Gt(i[n],e[n]);return t}function qd(){return{app:null,config:{isNativeTag:r_,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let mg=0;function _g(i,e){return function(n,r=null){ze(n)||(n=Vt({},n)),r!=null&&!dt(r)&&(r=null);const s=qd(),o=new WeakSet;let a=!1;const l=s.app={_uid:mg++,_component:n,_props:r,_container:null,_context:s,_instance:null,version:ev,get config(){return s.config},set config(c){},use(c,...u){return o.has(c)||(c&&ze(c.install)?(o.add(c),c.install(l,...u)):ze(c)&&(o.add(c),c(l,...u))),l},mixin(c){return s.mixins.includes(c)||s.mixins.push(c),l},component(c,u){return u?(s.components[c]=u,l):s.components[c]},directive(c,u){return u?(s.directives[c]=u,l):s.directives[c]},mount(c,u,f){if(!a){const h=kt(n,r);return h.appContext=s,f===!0?f="svg":f===!1&&(f=void 0),u&&e?e(h,c):i(h,c,f),a=!0,l._container=c,c.__vue_app__=l,Tu(h.component)}},unmount(){a&&(i(null,l._container),delete l._container.__vue_app__)},provide(c,u){return s.provides[c]=u,l},runWithContext(c){const u=Ys;Ys=l;try{return c()}finally{Ys=u}}};return l}}let Ys=null;function gg(i,e){if(Ot){let t=Ot.provides;const n=Ot.parent&&Ot.parent.provides;n===t&&(t=Ot.provides=Object.create(n)),t[i]=e}}function oa(i,e,t=!1){const n=Ot||Yt;if(n||Ys){const r=n?n.parent==null?n.vnode.appContext&&n.vnode.appContext.provides:n.parent.provides:Ys._context.provides;if(r&&i in r)return r[i];if(arguments.length>1)return t&&ze(e)?e.call(n&&n.proxy):e}}const $d={},Yd=()=>Object.create($d),Kd=i=>Object.getPrototypeOf(i)===$d;function vg(i,e,t,n=!1){const r={},s=Yd();i.propsDefaults=Object.create(null),Zd(i,e,r,s);for(const o in i.propsOptions[0])o in r||(r[o]=void 0);t?i.props=n?r:B_(r):i.type.props?i.props=r:i.props=s,i.attrs=s}function xg(i,e,t,n){const{props:r,attrs:s,vnode:{patchFlag:o}}=i,a=nt(r),[l]=i.propsOptions;let c=!1;if((n||o>0)&&!(o&16)){if(o&8){const u=i.vnode.dynamicProps;for(let f=0;f<u.length;f++){let h=u[f];if(Wa(i.emitsOptions,h))continue;const m=e[h];if(l)if($e(s,h))m!==s[h]&&(s[h]=m,c=!0);else{const v=zn(h);r[v]=cc(l,a,v,m,i,!1)}else m!==s[h]&&(s[h]=m,c=!0)}}}else{Zd(i,e,r,s)&&(c=!0);let u;for(const f in a)(!e||!$e(e,f)&&((u=Fr(f))===f||!$e(e,u)))&&(l?t&&(t[f]!==void 0||t[u]!==void 0)&&(r[f]=cc(l,a,f,void 0,i,!0)):delete r[f]);if(s!==a)for(const f in s)(!e||!$e(e,f))&&(delete s[f],c=!0)}c&&pi(i.attrs,"set","")}function Zd(i,e,t,n){const[r,s]=i.propsOptions;let o=!1,a;if(e)for(let l in e){if(Xs(l))continue;const c=e[l];let u;r&&$e(r,u=zn(l))?!s||!s.includes(u)?t[u]=c:(a||(a={}))[u]=c:Wa(i.emitsOptions,l)||(!(l in n)||c!==n[l])&&(n[l]=c,o=!0)}if(s){const l=nt(t),c=a||ut;for(let u=0;u<s.length;u++){const f=s[u];t[f]=cc(r,l,f,c[f],i,!$e(c,f))}}return o}function cc(i,e,t,n,r,s){const o=i[t];if(o!=null){const a=$e(o,"default");if(a&&n===void 0){const l=o.default;if(o.type!==Function&&!o.skipFactory&&ze(l)){const{propsDefaults:c}=r;if(t in c)n=c[t];else{const u=vo(r);n=c[t]=l.call(null,e),u()}}else n=l}o[0]&&(s&&!a?n=!1:o[1]&&(n===""||n===Fr(t))&&(n=!0))}return n}const yg=new WeakMap;function Jd(i,e,t=!1){const n=t?yg:e.propsCache,r=n.get(i);if(r)return r;const s=i.props,o={},a=[];let l=!1;if(!ze(i)){const u=f=>{l=!0;const[h,m]=Jd(f,e,!0);Vt(o,h),m&&a.push(...m)};!t&&e.mixins.length&&e.mixins.forEach(u),i.extends&&u(i.extends),i.mixins&&i.mixins.forEach(u)}if(!s&&!l)return dt(i)&&n.set(i,ls),ls;if(Be(s))for(let u=0;u<s.length;u++){const f=zn(s[u]);Ef(f)&&(o[f]=ut)}else if(s)for(const u in s){const f=zn(u);if(Ef(f)){const h=s[u],m=o[f]=Be(h)||ze(h)?{type:h}:Vt({},h);if(m){const v=Af(Boolean,m.type),_=Af(String,m.type);m[0]=v>-1,m[1]=_<0||v<_,(v>-1||$e(m,"default"))&&a.push(f)}}}const c=[o,a];return dt(i)&&n.set(i,c),c}function Ef(i){return i[0]!=="$"&&!Xs(i)}function wf(i){return i===null?"null":typeof i=="function"?i.name||"":typeof i=="object"&&i.constructor&&i.constructor.name||""}function Tf(i,e){return wf(i)===wf(e)}function Af(i,e){return Be(e)?e.findIndex(t=>Tf(t,i)):ze(e)&&Tf(e,i)?0:-1}const Qd=i=>i[0]==="_"||i==="$stable",Mu=i=>Be(i)?i.map(Xn):[Xn(i)],Sg=(i,e,t)=>{if(e._n)return e;const n=Y_((...r)=>Mu(e(...r)),t);return n._c=!1,n},ep=(i,e,t)=>{const n=i._ctx;for(const r in i){if(Qd(r))continue;const s=i[r];if(ze(s))e[r]=Sg(r,s,n);else if(s!=null){const o=Mu(s);e[r]=()=>o}}},tp=(i,e)=>{const t=Mu(e);i.slots.default=()=>t},np=(i,e,t)=>{for(const n in e)(t||n!=="_")&&(i[n]=e[n])},Mg=(i,e,t)=>{const n=i.slots=Yd();if(i.vnode.shapeFlag&32){const r=e._;r?(np(n,e,t),t&&fd(n,"_",r,!0)):ep(e,n)}else e&&tp(i,e)},bg=(i,e,t)=>{const{vnode:n,slots:r}=i;let s=!0,o=ut;if(n.shapeFlag&32){const a=e._;a?t&&a===1?s=!1:np(r,e,t):(s=!e.$stable,ep(e,r)),o=e}else e&&(tp(i,e),o={default:1});if(s)for(const a in r)!Qd(a)&&o[a]==null&&delete r[a]};function uc(i,e,t,n,r=!1){if(Be(i)){i.forEach((h,m)=>uc(h,e&&(Be(e)?e[m]:e),t,n,r));return}if(qs(n)&&!r)return;const s=n.shapeFlag&4?Tu(n.component):n.el,o=r?null:s,{i:a,r:l}=i,c=e&&e.r,u=a.refs===ut?a.refs={}:a.refs,f=a.setupState;if(c!=null&&c!==l&&(Mt(c)?(u[c]=null,$e(f,c)&&(f[c]=null)):an(c)&&(c.value=null)),ze(l))Oi(l,a,12,[o,u]);else{const h=Mt(l),m=an(l);if(h||m){const v=()=>{if(i.f){const _=h?$e(f,l)?f[l]:u[l]:l.value;r?Be(_)&&cu(_,s):Be(_)?_.includes(s)||_.push(s):h?(u[l]=[s],$e(f,l)&&(f[l]=u[l])):(l.value=[s],i.k&&(u[i.k]=l.value))}else h?(u[l]=o,$e(f,l)&&(f[l]=o)):m&&(l.value=o,i.k&&(u[i.k]=o))};o?(v.id=-1,Zt(v,t)):v()}}}const Eg=Symbol("_vte"),wg=i=>i.__isTeleport,Zt=zg;function Tg(i){return Ag(i)}function Ag(i,e){const t=hd();t.__VUE__=!0;const{insert:n,remove:r,patchProp:s,createElement:o,createText:a,createComment:l,setText:c,setElementText:u,parentNode:f,nextSibling:h,setScopeId:m=wn,insertStaticContent:v}=i,_=(P,I,G,X=null,te=null,Z=null,ne=void 0,R=null,y=!!I.dynamicChildren)=>{if(P===I)return;P&&!Us(P,I)&&(X=xe(P),Ee(P,te,Z,!0),P=null),I.patchFlag===-2&&(y=!1,I.dynamicChildren=null);const{type:L,ref:z,shapeFlag:j}=I;switch(L){case Xa:d(P,I,G,X);break;case Wi:p(P,I,G,X);break;case aa:P==null&&x(I,G,X,ne);break;case Xt:W(P,I,G,X,te,Z,ne,R,y);break;default:j&1?w(P,I,G,X,te,Z,ne,R,y):j&6?k(P,I,G,X,te,Z,ne,R,y):(j&64||j&128)&&L.process(P,I,G,X,te,Z,ne,R,y,Ue)}z!=null&&te&&uc(z,P&&P.ref,Z,I||P,!I)},d=(P,I,G,X)=>{if(P==null)n(I.el=a(I.children),G,X);else{const te=I.el=P.el;I.children!==P.children&&c(te,I.children)}},p=(P,I,G,X)=>{P==null?n(I.el=l(I.children||""),G,X):I.el=P.el},x=(P,I,G,X)=>{[P.el,P.anchor]=v(P.children,I,G,X,P.el,P.anchor)},g=({el:P,anchor:I},G,X)=>{let te;for(;P&&P!==I;)te=h(P),n(P,G,X),P=te;n(I,G,X)},S=({el:P,anchor:I})=>{let G;for(;P&&P!==I;)G=h(P),r(P),P=G;r(I)},w=(P,I,G,X,te,Z,ne,R,y)=>{I.type==="svg"?ne="svg":I.type==="math"&&(ne="mathml"),P==null?b(I,G,X,te,Z,ne,R,y):M(P,I,te,Z,ne,R,y)},b=(P,I,G,X,te,Z,ne,R)=>{let y,L;const{props:z,shapeFlag:j,transition:H,dirs:le}=P;if(y=P.el=o(P.type,Z,z&&z.is,z),j&8?u(y,P.children):j&16&&C(P.children,y,null,X,te,hl(P,Z),ne,R),le&&nr(P,null,X,"created"),T(y,P,P.scopeId,ne,X),z){for(const ce in z)ce!=="value"&&!Xs(ce)&&s(y,ce,null,z[ce],Z,X);"value"in z&&s(y,"value",null,z.value,Z),(L=z.onVnodeBeforeMount)&&Vn(L,X,P)}le&&nr(P,null,X,"beforeMount");const ie=Rg(te,H);ie&&H.beforeEnter(y),n(y,I,G),((L=z&&z.onVnodeMounted)||ie||le)&&Zt(()=>{L&&Vn(L,X,P),ie&&H.enter(y),le&&nr(P,null,X,"mounted")},te)},T=(P,I,G,X,te)=>{if(G&&m(P,G),X)for(let Z=0;Z<X.length;Z++)m(P,X[Z]);if(te){let Z=te.subTree;if(I===Z){const ne=te.vnode;T(P,ne,ne.scopeId,ne.slotScopeIds,te.parent)}}},C=(P,I,G,X,te,Z,ne,R,y=0)=>{for(let L=y;L<P.length;L++){const z=P[L]=R?Li(P[L]):Xn(P[L]);_(null,z,I,G,X,te,Z,ne,R)}},M=(P,I,G,X,te,Z,ne)=>{const R=I.el=P.el;let{patchFlag:y,dynamicChildren:L,dirs:z}=I;y|=P.patchFlag&16;const j=P.props||ut,H=I.props||ut;let le;if(G&&ir(G,!1),(le=H.onVnodeBeforeUpdate)&&Vn(le,G,I,P),z&&nr(I,P,G,"beforeUpdate"),G&&ir(G,!0),(j.innerHTML&&H.innerHTML==null||j.textContent&&H.textContent==null)&&u(R,""),L?E(P.dynamicChildren,L,R,G,X,hl(I,te),Z):ne||N(P,I,R,null,G,X,hl(I,te),Z,!1),y>0){if(y&16)D(R,j,H,G,te);else if(y&2&&j.class!==H.class&&s(R,"class",null,H.class,te),y&4&&s(R,"style",j.style,H.style,te),y&8){const ie=I.dynamicProps;for(let ce=0;ce<ie.length;ce++){const Se=ie[ce],oe=j[Se],me=H[Se];(me!==oe||Se==="value")&&s(R,Se,oe,me,te,G)}}y&1&&P.children!==I.children&&u(R,I.children)}else!ne&&L==null&&D(R,j,H,G,te);((le=H.onVnodeUpdated)||z)&&Zt(()=>{le&&Vn(le,G,I,P),z&&nr(I,P,G,"updated")},X)},E=(P,I,G,X,te,Z,ne)=>{for(let R=0;R<I.length;R++){const y=P[R],L=I[R],z=y.el&&(y.type===Xt||!Us(y,L)||y.shapeFlag&70)?f(y.el):G;_(y,L,z,null,X,te,Z,ne,!0)}},D=(P,I,G,X,te)=>{if(I!==G){if(I!==ut)for(const Z in I)!Xs(Z)&&!(Z in G)&&s(P,Z,I[Z],null,te,X);for(const Z in G){if(Xs(Z))continue;const ne=G[Z],R=I[Z];ne!==R&&Z!=="value"&&s(P,Z,R,ne,te,X)}"value"in G&&s(P,"value",I.value,G.value,te)}},W=(P,I,G,X,te,Z,ne,R,y)=>{const L=I.el=P?P.el:a(""),z=I.anchor=P?P.anchor:a("");let{patchFlag:j,dynamicChildren:H,slotScopeIds:le}=I;le&&(R=R?R.concat(le):le),P==null?(n(L,G,X),n(z,G,X),C(I.children||[],G,z,te,Z,ne,R,y)):j>0&&j&64&&H&&P.dynamicChildren?(E(P.dynamicChildren,H,G,te,Z,ne,R),(I.key!=null||te&&I===te.subTree)&&ip(P,I,!0)):N(P,I,G,z,te,Z,ne,R,y)},k=(P,I,G,X,te,Z,ne,R,y)=>{I.slotScopeIds=R,P==null?I.shapeFlag&512?te.ctx.activate(I,G,X,ne,y):K(I,G,X,te,Z,ne,y):ee(P,I,y)},K=(P,I,G,X,te,Z,ne)=>{const R=P.component=qg(P,X,te);if(Hd(P)&&(R.ctx.renderer=Ue),$g(R,!1,ne),R.asyncDep){if(te&&te.registerDep(R,V,ne),!P.el){const y=R.subTree=kt(Wi);p(null,y,I,G)}}else V(R,P,I,G,te,Z,ne)},ee=(P,I,G)=>{const X=I.component=P.component;if(Og(P,I,G))if(X.asyncDep&&!X.asyncResolved){Q(X,I,G);return}else X.next=I,j_(X.update),X.effect.dirty=!0,X.update();else I.el=P.el,X.vnode=I},V=(P,I,G,X,te,Z,ne)=>{const R=()=>{if(P.isMounted){let{next:z,bu:j,u:H,parent:le,vnode:ie}=P;{const ke=rp(P);if(ke){z&&(z.el=ie.el,Q(P,z,ne)),ke.asyncDep.then(()=>{P.isUnmounted||R()});return}}let ce=z,Se;ir(P,!1),z?(z.el=ie.el,Q(P,z,ne)):z=ie,j&&ll(j),(Se=z.props&&z.props.onVnodeBeforeUpdate)&&Vn(Se,le,z,ie),ir(P,!0);const oe=pl(P),me=P.subTree;P.subTree=oe,_(me,oe,f(me.el),xe(me),P,te,Z),z.el=oe.el,ce===null&&Bg(P,oe.el),H&&Zt(H,te),(Se=z.props&&z.props.onVnodeUpdated)&&Zt(()=>Vn(Se,le,z,ie),te)}else{let z;const{el:j,props:H}=I,{bm:le,m:ie,parent:ce}=P,Se=qs(I);if(ir(P,!1),le&&ll(le),!Se&&(z=H&&H.onVnodeBeforeMount)&&Vn(z,ce,I),ir(P,!0),j&&U){const oe=()=>{P.subTree=pl(P),U(j,P.subTree,P,te,null)};Se?I.type.__asyncLoader().then(()=>!P.isUnmounted&&oe()):oe()}else{const oe=P.subTree=pl(P);_(null,oe,G,X,P,te,Z),I.el=oe.el}if(ie&&Zt(ie,te),!Se&&(z=H&&H.onVnodeMounted)){const oe=I;Zt(()=>Vn(z,ce,oe),te)}(I.shapeFlag&256||ce&&qs(ce.vnode)&&ce.vnode.shapeFlag&256)&&P.a&&Zt(P.a,te),P.isMounted=!0,I=G=X=null}},y=P.effect=new fu(R,wn,()=>yu(L),P.scope),L=P.update=()=>{y.dirty&&y.run()};L.i=P,L.id=P.uid,ir(P,!0),L()},Q=(P,I,G)=>{I.component=P;const X=P.vnode.props;P.vnode=I,P.next=null,xg(P,I.props,X,G),bg(P,I.children,G),Yi(),vf(P),Ki()},N=(P,I,G,X,te,Z,ne,R,y=!1)=>{const L=P&&P.children,z=P?P.shapeFlag:0,j=I.children,{patchFlag:H,shapeFlag:le}=I;if(H>0){if(H&128){pe(L,j,G,X,te,Z,ne,R,y);return}else if(H&256){ue(L,j,G,X,te,Z,ne,R,y);return}}le&8?(z&16&&ye(L,te,Z),j!==L&&u(G,j)):z&16?le&16?pe(L,j,G,X,te,Z,ne,R,y):ye(L,te,Z,!0):(z&8&&u(G,""),le&16&&C(j,G,X,te,Z,ne,R,y))},ue=(P,I,G,X,te,Z,ne,R,y)=>{P=P||ls,I=I||ls;const L=P.length,z=I.length,j=Math.min(L,z);let H;for(H=0;H<j;H++){const le=I[H]=y?Li(I[H]):Xn(I[H]);_(P[H],le,G,null,te,Z,ne,R,y)}L>z?ye(P,te,Z,!0,!1,j):C(I,G,X,te,Z,ne,R,y,j)},pe=(P,I,G,X,te,Z,ne,R,y)=>{let L=0;const z=I.length;let j=P.length-1,H=z-1;for(;L<=j&&L<=H;){const le=P[L],ie=I[L]=y?Li(I[L]):Xn(I[L]);if(Us(le,ie))_(le,ie,G,null,te,Z,ne,R,y);else break;L++}for(;L<=j&&L<=H;){const le=P[j],ie=I[H]=y?Li(I[H]):Xn(I[H]);if(Us(le,ie))_(le,ie,G,null,te,Z,ne,R,y);else break;j--,H--}if(L>j){if(L<=H){const le=H+1,ie=le<z?I[le].el:X;for(;L<=H;)_(null,I[L]=y?Li(I[L]):Xn(I[L]),G,ie,te,Z,ne,R,y),L++}}else if(L>H)for(;L<=j;)Ee(P[L],te,Z,!0),L++;else{const le=L,ie=L,ce=new Map;for(L=ie;L<=H;L++){const Re=I[L]=y?Li(I[L]):Xn(I[L]);Re.key!=null&&ce.set(Re.key,L)}let Se,oe=0;const me=H-ie+1;let ke=!1,Le=0;const Me=new Array(me);for(L=0;L<me;L++)Me[L]=0;for(L=le;L<=j;L++){const Re=P[L];if(oe>=me){Ee(Re,te,Z,!0);continue}let Xe;if(Re.key!=null)Xe=ce.get(Re.key);else for(Se=ie;Se<=H;Se++)if(Me[Se-ie]===0&&Us(Re,I[Se])){Xe=Se;break}Xe===void 0?Ee(Re,te,Z,!0):(Me[Xe-ie]=L+1,Xe>=Le?Le=Xe:ke=!0,_(Re,I[Xe],G,null,te,Z,ne,R,y),oe++)}const Fe=ke?Cg(Me):ls;for(Se=Fe.length-1,L=me-1;L>=0;L--){const Re=ie+L,Xe=I[Re],F=Re+1<z?I[Re+1].el:X;Me[L]===0?_(null,Xe,G,F,te,Z,ne,R,y):ke&&(Se<0||L!==Fe[Se]?ge(Xe,G,F,2):Se--)}}},ge=(P,I,G,X,te=null)=>{const{el:Z,type:ne,transition:R,children:y,shapeFlag:L}=P;if(L&6){ge(P.component.subTree,I,G,X);return}if(L&128){P.suspense.move(I,G,X);return}if(L&64){ne.move(P,I,G,Ue);return}if(ne===Xt){n(Z,I,G);for(let j=0;j<y.length;j++)ge(y[j],I,G,X);n(P.anchor,I,G);return}if(ne===aa){g(P,I,G);return}if(X!==2&&L&1&&R)if(X===0)R.beforeEnter(Z),n(Z,I,G),Zt(()=>R.enter(Z),te);else{const{leave:j,delayLeave:H,afterLeave:le}=R,ie=()=>n(Z,I,G),ce=()=>{j(Z,()=>{ie(),le&&le()})};H?H(Z,ie,ce):ce()}else n(Z,I,G)},Ee=(P,I,G,X=!1,te=!1)=>{const{type:Z,props:ne,ref:R,children:y,dynamicChildren:L,shapeFlag:z,patchFlag:j,dirs:H,cacheIndex:le}=P;if(j===-2&&(te=!1),R!=null&&uc(R,null,G,P,!0),le!=null&&(I.renderCache[le]=void 0),z&256){I.ctx.deactivate(P);return}const ie=z&1&&H,ce=!qs(P);let Se;if(ce&&(Se=ne&&ne.onVnodeBeforeUnmount)&&Vn(Se,I,P),z&6)ae(P.component,G,X);else{if(z&128){P.suspense.unmount(G,X);return}ie&&nr(P,null,I,"beforeUnmount"),z&64?P.type.remove(P,I,G,Ue,X):L&&!L.hasOnce&&(Z!==Xt||j>0&&j&64)?ye(L,I,G,!1,!0):(Z===Xt&&j&384||!te&&z&16)&&ye(y,I,G),X&&Ge(P)}(ce&&(Se=ne&&ne.onVnodeUnmounted)||ie)&&Zt(()=>{Se&&Vn(Se,I,P),ie&&nr(P,null,I,"unmounted")},G)},Ge=P=>{const{type:I,el:G,anchor:X,transition:te}=P;if(I===Xt){J(G,X);return}if(I===aa){S(P);return}const Z=()=>{r(G),te&&!te.persisted&&te.afterLeave&&te.afterLeave()};if(P.shapeFlag&1&&te&&!te.persisted){const{leave:ne,delayLeave:R}=te,y=()=>ne(G,Z);R?R(P.el,Z,y):y()}else Z()},J=(P,I)=>{let G;for(;P!==I;)G=h(P),r(P),P=G;r(I)},ae=(P,I,G)=>{const{bum:X,scope:te,update:Z,subTree:ne,um:R,m:y,a:L}=P;Rf(y),Rf(L),X&&ll(X),te.stop(),Z&&(Z.active=!1,Ee(ne,P,I,G)),R&&Zt(R,I),Zt(()=>{P.isUnmounted=!0},I),I&&I.pendingBranch&&!I.isUnmounted&&P.asyncDep&&!P.asyncResolved&&P.suspenseId===I.pendingId&&(I.deps--,I.deps===0&&I.resolve())},ye=(P,I,G,X=!1,te=!1,Z=0)=>{for(let ne=Z;ne<P.length;ne++)Ee(P[ne],I,G,X,te)},xe=P=>{if(P.shapeFlag&6)return xe(P.component.subTree);if(P.shapeFlag&128)return P.suspense.next();const I=h(P.anchor||P.el),G=I&&I[Eg];return G?h(G):I};let Pe=!1;const Oe=(P,I,G)=>{P==null?I._vnode&&Ee(I._vnode,null,null,!0):_(I._vnode||null,P,I,null,null,null,G),Pe||(Pe=!0,vf(),Nd(),Pe=!1),I._vnode=P},Ue={p:_,um:Ee,m:ge,r:Ge,mt:K,mc:C,pc:N,pbc:E,n:xe,o:i};let Ze,U;return{render:Oe,hydrate:Ze,createApp:_g(Oe,Ze)}}function hl({type:i,props:e},t){return t==="svg"&&i==="foreignObject"||t==="mathml"&&i==="annotation-xml"&&e&&e.encoding&&e.encoding.includes("html")?void 0:t}function ir({effect:i,update:e},t){i.allowRecurse=e.allowRecurse=t}function Rg(i,e){return(!i||i&&!i.pendingBranch)&&e&&!e.persisted}function ip(i,e,t=!1){const n=i.children,r=e.children;if(Be(n)&&Be(r))for(let s=0;s<n.length;s++){const o=n[s];let a=r[s];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=r[s]=Li(r[s]),a.el=o.el),!t&&a.patchFlag!==-2&&ip(o,a)),a.type===Xa&&(a.el=o.el)}}function Cg(i){const e=i.slice(),t=[0];let n,r,s,o,a;const l=i.length;for(n=0;n<l;n++){const c=i[n];if(c!==0){if(r=t[t.length-1],i[r]<c){e[n]=r,t.push(n);continue}for(s=0,o=t.length-1;s<o;)a=s+o>>1,i[t[a]]<c?s=a+1:o=a;c<i[t[s]]&&(s>0&&(e[n]=t[s-1]),t[s]=n)}}for(s=t.length,o=t[s-1];s-- >0;)t[s]=o,o=e[o];return t}function rp(i){const e=i.subTree.component;if(e)return e.asyncDep&&!e.asyncResolved?e:rp(e)}function Rf(i){if(i)for(let e=0;e<i.length;e++)i[e].active=!1}const Pg=Symbol.for("v-scx"),Lg=()=>oa(Pg),Io={};function dl(i,e,t){return sp(i,e,t)}function sp(i,e,{immediate:t,deep:n,flush:r,once:s,onTrack:o,onTrigger:a}=ut){if(e&&s){const b=e;e=(...T)=>{b(...T),w()}}const l=Ot,c=b=>n===!0?b:_r(b,n===!1?1:void 0);let u,f=!1,h=!1;if(an(i)?(u=()=>i.value,f=gs(i)):js(i)?(u=()=>c(i),f=!0):Be(i)?(h=!0,f=i.some(b=>js(b)||gs(b)),u=()=>i.map(b=>{if(an(b))return b.value;if(js(b))return c(b);if(ze(b))return Oi(b,l,2)})):ze(i)?e?u=()=>Oi(i,l,2):u=()=>(m&&m(),kn(i,l,3,[v])):u=wn,e&&n){const b=u;u=()=>_r(b())}let m,v=b=>{m=g.onStop=()=>{Oi(b,l,4),m=g.onStop=void 0}},_;if(ja)if(v=wn,e?t&&kn(e,l,3,[u(),h?[]:void 0,v]):u(),r==="sync"){const b=Lg();_=b.__watcherHandles||(b.__watcherHandles=[])}else return wn;let d=h?new Array(i.length).fill(Io):Io;const p=()=>{if(!(!g.active||!g.dirty))if(e){const b=g.run();(n||f||(h?b.some((T,C)=>Gi(T,d[C])):Gi(b,d)))&&(m&&m(),kn(e,l,3,[b,d===Io?void 0:h&&d[0]===Io?[]:d,v]),d=b)}else g.run()};p.allowRecurse=!!e;let x;r==="sync"?x=p:r==="post"?x=()=>Zt(p,l&&l.suspense):(p.pre=!0,l&&(p.id=l.uid),x=()=>yu(p));const g=new fu(u,wn,x),S=v_(),w=()=>{g.stop(),S&&cu(S.effects,g)};return e?t?p():d=g.run():r==="post"?Zt(g.run.bind(g),l&&l.suspense):g.run(),_&&_.push(w),w}function Dg(i,e,t){const n=this.proxy,r=Mt(i)?i.includes(".")?op(n,i):()=>n[i]:i.bind(n,n);let s;ze(e)?s=e:(s=e.handler,t=e);const o=vo(this),a=sp(r,s.bind(n),t);return o(),a}function op(i,e){const t=e.split(".");return()=>{let n=i;for(let r=0;r<t.length&&n;r++)n=n[t[r]];return n}}function _r(i,e=1/0,t){if(e<=0||!dt(i)||i.__v_skip||(t=t||new Set,t.has(i)))return i;if(t.add(i),e--,an(i))_r(i.value,e,t);else if(Be(i))for(let n=0;n<i.length;n++)_r(i[n],e,t);else if(ad(i)||cs(i))i.forEach(n=>{_r(n,e,t)});else if(ud(i)){for(const n in i)_r(i[n],e,t);for(const n of Object.getOwnPropertySymbols(i))Object.prototype.propertyIsEnumerable.call(i,n)&&_r(i[n],e,t)}return i}const Ig=(i,e)=>e==="modelValue"||e==="model-value"?i.modelModifiers:i[`${e}Modifiers`]||i[`${zn(e)}Modifiers`]||i[`${Fr(e)}Modifiers`];function Ug(i,e,...t){if(i.isUnmounted)return;const n=i.vnode.props||ut;let r=t;const s=e.startsWith("update:"),o=s&&Ig(n,e.slice(7));o&&(o.trim&&(r=t.map(u=>Mt(u)?u.trim():u)),o.number&&(r=t.map(c_)));let a,l=n[a=al(e)]||n[a=al(zn(e))];!l&&s&&(l=n[a=al(Fr(e))]),l&&kn(l,i,6,r);const c=n[a+"Once"];if(c){if(!i.emitted)i.emitted={};else if(i.emitted[a])return;i.emitted[a]=!0,kn(c,i,6,r)}}function ap(i,e,t=!1){const n=e.emitsCache,r=n.get(i);if(r!==void 0)return r;const s=i.emits;let o={},a=!1;if(!ze(i)){const l=c=>{const u=ap(c,e,!0);u&&(a=!0,Vt(o,u))};!t&&e.mixins.length&&e.mixins.forEach(l),i.extends&&l(i.extends),i.mixins&&i.mixins.forEach(l)}return!s&&!a?(dt(i)&&n.set(i,null),null):(Be(s)?s.forEach(l=>o[l]=null):Vt(o,s),dt(i)&&n.set(i,o),o)}function Wa(i,e){return!i||!Fa(e)?!1:(e=e.slice(2).replace(/Once$/,""),$e(i,e[0].toLowerCase()+e.slice(1))||$e(i,Fr(e))||$e(i,e))}function pl(i){const{type:e,vnode:t,proxy:n,withProxy:r,propsOptions:[s],slots:o,attrs:a,emit:l,render:c,renderCache:u,props:f,data:h,setupState:m,ctx:v,inheritAttrs:_}=i,d=xa(i);let p,x;try{if(t.shapeFlag&4){const S=r||n,w=S;p=Xn(c.call(w,S,u,f,m,h,v)),x=a}else{const S=e;p=Xn(S.length>1?S(f,{attrs:a,slots:o,emit:l}):S(f,null)),x=e.props?a:Fg(a)}}catch(S){Ks.length=0,za(S,i,1),p=kt(Wi)}let g=p;if(x&&_!==!1){const S=Object.keys(x),{shapeFlag:w}=g;S.length&&w&7&&(s&&S.some(lu)&&(x=Ng(x,s)),g=vs(g,x,!1,!0))}return t.dirs&&(g=vs(g,null,!1,!0),g.dirs=g.dirs?g.dirs.concat(t.dirs):t.dirs),t.transition&&(g.transition=t.transition),p=g,xa(d),p}const Fg=i=>{let e;for(const t in i)(t==="class"||t==="style"||Fa(t))&&((e||(e={}))[t]=i[t]);return e},Ng=(i,e)=>{const t={};for(const n in i)(!lu(n)||!(n.slice(9)in e))&&(t[n]=i[n]);return t};function Og(i,e,t){const{props:n,children:r,component:s}=i,{props:o,children:a,patchFlag:l}=e,c=s.emitsOptions;if(e.dirs||e.transition)return!0;if(t&&l>=0){if(l&1024)return!0;if(l&16)return n?Cf(n,o,c):!!o;if(l&8){const u=e.dynamicProps;for(let f=0;f<u.length;f++){const h=u[f];if(o[h]!==n[h]&&!Wa(c,h))return!0}}}else return(r||a)&&(!a||!a.$stable)?!0:n===o?!1:n?o?Cf(n,o,c):!0:!!o;return!1}function Cf(i,e,t){const n=Object.keys(e);if(n.length!==Object.keys(i).length)return!0;for(let r=0;r<n.length;r++){const s=n[r];if(e[s]!==i[s]&&!Wa(t,s))return!0}return!1}function Bg({vnode:i,parent:e},t){for(;e;){const n=e.subTree;if(n.suspense&&n.suspense.activeBranch===i&&(n.el=i.el),n===i)(i=e.vnode).el=t,e=e.parent;else break}}const kg=i=>i.__isSuspense;function zg(i,e){e&&e.pendingBranch?Be(i)?e.effects.push(...i):e.effects.push(i):q_(i)}const Xt=Symbol.for("v-fgt"),Xa=Symbol.for("v-txt"),Wi=Symbol.for("v-cmt"),aa=Symbol.for("v-stc"),Ks=[];let _n=null;function je(i=!1){Ks.push(_n=i?null:[])}function Hg(){Ks.pop(),_n=Ks[Ks.length-1]||null}let io=1;function Pf(i){io+=i,i<0&&_n&&(_n.hasOnce=!0)}function lp(i){return i.dynamicChildren=io>0?_n||ls:null,Hg(),io>0&&_n&&_n.push(i),i}function Ke(i,e,t,n,r,s){return lp(_e(i,e,t,n,r,s,!0))}function bu(i,e,t,n,r){return lp(kt(i,e,t,n,r,!0))}function cp(i){return i?i.__v_isVNode===!0:!1}function Us(i,e){return i.type===e.type&&i.key===e.key}const up=({key:i})=>i??null,la=({ref:i,ref_key:e,ref_for:t})=>(typeof i=="number"&&(i=""+i),i!=null?Mt(i)||an(i)||ze(i)?{i:Yt,r:i,k:e,f:!!t}:i:null);function _e(i,e=null,t=null,n=0,r=null,s=i===Xt?0:1,o=!1,a=!1){const l={__v_isVNode:!0,__v_skip:!0,type:i,props:e,key:e&&up(e),ref:e&&la(e),scopeId:Ha,slotScopeIds:null,children:t,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:s,patchFlag:n,dynamicProps:r,dynamicChildren:null,appContext:null,ctx:Yt};return a?(wu(l,t),s&128&&i.normalize(l)):t&&(l.shapeFlag|=Mt(t)?8:16),io>0&&!o&&_n&&(l.patchFlag>0||s&6)&&l.patchFlag!==32&&_n.push(l),l}const kt=Vg;function Vg(i,e=null,t=null,n=0,r=null,s=!1){if((!i||i===Wd)&&(i=Wi),cp(i)){const a=vs(i,e,!0);return t&&wu(a,t),io>0&&!s&&_n&&(a.shapeFlag&6?_n[_n.indexOf(i)]=a:_n.push(a)),a.patchFlag=-2,a}if(Qg(i)&&(i=i.__vccOpts),e){e=Gg(e);let{class:a,style:l}=e;a&&!Mt(a)&&(e.class=xr(a)),dt(l)&&(Rd(l)&&!Be(l)&&(l=Vt({},l)),e.style=Nr(l))}const o=Mt(i)?1:kg(i)?128:wg(i)?64:dt(i)?4:ze(i)?2:0;return _e(i,e,t,n,r,o,s,!0)}function Gg(i){return i?Rd(i)||Kd(i)?Vt({},i):i:null}function vs(i,e,t=!1,n=!1){const{props:r,ref:s,patchFlag:o,children:a,transition:l}=i,c=e?Wg(r||{},e):r,u={__v_isVNode:!0,__v_skip:!0,type:i.type,props:c,key:c&&up(c),ref:e&&e.ref?t&&s?Be(s)?s.concat(la(e)):[s,la(e)]:la(e):s,scopeId:i.scopeId,slotScopeIds:i.slotScopeIds,children:a,target:i.target,targetStart:i.targetStart,targetAnchor:i.targetAnchor,staticCount:i.staticCount,shapeFlag:i.shapeFlag,patchFlag:e&&i.type!==Xt?o===-1?16:o|16:o,dynamicProps:i.dynamicProps,dynamicChildren:i.dynamicChildren,appContext:i.appContext,dirs:i.dirs,transition:l,component:i.component,suspense:i.suspense,ssContent:i.ssContent&&vs(i.ssContent),ssFallback:i.ssFallback&&vs(i.ssFallback),el:i.el,anchor:i.anchor,ctx:i.ctx,ce:i.ce};return l&&n&&zd(u,l.clone(u)),u}function Ci(i=" ",e=0){return kt(Xa,null,i,e)}function Eu(i,e){const t=kt(aa,null,i);return t.staticCount=e,t}function fn(i="",e=!1){return e?(je(),bu(Wi,null,i)):kt(Wi,null,i)}function Xn(i){return i==null||typeof i=="boolean"?kt(Wi):Be(i)?kt(Xt,null,i.slice()):typeof i=="object"?Li(i):kt(Xa,null,String(i))}function Li(i){return i.el===null&&i.patchFlag!==-1||i.memo?i:vs(i)}function wu(i,e){let t=0;const{shapeFlag:n}=i;if(e==null)e=null;else if(Be(e))t=16;else if(typeof e=="object")if(n&65){const r=e.default;r&&(r._c&&(r._d=!1),wu(i,r()),r._c&&(r._d=!0));return}else{t=32;const r=e._;!r&&!Kd(e)?e._ctx=Yt:r===3&&Yt&&(Yt.slots._===1?e._=1:(e._=2,i.patchFlag|=1024))}else ze(e)?(e={default:e,_ctx:Yt},t=32):(e=String(e),n&64?(t=16,e=[Ci(e)]):t=8);i.children=e,i.shapeFlag|=t}function Wg(...i){const e={};for(let t=0;t<i.length;t++){const n=i[t];for(const r in n)if(r==="class")e.class!==n.class&&(e.class=xr([e.class,n.class]));else if(r==="style")e.style=Nr([e.style,n.style]);else if(Fa(r)){const s=e[r],o=n[r];o&&s!==o&&!(Be(s)&&s.includes(o))&&(e[r]=s?[].concat(s,o):o)}else r!==""&&(e[r]=n[r])}return e}function Vn(i,e,t,n=null){kn(i,e,7,[t,n])}const Xg=qd();let jg=0;function qg(i,e,t){const n=i.type,r=(e?e.appContext:i.appContext)||Xg,s={uid:jg++,vnode:i,type:n,parent:e,appContext:r,root:null,next:null,subTree:null,effect:null,update:null,scope:new __(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:e?e.provides:Object.create(r.provides),accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Jd(n,r),emitsOptions:ap(n,r),emit:null,emitted:null,propsDefaults:ut,inheritAttrs:n.inheritAttrs,ctx:ut,data:ut,props:ut,attrs:ut,slots:ut,refs:ut,setupState:ut,setupContext:null,suspense:t,suspenseId:t?t.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return s.ctx={_:s},s.root=e?e.root:s,s.emit=Ug.bind(null,s),i.ce&&i.ce(s),s}let Ot=null,Sa,fc;{const i=hd(),e=(t,n)=>{let r;return(r=i[t])||(r=i[t]=[]),r.push(n),s=>{r.length>1?r.forEach(o=>o(s)):r[0](s)}};Sa=e("__VUE_INSTANCE_SETTERS__",t=>Ot=t),fc=e("__VUE_SSR_SETTERS__",t=>ja=t)}const vo=i=>{const e=Ot;return Sa(i),i.scope.on(),()=>{i.scope.off(),Sa(e)}},Lf=()=>{Ot&&Ot.scope.off(),Sa(null)};function fp(i){return i.vnode.shapeFlag&4}let ja=!1;function $g(i,e=!1,t=!1){e&&fc(e);const{props:n,children:r}=i.vnode,s=fp(i);vg(i,n,s,e),Mg(i,r,t);const o=s?Yg(i,e):void 0;return e&&fc(!1),o}function Yg(i,e){const t=i.type;i.accessCache=Object.create(null),i.proxy=new Proxy(i.ctx,cg);const{setup:n}=t;if(n){const r=i.setupContext=n.length>1?Zg(i):null,s=vo(i);Yi();const o=Oi(n,i,0,[i.props,r]);if(Ki(),s(),ld(o)){if(o.then(Lf,Lf),e)return o.then(a=>{Df(i,a,e)}).catch(a=>{za(a,i,0)});i.asyncDep=o}else Df(i,o,e)}else hp(i,e)}function Df(i,e,t){ze(e)?i.type.__ssrInlineRender?i.ssrRender=e:i.render=e:dt(e)&&(i.setupState=Dd(e)),hp(i,t)}let If;function hp(i,e,t){const n=i.type;if(!i.render){if(!e&&If&&!n.render){const r=n.template||Su(i).template;if(r){const{isCustomElement:s,compilerOptions:o}=i.appContext.config,{delimiters:a,compilerOptions:l}=n,c=Vt(Vt({isCustomElement:s,delimiters:a},o),l);n.render=If(r,c)}}i.render=n.render||wn}{const r=vo(i);Yi();try{ug(i)}finally{Ki(),r()}}}const Kg={get(i,e){return on(i,"get",""),i[e]}};function Zg(i){const e=t=>{i.exposed=t||{}};return{attrs:new Proxy(i.attrs,Kg),slots:i.slots,emit:i.emit,expose:e}}function Tu(i){return i.exposed?i.exposeProxy||(i.exposeProxy=new Proxy(Dd(k_(i.exposed)),{get(e,t){if(t in e)return e[t];if(t in $s)return $s[t](i)},has(e,t){return t in e||t in $s}})):i.proxy}function Jg(i,e=!0){return ze(i)?i.displayName||i.name:i.name||e&&i.__name}function Qg(i){return ze(i)&&"__vccOpts"in i}const Cs=(i,e)=>z_(i,e,ja),ev="3.4.34";/**
* @vue/runtime-dom v3.4.34
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/const tv="http://www.w3.org/2000/svg",nv="http://www.w3.org/1998/Math/MathML",li=typeof document<"u"?document:null,Uf=li&&li.createElement("template"),iv={insert:(i,e,t)=>{e.insertBefore(i,t||null)},remove:i=>{const e=i.parentNode;e&&e.removeChild(i)},createElement:(i,e,t,n)=>{const r=e==="svg"?li.createElementNS(tv,i):e==="mathml"?li.createElementNS(nv,i):t?li.createElement(i,{is:t}):li.createElement(i);return i==="select"&&n&&n.multiple!=null&&r.setAttribute("multiple",n.multiple),r},createText:i=>li.createTextNode(i),createComment:i=>li.createComment(i),setText:(i,e)=>{i.nodeValue=e},setElementText:(i,e)=>{i.textContent=e},parentNode:i=>i.parentNode,nextSibling:i=>i.nextSibling,querySelector:i=>li.querySelector(i),setScopeId(i,e){i.setAttribute(e,"")},insertStaticContent(i,e,t,n,r,s){const o=t?t.previousSibling:e.lastChild;if(r&&(r===s||r.nextSibling))for(;e.insertBefore(r.cloneNode(!0),t),!(r===s||!(r=r.nextSibling)););else{Uf.innerHTML=n==="svg"?`<svg>${i}</svg>`:n==="mathml"?`<math>${i}</math>`:i;const a=Uf.content;if(n==="svg"||n==="mathml"){const l=a.firstChild;for(;l.firstChild;)a.appendChild(l.firstChild);a.removeChild(l)}e.insertBefore(a,t)}return[o?o.nextSibling:e.firstChild,t?t.previousSibling:e.lastChild]}},rv=Symbol("_vtc");function sv(i,e,t){const n=i[rv];n&&(e=(e?[e,...n]:[...n]).join(" ")),e==null?i.removeAttribute("class"):t?i.setAttribute("class",e):i.className=e}const Ff=Symbol("_vod"),ov=Symbol("_vsh"),av=Symbol(""),lv=/(^|;)\s*display\s*:/;function cv(i,e,t){const n=i.style,r=Mt(t);let s=!1;if(t&&!r){if(e)if(Mt(e))for(const o of e.split(";")){const a=o.slice(0,o.indexOf(":")).trim();t[a]==null&&ca(n,a,"")}else for(const o in e)t[o]==null&&ca(n,o,"");for(const o in t)o==="display"&&(s=!0),ca(n,o,t[o])}else if(r){if(e!==t){const o=n[av];o&&(t+=";"+o),n.cssText=t,s=lv.test(t)}}else e&&i.removeAttribute("style");Ff in i&&(i[Ff]=s?n.display:"",i[ov]&&(n.display="none"))}const Nf=/\s*!important$/;function ca(i,e,t){if(Be(t))t.forEach(n=>ca(i,e,n));else if(t==null&&(t=""),e.startsWith("--"))i.setProperty(e,t);else{const n=uv(i,e);Nf.test(t)?i.setProperty(Fr(n),t.replace(Nf,""),"important"):i[n]=t}}const Of=["Webkit","Moz","ms"],ml={};function uv(i,e){const t=ml[e];if(t)return t;let n=zn(e);if(n!=="filter"&&n in i)return ml[e]=n;n=Ba(n);for(let r=0;r<Of.length;r++){const s=Of[r]+n;if(s in i)return ml[e]=s}return e}const Bf="http://www.w3.org/1999/xlink";function kf(i,e,t,n,r,s=m_(e)){n&&e.startsWith("xlink:")?t==null?i.removeAttributeNS(Bf,e.slice(6,e.length)):i.setAttributeNS(Bf,e,t):t==null||s&&!dd(t)?i.removeAttribute(e):i.setAttribute(e,s?"":$i(t)?String(t):t)}function fv(i,e,t,n){if(e==="innerHTML"||e==="textContent"){if(t==null)return;i[e]=t;return}const r=i.tagName;if(e==="value"&&r!=="PROGRESS"&&!r.includes("-")){const o=r==="OPTION"?i.getAttribute("value")||"":i.value,a=t==null?"":String(t);(o!==a||!("_value"in i))&&(i.value=a),t==null&&i.removeAttribute(e),i._value=t;return}let s=!1;if(t===""||t==null){const o=typeof i[e];o==="boolean"?t=dd(t):t==null&&o==="string"?(t="",s=!0):o==="number"&&(t=0,s=!0)}try{i[e]=t}catch{}s&&i.removeAttribute(e)}function hv(i,e,t,n){i.addEventListener(e,t,n)}function dv(i,e,t,n){i.removeEventListener(e,t,n)}const zf=Symbol("_vei");function pv(i,e,t,n,r=null){const s=i[zf]||(i[zf]={}),o=s[e];if(n&&o)o.value=n;else{const[a,l]=mv(e);if(n){const c=s[e]=vv(n,r);hv(i,a,c,l)}else o&&(dv(i,a,o,l),s[e]=void 0)}}const Hf=/(?:Once|Passive|Capture)$/;function mv(i){let e;if(Hf.test(i)){e={};let n;for(;n=i.match(Hf);)i=i.slice(0,i.length-n[0].length),e[n[0].toLowerCase()]=!0}return[i[2]===":"?i.slice(3):Fr(i.slice(2)),e]}let _l=0;const _v=Promise.resolve(),gv=()=>_l||(_v.then(()=>_l=0),_l=Date.now());function vv(i,e){const t=n=>{if(!n._vts)n._vts=Date.now();else if(n._vts<=t.attached)return;kn(xv(n,t.value),e,5,[n])};return t.value=i,t.attached=gv(),t}function xv(i,e){if(Be(e)){const t=i.stopImmediatePropagation;return i.stopImmediatePropagation=()=>{t.call(i),i._stopped=!0},e.map(n=>r=>!r._stopped&&n&&n(r))}else return e}const Vf=i=>i.charCodeAt(0)===111&&i.charCodeAt(1)===110&&i.charCodeAt(2)>96&&i.charCodeAt(2)<123,yv=(i,e,t,n,r,s)=>{const o=r==="svg";e==="class"?sv(i,n,o):e==="style"?cv(i,t,n):Fa(e)?lu(e)||pv(i,e,t,n,s):(e[0]==="."?(e=e.slice(1),!0):e[0]==="^"?(e=e.slice(1),!1):Sv(i,e,n,o))?(fv(i,e,n),!i.tagName.includes("-")&&(e==="value"||e==="checked"||e==="selected")&&kf(i,e,n,o,s,e!=="value")):(e==="true-value"?i._trueValue=n:e==="false-value"&&(i._falseValue=n),kf(i,e,n,o))};function Sv(i,e,t,n){if(n)return!!(e==="innerHTML"||e==="textContent"||e in i&&Vf(e)&&ze(t));if(e==="spellcheck"||e==="draggable"||e==="translate"||e==="form"||e==="list"&&i.tagName==="INPUT"||e==="type"&&i.tagName==="TEXTAREA")return!1;if(e==="width"||e==="height"){const r=i.tagName;if(r==="IMG"||r==="VIDEO"||r==="CANVAS"||r==="SOURCE")return!1}return Vf(e)&&Mt(t)?!1:e in i}const Mv=Vt({patchProp:yv},iv);let Gf;function bv(){return Gf||(Gf=Tg(Mv))}const Ev=(...i)=>{const e=bv().createApp(...i),{mount:t}=e;return e.mount=n=>{const r=Tv(n);if(!r)return;const s=e._component;!ze(s)&&!s.render&&!s.template&&(s.template=r.innerHTML),r.innerHTML="";const o=t(r,!1,wv(r));return r instanceof Element&&(r.removeAttribute("v-cloak"),r.setAttribute("data-v-app","")),o},e};function wv(i){if(i instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&i instanceof MathMLElement)return"mathml"}function Tv(i){return Mt(i)?document.querySelector(i):i}function Av(i){return{all:i=i||new Map,on:function(e,t){var n=i.get(e);n?n.push(t):i.set(e,[t])},off:function(e,t){var n=i.get(e);n&&(t?n.splice(n.indexOf(t)>>>0,1):i.set(e,[]))},emit:function(e,t){var n=i.get(e);n&&n.slice().map(function(r){r(t)}),(n=i.get("*"))&&n.slice().map(function(r){r(e,t)})}}}const dp=Av(),Rv={class:"fixed top-0 left-0 w-full h-[15vh] flex justify-between items-center z-[1000] header"},Cv={key:1,href:"#start",class:"flex justify-center items-center cursor-pointer opacity-80 hover:opacity-90"},Pv={class:"nav"},Lv=Ln({__name:"Header",setup(i){function e(){dp.emit("scrollTop",null)}const t=["blog","resume","projects","photos"],n=It(!t.some(o=>window.location.href.includes(o))),r=It(window.location.href);window.addEventListener("hashchange",()=>{n.value=!t.some(o=>window.location.href.includes(o)),r.value=window.location.href});function s(o){return o==="home"?n.value?"opacity-90 underline underline-offset-4":"opacity-60":r.value.includes(o)?"opacity-90 underline underline-offset-4":"opacity-60"}return Zi(()=>{console.log(window.innerWidth)}),(o,a)=>(je(),Ke("div",Rv,[n.value?(je(),Ke("div",{key:0,onClick:e,class:"flex justify-center items-center cursor-pointer opacity-80 hover:opacity-90"}," ZACK STOUT ")):(je(),Ke("a",Cv,"ZACK STOUT")),_e("div",Pv,[_e("a",{href:"#start",class:xr(["cursor-pointer hover:opacity-90",s("home")])},"Home ",2),_e("a",{href:"#/blog",class:xr(["cursor-pointer hover:opacity-90",s("blog")])},"Writing ",2),_e("a",{href:"#/projects",class:xr(["cursor-pointer hover:opacity-90",s("projects")])},"Projects",2),_e("a",{href:"#/resume",class:xr(["cursor-pointer hover:opacity-90",s("resume")])},"About",2)])]))}}),Ps=(i,e)=>{const t=i.__vccOpts||i;for(const[n,r]of e)t[n]=r;return t},Dv=Ps(Lv,[["__scopeId","data-v-d19a54b4"]]);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Au="166",Iv=0,Wf=1,Uv=2,pp=1,Fv=2,ai=3,Xi=0,Qt=1,fi=2,Bi=0,fs=1,ro=2,Xf=3,jf=4,Nv=5,gr=100,Ov=101,Bv=102,kv=103,zv=104,Hv=200,Vv=201,Gv=202,Wv=203,hc=204,dc=205,Xv=206,jv=207,qv=208,$v=209,Yv=210,Kv=211,Zv=212,Jv=213,Qv=214,e0=0,t0=1,n0=2,Ma=3,i0=4,r0=5,s0=6,o0=7,mp=0,a0=1,l0=2,ki=0,c0=1,u0=2,f0=3,h0=4,d0=5,p0=6,m0=7,_p=300,xs=301,ys=302,pc=303,mc=304,qa=306,_c=1e3,yr=1001,gc=1002,Tn=1003,_0=1004,Uo=1005,On=1006,gl=1007,Sr=1008,_i=1009,gp=1010,vp=1011,so=1012,Ru=1013,Lr=1014,hi=1015,xo=1016,Cu=1017,Pu=1018,Ss=1020,xp=35902,yp=1021,Sp=1022,Bn=1023,Mp=1024,bp=1025,hs=1026,Ms=1027,Ep=1028,Lu=1029,wp=1030,Du=1031,Iu=1033,ua=33776,fa=33777,ha=33778,da=33779,vc=35840,xc=35841,yc=35842,Sc=35843,Mc=36196,bc=37492,Ec=37496,wc=37808,Tc=37809,Ac=37810,Rc=37811,Cc=37812,Pc=37813,Lc=37814,Dc=37815,Ic=37816,Uc=37817,Fc=37818,Nc=37819,Oc=37820,Bc=37821,pa=36492,kc=36494,zc=36495,Tp=36283,Hc=36284,Vc=36285,Gc=36286,g0=3200,v0=3201,x0=0,y0=1,Di="",Gn="srgb",Ji="srgb-linear",Uu="display-p3",$a="display-p3-linear",ba="linear",lt="srgb",Ea="rec709",wa="p3",zr=7680,qf=519,S0=512,M0=513,b0=514,Ap=515,E0=516,w0=517,T0=518,A0=519,$f=35044,Yf="300 es",di=2e3,Ta=2001;class Ls{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Ut=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vl=Math.PI/180,Wc=180/Math.PI;function yo(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ut[i&255]+Ut[i>>8&255]+Ut[i>>16&255]+Ut[i>>24&255]+"-"+Ut[e&255]+Ut[e>>8&255]+"-"+Ut[e>>16&15|64]+Ut[e>>24&255]+"-"+Ut[t&63|128]+Ut[t>>8&255]+"-"+Ut[t>>16&255]+Ut[t>>24&255]+Ut[n&255]+Ut[n>>8&255]+Ut[n>>16&255]+Ut[n>>24&255]).toLowerCase()}function Jt(i,e,t){return Math.max(e,Math.min(t,i))}function R0(i,e){return(i%e+e)%e}function xl(i,e,t){return(1-t)*i+t*e}function Fs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Kt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class it{constructor(e=0,t=0){it.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ve{constructor(e,t,n,r,s,o,a,l,c){Ve.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],m=n[5],v=n[8],_=r[0],d=r[3],p=r[6],x=r[1],g=r[4],S=r[7],w=r[2],b=r[5],T=r[8];return s[0]=o*_+a*x+l*w,s[3]=o*d+a*g+l*b,s[6]=o*p+a*S+l*T,s[1]=c*_+u*x+f*w,s[4]=c*d+u*g+f*b,s[7]=c*p+u*S+f*T,s[2]=h*_+m*x+v*w,s[5]=h*d+m*g+v*b,s[8]=h*p+m*S+v*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,h=a*l-u*s,m=c*s-o*l,v=t*f+n*h+r*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/v;return e[0]=f*_,e[1]=(r*c-u*n)*_,e[2]=(a*n-r*o)*_,e[3]=h*_,e[4]=(u*t-r*l)*_,e[5]=(r*s-a*t)*_,e[6]=m*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(yl.makeScale(e,t)),this}rotate(e){return this.premultiply(yl.makeRotation(-e)),this}translate(e,t){return this.premultiply(yl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const yl=new Ve;function Rp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Aa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function C0(){const i=Aa("canvas");return i.style.display="block",i}const Kf={};function Cp(i){i in Kf||(Kf[i]=!0,console.warn(i))}function P0(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const Zf=new Ve().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Jf=new Ve().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Fo={[Ji]:{transfer:ba,primaries:Ea,toReference:i=>i,fromReference:i=>i},[Gn]:{transfer:lt,primaries:Ea,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[$a]:{transfer:ba,primaries:wa,toReference:i=>i.applyMatrix3(Jf),fromReference:i=>i.applyMatrix3(Zf)},[Uu]:{transfer:lt,primaries:wa,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Jf),fromReference:i=>i.applyMatrix3(Zf).convertLinearToSRGB()}},L0=new Set([Ji,$a]),rt={enabled:!0,_workingColorSpace:Ji,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!L0.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;const n=Fo[e].toReference,r=Fo[t].fromReference;return r(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return Fo[i].primaries},getTransfer:function(i){return i===Di?ba:Fo[i].transfer}};function ds(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Sl(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Hr;class D0{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Hr===void 0&&(Hr=Aa("canvas")),Hr.width=e.width,Hr.height=e.height;const n=Hr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Hr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Aa("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ds(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ds(t[n]/255)*255):t[n]=ds(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let I0=0;class Pp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=yo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ml(r[o].image)):s.push(Ml(r[o]))}else s=Ml(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function Ml(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?D0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let U0=0;class en extends Ls{constructor(e=en.DEFAULT_IMAGE,t=en.DEFAULT_MAPPING,n=yr,r=yr,s=On,o=Sr,a=Bn,l=_i,c=en.DEFAULT_ANISOTROPY,u=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=yo(),this.name="",this.source=new Pp(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_p)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _c:e.x=e.x-Math.floor(e.x);break;case yr:e.x=e.x<0?0:1;break;case gc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _c:e.y=e.y-Math.floor(e.y);break;case yr:e.y=e.y<0?0:1;break;case gc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=_p;en.DEFAULT_ANISOTROPY=1;class Rt{constructor(e=0,t=0,n=0,r=1){Rt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],m=l[5],v=l[9],_=l[2],d=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-_)<.01&&Math.abs(v-d)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+_)<.1&&Math.abs(v+d)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const g=(c+1)/2,S=(m+1)/2,w=(p+1)/2,b=(u+h)/4,T=(f+_)/4,C=(v+d)/4;return g>S&&g>w?g<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(g),r=b/n,s=T/n):S>w?S<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),n=b/r,s=C/r):w<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),n=T/s,r=C/s),this.set(n,r,s,t),this}let x=Math.sqrt((d-v)*(d-v)+(f-_)*(f-_)+(h-u)*(h-u));return Math.abs(x)<.001&&(x=1),this.x=(d-v)/x,this.y=(f-_)/x,this.z=(h-u)/x,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class F0 extends Ls{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t);const r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new en(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Pp(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Dr extends F0{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Lp extends en{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class N0 extends en{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class So{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],f=n[r+3];const h=s[o+0],m=s[o+1],v=s[o+2],_=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=h,e[t+1]=m,e[t+2]=v,e[t+3]=_;return}if(f!==_||l!==h||c!==m||u!==v){let d=1-a;const p=l*h+c*m+u*v+f*_,x=p>=0?1:-1,g=1-p*p;if(g>Number.EPSILON){const w=Math.sqrt(g),b=Math.atan2(w,p*x);d=Math.sin(d*b)/w,a=Math.sin(a*b)/w}const S=a*x;if(l=l*d+h*S,c=c*d+m*S,u=u*d+v*S,f=f*d+_*S,d===1-a){const w=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=w,c*=w,u*=w,f*=w}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,o){const a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],f=s[o],h=s[o+1],m=s[o+2],v=s[o+3];return e[t]=a*v+u*f+l*m-c*h,e[t+1]=l*v+u*h+c*f-a*m,e[t+2]=c*v+u*m+a*h-l*f,e[t+3]=u*v-a*f-l*h-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),f=a(s/2),h=l(n/2),m=l(r/2),v=l(s/2);switch(o){case"XYZ":this._x=h*u*f+c*m*v,this._y=c*m*f-h*u*v,this._z=c*u*v+h*m*f,this._w=c*u*f-h*m*v;break;case"YXZ":this._x=h*u*f+c*m*v,this._y=c*m*f-h*u*v,this._z=c*u*v-h*m*f,this._w=c*u*f+h*m*v;break;case"ZXY":this._x=h*u*f-c*m*v,this._y=c*m*f+h*u*v,this._z=c*u*v+h*m*f,this._w=c*u*f-h*m*v;break;case"ZYX":this._x=h*u*f-c*m*v,this._y=c*m*f+h*u*v,this._z=c*u*v-h*m*f,this._w=c*u*f+h*m*v;break;case"YZX":this._x=h*u*f+c*m*v,this._y=c*m*f+h*u*v,this._z=c*u*v-h*m*f,this._w=c*u*f-h*m*v;break;case"XZY":this._x=h*u*f-c*m*v,this._y=c*m*f-h*u*v,this._z=c*u*v+h*m*f,this._w=c*u*f+h*m*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=n+a+f;if(h>0){const m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(u-l)*m,this._y=(s-c)*m,this._z=(o-r)*m}else if(n>a&&n>f){const m=2*Math.sqrt(1+n-a-f);this._w=(u-l)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+c)/m}else if(a>f){const m=2*Math.sqrt(1+a-n-f);this._w=(s-c)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+f-n-a);this._w=(o-r)/m,this._x=(s+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Jt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=o*f+this._w*h,this._x=n*f+this._x*h,this._y=r*f+this._y*h,this._z=s*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Y{constructor(e=0,t=0,n=0){Y.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Qf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Qf.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),u=2*(a*t-s*r),f=2*(s*n-o*t);return this.x=t+l*c+o*f-a*u,this.y=n+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bl.copy(this).projectOnVector(e),this.sub(bl)}reflect(e){return this.sub(bl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const bl=new Y,Qf=new So;class Mo{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(In.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(In.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=In.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,In):In.fromBufferAttribute(s,o),In.applyMatrix4(e.matrixWorld),this.expandByPoint(In);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),No.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),No.copy(n.boundingBox)),No.applyMatrix4(e.matrixWorld),this.union(No)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,In),In.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ns),Oo.subVectors(this.max,Ns),Vr.subVectors(e.a,Ns),Gr.subVectors(e.b,Ns),Wr.subVectors(e.c,Ns),bi.subVectors(Gr,Vr),Ei.subVectors(Wr,Gr),rr.subVectors(Vr,Wr);let t=[0,-bi.z,bi.y,0,-Ei.z,Ei.y,0,-rr.z,rr.y,bi.z,0,-bi.x,Ei.z,0,-Ei.x,rr.z,0,-rr.x,-bi.y,bi.x,0,-Ei.y,Ei.x,0,-rr.y,rr.x,0];return!El(t,Vr,Gr,Wr,Oo)||(t=[1,0,0,0,1,0,0,0,1],!El(t,Vr,Gr,Wr,Oo))?!1:(Bo.crossVectors(bi,Ei),t=[Bo.x,Bo.y,Bo.z],El(t,Vr,Gr,Wr,Oo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,In).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(In).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ni=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],In=new Y,No=new Mo,Vr=new Y,Gr=new Y,Wr=new Y,bi=new Y,Ei=new Y,rr=new Y,Ns=new Y,Oo=new Y,Bo=new Y,sr=new Y;function El(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){sr.fromArray(i,s);const a=r.x*Math.abs(sr.x)+r.y*Math.abs(sr.y)+r.z*Math.abs(sr.z),l=e.dot(sr),c=t.dot(sr),u=n.dot(sr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const O0=new Mo,Os=new Y,wl=new Y;class Fu{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):O0.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Os.subVectors(e,this.center);const t=Os.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Os,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Os.copy(e.center).add(wl)),this.expandByPoint(Os.copy(e.center).sub(wl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ii=new Y,Tl=new Y,ko=new Y,wi=new Y,Al=new Y,zo=new Y,Rl=new Y;class B0{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ii.copy(this.origin).addScaledVector(this.direction,t),ii.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Tl.copy(e).add(t).multiplyScalar(.5),ko.copy(t).sub(e).normalize(),wi.copy(this.origin).sub(Tl);const s=e.distanceTo(t)*.5,o=-this.direction.dot(ko),a=wi.dot(this.direction),l=-wi.dot(ko),c=wi.lengthSq(),u=Math.abs(1-o*o);let f,h,m,v;if(u>0)if(f=o*l-a,h=o*a-l,v=s*u,f>=0)if(h>=-v)if(h<=v){const _=1/u;f*=_,h*=_,m=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=s,f=Math.max(0,-(o*h+a)),m=-f*f+h*(h+2*l)+c;else h=-s,f=Math.max(0,-(o*h+a)),m=-f*f+h*(h+2*l)+c;else h<=-v?(f=Math.max(0,-(-o*s+a)),h=f>0?-s:Math.min(Math.max(-s,-l),s),m=-f*f+h*(h+2*l)+c):h<=v?(f=0,h=Math.min(Math.max(-s,-l),s),m=h*(h+2*l)+c):(f=Math.max(0,-(o*s+a)),h=f>0?s:Math.min(Math.max(-s,-l),s),m=-f*f+h*(h+2*l)+c);else h=o>0?-s:s,f=Math.max(0,-(o*h+a)),m=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Tl).addScaledVector(ko,h),m}intersectSphere(e,t){ii.subVectors(e.center,this.origin);const n=ii.dot(this.direction),r=ii.dot(ii)-n*n,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ii)!==null}intersectTriangle(e,t,n,r,s){Al.subVectors(t,e),zo.subVectors(n,e),Rl.crossVectors(Al,zo);let o=this.direction.dot(Rl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;wi.subVectors(this.origin,e);const l=a*this.direction.dot(zo.crossVectors(wi,zo));if(l<0)return null;const c=a*this.direction.dot(Al.cross(wi));if(c<0||l+c>o)return null;const u=-a*wi.dot(Rl);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class bt{constructor(e,t,n,r,s,o,a,l,c,u,f,h,m,v,_,d){bt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,u,f,h,m,v,_,d)}set(e,t,n,r,s,o,a,l,c,u,f,h,m,v,_,d){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=f,p[14]=h,p[3]=m,p[7]=v,p[11]=_,p[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new bt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/Xr.setFromMatrixColumn(e,0).length(),s=1/Xr.setFromMatrixColumn(e,1).length(),o=1/Xr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const h=o*u,m=o*f,v=a*u,_=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=m+v*c,t[5]=h-_*c,t[9]=-a*l,t[2]=_-h*c,t[6]=v+m*c,t[10]=o*l}else if(e.order==="YXZ"){const h=l*u,m=l*f,v=c*u,_=c*f;t[0]=h+_*a,t[4]=v*a-m,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=m*a-v,t[6]=_+h*a,t[10]=o*l}else if(e.order==="ZXY"){const h=l*u,m=l*f,v=c*u,_=c*f;t[0]=h-_*a,t[4]=-o*f,t[8]=v+m*a,t[1]=m+v*a,t[5]=o*u,t[9]=_-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const h=o*u,m=o*f,v=a*u,_=a*f;t[0]=l*u,t[4]=v*c-m,t[8]=h*c+_,t[1]=l*f,t[5]=_*c+h,t[9]=m*c-v,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const h=o*l,m=o*c,v=a*l,_=a*c;t[0]=l*u,t[4]=_-h*f,t[8]=v*f+m,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=m*f+v,t[10]=h-_*f}else if(e.order==="XZY"){const h=o*l,m=o*c,v=a*l,_=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+_,t[5]=o*u,t[9]=m*f-v,t[2]=v*f-m,t[6]=a*u,t[10]=_*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(k0,e,z0)}lookAt(e,t,n){const r=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),Ti.crossVectors(n,hn),Ti.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),Ti.crossVectors(n,hn)),Ti.normalize(),Ho.crossVectors(hn,Ti),r[0]=Ti.x,r[4]=Ho.x,r[8]=hn.x,r[1]=Ti.y,r[5]=Ho.y,r[9]=hn.y,r[2]=Ti.z,r[6]=Ho.z,r[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],m=n[13],v=n[2],_=n[6],d=n[10],p=n[14],x=n[3],g=n[7],S=n[11],w=n[15],b=r[0],T=r[4],C=r[8],M=r[12],E=r[1],D=r[5],W=r[9],k=r[13],K=r[2],ee=r[6],V=r[10],Q=r[14],N=r[3],ue=r[7],pe=r[11],ge=r[15];return s[0]=o*b+a*E+l*K+c*N,s[4]=o*T+a*D+l*ee+c*ue,s[8]=o*C+a*W+l*V+c*pe,s[12]=o*M+a*k+l*Q+c*ge,s[1]=u*b+f*E+h*K+m*N,s[5]=u*T+f*D+h*ee+m*ue,s[9]=u*C+f*W+h*V+m*pe,s[13]=u*M+f*k+h*Q+m*ge,s[2]=v*b+_*E+d*K+p*N,s[6]=v*T+_*D+d*ee+p*ue,s[10]=v*C+_*W+d*V+p*pe,s[14]=v*M+_*k+d*Q+p*ge,s[3]=x*b+g*E+S*K+w*N,s[7]=x*T+g*D+S*ee+w*ue,s[11]=x*C+g*W+S*V+w*pe,s[15]=x*M+g*k+S*Q+w*ge,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],m=e[14],v=e[3],_=e[7],d=e[11],p=e[15];return v*(+s*l*f-r*c*f-s*a*h+n*c*h+r*a*m-n*l*m)+_*(+t*l*m-t*c*h+s*o*h-r*o*m+r*c*u-s*l*u)+d*(+t*c*f-t*a*m-s*o*f+n*o*m+s*a*u-n*c*u)+p*(-r*a*u-t*l*f+t*a*h+r*o*f-n*o*h+n*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],m=e[11],v=e[12],_=e[13],d=e[14],p=e[15],x=f*d*c-_*h*c+_*l*m-a*d*m-f*l*p+a*h*p,g=v*h*c-u*d*c-v*l*m+o*d*m+u*l*p-o*h*p,S=u*_*c-v*f*c+v*a*m-o*_*m-u*a*p+o*f*p,w=v*f*l-u*_*l-v*a*h+o*_*h+u*a*d-o*f*d,b=t*x+n*g+r*S+s*w;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/b;return e[0]=x*T,e[1]=(_*h*s-f*d*s-_*r*m+n*d*m+f*r*p-n*h*p)*T,e[2]=(a*d*s-_*l*s+_*r*c-n*d*c-a*r*p+n*l*p)*T,e[3]=(f*l*s-a*h*s-f*r*c+n*h*c+a*r*m-n*l*m)*T,e[4]=g*T,e[5]=(u*d*s-v*h*s+v*r*m-t*d*m-u*r*p+t*h*p)*T,e[6]=(v*l*s-o*d*s-v*r*c+t*d*c+o*r*p-t*l*p)*T,e[7]=(o*h*s-u*l*s+u*r*c-t*h*c-o*r*m+t*l*m)*T,e[8]=S*T,e[9]=(v*f*s-u*_*s-v*n*m+t*_*m+u*n*p-t*f*p)*T,e[10]=(o*_*s-v*a*s+v*n*c-t*_*c-o*n*p+t*a*p)*T,e[11]=(u*a*s-o*f*s-u*n*c+t*f*c+o*n*m-t*a*m)*T,e[12]=w*T,e[13]=(u*_*r-v*f*r+v*n*h-t*_*h-u*n*d+t*f*d)*T,e[14]=(v*a*r-o*_*r-v*n*l+t*_*l+o*n*d-t*a*d)*T,e[15]=(o*f*r-u*a*r+u*n*l-t*f*l-o*n*h+t*a*h)*T,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,f=a+a,h=s*c,m=s*u,v=s*f,_=o*u,d=o*f,p=a*f,x=l*c,g=l*u,S=l*f,w=n.x,b=n.y,T=n.z;return r[0]=(1-(_+p))*w,r[1]=(m+S)*w,r[2]=(v-g)*w,r[3]=0,r[4]=(m-S)*b,r[5]=(1-(h+p))*b,r[6]=(d+x)*b,r[7]=0,r[8]=(v+g)*T,r[9]=(d-x)*T,r[10]=(1-(h+_))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=Xr.set(r[0],r[1],r[2]).length();const o=Xr.set(r[4],r[5],r[6]).length(),a=Xr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Un.copy(this);const c=1/s,u=1/o,f=1/a;return Un.elements[0]*=c,Un.elements[1]*=c,Un.elements[2]*=c,Un.elements[4]*=u,Un.elements[5]*=u,Un.elements[6]*=u,Un.elements[8]*=f,Un.elements[9]*=f,Un.elements[10]*=f,t.setFromRotationMatrix(Un),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=di){const l=this.elements,c=2*s/(t-e),u=2*s/(n-r),f=(t+e)/(t-e),h=(n+r)/(n-r);let m,v;if(a===di)m=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===Ta)m=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=di){const l=this.elements,c=1/(t-e),u=1/(n-r),f=1/(o-s),h=(t+e)*c,m=(n+r)*u;let v,_;if(a===di)v=(o+s)*f,_=-2*f;else if(a===Ta)v=s*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=_,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Xr=new Y,Un=new bt,k0=new Y(0,0,0),z0=new Y(1,1,1),Ti=new Y,Ho=new Y,hn=new Y,eh=new bt,th=new So;class gi{constructor(e=0,t=0,n=0,r=gi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],h=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Jt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return eh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(eh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return th.setFromEuler(this),this.setFromQuaternion(th,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}gi.DEFAULT_ORDER="XYZ";class Dp{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let H0=0;const nh=new Y,jr=new So,ri=new bt,Vo=new Y,Bs=new Y,V0=new Y,G0=new So,ih=new Y(1,0,0),rh=new Y(0,1,0),sh=new Y(0,0,1),oh={type:"added"},W0={type:"removed"},qr={type:"childadded",child:null},Cl={type:"childremoved",child:null};class xn extends Ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=yo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xn.DEFAULT_UP.clone();const e=new Y,t=new gi,n=new So,r=new Y(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new bt},normalMatrix:{value:new Ve}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=xn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Dp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return jr.setFromAxisAngle(e,t),this.quaternion.multiply(jr),this}rotateOnWorldAxis(e,t){return jr.setFromAxisAngle(e,t),this.quaternion.premultiply(jr),this}rotateX(e){return this.rotateOnAxis(ih,e)}rotateY(e){return this.rotateOnAxis(rh,e)}rotateZ(e){return this.rotateOnAxis(sh,e)}translateOnAxis(e,t){return nh.copy(e).applyQuaternion(this.quaternion),this.position.add(nh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ih,e)}translateY(e){return this.translateOnAxis(rh,e)}translateZ(e){return this.translateOnAxis(sh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Vo.copy(e):Vo.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(Bs,Vo,this.up):ri.lookAt(Vo,Bs,this.up),this.quaternion.setFromRotationMatrix(ri),r&&(ri.extractRotation(r.matrixWorld),jr.setFromRotationMatrix(ri),this.quaternion.premultiply(jr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(oh),qr.child=e,this.dispatchEvent(qr),qr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(W0),Cl.child=e,this.dispatchEvent(Cl),Cl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(oh),qr.child=e,this.dispatchEvent(qr),qr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,e,V0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,G0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),m=o(e.animations),v=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),m.length>0&&(n.animations=m),v.length>0&&(n.nodes=v)}return n.object=r,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}xn.DEFAULT_UP=new Y(0,1,0);xn.DEFAULT_MATRIX_AUTO_UPDATE=!0;xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Fn=new Y,si=new Y,Pl=new Y,oi=new Y,$r=new Y,Yr=new Y,ah=new Y,Ll=new Y,Dl=new Y,Il=new Y;class $n{constructor(e=new Y,t=new Y,n=new Y){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Fn.subVectors(e,t),r.cross(Fn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Fn.subVectors(r,t),si.subVectors(n,t),Pl.subVectors(e,t);const o=Fn.dot(Fn),a=Fn.dot(si),l=Fn.dot(Pl),c=si.dot(si),u=si.dot(Pl),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;const h=1/f,m=(c*l-a*u)*h,v=(o*u-a*l)*h;return s.set(1-m-v,v,m)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,oi.x),l.addScaledVector(o,oi.y),l.addScaledVector(a,oi.z),l)}static isFrontFacing(e,t,n,r){return Fn.subVectors(n,t),si.subVectors(e,t),Fn.cross(si).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),si.subVectors(this.a,this.b),Fn.cross(si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return $n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return $n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return $n.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return $n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return $n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let o,a;$r.subVectors(r,n),Yr.subVectors(s,n),Ll.subVectors(e,n);const l=$r.dot(Ll),c=Yr.dot(Ll);if(l<=0&&c<=0)return t.copy(n);Dl.subVectors(e,r);const u=$r.dot(Dl),f=Yr.dot(Dl);if(u>=0&&f<=u)return t.copy(r);const h=l*f-u*c;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector($r,o);Il.subVectors(e,s);const m=$r.dot(Il),v=Yr.dot(Il);if(v>=0&&m<=v)return t.copy(s);const _=m*c-l*v;if(_<=0&&c>=0&&v<=0)return a=c/(c-v),t.copy(n).addScaledVector(Yr,a);const d=u*v-m*f;if(d<=0&&f-u>=0&&m-v>=0)return ah.subVectors(s,r),a=(f-u)/(f-u+(m-v)),t.copy(r).addScaledVector(ah,a);const p=1/(d+_+h);return o=_*p,a=h*p,t.copy(n).addScaledVector($r,o).addScaledVector(Yr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Ip={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},Go={h:0,s:0,l:0};function Ul(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ye{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=rt.workingColorSpace){if(e=R0(e,1),t=Jt(t,0,1),n=Jt(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Ul(o,s,e+1/3),this.g=Ul(o,s,e),this.b=Ul(o,s,e-1/3)}return rt.toWorkingColorSpace(this,r),this}setStyle(e,t=Gn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gn){const n=Ip[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ds(e.r),this.g=ds(e.g),this.b=ds(e.b),this}copyLinearToSRGB(e){return this.r=Sl(e.r),this.g=Sl(e.g),this.b=Sl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gn){return rt.fromWorkingColorSpace(Ft.copy(this),e),Math.round(Jt(Ft.r*255,0,255))*65536+Math.round(Jt(Ft.g*255,0,255))*256+Math.round(Jt(Ft.b*255,0,255))}getHexString(e=Gn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.fromWorkingColorSpace(Ft.copy(this),t);const n=Ft.r,r=Ft.g,s=Ft.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-n)/f+2;break;case s:l=(n-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=rt.workingColorSpace){return rt.fromWorkingColorSpace(Ft.copy(this),t),e.r=Ft.r,e.g=Ft.g,e.b=Ft.b,e}getStyle(e=Gn){rt.fromWorkingColorSpace(Ft.copy(this),e);const t=Ft.r,n=Ft.g,r=Ft.b;return e!==Gn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Ai),this.setHSL(Ai.h+e,Ai.s+t,Ai.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ai),e.getHSL(Go);const n=xl(Ai.h,Go.h,t),r=xl(Ai.s,Go.s,t),s=xl(Ai.l,Go.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ft=new Ye;Ye.NAMES=Ip;let X0=0;class Ya extends Ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=yo(),this.name="",this.type="Material",this.blending=fs,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hc,this.blendDst=dc,this.blendEquation=gr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=Ma,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zr,this.stencilZFail=zr,this.stencilZPass=zr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==fs&&(n.blending=this.blending),this.side!==Xi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==hc&&(n.blendSrc=this.blendSrc),this.blendDst!==dc&&(n.blendDst=this.blendDst),this.blendEquation!==gr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ma&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==zr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==zr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}onBeforeRender(){console.warn("Material: onBeforeRender() has been removed.")}}class Up extends Ya{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=mp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const yt=new Y,Wo=new it;class Jn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=$f,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=hi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return Cp("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Wo.fromBufferAttribute(this,t),Wo.applyMatrix3(e),this.setXY(t,Wo.x,Wo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix3(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix4(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyNormalMatrix(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.transformDirection(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Fs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Kt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Fs(t,this.array)),t}setX(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Fs(t,this.array)),t}setY(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Fs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Fs(t,this.array)),t}setW(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),n=Kt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),n=Kt(n,this.array),r=Kt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),n=Kt(n,this.array),r=Kt(r,this.array),s=Kt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==$f&&(e.usage=this.usage),e}}class Fp extends Jn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Np extends Jn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class wr extends Jn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let j0=0;const bn=new bt,Fl=new xn,Kr=new Y,dn=new Mo,ks=new Mo,Tt=new Y;class Or extends Ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=yo(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rp(e)?Np:Fp)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Ve().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return bn.makeRotationFromQuaternion(e),this.applyMatrix4(bn),this}rotateX(e){return bn.makeRotationX(e),this.applyMatrix4(bn),this}rotateY(e){return bn.makeRotationY(e),this.applyMatrix4(bn),this}rotateZ(e){return bn.makeRotationZ(e),this.applyMatrix4(bn),this}translate(e,t,n){return bn.makeTranslation(e,t,n),this.applyMatrix4(bn),this}scale(e,t,n){return bn.makeScale(e,t,n),this.applyMatrix4(bn),this}lookAt(e){return Fl.lookAt(e),Fl.updateMatrix(),this.applyMatrix4(Fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Kr).negate(),this.translate(Kr.x,Kr.y,Kr.z),this}setFromPoints(e){const t=[];for(let n=0,r=e.length;n<r;n++){const s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new wr(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];dn.setFromBufferAttribute(s),this.morphTargetsRelative?(Tt.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Tt),Tt.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Tt)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fu);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){const n=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];ks.setFromBufferAttribute(a),this.morphTargetsRelative?(Tt.addVectors(dn.min,ks.min),dn.expandByPoint(Tt),Tt.addVectors(dn.max,ks.max),dn.expandByPoint(Tt)):(dn.expandByPoint(ks.min),dn.expandByPoint(ks.max))}dn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Tt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Tt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Tt.fromBufferAttribute(a,c),l&&(Kr.fromBufferAttribute(e,c),Tt.add(Kr)),r=Math.max(r,n.distanceToSquared(Tt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Jn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new Y,l[C]=new Y;const c=new Y,u=new Y,f=new Y,h=new it,m=new it,v=new it,_=new Y,d=new Y;function p(C,M,E){c.fromBufferAttribute(n,C),u.fromBufferAttribute(n,M),f.fromBufferAttribute(n,E),h.fromBufferAttribute(s,C),m.fromBufferAttribute(s,M),v.fromBufferAttribute(s,E),u.sub(c),f.sub(c),m.sub(h),v.sub(h);const D=1/(m.x*v.y-v.x*m.y);isFinite(D)&&(_.copy(u).multiplyScalar(v.y).addScaledVector(f,-m.y).multiplyScalar(D),d.copy(f).multiplyScalar(m.x).addScaledVector(u,-v.x).multiplyScalar(D),a[C].add(_),a[M].add(_),a[E].add(_),l[C].add(d),l[M].add(d),l[E].add(d))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let C=0,M=x.length;C<M;++C){const E=x[C],D=E.start,W=E.count;for(let k=D,K=D+W;k<K;k+=3)p(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const g=new Y,S=new Y,w=new Y,b=new Y;function T(C){w.fromBufferAttribute(r,C),b.copy(w);const M=a[C];g.copy(M),g.sub(w.multiplyScalar(w.dot(M))).normalize(),S.crossVectors(b,M);const D=S.dot(l[C])<0?-1:1;o.setXYZW(C,g.x,g.y,g.z,D)}for(let C=0,M=x.length;C<M;++C){const E=x[C],D=E.start,W=E.count;for(let k=D,K=D+W;k<K;k+=3)T(e.getX(k+0)),T(e.getX(k+1)),T(e.getX(k+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Jn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,m=n.count;h<m;h++)n.setXYZ(h,0,0,0);const r=new Y,s=new Y,o=new Y,a=new Y,l=new Y,c=new Y,u=new Y,f=new Y;if(e)for(let h=0,m=e.count;h<m;h+=3){const v=e.getX(h+0),_=e.getX(h+1),d=e.getX(h+2);r.fromBufferAttribute(t,v),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,d),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(n,v),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,d),a.add(u),l.add(u),c.add(u),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let h=0,m=t.count;h<m;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Tt.fromBufferAttribute(e,t),Tt.normalize(),e.setXYZ(t,Tt.x,Tt.y,Tt.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u);let m=0,v=0;for(let _=0,d=l.length;_<d;_++){a.isInterleavedBufferAttribute?m=l[_]*a.data.stride+a.offset:m=l[_]*u;for(let p=0;p<u;p++)h[v++]=c[m++]}return new Jn(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Or,n=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,n);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){const h=c[u],m=e(h,n);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){const m=c[f];u.push(m.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],f=s[c];for(let h=0,m=f.length;h<m;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const lh=new bt,or=new B0,Xo=new Fu,ch=new Y,Zr=new Y,Jr=new Y,Qr=new Y,Nl=new Y,jo=new Y,qo=new it,$o=new it,Yo=new it,uh=new Y,fh=new Y,hh=new Y,Ko=new Y,Zo=new Y;class gn extends xn{constructor(e=new Or,t=new Up){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){jo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],f=s[l];u!==0&&(Nl.fromBufferAttribute(f,e),o?jo.addScaledVector(Nl,u):jo.addScaledVector(Nl.sub(t),u))}t.add(jo)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xo.copy(n.boundingSphere),Xo.applyMatrix4(s),or.copy(e.ray).recast(e.near),!(Xo.containsPoint(or.origin)===!1&&(or.intersectSphere(Xo,ch)===null||or.origin.distanceToSquared(ch)>(e.far-e.near)**2))&&(lh.copy(s).invert(),or.copy(e.ray).applyMatrix4(lh),!(n.boundingBox!==null&&or.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,or)))}_computeIntersections(e,t,n){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,_=h.length;v<_;v++){const d=h[v],p=o[d.materialIndex],x=Math.max(d.start,m.start),g=Math.min(a.count,Math.min(d.start+d.count,m.start+m.count));for(let S=x,w=g;S<w;S+=3){const b=a.getX(S),T=a.getX(S+1),C=a.getX(S+2);r=Jo(this,p,e,n,c,u,f,b,T,C),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=d.materialIndex,t.push(r))}}else{const v=Math.max(0,m.start),_=Math.min(a.count,m.start+m.count);for(let d=v,p=_;d<p;d+=3){const x=a.getX(d),g=a.getX(d+1),S=a.getX(d+2);r=Jo(this,o,e,n,c,u,f,x,g,S),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,_=h.length;v<_;v++){const d=h[v],p=o[d.materialIndex],x=Math.max(d.start,m.start),g=Math.min(l.count,Math.min(d.start+d.count,m.start+m.count));for(let S=x,w=g;S<w;S+=3){const b=S,T=S+1,C=S+2;r=Jo(this,p,e,n,c,u,f,b,T,C),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=d.materialIndex,t.push(r))}}else{const v=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let d=v,p=_;d<p;d+=3){const x=d,g=d+1,S=d+2;r=Jo(this,o,e,n,c,u,f,x,g,S),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}}function q0(i,e,t,n,r,s,o,a){let l;if(e.side===Qt?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===Xi,a),l===null)return null;Zo.copy(a),Zo.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Zo);return c<t.near||c>t.far?null:{distance:c,point:Zo.clone(),object:i}}function Jo(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,Zr),i.getVertexPosition(l,Jr),i.getVertexPosition(c,Qr);const u=q0(i,e,t,n,Zr,Jr,Qr,Ko);if(u){r&&(qo.fromBufferAttribute(r,a),$o.fromBufferAttribute(r,l),Yo.fromBufferAttribute(r,c),u.uv=$n.getInterpolation(Ko,Zr,Jr,Qr,qo,$o,Yo,new it)),s&&(qo.fromBufferAttribute(s,a),$o.fromBufferAttribute(s,l),Yo.fromBufferAttribute(s,c),u.uv1=$n.getInterpolation(Ko,Zr,Jr,Qr,qo,$o,Yo,new it)),o&&(uh.fromBufferAttribute(o,a),fh.fromBufferAttribute(o,l),hh.fromBufferAttribute(o,c),u.normal=$n.getInterpolation(Ko,Zr,Jr,Qr,uh,fh,hh,new Y),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new Y,materialIndex:0};$n.getNormal(Zr,Jr,Qr,f.normal),u.face=f}return u}class bo extends Or{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],f=[];let h=0,m=0;v("z","y","x",-1,-1,n,t,e,o,s,0),v("z","y","x",1,-1,n,t,-e,o,s,1),v("x","z","y",1,1,e,n,t,r,o,2),v("x","z","y",1,-1,e,n,-t,r,o,3),v("x","y","z",1,-1,e,t,n,r,s,4),v("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new wr(c,3)),this.setAttribute("normal",new wr(u,3)),this.setAttribute("uv",new wr(f,2));function v(_,d,p,x,g,S,w,b,T,C,M){const E=S/T,D=w/C,W=S/2,k=w/2,K=b/2,ee=T+1,V=C+1;let Q=0,N=0;const ue=new Y;for(let pe=0;pe<V;pe++){const ge=pe*D-k;for(let Ee=0;Ee<ee;Ee++){const Ge=Ee*E-W;ue[_]=Ge*x,ue[d]=ge*g,ue[p]=K,c.push(ue.x,ue.y,ue.z),ue[_]=0,ue[d]=0,ue[p]=b>0?1:-1,u.push(ue.x,ue.y,ue.z),f.push(Ee/T),f.push(1-pe/C),Q+=1}}for(let pe=0;pe<C;pe++)for(let ge=0;ge<T;ge++){const Ee=h+ge+ee*pe,Ge=h+ge+ee*(pe+1),J=h+(ge+1)+ee*(pe+1),ae=h+(ge+1)+ee*pe;l.push(Ee,Ge,ae),l.push(Ge,J,ae),N+=6}a.addGroup(m,N,M),m+=N,h+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function bs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Wt(i){const e={};for(let t=0;t<i.length;t++){const n=bs(i[t]);for(const r in n)e[r]=n[r]}return e}function $0(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Op(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}const Y0={clone:bs,merge:Wt};var K0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Z0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Cn extends Ya{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=K0,this.fragmentShader=Z0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bs(e.uniforms),this.uniformsGroups=$0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Bp extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=di}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ri=new Y,dh=new it,ph=new it;class jt extends Bp{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Wc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(vl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Wc*2*Math.atan(Math.tan(vl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z)}getViewSize(e,t){return this.getViewBounds(e,dh,ph),t.subVectors(ph,dh)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(vl*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const es=-90,ts=1;class J0 extends xn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new jt(es,ts,e,t);r.layers=this.layers,this.add(r);const s=new jt(es,ts,e,t);s.layers=this.layers,this.add(s);const o=new jt(es,ts,e,t);o.layers=this.layers,this.add(o);const a=new jt(es,ts,e,t);a.layers=this.layers,this.add(a);const l=new jt(es,ts,e,t);l.layers=this.layers,this.add(l);const c=new jt(es,ts,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===di)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ta)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(f,h,m),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class kp extends en{constructor(e,t,n,r,s,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:xs,super(e,t,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Q0 extends Dr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new kp(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:On}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new bo(5,5,5),s=new Cn({name:"CubemapFromEquirect",uniforms:bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qt,blending:Bi});s.uniforms.tEquirect.value=t;const o=new gn(r,s),a=t.minFilter;return t.minFilter===Sr&&(t.minFilter=On),new J0(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,r){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}}const Ol=new Y,ex=new Y,tx=new Ve;class hr{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=Ol.subVectors(n,t).cross(ex.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Ol),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||tx.getNormalMatrix(e),r=this.coplanarPoint(Ol).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ar=new Fu,Qo=new Y;class zp{constructor(e=new hr,t=new hr,n=new hr,r=new hr,s=new hr,o=new hr){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=di){const n=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],u=r[5],f=r[6],h=r[7],m=r[8],v=r[9],_=r[10],d=r[11],p=r[12],x=r[13],g=r[14],S=r[15];if(n[0].setComponents(l-s,h-c,d-m,S-p).normalize(),n[1].setComponents(l+s,h+c,d+m,S+p).normalize(),n[2].setComponents(l+o,h+u,d+v,S+x).normalize(),n[3].setComponents(l-o,h-u,d-v,S-x).normalize(),n[4].setComponents(l-a,h-f,d-_,S-g).normalize(),t===di)n[5].setComponents(l+a,h+f,d+_,S+g).normalize();else if(t===Ta)n[5].setComponents(a,f,_,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ar.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ar.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ar)}intersectsSprite(e){return ar.center.set(0,0,0),ar.radius=.7071067811865476,ar.applyMatrix4(e.matrixWorld),this.intersectsSphere(ar)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(Qo.x=r.normal.x>0?e.max.x:e.min.x,Qo.y=r.normal.y>0?e.max.y:e.min.y,Qo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Qo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Hp(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function nx(i){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,f=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),a.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){const u=l.array,f=l._updateRange,h=l.updateRanges;if(i.bindBuffer(c,a),f.count===-1&&h.length===0&&i.bufferSubData(c,0,u),h.length!==0){for(let m=0,v=h.length;m<v;m++){const _=h[m];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}f.count!==-1&&(i.bufferSubData(c,f.offset*u.BYTES_PER_ELEMENT,u,f.offset,f.count),f.count=-1),l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}class Qi extends Or{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,f=e/a,h=t/l,m=[],v=[],_=[],d=[];for(let p=0;p<u;p++){const x=p*h-o;for(let g=0;g<c;g++){const S=g*f-s;v.push(S,-x,0),_.push(0,0,1),d.push(g/a),d.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<a;x++){const g=x+c*p,S=x+c*(p+1),w=x+1+c*(p+1),b=x+1+c*p;m.push(g,S,b),m.push(S,w,b)}this.setIndex(m),this.setAttribute("position",new wr(v,3)),this.setAttribute("normal",new wr(_,3)),this.setAttribute("uv",new wr(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qi(e.width,e.height,e.widthSegments,e.heightSegments)}}var ix=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rx=`#ifdef USE_ALPHAHASH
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
#endif`,sx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ox=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ax=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cx=`#ifdef USE_AOMAP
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
#endif`,ux=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fx=`#ifdef USE_BATCHING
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
#endif`,hx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,px=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_x=`#ifdef USE_IRIDESCENCE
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
#endif`,gx=`#ifdef USE_BUMPMAP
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
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ex=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Tx=`#define PI 3.141592653589793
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
} // validated`,Ax=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rx=`vec3 transformedNormal = objectNormal;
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
#endif`,Cx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Px=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ix="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ux=`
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
}`,Fx=`#ifdef USE_ENVMAP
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
#endif`,Nx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ox=`#ifdef USE_ENVMAP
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
#endif`,Bx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kx=`#ifdef USE_ENVMAP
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
#endif`,zx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wx=`#ifdef USE_GRADIENTMAP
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
}`,Xx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$x=`uniform bool receiveShadow;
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
#endif`,Yx=`#ifdef USE_ENVMAP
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
#endif`,Kx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ey=`PhysicalMaterial material;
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
#endif`,ty=`struct PhysicalMaterial {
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
}`,ny=`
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
#endif`,iy=`#if defined( RE_IndirectDiffuse )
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
#endif`,ry=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sy=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,oy=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ay=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ly=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,uy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hy=`#if defined( USE_POINTS_UV )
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
#endif`,dy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,py=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,my=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_y=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vy=`#ifdef USE_MORPHTARGETS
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
#endif`,xy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,My=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,by=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ey=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wy=`#ifdef USE_NORMALMAP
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
#endif`,Ty=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ay=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ry=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Py=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ly=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Iy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Uy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ny=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Oy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,By=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ky=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hy=`float getShadowMask() {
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
}`,Vy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gy=`#ifdef USE_SKINNING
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
#endif`,Wy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xy=`#ifdef USE_SKINNING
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
#endif`,jy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$y=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ky=`#ifdef USE_TRANSMISSION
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
#endif`,Zy=`#ifdef USE_TRANSMISSION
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
#endif`,Jy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const nS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,iS=`uniform sampler2D t2D;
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
}`,rS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sS=`#ifdef ENVMAP_TYPE_CUBE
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
}`,oS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,aS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lS=`#include <common>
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
}`,cS=`#if DEPTH_PACKING == 3200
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
}`,uS=`#define DISTANCE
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
}`,fS=`#define DISTANCE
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
}`,hS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pS=`uniform float scale;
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
}`,mS=`uniform vec3 diffuse;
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
}`,_S=`#include <common>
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
}`,gS=`uniform vec3 diffuse;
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
}`,vS=`#define LAMBERT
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
}`,xS=`#define LAMBERT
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
}`,yS=`#define MATCAP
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
}`,SS=`#define MATCAP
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
}`,MS=`#define NORMAL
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
}`,bS=`#define NORMAL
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
}`,ES=`#define PHONG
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
}`,wS=`#define PHONG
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
}`,TS=`#define STANDARD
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
}`,AS=`#define STANDARD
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
}`,RS=`#define TOON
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
}`,CS=`#define TOON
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
}`,PS=`uniform float size;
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
}`,LS=`uniform vec3 diffuse;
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
}`,DS=`#include <common>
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
}`,IS=`uniform vec3 color;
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
}`,US=`uniform float rotation;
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
}`,FS=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:ix,alphahash_pars_fragment:rx,alphamap_fragment:sx,alphamap_pars_fragment:ox,alphatest_fragment:ax,alphatest_pars_fragment:lx,aomap_fragment:cx,aomap_pars_fragment:ux,batching_pars_vertex:fx,batching_vertex:hx,begin_vertex:dx,beginnormal_vertex:px,bsdfs:mx,iridescence_fragment:_x,bumpmap_pars_fragment:gx,clipping_planes_fragment:vx,clipping_planes_pars_fragment:xx,clipping_planes_pars_vertex:yx,clipping_planes_vertex:Sx,color_fragment:Mx,color_pars_fragment:bx,color_pars_vertex:Ex,color_vertex:wx,common:Tx,cube_uv_reflection_fragment:Ax,defaultnormal_vertex:Rx,displacementmap_pars_vertex:Cx,displacementmap_vertex:Px,emissivemap_fragment:Lx,emissivemap_pars_fragment:Dx,colorspace_fragment:Ix,colorspace_pars_fragment:Ux,envmap_fragment:Fx,envmap_common_pars_fragment:Nx,envmap_pars_fragment:Ox,envmap_pars_vertex:Bx,envmap_physical_pars_fragment:Yx,envmap_vertex:kx,fog_vertex:zx,fog_pars_vertex:Hx,fog_fragment:Vx,fog_pars_fragment:Gx,gradientmap_pars_fragment:Wx,lightmap_pars_fragment:Xx,lights_lambert_fragment:jx,lights_lambert_pars_fragment:qx,lights_pars_begin:$x,lights_toon_fragment:Kx,lights_toon_pars_fragment:Zx,lights_phong_fragment:Jx,lights_phong_pars_fragment:Qx,lights_physical_fragment:ey,lights_physical_pars_fragment:ty,lights_fragment_begin:ny,lights_fragment_maps:iy,lights_fragment_end:ry,logdepthbuf_fragment:sy,logdepthbuf_pars_fragment:oy,logdepthbuf_pars_vertex:ay,logdepthbuf_vertex:ly,map_fragment:cy,map_pars_fragment:uy,map_particle_fragment:fy,map_particle_pars_fragment:hy,metalnessmap_fragment:dy,metalnessmap_pars_fragment:py,morphinstance_vertex:my,morphcolor_vertex:_y,morphnormal_vertex:gy,morphtarget_pars_vertex:vy,morphtarget_vertex:xy,normal_fragment_begin:yy,normal_fragment_maps:Sy,normal_pars_fragment:My,normal_pars_vertex:by,normal_vertex:Ey,normalmap_pars_fragment:wy,clearcoat_normal_fragment_begin:Ty,clearcoat_normal_fragment_maps:Ay,clearcoat_pars_fragment:Ry,iridescence_pars_fragment:Cy,opaque_fragment:Py,packing:Ly,premultiplied_alpha_fragment:Dy,project_vertex:Iy,dithering_fragment:Uy,dithering_pars_fragment:Fy,roughnessmap_fragment:Ny,roughnessmap_pars_fragment:Oy,shadowmap_pars_fragment:By,shadowmap_pars_vertex:ky,shadowmap_vertex:zy,shadowmask_pars_fragment:Hy,skinbase_vertex:Vy,skinning_pars_vertex:Gy,skinning_vertex:Wy,skinnormal_vertex:Xy,specularmap_fragment:jy,specularmap_pars_fragment:qy,tonemapping_fragment:$y,tonemapping_pars_fragment:Yy,transmission_fragment:Ky,transmission_pars_fragment:Zy,uv_pars_fragment:Jy,uv_pars_vertex:Qy,uv_vertex:eS,worldpos_vertex:tS,background_vert:nS,background_frag:iS,backgroundCube_vert:rS,backgroundCube_frag:sS,cube_vert:oS,cube_frag:aS,depth_vert:lS,depth_frag:cS,distanceRGBA_vert:uS,distanceRGBA_frag:fS,equirect_vert:hS,equirect_frag:dS,linedashed_vert:pS,linedashed_frag:mS,meshbasic_vert:_S,meshbasic_frag:gS,meshlambert_vert:vS,meshlambert_frag:xS,meshmatcap_vert:yS,meshmatcap_frag:SS,meshnormal_vert:MS,meshnormal_frag:bS,meshphong_vert:ES,meshphong_frag:wS,meshphysical_vert:TS,meshphysical_frag:AS,meshtoon_vert:RS,meshtoon_frag:CS,points_vert:PS,points_frag:LS,shadow_vert:DS,shadow_frag:IS,sprite_vert:US,sprite_frag:FS},ve={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},jn={basic:{uniforms:Wt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:Wt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Ye(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:Wt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:Wt([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:Wt([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Ye(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:Wt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:Wt([ve.points,ve.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:Wt([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:Wt([ve.common,ve.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:Wt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:Wt([ve.sprite,ve.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:Wt([ve.common,ve.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:Wt([ve.lights,ve.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};jn.physical={uniforms:Wt([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};const ea={r:0,b:0,g:0},lr=new gi,NS=new bt;function OS(i,e,t,n,r,s,o){const a=new Ye(0);let l=s===!0?0:1,c,u,f=null,h=0,m=null;function v(x){let g=x.isScene===!0?x.background:null;return g&&g.isTexture&&(g=(x.backgroundBlurriness>0?t:e).get(g)),g}function _(x){let g=!1;const S=v(x);S===null?p(a,l):S&&S.isColor&&(p(S,1),g=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||g)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function d(x,g){const S=v(g);S&&(S.isCubeTexture||S.mapping===qa)?(u===void 0&&(u=new gn(new bo(1,1,1),new Cn({name:"BackgroundCubeMaterial",uniforms:bs(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,b,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),lr.copy(g.backgroundRotation),lr.x*=-1,lr.y*=-1,lr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(lr.y*=-1,lr.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(NS.makeRotationFromEuler(lr)),u.material.toneMapped=rt.getTransfer(S.colorSpace)!==lt,(f!==S||h!==S.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,f=S,h=S.version,m=i.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new gn(new Qi(2,2),new Cn({name:"BackgroundMaterial",uniforms:bs(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.toneMapped=rt.getTransfer(S.colorSpace)!==lt,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(f!==S||h!==S.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,f=S,h=S.version,m=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,g){x.getRGB(ea,Op(i)),n.buffers.color.setClear(ea.r,ea.g,ea.b,g,o)}return{getClearColor:function(){return a},setClearColor:function(x,g=1){a.set(x),l=g,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(a,l)},render:_,addToRenderList:d}}function BS(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null);let s=r,o=!1;function a(E,D,W,k,K){let ee=!1;const V=f(k,W,D);s!==V&&(s=V,c(s.object)),ee=m(E,k,W,K),ee&&v(E,k,W,K),K!==null&&e.update(K,i.ELEMENT_ARRAY_BUFFER),(ee||o)&&(o=!1,S(E,D,W,k),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function l(){return i.createVertexArray()}function c(E){return i.bindVertexArray(E)}function u(E){return i.deleteVertexArray(E)}function f(E,D,W){const k=W.wireframe===!0;let K=n[E.id];K===void 0&&(K={},n[E.id]=K);let ee=K[D.id];ee===void 0&&(ee={},K[D.id]=ee);let V=ee[k];return V===void 0&&(V=h(l()),ee[k]=V),V}function h(E){const D=[],W=[],k=[];for(let K=0;K<t;K++)D[K]=0,W[K]=0,k[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:W,attributeDivisors:k,object:E,attributes:{},index:null}}function m(E,D,W,k){const K=s.attributes,ee=D.attributes;let V=0;const Q=W.getAttributes();for(const N in Q)if(Q[N].location>=0){const pe=K[N];let ge=ee[N];if(ge===void 0&&(N==="instanceMatrix"&&E.instanceMatrix&&(ge=E.instanceMatrix),N==="instanceColor"&&E.instanceColor&&(ge=E.instanceColor)),pe===void 0||pe.attribute!==ge||ge&&pe.data!==ge.data)return!0;V++}return s.attributesNum!==V||s.index!==k}function v(E,D,W,k){const K={},ee=D.attributes;let V=0;const Q=W.getAttributes();for(const N in Q)if(Q[N].location>=0){let pe=ee[N];pe===void 0&&(N==="instanceMatrix"&&E.instanceMatrix&&(pe=E.instanceMatrix),N==="instanceColor"&&E.instanceColor&&(pe=E.instanceColor));const ge={};ge.attribute=pe,pe&&pe.data&&(ge.data=pe.data),K[N]=ge,V++}s.attributes=K,s.attributesNum=V,s.index=k}function _(){const E=s.newAttributes;for(let D=0,W=E.length;D<W;D++)E[D]=0}function d(E){p(E,0)}function p(E,D){const W=s.newAttributes,k=s.enabledAttributes,K=s.attributeDivisors;W[E]=1,k[E]===0&&(i.enableVertexAttribArray(E),k[E]=1),K[E]!==D&&(i.vertexAttribDivisor(E,D),K[E]=D)}function x(){const E=s.newAttributes,D=s.enabledAttributes;for(let W=0,k=D.length;W<k;W++)D[W]!==E[W]&&(i.disableVertexAttribArray(W),D[W]=0)}function g(E,D,W,k,K,ee,V){V===!0?i.vertexAttribIPointer(E,D,W,K,ee):i.vertexAttribPointer(E,D,W,k,K,ee)}function S(E,D,W,k){_();const K=k.attributes,ee=W.getAttributes(),V=D.defaultAttributeValues;for(const Q in ee){const N=ee[Q];if(N.location>=0){let ue=K[Q];if(ue===void 0&&(Q==="instanceMatrix"&&E.instanceMatrix&&(ue=E.instanceMatrix),Q==="instanceColor"&&E.instanceColor&&(ue=E.instanceColor)),ue!==void 0){const pe=ue.normalized,ge=ue.itemSize,Ee=e.get(ue);if(Ee===void 0)continue;const Ge=Ee.buffer,J=Ee.type,ae=Ee.bytesPerElement,ye=J===i.INT||J===i.UNSIGNED_INT||ue.gpuType===Ru;if(ue.isInterleavedBufferAttribute){const xe=ue.data,Pe=xe.stride,Oe=ue.offset;if(xe.isInstancedInterleavedBuffer){for(let Ue=0;Ue<N.locationSize;Ue++)p(N.location+Ue,xe.meshPerAttribute);E.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Ue=0;Ue<N.locationSize;Ue++)d(N.location+Ue);i.bindBuffer(i.ARRAY_BUFFER,Ge);for(let Ue=0;Ue<N.locationSize;Ue++)g(N.location+Ue,ge/N.locationSize,J,pe,Pe*ae,(Oe+ge/N.locationSize*Ue)*ae,ye)}else{if(ue.isInstancedBufferAttribute){for(let xe=0;xe<N.locationSize;xe++)p(N.location+xe,ue.meshPerAttribute);E.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let xe=0;xe<N.locationSize;xe++)d(N.location+xe);i.bindBuffer(i.ARRAY_BUFFER,Ge);for(let xe=0;xe<N.locationSize;xe++)g(N.location+xe,ge/N.locationSize,J,pe,ge*ae,ge/N.locationSize*xe*ae,ye)}}else if(V!==void 0){const pe=V[Q];if(pe!==void 0)switch(pe.length){case 2:i.vertexAttrib2fv(N.location,pe);break;case 3:i.vertexAttrib3fv(N.location,pe);break;case 4:i.vertexAttrib4fv(N.location,pe);break;default:i.vertexAttrib1fv(N.location,pe)}}}}x()}function w(){C();for(const E in n){const D=n[E];for(const W in D){const k=D[W];for(const K in k)u(k[K].object),delete k[K];delete D[W]}delete n[E]}}function b(E){if(n[E.id]===void 0)return;const D=n[E.id];for(const W in D){const k=D[W];for(const K in k)u(k[K].object),delete k[K];delete D[W]}delete n[E.id]}function T(E){for(const D in n){const W=n[D];if(W[E.id]===void 0)continue;const k=W[E.id];for(const K in k)u(k[K].object),delete k[K];delete W[E.id]}}function C(){M(),o=!0,s!==r&&(s=r,c(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:M,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:d,disableUnusedAttributes:x}}function kS(i,e,t){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,f){f!==0&&(i.drawArraysInstanced(n,c,u,f),t.update(u,n,f))}function a(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let m=0;for(let v=0;v<f;v++)m+=u[v];t.update(m,n,1)}function l(c,u,f,h){if(f===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let v=0;v<c.length;v++)o(c[v],u[v],h[v]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,u,0,h,0,f);let v=0;for(let _=0;_<f;_++)v+=u[_];for(let _=0;_<h.length;_++)t.update(v,n,h[_])}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function zS(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const b=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(b){return!(b!==Bn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){const T=b===xo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==_i&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==hi&&!T)}function l(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=t.logarithmicDepthBuffer===!0,h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),p=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),g=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=m>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,maxTextures:h,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:_,maxAttributes:d,maxVertexUniforms:p,maxVaryings:x,maxFragmentUniforms:g,vertexTextures:S,maxSamples:w}}function HS(i){const e=this;let t=null,n=0,r=!1,s=!1;const o=new hr,a=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const m=f.length!==0||h||n!==0||r;return r=h,n=f.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,m){const v=f.clippingPlanes,_=f.clipIntersection,d=f.clipShadows,p=i.get(f);if(!r||v===null||v.length===0||s&&!d)s?u(null):c();else{const x=s?0:n,g=x*4;let S=p.clippingState||null;l.value=S,S=u(v,h,g,m);for(let w=0;w!==g;++w)S[w]=t[w];p.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,m,v){const _=f!==null?f.length:0;let d=null;if(_!==0){if(d=l.value,v!==!0||d===null){const p=m+_*4,x=h.matrixWorldInverse;a.getNormalMatrix(x),(d===null||d.length<p)&&(d=new Float32Array(p));for(let g=0,S=m;g!==_;++g,S+=4)o.copy(f[g]).applyMatrix4(x,a),o.normal.toArray(d,S),d[S+3]=o.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,d}}function VS(i){let e=new WeakMap;function t(o,a){return a===pc?o.mapping=xs:a===mc&&(o.mapping=ys),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===pc||a===mc)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Q0(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}class GS extends Bp{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const ss=4,mh=[.125,.215,.35,.446,.526,.582],vr=20,Bl=new GS,_h=new Ye;let kl=null,zl=0,Hl=0,Vl=!1;const dr=(1+Math.sqrt(5))/2,ns=1/dr,gh=[new Y(-dr,ns,0),new Y(dr,ns,0),new Y(-ns,0,dr),new Y(ns,0,dr),new Y(0,dr,-ns),new Y(0,dr,ns),new Y(-1,1,-1),new Y(1,1,-1),new Y(-1,1,1),new Y(1,1,1)];class vh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){kl=this._renderer.getRenderTarget(),zl=this._renderer.getActiveCubeFace(),Hl=this._renderer.getActiveMipmapLevel(),Vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(kl,zl,Hl),this._renderer.xr.enabled=Vl,e.scissorTest=!1,ta(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===xs||e.mapping===ys?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),kl=this._renderer.getRenderTarget(),zl=this._renderer.getActiveCubeFace(),Hl=this._renderer.getActiveMipmapLevel(),Vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:On,minFilter:On,generateMipmaps:!1,type:xo,format:Bn,colorSpace:Ji,depthBuffer:!1},r=xh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xh(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=WS(s)),this._blurMaterial=XS(s,e,t)}return r}_compileMaterial(e){const t=new gn(this._lodPlanes[0],e);this._renderer.compile(t,Bl)}_sceneToCubeUV(e,t,n,r){const a=new jt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,h=u.toneMapping;u.getClearColor(_h),u.toneMapping=ki,u.autoClear=!1;const m=new Up({name:"PMREM.Background",side:Qt,depthWrite:!1,depthTest:!1}),v=new gn(new bo,m);let _=!1;const d=e.background;d?d.isColor&&(m.color.copy(d),e.background=null,_=!0):(m.color.copy(_h),_=!0);for(let p=0;p<6;p++){const x=p%3;x===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):x===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const g=this._cubeSize;ta(r,x*g,p>2?g:0,g,g),u.setRenderTarget(r),_&&u.render(v,a),u.render(e,a)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=h,u.autoClear=f,e.background=d}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===xs||e.mapping===ys;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yh());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new gn(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;ta(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Bl)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=gh[(r-s-1)%gh.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new gn(this._lodPlanes[r],c),h=c.uniforms,m=this._sizeLods[n]-1,v=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*vr-1),_=s/v,d=isFinite(s)?1+Math.floor(u*_):vr;d>vr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${vr}`);const p=[];let x=0;for(let T=0;T<vr;++T){const C=T/_,M=Math.exp(-C*C/2);p.push(M),T===0?x+=M:T<d&&(x+=2*M)}for(let T=0;T<p.length;T++)p[T]=p[T]/x;h.envMap.value=e.texture,h.samples.value=d,h.weights.value=p,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:g}=this;h.dTheta.value=v,h.mipInt.value=g-n;const S=this._sizeLods[r],w=3*S*(r>g-ss?r-g+ss:0),b=4*(this._cubeSize-S);ta(t,w,b,3*S,2*S),l.setRenderTarget(t),l.render(f,Bl)}}function WS(i){const e=[],t=[],n=[];let r=i;const s=i-ss+1+mh.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let l=1/a;o>i-ss?l=mh[o-i+ss-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,f=1+c,h=[u,u,f,u,f,f,u,u,f,f,u,f],m=6,v=6,_=3,d=2,p=1,x=new Float32Array(_*v*m),g=new Float32Array(d*v*m),S=new Float32Array(p*v*m);for(let b=0;b<m;b++){const T=b%3*2/3-1,C=b>2?0:-1,M=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];x.set(M,_*v*b),g.set(h,d*v*b);const E=[b,b,b,b,b,b];S.set(E,p*v*b)}const w=new Or;w.setAttribute("position",new Jn(x,_)),w.setAttribute("uv",new Jn(g,d)),w.setAttribute("faceIndex",new Jn(S,p)),e.push(w),r>ss&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function xh(i,e,t){const n=new Dr(i,e,t);return n.texture.mapping=qa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ta(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function XS(i,e,t){const n=new Float32Array(vr),r=new Y(0,1,0);return new Cn({name:"SphericalGaussianBlur",defines:{n:vr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Nu(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function yh(){return new Cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nu(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Sh(){return new Cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Nu(){return`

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
	`}function jS(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===pc||l===mc,u=l===xs||l===ys;if(c||u){let f=e.get(a);const h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new vh(i)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const m=a.image;return c&&m&&m.height>0||u&&m&&r(m)?(t===null&&(t=new vh(i)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function qS(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&Cp("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function $S(i,e,t,n){const r={},s=new WeakMap;function o(f){const h=f.target;h.index!==null&&e.remove(h.index);for(const v in h.attributes)e.remove(h.attributes[v]);for(const v in h.morphAttributes){const _=h.morphAttributes[v];for(let d=0,p=_.length;d<p;d++)e.remove(_[d])}h.removeEventListener("dispose",o),delete r[h.id];const m=s.get(h);m&&(e.remove(m),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(f,h){return r[h.id]===!0||(h.addEventListener("dispose",o),r[h.id]=!0,t.memory.geometries++),h}function l(f){const h=f.attributes;for(const v in h)e.update(h[v],i.ARRAY_BUFFER);const m=f.morphAttributes;for(const v in m){const _=m[v];for(let d=0,p=_.length;d<p;d++)e.update(_[d],i.ARRAY_BUFFER)}}function c(f){const h=[],m=f.index,v=f.attributes.position;let _=0;if(m!==null){const x=m.array;_=m.version;for(let g=0,S=x.length;g<S;g+=3){const w=x[g+0],b=x[g+1],T=x[g+2];h.push(w,b,b,T,T,w)}}else if(v!==void 0){const x=v.array;_=v.version;for(let g=0,S=x.length/3-1;g<S;g+=3){const w=g+0,b=g+1,T=g+2;h.push(w,b,b,T,T,w)}}else return;const d=new(Rp(h)?Np:Fp)(h,1);d.version=_;const p=s.get(f);p&&e.remove(p),s.set(f,d)}function u(f){const h=s.get(f);if(h){const m=f.index;m!==null&&h.version<m.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function YS(i,e,t){let n;function r(h){n=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,m){i.drawElements(n,m,s,h*o),t.update(m,n,1)}function c(h,m,v){v!==0&&(i.drawElementsInstanced(n,m,s,h*o,v),t.update(m,n,v))}function u(h,m,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,s,h,0,v);let d=0;for(let p=0;p<v;p++)d+=m[p];t.update(d,n,1)}function f(h,m,v,_){if(v===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<h.length;p++)c(h[p]/o,m[p],_[p]);else{d.multiDrawElementsInstancedWEBGL(n,m,0,s,h,0,_,0,v);let p=0;for(let x=0;x<v;x++)p+=m[x];for(let x=0;x<_.length;x++)t.update(p,n,_[x])}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function KS(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function ZS(i,e,t){const n=new WeakMap,r=new Rt;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let h=n.get(a);if(h===void 0||h.count!==f){let M=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",M)};h!==void 0&&h.texture.dispose();const m=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let g=0;m===!0&&(g=1),v===!0&&(g=2),_===!0&&(g=3);let S=a.attributes.position.count*g,w=1;S>e.maxTextureSize&&(w=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const b=new Float32Array(S*w*4*f),T=new Lp(b,S,w,f);T.type=hi,T.needsUpdate=!0;const C=g*4;for(let E=0;E<f;E++){const D=d[E],W=p[E],k=x[E],K=S*w*4*E;for(let ee=0;ee<D.count;ee++){const V=ee*C;m===!0&&(r.fromBufferAttribute(D,ee),b[K+V+0]=r.x,b[K+V+1]=r.y,b[K+V+2]=r.z,b[K+V+3]=0),v===!0&&(r.fromBufferAttribute(W,ee),b[K+V+4]=r.x,b[K+V+5]=r.y,b[K+V+6]=r.z,b[K+V+7]=0),_===!0&&(r.fromBufferAttribute(k,ee),b[K+V+8]=r.x,b[K+V+9]=r.y,b[K+V+10]=r.z,b[K+V+11]=k.itemSize===4?r.w:1)}}h={count:f,texture:T,size:new it(S,w)},n.set(a,h),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let m=0;for(let _=0;_<c.length;_++)m+=c[_];const v=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function JS(i,e,t,n){let r=new WeakMap;function s(l){const c=n.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;r.get(h)!==c&&(h.update(),r.set(h,c))}return f}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}class Vp extends en{constructor(e,t,n,r,s,o,a,l,c,u=hs){if(u!==hs&&u!==Ms)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===hs&&(n=Lr),n===void 0&&u===Ms&&(n=Ss),super(null,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Tn,this.minFilter=l!==void 0?l:Tn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Gp=new en,Mh=new Vp(1,1),Wp=new Lp,Xp=new N0,jp=new kp,bh=[],Eh=[],wh=new Float32Array(16),Th=new Float32Array(9),Ah=new Float32Array(4);function Ds(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=bh[r];if(s===void 0&&(s=new Float32Array(r),bh[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Et(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ka(i,e){let t=Eh[e];t===void 0&&(t=new Int32Array(e),Eh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function QS(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function eM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2fv(this.addr,e),wt(t,e)}}function tM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Et(t,e))return;i.uniform3fv(this.addr,e),wt(t,e)}}function nM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4fv(this.addr,e),wt(t,e)}}function iM(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,n))return;Ah.set(n),i.uniformMatrix2fv(this.addr,!1,Ah),wt(t,n)}}function rM(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,n))return;Th.set(n),i.uniformMatrix3fv(this.addr,!1,Th),wt(t,n)}}function sM(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,n))return;wh.set(n),i.uniformMatrix4fv(this.addr,!1,wh),wt(t,n)}}function oM(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function aM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2iv(this.addr,e),wt(t,e)}}function lM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;i.uniform3iv(this.addr,e),wt(t,e)}}function cM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4iv(this.addr,e),wt(t,e)}}function uM(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function fM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2uiv(this.addr,e),wt(t,e)}}function hM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;i.uniform3uiv(this.addr,e),wt(t,e)}}function dM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4uiv(this.addr,e),wt(t,e)}}function pM(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Mh.compareFunction=Ap,s=Mh):s=Gp,t.setTexture2D(e||s,r)}function mM(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Xp,r)}function _M(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||jp,r)}function gM(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Wp,r)}function vM(i){switch(i){case 5126:return QS;case 35664:return eM;case 35665:return tM;case 35666:return nM;case 35674:return iM;case 35675:return rM;case 35676:return sM;case 5124:case 35670:return oM;case 35667:case 35671:return aM;case 35668:case 35672:return lM;case 35669:case 35673:return cM;case 5125:return uM;case 36294:return fM;case 36295:return hM;case 36296:return dM;case 35678:case 36198:case 36298:case 36306:case 35682:return pM;case 35679:case 36299:case 36307:return mM;case 35680:case 36300:case 36308:case 36293:return _M;case 36289:case 36303:case 36311:case 36292:return gM}}function xM(i,e){i.uniform1fv(this.addr,e)}function yM(i,e){const t=Ds(e,this.size,2);i.uniform2fv(this.addr,t)}function SM(i,e){const t=Ds(e,this.size,3);i.uniform3fv(this.addr,t)}function MM(i,e){const t=Ds(e,this.size,4);i.uniform4fv(this.addr,t)}function bM(i,e){const t=Ds(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function EM(i,e){const t=Ds(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function wM(i,e){const t=Ds(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function TM(i,e){i.uniform1iv(this.addr,e)}function AM(i,e){i.uniform2iv(this.addr,e)}function RM(i,e){i.uniform3iv(this.addr,e)}function CM(i,e){i.uniform4iv(this.addr,e)}function PM(i,e){i.uniform1uiv(this.addr,e)}function LM(i,e){i.uniform2uiv(this.addr,e)}function DM(i,e){i.uniform3uiv(this.addr,e)}function IM(i,e){i.uniform4uiv(this.addr,e)}function UM(i,e,t){const n=this.cache,r=e.length,s=Ka(t,r);Et(n,s)||(i.uniform1iv(this.addr,s),wt(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Gp,s[o])}function FM(i,e,t){const n=this.cache,r=e.length,s=Ka(t,r);Et(n,s)||(i.uniform1iv(this.addr,s),wt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Xp,s[o])}function NM(i,e,t){const n=this.cache,r=e.length,s=Ka(t,r);Et(n,s)||(i.uniform1iv(this.addr,s),wt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||jp,s[o])}function OM(i,e,t){const n=this.cache,r=e.length,s=Ka(t,r);Et(n,s)||(i.uniform1iv(this.addr,s),wt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Wp,s[o])}function BM(i){switch(i){case 5126:return xM;case 35664:return yM;case 35665:return SM;case 35666:return MM;case 35674:return bM;case 35675:return EM;case 35676:return wM;case 5124:case 35670:return TM;case 35667:case 35671:return AM;case 35668:case 35672:return RM;case 35669:case 35673:return CM;case 5125:return PM;case 36294:return LM;case 36295:return DM;case 36296:return IM;case 35678:case 36198:case 36298:case 36306:case 35682:return UM;case 35679:case 36299:case 36307:return FM;case 35680:case 36300:case 36308:case 36293:return NM;case 36289:case 36303:case 36311:case 36292:return OM}}class kM{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=vM(t.type)}}class zM{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=BM(t.type)}}class HM{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],n)}}}const Gl=/(\w+)(\])?(\[|\.)?/g;function Rh(i,e){i.seq.push(e),i.map[e.id]=e}function VM(i,e,t){const n=i.name,r=n.length;for(Gl.lastIndex=0;;){const s=Gl.exec(n),o=Gl.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Rh(t,c===void 0?new kM(a,i,e):new zM(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new HM(a),Rh(t,f)),t=f}}}class ma{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);VM(s,o,this)}}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&n.push(o)}return n}}function Ch(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const GM=37297;let WM=0;function XM(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function jM(i){const e=rt.getPrimaries(rt.workingColorSpace),t=rt.getPrimaries(i);let n;switch(e===t?n="":e===wa&&t===Ea?n="LinearDisplayP3ToLinearSRGB":e===Ea&&t===wa&&(n="LinearSRGBToLinearDisplayP3"),i){case Ji:case $a:return[n,"LinearTransferOETF"];case Gn:case Uu:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Ph(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+XM(i.getShaderSource(e),o)}else return r}function qM(i,e){const t=jM(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function $M(i,e){let t;switch(e){case c0:t="Linear";break;case u0:t="Reinhard";break;case f0:t="OptimizedCineon";break;case h0:t="ACESFilmic";break;case p0:t="AgX";break;case m0:t="Neutral";break;case d0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function YM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vs).join(`
`)}function KM(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ZM(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Vs(i){return i!==""}function Lh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Dh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const JM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xc(i){return i.replace(JM,eb)}const QM=new Map;function eb(i,e){let t=He[e];if(t===void 0){const n=QM.get(e);if(n!==void 0)t=He[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Xc(t)}const tb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ih(i){return i.replace(tb,nb)}function nb(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Uh(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function ib(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===pp?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Fv?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ai&&(e="SHADOWMAP_TYPE_VSM"),e}function rb(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case xs:case ys:e="ENVMAP_TYPE_CUBE";break;case qa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function sb(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ys:e="ENVMAP_MODE_REFRACTION";break}return e}function ob(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case mp:e="ENVMAP_BLENDING_MULTIPLY";break;case a0:e="ENVMAP_BLENDING_MIX";break;case l0:e="ENVMAP_BLENDING_ADD";break}return e}function ab(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function lb(i,e,t,n){const r=i.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=ib(t),c=rb(t),u=sb(t),f=ob(t),h=ab(t),m=YM(t),v=KM(s),_=r.createProgram();let d,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Vs).join(`
`),d.length>0&&(d+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Vs).join(`
`),p.length>0&&(p+=`
`)):(d=[Uh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vs).join(`
`),p=[Uh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ki?"#define TONE_MAPPING":"",t.toneMapping!==ki?He.tonemapping_pars_fragment:"",t.toneMapping!==ki?$M("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,qM("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Vs).join(`
`)),o=Xc(o),o=Lh(o,t),o=Dh(o,t),a=Xc(a),a=Lh(a,t),a=Dh(a,t),o=Ih(o),a=Ih(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,d=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,p=["#define varying in",t.glslVersion===Yf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Yf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const g=x+d+o,S=x+p+a,w=Ch(r,r.VERTEX_SHADER,g),b=Ch(r,r.FRAGMENT_SHADER,S);r.attachShader(_,w),r.attachShader(_,b),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function T(D){if(i.debug.checkShaderErrors){const W=r.getProgramInfoLog(_).trim(),k=r.getShaderInfoLog(w).trim(),K=r.getShaderInfoLog(b).trim();let ee=!0,V=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(ee=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,w,b);else{const Q=Ph(r,w,"vertex"),N=Ph(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+W+`
`+Q+`
`+N)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(k===""||K==="")&&(V=!1);V&&(D.diagnostics={runnable:ee,programLog:W,vertexShader:{log:k,prefix:d},fragmentShader:{log:K,prefix:p}})}r.deleteShader(w),r.deleteShader(b),C=new ma(r,_),M=ZM(r,_)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=r.getProgramParameter(_,GM)),E},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=WM++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=b,this}let cb=0;class ub{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new fb(e),t.set(e,n)),n}}class fb{constructor(e){this.id=cb++,this.code=e,this.usedTimes=0}}function hb(i,e,t,n,r,s,o){const a=new Dp,l=new ub,c=new Set,u=[],f=r.logarithmicDepthBuffer,h=r.vertexTextures;let m=r.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return c.add(M),M===0?"uv":`uv${M}`}function d(M,E,D,W,k){const K=W.fog,ee=k.geometry,V=M.isMeshStandardMaterial?W.environment:null,Q=(M.isMeshStandardMaterial?t:e).get(M.envMap||V),N=Q&&Q.mapping===qa?Q.image.height:null,ue=v[M.type];M.precision!==null&&(m=r.getMaxPrecision(M.precision),m!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",m,"instead."));const pe=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,ge=pe!==void 0?pe.length:0;let Ee=0;ee.morphAttributes.position!==void 0&&(Ee=1),ee.morphAttributes.normal!==void 0&&(Ee=2),ee.morphAttributes.color!==void 0&&(Ee=3);let Ge,J,ae,ye;if(ue){const Je=jn[ue];Ge=Je.vertexShader,J=Je.fragmentShader}else Ge=M.vertexShader,J=M.fragmentShader,l.update(M),ae=l.getVertexShaderID(M),ye=l.getFragmentShaderID(M);const xe=i.getRenderTarget(),Pe=k.isInstancedMesh===!0,Oe=k.isBatchedMesh===!0,Ue=!!M.map,Ze=!!M.matcap,U=!!Q,P=!!M.aoMap,I=!!M.lightMap,G=!!M.bumpMap,X=!!M.normalMap,te=!!M.displacementMap,Z=!!M.emissiveMap,ne=!!M.metalnessMap,R=!!M.roughnessMap,y=M.anisotropy>0,L=M.clearcoat>0,z=M.dispersion>0,j=M.iridescence>0,H=M.sheen>0,le=M.transmission>0,ie=y&&!!M.anisotropyMap,ce=L&&!!M.clearcoatMap,Se=L&&!!M.clearcoatNormalMap,oe=L&&!!M.clearcoatRoughnessMap,me=j&&!!M.iridescenceMap,ke=j&&!!M.iridescenceThicknessMap,Le=H&&!!M.sheenColorMap,Me=H&&!!M.sheenRoughnessMap,Fe=!!M.specularMap,Re=!!M.specularColorMap,Xe=!!M.specularIntensityMap,F=le&&!!M.transmissionMap,fe=le&&!!M.thicknessMap,re=!!M.gradientMap,se=!!M.alphaMap,de=M.alphaTest>0,De=!!M.alphaHash,qe=!!M.extensions;let vt=ki;M.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(vt=i.toneMapping);const Lt={shaderID:ue,shaderType:M.type,shaderName:M.name,vertexShader:Ge,fragmentShader:J,defines:M.defines,customVertexShaderID:ae,customFragmentShaderID:ye,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:m,batching:Oe,batchingColor:Oe&&k._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&k.instanceColor!==null,instancingMorph:Pe&&k.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:xe===null?i.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:Ji,alphaToCoverage:!!M.alphaToCoverage,map:Ue,matcap:Ze,envMap:U,envMapMode:U&&Q.mapping,envMapCubeUVHeight:N,aoMap:P,lightMap:I,bumpMap:G,normalMap:X,displacementMap:h&&te,emissiveMap:Z,normalMapObjectSpace:X&&M.normalMapType===y0,normalMapTangentSpace:X&&M.normalMapType===x0,metalnessMap:ne,roughnessMap:R,anisotropy:y,anisotropyMap:ie,clearcoat:L,clearcoatMap:ce,clearcoatNormalMap:Se,clearcoatRoughnessMap:oe,dispersion:z,iridescence:j,iridescenceMap:me,iridescenceThicknessMap:ke,sheen:H,sheenColorMap:Le,sheenRoughnessMap:Me,specularMap:Fe,specularColorMap:Re,specularIntensityMap:Xe,transmission:le,transmissionMap:F,thicknessMap:fe,gradientMap:re,opaque:M.transparent===!1&&M.blending===fs&&M.alphaToCoverage===!1,alphaMap:se,alphaTest:de,alphaHash:De,combine:M.combine,mapUv:Ue&&_(M.map.channel),aoMapUv:P&&_(M.aoMap.channel),lightMapUv:I&&_(M.lightMap.channel),bumpMapUv:G&&_(M.bumpMap.channel),normalMapUv:X&&_(M.normalMap.channel),displacementMapUv:te&&_(M.displacementMap.channel),emissiveMapUv:Z&&_(M.emissiveMap.channel),metalnessMapUv:ne&&_(M.metalnessMap.channel),roughnessMapUv:R&&_(M.roughnessMap.channel),anisotropyMapUv:ie&&_(M.anisotropyMap.channel),clearcoatMapUv:ce&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:Se&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:me&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:ke&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:Me&&_(M.sheenRoughnessMap.channel),specularMapUv:Fe&&_(M.specularMap.channel),specularColorMapUv:Re&&_(M.specularColorMap.channel),specularIntensityMapUv:Xe&&_(M.specularIntensityMap.channel),transmissionMapUv:F&&_(M.transmissionMap.channel),thicknessMapUv:fe&&_(M.thicknessMap.channel),alphaMapUv:se&&_(M.alphaMap.channel),vertexTangents:!!ee.attributes.tangent&&(X||y),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!ee.attributes.uv&&(Ue||se),fog:!!K,useFog:M.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:k.isSkinnedMesh===!0,morphTargets:ee.morphAttributes.position!==void 0,morphNormals:ee.morphAttributes.normal!==void 0,morphColors:ee.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:Ee,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:vt,decodeVideoTexture:Ue&&M.map.isVideoTexture===!0&&rt.getTransfer(M.map.colorSpace)===lt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===fi,flipSided:M.side===Qt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:qe&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&M.extensions.multiDraw===!0||Oe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Lt.vertexUv1s=c.has(1),Lt.vertexUv2s=c.has(2),Lt.vertexUv3s=c.has(3),c.clear(),Lt}function p(M){const E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(const D in M.defines)E.push(D),E.push(M.defines[D]);return M.isRawShaderMaterial===!1&&(x(E,M),g(E,M),E.push(i.outputColorSpace)),E.push(M.customProgramCacheKey),E.join()}function x(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapCubeUVHeight),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.morphAttributeCount),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbes),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function g(M,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.skinning&&a.enable(4),E.morphTargets&&a.enable(5),E.morphNormals&&a.enable(6),E.morphColors&&a.enable(7),E.premultipliedAlpha&&a.enable(8),E.shadowMapEnabled&&a.enable(9),E.doubleSided&&a.enable(10),E.flipSided&&a.enable(11),E.useDepthPacking&&a.enable(12),E.dithering&&a.enable(13),E.transmission&&a.enable(14),E.sheen&&a.enable(15),E.opaque&&a.enable(16),E.pointsUvs&&a.enable(17),E.decodeVideoTexture&&a.enable(18),E.alphaToCoverage&&a.enable(19),M.push(a.mask)}function S(M){const E=v[M.type];let D;if(E){const W=jn[E];D=Y0.clone(W.uniforms)}else D=M.uniforms;return D}function w(M,E){let D;for(let W=0,k=u.length;W<k;W++){const K=u[W];if(K.cacheKey===E){D=K,++D.usedTimes;break}}return D===void 0&&(D=new lb(i,E,M,s),u.push(D)),D}function b(M){if(--M.usedTimes===0){const E=u.indexOf(M);u[E]=u[u.length-1],u.pop(),M.destroy()}}function T(M){l.remove(M)}function C(){l.dispose()}return{getParameters:d,getProgramCacheKey:p,getUniforms:S,acquireProgram:w,releaseProgram:b,releaseShaderCache:T,programs:u,dispose:C}}function db(){let i=new WeakMap;function e(s){let o=i.get(s);return o===void 0&&(o={},i.set(s,o)),o}function t(s){i.delete(s)}function n(s,o,a){i.get(s)[o]=a}function r(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:r}}function pb(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Fh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Nh(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(f,h,m,v,_,d){let p=i[e];return p===void 0?(p={id:f.id,object:f,geometry:h,material:m,groupOrder:v,renderOrder:f.renderOrder,z:_,group:d},i[e]=p):(p.id=f.id,p.object=f,p.geometry=h,p.material=m,p.groupOrder=v,p.renderOrder=f.renderOrder,p.z=_,p.group=d),e++,p}function a(f,h,m,v,_,d){const p=o(f,h,m,v,_,d);m.transmission>0?n.push(p):m.transparent===!0?r.push(p):t.push(p)}function l(f,h,m,v,_,d){const p=o(f,h,m,v,_,d);m.transmission>0?n.unshift(p):m.transparent===!0?r.unshift(p):t.unshift(p)}function c(f,h){t.length>1&&t.sort(f||pb),n.length>1&&n.sort(h||Fh),r.length>1&&r.sort(h||Fh)}function u(){for(let f=e,h=i.length;f<h;f++){const m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function mb(){let i=new WeakMap;function e(n,r){const s=i.get(n);let o;return s===void 0?(o=new Nh,i.set(n,[o])):r>=s.length?(o=new Nh,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function _b(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Y,color:new Ye};break;case"SpotLight":t={position:new Y,direction:new Y,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Y,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Y,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[e.id]=t,t}}}function gb(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let vb=0;function xb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function yb(i){const e=new _b,t=gb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new Y);const r=new Y,s=new bt,o=new bt;function a(c){let u=0,f=0,h=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let m=0,v=0,_=0,d=0,p=0,x=0,g=0,S=0,w=0,b=0,T=0;c.sort(xb);for(let M=0,E=c.length;M<E;M++){const D=c[M],W=D.color,k=D.intensity,K=D.distance,ee=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=W.r*k,f+=W.g*k,h+=W.b*k;else if(D.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(D.sh.coefficients[V],k);T++}else if(D.isDirectionalLight){const V=e.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const Q=D.shadow,N=t.get(D);N.shadowIntensity=Q.intensity,N.shadowBias=Q.bias,N.shadowNormalBias=Q.normalBias,N.shadowRadius=Q.radius,N.shadowMapSize=Q.mapSize,n.directionalShadow[m]=N,n.directionalShadowMap[m]=ee,n.directionalShadowMatrix[m]=D.shadow.matrix,x++}n.directional[m]=V,m++}else if(D.isSpotLight){const V=e.get(D);V.position.setFromMatrixPosition(D.matrixWorld),V.color.copy(W).multiplyScalar(k),V.distance=K,V.coneCos=Math.cos(D.angle),V.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),V.decay=D.decay,n.spot[_]=V;const Q=D.shadow;if(D.map&&(n.spotLightMap[w]=D.map,w++,Q.updateMatrices(D),D.castShadow&&b++),n.spotLightMatrix[_]=Q.matrix,D.castShadow){const N=t.get(D);N.shadowIntensity=Q.intensity,N.shadowBias=Q.bias,N.shadowNormalBias=Q.normalBias,N.shadowRadius=Q.radius,N.shadowMapSize=Q.mapSize,n.spotShadow[_]=N,n.spotShadowMap[_]=ee,S++}_++}else if(D.isRectAreaLight){const V=e.get(D);V.color.copy(W).multiplyScalar(k),V.halfWidth.set(D.width*.5,0,0),V.halfHeight.set(0,D.height*.5,0),n.rectArea[d]=V,d++}else if(D.isPointLight){const V=e.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),V.distance=D.distance,V.decay=D.decay,D.castShadow){const Q=D.shadow,N=t.get(D);N.shadowIntensity=Q.intensity,N.shadowBias=Q.bias,N.shadowNormalBias=Q.normalBias,N.shadowRadius=Q.radius,N.shadowMapSize=Q.mapSize,N.shadowCameraNear=Q.camera.near,N.shadowCameraFar=Q.camera.far,n.pointShadow[v]=N,n.pointShadowMap[v]=ee,n.pointShadowMatrix[v]=D.shadow.matrix,g++}n.point[v]=V,v++}else if(D.isHemisphereLight){const V=e.get(D);V.skyColor.copy(D.color).multiplyScalar(k),V.groundColor.copy(D.groundColor).multiplyScalar(k),n.hemi[p]=V,p++}}d>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ve.LTC_FLOAT_1,n.rectAreaLTC2=ve.LTC_FLOAT_2):(n.rectAreaLTC1=ve.LTC_HALF_1,n.rectAreaLTC2=ve.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;const C=n.hash;(C.directionalLength!==m||C.pointLength!==v||C.spotLength!==_||C.rectAreaLength!==d||C.hemiLength!==p||C.numDirectionalShadows!==x||C.numPointShadows!==g||C.numSpotShadows!==S||C.numSpotMaps!==w||C.numLightProbes!==T)&&(n.directional.length=m,n.spot.length=_,n.rectArea.length=d,n.point.length=v,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=g,n.pointShadowMap.length=g,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=g,n.spotLightMatrix.length=S+w-b,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=T,C.directionalLength=m,C.pointLength=v,C.spotLength=_,C.rectAreaLength=d,C.hemiLength=p,C.numDirectionalShadows=x,C.numPointShadows=g,C.numSpotShadows=S,C.numSpotMaps=w,C.numLightProbes=T,n.version=vb++)}function l(c,u){let f=0,h=0,m=0,v=0,_=0;const d=u.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){const g=c[p];if(g.isDirectionalLight){const S=n.directional[f];S.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(d),f++}else if(g.isSpotLight){const S=n.spot[m];S.position.setFromMatrixPosition(g.matrixWorld),S.position.applyMatrix4(d),S.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(d),m++}else if(g.isRectAreaLight){const S=n.rectArea[v];S.position.setFromMatrixPosition(g.matrixWorld),S.position.applyMatrix4(d),o.identity(),s.copy(g.matrixWorld),s.premultiply(d),o.extractRotation(s),S.halfWidth.set(g.width*.5,0,0),S.halfHeight.set(0,g.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),v++}else if(g.isPointLight){const S=n.point[h];S.position.setFromMatrixPosition(g.matrixWorld),S.position.applyMatrix4(d),h++}else if(g.isHemisphereLight){const S=n.hemi[_];S.direction.setFromMatrixPosition(g.matrixWorld),S.direction.transformDirection(d),_++}}}return{setup:a,setupView:l,state:n}}function Oh(i){const e=new yb(i),t=[],n=[];function r(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Sb(i){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Oh(i),e.set(r,[a])):s>=o.length?(a=new Oh(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}class Mb extends Ya{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=g0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class bb extends Ya{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Eb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wb=`uniform sampler2D shadow_pass;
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
}`;function Tb(i,e,t){let n=new zp;const r=new it,s=new it,o=new Rt,a=new Mb({depthPacking:v0}),l=new bb,c={},u=t.maxTextureSize,f={[Xi]:Qt,[Qt]:Xi,[fi]:fi},h=new Cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:Eb,fragmentShader:wb}),m=h.clone();m.defines.HORIZONTAL_PASS=1;const v=new Or;v.setAttribute("position",new Jn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new gn(v,h),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pp;let p=this.type;this.render=function(b,T,C){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||b.length===0)return;const M=i.getRenderTarget(),E=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),W=i.state;W.setBlending(Bi),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const k=p!==ai&&this.type===ai,K=p===ai&&this.type!==ai;for(let ee=0,V=b.length;ee<V;ee++){const Q=b[ee],N=Q.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;r.copy(N.mapSize);const ue=N.getFrameExtents();if(r.multiply(ue),s.copy(N.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ue.x),r.x=s.x*ue.x,N.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ue.y),r.y=s.y*ue.y,N.mapSize.y=s.y)),N.map===null||k===!0||K===!0){const ge=this.type!==ai?{minFilter:Tn,magFilter:Tn}:{};N.map!==null&&N.map.dispose(),N.map=new Dr(r.x,r.y,ge),N.map.texture.name=Q.name+".shadowMap",N.camera.updateProjectionMatrix()}i.setRenderTarget(N.map),i.clear();const pe=N.getViewportCount();for(let ge=0;ge<pe;ge++){const Ee=N.getViewport(ge);o.set(s.x*Ee.x,s.y*Ee.y,s.x*Ee.z,s.y*Ee.w),W.viewport(o),N.updateMatrices(Q,ge),n=N.getFrustum(),S(T,C,N.camera,Q,this.type)}N.isPointLightShadow!==!0&&this.type===ai&&x(N,C),N.needsUpdate=!1}p=this.type,d.needsUpdate=!1,i.setRenderTarget(M,E,D)};function x(b,T){const C=e.update(_);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Dr(r.x,r.y)),h.uniforms.shadow_pass.value=b.map.texture,h.uniforms.resolution.value=b.mapSize,h.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(T,null,C,h,_,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value=b.mapSize,m.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(T,null,C,m,_,null)}function g(b,T,C,M){let E=null;const D=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)E=D;else if(E=C.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const W=E.uuid,k=T.uuid;let K=c[W];K===void 0&&(K={},c[W]=K);let ee=K[k];ee===void 0&&(ee=E.clone(),K[k]=ee,T.addEventListener("dispose",w)),E=ee}if(E.visible=T.visible,E.wireframe=T.wireframe,M===ai?E.side=T.shadowSide!==null?T.shadowSide:T.side:E.side=T.shadowSide!==null?T.shadowSide:f[T.side],E.alphaMap=T.alphaMap,E.alphaTest=T.alphaTest,E.map=T.map,E.clipShadows=T.clipShadows,E.clippingPlanes=T.clippingPlanes,E.clipIntersection=T.clipIntersection,E.displacementMap=T.displacementMap,E.displacementScale=T.displacementScale,E.displacementBias=T.displacementBias,E.wireframeLinewidth=T.wireframeLinewidth,E.linewidth=T.linewidth,C.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const W=i.properties.get(E);W.light=C}return E}function S(b,T,C,M,E){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&E===ai)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);const k=e.update(b),K=b.material;if(Array.isArray(K)){const ee=k.groups;for(let V=0,Q=ee.length;V<Q;V++){const N=ee[V],ue=K[N.materialIndex];if(ue&&ue.visible){const pe=g(b,ue,M,E);b.onBeforeShadow(i,b,T,C,k,pe,N),i.renderBufferDirect(C,null,k,pe,b,N),b.onAfterShadow(i,b,T,C,k,pe,N)}}}else if(K.visible){const ee=g(b,K,M,E);b.onBeforeShadow(i,b,T,C,k,ee,null),i.renderBufferDirect(C,null,k,ee,b,null),b.onAfterShadow(i,b,T,C,k,ee,null)}}const W=b.children;for(let k=0,K=W.length;k<K;k++)S(W[k],T,C,M,E)}function w(b){b.target.removeEventListener("dispose",w);for(const C in c){const M=c[C],E=b.target.uuid;E in M&&(M[E].dispose(),delete M[E])}}}function Ab(i){function e(){let F=!1;const fe=new Rt;let re=null;const se=new Rt(0,0,0,0);return{setMask:function(de){re!==de&&!F&&(i.colorMask(de,de,de,de),re=de)},setLocked:function(de){F=de},setClear:function(de,De,qe,vt,Lt){Lt===!0&&(de*=vt,De*=vt,qe*=vt),fe.set(de,De,qe,vt),se.equals(fe)===!1&&(i.clearColor(de,De,qe,vt),se.copy(fe))},reset:function(){F=!1,re=null,se.set(-1,0,0,0)}}}function t(){let F=!1,fe=null,re=null,se=null;return{setTest:function(de){de?ye(i.DEPTH_TEST):xe(i.DEPTH_TEST)},setMask:function(de){fe!==de&&!F&&(i.depthMask(de),fe=de)},setFunc:function(de){if(re!==de){switch(de){case e0:i.depthFunc(i.NEVER);break;case t0:i.depthFunc(i.ALWAYS);break;case n0:i.depthFunc(i.LESS);break;case Ma:i.depthFunc(i.LEQUAL);break;case i0:i.depthFunc(i.EQUAL);break;case r0:i.depthFunc(i.GEQUAL);break;case s0:i.depthFunc(i.GREATER);break;case o0:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}re=de}},setLocked:function(de){F=de},setClear:function(de){se!==de&&(i.clearDepth(de),se=de)},reset:function(){F=!1,fe=null,re=null,se=null}}}function n(){let F=!1,fe=null,re=null,se=null,de=null,De=null,qe=null,vt=null,Lt=null;return{setTest:function(Je){F||(Je?ye(i.STENCIL_TEST):xe(i.STENCIL_TEST))},setMask:function(Je){fe!==Je&&!F&&(i.stencilMask(Je),fe=Je)},setFunc:function(Je,ti,Hn){(re!==Je||se!==ti||de!==Hn)&&(i.stencilFunc(Je,ti,Hn),re=Je,se=ti,de=Hn)},setOp:function(Je,ti,Hn){(De!==Je||qe!==ti||vt!==Hn)&&(i.stencilOp(Je,ti,Hn),De=Je,qe=ti,vt=Hn)},setLocked:function(Je){F=Je},setClear:function(Je){Lt!==Je&&(i.clearStencil(Je),Lt=Je)},reset:function(){F=!1,fe=null,re=null,se=null,de=null,De=null,qe=null,vt=null,Lt=null}}}const r=new e,s=new t,o=new n,a=new WeakMap,l=new WeakMap;let c={},u={},f=new WeakMap,h=[],m=null,v=!1,_=null,d=null,p=null,x=null,g=null,S=null,w=null,b=new Ye(0,0,0),T=0,C=!1,M=null,E=null,D=null,W=null,k=null;const K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ee=!1,V=0;const Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(Q)[1]),ee=V>=1):Q.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),ee=V>=2);let N=null,ue={};const pe=i.getParameter(i.SCISSOR_BOX),ge=i.getParameter(i.VIEWPORT),Ee=new Rt().fromArray(pe),Ge=new Rt().fromArray(ge);function J(F,fe,re,se){const de=new Uint8Array(4),De=i.createTexture();i.bindTexture(F,De),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qe=0;qe<re;qe++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(fe,0,i.RGBA,1,1,se,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(fe+qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return De}const ae={};ae[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),ae[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ae[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),o.setClear(0),ye(i.DEPTH_TEST),s.setFunc(Ma),G(!1),X(Wf),ye(i.CULL_FACE),P(Bi);function ye(F){c[F]!==!0&&(i.enable(F),c[F]=!0)}function xe(F){c[F]!==!1&&(i.disable(F),c[F]=!1)}function Pe(F,fe){return u[F]!==fe?(i.bindFramebuffer(F,fe),u[F]=fe,F===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=fe),F===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=fe),!0):!1}function Oe(F,fe){let re=h,se=!1;if(F){re=f.get(fe),re===void 0&&(re=[],f.set(fe,re));const de=F.textures;if(re.length!==de.length||re[0]!==i.COLOR_ATTACHMENT0){for(let De=0,qe=de.length;De<qe;De++)re[De]=i.COLOR_ATTACHMENT0+De;re.length=de.length,se=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,se=!0);se&&i.drawBuffers(re)}function Ue(F){return m!==F?(i.useProgram(F),m=F,!0):!1}const Ze={[gr]:i.FUNC_ADD,[Ov]:i.FUNC_SUBTRACT,[Bv]:i.FUNC_REVERSE_SUBTRACT};Ze[kv]=i.MIN,Ze[zv]=i.MAX;const U={[Hv]:i.ZERO,[Vv]:i.ONE,[Gv]:i.SRC_COLOR,[hc]:i.SRC_ALPHA,[Yv]:i.SRC_ALPHA_SATURATE,[qv]:i.DST_COLOR,[Xv]:i.DST_ALPHA,[Wv]:i.ONE_MINUS_SRC_COLOR,[dc]:i.ONE_MINUS_SRC_ALPHA,[$v]:i.ONE_MINUS_DST_COLOR,[jv]:i.ONE_MINUS_DST_ALPHA,[Kv]:i.CONSTANT_COLOR,[Zv]:i.ONE_MINUS_CONSTANT_COLOR,[Jv]:i.CONSTANT_ALPHA,[Qv]:i.ONE_MINUS_CONSTANT_ALPHA};function P(F,fe,re,se,de,De,qe,vt,Lt,Je){if(F===Bi){v===!0&&(xe(i.BLEND),v=!1);return}if(v===!1&&(ye(i.BLEND),v=!0),F!==Nv){if(F!==_||Je!==C){if((d!==gr||g!==gr)&&(i.blendEquation(i.FUNC_ADD),d=gr,g=gr),Je)switch(F){case fs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ro:i.blendFunc(i.ONE,i.ONE);break;case Xf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ro:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Xf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}p=null,x=null,S=null,w=null,b.set(0,0,0),T=0,_=F,C=Je}return}de=de||fe,De=De||re,qe=qe||se,(fe!==d||de!==g)&&(i.blendEquationSeparate(Ze[fe],Ze[de]),d=fe,g=de),(re!==p||se!==x||De!==S||qe!==w)&&(i.blendFuncSeparate(U[re],U[se],U[De],U[qe]),p=re,x=se,S=De,w=qe),(vt.equals(b)===!1||Lt!==T)&&(i.blendColor(vt.r,vt.g,vt.b,Lt),b.copy(vt),T=Lt),_=F,C=!1}function I(F,fe){F.side===fi?xe(i.CULL_FACE):ye(i.CULL_FACE);let re=F.side===Qt;fe&&(re=!re),G(re),F.blending===fs&&F.transparent===!1?P(Bi):P(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),s.setFunc(F.depthFunc),s.setTest(F.depthTest),s.setMask(F.depthWrite),r.setMask(F.colorWrite);const se=F.stencilWrite;o.setTest(se),se&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Z(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ye(i.SAMPLE_ALPHA_TO_COVERAGE):xe(i.SAMPLE_ALPHA_TO_COVERAGE)}function G(F){M!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),M=F)}function X(F){F!==Iv?(ye(i.CULL_FACE),F!==E&&(F===Wf?i.cullFace(i.BACK):F===Uv?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xe(i.CULL_FACE),E=F}function te(F){F!==D&&(ee&&i.lineWidth(F),D=F)}function Z(F,fe,re){F?(ye(i.POLYGON_OFFSET_FILL),(W!==fe||k!==re)&&(i.polygonOffset(fe,re),W=fe,k=re)):xe(i.POLYGON_OFFSET_FILL)}function ne(F){F?ye(i.SCISSOR_TEST):xe(i.SCISSOR_TEST)}function R(F){F===void 0&&(F=i.TEXTURE0+K-1),N!==F&&(i.activeTexture(F),N=F)}function y(F,fe,re){re===void 0&&(N===null?re=i.TEXTURE0+K-1:re=N);let se=ue[re];se===void 0&&(se={type:void 0,texture:void 0},ue[re]=se),(se.type!==F||se.texture!==fe)&&(N!==re&&(i.activeTexture(re),N=re),i.bindTexture(F,fe||ae[F]),se.type=F,se.texture=fe)}function L(){const F=ue[N];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function z(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function j(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function H(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function le(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ie(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ce(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Se(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function oe(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function me(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ke(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Le(F){Ee.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Ee.copy(F))}function Me(F){Ge.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Ge.copy(F))}function Fe(F,fe){let re=l.get(fe);re===void 0&&(re=new WeakMap,l.set(fe,re));let se=re.get(F);se===void 0&&(se=i.getUniformBlockIndex(fe,F.name),re.set(F,se))}function Re(F,fe){const se=l.get(fe).get(F);a.get(fe)!==se&&(i.uniformBlockBinding(fe,se,F.__bindingPointIndex),a.set(fe,se))}function Xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},N=null,ue={},u={},f=new WeakMap,h=[],m=null,v=!1,_=null,d=null,p=null,x=null,g=null,S=null,w=null,b=new Ye(0,0,0),T=0,C=!1,M=null,E=null,D=null,W=null,k=null,Ee.set(0,0,i.canvas.width,i.canvas.height),Ge.set(0,0,i.canvas.width,i.canvas.height),r.reset(),s.reset(),o.reset()}return{buffers:{color:r,depth:s,stencil:o},enable:ye,disable:xe,bindFramebuffer:Pe,drawBuffers:Oe,useProgram:Ue,setBlending:P,setMaterial:I,setFlipSided:G,setCullFace:X,setLineWidth:te,setPolygonOffset:Z,setScissorTest:ne,activeTexture:R,bindTexture:y,unbindTexture:L,compressedTexImage2D:z,compressedTexImage3D:j,texImage2D:me,texImage3D:ke,updateUBOMapping:Fe,uniformBlockBinding:Re,texStorage2D:Se,texStorage3D:oe,texSubImage2D:H,texSubImage3D:le,compressedTexSubImage2D:ie,compressedTexSubImage3D:ce,scissor:Le,viewport:Me,reset:Xe}}function Bh(i,e,t,n){const r=Rb(n);switch(t){case yp:return i*e;case Mp:return i*e;case bp:return i*e*2;case Ep:return i*e/r.components*r.byteLength;case Lu:return i*e/r.components*r.byteLength;case wp:return i*e*2/r.components*r.byteLength;case Du:return i*e*2/r.components*r.byteLength;case Sp:return i*e*3/r.components*r.byteLength;case Bn:return i*e*4/r.components*r.byteLength;case Iu:return i*e*4/r.components*r.byteLength;case ua:case fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ha:case da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xc:case Sc:return Math.max(i,16)*Math.max(e,8)/4;case vc:case yc:return Math.max(i,8)*Math.max(e,8)/2;case Mc:case bc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ec:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Tc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ac:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Rc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Pc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Dc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Fc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Oc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Bc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case pa:case kc:case zc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Tp:case Hc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Vc:case Gc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Rb(i){switch(i){case _i:case gp:return{byteLength:1,components:1};case so:case vp:case xo:return{byteLength:2,components:1};case Cu:case Pu:return{byteLength:2,components:4};case Lr:case Ru:case hi:return{byteLength:4,components:1};case xp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Cb(i,e,t,n,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new it,u=new WeakMap;let f;const h=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(R,y){return m?new OffscreenCanvas(R,y):Aa("canvas")}function _(R,y,L){let z=1;const j=ne(R);if((j.width>L||j.height>L)&&(z=L/Math.max(j.width,j.height)),z<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const H=Math.floor(z*j.width),le=Math.floor(z*j.height);f===void 0&&(f=v(H,le));const ie=y?v(H,le):f;return ie.width=H,ie.height=le,ie.getContext("2d").drawImage(R,0,0,H,le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+H+"x"+le+")."),ie}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function d(R){return R.generateMipmaps&&R.minFilter!==Tn&&R.minFilter!==On}function p(R){i.generateMipmap(R)}function x(R,y,L,z,j=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let H=y;if(y===i.RED&&(L===i.FLOAT&&(H=i.R32F),L===i.HALF_FLOAT&&(H=i.R16F),L===i.UNSIGNED_BYTE&&(H=i.R8)),y===i.RED_INTEGER&&(L===i.UNSIGNED_BYTE&&(H=i.R8UI),L===i.UNSIGNED_SHORT&&(H=i.R16UI),L===i.UNSIGNED_INT&&(H=i.R32UI),L===i.BYTE&&(H=i.R8I),L===i.SHORT&&(H=i.R16I),L===i.INT&&(H=i.R32I)),y===i.RG&&(L===i.FLOAT&&(H=i.RG32F),L===i.HALF_FLOAT&&(H=i.RG16F),L===i.UNSIGNED_BYTE&&(H=i.RG8)),y===i.RG_INTEGER&&(L===i.UNSIGNED_BYTE&&(H=i.RG8UI),L===i.UNSIGNED_SHORT&&(H=i.RG16UI),L===i.UNSIGNED_INT&&(H=i.RG32UI),L===i.BYTE&&(H=i.RG8I),L===i.SHORT&&(H=i.RG16I),L===i.INT&&(H=i.RG32I)),y===i.RGB&&L===i.UNSIGNED_INT_5_9_9_9_REV&&(H=i.RGB9_E5),y===i.RGBA){const le=j?ba:rt.getTransfer(z);L===i.FLOAT&&(H=i.RGBA32F),L===i.HALF_FLOAT&&(H=i.RGBA16F),L===i.UNSIGNED_BYTE&&(H=le===lt?i.SRGB8_ALPHA8:i.RGBA8),L===i.UNSIGNED_SHORT_4_4_4_4&&(H=i.RGBA4),L===i.UNSIGNED_SHORT_5_5_5_1&&(H=i.RGB5_A1)}return(H===i.R16F||H===i.R32F||H===i.RG16F||H===i.RG32F||H===i.RGBA16F||H===i.RGBA32F)&&e.get("EXT_color_buffer_float"),H}function g(R,y){let L;return R?y===null||y===Lr||y===Ss?L=i.DEPTH24_STENCIL8:y===hi?L=i.DEPTH32F_STENCIL8:y===so&&(L=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Lr||y===Ss?L=i.DEPTH_COMPONENT24:y===hi?L=i.DEPTH_COMPONENT32F:y===so&&(L=i.DEPTH_COMPONENT16),L}function S(R,y){return d(R)===!0||R.isFramebufferTexture&&R.minFilter!==Tn&&R.minFilter!==On?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function w(R){const y=R.target;y.removeEventListener("dispose",w),T(y),y.isVideoTexture&&u.delete(y)}function b(R){const y=R.target;y.removeEventListener("dispose",b),M(y)}function T(R){const y=n.get(R);if(y.__webglInit===void 0)return;const L=R.source,z=h.get(L);if(z){const j=z[y.__cacheKey];j.usedTimes--,j.usedTimes===0&&C(R),Object.keys(z).length===0&&h.delete(L)}n.remove(R)}function C(R){const y=n.get(R);i.deleteTexture(y.__webglTexture);const L=R.source,z=h.get(L);delete z[y.__cacheKey],o.memory.textures--}function M(R){const y=n.get(R);if(R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(y.__webglFramebuffer[z]))for(let j=0;j<y.__webglFramebuffer[z].length;j++)i.deleteFramebuffer(y.__webglFramebuffer[z][j]);else i.deleteFramebuffer(y.__webglFramebuffer[z]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[z])}else{if(Array.isArray(y.__webglFramebuffer))for(let z=0;z<y.__webglFramebuffer.length;z++)i.deleteFramebuffer(y.__webglFramebuffer[z]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let z=0;z<y.__webglColorRenderbuffer.length;z++)y.__webglColorRenderbuffer[z]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[z]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const L=R.textures;for(let z=0,j=L.length;z<j;z++){const H=n.get(L[z]);H.__webglTexture&&(i.deleteTexture(H.__webglTexture),o.memory.textures--),n.remove(L[z])}n.remove(R)}let E=0;function D(){E=0}function W(){const R=E;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),E+=1,R}function k(R){const y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function K(R,y){const L=n.get(R);if(R.isVideoTexture&&te(R),R.isRenderTargetTexture===!1&&R.version>0&&L.__version!==R.version){const z=R.image;if(z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ge(L,R,y);return}}t.bindTexture(i.TEXTURE_2D,L.__webglTexture,i.TEXTURE0+y)}function ee(R,y){const L=n.get(R);if(R.version>0&&L.__version!==R.version){Ge(L,R,y);return}t.bindTexture(i.TEXTURE_2D_ARRAY,L.__webglTexture,i.TEXTURE0+y)}function V(R,y){const L=n.get(R);if(R.version>0&&L.__version!==R.version){Ge(L,R,y);return}t.bindTexture(i.TEXTURE_3D,L.__webglTexture,i.TEXTURE0+y)}function Q(R,y){const L=n.get(R);if(R.version>0&&L.__version!==R.version){J(L,R,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+y)}const N={[_c]:i.REPEAT,[yr]:i.CLAMP_TO_EDGE,[gc]:i.MIRRORED_REPEAT},ue={[Tn]:i.NEAREST,[_0]:i.NEAREST_MIPMAP_NEAREST,[Uo]:i.NEAREST_MIPMAP_LINEAR,[On]:i.LINEAR,[gl]:i.LINEAR_MIPMAP_NEAREST,[Sr]:i.LINEAR_MIPMAP_LINEAR},pe={[S0]:i.NEVER,[A0]:i.ALWAYS,[M0]:i.LESS,[Ap]:i.LEQUAL,[b0]:i.EQUAL,[T0]:i.GEQUAL,[E0]:i.GREATER,[w0]:i.NOTEQUAL};function ge(R,y){if(y.type===hi&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===On||y.magFilter===gl||y.magFilter===Uo||y.magFilter===Sr||y.minFilter===On||y.minFilter===gl||y.minFilter===Uo||y.minFilter===Sr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,N[y.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,N[y.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,N[y.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ue[y.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ue[y.minFilter]),y.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,pe[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Tn||y.minFilter!==Uo&&y.minFilter!==Sr||y.type===hi&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const L=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Ee(R,y){let L=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",w));const z=y.source;let j=h.get(z);j===void 0&&(j={},h.set(z,j));const H=k(y);if(H!==R.__cacheKey){j[H]===void 0&&(j[H]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,L=!0),j[H].usedTimes++;const le=j[R.__cacheKey];le!==void 0&&(j[R.__cacheKey].usedTimes--,le.usedTimes===0&&C(y)),R.__cacheKey=H,R.__webglTexture=j[H].texture}return L}function Ge(R,y,L){let z=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(z=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(z=i.TEXTURE_3D);const j=Ee(R,y),H=y.source;t.bindTexture(z,R.__webglTexture,i.TEXTURE0+L);const le=n.get(H);if(H.version!==le.__version||j===!0){t.activeTexture(i.TEXTURE0+L);const ie=rt.getPrimaries(rt.workingColorSpace),ce=y.colorSpace===Di?null:rt.getPrimaries(y.colorSpace),Se=y.colorSpace===Di||ie===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let oe=_(y.image,!1,r.maxTextureSize);oe=Z(y,oe);const me=s.convert(y.format,y.colorSpace),ke=s.convert(y.type);let Le=x(y.internalFormat,me,ke,y.colorSpace,y.isVideoTexture);ge(z,y);let Me;const Fe=y.mipmaps,Re=y.isVideoTexture!==!0,Xe=le.__version===void 0||j===!0,F=H.dataReady,fe=S(y,oe);if(y.isDepthTexture)Le=g(y.format===Ms,y.type),Xe&&(Re?t.texStorage2D(i.TEXTURE_2D,1,Le,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,Le,oe.width,oe.height,0,me,ke,null));else if(y.isDataTexture)if(Fe.length>0){Re&&Xe&&t.texStorage2D(i.TEXTURE_2D,fe,Le,Fe[0].width,Fe[0].height);for(let re=0,se=Fe.length;re<se;re++)Me=Fe[re],Re?F&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,Me.width,Me.height,me,ke,Me.data):t.texImage2D(i.TEXTURE_2D,re,Le,Me.width,Me.height,0,me,ke,Me.data);y.generateMipmaps=!1}else Re?(Xe&&t.texStorage2D(i.TEXTURE_2D,fe,Le,oe.width,oe.height),F&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,oe.width,oe.height,me,ke,oe.data)):t.texImage2D(i.TEXTURE_2D,0,Le,oe.width,oe.height,0,me,ke,oe.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Re&&Xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,fe,Le,Fe[0].width,Fe[0].height,oe.depth);for(let re=0,se=Fe.length;re<se;re++)if(Me=Fe[re],y.format!==Bn)if(me!==null)if(Re){if(F)if(y.layerUpdates.size>0){const de=Bh(Me.width,Me.height,y.format,y.type);for(const De of y.layerUpdates){const qe=Me.data.subarray(De*de/Me.data.BYTES_PER_ELEMENT,(De+1)*de/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,De,Me.width,Me.height,1,me,qe,0,0)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,Me.width,Me.height,oe.depth,me,Me.data,0,0)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,Le,Me.width,Me.height,oe.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Re?F&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,Me.width,Me.height,oe.depth,me,ke,Me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,Le,Me.width,Me.height,oe.depth,0,me,ke,Me.data)}else{Re&&Xe&&t.texStorage2D(i.TEXTURE_2D,fe,Le,Fe[0].width,Fe[0].height);for(let re=0,se=Fe.length;re<se;re++)Me=Fe[re],y.format!==Bn?me!==null?Re?F&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,Me.width,Me.height,me,Me.data):t.compressedTexImage2D(i.TEXTURE_2D,re,Le,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Re?F&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,Me.width,Me.height,me,ke,Me.data):t.texImage2D(i.TEXTURE_2D,re,Le,Me.width,Me.height,0,me,ke,Me.data)}else if(y.isDataArrayTexture)if(Re){if(Xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,fe,Le,oe.width,oe.height,oe.depth),F)if(y.layerUpdates.size>0){const re=Bh(oe.width,oe.height,y.format,y.type);for(const se of y.layerUpdates){const de=oe.data.subarray(se*re/oe.data.BYTES_PER_ELEMENT,(se+1)*re/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,se,oe.width,oe.height,1,me,ke,de)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,me,ke,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Le,oe.width,oe.height,oe.depth,0,me,ke,oe.data);else if(y.isData3DTexture)Re?(Xe&&t.texStorage3D(i.TEXTURE_3D,fe,Le,oe.width,oe.height,oe.depth),F&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,me,ke,oe.data)):t.texImage3D(i.TEXTURE_3D,0,Le,oe.width,oe.height,oe.depth,0,me,ke,oe.data);else if(y.isFramebufferTexture){if(Xe)if(Re)t.texStorage2D(i.TEXTURE_2D,fe,Le,oe.width,oe.height);else{let re=oe.width,se=oe.height;for(let de=0;de<fe;de++)t.texImage2D(i.TEXTURE_2D,de,Le,re,se,0,me,ke,null),re>>=1,se>>=1}}else if(Fe.length>0){if(Re&&Xe){const re=ne(Fe[0]);t.texStorage2D(i.TEXTURE_2D,fe,Le,re.width,re.height)}for(let re=0,se=Fe.length;re<se;re++)Me=Fe[re],Re?F&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,me,ke,Me):t.texImage2D(i.TEXTURE_2D,re,Le,me,ke,Me);y.generateMipmaps=!1}else if(Re){if(Xe){const re=ne(oe);t.texStorage2D(i.TEXTURE_2D,fe,Le,re.width,re.height)}F&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,ke,oe)}else t.texImage2D(i.TEXTURE_2D,0,Le,me,ke,oe);d(y)&&p(z),le.__version=H.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function J(R,y,L){if(y.image.length!==6)return;const z=Ee(R,y),j=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+L);const H=n.get(j);if(j.version!==H.__version||z===!0){t.activeTexture(i.TEXTURE0+L);const le=rt.getPrimaries(rt.workingColorSpace),ie=y.colorSpace===Di?null:rt.getPrimaries(y.colorSpace),ce=y.colorSpace===Di||le===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);const Se=y.isCompressedTexture||y.image[0].isCompressedTexture,oe=y.image[0]&&y.image[0].isDataTexture,me=[];for(let se=0;se<6;se++)!Se&&!oe?me[se]=_(y.image[se],!0,r.maxCubemapSize):me[se]=oe?y.image[se].image:y.image[se],me[se]=Z(y,me[se]);const ke=me[0],Le=s.convert(y.format,y.colorSpace),Me=s.convert(y.type),Fe=x(y.internalFormat,Le,Me,y.colorSpace),Re=y.isVideoTexture!==!0,Xe=H.__version===void 0||z===!0,F=j.dataReady;let fe=S(y,ke);ge(i.TEXTURE_CUBE_MAP,y);let re;if(Se){Re&&Xe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,fe,Fe,ke.width,ke.height);for(let se=0;se<6;se++){re=me[se].mipmaps;for(let de=0;de<re.length;de++){const De=re[de];y.format!==Bn?Le!==null?Re?F&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,de,0,0,De.width,De.height,Le,De.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,de,Fe,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,de,0,0,De.width,De.height,Le,Me,De.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,de,Fe,De.width,De.height,0,Le,Me,De.data)}}}else{if(re=y.mipmaps,Re&&Xe){re.length>0&&fe++;const se=ne(me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,fe,Fe,se.width,se.height)}for(let se=0;se<6;se++)if(oe){Re?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,me[se].width,me[se].height,Le,Me,me[se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Fe,me[se].width,me[se].height,0,Le,Me,me[se].data);for(let de=0;de<re.length;de++){const qe=re[de].image[se].image;Re?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,de+1,0,0,qe.width,qe.height,Le,Me,qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,de+1,Fe,qe.width,qe.height,0,Le,Me,qe.data)}}else{Re?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Le,Me,me[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Fe,Le,Me,me[se]);for(let de=0;de<re.length;de++){const De=re[de];Re?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,de+1,0,0,Le,Me,De.image[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,de+1,Fe,Le,Me,De.image[se])}}}d(y)&&p(i.TEXTURE_CUBE_MAP),H.__version=j.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function ae(R,y,L,z,j,H){const le=s.convert(L.format,L.colorSpace),ie=s.convert(L.type),ce=x(L.internalFormat,le,ie,L.colorSpace);if(!n.get(y).__hasExternalTextures){const oe=Math.max(1,y.width>>H),me=Math.max(1,y.height>>H);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,H,ce,oe,me,y.depth,0,le,ie,null):t.texImage2D(j,H,ce,oe,me,0,le,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),X(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,z,j,n.get(L).__webglTexture,0,G(y)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,z,j,n.get(L).__webglTexture,H),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ye(R,y,L){if(i.bindRenderbuffer(i.RENDERBUFFER,R),y.depthBuffer){const z=y.depthTexture,j=z&&z.isDepthTexture?z.type:null,H=g(y.stencilBuffer,j),le=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=G(y);X(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ie,H,y.width,y.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,H,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,H,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,R)}else{const z=y.textures;for(let j=0;j<z.length;j++){const H=z[j],le=s.convert(H.format,H.colorSpace),ie=s.convert(H.type),ce=x(H.internalFormat,le,ie,H.colorSpace),Se=G(y);L&&X(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se,ce,y.width,y.height):X(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se,ce,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ce,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xe(R,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(y.depthTexture).__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),K(y.depthTexture,0);const z=n.get(y.depthTexture).__webglTexture,j=G(y);if(y.depthTexture.format===hs)X(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,z,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,z,0);else if(y.depthTexture.format===Ms)X(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,z,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,z,0);else throw new Error("Unknown depthTexture format")}function Pe(R){const y=n.get(R),L=R.isWebGLCubeRenderTarget===!0;if(R.depthTexture&&!y.__autoAllocateDepthBuffer){if(L)throw new Error("target.depthTexture not supported in Cube render targets");xe(y.__webglFramebuffer,R)}else if(L){y.__webglDepthbuffer=[];for(let z=0;z<6;z++)t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[z]),y.__webglDepthbuffer[z]=i.createRenderbuffer(),ye(y.__webglDepthbuffer[z],R,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer=i.createRenderbuffer(),ye(y.__webglDepthbuffer,R,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function Oe(R,y,L){const z=n.get(R);y!==void 0&&ae(z.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),L!==void 0&&Pe(R)}function Ue(R){const y=R.texture,L=n.get(R),z=n.get(y);R.addEventListener("dispose",b);const j=R.textures,H=R.isWebGLCubeRenderTarget===!0,le=j.length>1;if(le||(z.__webglTexture===void 0&&(z.__webglTexture=i.createTexture()),z.__version=y.version,o.memory.textures++),H){L.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(y.mipmaps&&y.mipmaps.length>0){L.__webglFramebuffer[ie]=[];for(let ce=0;ce<y.mipmaps.length;ce++)L.__webglFramebuffer[ie][ce]=i.createFramebuffer()}else L.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){L.__webglFramebuffer=[];for(let ie=0;ie<y.mipmaps.length;ie++)L.__webglFramebuffer[ie]=i.createFramebuffer()}else L.__webglFramebuffer=i.createFramebuffer();if(le)for(let ie=0,ce=j.length;ie<ce;ie++){const Se=n.get(j[ie]);Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&X(R)===!1){L.__webglMultisampledFramebuffer=i.createFramebuffer(),L.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let ie=0;ie<j.length;ie++){const ce=j[ie];L.__webglColorRenderbuffer[ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,L.__webglColorRenderbuffer[ie]);const Se=s.convert(ce.format,ce.colorSpace),oe=s.convert(ce.type),me=x(ce.internalFormat,Se,oe,ce.colorSpace,R.isXRRenderTarget===!0),ke=G(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,me,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,L.__webglColorRenderbuffer[ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(L.__webglDepthRenderbuffer=i.createRenderbuffer(),ye(L.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(H){t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture),ge(i.TEXTURE_CUBE_MAP,y);for(let ie=0;ie<6;ie++)if(y.mipmaps&&y.mipmaps.length>0)for(let ce=0;ce<y.mipmaps.length;ce++)ae(L.__webglFramebuffer[ie][ce],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ce);else ae(L.__webglFramebuffer[ie],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);d(y)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(le){for(let ie=0,ce=j.length;ie<ce;ie++){const Se=j[ie],oe=n.get(Se);t.bindTexture(i.TEXTURE_2D,oe.__webglTexture),ge(i.TEXTURE_2D,Se),ae(L.__webglFramebuffer,R,Se,i.COLOR_ATTACHMENT0+ie,i.TEXTURE_2D,0),d(Se)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ie=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,z.__webglTexture),ge(ie,y),y.mipmaps&&y.mipmaps.length>0)for(let ce=0;ce<y.mipmaps.length;ce++)ae(L.__webglFramebuffer[ce],R,y,i.COLOR_ATTACHMENT0,ie,ce);else ae(L.__webglFramebuffer,R,y,i.COLOR_ATTACHMENT0,ie,0);d(y)&&p(ie),t.unbindTexture()}R.depthBuffer&&Pe(R)}function Ze(R){const y=R.textures;for(let L=0,z=y.length;L<z;L++){const j=y[L];if(d(j)){const H=R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,le=n.get(j).__webglTexture;t.bindTexture(H,le),p(H),t.unbindTexture()}}}const U=[],P=[];function I(R){if(R.samples>0){if(X(R)===!1){const y=R.textures,L=R.width,z=R.height;let j=i.COLOR_BUFFER_BIT;const H=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=n.get(R),ie=y.length>1;if(ie)for(let ce=0;ce<y.length;ce++)t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let ce=0;ce<y.length;ce++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,le.__webglColorRenderbuffer[ce]);const Se=n.get(y[ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Se,0)}i.blitFramebuffer(0,0,L,z,0,0,L,z,j,i.NEAREST),l===!0&&(U.length=0,P.length=0,U.push(i.COLOR_ATTACHMENT0+ce),R.depthBuffer&&R.resolveDepthBuffer===!1&&(U.push(H),P.push(H),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,U))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ie)for(let ce=0;ce<y.length;ce++){t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,le.__webglColorRenderbuffer[ce]);const Se=n.get(y[ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,Se,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const y=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function G(R){return Math.min(r.maxSamples,R.samples)}function X(R){const y=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function te(R){const y=o.render.frame;u.get(R)!==y&&(u.set(R,y),R.update())}function Z(R,y){const L=R.colorSpace,z=R.format,j=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||L!==Ji&&L!==Di&&(rt.getTransfer(L)===lt?(z!==Bn||j!==_i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",L)),y}function ne(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=W,this.resetTextureUnits=D,this.setTexture2D=K,this.setTexture2DArray=ee,this.setTexture3D=V,this.setTextureCube=Q,this.rebindTextures=Oe,this.setupRenderTarget=Ue,this.updateRenderTargetMipmap=Ze,this.updateMultisampleRenderTarget=I,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=X}function Pb(i,e){function t(n,r=Di){let s;const o=rt.getTransfer(r);if(n===_i)return i.UNSIGNED_BYTE;if(n===Cu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Pu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===xp)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gp)return i.BYTE;if(n===vp)return i.SHORT;if(n===so)return i.UNSIGNED_SHORT;if(n===Ru)return i.INT;if(n===Lr)return i.UNSIGNED_INT;if(n===hi)return i.FLOAT;if(n===xo)return i.HALF_FLOAT;if(n===yp)return i.ALPHA;if(n===Sp)return i.RGB;if(n===Bn)return i.RGBA;if(n===Mp)return i.LUMINANCE;if(n===bp)return i.LUMINANCE_ALPHA;if(n===hs)return i.DEPTH_COMPONENT;if(n===Ms)return i.DEPTH_STENCIL;if(n===Ep)return i.RED;if(n===Lu)return i.RED_INTEGER;if(n===wp)return i.RG;if(n===Du)return i.RG_INTEGER;if(n===Iu)return i.RGBA_INTEGER;if(n===ua||n===fa||n===ha||n===da)if(o===lt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ua)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ha)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===da)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ua)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ha)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===da)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vc||n===xc||n===yc||n===Sc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===vc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Mc||n===bc||n===Ec)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Mc||n===bc)return o===lt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ec)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===wc||n===Tc||n===Ac||n===Rc||n===Cc||n===Pc||n===Lc||n===Dc||n===Ic||n===Uc||n===Fc||n===Nc||n===Oc||n===Bc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===wc)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Tc)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ac)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Rc)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Cc)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pc)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Lc)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dc)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ic)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Uc)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fc)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nc)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oc)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bc)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pa||n===kc||n===zc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===pa)return o===lt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Tp||n===Hc||n===Vc||n===Gc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===pa)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Hc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Gc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ss?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class Lb extends jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class na extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Db={type:"move"};class Wl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new na,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new na,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new na,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const d=t.getJointPose(_,n),p=this._getHandJoint(c,_);d!==null&&(p.matrix.fromArray(d.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=d.radius),p.visible=d!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),m=.02,v=.005;c.inputState.pinching&&h>m+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=m-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Db)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new na;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Ib=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ub=`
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

}`;class Fb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const r=new en,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Cn({vertexShader:Ib,fragmentShader:Ub,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gn(new Qi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Nb extends Ls{constructor(e,t){super();const n=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,m=null,v=null;const _=new Fb,d=t.getContextAttributes();let p=null,x=null;const g=[],S=[],w=new it;let b=null;const T=new jt;T.layers.enable(1),T.viewport=new Rt;const C=new jt;C.layers.enable(2),C.viewport=new Rt;const M=[T,C],E=new Lb;E.layers.enable(1),E.layers.enable(2);let D=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ae=g[J];return ae===void 0&&(ae=new Wl,g[J]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(J){let ae=g[J];return ae===void 0&&(ae=new Wl,g[J]=ae),ae.getGripSpace()},this.getHand=function(J){let ae=g[J];return ae===void 0&&(ae=new Wl,g[J]=ae),ae.getHandSpace()};function k(J){const ae=S.indexOf(J.inputSource);if(ae===-1)return;const ye=g[ae];ye!==void 0&&(ye.update(J.inputSource,J.frame,c||o),ye.dispatchEvent({type:J.type,data:J.inputSource}))}function K(){r.removeEventListener("select",k),r.removeEventListener("selectstart",k),r.removeEventListener("selectend",k),r.removeEventListener("squeeze",k),r.removeEventListener("squeezestart",k),r.removeEventListener("squeezeend",k),r.removeEventListener("end",K),r.removeEventListener("inputsourceschange",ee);for(let J=0;J<g.length;J++){const ae=S[J];ae!==null&&(S[J]=null,g[J].disconnect(ae))}D=null,W=null,_.reset(),e.setRenderTarget(p),m=null,h=null,f=null,r=null,x=null,Ge.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return f},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",k),r.addEventListener("selectstart",k),r.addEventListener("selectend",k),r.addEventListener("squeeze",k),r.addEventListener("squeezestart",k),r.addEventListener("squeezeend",k),r.addEventListener("end",K),r.addEventListener("inputsourceschange",ee),d.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(w),r.renderState.layers===void 0){const ae={antialias:d.antialias,alpha:!0,depth:d.depth,stencil:d.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,ae),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),x=new Dr(m.framebufferWidth,m.framebufferHeight,{format:Bn,type:_i,colorSpace:e.outputColorSpace,stencilBuffer:d.stencil})}else{let ae=null,ye=null,xe=null;d.depth&&(xe=d.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=d.stencil?Ms:hs,ye=d.stencil?Ss:Lr);const Pe={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:s};f=new XRWebGLBinding(r,t),h=f.createProjectionLayer(Pe),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),x=new Dr(h.textureWidth,h.textureHeight,{format:Bn,type:_i,depthTexture:new Vp(h.textureWidth,h.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:d.stencil,colorSpace:e.outputColorSpace,samples:d.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Ge.setContext(r),Ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ee(J){for(let ae=0;ae<J.removed.length;ae++){const ye=J.removed[ae],xe=S.indexOf(ye);xe>=0&&(S[xe]=null,g[xe].disconnect(ye))}for(let ae=0;ae<J.added.length;ae++){const ye=J.added[ae];let xe=S.indexOf(ye);if(xe===-1){for(let Oe=0;Oe<g.length;Oe++)if(Oe>=S.length){S.push(ye),xe=Oe;break}else if(S[Oe]===null){S[Oe]=ye,xe=Oe;break}if(xe===-1)break}const Pe=g[xe];Pe&&Pe.connect(ye)}}const V=new Y,Q=new Y;function N(J,ae,ye){V.setFromMatrixPosition(ae.matrixWorld),Q.setFromMatrixPosition(ye.matrixWorld);const xe=V.distanceTo(Q),Pe=ae.projectionMatrix.elements,Oe=ye.projectionMatrix.elements,Ue=Pe[14]/(Pe[10]-1),Ze=Pe[14]/(Pe[10]+1),U=(Pe[9]+1)/Pe[5],P=(Pe[9]-1)/Pe[5],I=(Pe[8]-1)/Pe[0],G=(Oe[8]+1)/Oe[0],X=Ue*I,te=Ue*G,Z=xe/(-I+G),ne=Z*-I;ae.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(ne),J.translateZ(Z),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert();const R=Ue+Z,y=Ze+Z,L=X-ne,z=te+(xe-ne),j=U*Ze/y*R,H=P*Ze/y*R;J.projectionMatrix.makePerspective(L,z,j,H,R,y),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}function ue(J,ae){ae===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ae.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;_.texture!==null&&(J.near=_.depthNear,J.far=_.depthFar),E.near=C.near=T.near=J.near,E.far=C.far=T.far=J.far,(D!==E.near||W!==E.far)&&(r.updateRenderState({depthNear:E.near,depthFar:E.far}),D=E.near,W=E.far,T.near=D,T.far=W,C.near=D,C.far=W,T.updateProjectionMatrix(),C.updateProjectionMatrix(),J.updateProjectionMatrix());const ae=J.parent,ye=E.cameras;ue(E,ae);for(let xe=0;xe<ye.length;xe++)ue(ye[xe],ae);ye.length===2?N(E,T,C):E.projectionMatrix.copy(T.projectionMatrix),pe(J,E,ae)};function pe(J,ae,ye){ye===null?J.matrix.copy(ae.matrixWorld):(J.matrix.copy(ye.matrixWorld),J.matrix.invert(),J.matrix.multiply(ae.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ae.projectionMatrix),J.projectionMatrixInverse.copy(ae.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Wc*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(h===null&&m===null))return l},this.setFoveation=function(J){l=J,h!==null&&(h.fixedFoveation=J),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=J)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(E)};let ge=null;function Ee(J,ae){if(u=ae.getViewerPose(c||o),v=ae,u!==null){const ye=u.views;m!==null&&(e.setRenderTargetFramebuffer(x,m.framebuffer),e.setRenderTarget(x));let xe=!1;ye.length!==E.cameras.length&&(E.cameras.length=0,xe=!0);for(let Oe=0;Oe<ye.length;Oe++){const Ue=ye[Oe];let Ze=null;if(m!==null)Ze=m.getViewport(Ue);else{const P=f.getViewSubImage(h,Ue);Ze=P.viewport,Oe===0&&(e.setRenderTargetTextures(x,P.colorTexture,h.ignoreDepthValues?void 0:P.depthStencilTexture),e.setRenderTarget(x))}let U=M[Oe];U===void 0&&(U=new jt,U.layers.enable(Oe),U.viewport=new Rt,M[Oe]=U),U.matrix.fromArray(Ue.transform.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale),U.projectionMatrix.fromArray(Ue.projectionMatrix),U.projectionMatrixInverse.copy(U.projectionMatrix).invert(),U.viewport.set(Ze.x,Ze.y,Ze.width,Ze.height),Oe===0&&(E.matrix.copy(U.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),xe===!0&&E.cameras.push(U)}const Pe=r.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")){const Oe=f.getDepthInformation(ye[0]);Oe&&Oe.isValid&&Oe.texture&&_.init(e,Oe,r.renderState)}}for(let ye=0;ye<g.length;ye++){const xe=S[ye],Pe=g[ye];xe!==null&&Pe!==void 0&&Pe.update(xe,ae,c||o)}ge&&ge(J,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),v=null}const Ge=new Hp;Ge.setAnimationLoop(Ee),this.setAnimationLoop=function(J){ge=J},this.dispose=function(){}}}const cr=new gi,Ob=new bt;function Bb(i,e){function t(d,p){d.matrixAutoUpdate===!0&&d.updateMatrix(),p.value.copy(d.matrix)}function n(d,p){p.color.getRGB(d.fogColor.value,Op(i)),p.isFog?(d.fogNear.value=p.near,d.fogFar.value=p.far):p.isFogExp2&&(d.fogDensity.value=p.density)}function r(d,p,x,g,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(d,p):p.isMeshToonMaterial?(s(d,p),f(d,p)):p.isMeshPhongMaterial?(s(d,p),u(d,p)):p.isMeshStandardMaterial?(s(d,p),h(d,p),p.isMeshPhysicalMaterial&&m(d,p,S)):p.isMeshMatcapMaterial?(s(d,p),v(d,p)):p.isMeshDepthMaterial?s(d,p):p.isMeshDistanceMaterial?(s(d,p),_(d,p)):p.isMeshNormalMaterial?s(d,p):p.isLineBasicMaterial?(o(d,p),p.isLineDashedMaterial&&a(d,p)):p.isPointsMaterial?l(d,p,x,g):p.isSpriteMaterial?c(d,p):p.isShadowMaterial?(d.color.value.copy(p.color),d.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(d,p){d.opacity.value=p.opacity,p.color&&d.diffuse.value.copy(p.color),p.emissive&&d.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(d.map.value=p.map,t(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.bumpMap&&(d.bumpMap.value=p.bumpMap,t(p.bumpMap,d.bumpMapTransform),d.bumpScale.value=p.bumpScale,p.side===Qt&&(d.bumpScale.value*=-1)),p.normalMap&&(d.normalMap.value=p.normalMap,t(p.normalMap,d.normalMapTransform),d.normalScale.value.copy(p.normalScale),p.side===Qt&&d.normalScale.value.negate()),p.displacementMap&&(d.displacementMap.value=p.displacementMap,t(p.displacementMap,d.displacementMapTransform),d.displacementScale.value=p.displacementScale,d.displacementBias.value=p.displacementBias),p.emissiveMap&&(d.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,d.emissiveMapTransform)),p.specularMap&&(d.specularMap.value=p.specularMap,t(p.specularMap,d.specularMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest);const x=e.get(p),g=x.envMap,S=x.envMapRotation;g&&(d.envMap.value=g,cr.copy(S),cr.x*=-1,cr.y*=-1,cr.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(cr.y*=-1,cr.z*=-1),d.envMapRotation.value.setFromMatrix4(Ob.makeRotationFromEuler(cr)),d.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=p.reflectivity,d.ior.value=p.ior,d.refractionRatio.value=p.refractionRatio),p.lightMap&&(d.lightMap.value=p.lightMap,d.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,d.lightMapTransform)),p.aoMap&&(d.aoMap.value=p.aoMap,d.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,d.aoMapTransform))}function o(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,p.map&&(d.map.value=p.map,t(p.map,d.mapTransform))}function a(d,p){d.dashSize.value=p.dashSize,d.totalSize.value=p.dashSize+p.gapSize,d.scale.value=p.scale}function l(d,p,x,g){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.size.value=p.size*x,d.scale.value=g*.5,p.map&&(d.map.value=p.map,t(p.map,d.uvTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function c(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.rotation.value=p.rotation,p.map&&(d.map.value=p.map,t(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function u(d,p){d.specular.value.copy(p.specular),d.shininess.value=Math.max(p.shininess,1e-4)}function f(d,p){p.gradientMap&&(d.gradientMap.value=p.gradientMap)}function h(d,p){d.metalness.value=p.metalness,p.metalnessMap&&(d.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,d.metalnessMapTransform)),d.roughness.value=p.roughness,p.roughnessMap&&(d.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,d.roughnessMapTransform)),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)}function m(d,p,x){d.ior.value=p.ior,p.sheen>0&&(d.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),d.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(d.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,d.sheenColorMapTransform)),p.sheenRoughnessMap&&(d.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,d.sheenRoughnessMapTransform))),p.clearcoat>0&&(d.clearcoat.value=p.clearcoat,d.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(d.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,d.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(d.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Qt&&d.clearcoatNormalScale.value.negate())),p.dispersion>0&&(d.dispersion.value=p.dispersion),p.iridescence>0&&(d.iridescence.value=p.iridescence,d.iridescenceIOR.value=p.iridescenceIOR,d.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(d.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,d.iridescenceMapTransform)),p.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),p.transmission>0&&(d.transmission.value=p.transmission,d.transmissionSamplerMap.value=x.texture,d.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(d.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,d.transmissionMapTransform)),d.thickness.value=p.thickness,p.thicknessMap&&(d.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=p.attenuationDistance,d.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(d.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(d.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=p.specularIntensity,d.specularColor.value.copy(p.specularColor),p.specularColorMap&&(d.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,d.specularColorMapTransform)),p.specularIntensityMap&&(d.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,d.specularIntensityMapTransform))}function v(d,p){p.matcap&&(d.matcap.value=p.matcap)}function _(d,p){const x=e.get(p).light;d.referencePosition.value.setFromMatrixPosition(x.matrixWorld),d.nearDistance.value=x.shadow.camera.near,d.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function kb(i,e,t,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,g){const S=g.program;n.uniformBlockBinding(x,S)}function c(x,g){let S=r[x.id];S===void 0&&(v(x),S=u(x),r[x.id]=S,x.addEventListener("dispose",d));const w=g.program;n.updateUBOMapping(x,w);const b=e.render.frame;s[x.id]!==b&&(h(x),s[x.id]=b)}function u(x){const g=f();x.__bindingPointIndex=g;const S=i.createBuffer(),w=x.__size,b=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,w,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,g,S),S}function f(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(x){const g=r[x.id],S=x.uniforms,w=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,g);for(let b=0,T=S.length;b<T;b++){const C=Array.isArray(S[b])?S[b]:[S[b]];for(let M=0,E=C.length;M<E;M++){const D=C[M];if(m(D,b,M,w)===!0){const W=D.__offset,k=Array.isArray(D.value)?D.value:[D.value];let K=0;for(let ee=0;ee<k.length;ee++){const V=k[ee],Q=_(V);typeof V=="number"||typeof V=="boolean"?(D.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,W+K,D.__data)):V.isMatrix3?(D.__data[0]=V.elements[0],D.__data[1]=V.elements[1],D.__data[2]=V.elements[2],D.__data[3]=0,D.__data[4]=V.elements[3],D.__data[5]=V.elements[4],D.__data[6]=V.elements[5],D.__data[7]=0,D.__data[8]=V.elements[6],D.__data[9]=V.elements[7],D.__data[10]=V.elements[8],D.__data[11]=0):(V.toArray(D.__data,K),K+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,W,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(x,g,S,w){const b=x.value,T=g+"_"+S;if(w[T]===void 0)return typeof b=="number"||typeof b=="boolean"?w[T]=b:w[T]=b.clone(),!0;{const C=w[T];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return w[T]=b,!0}else if(C.equals(b)===!1)return C.copy(b),!0}return!1}function v(x){const g=x.uniforms;let S=0;const w=16;for(let T=0,C=g.length;T<C;T++){const M=Array.isArray(g[T])?g[T]:[g[T]];for(let E=0,D=M.length;E<D;E++){const W=M[E],k=Array.isArray(W.value)?W.value:[W.value];for(let K=0,ee=k.length;K<ee;K++){const V=k[K],Q=_(V),N=S%w;N!==0&&w-N<Q.boundary&&(S+=w-N),W.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=S,S+=Q.storage}}}const b=S%w;return b>0&&(S+=w-b),x.__size=S,x.__cache={},this}function _(x){const g={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(g.boundary=4,g.storage=4):x.isVector2?(g.boundary=8,g.storage=8):x.isVector3||x.isColor?(g.boundary=16,g.storage=12):x.isVector4?(g.boundary=16,g.storage=16):x.isMatrix3?(g.boundary=48,g.storage=48):x.isMatrix4?(g.boundary=64,g.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),g}function d(x){const g=x.target;g.removeEventListener("dispose",d);const S=o.indexOf(g.__bindingPointIndex);o.splice(S,1),i.deleteBuffer(r[g.id]),delete r[g.id],delete s[g.id]}function p(){for(const x in r)i.deleteBuffer(r[x]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}class Za{constructor(e={}){const{canvas:t=C0(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=o;const m=new Uint32Array(4),v=new Int32Array(4);let _=null,d=null;const p=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Gn,this.toneMapping=ki,this.toneMappingExposure=1;const g=this;let S=!1,w=0,b=0,T=null,C=-1,M=null;const E=new Rt,D=new Rt;let W=null;const k=new Ye(0);let K=0,ee=t.width,V=t.height,Q=1,N=null,ue=null;const pe=new Rt(0,0,ee,V),ge=new Rt(0,0,ee,V);let Ee=!1;const Ge=new zp;let J=!1,ae=!1;const ye=new bt,xe=new Y,Pe=new Rt,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ue=!1;function Ze(){return T===null?Q:1}let U=n;function P(A,O){return t.getContext(A,O)}try{const A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Au}`),t.addEventListener("webglcontextlost",re,!1),t.addEventListener("webglcontextrestored",se,!1),t.addEventListener("webglcontextcreationerror",de,!1),U===null){const O="webgl2";if(U=P(O,A),U===null)throw P(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let I,G,X,te,Z,ne,R,y,L,z,j,H,le,ie,ce,Se,oe,me,ke,Le,Me,Fe,Re,Xe;function F(){I=new qS(U),I.init(),Fe=new Pb(U,I),G=new zS(U,I,e,Fe),X=new Ab(U),te=new KS(U),Z=new db,ne=new Cb(U,I,X,Z,G,Fe,te),R=new VS(g),y=new jS(g),L=new nx(U),Re=new BS(U,L),z=new $S(U,L,te,Re),j=new JS(U,z,L,te),ke=new ZS(U,G,ne),Se=new HS(Z),H=new hb(g,R,y,I,G,Re,Se),le=new Bb(g,Z),ie=new mb,ce=new Sb(I),me=new OS(g,R,y,X,j,h,l),oe=new Tb(g,j,G),Xe=new kb(U,te,G,X),Le=new kS(U,I,te),Me=new YS(U,I,te),te.programs=H.programs,g.capabilities=G,g.extensions=I,g.properties=Z,g.renderLists=ie,g.shadowMap=oe,g.state=X,g.info=te}F();const fe=new Nb(g,U);this.xr=fe,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const A=I.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=I.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(A){A!==void 0&&(Q=A,this.setSize(ee,V,!1))},this.getSize=function(A){return A.set(ee,V)},this.setSize=function(A,O,q=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ee=A,V=O,t.width=Math.floor(A*Q),t.height=Math.floor(O*Q),q===!0&&(t.style.width=A+"px",t.style.height=O+"px"),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(ee*Q,V*Q).floor()},this.setDrawingBufferSize=function(A,O,q){ee=A,V=O,Q=q,t.width=Math.floor(A*q),t.height=Math.floor(O*q),this.setViewport(0,0,A,O)},this.getCurrentViewport=function(A){return A.copy(E)},this.getViewport=function(A){return A.copy(pe)},this.setViewport=function(A,O,q,$){A.isVector4?pe.set(A.x,A.y,A.z,A.w):pe.set(A,O,q,$),X.viewport(E.copy(pe).multiplyScalar(Q).round())},this.getScissor=function(A){return A.copy(ge)},this.setScissor=function(A,O,q,$){A.isVector4?ge.set(A.x,A.y,A.z,A.w):ge.set(A,O,q,$),X.scissor(D.copy(ge).multiplyScalar(Q).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(A){X.setScissorTest(Ee=A)},this.setOpaqueSort=function(A){N=A},this.setTransparentSort=function(A){ue=A},this.getClearColor=function(A){return A.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor.apply(me,arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha.apply(me,arguments)},this.clear=function(A=!0,O=!0,q=!0){let $=0;if(A){let B=!1;if(T!==null){const he=T.texture.format;B=he===Iu||he===Du||he===Lu}if(B){const he=T.texture.type,be=he===_i||he===Lr||he===so||he===Ss||he===Cu||he===Pu,we=me.getClearColor(),Te=me.getClearAlpha(),Ie=we.r,Ne=we.g,Ce=we.b;be?(m[0]=Ie,m[1]=Ne,m[2]=Ce,m[3]=Te,U.clearBufferuiv(U.COLOR,0,m)):(v[0]=Ie,v[1]=Ne,v[2]=Ce,v[3]=Te,U.clearBufferiv(U.COLOR,0,v))}else $|=U.COLOR_BUFFER_BIT}O&&($|=U.DEPTH_BUFFER_BIT),q&&($|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",re,!1),t.removeEventListener("webglcontextrestored",se,!1),t.removeEventListener("webglcontextcreationerror",de,!1),ie.dispose(),ce.dispose(),Z.dispose(),R.dispose(),y.dispose(),j.dispose(),Re.dispose(),Xe.dispose(),H.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",Hn),fe.removeEventListener("sessionend",nf),tr.stop()};function re(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function se(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const A=te.autoReset,O=oe.enabled,q=oe.autoUpdate,$=oe.needsUpdate,B=oe.type;F(),te.autoReset=A,oe.enabled=O,oe.autoUpdate=q,oe.needsUpdate=$,oe.type=B}function de(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function De(A){const O=A.target;O.removeEventListener("dispose",De),qe(O)}function qe(A){vt(A),Z.remove(A)}function vt(A){const O=Z.get(A).programs;O!==void 0&&(O.forEach(function(q){H.releaseProgram(q)}),A.isShaderMaterial&&H.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,q,$,B,he){O===null&&(O=Oe);const be=B.isMesh&&B.matrixWorld.determinant()<0,we=e_(A,O,q,$,B);X.setMaterial($,be);let Te=q.index,Ie=1;if($.wireframe===!0){if(Te=z.getWireframeAttribute(q),Te===void 0)return;Ie=2}const Ne=q.drawRange,Ce=q.attributes.position;let Qe=Ne.start*Ie,pt=(Ne.start+Ne.count)*Ie;he!==null&&(Qe=Math.max(Qe,he.start*Ie),pt=Math.min(pt,(he.start+he.count)*Ie)),Te!==null?(Qe=Math.max(Qe,0),pt=Math.min(pt,Te.count)):Ce!=null&&(Qe=Math.max(Qe,0),pt=Math.min(pt,Ce.count));const mt=pt-Qe;if(mt<0||mt===1/0)return;Re.setup(B,$,we,q,Te);let cn,et=Le;if(Te!==null&&(cn=L.get(Te),et=Me,et.setIndex(cn)),B.isMesh)$.wireframe===!0?(X.setLineWidth($.wireframeLinewidth*Ze()),et.setMode(U.LINES)):et.setMode(U.TRIANGLES);else if(B.isLine){let Ae=$.linewidth;Ae===void 0&&(Ae=1),X.setLineWidth(Ae*Ze()),B.isLineSegments?et.setMode(U.LINES):B.isLineLoop?et.setMode(U.LINE_LOOP):et.setMode(U.LINE_STRIP)}else B.isPoints?et.setMode(U.POINTS):B.isSprite&&et.setMode(U.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)et.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(I.get("WEBGL_multi_draw"))et.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Ae=B._multiDrawStarts,Dt=B._multiDrawCounts,tt=B._multiDrawCount,Dn=Te?L.get(Te).bytesPerElement:1,kr=Z.get($).currentProgram.getUniforms();for(let un=0;un<tt;un++)kr.setValue(U,"_gl_DrawID",un),et.render(Ae[un]/Dn,Dt[un])}else if(B.isInstancedMesh)et.renderInstances(Qe,mt,B.count);else if(q.isInstancedBufferGeometry){const Ae=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Dt=Math.min(q.instanceCount,Ae);et.renderInstances(Qe,mt,Dt)}else et.render(Qe,mt)};function Lt(A,O,q){A.transparent===!0&&A.side===fi&&A.forceSinglePass===!1?(A.side=Qt,A.needsUpdate=!0,Ao(A,O,q),A.side=Xi,A.needsUpdate=!0,Ao(A,O,q),A.side=fi):Ao(A,O,q)}this.compile=function(A,O,q=null){q===null&&(q=A),d=ce.get(q),d.init(O),x.push(d),q.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(d.pushLight(B),B.castShadow&&d.pushShadow(B))}),A!==q&&A.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(d.pushLight(B),B.castShadow&&d.pushShadow(B))}),d.setupLights();const $=new Set;return A.traverse(function(B){const he=B.material;if(he)if(Array.isArray(he))for(let be=0;be<he.length;be++){const we=he[be];Lt(we,q,B),$.add(we)}else Lt(he,q,B),$.add(he)}),x.pop(),d=null,$},this.compileAsync=function(A,O,q=null){const $=this.compile(A,O,q);return new Promise(B=>{function he(){if($.forEach(function(be){Z.get(be).currentProgram.isReady()&&$.delete(be)}),$.size===0){B(A);return}setTimeout(he,10)}I.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let Je=null;function ti(A){Je&&Je(A)}function Hn(){tr.stop()}function nf(){tr.start()}const tr=new Hp;tr.setAnimationLoop(ti),typeof self<"u"&&tr.setContext(self),this.setAnimationLoop=function(A){Je=A,fe.setAnimationLoop(A),A===null?tr.stop():tr.start()},fe.addEventListener("sessionstart",Hn),fe.addEventListener("sessionend",nf),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(O),O=fe.getCamera()),A.isScene===!0&&A.onBeforeRender(g,A,O,T),d=ce.get(A,x.length),d.init(O),x.push(d),ye.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Ge.setFromProjectionMatrix(ye),ae=this.localClippingEnabled,J=Se.init(this.clippingPlanes,ae),_=ie.get(A,p.length),_.init(),p.push(_),fe.enabled===!0&&fe.isPresenting===!0){const he=g.xr.getDepthSensingMesh();he!==null&&il(he,O,-1/0,g.sortObjects)}il(A,O,0,g.sortObjects),_.finish(),g.sortObjects===!0&&_.sort(N,ue),Ue=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,Ue&&me.addToRenderList(_,A),this.info.render.frame++,J===!0&&Se.beginShadows();const q=d.state.shadowsArray;oe.render(q,A,O),J===!0&&Se.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=_.opaque,B=_.transmissive;if(d.setupLights(),O.isArrayCamera){const he=O.cameras;if(B.length>0)for(let be=0,we=he.length;be<we;be++){const Te=he[be];sf($,B,A,Te)}Ue&&me.render(A);for(let be=0,we=he.length;be<we;be++){const Te=he[be];rf(_,A,Te,Te.viewport)}}else B.length>0&&sf($,B,A,O),Ue&&me.render(A),rf(_,A,O);T!==null&&(ne.updateMultisampleRenderTarget(T),ne.updateRenderTargetMipmap(T)),A.isScene===!0&&A.onAfterRender(g,A,O),Re.resetDefaultState(),C=-1,M=null,x.pop(),x.length>0?(d=x[x.length-1],J===!0&&Se.setGlobalState(g.clippingPlanes,d.state.camera)):d=null,p.pop(),p.length>0?_=p[p.length-1]:_=null};function il(A,O,q,$){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)d.pushLight(A),A.castShadow&&d.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Ge.intersectsSprite(A)){$&&Pe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ye);const be=j.update(A),we=A.material;we.visible&&_.push(A,be,we,q,Pe.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Ge.intersectsObject(A))){const be=j.update(A),we=A.material;if($&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Pe.copy(A.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Pe.copy(be.boundingSphere.center)),Pe.applyMatrix4(A.matrixWorld).applyMatrix4(ye)),Array.isArray(we)){const Te=be.groups;for(let Ie=0,Ne=Te.length;Ie<Ne;Ie++){const Ce=Te[Ie],Qe=we[Ce.materialIndex];Qe&&Qe.visible&&_.push(A,be,Qe,q,Pe.z,Ce)}}else we.visible&&_.push(A,be,we,q,Pe.z,null)}}const he=A.children;for(let be=0,we=he.length;be<we;be++)il(he[be],O,q,$)}function rf(A,O,q,$){const B=A.opaque,he=A.transmissive,be=A.transparent;d.setupLightsView(q),J===!0&&Se.setGlobalState(g.clippingPlanes,q),$&&X.viewport(E.copy($)),B.length>0&&To(B,O,q),he.length>0&&To(he,O,q),be.length>0&&To(be,O,q),X.buffers.depth.setTest(!0),X.buffers.depth.setMask(!0),X.buffers.color.setMask(!0),X.setPolygonOffset(!1)}function sf(A,O,q,$){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[$.id]===void 0&&(d.state.transmissionRenderTarget[$.id]=new Dr(1,1,{generateMipmaps:!0,type:I.has("EXT_color_buffer_half_float")||I.has("EXT_color_buffer_float")?xo:_i,minFilter:Sr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:rt.workingColorSpace}));const he=d.state.transmissionRenderTarget[$.id],be=$.viewport||E;he.setSize(be.z,be.w);const we=g.getRenderTarget();g.setRenderTarget(he),g.getClearColor(k),K=g.getClearAlpha(),K<1&&g.setClearColor(16777215,.5),Ue?me.render(q):g.clear();const Te=g.toneMapping;g.toneMapping=ki;const Ie=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),d.setupLightsView($),J===!0&&Se.setGlobalState(g.clippingPlanes,$),To(A,q,$),ne.updateMultisampleRenderTarget(he),ne.updateRenderTargetMipmap(he),I.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let Ce=0,Qe=O.length;Ce<Qe;Ce++){const pt=O[Ce],mt=pt.object,cn=pt.geometry,et=pt.material,Ae=pt.group;if(et.side===fi&&mt.layers.test($.layers)){const Dt=et.side;et.side=Qt,et.needsUpdate=!0,of(mt,q,$,cn,et,Ae),et.side=Dt,et.needsUpdate=!0,Ne=!0}}Ne===!0&&(ne.updateMultisampleRenderTarget(he),ne.updateRenderTargetMipmap(he))}g.setRenderTarget(we),g.setClearColor(k,K),Ie!==void 0&&($.viewport=Ie),g.toneMapping=Te}function To(A,O,q){const $=O.isScene===!0?O.overrideMaterial:null;for(let B=0,he=A.length;B<he;B++){const be=A[B],we=be.object,Te=be.geometry,Ie=$===null?be.material:$,Ne=be.group;we.layers.test(q.layers)&&of(we,O,q,Te,Ie,Ne)}}function of(A,O,q,$,B,he){A.onBeforeRender(g,O,q,$,B,he),A.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),B.transparent===!0&&B.side===fi&&B.forceSinglePass===!1?(B.side=Qt,B.needsUpdate=!0,g.renderBufferDirect(q,O,$,B,A,he),B.side=Xi,B.needsUpdate=!0,g.renderBufferDirect(q,O,$,B,A,he),B.side=fi):g.renderBufferDirect(q,O,$,B,A,he),A.onAfterRender(g,O,q,$,B,he)}function Ao(A,O,q){O.isScene!==!0&&(O=Oe);const $=Z.get(A),B=d.state.lights,he=d.state.shadowsArray,be=B.state.version,we=H.getParameters(A,B.state,he,O,q),Te=H.getProgramCacheKey(we);let Ie=$.programs;$.environment=A.isMeshStandardMaterial?O.environment:null,$.fog=O.fog,$.envMap=(A.isMeshStandardMaterial?y:R).get(A.envMap||$.environment),$.envMapRotation=$.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,Ie===void 0&&(A.addEventListener("dispose",De),Ie=new Map,$.programs=Ie);let Ne=Ie.get(Te);if(Ne!==void 0){if($.currentProgram===Ne&&$.lightsStateVersion===be)return lf(A,we),Ne}else we.uniforms=H.getUniforms(A),A.onBeforeCompile(we,g),Ne=H.acquireProgram(we,Te),Ie.set(Te,Ne),$.uniforms=we.uniforms;const Ce=$.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ce.clippingPlanes=Se.uniform),lf(A,we),$.needsLights=n_(A),$.lightsStateVersion=be,$.needsLights&&(Ce.ambientLightColor.value=B.state.ambient,Ce.lightProbe.value=B.state.probe,Ce.directionalLights.value=B.state.directional,Ce.directionalLightShadows.value=B.state.directionalShadow,Ce.spotLights.value=B.state.spot,Ce.spotLightShadows.value=B.state.spotShadow,Ce.rectAreaLights.value=B.state.rectArea,Ce.ltc_1.value=B.state.rectAreaLTC1,Ce.ltc_2.value=B.state.rectAreaLTC2,Ce.pointLights.value=B.state.point,Ce.pointLightShadows.value=B.state.pointShadow,Ce.hemisphereLights.value=B.state.hemi,Ce.directionalShadowMap.value=B.state.directionalShadowMap,Ce.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ce.spotShadowMap.value=B.state.spotShadowMap,Ce.spotLightMatrix.value=B.state.spotLightMatrix,Ce.spotLightMap.value=B.state.spotLightMap,Ce.pointShadowMap.value=B.state.pointShadowMap,Ce.pointShadowMatrix.value=B.state.pointShadowMatrix),$.currentProgram=Ne,$.uniformsList=null,Ne}function af(A){if(A.uniformsList===null){const O=A.currentProgram.getUniforms();A.uniformsList=ma.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function lf(A,O){const q=Z.get(A);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function e_(A,O,q,$,B){O.isScene!==!0&&(O=Oe),ne.resetTextureUnits();const he=O.fog,be=$.isMeshStandardMaterial?O.environment:null,we=T===null?g.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Ji,Te=($.isMeshStandardMaterial?y:R).get($.envMap||be),Ie=$.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Ne=!!q.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ce=!!q.morphAttributes.position,Qe=!!q.morphAttributes.normal,pt=!!q.morphAttributes.color;let mt=ki;$.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(mt=g.toneMapping);const cn=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,et=cn!==void 0?cn.length:0,Ae=Z.get($),Dt=d.state.lights;if(J===!0&&(ae===!0||A!==M)){const Mn=A===M&&$.id===C;Se.setState($,A,Mn)}let tt=!1;$.version===Ae.__version?(Ae.needsLights&&Ae.lightsStateVersion!==Dt.state.version||Ae.outputColorSpace!==we||B.isBatchedMesh&&Ae.batching===!1||!B.isBatchedMesh&&Ae.batching===!0||B.isBatchedMesh&&Ae.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ae.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ae.instancing===!1||!B.isInstancedMesh&&Ae.instancing===!0||B.isSkinnedMesh&&Ae.skinning===!1||!B.isSkinnedMesh&&Ae.skinning===!0||B.isInstancedMesh&&Ae.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ae.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ae.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ae.instancingMorph===!1&&B.morphTexture!==null||Ae.envMap!==Te||$.fog===!0&&Ae.fog!==he||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==Se.numPlanes||Ae.numIntersection!==Se.numIntersection)||Ae.vertexAlphas!==Ie||Ae.vertexTangents!==Ne||Ae.morphTargets!==Ce||Ae.morphNormals!==Qe||Ae.morphColors!==pt||Ae.toneMapping!==mt||Ae.morphTargetsCount!==et)&&(tt=!0):(tt=!0,Ae.__version=$.version);let Dn=Ae.currentProgram;tt===!0&&(Dn=Ao($,O,B));let kr=!1,un=!1,rl=!1;const xt=Dn.getUniforms(),Si=Ae.uniforms;if(X.useProgram(Dn.program)&&(kr=!0,un=!0,rl=!0),$.id!==C&&(C=$.id,un=!0),kr||M!==A){xt.setValue(U,"projectionMatrix",A.projectionMatrix),xt.setValue(U,"viewMatrix",A.matrixWorldInverse);const Mn=xt.map.cameraPosition;Mn!==void 0&&Mn.setValue(U,xe.setFromMatrixPosition(A.matrixWorld)),G.logarithmicDepthBuffer&&xt.setValue(U,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&xt.setValue(U,"isOrthographic",A.isOrthographicCamera===!0),M!==A&&(M=A,un=!0,rl=!0)}if(B.isSkinnedMesh){xt.setOptional(U,B,"bindMatrix"),xt.setOptional(U,B,"bindMatrixInverse");const Mn=B.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),xt.setValue(U,"boneTexture",Mn.boneTexture,ne))}B.isBatchedMesh&&(xt.setOptional(U,B,"batchingTexture"),xt.setValue(U,"batchingTexture",B._matricesTexture,ne),xt.setOptional(U,B,"batchingIdTexture"),xt.setValue(U,"batchingIdTexture",B._indirectTexture,ne),xt.setOptional(U,B,"batchingColorTexture"),B._colorsTexture!==null&&xt.setValue(U,"batchingColorTexture",B._colorsTexture,ne));const sl=q.morphAttributes;if((sl.position!==void 0||sl.normal!==void 0||sl.color!==void 0)&&ke.update(B,q,Dn),(un||Ae.receiveShadow!==B.receiveShadow)&&(Ae.receiveShadow=B.receiveShadow,xt.setValue(U,"receiveShadow",B.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Si.envMap.value=Te,Si.flipEnvMap.value=Te.isCubeTexture&&Te.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&O.environment!==null&&(Si.envMapIntensity.value=O.environmentIntensity),un&&(xt.setValue(U,"toneMappingExposure",g.toneMappingExposure),Ae.needsLights&&t_(Si,rl),he&&$.fog===!0&&le.refreshFogUniforms(Si,he),le.refreshMaterialUniforms(Si,$,Q,V,d.state.transmissionRenderTarget[A.id]),ma.upload(U,af(Ae),Si,ne)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(ma.upload(U,af(Ae),Si,ne),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&xt.setValue(U,"center",B.center),xt.setValue(U,"modelViewMatrix",B.modelViewMatrix),xt.setValue(U,"normalMatrix",B.normalMatrix),xt.setValue(U,"modelMatrix",B.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const Mn=$.uniformsGroups;for(let ol=0,i_=Mn.length;ol<i_;ol++){const cf=Mn[ol];Xe.update(cf,Dn),Xe.bind(cf,Dn)}}return Dn}function t_(A,O){A.ambientLightColor.needsUpdate=O,A.lightProbe.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function n_(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(A,O,q){Z.get(A.texture).__webglTexture=O,Z.get(A.depthTexture).__webglTexture=q;const $=Z.get(A);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=q===void 0,$.__autoAllocateDepthBuffer||I.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,O){const q=Z.get(A);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(A,O=0,q=0){T=A,w=O,b=q;let $=!0,B=null,he=!1,be=!1;if(A){const Te=Z.get(A);Te.__useDefaultFramebuffer!==void 0?(X.bindFramebuffer(U.FRAMEBUFFER,null),$=!1):Te.__webglFramebuffer===void 0?ne.setupRenderTarget(A):Te.__hasExternalTextures&&ne.rebindTextures(A,Z.get(A.texture).__webglTexture,Z.get(A.depthTexture).__webglTexture);const Ie=A.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(be=!0);const Ne=Z.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ne[O])?B=Ne[O][q]:B=Ne[O],he=!0):A.samples>0&&ne.useMultisampledRTT(A)===!1?B=Z.get(A).__webglMultisampledFramebuffer:Array.isArray(Ne)?B=Ne[q]:B=Ne,E.copy(A.viewport),D.copy(A.scissor),W=A.scissorTest}else E.copy(pe).multiplyScalar(Q).floor(),D.copy(ge).multiplyScalar(Q).floor(),W=Ee;if(X.bindFramebuffer(U.FRAMEBUFFER,B)&&$&&X.drawBuffers(A,B),X.viewport(E),X.scissor(D),X.setScissorTest(W),he){const Te=Z.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+O,Te.__webglTexture,q)}else if(be){const Te=Z.get(A.texture),Ie=O||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Te.__webglTexture,q||0,Ie)}C=-1},this.readRenderTargetPixels=function(A,O,q,$,B,he,be){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Z.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&be!==void 0&&(we=we[be]),we){X.bindFramebuffer(U.FRAMEBUFFER,we);try{const Te=A.texture,Ie=Te.format,Ne=Te.type;if(!G.textureFormatReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!G.textureTypeReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-$&&q>=0&&q<=A.height-B&&U.readPixels(O,q,$,B,Fe.convert(Ie),Fe.convert(Ne),he)}finally{const Te=T!==null?Z.get(T).__webglFramebuffer:null;X.bindFramebuffer(U.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(A,O,q,$,B,he,be){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Z.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&be!==void 0&&(we=we[be]),we){X.bindFramebuffer(U.FRAMEBUFFER,we);try{const Te=A.texture,Ie=Te.format,Ne=Te.type;if(!G.textureFormatReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!G.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=A.width-$&&q>=0&&q<=A.height-B){const Ce=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ce),U.bufferData(U.PIXEL_PACK_BUFFER,he.byteLength,U.STREAM_READ),U.readPixels(O,q,$,B,Fe.convert(Ie),Fe.convert(Ne),0),U.flush();const Qe=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);await P0(U,Qe,4);try{U.bindBuffer(U.PIXEL_PACK_BUFFER,Ce),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,he)}finally{U.deleteBuffer(Ce),U.deleteSync(Qe)}return he}}finally{const Te=T!==null?Z.get(T).__webglFramebuffer:null;X.bindFramebuffer(U.FRAMEBUFFER,Te)}}},this.copyFramebufferToTexture=function(A,O=null,q=0){A.isTexture!==!0&&(console.warn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,A=arguments[1]);const $=Math.pow(2,-q),B=Math.floor(A.image.width*$),he=Math.floor(A.image.height*$),be=O!==null?O.x:0,we=O!==null?O.y:0;ne.setTexture2D(A,0),U.copyTexSubImage2D(U.TEXTURE_2D,q,0,0,be,we,B,he),X.unbindTexture()},this.copyTextureToTexture=function(A,O,q=null,$=null,B=0){A.isTexture!==!0&&(console.warn("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,A=arguments[1],O=arguments[2],B=arguments[3]||0,q=null);let he,be,we,Te,Ie,Ne;q!==null?(he=q.max.x-q.min.x,be=q.max.y-q.min.y,we=q.min.x,Te=q.min.y):(he=A.image.width,be=A.image.height,we=0,Te=0),$!==null?(Ie=$.x,Ne=$.y):(Ie=0,Ne=0);const Ce=Fe.convert(O.format),Qe=Fe.convert(O.type);ne.setTexture2D(O,0),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,O.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,O.unpackAlignment);const pt=U.getParameter(U.UNPACK_ROW_LENGTH),mt=U.getParameter(U.UNPACK_IMAGE_HEIGHT),cn=U.getParameter(U.UNPACK_SKIP_PIXELS),et=U.getParameter(U.UNPACK_SKIP_ROWS),Ae=U.getParameter(U.UNPACK_SKIP_IMAGES),Dt=A.isCompressedTexture?A.mipmaps[B]:A.image;U.pixelStorei(U.UNPACK_ROW_LENGTH,Dt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Dt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,we),U.pixelStorei(U.UNPACK_SKIP_ROWS,Te),A.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,B,Ie,Ne,he,be,Ce,Qe,Dt.data):A.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,B,Ie,Ne,Dt.width,Dt.height,Ce,Dt.data):U.texSubImage2D(U.TEXTURE_2D,B,Ie,Ne,he,be,Ce,Qe,Dt),U.pixelStorei(U.UNPACK_ROW_LENGTH,pt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,mt),U.pixelStorei(U.UNPACK_SKIP_PIXELS,cn),U.pixelStorei(U.UNPACK_SKIP_ROWS,et),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ae),B===0&&O.generateMipmaps&&U.generateMipmap(U.TEXTURE_2D),X.unbindTexture()},this.copyTextureToTexture3D=function(A,O,q=null,$=null,B=0){A.isTexture!==!0&&(console.warn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,$=arguments[1]||null,A=arguments[2],O=arguments[3],B=arguments[4]||0);let he,be,we,Te,Ie,Ne,Ce,Qe,pt;const mt=A.isCompressedTexture?A.mipmaps[B]:A.image;q!==null?(he=q.max.x-q.min.x,be=q.max.y-q.min.y,we=q.max.z-q.min.z,Te=q.min.x,Ie=q.min.y,Ne=q.min.z):(he=mt.width,be=mt.height,we=mt.depth,Te=0,Ie=0,Ne=0),$!==null?(Ce=$.x,Qe=$.y,pt=$.z):(Ce=0,Qe=0,pt=0);const cn=Fe.convert(O.format),et=Fe.convert(O.type);let Ae;if(O.isData3DTexture)ne.setTexture3D(O,0),Ae=U.TEXTURE_3D;else if(O.isDataArrayTexture||O.isCompressedArrayTexture)ne.setTexture2DArray(O,0),Ae=U.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,O.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,O.unpackAlignment);const Dt=U.getParameter(U.UNPACK_ROW_LENGTH),tt=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Dn=U.getParameter(U.UNPACK_SKIP_PIXELS),kr=U.getParameter(U.UNPACK_SKIP_ROWS),un=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,mt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,mt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Te),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ie),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ne),A.isDataTexture||A.isData3DTexture?U.texSubImage3D(Ae,B,Ce,Qe,pt,he,be,we,cn,et,mt.data):O.isCompressedArrayTexture?U.compressedTexSubImage3D(Ae,B,Ce,Qe,pt,he,be,we,cn,mt.data):U.texSubImage3D(Ae,B,Ce,Qe,pt,he,be,we,cn,et,mt),U.pixelStorei(U.UNPACK_ROW_LENGTH,Dt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,tt),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Dn),U.pixelStorei(U.UNPACK_SKIP_ROWS,kr),U.pixelStorei(U.UNPACK_SKIP_IMAGES,un),B===0&&O.generateMipmaps&&U.generateMipmap(Ae),X.unbindTexture()},this.initRenderTarget=function(A){Z.get(A).__webglFramebuffer===void 0&&ne.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ne.setTextureCube(A,0):A.isData3DTexture?ne.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ne.setTexture2DArray(A,0):ne.setTexture2D(A,0),X.unbindTexture()},this.resetState=function(){w=0,b=0,T=null,X.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===Uu?"display-p3":"srgb",t.unpackColorSpace=rt.workingColorSpace===$a?"display-p3":"srgb"}}class Ja extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Ct{constructor(e){this.value=e}clone(){return new Ct(this.value.clone===void 0?this.value:this.value.clone())}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Au}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Au);var zb=`varying vec2 vUv;

void main()
{
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    vUv = uv;
}`,Hb=`varying vec2 vUv;

uniform float uTime;
uniform float uAspect;
uniform float uProgress;
uniform float uIsMobile;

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
        

        float offset = -1. * rand(vec2(i * 7)) * .1;

        
        float s1 = smoothstep(starTime - starTransition, starTime + offset, uProgress);
        float s2 = smoothstep(starTime + starTransition, starTime + offset, uProgress);

        
        vec2 ctr = vec2(1.5 - rand(vec2(i * 30)), rand(vec2(i + 12)));

        float xOffset = uIsMobile > .5 ? .01 : .75;
        float xScl = uIsMobile > .5 ? .3 : .5;
        ctr.x = ctr.x * xScl + xOffset;
        ctr.y = ctr.y * .5 + 0.25;

        
        ctr = mix(vec2(.5 * uAspect, .5), ctr, s1);

        float e1 = distance(uv,ctr);
        
        e1 = step(e1, .15);

        float r = 0.0005 + 0.0015 * rand(vec2(i + 3));
        r += .0003 * sin(uTime * 2. + float(i) * 3.);

        vec3 c1 = hsv2rgb(vec3(.6 + .25 * rand(vec2(i)), 1., r / distance(uv, ctr)));

        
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
    
    distort = snoise(vec3(20. * vec2(uv.x - .5 * uAspect, uv.y - .5), 1.)) * .2;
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
        float w = .6 + rand(vec2(i)) * .4;
        float xx = rand(vec2(i + 2)) * 2.;
        float y = .1 + rand(vec2(i + 1)) * .1;

        y += mix(0., .2, pow(ms1, .5));
        y -= mix(.2, 0., pow(ms2, .5));

        vec3 bg = vec3(.3, .8, .6);
        bg.b += rand(vec2(i + 20)) * .6 * cos(uTime * .3 + float(i));

        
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

    
    
    float size = snoise(vec3(uv, 1. + (ts1 + ts2) * .3));
    vec3 treeBg = vec3(.7, .3, .3);
    float treeBg2 = snoise(vec3(floor(uv * size * (8. + 4. * cos((ts1 + ts2) * .3))), 1.)) * .5;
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

    cityY = snoise(vec3(floor(uv.x * 100. + 50. * cos(pp * .1)) * (.02 + .01 * cos(pp * .2)), 2., 3. + .2 * cos(pp))* 3.);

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

    float rockyNoise = snoise(vec3(uv * 15., .5));
    rockyNoise = step(rockyNoise, .6);
    vec3 rock = mix(seaweed, slate2, rockyNoise);

    float edgeNoise = snoise(vec3(uv.y * 70., 1., 2.));
    edgeNoise += snoise(vec3(uv.y * 2., 3., 4. + uProgress * 2.)) * 7.;

    
    float rockEdge = uIsMobile > .5 ? .4 : 1.;
    edgeNoise = step(edgeNoise * .005, uv.x - rockEdge);
    vec3 bg = mix(seaweed, vec3(1.) - vec3(.8,.8,.9), edgeNoise);

    float bgNoise = snoise(vec3(uv * 4., 1.));
    bgNoise += snoise(vec3(uv * 10., 2. + uProgress * 3.)) * (tps1);
    bgNoise = pow(bgNoise, 3.);
    bgNoise = abs(bgNoise);
    bgNoise = smoothstep(.25, .26, bgNoise);
    
    tide = mix(rock, cerulean * 1.1, bgNoise);

    vec3 edge = vec3(1.) - vec3(.8, .8, .9);
    float waterNoise = snoise(vec3(uv * 4., 1. + uProgress * 5.));
    waterNoise += snoise(vec3(uv * 60., 3. + uProgress * 2.));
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

    vec3 deep = vec3(.05, .05, .3);

    vec3 mid = vec3(.1, .15, .35);

    
    
    

    float waterCut = .5 + sin(uv.x * .9) * (.2 + uProgress * .1);
    waterCut = step(waterCut, .4 + ds2 - uv.y);

    vec3 dive = vec3(uv, .5);
    dive = deep;

    

    for (int i=0; i < 14; i++){
        float freq = rand(vec2(float(i) / 2.)) * pow(uProgress, 1.1) * ds1;
        float wc = .5 + sin(uv.x * freq * float(i)) * (rand(vec2(i)) + uProgress * 1.2 * (rand(vec2(i + 1))));
        wc = step(wc, .1 * float(i) / 14. + (uProgress - .6) * 4. - uv.y);

        float brightness = .2 + .6 * float(i) / 6.;
        dive = mix(dive, mid * brightness, wc);
    }

    
    for (int i=0; i < 20; i++){
        float offset = -1. * rand(vec2(i * 7)) * .1;
        vec2 ctr = vec2(1.5 - rand(vec2(i * 30)), rand(vec2(i + 12)));

        
        

        
        ctr = mix(vec2(.38 * uAspect, .5), ctr, pow(ds2 * 3., 2.));

        float e1 = distance(uv,ctr);
        e1 = step(e1, .05 + rand(vec2(i)) * 1.);
        float r = 0.0005 + 0.0015 * rand(vec2(i + 3));
        vec3 c1 = hsv2rgb(vec3(.1 + .1 * rand(vec2(i)), 1., r / distance(uv, ctr)));
        c += c1 * e1 * ds2 * (.3 + ds1) * (1.1 - ds2);
    }

    c += dive * ds1 * ds2;

    }

   

    
    gl_FragColor = vec4(c, 1.);

}`;function Eo(i){for(;i.children.length>0;)Eo(i.children[0]),i.remove(i.children[0]);i.geometry&&i.geometry.dispose(),i.material&&(Object.keys(i.material).forEach(e=>{i.material[e]&&i.material[e]!==null&&typeof i.material[e].dispose=="function"&&i.material[e].dispose()}),i.material.dispose())}const Vb=Ln({__name:"Background",props:{progress:{}},setup(i){let e=null;const t=It(null);let n;const r=i,s=new Ye("rgb(10, 10, 10)");let o=null;function a(u){if(t.value!=null){u||(n=document.createElement("canvas"),t.value?.appendChild(n)),n.width=window.innerWidth*window.devicePixelRatio,n.height=window.innerHeight*window.devicePixelRatio,n.style.width=`${window.innerWidth}px`,n.style.height=`${window.innerHeight}px`,e=new Ja;let f=window.innerWidth/window.innerHeight;e.background=s;const h=window.innerWidth<500?1.8:2.4,m=new Qi(h*f,h,1,1),v=new Cn({vertexShader:zb,fragmentShader:Hb,uniforms:{uTime:new Ct(0),uAspect:new Ct(f),uProgress:new Ct(r.progress),uIsMobile:new Ct(window.innerWidth<500?1:0)},transparent:!1}),_=new gn(m,v);_.rotation.x=-Math.PI/2,e.add(_);const d={width:window.innerWidth,height:window.innerHeight},p=new jt(75,d.width/d.height,.1,100);p.position.set(0,1,0),p.lookAt(0,0,0),e.add(p);const x=new Za({canvas:n});x.setSize(d.width,d.height),x.setPixelRatio(Math.min(window.devicePixelRatio,2));const g=()=>{v.uniforms.uProgress.value=r.progress,x.render(e,p),o=window.requestAnimationFrame(g)};g()}}const l=Cs(()=>({position:"absolute",right:0,top:0,width:"100%",height:"100%",zIndex:1,overflowX:"hidden"}));function c(){a(!0),console.log("call updateBG")}return Zi(()=>{a(),window.addEventListener("resize",c)}),go(()=>{window.removeEventListener("resize",c),o&&window.cancelAnimationFrame(o),Eo(e)}),(u,f)=>(je(),Ke("div",{ref_key:"bg",ref:t,style:Nr(l.value)},[Ga(u.$slots,"default")],4))}});function ci(i){if(i===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return i}function qp(i,e){i.prototype=Object.create(e.prototype),i.prototype.constructor=i,i.__proto__=e}/*!
 * GSAP 3.12.5
 * https://gsap.com
 *
 * @license Copyright 2008-2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for
 * Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
*/var yn={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Es={duration:.5,overwrite:!1,delay:0},Ou,zt,ct,An=1e8,at=1/An,jc=Math.PI*2,Gb=jc/4,Wb=0,$p=Math.sqrt,Xb=Math.cos,jb=Math.sin,Pt=function(e){return typeof e=="string"},_t=function(e){return typeof e=="function"},vi=function(e){return typeof e=="number"},Bu=function(e){return typeof e>"u"},ei=function(e){return typeof e=="object"},tn=function(e){return e!==!1},ku=function(){return typeof window<"u"},ia=function(e){return _t(e)||Pt(e)},Yp=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Ht=Array.isArray,qc=/(?:-?\.?\d|\.)+/gi,Kp=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,os=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Xl=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Zp=/[+-]=-?[.\d]+/,Jp=/[^,'"\[\]\s]+/gi,qb=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,ft,Wn,$c,zu,Sn={},Ra={},Qp,em=function(e){return(Ra=Ir(e,Sn))&&ln},Hu=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},oo=function(e,t){return!t&&console.warn(e)},tm=function(e,t){return e&&(Sn[e]=t)&&Ra&&(Ra[e]=t)||Sn},ao=function(){return 0},$b={suppressEvents:!0,isStart:!0,kill:!1},_a={suppressEvents:!0,kill:!1},Yb={suppressEvents:!0},Vu={},zi=[],Yc={},nm,pn={},jl={},kh=30,ga=[],Gu="",Wu=function(e){var t=e[0],n,r;if(ei(t)||_t(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(r=ga.length;r--&&!ga[r].targetTest(t););n=ga[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new Tm(e[r],n)))||e.splice(r,1);return e},Tr=function(e){return e._gsap||Wu(Rn(e))[0]._gsap},im=function(e,t,n){return(n=e[t])&&_t(n)?e[t]():Bu(n)&&e.getAttribute&&e.getAttribute(t)||n},nn=function(e,t){return(e=e.split(",")).forEach(t)||e},gt=function(e){return Math.round(e*1e5)/1e5||0},At=function(e){return Math.round(e*1e7)/1e7||0},ps=function(e,t){var n=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+r:n==="-"?e-r:n==="*"?e*r:e/r},Kb=function(e,t){for(var n=t.length,r=0;e.indexOf(t[r])<0&&++r<n;);return r<n},Ca=function(){var e=zi.length,t=zi.slice(0),n,r;for(Yc={},zi.length=0,n=0;n<e;n++)r=t[n],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},rm=function(e,t,n,r){zi.length&&!zt&&Ca(),e.render(t,n,zt&&t<0&&(e._initted||e._startAt)),zi.length&&!zt&&Ca()},sm=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(Jp).length<2?t:Pt(e)?e.trim():e},om=function(e){return e},Pn=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},Zb=function(e){return function(t,n){for(var r in n)r in t||r==="duration"&&e||r==="ease"||(t[r]=n[r])}},Ir=function(e,t){for(var n in t)e[n]=t[n];return e},zh=function i(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=ei(t[n])?i(e[n]||(e[n]={}),t[n]):t[n]);return e},Pa=function(e,t){var n={},r;for(r in e)r in t||(n[r]=e[r]);return n},Zs=function(e){var t=e.parent||ft,n=e.keyframes?Zb(Ht(e.keyframes)):Pn;if(tn(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},Jb=function(e,t){for(var n=e.length,r=n===t.length;r&&n--&&e[n]===t[n];);return n<0},am=function(e,t,n,r,s){var o=e[r],a;if(s)for(a=t[s];o&&o[s]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[r]=t,t._prev=o,t.parent=t._dp=e,t},Qa=function(e,t,n,r){n===void 0&&(n="_first"),r===void 0&&(r="_last");var s=t._prev,o=t._next;s?s._next=o:e[n]===t&&(e[n]=o),o?o._prev=s:e[r]===t&&(e[r]=s),t._next=t._prev=t.parent=null},ji=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Ar=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},Qb=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Kc=function(e,t,n,r){return e._startAt&&(zt?e._startAt.revert(_a):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},eE=function i(e){return!e||e._ts&&i(e.parent)},Hh=function(e){return e._repeat?ws(e._tTime,e=e.duration()+e._rDelay)*e:0},ws=function(e,t){var n=Math.floor(e/=t);return e&&n===e?n-1:n},La=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},el=function(e){return e._end=At(e._start+(e._tDur/Math.abs(e._ts||e._rts||at)||0))},tl=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=At(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),el(e),n._dirty||Ar(n,e)),e},lm=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=La(e.rawTime(),t),(!t._dur||wo(0,t.totalDuration(),n)-t._tTime>at)&&t.render(n,!0)),Ar(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-at}},Yn=function(e,t,n,r){return t.parent&&ji(t),t._start=At((vi(n)?n:n||e!==ft?En(e,n,t):e._time)+t._delay),t._end=At(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),am(e,t,"_first","_last",e._sort?"_start":0),Zc(t)||(e._recent=t),r||lm(e,t),e._ts<0&&tl(e,e._tTime),e},cm=function(e,t){return(Sn.ScrollTrigger||Hu("scrollTrigger",t))&&Sn.ScrollTrigger.create(t,e)},um=function(e,t,n,r,s){if(ju(e,t,s),!e._initted)return 1;if(!n&&e._pt&&!zt&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&nm!==mn.frame)return zi.push(e),e._lazy=[s,r],1},tE=function i(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||i(t))},Zc=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},nE=function(e,t,n,r){var s=e.ratio,o=t<0||!t&&(!e._start&&tE(e)&&!(!e._initted&&Zc(e))||(e._ts<0||e._dp._ts<0)&&!Zc(e))?0:1,a=e._rDelay,l=0,c,u,f;if(a&&e._repeat&&(l=wo(0,e._tDur,t),u=ws(l,a),e._yoyo&&u&1&&(o=1-o),u!==ws(e._tTime,a)&&(s=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==s||zt||r||e._zTime===at||!t&&e._zTime){if(!e._initted&&um(e,t,r,n,l))return;for(f=e._zTime,e._zTime=t||(n?at:0),n||(n=t&&!f),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,c=e._pt;c;)c.r(o,c.d),c=c._next;t<0&&Kc(e,t,n,!0),e._onUpdate&&!n&&vn(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&vn(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&ji(e,1),!n&&!zt&&(vn(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},iE=function(e,t,n){var r;if(n>t)for(r=e._first;r&&r._start<=n;){if(r.data==="isPause"&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=n;){if(r.data==="isPause"&&r._start<t)return r;r=r._prev}},Ts=function(e,t,n,r){var s=e._repeat,o=At(t)||0,a=e._tTime/e._tDur;return a&&!r&&(e._time*=o/e._dur),e._dur=o,e._tDur=s?s<0?1e10:At(o*(s+1)+e._rDelay*s):o,a>0&&!r&&tl(e,e._tTime=e._tDur*a),e.parent&&el(e),n||Ar(e.parent,e),e},Vh=function(e){return e instanceof qt?Ar(e):Ts(e,e._dur)},rE={_start:0,endTime:ao,totalDuration:ao},En=function i(e,t,n){var r=e.labels,s=e._recent||rE,o=e.duration()>=An?s.endTime(!1):e._dur,a,l,c;return Pt(t)&&(isNaN(t)||t in r)?(l=t.charAt(0),c=t.substr(-1)==="%",a=t.indexOf("="),l==="<"||l===">"?(a>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(a<0?s:n).totalDuration()/100:1)):a<0?(t in r||(r[t]=o),r[t]):(l=parseFloat(t.charAt(a-1)+t.substr(a+1)),c&&n&&(l=l/100*(Ht(n)?n[0]:n).totalDuration()),a>1?i(e,t.substr(0,a-1),n)+l:o+l)):t==null?o:+t},Js=function(e,t,n){var r=vi(t[1]),s=(r?2:1)+(e<2?0:1),o=t[s],a,l;if(r&&(o.duration=t[1]),o.parent=n,e){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=tn(l.vars.inherit)&&l.parent;o.immediateRender=tn(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[s-1]}return new St(t[0],o,t[s+1])},er=function(e,t){return e||e===0?t(e):t},wo=function(e,t,n){return n<e?e:n>t?t:n},Bt=function(e,t){return!Pt(e)||!(t=qb.exec(e))?"":t[1]},sE=function(e,t,n){return er(n,function(r){return wo(e,t,r)})},Jc=[].slice,fm=function(e,t){return e&&ei(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&ei(e[0]))&&!e.nodeType&&e!==Wn},oE=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(r){var s;return Pt(r)&&!t||fm(r,1)?(s=n).push.apply(s,Rn(r)):n.push(r)})||n},Rn=function(e,t,n){return ct&&!t&&ct.selector?ct.selector(e):Pt(e)&&!n&&($c||!As())?Jc.call((t||zu).querySelectorAll(e),0):Ht(e)?oE(e,n):fm(e)?Jc.call(e,0):e?[e]:[]},Qc=function(e){return e=Rn(e)[0]||oo("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return Rn(t,n.querySelectorAll?n:n===e?oo("Invalid scope")||zu.createElement("div"):e)}},hm=function(e){return e.sort(function(){return .5-Math.random()})},dm=function(e){if(_t(e))return e;var t=ei(e)?e:{each:e},n=Rr(t.ease),r=t.from||0,s=parseFloat(t.base)||0,o={},a=r>0&&r<1,l=isNaN(r)||a,c=t.axis,u=r,f=r;return Pt(r)?u=f={center:.5,edges:.5,end:1}[r]||0:!a&&l&&(u=r[0],f=r[1]),function(h,m,v){var _=(v||t).length,d=o[_],p,x,g,S,w,b,T,C,M;if(!d){if(M=t.grid==="auto"?0:(t.grid||[1,An])[1],!M){for(T=-An;T<(T=v[M++].getBoundingClientRect().left)&&M<_;);M<_&&M--}for(d=o[_]=[],p=l?Math.min(M,_)*u-.5:r%M,x=M===An?0:l?_*f/M-.5:r/M|0,T=0,C=An,b=0;b<_;b++)g=b%M-p,S=x-(b/M|0),d[b]=w=c?Math.abs(c==="y"?S:g):$p(g*g+S*S),w>T&&(T=w),w<C&&(C=w);r==="random"&&hm(d),d.max=T-C,d.min=C,d.v=_=(parseFloat(t.amount)||parseFloat(t.each)*(M>_?_-1:c?c==="y"?_/M:M:Math.max(M,_/M))||0)*(r==="edges"?-1:1),d.b=_<0?s-_:s,d.u=Bt(t.amount||t.each)||0,n=n&&_<0?bm(n):n}return _=(d[h]-d.min)/d.max||0,At(d.b+(n?n(_):_)*d.v)+d.u}},eu=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var r=At(Math.round(parseFloat(n)/e)*e*t);return(r-r%1)/t+(vi(n)?0:Bt(n))}},pm=function(e,t){var n=Ht(e),r,s;return!n&&ei(e)&&(r=n=e.radius||An,e.values?(e=Rn(e.values),(s=!vi(e[0]))&&(r*=r)):e=eu(e.increment)),er(t,n?_t(e)?function(o){return s=e(o),Math.abs(s-o)<=r?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=An,u=0,f=e.length,h,m;f--;)s?(h=e[f].x-a,m=e[f].y-l,h=h*h+m*m):h=Math.abs(e[f]-a),h<c&&(c=h,u=f);return u=!r||c<=r?e[u]:o,s||u===o||vi(o)?u:u+Bt(o)}:eu(e))},mm=function(e,t,n,r){return er(Ht(e)?!t:n===!0?!!(n=0):!r,function(){return Ht(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(r=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*r)/r})},aE=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(r){return t.reduce(function(s,o){return o(s)},r)}},lE=function(e,t){return function(n){return e(parseFloat(n))+(t||Bt(n))}},cE=function(e,t,n){return gm(e,t,0,1,n)},_m=function(e,t,n){return er(n,function(r){return e[~~t(r)]})},uE=function i(e,t,n){var r=t-e;return Ht(e)?_m(e,i(0,e.length),t):er(n,function(s){return(r+(s-e)%r)%r+e})},fE=function i(e,t,n){var r=t-e,s=r*2;return Ht(e)?_m(e,i(0,e.length-1),t):er(n,function(o){return o=(s+(o-e)%s)%s||0,e+(o>r?s-o:o)})},lo=function(e){for(var t=0,n="",r,s,o,a;~(r=e.indexOf("random(",t));)o=e.indexOf(")",r),a=e.charAt(r+7)==="[",s=e.substr(r+7,o-r-7).match(a?Jp:qc),n+=e.substr(t,r-t)+mm(a?s:+s[0],a?0:+s[1],+s[2]||1e-5),t=o+1;return n+e.substr(t,e.length-t)},gm=function(e,t,n,r,s){var o=t-e,a=r-n;return er(s,function(l){return n+((l-e)/o*a||0)})},hE=function i(e,t,n,r){var s=isNaN(e+t)?0:function(m){return(1-m)*e+m*t};if(!s){var o=Pt(e),a={},l,c,u,f,h;if(n===!0&&(r=1)&&(n=null),o)e={p:e},t={p:t};else if(Ht(e)&&!Ht(t)){for(u=[],f=e.length,h=f-2,c=1;c<f;c++)u.push(i(e[c-1],e[c]));f--,s=function(v){v*=f;var _=Math.min(h,~~v);return u[_](v-_)},n=t}else r||(e=Ir(Ht(e)?[]:{},e));if(!u){for(l in t)Xu.call(a,e,l,"get",t[l]);s=function(v){return Yu(v,a)||(o?e.p:e)}}}return er(n,s)},Gh=function(e,t,n){var r=e.labels,s=An,o,a,l;for(o in r)a=r[o]-t,a<0==!!n&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},vn=function(e,t,n){var r=e.vars,s=r[t],o=ct,a=e._ctx,l,c,u;if(s)return l=r[t+"Params"],c=r.callbackScope||e,n&&zi.length&&Ca(),a&&(ct=a),u=l?s.apply(c,l):s.call(c),ct=o,u},Gs=function(e){return ji(e),e.scrollTrigger&&e.scrollTrigger.kill(!!zt),e.progress()<1&&vn(e,"onInterrupt"),e},as,vm=[],xm=function(e){if(e)if(e=!e.name&&e.default||e,ku()||e.headless){var t=e.name,n=_t(e),r=t&&!n&&e.init?function(){this._props=[]}:e,s={init:ao,render:Yu,add:Xu,kill:RE,modifier:AE,rawVars:0},o={targetTest:0,get:0,getSetter:$u,aliases:{},register:0};if(As(),e!==r){if(pn[t])return;Pn(r,Pn(Pa(e,s),o)),Ir(r.prototype,Ir(s,Pa(e,o))),pn[r.prop=t]=r,e.targetTest&&(ga.push(r),Vu[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}tm(t,r),e.register&&e.register(ln,r,rn)}else vm.push(e)},st=255,Ws={aqua:[0,st,st],lime:[0,st,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,st],navy:[0,0,128],white:[st,st,st],olive:[128,128,0],yellow:[st,st,0],orange:[st,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[st,0,0],pink:[st,192,203],cyan:[0,st,st],transparent:[st,st,st,0]},ql=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*st+.5|0},ym=function(e,t,n){var r=e?vi(e)?[e>>16,e>>8&st,e&st]:0:Ws.black,s,o,a,l,c,u,f,h,m,v;if(!r){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),Ws[e])r=Ws[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+s+s+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&st,r&st,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&st,e&st]}else if(e.substr(0,3)==="hsl"){if(r=v=e.match(qc),!t)l=+r[0]%360/360,c=+r[1]/100,u=+r[2]/100,o=u<=.5?u*(c+1):u+c-u*c,s=u*2-o,r.length>3&&(r[3]*=1),r[0]=ql(l+1/3,s,o),r[1]=ql(l,s,o),r[2]=ql(l-1/3,s,o);else if(~e.indexOf("="))return r=e.match(Kp),n&&r.length<4&&(r[3]=1),r}else r=e.match(qc)||Ws.transparent;r=r.map(Number)}return t&&!v&&(s=r[0]/st,o=r[1]/st,a=r[2]/st,f=Math.max(s,o,a),h=Math.min(s,o,a),u=(f+h)/2,f===h?l=c=0:(m=f-h,c=u>.5?m/(2-f-h):m/(f+h),l=f===s?(o-a)/m+(o<a?6:0):f===o?(a-s)/m+2:(s-o)/m+4,l*=60),r[0]=~~(l+.5),r[1]=~~(c*100+.5),r[2]=~~(u*100+.5)),n&&r.length<4&&(r[3]=1),r},Sm=function(e){var t=[],n=[],r=-1;return e.split(Hi).forEach(function(s){var o=s.match(os)||[];t.push.apply(t,o),n.push(r+=o.length+1)}),t.c=n,t},Wh=function(e,t,n){var r="",s=(e+r).match(Hi),o=t?"hsla(":"rgba(",a=0,l,c,u,f;if(!s)return e;if(s=s.map(function(h){return(h=ym(h,t,1))&&o+(t?h[0]+","+h[1]+"%,"+h[2]+"%,"+h[3]:h.join(","))+")"}),n&&(u=Sm(e),l=n.c,l.join(r)!==u.c.join(r)))for(c=e.replace(Hi,"1").split(os),f=c.length-1;a<f;a++)r+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!c)for(c=e.split(Hi),f=c.length-1;a<f;a++)r+=c[a]+s[a];return r+c[f]},Hi=function(){var i="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in Ws)i+="|"+e+"\\b";return new RegExp(i+")","gi")}(),dE=/hsl[a]?\(/,Mm=function(e){var t=e.join(" "),n;if(Hi.lastIndex=0,Hi.test(t))return n=dE.test(t),e[1]=Wh(e[1],n),e[0]=Wh(e[0],n,Sm(e[1])),!0},co,mn=function(){var i=Date.now,e=500,t=33,n=i(),r=n,s=1e3/240,o=s,a=[],l,c,u,f,h,m,v=function _(d){var p=i()-r,x=d===!0,g,S,w,b;if((p>e||p<0)&&(n+=p-t),r+=p,w=r-n,g=w-o,(g>0||x)&&(b=++f.frame,h=w-f.time*1e3,f.time=w=w/1e3,o+=g+(g>=s?4:s-g),S=1),x||(l=c(_)),S)for(m=0;m<a.length;m++)a[m](w,h,b,d)};return f={time:0,frame:0,tick:function(){v(!0)},deltaRatio:function(d){return h/(1e3/(d||60))},wake:function(){Qp&&(!$c&&ku()&&(Wn=$c=window,zu=Wn.document||{},Sn.gsap=ln,(Wn.gsapVersions||(Wn.gsapVersions=[])).push(ln.version),em(Ra||Wn.GreenSockGlobals||!Wn.gsap&&Wn||{}),vm.forEach(xm)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&f.sleep(),c=u||function(d){return setTimeout(d,o-f.time*1e3+1|0)},co=1,v(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),co=0,c=ao},lagSmoothing:function(d,p){e=d||1/0,t=Math.min(p||33,e)},fps:function(d){s=1e3/(d||240),o=f.time*1e3+s},add:function(d,p,x){var g=p?function(S,w,b,T){d(S,w,b,T),f.remove(g)}:d;return f.remove(d),a[x?"unshift":"push"](g),As(),g},remove:function(d,p){~(p=a.indexOf(d))&&a.splice(p,1)&&m>=p&&m--},_listeners:a},f}(),As=function(){return!co&&mn.wake()},We={},pE=/^[\d.\-M][\d.\-,\s]/,mE=/["']/g,_E=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),r=n[0],s=1,o=n.length,a,l,c;s<o;s++)l=n[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),t[r]=isNaN(c)?c.replace(mE,"").trim():+c,r=l.substr(a+1).trim();return t},gE=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),r=e.indexOf("(",t);return e.substring(t,~r&&r<n?e.indexOf(")",n+1):n)},vE=function(e){var t=(e+"").split("("),n=We[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[_E(t[1])]:gE(e).split(",").map(sm)):We._CE&&pE.test(e)?We._CE("",e):n},bm=function(e){return function(t){return 1-e(1-t)}},Em=function i(e,t){for(var n=e._first,r;n;)n instanceof qt?i(n,t):n.vars.yoyoEase&&(!n._yoyo||!n._repeat)&&n._yoyo!==t&&(n.timeline?i(n.timeline,t):(r=n._ease,n._ease=n._yEase,n._yEase=r,n._yoyo=t)),n=n._next},Rr=function(e,t){return e&&(_t(e)?e:We[e]||vE(e))||t},Br=function(e,t,n,r){n===void 0&&(n=function(l){return 1-t(1-l)}),r===void 0&&(r=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:n,easeInOut:r},o;return nn(e,function(a){We[a]=Sn[a]=s,We[o=a.toLowerCase()]=n;for(var l in s)We[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=We[a+"."+l]=s[l]}),s},wm=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},$l=function i(e,t,n){var r=t>=1?t:1,s=(n||(e?.3:.45))/(t<1?t:1),o=s/jc*(Math.asin(1/r)||0),a=function(u){return u===1?1:r*Math.pow(2,-10*u)*jb((u-o)*s)+1},l=e==="out"?a:e==="in"?function(c){return 1-a(1-c)}:wm(a);return s=jc/s,l.config=function(c,u){return i(e,c,u)},l},Yl=function i(e,t){t===void 0&&(t=1.70158);var n=function(o){return o?--o*o*((t+1)*o+t)+1:0},r=e==="out"?n:e==="in"?function(s){return 1-n(1-s)}:wm(n);return r.config=function(s){return i(e,s)},r};nn("Linear,Quad,Cubic,Quart,Quint,Strong",function(i,e){var t=e<5?e+1:e;Br(i+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});We.Linear.easeNone=We.none=We.Linear.easeIn;Br("Elastic",$l("in"),$l("out"),$l());(function(i,e){var t=1/e,n=2*t,r=2.5*t,s=function(a){return a<t?i*a*a:a<n?i*Math.pow(a-1.5/e,2)+.75:a<r?i*(a-=2.25/e)*a+.9375:i*Math.pow(a-2.625/e,2)+.984375};Br("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);Br("Expo",function(i){return i?Math.pow(2,10*(i-1)):0});Br("Circ",function(i){return-($p(1-i*i)-1)});Br("Sine",function(i){return i===1?1:-Xb(i*Gb)+1});Br("Back",Yl("in"),Yl("out"),Yl());We.SteppedEase=We.steps=Sn.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,r=e+(t?0:1),s=t?1:0,o=1-at;return function(a){return((r*wo(0,o,a)|0)+s)*n}}};Es.ease=We["quad.out"];nn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(i){return Gu+=i+","+i+"Params,"});var Tm=function(e,t){this.id=Wb++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:im,this.set=t?t.getSetter:$u},uo=function(){function i(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,Ts(this,+t.duration,1,1),this.data=t.data,ct&&(this._ctx=ct,ct.data.push(this)),co||mn.wake()}var e=i.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,Ts(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,r){if(As(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(tl(this,n),!s._dp||s.parent||lm(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Yn(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!r||this._initted&&Math.abs(this._zTime)===at||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),rm(this,n,r)),this},e.time=function(n,r){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Hh(this))%(this._dur+this._rDelay)||(n?this._dur:0),r):this._time},e.totalProgress=function(n,r){return arguments.length?this.totalTime(this.totalDuration()*n,r):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>0?1:0},e.progress=function(n,r){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Hh(this),r):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,r){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,r):this._repeat?ws(this._tTime,s)+1:1},e.timeScale=function(n,r){if(!arguments.length)return this._rts===-at?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?La(this.parent._time,this):this._tTime;return this._rts=+n||0,this._ts=this._ps||n===-at?0:this._rts,this.totalTime(wo(-Math.abs(this._delay),this._tDur,s),r!==!1),el(this),Qb(this)},e.paused=function(n){return arguments.length?(this._ps!==n&&(this._ps=n,n?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(As(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==at&&(this._tTime-=at)))),this):this._ps},e.startTime=function(n){if(arguments.length){this._start=n;var r=this.parent||this._dp;return r&&(r._sort||!this.parent)&&Yn(r,this,n-this._delay),this}return this._start},e.endTime=function(n){return this._start+(tn(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var r=this.parent||this._dp;return r?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?La(r.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=Yb);var r=zt;return zt=n,(this._initted||this._startAt)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),zt=r,this},e.globalTime=function(n){for(var r=this,s=arguments.length?n:r.rawTime();r;)s=r._start+s/(Math.abs(r._ts)||1),r=r._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Vh(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var r=this._time;return this._rDelay=n,Vh(this),r?this.time(r):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,r){return this.totalTime(En(this,n),tn(r))},e.restart=function(n,r){return this.play().totalTime(n?-this._delay:0,tn(r))},e.play=function(n,r){return n!=null&&this.seek(n,r),this.reversed(!1).paused(!1)},e.reverse=function(n,r){return n!=null&&this.seek(n||this.totalDuration(),r),this.reversed(!0).paused(!1)},e.pause=function(n,r){return n!=null&&this.seek(n,r),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-at:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-at,this},e.isActive=function(){var n=this.parent||this._dp,r=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=r&&s<this.endTime(!0)-at)},e.eventCallback=function(n,r,s){var o=this.vars;return arguments.length>1?(r?(o[n]=r,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=r)):delete o[n],this):o[n]},e.then=function(n){var r=this;return new Promise(function(s){var o=_t(n)?n:om,a=function(){var c=r.then;r.then=null,_t(o)&&(o=o(r))&&(o.then||o===r)&&(r.then=c),s(o),r.then=c};r._initted&&r.totalProgress()===1&&r._ts>=0||!r._tTime&&r._ts<0?a():r._prom=a})},e.kill=function(){Gs(this)},i}();Pn(uo.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-at,_prom:0,_ps:!1,_rts:1});var qt=function(i){qp(e,i);function e(n,r){var s;return n===void 0&&(n={}),s=i.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=tn(n.sortChildren),ft&&Yn(n.parent||ft,ci(s),r),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&cm(ci(s),n.scrollTrigger),s}var t=e.prototype;return t.to=function(r,s,o){return Js(0,arguments,this),this},t.from=function(r,s,o){return Js(1,arguments,this),this},t.fromTo=function(r,s,o,a){return Js(2,arguments,this),this},t.set=function(r,s,o){return s.duration=0,s.parent=this,Zs(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new St(r,s,En(this,o),1),this},t.call=function(r,s,o){return Yn(this,St.delayedCall(0,r,s),o)},t.staggerTo=function(r,s,o,a,l,c,u){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new St(r,o,En(this,l)),this},t.staggerFrom=function(r,s,o,a,l,c,u){return o.runBackwards=1,Zs(o).immediateRender=tn(o.immediateRender),this.staggerTo(r,s,o,a,l,c,u)},t.staggerFromTo=function(r,s,o,a,l,c,u,f){return a.startAt=o,Zs(a).immediateRender=tn(a.immediateRender),this.staggerTo(r,s,a,l,c,u,f)},t.render=function(r,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=r<=0?0:At(r),f=this._zTime<0!=r<0&&(this._initted||!c),h,m,v,_,d,p,x,g,S,w,b,T;if(this!==ft&&u>l&&r>=0&&(u=l),u!==this._tTime||o||f){if(a!==this._time&&c&&(u+=this._time-a,r+=this._time-a),h=u,S=this._start,g=this._ts,p=!g,f&&(c||(a=this._zTime),(r||!s)&&(this._zTime=r)),this._repeat){if(b=this._yoyo,d=c+this._rDelay,this._repeat<-1&&r<0)return this.totalTime(d*100+r,s,o);if(h=At(u%d),u===l?(_=this._repeat,h=c):(_=~~(u/d),_&&_===u/d&&(h=c,_--),h>c&&(h=c)),w=ws(this._tTime,d),!a&&this._tTime&&w!==_&&this._tTime-w*d-this._dur<=0&&(w=_),b&&_&1&&(h=c-h,T=1),_!==w&&!this._lock){var C=b&&w&1,M=C===(b&&_&1);if(_<w&&(C=!C),a=C?0:u%c?c:u,this._lock=1,this.render(a||(T?0:At(_*d)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&vn(this,"onRepeat"),this.vars.repeatRefresh&&!T&&(this.invalidate()._lock=1),a&&a!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,M&&(this._lock=2,a=C?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!T&&this.invalidate()),this._lock=0,!this._ts&&!p)return this;Em(this,T)}}if(this._hasPause&&!this._forcing&&this._lock<2&&(x=iE(this,At(a),At(h)),x&&(u-=h-(h=x._start))),this._tTime=u,this._time=h,this._act=!g,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=r,a=0),!a&&h&&!s&&!_&&(vn(this,"onStart"),this._tTime!==u))return this;if(h>=a&&r>=0)for(m=this._first;m;){if(v=m._next,(m._act||h>=m._start)&&m._ts&&x!==m){if(m.parent!==this)return this.render(r,s,o);if(m.render(m._ts>0?(h-m._start)*m._ts:(m._dirty?m.totalDuration():m._tDur)+(h-m._start)*m._ts,s,o),h!==this._time||!this._ts&&!p){x=0,v&&(u+=this._zTime=-at);break}}m=v}else{m=this._last;for(var E=r<0?r:h;m;){if(v=m._prev,(m._act||E<=m._end)&&m._ts&&x!==m){if(m.parent!==this)return this.render(r,s,o);if(m.render(m._ts>0?(E-m._start)*m._ts:(m._dirty?m.totalDuration():m._tDur)+(E-m._start)*m._ts,s,o||zt&&(m._initted||m._startAt)),h!==this._time||!this._ts&&!p){x=0,v&&(u+=this._zTime=E?-at:at);break}}m=v}}if(x&&!s&&(this.pause(),x.render(h>=a?0:-at)._zTime=h>=a?1:-1,this._ts))return this._start=S,el(this),this.render(r,s,o);this._onUpdate&&!s&&vn(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(S===this._start||Math.abs(g)!==Math.abs(this._ts))&&(this._lock||((r||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&ji(this,1),!s&&!(r<0&&!a)&&(u||a||!l)&&(vn(this,u===l&&r>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(r,s){var o=this;if(vi(s)||(s=En(this,s,r)),!(r instanceof uo)){if(Ht(r))return r.forEach(function(a){return o.add(a,s)}),this;if(Pt(r))return this.addLabel(r,s);if(_t(r))r=St.delayedCall(0,r);else return this}return this!==r?Yn(this,r,s):this},t.getChildren=function(r,s,o,a){r===void 0&&(r=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-An);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof St?s&&l.push(c):(o&&l.push(c),r&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},t.getById=function(r){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===r)return s[o]},t.remove=function(r){return Pt(r)?this.removeLabel(r):_t(r)?this.killTweensOf(r):(Qa(this,r),r===this._recent&&(this._recent=this._last),Ar(this))},t.totalTime=function(r,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=At(mn.time-(this._ts>0?r/this._ts:(this.totalDuration()-r)/-this._ts))),i.prototype.totalTime.call(this,r,s),this._forcing=0,this):this._tTime},t.addLabel=function(r,s){return this.labels[r]=En(this,s),this},t.removeLabel=function(r){return delete this.labels[r],this},t.addPause=function(r,s,o){var a=St.delayedCall(0,s||ao,o);return a.data="isPause",this._hasPause=1,Yn(this,a,En(this,r))},t.removePause=function(r){var s=this._first;for(r=En(this,r);s;)s._start===r&&s.data==="isPause"&&ji(s),s=s._next},t.killTweensOf=function(r,s,o){for(var a=this.getTweensOf(r,o),l=a.length;l--;)Ii!==a[l]&&a[l].kill(r,s);return this},t.getTweensOf=function(r,s){for(var o=[],a=Rn(r),l=this._first,c=vi(s),u;l;)l instanceof St?Kb(l._targets,a)&&(c?(!Ii||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(u=l.getTweensOf(a,s)).length&&o.push.apply(o,u),l=l._next;return o},t.tweenTo=function(r,s){s=s||{};var o=this,a=En(o,r),l=s,c=l.startAt,u=l.onStart,f=l.onStartParams,h=l.immediateRender,m,v=St.to(o,Pn({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||at,onStart:function(){if(o.pause(),!m){var d=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());v._dur!==d&&Ts(v,d,0,1).render(v._time,!0,!0),m=1}u&&u.apply(v,f||[])}},s));return h?v.render(0):v},t.tweenFromTo=function(r,s,o){return this.tweenTo(s,Pn({startAt:{time:En(this,r)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(r){return r===void 0&&(r=this._time),Gh(this,En(this,r))},t.previousLabel=function(r){return r===void 0&&(r=this._time),Gh(this,En(this,r),1)},t.currentLabel=function(r){return arguments.length?this.seek(r,!0):this.previousLabel(this._time+at)},t.shiftChildren=function(r,s,o){o===void 0&&(o=0);for(var a=this._first,l=this.labels,c;a;)a._start>=o&&(a._start+=r,a._end+=r),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=r);return Ar(this)},t.invalidate=function(r){var s=this._first;for(this._lock=0;s;)s.invalidate(r),s=s._next;return i.prototype.invalidate.call(this,r)},t.clear=function(r){r===void 0&&(r=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),r&&(this.labels={}),Ar(this)},t.totalDuration=function(r){var s=0,o=this,a=o._last,l=An,c,u,f;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-r:r));if(o._dirty){for(f=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,Yn(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(s-=u,(!f&&!o._dp||f&&f.smoothChildTiming)&&(o._start+=u/o._ts,o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;Ts(o,o===ft&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(r){if(ft._ts&&(rm(ft,La(r,ft)),nm=mn.frame),mn.frame>=kh){kh+=yn.autoSleep||120;var s=ft._first;if((!s||!s._ts)&&yn.autoSleep&&mn._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||mn.sleep()}}},e}(uo);Pn(qt.prototype,{_lock:0,_hasPause:0,_forcing:0});var xE=function(e,t,n,r,s,o,a){var l=new rn(this._pt,e,t,0,1,Dm,null,s),c=0,u=0,f,h,m,v,_,d,p,x;for(l.b=n,l.e=r,n+="",r+="",(p=~r.indexOf("random("))&&(r=lo(r)),o&&(x=[n,r],o(x,e,t),n=x[0],r=x[1]),h=n.match(Xl)||[];f=Xl.exec(r);)v=f[0],_=r.substring(c,f.index),m?m=(m+1)%5:_.substr(-5)==="rgba("&&(m=1),v!==h[u++]&&(d=parseFloat(h[u-1])||0,l._pt={_next:l._pt,p:_||u===1?_:",",s:d,c:v.charAt(1)==="="?ps(d,v)-d:parseFloat(v)-d,m:m&&m<4?Math.round:0},c=Xl.lastIndex);return l.c=c<r.length?r.substring(c,r.length):"",l.fp=a,(Zp.test(r)||p)&&(l.e=0),this._pt=l,l},Xu=function(e,t,n,r,s,o,a,l,c,u){_t(r)&&(r=r(s||0,e,o));var f=e[t],h=n!=="get"?n:_t(f)?c?e[t.indexOf("set")||!_t(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():f,m=_t(f)?c?EE:Pm:qu,v;if(Pt(r)&&(~r.indexOf("random(")&&(r=lo(r)),r.charAt(1)==="="&&(v=ps(h,r)+(Bt(h)||0),(v||v===0)&&(r=v))),!u||h!==r||tu)return!isNaN(h*r)&&r!==""?(v=new rn(this._pt,e,t,+h||0,r-(h||0),typeof f=="boolean"?TE:Lm,0,m),c&&(v.fp=c),a&&v.modifier(a,this,e),this._pt=v):(!f&&!(t in e)&&Hu(t,r),xE.call(this,e,t,h,r,m,l||yn.stringFilter,c))},yE=function(e,t,n,r,s){if(_t(e)&&(e=Qs(e,s,t,n,r)),!ei(e)||e.style&&e.nodeType||Ht(e)||Yp(e))return Pt(e)?Qs(e,s,t,n,r):e;var o={},a;for(a in e)o[a]=Qs(e[a],s,t,n,r);return o},Am=function(e,t,n,r,s,o){var a,l,c,u;if(pn[e]&&(a=new pn[e]).init(s,a.rawVars?t[e]:yE(t[e],r,s,o,n),n,r,o)!==!1&&(n._pt=l=new rn(n._pt,s,e,0,1,a.render,a,0,a.priority),n!==as))for(c=n._ptLookup[n._targets.indexOf(s)],u=a._props.length;u--;)c[a._props[u]]=l;return a},Ii,tu,ju=function i(e,t,n){var r=e.vars,s=r.ease,o=r.startAt,a=r.immediateRender,l=r.lazy,c=r.onUpdate,u=r.runBackwards,f=r.yoyoEase,h=r.keyframes,m=r.autoRevert,v=e._dur,_=e._startAt,d=e._targets,p=e.parent,x=p&&p.data==="nested"?p.vars.targets:d,g=e._overwrite==="auto"&&!Ou,S=e.timeline,w,b,T,C,M,E,D,W,k,K,ee,V,Q;if(S&&(!h||!s)&&(s="none"),e._ease=Rr(s,Es.ease),e._yEase=f?bm(Rr(f===!0?s:f,Es.ease)):0,f&&e._yoyo&&!e._repeat&&(f=e._yEase,e._yEase=e._ease,e._ease=f),e._from=!S&&!!r.runBackwards,!S||h&&!r.stagger){if(W=d[0]?Tr(d[0]).harness:0,V=W&&r[W.prop],w=Pa(r,Vu),_&&(_._zTime<0&&_.progress(1),t<0&&u&&a&&!m?_.render(-1,!0):_.revert(u&&v?_a:$b),_._lazy=0),o){if(ji(e._startAt=St.set(d,Pn({data:"isStart",overwrite:!1,parent:p,immediateRender:!0,lazy:!_&&tn(l),startAt:null,delay:0,onUpdate:c&&function(){return vn(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(zt||!a&&!m)&&e._startAt.revert(_a),a&&v&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&v&&!_){if(t&&(a=!1),T=Pn({overwrite:!1,data:"isFromStart",lazy:a&&!_&&tn(l),immediateRender:a,stagger:0,parent:p},w),V&&(T[W.prop]=V),ji(e._startAt=St.set(d,T)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(zt?e._startAt.revert(_a):e._startAt.render(-1,!0)),e._zTime=t,!a)i(e._startAt,at,at);else if(!t)return}for(e._pt=e._ptCache=0,l=v&&tn(l)||l&&!v,b=0;b<d.length;b++){if(M=d[b],D=M._gsap||Wu(d)[b]._gsap,e._ptLookup[b]=K={},Yc[D.id]&&zi.length&&Ca(),ee=x===d?b:x.indexOf(M),W&&(k=new W).init(M,V||w,e,ee,x)!==!1&&(e._pt=C=new rn(e._pt,M,k.name,0,1,k.render,k,0,k.priority),k._props.forEach(function(N){K[N]=C}),k.priority&&(E=1)),!W||V)for(T in w)pn[T]&&(k=Am(T,w,e,ee,M,x))?k.priority&&(E=1):K[T]=C=Xu.call(e,M,T,"get",w[T],ee,x,0,r.stringFilter);e._op&&e._op[b]&&e.kill(M,e._op[b]),g&&e._pt&&(Ii=e,ft.killTweensOf(M,K,e.globalTime(t)),Q=!e.parent,Ii=0),e._pt&&l&&(Yc[D.id]=1)}E&&Im(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!Q,h&&t<=0&&S.render(An,!0,!0)},SE=function(e,t,n,r,s,o,a,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,f,h,m;if(!c)for(c=e._ptCache[t]=[],h=e._ptLookup,m=e._targets.length;m--;){if(u=h[m][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return tu=1,e.vars[t]="+=0",ju(e,a),tu=0,l?oo(t+" not eligible for reset"):1;c.push(u)}for(m=c.length;m--;)f=c[m],u=f._pt||f,u.s=(r||r===0)&&!s?r:u.s+(r||0)+o*u.c,u.c=n-u.s,f.e&&(f.e=gt(n)+Bt(f.e)),f.b&&(f.b=u.s+Bt(f.b))},ME=function(e,t){var n=e[0]?Tr(e[0]).harness:0,r=n&&n.aliases,s,o,a,l;if(!r)return t;s=Ir({},t);for(o in r)if(o in s)for(l=r[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},bE=function(e,t,n,r){var s=t.ease||r||"power1.inOut",o,a;if(Ht(t))a=n[e]||(n[e]=[]),t.forEach(function(l,c){return a.push({t:c/(t.length-1)*100,v:l,e:s})});else for(o in t)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:s})},Qs=function(e,t,n,r,s){return _t(e)?e.call(t,n,r,s):Pt(e)&&~e.indexOf("random(")?lo(e):e},Rm=Gu+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert",Cm={};nn(Rm+",id,stagger,delay,duration,paused,scrollTrigger",function(i){return Cm[i]=1});var St=function(i){qp(e,i);function e(n,r,s,o){var a;typeof r=="number"&&(s.duration=r,r=s,s=null),a=i.call(this,o?r:Zs(r))||this;var l=a.vars,c=l.duration,u=l.delay,f=l.immediateRender,h=l.stagger,m=l.overwrite,v=l.keyframes,_=l.defaults,d=l.scrollTrigger,p=l.yoyoEase,x=r.parent||ft,g=(Ht(n)||Yp(n)?vi(n[0]):"length"in r)?[n]:Rn(n),S,w,b,T,C,M,E,D;if(a._targets=g.length?Wu(g):oo("GSAP target "+n+" not found. https://gsap.com",!yn.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=m,v||h||ia(c)||ia(u)){if(r=a.vars,S=a.timeline=new qt({data:"nested",defaults:_||{},targets:x&&x.data==="nested"?x.vars.targets:g}),S.kill(),S.parent=S._dp=ci(a),S._start=0,h||ia(c)||ia(u)){if(T=g.length,E=h&&dm(h),ei(h))for(C in h)~Rm.indexOf(C)&&(D||(D={}),D[C]=h[C]);for(w=0;w<T;w++)b=Pa(r,Cm),b.stagger=0,p&&(b.yoyoEase=p),D&&Ir(b,D),M=g[w],b.duration=+Qs(c,ci(a),w,M,g),b.delay=(+Qs(u,ci(a),w,M,g)||0)-a._delay,!h&&T===1&&b.delay&&(a._delay=u=b.delay,a._start+=u,b.delay=0),S.to(M,b,E?E(w,M,g):0),S._ease=We.none;S.duration()?c=u=0:a.timeline=0}else if(v){Zs(Pn(S.vars.defaults,{ease:"none"})),S._ease=Rr(v.ease||r.ease||"none");var W=0,k,K,ee;if(Ht(v))v.forEach(function(V){return S.to(g,V,">")}),S.duration();else{b={};for(C in v)C==="ease"||C==="easeEach"||bE(C,v[C],b,v.easeEach);for(C in b)for(k=b[C].sort(function(V,Q){return V.t-Q.t}),W=0,w=0;w<k.length;w++)K=k[w],ee={ease:K.e,duration:(K.t-(w?k[w-1].t:0))/100*c},ee[C]=K.v,S.to(g,ee,W),W+=ee.duration;S.duration()<c&&S.to({},{duration:c-S.duration()})}}c||a.duration(c=S.duration())}else a.timeline=0;return m===!0&&!Ou&&(Ii=ci(a),ft.killTweensOf(g),Ii=0),Yn(x,ci(a),s),r.reversed&&a.reverse(),r.paused&&a.paused(!0),(f||!c&&!v&&a._start===At(x._time)&&tn(f)&&eE(ci(a))&&x.data!=="nested")&&(a._tTime=-at,a.render(Math.max(0,-u)||0)),d&&cm(ci(a),d),a}var t=e.prototype;return t.render=function(r,s,o){var a=this._time,l=this._tDur,c=this._dur,u=r<0,f=r>l-at&&!u?l:r<at?0:r,h,m,v,_,d,p,x,g,S;if(!c)nE(this,r,s,o);else if(f!==this._tTime||!r||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u){if(h=f,g=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(_*100+r,s,o);if(h=At(f%_),f===l?(v=this._repeat,h=c):(v=~~(f/_),v&&v===At(f/_)&&(h=c,v--),h>c&&(h=c)),p=this._yoyo&&v&1,p&&(S=this._yEase,h=c-h),d=ws(this._tTime,_),h===a&&!o&&this._initted&&v===d)return this._tTime=f,this;v!==d&&(g&&this._yEase&&Em(g,p),this.vars.repeatRefresh&&!p&&!this._lock&&this._time!==_&&this._initted&&(this._lock=o=1,this.render(At(_*v),!0).invalidate()._lock=0))}if(!this._initted){if(um(this,u?r:h,o,s,f))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&v!==d))return this;if(c!==this._dur)return this.render(r,s,o)}if(this._tTime=f,this._time=h,!this._act&&this._ts&&(this._act=1,this._lazy=0),this.ratio=x=(S||this._ease)(h/c),this._from&&(this.ratio=x=1-x),h&&!a&&!s&&!v&&(vn(this,"onStart"),this._tTime!==f))return this;for(m=this._pt;m;)m.r(x,m.d),m=m._next;g&&g.render(r<0?r:g._dur*g._ease(h/this._dur),s,o)||this._startAt&&(this._zTime=r),this._onUpdate&&!s&&(u&&Kc(this,r,s,o),vn(this,"onUpdate")),this._repeat&&v!==d&&this.vars.onRepeat&&!s&&this.parent&&vn(this,"onRepeat"),(f===this._tDur||!f)&&this._tTime===f&&(u&&!this._onUpdate&&Kc(this,r,!0,!0),(r||!c)&&(f===this._tDur&&this._ts>0||!f&&this._ts<0)&&ji(this,1),!s&&!(u&&!a)&&(f||a||p)&&(vn(this,f===l?"onComplete":"onReverseComplete",!0),this._prom&&!(f<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(r){return(!r||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(r),i.prototype.invalidate.call(this,r)},t.resetTo=function(r,s,o,a,l){co||mn.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||ju(this,c),u=this._ease(c/this._dur),SE(this,r,s,o,a,u,c,l)?this.resetTo(r,s,o,a,1):(tl(this,0),this.parent||am(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(r,s){if(s===void 0&&(s="all"),!r&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?Gs(this):this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(r,s,Ii&&Ii.vars.overwrite!==!0)._first||Gs(this),this.parent&&o!==this.timeline.totalDuration()&&Ts(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=r?Rn(r):a,c=this._ptLookup,u=this._pt,f,h,m,v,_,d,p;if((!s||s==="all")&&Jb(a,l))return s==="all"&&(this._pt=0),Gs(this);for(f=this._op=this._op||[],s!=="all"&&(Pt(s)&&(_={},nn(s,function(x){return _[x]=1}),s=_),s=ME(a,s)),p=a.length;p--;)if(~l.indexOf(a[p])){h=c[p],s==="all"?(f[p]=s,v=h,m={}):(m=f[p]=f[p]||{},v=s);for(_ in v)d=h&&h[_],d&&((!("kill"in d.d)||d.d.kill(_)===!0)&&Qa(this,d,"_pt"),delete h[_]),m!=="all"&&(m[_]=1)}return this._initted&&!this._pt&&u&&Gs(this),this},e.to=function(r,s){return new e(r,s,arguments[2])},e.from=function(r,s){return Js(1,arguments)},e.delayedCall=function(r,s,o,a){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:r,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(r,s,o){return Js(2,arguments)},e.set=function(r,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(r,s)},e.killTweensOf=function(r,s,o){return ft.killTweensOf(r,s,o)},e}(uo);Pn(St.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});nn("staggerTo,staggerFrom,staggerFromTo",function(i){St[i]=function(){var e=new qt,t=Jc.call(arguments,0);return t.splice(i==="staggerFromTo"?5:4,0,0),e[i].apply(e,t)}});var qu=function(e,t,n){return e[t]=n},Pm=function(e,t,n){return e[t](n)},EE=function(e,t,n,r){return e[t](r.fp,n)},wE=function(e,t,n){return e.setAttribute(t,n)},$u=function(e,t){return _t(e[t])?Pm:Bu(e[t])&&e.setAttribute?wE:qu},Lm=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},TE=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Dm=function(e,t){var n=t._pt,r="";if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;n;)r=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+r,n=n._next;r+=t.c}t.set(t.t,t.p,r,t)},Yu=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},AE=function(e,t,n,r){for(var s=this._pt,o;s;)o=s._next,s.p===r&&s.modifier(e,t,n),s=o},RE=function(e){for(var t=this._pt,n,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?Qa(this,t,"_pt"):t.dep||(n=1),t=r;return!n},CE=function(e,t,n,r){r.mSet(e,t,r.m.call(r.tween,n,r.mt),r)},Im=function(e){for(var t=e._pt,n,r,s,o;t;){for(n=t._next,r=s;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:o)?t._prev._next=t:s=t,(t._next=r)?r._prev=t:o=t,t=n}e._pt=s},rn=function(){function i(t,n,r,s,o,a,l,c,u){this.t=n,this.s=s,this.c=o,this.p=r,this.r=a||Lm,this.d=l||this,this.set=c||qu,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=i.prototype;return e.modifier=function(n,r,s){this.mSet=this.mSet||this.set,this.set=CE,this.m=n,this.mt=s,this.tween=r},i}();nn(Gu+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger",function(i){return Vu[i]=1});Sn.TweenMax=Sn.TweenLite=St;Sn.TimelineLite=Sn.TimelineMax=qt;ft=new qt({sortChildren:!1,defaults:Es,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});yn.stringFilter=Mm;var Cr=[],va={},PE=[],Xh=0,LE=0,Kl=function(e){return(va[e]||PE).map(function(t){return t()})},nu=function(){var e=Date.now(),t=[];e-Xh>2&&(Kl("matchMediaInit"),Cr.forEach(function(n){var r=n.queries,s=n.conditions,o,a,l,c;for(a in r)o=Wn.matchMedia(r[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(n.revert(),l&&t.push(n))}),Kl("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(r){return n.add(null,r)})}),Xh=e,Kl("matchMedia"))},Um=function(){function i(t,n){this.selector=n&&Qc(n),this.data=[],this._r=[],this.isReverted=!1,this.id=LE++,t&&this.add(t)}var e=i.prototype;return e.add=function(n,r,s){_t(n)&&(s=r,r=n,n=_t);var o=this,a=function(){var c=ct,u=o.selector,f;return c&&c!==o&&c.data.push(o),s&&(o.selector=Qc(s)),ct=o,f=r.apply(o,arguments),_t(f)&&o._r.push(f),ct=c,o.selector=u,o.isReverted=!1,f};return o.last=a,n===_t?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},e.ignore=function(n){var r=ct;ct=null,n(this),ct=r},e.getTweens=function(){var n=[];return this.data.forEach(function(r){return r instanceof i?n.push.apply(n,r.getTweens()):r instanceof St&&!(r.parent&&r.parent.data==="nested")&&n.push(r)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,r){var s=this;if(n?function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,f){return f.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof qt?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof St)&&c.revert&&c.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0}():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),r)for(var o=Cr.length;o--;)Cr[o].id===this.id&&Cr.splice(o,1)},e.revert=function(n){this.kill(n||{})},i}(),DE=function(){function i(t){this.contexts=[],this.scope=t,ct&&ct.data.push(this)}var e=i.prototype;return e.add=function(n,r,s){ei(n)||(n={matches:n});var o=new Um(0,s||this.scope),a=o.conditions={},l,c,u;ct&&!o.selector&&(o.selector=ct.selector),this.contexts.push(o),r=o.add("onMatch",r),o.queries=n;for(c in n)c==="all"?u=1:(l=Wn.matchMedia(n[c]),l&&(Cr.indexOf(o)<0&&Cr.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(nu):l.addEventListener("change",nu)));return u&&r(o,function(f){return o.add(null,f)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(r){return r.kill(n,!0)})},i}(),Da={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(r){return xm(r)})},timeline:function(e){return new qt(e)},getTweensOf:function(e,t){return ft.getTweensOf(e,t)},getProperty:function(e,t,n,r){Pt(e)&&(e=Rn(e)[0]);var s=Tr(e||{}).get,o=n?om:sm;return n==="native"&&(n=""),e&&(t?o((pn[t]&&pn[t].get||s)(e,t,n,r)):function(a,l,c){return o((pn[a]&&pn[a].get||s)(e,a,l,c))})},quickSetter:function(e,t,n){if(e=Rn(e),e.length>1){var r=e.map(function(u){return ln.quickSetter(u,t,n)}),s=r.length;return function(u){for(var f=s;f--;)r[f](u)}}e=e[0]||{};var o=pn[t],a=Tr(e),l=a.harness&&(a.harness.aliases||{})[t]||t,c=o?function(u){var f=new o;as._pt=0,f.init(e,n?u+n:u,as,0,[e]),f.render(1,f),as._pt&&Yu(1,as)}:a.set(e,l);return o?c:function(u){return c(e,l,n?u+n:u,a,1)}},quickTo:function(e,t,n){var r,s=ln.to(e,Ir((r={},r[t]="+=0.1",r.paused=!0,r),n||{})),o=function(l,c,u){return s.resetTo(t,l,c,u)};return o.tween=s,o},isTweening:function(e){return ft.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Rr(e.ease,Es.ease)),zh(Es,e||{})},config:function(e){return zh(yn,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,r=e.plugins,s=e.defaults,o=e.extendTimeline;(r||"").split(",").forEach(function(a){return a&&!pn[a]&&!Sn[a]&&oo(t+" effect requires "+a+" plugin.")}),jl[t]=function(a,l,c){return n(Rn(a),Pn(l||{},s),c)},o&&(qt.prototype[t]=function(a,l,c){return this.add(jl[t](a,ei(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){We[e]=Rr(t)},parseEase:function(e,t){return arguments.length?Rr(e,t):We},getById:function(e){return ft.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new qt(e),r,s;for(n.smoothChildTiming=tn(e.smoothChildTiming),ft.remove(n),n._dp=0,n._time=n._tTime=ft._time,r=ft._first;r;)s=r._next,(t||!(!r._dur&&r instanceof St&&r.vars.onComplete===r._targets[0]))&&Yn(n,r,r._start-r._delay),r=s;return Yn(ft,n,0),n},context:function(e,t){return e?new Um(e,t):ct},matchMedia:function(e){return new DE(e)},matchMediaRefresh:function(){return Cr.forEach(function(e){var t=e.conditions,n,r;for(r in t)t[r]&&(t[r]=!1,n=1);n&&e.revert()})||nu()},addEventListener:function(e,t){var n=va[e]||(va[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=va[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},utils:{wrap:uE,wrapYoyo:fE,distribute:dm,random:mm,snap:pm,normalize:cE,getUnit:Bt,clamp:sE,splitColor:ym,toArray:Rn,selector:Qc,mapRange:gm,pipe:aE,unitize:lE,interpolate:hE,shuffle:hm},install:em,effects:jl,ticker:mn,updateRoot:qt.updateRoot,plugins:pn,globalTimeline:ft,core:{PropTween:rn,globals:tm,Tween:St,Timeline:qt,Animation:uo,getCache:Tr,_removeLinkedListItem:Qa,reverting:function(){return zt},context:function(e){return e&&ct&&(ct.data.push(e),e._ctx=ct),ct},suppressOverwrites:function(e){return Ou=e}}};nn("to,from,fromTo,delayedCall,set,killTweensOf",function(i){return Da[i]=St[i]});mn.add(qt.updateRoot);as=Da.to({},{duration:0});var IE=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},UE=function(e,t){var n=e._targets,r,s,o;for(r in t)for(s=n.length;s--;)o=e._ptLookup[s][r],o&&(o=o.d)&&(o._pt&&(o=IE(o,r)),o&&o.modifier&&o.modifier(t[r],e,n[s],r))},Zl=function(e,t){return{name:e,rawVars:1,init:function(r,s,o){o._onInit=function(a){var l,c;if(Pt(s)&&(l={},nn(s,function(u){return l[u]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}UE(a,s)}}}},ln=Da.registerPlugin({name:"attr",init:function(e,t,n,r,s){var o,a,l;this.tween=n;for(o in t)l=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(l||0)+"",t[o],r,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(e,t){for(var n=t._pt;n;)zt?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},Zl("roundProps",eu),Zl("modifiers"),Zl("snap",pm))||Da;St.version=qt.version=ln.version="3.12.5";Qp=1;ku()&&As();We.Power0;We.Power1;We.Power2;We.Power3;We.Power4;We.Linear;We.Quad;We.Cubic;We.Quart;We.Quint;We.Strong;We.Elastic;We.Back;We.SteppedEase;We.Bounce;We.Sine;We.Expo;We.Circ;/*!
 * CSSPlugin 3.12.5
 * https://gsap.com
 *
 * Copyright 2008-2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for
 * Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
*/var jh,Ui,ms,Ku,Mr,qh,Zu,FE=function(){return typeof window<"u"},xi={},pr=180/Math.PI,_s=Math.PI/180,is=Math.atan2,$h=1e8,Ju=/([A-Z])/g,NE=/(left|right|width|margin|padding|x)/i,OE=/[\s,\(]\S/,Kn={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},iu=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},BE=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},kE=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},zE=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},Fm=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},Nm=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},HE=function(e,t,n){return e.style[t]=n},VE=function(e,t,n){return e.style.setProperty(t,n)},GE=function(e,t,n){return e._gsap[t]=n},WE=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},XE=function(e,t,n,r,s){var o=e._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},jE=function(e,t,n,r,s){var o=e._gsap;o[t]=n,o.renderTransform(s,o)},ht="transform",sn=ht+"Origin",qE=function i(e,t){var n=this,r=this.target,s=r.style,o=r._gsap;if(e in xi&&s){if(this.tfm=this.tfm||{},e!=="transform")e=Kn[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return n.tfm[a]=ui(r,a)}):this.tfm[e]=o.x?o[e]:ui(r,e),e===sn&&(this.tfm.zOrigin=o.zOrigin);else return Kn.transform.split(",").forEach(function(a){return i.call(n,a,t)});if(this.props.indexOf(ht)>=0)return;o.svg&&(this.svgo=r.getAttribute("data-svg-origin"),this.props.push(sn,t,"")),e=ht}(s||t)&&this.props.push(e,t,s[e])},Om=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},$E=function(){var e=this.props,t=this.target,n=t.style,r=t._gsap,s,o;for(s=0;s<e.length;s+=3)e[s+1]?t[e[s]]=e[s+2]:e[s+2]?n[e[s]]=e[s+2]:n.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(Ju,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)r[o]=this.tfm[o];r.svg&&(r.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=Zu(),(!s||!s.isStart)&&!n[ht]&&(Om(n),r.zOrigin&&n[sn]&&(n[sn]+=" "+r.zOrigin+"px",r.zOrigin=0,r.renderTransform()),r.uncache=1)}},Bm=function(e,t){var n={target:e,props:[],revert:$E,save:qE};return e._gsap||ln.core.getCache(e),t&&t.split(",").forEach(function(r){return n.save(r)}),n},km,ru=function(e,t){var n=Ui.createElementNS?Ui.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Ui.createElement(e);return n&&n.style?n:Ui.createElement(e)},Qn=function i(e,t,n){var r=getComputedStyle(e);return r[t]||r.getPropertyValue(t.replace(Ju,"-$1").toLowerCase())||r.getPropertyValue(t)||!n&&i(e,Rs(t)||t,1)||""},Yh="O,Moz,ms,Ms,Webkit".split(","),Rs=function(e,t,n){var r=t||Mr,s=r.style,o=5;if(e in s&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(Yh[o]+e in s););return o<0?null:(o===3?"ms":o>=0?Yh[o]:"")+e},su=function(){FE()&&window.document&&(jh=window,Ui=jh.document,ms=Ui.documentElement,Mr=ru("div")||{style:{}},ru("div"),ht=Rs(ht),sn=ht+"Origin",Mr.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",km=!!Rs("perspective"),Zu=ln.core.reverting,Ku=1)},Jl=function i(e){var t=ru("svg",this.ownerSVGElement&&this.ownerSVGElement.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),n=this.parentNode,r=this.nextSibling,s=this.style.cssText,o;if(ms.appendChild(t),t.appendChild(this),this.style.display="block",e)try{o=this.getBBox(),this._gsapBBox=this.getBBox,this.getBBox=i}catch{}else this._gsapBBox&&(o=this._gsapBBox());return n&&(r?n.insertBefore(this,r):n.appendChild(this)),ms.removeChild(t),this.style.cssText=s,o},Kh=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},zm=function(e){var t;try{t=e.getBBox()}catch{t=Jl.call(e,!0)}return t&&(t.width||t.height)||e.getBBox===Jl||(t=Jl.call(e,!0)),t&&!t.width&&!t.x&&!t.y?{x:+Kh(e,["x","cx","x1"])||0,y:+Kh(e,["y","cy","y1"])||0,width:0,height:0}:t},Hm=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&zm(e))},Ur=function(e,t){if(t){var n=e.style,r;t in xi&&t!==sn&&(t=ht),n.removeProperty?(r=t.substr(0,2),(r==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(r==="--"?t:t.replace(Ju,"-$1").toLowerCase())):n.removeAttribute(t)}},Fi=function(e,t,n,r,s,o){var a=new rn(e._pt,t,n,0,1,o?Nm:Fm);return e._pt=a,a.b=r,a.e=s,e._props.push(n),a},Zh={deg:1,rad:1,turn:1},YE={grid:1,flex:1},qi=function i(e,t,n,r){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=Mr.style,l=NE.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),f=100,h=r==="px",m=r==="%",v,_,d,p;if(r===o||!s||Zh[r]||Zh[o])return s;if(o!=="px"&&!h&&(s=i(e,t,n,"px")),p=e.getCTM&&Hm(e),(m||o==="%")&&(xi[t]||~t.indexOf("adius")))return v=p?e.getBBox()[l?"width":"height"]:e[u],gt(m?s/v*f:s/100*v);if(a[l?"width":"height"]=f+(h?o:r),_=~t.indexOf("adius")||r==="em"&&e.appendChild&&!c?e:e.parentNode,p&&(_=(e.ownerSVGElement||{}).parentNode),(!_||_===Ui||!_.appendChild)&&(_=Ui.body),d=_._gsap,d&&m&&d.width&&l&&d.time===mn.time&&!d.uncache)return gt(s/d.width*f);if(m&&(t==="height"||t==="width")){var x=e.style[t];e.style[t]=f+r,v=e[u],x?e.style[t]=x:Ur(e,t)}else(m||o==="%")&&!YE[Qn(_,"display")]&&(a.position=Qn(e,"position")),_===e&&(a.position="static"),_.appendChild(Mr),v=Mr[u],_.removeChild(Mr),a.position="absolute";return l&&m&&(d=Tr(_),d.time=mn.time,d.width=_[u]),gt(h?v*s/f:v&&s?f/v*s:0)},ui=function(e,t,n,r){var s;return Ku||su(),t in Kn&&t!=="transform"&&(t=Kn[t],~t.indexOf(",")&&(t=t.split(",")[0])),xi[t]&&t!=="transform"?(s=ho(e,r),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:Ua(Qn(e,sn))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||r||~(s+"").indexOf("calc("))&&(s=Ia[t]&&Ia[t](e,t,n)||Qn(e,t)||im(e,t)||(t==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?qi(e,t,s,n)+n:s},KE=function(e,t,n,r){if(!n||n==="none"){var s=Rs(t,e,1),o=s&&Qn(e,s,1);o&&o!==n?(t=s,n=o):t==="borderColor"&&(n=Qn(e,"borderTopColor"))}var a=new rn(this._pt,e.style,t,0,1,Dm),l=0,c=0,u,f,h,m,v,_,d,p,x,g,S,w;if(a.b=n,a.e=r,n+="",r+="",r==="auto"&&(_=e.style[t],e.style[t]=r,r=Qn(e,t)||r,_?e.style[t]=_:Ur(e,t)),u=[n,r],Mm(u),n=u[0],r=u[1],h=n.match(os)||[],w=r.match(os)||[],w.length){for(;f=os.exec(r);)d=f[0],x=r.substring(l,f.index),v?v=(v+1)%5:(x.substr(-5)==="rgba("||x.substr(-5)==="hsla(")&&(v=1),d!==(_=h[c++]||"")&&(m=parseFloat(_)||0,S=_.substr((m+"").length),d.charAt(1)==="="&&(d=ps(m,d)+S),p=parseFloat(d),g=d.substr((p+"").length),l=os.lastIndex-g.length,g||(g=g||yn.units[t]||S,l===r.length&&(r+=g,a.e+=g)),S!==g&&(m=qi(e,t,_,g)||0),a._pt={_next:a._pt,p:x||c===1?x:",",s:m,c:p-m,m:v&&v<4||t==="zIndex"?Math.round:0});a.c=l<r.length?r.substring(l,r.length):""}else a.r=t==="display"&&r==="none"?Nm:Fm;return Zp.test(r)&&(a.e=0),this._pt=a,a},Jh={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},ZE=function(e){var t=e.split(" "),n=t[0],r=t[1]||"50%";return(n==="top"||n==="bottom"||r==="left"||r==="right")&&(e=n,n=r,r=e),t[0]=Jh[n]||n,t[1]=Jh[r]||r,t.join(" ")},JE=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,r=n.style,s=t.u,o=n._gsap,a,l,c;if(s==="all"||s===!0)r.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],xi[a]&&(l=1,a=a==="transformOrigin"?sn:ht),Ur(n,a);l&&(Ur(n,ht),o&&(o.svg&&n.removeAttribute("transform"),ho(n,1),o.uncache=1,Om(r)))}},Ia={clearProps:function(e,t,n,r,s){if(s.data!=="isFromStart"){var o=e._pt=new rn(e._pt,t,n,0,0,JE);return o.u=r,o.pr=-10,o.tween=s,e._props.push(n),1}}},fo=[1,0,0,1,0,0],Vm={},Gm=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},Qh=function(e){var t=Qn(e,ht);return Gm(t)?fo:t.substr(7).match(Kp).map(gt)},Qu=function(e,t){var n=e._gsap||Tr(e),r=e.style,s=Qh(e),o,a,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?fo:s):(s===fo&&!e.offsetParent&&e!==ms&&!n.svg&&(l=r.display,r.display="block",o=e.parentNode,(!o||!e.offsetParent)&&(c=1,a=e.nextElementSibling,ms.appendChild(e)),s=Qh(e),l?r.display=l:Ur(e,"display"),c&&(a?o.insertBefore(e,a):o?o.appendChild(e):ms.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},ou=function(e,t,n,r,s,o){var a=e._gsap,l=s||Qu(e,!0),c=a.xOrigin||0,u=a.yOrigin||0,f=a.xOffset||0,h=a.yOffset||0,m=l[0],v=l[1],_=l[2],d=l[3],p=l[4],x=l[5],g=t.split(" "),S=parseFloat(g[0])||0,w=parseFloat(g[1])||0,b,T,C,M;n?l!==fo&&(T=m*d-v*_)&&(C=S*(d/T)+w*(-_/T)+(_*x-d*p)/T,M=S*(-v/T)+w*(m/T)-(m*x-v*p)/T,S=C,w=M):(b=zm(e),S=b.x+(~g[0].indexOf("%")?S/100*b.width:S),w=b.y+(~(g[1]||g[0]).indexOf("%")?w/100*b.height:w)),r||r!==!1&&a.smooth?(p=S-c,x=w-u,a.xOffset=f+(p*m+x*_)-p,a.yOffset=h+(p*v+x*d)-x):a.xOffset=a.yOffset=0,a.xOrigin=S,a.yOrigin=w,a.smooth=!!r,a.origin=t,a.originIsAbsolute=!!n,e.style[sn]="0px 0px",o&&(Fi(o,a,"xOrigin",c,S),Fi(o,a,"yOrigin",u,w),Fi(o,a,"xOffset",f,a.xOffset),Fi(o,a,"yOffset",h,a.yOffset)),e.setAttribute("data-svg-origin",S+" "+w)},ho=function(e,t){var n=e._gsap||new Tm(e);if("x"in n&&!t&&!n.uncache)return n;var r=e.style,s=n.scaleX<0,o="px",a="deg",l=getComputedStyle(e),c=Qn(e,sn)||"0",u,f,h,m,v,_,d,p,x,g,S,w,b,T,C,M,E,D,W,k,K,ee,V,Q,N,ue,pe,ge,Ee,Ge,J,ae;return u=f=h=_=d=p=x=g=S=0,m=v=1,n.svg=!!(e.getCTM&&Hm(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(r[ht]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[ht]!=="none"?l[ht]:"")),r.scale=r.rotate=r.translate="none"),T=Qu(e,n.svg),n.svg&&(n.uncache?(N=e.getBBox(),c=n.xOrigin-N.x+"px "+(n.yOrigin-N.y)+"px",Q=""):Q=!t&&e.getAttribute("data-svg-origin"),ou(e,Q||c,!!Q||n.originIsAbsolute,n.smooth!==!1,T)),w=n.xOrigin||0,b=n.yOrigin||0,T!==fo&&(D=T[0],W=T[1],k=T[2],K=T[3],u=ee=T[4],f=V=T[5],T.length===6?(m=Math.sqrt(D*D+W*W),v=Math.sqrt(K*K+k*k),_=D||W?is(W,D)*pr:0,x=k||K?is(k,K)*pr+_:0,x&&(v*=Math.abs(Math.cos(x*_s))),n.svg&&(u-=w-(w*D+b*k),f-=b-(w*W+b*K))):(ae=T[6],Ge=T[7],pe=T[8],ge=T[9],Ee=T[10],J=T[11],u=T[12],f=T[13],h=T[14],C=is(ae,Ee),d=C*pr,C&&(M=Math.cos(-C),E=Math.sin(-C),Q=ee*M+pe*E,N=V*M+ge*E,ue=ae*M+Ee*E,pe=ee*-E+pe*M,ge=V*-E+ge*M,Ee=ae*-E+Ee*M,J=Ge*-E+J*M,ee=Q,V=N,ae=ue),C=is(-k,Ee),p=C*pr,C&&(M=Math.cos(-C),E=Math.sin(-C),Q=D*M-pe*E,N=W*M-ge*E,ue=k*M-Ee*E,J=K*E+J*M,D=Q,W=N,k=ue),C=is(W,D),_=C*pr,C&&(M=Math.cos(C),E=Math.sin(C),Q=D*M+W*E,N=ee*M+V*E,W=W*M-D*E,V=V*M-ee*E,D=Q,ee=N),d&&Math.abs(d)+Math.abs(_)>359.9&&(d=_=0,p=180-p),m=gt(Math.sqrt(D*D+W*W+k*k)),v=gt(Math.sqrt(V*V+ae*ae)),C=is(ee,V),x=Math.abs(C)>2e-4?C*pr:0,S=J?1/(J<0?-J:J):0),n.svg&&(Q=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!Gm(Qn(e,ht)),Q&&e.setAttribute("transform",Q))),Math.abs(x)>90&&Math.abs(x)<270&&(s?(m*=-1,x+=_<=0?180:-180,_+=_<=0?180:-180):(v*=-1,x+=x<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+o,n.y=f-((n.yPercent=f&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-f)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+o,n.z=h+o,n.scaleX=gt(m),n.scaleY=gt(v),n.rotation=gt(_)+a,n.rotationX=gt(d)+a,n.rotationY=gt(p)+a,n.skewX=x+a,n.skewY=g+a,n.transformPerspective=S+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(r[sn]=Ua(c)),n.xOffset=n.yOffset=0,n.force3D=yn.force3D,n.renderTransform=n.svg?ew:km?Wm:QE,n.uncache=0,n},Ua=function(e){return(e=e.split(" "))[0]+" "+e[1]},Ql=function(e,t,n){var r=Bt(t);return gt(parseFloat(t)+parseFloat(qi(e,"x",n+"px",r)))+r},QE=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,Wm(e,t)},ur="0deg",zs="0px",fr=") ",Wm=function(e,t){var n=t||this,r=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,u=n.rotationY,f=n.rotationX,h=n.skewX,m=n.skewY,v=n.scaleX,_=n.scaleY,d=n.transformPerspective,p=n.force3D,x=n.target,g=n.zOrigin,S="",w=p==="auto"&&e&&e!==1||p===!0;if(g&&(f!==ur||u!==ur)){var b=parseFloat(u)*_s,T=Math.sin(b),C=Math.cos(b),M;b=parseFloat(f)*_s,M=Math.cos(b),o=Ql(x,o,T*M*-g),a=Ql(x,a,-Math.sin(b)*-g),l=Ql(x,l,C*M*-g+g)}d!==zs&&(S+="perspective("+d+fr),(r||s)&&(S+="translate("+r+"%, "+s+"%) "),(w||o!==zs||a!==zs||l!==zs)&&(S+=l!==zs||w?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+fr),c!==ur&&(S+="rotate("+c+fr),u!==ur&&(S+="rotateY("+u+fr),f!==ur&&(S+="rotateX("+f+fr),(h!==ur||m!==ur)&&(S+="skew("+h+", "+m+fr),(v!==1||_!==1)&&(S+="scale("+v+", "+_+fr),x.style[ht]=S||"translate(0, 0)"},ew=function(e,t){var n=t||this,r=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,u=n.skewY,f=n.scaleX,h=n.scaleY,m=n.target,v=n.xOrigin,_=n.yOrigin,d=n.xOffset,p=n.yOffset,x=n.forceCSS,g=parseFloat(o),S=parseFloat(a),w,b,T,C,M;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=_s,c*=_s,w=Math.cos(l)*f,b=Math.sin(l)*f,T=Math.sin(l-c)*-h,C=Math.cos(l-c)*h,c&&(u*=_s,M=Math.tan(c-u),M=Math.sqrt(1+M*M),T*=M,C*=M,u&&(M=Math.tan(u),M=Math.sqrt(1+M*M),w*=M,b*=M)),w=gt(w),b=gt(b),T=gt(T),C=gt(C)):(w=f,C=h,b=T=0),(g&&!~(o+"").indexOf("px")||S&&!~(a+"").indexOf("px"))&&(g=qi(m,"x",o,"px"),S=qi(m,"y",a,"px")),(v||_||d||p)&&(g=gt(g+v-(v*w+_*T)+d),S=gt(S+_-(v*b+_*C)+p)),(r||s)&&(M=m.getBBox(),g=gt(g+r/100*M.width),S=gt(S+s/100*M.height)),M="matrix("+w+","+b+","+T+","+C+","+g+","+S+")",m.setAttribute("transform",M),x&&(m.style[ht]=M)},tw=function(e,t,n,r,s){var o=360,a=Pt(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?pr:1),c=l-r,u=r+c+"deg",f,h;return a&&(f=s.split("_")[1],f==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),f==="cw"&&c<0?c=(c+o*$h)%o-~~(c/o)*o:f==="ccw"&&c>0&&(c=(c-o*$h)%o-~~(c/o)*o)),e._pt=h=new rn(e._pt,t,n,r,c,BE),h.e=u,h.u="deg",e._props.push(n),h},ed=function(e,t){for(var n in t)e[n]=t[n];return e},nw=function(e,t,n){var r=ed({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,u,f,h,m,v;r.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[ht]=t,a=ho(n,1),Ur(n,ht),n.setAttribute("transform",c)):(c=getComputedStyle(n)[ht],o[ht]=t,a=ho(n,1),o[ht]=c);for(l in xi)c=r[l],u=a[l],c!==u&&s.indexOf(l)<0&&(m=Bt(c),v=Bt(u),f=m!==v?qi(n,l,c,v):parseFloat(c),h=parseFloat(u),e._pt=new rn(e._pt,a,l,f,h-f,iu),e._pt.u=v||0,e._props.push(l));ed(a,r)};nn("padding,margin,Width,Radius",function(i,e){var t="Top",n="Right",r="Bottom",s="Left",o=(e<3?[t,n,r,s]:[t+s,t+n,r+n,r+s]).map(function(a){return e<2?i+a:"border"+a+i});Ia[e>1?"border"+i:i]=function(a,l,c,u,f){var h,m;if(arguments.length<4)return h=o.map(function(v){return ui(a,v,c)}),m=h.join(" "),m.split(h[0]).length===5?h[0]:m;h=(u+"").split(" "),m={},o.forEach(function(v,_){return m[v]=h[_]=h[_]||h[(_-1)/2|0]}),a.init(l,m,f)}});var Xm={name:"css",register:su,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,r,s){var o=this._props,a=e.style,l=n.vars.startAt,c,u,f,h,m,v,_,d,p,x,g,S,w,b,T,C;Ku||su(),this.styles=this.styles||Bm(e),C=this.styles.props,this.tween=n;for(_ in t)if(_!=="autoRound"&&(u=t[_],!(pn[_]&&Am(_,t,n,r,e,s)))){if(m=typeof u,v=Ia[_],m==="function"&&(u=u.call(n,r,e,s),m=typeof u),m==="string"&&~u.indexOf("random(")&&(u=lo(u)),v)v(this,e,_,u,n)&&(T=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(_)+"").trim(),u+="",Hi.lastIndex=0,Hi.test(c)||(d=Bt(c),p=Bt(u)),p?d!==p&&(c=qi(e,_,c,p)+p):d&&(u+=d),this.add(a,"setProperty",c,u,r,s,0,0,_),o.push(_),C.push(_,0,a[_]);else if(m!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(n,r,e,s):l[_],Pt(c)&&~c.indexOf("random(")&&(c=lo(c)),Bt(c+"")||c==="auto"||(c+=yn.units[_]||Bt(ui(e,_))||""),(c+"").charAt(1)==="="&&(c=ui(e,_))):c=ui(e,_),h=parseFloat(c),x=m==="string"&&u.charAt(1)==="="&&u.substr(0,2),x&&(u=u.substr(2)),f=parseFloat(u),_ in Kn&&(_==="autoAlpha"&&(h===1&&ui(e,"visibility")==="hidden"&&f&&(h=0),C.push("visibility",0,a.visibility),Fi(this,a,"visibility",h?"inherit":"hidden",f?"inherit":"hidden",!f)),_!=="scale"&&_!=="transform"&&(_=Kn[_],~_.indexOf(",")&&(_=_.split(",")[0]))),g=_ in xi,g){if(this.styles.save(_),S||(w=e._gsap,w.renderTransform&&!t.parseTransform||ho(e,t.parseTransform),b=t.smoothOrigin!==!1&&w.smooth,S=this._pt=new rn(this._pt,a,ht,0,1,w.renderTransform,w,0,-1),S.dep=1),_==="scale")this._pt=new rn(this._pt,w,"scaleY",w.scaleY,(x?ps(w.scaleY,x+f):f)-w.scaleY||0,iu),this._pt.u=0,o.push("scaleY",_),_+="X";else if(_==="transformOrigin"){C.push(sn,0,a[sn]),u=ZE(u),w.svg?ou(e,u,0,b,0,this):(p=parseFloat(u.split(" ")[2])||0,p!==w.zOrigin&&Fi(this,w,"zOrigin",w.zOrigin,p),Fi(this,a,_,Ua(c),Ua(u)));continue}else if(_==="svgOrigin"){ou(e,u,1,b,0,this);continue}else if(_ in Vm){tw(this,w,_,h,x?ps(h,x+u):u);continue}else if(_==="smoothOrigin"){Fi(this,w,"smooth",w.smooth,u);continue}else if(_==="force3D"){w[_]=u;continue}else if(_==="transform"){nw(this,u,e);continue}}else _ in a||(_=Rs(_)||_);if(g||(f||f===0)&&(h||h===0)&&!OE.test(u)&&_ in a)d=(c+"").substr((h+"").length),f||(f=0),p=Bt(u)||(_ in yn.units?yn.units[_]:d),d!==p&&(h=qi(e,_,c,p)),this._pt=new rn(this._pt,g?w:a,_,h,(x?ps(h,x+f):f)-h,!g&&(p==="px"||_==="zIndex")&&t.autoRound!==!1?zE:iu),this._pt.u=p||0,d!==p&&p!=="%"&&(this._pt.b=c,this._pt.r=kE);else if(_ in a)KE.call(this,e,_,c,x?x+u:u);else if(_ in e)this.add(e,_,c||e[_],x?x+u:u,r,s);else if(_!=="parseTransform"){Hu(_,u);continue}g||(_ in a?C.push(_,0,a[_]):C.push(_,1,c||e[_])),o.push(_)}}T&&Im(this)},render:function(e,t){if(t.tween._time||!Zu())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:ui,aliases:Kn,getSetter:function(e,t,n){var r=Kn[t];return r&&r.indexOf(",")<0&&(t=r),t in xi&&t!==sn&&(e._gsap.x||ui(e,"x"))?n&&qh===n?t==="scale"?WE:GE:(qh=n||{})&&(t==="scale"?XE:jE):e.style&&!Bu(e.style[t])?HE:~t.indexOf("-")?VE:$u(e,t)},core:{_removeProperty:Ur,_getMatrix:Qu}};ln.utils.checkPrefix=Rs;ln.core.getStyleSaver=Bm;(function(i,e,t,n){var r=nn(i+","+e+","+t,function(s){xi[s]=1});nn(e,function(s){yn.units[s]="deg",Vm[s]=1}),Kn[r[13]]=i+","+e,nn(n,function(s){var o=s.split(":");Kn[o[1]]=r[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");nn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(i){yn.units[i]="px"});ln.registerPlugin(Xm);var po=ln.registerPlugin(Xm)||ln;po.core.Tween;/*!
 * ScrollToPlugin 3.12.5
 * https://gsap.com
 *
 * @license Copyright 2008-2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for
 * Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
 */let $t,jm,mi,Zn,Vi,qm,$m,ra,Ym=()=>typeof window<"u",Km=()=>$t||Ym()&&($t=window.gsap)&&$t.registerPlugin&&$t,Zm=i=>typeof i=="string",td=i=>typeof i=="function",mo=(i,e)=>{let t=e==="x"?"Width":"Height",n="scroll"+t,r="client"+t;return i===mi||i===Zn||i===Vi?Math.max(Zn[n],Vi[n])-(mi["inner"+t]||Zn[r]||Vi[r]):i[n]-i["offset"+t]},_o=(i,e)=>{let t="scroll"+(e==="x"?"Left":"Top");return i===mi&&(i.pageXOffset!=null?t="page"+e.toUpperCase()+"Offset":i=Zn[t]!=null?Zn:Vi),()=>i[t]},iw=(i,e,t,n)=>{if(td(i)&&(i=i(e,t,n)),typeof i!="object")return Zm(i)&&i!=="max"&&i.charAt(1)!=="="?{x:i,y:i}:{y:i};if(i.nodeType)return{y:i,x:i};{let r={},s;for(s in i)r[s]=s!=="onAutoKill"&&td(i[s])?i[s](e,t,n):i[s];return r}},Jm=(i,e)=>{if(i=qm(i)[0],!i||!i.getBoundingClientRect)return console.warn("scrollTo target doesn't exist. Using 0")||{x:0,y:0};let t=i.getBoundingClientRect(),n=!e||e===mi||e===Vi,r=n?{top:Zn.clientTop-(mi.pageYOffset||Zn.scrollTop||Vi.scrollTop||0),left:Zn.clientLeft-(mi.pageXOffset||Zn.scrollLeft||Vi.scrollLeft||0)}:e.getBoundingClientRect(),s={x:t.left-r.left,y:t.top-r.top};return!n&&e&&(s.x+=_o(e,"x")(),s.y+=_o(e,"y")()),s},nd=(i,e,t,n,r)=>!isNaN(i)&&typeof i!="object"?parseFloat(i)-r:Zm(i)&&i.charAt(1)==="="?parseFloat(i.substr(2))*(i.charAt(0)==="-"?-1:1)+n-r:i==="max"?mo(e,t)-r:Math.min(mo(e,t),Jm(i,e)[t]-r),id=()=>{$t=Km(),Ym()&&$t&&typeof document<"u"&&document.body&&(mi=window,Vi=document.body,Zn=document.documentElement,qm=$t.utils.toArray,$t.config({autoKillThreshold:7}),$m=$t.config(),jm=1)};const Is={version:"3.12.5",name:"scrollTo",rawVars:1,register(i){$t=i,id()},init(i,e,t,n,r){jm||id();let s=this,o=$t.getProperty(i,"scrollSnapType");s.isWin=i===mi,s.target=i,s.tween=t,e=iw(e,n,i,r),s.vars=e,s.autoKill=!!e.autoKill,s.getX=_o(i,"x"),s.getY=_o(i,"y"),s.x=s.xPrev=s.getX(),s.y=s.yPrev=s.getY(),ra||(ra=$t.core.globals().ScrollTrigger),$t.getProperty(i,"scrollBehavior")==="smooth"&&$t.set(i,{scrollBehavior:"auto"}),o&&o!=="none"&&(s.snap=1,s.snapInline=i.style.scrollSnapType,i.style.scrollSnapType="none"),e.x!=null?(s.add(s,"x",s.x,nd(e.x,i,"x",s.x,e.offsetX||0),n,r),s._props.push("scrollTo_x")):s.skipX=1,e.y!=null?(s.add(s,"y",s.y,nd(e.y,i,"y",s.y,e.offsetY||0),n,r),s._props.push("scrollTo_y")):s.skipY=1},render(i,e){let t=e._pt,{target:n,tween:r,autoKill:s,xPrev:o,yPrev:a,isWin:l,snap:c,snapInline:u}=e,f,h,m,v,_;for(;t;)t.r(i,t.d),t=t._next;f=l||!e.skipX?e.getX():o,h=l||!e.skipY?e.getY():a,m=h-a,v=f-o,_=$m.autoKillThreshold,e.x<0&&(e.x=0),e.y<0&&(e.y=0),s&&(!e.skipX&&(v>_||v<-_)&&f<mo(n,"x")&&(e.skipX=1),!e.skipY&&(m>_||m<-_)&&h<mo(n,"y")&&(e.skipY=1),e.skipX&&e.skipY&&(r.kill(),e.vars.onAutoKill&&e.vars.onAutoKill.apply(r,e.vars.onAutoKillParams||[]))),l?mi.scrollTo(e.skipX?f:e.x,e.skipY?h:e.y):(e.skipY||(n.scrollTop=e.y),e.skipX||(n.scrollLeft=e.x)),c&&(i===1||i===0)&&(h=n.scrollTop,f=n.scrollLeft,u?n.style.scrollSnapType=u:n.style.removeProperty("scroll-snap-type"),n.scrollTop=h+1,n.scrollLeft=f+1,n.scrollTop=h,n.scrollLeft=f),e.xPrev=e.x,e.yPrev=e.y,ra&&ra.update()},kill(i){let e=i==="scrollTo",t=this._props.indexOf(i);return(e||i==="scrollTo_x")&&(this.skipX=1),(e||i==="scrollTo_y")&&(this.skipY=1),t>-1&&this._props.splice(t,1),!this._props.length}};Is.max=mo;Is.getOffset=Jm;Is.buildGetter=_o;Km()&&$t.registerPlugin(Is);const ot=i=>(Bd("data-v-b35f10db"),i=i(),kd(),i),rw={class:"fixed left-0 top-0 h-full sidebar flex flex-col items-center justify-center space-y-4"},sw={id:"start",class:"section"},ow={class:"text-5xl font-bold uppercase"},aw=ot(()=>_e("p",{class:"text-2xl opacity-90 leading-tight"},"Creative Developer",-1)),lw=ot(()=>_e("div",{class:"leading-tight opacity-80 flex flex-col space-y-3"},[_e("p",null,"👋 Thanks for stopping by!"),_e("p",null," I feel very lucky to have found the field of web development, where logical rigor flows alongside creative expression. "),_e("p",null," I'm currently working as a front-end developer in Minneapolis. I love being with my dog, playing music, and exploring the outdoors. "),_e("p",null,"Scroll on to learn more about my journey in software...")],-1)),cw={id:"stars",class:"section"},uw=ot(()=>_e("p",{class:"text-5xl font-bold uppercase"},"the stars",-1)),fw=ot(()=>_e("p",{class:"text-2xl font-normal"},"Beginnings",-1)),hw={class:"leading-tight opacity-80 flex flex-col space-y-3"},dw=ot(()=>_e("p",null," ✨ My educational journey began with philosophy and mathematics. In a way, both of these romances began with the stars. ",-1)),pw={key:0},mw={key:1},_w={key:2},gw={id:"mountains",class:"section"},vw=ot(()=>_e("p",{class:"text-5xl font-bold uppercase"},"Mountains",-1)),xw=ot(()=>_e("p",{class:"text-2xl"},"A rocky ascent",-1)),yw=ot(()=>_e("p",null," ⛰️ Learning is a lot like climbing mountains. Fortunately not too alike, because I am terrified of heights. ",-1)),Sw={key:0},Mw={key:1},bw={id:"forests",class:"section"},Ew=ot(()=>_e("p",{class:"text-5xl font-bold uppercase"},"Forests",-1)),ww=ot(()=>_e("p",{class:"text-2xl"},"Growth, and finding patterns",-1)),Tw={key:0,class:"text-md leading-tight"},Aw={key:1},Rw={key:2},Cw=ot(()=>_e("p",null,"Let the tendrils of our imaginations guide us.",-1)),Pw={id:"villages",class:"section relative"},Lw=ot(()=>_e("p",{class:"text-5xl font-bold uppercase"},"Villages",-1)),Dw=ot(()=>_e("p",{class:"text-2xl"},"The need for community",-1)),Iw=ot(()=>_e("p",null," 🏛️ No one accomplishes anything alone. I am so grateful for my girlfriend Malika, our dog Apollo, our friends and family. ",-1)),Uw={key:0},Fw={id:"tidepools",class:"section"},Nw=ot(()=>_e("p",{class:"text-5xl font-bold uppercase"},"Tide Pools",-1)),Ow=ot(()=>_e("p",{class:"text-2xl"},"Microcosms, tiny worlds",-1)),Bw=ot(()=>_e("p",null,"🔍 I love exploring microcosms, niches, small obsessions.",-1)),kw={key:0},zw=ot(()=>_e("a",{class:"p-link",href:"https://github.com/zackstout/Music-Theory-Guitar"},"music theory",-1)),Hw=ot(()=>_e("a",{class:"p-link",href:"https://github.com/zackstout/bard"},"Shakespeare",-1)),Vw=ot(()=>_e("i",null,"Sonnets to Orpheus",-1)),Gw={key:1},Ww=ot(()=>_e("a",{class:"p-link",href:"https://github.com/zackstout/learn-flags"},"Flags of the world",-1)),Xw=ot(()=>_e("a",{class:"p-link",href:"https://github.com/zackstout/three-shaders"},"WebGL and shaders",-1)),jw=ot(()=>_e("a",{class:"p-link",href:"https://github.com/zackstout/aoc-2023"},"competitive coding",-1)),qw={key:2},$w={id:"depths",class:"section mb-64"},Yw=ot(()=>_e("p",{class:"text-5xl font-bold uppercase"},"The Depths",-1)),Kw=ot(()=>_e("p",{class:"text-2xl"},"Diving below",-1)),Zw=ot(()=>_e("p",{class:"text-md leading-tight"}," 🤿 One of my greatest joys has been learning to scuba dive. It is incredible to explore coral reefs. Corals exhibit amazing patterns, and fish are so fun to swim with. Underwater, I have learned to truly relax and perceive my surroundings. ",-1)),Jw={key:0},Qw=ot(()=>_e("p",{class:"pt-24"},"...the light will return.",-1)),eT=Ln({__name:"Journey",setup(i){po.registerPlugin(Is);const e=It(null),t=It(null),n=It(0);function r(l){const c=e.value?.getBoundingClientRect().height;n.value=l.target?.scrollTop/c}const s="Zack Stout".toUpperCase().split(""),o=window.innerWidth<500;function a(l){po.to(t.value,{scrollTo:`#${l}`})}return Zi(()=>{dp.on("scrollTop",()=>{a("start")})}),(l,c)=>(je(),Ke(Xt,null,[kt(Vb,{progress:n.value},null,8,["progress"]),_e("div",{class:"w-full overflow-scroll absolute inset-0 z-10",ref_key:"scrollWrapper",ref:t,onScroll:r},[_e("div",rw,[_e("div",{class:"icon",onClick:c[0]||(c[0]=u=>a("stars"))},"✨"),_e("div",{class:"icon",onClick:c[1]||(c[1]=u=>a("mountains"))},"⛰️"),_e("div",{class:"icon",onClick:c[2]||(c[2]=u=>a("forests"))},"🌳"),_e("div",{class:"icon",onClick:c[3]||(c[3]=u=>a("villages"))},"🏛️"),_e("div",{class:"icon",onClick:c[4]||(c[4]=u=>a("tidepools"))},"🔍"),_e("div",{class:"icon",onClick:c[5]||(c[5]=u=>a("depths"))},"🤿")]),_e("div",{class:"flex relative items-start justify-start flex-col w-1/2 content-container pb-[50vh]",ref_key:"mainContent",ref:e},[_e("div",sw,[_e("p",ow,rs(Ld(s).join("")),1),aw,lw]),_e("div",cw,[uw,fw,_e("div",hw,[dw,o?fn("",!0):(je(),Ke("p",pw," The night sky inspires wonder. It leads to mystery and myth. ")),o?fn("",!0):(je(),Ke("p",mw," But it also invites analysis: we can chart the orbits of celestial bodies -- gorgeous conic sections -- with mathematical precision. ")),o?fn("",!0):(je(),Ke("p",_w," The first time I wrote the code to make a circle move in a perfect parabolic path across the screen, I was choked with awe. "))])]),_e("div",gw,[vw,xw,yw,o?fn("",!0):(je(),Ke("p",Sw," You stumble and slide, but you earn each new vista. As you ascend, new pathways open up. ")),o?fn("",!0):(je(),Ke("p",Mw," I love to learn, and learning to code (at boot camp, on my own, and then on the job) has been no exception. I thrill at drinking in new sights, and new ways of seeing. "))]),_e("div",bw,[Ew,ww,o?fn("",!0):(je(),Ke("p",Tw," 🌳 I love trees: earth-rooted, but reaching toward the sky, gulping sunlight and radiating leaves. And I love forests -- systems of interconnected components, each part playing its role in harmony with the others. ")),o?fn("",!0):(je(),Ke("p",Aw," Software development is kind of like what I imagine managing a forest to be like. You encourage growth here, burn dead areas away there, discourage littering. ")),o?fn("",!0):(je(),Ke("p",Rw," But in software we don't have to choose between lumber and the forest. The functional experience can be infused with beauty. ")),Cw]),_e("div",Pw,[Lw,Dw,Iw,o?fn("",!0):(je(),Ke("p",Uw," I am grateful to work with dedicated and passionate people. I love solving problems and refining ideas with others. "))]),_e("div",Fw,[Nw,Ow,Bw,o?fn("",!0):(je(),Ke("p",kw,[Ci(" I love "),zw,Ci(" and "),Hw,Ci(", Greek tragedy and geometric proofs, Renaissance painting history, seabird identification, gardening and hiking and "),Vw,Ci(". ")])),o?fn("",!0):(je(),Ke("p",Gw,[Ww,Ci(", checkmating patterns, "),Xw,Ci(", tilings of the plane, "),jw,Ci(", generative art. I love to get lost in small worlds, making connections and building an understanding that I can inhabit. ")])),o?fn("",!0):(je(),Ke("p",qw," (I also love real tide pools! You never know what you'll find. Each community makes a harmonious whole.) "))]),_e("div",$w,[Yw,Kw,Zw,o?fn("",!0):(je(),Ke("p",Jw," What lies ahead? What slumbers in the depths? All we can do is trust that in our darkest moments... ")),Qw]),_e("div",{class:"absolute bottom-16 rounded-md border border-white px-3 py-1 opacity-80 hover:opacity-100 cursor-pointer",onClick:c[6]||(c[6]=u=>a("start"))}," Return to Top ")],512)],544)],64))}}),rd=Ps(eT,[["__scopeId","data-v-b35f10db"]]),tT=""+new URL("1-dB0US39I.jpg",import.meta.url).href,nT=""+new URL("5-DtGb-zdx.jpeg",import.meta.url).href,iT=""+new URL("6-D9m-ARYI.jpeg",import.meta.url).href;var sd=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function rT(i){return i&&i.__esModule&&Object.prototype.hasOwnProperty.call(i,"default")?i.default:i}var Qm={exports:{}};(function(i){var e=typeof window<"u"?window:typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope?self:{};/**
 * Prism: Lightweight, robust, elegant syntax highlighting
 *
 * @license MIT <https://opensource.org/licenses/MIT>
 * @author Lea Verou <https://lea.verou.me>
 * @namespace
 * @public
 */var t=function(n){var r=/(?:^|\s)lang(?:uage)?-([\w-]+)(?=\s|$)/i,s=0,o={},a={manual:n.Prism&&n.Prism.manual,disableWorkerMessageHandler:n.Prism&&n.Prism.disableWorkerMessageHandler,util:{encode:function x(g){return g instanceof l?new l(g.type,x(g.content),g.alias):Array.isArray(g)?g.map(x):g.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/\u00a0/g," ")},type:function(x){return Object.prototype.toString.call(x).slice(8,-1)},objId:function(x){return x.__id||Object.defineProperty(x,"__id",{value:++s}),x.__id},clone:function x(g,S){S=S||{};var w,b;switch(a.util.type(g)){case"Object":if(b=a.util.objId(g),S[b])return S[b];w={},S[b]=w;for(var T in g)g.hasOwnProperty(T)&&(w[T]=x(g[T],S));return w;case"Array":return b=a.util.objId(g),S[b]?S[b]:(w=[],S[b]=w,g.forEach(function(C,M){w[M]=x(C,S)}),w);default:return g}},getLanguage:function(x){for(;x;){var g=r.exec(x.className);if(g)return g[1].toLowerCase();x=x.parentElement}return"none"},setLanguage:function(x,g){x.className=x.className.replace(RegExp(r,"gi"),""),x.classList.add("language-"+g)},currentScript:function(){if(typeof document>"u")return null;if(document.currentScript&&document.currentScript.tagName==="SCRIPT")return document.currentScript;try{throw new Error}catch(w){var x=(/at [^(\r\n]*\((.*):[^:]+:[^:]+\)$/i.exec(w.stack)||[])[1];if(x){var g=document.getElementsByTagName("script");for(var S in g)if(g[S].src==x)return g[S]}return null}},isActive:function(x,g,S){for(var w="no-"+g;x;){var b=x.classList;if(b.contains(g))return!0;if(b.contains(w))return!1;x=x.parentElement}return!!S}},languages:{plain:o,plaintext:o,text:o,txt:o,extend:function(x,g){var S=a.util.clone(a.languages[x]);for(var w in g)S[w]=g[w];return S},insertBefore:function(x,g,S,w){w=w||a.languages;var b=w[x],T={};for(var C in b)if(b.hasOwnProperty(C)){if(C==g)for(var M in S)S.hasOwnProperty(M)&&(T[M]=S[M]);S.hasOwnProperty(C)||(T[C]=b[C])}var E=w[x];return w[x]=T,a.languages.DFS(a.languages,function(D,W){W===E&&D!=x&&(this[D]=T)}),T},DFS:function x(g,S,w,b){b=b||{};var T=a.util.objId;for(var C in g)if(g.hasOwnProperty(C)){S.call(g,C,g[C],w||C);var M=g[C],E=a.util.type(M);E==="Object"&&!b[T(M)]?(b[T(M)]=!0,x(M,S,null,b)):E==="Array"&&!b[T(M)]&&(b[T(M)]=!0,x(M,S,C,b))}}},plugins:{},highlightAll:function(x,g){a.highlightAllUnder(document,x,g)},highlightAllUnder:function(x,g,S){var w={callback:S,container:x,selector:'code[class*="language-"], [class*="language-"] code, code[class*="lang-"], [class*="lang-"] code'};a.hooks.run("before-highlightall",w),w.elements=Array.prototype.slice.apply(w.container.querySelectorAll(w.selector)),a.hooks.run("before-all-elements-highlight",w);for(var b=0,T;T=w.elements[b++];)a.highlightElement(T,g===!0,w.callback)},highlightElement:function(x,g,S){var w=a.util.getLanguage(x),b=a.languages[w];a.util.setLanguage(x,w);var T=x.parentElement;T&&T.nodeName.toLowerCase()==="pre"&&a.util.setLanguage(T,w);var C=x.textContent,M={element:x,language:w,grammar:b,code:C};function E(W){M.highlightedCode=W,a.hooks.run("before-insert",M),M.element.innerHTML=M.highlightedCode,a.hooks.run("after-highlight",M),a.hooks.run("complete",M),S&&S.call(M.element)}if(a.hooks.run("before-sanity-check",M),T=M.element.parentElement,T&&T.nodeName.toLowerCase()==="pre"&&!T.hasAttribute("tabindex")&&T.setAttribute("tabindex","0"),!M.code){a.hooks.run("complete",M),S&&S.call(M.element);return}if(a.hooks.run("before-highlight",M),!M.grammar){E(a.util.encode(M.code));return}if(g&&n.Worker){var D=new Worker(a.filename);D.onmessage=function(W){E(W.data)},D.postMessage(JSON.stringify({language:M.language,code:M.code,immediateClose:!0}))}else E(a.highlight(M.code,M.grammar,M.language))},highlight:function(x,g,S){var w={code:x,grammar:g,language:S};if(a.hooks.run("before-tokenize",w),!w.grammar)throw new Error('The language "'+w.language+'" has no grammar.');return w.tokens=a.tokenize(w.code,w.grammar),a.hooks.run("after-tokenize",w),l.stringify(a.util.encode(w.tokens),w.language)},tokenize:function(x,g){var S=g.rest;if(S){for(var w in S)g[w]=S[w];delete g.rest}var b=new f;return h(b,b.head,x),u(x,b,g,b.head,0),v(b)},hooks:{all:{},add:function(x,g){var S=a.hooks.all;S[x]=S[x]||[],S[x].push(g)},run:function(x,g){var S=a.hooks.all[x];if(!(!S||!S.length))for(var w=0,b;b=S[w++];)b(g)}},Token:l};n.Prism=a;function l(x,g,S,w){this.type=x,this.content=g,this.alias=S,this.length=(w||"").length|0}l.stringify=function x(g,S){if(typeof g=="string")return g;if(Array.isArray(g)){var w="";return g.forEach(function(E){w+=x(E,S)}),w}var b={type:g.type,content:x(g.content,S),tag:"span",classes:["token",g.type],attributes:{},language:S},T=g.alias;T&&(Array.isArray(T)?Array.prototype.push.apply(b.classes,T):b.classes.push(T)),a.hooks.run("wrap",b);var C="";for(var M in b.attributes)C+=" "+M+'="'+(b.attributes[M]||"").replace(/"/g,"&quot;")+'"';return"<"+b.tag+' class="'+b.classes.join(" ")+'"'+C+">"+b.content+"</"+b.tag+">"};function c(x,g,S,w){x.lastIndex=g;var b=x.exec(S);if(b&&w&&b[1]){var T=b[1].length;b.index+=T,b[0]=b[0].slice(T)}return b}function u(x,g,S,w,b,T){for(var C in S)if(!(!S.hasOwnProperty(C)||!S[C])){var M=S[C];M=Array.isArray(M)?M:[M];for(var E=0;E<M.length;++E){if(T&&T.cause==C+","+E)return;var D=M[E],W=D.inside,k=!!D.lookbehind,K=!!D.greedy,ee=D.alias;if(K&&!D.pattern.global){var V=D.pattern.toString().match(/[imsuy]*$/)[0];D.pattern=RegExp(D.pattern.source,V+"g")}for(var Q=D.pattern||D,N=w.next,ue=b;N!==g.tail&&!(T&&ue>=T.reach);ue+=N.value.length,N=N.next){var pe=N.value;if(g.length>x.length)return;if(!(pe instanceof l)){var ge=1,Ee;if(K){if(Ee=c(Q,ue,x,k),!Ee||Ee.index>=x.length)break;var ye=Ee.index,Ge=Ee.index+Ee[0].length,J=ue;for(J+=N.value.length;ye>=J;)N=N.next,J+=N.value.length;if(J-=N.value.length,ue=J,N.value instanceof l)continue;for(var ae=N;ae!==g.tail&&(J<Ge||typeof ae.value=="string");ae=ae.next)ge++,J+=ae.value.length;ge--,pe=x.slice(ue,J),Ee.index-=ue}else if(Ee=c(Q,0,pe,k),!Ee)continue;var ye=Ee.index,xe=Ee[0],Pe=pe.slice(0,ye),Oe=pe.slice(ye+xe.length),Ue=ue+pe.length;T&&Ue>T.reach&&(T.reach=Ue);var Ze=N.prev;Pe&&(Ze=h(g,Ze,Pe),ue+=Pe.length),m(g,Ze,ge);var U=new l(C,W?a.tokenize(xe,W):xe,ee,xe);if(N=h(g,Ze,U),Oe&&h(g,N,Oe),ge>1){var P={cause:C+","+E,reach:Ue};u(x,g,S,N.prev,ue,P),T&&P.reach>T.reach&&(T.reach=P.reach)}}}}}}function f(){var x={value:null,prev:null,next:null},g={value:null,prev:x,next:null};x.next=g,this.head=x,this.tail=g,this.length=0}function h(x,g,S){var w=g.next,b={value:S,prev:g,next:w};return g.next=b,w.prev=b,x.length++,b}function m(x,g,S){for(var w=g.next,b=0;b<S&&w!==x.tail;b++)w=w.next;g.next=w,w.prev=g,x.length-=b}function v(x){for(var g=[],S=x.head.next;S!==x.tail;)g.push(S.value),S=S.next;return g}if(!n.document)return n.addEventListener&&(a.disableWorkerMessageHandler||n.addEventListener("message",function(x){var g=JSON.parse(x.data),S=g.language,w=g.code,b=g.immediateClose;n.postMessage(a.highlight(w,a.languages[S],S)),b&&n.close()},!1)),a;var _=a.util.currentScript();_&&(a.filename=_.src,_.hasAttribute("data-manual")&&(a.manual=!0));function d(){a.manual||a.highlightAll()}if(!a.manual){var p=document.readyState;p==="loading"||p==="interactive"&&_&&_.defer?document.addEventListener("DOMContentLoaded",d):window.requestAnimationFrame?window.requestAnimationFrame(d):window.setTimeout(d,16)}return a}(e);i.exports&&(i.exports=t),typeof sd<"u"&&(sd.Prism=t),t.languages.markup={comment:{pattern:/<!--(?:(?!<!--)[\s\S])*?-->/,greedy:!0},prolog:{pattern:/<\?[\s\S]+?\?>/,greedy:!0},doctype:{pattern:/<!DOCTYPE(?:[^>"'[\]]|"[^"]*"|'[^']*')+(?:\[(?:[^<"'\]]|"[^"]*"|'[^']*'|<(?!!--)|<!--(?:[^-]|-(?!->))*-->)*\]\s*)?>/i,greedy:!0,inside:{"internal-subset":{pattern:/(^[^\[]*\[)[\s\S]+(?=\]>$)/,lookbehind:!0,greedy:!0,inside:null},string:{pattern:/"[^"]*"|'[^']*'/,greedy:!0},punctuation:/^<!|>$|[[\]]/,"doctype-tag":/^DOCTYPE/i,name:/[^\s<>'"]+/}},cdata:{pattern:/<!\[CDATA\[[\s\S]*?\]\]>/i,greedy:!0},tag:{pattern:/<\/?(?!\d)[^\s>\/=$<%]+(?:\s(?:\s*[^\s>\/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s'">=]+(?=[\s>]))|(?=[\s/>])))+)?\s*\/?>/,greedy:!0,inside:{tag:{pattern:/^<\/?[^\s>\/]+/,inside:{punctuation:/^<\/?/,namespace:/^[^\s>\/:]+:/}},"special-attr":[],"attr-value":{pattern:/=\s*(?:"[^"]*"|'[^']*'|[^\s'">=]+)/,inside:{punctuation:[{pattern:/^=/,alias:"attr-equals"},{pattern:/^(\s*)["']|["']$/,lookbehind:!0}]}},punctuation:/\/?>/,"attr-name":{pattern:/[^\s>\/]+/,inside:{namespace:/^[^\s>\/:]+:/}}}},entity:[{pattern:/&[\da-z]{1,8};/i,alias:"named-entity"},/&#x?[\da-f]{1,8};/i]},t.languages.markup.tag.inside["attr-value"].inside.entity=t.languages.markup.entity,t.languages.markup.doctype.inside["internal-subset"].inside=t.languages.markup,t.hooks.add("wrap",function(n){n.type==="entity"&&(n.attributes.title=n.content.replace(/&amp;/,"&"))}),Object.defineProperty(t.languages.markup.tag,"addInlined",{value:function(r,s){var o={};o["language-"+s]={pattern:/(^<!\[CDATA\[)[\s\S]+?(?=\]\]>$)/i,lookbehind:!0,inside:t.languages[s]},o.cdata=/^<!\[CDATA\[|\]\]>$/i;var a={"included-cdata":{pattern:/<!\[CDATA\[[\s\S]*?\]\]>/i,inside:o}};a["language-"+s]={pattern:/[\s\S]+/,inside:t.languages[s]};var l={};l[r]={pattern:RegExp(/(<__[^>]*>)(?:<!\[CDATA\[(?:[^\]]|\](?!\]>))*\]\]>|(?!<!\[CDATA\[)[\s\S])*?(?=<\/__>)/.source.replace(/__/g,function(){return r}),"i"),lookbehind:!0,greedy:!0,inside:a},t.languages.insertBefore("markup","cdata",l)}}),Object.defineProperty(t.languages.markup.tag,"addAttribute",{value:function(n,r){t.languages.markup.tag.inside["special-attr"].push({pattern:RegExp(/(^|["'\s])/.source+"(?:"+n+")"+/\s*=\s*(?:"[^"]*"|'[^']*'|[^\s'">=]+(?=[\s>]))/.source,"i"),lookbehind:!0,inside:{"attr-name":/^[^\s=]+/,"attr-value":{pattern:/=[\s\S]+/,inside:{value:{pattern:/(^=\s*(["']|(?!["'])))\S[\s\S]*(?=\2$)/,lookbehind:!0,alias:[r,"language-"+r],inside:t.languages[r]},punctuation:[{pattern:/^=/,alias:"attr-equals"},/"|'/]}}}})}}),t.languages.html=t.languages.markup,t.languages.mathml=t.languages.markup,t.languages.svg=t.languages.markup,t.languages.xml=t.languages.extend("markup",{}),t.languages.ssml=t.languages.xml,t.languages.atom=t.languages.xml,t.languages.rss=t.languages.xml,function(n){var r=/(?:"(?:\\(?:\r\n|[\s\S])|[^"\\\r\n])*"|'(?:\\(?:\r\n|[\s\S])|[^'\\\r\n])*')/;n.languages.css={comment:/\/\*[\s\S]*?\*\//,atrule:{pattern:RegExp("@[\\w-](?:"+/[^;{\s"']|\s+(?!\s)/.source+"|"+r.source+")*?"+/(?:;|(?=\s*\{))/.source),inside:{rule:/^@[\w-]+/,"selector-function-argument":{pattern:/(\bselector\s*\(\s*(?![\s)]))(?:[^()\s]|\s+(?![\s)])|\((?:[^()]|\([^()]*\))*\))+(?=\s*\))/,lookbehind:!0,alias:"selector"},keyword:{pattern:/(^|[^\w-])(?:and|not|only|or)(?![\w-])/,lookbehind:!0}}},url:{pattern:RegExp("\\burl\\((?:"+r.source+"|"+/(?:[^\\\r\n()"']|\\[\s\S])*/.source+")\\)","i"),greedy:!0,inside:{function:/^url/i,punctuation:/^\(|\)$/,string:{pattern:RegExp("^"+r.source+"$"),alias:"url"}}},selector:{pattern:RegExp(`(^|[{}\\s])[^{}\\s](?:[^{};"'\\s]|\\s+(?![\\s{])|`+r.source+")*(?=\\s*\\{)"),lookbehind:!0},string:{pattern:r,greedy:!0},property:{pattern:/(^|[^-\w\xA0-\uFFFF])(?!\s)[-_a-z\xA0-\uFFFF](?:(?!\s)[-\w\xA0-\uFFFF])*(?=\s*:)/i,lookbehind:!0},important:/!important\b/i,function:{pattern:/(^|[^-a-z0-9])[-a-z0-9]+(?=\()/i,lookbehind:!0},punctuation:/[(){};:,]/},n.languages.css.atrule.inside.rest=n.languages.css;var s=n.languages.markup;s&&(s.tag.addInlined("style","css"),s.tag.addAttribute("style","css"))}(t),t.languages.clike={comment:[{pattern:/(^|[^\\])\/\*[\s\S]*?(?:\*\/|$)/,lookbehind:!0,greedy:!0},{pattern:/(^|[^\\:])\/\/.*/,lookbehind:!0,greedy:!0}],string:{pattern:/(["'])(?:\\(?:\r\n|[\s\S])|(?!\1)[^\\\r\n])*\1/,greedy:!0},"class-name":{pattern:/(\b(?:class|extends|implements|instanceof|interface|new|trait)\s+|\bcatch\s+\()[\w.\\]+/i,lookbehind:!0,inside:{punctuation:/[.\\]/}},keyword:/\b(?:break|catch|continue|do|else|finally|for|function|if|in|instanceof|new|null|return|throw|try|while)\b/,boolean:/\b(?:false|true)\b/,function:/\b\w+(?=\()/,number:/\b0x[\da-f]+\b|(?:\b\d+(?:\.\d*)?|\B\.\d+)(?:e[+-]?\d+)?/i,operator:/[<>]=?|[!=]=?=?|--?|\+\+?|&&?|\|\|?|[?*/~^%]/,punctuation:/[{}[\];(),.:]/},t.languages.javascript=t.languages.extend("clike",{"class-name":[t.languages.clike["class-name"],{pattern:/(^|[^$\w\xA0-\uFFFF])(?!\s)[_$A-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\.(?:constructor|prototype))/,lookbehind:!0}],keyword:[{pattern:/((?:^|\})\s*)catch\b/,lookbehind:!0},{pattern:/(^|[^.]|\.\.\.\s*)\b(?:as|assert(?=\s*\{)|async(?=\s*(?:function\b|\(|[$\w\xA0-\uFFFF]|$))|await|break|case|class|const|continue|debugger|default|delete|do|else|enum|export|extends|finally(?=\s*(?:\{|$))|for|from(?=\s*(?:['"]|$))|function|(?:get|set)(?=\s*(?:[#\[$\w\xA0-\uFFFF]|$))|if|implements|import|in|instanceof|interface|let|new|null|of|package|private|protected|public|return|static|super|switch|this|throw|try|typeof|undefined|var|void|while|with|yield)\b/,lookbehind:!0}],function:/#?(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*(?:\.\s*(?:apply|bind|call)\s*)?\()/,number:{pattern:RegExp(/(^|[^\w$])/.source+"(?:"+(/NaN|Infinity/.source+"|"+/0[bB][01]+(?:_[01]+)*n?/.source+"|"+/0[oO][0-7]+(?:_[0-7]+)*n?/.source+"|"+/0[xX][\dA-Fa-f]+(?:_[\dA-Fa-f]+)*n?/.source+"|"+/\d+(?:_\d+)*n/.source+"|"+/(?:\d+(?:_\d+)*(?:\.(?:\d+(?:_\d+)*)?)?|\.\d+(?:_\d+)*)(?:[Ee][+-]?\d+(?:_\d+)*)?/.source)+")"+/(?![\w$])/.source),lookbehind:!0},operator:/--|\+\+|\*\*=?|=>|&&=?|\|\|=?|[!=]==|<<=?|>>>?=?|[-+*/%&|^!=<>]=?|\.{3}|\?\?=?|\?\.?|[~:]/}),t.languages.javascript["class-name"][0].pattern=/(\b(?:class|extends|implements|instanceof|interface|new)\s+)[\w.\\]+/,t.languages.insertBefore("javascript","keyword",{regex:{pattern:RegExp(/((?:^|[^$\w\xA0-\uFFFF."'\])\s]|\b(?:return|yield))\s*)/.source+/\//.source+"(?:"+/(?:\[(?:[^\]\\\r\n]|\\.)*\]|\\.|[^/\\\[\r\n])+\/[dgimyus]{0,7}/.source+"|"+/(?:\[(?:[^[\]\\\r\n]|\\.|\[(?:[^[\]\\\r\n]|\\.|\[(?:[^[\]\\\r\n]|\\.)*\])*\])*\]|\\.|[^/\\\[\r\n])+\/[dgimyus]{0,7}v[dgimyus]{0,7}/.source+")"+/(?=(?:\s|\/\*(?:[^*]|\*(?!\/))*\*\/)*(?:$|[\r\n,.;:})\]]|\/\/))/.source),lookbehind:!0,greedy:!0,inside:{"regex-source":{pattern:/^(\/)[\s\S]+(?=\/[a-z]*$)/,lookbehind:!0,alias:"language-regex",inside:t.languages.regex},"regex-delimiter":/^\/|\/$/,"regex-flags":/^[a-z]+$/}},"function-variable":{pattern:/#?(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*[=:]\s*(?:async\s*)?(?:\bfunction\b|(?:\((?:[^()]|\([^()]*\))*\)|(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*)\s*=>))/,alias:"function"},parameter:[{pattern:/(function(?:\s+(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*)?\s*\(\s*)(?!\s)(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\))/,lookbehind:!0,inside:t.languages.javascript},{pattern:/(^|[^$\w\xA0-\uFFFF])(?!\s)[_$a-z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*=>)/i,lookbehind:!0,inside:t.languages.javascript},{pattern:/(\(\s*)(?!\s)(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\)\s*=>)/,lookbehind:!0,inside:t.languages.javascript},{pattern:/((?:\b|\s|^)(?!(?:as|async|await|break|case|catch|class|const|continue|debugger|default|delete|do|else|enum|export|extends|finally|for|from|function|get|if|implements|import|in|instanceof|interface|let|new|null|of|package|private|protected|public|return|set|static|super|switch|this|throw|try|typeof|undefined|var|void|while|with|yield)(?![$\w\xA0-\uFFFF]))(?:(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*\s*)\(\s*|\]\s*\(\s*)(?!\s)(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\)\s*\{)/,lookbehind:!0,inside:t.languages.javascript}],constant:/\b[A-Z](?:[A-Z_]|\dx?)*\b/}),t.languages.insertBefore("javascript","string",{hashbang:{pattern:/^#!.*/,greedy:!0,alias:"comment"},"template-string":{pattern:/`(?:\\[\s\S]|\$\{(?:[^{}]|\{(?:[^{}]|\{[^}]*\})*\})+\}|(?!\$\{)[^\\`])*`/,greedy:!0,inside:{"template-punctuation":{pattern:/^`|`$/,alias:"string"},interpolation:{pattern:/((?:^|[^\\])(?:\\{2})*)\$\{(?:[^{}]|\{(?:[^{}]|\{[^}]*\})*\})+\}/,lookbehind:!0,inside:{"interpolation-punctuation":{pattern:/^\$\{|\}$/,alias:"punctuation"},rest:t.languages.javascript}},string:/[\s\S]+/}},"string-property":{pattern:/((?:^|[,{])[ \t]*)(["'])(?:\\(?:\r\n|[\s\S])|(?!\2)[^\\\r\n])*\2(?=\s*:)/m,lookbehind:!0,greedy:!0,alias:"property"}}),t.languages.insertBefore("javascript","operator",{"literal-property":{pattern:/((?:^|[,{])[ \t]*)(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*:)/m,lookbehind:!0,alias:"property"}}),t.languages.markup&&(t.languages.markup.tag.addInlined("script","javascript"),t.languages.markup.tag.addAttribute(/on(?:abort|blur|change|click|composition(?:end|start|update)|dblclick|error|focus(?:in|out)?|key(?:down|up)|load|mouse(?:down|enter|leave|move|out|over|up)|reset|resize|scroll|select|slotchange|submit|unload|wheel)/.source,"javascript")),t.languages.js=t.languages.javascript,function(){if(typeof t>"u"||typeof document>"u")return;Element.prototype.matches||(Element.prototype.matches=Element.prototype.msMatchesSelector||Element.prototype.webkitMatchesSelector);var n="Loading…",r=function(_,d){return"✖ Error "+_+" while fetching file: "+d},s="✖ Error: File does not exist or is empty",o={js:"javascript",py:"python",rb:"ruby",ps1:"powershell",psm1:"powershell",sh:"bash",bat:"batch",h:"c",tex:"latex"},a="data-src-status",l="loading",c="loaded",u="failed",f="pre[data-src]:not(["+a+'="'+c+'"]):not(['+a+'="'+l+'"])';function h(_,d,p){var x=new XMLHttpRequest;x.open("GET",_,!0),x.onreadystatechange=function(){x.readyState==4&&(x.status<400&&x.responseText?d(x.responseText):x.status>=400?p(r(x.status,x.statusText)):p(s))},x.send(null)}function m(_){var d=/^\s*(\d+)\s*(?:(,)\s*(?:(\d+)\s*)?)?$/.exec(_||"");if(d){var p=Number(d[1]),x=d[2],g=d[3];return x?g?[p,Number(g)]:[p,void 0]:[p,p]}}t.hooks.add("before-highlightall",function(_){_.selector+=", "+f}),t.hooks.add("before-sanity-check",function(_){var d=_.element;if(d.matches(f)){_.code="",d.setAttribute(a,l);var p=d.appendChild(document.createElement("CODE"));p.textContent=n;var x=d.getAttribute("data-src"),g=_.language;if(g==="none"){var S=(/\.(\w+)$/.exec(x)||[,"none"])[1];g=o[S]||S}t.util.setLanguage(p,g),t.util.setLanguage(d,g);var w=t.plugins.autoloader;w&&w.loadLanguages(g),h(x,function(b){d.setAttribute(a,c);var T=m(d.getAttribute("data-range"));if(T){var C=b.split(/\r\n?|\n/g),M=T[0],E=T[1]==null?C.length:T[1];M<0&&(M+=C.length),M=Math.max(0,Math.min(M-1,C.length)),E<0&&(E+=C.length),E=Math.max(0,Math.min(E,C.length)),b=C.slice(M,E).join(`
`),d.hasAttribute("data-start")||d.setAttribute("data-start",String(M+1))}p.textContent=b,t.highlightElement(p)},function(b){d.setAttribute(a,u),p.textContent=b})}}),t.plugins.fileHighlight={highlight:function(d){for(var p=(d||document).querySelectorAll(f),x=0,g;g=p[x++];)t.highlightElement(g)}};var v=!1;t.fileHighlight=function(){v||(console.warn("Prism.fileHighlight is deprecated. Use `Prism.plugins.fileHighlight.highlight` instead."),v=!0),t.plugins.fileHighlight.highlight.apply(this,arguments)}}()})(Qm);var sT=Qm.exports;const od=rT(sT);Prism.languages.javascript=Prism.languages.extend("clike",{"class-name":[Prism.languages.clike["class-name"],{pattern:/(^|[^$\w\xA0-\uFFFF])(?!\s)[_$A-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\.(?:constructor|prototype))/,lookbehind:!0}],keyword:[{pattern:/((?:^|\})\s*)catch\b/,lookbehind:!0},{pattern:/(^|[^.]|\.\.\.\s*)\b(?:as|assert(?=\s*\{)|async(?=\s*(?:function\b|\(|[$\w\xA0-\uFFFF]|$))|await|break|case|class|const|continue|debugger|default|delete|do|else|enum|export|extends|finally(?=\s*(?:\{|$))|for|from(?=\s*(?:['"]|$))|function|(?:get|set)(?=\s*(?:[#\[$\w\xA0-\uFFFF]|$))|if|implements|import|in|instanceof|interface|let|new|null|of|package|private|protected|public|return|static|super|switch|this|throw|try|typeof|undefined|var|void|while|with|yield)\b/,lookbehind:!0}],function:/#?(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*(?:\.\s*(?:apply|bind|call)\s*)?\()/,number:{pattern:RegExp(/(^|[^\w$])/.source+"(?:"+(/NaN|Infinity/.source+"|"+/0[bB][01]+(?:_[01]+)*n?/.source+"|"+/0[oO][0-7]+(?:_[0-7]+)*n?/.source+"|"+/0[xX][\dA-Fa-f]+(?:_[\dA-Fa-f]+)*n?/.source+"|"+/\d+(?:_\d+)*n/.source+"|"+/(?:\d+(?:_\d+)*(?:\.(?:\d+(?:_\d+)*)?)?|\.\d+(?:_\d+)*)(?:[Ee][+-]?\d+(?:_\d+)*)?/.source)+")"+/(?![\w$])/.source),lookbehind:!0},operator:/--|\+\+|\*\*=?|=>|&&=?|\|\|=?|[!=]==|<<=?|>>>?=?|[-+*/%&|^!=<>]=?|\.{3}|\?\?=?|\?\.?|[~:]/});Prism.languages.javascript["class-name"][0].pattern=/(\b(?:class|extends|implements|instanceof|interface|new)\s+)[\w.\\]+/;Prism.languages.insertBefore("javascript","keyword",{regex:{pattern:RegExp(/((?:^|[^$\w\xA0-\uFFFF."'\])\s]|\b(?:return|yield))\s*)/.source+/\//.source+"(?:"+/(?:\[(?:[^\]\\\r\n]|\\.)*\]|\\.|[^/\\\[\r\n])+\/[dgimyus]{0,7}/.source+"|"+/(?:\[(?:[^[\]\\\r\n]|\\.|\[(?:[^[\]\\\r\n]|\\.|\[(?:[^[\]\\\r\n]|\\.)*\])*\])*\]|\\.|[^/\\\[\r\n])+\/[dgimyus]{0,7}v[dgimyus]{0,7}/.source+")"+/(?=(?:\s|\/\*(?:[^*]|\*(?!\/))*\*\/)*(?:$|[\r\n,.;:})\]]|\/\/))/.source),lookbehind:!0,greedy:!0,inside:{"regex-source":{pattern:/^(\/)[\s\S]+(?=\/[a-z]*$)/,lookbehind:!0,alias:"language-regex",inside:Prism.languages.regex},"regex-delimiter":/^\/|\/$/,"regex-flags":/^[a-z]+$/}},"function-variable":{pattern:/#?(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*[=:]\s*(?:async\s*)?(?:\bfunction\b|(?:\((?:[^()]|\([^()]*\))*\)|(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*)\s*=>))/,alias:"function"},parameter:[{pattern:/(function(?:\s+(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*)?\s*\(\s*)(?!\s)(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\))/,lookbehind:!0,inside:Prism.languages.javascript},{pattern:/(^|[^$\w\xA0-\uFFFF])(?!\s)[_$a-z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*=>)/i,lookbehind:!0,inside:Prism.languages.javascript},{pattern:/(\(\s*)(?!\s)(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\)\s*=>)/,lookbehind:!0,inside:Prism.languages.javascript},{pattern:/((?:\b|\s|^)(?!(?:as|async|await|break|case|catch|class|const|continue|debugger|default|delete|do|else|enum|export|extends|finally|for|from|function|get|if|implements|import|in|instanceof|interface|let|new|null|of|package|private|protected|public|return|set|static|super|switch|this|throw|try|typeof|undefined|var|void|while|with|yield)(?![$\w\xA0-\uFFFF]))(?:(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*\s*)\(\s*|\]\s*\(\s*)(?!\s)(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\)\s*\{)/,lookbehind:!0,inside:Prism.languages.javascript}],constant:/\b[A-Z](?:[A-Z_]|\dx?)*\b/});Prism.languages.insertBefore("javascript","string",{hashbang:{pattern:/^#!.*/,greedy:!0,alias:"comment"},"template-string":{pattern:/`(?:\\[\s\S]|\$\{(?:[^{}]|\{(?:[^{}]|\{[^}]*\})*\})+\}|(?!\$\{)[^\\`])*`/,greedy:!0,inside:{"template-punctuation":{pattern:/^`|`$/,alias:"string"},interpolation:{pattern:/((?:^|[^\\])(?:\\{2})*)\$\{(?:[^{}]|\{(?:[^{}]|\{[^}]*\})*\})+\}/,lookbehind:!0,inside:{"interpolation-punctuation":{pattern:/^\$\{|\}$/,alias:"punctuation"},rest:Prism.languages.javascript}},string:/[\s\S]+/}},"string-property":{pattern:/((?:^|[,{])[ \t]*)(["'])(?:\\(?:\r\n|[\s\S])|(?!\2)[^\\\r\n])*\2(?=\s*:)/m,lookbehind:!0,greedy:!0,alias:"property"}});Prism.languages.insertBefore("javascript","operator",{"literal-property":{pattern:/((?:^|[,{])[ \t]*)(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*:)/m,lookbehind:!0,alias:"property"}});Prism.languages.markup&&(Prism.languages.markup.tag.addInlined("script","javascript"),Prism.languages.markup.tag.addAttribute(/on(?:abort|blur|change|click|composition(?:end|start|update)|dblclick|error|focus(?:in|out)?|key(?:down|up)|load|mouse(?:down|enter|leave|move|out|over|up)|reset|resize|scroll|select|slotchange|submit|unload|wheel)/.source,"javascript"));Prism.languages.js=Prism.languages.javascript;var ef=`varying vec2 vUv;
uniform float uProgress;

precision mediump float;

void main()
{
    vec3 newPos = position;
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPos, 1.0);
    vUv = uv;
}`,tf=`varying vec2 vUv;

precision mediump float;

void main()
{
    vec2 uv = vUv * gl_FragCoord.y / gl_FragCoord.x;
     uv = vUv;
     uv.x *= 1.69;
    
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

    
    vec3 plusColor = vec3(0.3);
    vec3 color = mix(bgColor, plusColor, plus);

    gl_FragColor = vec4(color, 1.0);

    
}`;const oT=Ln({__name:"BlogBackground",props:{progress:{}},setup(i){let e=null;const t=It(null);let n;const r=i,s=new Ye("rgb(10, 10, 10)");function o(l){if(t.value!=null){n=document.createElement("canvas"),t.value?.appendChild(n),n.width=window.innerWidth*window.devicePixelRatio,n.height=window.innerHeight*window.devicePixelRatio,n.style.width=`${window.innerWidth}px`,n.style.height=`${window.innerHeight}px`,e=new Ja;let c=window.innerWidth/window.innerHeight;e.background=s;let u=window.innerWidth<500?1.8:1.6;const f=new Qi(u*c,u,80,80),h=new Cn({vertexShader:ef,fragmentShader:tf,uniforms:{uTime:new Ct(0),uAspect:new Ct(c),uProgress:new Ct(r.progress),uIsMobile:new Ct(window.innerWidth<500?1:0)},transparent:!0});h.blending=ro;const m=new gn(f,h);m.rotation.x=-Math.PI/2,e.add(m);const v={width:window.innerWidth,height:window.innerHeight},_=new jt(75,v.width/v.height,.1,100);_.position.set(0,1,0),_.lookAt(0,0,0),e.add(_);const d=new Za({canvas:n});d.setSize(v.width,v.height),d.setPixelRatio(Math.min(window.devicePixelRatio,2)),(()=>{h.uniforms.uProgress.value=r.progress,d.render(e,_)})()}}const a=Cs(()=>({position:"absolute",right:0,top:0,width:"100%",height:"100%",zIndex:1,overflowX:"hidden"}));return Zi(()=>{o()}),go(()=>{Eo(e)}),(l,c)=>(je(),Ke("div",{ref_key:"bg",ref:t,style:Nr(a.value)},[Ga(l.$slots,"default")],4))}}),aT={class:"h-full w-full relative"},lT=Eu('<div class="text-4xl uppercase font-bold mb-8" data-v-665a20aa>writing</div><hr class="w-full mb-8" data-v-665a20aa><div class="post" data-v-665a20aa><h1 data-v-665a20aa>Lunar Phases: Let&#39;s Draw the Moon</h1><h2 data-v-665a20aa>July 26, 2024</h2><div id="moon-blog" class="flex flex-col space-y-8 mb-8" data-v-665a20aa><p data-v-665a20aa> I found a hoodie recently with the phases of the moon depicted on the front. I love it. I wanted to recreate the design myself. </p><img src="'+tT+'" data-v-665a20aa><p data-v-665a20aa> I know that in real life, this effect is caused by differences in the moon&#39;s position in relation to the sun and the earth resulting from its orbit. So we could solve the problem in 3d and project the solution into 2d. </p><p data-v-665a20aa> But, looking at this problem, it seems like we can pretend that everything is just happening on a plane. The moon is just a circle. And the shadow cut occurs along some other circle that intersects with the moon at its exact top and bottom. </p><p data-v-665a20aa> We can imagine the entire family of these circles, all of their centers lying along some line through the center of the &quot;moon&quot;. </p><img src="'+nT+'" data-v-665a20aa><p data-v-665a20aa> (In the extreme case, we can imagine the center of the second circle wandering off further and further to the left, all the way to infinity, at which point we get a perfect diameter cutting the moon.) </p><p data-v-665a20aa> Our strategy will be to (a) find some way to parameterize the progression of the shadow. (Imagine the second circle moving toward or away from the &quot;moon&quot;.) It doesn&#39;t really matter if we think of this parameter as time, or whatever. It&#39;s just the variable whose value we are going to &quot;snapshot&quot; at 28 (or however many) different points, to generate our final output. </p><p data-v-665a20aa> And once we know how far away to draw the circle, we want to (b) know how large to draw second circle, given its distance away from the moon. Let&#39;s start with (b). Call the radius of moon R<sub data-v-665a20aa>2</sub> and the radius that we are seeking R<sub data-v-665a20aa>1</sub>. Call the distance between the circle&#39;s centers D. </p><img src="'+iT+`" data-v-665a20aa><p data-v-665a20aa> A little trigonometry reveals the crucial relationship between the second circle&#39;s radius (R<sub data-v-665a20aa>1</sub>) and its distance from the &quot;moon&quot; (D). We have a right triangle with hypotenuse R<sub data-v-665a20aa>1</sub> and legs D and R<sub data-v-665a20aa>2</sub> (the moon&#39;s radius). (We know the triangle is right because we chose the intersection point of R<sub data-v-665a20aa>1</sub> and R<sub data-v-665a20aa>2</sub> to be the top/bottom of the moon.) </p><p data-v-665a20aa> So we have <code data-v-665a20aa>R<sub data-v-665a20aa>1</sub><sup data-v-665a20aa>2</sup> = R<sub data-v-665a20aa>2</sub><sup data-v-665a20aa>2</sup> + D<sup data-v-665a20aa>2</sup></code>. We can take the square root of the right-hand side, that that will be an expression for R<sub data-v-665a20aa>1</sub> in terms of D. (The moon&#39;s radius, R<sub data-v-665a20aa>2</sub>, is just a constant whose value we can control.) Part (b) solved! </p><p data-v-665a20aa> If we knew how to drive the changing distance D, we could move on to rendering. So let&#39;s resolve that: that&#39;s part (a). </p><p data-v-665a20aa> Part (a) is a bit more hand-wavey. We can imagine that at the start of the cycle, the two circles are perfectly aligned. What happens as we nudge our circle out in one direction, say the left? </p><p data-v-665a20aa> As time (our parameter) goes on, the second circle moves away from the moon. Eventually, it goes all the way out to infinity, <i data-v-665a20aa>wraps around to the other side</i>, and comes back from the other direction, to ultimately align with the moon again. </p><p data-v-665a20aa> Is there a function that behaves that way in the ambit of trigonometry? That follows such a wild path, shooting out to infinity and then, as if by magic, blasting back from the other side? </p><p data-v-665a20aa>Fortunately there is! It is the tangent function!</p><canvas id="tangent-graph-canvas" height="500" width="800" data-v-665a20aa></canvas><p data-v-665a20aa> So I took a guess that we want to let D vary with the tangent of the parameterized variable. That&#39;s our tentative solution to part (a). Let&#39;s see how it looks. </p><p data-v-665a20aa> The final part of the problem, call it (c) for good measure, is to handle SVG masking to let us render the circles with the &quot;shadow&quot; regions cut out. (I suppose WebGL would have worked well for this purpose too.) </p><p data-v-665a20aa> In my approach, we start with either a black or white circle (more on that in a second). Then we draw a second circle over the top of it, fill it with the opposite color, and offset and scale it by a certain amount (which we found in (a) and (b)). But this second circle must be &quot;masked&quot; so that we only render the part of it that overlaps with the original circle. </p><p data-v-665a20aa> The final wrinkle was that we need to swap between using a black or white circle as the &quot;base&quot; circle, halfway through the cycle. (We swap at the first and last quarters of the moon.) </p><p data-v-665a20aa> (One other wrinkle involved allowing the circle&#39;s distance and radius to grow toward infinity. Computers don&#39;t love infinite values. So I just capped them at some large number.) </p><p data-v-665a20aa> So in code, we have a dynamically generated SVG (created with a nested loop, running through the rows and columns of our grid), each &quot;cell&quot; of which contains three elements: </p><ul data-v-665a20aa><li data-v-665a20aa>a circle to represent the moon</li><li data-v-665a20aa> a mask element (containing a circle coinciding with the original circle) </li><li data-v-665a20aa> and a circle (offset and scaled) to represent the shadow (or lit part), who uses the masking element as a mask </li></ul><p data-v-665a20aa> (We couldn&#39;t just re-use the moon circle as the mask, because of the fill-related wrinkle mentioned above. SVG masks are a bit finicky, requiring a specific &quot;fill&quot; of black or white to determine how the masking is applied.) </p><p data-v-665a20aa> To pull it all together, this is basically how it looks in code: </p><pre data-v-665a20aa><code class="language-javascript" data-v-665a20aa>
            const dayPercent = dayCounter / 28; 
            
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
            
            svg.appendChild(moonShadow);
          </code></pre><p data-v-665a20aa> The final result is a grid of circles, each of which represents a different phase of the moon. The shadow moves across the moon in a way that is consistent with the real-life phenomenon -- or at least, close enough for me, for now. </p><p data-v-665a20aa> The full code (messy as it is) can be found <a href="https://github.com/zackstout/lunar-phases/blob/master/index.html" data-v-665a20aa>here</a>. </p></div></div><hr class="w-full mb-4" data-v-665a20aa>`,4),cT=[lT],uT=Ln({__name:"Blog",setup(i){globalThis.Prism=od;const e=It(0),t=It(null);function n(c){const u=t.value?.getBoundingClientRect().height;e.value=c.target?.scrollTop/u}const r=window.innerWidth<500,s=r?40:50,o=r?25:35,a=()=>{const c=document.createElementNS("http://www.w3.org/2000/svg","svg");for(let u=0;u<7;u++)for(let f=0;f<4;f++){const h=document.createElementNS("http://www.w3.org/2000/svg","circle");h.setAttribute("cx",(s+f*(s*2)).toString()),h.setAttribute("cy",(s+u*(s*2)).toString()),h.setAttribute("r",o.toString()),h.setAttribute("fill","white");const m=document.createElementNS("http://www.w3.org/2000/svg","mask");m.setAttribute("id",`moon-mask-${f}-${u}`),m.appendChild(h),c.appendChild(m),m.setAttribute("id",`moon-mask-${f}-${u}`);const v=document.createElementNS("http://www.w3.org/2000/svg","circle"),_=u*4+f;let d=!1;_>=7&&_<=20&&(d=!0),v.setAttribute("cx",(s+f*(s*2)).toString()),v.setAttribute("cy",(s+u*(s*2)).toString()),v.setAttribute("r",o.toString()),v.setAttribute("fill",d?"white":"black"),v.setAttribute("stroke","white"),v.setAttribute("stroke-width","2"),c.appendChild(v);const p=_/28,x=Math.tan(p*2*Math.PI);let g=s*x,S=Math.sqrt(g*g+s*s);g>99999&&(g=-99999,S=99999);const w=document.createElementNS("http://www.w3.org/2000/svg","circle");w.setAttribute("cx",(s+f*(s*2)+g).toString()),w.setAttribute("cy",(s+u*(s*2)).toString()),w.setAttribute("r",S.toString()),w.setAttribute("fill",d?"black":"white"),w.setAttribute("mask",`url(#moon-mask-${f}-${u})`),c.appendChild(w)}return c},l=c=>{const u=c.getContext("2d"),f=c.width,h=c.height,m=-2*Math.PI,v=2*Math.PI,_=-5,d=5;function p(w){return(w-m)/(v-m)*f}function x(w){return h-(w-_)/(d-_)*h}u.fillStyle="#fafafa",u.fillRect(0,0,f,h),u.strokeStyle="#ddd",u.lineWidth=1;for(let w=Math.ceil(m);w<=v;w++){const b=p(w);u.beginPath(),u.moveTo(b,0),u.lineTo(b,h),u.stroke()}for(let w=Math.ceil(_);w<=d;w++){const b=x(w);u.beginPath(),u.moveTo(0,b),u.lineTo(f,b),u.stroke()}u.strokeStyle="#333",u.lineWidth=2,u.beginPath(),u.moveTo(0,x(0)),u.lineTo(f,x(0)),u.stroke(),u.beginPath(),u.moveTo(p(0),0),u.lineTo(p(0),h),u.stroke(),u.strokeStyle="#2563eb",u.lineWidth=2.5,u.beginPath();let g=!1;const S=.005;for(let w=m;w<=v;w+=S){const b=Math.tan(w);if(!Number.isFinite(b)||Math.abs(b)>d){g=!1;continue}const T=p(w),C=x(b);g?u.lineTo(T,C):(u.moveTo(T,C),g=!0)}u.stroke()};return Zi(async()=>{if(document.getElementById("moon-svg"))return;const u=a();u.id="moon-svg",u.style.width=(s*8).toString(),u.style.height=(s*14).toString(),document.getElementById("moon-blog")?.appendChild(u),await Ud(),l(document.getElementById("tangent-graph-canvas")),od.highlightAll()}),(c,u)=>(je(),Ke("div",aT,[kt(oT,{progress:e.value},null,8,["progress"]),_e("div",{class:"w-full h-full flex flex-col justify-start items-start overflow-scroll absolute inset-0 z-[5] main pb-40 top-padding",ref_key:"mainContent",ref:t,onScroll:n},cT,544)]))}}),fT=Ps(uT,[["__scopeId","data-v-665a20aa"]]),hT=Ln({__name:"ResumeBackground",props:{progress:{}},setup(i){let e=null;const t=It(null);let n;const r=i,s=new Ye("rgb(10, 10, 10)");function o(l){if(t.value!=null){n=document.createElement("canvas"),t.value?.appendChild(n),console.log("Init, is mobile,",window.innerWidth<500?1:0),n.width=window.innerWidth*window.devicePixelRatio,n.height=window.innerHeight*window.devicePixelRatio,n.style.width=`${window.innerWidth}px`,n.style.height=`${window.innerHeight}px`,e=new Ja;let c=window.innerWidth/window.innerHeight;e.background=s;const u=window.innerWidth<500?1.5:1.6,f=new Qi(u*c,u,80,80),h=new Cn({vertexShader:ef,fragmentShader:tf,uniforms:{uTime:new Ct(0),uAspect:new Ct(c),uProgress:new Ct(r.progress),uIsMobile:new Ct(window.innerWidth<500?1:0)},transparent:!0});h.blending=ro;const m=new gn(f,h);m.rotation.x=-Math.PI/2,e.add(m);const v={width:window.innerWidth,height:window.innerHeight},_=new jt(75,v.width/v.height,.1,100);_.position.set(0,1,0),_.lookAt(0,0,0),e.add(_);const d=new Za({canvas:n});d.setSize(v.width,v.height),d.setPixelRatio(Math.min(window.devicePixelRatio,2)),(()=>{h.uniforms.uProgress.value=r.progress,d.render(e,_)})()}}const a=Cs(()=>({position:"absolute",right:0,top:0,width:"100%",height:"100%",zIndex:1,overflowX:"hidden"}));return Zi(()=>{o()}),go(()=>{Eo(e)}),(l,c)=>(je(),Ke("div",{ref_key:"bg",ref:t,style:Nr(a.value)},[Ga(l.$slots,"default")],4))}}),dT={class:"w-full h-full relative"},pT=Eu('<div class="text-4xl uppercase font-bold" data-v-475978cf>about</div><div class="flex flex-col mt-8 space-y-8" data-v-475978cf><hr data-v-475978cf><div class="p-2 space-y-4" data-v-475978cf><p data-v-475978cf>I am a creative technologist who loves to explore the points where math and art and nature intersect with each other.</p><p data-v-475978cf> I love crafting beautiful and engaging animations and experiences. I like to simulate natural processes with programs, and more generally create art with code.</p><p data-v-475978cf> I live in Minneapolis with my fiancé and our wonderful dog, Apollo. </p><p data-v-475978cf> I enjoy playing guitar, making carved linoleum block prints, taking pictures of insects and plants, and SCUBA diving (when the opportunity arises). </p></div><hr data-v-475978cf><div class="p-2 space-y-8" data-v-475978cf><div class="space-y-2" data-v-475978cf><div class="text-lg uppercase font-bold" data-v-475978cf>skills</div><div class="space-y-4" data-v-475978cf><div class="flex" data-v-475978cf><div class="w-32" data-v-475978cf>Code</div><div data-v-475978cf>JavaScript (Vue, Three.js, Node), TypeScript, Python, GLSL</div></div><div class="flex" data-v-475978cf><div class="w-32" data-v-475978cf>Graphics</div><div data-v-475978cf>WebGL, SVG, HTML Canvas, GSAP</div></div></div></div><div class="space-y-2" data-v-475978cf><div class="text-lg uppercase font-bold" data-v-475978cf>work experience</div><div class="space-y-4" data-v-475978cf><div class="flex justify-between" data-v-475978cf><div data-v-475978cf><div data-v-475978cf><b data-v-475978cf>Front End Developer</b> - Screenfeed, Minneapolis, MN</div></div><div class="italic shrink-0 pl-4" data-v-475978cf>Oct 2018 - Nov 2026</div></div><div class="flex justify-between" data-v-475978cf><div data-v-475978cf><div data-v-475978cf><b data-v-475978cf>Web Dev Bootcamp Teaching Assistant</b> - University of Minnesota, Minneapolis, MN</div></div><div class="italic shrink-0 pl-4" data-v-475978cf>Feb 2018 - Oct 2018</div></div></div></div><div class="space-y-2" data-v-475978cf><div class="text-lg uppercase font-bold" data-v-475978cf>education</div><div class="space-y-4" data-v-475978cf><div class="flex justify-between" data-v-475978cf><div data-v-475978cf><div data-v-475978cf><b data-v-475978cf>Web Development Bootcamp</b> - Prime Digital Academy, Minneapolis, MN</div></div><div class="italic shrink-0 pl-4" data-v-475978cf>Aug 2017 - Jan 2018</div></div><div class="flex justify-between" data-v-475978cf><div data-v-475978cf><div data-v-475978cf><b data-v-475978cf>BA Mathematics and Philosophy</b> - Reed College, Portland, OR</div></div><div class="italic shrink-0 pl-4" data-v-475978cf>Sep 2012 - Jan 2015</div></div><div class="flex justify-between" data-v-475978cf><div data-v-475978cf><div data-v-475978cf><b data-v-475978cf>Undergraduate Work (Liberal Arts)</b> - Deep Springs College, Deep Springs, CA</div></div><div class="italic shrink-0 pl-4" data-v-475978cf>Sep 2010 - Jun 2012</div></div><div class="flex justify-between" data-v-475978cf><div data-v-475978cf><div data-v-475978cf><b data-v-475978cf>Undergraduate Work (Math)</b> - University of Minnesota, Minneapolis, MN</div></div><div class="italic shrink-0 pl-4" data-v-475978cf>Sep 2003 - May 2010</div></div></div></div></div><hr data-v-475978cf><div class="p-2 space-y-4" data-v-475978cf><p data-v-475978cf> Please feel free to contact me. I am open to freelance opportunities in the realm of creative web development. </p><p data-v-475978cf> My email address is my first name followed by my last name at gmail dot com. </p><p data-v-475978cf> Here I am on <a href="https://www.linkedin.com/in/zack-stout-01/" data-v-475978cf>LinkedIn</a> and <a href="https://www.github.com/zackstout" data-v-475978cf>Github</a>. </p></div></div>',2),mT=[pT],_T=Ln({__name:"Resume",setup(i){const e=It(0),t=It(null);function n(r){const s=t.value?.getBoundingClientRect().height;e.value=r.target?.scrollTop/s}return(r,s)=>(je(),Ke("div",dT,[kt(hT,{progress:e.value},null,8,["progress"]),_e("div",{ref_key:"mainContent",ref:t,class:"w-full h-full flex flex-col justify-start items-start top-padding pb-24 overflow-scroll absolute inset-0 z-[5] main",onScroll:n},mT,544)]))}}),gT=Ps(_T,[["__scopeId","data-v-475978cf"]]),vT=""+new URL("1-As3bmi2s.jpeg",import.meta.url).href,xT=""+new URL("10-CWr-GxLV.jpeg",import.meta.url).href,yT=""+new URL("2-BzGhE19o.jpeg",import.meta.url).href,ST=""+new URL("3-C9s7i9A3.jpeg",import.meta.url).href,MT=""+new URL("4-CnYWeZY5.jpeg",import.meta.url).href,bT=""+new URL("5-BuTzVZZj.jpeg",import.meta.url).href,ET=""+new URL("6-Bui3GJGa.jpeg",import.meta.url).href,wT=""+new URL("7-B7AgMD6I.jpeg",import.meta.url).href,TT=""+new URL("8-x31wqPM1.jpeg",import.meta.url).href,AT=""+new URL("9-CuTshxAW.jpeg",import.meta.url).href,RT=""+new URL("1-dB0US39I.jpg",import.meta.url).href,CT=""+new URL("2-DtSNucVp.jpg",import.meta.url).href,PT=""+new URL("3-DublRUGj.jpg",import.meta.url).href,LT=""+new URL("4-4d90r35l.png",import.meta.url).href,DT=""+new URL("5-DtGb-zdx.jpeg",import.meta.url).href,IT=""+new URL("6-D9m-ARYI.jpeg",import.meta.url).href,UT=""+new URL("1-DUQk9Yr5.jpeg",import.meta.url).href,FT=""+new URL("2-Cfzp16vC.jpeg",import.meta.url).href,NT=""+new URL("3-4g78b7er.jpeg",import.meta.url).href,OT=""+new URL("4-C3i5svny.jpeg",import.meta.url).href,BT=""+new URL("5-Co2Lw3ir.jpeg",import.meta.url).href,kT=""+new URL("6-FS8TrZUq.jpeg",import.meta.url).href,zT=""+new URL("7-BkPtVxuG.jpeg",import.meta.url).href,HT=""+new URL("8-Cw6rb5rD.jpeg",import.meta.url).href,VT=""+new URL("9-nXtytTYT.jpeg",import.meta.url).href,GT=""+new URL("1-CovRweAL.jpeg",import.meta.url).href,WT=""+new URL("10-Dvommsyt.jpeg",import.meta.url).href,XT=""+new URL("2-C9xapgvt.jpeg",import.meta.url).href,jT=""+new URL("3-FHm9GDwz.jpeg",import.meta.url).href,qT=""+new URL("4-BUhK-v10.jpeg",import.meta.url).href,$T=""+new URL("5-OQc7eTQu.jpeg",import.meta.url).href,YT=""+new URL("6-B8Xam_bQ.jpeg",import.meta.url).href,KT=""+new URL("7-BUUXK50o.jpeg",import.meta.url).href,ZT=""+new URL("8-DWgrzm_H.jpeg",import.meta.url).href,JT=""+new URL("9-RSrjnk3K.jpeg",import.meta.url).href,QT=""+new URL("1-PE_dEnKx.jpeg",import.meta.url).href,eA=""+new URL("2-Bqm2Nb9J.jpeg",import.meta.url).href,tA=""+new URL("3-CFf_gocw.jpeg",import.meta.url).href,nA=""+new URL("4-bS6IH65B.jpeg",import.meta.url).href,iA=""+new URL("5-BB6nFGXn.jpeg",import.meta.url).href,rA=""+new URL("1-Dinoc6Im.jpeg",import.meta.url).href,sA=""+new URL("2-vtFi_puO.jpeg",import.meta.url).href,oA=""+new URL("3-DvOnCdMN.jpeg",import.meta.url).href,aA=""+new URL("4-DnHnQ76l.jpeg",import.meta.url).href,lA=""+new URL("5-DlWjWFcd.jpeg",import.meta.url).href,cA=""+new URL("6-D0hNl43O.jpeg",import.meta.url).href,uA=""+new URL("7-CRL5f6ac.jpeg",import.meta.url).href,fA=""+new URL("8-IDqbp7Ak.jpeg",import.meta.url).href,hA=""+new URL("1-DKN0emS6.jpg",import.meta.url).href,dA=""+new URL("2-0MaoNRCh.jpg",import.meta.url).href,pA=""+new URL("3-B619mGcb.jpg",import.meta.url).href,mA=""+new URL("4-CU5zs0BB.jpg",import.meta.url).href,_A=""+new URL("5-Ye1yCXB4.jpeg",import.meta.url).href,gA=""+new URL("6-e7lVKMTc.jpg",import.meta.url).href,vA=""+new URL("7-I61scdjV.jpg",import.meta.url).href,xA=""+new URL("1-BG9JJIzc.jpeg",import.meta.url).href,yA=""+new URL("2-C6DhhYir.jpeg",import.meta.url).href,SA=""+new URL("3-CHd2bkKi.jpeg",import.meta.url).href,MA=""+new URL("4-BHGM8wnC.jpeg",import.meta.url).href,bA=""+new URL("5-DRlM-qw_.jpeg",import.meta.url).href,EA=""+new URL("6-Nf2ILfwL.jpeg",import.meta.url).href,wA=""+new URL("7-sP7HepBV.jpeg",import.meta.url).href,TA=""+new URL("8-DQLk5Cui.jpeg",import.meta.url).href,AA=""+new URL("1-DQEHg2KX.jpeg",import.meta.url).href,RA=""+new URL("10-BEDYvxez.jpeg",import.meta.url).href,CA=""+new URL("2-BvcnT6Ks.jpeg",import.meta.url).href,PA=""+new URL("3-BheTAU5l.jpeg",import.meta.url).href,LA=""+new URL("4-BaAR8hiF.jpeg",import.meta.url).href,DA=""+new URL("5-Jk9NUJSC.jpeg",import.meta.url).href,IA=""+new URL("6-DNDAULJ0.jpeg",import.meta.url).href,UA=""+new URL("7-BF-dbFAb.jpeg",import.meta.url).href,FA=""+new URL("8-D4Nq4LFE.jpeg",import.meta.url).href,NA=""+new URL("9-CUMtRktD.jpeg",import.meta.url).href,OA=""+new URL("1-DVp1JfgN.jpeg",import.meta.url).href,BA=""+new URL("2-isjYtYUN.jpeg",import.meta.url).href,kA=""+new URL("3-BDt7aMx_.jpeg",import.meta.url).href,zA=""+new URL("4-CpFx_3Lo.jpeg",import.meta.url).href,HA=""+new URL("5-QDLObA1Q.jpeg",import.meta.url).href,VA=""+new URL("6-CTyjgpfG.jpeg",import.meta.url).href,GA=""+new URL("7-Dq6rQdJ6.jpeg",import.meta.url).href,WA=""+new URL("8-Dr6jMqsL.jpeg",import.meta.url).href,XA=""+new URL("9-RJqK1cnS.jpeg",import.meta.url).href,nl=i=>(Bd("data-v-df6e4d19"),i=i(),kd(),i),jA=nl(()=>_e("div",{class:"text-5xl uppercase font-bold mb-8"},"photos",-1)),qA=nl(()=>_e("div",{class:"flex flex-col space-y-3 w-full items-start mb-8"},[_e("p",null," I have been so lucky to be able to see so many incredible places and things with people I love. "),_e("p",null,"Here are some pictures I've taken over the past few years.")],-1)),$A=nl(()=>_e("hr",null,null,-1)),YA=["id"],KA={class:"py-8 flex flex-col space-y-8 items-start w-full"},ZA={class:"pl-4"},JA={class:"flex flex-wrap justify-around w-full"},QA=["src"],e1={class:"desc"},t1=nl(()=>_e("hr",null,null,-1)),n1={class:"fixed top-0 left-0 bottom-0 w-24 flex flex-col items-center justify-center space-y-4"},i1=["onClick"],r1=Ln({__name:"Photos",setup(i){po.registerPlugin(Is);const e=[{title:"faroe islands",time:"July 2024",flag:"🇫🇴",prefix:"faroe",descriptions:["A puffin on Mykines.","A fae-tastic waterfall.","The sun sets on a horse.","A friend from the beach.","The most incredible cattle."]},{prefix:"puerto-rico",title:"Puerto Rico",time:"June 2024",flag:"🇵🇷"},{prefix:"roatan-3",title:"Roatán, Honduras",id:"roatan",flag:"🇭🇳",time:"April 2024",descriptions:["something","something","something","something","something","something","something","something","something","something"]},{title:"Cozumel??",time:"??",id:"mexico",prefix:"cozumel-2",flag:"🇲🇽",descriptions:["om","om","om","om","om","om","om","om","om","om"]},{prefix:"porto",time:"August 2023",title:"Porto, Portugal",flag:"🇵🇹",descriptions:["om","om","om","om","om","om","om","om"]},{title:"Saint-Raphaël, France",prefix:"france",time:"August 2023",flag:"🇫🇷",descriptions:["om","om","om","om","om","om","om"]},{title:"Italia (Rome)",time:"October 2022",prefix:"rome",id:"italia",flag:"🇮🇹",descriptions:["om","om","om","om","om","om","om","om"]},{title:"Italia (Florence)",time:"October 2022",prefix:"florence",flag:"🇮🇹",descriptions:["om","om","om","om","om","om","om","om"]},{title:"California",time:"??",id:"usa",prefix:"cali",flag:"🇺🇸",descriptions:["om","om","om","om","om","om","om","om","om"]},{title:"Black Hills",time:"??",prefix:"black-hills",flag:"🇺🇸",descriptions:["om","om","om","om","om","om","om","om","om","om"]}],t=[...new Set(e.map(a=>a.flag))],n={"🇺🇸":"usa","🇮🇹":"italia","🇫🇷":"france","🇵🇹":"porto","🇲🇽":"mexico","🇭🇳":"roatan","🇵🇷":"puerto-rico","🇫🇴":"faroe"},r=It(null);function s(a,l){const c=a==="france"&&l!==5?"jpg":"jpeg";return new URL(Object.assign({"../assets/black-hills/1.jpeg":vT,"../assets/black-hills/10.jpeg":xT,"../assets/black-hills/2.jpeg":yT,"../assets/black-hills/3.jpeg":ST,"../assets/black-hills/4.jpeg":MT,"../assets/black-hills/5.jpeg":bT,"../assets/black-hills/6.jpeg":ET,"../assets/black-hills/7.jpeg":wT,"../assets/black-hills/8.jpeg":TT,"../assets/black-hills/9.jpeg":AT,"../assets/blog/moon/1.jpg":RT,"../assets/blog/moon/2.jpg":CT,"../assets/blog/moon/3.jpg":PT,"../assets/blog/moon/4.png":LT,"../assets/blog/moon/5.jpeg":DT,"../assets/blog/moon/6.jpeg":IT,"../assets/cali/1.jpeg":UT,"../assets/cali/2.jpeg":FT,"../assets/cali/3.jpeg":NT,"../assets/cali/4.jpeg":OT,"../assets/cali/5.jpeg":BT,"../assets/cali/6.jpeg":kT,"../assets/cali/7.jpeg":zT,"../assets/cali/8.jpeg":HT,"../assets/cali/9.jpeg":VT,"../assets/cozumel-2/1.jpeg":GT,"../assets/cozumel-2/10.jpeg":WT,"../assets/cozumel-2/2.jpeg":XT,"../assets/cozumel-2/3.jpeg":jT,"../assets/cozumel-2/4.jpeg":qT,"../assets/cozumel-2/5.jpeg":$T,"../assets/cozumel-2/6.jpeg":YT,"../assets/cozumel-2/7.jpeg":KT,"../assets/cozumel-2/8.jpeg":ZT,"../assets/cozumel-2/9.jpeg":JT,"../assets/faroe/1.jpeg":QT,"../assets/faroe/2.jpeg":eA,"../assets/faroe/3.jpeg":tA,"../assets/faroe/4.jpeg":nA,"../assets/faroe/5.jpeg":iA,"../assets/florence/1.jpeg":rA,"../assets/florence/2.jpeg":sA,"../assets/florence/3.jpeg":oA,"../assets/florence/4.jpeg":aA,"../assets/florence/5.jpeg":lA,"../assets/florence/6.jpeg":cA,"../assets/florence/7.jpeg":uA,"../assets/florence/8.jpeg":fA,"../assets/france/1.jpg":hA,"../assets/france/2.jpg":dA,"../assets/france/3.jpg":pA,"../assets/france/4.jpg":mA,"../assets/france/5.jpeg":_A,"../assets/france/6.jpg":gA,"../assets/france/7.jpg":vA,"../assets/porto/1.jpeg":xA,"../assets/porto/2.jpeg":yA,"../assets/porto/3.jpeg":SA,"../assets/porto/4.jpeg":MA,"../assets/porto/5.jpeg":bA,"../assets/porto/6.jpeg":EA,"../assets/porto/7.jpeg":wA,"../assets/porto/8.jpeg":TA,"../assets/roatan-3/1.jpeg":AA,"../assets/roatan-3/10.jpeg":RA,"../assets/roatan-3/2.jpeg":CA,"../assets/roatan-3/3.jpeg":PA,"../assets/roatan-3/4.jpeg":LA,"../assets/roatan-3/5.jpeg":DA,"../assets/roatan-3/6.jpeg":IA,"../assets/roatan-3/7.jpeg":UA,"../assets/roatan-3/8.jpeg":FA,"../assets/roatan-3/9.jpeg":NA,"../assets/rome/1.jpeg":OA,"../assets/rome/2.jpeg":BA,"../assets/rome/3.jpeg":kA,"../assets/rome/4.jpeg":zA,"../assets/rome/5.jpeg":HA,"../assets/rome/6.jpeg":VA,"../assets/rome/7.jpeg":GA,"../assets/rome/8.jpeg":WA,"../assets/rome/9.jpeg":XA})[`../assets/${a}/${l}.${c}`],import.meta.url).href}function o(a){po.to(r.value,{scrollTo:`#${a}`})}return(a,l)=>(je(),Ke("div",{class:"w-full h-full flex justify-start items-start p-40 overflow-scroll flex-col relative",ref_key:"scrollWrapper",ref:r},[jA,qA,$A,(je(),Ke(Xt,null,ul(e,c=>_e("div",{key:c.prefix,class:"w-full",id:c.id??c.prefix},[_e("div",KA,[_e("div",ZA,[_e("h2",null,rs(c.title),1),_e("h4",null,rs(c.flag),1)]),_e("div",JA,[(je(!0),Ke(Xt,null,ul(c.descriptions,(u,f)=>(je(),Ke("div",{class:"img-container justify-center m-6",key:u},[_e("img",{src:s(c.prefix,f+1)},null,8,QA),_e("div",e1,rs(u),1)]))),128))])]),t1],8,YA)),64)),_e("div",n1,[(je(),Ke(Xt,null,ul(t,c=>_e("div",{key:c,onClick:u=>o(n[c]),class:"w-8 h-8 rounded-full border border-white flex items-center justify-center cursor-pointer opacity-90 hover:opacity-100 hover:scale-[1.05]"},rs(c),9,i1)),64))])],512))}}),s1=Ps(r1,[["__scopeId","data-v-df6e4d19"]]),o1=Ln({__name:"ProjectsBackground",props:{progress:{}},setup(i){let e=null;const t=It(null);let n;const r=i,s=window.innerWidth<500,o=new Ye("rgb(10, 10, 10)");let a=null;function l(f){if(t.value!=null){f||(n=document.createElement("canvas"),t.value?.appendChild(n)),n.width=window.innerWidth*window.devicePixelRatio,n.height=window.innerHeight*window.devicePixelRatio,n.style.width=`${window.innerWidth}px`,n.style.height=`${window.innerHeight}px`,e=new Ja;let h=window.innerWidth/window.innerHeight;e.background=o;const m=window.innerWidth<500?1.8:2.4,v=new Qi(m*h,m,50,50),_=new Cn({vertexShader:ef,fragmentShader:tf,uniforms:{uTime:new Ct(0),uAspect:new Ct(h),uProgress:new Ct(r.progress),uIsMobile:new Ct(window.innerWidth<500?1:0)},transparent:!0});_.blending=ro;const d=new gn(v,_);d.rotation.x=-Math.PI/2,e.add(d);const p={width:window.innerWidth,height:window.innerHeight},x=new jt(75,p.width/p.height,.1,100);x.position.set(0,1,0),x.lookAt(0,0,0),e.add(x);const g=new Za({canvas:n});g.setSize(p.width,p.height),g.setPixelRatio(Math.min(window.devicePixelRatio,2));const S=()=>{_.uniforms.uProgress.value=r.progress,g.render(e,x),!s&&(a=window.requestAnimationFrame(S))};S()}}const c=Cs(()=>({position:"absolute",right:0,top:0,width:"100%",height:"100%",zIndex:1,overflowX:"hidden"}));function u(){l(!0),console.log("call updateBG")}return Zi(()=>{l(),window.addEventListener("resize",u)}),go(()=>{window.removeEventListener("resize",u),a&&window.cancelAnimationFrame(a),Eo(e)}),(f,h)=>(je(),Ke("div",{ref_key:"bg",ref:t,style:Nr(c.value)},[Ga(f.$slots,"default")],4))}}),a1={class:"w-full h-full relative"},l1=Eu('<div class="text-4xl uppercase font-bold mb-6" data-v-ed0774f8>Projects</div><hr class="w-full" data-v-ed0774f8><br data-v-ed0774f8><p data-v-ed0774f8> I plan to update this page soon. But for now, please see my <a href="https://github.com/zackstout" data-v-ed0774f8>Github</a> to find some of my experiments. </p><ul data-v-ed0774f8><li data-v-ed0774f8> I have been bewitched by <a href="https://github.com/zackstout/three-shaders" data-v-ed0774f8>WebGL</a> and the world of shaders. It seems to live right at the crossroads of math and art. It&#39;s what I used to create the backgrounds for each page on <a href="https://github.com/zackstout/personal-webgl" data-v-ed0774f8>this site</a>. </li><li data-v-ed0774f8>I am proud of my yearly work on <a href="https://www.github.com/zackstout/advent-of-code-2026" data-v-ed0774f8>Advent of Code</a>, an annual competitive coding challenge focused on data structures and algorithms. It has been great fun to learn and improve every year.</li></ul><br data-v-ed0774f8><hr class="w-full" data-v-ed0774f8>',7),c1=[l1],u1=Ln({__name:"Projects",setup(i){const e=It(0),t=It(null);function n(r){const s=t.value?.getBoundingClientRect().height;e.value=r.target?.scrollTop/s}return(r,s)=>(je(),Ke("div",a1,[kt(o1,{progress:e.value},null,8,["progress"]),_e("div",{class:"top-padding w-full h-full flex justify-start items-start pb-24 flex-col space-y-4 overflow-scroll absolute inset-0 z-[5] main",ref_key:"mainContent",ref:t,onScroll:n},c1,544)]))}}),f1=Ps(u1,[["__scopeId","data-v-ed0774f8"]]),h1={class:"w-full h-full flex justify-start items-start p-40"},d1=_e("div",{class:"text-5xl uppercase font-bold"},"Oops! not found",-1),p1=[d1],m1=Ln({__name:"NotFound",setup(i){return(e,t)=>(je(),Ke("div",h1,p1))}}),_1={class:"w-full h-full relative"},g1=Ln({__name:"App",setup(i){const e=["start","stars","mountains","forests","villages","tidepools","depths"],t={"/":rd,"/resume":gT,"/blog":fT,"/photos":s1,"/projects":f1},n=It(window.location.hash);window.addEventListener("hashchange",()=>{n.value=window.location.hash});const r=Cs(()=>e.some(s=>n.value.includes(s))?rd:t[n.value.slice(1)||"/"]||m1);return(s,o)=>(je(),Ke("div",_1,[(je(),bu(ag(r.value))),kt(Dv)]))}});let ec;const v1=()=>(ec||(ec=Ev(g1),ec.mount("#app")),Promise.resolve());v1();
