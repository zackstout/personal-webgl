<script setup lang="ts">
import { StyleValue, computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import * as THREE from "three";
import { clearThree, createRenderer } from "../utils";
import { ThemedPage, accentFor, currentTheme } from "../themes";

const props = defineProps<{
  progress: number;
  // Picks this page's accent colors
  page: ThemedPage;
}>();

const bg = ref<HTMLDivElement | null>(null);

let scene: THREE.Scene;
let camera: THREE.PerspectiveCamera;
let renderer: THREE.WebGLRenderer;
let plane: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
let caf: number | null = null;

const clock = new THREE.Clock();

// Without WebGL, the background is a flat color instead of the shader
const webglFailed = ref(false);
const fallbackColor = computed(() => {
  // Most themes set their background color as uBg. The shaders write it out unconverted, so use the raw values.
  const bg = currentTheme.value.uniforms?.uBg?.value;
  if (bg instanceof THREE.Color) {
    return `rgb(${Math.round(bg.r * 255)}, ${Math.round(bg.g * 255)}, ${Math.round(bg.b * 255)})`;
  }
  return currentTheme.value.mode === "light" ? "rgb(235, 235, 233)" : "rgb(10, 10, 10)";
});

const isMobile = () => window.innerWidth < 500;
// Animated themes hold still for visitors who ask for less motion (they still move with scroll)
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const isAnimated = () => !!currentTheme.value.animated && !reducedMotion.matches;
const aspectRatio = () => window.innerWidth / window.innerHeight;

// Shared between materials, so swapping themes keeps the current values
const uniforms = {
  uTime: new THREE.Uniform(0),
  uAspect: new THREE.Uniform(aspectRatio()),
  uProgress: new THREE.Uniform(props.progress),
  uIsMobile: new THREE.Uniform(isMobile() ? 1 : 0),
  uAccent: new THREE.Uniform(accentFor(props.page, currentTheme.value.mode).center),
  uAccentEdge: new THREE.Uniform(accentFor(props.page, currentTheme.value.mode).edge),
};

function createGeometry() {
  // Plane height. The camera sees about 1.53 units at 75°, so 1.5 just fills a phone screen.
  const size = isMobile() ? 1.5 : 1.6;
  return new THREE.PlaneGeometry(size * aspectRatio(), size, 80, 80);
}

function createMaterial() {
  const material = new THREE.ShaderMaterial({
    vertexShader: currentTheme.value.vertexShader,
    fragmentShader: currentTheme.value.fragmentShader,
    uniforms: { ...uniforms, ...currentTheme.value.uniforms },
    transparent: true,
  });
  // This seems to look better in most cases:
  material.blending = THREE.AdditiveBlending;
  return material;
}

function render() {
  uniforms.uProgress.value = props.progress;
  // Time only advances while animating, so a still theme doesn't jump when you scroll
  if (isAnimated()) uniforms.uTime.value = clock.getElapsedTime();
  renderer.render(scene, camera);
}

function startLoop() {
  stopLoop();
  if (!isAnimated()) {
    render();
    return;
  }
  const tick = () => {
    render();
    caf = window.requestAnimationFrame(tick);
  };
  tick();
}

function stopLoop() {
  if (caf != null) {
    window.cancelAnimationFrame(caf);
    caf = null;
  }
}

function onResize() {
  uniforms.uAspect.value = aspectRatio();
  uniforms.uIsMobile.value = isMobile() ? 1 : 0;

  plane.geometry.dispose();
  plane.geometry = createGeometry();

  camera.aspect = aspectRatio();
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  render();
}

onMounted(() => {
  if (!bg.value) return;

  const canvas = document.createElement("canvas");
  const webgl = createRenderer({ canvas });
  if (!webgl) {
    webglFailed.value = true;
    return;
  }
  renderer = webgl;
  bg.value.appendChild(canvas);

  scene = new THREE.Scene();
  scene.background = new THREE.Color("rgb(10, 10, 10)");

  plane = new THREE.Mesh(createGeometry(), createMaterial());
  plane.rotation.x = -Math.PI / 2;
  scene.add(plane);

  camera = new THREE.PerspectiveCamera(75, aspectRatio(), 0.1, 100);
  camera.position.set(0, 1, 0);
  camera.lookAt(0, 0, 0);
  scene.add(camera);

  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  startLoop();
  window.addEventListener("resize", onResize);
  reducedMotion.addEventListener("change", startLoop);
});

watch(
  () => props.progress,
  () => {
    if (renderer && !isAnimated()) render();
  }
);

watch(currentTheme, () => {
  // Light and dark themes can use different accent colors
  const accent = accentFor(props.page, currentTheme.value.mode);
  uniforms.uAccent.value = accent.center;
  uniforms.uAccentEdge.value = accent.edge;
  if (!plane) return;
  plane.material.dispose();
  plane.material = createMaterial();
  startLoop();
});

onBeforeUnmount(() => {
  window.removeEventListener("resize", onResize);
  reducedMotion.removeEventListener("change", startLoop);
  stopLoop();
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
  background: webglFailed.value ? fallbackColor.value : undefined,
}));
</script>
<template>
  <div ref="bg" :style="bgStyle">
    <slot></slot>
  </div>
</template>
