<script setup lang="ts">
// A live shader with its code beneath it. With more than one variant, tabs switch between them.
import { computed, ref } from "vue";
import CodeBlock from "../../components/blog/CodeBlock.vue";
import ShaderCanvas from "./ShaderCanvas.vue";

const props = withDefaults(
  defineProps<{
    variants: { label: string; code: string }[];
    animated?: boolean;
    ratio?: number;
  }>(),
  { animated: false, ratio: 2 }
);

const active = ref(0);
const code = computed(() => props.variants[active.value].code.trim());
</script>

<template>
  <figure class="diagram">
    <div v-if="variants.length > 1" class="tabs" role="tablist">
      <button v-for="(v, i) in variants" :key="v.label" type="button" role="tab" class="tab"
        :class="{ active: i === active }" :aria-selected="i === active" @click="active = i">
        {{ v.label }}
      </button>
    </div>
    <ShaderCanvas :fragment="code" :animated="animated" :ratio="ratio" />
    <CodeBlock :code="code" lang="glsl" />
    <figcaption v-if="$slots.default"><slot /></figcaption>
  </figure>
</template>
