<script setup lang="ts">
import { eventBus } from "../eventbus";
import { onMounted, ref } from "vue";
// @ts-ignore
import ThemeBackground from "./ThemeBackground.vue";
import LoopingVideo from "./LoopingVideo.vue";
import { contextLabel, projectGroups as groups } from "../projects";

const progress = ref(0);
const mainContent = ref(null);

function scrollListen(ev: Event) {
  // @ts-ignore
  const mainHeight = mainContent.value?.getBoundingClientRect().height;
  progress.value = (ev.target as any)?.scrollTop / mainHeight;
}

const isExternal = (href: string) => !href.startsWith("#");
</script>

<template>
  <div class="w-full h-full relative">
    <ThemeBackground :progress="progress" />
    <div
      class="top-padding w-full h-full flex justify-start items-start pb-24 flex-col space-y-2 overflow-scroll absolute inset-0 z-[5] main fade-under-header"
      ref="mainContent" @scroll="scrollListen">
      <div class="text-4xl uppercase font-bold mb-6">Projects</div>

      <p class="max-w-3xl mb-8">
        Things I've made, following the sections of the story on the
        <a href="#start">home page</a>. You can find more experiments on my
        <a href="https://github.com/zackstout" target="_blank" rel="noopener">GitHub</a>.
      </p>

      <section v-for="(group, i) in groups" :key="group.title" class="w-full max-w-3xl mb-12">
        <hr class="divider" :class="{ 'mt-8': i > 0 }" />
        <div class="text-lg uppercase font-bold mt-10 mb-4">{{ group.title }}</div>

        <div class="flex flex-col space-y-5">
          <article
            v-for="project in group.projects"
            :id="project.id"
            :key="project.id"
            class="card"
          >
            <div v-if="contextLabel(project)" class="text-xs uppercase tracking-wider opacity-60">
              {{ contextLabel(project) }}
            </div>
            <div class="text-base font-bold">{{ project.title }}</div>

            <p>{{ project.summary }}</p>

            <div
              v-if="project.media?.length"
              class="media-grid"
              :class="{ wide: (project.mediaAspect ?? '1 / 1') !== '1 / 1' }"
            >
              <LoopingVideo
                v-for="m in project.media"
                :key="m.src"
                :media="m"
                :aspect="project.mediaAspect"
              />
            </div>

            <div v-if="project.tech.length" class="flex flex-wrap gap-2">
              <span v-for="t in project.tech" :key="t" class="tag">{{ t }}</span>
            </div>

            <div v-if="project.links.length" class="flex flex-wrap gap-x-5 gap-y-1">
              <a
                v-for="link in project.links"
                :key="link.href"
                :href="link.href"
                :target="isExternal(link.href) ? '_blank' : undefined"
                :rel="isExternal(link.href) ? 'noopener' : undefined"
              >{{ link.label }} →</a>
            </div>
          </article>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped lang="postcss">
a {
  @apply underline;
  color: var(--link-color);
}

.card {
  @apply flex flex-col space-y-3 rounded-lg p-5;
  border: 1px solid color-mix(in srgb, currentColor 25%, transparent);
  background: color-mix(in srgb, currentColor 4%, transparent);
}

.media-grid {
  @apply grid grid-cols-3 gap-3;
}

.media-grid.wide {
  @apply grid-cols-2;
}

@media (max-width: 500px) {
  .media-grid {
    @apply grid-cols-2;
  }

  .media-grid.wide {
    @apply grid-cols-1;
  }
}

.divider {
  @apply w-full border-0;
  border-top: 1px solid color-mix(in srgb, currentColor 25%, transparent);
}

.tag {
  @apply rounded px-2 py-0.5 text-xs;
  border: 1px solid color-mix(in srgb, currentColor 30%, transparent);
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
