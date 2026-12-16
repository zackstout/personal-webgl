<script setup lang="ts">
// The Towers of Hanoi, and the binary numbers hiding inside it.
//
// Outline:
// 1. The puzzle: n disks on one peg, move them all to another, one at a time, never a bigger disk on a
//    smaller one. Playable version on the page.
// 2. The recursive solution: to move n disks, move n − 1 out of the way, move the biggest, move n − 1
//    back on top. That takes 2ⁿ − 1 moves, and no solution can do better.
// 3. Count in binary alongside the moves. On move k, the disk that moves is given by the trailing zeros
//    of k (disk 1, the smallest, on every odd move; disk 2 when k ends in 10; and so on). That's the ruler
//    sequence: 1, 2, 1, 3, 1, 2, 1, 4…
// 4. The smallest disk always cycles around the pegs in one direction (which one depends on whether n is
//    odd or even). Together with (3), that's a solution with no recursion at all.
// 5. Gray code: the bits that flip from one move to the next line up with the disk that moves.
// 6. All the puzzle's positions, joined by single moves, form a Sierpiński triangle. Link the cellular
//    automata post, where Rule 90 grows the same shape.
//
// Notes:
// - Check the formulas in (3)–(5) against a quick script before writing them up.
// - Interactive ideas: step through the solution with a binary counter beside it, the moving disk's bit
//   highlighted; and the state graph for 3 or 4 disks, lighting up the current position.
// - The legend (monks, 64 golden disks, the end of the world) is a fun opener: 2⁶⁴ − 1 moves at one a
//   second is about 585 billion years.
</script>

<template>
  <div class="flex flex-col space-y-8 mb-8">
    <p>Draft.</p>
  </div>
</template>
