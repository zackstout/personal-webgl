varying vec2 vUv;

// The noise needs full precision: mediump makes the contours wobble on some phones
precision highp float;

uniform float uAspect;
uniform float uProgress;
uniform float uTime;
uniform float uIsMobile;

// Set per theme in themes.ts
uniform vec3 uBg;
uniform vec3 uFg;
// How strongly the heavy index contours are drawn (0 to 1)
uniform float uIndexStrength;
// The current page's accent color, used faintly on the index contours
uniform vec3 uAccentEdge;

#include ../common/noise.glsl

// How many contour levels span the full height range
const float LEVELS = 16.0;
// Every Nth contour is a heavier index contour, as on a real map
const float INDEX_EVERY = 5.0;

// 1.0 on a contour line, fading to 0.0 about one pixel past `halfWidth` pixels from it
float contour(float level, float halfWidth)
{
    // Distance to the nearest whole level, in pixels
    float d = abs(fract(level - 0.5) - 0.5) / max(fwidth(level), 1e-4);
    return 1.0 - smoothstep(halfWidth - 0.5, halfWidth + 0.5, d);
}

void main()
{
    vec2 uv = vUv;
    uv.x *= uAspect;

    // Hills about a third of the screen across, so the pattern is far bigger than the text.
    // Scrolling pans the map up a little slower than the page, like distant ground.
    vec2 p = uv * 2.2 - vec2(0.0, uProgress * 0.25);
    // A slow warp keeps the hills from looking like blobs on a grid
    p += 0.35 * vec2(fbm(p + 3.7, 2), fbm(p - 8.3, 2));
    // Only 3 octaves: more would add letter-sized islands and wiggles that compete with the text
    float height = fbm(p, 3);

    // Scrolling also raises the cut height, so the lines creep uphill and rings shrink and vanish
    float level = height * LEVELS - uProgress * 0.6;

    float minor = contour(level, 0.5);
    float index = contour(level / INDEX_EVERY, 0.8);

    // Very faint shading: higher ground is a touch further from the background
    vec3 color = mix(uBg, uFg, 0.1 * height);
    // Minor contours at reduced contrast; index contours a little stronger, with a hint of the page accent
    color = mix(color, uFg, minor * 0.5);
    vec3 indexColor = mix(uFg, uAccentEdge, 0.15);
    color = mix(color, indexColor, index * uIndexStrength);

    gl_FragColor = vec4(color, 1.0);
}
