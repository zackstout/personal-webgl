varying vec2 vUv;

precision mediump float;

uniform float uAspect;
uniform float uProgress;
uniform float uTime;
uniform float uIsMobile;

// Set per theme in themes.ts
uniform vec3 uBg;
uniform vec3 uFg;
// The colors the crosses pulse to while they turn: uAccent at the band's center, uAccentEdge on both sides
uniform vec3 uAccent;
uniform vec3 uAccentEdge;

const float PI = 3.14159265;

// Signed distance to an axis-aligned box centered at the origin
float sdBox(vec2 p, vec2 halfSize)
{
    vec2 d = abs(p) - halfSize;
    return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}

float hash(vec2 p)
{
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

// Smooth 1D value noise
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

    // A soft band that sweeps up the screen as you scroll: one pass every two screens.
    // It starts and wraps below/above the screen, so the page loads plain and never jumps.
    float bandCenter = mix(-0.25, 1.25, fract(uProgress * 0.5));
    // Use the cell's center rather than the pixel, so each cross turns as a whole
    vec2 cellId = floor(uv / spacing);
    vec2 cellCenter = (cellId + 0.5) * spacing;

    // Bend the band: a slow wave across the screen that drifts as you scroll,
    // plus smooth noise, plus a little jitter per cross so the edge isn't a clean line
    float bend = 0.06 * sin(cellCenter.x * 3.0 + uProgress * 2.0)
               + 0.05 * (noise(cellCenter.x * 5.0 + uProgress * 1.5) - 0.5)
               + 0.03 * (hash(cellId) - 0.5);
    float band = exp(-pow((cellCenter.y + bend - bandCenter) / 0.12, 2.0));

    // Position within each grid cell (-0.5 to 0.5), turned toward an x inside the band
    vec2 cell = fract(uv / spacing) - 0.5;
    cell = rotate(band * PI * 0.25) * cell;
    cell /= 1.0 + 0.25 * band;

    // Cross dimensions, in cell units
    float thickness = 0.035;
    float armLength = 0.22;

    float d = min(
        sdBox(cell, vec2(armLength, thickness) * 0.5),
        sdBox(cell, vec2(thickness, armLength) * 0.5)
    );
    // Anti-aliased edge, about one pixel wide
    float aa = fwidth(d);
    float crossMask = 1.0 - smoothstep(-aa, aa, d);

    // Inside the band, push the crosses a little further from the background.
    // Keeps every value between bg and about 1.35x the normal cross contrast.
    vec3 fg = mix(uFg, uFg + (uFg - uBg) * 0.35, band);
    // And pulse to the accent colors: blue on both sides of the band, purple where they've turned furthest.
    // The tint rises early, so the blue edges show before the crosses have turned much.
    vec3 accent = mix(uAccentEdge, uAccent, smoothstep(0.35, 0.9, band));
    fg = mix(fg, accent, smoothstep(0.0, 0.45, band) * 0.85);

    vec3 color = mix(uBg, fg, crossMask);

    gl_FragColor = vec4(color, 1.0);
}
