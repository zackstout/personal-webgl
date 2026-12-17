<script setup lang="ts">
import { StyleValue, computed, onBeforeUnmount, onMounted, ref } from "vue";
import * as THREE from "three";
// Must update vite.config to use glsl imports
import vertexShader from "./shaders/journey/vertex.glsl";
import fragmentShader from "./shaders/journey/fragment.glsl";
import { clearThree, createRenderer } from "../utils";
import { animatedSeed } from "../journeySeed";
import { FIREWORK_CENTER, fireworkState } from "../firework";

const props = defineProps<{
  progress: number;
}>();

const bg = ref<HTMLDivElement | null>(null);

const color = new THREE.Color("rgb(10, 10, 10)");

// Built once on mount; a resize only updates sizes
let scene: THREE.Scene | null = null;
let camera: THREE.PerspectiveCamera;
let renderer: THREE.WebGLRenderer | null = null;
let plane: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
let caf: number | null = null;

// Without WebGL, the background is a flat color instead of the shader
const webglFailed = ref(false);

const isMobile = () => window.innerWidth < 500;
const aspectRatio = () => window.innerWidth / window.innerHeight;

const uniforms = {
  uTime: new THREE.Uniform(0),
  uAspect: new THREE.Uniform(aspectRatio()),
  uProgress: new THREE.Uniform(props.progress),
  uIsMobile: new THREE.Uniform(isMobile() ? 1 : 0),
  uSeed: new THREE.Uniform(animatedSeed.value),
  uEnd: new THREE.Uniform(0),
  uBurst: new THREE.Uniform(0),
  uBurstSeed: new THREE.Uniform(0),
  uGlow: new THREE.Uniform(0),
  uFireworkCenter: new THREE.Uniform(new THREE.Vector2(FIREWORK_CENTER.x, FIREWORK_CENTER.y)),
};

function createGeometry() {
  // The fragment shader assumes these same plane sizes (planeSize in journey/fragment.glsl)
  const size = isMobile() ? 1.8 : 2.4;
  return new THREE.PlaneGeometry(size * aspectRatio(), size, 1, 1);
}

function tick() {
  uniforms.uProgress.value = props.progress;
  uniforms.uSeed.value = animatedSeed.value;
  uniforms.uEnd.value = fireworkState.end;
  uniforms.uBurst.value = fireworkState.burst;
  uniforms.uBurstSeed.value = fireworkState.seed;
  uniforms.uGlow.value = Math.max(fireworkState.pulse, fireworkState.hover);

  renderer!.render(scene!, camera);
  caf = window.requestAnimationFrame(tick);
}

function onResize() {
  if (!renderer) return;
  uniforms.uAspect.value = aspectRatio();
  uniforms.uIsMobile.value = isMobile() ? 1 : 0;

  plane.geometry.dispose();
  plane.geometry = createGeometry();

  camera.aspect = aspectRatio();
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}

onMounted(() => {
  if (!bg.value) return;

  const canvas = document.createElement("canvas");
  renderer = createRenderer({ canvas });
  if (!renderer) {
    webglFailed.value = true;
    return;
  }
  bg.value.appendChild(canvas);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  scene = new THREE.Scene();
  scene.background = color;

  const material = new THREE.ShaderMaterial({ vertexShader, fragmentShader, uniforms });
  plane = new THREE.Mesh(createGeometry(), material);
  plane.rotation.x = -Math.PI / 2;
  scene.add(plane);

  camera = new THREE.PerspectiveCamera(75, aspectRatio(), 0.1, 100);
  camera.position.set(0, 1, 0);
  camera.lookAt(0, 0, 0);
  scene.add(camera);

  tick();
  window.addEventListener("resize", onResize);
});

onBeforeUnmount(() => {
  window.removeEventListener("resize", onResize);
  if (caf != null) window.cancelAnimationFrame(caf);
  if (scene) clearThree(scene);
  renderer?.dispose();
});

const bgStyle = computed<StyleValue>(() => ({
  position: "absolute",
  right: 0,
  top: 0,
  width: "100%",
  height: "100%",
  zIndex: 1,
  // Omg the magic line for mobile
  overflowX: "hidden",
  // The scene's own background color
  background: webglFailed.value ? `#${color.getHexString()}` : undefined,
}));
</script>
<template>
  <div ref="bg" :style="bgStyle">
    <slot></slot>
  </div>
</template>
