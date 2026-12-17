<script setup lang="ts">
// Advent of Code 2024, Day 13 (advent-of-code-2024/13/solution.js)
// Outline (see notes/01-aoc-blog-post-candidates.md):
// 1. The puzzle: two buttons move the claw by fixed vectors A and B; reach the prize in the fewest tokens.
// 2. It's a 2×2 linear system: a·A + b·B = P. Picture it as two lines meeting at one point.
// 3. Cramer's rule: a and b as ratios of determinants (areas of parallelograms).
// 4. Only whole presses count: check detA % det === 0 rather than rounding floats.
// 5. Part 2 adds 10 trillion to the prize, which kills any search, but Cramer's rule doesn't care.
import CodeBlock from "../../components/blog/CodeBlock.vue";
import Footnote from "../../components/blog/Footnote.vue";
import Matrix from "../../components/blog/Matrix.vue";
import CramerDiagram from "./CramerDiagram.vue";
import EuclidDiagram from "./EuclidDiagram.vue";
import CramerWalkthrough from "./CramerWalkthrough.vue";

// Matrix cells, colored to match the diagrams: button A blue, button B pink, the prize C gold
const A = (s: string | number) => `<span class="va">${s}</span>`;
const B = (s: string | number) => `<span class="vb">${s}</span>`;
const C = (s: string | number) => `<span class="vc">${s}</span>`;
const a1 = A("a<sub>1</sub>"), a2 = A("a<sub>2</sub>");
const b1 = B("b<sub>1</sub>"), b2 = B("b<sub>2</sub>");
const c1 = C("c<sub>1</sub>"), c2 = C("c<sub>2</sub>");

const exampleInput = `
Button A: X+94, Y+34
Button B: X+22, Y+67
Prize: X=8400, Y=5400`;

const solutionCode = `
// Buttons A and B and the prize C, each as an [x, y] pair
function tokens([a1, a2], [b1, b2], [c1, c2]) {
  const det = a1 * b2 - b1 * a2;
  const detX = c1 * b2 - b1 * c2;
  const detY = a1 * c2 - c1 * a2;

  // Only whole presses count. Check divisibility rather than rounding floats.
  // (If det is 0, both remainders are NaN, so this skips the machine too.)
  if (detX % det !== 0 || detY % det !== 0) return 0;

  const x = detX / det;
  const y = detY / det;
  if (x < 0 || y < 0) return 0;

  // Pressing A costs 3 tokens, and B costs 1
  return 3 * x + y;
}

// Part 2 moves every prize 10 trillion units further away. Same formula, same speed,
// and the products stay well inside JavaScript's safe integers.
const far = ([c1, c2]) => [c1 + 10_000_000_000_000, c2 + 10_000_000_000_000];
const partTwo = machines.reduce((sum, { a, b, prize }) => sum + tokens(a, b, far(prize)), 0);`;
</script>

<template>
  <div class="cramer flex flex-col space-y-8 mb-8">
    <p>I'd like to share <a href="https://adventofcode.com/2024/day/13">a problem from Advent of Code</a> that has a particularly elegant solution. Then I'll dive into why I find the solution so beautiful.</p>

    <p>In this problem, we are given a list of "claw machines". They look like this:</p>

    <CodeBlock :code="exampleInput" lang="text" />

    <p>Each machine has two buttons, and each button adds a certain <code>{x, y}</code> value to a running counter. Our goal is to reach the target <code>{x, y}</code> goal, with some combination of button presses.</p>

    <p>This sounds suspiciously like a <a href="https://en.wikipedia.org/wiki/System_of_linear_equations">system of linear equations</a>. We are asking whether there is some combination of the inputs that can produce the output. Or in other words, whether there is some combination of <code>x</code> and <code>y</code> such that the equation <code>Ax + By = C</code> holds.</p>

    <p>But recall that A and B are themselves two-dimensional; it helps to think of them as coordinates, or vectors, in the plane.</p>

    <p>So what we really have is a system of two equations in two unknowns:</p>

    <div class="eq">
      <span class="system">
        <span><span class="va">94</span>x</span><span>+</span><span><span class="vb">22</span>y</span><span>=</span><span class="vc">8400</span>
        <span><span class="va">34</span>x</span><span>+</span><span><span class="vb">67</span>y</span><span>=</span><span class="vc">5400</span>
      </span>
    </div>

    <p>Consider the button press actions again explicitly as vectors in the plane. Consider the region of possible targets that we could hit, with any combination of our inputs.</p>

    <p>That region is a broad (infinitely expanding) parallelogram -- or in this case, we are really only concerned with the "grid points" inside this parallelogram, that correspond to perfect integer combinations of our inputs. (You can't press a button π times. Nor can you press it <code>-1</code> times.)</p>

    <CramerDiagram :layers="['lattice']" readout="reach" :labels="false">
      The shaded wedge is everything between A and B, and each dot is a whole number of presses of A plus a whole number of
      presses of B. Drag the prize C around: it's reachable only when it lands on a dot.
    </CramerDiagram>

    <p>Now think about what it means for a goal to be reachable. That means there will exist a perfect parallelogram of the following form, within the broader allowed space.</p>

    <CramerDiagram :layers="['lattice', 'target']" readout="reach">
      Pressing A x times reaches xA, and pressing B y times reaches yB. The dashed parallelogram with those two sides has the prize C
      as its far corner. When C is reachable, its corners all land on dots.
    </CramerDiagram>

    <p>At this point you are probably wondering to yourself: so what? What could this shape have to do with solving the problem? The answer, we will find, is: everything.</p>

    <p>Here's the thing to hold onto. The dashed parallelogram's side along A is just A stretched by some scaling factor x, and its side along B is B stretched by some factor y. Those scaling factors are exactly the numbers of button presses we're after. So our whole goal is to find them: how many copies of A does it take to make that side? Keep that question in mind, because the answer will turn up later, hiding in the areas of parallelograms.</p>

    <p>Recall our system of equations from above, this time with letters in place of the numbers:</p>

    <div class="eq">
      <span class="system">
        <span><span class="va">a<sub>1</sub></span>x</span><span>+</span><span><span class="vb">b<sub>1</sub></span>y</span><span>=</span><span class="vc">c<sub>1</sub></span>
        <span><span class="va">a<sub>2</sub></span>x</span><span>+</span><span><span class="vb">b<sub>2</sub></span>y</span><span>=</span><span class="vc">c<sub>2</sub></span>
      </span>
    </div>

    <p class="eq-note">
      Button <span class="va">A</span> moves the claw by (<span class="va">a<sub>1</sub></span>, <span class="va">a<sub>2</sub></span>),
      button <span class="vb">B</span> by (<span class="vb">b<sub>1</sub></span>, <span class="vb">b<sub>2</sub></span>), and the prize
      <span class="vc">C</span> sits at (<span class="vc">c<sub>1</sub></span>, <span class="vc">c<sub>2</sub></span>).
    </p>

    <p>Notice that we can represent this more compactly as an <a href="https://en.wikipedia.org/wiki/Augmented_matrix">augmented matrix</a>:</p>

    <div class="eq">
      <Matrix :rows="[[a1, b1, c1], [a2, b2, c2]]" augmented />
    </div>

    <p>At this point, we introduce what first appears as a trick -- dark magic -- an incantation from the annals of linear algebra.</p>

    <p><a href="https://en.wikipedia.org/wiki/Cramer%27s_rule">Cramer's Rule</a> provides a shortcut for solving systems of equations like ours:</p>

    <div class="eq">
      <span>x = <span class="frac"><span>det(M<sub>x</sub>)</span><span>det(M)</span></span></span>
      <span>y = <span class="frac"><span>det(M<sub>y</sub>)</span><span>det(M)</span></span></span>
    </div>

    <p>To understand what this says, we need to know two things: (1) what is a determinant? and (2) what is meant by M<sub>x</sub> and M<sub>y</sub>?</p>

    <p>The second question is easier: this means the matrix you get when you substitute the final column in for one of the input columns.</p>

    <div class="eq">
      <span>M = <Matrix :rows="[[a1, b1], [a2, b2]]" /></span>
      <span>M<sub>x</sub> = <Matrix :rows="[[c1, b1], [c2, b2]]" /></span>
      <span>M<sub>y</sub> = <Matrix :rows="[[a1, c1], [a2, c2]]" /></span>
    </div>

    <p>The determinant is a more complicated and richer concept, but there is one very salient fact about it in this context: it represents the area of a parallelogram that is spanned by two vectors.<Footnote>Strictly, a <i>signed</i> area: positive if the second vector turns counterclockwise from the first, negative if it turns clockwise. That sign does real work here. When the prize lies outside the wedge between A and B, at least one of det(M<sub>x</sub>) and det(M<sub>y</sub>) has the opposite sign from det(M), and Cramer's rule hands back a negative number of presses. That's what the <code>x &lt; 0 || y &lt; 0</code> check in the code below catches.</Footnote></p>

    <p>So this value, the determinant, written <Matrix :rows="[[A('a'), B('b')], [A('c'), B('d')]]" det />, encodes the area of the following parallelogram, spanned by the matrix's two columns:</p>

    <CramerDiagram :layers="['unit']" readout="area" zoom />

    <p>The determinant is quick to compute; in the case of 2x2 matrices, the answer is <code>ad − bc</code>. We can take that on faith; the important thing is that it gives us the promised shortcut to solving our initial problem.</p>

    <p>We simply represent each system of equations as an augmented matrix, and then apply Cramer's rule to very quickly find our answers.<Footnote>Unless det(M) is 0. That happens when A and B point along the same line, so the parallelogram between them is flat. Then there's either no solution or infinitely many, and Cramer's rule can't tell you which. As far as I know, the puzzle never hands you a machine like that, and the code below just skips one.</Footnote> For the example machine above:</p>

    <div class="eq worked">
      <span>det(M) = <Matrix :rows="[[A(94), B(22)], [A(34), B(67)]]" det /> = 94·67 − 22·34 = 5550</span>
      <span>x = <span class="frac"><span><Matrix :rows="[[C(8400), B(22)], [C(5400), B(67)]]" det /></span><span>5550</span></span> = <span class="frac"><span>444000</span><span>5550</span></span> = 80</span>
      <span>y = <span class="frac"><span><Matrix :rows="[[A(94), C(8400)], [A(34), C(5400)]]" det /></span><span>5550</span></span> = <span class="frac"><span>222000</span><span>5550</span></span> = 40</span>
    </div>

    <p>In code, that's a few multiplications per machine:</p>

    <CodeBlock :code="solutionCode" />

    <p>
      That's a tidied-up version. My original solution, as I wrote it on the day, is
      <a href="https://github.com/zackstout/advent-of-code-2024/blob/master/13/solution.js">on GitHub</a>.<Footnote>The puzzle's second part moves every prize 10 trillion units farther away. That rules out any search over button presses, but Cramer's rule doesn't care: it's the same few multiplications. The biggest products come to around 10<sup>15</sup>, still below 2<sup>53</sup> (about 9 × 10<sup>15</sup>), the limit up to which JavaScript numbers count every integer exactly.</Footnote>
    </p>

    <p>But something still feels mysterious. Where does Cramer's rule come from? Why does it work?</p>

    <p>The answer is deeply beautiful, and connects back to our parallelograms.</p>

    <p>Consider this diagram.</p>

    <CramerDiagram :layers="['unit', 'target']">
      Seven points. O is the origin. A and B are the two buttons, and A+B completes the gray parallelogram they span, whose area
      is det(M). C is the prize. xA and yB are where x presses of A and y presses of B take you, and they complete the larger,
      dashed parallelogram, whose far corner is C.
    </CramerDiagram>

    <!-- <p>Let's make sure we understand this before adding more.</p> -->

    <p>Now, consider what happens when we take the "substitution matrix" from Cramer's rule, for one of the inputs. That produces another parallelogram.</p>

    <CramerDiagram :layers="['unit', 'target', 'substitution']">
      M<sub>x</sub> has columns C and B, so it spans the gold parallelogram, with a new eighth corner at C+B. Its area is
      det(M<sub>x</sub>).
    </CramerDiagram>

    <p>Notice that we can add one more vertex to the diagram, completing another parallelogram.</p>

    <CramerDiagram :layers="['unit', 'target', 'substitution', 'sheared', 'copies']" readout="cramer">
      The ninth corner, xA+B, completes a second gold parallelogram, with sides xA and B. Both gold parallelograms stand on the
      same base, the side from O to B, and both lie between the same two dotted parallels: one through O, and one through xA
      and C. The thin lines show that the second is made of x copies of the gray one, so its area is x · det(M).
    </CramerDiagram>

    <p>And here, we invoke a gorgeous law proved by Euclid (<a href="https://mathcs.clarku.edu/~djoyce/elements/bookI/propI35.html"><i>Elements</i>, Book I, Proposition 35</a>): <i>Any two parallelograms on the same base and in the same parallels are equal in area.</i></p>

    <p>Why is that true? Here is a visual explanation that gives the idea of Euclid's proof:</p>

    <EuclidDiagram>
      The blue and pink parallelograms share the bottom side, and their tops lie on the same line. The two gold triangles are
      congruent: the right one is the left one, slid along by the length of the base. The dashed outline is the whole shape. Cut
      off the right triangle and the blue parallelogram is left; cut off the left one and the pink parallelogram is left. Same
      whole, same-sized piece removed, so the two areas are equal.
    </EuclidDiagram>

    <p>This lets us see that two of our parallelograms are equal in area to each other. One of them corresponds to our substitution matrix. The other perfectly represents the scaling factor that must be applied to the input vector in order to reach the goal. Which is precisely the ratio that we were seeking in the first place. Huzzah!</p>

    <div class="eq">
      <span>det(M<sub>x</sub>) = x · det(M)</span>
      <span>⟹</span>
      <span>x = <span class="frac"><span>det(M<sub>x</sub>)</span><span>det(M)</span></span></span>
    </div>

    <p>
      That was a lot of shapes, so let's bring back the full diagram and walk through the whole argument one more time, step by
      step. Each step shows only the pieces it talks about, and you can still drag A, B and C to check that it holds for any
      machine.
    </p>

    <CramerWalkthrough />

    <p>I find that to be a truly remarkable result. Cramer's rule falls directly out of the geometry of determinants. No magic required.</p>
  </div>
</template>

<!-- Not scoped: the diagram components read these colors too, and light mode is set on <html> -->
<style>
/* Shared by the post's equations and its diagrams */
.cramer {
  --vec-a: #60a5fa;
  --vec-b: #f472b6;
  --vec-c: #fbbf24;
  --diagram-bg: rgba(10, 10, 14, 0.82);
  --diagram-bg-solid: #0e0e12;
  --diagram-border: rgba(255, 255, 255, 0.12);
}

:root[data-mode="light"] .cramer {
  --vec-a: #2563eb;
  --vec-b: #db2777;
  --vec-c: #c2780a;
  --diagram-bg: rgba(255, 255, 255, 0.88);
  --diagram-bg-solid: #ffffff;
  --diagram-border: rgba(0, 0, 0, 0.12);
}
</style>

<style scoped>

/* Matrix cells are v-html, so the colors need :deep() */
.cramer :deep(.va) {
  color: var(--vec-a);
}

.cramer :deep(.vb) {
  color: var(--vec-b);
}

.cramer :deep(.vc) {
  color: var(--vec-c);
}

/* A displayed equation */
.eq {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 1em 2.5em;
  max-width: 600px;
  font-size: 1rem;
}

.eq.worked {
  flex-direction: column;
  align-items: flex-start;
  gap: 1.25em;
  font-size: 0.9rem;
}

.system {
  display: inline-grid;
  grid-template-columns: repeat(5, auto);
  gap: 0.25em 0.6em;
  text-align: right;
}

.frac {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  vertical-align: middle;
}

.frac > :first-child {
  border-bottom: 1px solid currentColor;
  padding: 0 0.3em 0.2em;
}

.frac > :last-child {
  padding: 0.2em 0.3em 0;
}

.eq-note {
  font-size: 0.8rem;
  opacity: 0.85;
  max-width: 600px;
}
</style>
