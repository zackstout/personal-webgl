// Draws a 1D automaton, tinting each live cell by the neighborhood that made it,
// in the same colors as the rule legend. Cells are drawn as tiles with a thin gap.
uniform sampler2D uState;
uniform float uN;
uniform vec3 uGround;
// The seed row, which no neighborhood made
uniform vec3 uSeedColor;
// One color per neighborhood pattern, 0 (000) to 7 (111)
uniform vec3 uColors[8];

varying vec2 vUv;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
}

void main() {
  vec2 cell = floor(vUv * uN);
  vec4 state = texture2D(uState, (cell + 0.5) / uN);
  vec3 color = uGround;

  if (state.r > 0.5) {
    if (cell.y > uN - 1.5) {
      color = uSeedColor;
    } else {
      int pattern = int(floor(state.b * 7.0 + 0.5));
      for (int i = 0; i < 8; i++) {
        if (i == pattern) color = uColors[i];
      }
    }
    color *= 1.0 + (hash(cell) - 0.5) * 0.1;

    // A thin gap around each tile, so the grid reads as cells
    vec2 f = fract(vUv * uN);
    float edge = min(min(f.x, 1.0 - f.x), min(f.y, 1.0 - f.y));
    float px = fwidth(vUv.x * uN);
    color = mix(uGround, color, smoothstep(0.0, px, edge - 0.08));
  }

  gl_FragColor = vec4(color, 1.0);
}
