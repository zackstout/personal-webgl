<script setup lang="ts">
import { provide, ref } from "vue";
import { formatDate, Post } from "../../posts";
import { footnotesKey } from "./footnotes";

defineProps<{ post: Post }>();

// Each <Footnote> in the post moves its text into this list
const notesList = ref<HTMLOListElement | null>(null);
provide(footnotesKey, { count: 0, list: notesList });
</script>

<template>
  <article class="post">
    <h1>{{ post.title }}</h1>
    <h2>{{ formatDate(post.date) }}</h2>
    <slot />
    <!-- Hidden until a footnote moves its text in -->
    <section class="notes" aria-label="Notes">
      <h3>Notes</h3>
      <ol ref="notesList"></ol>
    </section>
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

.notes {
  @apply mt-12 mb-8 pt-4 text-sm leading-relaxed;
  border-top: 1px solid color-mix(in srgb, currentColor 25%, transparent);
  max-width: 600px;
}

.notes:has(ol:empty) {
  display: none;
}

.notes h3 {
  @apply font-bold mb-3;
}

.notes ol {
  @apply flex flex-col space-y-3;
}

/* Numbered, unlike the circle bullets of a post's own lists */
.post .notes :deep(li) {
  list-style-type: decimal;
  @apply ml-5 pl-1 mt-0;
}

/* A marker or note just jumped to */
.post :deep(.flash) {
  animation: flash 1.2s ease-out;
}

@keyframes flash {
  from {
    background: color-mix(in srgb, var(--link-color) 30%, transparent);
  }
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
