<script setup lang="ts">
// The circle pulsing, animated the familiar ways: CSS keyframes, and redrawing a canvas each frame.
// The code shown is the code that runs. Starts paused if the reader prefers reduced motion.
import { onBeforeUnmount, ref } from "vue";
import CodeTabs from "./CodeTabs.vue";

const tabs = [
  {
    id: "css",
    label: "CSS animation",
    lang: "css",
    code: `
.circle {
  animation: pulse 1.57s ease-in-out infinite alternate;
}

@keyframes pulse {
  from { transform: scale(0.78); }
  to   { transform: scale(1.22); }
}`,
  },
  {
    id: "canvas",
    label: "requestAnimationFrame",
    lang: "javascript",
    code: `
const ctx = canvas.getContext("2d");

function frame(time) {
  const seconds = time / 1000;
  const radius = 36 + 8 * Math.sin(seconds * 2);

  ctx.fillStyle = "#141a33";
  ctx.fillRect(0, 0, 240, 120);
  ctx.fillStyle = "#ffbf33";
  ctx.beginPath();
  ctx.arc(120, 60, radius, 0, 2 * Math.PI);
  ctx.fill();

  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);`,
  },
];

const playing = ref(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);

let raf: number | null = null;
let canvas: HTMLCanvasElement | null = null;
// Time stops while paused, so the pulse resumes where it left off
let seconds = 0;
let last = 0;

function draw() {
  if (!canvas) return;
  const ctx = canvas.getContext("2d")!;
  const radius = 36 + 8 * Math.sin(seconds * 2);
  ctx.fillStyle = "#141a33";
  ctx.fillRect(0, 0, 240, 120);
  ctx.fillStyle = "#ffbf33";
  ctx.beginPath();
  ctx.arc(120, 60, radius, 0, 2 * Math.PI);
  ctx.fill();
}

function frame(now: number) {
  seconds += Math.min(now - last, 100) / 1000;
  last = now;
  draw();
  raf = requestAnimationFrame(frame);
}

function stop() {
  if (raf != null) cancelAnimationFrame(raf);
  raf = null;
}

function start() {
  stop();
  if (!canvas || !playing.value) return;
  last = performance.now();
  raf = requestAnimationFrame(frame);
}

// The canvas only exists while its tab is open
function onCanvas(el: unknown) {
  const next = el instanceof HTMLCanvasElement ? el : null;
  if (next === canvas) return;
  canvas = next;
  draw();
  start();
}

function toggle() {
  playing.value = !playing.value;
  start();
}

onBeforeUnmount(stop);
</script>

<template>
  <CodeTabs :tabs="tabs">
    <template #css>
      <div class="stage">
        <div class="box" role="img" aria-label="A gold circle pulsing, animated with CSS">
          <div class="circle" :class="{ paused: !playing }"></div>
        </div>
        <button class="play" type="button" @click="toggle">{{ playing ? "Pause" : "Play" }}</button>
      </div>
    </template>
    <template #canvas>
      <div class="stage">
        <canvas :ref="onCanvas" width="240" height="120" role="img"
          aria-label="A gold circle pulsing, redrawn each frame on a canvas"></canvas>
        <button class="play" type="button" @click="toggle">{{ playing ? "Pause" : "Play" }}</button>
      </div>
    </template>
    <slot />
  </CodeTabs>
</template>

<style scoped>
.stage {
  position: relative;
}

.box {
  width: 240px;
  height: 120px;
  display: grid;
  place-items: center;
  background: #141a33;
}

/* The same pulse as the canvas: 36 ± 8 pixels, a full cycle every π seconds */
.circle {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background: #ffbf33;
  animation: pulse 1.57s ease-in-out infinite alternate;
}

.circle.paused {
  animation-play-state: paused;
}

@keyframes pulse {
  from {
    transform: scale(0.78);
  }
  to {
    transform: scale(1.22);
  }
}

.play {
  position: absolute;
  right: 0.35rem;
  bottom: 0.35rem;
  padding: 0.05rem 0.5rem;
  font-size: 0.7rem;
  border-radius: 0.25rem;
  color: #fff;
  background: rgba(0, 0, 0, 0.55);
  border: 1px solid rgba(255, 255, 255, 0.3);
}
</style>
