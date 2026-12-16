<script setup lang="ts">
import { computed } from "vue";
import { moonShadow } from "./moonPhases";

// One moon, drawn with attributes rather than CSS classes, so the SVG still looks right when
// serialized to an image (the video capture does that).
const props = withDefaults(
  defineProps<{
    // 0 to 1 over one cycle
    t: number;
    r: number;
    x?: number;
    y?: number;
    // Also draw the whole shadow circle and its center
    construction?: boolean;
    lit?: string;
    dark?: string;
    accent?: string;
  }>(),
  { x: 0, y: 0, construction: false, lit: "#f4f1e8", dark: "#24242c", accent: "#fbbf24" },
);

// Each moon needs its own clip path id
const clipId = `moon-clip-${Math.random().toString(36).slice(2)}`;

const shadow = computed(() => moonShadow(props.t, props.r));
</script>

<template>
  <g>
    <defs>
      <clipPath :id="clipId">
        <circle :cx="x" :cy="y" :r="r" />
      </clipPath>
    </defs>

    <circle :cx="x" :cy="y" :r="r" :fill="dark" />
    <g :clip-path="`url(#${clipId})`">
      <circle v-if="shadow.invert" :cx="x" :cy="y" :r="r" :fill="lit" />
      <circle :cx="x + shadow.offset" :cy="y" :r="shadow.radius" :fill="shadow.invert ? dark : lit" />
    </g>
    <circle :cx="x" :cy="y" :r="r" fill="none" :stroke="lit" :stroke-width="r * 0.03" stroke-opacity="0.6" />

    <!-- The second circle, whole: it always meets the moon at the top and bottom -->
    <g v-if="construction">
      <circle :cx="x + shadow.offset" :cy="y" :r="shadow.radius" fill="none" :stroke="accent" :stroke-width="r * 0.025" />
      <line :x1="x" :y1="y" :x2="x + shadow.offset" :y2="y" :stroke="accent" :stroke-width="r * 0.02" stroke-dasharray="6 6" stroke-opacity="0.7" />
      <circle :cx="x + shadow.offset" :cy="y" :r="r * 0.05" :fill="accent" />
      <circle :cx="x" :cy="y - r" :r="r * 0.04" :fill="accent" />
      <circle :cx="x" :cy="y + r" :r="r * 0.04" :fill="accent" />
    </g>
  </g>
</template>
