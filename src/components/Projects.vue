<script setup lang="ts">
import { eventBus } from "../eventbus";
import { onMounted, ref } from "vue";
// @ts-ignore
import ThemeBackground from "./ThemeBackground.vue";

const progress = ref(0);
const mainContent = ref(null);

function scrollListen(ev: Event) {
  // @ts-ignore
  const mainHeight = mainContent.value?.getBoundingClientRect().height;
  progress.value = (ev.target as any)?.scrollTop / mainHeight;
}
</script>

<template>
  <div class="w-full h-full relative">
    <ThemeBackground :progress="progress" />
    <div
      class="top-padding w-full h-full flex justify-start items-start pb-24 flex-col space-y-2 overflow-scroll absolute inset-0 z-[5] main fade-under-header"
      ref="mainContent" @scroll="scrollListen">
      <div class="text-4xl uppercase font-bold mb-6">Projects</div>

      <hr class="w-full" />
      <br />

      <div class="p-2">
      <p>
        I plan to update this page soon. But for now, please see my
        <a href="https://github.com/zackstout">Github</a> to find some of my
        experiments.
      </p>

      <ul>

        <li>
          I have been bewitched by
          <a href="https://github.com/zackstout/three-shaders">WebGL</a> and the world of shaders. It seems to live
          right at the crossroads of math and art. It's what I used to create
          the backgrounds for each page on <a href="https://github.com/zackstout/personal-webgl/blob/master/src/components/shaders/journey/fragment.glsl">this site</a>.
        </li>

        <li>I am proud of my yearly work on <a href="https://www.github.com/zackstout/advent-of-code-2026">Advent of
            Code</a>, an annual competitive coding challenge focused on data structures and algorithms. It has been
          great fun to learn and improve every year.</li>
      </ul>
      </div>


      <br />
      <hr class="w-full" />
      <!-- <p>
      I am passionate about crafting beautiful and engaging animations. I love
      representing and manipulating data.
    </p> -->
    </div>
  </div>
</template>

<style scoped lang="postcss">
a {
  @apply underline;
  color: var(--link-color);
}

li {
  list-style-type: circle;
  @apply pl-2 ml-8 mt-3;
}

.main {
  @apply px-40;
  color: var(--text-main);
  font-size: 0.82rem;
  font-family: 'IBM Plex Mono';

}

@media (max-width: 500px) {
  .main {
    @apply px-8;
  }
}
</style>
