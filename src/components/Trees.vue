<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, shallowReactive, shallowRef, watch } from "vue";
// @ts-ignore
import ThemeBackground from "./ThemeBackground.vue";
import { accentFor, currentTheme } from "../themes";
import { defaultConstants, MAX_TRUNK, Placed, shadows, sky, Tree } from "../trees/model";
import { defaultSettings, Run, Settings, start, stats, step, World } from "../trees/evolve";

// ---- Settings ----

// A run stops here: by then mutation is at its floor and the shapes have settled
const GENERATIONS = 250;
// Both worlds are drawn at this many meters from the ground to the top of a view, so
// heights can be compared across the page
const VIEW_HEIGHT = 45;
// Under a strip's ground line, one thin row of shadow per sun direction, in pixels
const SHADOW_ROW = 3;
const SHADOW_GAP = 1;
const SHADOW_BAND = sky.length * (SHADOW_ROW + SHADOW_GAP);
// Each tree in the ghost cloud is drawn this faint: a scattered population is a haze,
// and a converged one stacks up into a solid shape
const GHOST_ALPHA = 0.05;
// The middle tree's shadow (its light) stands out; its neighbors' stay in the background
const SHADOW_ALPHA = { middle: 0.85, others: 0.2 };
const speeds = [
  { label: "Slow", rate: 4 },
  { label: "Medium", rate: 12 },
  { label: "Fast", rate: 40 },
];
const worlds: World[] = ["field", "forest"];
const forkChoices = [2, 3, 4];

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---- UI state ----

const progress = ref(0);
const mainContent = ref<HTMLElement | null>(null);
const fieldStrip = ref<HTMLCanvasElement | null>(null);
const forestStrip = ref<HTMLCanvasElement | null>(null);
const fieldGrid = ref<HTMLCanvasElement | null>(null);
const forestGrid = ref<HTMLCanvasElement | null>(null);
const stripCanvas = { field: fieldStrip, forest: forestStrip };
const gridCanvas = { field: fieldGrid, forest: forestGrid };
const heightCanvas = ref<HTMLCanvasElement | null>(null);
const netCanvas = ref<HTMLCanvasElement | null>(null);

const runSeed = ref(1);
const playing = ref(!reducedMotion);
const speedIndex = ref(1);
const woodCost = ref(defaultConstants.woodCost);
const forks = ref(defaultConstants.forks);

function settings(): Settings {
  return { ...defaultSettings, constants: { ...defaultConstants, woodCost: woodCost.value, forks: forks.value } };
}

// The same seed in both worlds: the only difference between them is the neighbors
const runs = shallowReactive<Record<World, Run>>({
  field: start("field", runSeed.value, settings()),
  forest: start("forest", runSeed.value, settings()),
});
type Point = { height: number; net: number };
const history = shallowRef<Record<World, Point[]>>({ field: [], forest: [] });

const generation = computed(() => runs.field.generation);
const finished = computed(() => generation.value >= GENERATIONS);

function scrollListen(ev: Event) {
  const mainHeight = mainContent.value?.getBoundingClientRect().height ?? 1;
  progress.value = (ev.target as HTMLElement).scrollTop / mainHeight;
}

// ---- The runs ----

function record() {
  const next = { ...history.value };
  for (const w of worlds) {
    const s = stats(runs[w]);
    next[w] = [...next[w], { height: s.meanHeight, net: s.meanFitness }];
  }
  history.value = next;
}

function restart() {
  for (const w of worlds) runs[w] = start(w, runSeed.value, settings());
  history.value = { field: [], forest: [] };
  record();
  playing.value = !reducedMotion;
  drawAll();
}

function newRun() {
  runSeed.value += 1;
  restart();
}

function advance() {
  if (finished.value) return;
  for (const w of worlds) runs[w] = step(runs[w]);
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

watch([woodCost, forks], restart);

// ---- What the captions say ----

function describe(w: World) {
  const best = runs[w].trees[0];
  const s = stats(runs[w]);
  return {
    height: best.tree.height,
    trunk: best.genome.trunk * MAX_TRUNK,
    spread: best.genome.spread,
    leaves: best.tree.leaves.filter((l) => l.r > 0).length,
    light: best.light,
    cost: best.light - best.fitness,
    meanHeight: s.meanHeight,
  };
}
const field = computed(() => describe("field"));
const forest = computed(() => describe("forest"));

// ---- Drawing ----

type Palette = { ink: string; bark: string; leaf: string; field: string; forest: string };

function palette(): Palette {
  return { ink: mainContent.value ? getComputedStyle(mainContent.value).color : "#888", ...colors.value };
}

// The theme-dependent colors, also used by the captions' color keys
const colors = computed(() => {
  const mode = currentTheme.value.mode;
  const accent = accentFor("projects", mode);
  return {
    bark: mode === "dark" ? "#c9a27e" : "#6b4a2b",
    leaf: mode === "dark" ? "#9fd47a" : "#3f8f3f",
    field: `#${accent.center.getHexString()}`,
    forest: `#${accent.edge.getHexString()}`,
  };
});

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

// A tree with its base at (x, y) in pixels, at `scale` pixels per meter
function drawTree(
  ctx: CanvasRenderingContext2D,
  tree: Tree,
  x: number,
  y: number,
  scale: number,
  p: Palette,
  alpha = 1,
) {
  ctx.strokeStyle = p.bark;
  ctx.globalAlpha = alpha;
  ctx.lineCap = "round";
  for (const s of tree.segments) {
    ctx.lineWidth = Math.max(0.6, s.radius * 2 * scale);
    ctx.beginPath();
    ctx.moveTo(x + s.x0 * scale, y - s.y0 * scale);
    ctx.lineTo(x + s.x1 * scale, y - s.y1 * scale);
    ctx.stroke();
  }
  ctx.fillStyle = p.leaf;
  ctx.globalAlpha = 0.7 * alpha;
  for (const l of tree.leaves) {
    if (l.r <= 0) continue;
    ctx.beginPath();
    ctx.arc(x + l.x * scale, y - l.y * scale, Math.max(0.6, l.r * scale), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function ground(ctx: CanvasRenderingContext2D, p: Palette, y: number, w: number) {
  ctx.fillStyle = p.ink;
  ctx.globalAlpha = 0.25;
  ctx.fillRect(0, y, w, 1);
  ctx.globalAlpha = 1;
}

// Height marks every 10 m, so the two strips can be read against each other
function heightMarks(ctx: CanvasRenderingContext2D, p: Palette, base: number, scale: number, w: number) {
  ctx.font = "10px sans-serif";
  ctx.textAlign = "left";
  for (let m = 10; m < VIEW_HEIGHT; m += 10) {
    const y = base - m * scale;
    ctx.fillStyle = p.ink;
    ctx.globalAlpha = 0.08;
    ctx.fillRect(0, Math.round(y), w, 1);
    ctx.globalAlpha = 0.45;
    ctx.fillText(`${m} m`, 2, y - 3);
  }
  ctx.globalAlpha = 1;
}

// The ghost cloud: the whole population drawn faintly on top of itself, rendered once per
// frame offscreen so the forest can stamp it at every trunk
let ghost: HTMLCanvasElement | null = null;

function ghostCloud(trees: Tree[], w: number, h: number, base: number, scale: number, p: Palette) {
  const dpr = Math.min(window.devicePixelRatio, 2);
  ghost ??= document.createElement("canvas");
  ghost.width = Math.round(w * dpr);
  ghost.height = Math.round(h * dpr);
  const ctx = ghost.getContext("2d")!;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);
  for (const t of trees) drawTree(ctx, t, w / 2, base, scale, p, GHOST_ALPHA);
  return ghost;
}

// The shadows on the ground under the trees, one row per sun direction, from the sun low on
// the left (top row) to low on the right (bottom row). Shadows from a high crown land far
// from its trunk when the sun is low, so a tree's shadows step sideways from row to row.
// The middle tree's shadow is green: its width is exactly the light that tree catches.
function drawShadows(ctx: CanvasRenderingContext2D, row: Placed[], middle: number, cx: number, base: number, scale: number, p: Palette) {
  for (const s of shadows(row)) {
    ctx.fillStyle = s.owner === middle ? p.leaf : p.ink;
    ctx.globalAlpha = s.owner === middle ? SHADOW_ALPHA.middle : SHADOW_ALPHA.others;
    const x0 = cx + s.x0 * scale;
    // sky runs from −60° (sun low on the right) to +60° (low on the left): flip it, so the top row
    // is the sun low on the left, casting shadows to the right
    const rowIndex = sky.length - 1 - s.sun;
    ctx.fillRect(x0, base + 2 + rowIndex * (SHADOW_ROW + SHADOW_GAP), cx + s.x1 * scale - x0, SHADOW_ROW);
  }
  ctx.globalAlpha = 1;
}

// The field: the best tree, alone. The forest: a stretch of the row, with the best trees
// standing at the forest's spacing, repeated across the view. Behind the trees, the ghost
// cloud of the whole population; under them, their shadows.
function drawStrip(w: World, p: Palette) {
  const c = fit(stripCanvas[w].value);
  if (!c) return;
  const { ctx } = c;
  const base = c.h - SHADOW_BAND - 2;
  const scale = (base - 4) / VIEW_HEIGHT;
  heightMarks(ctx, p, base, scale, c.w);
  const trees = runs[w].trees;

  // Where each tree stands, in meters from the middle of the view
  let row: Placed[];
  if (w === "field") {
    row = [{ tree: trees[0].tree, x: 0 }];
  } else {
    const spacing = runs[w].settings.spacing;
    const best = trees.slice(0, runs[w].settings.rowSize);
    // As many trees as fit with their whole crowns inside the view: an odd number, so the
    // best tree stands in the middle
    const halfCrown = Math.max(...best.map((t) => Math.max(-t.tree.left, t.tree.right)));
    const side = Math.max(0, Math.floor((c.w / 2 / scale - halfCrown) / spacing));
    row = [];
    for (let i = -side; i <= side; i++) {
      // The best tree in the middle, with the others around it
      const k = ((i % best.length) + best.length) % best.length;
      row.push({ tree: best[k].tree, x: i * spacing });
    }
  }
  const middle = Math.floor(row.length / 2);

  const cloud = ghostCloud(
    trees.map((t) => t.tree),
    c.w,
    c.h,
    base,
    scale,
    p,
  );
  for (const r of row) ctx.drawImage(cloud, r.x * scale, 0, c.w, c.h);
  for (const r of row) drawTree(ctx, r.tree, c.w / 2 + r.x * scale, base, scale, p);
  drawShadows(ctx, row, middle, c.w / 2, base, scale, p);
  ground(ctx, p, base, c.w);
}

// The grids share one scale, so the two can be compared: room for the tallest and the widest
// tree in either population (within reason), so the trees fill their cells without overlapping
function gridExtent() {
  let tall = 15;
  let wide = 15;
  for (const w of worlds)
    for (const t of runs[w].trees) {
      tall = Math.max(tall, t.tree.height);
      wide = Math.max(wide, 2 * Math.max(-t.tree.left, t.tree.right));
    }
  return { tall: Math.min(VIEW_HEIGHT, tall), wide: Math.min(VIEW_HEIGHT, wide) };
}

// Every tree in the population, fittest first, each in its own cell
function drawGrid(w: World, p: Palette, extent: { tall: number; wide: number }) {
  const c = fit(gridCanvas[w].value);
  if (!c) return;
  const trees = runs[w].trees;
  const cols = 10;
  const rows = Math.ceil(trees.length / cols);
  const cellW = c.w / cols;
  const cellH = c.h / rows;
  const scale = Math.min((cellH - 3) / extent.tall, (cellW - 2) / extent.wide);
  c.ctx.save();
  trees.forEach((t, i) => {
    const x = (i % cols) * cellW;
    const y = Math.floor(i / cols) * cellH;
    // Keep wide trees inside their own cell
    c.ctx.save();
    c.ctx.beginPath();
    c.ctx.rect(x, y, cellW, cellH);
    c.ctx.clip();
    drawTree(c.ctx, t.tree, x + cellW / 2, y + cellH - 2, scale, p);
    c.ctx.restore();
  });
  c.ctx.restore();
}

const PAD = { left: 40, right: 8, top: 8, bottom: 8 };

// One line per world over the generations, with labeled gridlines
function chart(
  canvas: HTMLCanvasElement | null,
  p: Palette,
  value: (pt: Point) => number,
  ticks: number[],
  unit: string,
) {
  const c = fit(canvas);
  if (!c) return;
  const { ctx, w, h } = c;
  const lo = ticks[0];
  const hi = ticks[ticks.length - 1];
  const x = (g: number) => PAD.left + (g / GENERATIONS) * (w - PAD.left - PAD.right);
  const y = (v: number) => h - PAD.bottom - ((Math.min(hi, Math.max(lo, v)) - lo) / (hi - lo)) * (h - PAD.top - PAD.bottom);

  ctx.font = "11px sans-serif";
  ctx.textAlign = "right";
  for (const t of ticks) {
    ctx.fillStyle = p.ink;
    ctx.globalAlpha = t === 0 ? 0.35 : 0.1;
    ctx.fillRect(PAD.left, Math.round(y(t)), w - PAD.left - PAD.right, 1);
    ctx.globalAlpha = 0.6;
    ctx.fillText(`${t}${unit}`, PAD.left - 6, y(t) + 4);
  }
  ctx.globalAlpha = 1;

  for (const world of worlds) {
    ctx.strokeStyle = p[world];
    ctx.lineWidth = 2;
    ctx.beginPath();
    history.value[world].forEach((pt, i) => (i ? ctx.lineTo(x(i), y(value(pt))) : ctx.moveTo(x(i), y(value(pt)))));
    ctx.stroke();
  }
}

function drawAll() {
  const p = palette();
  const extent = gridExtent();
  for (const w of worlds) {
    drawStrip(w, p);
    drawGrid(w, p, extent);
  }
  chart(heightCanvas.value, p, (pt) => pt.height, [0, 10, 20, 30, 40, 50], " m");
  chart(netCanvas.value, p, (pt) => pt.net, [-10, -5, 0, 5, 10, 15], "");
}

// ---- Loop ----

let raf: number | null = null;
let lastStep = 0;

function loop(now: number) {
  raf = requestAnimationFrame(loop);
  if (playing.value && !finished.value && now - lastStep >= 1000 / speeds[speedIndex.value].rate) {
    lastStep = now;
    advance();
    if (finished.value) playing.value = false;
    drawAll();
  }
}

// ---- Lifecycle ----

let resizeObserver: ResizeObserver | null = null;

onMounted(() => {
  record();
  drawAll();
  resizeObserver = new ResizeObserver(() => drawAll());
  [fieldStrip, forestStrip, fieldGrid, forestGrid, heightCanvas, netCanvas].forEach(
    (c) => c.value && resizeObserver!.observe(c.value),
  );
  raf = requestAnimationFrame(loop);
});

watch(currentTheme, () => nextTick(drawAll));

onBeforeUnmount(() => {
  if (raf != null) cancelAnimationFrame(raf);
  resizeObserver?.disconnect();
});

const fmt = (n: number, digits = 1) => n.toFixed(digits);
</script>

<template>
  <div class="w-full h-full relative">
    <ThemeBackground :progress="progress" page="projects" />
    <div
      class="top-padding w-full h-full flex justify-start items-start pb-24 flex-col overflow-scroll absolute inset-0 z-[5] main fade-under-header"
      ref="mainContent" :style="{ '--field': colors.field, '--forest': colors.forest }" @scroll="scrollListen">
      <div class="text-4xl uppercase font-bold mb-2">Field and forest</div>
      <p class="max-w-2xl mb-6 opacity-80">
        In <a href="#/phyllotaxis" class="underline underline-offset-2">part one</a>, one gene found one
        angle. Here, seven genes grow a whole tree: how tall the trunk is, how wide the branches spread, how
        many times they fork. Trees that catch the most light for the least wood get to breed. The same
        population evolves twice: once with every tree alone in a field, and once side by side in a forest,
        where neighbors shade each other.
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
            Cost of wood
            <input v-model.number="woodCost" type="range" min="0.15" max="1" step="0.05" />
            <span class="tabular-nums w-8">{{ fmt(woodCost, 2) }}</span>
          </label>
          <div class="flex items-center gap-2">
            <span id="forks-label">Branches per fork</span>
            <div class="flex gap-1" role="group" aria-labelledby="forks-label">
              <button v-for="n in forkChoices" :key="n" class="btn" :class="{ active: n === forks }"
                :aria-pressed="n === forks" @click="forks = n">
                {{ n }}
              </button>
            </div>
          </div>
          <span class="opacity-70">Generation {{ generation }} of {{ GENERATIONS }}</span>
        </div>

        <div class="grid gap-8 md:grid-cols-2">
          <figure>
            <div class="world-title">Alone in a field</div>
            <canvas ref="fieldStrip" class="w-full aspect-[4/3]"
              role="img" :aria-label="`Best lone tree: ${fmt(field.height)} meters tall`"></canvas>
            <figcaption class="caption">
              <div class="text-base opacity-100">
                Best: <span class="tabular-nums font-bold">{{ fmt(field.height) }} m</span> tall
              </div>
              Trunk {{ fmt(field.trunk) }} m · branches spread {{ fmt(field.spread, 0) }}° · {{ field.leaves }}
              leaves · catches {{ fmt(field.light) }}, spends {{ fmt(field.cost) }} on wood
              <span class="block mt-1">
                Faint: the whole population, on top of each other. Under the ground: the tree's shadow
                with the sun at seven angles, low on the left (top) to low on the right (bottom). The
                shadow's width is the light it catches.
              </span>
            </figcaption>
            <canvas ref="fieldGrid" class="w-full aspect-[10/9] mt-4"
              role="img" aria-label="Every tree in the field population"></canvas>
            <figcaption class="caption">The field population, fittest first.</figcaption>
          </figure>

          <figure>
            <div class="world-title">In a forest</div>
            <canvas ref="forestStrip" class="w-full aspect-[4/3]"
              role="img" :aria-label="`Best forest tree: ${fmt(forest.height)} meters tall`"></canvas>
            <figcaption class="caption">
              <div class="text-base opacity-100">
                Best: <span class="tabular-nums font-bold">{{ fmt(forest.height) }} m</span> tall
              </div>
              Trunk {{ fmt(forest.trunk) }} m · branches spread {{ fmt(forest.spread, 0) }}° · {{ forest.leaves }}
              leaves · catches {{ fmt(forest.light) }}, spends {{ fmt(forest.cost) }} on wood
              <span class="block mt-1">
                The middle tree's shadow is green: the light it catches. Its neighbors' shadows are gray.
                When the sun is low, a tall crown's shadow lands far from its trunk.
              </span>
            </figcaption>
            <canvas ref="forestGrid" class="w-full aspect-[10/9] mt-4"
              role="img" aria-label="Every tree in the forest population"></canvas>
            <figcaption class="caption">
              The forest population, fittest first. Each tree is scored in rows of five, 6 m apart, among
              others from the same population.
            </figcaption>
          </figure>
        </div>

        <div class="grid gap-8 md:grid-cols-2 mt-8">
          <figure>
            <canvas ref="heightCanvas" class="w-full h-36" role="img"
              :aria-label="`Average height: field ${fmt(field.meanHeight)} meters, forest ${fmt(forest.meanHeight)} meters`"></canvas>
            <figcaption class="caption">
              Average height by generation:
              <span class="key" style="color: var(--field)">field</span> and
              <span class="key" style="color: var(--forest)">forest</span>.
            </figcaption>
          </figure>
          <figure>
            <canvas ref="netCanvas" class="w-full h-36" role="img"
              aria-label="Average light caught minus wood spent, by generation, for each world"></canvas>
            <figcaption class="caption">
              Light caught minus wood spent, on average. Forest trees race each other upward until the race
              costs about everything the light is worth.
            </figcaption>
          </figure>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="postcss">
.main {
  @apply px-40;
  color: var(--text-main);
}

.world-title {
  @apply text-sm uppercase font-bold tracking-wide mb-2;
}

.caption {
  @apply mt-2 text-xs opacity-70;
}

.key {
  @apply font-bold;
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
