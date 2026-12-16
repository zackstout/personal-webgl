// One generation of a Life-like rule. State: r = alive, g = steps since the cell last changed.
uniform sampler2D uState;
uniform float uN;
// Birth and survival as 9-bit masks: bit n set means "n live neighbors"
uniform float uBirth;
uniform float uSurvive;

varying vec2 vUv;

// Cells past the edge are dead, so towns stop at the map's border
float alive(vec2 cell) {
  if (cell.x < 0.0 || cell.y < 0.0 || cell.x >= uN || cell.y >= uN) return 0.0;
  return step(0.5, texture2D(uState, (cell + 0.5) / uN).r);
}

float bit(float mask, float n) {
  return mod(floor(mask / exp2(n) + 0.001), 2.0);
}

void main() {
  vec2 cell = floor(vUv * uN);
  vec4 state = texture2D(uState, (cell + 0.5) / uN);
  float self = step(0.5, state.r);

  float n = 0.0;
  for (int dx = -1; dx <= 1; dx++) {
    for (int dy = -1; dy <= 1; dy++) {
      if (dx == 0 && dy == 0) continue;
      n += alive(cell + vec2(float(dx), float(dy)));
    }
  }

  float next = self > 0.5 ? bit(uSurvive, n) : bit(uBirth, n);
  float age = next == self ? min(state.g + 1.0 / 255.0, 1.0) : 0.0;
  gl_FragColor = vec4(next, age, 0.0, 1.0);
}
