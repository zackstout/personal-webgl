<script setup lang="ts">
// A color as a fragment shader sees it: four numbers from 0 to 1, for red, green, blue and alpha (opacity)
import { computed, reactive } from "vue";

const c = reactive({ r: 1, g: 0.75, b: 0.2, a: 1 });
const channels = [
  { key: "r", name: "Red" },
  { key: "g", name: "Green" },
  { key: "b", name: "Blue" },
  { key: "a", name: "Alpha" },
] as const;

const to255 = (v: number) => Math.round(v * 255);
const css = computed(() => `rgba(${to255(c.r)}, ${to255(c.g)}, ${to255(c.b)}, ${c.a})`);
const glsl = computed(() => `gl_FragColor = vec4(${[c.r, c.g, c.b, c.a].map((v) => v.toFixed(2)).join(", ")});`);

// The color picker speaks hex, 0 to 255 per channel
const hex = computed(() => "#" + [c.r, c.g, c.b].map((v) => to255(v).toString(16).padStart(2, "0")).join(""));
function fromHex(value: string) {
  const n = parseInt(value.slice(1), 16);
  c.r = ((n >> 16) & 255) / 255;
  c.g = ((n >> 8) & 255) / 255;
  c.b = (n & 255) / 255;
}
</script>

<template>
  <figure class="diagram">
    <div class="layout">
      <div class="sliders">
        <label v-for="ch in channels" :key="ch.key" class="channel">
          <span class="name">{{ ch.name }}</span>
          <input v-model.number="c[ch.key]" type="range" min="0" max="1" step="0.01" :class="ch.key" />
          <span class="value tabular-nums">{{ c[ch.key].toFixed(2) }}</span>
        </label>
        <label class="channel">
          <span class="name">Pick</span>
          <input type="color" :value="hex" @input="fromHex(($event.target as HTMLInputElement).value)" />
        </label>
      </div>
      <!-- Over a checkerboard, so lowering alpha visibly lets the background through -->
      <div class="swatch" role="img" :aria-label="`The color ${glsl}`">
        <div class="fill" :style="{ background: css }"></div>
      </div>
    </div>
    <code class="line">{{ glsl }}</code>
    <figcaption v-if="$slots.default"><slot /></figcaption>
  </figure>
</template>

<style scoped>
.layout {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1.25rem;
}

.sliders {
  flex: 1;
  min-width: 14rem;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.channel {
  display: grid;
  grid-template-columns: 3.5rem 1fr 2.5rem;
  align-items: center;
  gap: 0.6rem;
  font-size: 0.8rem;
}

.name {
  opacity: 0.75;
}

.value {
  text-align: right;
}

input[type="range"].r {
  accent-color: #ef4444;
}

input[type="range"].g {
  accent-color: #22c55e;
}

input[type="range"].b {
  accent-color: #3b82f6;
}

input[type="range"].a {
  accent-color: #a3a3a3;
}

input[type="color"] {
  width: 2.5rem;
  height: 1.6rem;
  background: none;
  cursor: pointer;
}

.swatch {
  width: 7rem;
  height: 7rem;
  border-radius: 0.375rem;
  overflow: hidden;
  background: repeating-conic-gradient(#888 0 25%, #ccc 0 50%) 0 0 / 1rem 1rem;
}

.fill {
  width: 100%;
  height: 100%;
}

.line {
  display: block;
  margin-top: 0.75rem;
  font-size: 0.85rem;
}
</style>
