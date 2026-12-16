// Seeded random (mulberry32): the same seed always gives the same sequence,
// so a page can open on the same scene every visit, or replay a run.
export function makeRandom(s: number) {
  let a = s * 0x9e3779b9;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
