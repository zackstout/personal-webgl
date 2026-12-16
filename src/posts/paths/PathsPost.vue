<script setup lang="ts">
// Optimal paths: BFS, Dijkstra and A*, as one algorithm with three different queues.
// Home page tie-in: Mountains (learning, and Advent of Code), like the Cramer post. Pick another if it fits better.
//
// The big idea: all three grow a frontier outward from the start and take the "best" node off it next.
// The only difference is what "best" means, which is the data structure holding the frontier:
// - BFS: a plain queue. First in, first out, so it explores in rings of 1 step, 2 steps, 3 steps…
//   Shortest path when every step costs the same.
// - Dijkstra: a priority queue ordered by the cost so far. Rings of equal cost instead of equal steps.
//   Shortest path when steps cost different amounts (but never less than zero).
// - A*: a priority queue ordered by cost so far + a guess at the cost still to go. The rings stretch
//   toward the goal. Still the shortest path, as long as the guess never overestimates ("admissible").
//
// Outline:
// 1. The problem: get from here to there on a grid, as cheaply as possible. A maze to start.
// 2. BFS: the flood fill. Why the first time you reach a cell is the shortest way there. Keep a
//    "came from" map to trace the path back.
// 3. When steps cost different amounts (mud, hills, turning), BFS gets it wrong. Show a case where the
//    fewest steps isn't the cheapest path.
// 4. Dijkstra: always expand the cheapest node so far. Why a node's cost is final once it's taken off the
//    queue (with non-negative costs). The priority queue, briefly (a binary heap).
// 5. A*: Dijkstra wastes effort spreading in every direction. Add a heuristic: Manhattan distance on a
//    grid. Admissible means never overestimating; then A* is still exact. With a heuristic of 0 it's
//    Dijkstra again. Too greedy a heuristic is fast but can be wrong.
// 6. Choosing the state: the hard part in real puzzles is deciding what a "node" is. Position alone often
//    isn't enough (direction, steps in a straight line, keys collected, every robot's position at once).
// 7. Close: one loop, three queues.
//
// Interactive (the centerpiece): one grid, draw walls and rough terrain, pick start and goal, then run all
// three side by side or one at a time. Color cells by the order they were explored, and count the cells
// each algorithm visits. Step-by-step mode showing the frontier.
//
// Notes and sources (from notes/01-aoc-blog-post-candidates.md):
// - Reusable implementations: ~/dev/personal/aoc-2025/algorithms/ (bfs.js, dijkstra.js, aStar.js,
//   minPriorityQueue.js). aStar.js documents the admissible heuristic.
// - 2019 Day 18 (aoc-2025/old/2019/18/solution.js): nested BFS over (position, keys collected). Your comment
//   "need to actually grab the MINIMUM STEP COUNT guy every time" is the BFS → Dijkstra moment, a good hook
//   for section 4.
// - 2023 Day 17 (aoc-2025/old/2023/17) and 2024 Day 16 (advent-of-code-2024/16): Dijkstra over
//   (position, direction, steps in a straight line). Examples for section 6.
//   Fix 2024/16/solution_better.js before quoting it: newCost double-counts (neighbor.distance already
//   includes distance), and it returns timesReached instead of the count of tiles on a best path.
// - 2026 Day 10 (advent-of-code-2026/solutions/10/p2.ts): BFS → A* over the joint state of "yoked"
//   robots, with a max-of-Manhattan heuristic and skipping stale queue entries. Its TODO, using the true
//   BFS distance to each robot's shelter instead of Manhattan, is still admissible and much tighter:
//   timing before and after would make a good chart for section 5.
// - Overlaps with two other candidate posts in that notes file: "choosing the right state to search" and
//   "My AoC toolkit". Decide whether section 6 stays short here or becomes its own post.
// - Possible footnotes: Dijkstra published it in 1959 (and said he designed it in about twenty minutes, at a
//   café in Amsterdam); A* came from the Shakey the robot project at SRI in 1968. Check both against a source.
</script>

<template>
  <div class="flex flex-col space-y-8 mb-8">
    <p>Draft.</p>
  </div>
</template>
