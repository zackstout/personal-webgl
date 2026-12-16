<script setup lang="ts">
// A matrix written out in a post: square brackets, or bars for a determinant.
// Pass each cell as text or HTML (e.g. "a<sub>1</sub>"). `augmented` draws a divider before the last column.
const props = defineProps<{ rows: (string | number)[][]; det?: boolean; augmented?: boolean }>();

const columns = props.rows[0]?.length ?? 1;
</script>

<template>
  <span class="matrix" :class="{ det }" :style="{ gridTemplateColumns: `repeat(${columns}, auto)` }">
    <template v-for="(row, r) in rows" :key="r">
      <span
        v-for="(cell, c) in row"
        :key="c"
        class="cell"
        :class="{ divided: augmented && c === columns - 1 }"
        v-html="cell"
      ></span>
    </template>
  </span>
</template>

<style scoped>
.matrix {
  display: inline-grid;
  position: relative;
  column-gap: 0.9em;
  row-gap: 0.15em;
  padding: 0.2em 0.6em;
  vertical-align: middle;
  text-align: center;
}

/* Square brackets: a vertical rule with short ticks at the top and bottom */
.matrix::before,
.matrix::after {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  width: 0.3em;
  border: 1.5px solid currentColor;
}

.matrix::before {
  left: 0;
  border-right: none;
}

.matrix::after {
  right: 0;
  border-left: none;
}

/* Determinant bars: just the vertical rules */
.matrix.det::before,
.matrix.det::after {
  width: 0;
  border-top: none;
  border-bottom: none;
}

.cell.divided {
  border-left: 1px solid currentColor;
  padding-left: 0.9em;
}
</style>
