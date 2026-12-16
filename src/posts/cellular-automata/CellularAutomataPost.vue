<script setup lang="ts">
// Villages. The interactive page is #/villages (src/components/Villages.vue, shaders/villages/).
// Outline (notes/04-villages-cellular-automata-plan.md):
// 1. What a cellular automaton is: every cell, one rule, eight neighbors.
// 2. Life-like rules (B…/S…) and the four tried: Walled Cities, Coral, Maze, Day & Night.
// 3. Why some rules build walls, and what makes it read as a town: walls, courtyards, roads.
// 4. On the GPU: two render targets in alternation, the rule as uniforms.
// 5. The metaphor: good structure comes from local cooperation, not a master plan.
</script>

<template>
  <div class="flex flex-col space-y-8 mb-8">
    <p>Cellular automata are a fascinating bunch of characters. Let's talk about them.</p>

    <p>So, what are they? You may have heard of the Game of Life (TODO PROVIDE LINK). That is one species of the broader taxonomy.</p>

    <p>They are <i>cellular</i> because they live on a grid -- a set of cells arranged in rows and columns, where each one has eight neighbors (including diagonals).</p>

    <p>And they are <i>automata</i> because they evolve according to a small and clear set of rules. But they also fit a more ancient meaning of the word: auto-matic, or self-moving, from the Greek (TODO ADD GREEK).</p>

    <p>Echoes of this deeper sense resonate in the idea of cellular automata, because they often strike us as displaying <i>emergent behavior</i>. This is a hard term to nail down clearly, but it mainly seems to mean: something surprising and apparently life-like or goal-directed mysteriously arises from a simple set of ingredients. We don't really understand how: it just <i>emerges.</i></p>

    <p>(As a digression, contrast with how we might tend to think about water. Philosophers often say that water is reducible (TODO add link) to H2O, and this often amounts to the claim that we have a satisfying explanation of the macro-properties of water (it's not really slippery, it has surface tension, etc.) in terms of its micro-structure. Contrast this with cases where we are tempted to reach for the notion of "emergence", where the same relation is seen to hold between micro and macro levels, but a satisfying explanation is lacking.)</p>

    <p>I also find myself drawn to these creatures because they provide an example of another prevalent phenomenon: we are always at least partly a function of our environment, determined and shaped by what surrounds us: our peers and circumstances.</p>

    <p>Cellular automata provide a stark illustration.</p>

    <p>We make some simplifications to make things tractable. First, each cell can only be in one of two states, often (tellingly) referred to as "alive" or "dead".</p>

    <p>In the simplest case, we consider the cell as belong just to a 1-dimensional line. The only information it has is its own state, and the states of its left and right neighbors. Somehow it needs to know how to evolve, or advance to the next stage, which we will draw as another row underneath the original. (Note that we could instead simply animate the progression of a single line. But why waste all that space?)</p>

    <p>There aren't that many possibilities. If the next state of a cell is fixed by three previous states, and each state can be one of two options, there are 2^3 possible "inputs".</p>

    <p>We could enumerate them by counting in binary:</p>

    <p>TODO: display this</p>

    <p>Now, for each of those possible inputs, there are two possible outputs that our rule could send it to: "alive" or "dead".</p>

    <p>Remember, each rule needs to specify, for any possible "input" configuration, what the output should be. That means we will have 2^8 total possible configurations for the 1-dimensional case, since for each rule, any of the 8 input combinations could be sent to 1 of 2 possible outputs.</p>

    <p>If we wanted, we could do the binary counting thing again, all the way up to 2^8, but let's just show a case or two to illustrate the idea.</p>

    <p>TODO: DO SO</p>

    <p>So there are 2^8 possible rules. Each one is identified by its numeric "code", as we have built it up out of its binary representation.</p>

    <p>There are some truly surprising results. Who would have guessed that the Sierpinski triangle, and/or its close cousin, (TODO: LINK) would emerge from the rule (XXX: TODO)?</p>

    <p>TODO: Show that diagram and other suprrising ones</p>
    <p>(TODO: make sure to display the binary number as a series of on/off "switches" to make it clear how the representation works.)</p>

    <p>That might feel like a limited terrain to explore. Fair enough. So, why limit ourselves to one dimension? There's plenty of plane to use. Let's sprawl out.</p>

    <p>In two dimensions, the number of possibilities explodes. There are many more possibile "input configurations": (TODO: DO THE COMPUTATION). And consequently there are a huge number of possible outputs, if we stick to the same strict rules as before. </p>

    <p>So we abandon those strictures, and adopt new ones. Now we ignore the "order" of the bits within the input configuration, and we care only about their count. .</p>

    <p>(TODO: explain better how life/death extends to 2d under these limitations)</p>

    <p>Let's start to explore this much wider possibility space.</p>

    <p>(TODO: continue on... just stop for now.)</p>
  </div>
</template>
