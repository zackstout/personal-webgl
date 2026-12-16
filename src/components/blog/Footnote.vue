<script setup lang="ts">
// A numbered footnote. Write the note's text where it belongs in the prose:
//   ...reducible to H₂O.<Footnote>The note's text, links and all.</Footnote>
// The text shows up in a Notes list at the bottom of the post, linked back here.
// Must be used inside PostLayout, which numbers the notes and holds the list.
import { inject, onMounted, ref } from "vue";
import { footnotesKey, jumpTo } from "./footnotes";

const notes = inject(footnotesKey);
if (!notes) throw new Error("<Footnote> needs to be inside a post (PostLayout)");
const n = ++notes.count;
const list = notes.list;

const marker = ref<HTMLElement | null>(null);
const note = ref<HTMLElement | null>(null);

// The list is only in the page once the whole post has mounted
const ready = ref(false);
onMounted(() => (ready.value = true));
</script>

<template>
  <sup class="fn-ref"><span ref="marker" class="fn-marker" role="button" tabindex="0" :aria-label="`Note ${n}`"
      @click="jumpTo(note)" @keydown.enter.prevent="jumpTo(note)" @keydown.space.prevent="jumpTo(note)">{{ n }}</span></sup>
  <Teleport v-if="ready && list" :to="list">
    <li ref="note" class="fn-note">
      <span><slot /></span>
      <button type="button" class="fn-back" :aria-label="`Back to note ${n} in the text`" @click="jumpTo(marker)">↩</button>
    </li>
  </Teleport>
</template>

<style scoped>
/* A span, not a button: browsers lay buttons out as inline-block, which lets the marker wrap
   away from the word before it */
.fn-marker {
  padding: 0 0.15em;
  font-weight: bold;
  color: var(--link-color);
  cursor: pointer;
}

.fn-marker:hover {
  text-decoration: underline;
}

.fn-back {
  margin-left: 0.4em;
  color: var(--link-color);
  cursor: pointer;
}
</style>
