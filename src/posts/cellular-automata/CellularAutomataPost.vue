<script setup lang="ts">
// Villages. The interactive page is #/villages (src/components/Villages.vue, shaders/villages/).
// Outline (notes/04-villages-cellular-automata-plan.md):
// 1. What a cellular automaton is, and why it feels alive (emergence, and being shaped by your neighbors).
// 2. 1D: three cells → 8 neighborhoods → 2⁸ = 256 rules, the rule number as eight switches. Rule 90, 30, 110.
// 3. 2D: 2⁵¹² rules is too many, so count neighbors instead: Life-like rules, B…/S….
// 4. The five rules on the Villages page, why some build walls, and the roles that make it read as a town.
// 5. On the GPU: one shader pass per generation, two textures taking turns, the rule as two uniforms.
// 6. The metaphor: good structure comes from local cooperation, not a master plan.
import NeighborhoodList from "./NeighborhoodList.vue";
import RuleTable from "./RuleTable.vue";
import LifeLikeRule from "./LifeLikeRule.vue";
import Footnote from "../../components/blog/Footnote.vue";
</script>

<template>
  <div class="ca flex flex-col space-y-8 mb-8">
    <p>Cellular automata are a fascinating bunch of characters. Let's talk about them.</p>

    <p>So, what are they? You may have heard of <a href="https://en.wikipedia.org/wiki/Conway%27s_Game_of_Life">the Game of Life</a>. That is one species of the broader taxonomy.</p>

    <p>They are <i>cellular</i> because they live on a grid: a set of cells arranged in rows and columns, where each one has eight neighbors (including diagonals).<Footnote>This eight-cell ring is called the Moore neighborhood, after Edward F. Moore. The other common choice, just the four cells that share an edge, is the von Neumann neighborhood, after John von Neumann, who designed some of the first cellular automata in the 1940s.</Footnote></p>

    <p>And they are <i>automata</i> because they evolve according to a small and clear set of rules. But they also fit a more ancient meaning of the word: auto-matic, or self-moving, from the Greek <i>automatos</i> (αὐτόματος), "acting of itself".</p>

    <p>Echoes of this deeper sense resonate in the idea of cellular automata, because they often strike us as displaying <i>emergent behavior</i>. This is a hard term to nail down clearly, but it mainly seems to mean: something surprising and apparently life-like or goal-directed mysteriously arises from a simple set of ingredients. We don't really understand how: it just <i>emerges.</i><Footnote>Compare how we tend to think about water. Philosophers often say that water is <a href="https://plato.stanford.edu/entries/scientific-reduction/">reducible</a> to H<sub>2</sub>O. Roughly, that's the claim that we can explain water's everyday properties, like its surface tension or the way ice floats, from its micro-structure: how its molecules bond and pull on each other. We reach for <a href="https://plato.stanford.edu/entries/properties-emergent/">"emergence"</a> when the big picture depends on the small parts in just the same way, but no explanation like that is in sight.</Footnote></p>

    <p>I also find myself drawn to these creatures because they provide an example of another prevalent phenomenon: we are always at least partly a function of our environment, determined and shaped by what surrounds us: our peers and circumstances.</p>

    <p>Cellular automata provide a stark illustration.</p>

    <h3>One dimension</h3>

    <p>We make some simplifications to make things tractable. First, each cell can only be in one of two states, often (tellingly) referred to as "alive" or "dead".</p>

    <p>In the simplest case, we consider the cell as belonging just to a 1-dimensional line. The only information it has is its own state, and the states of its left and right neighbors. Somehow it needs to know how to evolve, or advance to the next stage, which we will draw as another row underneath the original.<Footnote>Note that we could instead simply animate the progression of a single line. But why waste all that space?</Footnote></p>

    <p>There aren't that many possibilities. If the next state of a cell is fixed by three previous states, and each state can be one of two options, there are 2<sup>3</sup> = 8 possible "inputs".</p>

    <p>We could enumerate them by counting in binary:</p>

    <NeighborhoodList>
      Each neighborhood is a cell (in the middle) with its left and right neighbors. Reading live as 1 and dead as 0, the
      eight of them count from 0 to 7.
    </NeighborhoodList>

    <p>Now, for each of those possible inputs, there are two possible outputs that our rule could send it to: "alive" or "dead".</p>

    <p>Remember, each rule needs to specify, for any possible "input" configuration, what the output should be. That means we will have 2<sup>8</sup> = 256 possible rules for the 1-dimensional case, since for each rule, any of the 8 input combinations could be sent to 1 of 2 possible outputs.</p>

    <p>Think of a rule as a row of eight switches, one per input, each either on or off. List the inputs from 111 down to 000, read the switches left to right, and you get an 8-digit binary number. That number is the rule's name.<Footnote>This naming scheme is Stephen Wolfram's, from his 1983 paper on these one-dimensional automata, and it's known as the <a href="https://en.wikipedia.org/wiki/Wolfram_code">Wolfram code</a>.</Footnote></p>

    <p>If we wanted, we could do the binary counting thing again, all the way up to 2<sup>8</sup>, but let's just show a case or two to illustrate the idea.</p>

    <RuleTable :rule="4" :rows="24">
      Rule 4 turns on a single switch: a live cell with no live neighbors stays alive. Everything else dies. Starting from
      one live cell, nothing ever happens: it just falls straight down the page.
    </RuleTable>

    <RuleTable :rule="254" :rows="24">
      Rule 254 is the opposite: every switch is on except 000, so any cell touching life comes alive. The one live cell
      spreads one step to each side per row, a solid triangle. Each live cell is colored by the switch that made it.
    </RuleTable>

    <p>So there are 2<sup>8</sup> possible rules. Each one is identified by its numeric "code", as we have built it up out of its binary representation.</p>

    <p>There are some truly surprising results. Who would have guessed that the <a href="https://en.wikipedia.org/wiki/Sierpi%C5%84ski_triangle">Sierpiński triangle</a>, and its close cousin, <a href="https://en.wikipedia.org/wiki/Pascal%27s_triangle">Pascal's triangle</a>, would emerge from Rule 90?</p>

    <RuleTable :rule="90" :rows="64" interactive>
      Rule 90: a cell comes alive when exactly one of its two neighbors is alive, ignoring itself. Each row is the one above
      it, added up in pairs, like Pascal's triangle with odd numbers live and even ones dead. Click a switch to flip it and
      see what the new rule grows.
    </RuleTable>

    <p>Rule 90 is orderly, if surprising. Others are stranger. Rule 30 grows from a single cell into something that looks like noise, irregular enough that Mathematica once used it to generate random numbers.<Footnote>Mathematica is Wolfram's own software, and it took its random integers from the column of cells straight down the middle of Rule 30's triangle. See <a href="https://en.wikipedia.org/wiki/Rule_30">Rule 30</a> on Wikipedia.</Footnote> Rule 110 builds structures that move and collide, and it has been proven <a href="https://en.wikipedia.org/wiki/Rule_110">Turing complete</a>: in principle, it can run any program.<Footnote>The proof is Matthew Cook's, worked out in the 1990s while he was working for Stephen Wolfram. When Cook presented it at a conference in 1998, Wolfram's company went to court to stop him publishing it, citing his nondisclosure agreement. Wolfram's book <i>A New Kind of Science</i> sketched the proof in 2002, and Cook's full paper came out in 2004.</Footnote> Rule 150 makes another fractal, related to Rule 90 but denser.</p>

    <div class="gallery">
      <RuleTable :rule="30" :rows="48" compact />
      <RuleTable :rule="110" :rows="48" compact />
      <RuleTable :rule="150" :rows="48" compact />
    </div>

    <p>I first built this one-dimensional case <a href="https://github.com/zackstout/cellular-automata">back in 2018</a>, with JavaScript and jQuery. There's a GPU version now, with every rule to try, in the 1D mode of the <a href="#/villages">Villages page</a>.</p>

    <h3>Two dimensions</h3>

    <p>That might feel like a limited terrain to explore. Fair enough. So, why limit ourselves to one dimension? There's plenty of plane to use. Let's sprawl out.</p>

    <p>In two dimensions, the number of possibilities explodes. Now a cell sees itself and eight neighbors, 9 cells in all, so there are 2<sup>9</sup> = 512 possible "input configurations". And consequently there are a huge number of possible rules, if we stick to the same strict rules as before: 2<sup>512</sup>, a number 155 digits long. There are only about 10<sup>80</sup> atoms in the observable universe.</p>

    <p>So we abandon those strictures, and adopt new ones. Now we ignore the "order" of the bits within the input configuration, and we care only about their count.</p>

    <p>A cell no longer asks "which of my neighbors are alive?" It asks "how many?", which is a number from 0 to 8. Then the rule only has to answer two questions. If I'm dead, which counts bring me to life? And if I'm alive, which counts keep me alive? Every other case means dead.</p>

    <p>Rules like this are written in "B/S" notation, for <i>born</i> and <i>survives</i>. The Game of Life is B3/S23: a dead cell with exactly three live neighbors is born, and a live cell with two or three survives. With too few neighbors it dies of loneliness, and with too many, of overcrowding.</p>

    <LifeLikeRule editable>
      Click the cells to change the neighborhood, and the switches to change the rule. The highlighted column is the
      current count, and the bold row is the one that applies: Born if the center is dead, Survives if it's alive.
    </LifeLikeRule>

    <p>Each of the two rows is nine switches, so this leaves 2<sup>18</sup> = 262,144 rules.<Footnote>A few of them are odd. If a rule includes B0, a dead cell with no live neighbors comes to life, so all the empty space fills in at once. Unless the rule also has S8, a cell surrounded by eight live neighbors dies, so the space empties again on the next step, and it flashes on and off every generation.</Footnote> That's still plenty of room to explore, but every one of them can be written in a line, and understood.</p>

    <p>Let's start to explore this much wider possibility space.</p>

    <h3>From rules to towns</h3>

    <p>Most of those rules are dull: everything dies, or everything fills in. A few build something. The <a href="#/villages">Villages page</a> has five:</p>

    <ul>
      <li><b>Islands</b> (B4678/S35678) grows blobs into an archipelago, then slowly erodes their coasts.</li>
      <li><b>Maze</b> (B3/S12345) spreads corridors until they fill the map.</li>
      <li><b>Dancers</b> (B368/S245, known as "Morley") quickly falls apart into small shapes that repeat. Sometimes one becomes a "spaceship" that glides off across the map, rebuilding itself as it goes.</li>
      <li><b>Caverns</b> (B35678/S5678) swells into solid masses that merge into one.</li>
      <li><b>Enclaves</b> (B45678/S2345) builds compact towns with straight walls, and insides that never settle down.</li>
    </ul>

    <p>Why do some rules build walls? Look at their switches. If a dead cell needs four or more live neighbors to be born, as in Islands and Enclaves, growth only happens where it's already crowded. Edges fill in and bumps smooth out, rather than reaching outward. Let crowded cells survive too (S…5678), and the inside stays solid.</p>

    <p>The rest is the look. A second pass gives every cell a role, again from its neighbors alone. Live cells on an edge are walls, and live cells inside are roofs. Dead cells closed in on every side are courtyards, and the rest is open ground. New growth flashes the page's accent color. The cells are the same as before, but now they read as a map.</p>

    <h3>On the GPU</h3>

    <p>The board is a texture, one pixel per cell, and each generation is one pass of a <a href="#/blog/shaders">fragment shader</a>. Every cell, all at once, counts its eight neighbors and checks the rule. A cellular automaton already thinks the way a fragment shader does: from the point of view of one cell, which only knows what's around it.</p>

    <p>One catch: a shader can't read from the texture it's writing to. So there are two, and they take turns. Read this generation from one, write the next into the other, then swap.<Footnote>This is known as ping-ponging. Reading from the texture you're drawing into isn't just discouraged: WebGL calls it a feedback loop, and refuses to draw.</Footnote> The rule is just two 9-bit numbers, the Born and Survives switches from above, passed in as uniforms. Switching rules changes two numbers, and nothing has to be recompiled.</p>

    <h3>Neighbors</h3>

    <p>Back to where we started: we are always at least partly a function of our environment. For a cell, that's the whole story. Its next state is nothing but its neighbors.</p>

    <p>No cell knows it's building a wall, or a courtyard. Each one follows the same small rule and looks only at the eight cells around it. And yet there's a town. Good structure doesn't need a master plan. It can come from neighbors working together, locally, over and over.</p>

    <p>Go <a href="#/villages">found a settlement</a> and see what the neighbors make of it.</p>
  </div>
</template>

<!-- Shared by the post's diagrams -->
<style>
.ca {
  --diagram-bg: rgba(10, 10, 14, 0.82);
  --diagram-border: rgba(255, 255, 255, 0.12);
  /* One color per neighborhood, 000 to 111, the same as the Villages page's legend */
  --p0: #e07cc2;
  --p1: #f0a04b;
  --p2: #4fc1b0;
  --p3: #e8645a;
  --p4: #5b9cf0;
  --p5: #e8d35a;
  --p6: #9a7cf0;
  --p7: #7cc96b;
}

:root[data-mode="light"] .ca {
  --diagram-bg: rgba(255, 255, 255, 0.88);
  --diagram-border: rgba(0, 0, 0, 0.12);
  --p0: #b8478f;
  --p1: #d07a1e;
  --p2: #1f8f82;
  --p3: #c8423a;
  --p4: #2f6fc4;
  --p5: #a88a0c;
  --p6: #6e4fc8;
  --p7: #4f9a3e;
}

.ca .diagram {
  max-width: 600px;
  padding: 0.75rem;
  border-radius: 0.375rem;
  background: var(--diagram-bg);
  border: 1px solid var(--diagram-border);
}

.ca .diagram figcaption {
  margin-top: 0.75rem;
  font-size: 0.8rem;
  line-height: 1.5;
  opacity: 0.85;
}

.ca .tile {
  display: block;
  width: 0.75rem;
  height: 0.75rem;
  border-radius: 0.125rem;
  border: 1px solid color-mix(in srgb, currentColor 35%, transparent);
}

.ca .tile.on {
  background: currentColor;
  border-color: transparent;
}
</style>

<style scoped>
h3 {
  font-size: 1.25rem;
  font-weight: bold;
  margin-top: 3rem;
}

.gallery {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.75rem;
  max-width: 600px;
}

@media (max-width: 500px) {
  .gallery {
    grid-template-columns: 1fr;
  }
}
</style>
