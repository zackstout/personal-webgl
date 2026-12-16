<script setup lang="ts">
// A gold circle on dark blue, drawn the familiar ways. The code shown is the code that runs.
// Same size and colors as the shader circle after it: radius 0.3 of the height, centered.
import { onMounted, ref } from "vue";
import CodeTabs from "./CodeTabs.vue";

const tabs = [
  {
    id: "canvas",
    label: "Canvas 2D",
    lang: "javascript",
    code: `
const ctx = canvas.getContext("2d");
ctx.fillStyle = "#141a33";
ctx.fillRect(0, 0, 240, 120);

ctx.fillStyle = "#ffbf33";
ctx.beginPath();
ctx.arc(120, 60, 36, 0, 2 * Math.PI);
ctx.fill();`,
  },
  {
    id: "svg",
    label: "SVG",
    lang: "markup",
    code: `
<svg width="240" height="120">
  <rect width="240" height="120" fill="#141a33" />
  <circle cx="120" cy="60" r="36" fill="#ffbf33" />
</svg>`,
  },
  {
    id: "css",
    label: "CSS",
    lang: "css",
    code: `
.box {
  width: 240px;
  height: 120px;
  display: grid;
  place-items: center;
  background: #141a33;
}

.circle {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background: #ffbf33;
}`,
  },
];

const canvas = ref<HTMLCanvasElement | null>(null);

function drawCanvas(el: HTMLCanvasElement) {
  const ctx = el.getContext("2d")!;
  ctx.fillStyle = "#141a33";
  ctx.fillRect(0, 0, 240, 120);

  ctx.fillStyle = "#ffbf33";
  ctx.beginPath();
  ctx.arc(120, 60, 36, 0, 2 * Math.PI);
  ctx.fill();
}

// The canvas only exists while its tab is open, so draw it whenever it appears
function onCanvas(el: unknown) {
  if (el instanceof HTMLCanvasElement && el !== canvas.value) {
    canvas.value = el;
    drawCanvas(el);
  }
}

onMounted(() => canvas.value && drawCanvas(canvas.value));
</script>

<template>
  <CodeTabs :tabs="tabs">
    <template #canvas>
      <canvas :ref="onCanvas" width="240" height="120" role="img" aria-label="A gold circle drawn with Canvas 2D"></canvas>
    </template>
    <template #svg>
      <svg width="240" height="120" role="img" aria-label="A gold circle drawn with SVG">
        <rect width="240" height="120" fill="#141a33" />
        <circle cx="120" cy="60" r="36" fill="#ffbf33" />
      </svg>
    </template>
    <template #css>
      <div class="box" role="img" aria-label="A gold circle drawn with CSS">
        <div class="circle"></div>
      </div>
    </template>
    <slot />
  </CodeTabs>
</template>

<style scoped>
.box {
  width: 240px;
  height: 120px;
  display: grid;
  place-items: center;
  background: #141a33;
}

.circle {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background: #ffbf33;
}
</style>
