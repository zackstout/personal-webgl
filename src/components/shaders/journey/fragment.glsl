
varying vec2 vUv;

uniform float uTime;
uniform float uAspect;
uniform float uProgress;
uniform float uIsMobile;
// Reroll seed from the header button. 0 is the original scenery; tweened between whole numbers so the noise morphs.
uniform float uSeed;
// The firework at the end (see src/firework.ts)
uniform float uEnd;
uniform float uBurst;
uniform float uBurstSeed;
uniform float uGlow;
uniform vec2 uFireworkCenter;


// =================================================


// https://lygia.xyz/generative/wavelet

// #include ./rotate2D.glsl
// #include ./random.glsl

mat2 rotate2D(const in float r){
    float c = cos(r);
    float s = sin(r);
    return mat2(c, -s, s, c);
}

float random(in vec2 st) {
// #ifdef RANDOM_SINLESS
//     vec3 p3  = fract(vec3(st.xyx) * RANDOM_SCALE.xyz);
//     p3 += dot(p3, p3.yzx + 33.33);
//     return fract((p3.x + p3.y) * p3.z);
// #else
    return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453);
// #endif
}


float wavelet(vec2 p, float phase, float k) {
    float d = 0.0, s = 1.0, m=0.0, a = 0.0;
    for (float i = 0.0; i < 4.0; i++) {
        vec2 q = p*s;
        a = random(floor(q)) * 1e3;
        // #ifdef WAVELET_VORTICITY
        // a += phase * random(floor(q)) * WAVELET_VORTICITY;
        // #endif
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


// =================================================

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

// First corner
  vec3 i  = floor(v + dot(v, C.yyy) );
  vec3 x0 =   v - i + dot(i, C.xxx) ;

// Other corners
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min( g.xyz, l.zxy );
  vec3 i2 = max( g.xyz, l.zxy );

  //   x0 = x0 - 0.0 + 0.0 * C.xxx;
  //   x1 = x0 - i1  + 1.0 * C.xxx;
  //   x2 = x0 - i2  + 2.0 * C.xxx;
  //   x3 = x0 - 1.0 + 3.0 * C.xxx;
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy; // 2.0*C.x = 1/3 = C.y
  vec3 x3 = x0 - D.yyy;      // -1.0+3.0*C.x = -0.5 = -D.y

// Permutations
  i = mod289(i);
  vec4 p = permute( permute( permute(
             i.z + vec4(0.0, i1.z, i2.z, 1.0 ))
           + i.y + vec4(0.0, i1.y, i2.y, 1.0 ))
           + i.x + vec4(0.0, i1.x, i2.x, 1.0 ));

// Gradients: 7x7 points over a square, mapped onto an octahedron.
// The ring size 17*17 = 289 is close to a multiple of 49 (49*6 = 294)
  float n_ = 0.142857142857; // 1.0/7.0
  vec3  ns = n_ * D.wyz - D.xzx;

  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);  //  mod(p,7*7)

  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_ );    // mod(j,N)

  vec4 x = x_ *ns.x + ns.yyyy;
  vec4 y = y_ *ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);

  vec4 b0 = vec4( x.xy, y.xy );
  vec4 b1 = vec4( x.zw, y.zw );

  //vec4 s0 = vec4(lessThan(b0,0.0))*2.0 - 1.0;
  //vec4 s1 = vec4(lessThan(b1,0.0))*2.0 - 1.0;
  vec4 s0 = floor(b0)*2.0 + 1.0;
  vec4 s1 = floor(b1)*2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy ;
  vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww ;

  vec3 p0 = vec3(a0.xy,h.x);
  vec3 p1 = vec3(a0.zw,h.y);
  vec3 p2 = vec3(a1.xy,h.z);
  vec3 p3 = vec3(a1.zw,h.w);

//Normalise gradients
  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;

// Mix final noise value
  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot( m*m, vec4( dot(p0,x0), dot(p1,x1),
                                dot(p2,x2), dot(p3,x3) ) );
  }


float rand(vec2 co){
    return fract(sin(dot(co, vec2(12.9898, 78.233))) * 43758.5453);
}

// Seeded versions for the shapes a reroll should change. Hashes jump at the halfway point of a tween; noise morphs smoothly.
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

// ======================================================

void main()
{
    vec2 uv = vUv;
    uv.x *= uAspect;

    // Screen-space coordinates (0 to 1 on each axis, y up). The plane is bigger than the view:
    // the camera sees about 1.535 units at 75° from 1 unit up, and the plane is 2.4 high (1.8 on phones).
    float planeSize = uIsMobile > .5 ? 1.8 : 2.4;
    vec2 suv = (vUv - .5) * planeSize / 1.535 + .5;

    // Firework coordinates, in screen units (1 is the screen's height, on both axes).
    // Taken before the shockwave below, so the lights and eels themselves don't ripple.
    vec2 fireP = vec2(suv.x * uAspect, suv.y);
    vec2 fireCenter = vec2(uFireworkCenter.x * uAspect, uFireworkCenter.y);

    // Shockwave: as the eels set off, a few rings pulse out through the water,
    // bending the scene behind them and catching a little light along their edge
    float ringLight = 0.;
    if (uBurst > 0.) {
        vec2 toP = fireP - fireCenter;
        float dist = length(toP);
        vec2 outward = toP / max(dist, 1e-4);
        float push = 0.;
        for (int k = 0; k < 3; k++){
            float fk = float(k);
            // Each ring leaves a moment after the last, a little weaker
            float tk = uBurst - fk * .07;
            if (tk <= 0.) continue;
            // Crosses the screen in about a second, fading as it spreads
            float offset = dist - tk * 2.2;
            float strength = (1. - smoothstep(0., .45, tk)) * (1. - fk * .3);
            float band = exp(-offset * offset / .0016);
            push += sin(offset * 70.) * band * strength * .012;
            ringLight += band * strength;
        }
        // Bend every coordinate the scene is drawn from by the same amount on screen
        vec2 shift = outward * push;
        suv -= vec2(shift.x / uAspect, shift.y);
        uv -= shift * 1.535 / planeSize;
    }
    float sx = suv.x * uAspect;

    // Used for village and forest
    vec3 sky = vec3(.7, .8, .9);
    vec3 darksky = vec3(.2, .2, .9);

    vec3 gold = vec3(.8, .5, .2); // gold
    vec3 mag = vec3(.9, .1, .9); // mag

    vec3 c = vec3(0.0);

// The background that shows for everything and loops through hues
    for (int i=0; i < 9; i++){
        vec2 tgt = vec2(.5 + rand(uv), .5 + rand(uv));
        tgt.x *= uAspect;

        float x = .002 / distance(uv, tgt);
        // c += vec3(x);

        c += hsv2rgb(vec3(.7 + uProgress * 1.15, 1., x));
    }

    // Because we have 7 sections.
    float timeInterval = 1./7.;
    timeInterval *= .9;

    // 0 at rest, rising to 1 halfway through a reroll tween and back to 0. srand snaps to the new seed
    // at that halfway point, so the stars and mountains play their exit and re-entry around it.
    float rerollDip = sin(3.14159265 * fract(uSeed));



    // The stars
    float starTime = timeInterval * 1.;
    float starTransition = .1;

   


    if (uProgress < starTime + starTransition){
       
    


    for (int i=0; i < 12; i++){
        // vec2 tgt = vec2(.5 + rand(uv), .5 + rand(uv));

        float offset = -1. * srand(vec2(i * 7)) * .1;

        // OK! This makes circle come in from .1 to .2, then out from .2 to .3
        float s1 = smoothstep(starTime - starTransition, starTime + offset, uProgress);
        // Reroll pulls the stars back into the center, then they burst out to their new spots
        s1 *= 1. - rerollDip;
        float s2 = smoothstep(starTime + starTransition, starTime + offset, uProgress);

        // vec2 ctr = vec2(float(i) / 10. * uAspect, .5);
        vec2 ctr = vec2(1.5 - srand(vec2(i * 30)), srand(vec2(i + 12)));

        float xOffset = uIsMobile > .5 ? .01 : .75;
        float xScl = uIsMobile > .5 ? .3 : .5;
        ctr.x = ctr.x * xScl + xOffset;
        ctr.y = ctr.y * .5 + 0.25;

        // Oooh yeah max them POP OUT!
        ctr = mix(vec2(.5 * uAspect, .5), ctr, s1);

        float e1 = distance(uv,ctr);
        // float e1 = distance(uv, tgt);
        e1 = step(e1, .15);

        float r = 0.0005 + 0.0015 * srand(vec2(i + 3));
        r += .0003 * sin(uTime * 2. + float(i) * 3.);

        vec3 c1 = hsv2rgb(vec3(.6 + .25 * srand(vec2(i)), 1., r / distance(uv, ctr)));

        // c += vec3(e1 * s1 * s2);
        c += c1 * e1 * s1 * s2;
    }

    }
   
   // ======================================================
   

   // Mountains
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


    // Vaporwave sun:
   

    vec3 mtn = gold;
    mtn = mix(mtn, mag, uv.y - .2); // subtract more to make more gold

    float d = distance(uv, vec2(.5 * uAspect, .5));
    float sunSize = .2;
    sunSize = mix(0., sunSize, ms1);

    // Oh wow this is nice, makes it "explode" away
    float distort = 1.;
    // Nice this is more what I wanted. Both are cool though.
    distort = ssnoise(vec3(20. * vec2(uv.x - .5 * uAspect, uv.y - .5), 1.)) * .2;
    sunSize += mix(0., distort, 1. - ms2);

    float drawMtn = 1.;

    // Vapor cuts (cactus)
    for (int i=0; i < 6; i++){
      float y = .5 - pow(float(i) / 6., 2.) * .25;
      y += mix(0., distort * .08, 1. - ms2);
      float h = .1 + pow(float(i) / 6., 4.) * .005;
      if (abs(uv.y - y) < h * .05 && distance(uv, vec2(.5 * uAspect, .5)) < sunSize){
        // discard;
        drawMtn = 0.;
        mtn = vec3(.05);
        break;
      } 
      
    }

    if (drawMtn > .5){
      mtn = mix(mtn, vec3(0.05), 1. - step(d, sunSize));
    }


    // Cool grass-like or city-like things, but not very mountain like...
    // float yVal = .3;
    // yVal += snoise(vec3(floor(uv.x * 20.), uProgress * .5, 1.)) * .05;
    // vec3 bg = vec3(.3, .8, .6);
    // bg.b -= rand(vec2(floor(uv.x * 20.))) * .5;
    // bg.r += rand(vec2(floor(uv.x * 20.))) * .5;
    // float co = step(uv.y, yVal);
    // c += bg * co * ms1 * ms2;


    // Reroll sinks the mountains and raises the new ones; the sun stays put
    float mtnIn = ms1 * (1. - rerollDip);

    for (int i=0; i < 16; i++){
        float w = .6 + srand(vec2(i)) * .4;
        float xx = srand(vec2(i + 2)) * 2.;
        float y = .1 + srand(vec2(i + 1)) * .1;

        y += mix(0., .2, pow(mtnIn, .5));
        y -= mix(.2, 0., pow(ms2, .5));

        vec3 bg = vec3(.3, .8, .6);
        bg.b += srand(vec2(i + 20)) * .6 * cos(uTime * .3 + float(i));

        // Whoa unintentional supernova lol... ok fixed it
        float amt = step(abs(uv.x - xx), w);

        // Changing... yesss pretty close, ish.
        amt = step(abs(uv.x -xx), w * -1. * (uv.y - y));

        // c += bg * ms1 * ms2 * amt;

        // Yeah nice, rather than additive, this causes opaque feeling to each mountain. But sun still over laps which feels cool.
        c = mix(c, bg, mtnIn * ms2 * amt);
    }


    // vec3 mtn = vec3(uv, .5);
    c += mtn * ms1 * ms2;

  }

   // ======================================================

    // Trees
    float treeTime = timeInterval * 3.;
    float treeTransition = .1;


    if (uProgress < treeTime + treeTransition && uProgress > treeTime - treeTransition){

    float ts1 = smoothstep(treeTime - treeTransition, treeTime, uProgress);
    float ts2 = smoothstep(treeTime + treeTransition, treeTime, uProgress);

    float timeOffset = cos(uTime * .2 + uv.x * uv.x) * .4;
    vec3 tree = mix(sky, darksky, 1. - uv.y + timeOffset);


    // hills
    float hill = cos(uv.x * 4.) * .1;
    vec3 hillColor = vec3(.3, .8, .6);

    float hill3 = cos(uv.x * 2.) * .07;
    float hill3Cut = .4 - uv.y;
    // make jagged
    hill3Cut += abs(fract(uv.x * 40.) - .5) * (ts1) * .05;
    hill3 = step(hill3, hill3Cut);
    tree = mix(tree, hillColor * .7, hill3);

// This is actually sky
    // tree = mix(tree, hillColor, 1.2 - uv.y + hill);
// Whoa freaky 
    tree = mix(tree, hillColor, .4 - pow(ts1, 20.) - uv.y + hill);

// Now we make the first hill

float hillCut = -.6 + pow(ts1, .02) - uv.y;
     // make jagged
    hillCut += abs(fract(uv.x * 20.) - .5) * (ts1) * .1;

    hill = step(hill, hillCut);

    tree = mix(tree, hillColor * .85, hill);

   

    // Changing.... to moss....
    // Ok now let's iterate it....
    // TODO: Not really helping
    // vec3 moss1 = vec3(.2, .8, .2);
    // vec3 moss2 = vec3(.4, .9, .1);

    // tree = mix(moss1, moss2, wavelet(uv * 8., (ts1 - ts2) * 12.));
    // for (int i=0; i < 2; i++){
    //     tree = mix(tree, moss2, wavelet(uv * 3. * float(i), (ts1-ts2*ts2) * 4.));
    // }

    // Ok scrap this idea and just do like a few lines, jagged sine waves, somehow, absolute values?

    // forest!
    float limit = (ts1  -.3) * (ts2 +.3);
    limit = pow(limit, 8.);
    limit *= 60.;
    // Lol don't let it get huge
    limit = min(limit, 20.);

    // for (float i=0.; i < limit; i+=1.){
    //     float x = .8 + rand(vec2(i)) * .8;
    //     float y = .2 + rand(vec2(i + 1.)) * .3;
    //     float w = .005 + rand(vec2(i + 2.)) * .003;
    //     float h = .008 + rand(vec2(i + 3.)) * .003;
    //     float hue = .6 + rand(vec2(i + 4.)) * .2;
    //     w *= 3.;
    //     h *= 3.;
    //     vec3 treeColor = hsv2rgb(vec3(hue, .7, 1.));
    //     if (true){
    //         // treeColor = mix(treeColor, vec3(.2, .8, .2), .5);
    //         tree = mix(tree, treeColor, step(abs(uv.x - x), w * 20.*(y - uv.y)) * step(abs(uv.y - y), h));
    //     }
    // }

     float hill2 = cos(uv.x * 6.) * .08;
     float hill2Cut = -.6 + ts2 * .9 - uv.y;

     // make jagged
    hill2Cut += abs(fract(uv.x * 10.) - .5) * (ts1) * .2;

    hill2 = step(hill2, hill2Cut);


    // make jagged? -- huh weird it's just affecting the sky....
    // when we did it here...
    // hill2 += abs(fract(uv.x * 10.) - .5) * .8;


    tree = mix(tree, hillColor * 1., hill2);





    // Background honestly magically turned out kind of ok as like tree rings... 
    // Yeah really still want to use it...
    float size = ssnoise(vec3(uv, 1. + (ts1 + ts2) * .3));
    vec3 treeBg = vec3(.7, .3, .3);
    float treeBg2 = ssnoise(vec3(floor(uv * size * (8. + 4. * cos((ts1 + ts2) * .3))), 1.)) * .5;
    treeBg.g += treeBg2 * .2;


    // Lol cool but not quite...
    // tree = mix(tree, treeBg, (ts1 - ts2) * 8. + uv.y * 2.);

    // Cutting between bark tree and tree mosss stuff ..
    // Note that 2.5 doesn't quite work on SD, to show both -- changing to 3 to tarnsition to wood faster
    // tree = mix(tree, treeBg, step(uv.x + uv.y, 5.2 + (pow(ts1, .3) - ts2) * 20.));


    vec3 darkbrown = vec3(.3, .2, .1);
    vec3 tan = vec3(.8, .6, .4);
    // Not seeded: the bark edge must stay clear of the text column
    float barkEdge = snoise(vec3(uv * .1, 1. + (ts1 + ts2) * .4));
    // barkEdge = pow(barkEdge, 3.);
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

   // ======================================================

    // Village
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


    // I actually like this a lot.. Add some lights? Just a big ass hill hahhaa
    // float cityY = snoise(vec3(uv.x, 1., 1.)) * 3.;

    // Also love this, cactus cities
    float cityY = snoise(vec3(uv.x * 10., 1., 1.)) * 3.;
    
    float pp = uProgress * 3.;

    cityY = ssnoise(vec3(floor(uv.x * 100. + 50. * cos(pp * .1)) * (.02 + .01 * cos(pp * .2)), 2., 3. + .2 * cos(pp))* 3.);

    village = mix(village, vec3(.05), step(uv.y, cityY));

    c += village * vs1 * vs2;

    }

   // ======================================================

    // Tide Pools
    // Huh should be 5. ... but want to make city disappear faster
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

    // Not seeded: the shoreline must stay clear of the text column
    float edgeNoise = snoise(vec3(uv.y * 70., 1., 2.));
    edgeNoise += snoise(vec3(uv.y * 2., 3., 4. + uProgress * 2.)) * 7.;

    // For tide pools on left, uv.x - 1.4 was good here
    float rockEdge = uIsMobile > .5 ? .4 : 1.;
    edgeNoise = step(edgeNoise * .005, uv.x - rockEdge);
    vec3 bg = mix(seaweed, vec3(1.) - vec3(.8,.8,.9), edgeNoise);

    float bgNoise = ssnoise(vec3(uv * 4., 1.));
    bgNoise += ssnoise(vec3(uv * 10., 2. + uProgress * 3.)) * (tps1);
    bgNoise = pow(bgNoise, 3.);
    bgNoise = abs(bgNoise);
    bgNoise = smoothstep(.25, .26, bgNoise);
    // Brighten pools slightly vs the ocean color
    tide = mix(rock, cerulean * 1.1, bgNoise);

    vec3 edge = vec3(1.) - vec3(.8, .8, .9);
    float waterNoise = ssnoise(vec3(uv * 4., 1. + uProgress * 5.));
    waterNoise += ssnoise(vec3(uv * 60., 3. + uProgress * 2.));
    waterNoise = step(waterNoise, 1.2);

    // Add pink to clouds
    vec3 cloud = vec3(1.);
    cloud = mix(cloud, vec3(1., .8, .8), rand(floor(uv * 8.)));

  // TODO: add a touch of green to ocean 
    edge = mix(cloud, cerulean, waterNoise);

    // Make it so tide pools are on right, not competing with text
    // tide = mix(tide, edge, edgeNoise);
    tide = mix(edge, tide, edgeNoise);

    c += tide * tps1 * tps2;

    }

   // ======================================================

    // Depths
    float diveTime = timeInterval * 6. * .99;
    float diveTransition = .1;


    if (uProgress < diveTime + diveTransition && uProgress > diveTime - diveTransition){

    float ds1 = smoothstep(diveTime - diveTransition, diveTime, uProgress);
    float ds2 = smoothstep(diveTime + diveTransition, diveTime, uProgress);


    // How far down we've dived through this section, 0 to 1
    float descent = smoothstep(diveTime - diveTransition, diveTime + diveTransition, uProgress);

    // Water: lighter toward the surface, darker as we descend
    vec3 surfaceColor = mix(vec3(.10, .28, .55), vec3(.04, .10, .30), descent);
    vec3 deepColor = vec3(.01, .02, .10);
    vec3 dive = mix(deepColor, surfaceColor, smoothstep(-.1, 1.1, suv.y));

    // Light shafts from the surface, slanted, fading with depth
    float shaftX = sx + suv.y * .35;
    float shaft = ssnoise(vec3(shaftX * 3.5, 0., 21. + descent * .8)) * .5 + .5;
    shaft = smoothstep(.5, .9, shaft) * smoothstep(.15, 1., suv.y);
    dive += vec3(.30, .55, .85) * shaft * .26 * (1. - descent * .7);

    // Reef ridges along the bottom: far layers sit higher and fade into the water,
    // near layers are darker and rise faster as we descend (parallax)
    for (int i = 0; i < 4; i++){
        float near = float(i) / 3.;
        float x = sx * mix(1.4, 3.2, near) + float(i) * 13.7;
        float ridge = ssnoise(vec3(x, float(i) * 3.1, 7.)) * .5
            + ssnoise(vec3(x * 2.3, float(i) * 3.1, 9.)) * .3
            + ssnoise(vec3(x * 6., float(i) * 3.1, 11.)) * .12;
        float base = mix(.34, .04, near) + descent * mix(.05, .28, near);
        float h = base + ridge * mix(.06, .2, near);
        float inside = smoothstep(h + .004, h - .004, suv.y);
        // Far ridges are hazy blue, near ones almost black
        vec3 ridgeColor = mix(vec3(.07, .17, .38), vec3(.005, .01, .04), near);
        ridgeColor = mix(ridgeColor, surfaceColor, .25 * (1. - near));
        dive = mix(dive, ridgeColor, inside);
    }

    c += dive * ds1 * ds2;

    }


   // ======================================================

    // Firework: gold lights gather as you reach the bottom, and burst when clicked

    if (uEnd > 0.) {
        // Screen units: 1 is the screen's height, on both axes
        vec2 p = fireP;
        vec2 center = fireCenter;
        float gather = smoothstep(0., 1., uEnd);

        // Hidden during a burst, fading back in at its end
        float lightsShown = uBurst > 0. ? smoothstep(.8, 1., uBurst) : 1.;
        float bright = smoothstep(0., .4, uEnd) * lightsShown * (1. + uGlow);

        for (int i = 0; i < 20; i++){
            float fi = float(i);
            // Scattered across the screen at first
            vec2 start = vec2(srand(vec2(fi, 3.)) * uAspect, srand(vec2(fi, 5.)));
            // A small cluster at the end, rearranged after each burst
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

            // A soft glow at the center as they set off
            float dc = distance(p, center);
            c += vec3(1., .9, .7) * exp(-dc * 22.) * pow(1. - t, 6.) * .9;

            // The shockwave's edge, faintly lit in the water's blue
            c += vec3(.35, .6, .9) * ringLight * .07;

            // Eels: each light swims outward on a gently curving path,
            // with a wave running down its tapering body
            for (int i = 0; i < 36; i++){
                float fi = float(i);
                float r1 = rand(vec2(fi, 23. + uBurstSeed));
                float r2 = rand(vec2(fi, 29. + uBurstSeed));
                float r3 = rand(vec2(fi, 31. + uBurstSeed));
                float r4 = rand(vec2(fi, 37. + uBurstSeed));
                // About 40% are young eels at half size, picked anew each burst
                float size = rand(vec2(fi, 43. + uBurstSeed)) < .4 ? .5 : 1.;

                float heading = 6.2831 * (fi / 36. + .3 * r1);
                // Bends left or right as it swims
                float curl = (r2 - .5) * 6.;
                float bodyLength = (.07 + .07 * r3) * size;
                // Distance swum so far: shoots out, then eases into a glide
                float swum = (.22 + .2 * r4) * (1. - pow(1. - t, 5.));
                float fade = 1. - smoothstep(.2, .5, t);

                // Skip eels nowhere near this pixel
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
                    // The wave travels from head to tail; it starts small near the center
                    float wave = sin(u * 42. / size - t * 24. + r2 * 6.2831) * waveSize * smoothstep(0., .06, u);
                    vec2 point = center + dir * u + normal * wave;

                    if (j > 0) {
                        vec2 pa = p - point;
                        vec2 ba = prev - point;
                        float k = clamp(dot(pa, ba) / (dot(ba, ba) + 1e-6), 0., 1.);
                        // Thick and bright at the head, thin and dim at the tail
                        float segAlong = (float(j) - 1. + k) / 12.;
                        float width = mix(.0035, .0004, segAlong) * size;
                        float d = max(length(pa - ba * k) - width, 0.);
                        float taper = mix(1., .25, segAlong);
                        bodyGlow = max(bodyGlow, taper * (.0011 * size / max(d, .0006)) * exp(-d * 55. / size));
                    }
                    prev = point;
                }

                // Gold heads, turning as they swim away: about a third each to the water's blue,
                // a green moray's yellow-green and violet, picked anew each burst
                float r5 = rand(vec2(fi, 41. + uBurstSeed));
                vec3 swimCol = r5 < .333 ? vec3(.45, .8, 1.)
                    : r5 < .667 ? vec3(.55, .85, .3)
                    : vec3(.75, .5, 1.);
                vec3 col = mix(vec3(1., .78, .35), swimCol, smoothstep(.05, .3, t));
                c += col * bodyGlow * fade * 1.6;
            }
        }
    }

    // c = vec3(vUv, .5);
    gl_FragColor = vec4(c, 1.);


}