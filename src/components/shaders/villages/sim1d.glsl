// One generation of an elementary (1D) automaton. Rows are generations: the top row is the
// seed, and each row below is computed from the row above it, one row per pass.
// State: r = alive, g = age (kept full, so the town view never flashes),
// b = which neighborhood made the cell (left*4 + self*2 + right), over 7.
uniform sampler2D uState;
// The seed row, N×1
uniform sampler2D uSeed;
uniform float uN;
// The row this pass computes, counted from the top
uniform float uRow;
// The Wolfram rule number as an 8-bit mask: bit p set means pattern p makes a live cell
uniform float uRule;

varying vec2 vUv;

// The left and right edges wrap around
float alive(float x, float y) {
  x = mod(x + uN, uN);
  return step(0.5, texture2D(uState, (vec2(x, y) + 0.5) / uN).r);
}

float bit(float mask, float n) {
  return mod(floor(mask / exp2(n) + 0.001), 2.0);
}

void main() {
  vec2 cell = floor(vUv * uN);
  // Texture rows run bottom to top
  float row = uN - 1.0 - cell.y;

  if (row < uRow - 0.5) {
    // Already computed
    gl_FragColor = texture2D(uState, (cell + 0.5) / uN);
  } else if (row > uRow + 0.5) {
    // Not reached yet
    gl_FragColor = vec4(0.0, 1.0, 0.0, 1.0);
  } else if (row < 0.5) {
    float s = step(0.5, texture2D(uSeed, vec2((cell.x + 0.5) / uN, 0.5)).r);
    gl_FragColor = vec4(s, 1.0, 0.0, 1.0);
  } else {
    float above = cell.y + 1.0;
    float pattern = 4.0 * alive(cell.x - 1.0, above) + 2.0 * alive(cell.x, above) + alive(cell.x + 1.0, above);
    gl_FragColor = vec4(bit(uRule, pattern), 1.0, pattern / 7.0, 1.0);
  }
}
