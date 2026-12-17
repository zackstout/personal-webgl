<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, shallowRef, watch } from "vue";
// @ts-ignore
import ThemeBackground from "./ThemeBackground.vue";
import { accentFor, currentTheme } from "../themes";
import { crowding, GOLDEN_ANGLE, packing, seeds as seedsOf } from "../phyllotaxis/model";
import { defaultSettings, Run, Settings, start, stats, step } from "../phyllotaxis/evolve";

// ---- Settings ----

// A run stops here: by then mutation is at its floor and nothing changes
const GENERATIONS = 150;
// Landscape resolution, in degrees. With 300 seeds the golden peak is only about 0.1° wide,
// so sample finely and draw the highest sample in each pixel column.
const SWEEP_STEP = 0.05;
// Milliseconds per frame spent recomputing the landscape when the heads grow
const SWEEP_BUDGET = 4;
const speeds = [
  { label: "Slow", rate: 2 },
  { label: "Medium", rate: 6 },
  { label: "Fast", rate: 24 },
];

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---- UI state ----

const progress = ref(0);
const mainContent = ref<HTMLElement | null>(null);
const headCanvas = ref<HTMLCanvasElement | null>(null);
const gridCanvas = ref<HTMLCanvasElement | null>(null);
const landscapeCanvas = ref<HTMLCanvasElement | null>(null);
const historyCanvas = ref<HTMLCanvasElement | null>(null);
const zoomCanvas = ref<HTMLCanvasElement | null>(null);

const runSeed = ref(1);
const playing = ref(!reducedMotion);
const speedIndex = ref(1);
const finalSeeds = ref(defaultSettings.seeds);
const growHead = ref(true);

const run = shallowRef<Run>(start(runSeed.value, settings()));
const history = reactive<{ best: number; mean: number; mutation: number }[]>([]);

const best = computed(() => run.value.plants[0]);
const finished = computed(() => run.value.generation >= GENERATIONS);

function settings(): Settings {
  return {
    ...defaultSettings,
    seeds: finalSeeds.value,
    seedsStart: growHead.value ? Math.min(defaultSettings.seedsStart, finalSeeds.value) : finalSeeds.value,
  };
}

function scrollListen(ev: Event) {
  const mainHeight = mainContent.value?.getBoundingClientRect().height ?? 1;
  progress.value = (ev.target as HTMLElement).scrollTop / mainHeight;
}

// ---- The run ----

function record() {
  const s = stats(run.value);
  history.push({ best: s.bestTheta, mean: s.meanTheta, mutation: run.value.mutation });
}

function restart() {
  run.value = start(runSeed.value, settings());
  history.splice(0);
  record();
  landscapeFor(run.value.seeds);
  playing.value = !reducedMotion;
  drawAll();
}

function newRun() {
  runSeed.value += 1;
  restart();
}

function advance() {
  if (finished.value) return;
  run.value = step(run.value);
  record();
}

function stepOnce() {
  playing.value = false;
  advance();
  drawAll();
}

function skipToEnd() {
  playing.value = false;
  while (!finished.value) advance();
  drawAll();
}

function togglePlay() {
  if (finished.value) restart();
  else playing.value = !playing.value;
}

watch([finalSeeds, growHead], restart);

// ---- The landscape: fitness at every angle, recomputed a little per frame ----

type Landscape = { seeds: number; fitness: Float32Array; max: number };

const sweepLength = Math.round(180 / SWEEP_STEP) + 1;
let landscape: Landscape | null = null;
let job: { seeds: number; fitness: Float32Array; next: number } | null = null;

function landscapeFor(seeds: number, now = false) {
  if (landscape?.seeds === seeds || job?.seeds === seeds) return;
  job = { seeds, fitness: new Float32Array(sweepLength), next: 0 };
  if (now) work(Infinity);
}

// Returns whether a landscape was finished
function work(budget: number): boolean {
  if (!job) return false;
  const until = performance.now() + budget;
  while (job.next < sweepLength) {
    job.fitness[job.next] = packing(job.next * SWEEP_STEP, job.seeds);
    job.next++;
    if ((job.next & 15) === 0 && performance.now() > until) return false;
  }
  landscape = { seeds: job.seeds, fitness: job.fitness, max: job.fitness.reduce((m, f) => Math.max(m, f), 0) };
  job = null;
  return true;
}

// ---- Drawing ----

// seed is the color for lines and fills; a head's seeds shade from seedInner at its center to seed at its rim
type Palette = { ink: string; seed: string; seedInner: string; crowded: string; golden: string };

function palette(): Palette {
  const mode = currentTheme.value.mode;
  const accent = accentFor("projects", mode);
  // Two greens: a dark heart shading out to a pale rim, so the spirals read across the head
  return {
    ink: mainContent.value ? getComputedStyle(mainContent.value).color : "#888",
    seed: mode === "dark" ? "#b8e08c" : "#79b85a",
    seedInner: mode === "dark" ? "#2f6b3a" : "#1f4d2b",
    crowded: `#${accent.center.getHexString()}`,
    golden: `#${accent.edge.getHexString()}`,
  };
}

// Sizes a canvas's backing store to its CSS box, and returns a context drawing in CSS pixels
function fit(canvas: HTMLCanvasElement | null) {
  if (!canvas) return null;
  const dpr = Math.min(window.devicePixelRatio, 2);
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  const ctx = canvas.getContext("2d")!;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);
  return { ctx, w, h };
}

// The hexagonal spacing for r = √n, from model.ts; a seed is drawn just under that wide
const SEED_DIAMETER = Math.sqrt((2 * Math.PI) / Math.sqrt(3)) * 0.92;

function drawHead(
  ctx: CanvasRenderingContext2D,
  theta: number,
  count: number,
  cx: number,
  cy: number,
  radius: number,
  color: (i: number) => string,
) {
  // Fit the outermost seed's edge, not just its center, inside the radius
  const scale = radius / (Math.sqrt(count) + SEED_DIAMETER / 2);
  const r = (SEED_DIAMETER / 2) * scale;
  seedsOf(theta, count).forEach((s, i) => {
    ctx.fillStyle = color(i);
    ctx.beginPath();
    ctx.arc(cx + s.x * scale, cy + s.y * scale, r, 0, Math.PI * 2);
    ctx.fill();
  });
}

function mix(a: string, b: string, t: number) {
  const pa = parseInt(a.slice(1), 16);
  const pb = parseInt(b.slice(1), 16);
  const ch = (shift: number) => Math.round(((pa >> shift) & 255) * (1 - t) + ((pb >> shift) & 255) * t);
  return `#${((ch(16) << 16) | (ch(8) << 8) | ch(0)).toString(16).padStart(6, "0")}`;
}

function drawBest(p: Palette) {
  const c = fit(headCanvas.value);
  if (!c) return;
  const { theta } = best.value;
  const count = run.value.seeds;
  // Crowded seeds (closer than about half the ideal spacing) take the accent color
  const room = crowding(theta, count);
  const colors = Array.from(room, (d, i) =>
    mix(p.crowded, mix(p.seedInner, p.seed, Math.sqrt(i / count)), Math.min(1, Math.max(0, (d - 0.45) / 0.4))),
  );
  const size = Math.min(c.w, c.h);
  drawHead(c.ctx, theta, count, c.w / 2, c.h / 2, size / 2 - 6, (i) => colors[i]);
}

function drawGrid(p: Palette) {
  const c = fit(gridCanvas.value);
  if (!c) return;
  const plants = run.value.plants;
  const cols = 10;
  const rows = Math.ceil(plants.length / cols);
  const cell = Math.min(c.w / cols, c.h / rows);
  const x0 = (c.w - cell * cols) / 2;
  const count = run.value.seeds;
  const shades = Array.from({ length: count }, (_, i) => mix(p.seedInner, p.seed, Math.sqrt(i / count)));
  plants.forEach((plant, i) => {
    const cx = x0 + (i % cols) * cell + cell / 2;
    const cy = Math.floor(i / cols) * cell + cell / 2;
    drawHead(c.ctx, plant.theta, run.value.seeds, cx, cy, cell / 2 - 3, (i) => shades[i]);
  });
}

const PAD = { left: 8, right: 8, top: 10, bottom: 22 };

function axis(ctx: CanvasRenderingContext2D, p: Palette, w: number, h: number, x: (t: number) => number) {
  ctx.fillStyle = p.ink;
  ctx.font = "11px sans-serif";
  ctx.globalAlpha = 0.6;
  for (const t of [0, 45, 90, 135, 180]) {
    // The end labels align inward so they aren't clipped
    ctx.textAlign = t === 0 ? "left" : t === 180 ? "right" : "center";
    ctx.fillText(`${t}°`, x(t), h - 6);
  }
  ctx.globalAlpha = 0.25;
  ctx.fillRect(PAD.left, h - PAD.bottom, w - PAD.left - PAD.right, 1);
  ctx.globalAlpha = 1;
}

function goldenLine(ctx: CanvasRenderingContext2D, p: Palette, x: number, top: number, bottom: number) {
  ctx.strokeStyle = p.golden;
  ctx.lineWidth = 1;
  ctx.setLineDash([3, 3]);
  ctx.beginPath();
  ctx.moveTo(x, top);
  ctx.lineTo(x, bottom);
  ctx.stroke();
  ctx.setLineDash([]);
}

function drawLandscape(p: Palette) {
  const c = fit(landscapeCanvas.value);
  if (!c || !landscape) return;
  const { ctx, w, h } = c;
  const x = (t: number) => PAD.left + (t / 180) * (w - PAD.left - PAD.right);
  const bottom = h - PAD.bottom;
  const y = (f: number) => bottom - (f / landscape!.max) * (bottom - PAD.top);

  axis(ctx, p, w, h, x);
  goldenLine(ctx, p, x(GOLDEN_ANGLE), PAD.top, bottom);

  ctx.fillStyle = p.seed;
  ctx.globalAlpha = 0.35;
  const columns = new Float32Array(Math.ceil(w) + 1);
  landscape.fitness.forEach((f, i) => {
    const col = Math.round(x(i * SWEEP_STEP));
    if (f > columns[col]) columns[col] = f;
  });
  ctx.beginPath();
  ctx.moveTo(x(0), bottom);
  for (let col = Math.round(x(0)); col <= Math.round(x(180)); col++) ctx.lineTo(col, y(columns[col]));
  ctx.lineTo(x(180), bottom);
  ctx.closePath();
  ctx.fill();
  ctx.globalAlpha = 1;

  // The population, at its angles and its own scores
  // A thin outline in the text color keeps the dots visible on light themes
  ctx.fillStyle = p.crowded;
  ctx.strokeStyle = p.ink;
  ctx.lineWidth = 1;
  for (const plant of run.value.plants) {
    ctx.beginPath();
    ctx.arc(x(plant.theta), Math.max(PAD.top, y(plant.fitness)), 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 0.5;
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
}

function drawHistory(p: Palette) {
  const c = fit(historyCanvas.value);
  if (!c) return;
  const { ctx, w, h } = c;
  const top = 6;
  const bottom = h - 6;
  const left = 34;
  const x = (g: number) => left + (g / GENERATIONS) * (w - left - PAD.right);
  const y = (t: number) => bottom - (t / 180) * (bottom - top);

  ctx.fillStyle = p.ink;
  ctx.font = "11px sans-serif";
  ctx.textAlign = "right";
  ctx.globalAlpha = 0.6;
  for (const t of [0, 90, 180]) ctx.fillText(`${t}°`, left - 6, y(t) + 4);
  ctx.globalAlpha = 1;

  ctx.strokeStyle = p.golden;
  ctx.setLineDash([3, 3]);
  ctx.beginPath();
  ctx.moveTo(left, y(GOLDEN_ANGLE));
  ctx.lineTo(w - PAD.right, y(GOLDEN_ANGLE));
  ctx.stroke();
  ctx.setLineDash([]);

  const line = (key: "best" | "mean", color: string, alpha: number, width: number) => {
    ctx.strokeStyle = color;
    ctx.globalAlpha = alpha;
    ctx.lineWidth = width;
    ctx.beginPath();
    history.forEach((g, i) => (i ? ctx.lineTo(x(i), y(g[key])) : ctx.moveTo(x(i), y(g[key]))));
    ctx.stroke();
    ctx.globalAlpha = 1;
  };
  line("mean", p.ink, 0.35, 1.5);
  line("best", p.seed, 1, 2);
}

// The zoom: how far the best plant is from the golden angle, on a log scale, so the
// fine-tuning after the population converges is visible. Mutation size shares the axis:
// the best plant can only tighten as fast as mutation shrinks.
const ZOOM_DECADES = [100, 10, 1, 0.1, 0.01, 0.001];

function drawZoom(p: Palette) {
  const c = fit(zoomCanvas.value);
  if (!c) return;
  const { ctx, w, h } = c;
  const top = 6;
  const bottom = h - 6;
  const left = 34;
  const hi = Math.log10(ZOOM_DECADES[0]);
  const lo = Math.log10(ZOOM_DECADES[ZOOM_DECADES.length - 1]);
  const x = (g: number) => left + (g / GENERATIONS) * (w - left - PAD.right);
  const y = (d: number) => {
    const l = Math.log10(Math.min(ZOOM_DECADES[0], Math.max(ZOOM_DECADES[ZOOM_DECADES.length - 1], d)));
    return top + ((hi - l) / (hi - lo)) * (bottom - top);
  };

  ctx.font = "11px sans-serif";
  ctx.textAlign = "right";
  ZOOM_DECADES.forEach((d, i) => {
    ctx.fillStyle = p.ink;
    ctx.globalAlpha = 0.1;
    ctx.fillRect(left, Math.round(y(d)), w - left - PAD.right, 1);
    // Every other decade is labeled, so the labels don't crowd
    if (i % 2 === 0) {
      ctx.globalAlpha = 0.6;
      ctx.fillText(`${d}°`, left - 6, y(d) + 4);
    }
  });
  ctx.globalAlpha = 1;

  const line = (value: (g: (typeof history)[number]) => number, color: string, alpha: number, width: number, dash: number[]) => {
    ctx.strokeStyle = color;
    ctx.globalAlpha = alpha;
    ctx.lineWidth = width;
    ctx.setLineDash(dash);
    ctx.beginPath();
    history.forEach((g, i) => (i ? ctx.lineTo(x(i), y(value(g))) : ctx.moveTo(x(i), y(value(g)))));
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;
  };
  line((g) => g.mutation, p.ink, 0.4, 1.5, [3, 3]);
  line((g) => Math.abs(g.best - GOLDEN_ANGLE), p.seed, 1, 2, []);
}

function drawAll() {
  const p = palette();
  drawBest(p);
  drawGrid(p);
  drawLandscape(p);
  drawHistory(p);
  drawZoom(p);
}

// ---- Loop ----

let raf: number | null = null;
let lastStep = 0;

function loop(now: number) {
  raf = requestAnimationFrame(loop);
  let dirty = false;

  // Keep the landscape in step with the heads as they grow
  if (!job && landscape && landscape.seeds !== run.value.seeds) landscapeFor(run.value.seeds);
  if (work(SWEEP_BUDGET)) {
    const p = palette();
    drawLandscape(p);
  }

  if (playing.value && !finished.value && now - lastStep >= 1000 / speeds[speedIndex.value].rate) {
    lastStep = now;
    advance();
    dirty = true;
    if (finished.value) playing.value = false;
  }
  if (dirty) drawAll();
}

// ---- Lifecycle ----

let resizeObserver: ResizeObserver | null = null;

onMounted(() => {
  record();
  landscapeFor(run.value.seeds, true);
  drawAll();
  resizeObserver = new ResizeObserver(() => drawAll());
  [headCanvas, gridCanvas, landscapeCanvas, historyCanvas, zoomCanvas].forEach((c) => c.value && resizeObserver!.observe(c.value));
  raf = requestAnimationFrame(loop);
});

watch(currentTheme, () => nextTick(drawAll));

onBeforeUnmount(() => {
  if (raf != null) cancelAnimationFrame(raf);
  resizeObserver?.disconnect();
});

const fmt = (n: number, digits = 3) => n.toFixed(digits);
</script>

<template>
  <div class="w-full h-full relative">
    <ThemeBackground :progress="progress" page="projects" />
    <div
      class="top-padding w-full h-full flex justify-start items-start pb-24 flex-col overflow-scroll absolute inset-0 z-[5] main fade-under-header"
      ref="mainContent" @scroll="scrollListen">
      <div class="text-4xl uppercase font-bold mb-2">Phyllotaxis</div>
      <p class="max-w-2xl mb-6 opacity-80">
        Sunflowers turn about 137.5° between one seed and the next. Here, each plant's DNA is just
        that angle, and the plants whose seeds pack tightest get to breed. Nobody tells them about
        the golden ratio.
      </p>

      <div class="w-full max-w-5xl">
        <div class="flex flex-wrap items-center gap-2 mb-4">
          <button class="btn" @click="togglePlay">{{ finished ? "Run again" : playing ? "Pause" : "Play" }}</button>
          <button class="btn" :disabled="finished" @click="stepOnce">Step</button>
          <button class="btn" :disabled="finished" @click="skipToEnd">Skip to end</button>
          <button class="btn" @click="restart">Restart</button>
          <button class="btn" @click="newRun">New run</button>
          <div class="flex gap-1 ml-2" role="group" aria-label="Speed">
            <button v-for="(s, i) in speeds" :key="s.label" class="btn" :class="{ active: i === speedIndex }"
              :aria-pressed="i === speedIndex" @click="speedIndex = i">
              {{ s.label }}
            </button>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-x-6 gap-y-2 mb-6 text-sm">
          <label class="flex items-center gap-2">
            Seeds in a full-grown head
            <input v-model.number="finalSeeds" type="range" min="30" max="400" step="10" />
            <span class="tabular-nums w-8">{{ finalSeeds }}</span>
          </label>
          <label class="flex items-center gap-2">
            <input v-model="growHead" type="checkbox" />
            Start with small heads (30 seeds) and grow them
          </label>
        </div>

        <div class="grid gap-8 md:grid-cols-2">
          <figure>
            <canvas ref="headCanvas" class="w-full aspect-square" role="img"
              :aria-label="`Best flower head: ${fmt(best.theta)} degrees between seeds`"></canvas>
            <figcaption class="caption">
              <div class="text-base opacity-100">
                Best: <span class="tabular-nums font-bold">{{ fmt(best.theta) }}°</span>
              </div>
              Seeds pack {{ Math.round(best.fitness * 100) }}% as far apart as a perfect honeycomb ·
              {{ run.seeds }} seeds · generation {{ run.generation }} of {{ GENERATIONS }}
              <span class="block">Pink seeds are crowded by a neighbor.</span>
            </figcaption>
          </figure>

          <div class="flex flex-col gap-6">
            <figure>
              <canvas ref="gridCanvas" class="w-full aspect-[2/1]" role="img"
                aria-label="Every plant in the population"></canvas>
              <figcaption class="caption">
                The population, fittest first. Mutation: ±{{ fmt(run.mutation, 2) }}°
              </figcaption>
            </figure>

            <figure>
              <canvas ref="historyCanvas" class="w-full h-28" role="img"
                aria-label="Best and average angle by generation"></canvas>
              <figcaption class="caption">
                Best angle (green) and average angle (faint) by generation. Dashed: the golden angle,
                {{ fmt(GOLDEN_ANGLE) }}°.
              </figcaption>
              <canvas ref="zoomCanvas" class="w-full h-24 mt-3" role="img"
                :aria-label="`Best plant's distance from the golden angle: ${fmt(Math.abs(best.theta - GOLDEN_ANGLE))} degrees`"></canvas>
              <figcaption class="caption">
                Zoomed in: how far the best plant is from the golden angle (green, log scale), and
                the mutation size (dashed). Now {{ fmt(Math.abs(best.theta - GOLDEN_ANGLE)) }}° away.
              </figcaption>
            </figure>
          </div>
        </div>

        <figure class="mt-8">
          <canvas ref="landscapeCanvas" class="w-full h-44" role="img"
            aria-label="How well seeds pack at every angle from 0 to 180 degrees, with the population marked"></canvas>
          <figcaption class="caption">
            The landscape: how well {{ run.seeds }} seeds pack at every angle from 0° to 180°. The GA
            never sees this curve, only the scores of its own plants (the dots).
          </figcaption>
        </figure>

        <p class="max-w-2xl mt-10 opacity-80">
          Next, in part two: give the plants seven genes instead of one, and they grow into whole trees.
          Alone in a field, or side by side in a forest, they evolve very different shapes.
          <a href="#/trees" class="underline underline-offset-2">Field and forest →</a>
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped lang="postcss">
.main {
  @apply px-40;
  color: var(--text-main);
}

.caption {
  @apply mt-2 text-xs opacity-70;
}

canvas {
  display: block;
}

.btn {
  @apply rounded px-3 py-1 text-sm;
  border: 1px solid color-mix(in srgb, currentColor 30%, transparent);
  background: color-mix(in srgb, currentColor 4%, transparent);
}

.btn:hover:not(:disabled) {
  background: color-mix(in srgb, currentColor 12%, transparent);
}

.btn:disabled {
  @apply opacity-40;
}

.btn.active {
  border-color: currentColor;
  background: color-mix(in srgb, currentColor 16%, transparent);
}

@media (max-width: 500px) {
  .main {
    @apply px-8;
  }
}
</style>
