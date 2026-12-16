// Draws the town map from the classified grid
uniform sampler2D uRoles;
uniform float uN;
uniform vec3 uGround;
uniform vec3 uCourt;
uniform vec3 uWall;
uniform vec3 uRoof;
// Fresh growth flashes this color, then fades to stone
uniform vec3 uNew;
// How much open ground varies in shade from cell to cell (0 for flat ground, more for a sea)
uniform float uGroundGrain;

varying vec2 vUv;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
}

void main() {
  vec2 cell = floor(vUv * uN);
  vec4 roles = texture2D(uRoles, (cell + 0.5) / uN);
  float role = roles.r;
  float age = roles.g * 255.0;
  float grain = hash(cell) - 0.5;

  vec3 color;
  if (role < 0.125) {
    color = uGround * (1.0 + grain * uGroundGrain);
  } else if (role < 0.375) {
    // Lit courtyards: some windows brighter than others
    color = uCourt * (1.0 + grain * 0.25);
  } else {
    color = (role < 0.625 ? uWall : uRoof) * (1.0 + grain * 0.08);
    // Only the growing edge flashes: interiors churn in some rules, and would flash forever
    if (roles.b > 0.5) color = mix(uNew, color, smoothstep(0.0, 10.0, age));
  }

  gl_FragColor = vec4(color, 1.0);
}
