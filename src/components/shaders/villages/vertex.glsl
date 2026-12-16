// A full-screen quad: the plane is already in clip space, so no camera math
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
