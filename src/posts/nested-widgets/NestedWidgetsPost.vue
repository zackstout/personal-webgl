<script setup lang="ts">
// Groups of groups: nested widgets in the Screenfeed editor. One problem I solved, and one I didn't.
// Home page tie-in (notes/site-progress.md): Forests, nested structures; nested widgets are trees. This
// post backs up professional work, so it's the top-value Forests piece. It should also answer the
// open About page and home page TODOs on what made nested widgets hard.
//
// The code is proprietary: explain with diagrams and small made-up examples, not real code or screenshots
// of internals.
//
// Outline:
// 1. The editor: a Canva-style canvas where you place widgets for digital signage and connect them to data.
// 2. The requirement: group widgets, and group groups, with no limit. The layout becomes a tree.
// 3. The problem I solved: the sidebar widget selector menu.
//    TODO: what went wrong there with deep nesting, and how I solved it.
// 4. The problem I didn't solve: every position was relative to its parent group, so the editor kept
//    recomputing where each widget actually was.
//    TODO: when it bit (moving, resizing, ungrouping, rendering?), how slow or buggy it got, what I tried,
//    and where it ended up (a nesting limit? workaround? still open when I left?).
// 5. What I'd try now, written as ideas rather than claims. Possibilities to weigh: cache each widget's
//    absolute position and only recompute a subtree when something in it changes (a "dirty" flag, like a
//    game engine's scene graph); store absolute positions and derive the relative ones instead; or flatten
//    the tree, with groups as a list of member ids.
// 6. Close: what infinite nesting cost, and what I'd ask before promising it again.
//
// Notes:
// - Stack from the Signage Editor project card: Vue, Pinia, recursive data structures, UX design.
// - Diagram ideas: the same layout drawn as the canvas, as the tree, and as the sidebar menu side by side;
//   one widget's absolute position as the sum of the offsets along its path up the tree.
</script>

<template>
  <div class="flex flex-col space-y-8 mb-8">
    <p>Draft.</p>
  </div>
</template>
