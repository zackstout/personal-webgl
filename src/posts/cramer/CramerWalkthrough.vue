<script setup lang="ts">
import { computed, ref } from "vue";
import CramerDiagram, { Layer } from "./CramerDiagram.vue";

// The whole argument in one diagram, a step at a time. Each step shows only the shapes it talks about.
const steps: { layers: Layer[]; text: string }[] = [
  {
    layers: ["target"],
    text: "The prize is x presses of A plus y presses of B: C = xA + yB. The dashed parallelogram with sides xA and yB has C as its far corner. We don't know x yet. That's what we're after.",
  },
  {
    layers: ["target", "unit"],
    text: "The gray parallelogram is spanned by A and B, the two columns of M. So its area is det(M).",
  },
  {
    layers: ["target", "unit", "substitution"],
    text: "The gold parallelogram is spanned by C and B, the two columns of M<sub>x</sub>. So its area is det(M<sub>x</sub>).",
  },
  {
    layers: ["target", "substitution", "sheared"],
    text: "Slide its far side back along B, from C down to xA. That gives a second gold parallelogram, spanned by xA and B. Both stand on the same base, from O to B, and both lie between the same two dotted parallels. So by Euclid, they have the same area: det(M<sub>x</sub>).",
  },
  {
    layers: ["unit", "sheared", "copies"],
    text: "Now look at the second gold parallelogram on its own. Its long side, xA, is x copies of A, so the parallelogram is x copies of the gray one laid end to end. So its area is also x · det(M).",
  },
  {
    layers: ["unit", "target", "substitution", "sheared", "copies"],
    text: "Two ways of writing one area: det(M<sub>x</sub>) = x · det(M). Divide by det(M), and x = det(M<sub>x</sub>) / det(M). That's Cramer's rule. Standing the parallelograms on A instead of B gives y = det(M<sub>y</sub>) / det(M) the same way.",
  },
];

const step = ref(0);
const last = steps.length - 1;
const current = computed(() => steps[step.value]);
</script>

<template>
  <div class="walkthrough">
    <CramerDiagram :layers="current.layers" :readout="step === last ? 'cramer' : undefined" />

    <div class="controls">
      <button type="button" :disabled="step === 0" @click="step--">← Back</button>
      <span>Step {{ step + 1 }} of {{ steps.length }}</span>
      <button type="button" :disabled="step === last" @click="step++">Next →</button>
    </div>

    <ol class="steps">
      <li v-for="(s, i) in steps" :key="i" :class="{ active: i === step }">
        <button type="button" :aria-current="i === step ? 'step' : undefined" @click="step = i">
          <span class="num">{{ i + 1 }}</span>
          <span v-html="s.text"></span>
        </button>
      </li>
    </ol>
  </div>
</template>

<style scoped>
.walkthrough {
  max-width: 600px;
}

.controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 0.75rem 0;
  font-size: 0.8rem;
}

.controls button {
  padding: 0.3em 0.8em;
  border: 1px solid var(--diagram-border);
  border-radius: 0.375rem;
  background: var(--diagram-bg);
}

.controls button:disabled {
  opacity: 0.35;
}

/* Extra specificity to beat the post's default list styles */
.walkthrough .steps li {
  list-style: none;
  margin: 0;
  padding: 0;
}

.steps button {
  display: flex;
  gap: 0.75em;
  width: 100%;
  text-align: left;
  padding: 0.5em 0.6em;
  border-radius: 0.375rem;
  line-height: 1.5;
  opacity: 0.5;
}

.steps .active button {
  opacity: 1;
  background: var(--diagram-bg);
  box-shadow: inset 3px 0 0 var(--vec-c);
}

.num {
  flex-shrink: 0;
  font-weight: 700;
  color: var(--vec-c);
}
</style>
