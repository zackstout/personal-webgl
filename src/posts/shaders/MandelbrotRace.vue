<script setup lang="ts">
// The same Mandelbrot view drawn twice, by the shader and by Canvas 2D on the CPU, timed on the reader's machine
import { nextTick, ref } from "vue";
import CodeBlock from "../../components/blog/CodeBlock.vue";
import ShaderCanvas from "./ShaderCanvas.vue";
import { cpuCode, drawMandelbrotCPU, mandelbrotShader, raceView } from "./mandelbrot";

const RATIO = 1.5;
const shader = ref<InstanceType<typeof ShaderCanvas> | null>(null);
const cpuCanvas = ref<HTMLCanvasElement | null>(null);

const running = ref(false);
const result = ref<{ gpu: number; cpu: number; pixels: number } | null>(null);

const ms = (t: number) => (t < 10 ? t.toFixed(1) : Math.round(t).toLocaleString());

async function race() {
  if (!shader.value || !cpuCanvas.value || running.value) return;
  running.value = true;
  result.value = null;

  // The shader's first draw can include one-time setup, so warm it up, then time the best of three
  shader.value.timedDraw();
  const gpu = Math.min(shader.value.timedDraw(), shader.value.timedDraw(), shader.value.timedDraw());

  const [w, h] = shader.value.size();
  cpuCanvas.value.width = w;
  cpuCanvas.value.height = h;

  // Let "Drawing…" show before the CPU version blocks the page
  await nextTick();
  await new Promise((r) => setTimeout(r, 50));
  const cpu = drawMandelbrotCPU(cpuCanvas.value, raceView);

  result.value = { gpu, cpu, pixels: w * h };
  running.value = false;
}
</script>

<template>
  <figure class="diagram">
    <div class="pair">
      <div>
        <p class="label">Fragment shader</p>
        <ShaderCanvas ref="shader" :fragment="mandelbrotShader(raceView)" :ratio="RATIO" />
      </div>
      <div>
        <p class="label">Canvas 2D</p>
        <canvas ref="cpuCanvas" class="cpu" :style="{ aspectRatio: String(RATIO) }" role="img"
          aria-label="The same view, drawn by Canvas 2D once you start the race"></canvas>
      </div>
    </div>

    <div class="controls">
      <button type="button" class="tab active" :disabled="running" @click="race">
        {{ running ? "Drawing…" : result ? "Race again" : "Start the race" }}
      </button>
      <p v-if="result" class="readout tabular-nums" aria-live="polite">
        Shader: <b>{{ ms(result.gpu) }} ms</b> · Canvas 2D: <b>{{ ms(result.cpu) }} ms</b>
        <span v-if="result.gpu > 0"> · about <b>{{ Math.round(result.cpu / result.gpu).toLocaleString() }}×</b> faster</span>
        <span class="note">{{ result.pixels.toLocaleString() }} pixels, up to {{ raceView.maxIter.toLocaleString() }} steps each</span>
      </p>
    </div>

    <CodeBlock :code="cpuCode" lang="javascript" />
    <figcaption v-if="$slots.default"><slot /></figcaption>
  </figure>
</template>

<style scoped>
.pair {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;
}

.label {
  font-size: 0.8rem;
  font-weight: bold;
  margin-bottom: 0.35rem;
}

.cpu {
  display: block;
  width: 100%;
  border-radius: 0.25rem;
  background: color-mix(in srgb, currentColor 8%, transparent);
}

.controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
  margin: 0.75rem 0;
}

.readout {
  font-size: 0.85rem;
}

.note {
  display: block;
  font-size: 0.75rem;
  opacity: 0.65;
}

@media (max-width: 500px) {
  .pair {
    grid-template-columns: 1fr;
  }
}
</style>
