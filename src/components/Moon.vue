<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import ThemeBackground from "./ThemeBackground.vue";
import MoonDisk from "../posts/moon/MoonDisk.vue";

// The lunar phases post, animated: one circle sliding across another
const DAYS = 28;
// Seconds for one full cycle
const CYCLE = 8;

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const progress = ref(0);
const mainContent = ref<HTMLElement | null>(null);

function scrollListen(ev: Event) {
  const mainHeight = mainContent.value?.getBoundingClientRect().height ?? 1;
  progress.value = (ev.target as HTMLElement).scrollTop / mainHeight;
}

// The day of the cycle, 0 to 28. Starts on a crescent so a still frame shows the idea.
const day = ref(reducedMotion ? 10 : 0);
const playing = ref(!reducedMotion);
const construction = ref(true);

const t = computed(() => day.value / DAYS);
const nearestDay = computed(() => Math.round(day.value) % DAYS);

// The stage, in moon radii: the moon sits in the middle, with room for the shadow circle to slide
const R = 100;
const VIEW = { x: -3.2 * R, y: -1.8 * R, w: 6.4 * R, h: 3.6 * R };

let frame = 0;
let last = 0;

function tick(now: number) {
  if (playing.value && last) day.value = (day.value + ((now - last) / 1000) * (DAYS / CYCLE)) % DAYS;
  last = now;
  frame = requestAnimationFrame(tick);
}

onMounted(() => (frame = requestAnimationFrame(tick)));
onBeforeUnmount(() => cancelAnimationFrame(frame));

function pickDay(d: number) {
  playing.value = false;
  day.value = d;
}
</script>

<template>
  <div class="w-full h-full relative">
    <ThemeBackground :progress="progress" page="projects" />
    <div
      class="top-padding w-full h-full flex justify-start items-start pb-24 flex-col overflow-scroll absolute inset-0 z-[5] main fade-under-header"
      ref="mainContent" @scroll="scrollListen">
      <div class="text-4xl uppercase font-bold mb-2">Lunar Phases</div>
      <p class="max-w-2xl mb-6 opacity-80">
        Every phase of the moon is one circle cutting another. The second circle always meets the moon at its top and
        bottom, and its center slides out along the tangent function: off to infinity at the half moons, and back in
        from the other side. <a href="#/blog/moon">Read how it works →</a>
      </p>

      <div class="w-full max-w-4xl">
        <div class="flex flex-wrap items-center gap-x-4 gap-y-2 mb-4 text-sm">
          <button class="btn" @click="playing = !playing">{{ playing ? "Pause" : "Play" }}</button>
          <label class="flex items-center gap-2 grow">
            Day
            <input v-model.number="day" class="grow" type="range" min="0" :max="DAYS" step="0.01" aria-label="Day of the cycle"
              @input="playing = false" />
            <span class="tabular-nums w-24">{{ day.toFixed(1) }} of {{ DAYS }}</span>
          </label>
          <label class="flex items-center gap-2">
            <input v-model="construction" type="checkbox" />
            Show the sliding circle
          </label>
        </div>

        <figure class="stage">
          <svg :viewBox="`${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}`" xmlns="http://www.w3.org/2000/svg" role="img"
            :aria-label="`The moon on day ${day.toFixed(1)} of ${DAYS}`">
            <rect :x="VIEW.x" :y="VIEW.y" :width="VIEW.w" :height="VIEW.h" fill="#0b0b10" />
            <MoonDisk :t="t" :r="R" :construction="construction" />
          </svg>
        </figure>

        <div class="days" role="group" aria-label="Pick a day">
          <button v-for="d in DAYS" :key="d" type="button" class="day" :class="{ active: d - 1 === nearestDay }"
            :aria-label="`Day ${d - 1}`" :aria-pressed="d - 1 === nearestDay" @click="pickDay(d - 1)">
            <svg viewBox="-12 -12 24 24">
              <MoonDisk :t="(d - 1) / DAYS" :r="10" />
            </svg>
          </button>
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

a {
  @apply underline;
  color: var(--link-color);
}

.btn {
  @apply rounded px-3 py-1 text-sm;
  border: 1px solid color-mix(in srgb, currentColor 30%, transparent);
  background: color-mix(in srgb, currentColor 4%, transparent);
}

.btn:hover {
  background: color-mix(in srgb, currentColor 12%, transparent);
}

.stage {
  border-radius: 0.375rem;
  overflow: hidden;
  border: 1px solid color-mix(in srgb, currentColor 20%, transparent);
}

.stage svg {
  display: block;
  width: 100%;
  height: auto;
}

.days {
  display: grid;
  grid-template-columns: repeat(14, 1fr);
  gap: 0.35rem;
  margin-top: 1rem;
}

.day {
  padding: 0.2rem;
  border-radius: 0.375rem;
  background: #0b0b10;
  border: 1px solid transparent;
}

.day.active {
  border-color: #fbbf24;
}

.day svg {
  display: block;
  width: 100%;
  height: auto;
}

@media (max-width: 500px) {
  .main {
    @apply px-8;
  }

  .days {
    grid-template-columns: repeat(7, 1fr);
  }
}
</style>
