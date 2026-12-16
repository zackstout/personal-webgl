// A one-gene genetic algorithm: each plant's DNA is its divergence angle θ, and the
// plants whose seed heads pack best get to breed. It only ever sees fitness scores.

import { makeRandom } from "../random";
import { packing } from "./model";

export type Plant = { theta: number; fitness: number };

export type Settings = {
  // Plants per generation
  population: number;
  // Seeds in each flower head: the heads start small and grow to full size over the
  // first growGenerations. A small head has broad, easy-to-find peaks; a big one has
  // sharp peaks that pin the angle down precisely.
  seedsStart: number;
  seeds: number;
  growGenerations: number;
  // Best plants copied unchanged into the next generation
  elite: number;
  // Plants drawn per tournament; the fittest of them becomes a parent
  tournament: number;
  // Mutation size in degrees: starts wide, then shrinks each generation toward the floor
  mutation: number;
  mutationFloor: number;
  mutationDecay: number;
};

export const defaultSettings: Settings = {
  population: 50,
  seedsStart: 30,
  seeds: 300,
  growGenerations: 100,
  elite: 2,
  tournament: 3,
  mutation: 6,
  mutationFloor: 0.02,
  mutationDecay: 0.94,
};

export type Run = {
  settings: Settings;
  generation: number;
  // Seeds per head this generation
  seeds: number;
  // Sorted, fittest first
  plants: Plant[];
  mutation: number;
  random: () => number;
};

// θ and 360° − θ are mirror-image heads with the same fitness, so fold into 0–180°
function fold(theta: number): number {
  const t = ((theta % 360) + 360) % 360;
  return t > 180 ? 360 - t : t;
}

function rank(plants: Plant[]): Plant[] {
  return plants.sort((a, b) => b.fitness - a.fitness);
}

function grow(theta: number, seeds: number): Plant {
  return { theta, fitness: packing(theta, seeds) };
}

function seedsAt(generation: number, settings: Settings): number {
  const t = settings.growGenerations > 0 ? Math.min(1, generation / settings.growGenerations) : 1;
  return Math.round(settings.seedsStart + (settings.seeds - settings.seedsStart) * t);
}

// Standard normal, from two uniforms (Box–Muller)
function gaussian(random: () => number): number {
  return Math.sqrt(-2 * Math.log(1 - random())) * Math.cos(2 * Math.PI * random());
}

export function start(seed: number, settings: Settings = defaultSettings): Run {
  const random = makeRandom(seed);
  const seeds = seedsAt(0, settings);
  const plants = [];
  for (let i = 0; i < settings.population; i++) plants.push(grow(random() * 180, seeds));
  return { settings, generation: 0, seeds, plants: rank(plants), mutation: settings.mutation, random };
}

function pick(run: Run): Plant {
  let best = run.plants[Math.floor(run.random() * run.plants.length)];
  for (let i = 1; i < run.settings.tournament; i++) {
    const other = run.plants[Math.floor(run.random() * run.plants.length)];
    if (other.fitness > best.fitness) best = other;
  }
  return best;
}

// One generation: keep the elite, breed the rest from tournament winners
export function step(run: Run): Run {
  const { settings, random } = run;
  const seeds = seedsAt(run.generation + 1, settings);
  // If the heads grew, the survivors are judged again at the new size
  const elite = run.plants.slice(0, settings.elite);
  const next = seeds === run.seeds ? elite : elite.map((p) => grow(p.theta, seeds));
  while (next.length < settings.population) {
    const a = pick(run).theta;
    const b = pick(run).theta;
    // Blend crossover: anywhere between the parents, and a little past either one
    const blend = -0.25 + 1.5 * random();
    const child = a + (b - a) * blend + gaussian(random) * run.mutation;
    next.push(grow(fold(child), seeds));
  }
  return {
    ...run,
    generation: run.generation + 1,
    seeds,
    plants: rank(next),
    mutation: Math.max(settings.mutationFloor, run.mutation * settings.mutationDecay),
  };
}

export function stats(run: Run) {
  const best = run.plants[0];
  const mean = run.plants.reduce((sum, p) => sum + p.theta, 0) / run.plants.length;
  return { generation: run.generation, seeds: run.seeds, bestTheta: best.theta, bestFitness: best.fitness, meanTheta: mean };
}
