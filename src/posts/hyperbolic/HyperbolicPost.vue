<script setup lang="ts">
// Hyperbolic geometry, and building it out of circle inversion.
//
// Outline:
// 1. Euclid's parallel postulate, and what happens if there are many parallels through a point instead of one.
// 2. The Poincaré disk: the whole infinite hyperbolic plane inside a circle. Straight lines are arcs that
//    meet the edge at right angles. Tiles that are all the same size look smaller near the edge. Escher's
//    Circle Limit prints (link, don't reproduce).
// 3. Inversion in a circle: a point at distance d from the center goes to distance r²/d on the same ray.
//    Inside swaps with outside, and circles go to circles (or lines).
// 4. Reflection in a hyperbolic line is inversion in its arc. Reflect a triangle across its sides over
//    and over and it tiles the plane.
// 5. Tilings {p, q}: p-gons, q around each corner. They're hyperbolic when 1/p + 1/q < 1/2.
// 6. In a shader: each pixel inverts itself back into one starting triangle, counting the steps, and colors
//    itself by the count. The pixel's-eye view again; link the shaders post.
//
// Notes:
// - Earlier experiment: ~/dev/personal/three-shaders/11-space-folding/src/shaders/grid/fragment.glsl,
//   around line 302 ("Cool, first effect (hyperbolic Poincare disk stuff)"). Look at what it does before
//   writing.
// - Interactive ideas: drag a point and its inverse; pick p and q and watch the tiling fill in; drag to
//   move through the plane (a hyperbolic "translation").
</script>

<template>
  <div class="flex flex-col space-y-8 mb-8">
    <p>Draft.</p>
  </div>
</template>
