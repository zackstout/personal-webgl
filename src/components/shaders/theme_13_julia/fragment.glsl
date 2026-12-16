varying vec2 vUv;

precision highp float;

uniform float uAspect;
uniform float uProgress;
uniform float uTime;
uniform float uIsMobile;

// Set per theme in themes.ts: the background, and the color of the set's boundary line
// (brighter than the background on dark themes, darker on light ones)
uniform vec3 uBg;
uniform vec3 uFg;
// The current page's accent colors: the glow around the boundary leans toward them
uniform vec3 uAccent;
uniform vec3 uAccentEdge;

#include ../common/noise.glsl

// Iterations before a point counts as inside the set. Higher shows finer detail near the
// boundary but costs more on phones; this shader renders on every scroll frame.
const int MAX_ITER = 80;
// Escape radius, squared. Large, so the smooth iteration count and distance estimate are accurate.
const float BAILOUT = 256.0;

vec2 cmul(vec2 a, vec2 b)
{
    return vec2(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);
}

// The Julia parameter c for the current scroll position: a point that travels around the edge
// of the Mandelbrot set's main cardioid (one loop about every 25 screens), swinging a little
// inside and outside it, so the set morphs between connected shapes and sparkling dust.
vec2 juliaC(float progress)
{
    float theta = 2.1 + progress * 0.25;
    vec2 e1 = vec2(cos(theta), sin(theta));
    vec2 e2 = vec2(cos(2.0 * theta), sin(2.0 * theta));
    // The cardioid's edge: c = e^(i theta) / 2 - e^(2 i theta) / 4
    vec2 edge = 0.5 * e1 - 0.25 * e2;
    float r = 0.99 + 0.025 * sin(progress * 0.7);
    return edge * r;
}

void main()
{
    vec2 uv = vUv;
    uv.x *= uAspect;

    // The set, centered on the screen and about as tall as it; phones zoom in a little.
    // It turns very slowly as you scroll.
    float scale = mix(2.8, 3.6, uIsMobile);
    vec2 p = (uv - vec2(0.5 * uAspect, 0.5)) * scale;
    float a = uProgress * 0.04;
    p = mat2(cos(a), sin(a), -sin(a), cos(a)) * p;

    // One pixel, in the set's units (taken before the loop, where fwidth is reliable)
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
    // The logs below only make sense for escaped points (|z| > 1); inside the set they'd give NaN,
    // which survives multiplying by 0, so clamp before taking them
    float zzSafe = max(zz, BAILOUT);

    // Distance to the set's boundary (the standard distance estimate), drawn only outside the set
    float dist = 0.25 * sqrt(zzSafe / max(dot(dz, dz), 1e-20)) * log(zzSafe);
    float distPx = dist / px;

    // A thin, antialiased boundary line, and a soft glow around it that fades over the set's own scale
    float line = escaped * (1.0 - smoothstep(0.5, 1.5, distPx));
    float glow = escaped * exp(-dist / 0.04);

    // Faint equipotential lines outside the set, from the smooth iteration count.
    // Near the boundary they bunch together, so they fade out where they'd be closer than a few pixels.
    float smoothN = n - log2(log2(zzSafe)) + 3.0;
    float bands = smoothN * 0.5;
    float bandPx = abs(fract(bands - 0.5) - 0.5) / max(fwidth(bands), 1e-4);
    float contour = escaped * (1.0 - smoothstep(0.3, 1.3, bandPx));
    contour *= 1.0 - smoothstep(0.08, 0.3, fwidth(bands));
    // ...and they fade out far from the set, too
    contour *= smoothstep(14.0, 4.0, smoothN);

    // Inside the set, a barely-there fill
    float fill = 1.0 - escaped;

    // On dark themes the accent is added; on light ones its complement is taken away,
    // scaled to the line color's distance from the background so the range stays narrow
    float delta = uFg.g - uBg.g;
    vec3 accent = mix(uAccentEdge, uAccent, glow);
    vec3 tint = (delta > 0.0 ? accent : accent - 1.0) * abs(delta);

    vec3 color = uBg;
    color += tint * (glow * 0.35 + fill * 0.12);
    color += (uFg - uBg) * contour * 0.3;
    color = mix(color, uFg, line * 0.9);

    // Dark gradients band visibly on 8-bit screens; a half-step of noise per pixel hides it
    color += (hash12(gl_FragCoord.xy) - 0.5) / 255.0;

    gl_FragColor = vec4(color, 1.0);
}
