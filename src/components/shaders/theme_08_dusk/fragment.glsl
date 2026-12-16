varying vec2 vUv;

precision highp float;

uniform float uAspect;
uniform float uProgress;
uniform float uTime;
uniform float uIsMobile;

// Set per theme in themes.ts: how bright the sky gets, and how much of its color it keeps
uniform float uBrightness;
uniform float uSaturation;

#include ../common/noise.glsl

// The Sunset sky colors (kept in step with `sky` in themes.ts)
const vec3 PINK = vec3(1.0, 0.55, 0.64);
const vec3 ORANGE = vec3(1.0, 0.55, 0.0);
const vec3 MAIZE = vec3(1.0, 0.95, 0.4);
const vec3 BABYBLUE = vec3(0.5, 0.8, 0.96);
const vec3 PURPLEBLUE = vec3(0.4, 0.4, 0.8);

// The four sky gradients from the Sunset theme, by height on screen (y from 0 to 1)
vec3 skyState(float i, float y)
{
    if (i < 0.5) return mix(PINK, MAIZE, clamp(y - 0.5, 0.0, 1.0));
    if (i < 1.5) return mix(ORANGE, BABYBLUE, clamp(y + 0.2, 0.0, 1.0));
    if (i < 2.5) return mix(BABYBLUE, PURPLEBLUE, clamp(y - 0.1, 0.0, 1.0));
    return mix(PURPLEBLUE, PINK, clamp(0.5 - y, 0.0, 1.0));
}

void main()
{
    float y = vUv.y;

    // Cycle through the four skies as you scroll, as Sunset does: one full cycle every five screens
    float t = fract(uProgress * 0.2 + 0.7) * 4.0;
    float i = floor(t);
    vec3 sky = mix(skyState(i, y), skyState(mod(i + 1.0, 4.0), y), fract(t));

    // Muted and dark enough for light text: pull toward grey, then scale down.
    // The bottom of the screen is darker still, like the ground side of a dusk sky.
    float grey = dot(sky, vec3(0.299, 0.587, 0.114));
    sky = mix(vec3(grey), sky, uSaturation);
    sky *= uBrightness * mix(0.6, 1.0, smoothstep(0.0, 0.8, y));

    // A faint brighter glow low on the screen, where the sun has just set
    vec2 uv = vUv;
    uv.x *= uAspect;
    float glow = exp(-pow(length((uv - vec2(0.5 * uAspect, -0.15)) * vec2(0.6, 1.4)), 2.0) * 3.0);
    sky += skyState(i, 0.0) * glow * uBrightness * 0.35;

    // Dark gradients band visibly on 8-bit screens; a half-step of noise per pixel hides it
    sky += (hash12(gl_FragCoord.xy) - 0.5) / 255.0;

    gl_FragColor = vec4(sky, 1.0);
}
