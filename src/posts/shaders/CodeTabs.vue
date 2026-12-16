<script setup lang="ts">
// The same result done a few different ways: a tab per way, each with its code and a slot for
// the live result (named by the tab's id).
import { computed, ref } from "vue";
import CodeBlock from "../../components/blog/CodeBlock.vue";

const props = defineProps<{ tabs: { id: string; label: string; code: string; lang: string }[] }>();

const active = ref(0);
const tab = computed(() => props.tabs[active.value]);
</script>

<template>
  <figure class="diagram">
    <div class="tabs" role="tablist">
      <button v-for="(t, i) in tabs" :key="t.id" type="button" role="tab" class="tab" :class="{ active: i === active }"
        :aria-selected="i === active" @click="active = i">
        {{ t.label }}
      </button>
    </div>
    <div class="result">
      <slot :name="tab.id" />
    </div>
    <CodeBlock :code="tab.code" :lang="tab.lang" />
    <figcaption v-if="$slots.default"><slot /></figcaption>
  </figure>
</template>

<style scoped>
.result {
  display: flex;
  justify-content: center;
}
</style>
