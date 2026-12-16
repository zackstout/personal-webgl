<script setup lang="ts">
import { computed, reactive, ref } from "vue";

// One figure for every stage of the post: each stage turns on more layers.
// A and B are the buttons, C is the prize, and C = xA + yB.
type Vec = { x: number; y: number };
type Name = "A" | "B" | "C";
export type Layer =
  | "lattice" // every point reachable with whole presses, inside the wedge between A and B
  | "unit" // the parallelogram spanned by A and B
  | "target" // the parallelogram with sides xA and yB, whose far corner is C
  | "substitution" // the parallelogram spanned by C and B (the matrix Mx)
  | "sheared" // the parallelogram spanned by xA and B, on the same base and between the same parallels
  | "copies"; // thin lines splitting the sheared parallelogram into x copies of the A–B one

const props = withDefaults(
  defineProps<{
    layers: Layer[];
    readout?: "reach" | "area" | "cramer";
    labels?: boolean;
    // A closer view, for the single parallelogram
    zoom?: boolean;
  }>(),
  { labels: true, zoom: false },
);

const START: Record<Name, Vec> = { A: { x: 3, y: 1 }, B: { x: 1, y: 2 }, C: { x: 11, y: 7 } };
const pts = reactive<Record<Name, Vec>>({ A: { ...START.A }, B: { ...START.B }, C: { ...START.C } });

const has = (l: Layer) => props.layers.includes(l);
const showC = computed(() => props.layers.some((l) => l !== "unit"));

// World bounds in grid units, and pixels per unit
const [X0, X1, Y0, Y1, S] = props.zoom ? [-1.5, 7.5, -1.2, 5.3, 64] : [-1.5, 14.5, -1.2, 10.5, 36];
// The furthest a point can be dragged
const XMAX = Math.floor(X1 - 0.5), YMAX = Math.floor(Y1 - 0.5);
const W = (X1 - X0) * S;
const H = (Y1 - Y0) * S;
const px = (v: Vec) => ({ x: (v.x - X0) * S, y: (Y1 - v.y) * S });
const pt = (v: Vec) => `${px(v).x},${px(v).y}`;
const poly = (...vs: Vec[]) => vs.map(pt).join(" ");

const O: Vec = { x: 0, y: 0 };
const add = (a: Vec, b: Vec): Vec => ({ x: a.x + b.x, y: a.y + b.y });
const scale = (a: Vec, k: number): Vec => ({ x: a.x * k, y: a.y * k });
// The signed area of the parallelogram spanned by a and b: the determinant of the matrix with columns a and b
const cross = (a: Vec, b: Vec) => a.x * b.y - a.y * b.x;
// Far enough along a direction to leave the picture
const far = (v: Vec) => scale(v, 200);

const det = computed(() => cross(pts.A, pts.B));
// Cramer's rule: x = det(Mx) / det(M), y = det(My) / det(M)
const sol = computed(() =>
  det.value === 0 ? null : { x: cross(pts.C, pts.B) / det.value, y: cross(pts.A, pts.C) / det.value },
);
const xA = computed(() => scale(pts.A, sol.value?.x ?? 0));
const yB = computed(() => scale(pts.B, sol.value?.y ?? 0));

const inView = (v: Vec) => v.x >= X0 && v.x <= X1 && v.y >= Y0 && v.y <= Y1;

const lattice = computed(() => {
  const dots: Vec[] = [];
  if (!has("lattice") || det.value === 0) return dots;
  for (let i = 0; i <= 30; i++) {
    for (let j = 0; j <= 30; j++) {
      const p = add(scale(pts.A, i), scale(pts.B, j));
      if (inView(p)) dots.push(p);
    }
  }
  return dots;
});

// Dividers inside the sheared parallelogram: it's x copies of the A–B parallelogram, stacked along A
const copies = computed(() => {
  const x = sol.value?.x ?? 0;
  const lines: [Vec, Vec][] = [];
  for (let k = 1; k < x && k <= 30; k++) lines.push([scale(pts.A, k), add(scale(pts.A, k), pts.B)]);
  return lines;
});

// An arrow from the origin: the shaft stops at the head's base so the tip stays sharp
const arrow = (to: Vec) => {
  const a = px(O), b = px(to);
  const len = Math.hypot(b.x - a.x, b.y - a.y) || 1;
  const d = { x: (b.x - a.x) / len, y: (b.y - a.y) / len };
  const base = { x: b.x - d.x * 11, y: b.y - d.y * 11 };
  const n = { x: -d.y * 5, y: d.x * 5 };
  return {
    x1: a.x, y1: a.y, x2: base.x, y2: base.y,
    head: `${b.x},${b.y} ${base.x + n.x},${base.y + n.y} ${base.x - n.x},${base.y - n.y}`,
  };
};

// The labeled corners for the layers shown
const corners = computed(() => {
  const list: { name: string; at: Vec }[] = [
    { name: "O", at: O },
    { name: "A", at: pts.A },
    { name: "B", at: pts.B },
  ];
  if (showC.value) list.push({ name: "C", at: pts.C });
  if (has("unit")) list.push({ name: "A+B", at: add(pts.A, pts.B) });
  if (sol.value && (has("target") || has("sheared"))) list.push({ name: "xA", at: xA.value });
  if (sol.value && has("target")) list.push({ name: "yB", at: yB.value });
  if (has("substitution")) list.push({ name: "C+B", at: add(pts.C, pts.B) });
  if (sol.value && has("sheared")) list.push({ name: "xA+B", at: add(xA.value, pts.B) });
  return list;
});

// Each label sits just outside its corner, pushed away from the middle of the figure
const placedLabels = computed(() => {
  const cs = corners.value;
  const mid = px({ x: cs.reduce((s, c) => s + c.at.x, 0) / cs.length, y: cs.reduce((s, c) => s + c.at.y, 0) / cs.length });
  return cs.map((c) => {
    const p = px(c.at);
    let dx = p.x - mid.x, dy = p.y - mid.y;
    const len = Math.hypot(dx, dy);
    if (len < 1) { dx = 1; dy = -1; }
    const k = 18 / (len < 1 ? Math.SQRT2 : len);
    return { name: c.name, x: p.x + dx * k, y: p.y + dy * k };
  });
});

const fmt = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(2));

const reach = computed(() => {
  if (!sol.value) return "A and B point the same way, so they only reach one line.";
  const { x, y } = sol.value;
  const presses = `x = ${fmt(x)}, y = ${fmt(y)}`;
  if (!Number.isInteger(x) || !Number.isInteger(y)) return `${presses}: not reachable, since a button can't be pressed a fraction of a time.`;
  if (x < 0 || y < 0) return `${presses}: not reachable, since a button can't be pressed a negative number of times.`;
  return `${presses}: reachable. Press A ${x} times and B ${y} times.`;
});

// Dragging: A, B and C snap to whole numbers, stay in the picture, and can't sit on the origin
const svg = ref<SVGSVGElement>();
const dragging = ref<Name | null>(null);
const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

function startDrag(name: Name, ev: PointerEvent) {
  dragging.value = name;
  (ev.currentTarget as Element).setPointerCapture(ev.pointerId);
}

function drag(ev: PointerEvent) {
  if (!dragging.value || !svg.value) return;
  const ctm = svg.value.getScreenCTM();
  if (!ctm) return;
  const p = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(ctm.inverse());
  const x = clamp(Math.round(p.x / S + X0), -1, XMAX);
  const y = clamp(Math.round(Y1 - p.y / S), -1, YMAX);
  if (x === 0 && y === 0) return;
  pts[dragging.value] = { x, y };
}

const handles = computed(() => (["A", "B", "C"] as Name[]).filter((n) => n !== "C" || showC.value));
const moved = computed(() => handles.value.some((n) => pts[n].x !== START[n].x || pts[n].y !== START[n].y));
const reset = () => handles.value.forEach((n) => (pts[n] = { ...START[n] }));

const gridX = Array.from({ length: XMAX + 2 }, (_, i) => i - 1);
const gridY = Array.from({ length: YMAX + 2 }, (_, i) => i - 1);
</script>

<template>
  <figure class="diagram">
    <svg ref="svg" :viewBox="`0 0 ${W} ${H}`" role="img" aria-label="Diagram of the button vectors A and B and the prize C">
      <!-- Grid and axes -->
      <g class="gridlines">
        <line v-for="x in gridX" :key="`x${x}`" :x1="px({ x, y: 0 }).x" :x2="px({ x, y: 0 }).x" :y1="0" :y2="H" />
        <line v-for="y in gridY" :key="`y${y}`" :y1="px({ x: 0, y }).y" :y2="px({ x: 0, y }).y" :x1="0" :x2="W" />
      </g>
      <g class="axes">
        <line :x1="0" :x2="W" :y1="px(O).y" :y2="px(O).y" />
        <line :y1="0" :y2="H" :x1="px(O).x" :x2="px(O).x" />
      </g>

      <!-- Everything reachable: the wedge between A and B, and its whole-number points -->
      <template v-if="has('lattice') && det !== 0">
        <polygon class="wedge" :points="poly(O, far(pts.A), far(pts.B))" />
        <circle v-for="(d, i) in lattice" :key="i" class="dot" :cx="px(d).x" :cy="px(d).y" r="3.5" />
      </template>

      <template v-if="sol">
        <polygon v-if="has('substitution')" class="fill-c" :points="poly(O, pts.C, add(pts.C, pts.B), pts.B)" />
        <template v-if="has('sheared')">
          <!-- The two parallels: through O and through xA, both along B -->
          <line class="parallel" v-bind="{ x1: px(far(scale(pts.B, -1))).x, y1: px(far(scale(pts.B, -1))).y, x2: px(far(pts.B)).x, y2: px(far(pts.B)).y }" />
          <line class="parallel" v-bind="{ x1: px(add(xA, far(scale(pts.B, -1)))).x, y1: px(add(xA, far(scale(pts.B, -1)))).y, x2: px(add(xA, far(pts.B))).x, y2: px(add(xA, far(pts.B))).y }" />
          <polygon class="fill-c" :points="poly(O, xA, add(xA, pts.B), pts.B)" />
          <line v-for="([p, q], i) in (has('copies') ? copies : [])" :key="i" class="divider" :x1="px(p).x" :y1="px(p).y" :x2="px(q).x" :y2="px(q).y" />
        </template>
        <polygon v-if="has('target')" class="target-outline" :points="poly(O, xA, pts.C, yB)" />
      </template>
      <polygon v-if="has('unit')" class="fill-unit" :points="poly(O, pts.A, add(pts.A, pts.B), pts.B)" />

      <!-- The vectors -->
      <g v-for="v in (showC ? ['A', 'B', 'C'] : ['A', 'B']) as Name[]" :key="v" :class="`vec vec-${v.toLowerCase()}`">
        <line v-bind="arrow(pts[v])" />
        <polygon :points="arrow(pts[v]).head" />
      </g>

      <template v-if="props.labels">
        <text v-for="l in placedLabels" :key="l.name" :x="l.x" :y="l.y" class="label" text-anchor="middle" dominant-baseline="middle">{{ l.name }}</text>
      </template>

      <!-- Drag handles on the tips -->
      <g
        v-for="n in handles"
        :key="`h${n}`"
        class="handle"
        :class="[`vec-${n.toLowerCase()}`, { active: dragging === n }]"
        @pointerdown="startDrag(n, $event)"
        @pointermove="drag"
        @pointerup="dragging = null"
        @pointercancel="dragging = null"
      >
        <circle :cx="px(pts[n]).x" :cy="px(pts[n]).y" r="16" class="hit" />
        <circle :cx="px(pts[n]).x" :cy="px(pts[n]).y" r="6" class="knob" />
      </g>
    </svg>

    <div class="readout">
      <template v-if="readout === 'reach'">{{ reach }}</template>
      <template v-else-if="readout === 'area'">
        Area = ad − bc = {{ pts.A.x }}·{{ pts.B.y }} − {{ pts.B.x }}·{{ pts.A.y }} = {{ det }}
      </template>
      <template v-else-if="readout === 'cramer' && sol">
        Gold areas: det(M<sub>x</sub>) = {{ fmt(cross(pts.C, pts.B)) }} and x · det(M) = {{ fmt(sol.x) }} · {{ det }} = {{ fmt(sol.x * det) }},
        so x = {{ fmt(cross(pts.C, pts.B)) }} / {{ det }} = {{ fmt(sol.x) }}
      </template>
      <span class="hint">
        Drag the tips of {{ handles.join(", ").replace(/, (\w)$/, " and $1") }}.
        <button v-if="moved" type="button" @click="reset">Reset</button>
      </span>
    </div>

    <figcaption v-if="$slots.default"><slot /></figcaption>
  </figure>
</template>

<style scoped>
.diagram {
  border-radius: 0.375rem;
  max-width: 600px;
  padding: 0.75rem;
  background: var(--diagram-bg);
  border: 1px solid var(--diagram-border);
}

svg {
  display: block;
  width: 100%;
  height: auto;
  overflow: hidden;
  user-select: none;
}

.gridlines line {
  stroke: var(--text-main);
  stroke-opacity: 0.07;
}

.axes line {
  stroke: var(--text-main);
  stroke-opacity: 0.3;
}

.wedge {
  fill: var(--text-main);
  fill-opacity: 0.06;
}

.dot {
  fill: var(--text-main);
  fill-opacity: 0.55;
}

.fill-unit {
  fill: var(--text-main);
  fill-opacity: 0.14;
  stroke: var(--text-main);
  stroke-opacity: 0.6;
  stroke-width: 1.5;
}

.fill-c {
  fill: var(--vec-c);
  fill-opacity: 0.16;
  stroke: var(--vec-c);
  stroke-width: 1.5;
}

.target-outline {
  fill: none;
  stroke: var(--text-main);
  stroke-opacity: 0.75;
  stroke-width: 1.5;
  stroke-dasharray: 6 5;
}

.parallel {
  stroke: var(--text-main);
  stroke-opacity: 0.35;
  stroke-dasharray: 2 5;
}

.divider {
  stroke: var(--vec-c);
  stroke-opacity: 0.5;
}

.vec line {
  stroke-width: 2.5;
}

.vec-a { --c: var(--vec-a); }
.vec-b { --c: var(--vec-b); }
.vec-c { --c: var(--vec-c); }

.vec line {
  stroke: var(--c);
}

.vec polygon {
  fill: var(--c);
}

.label {
  fill: var(--text-main);
  font-size: 15px;
  font-weight: 600;
}

.handle {
  cursor: grab;
  touch-action: none;
}

.handle.active {
  cursor: grabbing;
}

.hit {
  fill: transparent;
}

.knob {
  fill: var(--diagram-bg-solid);
  stroke: var(--c);
  stroke-width: 2.5;
}

.handle:hover .knob,
.handle.active .knob {
  fill: var(--c);
}

.readout {
  margin-top: 0.5rem;
  font-size: 0.8rem;
  line-height: 1.5;
}

.hint {
  display: block;
  opacity: 0.6;
}

.hint button {
  margin-left: 0.5em;
  text-decoration: underline;
}

figcaption {
  margin-top: 0.75rem;
  font-size: 0.8rem;
  line-height: 1.5;
  opacity: 0.85;
}
</style>
