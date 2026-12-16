varying vec2 vUv;

precision highp float;

uniform float uAspect;
uniform float uProgress;
uniform float uTime;
uniform float uIsMobile;

// Set per theme in themes.ts: the two greys the dither switches between
uniform vec3 uBg;
uniform vec3 uFg;
// The current page's accent colors, used faintly in the lit areas
uniform vec3 uAccent;
uniform vec3 uAccentEdge;

#include ../common/noise.glsl

// Size of one dither dot, in device pixels (one CSS pixel on most phones and retina screens)
const float DOT = 2.0;

// Ordered (Bayer) dither thresholds in [0, 1), built up from the 2x2 matrix
float bayer2(vec2 a)
{
    a = floor(a);
    return fract(a.x / 2.0 + a.y * a.y * 0.75);
}

float bayer4(vec2 a)
{
    return bayer2(0.5 * a) * 0.25 + bayer2(a);
}

float bayer8(vec2 a)
{
    return bayer4(0.5 * a) * 0.25 + bayer2(a);
}

void main()
{
    vec2 uv = vUv;
    uv.x *= uAspect;

    // A large, soft light field: two broad noise shapes far bigger than the text.
    // Scrolling pans the field up slower than the page and slowly morphs it.
    vec2 p = uv * 1.3 - vec2(0.0, uProgress * 0.3);
    float field = fbm(p + vec2(uProgress * 0.07, 0.0), 2);
    // Stretch it hard so there are solid dark areas and lit areas, with a dithered falloff between
    float light = smoothstep(0.38, 0.68, field);

    // Each dot is either bg or fg; the share of fg dots follows the light field
    float threshold = bayer8(gl_FragCoord.xy / DOT);
    float on = step(threshold + 0.001, light);

    // The lit dots lean faintly toward the page accent, more where the light is strongest
    vec3 accent = mix(uAccentEdge, uAccent, light);
    // (accent scaled down to about the fg grey's brightness, so the range stays narrow)
    vec3 tint = uBg + accent * (uFg.g - uBg.g);
    vec3 fg = mix(uFg, tint, 0.4);

    gl_FragColor = vec4(mix(uBg, fg, on), 1.0);
}
