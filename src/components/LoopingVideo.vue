<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import type { ProjectMedia } from "../projects";

const props = defineProps<{ media: ProjectMedia; aspect?: string }>();

const video = ref<HTMLVideoElement | null>(null);
const failed = ref(false);

// Visitors who ask for reduced motion get the poster and a play button instead of autoplay
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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
  <div class="frame" :style="{ aspectRatio: props.aspect ?? '1 / 1' }">
    <div v-if="failed" class="placeholder">
      Missing<br />{{ props.media.src }}
    </div>
    <video
      v-else
      ref="video"
      :src="props.media.src"
      :poster="props.media.poster"
      :aria-label="props.media.alt"
      :controls="reduceMotion"
      muted
      loop
      playsinline
      preload="metadata"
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

video {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
}

.placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 0.5rem;
  font-size: 0.65rem;
  opacity: 0.6;
  word-break: break-all;
  border: 1px dashed color-mix(in srgb, currentColor 40%, transparent);
}
</style>
