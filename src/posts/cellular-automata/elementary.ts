// Elementary (1D, two-neighbor) cellular automata, run on the CPU for the post's small diagrams.
// The Villages page runs the same rules on the GPU (shaders/villages/sim1d.glsl).

// A neighborhood as a number: left * 4 + self * 2 + right, so 0 (000) to 7 (111)
export const bitsOf = (p: number) => [(p >> 2) & 1, (p >> 1) & 1, p & 1];

// Counting order, 000 first
export const countingOrder = [0, 1, 2, 3, 4, 5, 6, 7];

// Wolfram's order, 111 first, so the outputs read left to right as the rule number in binary
export const wolframOrder = [7, 6, 5, 4, 3, 2, 1, 0];

export const ruleOutput = (rule: number, p: number) => (rule >> p) & 1;

// Every live cell from one live cell in the middle, grown for `rows` rows (the seed row included).
// Each cell keeps the neighborhood that made it, so the diagram can color it to match the rule table;
// the seed has none (-1). Edges wrap, as on the Villages page.
export function runFromOneCell(rule: number, rows: number, width = 2 * rows + 1) {
  const live: { x: number; y: number; p: number }[] = [];
  let row = new Uint8Array(width);
  row[width >> 1] = 1;
  live.push({ x: width >> 1, y: 0, p: -1 });

  for (let y = 1; y < rows; y++) {
    const next = new Uint8Array(width);
    for (let x = 0; x < width; x++) {
      const p = row[(x - 1 + width) % width] * 4 + row[x] * 2 + row[(x + 1) % width];
      if (ruleOutput(rule, p)) {
        next[x] = 1;
        live.push({ x, y, p });
      }
    }
    row = next;
  }
  return { width, live };
}
