// Shared noise helpers. Include with: #include ../common/noise.glsl
// The hash avoids sin(), which loses precision on some phone GPUs.

// Random value in [0, 1) for a 2D point
float hash12(vec2 p)
{
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
}

// Smooth 2D value noise in [0, 1]
float valueNoise(vec2 p)
{
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);

    float a = hash12(i);
    float b = hash12(i + vec2(1.0, 0.0));
    float c = hash12(i + vec2(0.0, 1.0));
    float d = hash12(i + vec2(1.0, 1.0));

    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

// Fractal noise: up to 6 octaves of value noise, roughly in [0, 1].
// Fewer octaves give smoother shapes; more add fine detail.
// Each octave is rotated so the grid of the underlying noise doesn't show.
float fbm(vec2 p, int octaves)
{
    const mat2 octaveTurn = mat2(0.8, 0.6, -0.6, 0.8);
    float sum = 0.0;
    float amplitude = 0.5;
    float total = 0.0;
    // GLSL ES 1.0 needs a constant loop bound, so loop to the maximum and stop early
    for (int i = 0; i < 6; i++)
    {
        if (i >= octaves) break;
        sum += amplitude * valueNoise(p);
        total += amplitude;
        p = octaveTurn * p * 2.03 + 17.1;
        amplitude *= 0.5;
    }
    return sum / total;
}

float fbm(vec2 p)
{
    return fbm(p, 5);
}
