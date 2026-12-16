varying vec2 vUv;

precision highp float;

uniform float uAspect;
uniform float uProgress;
uniform float uTime;
uniform float uIsMobile;

// Set per theme in themes.ts: the background, and the color of the cell edges
// (brighter than the background on dark themes, darker on light ones)
uniform vec3 uBg;
uniform vec3 uFg;
// The current page's accent colors: each cell is tinted faintly with a mix of the two
uniform vec3 uAccent;
uniform vec3 uAccentEdge;

#include ../common/noise.glsl

const float TAU = 6.2831853;

// Cell size, in screen heights: far bigger than the text
const float CELL = 0.16;
// How strongly cells are tinted, as a share of the edge color's distance from the background
const float TINT = 0.5;
// How much of the accent's color the tint keeps (the rest goes grey)
const float SATURATION = 0.8;

// The seed point of grid square id, in [0, 1]^2 within the square.
// Each wanders on its own small loop as you scroll, so the edges between cells slide.
vec2 seedPoint(vec2 id)
{
    vec2 h = vec2(hash12(id), hash12(id + 17.3));
    return 0.5 + 0.32 * sin(h * TAU + uProgress * mix(vec2(0.4), vec2(0.9), h.yx));
}

// Voronoi with the exact distance to the nearest cell border (after Inigo Quilez's method):
// a first pass finds the nearest seed, a second measures to the bisectors with its neighbors.
// Returns the border distance (in cell units); also gives the cell's id and the offset to its seed.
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

    // The sheet slides up at a fifth of the page's speed as you scroll
    vec2 p = (uv - vec2(0.0, uProgress * 0.2)) / CELL;
    // One pixel, in cell units (taken before the loops, where fwidth is reliable)
    float px = fwidth(p.y);

    vec2 cellId;
    vec2 toSeed;
    float edge = voronoi(p, cellId, toSeed);

    // Each cell's tint: somewhere between the two page accents, drifting slowly as you scroll,
    // and muted toward grey. About one cell in four is left untinted, like clear glass.
    float h = hash12(cellId + 3.1);
    vec3 accent = mix(uAccentEdge, uAccent, 0.5 + 0.5 * sin(h * TAU + uProgress * 0.6));
    float grey = dot(accent, vec3(0.299, 0.587, 0.114));
    accent = mix(vec3(grey), accent, SATURATION);
    float amount = TINT * step(0.25, hash12(cellId + 8.7));

    // Glass is uneven: a little lighter toward each cell's rim, with a soft mottling across it
    amount *= mix(0.6, 1.0, smoothstep(0.0, 0.7, length(toSeed)));
    amount *= mix(0.7, 1.0, valueNoise(p * 2.3 + h * 10.0));

    // On dark themes the tint is added; on light ones its complement is taken away.
    // Either way it's scaled to the edge color's distance from the background, so the range stays narrow.
    float delta = uFg.g - uBg.g;
    vec3 color = uBg + (delta > 0.0 ? accent : accent - 1.0) * abs(delta) * amount;

    // Thin, antialiased edges (about one device pixel either side), with a faint soft glow beside them
    float line = 1.0 - smoothstep(0.6 * px, 1.6 * px, edge);
    float glow = exp(-edge / 0.06) * 0.15;
    color = mix(color, uFg, clamp(line + glow, 0.0, 1.0));

    // Dark gradients band visibly on 8-bit screens; a half-step of noise per pixel hides it
    color += (hash12(gl_FragCoord.xy) - 0.5) / 255.0;

    gl_FragColor = vec4(color, 1.0);
}
