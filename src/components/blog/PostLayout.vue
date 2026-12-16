<script setup lang="ts">
import { formatDate, Post } from "../../posts";

defineProps<{ post: Post }>();
</script>

<template>
  <article class="post">
    <h1>{{ post.title }}</h1>
    <h2>{{ formatDate(post.date) }}</h2>
    <slot />
  </article>
</template>

<!-- Shared typography for every post. The post's own elements are slot content, so they need :deep(). -->
<style scoped lang="postcss">
.post {
  max-width: 70vw;
}

h1 {
  @apply text-3xl font-bold;
}

h2 {
  @apply text-lg font-bold mb-4;
}

.post :deep(img) {
  max-width: 30vw;
}

.post :deep(a) {
  @apply underline;
  color: var(--link-color);
}

.post :deep(li) {
  list-style-type: circle;
  @apply pl-2 ml-8;
}

.post :deep(li:not(:first-child)) {
  @apply mt-3;
}

.post :deep(li:first-child) {
  @apply -mt-2;
}

/* Inline code, e.g. the R² equation */
.post :deep(:not(pre) > code) {
  @apply p-2;
}

@media (max-width: 500px) {
  .post {
    max-width: 82vw;
  }

  .post :deep(img) {
    max-width: 70vw;
  }
}
</style>
