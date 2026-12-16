varying vec2 vUv;

precision highp float;

uniform float uAspect;
uniform float uProgress;
uniform float uTime;
uniform float uIsMobile;

// Set per theme in themes.ts
uniform vec3 uBg;
uniform vec3 uFg;
// The current page's accent colors, used faintly along some stretches of path
uniform vec3 uAccent;
uniform vec3 uAccentEdge;

#include ../common/noise.glsl

// Cell size as a share of the screen height: wide cells, so you see long paths rather than tiles
const float CELL = 0.11;
// Line half-width, in cell units
const float HALF_WIDTH = 0.014;
// How often each tile switches as you scroll: about once every 1 / FLIP_RATE screens, at its own moment
const float FLIP_RATE = 0.3;

// Two quarter circles around opposite corners, each joining the midpoints of two edges.
// Mirroring q gives the other tile.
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
    // The pattern pans up a little slower than the page
    uv.y -= uProgress * 0.2;

    vec2 cellId = floor(uv / CELL);
    // Position within the cell, -0.5 to 0.5
    vec2 q = fract(uv / CELL) - 0.5;

    // Each tile starts as one of the two tiles at random. As you scroll, it switches to the other
    // tile at its own moment, which reroutes the paths. The switch is a short crossfade, so it
    // reads as the path redrawing itself rather than a jump.
    float phase = uProgress * FLIP_RATE + hash12(cellId + 7.3);
    float flips = floor(phase) + step(0.5, hash12(cellId));
    float fade = smoothstep(0.8, 1.0, fract(phase));

    // The current tile and the one it's turning into
    float current = tileLine(mod(flips, 2.0) < 0.5 ? q : vec2(-q.x, q.y));
    float next = tileLine(mod(flips, 2.0) < 0.5 ? vec2(-q.x, q.y) : q);
    float line = mix(current, next, fade);

    // Some stretches of path lean toward the page accent: large soft areas from noise
    float tint = smoothstep(0.55, 0.75, fbm(uv * 1.5 + 2.0, 2));
    vec3 accent = mix(uAccentEdge, uAccent, tint);
    vec3 fg = mix(uFg, uBg + accent * (uFg.g - uBg.g) * 1.4, tint * 0.7);

    gl_FragColor = vec4(mix(uBg, fg, line), 1.0);
}
