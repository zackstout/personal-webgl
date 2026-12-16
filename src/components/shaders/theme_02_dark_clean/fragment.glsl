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

    // TODO: placeholder color
    vec3 color = vec3(0.04);

    gl_FragColor = vec4(color, 1.0);
}
