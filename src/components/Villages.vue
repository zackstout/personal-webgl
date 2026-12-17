<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import * as THREE from "three";
// @ts-ignore
import ThemeBackground from "./ThemeBackground.vue";
import { accentFor, currentTheme } from "../themes";
// Seeded, so every visit opens on the same town
import { makeRandom } from "../random";
import { createRenderer } from "../utils";

import vertexShader from "./shaders/villages/vertex.glsl";
import simShader from "./shaders/villages/sim.glsl";
import stampShader from "./shaders/villages/stamp.glsl";
import classifyShader from "./shaders/villages/classify.glsl";
import displayShader from "./shaders/villages/display.glsl";
import sim1dShader from "./shaders/villages/sim1d.glsl";
import display1dShader from "./shaders/villages/display1d.glsl";

// Two modes: 2D (Life-like rules, eight neighbors) and 1D (elementary rules: each cell sees
// itself and its left and right neighbors, and each row is one generation)
type Mode = "1d" | "2d";

// ---- Rules ----

// How a rule's opening town is seeded: some rules need big dense patches to get going
type Seeding = { count: number; radius: [number, number]; density: [number, number] };

// A map palette. `fresh` is the color new growth flashes (the page accent if left out), and
// `groundGrain` how much the open ground's cells vary in shade.
type Palette = { ground: string; court: string; wall: string; roof: string; fresh?: string; groundGrain?: number };

type Rule = {
  id: string; name: string; birth: number[]; survive: number[]; blurb: string; seeding: Seeding;
  // Its own look, in place of the town palette
  palette?: { dark: Palette; light: Palette };
};

const rules: Rule[] = [
   {
    // Forms island-like blobs in an archipelago:
    id: "anneal", name: "Islands", birth: [4, 6, 7, 8], survive: [3, 5, 6, 7, 8], blurb: "B4678/S35678",
    seeding: { count: 30, radius: [5, 20], density: [0.3, 0.55] },
    // Green land in a cool blue sea: shores light, inland deep, enclosed water a turquoise lagoon,
    // and new coast breaking white like surf
    palette: {
      dark: { ground: "#123247", court: "#2f9c9a", wall: "#86b86a", roof: "#3d7448", fresh: "#d9f2ec", groundGrain: 0.14 },
      light: { ground: "#a9cfe0", court: "#5fbcb4", wall: "#5d9a4a", roof: "#8cbf72", fresh: "#ffffff", groundGrain: 0.06 },
    },
  },
 
  // {
  //   id: "coral", name: "Coral", birth: [3], survive: [4, 5, 6, 7, 8], blurb: "B3/S45678",
  //   seeding: { count: 12, radius: [4, 10], density: [0.45, 0.6] },
  // },
  {
    // Grows until it fills the map, so start it small
    id: "maze", name: "Maze", birth: [3], survive: [1, 2, 3, 4, 5], blurb: "B3/S12345",
    seeding: { count: 5, radius: [3, 6], density: [0.4, 0.5] },
  },
  // {
  //   // Small clusters die out; it needs wide patches near half full
  //   id: "daynight", name: "Day & Night", birth: [3, 6, 7, 8], survive: [3, 4, 6, 7, 8], blurb: "B3678/S34678",
  //   seeding: { count: 7, radius: [18, 34], density: [0.48, 0.55] },
  // },
   {
    // Morley
    id: "morley", name: "Dancers", birth: [3, 6, 8], survive: [2, 4, 5], blurb: "B368/S245",
    seeding: { count: 25, radius: [5,9], density: [0.2, 0.55] },
  },
     {
    // Diamonds
    id: "diamonds", name: "Caverns", birth: [3, 5,6,7,8], survive: [5,6,7,8], blurb: "B35678/S5678",
    seeding: { count: 12, radius: [5, 34], density: [0.48, 0.8] },
  },

   {
    id: "walled", name: "Enclaves", birth: [4, 5, 6, 7, 8], survive: [2, 3, 4, 5], blurb: "B45678/S2345",
    seeding: { count: 16, radius: [6, 14], density: [0.5, 0.6] },
  },
 
];

const mask = (counts: number[]) => counts.reduce((m, n) => m | (1 << n), 0);

// Elementary rules worth a button, by Wolfram number
const presets1d = [
  { rule: 30, name: "Chaos" },
  { rule: 90, name: "Sierpinski" },
  { rule: 110, name: "Computer" },
  { rule: 184, name: "Traffic" },
  { rule: 150, name: "Fractal" },
  { rule: 45, name: "Weave" },
];

// The eight neighborhoods in Wolfram's order: 111 first, 000 last
const patterns = [7, 6, 5, 4, 3, 2, 1, 0].map((p) => ({ p, bits: [(p >> 2) & 1, (p >> 1) & 1, p & 1] }));

// ---- Settings ----

// Cells per side. 1D uses bigger cells, so its tiles read as a colored grid.
const SIZES: Record<Mode, number> = { "2d": 192, "1d": 128 };
let N = SIZES["2d"];
// Generations per second while growing
const STEP_RATE = 12;
// Stop stepping this many generations after the last settlement, to save battery
const STEP_CAP = 400;
// Generations to run at once when motion is reduced
const INSTANT_STEPS = 150;
// Rows per second while a 1D picture grows
const ROW_RATE = 60;

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---- UI state ----

const progress = ref(0);
const mainContent = ref<HTMLElement | null>(null);
const mapEl = ref<HTMLDivElement | null>(null);

// The rule a visit opens on
const DEFAULT_RULE = "anneal";
const ruleIndex = ref(Math.max(0, rules.findIndex((r) => r.id === DEFAULT_RULE)));
const rule = computed(() => rules[ruleIndex.value]);
const playing = ref(!reducedMotion);
const generation = ref(0);
const seed = ref(1);

const mode = ref<Mode>("2d");
const rule1d = ref(30);
const seed1d = ref<"single" | "random">("single");
const color1d = ref<"pattern" | "town">("pattern");
const ruleBits = computed(() => rule1d.value.toString(2).padStart(8, "0"));

function scrollListen(ev: Event) {
  const mainHeight = mainContent.value?.getBoundingClientRect().height ?? 1;
  progress.value = (ev.target as HTMLElement).scrollTop / mainHeight;
}

// ---- GPU simulation ----

let renderer: THREE.WebGLRenderer;
let scene: THREE.Scene;
let camera: THREE.OrthographicCamera;
let quad: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
let targets: [THREE.WebGLRenderTarget, THREE.WebGLRenderTarget];
let rolesTarget: THREE.WebGLRenderTarget;
// The 1D seed row, kept on the CPU so clicks can flip cells in it
let seedRow = new Uint8Array(N * 4);
let seedTexture = new THREE.DataTexture(seedRow, N, 1, THREE.RGBAFormat);
let raf: number | null = null;
// Without WebGL there's no map: a flat panel with a note replaces the map and its controls
const webglFailed = ref(false);
let resizeObserver: ResizeObserver | null = null;
// Generations left before the town is left to rest
let stepsLeft = 0;
let lastStep = 0;
let salt = 0;

const makeTarget = () =>
  new THREE.WebGLRenderTarget(N, N, {
    minFilter: THREE.NearestFilter,
    magFilter: THREE.NearestFilter,
    depthBuffer: false,
  });

const makeMaterial = (fragmentShader: string, uniforms: Record<string, THREE.IUniform>) =>
  new THREE.ShaderMaterial({ vertexShader, fragmentShader, uniforms });

const simMaterial = makeMaterial(simShader, {
  uState: { value: null },
  uN: { value: N },
  uBirth: { value: 0 },
  uSurvive: { value: 0 },
});

const stampMaterial = makeMaterial(stampShader, {
  uState: { value: null },
  uN: { value: N },
  uCenter: { value: new THREE.Vector2() },
  uRadius: { value: 6 },
  uDensity: { value: 0.5 },
  uSalt: { value: 0 },
});

const classifyMaterial = makeMaterial(classifyShader, {
  uState: { value: null },
  uN: { value: N },
});

const displayMaterial = makeMaterial(displayShader, {
  uRoles: { value: null },
  uN: { value: N },
  uGround: { value: new THREE.Color() },
  uCourt: { value: new THREE.Color() },
  uWall: { value: new THREE.Color() },
  uRoof: { value: new THREE.Color() },
  uNew: { value: new THREE.Color() },
  uGroundGrain: { value: 0 },
});

const sim1dMaterial = makeMaterial(sim1dShader, {
  uState: { value: null },
  uSeed: { value: seedTexture },
  uN: { value: N },
  uRow: { value: 0 },
  uRule: { value: 30 },
});

const display1dMaterial = makeMaterial(display1dShader, {
  uState: { value: null },
  uN: { value: N },
  uGround: { value: new THREE.Color() },
  uSeedColor: { value: new THREE.Color() },
  uColors: { value: Array.from({ length: 8 }, () => new THREE.Color()) },
});

const allMaterials = [simMaterial, stampMaterial, classifyMaterial, displayMaterial, sim1dMaterial, display1dMaterial];

// One color per 1D neighborhood, indexed by pattern (000 = 0 … 111 = 7). Neighboring
// patterns get far-apart hues, so any rule's handful of live patterns stays varied.
const patternPalettes = {
  dark: ["#e07cc2", "#f0a04b", "#4fc1b0", "#e8645a", "#5b9cf0", "#e8d35a", "#9a7cf0", "#7cc96b"],
  light: ["#b8478f", "#d07a1e", "#1f8f82", "#c8423a", "#2f6fc4", "#a88a0c", "#6e4fc8", "#4f9a3e"],
};
const patternColors = computed(() => patternPalettes[currentTheme.value.mode]);

// The map's palette for light and dark themes. Fresh growth uses the page accent.
const palettes: Record<"dark" | "light", Palette> = {
  dark: { ground: "#141519", court: "#f0b45c", wall: "#a49c90", roof: "#4c4741" },
  light: { ground: "#ebe7df", court: "#e39a3b", wall: "#5d554c", roof: "#b3a693" },
};

// sRGB values as-is: these shaders don't convert color spaces
function setColor(color: THREE.Color, hex: string) {
  const n = parseInt(hex.slice(1), 16);
  color.setRGB(((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255);
}

const mode2d = () => mode.value === "2d";

function applyPalette() {
  const mode = currentTheme.value.mode;
  const town = palettes[mode];
  // 1D's town view keeps the town palette
  const p = (mode2d() && rule.value.palette?.[mode]) || town;
  const u = displayMaterial.uniforms;
  setColor(u.uGround.value, p.ground);
  setColor(u.uCourt.value, p.court);
  setColor(u.uWall.value, p.wall);
  setColor(u.uRoof.value, p.roof);
  if (p.fresh) setColor(u.uNew.value, p.fresh);
  else u.uNew.value.copy(accentFor("projects", mode).center);
  u.uGroundGrain.value = p.groundGrain ?? 0;

  const u1 = display1dMaterial.uniforms;
  setColor(u1.uGround.value, town.ground);
  setColor(u1.uSeedColor.value, town.wall);
  patternPalettes[mode].forEach((hex, i) => setColor(u1.uColors.value[i], hex));
}

function applyRule() {
  simMaterial.uniforms.uBirth.value = mask(rule.value.birth);
  simMaterial.uniforms.uSurvive.value = mask(rule.value.survive);
  sim1dMaterial.uniforms.uRule.value = rule1d.value;
}

const current = () => targets[0];

function pass(material: THREE.ShaderMaterial, target: THREE.WebGLRenderTarget | null) {
  quad.material = material;
  renderer.setRenderTarget(target);
  renderer.render(scene, camera);
}

// Runs a material that reads the current state into the other target, then swaps
function advance(material: THREE.ShaderMaterial) {
  material.uniforms.uState.value = targets[0].texture;
  pass(material, targets[1]);
  targets.reverse();
}

function step() {
  if (mode.value === "1d") {
    // A 1D picture is done once every row is filled
    if (generation.value >= N) return;
    sim1dMaterial.uniforms.uRow.value = generation.value;
    advance(sim1dMaterial);
  } else {
    advance(simMaterial);
  }
  generation.value += 1;
}

function draw() {
  if (mode.value === "1d" && color1d.value === "pattern") {
    display1dMaterial.uniforms.uState.value = current().texture;
    pass(display1dMaterial, null);
    return;
  }
  classifyMaterial.uniforms.uState.value = current().texture;
  pass(classifyMaterial, rolesTarget);
  displayMaterial.uniforms.uRoles.value = rolesTarget.texture;
  pass(displayMaterial, null);
}

function found(cx: number, cy: number, radius: number, density: number) {
  const u = stampMaterial.uniforms;
  u.uCenter.value.set(cx, cy);
  u.uRadius.value = radius;
  u.uDensity.value = density;
  u.uSalt.value = (salt = (salt + 1) % 1000);
  advance(stampMaterial);
}

function clearState() {
  for (const t of targets) {
    renderer.setRenderTarget(t);
    renderer.setClearColor(0x000000, 0);
    renderer.clear();
  }
}

// Wakes the town up after a change, or catches it up at once when motion is reduced
function settle() {
  if (reducedMotion) {
    for (let i = 0; i < INSTANT_STEPS; i++) step();
    stepsLeft = 0;
  } else {
    stepsLeft = STEP_CAP;
  }
  draw();
}

// ---- 1D ----

function writeSeed() {
  seedRow.fill(0);
  const random = makeRandom(seed.value);
  for (let x = 0; x < N; x++) {
    const on = seed1d.value === "single" ? x === N >> 1 : random() < 0.5;
    seedRow[x * 4] = on ? 255 : 0;
  }
  seedTexture.needsUpdate = true;
}

// Grows the 1D picture from the top, or draws it all at once
function regrow(instant: boolean) {
  clearState();
  generation.value = 0;
  if (instant) {
    for (let i = 0; i < N; i++) step();
    stepsLeft = 0;
  } else {
    stepsLeft = N;
  }
  draw();
}

function reset1d() {
  writeSeed();
  regrow(reducedMotion);
}

function setRule1d(n: number) {
  rule1d.value = Math.max(0, Math.min(255, Math.round(n) || 0));
  applyRule();
  // Rule edits redraw at once, so flipping bits in the legend feels live
  regrow(true);
}

function flipBit(p: number) {
  setRule1d(rule1d.value ^ (1 << p));
}

function setSeed1d(kind: "single" | "random") {
  seed1d.value = kind;
  reset1d();
}

function setColor1d(kind: "pattern" | "town") {
  color1d.value = kind;
  draw();
}

function flipSeedCell(x: number) {
  const i = Math.max(0, Math.min(N - 1, Math.floor(x))) * 4;
  seedRow[i] = seedRow[i] ? 0 : 255;
  seedTexture.needsUpdate = true;
  regrow(true);
}

// Resizes the grid, its textures and every shader's idea of it
function applySize() {
  N = SIZES[mode.value];
  for (const t of [...targets, rolesTarget]) t.setSize(N, N);
  for (const m of allMaterials) if (m.uniforms.uN) m.uniforms.uN.value = N;
  seedTexture.dispose();
  seedRow = new Uint8Array(N * 4);
  seedTexture = new THREE.DataTexture(seedRow, N, 1, THREE.RGBAFormat);
  sim1dMaterial.uniforms.uSeed.value = seedTexture;
}

function setMode(m: Mode) {
  if (mode.value === m) return;
  mode.value = m;
  applySize();
  applyPalette();
  reset();
}

function reset() {
  if (mode.value === "1d") return reset1d();
  const random = makeRandom(seed.value);
  clearState();
  generation.value = 0;
  // Keep settlers off the border, where dead edges cut them short
  const margin = N * 0.12;
  const { count, radius, density } = rule.value.seeding;
  const between = ([lo, hi]: [number, number]) => lo + random() * (hi - lo);
  for (let i = 0; i < count; i++) {
    const x = margin + random() * (N - 2 * margin);
    const y = margin + random() * (N - 2 * margin);
    found(x, y, between(radius), between(density));
  }
  settle();
}

function reroll() {
  seed.value += 1;
  reset();
}

function stepOnce() {
  playing.value = false;
  step();
  draw();
}

function togglePlay() {
  playing.value = !playing.value;
  if (playing.value && stepsLeft === 0) stepsLeft = mode.value === "1d" ? N - generation.value : STEP_CAP;
}

function chooseRule(i: number) {
  ruleIndex.value = i;
  applyRule();
  applyPalette();
  reset();
}

function loop(now: number) {
  raf = requestAnimationFrame(loop);
  if (!playing.value || stepsLeft <= 0) {
    lastStep = now;
    return;
  }
  const rate = mode.value === "1d" ? ROW_RATE : STEP_RATE;
  // Catch up on every step due since the last one, but never a burst after a long pause
  const due = Math.min(Math.floor(((now - lastStep) * rate) / 1000), 4, stepsLeft);
  if (due < 1) return;
  lastStep = due === 4 ? now : lastStep + (due * 1000) / rate;
  for (let i = 0; i < due; i++) step();
  stepsLeft -= due;
  draw();
}

// ---- Founding settlements by clicking or dragging ----

let painting = false;
let lastPaint: { x: number; y: number } | null = null;

function cellAt(ev: PointerEvent) {
  const rect = (ev.currentTarget as HTMLElement).getBoundingClientRect();
  return {
    x: ((ev.clientX - rect.left) / rect.width) * N,
    // Texture rows run bottom to top
    y: (1 - (ev.clientY - rect.top) / rect.height) * N,
  };
}

function paint(ev: PointerEvent) {
  const c = cellAt(ev);
  // While dragging, space the settlements out so a stroke doesn't fill solid
  if (lastPaint && Math.hypot(c.x - lastPaint.x, c.y - lastPaint.y) < 4) return;
  lastPaint = c;
  found(c.x, c.y, 5, 0.55);
  if (reducedMotion) {
    draw();
  } else {
    stepsLeft = STEP_CAP;
    if (!playing.value) draw();
  }
}

function onPointerDown(ev: PointerEvent) {
  // In 1D, a click flips a cell in the seed row, in the column clicked
  if (mode.value === "1d") return flipSeedCell(cellAt(ev).x);
  painting = true;
  lastPaint = null;
  (ev.currentTarget as HTMLElement).setPointerCapture(ev.pointerId);
  paint(ev);
}

function onPointerMove(ev: PointerEvent) {
  if (painting) paint(ev);
}

function onPointerUp() {
  painting = false;
}

// ---- Lifecycle ----

function resize() {
  if (!mapEl.value) return;
  const size = mapEl.value.clientWidth;
  renderer.setSize(size, size, false);
  draw();
}

onMounted(() => {
  if (!mapEl.value) return;
  const canvas = document.createElement("canvas");
  const webgl = createRenderer({ canvas, antialias: false });
  if (!webgl) {
    webglFailed.value = true;
    return;
  }
  renderer = webgl;
  canvas.className = "map-canvas";
  mapEl.value.appendChild(canvas);

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.autoClear = false;

  scene = new THREE.Scene();
  camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), simMaterial);
  scene.add(quad);

  targets = [makeTarget(), makeTarget()];
  rolesTarget = makeTarget();

  applyPalette();
  applyRule();
  resize();
  reset();

  resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(mapEl.value);
  raf = requestAnimationFrame(loop);
});

watch(currentTheme, () => {
  applyPalette();
  if (renderer) draw();
});

onBeforeUnmount(() => {
  if (raf != null) cancelAnimationFrame(raf);
  resizeObserver?.disconnect();
  targets?.forEach((t) => t.dispose());
  rolesTarget?.dispose();
  seedTexture.dispose();
  quad?.geometry.dispose();
  allMaterials.forEach((m) => m.dispose());
  renderer?.dispose();
});
</script>

<template>
  <div class="w-full h-full relative">
    <ThemeBackground :progress="progress" page="projects" />
    <div
      class="top-padding w-full h-full flex justify-start items-start pb-24 flex-col overflow-scroll absolute inset-0 z-[5] main fade-under-header"
      ref="mainContent" @scroll="scrollListen">
      <div class="text-4xl uppercase font-bold mb-2">Villages</div>
      <p v-if="mode === '2d'" class="max-w-2xl mb-6 opacity-80">
        A town that builds itself. Every cell follows the same rule and only looks at its eight
        neighbors. Click or drag on the map to found a settlement.
      </p>
      <p v-else class="max-w-2xl mb-6 opacity-80">
        The simpler case: one row of cells, where each cell looks only at itself and its two
        neighbors. Each row below is the next generation. Click a box in the rule to flip it, or
        click the map to flip a cell in the starting row.
      </p>

      <div v-if="webglFailed" class="w-full max-w-2xl map map-fallback">
        This browser can't run WebGL, so the map can't be shown.
      </div>
      <div v-else class="w-full max-w-2xl">
        <div class="flex flex-wrap gap-2 mb-3" role="group" aria-label="Mode">
          <button class="btn" :class="{ active: mode === '1d' }" :aria-pressed="mode === '1d'"
            @click="setMode('1d')">1D · two neighbors</button>
          <button class="btn" :class="{ active: mode === '2d' }" :aria-pressed="mode === '2d'"
            @click="setMode('2d')">2D · eight neighbors</button>
        </div>

        <div v-if="mode === '2d'" class="flex flex-wrap gap-2 mb-3" role="group" aria-label="Rule">
          <button v-for="(r, i) in rules" :key="r.id" class="btn" :class="{ active: i === ruleIndex }"
            :aria-pressed="i === ruleIndex" :title="r.blurb" @click="chooseRule(i)">
            {{ r.name }}
          </button>
        </div>

        <template v-else>
          <div class="flex flex-wrap items-center gap-2 mb-3" role="group" aria-label="Rule">
            <button v-for="r in presets1d" :key="r.rule" class="btn" :class="{ active: r.rule === rule1d }"
              :aria-pressed="r.rule === rule1d" :title="r.name" @click="setRule1d(r.rule)">
              {{ r.rule }}
            </button>
            <label class="ml-auto text-sm flex items-center gap-2">
              Rule
              <input type="number" min="0" max="255" class="btn w-20 tabular-nums" :value="rule1d"
                @change="setRule1d(+($event.target as HTMLInputElement).value)" />
            </label>
          </div>

          <!-- The rule table: each neighborhood above, the cell it makes below -->
          <div class="legend mb-3" role="group" :aria-label="`Rule ${rule1d} table`">
            <button v-for="{ p, bits } in patterns" :key="p" class="case" :aria-pressed="!!((rule1d >> p) & 1)"
              :title="`${bits.join('')} → ${(rule1d >> p) & 1}`" @click="flipBit(p)">
              <span class="flex gap-px">
                <span v-for="(b, i) in bits" :key="i" class="tile" :class="{ on: b }"></span>
              </span>
              <span class="tile" :class="{ on: (rule1d >> p) & 1 }"
                :style="(rule1d >> p) & 1 ? { background: patternColors[p] } : {}"></span>
              <span class="text-[10px] opacity-60 tabular-nums">{{ (rule1d >> p) & 1 }}</span>
            </button>
          </div>

          <div class="flex flex-wrap items-center gap-2 mb-3">
            <span class="text-sm opacity-70">Start</span>
            <button class="btn" :class="{ active: seed1d === 'single' }" @click="setSeed1d('single')">One cell</button>
            <button class="btn" :class="{ active: seed1d === 'random' }" @click="setSeed1d('random')">Random</button>
            <span class="text-sm opacity-70 ml-4">Color</span>
            <button class="btn" :class="{ active: color1d === 'pattern' }" @click="setColor1d('pattern')">By neighborhood</button>
            <button class="btn" :class="{ active: color1d === 'town' }" @click="setColor1d('town')">Town</button>
          </div>
        </template>

        <div ref="mapEl" class="map" :class="{ 'map-1d': mode === '1d' }" @pointerdown="onPointerDown"
          @pointermove="onPointerMove" @pointerup="onPointerUp" @pointercancel="onPointerUp" role="img"
          :aria-label="mode === '1d' ? `Elementary automaton, rule ${rule1d}` : `Town map grown by the ${rule.name} rule`"></div>

        <div class="flex flex-wrap items-center gap-2 mt-3">
          <button class="btn" @click="togglePlay">{{ playing ? "Pause" : "Play" }}</button>
          <button class="btn" @click="stepOnce">Step</button>
          <button class="btn" @click="reset">Reset</button>
          <button v-if="mode === '2d' || seed1d === 'random'" class="btn" @click="reroll">Reroll</button>
          <span v-if="mode === '2d'" class="ml-auto text-xs opacity-60 tabular-nums">
            {{ rule.blurb }} · generation {{ generation }}
          </span>
          <span v-else class="ml-auto text-xs opacity-60 tabular-nums">
            Rule {{ rule1d }} = {{ ruleBits }} in binary · row {{ generation }}
          </span>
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

.map {
  @apply w-full rounded-lg overflow-hidden;
  aspect-ratio: 1 / 1;
  cursor: crosshair;
  touch-action: none;
  border: 1px solid color-mix(in srgb, currentColor 25%, transparent);
}

.map-fallback {
  @apply flex items-center justify-center p-8 text-center text-sm;
  cursor: default;
  background: color-mix(in srgb, currentColor 6%, transparent);
}

.map-1d {
  cursor: pointer;
}

.legend {
  @apply grid gap-1;
  grid-template-columns: repeat(8, minmax(0, 1fr));
}

.case {
  @apply flex flex-col items-center gap-1 rounded py-2;
  border: 1px solid color-mix(in srgb, currentColor 20%, transparent);
}

.case:hover {
  background: color-mix(in srgb, currentColor 10%, transparent);
}

.tile {
  @apply block w-3 h-3 rounded-sm;
  border: 1px solid color-mix(in srgb, currentColor 35%, transparent);
}

.tile.on {
  background: currentColor;
  border-color: transparent;
}

.map :deep(.map-canvas) {
  display: block;
  width: 100%;
  height: 100%;
  image-rendering: pixelated;
}

.btn {
  @apply rounded px-3 py-1 text-sm;
  border: 1px solid color-mix(in srgb, currentColor 30%, transparent);
  background: color-mix(in srgb, currentColor 4%, transparent);
}

.btn:hover {
  background: color-mix(in srgb, currentColor 12%, transparent);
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
