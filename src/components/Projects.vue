<script setup lang="ts">
import { eventBus } from "../eventbus";
import { onMounted, ref } from "vue";
// @ts-ignore
import ThemeBackground from "./ThemeBackground.vue";
import MediaTile from "./MediaTile.vue";
import { contextLabel, projectGroups as groups, type Project } from "../projects";

const progress = ref(0);
const mainContent = ref(null);

function scrollListen(ev: Event) {
  // @ts-ignore
  const mainHeight = mainContent.value?.getBoundingClientRect().height;
  progress.value = (ev.target as any)?.scrollTop / mainHeight;
}

const isExternal = (href: string) => !href.startsWith("#");

const isSquare = (project: Project) => (project.mediaAspect ?? "1 / 1") === "1 / 1";

// One item spans the card; more fill up to three square columns, or two wide ones
const mediaColumns = (project: Project) =>
  Math.min(project.media?.length ?? 1, isSquare(project) ? 3 : 2);
</script>

<template>
  <div class="w-full h-full relative">
    <ThemeBackground :progress="progress" page="projects" />
    <div
      class="top-padding w-full h-full flex justify-start items-start pb-24 flex-col space-y-2 overflow-scroll absolute inset-0 z-[5] main fade-under-header"
      ref="mainContent" @scroll="scrollListen">
      <div class="text-4xl uppercase font-bold mb-6">Projects</div>

      <p class="max-w-3xl mb-8">
        Professional work first, then personal projects, each tied to a
        section of the story on the <a href="#start">home page</a>. More
        experiments are on my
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
              :class="[`cols-${mediaColumns(project)}`, { square: isSquare(project) }]"
            >
              <MediaTile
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
  @apply grid gap-3;
}

.media-grid.cols-1 {
  @apply grid-cols-1;
}

.media-grid.cols-2 {
  @apply grid-cols-2;
}

.media-grid.cols-3 {
  @apply grid-cols-3;
}

/* A lone square would be as tall as the card is wide */
.media-grid.cols-1.square {
  max-width: 20rem;
}

/* Phones: squares go two across, wide shots stack */
@media (max-width: 500px) {
  .media-grid.cols-3 {
    @apply grid-cols-2;
    /* Lets the swapped tile below fill the gap left in its row */
    grid-auto-flow: dense;
    /* Two across, squares are big on a phone: shrink them to about 80% */
    width: 80%;
    margin-left: auto;
    margin-right: auto;
  }

  /* Swap the pair in every other row. Tiles that alternate colors (the intro animations)
     then keep their checkerboard in two columns, as they do in three. */
  .media-grid.cols-3 > :nth-child(4n + 3) {
    grid-column-start: 2;
  }

  .media-grid.cols-3 > :nth-child(4n + 4) {
    grid-column-start: 1;
  }

  .media-grid.cols-2:not(.square) {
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
}

@media (max-width: 500px) {
  .main {
    @apply px-8;
  }
}
</style>
