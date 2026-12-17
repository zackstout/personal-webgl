// A tree seen from the side: a trunk that forks into two branches, each of which forks
// again, down to leaves at the tips. A handful of genes decide the whole shape.
//
// Fitness is light caught minus the cost of the wood holding the leaves up. The wood is
// sized by mechanics: each branch is made just thick enough to carry the weight beyond
// it and the push of the wind on its leaves, and not to buckle under its own length.
// So big, tall or wide trees pay for thick trunks.

// ---- The genome ----

export type Genome = {
  // Bare trunk before the first fork, as a fraction of MAX_TRUNK
  trunk: number;
  // Length of the first branches, as a fraction of MAX_REACH
  reach: number;
  // Angle between a child branch and its parent's direction, in degrees
  spread: number;
  // 0: an even fork. 1: a leader that carries straight on, plus a smaller side branch.
  asym: number;
  // Each level's branches as a fraction of the length of the level before
  shrink: number;
  // Per level, bend toward vertical (positive) or away from it (negative)
  rise: number;
  // Levels of forking, 1–7 with two branches per fork. Fractional: the last level grows in as
  // the fraction goes 0 → 1. With more branches per fork the same range is squeezed into fewer
  // levels, so a tree never has more than MAX_TIPS leaves (see levels()).
  depth: number;
};

export type GeneName = keyof Genome;

// Each gene's range. The GA keeps genes inside these.
export const geneRanges: Record<GeneName, [number, number]> = {
  trunk: [0, 1],
  reach: [0.05, 1],
  spread: [0, 90],
  asym: [0, 1],
  shrink: [0.4, 0.95],
  rise: [-1, 1],
  depth: [1, 7],
};

export const geneNames = Object.keys(geneRanges) as GeneName[];

// ---- Units and constants ----
// Lengths are in meters-ish; only their ratios to the light and cost constants matter.

export const MAX_TRUNK = 40;
export const MAX_REACH = 20;
// Every leaf is the same size: a tree gets more leaf by branching more
export const LEAF_RADIUS = 0.5;
// The most leaves a tree can have: 2 branches per fork over 7 levels. Keeps the light
// calculation fast, and trees with different fork counts about the same size.
export const MAX_TIPS = 128;
// How far each level's direction moves toward vertical, at rise = 1
const RISE_RATE = 0.3;

export type Constants = {
  // Weight of a leaf per meter of width
  leafWeight: number;
  // Sideways wind force on a leaf per meter of width
  wind: number;
  // Weight of wood per cubic meter
  woodDensity: number;
  // What wood can bear: a branch of radius r holds a bending moment of strength × r³
  strength: number;
  // A column buckles under its own weight unless its radius grows like length^1.5
  // (Greenhill; McMahon's "elastic similarity"). A segment carrying a column of length L
  // (itself plus the longest path beyond it) needs a radius of at least buckling × L^1.5.
  buckling: number;
  // The thinnest twig
  minRadius: number;
  // Branches per fork, the same for every tree in a run (a rule of the world, not a gene)
  forks: number;
  // Cost of one cubic meter of wood, in units of light (one meter of leaf in full sun = 1)
  woodCost: number;
  // Cost of one meter of leaf width, in units of light
  leafCost: number;
};

export const defaultConstants: Constants = {
  leafWeight: 1,
  wind: 1,
  woodDensity: 6,
  strength: 4000,
  buckling: 0.0034,
  minRadius: 0.01,
  forks: 2,
  woodCost: 0.5,
  leafCost: 0.1,
};

// ---- The built tree ----

export type Segment = {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  radius: number;
  level: number;
  // Index of the parent segment, -1 for the trunk
  parent: number;
};

// `segment` is the segment the leaf hangs from: the one that ends where it sits
export type Leaf = { x: number; y: number; r: number; segment: number };

export type Tree = {
  segments: Segment[];
  leaves: Leaf[];
  // Cubic meters of wood
  wood: number;
  // Total leaf width
  leafWidth: number;
  height: number;
  // Horizontal extent of the leaves, relative to the trunk's base
  left: number;
  right: number;
};

const DEG = Math.PI / 180;

// Build the tree's skeleton from its genes: no randomness, so a genome always grows the same tree
// Levels of forking for a depth gene: the gene's 1–7 is scaled so the top of its range
// gives MAX_TIPS leaves whatever the fork count (7 levels with 2 forks, about 4.4 with 3, 3.5 with 4)
export function levels(depth: number, forks: number): number {
  // Two forks is the gene's own scale. Return it untouched: field trees settle at depths a hair
  // from a whole number, where even a rounding error in the scaling changes the tree.
  if (forks === 2) return depth;
  const most = Math.log2(MAX_TIPS) / Math.log2(forks);
  const [lo, hi] = geneRanges.depth;
  return 1 + ((depth - lo) * (most - 1)) / (hi - lo);
}

// Where the children of a fork point, as fractions of the spread from −1 to 1, evenly spaced
// (two children: −1 and 1). The leader is the child nearest the middle; with an even count,
// the one on `side`.
function fan(forks: number, side: number) {
  const ts = Array.from({ length: forks }, (_, j) => (forks === 1 ? 0 : -1 + (2 * j) / (forks - 1)));
  let leader = 0;
  ts.forEach((t, j) => {
    const best = Math.abs(ts[leader]);
    if (Math.abs(t) < best - 1e-9 || (Math.abs(t) < best + 1e-9 && Math.sign(t) === side)) leader = j;
  });
  return { ts, leader };
}

export function build(g: Genome, c: Constants = defaultConstants): Tree {
  const segments: Segment[] = [];
  const leaves: Leaf[] = [];
  const depth = levels(g.depth, c.forks);
  const full = Math.floor(depth);
  const frac = depth - full;
  const leafR = LEAF_RADIUS;
  const spread = g.spread * DEG;

  // The trunk, straight up. A zero trunk is a point: the branches start at the ground.
  const trunkLen = g.trunk * MAX_TRUNK;
  segments.push({ x0: 0, y0: 0, x1: 0, y1: trunkLen, radius: 0, level: 0, parent: -1 });

  // Grow the children of segment `parent`, which ends at (x, y) pointing at `angle`
  // (radians from vertical, positive to the right). `level` is the level of the children.
  function grow(parent: number, x: number, y: number, angle: number, length: number, level: number) {
    // Level `full + 1` is the partial one, scaled by frac
    const scale = level <= full ? 1 : frac;
    // Tips get a leaf. On the partial level, the leaf shrinks as the next level grows in
    // to replace it, so the tree changes smoothly as depth goes up.
    if (level > full + 1 || scale === 0) {
      leaves.push({ x, y, r: leafR, segment: parent });
      return;
    }
    if (level === full + 1) leaves.push({ x, y, r: leafR * (1 - frac), segment: parent });

    // Alternate the leader's side each level, so asymmetric trees don't all lean one way.
    // The leader turns less and keeps its length as asym goes up; the others get shorter.
    const side = level % 2 === 0 ? 1 : -1;
    const { ts, leader } = fan(c.forks, side);
    // The leader is built first, then the others in order (with two forks, the order the
    // original two-branch code used, so its runs replay exactly)
    const children = [
      { turn: ts[leader] * spread * (1 - g.asym), len: length },
      ...ts.filter((_, j) => j !== leader).map((t) => ({ turn: t * spread, len: length * (1 - 0.75 * g.asym) })),
    ];
    for (const child of children) {
      let a = angle + child.turn;
      // Bend toward vertical (rise > 0) or away from it (rise < 0)
      a *= 1 - RISE_RATE * g.rise;
      a = Math.max(-170 * DEG, Math.min(170 * DEG, a));
      const len = child.len * scale;
      const x1 = x + Math.sin(a) * len;
      const y1 = y + Math.cos(a) * len;
      const i = segments.length;
      segments.push({ x0: x, y0: y, x1, y1, radius: 0, level, parent });
      grow(i, x1, y1, a, child.len * g.shrink, level + 1);
    }
  }
  grow(0, 0, trunkLen, 0, g.reach * MAX_REACH, 1);

  size(segments, leaves, c);

  let wood = 0;
  for (const s of segments) wood += Math.PI * s.radius * s.radius * Math.hypot(s.x1 - s.x0, s.y1 - s.y0);
  let leafWidth = 0;
  let height = trunkLen;
  let left = 0;
  let right = 0;
  for (const l of leaves) {
    leafWidth += 2 * l.r;
    if (l.r === 0) continue;
    height = Math.max(height, l.y + l.r);
    left = Math.min(left, l.x - l.r);
    right = Math.max(right, l.x + l.r);
  }
  return { segments, leaves, wood, leafWidth, height, left, right };
}

// Size every segment to carry what's beyond it. Works from the tips down, so each
// segment knows the weight and wind load of everything it holds.
//
// For a segment based at (xb, yb):
//   gravity moment = Σ weight × (x − xb)   (signed: a balanced crown cancels out)
//   wind moment    = Σ wind force × (y − yb)
// and the radius is the cube root of (|gravity| + |wind|) / strength, or the buckling
// minimum, whichever is thicker.
function size(segments: Segment[], leaves: Leaf[], c: Constants) {
  const n = segments.length;
  // Per segment, totals over everything beyond its base: weight, weight × x, wind force, force × y
  const m = new Float64Array(n);
  const mx = new Float64Array(n);
  const f = new Float64Array(n);
  const fy = new Float64Array(n);
  // Longest path from each segment's end out to a tip: the rest of the column it carries
  const beyond = new Float64Array(n);

  for (const l of leaves) {
    const i = l.segment;
    const w = c.leafWeight * 2 * l.r;
    const wf = c.wind * 2 * l.r;
    m[i] += w;
    mx[i] += w * l.x;
    f[i] += wf;
    fy[i] += wf * l.y;
  }

  // Children always come after their parents, so walking backwards visits every child first
  for (let i = n - 1; i >= 0; i--) {
    const s = segments[i];
    const gravity = Math.abs(mx[i] - m[i] * s.x0);
    const wind = Math.abs(fy[i] - f[i] * s.y0);
    const len = Math.hypot(s.x1 - s.x0, s.y1 - s.y0);
    const column = len + beyond[i];
    s.radius = Math.max(c.minRadius, Math.cbrt((gravity + wind) / c.strength), c.buckling * column ** 1.5);
    // Add this segment's own wood, at its midpoint
    const w = c.woodDensity * Math.PI * s.radius * s.radius * len;
    m[i] += w;
    mx[i] += (w * (s.x0 + s.x1)) / 2;
    if (s.parent >= 0) {
      m[s.parent] += m[i];
      mx[s.parent] += mx[i];
      f[s.parent] += f[i];
      fy[s.parent] += fy[i];
      beyond[s.parent] = Math.max(beyond[s.parent], column);
    }
  }
}

// ---- Light ----

// Sun directions, as angles from vertical, and how much light comes from each.
// Overhead sun brings the most; low sun brings some, and makes side shade matter.
export const sky: { angle: number; weight: number }[] = [-60, -40, -20, 0, 20, 40, 60].map((deg) => ({
  angle: deg * DEG,
  weight: Math.cos(deg * DEG),
}));
const SKY_TOTAL = sky.reduce((s, d) => s + d.weight, 0);

// Light bins, in meters
const BIN = 0.05;

export type Placed = { tree: Tree; x: number };

// For each sun direction, every leaf is projected onto a line across the rays, and each
// bin along that line goes to the leaf nearest the sun. `visit` gets each direction's bins:
// bin b covers [lo + b·binW, lo + (b+1)·binW] along u = (cos a, sin a), and owner[b] is the
// index in `row` of the tree that wins it (−1: no leaf, the sun reaches the ground).
//
// With `period`, the row wraps around: a tree at the right edge shades the trees at the
// left, so there's no edge to stand at. Without it, the row is open on both sides.
function cast(
  row: Placed[],
  period: number | undefined,
  visit: (sun: number, lo: number, binW: number, owner: Int32Array) => void,
) {
  sky.forEach(({ angle }, sun) => {
    // Rays come down at `angle` from vertical; u runs across them
    const ux = Math.cos(angle);
    const uy = Math.sin(angle);
    // Across the rays, the wrap-around period shrinks to period × cos(angle)
    const span = period === undefined ? undefined : period * Math.cos(angle);

    let lo = Infinity;
    let hi = -Infinity;
    if (span === undefined) {
      for (const p of row)
        for (const l of p.tree.leaves) {
          if (l.r === 0) continue;
          const c = (p.x + l.x) * ux + l.y * uy;
          lo = Math.min(lo, c - l.r);
          hi = Math.max(hi, c + l.r);
        }
      if (lo > hi) return;
    } else {
      lo = 0;
      hi = span;
    }
    // With wrap-around, the bins must divide the period exactly
    const bins = Math.max(1, span === undefined ? Math.ceil((hi - lo) / BIN) : Math.round(span / BIN));
    const binW = span === undefined ? BIN : span / bins;
    const depth = new Float64Array(bins).fill(Infinity);
    const owner = new Int32Array(bins).fill(-1);

    for (let t = 0; t < row.length; t++) {
      const p = row[t];
      for (const l of p.tree.leaves) {
        // Leaves at or under the ground get nothing
        if (l.r === 0 || l.y < 0) continue;
        const x = p.x + l.x;
        const center = x * ux + l.y * uy;
        // Along one ray, nearer the sun means higher up. Comparing heights (not distance
        // along the ray) also stays right when the row wraps around. Smaller wins.
        const d = -l.y;
        let b0 = Math.floor((center - l.r - lo) / binW);
        const b1 = Math.floor((center + l.r - lo) / binW);
        if (span === undefined) {
          for (let b = Math.max(0, b0); b <= Math.min(bins - 1, b1); b++) {
            if (d < depth[b]) {
              depth[b] = d;
              owner[b] = t;
            }
          }
        } else {
          // A leaf wider than the whole period can only cover it once
          const end = Math.min(b1, b0 + bins - 1);
          for (; b0 <= end; b0++) {
            const b = ((b0 % bins) + bins) % bins;
            if (d < depth[b]) {
              depth[b] = d;
              owner[b] = t;
            }
          }
        }
      }
    }
    visit(sun, lo, binW, owner);
  });
}

// Light caught by each tree in a row: the bins it wins, in meters, weighted by the sky and
// normalized so a leaf of width 1 in full sun catches 1
export function light(row: Placed[], period?: number): number[] {
  const caught = new Array(row.length).fill(0);
  cast(row, period, (sun, _lo, binW, owner) => {
    const weight = sky[sun].weight;
    for (let b = 0; b < owner.length; b++) if (owner[b] >= 0) caught[owner[b]] += weight * binW;
  });
  return caught.map((x) => x / SKY_TOTAL);
}

// A stretch of ground in one tree's shadow, for one sun direction
export type Shadow = { sun: number; x0: number; x1: number; owner: number };

// The same calculation as light(), turned back into shadows on the ground (open rows only).
// The light a tree catches is exactly the shadow it casts: each stretch's width × cos(angle)
// is the width of the light it intercepted.
export function shadows(row: Placed[]): Shadow[] {
  const out: Shadow[] = [];
  cast(row, undefined, (sun, lo, binW, owner) => {
    // A point at distance p along u lands on the ground (y = 0) at x = p / cos(angle)
    const toGround = 1 / Math.cos(sky[sun].angle);
    let b = 0;
    while (b < owner.length) {
      const who = owner[b];
      let e = b + 1;
      while (e < owner.length && owner[e] === who) e++;
      if (who >= 0) out.push({ sun, x0: (lo + b * binW) * toGround, x1: (lo + e * binW) * toGround, owner: who });
      b = e;
    }
  });
  return out;
}

// ---- Fitness ----

export function cost(tree: Tree, c: Constants = defaultConstants): number {
  return c.woodCost * tree.wood + c.leafCost * tree.leafWidth;
}

// A tree alone in an open field
export function aloneFitness(tree: Tree, c: Constants = defaultConstants) {
  const caught = light([{ tree, x: 0 }])[0];
  return { light: caught, cost: cost(tree, c), fitness: caught - cost(tree, c) };
}

// A tree in a wrap-around row of neighbors spaced `spacing` apart; the tree being scored is first
export function forestFitness(tree: Tree, neighbors: Tree[], spacing: number, c: Constants = defaultConstants) {
  const row = [tree, ...neighbors].map((t, i) => ({ tree: t, x: i * spacing }));
  const caught = light(row, row.length * spacing)[0];
  return { light: caught, cost: cost(tree, c), fitness: caught - cost(tree, c) };
}
