<script setup lang="ts">
// The eight neighborhoods a cell can see in 1D, counted in binary from 000 to 111
import { bitsOf, countingOrder } from "./elementary";
</script>

<template>
  <figure class="diagram">
    <div class="cases" role="list" aria-label="The eight neighborhoods, 000 to 111">
      <div v-for="p in countingOrder" :key="p" class="case" role="listitem" :aria-label="`${bitsOf(p).join('')}, which is ${p}`">
        <span class="flex gap-px">
          <span v-for="(b, i) in bitsOf(p)" :key="i" class="tile" :class="{ on: b }"></span>
        </span>
        <span class="binary tabular-nums">{{ bitsOf(p).join("") }}</span>
        <span class="decimal tabular-nums">{{ p }}</span>
      </div>
    </div>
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
  gap: 0.35rem;
  padding: 0.5rem 0;
  border-radius: 0.25rem;
  border: 1px solid var(--diagram-border);
}

.binary {
  font-size: 0.75rem;
  font-family: ui-monospace, monospace;
}

.decimal {
  font-size: 0.7rem;
  opacity: 0.6;
}
</style>
