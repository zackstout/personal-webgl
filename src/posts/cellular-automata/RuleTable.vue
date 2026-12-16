<script setup lang="ts">
// An elementary rule as eight on/off switches, one per neighborhood, and what it grows from one live cell.
// With `interactive`, clicking a switch flips that output, and the rule number and picture follow.
import { computed, ref } from "vue";
import { bitsOf, ruleOutput, runFromOneCell, wolframOrder } from "./elementary";

const props = withDefaults(
  defineProps<{
    rule: number;
    // Rows to grow below the table; 0 shows the table alone
    rows?: number;
    interactive?: boolean;
    // Show the picture alone, with only the rule number above it (for side-by-side galleries)
    compact?: boolean;
  }>(),
  { rows: 48, interactive: false, compact: false }
);

const rule = ref(props.rule);
const binary = computed(() => rule.value.toString(2).padStart(8, "0"));

function flip(p: number) {
  if (props.interactive) rule.value ^= 1 << p;
}

// One SVG path per neighborhood, so each live cell is colored by the case that made it
const run = computed(() => runFromOneCell(rule.value, props.rows));
const paths = computed(() => {
  const d = Array.from({ length: 9 }, () => "");
  for (const { x, y, p } of run.value.live) d[p + 1] += `M${x} ${y}h1v1h-1z`;
  return d;
});
</script>

<template>
  <figure class="diagram" :class="{ compact }">
    <p v-if="compact" class="label tabular-nums">Rule {{ rule }}</p>

    <template v-else>
      <div class="cases" role="group" :aria-label="`Rule ${rule}: what each neighborhood makes`">
        <component :is="interactive ? 'button' : 'div'" v-for="p in wolframOrder" :key="p" class="case"
          :class="{ clickable: interactive }" :aria-pressed="interactive ? !!ruleOutput(rule, p) : undefined"
          :aria-label="`${bitsOf(p).join('')} makes ${ruleOutput(rule, p) ? 'a live' : 'a dead'} cell`"
          @click="flip(p)">
          <span class="flex gap-px">
            <span v-for="(b, i) in bitsOf(p)" :key="i" class="tile" :class="{ on: b }"></span>
          </span>
          <span class="arrow">↓</span>
          <span class="tile" :class="{ on: ruleOutput(rule, p) }"
            :style="ruleOutput(rule, p) ? { background: `var(--p${p})` } : {}"></span>
          <span class="bit tabular-nums">{{ ruleOutput(rule, p) }}</span>
        </component>
      </div>

      <p class="readout tabular-nums">
        <span class="font-mono">{{ binary }}</span> in binary = <b>Rule {{ rule }}</b>
        <button v-if="interactive && rule !== props.rule" class="reset" @click="rule = props.rule">
          back to {{ props.rule }}
        </button>
      </p>
    </template>

    <svg v-if="rows > 0" class="run" :style="{ maxWidth: `${run.width * 6}px` }" :viewBox="`0 0 ${run.width} ${rows}`" shape-rendering="crispEdges" role="img"
      :aria-label="`Rule ${rule} grown for ${rows} rows from one live cell`">
      <path :d="paths[0]" fill="currentColor" />
      <path v-for="p in 8" :key="p" :d="paths[p]" :fill="`var(--p${p - 1})`" />
    </svg>

    <figcaption v-if="$slots.default"><slot /></figcaption>
  </figure>
</template>

<style scoped>
.cases {
  display: grid;
  grid-template-columns: repeat(8, minmax(0, 1fr));
  gap: 0.25rem;
}

/* Phones: eight columns leave each case too narrow for its tiles, so wrap to two rows of four */
@media (max-width: 560px) {
  .cases {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    row-gap: 0.4rem;
  }
}

.case {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
  padding: 0.5rem 0;
  border-radius: 0.25rem;
  border: 1px solid var(--diagram-border);
}

.case.clickable {
  cursor: pointer;
}

.case.clickable:hover {
  background: color-mix(in srgb, currentColor 10%, transparent);
}

.arrow {
  font-size: 0.7rem;
  line-height: 1;
  opacity: 0.5;
}

.bit {
  font-size: 0.7rem;
  opacity: 0.6;
}

.readout {
  margin-top: 0.6rem;
  font-size: 0.85rem;
}

.reset {
  margin-left: 0.75em;
  font-size: 0.8rem;
  text-decoration: underline;
  opacity: 0.7;
}

.run {
  display: block;
  width: 100%;
  margin: 0.75rem auto 0;
}

.compact .run {
  margin-top: 0.4rem;
}

.label {
  font-size: 0.85rem;
  font-weight: bold;
}
</style>
