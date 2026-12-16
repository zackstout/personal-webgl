<script setup lang="ts">
// A fragment shader running on a canvas: one rectangle covering the canvas, colored by `fragment`.
// Plain WebGL rather than three.js, so the shader is the whole story: it gets uResolution
// (the canvas size in pixels) and uTime (seconds), and gl_FragCoord is the pixel it's coloring.
// Animated shaders only run while on screen, and start paused if the reader prefers reduced motion.
import { onBeforeUnmount, onMounted, ref, watch } from "vue";

const props = withDefaults(
  defineProps<{
    fragment: string;
    animated?: boolean;
    // Width over height
    ratio?: number;
  }>(),
  { animated: false, ratio: 2 }
);

const canvas = ref<HTMLCanvasElement | null>(null);
const error = ref("");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const playing = ref(props.animated && !reducedMotion);

// Every demo gets the best float precision the device has, without having to say so
const PRELUDE = `#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
`;

const VERTEX = `attribute vec2 aPosition;
void main() { gl_Position = vec4(aPosition, 0.0, 1.0); }`;

let gl: WebGLRenderingContext | null = null;
let program: WebGLProgram | null = null;
let uResolution: WebGLUniformLocation | null = null;
let uTime: WebGLUniformLocation | null = null;
let raf: number | null = null;
let onScreen = false;
// Time stops while paused or off screen, so the animation picks up where it left off
let elapsed = 0;
let lastFrame = 0;
let resizeObserver: ResizeObserver | null = null;
let intersectionObserver: IntersectionObserver | null = null;

function compile(type: number, source: string) {
  const shader = gl!.createShader(type)!;
  gl!.shaderSource(shader, source);
  gl!.compileShader(shader);
  if (!gl!.getShaderParameter(shader, gl!.COMPILE_STATUS)) throw new Error(gl!.getShaderInfoLog(shader) ?? "");
  return shader;
}

function build() {
  if (!gl) return;
  try {
    const p = gl.createProgram()!;
    gl.attachShader(p, compile(gl.VERTEX_SHADER, VERTEX));
    gl.attachShader(p, compile(gl.FRAGMENT_SHADER, PRELUDE + props.fragment));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) ?? "");
    if (program) gl.deleteProgram(program);
    program = p;
    gl.useProgram(p);
    uResolution = gl.getUniformLocation(p, "uResolution");
    uTime = gl.getUniformLocation(p, "uTime");
    const aPosition = gl.getAttribLocation(p, "aPosition");
    gl.enableVertexAttribArray(aPosition);
    gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 0, 0);
    error.value = "";
  } catch (e) {
    error.value = (e as Error).message;
  }
}

function draw() {
  if (!gl || !program || !canvas.value) return;
  gl.viewport(0, 0, canvas.value.width, canvas.value.height);
  gl.uniform2f(uResolution, canvas.value.width, canvas.value.height);
  gl.uniform1f(uTime, elapsed);
  gl.drawArrays(gl.TRIANGLES, 0, 6);
}

// Draw once and wait for the GPU to finish, for timing. Reading back a pixel makes the browser wait.
function timedDraw() {
  if (!gl) return NaN;
  const pixel = new Uint8Array(4);
  const start = performance.now();
  draw();
  gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
  return performance.now() - start;
}

function tick(now: number) {
  elapsed += Math.min(now - lastFrame, 100) / 1000;
  lastFrame = now;
  draw();
  raf = requestAnimationFrame(tick);
}

function updateLoop() {
  const run = props.animated && playing.value && onScreen;
  if (run && raf == null) {
    lastFrame = performance.now();
    raf = requestAnimationFrame(tick);
  } else if (!run && raf != null) {
    cancelAnimationFrame(raf);
    raf = null;
  }
}

function resize() {
  if (!canvas.value) return;
  const dpr = Math.min(window.devicePixelRatio, 2);
  const w = Math.round(canvas.value.clientWidth * dpr);
  canvas.value.width = w;
  canvas.value.height = Math.round(w / props.ratio);
  draw();
}

onMounted(() => {
  if (!canvas.value) return;
  gl = canvas.value.getContext("webgl", { preserveDrawingBuffer: true });
  if (!gl) {
    error.value = "This browser can't run WebGL, so the shader can't be shown.";
    return;
  }
  // Two triangles covering the canvas
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
  build();

  resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas.value);
  intersectionObserver = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    updateLoop();
  });
  intersectionObserver.observe(canvas.value);
});

onBeforeUnmount(() => {
  if (raf != null) cancelAnimationFrame(raf);
  resizeObserver?.disconnect();
  intersectionObserver?.disconnect();
  gl?.getExtension("WEBGL_lose_context")?.loseContext();
});

watch(
  () => props.fragment,
  () => {
    build();
    draw();
  }
);
watch(playing, updateLoop);

// The drawing buffer's size in pixels, so a Canvas 2D version can match it
const size = () => [canvas.value?.width ?? 0, canvas.value?.height ?? 0] as const;

defineExpose({ timedDraw, size });
</script>

<template>
  <div class="shader-canvas">
    <canvas ref="canvas" :style="{ aspectRatio: String(ratio) }"></canvas>
    <button v-if="animated && !error" class="play" type="button" @click="playing = !playing">
      {{ playing ? "Pause" : "Play" }}
    </button>
    <pre v-if="error" class="error">{{ error }}</pre>
  </div>
</template>

<style scoped>
.shader-canvas {
  position: relative;
}

canvas {
  display: block;
  width: 100%;
  border-radius: 0.25rem;
  background: #000;
}

.play {
  position: absolute;
  right: 0.5rem;
  bottom: 0.5rem;
  padding: 0.1rem 0.6rem;
  font-size: 0.75rem;
  border-radius: 0.25rem;
  color: #fff;
  background: rgba(0, 0, 0, 0.55);
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.error {
  margin-top: 0.5rem;
  font-size: 0.75rem;
  white-space: pre-wrap;
  color: #f87171;
}
</style>
