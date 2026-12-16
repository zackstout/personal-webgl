<script setup lang="ts">
import { computed, nextTick, ref, watch } from "vue";
import ThemeBackground from "./ThemeBackground.vue";
import PostLayout from "./blog/PostLayout.vue";
import { findPost, formatDate, visiblePosts } from "../posts";
import { currentPath } from "../route";

const progress = ref(0);
const mainContent = ref<HTMLElement>();

function scrollListen(ev: Event) {
  const mainHeight = mainContent.value?.getBoundingClientRect().height ?? 1;
  progress.value = (ev.target as HTMLElement).scrollTop / mainHeight;
}

// "#/blog" shows the index, "#/blog/<slug>" shows one post
const slug = computed(() => currentPath.value.match(/^#\/blog\/([^/?#]+)/)?.[1] ?? null);
const post = computed(() => (slug.value ? findPost(slug.value) : undefined));

// Start each post (and the index) at the top
watch(slug, async () => {
  await nextTick();
  mainContent.value?.scrollTo(0, 0);
});
</script>

<template>
  <div class="h-full w-full relative">
    <ThemeBackground :progress="progress" page="writing" />
    <div
      class="w-full h-full flex flex-col justify-start items-start overflow-scroll absolute inset-0 z-[5] main pb-40 top-padding fade-under-header"
      ref="mainContent" @scroll="scrollListen">
      <div class="text-4xl uppercase font-bold mb-8">writing</div>

      <hr class="w-full mb-8" />

      <!-- One post -->
      <template v-if="post">
        <a href="#/blog" class="back mb-6">← All writing</a>
        <PostLayout :post="post" :key="post.slug">
          <component :is="post.component" />
        </PostLayout>
        <hr class="w-full mb-4" />
        <a href="#/blog" class="back">← All writing</a>
      </template>

      <!-- A slug that matches no post -->
      <div v-else-if="slug" class="flex flex-col space-y-4">
        <p>There's no post here.</p>
        <a href="#/blog">← All writing</a>
      </div>

      <!-- The index -->
      <ul v-else class="index">
        <li v-for="p in visiblePosts" :key="p.slug">
          <a :href="`#/blog/${p.slug}`" class="title">{{ p.title }}</a>
          <span v-if="p.draft" class="draft">draft</span>
          <div class="date">{{ formatDate(p.date) }}</div>
          <p class="summary">{{ p.summary }}</p>
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped lang="postcss">
.main {
  @apply px-40;
  overflow-x: hidden;
  color: var(--text-main);
}

a {
  @apply underline;
  color: var(--link-color);
}

.back {
  @apply text-sm opacity-80 hover:opacity-100;
}

.index {
  @apply flex flex-col space-y-10;
  max-width: 70vw;
}

.index .title {
  @apply text-2xl font-bold;
}

.index .date {
  @apply text-sm font-bold opacity-70 mt-1;
}

.index .summary {
  @apply mt-2 opacity-90;
}

.draft {
  @apply ml-3 text-xs uppercase px-2 py-0.5 rounded align-middle;
  color: orange;
  border: 1px solid orange;
}

@media (max-width: 500px) {
  .main {
    @apply px-8;
    max-width: 100vw;
  }

  .index {
    max-width: 82vw;
  }
}
</style>
