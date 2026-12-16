<script setup lang="ts">
import { computed, ref } from "vue";

// Euclid I.35: two parallelograms on the same base and between the same parallels have equal area.
// The base runs from (0, 0) to (4, 0), and both tops lie on the line y = 3.
// The first parallelogram's top starts at x = 1; the slider moves the second's.
type Vec = { x: number; y: number };

const shift = ref(2.5);

const X0 = -0.6, X1 = 10.6, Y0 = -0.5, Y1 = 3.5, S = 52;
const W = (X1 - X0) * S;
const H = (Y1 - Y0) * S;
const pt = (v: Vec) => `${(v.x - X0) * S},${(Y1 - v.y) * S}`;
const poly = (...vs: Vec[]) => vs.map(pt).join(" ");

const b0 = { x: 0, y: 0 };
const b1 = { x: 4, y: 0 };
// The first parallelogram's top
const t0 = { x: 1, y: 3 };
const t1 = { x: 5, y: 3 };
// The second parallelogram's top
const u0 = computed(() => ({ x: 1 + shift.value, y: 3 }));
const u1 = computed(() => ({ x: 5 + shift.value, y: 3 }));
</script>

<template>
  <figure class="diagram">
    <svg :viewBox="`0 0 ${W} ${H}`" role="img" aria-label="Two parallelograms on the same base between the same parallels, with two congruent triangles shaded">
      <!-- The parallels -->
      <line class="parallel" :x1="0" :x2="W" :y1="(Y1 - 0) * S" :y2="(Y1 - 0) * S" />
      <line class="parallel" :x1="0" :x2="W" :y1="(Y1 - 3) * S" :y2="(Y1 - 3) * S" />

      <defs>
        <pattern id="euclid-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="7" class="hatch" />
        </pattern>
      </defs>

      <polygon class="first fill" :points="poly(b0, b1, t1, t0)" />
      <polygon class="second fill" :points="poly(b0, b1, u1, u0)" />

      <!-- The congruent triangles: the right one is the left one slid along by the base -->
      <polygon class="triangle" :points="poly(b0, t0, u0)" />
      <polygon class="triangle" :points="poly(b1, t1, u1)" />

      <!-- The whole figure: either parallelogram plus one triangle -->
      <polygon class="whole" :points="poly(b0, b1, u1, t0)" />

      <!-- Outlines last, so both parallelograms stay visible where they overlap -->
      <polygon class="second edge" :points="poly(b0, b1, u1, u0)" />
      <polygon class="first edge" :points="poly(b0, b1, t1, t0)" />
    </svg>

    <label class="slider">
      Slide the top of the pink parallelogram
      <input v-model.number="shift" type="range" min="0" max="5" step="0.05" />
    </label>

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
}

.parallel {
  stroke: var(--text-main);
  stroke-opacity: 0.35;
  stroke-dasharray: 2 5;
}

.first { --c: var(--vec-a); }
.second { --c: var(--vec-b); }

.fill {
  fill: var(--c);
  fill-opacity: 0.16;
}

.edge {
  fill: none;
  stroke: var(--c);
  stroke-width: 2.5;
  stroke-linejoin: round;
}

.triangle {
  fill: url(#euclid-hatch);
  stroke: var(--vec-c);
  stroke-width: 1.5;
}

.hatch {
  stroke: var(--vec-c);
  stroke-width: 2;
  stroke-opacity: 0.8;
}

.whole {
  fill: none;
  stroke: var(--text-main);
  stroke-opacity: 0.8;
  stroke-width: 1.5;
  stroke-dasharray: 6 5;
}

.slider {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75em;
  margin-top: 0.5rem;
  font-size: 0.8rem;
  opacity: 0.85;
}

.slider input {
  flex: 1;
  min-width: 140px;
  accent-color: var(--vec-b);
}

figcaption {
  margin-top: 0.75rem;
  font-size: 0.8rem;
  line-height: 1.5;
  opacity: 0.85;
}
</style>
