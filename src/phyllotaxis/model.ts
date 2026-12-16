// A flower head seen from above: seed n sits at radius √n, turned n·θ from the first
// (Vogel's model). Fitness is how well the seeds pack: the distance between the two
// closest seeds, compared with perfect hexagonal packing at the same density.
// Nothing here knows about φ.

export type Seed = { x: number; y: number };

const DEG = Math.PI / 180;

// Spacing of a perfect hexagonal packing with one seed per π of area, which is
// the density r = √n gives. A score of 1 would be perfect packing.
const HEX_SPACING = Math.sqrt((2 * Math.PI) / Math.sqrt(3));

// Seeds from the center outward. The head's radius is √count.
export function seeds(thetaDeg: number, count: number): Seed[] {
  const out: Seed[] = [];
  for (let n = 0; n < count; n++) {
    const r = Math.sqrt(n + 0.5);
    const a = n * thetaDeg * DEG;
    out.push({ x: r * Math.cos(a), y: r * Math.sin(a) });
  }
  return out;
}

// Reused buffers, so a generation doesn't allocate thousands of arrays
let xs = new Float64Array(0);
let ys = new Float64Array(0);
let nearest = new Float64Array(0);

function place(thetaDeg: number, count: number) {
  if (xs.length < count) {
    xs = new Float64Array(count);
    ys = new Float64Array(count);
    nearest = new Float64Array(count);
  }
  for (let n = 0; n < count; n++) {
    const r = Math.sqrt(n + 0.5);
    const a = n * thetaDeg * DEG;
    xs[n] = r * Math.cos(a);
    ys[n] = r * Math.sin(a);
  }
}

// How well the head packs: the closest pair's distance over the hexagonal spacing
export function packing(thetaDeg: number, count: number): number {
  place(thetaDeg, count);
  let closest = Infinity;
  for (let j = 1; j < count; j++) {
    const xj = xs[j];
    const yj = ys[j];
    for (let i = 0; i < j; i++) {
      const dx = xs[i] - xj;
      const dy = ys[i] - yj;
      const d = dx * dx + dy * dy;
      if (d < closest) closest = d;
    }
  }
  return Math.sqrt(closest) / HEX_SPACING;
}

// Each seed's distance to its nearest neighbor, over the hexagonal spacing.
// For drawing: crowded seeds can be shaded differently from comfortable ones.
export function crowding(thetaDeg: number, count: number): Float64Array {
  place(thetaDeg, count);
  nearest.fill(Infinity, 0, count);
  for (let j = 1; j < count; j++) {
    for (let i = 0; i < j; i++) {
      const dx = xs[i] - xs[j];
      const dy = ys[i] - ys[j];
      const d = dx * dx + dy * dy;
      if (d < nearest[i]) nearest[i] = d;
      if (d < nearest[j]) nearest[j] = d;
    }
  }
  const out = new Float64Array(count);
  for (let n = 0; n < count; n++) out[n] = Math.sqrt(nearest[n]) / HEX_SPACING;
  return out;
}

// The answer key: fitness at every angle from 0° to 180°
export function sweep(count: number, stepDeg = 0.1): { theta: number; fitness: number }[] {
  const out = [];
  const steps = Math.round(180 / stepDeg);
  for (let i = 0; i <= steps; i++) {
    const theta = i * stepDeg;
    out.push({ theta, fitness: packing(theta, count) });
  }
  return out;
}

// 360° × (1 − 1/φ), for reference lines only: the simulation never uses it
export const GOLDEN_ANGLE = 180 * (3 - Math.sqrt(5));
