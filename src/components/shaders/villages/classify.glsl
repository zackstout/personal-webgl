// Works out each cell's role on the town map, once per generation, at grid resolution.
// Out: r = role (see ROLE_*), g = age (from the simulation), b = 1 on the town's growing edge.
uniform sampler2D uState;
uniform float uN;

varying vec2 vUv;

#define ROLE_GROUND 0.0
#define ROLE_COURT 0.25
#define ROLE_WALL 0.5
#define ROLE_ROOF 0.75

// How far a courtyard looks for walls, in cells
#define REACH 32

float alive(vec2 cell) {
  if (cell.x < 0.0 || cell.y < 0.0 || cell.x >= uN || cell.y >= uN) return 0.0;
  return step(0.5, texture2D(uState, (cell + 0.5) / uN).r);
}

// Whether a ray from this cell hits a live cell within REACH. Diagonal rays also check
// a side cell, so they can't slip between the steps of a diagonal wall.
float hitsWall(vec2 cell, vec2 dir) {
  bool diagonal = dir.x != 0.0 && dir.y != 0.0;
  for (int k = 1; k <= REACH; k++) {
    vec2 p = cell + dir * float(k);
    if (alive(p) > 0.5) return 1.0;
    if (diagonal && alive(p - vec2(dir.x, 0.0)) > 0.5) return 1.0;
  }
  return 0.0;
}

// Open ground: dead, and dead for a while. Dead cells inside a churning town flicker, so they're never this old.
float settledGround(vec2 cell) {
  if (cell.x < 0.0 || cell.y < 0.0 || cell.x >= uN || cell.y >= uN) return 1.0;
  vec4 s = texture2D(uState, (cell + 0.5) / uN);
  return s.r < 0.5 && s.g * 255.0 > 6.0 ? 1.0 : 0.0;
}

void main() {
  vec2 cell = floor(vUv * uN);
  vec4 state = texture2D(uState, (cell + 0.5) / uN);
  float role;
  float frontier = 0.0;

  if (state.r > 0.5) {
    // Live cells touching open ground are walls; the rest are roofs
    float n4 = alive(cell + vec2(1.0, 0.0)) + alive(cell - vec2(1.0, 0.0))
      + alive(cell + vec2(0.0, 1.0)) + alive(cell - vec2(0.0, 1.0));
    role = n4 < 4.0 ? ROLE_WALL : ROLE_ROOF;
    frontier = max(
      max(settledGround(cell + vec2(1.0, 0.0)), settledGround(cell - vec2(1.0, 0.0))),
      max(settledGround(cell + vec2(0.0, 1.0)), settledGround(cell - vec2(0.0, 1.0))));
  } else {
    // Dead cells walled in on all sides are courtyards; the rest are roads and fields
    float hits = hitsWall(cell, vec2(1.0, 0.0)) + hitsWall(cell, vec2(-1.0, 0.0))
      + hitsWall(cell, vec2(0.0, 1.0)) + hitsWall(cell, vec2(0.0, -1.0))
      + hitsWall(cell, vec2(1.0, 1.0)) + hitsWall(cell, vec2(-1.0, 1.0))
      + hitsWall(cell, vec2(1.0, -1.0)) + hitsWall(cell, vec2(-1.0, -1.0));
    role = hits > 7.5 ? ROLE_COURT : ROLE_GROUND;
  }

  gl_FragColor = vec4(role, state.g, frontier, 1.0);
}
