<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import * as THREE from "three";
// @ts-ignore
import ThemeBackground from "./ThemeBackground.vue";
import { accentFor, currentTheme } from "../themes";

import vertexShader from "./shaders/villages/vertex.glsl";
import simShader from "./shaders/villages/sim.glsl";
import stampShader from "./shaders/villages/stamp.glsl";
import classifyShader from "./shaders/villages/classify.glsl";
import displayShader from "./shaders/villages/display.glsl";

// ---- Rules ----

// How a rule's opening town is seeded: some rules need big dense patches to get going
type Seeding = { count: number; radius: [number, number]; density: [number, number] };

type Rule = { id: string; name: string; birth: number[]; survive: number[]; blurb: string; seeding: Seeding };

const rules: Rule[] = [
  {
    id: "walled", name: "Walled Cities", birth: [4, 5, 6, 7, 8], survive: [2, 3, 4, 5], blurb: "B45678/S2345",
    seeding: { count: 16, radius: [6, 14], density: [0.5, 0.6] },
  },
  {
    id: "coral", name: "Coral", birth: [3], survive: [4, 5, 6, 7, 8], blurb: "B3/S45678",
    seeding: { count: 12, radius: [4, 10], density: [0.45, 0.6] },
  },
  {
    // Grows until it fills the map, so start it small
    id: "maze", name: "Maze", birth: [3], survive: [1, 2, 3, 4, 5], blurb: "B3/S12345",
    seeding: { count: 5, radius: [3, 6], density: [0.4, 0.5] },
  },
  {
    // Small clusters die out; it needs wide patches near half full
    id: "daynight", name: "Day & Night", birth: [3, 6, 7, 8], survive: [3, 4, 6, 7, 8], blurb: "B3678/S34678",
    seeding: { count: 7, radius: [18, 34], density: [0.48, 0.55] },
  },
  {
    // Forms island-like blobs in an archipelago:
    id: "anneal", name: "Islands", birth: [4, 6, 7, 8], survive: [3, 5, 6, 7, 8], blurb: "B4678/S35678",
    seeding: { count: 30, radius: [5, 20], density: [0.3, 0.55] },
  },
];

const mask = (counts: number[]) => counts.reduce((m, n) => m | (1 << n), 0);

// ---- Settings ----

// Cells per side
const N = 192;
// Generations per second while growing
const STEP_RATE = 12;
// Stop stepping this many generations after the last settlement, to save battery
const STEP_CAP = 400;
// Generations to run at once when motion is reduced
const INSTANT_STEPS = 150;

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

function scrollListen(ev: Event) {
  const mainHeight = mainContent.value?.getBoundingClientRect().height ?? 1;
  progress.value = (ev.target as HTMLElement).scrollTop / mainHeight;
}

// ---- Seeded random (mulberry32), so every visit opens on the same town ----

function makeRandom(s: number) {
  let a = s * 0x9e3779b9;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---- GPU simulation ----

let renderer: THREE.WebGLRenderer;
let scene: THREE.Scene;
let camera: THREE.OrthographicCamera;
let quad: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
let targets: [THREE.WebGLRenderTarget, THREE.WebGLRenderTarget];
let rolesTarget: THREE.WebGLRenderTarget;
let raf: number | null = null;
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
});

// The map's palette for light and dark themes. Fresh growth uses the page accent.
const palettes = {
  dark: { ground: "#141519", court: "#f0b45c", wall: "#a49c90", roof: "#4c4741" },
  light: { ground: "#ebe7df", court: "#e39a3b", wall: "#5d554c", roof: "#b3a693" },
};

// sRGB values as-is: these shaders don't convert color spaces
function setColor(color: THREE.Color, hex: string) {
  const n = parseInt(hex.slice(1), 16);
  color.setRGB(((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255);
}

function applyPalette() {
  const mode = currentTheme.value.mode;
  const p = palettes[mode];
  const u = displayMaterial.uniforms;
  setColor(u.uGround.value, p.ground);
  setColor(u.uCourt.value, p.court);
  setColor(u.uWall.value, p.wall);
  setColor(u.uRoof.value, p.roof);
  u.uNew.value.copy(accentFor("projects", mode).center);
}

function applyRule() {
  simMaterial.uniforms.uBirth.value = mask(rule.value.birth);
  simMaterial.uniforms.uSurvive.value = mask(rule.value.survive);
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
  advance(simMaterial);
  generation.value += 1;
}

function draw() {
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

function reset() {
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
  if (playing.value && stepsLeft === 0) stepsLeft = STEP_CAP;
}

function chooseRule(i: number) {
  ruleIndex.value = i;
  applyRule();
  reset();
}

function loop(now: number) {
  raf = requestAnimationFrame(loop);
  if (!playing.value || stepsLeft <= 0) return;
  if (now - lastStep < 1000 / STEP_RATE) return;
  lastStep = now;
  step();
  stepsLeft -= 1;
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
  canvas.className = "map-canvas";
  mapEl.value.appendChild(canvas);

  renderer = new THREE.WebGLRenderer({ canvas, antialias: false });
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
  quad?.geometry.dispose();
  [simMaterial, stampMaterial, classifyMaterial, displayMaterial].forEach((m) => m.dispose());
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
      <p class="max-w-2xl mb-6 opacity-80">
        A town that builds itself. Every cell follows the same rule and only looks at its eight
        neighbors. Click or drag on the map to found a settlement.
      </p>

      <div class="w-full max-w-2xl">
        <div class="flex flex-wrap gap-2 mb-3" role="group" aria-label="Rule">
          <button v-for="(r, i) in rules" :key="r.id" class="btn" :class="{ active: i === ruleIndex }"
            :aria-pressed="i === ruleIndex" :title="r.blurb" @click="chooseRule(i)">
            {{ r.name }}
          </button>
        </div>

        <div ref="mapEl" class="map" @pointerdown="onPointerDown" @pointermove="onPointerMove"
          @pointerup="onPointerUp" @pointercancel="onPointerUp" role="img"
          :aria-label="`Town map grown by the ${rule.name} rule`"></div>

        <div class="flex flex-wrap items-center gap-2 mt-3">
          <button class="btn" @click="togglePlay">{{ playing ? "Pause" : "Play" }}</button>
          <button class="btn" @click="stepOnce">Step</button>
          <button class="btn" @click="reset">Reset</button>
          <button class="btn" @click="reroll">Reroll</button>
          <span class="ml-auto text-xs opacity-60 tabular-nums">
            {{ rule.blurb }} · generation {{ generation }}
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
