<script setup lang="ts">
// A 2D cell and its eight neighbors, next to a Life-like rule written as two rows of switches:
// which neighbor counts bring a dead cell to life (B), and which keep a live one alive (S).
// Click the grid to change the neighborhood; with `editable`, click the switches to change the rule.
import { computed, ref } from "vue";

const props = withDefaults(
  defineProps<{
    birth?: number[];
    survive?: number[];
    editable?: boolean;
  }>(),
  // Conway's Game of Life
  { birth: () => [3], survive: () => [2, 3], editable: false }
);

// Row by row, the center is index 4. Opens on a dead center with three live neighbors: Life brings it to life.
const cells = ref([1, 0, 0, 0, 0, 1, 0, 1, 0]);
const CENTER = 4;

const birth = ref(new Set(props.birth));
const survive = ref(new Set(props.survive));

const alive = computed(() => cells.value[CENTER] === 1);
const count = computed(() => cells.value.reduce((n, c, i) => (i === CENTER ? n : n + c), 0));
const row = computed(() => (alive.value ? survive.value : birth.value));
const next = computed(() => row.value.has(count.value));

const notation = computed(() => {
  const list = (s: Set<number>) => Array.from(s).sort().join("");
  return `B${list(birth.value)}/S${list(survive.value)}`;
});
const isLife = computed(() => notation.value === "B3/S23");
const changed = computed(
  () => notation.value !== `B${props.birth.slice().sort().join("")}/S${props.survive.slice().sort().join("")}`
);

const verdict = computed(() => {
  if (alive.value) return next.value ? "survives" : "dies";
  return next.value ? "is born" : "stays dead";
});

function toggleCell(i: number) {
  cells.value[i] = cells.value[i] ? 0 : 1;
}

function toggleCount(set: Set<number>, n: number) {
  if (!props.editable) return;
  if (set.has(n)) set.delete(n);
  else set.add(n);
}

function resetRule() {
  birth.value = new Set(props.birth);
  survive.value = new Set(props.survive);
}

const counts = [0, 1, 2, 3, 4, 5, 6, 7, 8];
</script>

<template>
  <figure class="diagram">
    <div class="layout">
      <div class="grid" role="group" aria-label="A cell and its eight neighbors. Click to toggle.">
        <button v-for="(c, i) in cells" :key="i" class="cell" :class="{ on: c, center: i === CENTER }"
          :aria-pressed="!!c" :aria-label="i === CENTER ? 'The center cell' : 'A neighbor'" @click="toggleCell(i)"></button>
      </div>

      <div class="rule">
        <table>
          <thead>
            <tr>
              <th></th>
              <th v-for="n in counts" :key="n" class="tabular-nums" :class="{ current: n === count }">{{ n }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="r in ([{ name: 'Born', set: birth, live: false }, { name: 'Survives', set: survive, live: true }] as const)"
              :key="r.name" :class="{ active: r.live === alive }">
              <th>{{ r.name }}</th>
              <td v-for="n in counts" :key="n" :class="{ current: n === count }">
                <component :is="editable ? 'button' : 'span'" class="tile" :class="{ on: r.set.has(n), clickable: editable }"
                  :aria-pressed="editable ? r.set.has(n) : undefined" :aria-label="`${r.name} with ${n}`"
                  @click="toggleCount(r.set, n)"></component>
              </td>
            </tr>
          </tbody>
        </table>

        <p class="readout">
          <b class="font-mono">{{ notation }}</b><span v-if="isLife"> (the Game of Life)</span>
          <button v-if="editable && changed" class="reset" @click="resetRule">reset</button>
        </p>
        <p class="readout" aria-live="polite">
          The center is {{ alive ? "alive" : "dead" }} with
          <b class="tabular-nums">{{ count }}</b> live {{ count === 1 ? "neighbor" : "neighbors" }}, so it
          <b>{{ verdict }}</b>.
        </p>
      </div>
    </div>
    <figcaption v-if="$slots.default"><slot /></figcaption>
  </figure>
</template>

<style scoped>
.layout {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1.5rem;
}

.grid {
  display: grid;
  grid-template-columns: repeat(3, 2.25rem);
  gap: 3px;
}

.cell {
  width: 2.25rem;
  height: 2.25rem;
  border-radius: 0.25rem;
  border: 1px solid color-mix(in srgb, currentColor 35%, transparent);
  cursor: pointer;
}

.cell:hover {
  background: color-mix(in srgb, currentColor 12%, transparent);
}

.cell.on {
  background: currentColor;
}

.cell.center {
  outline: 2px solid var(--p6);
  outline-offset: 2px;
}

.rule {
  flex: 1;
  min-width: 16rem;
}

table {
  border-collapse: collapse;
  font-size: 0.8rem;
}

th,
td {
  padding: 0.2rem 0.3rem;
  text-align: center;
}

tbody th {
  text-align: right;
  font-weight: normal;
  opacity: 0.6;
  padding-right: 0.6rem;
}

tbody tr.active th {
  opacity: 1;
  font-weight: bold;
}

.current {
  background: color-mix(in srgb, var(--p6) 22%, transparent);
}

td .tile {
  display: inline-block;
  vertical-align: middle;
}

.clickable {
  cursor: pointer;
}

.readout {
  margin-top: 0.5rem;
  font-size: 0.85rem;
}

.reset {
  margin-left: 0.75em;
  font-size: 0.8rem;
  text-decoration: underline;
  opacity: 0.7;
}
</style>
