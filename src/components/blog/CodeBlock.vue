<script setup lang="ts">
import { computed } from "vue";
import Prism from "prismjs";

// Prism's language files register themselves on a global Prism
(globalThis as any).Prism = Prism;
// prismjs already includes JavaScript; import more languages from prismjs/components/ as posts need them
// GLSL builds on C
import "prismjs/components/prism-c";
import "prismjs/components/prism-glsl";
// Base theme (font, uncolored tokens); the colors below override it
import "prismjs/themes/prism.css";

const props = withDefaults(defineProps<{ code: string; lang?: string }>(), { lang: "javascript" });

const html = computed(() => {
  const grammar = Prism.languages[props.lang];
  const code = props.code.trim();
  return grammar ? Prism.highlight(code, grammar, props.lang) : (Prism.util.encode(code) as string);
});
</script>

<template>
  <!-- A dark panel in every theme -->
  <pre class="code-block"><code :class="`language-${lang}`" v-html="html"></code></pre>
</template>

<style scoped lang="postcss">
pre.code-block {
  @apply rounded-md;
  max-width: 70vw;
  padding: 1em;
  margin: 0.5em 0;
  overflow: auto;
  background: #16161c;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

pre.code-block code {
  color: #e5e5e5;
  text-shadow: none;
  font-size: 0.8rem;
  line-height: 1.6;
}

/* The token spans come from v-html, so they need :deep() to get scoped styles */
pre.code-block :deep(.token) {
  background: none;
  text-shadow: none;
}

pre.code-block :deep(.token.keyword) {
  color: #a78bfa;
}

pre.code-block :deep(.token.string),
pre.code-block :deep(.token.template-string) {
  color: #86efac;
}

pre.code-block :deep(.token.function) {
  color: #60a5fa;
}

pre.code-block :deep(.token.comment) {
  color: #8b8b93;
  font-style: italic;
}

pre.code-block :deep(.token.number),
pre.code-block :deep(.token.boolean) {
  color: #fbbf24;
}

pre.code-block :deep(.token.constant),
pre.code-block :deep(.token.class-name),
pre.code-block :deep(.token.builtin) {
  color: #f9a8d4;
}

pre.code-block :deep(.token.property),
pre.code-block :deep(.token.variable) {
  color: #e5e5e5;
}

pre.code-block :deep(.token.punctuation),
pre.code-block :deep(.token.operator) {
  color: #a3a3a3;
}

@media (max-width: 500px) {
  pre.code-block {
    max-width: 82vw;
    padding: 0.75em;
  }

  pre.code-block code {
    font-size: 0.72rem;
  }
}
</style>
