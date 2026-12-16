varying vec2 vUv;

precision highp float;

uniform float uAspect;
uniform float uProgress;
uniform float uTime;
uniform float uIsMobile;

// Set per theme in themes.ts: the night sky, and the two curtain colors
uniform vec3 uBg;
uniform vec3 uTeal;
uniform vec3 uViolet;

#include ../common/noise.glsl

// One aurora curtain: a bright, wavy lower edge at about baseY, fading upward over `height`,
// broken into soft vertical rays. Returns its brightness, roughly 0 to 1.
//   t: the curtain's clock (time plus scroll); seed: keeps the curtains apart
float curtain(vec2 uv, float baseY, float height, float t, float seed)
{
    // The edge wanders slowly: a big domain-warped fold plus a smaller ripple
    float warp = fbm(vec2(uv.x * 0.6 + t * 0.3, seed + t * 0.1), 3);
    float edgeY = baseY
        + 0.35 * (fbm(vec2(uv.x * 0.9 + warp * 1.5 - t * 0.2, seed + 3.7), 3) - 0.5)
        + 0.02 * sin(uv.x * 7.0 + t * 1.3 + seed);

    float above = uv.y - edgeY;
    // A soft lower edge (so there's no hard line), then a long fade upward
    float body = smoothstep(-0.03, 0.015, above) * exp(-max(above, 0.0) / height);

    // Vertical rays: noise that varies only across the screen, so it draws tall streaks.
    // They lean a little with height and follow the edge's folds, and drift sideways.
    float rx = (uv.x + warp * 0.4 + above * 0.3) - t * 0.05;
    float rays = 0.6 * valueNoise(vec2(rx * 14.0, seed)) + 0.4 * valueNoise(vec2(rx * 37.0, seed + 5.0));
    rays = mix(0.3, 1.0, smoothstep(0.25, 0.8, rays));

    // Brighter in some stretches than others along its length
    float strength = smoothstep(0.25, 0.7, fbm(vec2(uv.x * 0.7 - t * 0.15, seed + 9.1), 2));

    return body * rays * strength;
}

void main()
{
    vec2 uv = vUv;
    uv.x *= uAspect;

    // Time moves it very slowly; scrolling moves it faster. With reduced motion uTime stays still.
    float t = uTime * 0.015 + uProgress * 0.6;

    // A teal curtain across the top of the screen and a violet one along the bottom,
    // leaving the middle (where most text sits) nearly dark
    float top = curtain(uv, 0.74, 0.12, t, 0.0);
    float bottom = curtain(uv, 0.02, 0.09, t * 0.8, 21.0);
    // Keep each to its own edge
    top *= smoothstep(0.55, 0.8, uv.y);
    bottom *= 1.0 - smoothstep(0.15, 0.4, uv.y);

    // Each curtain's color shifts a little toward the other's along its height, like real aurora
    vec3 topColor = mix(uTeal, uViolet, smoothstep(0.85, 1.05, uv.y) * 0.6);
    vec3 bottomColor = mix(uViolet, uTeal, smoothstep(0.0, 0.25, uv.y) * 0.35);

    vec3 color = uBg + topColor * top + bottomColor * bottom;

    // Dark gradients band visibly on 8-bit screens; a half-step of noise per pixel hides it
    color += (hash12(gl_FragCoord.xy) - 0.5) / 255.0;

    gl_FragColor = vec4(color, 1.0);
}
