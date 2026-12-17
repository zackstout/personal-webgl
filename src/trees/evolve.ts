// A genetic algorithm over tree shapes. The same GA runs in two worlds:
//  - field: every tree is scored alone, in an open field;
//  - forest: every tree is scored in a wrap-around row of trees from the same population,
//    so its neighbors are evolving too, and a tree's best shape depends on theirs.
// Like the phyllotaxis GA, it only ever sees fitness scores.

import { makeRandom } from "../random";
import { build, Constants, cost, defaultConstants, geneNames, geneRanges, Genome, light, Tree } from "./model";

export type World = "field" | "forest";

export type Individual = { genome: Genome; tree: Tree; light: number; fitness: number };

export type Settings = {
  population: number;
  // Best trees copied unchanged into the next generation
  elite: number;
  // Trees drawn per tournament; the fittest becomes a parent
  tournament: number;
  // Mutation size, as a fraction of each gene's range: starts wide, shrinks to the floor
  mutation: number;
  mutationFloor: number;
  mutationDecay: number;
  // Forest only: trees per row, the distance between trunks, and how many shuffled
  // rows each tree is scored in (its fitness is the average)
  rowSize: number;
  spacing: number;
  shuffles: number;
  constants: Constants;
};

export const defaultSettings: Settings = {
  population: 60,
  elite: 2,
  tournament: 3,
  mutation: 0.15,
  mutationFloor: 0.01,
  mutationDecay: 0.98,
  rowSize: 5,
  spacing: 6,
  shuffles: 3,
  constants: defaultConstants,
};

export type Run = {
  world: World;
  settings: Settings;
  generation: number;
  // Sorted, fittest first
  trees: Individual[];
  mutation: number;
  random: () => number;
};

// Standard normal, from two uniforms (Box–Muller)
function gaussian(random: () => number): number {
  return Math.sqrt(-2 * Math.log(1 - random())) * Math.cos(2 * Math.PI * random());
}

// Keep a gene inside its range by reflecting off the ends, so values near an end aren't piled onto it
function clamp(v: number, lo: number, hi: number): number {
  const w = hi - lo;
  let t = (v - lo) % (2 * w);
  if (t < 0) t += 2 * w;
  return lo + (t > w ? 2 * w - t : t);
}

function randomGenome(random: () => number): Genome {
  const g = {} as Genome;
  for (const k of geneNames) {
    const [lo, hi] = geneRanges[k];
    g[k] = lo + (hi - lo) * random();
  }
  return g;
}

function shuffle<T>(items: T[], random: () => number): T[] {
  const a = items.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Score a whole generation. In the forest, everyone's fitness depends on everyone else's
// shape, so the elite are re-scored too.
function score(world: World, genomes: Genome[], settings: Settings, random: () => number): Individual[] {
  const c = settings.constants;
  const trees = genomes.map((g) => build(g, c));
  const caught = new Array(trees.length).fill(0);
  if (world === "field") {
    trees.forEach((t, i) => (caught[i] = light([{ tree: t, x: 0 }])[0]));
  } else {
    const { rowSize, spacing, shuffles } = settings;
    const counts = new Array(trees.length).fill(0);
    for (let s = 0; s < shuffles; s++) {
      const order = shuffle(
        trees.map((_, i) => i),
        random,
      );
      for (let r = 0; r < order.length; r += rowSize) {
        // The last row may be short: fill it from the front of the shuffle, so every row
        // is the same size, but only count the trees that belong to this row
        const members = order.slice(r, r + rowSize);
        const row = members.slice();
        for (let k = 0; row.length < rowSize; k++) row.push(order[k]);
        const got = light(
          row.map((i, j) => ({ tree: trees[i], x: j * spacing })),
          rowSize * spacing,
        );
        members.forEach((i, j) => {
          caught[i] += got[j];
          counts[i]++;
        });
      }
    }
    for (let i = 0; i < trees.length; i++) caught[i] /= counts[i];
  }
  return genomes
    .map((genome, i) => ({ genome, tree: trees[i], light: caught[i], fitness: caught[i] - cost(trees[i], c) }))
    .sort((a, b) => b.fitness - a.fitness);
}

export function start(world: World, seed: number, settings: Settings = defaultSettings): Run {
  const random = makeRandom(seed);
  const genomes = [];
  for (let i = 0; i < settings.population; i++) genomes.push(randomGenome(random));
  return { world, settings, generation: 0, trees: score(world, genomes, settings, random), mutation: settings.mutation, random };
}

function pick(run: Run): Individual {
  let best = run.trees[Math.floor(run.random() * run.trees.length)];
  for (let i = 1; i < run.settings.tournament; i++) {
    const other = run.trees[Math.floor(run.random() * run.trees.length)];
    if (other.fitness > best.fitness) best = other;
  }
  return best;
}

// One generation: keep the elite, breed the rest from tournament winners
export function step(run: Run): Run {
  const { settings, random } = run;
  const next: Genome[] = run.trees.slice(0, settings.elite).map((t) => t.genome);
  while (next.length < settings.population) {
    const a = pick(run).genome;
    const b = pick(run).genome;
    const child = {} as Genome;
    for (const k of geneNames) {
      const [lo, hi] = geneRanges[k];
      // Blend crossover per gene: anywhere between the parents, and a little past either one
      const blend = -0.25 + 1.5 * random();
      const v = a[k] + (b[k] - a[k]) * blend + gaussian(random) * run.mutation * (hi - lo);
      child[k] = clamp(v, lo, hi);
    }
    next.push(child);
  }
  return {
    ...run,
    generation: run.generation + 1,
    trees: score(run.world, next, settings, random),
    mutation: Math.max(settings.mutationFloor, run.mutation * settings.mutationDecay),
  };
}

export function stats(run: Run) {
  const n = run.trees.length;
  const mean = (f: (t: Individual) => number) => run.trees.reduce((s, t) => s + f(t), 0) / n;
  return {
    generation: run.generation,
    bestFitness: run.trees[0].fitness,
    meanFitness: mean((t) => t.fitness),
    meanLight: mean((t) => t.light),
    meanHeight: mean((t) => t.tree.height),
    meanTrunk: mean((t) => t.genome.trunk),
    meanWood: mean((t) => t.tree.wood),
  };
}
