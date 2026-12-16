// Founds a settlement: a random cluster of live cells inside a circle
uniform sampler2D uState;
uniform float uN;
uniform vec2 uCenter; // in cells
uniform float uRadius; // in cells
uniform float uDensity;
uniform float uSalt;

varying vec2 vUv;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7)) + uSalt * 17.13) * 43758.5453);
}

void main() {
  vec2 cell = floor(vUv * uN);
  vec4 state = texture2D(uState, (cell + 0.5) / uN);
  if (length(cell + 0.5 - uCenter) < uRadius && hash(cell) < uDensity) {
    state = vec4(1.0, 0.0, 0.0, 1.0);
  }
  gl_FragColor = state;
}
