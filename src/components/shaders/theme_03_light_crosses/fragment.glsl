varying vec2 vUv;

precision mediump float;

uniform float uAspect;
uniform float uProgress;
uniform float uTime;
uniform float uIsMobile;

void main()
{
    vec2 uv = vUv;
    uv.x *= uAspect;

    vec3 bgColor = vec3(0.92);
    vec3 crossColor = vec3(0.7);

    float spacing = 0.04;
    // Position within each grid cell (-0.5 to 0.5)
    vec2 cell = fract(uv / spacing) - 0.5;

    // Cross dimensions
    float thickness = 0.035;
    float armLength = 0.22;

    // Horizontal and vertical bars
    float horizontal = step(abs(cell.y), thickness * 0.5)
                     * step(abs(cell.x), armLength * 0.5);

    float vertical = step(abs(cell.x), thickness * 0.5)
                   * step(abs(cell.y), armLength * 0.5);

    float crossMask = max(horizontal, vertical);

    vec3 color = mix(bgColor, crossColor, crossMask);

    gl_FragColor = vec4(color, 1.0);
}
