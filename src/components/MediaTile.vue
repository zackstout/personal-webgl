<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import { isVideo, type ProjectMedia } from "../projects";

const props = defineProps<{ media: ProjectMedia; aspect?: string }>();

const video = ref<HTMLVideoElement | null>(null);
const failed = ref(false);

const dev = import.meta.env.DEV;

// Visitors who ask for reduced motion get the poster and a play button instead of autoplay
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// A fit resizes the shot inside the tile. A video showing its controls (reduced motion) is left unfitted, so none get cropped.
const fit = props.media.fit && !(reduceMotion && isVideo(props.media)) ? props.media.fit : undefined;
const fitStyle = fit && {
  transform: `translate(${fit.shift?.[0] ?? 0}%, ${fit.shift?.[1] ?? 0}%) scale(${fit.scale})`,
};

// Only play while on screen, so several loops don't run behind the shader at once
let observer: IntersectionObserver | null = null;

onMounted(() => {
  if (reduceMotion || !video.value) return;
  observer = new IntersectionObserver(
    ([entry]) => {
      const el = video.value;
      if (!el) return;
      if (entry.isIntersecting) el.play().catch(() => {});
      else el.pause();
    },
    { threshold: 0.25 }
  );
  observer.observe(video.value);
});

onBeforeUnmount(() => observer?.disconnect());
</script>

<template>
  <!-- In production a file that fails to load drops out instead of showing a broken frame -->
  <div
    v-if="dev || !failed"
    class="frame"
    :style="{ aspectRatio: props.aspect ?? '1 / 1', background: fit?.fill }"
  >
    <!-- Dev only: the slot's shot description, so the page doubles as a shot list -->
    <div v-if="props.media.pending || failed" class="placeholder">
      <div class="font-bold uppercase tracking-wider">
        {{ isVideo(props.media) ? "Video" : "Screenshot" }}{{ failed && !props.media.pending ? " missing" : "" }}
      </div>
      <div>{{ props.media.alt }}</div>
      <div class="path">{{ props.media.src }}</div>
    </div>
    <video
      v-else-if="isVideo(props.media)"
      ref="video"
      :src="props.media.src"
      :poster="props.media.poster"
      :aria-label="props.media.alt"
      :controls="reduceMotion"
      :style="fitStyle"
      muted
      loop
      playsinline
      preload="metadata"
      @error="failed = true"
    />
    <img
      v-else
      :src="props.media.src"
      :alt="props.media.alt"
      loading="lazy"
      decoding="async"
      :style="fitStyle"
      @error="failed = true"
    />
  </div>
</template>

<style scoped>
.frame {
  overflow: hidden;
  border-radius: 0.375rem;
  border: 1px solid color-mix(in srgb, currentColor 20%, transparent);
}

video,
img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
}

.placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
  text-align: center;
  padding: 0.75rem;
  font-size: 0.7rem;
  line-height: 1.3;
  opacity: 0.65;
  border: 1px dashed color-mix(in srgb, currentColor 40%, transparent);
  border-radius: 0.375rem;
}

.placeholder .path {
  opacity: 0.7;
  word-break: break-all;
}
</style>
