import{C as Y}from"./CodeBlock--SKGSMKn.js";import{d as I,r as S,o as te,C as ae,D as Z,b as f,c as m,e,j as J,t as x,p as C,_ as M,l as G,F as K,i as Q,n as N,g as y,s as z,k as ce,y as de,z as he,v as V,x as U,A as oe,w,u as W,f as o,E as ue}from"./index-HiYWTnHn.js";import{F as q}from"./Footnote-Ci2cPHCB.js";const fe={class:"shader-canvas"},pe={key:1,class:"error"},me=`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
`,ve=`attribute vec2 aPosition;
void main() { gl_Position = vec4(aPosition, 0.0, 1.0); }`,ge=I({__name:"ShaderCanvas",props:{fragment:{},animated:{type:Boolean,default:!1},ratio:{default:2}},setup(c,{expose:n}){const l=c,s=S(null),i=S(""),u=window.matchMedia("(prefers-reduced-motion: reduce)").matches,r=S(l.animated&&!u);let t=null,d=null,_=null,p=null,v=null,A=!1,g=0,b=0,$=null,R=null;function L(h,k){const D=t.createShader(h);if(t.shaderSource(D,k),t.compileShader(D),!t.getShaderParameter(D,t.COMPILE_STATUS))throw new Error(t.getShaderInfoLog(D)??"");return D}function F(){if(t)try{const h=t.createProgram();if(t.attachShader(h,L(t.VERTEX_SHADER,ve)),t.attachShader(h,L(t.FRAGMENT_SHADER,me+l.fragment)),t.linkProgram(h),!t.getProgramParameter(h,t.LINK_STATUS))throw new Error(t.getProgramInfoLog(h)??"");d&&t.deleteProgram(d),d=h,t.useProgram(h),_=t.getUniformLocation(h,"uResolution"),p=t.getUniformLocation(h,"uTime");const k=t.getAttribLocation(h,"aPosition");t.enableVertexAttribArray(k),t.vertexAttribPointer(k,2,t.FLOAT,!1,0,0),i.value=""}catch(h){i.value=h.message}}function P(){!t||!d||!s.value||(t.viewport(0,0,s.value.width,s.value.height),t.uniform2f(_,s.value.width,s.value.height),t.uniform1f(p,g),t.drawArrays(t.TRIANGLES,0,6))}function O(){if(!t)return NaN;const h=new Uint8Array(4),k=performance.now();return P(),t.readPixels(0,0,1,1,t.RGBA,t.UNSIGNED_BYTE,h),performance.now()-k}function E(h){g+=Math.min(h-b,100)/1e3,b=h,P(),v=requestAnimationFrame(E)}function T(){const h=l.animated&&r.value&&A;h&&v==null?(b=performance.now(),v=requestAnimationFrame(E)):!h&&v!=null&&(cancelAnimationFrame(v),v=null)}function B(){if(!s.value)return;const h=Math.min(window.devicePixelRatio,2),k=Math.round(s.value.clientWidth*h);s.value.width=k,s.value.height=Math.round(k/l.ratio),P()}return te(()=>{if(s.value){if(t=s.value.getContext("webgl",{preserveDrawingBuffer:!0}),!t){i.value="This browser can't run WebGL, so the shader can't be shown.";return}t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),t.STATIC_DRAW),F(),$=new ResizeObserver(B),$.observe(s.value),R=new IntersectionObserver(([h])=>{A=h.isIntersecting,T()}),R.observe(s.value)}}),ae(()=>{v!=null&&cancelAnimationFrame(v),$?.disconnect(),R?.disconnect(),t?.getExtension("WEBGL_lose_context")?.loseContext()}),Z(()=>l.fragment,()=>{F(),P()}),Z(r,T),n({timedDraw:O,size:()=>[s.value?.width??0,s.value?.height??0]}),(h,k)=>(f(),m("div",fe,[e("canvas",{ref_key:"canvas",ref:s,style:J({aspectRatio:String(h.ratio)})},null,4),h.animated&&!i.value?(f(),m("button",{key:0,class:"play",type:"button",onClick:k[0]||(k[0]=D=>r.value=!r.value)},x(r.value?"Pause":"Play"),1)):C("",!0),i.value?(f(),m("pre",pe,x(i.value),1)):C("",!0)]))}}),se=M(ge,[["__scopeId","data-v-95bdbb52"]]),_e={class:"diagram"},we={key:0,class:"tabs",role:"tablist"},be=["aria-selected","onClick"],ye={key:1},H=I({__name:"ShaderDemo",props:{variants:{},animated:{type:Boolean,default:!1},ratio:{default:2}},setup(c){const n=c,l=S(0),s=G(()=>n.variants[l.value].code.trim());return(i,u)=>(f(),m("figure",_e,[i.variants.length>1?(f(),m("div",we,[(f(!0),m(K,null,Q(i.variants,(r,t)=>(f(),m("button",{key:r.label,type:"button",role:"tab",class:N(["tab",{active:t===l.value}]),"aria-selected":t===l.value,onClick:d=>l.value=t},x(r.label),11,be))),128))])):C("",!0),y(se,{fragment:s.value,animated:i.animated,ratio:i.ratio},null,8,["fragment","animated","ratio"]),y(Y,{code:s.value,lang:"glsl"},null,8,["code"]),i.$slots.default?(f(),m("figcaption",ye,[z(i.$slots,"default")])):C("",!0)]))}}),xe=c=>(V("data-v-184d5556"),c=c(),U(),c),ke={class:"diagram"},Se={class:"layout"},$e={class:"sliders"},Ce={class:"name"},Te=["onUpdate:modelValue"],Ie={class:"value tabular-nums"},Ae={class:"channel"},Re=xe(()=>e("span",{class:"name"},"Pick",-1)),Fe=["value"],ze=["aria-label"],Me={class:"line"},Pe={key:0},Ee=I({__name:"ColorVector",setup(c){const n=ce({r:1,g:.75,b:.2,a:1}),l=[{key:"r",name:"Red"},{key:"g",name:"Green"},{key:"b",name:"Blue"},{key:"a",name:"Alpha"}],s=d=>Math.round(d*255),i=G(()=>`rgba(${s(n.r)}, ${s(n.g)}, ${s(n.b)}, ${n.a})`),u=G(()=>`gl_FragColor = vec4(${[n.r,n.g,n.b,n.a].map(d=>d.toFixed(2)).join(", ")});`),r=G(()=>"#"+[n.r,n.g,n.b].map(d=>s(d).toString(16).padStart(2,"0")).join(""));function t(d){const _=parseInt(d.slice(1),16);n.r=(_>>16&255)/255,n.g=(_>>8&255)/255,n.b=(_&255)/255}return(d,_)=>(f(),m("figure",ke,[e("div",Se,[e("div",$e,[(f(),m(K,null,Q(l,p=>e("label",{key:p.key,class:"channel"},[e("span",Ce,x(p.name),1),de(e("input",{"onUpdate:modelValue":v=>n[p.key]=v,type:"range",min:"0",max:"1",step:"0.01",class:N(p.key)},null,10,Te),[[he,n[p.key],void 0,{number:!0}]]),e("span",Ie,x(n[p.key].toFixed(2)),1)])),64)),e("label",Ae,[Re,e("input",{type:"color",value:r.value,onInput:_[0]||(_[0]=p=>t(p.target.value))},null,40,Fe)])]),e("div",{class:"swatch",role:"img","aria-label":`The color ${u.value}`},[e("div",{class:"fill",style:J({background:i.value})},null,4)],8,ze)]),e("code",Me,x(u.value),1),d.$slots.default?(f(),m("figcaption",Pe,[z(d.$slots,"default",{},void 0,!0)])):C("",!0)]))}}),De=M(Ee,[["__scopeId","data-v-184d5556"]]),Le={class:"diagram"},Be={class:"tabs",role:"tablist"},We=["aria-selected","onClick"],Ge={class:"result"},Ne={key:0},Ve=I({__name:"CodeTabs",props:{tabs:{}},setup(c){const n=c,l=S(0),s=G(()=>n.tabs[l.value]);return(i,u)=>(f(),m("figure",Le,[e("div",Be,[(f(!0),m(K,null,Q(i.tabs,(r,t)=>(f(),m("button",{key:r.id,type:"button",role:"tab",class:N(["tab",{active:t===l.value}]),"aria-selected":t===l.value,onClick:d=>l.value=t},x(r.label),11,We))),128))]),e("div",Ge,[z(i.$slots,s.value.id,{},void 0,!0)]),y(Y,{code:s.value.code,lang:s.value.lang},null,8,["code","lang"]),i.$slots.default?(f(),m("figcaption",Ne,[z(i.$slots,"default",{},void 0,!0)])):C("",!0)]))}}),ne=M(Ve,[["__scopeId","data-v-d21c1802"]]),ie=c=>(V("data-v-21ebdcd8"),c=c(),U(),c),Ue=ie(()=>e("svg",{width:"240",height:"120",role:"img","aria-label":"A gold circle drawn with SVG"},[e("rect",{width:"240",height:"120",fill:"#141a33"}),e("circle",{cx:"120",cy:"60",r:"36",fill:"#ffbf33"})],-1)),Oe=ie(()=>e("div",{class:"box",role:"img","aria-label":"A gold circle drawn with CSS"},[e("div",{class:"circle"})],-1)),qe=I({__name:"CircleWays",setup(c){const n=[{id:"canvas",label:"Canvas 2D",lang:"javascript",code:`
const ctx = canvas.getContext("2d");
ctx.fillStyle = "#141a33";
ctx.fillRect(0, 0, 240, 120);

ctx.fillStyle = "#ffbf33";
ctx.beginPath();
ctx.arc(120, 60, 36, 0, 2 * Math.PI);
ctx.fill();`},{id:"svg",label:"SVG",lang:"markup",code:`
<svg width="240" height="120">
  <rect width="240" height="120" fill="#141a33" />
  <circle cx="120" cy="60" r="36" fill="#ffbf33" />
</svg>`},{id:"css",label:"CSS",lang:"css",code:`
.box {
  width: 240px;
  height: 120px;
  display: grid;
  place-items: center;
  background: #141a33;
}

.circle {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background: #ffbf33;
}`}],l=S(null);function s(u){const r=u.getContext("2d");r.fillStyle="#141a33",r.fillRect(0,0,240,120),r.fillStyle="#ffbf33",r.beginPath(),r.arc(120,60,36,0,2*Math.PI),r.fill()}function i(u){u instanceof HTMLCanvasElement&&u!==l.value&&(l.value=u,s(u))}return te(()=>l.value&&s(l.value)),(u,r)=>(f(),oe(ne,{tabs:n},{canvas:w(()=>[e("canvas",{ref:i,width:"240",height:"120",role:"img","aria-label":"A gold circle drawn with Canvas 2D"})]),svg:w(()=>[Ue]),css:w(()=>[Oe]),default:w(()=>[z(u.$slots,"default",{},void 0,!0)]),_:3}))}}),He=M(qe,[["__scopeId","data-v-21ebdcd8"]]),je={class:"stage"},Xe={class:"box",role:"img","aria-label":"A gold circle pulsing, animated with CSS"},Ye={class:"stage"},Je=I({__name:"AnimateWays",setup(c){const n=[{id:"css",label:"CSS animation",lang:"css",code:`
.circle {
  animation: pulse 1.57s ease-in-out infinite alternate;
}

@keyframes pulse {
  from { transform: scale(0.78); }
  to   { transform: scale(1.22); }
}`},{id:"canvas",label:"requestAnimationFrame",lang:"javascript",code:`
const ctx = canvas.getContext("2d");

function frame(time) {
  const seconds = time / 1000;
  const radius = 36 + 8 * Math.sin(seconds * 2);

  ctx.fillStyle = "#141a33";
  ctx.fillRect(0, 0, 240, 120);
  ctx.fillStyle = "#ffbf33";
  ctx.beginPath();
  ctx.arc(120, 60, radius, 0, 2 * Math.PI);
  ctx.fill();

  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);`}],l=S(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);let s=null,i=null,u=0,r=0;function t(){if(!i)return;const g=i.getContext("2d"),b=36+8*Math.sin(u*2);g.fillStyle="#141a33",g.fillRect(0,0,240,120),g.fillStyle="#ffbf33",g.beginPath(),g.arc(120,60,b,0,2*Math.PI),g.fill()}function d(g){u+=Math.min(g-r,100)/1e3,r=g,t(),s=requestAnimationFrame(d)}function _(){s!=null&&cancelAnimationFrame(s),s=null}function p(){_(),!(!i||!l.value)&&(r=performance.now(),s=requestAnimationFrame(d))}function v(g){const b=g instanceof HTMLCanvasElement?g:null;b!==i&&(i=b,t(),p())}function A(){l.value=!l.value,p()}return ae(_),(g,b)=>(f(),oe(ne,{tabs:n},{css:w(()=>[e("div",je,[e("div",Xe,[e("div",{class:N(["circle",{paused:!l.value}])},null,2)]),e("button",{class:"play",type:"button",onClick:A},x(l.value?"Pause":"Play"),1)])]),canvas:w(()=>[e("div",Ye,[e("canvas",{ref:v,width:"240",height:"120",role:"img","aria-label":"A gold circle pulsing, redrawn each frame on a canvas"}),e("button",{class:"play",type:"button",onClick:A},x(l.value?"Pause":"Play"),1)])]),default:w(()=>[z(g.$slots,"default",{},void 0,!0)]),_:3}))}}),Ke=M(Je,[["__scopeId","data-v-d0a1dfc0"]]),Qe={center:[-.65,0],height:2.6,maxIter:200},j={center:[-.7435,.1314],height:.012,maxIter:1e3},X=c=>Number.isInteger(c)?c.toFixed(1):String(c),le=({center:c,height:n,maxIter:l})=>`
uniform vec2 uResolution;

const int MAX_ITER = ${l};

void main() {
  // This pixel's point c in the complex plane:
  // x is the real part, y the imaginary part
  vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution) / uResolution.y;
  vec2 c = vec2(${X(c[0])}, ${X(c[1])}) + uv * ${X(n)};

  // Start z at 0 and apply z = z² + c over and over,
  // counting the steps until it escapes
  vec2 z = vec2(0.0);
  float n = 0.0;
  for (int i = 0; i < MAX_ITER; i++) {
    z = vec2(z.x * z.x - z.y * z.y, 2.0 * z.x * z.y) + c;
    if (dot(z, z) > 4.0) break;
    n += 1.0;
  }

  // Color by how long it took to escape, fading to navy for
  // the points that escaped at once. Never escaped: black.
  float t = sqrt(n / float(MAX_ITER));
  vec3 phase = vec3(0.0, 0.15, 0.3);
  vec3 color = 0.5 + 0.5 * cos(6.2831853 * (t * 3.0 + phase));
  color = mix(vec3(0.03, 0.04, 0.1), color, min(t * 4.0, 1.0));
  if (n == float(MAX_ITER)) color = vec3(0.0);
  gl_FragColor = vec4(color, 1.0);
}`;function Ze(c,{center:n,height:l,maxIter:s}){const i=performance.now(),{width:u,height:r}=c,t=c.getContext("2d"),d=t.createImageData(u,r),_=6.2831853;for(let p=0;p<r;p++)for(let v=0;v<u;v++){const A=n[0]+(v+.5-.5*u)/r*l,g=n[1]+(r-p-.5-.5*r)/r*l;let b=0,$=0,R=0;for(let T=0;T<s;T++){const B=b*b-$*$+A;if($=2*b*$+g,b=B,b*b+$*$>4)break;R++}const L=Math.sqrt(R/s),F=(p*u+v)*4,P=Math.min(L*4,1),O=R===s?0:1,E=(T,B)=>255*O*(T+(.5+.5*Math.cos(_*(L*3+B))-T)*P);d.data[F]=E(.03,0),d.data[F+1]=E(.04,.15),d.data[F+2]=E(.1,.3),d.data[F+3]=255}return t.putImageData(d,0,0),performance.now()-i}const et=`
const image = ctx.createImageData(width, height);

// One pixel after another, every row and every column
for (let row = 0; row < height; row++) {
  for (let col = 0; col < width; col++) {
    const [cx, cy] = pointFor(col, row);

    let x = 0, y = 0, n = 0;
    for (let i = 0; i < MAX_ITER; i++) {
      const nx = x * x - y * y + cx;
      y = 2 * x * y + cy;
      x = nx;
      if (x * x + y * y > 4) break;
      n++;
    }
    setPixel(image, col, row, colorFor(n));
  }
}
ctx.putImageData(image, 0, 0);`,re=c=>(V("data-v-fefa263e"),c=c(),U(),c),tt={class:"diagram"},at={class:"pair"},ot=re(()=>e("p",{class:"label"},"Fragment shader",-1)),st=re(()=>e("p",{class:"label"},"Canvas 2D",-1)),nt={class:"controls"},it=["disabled"],lt={key:0,class:"readout tabular-nums","aria-live":"polite"},rt={key:0},ct={class:"note"},dt={key:0},ee=1.5,ht=I({__name:"MandelbrotRace",setup(c){const n=S(null),l=S(null),s=S(!1),i=S(null),u=t=>t<10?t.toFixed(1):Math.round(t).toLocaleString();async function r(){if(!n.value||!l.value||s.value)return;s.value=!0,i.value=null,n.value.timedDraw();const t=Math.min(n.value.timedDraw(),n.value.timedDraw(),n.value.timedDraw()),[d,_]=n.value.size();l.value.width=d,l.value.height=_,await ue(),await new Promise(v=>setTimeout(v,50));const p=Ze(l.value,j);i.value={gpu:t,cpu:p,pixels:d*_},s.value=!1}return(t,d)=>(f(),m("figure",tt,[e("div",at,[e("div",null,[ot,y(se,{ref_key:"shader",ref:n,fragment:W(le)(W(j)),ratio:ee},null,8,["fragment"])]),e("div",null,[st,e("canvas",{ref_key:"cpuCanvas",ref:l,class:"cpu",style:J({aspectRatio:String(ee)}),role:"img","aria-label":"The same view, drawn by Canvas 2D once you start the race"},null,4)])]),e("div",nt,[e("button",{type:"button",class:"tab active",disabled:s.value,onClick:r},x(s.value?"Drawing…":i.value?"Race again":"Start the race"),9,it),i.value?(f(),m("p",lt,[o(" Shader: "),e("b",null,x(u(i.value.gpu))+" ms",1),o(" · Canvas 2D: "),e("b",null,x(u(i.value.cpu))+" ms",1),i.value.gpu>0?(f(),m("span",rt,[o(" · about "),e("b",null,x(Math.round(i.value.cpu/i.value.gpu).toLocaleString())+"×",1),o(" faster")])):C("",!0),e("span",ct,x(i.value.pixels.toLocaleString())+" pixels, up to "+x(W(j).maxIter.toLocaleString())+" steps each",1)])):C("",!0)]),y(Y,{code:W(et),lang:"javascript"},null,8,["code"]),t.$slots.default?(f(),m("figcaption",dt,[z(t.$slots,"default",{},void 0,!0)])):C("",!0)]))}}),ut=M(ht,[["__scopeId","data-v-fefa263e"]]),a=c=>(V("data-v-1afa00cc"),c=c(),U(),c),ft={class:"sh flex flex-col space-y-8 mb-8"},pt=a(()=>e("p",null,"Let's talk about shaders. They open up graphical possibilities that feel unbelievable from the perspective of the more common ways of drawing on the web. They feel like a superpower.",-1)),mt=a(()=>e("p",null,"Shaders typically arise in the context of 3D graphics. The basic mental model is that you have shapes (3D objects with 2D surfaces) that are positioned in an ambient 3D space. Think of their surfaces like their skins.",-1)),vt=a(()=>e("p",null,'There are two types of shaders, straddling this distinction: vertex shaders operate on the underlying shape or model, and fragment shaders operate on the "skins" that wrap their bodies.',-1)),gt=a(()=>e("p",null,"Both are deeply interesting, but I have gravitated toward fragment shaders. Many of my experiments involve a simple plane sitting in space, wrapped with a surface that is controlled by my fragment shader, with a camera positioned to view it from above. (That's how the background behind this page is drawn, too.)",-1)),_t=a(()=>e("h3",null,"One job: pick a color",-1)),wt=a(()=>e("p",null,'How does a fragment shader work? It has a single job: for every "fragment" within the skin, determine what color it should render with. Color is represented with a 4-dimensional vector, containing values between 0 and 1 representing the Red, Green, Blue, and Alpha channels.',-1)),bt=a(()=>e("code",null,"vec4",-1)),yt=a(()=>e("p",null,"The strange conceptual leap you have to make is that you are now operating from the perspective of a single piece within the whole. You're going to end up drawing the whole thing, but you have to think from a more local perspective.",-1)),xt=a(()=>e("p",null,"Inside a fragment shader, the principal info that you receive and can operate with is a set of coordinates that tell you where you are, within the overall surface.",-1)),kt=a(()=>e("h3",null,"Drawing a circle",-1)),St=a(()=>e("p",null,"Think about how you would draw a circle using the more common and familiar APIs of web graphics.",-1)),$t=a(()=>e("p",null,`Now think about how we would draw a circle using a fragment shader. What does each individual "fragment" need to care about? Its distance from the circle's center, of course.`,-1)),Ct=a(()=>e("code",null,"gl_FragCoord",-1)),Tt=a(()=>e("code",null,"uResolution",-1)),It=a(()=>e("code",null,"gl_FragColor",-1)),At=a(()=>e("code",null,"out vec4 color;",-1)),Rt=a(()=>e("p",null,[o("Well, that's pretty strange. And there's "),e("b",null,"plenty more"),o(" to explore in terms of the purely spatial effects that we can achieve.")],-1)),Ft=a(()=>e("h3",null,"Moving it",-1)),zt=a(()=>e("p",null,"But what about temporal effects? How do we animate anything in this new paradigm?",-1)),Mt=a(()=>e("p",null,'Similarly to the spatial case, we have to adopt a more local perspective than we are accustomed to. The pattern is that, as a fragment shader receives info about which coordinate is being represented, it can also receive info about the current "time", represented as a single number.',-1)),Pt=a(()=>e("p",null,"Within the shader, we operate on this number to advance the graphical state. This can end up looking and feeling kind of strange, similar to the spatial case.",-1)),Et=a(()=>e("p",null,"Let's think about the traditional APIs for animating something on the web.",-1)),Dt=a(()=>e("code",null,"requestAnimationFrame",-1)),Lt=a(()=>e("p",null,"Now let's look at how to accomplish some of those effects with a fragment shader.",-1)),Bt=a(()=>e("code",null,"uTime",-1)),Wt=a(()=>e("h3",null,"Why bother?",-1)),Gt=a(()=>e("p",null,"So... that's also kind of weird. Why would we subject ourselves to this shift in perspective?",-1)),Nt=a(()=>e("p",null,[o("Because we can do "),e("a",{href:"https://github.com/zackstout/three-shaders"},"weird and cool stuff"),o(" that we couldn't otherwise do. And because it's fast. Really, really fast.")],-1)),Vt=a(()=>e("p",null,[o("The first thing I rendered on my own when I was starting out with fragment shaders (beyond following tutorials) was the "),e("a",{href:"https://en.wikipedia.org/wiki/Mandelbrot_set"},"Mandelbrot set"),o(". Its structure lends itself superbly to highlighting the advantages of fragment shaders.")],-1)),Ut=a(()=>e("i",null,"c",-1)),Ot=a(()=>e("i",null,"z",-1)),qt=a(()=>e("i",null,"z",-1)),Ht=a(()=>e("i",null,"z",-1)),jt=a(()=>e("sup",null,"2",-1)),Xt=a(()=>e("i",null,"c",-1)),Yt=a(()=>e("i",null,"z",-1)),Jt=a(()=>e("i",null,"z",-1)),Kt=a(()=>e("i",null,"c",-1)),Qt=a(()=>e("i",null,"z",-1)),Zt=a(()=>e("sup",null,"2",-1)),ea=a(()=>e("i",null,"c",-1)),ta=a(()=>e("i",null,"z",-1)),aa=a(()=>e("sup",null,"2",-1)),oa=a(()=>e("i",null,"c",-1)),sa=a(()=>e("i",null,"z",-1)),na=a(()=>e("sup",null,"2",-1)),ia=a(()=>e("i",null,"z",-1)),la=a(()=>e("i",null,"z",-1)),ra=a(()=>e("i",null,"z",-1)),ca=a(()=>e("i",null,"z",-1)),da=a(()=>e("i",null,"z",-1)),ha=a(()=>e("i",null,"c",-1)),ua=a(()=>e("i",null,"z",-1)),fa=a(()=>e("i",null,"c",-1)),pa=a(()=>e("p",null,"Now look at that recipe from one pixel's point of view. It needs to know where it is, and nothing else: not its neighbors, not what was drawn before. It runs the same short loop as every other pixel, and picks a color. That's exactly the shape of problem a fragment shader is built for. And a graphics card has thousands of small processors, so it can work on thousands of pixels at once.",-1)),ma=a(()=>e("p",null,"Years ago, I implemented the Mandelbrot set with the Canvas 2D API. The performance was... not good. I think it took seven seconds to render one laptop-size frame.",-1)),va=a(()=>e("p",null,"Computers and browsers have gotten a lot faster since then, so let's race them fairly, on your machine. Below is a deep zoom into the set's edge, where most pixels need hundreds of steps. On the left, the shader draws it. On the right, the same math in plain JavaScript draws it for Canvas 2D, one pixel at a time.",-1)),ga=a(()=>e("p",null,"That's the superpower: the same arithmetic, spread across the whole graphics card at once. Every page on this site has a fragment shader behind it, and the button in the header switches between them.",-1)),_a=`
uniform vec2 uResolution;

void main() {
  // Where this pixel is, in canvas heights
  // from the bottom left corner
  vec2 p = gl_FragCoord.xy / uResolution.y;
  vec2 center = vec2(0.5 * uResolution.x / uResolution.y, 0.5);

  // The one question this pixel asks:
  // how far am I from the center?
  float d = distance(p, center);

  vec3 gold = vec3(1.0, 0.75, 0.2);
  vec3 navy = vec3(0.08, 0.1, 0.2);
  gl_FragColor = vec4(d < 0.3 ? gold : navy, 1.0);
}`,wa=I({__name:"ShadersPost",setup(c){const n=(r,t)=>`
uniform vec2 uResolution;

void main() {
  vec2 p = gl_FragCoord.xy / uResolution.y;
  vec2 center = vec2(0.5 * uResolution.x / uResolution.y, 0.5);
  float d = distance(p, center);

  vec3 gold = vec3(1.0, 0.75, 0.2);
  vec3 navy = vec3(0.08, 0.1, 0.2);
  // ${t}
  ${r}
  gl_FragColor = vec4(mix(navy, gold, k), 1.0);
}`,l=[{label:"Circle",code:_a},{label:"Soft edge",code:n("float k = 1.0 - smoothstep(0.25, 0.35, d);","Fade to navy between 0.25 and 0.35 away")},{label:"Glow",code:n("float k = clamp(0.03 / d, 0.0, 1.0);","Brightest at the center, falling off with distance")},{label:"Rings",code:n("float k = step(0.0, sin(d * 60.0));","Gold wherever sin(distance) is above 0")}],s=r=>`
uniform vec2 uResolution;
uniform float uTime;

void main() {
  vec2 p = gl_FragCoord.xy / uResolution.y;
  vec2 center = vec2(0.5 * uResolution.x / uResolution.y, 0.5);
  vec3 gold = vec3(1.0, 0.75, 0.2);
  vec3 navy = vec3(0.08, 0.1, 0.2);
${r}
}`,i=[{label:"Pulse",code:s(`
  // The radius depends on the time, so every
  // pixel's answer changes from frame to frame
  float radius = 0.3 + 0.067 * sin(uTime * 2.0);
  float d = distance(p, center);
  gl_FragColor = vec4(d < radius ? gold : navy, 1.0);`)},{label:"Orbit",code:s(`
  // Move the center instead: around a circle, once every π seconds
  center += 0.25 * vec2(cos(uTime * 2.0), sin(uTime * 2.0));
  float d = distance(p, center);
  gl_FragColor = vec4(d < 0.15 ? gold : navy, 1.0);`)},{label:"Ripples",code:s(`
  // Rings that travel outward: subtract the time
  // from the distance before taking the sine
  float d = distance(p, center);
  float wave = 0.5 + 0.5 * sin(d * 40.0 - uTime * 4.0);
  // Fade the ripples out toward the edges
  wave *= 1.0 - smoothstep(0.1, 0.9, d);
  gl_FragColor = vec4(mix(navy, gold, wave), 1.0);`)}],u=le(Qe);return(r,t)=>(f(),m("div",ft,[pt,mt,vt,gt,_t,wt,y(De,null,{default:w(()=>[o(" A color as a shader writes it: a "),bt,o(" of red, green, blue and alpha, each from 0 to 1. Alpha is opacity: lower it and the checkerboard behind shows through. A color picker says the same thing in hex, with each channel from 0 to 255. ")]),_:1}),e("p",null,[o(`Think of a fragment as basically being a very small piece of the surface or skin you're "drawing" onto. If the camera is facing a flat plane head-on, this will basically end up being a pixel on the screen, which is another helpful way to think about it.`),y(q,null,{default:w(()=>[o("Where the two part ways: a fragment is a candidate for a pixel. When shapes overlap, several fragments can land on the same pixel, and the ones hidden behind the others are thrown away. With antialiasing, one pixel's color can blend more than one. For a single flat plane facing the camera, like the demos here, it's one fragment per pixel.")]),_:1})]),yt,xt,kt,St,y(He,null,{default:w(()=>[o(" Three familiar ways to draw the same circle. Each one describes the circle as a whole: its center, its radius, its color. The browser works out which pixels that covers. ")]),_:1}),$t,e("p",null,[o("How does that look in the language of the fragment shader? It's written in GLSL, a small language that looks a lot like C. The code below runs once for every pixel in the picture above it. "),Ct,o(" is the pixel it's running for, and "),Tt,o(" is the size of the canvas, which the page passes in."),y(q,null,{default:w(()=>[o("The demos use WebGL 1, where a shader hands back its color by writing to "),It,o(". In WebGL 2, you declare an output of your own instead, with a line like "),At,o(", and write to that.")]),_:1})]),y(H,{variants:l},{default:w(()=>[o(" There's no circle anywhere in this code: no center and radius handed to a drawing function. Each pixel measures its own distance from a point and picks gold or navy. The circle is what all of those separate decisions add up to. The other tabs change one line: what the pixel does with its distance. ")]),_:1}),Rt,Ft,zt,Mt,Pt,Et,y(Ke,null,{default:w(()=>[o(" CSS describes the change and lets the browser play it. With "),Dt,o(", our code redraws the whole circle each frame at its new size. Either way, we're still thinking about the circle as one thing that changes. ")]),_:1}),Lt,y(H,{variants:i,animated:""},{default:w(()=>[o(" The page passes in one more number, "),Bt,o(', the seconds since the shader started. Every pixel gets the same time, and reworks its answer from it, every frame. The pulse is the same one as above, but nothing "grows": each pixel just finds a different answer to the same question. The ripples would be hard to draw any other way, and here they take one line. ')]),_:1}),Wt,Gt,Nt,Vt,e("p",null,[o("Here's how it's built. Every point on the plane stands for a complex number, "),Ut,o(". Start with "),Ot,o(" = 0, and apply one step over and over: "),qt,o(" becomes "),Ht,jt,o(" + "),Xt,o(". For some points, "),Yt,o(" stays small forever. For others, it eventually races off toward infinity (once it's more than 2 away from zero, it never comes back)."),y(q,null,{default:w(()=>[o("Here's why. Say "),Jt,o(" is more than 2 away from zero, and at least as far out as "),Kt,o(". Then |"),Qt,Zt,o(" + "),ea,o("| ≥ |"),ta,o("|"),aa,o(" − |"),oa,o("| ≥ |"),sa,o("|"),na,o(" − |"),ia,o("| = |"),la,o("|(|"),ra,o("| − 1). Since |"),ca,o("| − 1 is more than 1, the next "),da,o(" is farther out still, so the same holds at every step after, and the distance grows without limit. If "),ha,o(" itself is more than 2 away, the first step lands on "),ua,o(" = "),fa,o(", and the same argument takes over from there.")]),_:1}),o(" The points that stay small are the Mandelbrot set. Color the rest by how many steps they took to escape, and the edge of the set lights up with endless detail.")]),pa,y(H,{variants:[{label:"Mandelbrot",code:W(u)}],ratio:1.5},{default:w(()=>[o(" Each pixel runs this loop up to 200 times. The black region is the set itself: the points that never escaped. ")]),_:1},8,["variants"]),ma,va,y(ut,null,{default:w(()=>[o(" Both sides draw the same view, at the same size, with the same 1,000-step limit and the same colors. The page freezes while the Canvas 2D version runs, because it's using the same thread the page needs to respond. ")]),_:1}),ga]))}}),Sa=M(wa,[["__scopeId","data-v-1afa00cc"]]);export{Sa as default};
