varying vec2 vUv;

precision highp float;

uniform float uAspect;
uniform float uProgress;
uniform float uTime;
uniform float uIsMobile;

// Set per theme in themes.ts: the paper and the ink of its grid
uniform vec3 uBg;
uniform vec3 uFg;

#include ../common/noise.glsl

// Minor grid spacing, in screen heights: well above the text size, with fine lines
const float CELL = 0.025;
// A heavier major line every this many cells
const float MAJOR = 5.0;

// Line half-widths, in device pixels
const float MINOR_WIDTH = 0.5;
const float MAJOR_WIDTH = 0.9;
// How strongly each kind of line shows the ink color (1 = full uFg)
const float MINOR_INK = 0.4;
const float MAJOR_INK = 0.85;

// Antialiased grid lines: 1 on a line, 0 between them. g is the position in grid units.
float gridLines(vec2 g, float halfWidth)
{
    // Distance to the nearest line in each direction, in pixels
    vec2 d = abs(fract(g - 0.5) - 0.5) / max(fwidth(g), 1e-4);
    vec2 line = 1.0 - smoothstep(halfWidth - 0.5, halfWidth + 0.5, d);
    return max(line.x, line.y);
}

void main()
{
    vec2 uv = vUv;
    uv.x *= uAspect;

    // The sheet slides up at a quarter of the page's speed as you scroll
    vec2 p = uv + vec2(0.0, -uProgress * 0.25);

    float minor = gridLines(p / CELL, MINOR_WIDTH);
    float major = gridLines(p / (CELL * MAJOR), MAJOR_WIDTH);

    // Printed ink isn't perfectly even: let the lines fade a little along their length
    float evenness = mix(0.75, 1.0, valueNoise(p * 9.0));
    float ink = max(minor * MINOR_INK, major * MAJOR_INK) * evenness;

    vec3 color = mix(uBg, uFg, ink);

    // Paper: a soft, large mottling plus a fine per-pixel grain.
    // Both scale with the paper's distance from black, so they stay subtle on dark and light alike.
    float mottle = fbm(p * 2.5, 3) - 0.5;
    float grain = hash12(gl_FragCoord.xy) - 0.5;
    color *= 1.0 + mottle * 0.06 + grain * 0.025;

    gl_FragColor = vec4(color, 1.0);
}
