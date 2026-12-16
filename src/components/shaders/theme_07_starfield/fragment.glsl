varying vec2 vUv;

precision highp float;

uniform float uAspect;
uniform float uProgress;
uniform float uTime;
uniform float uIsMobile;

// Set per theme in themes.ts: the night sky and the brightest star color
uniform vec3 uBg;
uniform vec3 uFg;
// The current page's accent colors: some stars and the faint haze lean toward them
uniform vec3 uAccent;
uniform vec3 uAccentEdge;

#include ../common/noise.glsl

const float TAU = 6.2831853;

// One layer of stars: at most one star per grid cell, placed at random inside it.
// Sizes are in screen heights, so stars look the same size on every screen.
//   cell: grid size; density: share of cells with a star; radius: star radius;
//   speed: how far the layer drifts per screen scrolled (nearer layers drift more); bright: peak brightness
// px is one pixel in screen heights; it comes from main, because fwidth is unreliable after the early return
vec3 starLayer(vec2 uv, float px, float cell, float density, float radius, float speed, float bright, float seed)
{
    uv.y -= uProgress * speed;
    vec2 id = floor(uv / cell);
    vec2 local = fract(uv / cell);

    float h = hash12(id + seed);
    if (h > density) return vec3(0.0);

    // Keep stars away from the cell edges, so no star is cut off by its neighbor's cell
    vec2 pos = 0.25 + 0.5 * vec2(hash12(id + seed + 1.7), hash12(id + seed + 4.1));
    float d = length(local - pos) * cell;

    // Most stars are dim; a few are bright
    float h2 = hash12(id + seed + 9.3);
    float level = mix(0.25, 1.0, h2 * h2 * h2);
    // A gentle twinkle as you scroll, each star at its own phase
    level *= 0.8 + 0.2 * sin(h2 * TAU * 7.0 + uProgress * 3.0);

    float r = radius * mix(0.7, 1.3, h2);
    float core = 1.0 - smoothstep(r - px, r + px, d);
    // A faint halo around the bigger, brighter stars
    float halo = exp(-d / (r * 3.0)) * 0.12 * step(0.6, h2);

    // About one star in four takes on the page accent
    vec3 tint = hash12(id + seed + 2.9) < 0.25 ? mix(uFg, uAccentEdge, 0.6) : uFg;
    return tint * (core + halo) * level * bright;
}

void main()
{
    vec2 uv = vUv;
    uv.x *= uAspect;

    // A very faint haze, like a far-off band of the galaxy, in the page accent
    float haze = smoothstep(0.45, 0.8, fbm(uv * 0.9 - vec2(0.0, uProgress * 0.03), 3));
    vec3 color = uBg + mix(uAccentEdge, uAccent, haze) * haze * 0.025;

    float px = fwidth(uv.y);

    // Far, middle and near layers
    color += starLayer(uv, px, 0.03, 0.45, 0.0011, 0.03, 0.45, 0.0);
    color += starLayer(uv, px, 0.06, 0.35, 0.0015, 0.1, 0.7, 31.0);
    color += starLayer(uv, px, 0.13, 0.3, 0.002, 0.25, 1.0, 57.0);

    gl_FragColor = vec4(color, 1.0);
}
