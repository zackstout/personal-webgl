<script setup lang="ts">
// An intro to fragment shaders: what they are, thinking from one pixel's point of view, and why it's worth it.
// Outline:
// 1. Shapes and skins: vertex and fragment shaders. A fragment shader's one job: a color, as a vec4.
// 2. A circle the familiar ways (Canvas 2D, SVG, CSS), then as a shader: each pixel checks its distance.
// 3. Animation the familiar ways (CSS, requestAnimationFrame), then as a shader: time is one more input.
// 4. Why bother: speed. The Mandelbrot set, and a live race against Canvas 2D.
// How this site's own backgrounds work is a separate post: src/posts/painting/PaintingPost.vue.
import ShaderDemo from "./ShaderDemo.vue";
import ColorVector from "./ColorVector.vue";
import CircleWays from "./CircleWays.vue";
import AnimateWays from "./AnimateWays.vue";
import MandelbrotRace from "./MandelbrotRace.vue";
import Footnote from "../../components/blog/Footnote.vue";
import { fullView, mandelbrotShader } from "./mandelbrot";

const circle = `
uniform vec2 uResolution;

void main() {
  // Where this pixel is, in canvas heights
  // from the bottom left corner
  vec2 p = gl_FragCoord.xy / uResolution.y;
  vec2 center = vec2(0.5 * uResolution.x / uResolution.y, 0.5);

  // The one question this pixel asks:
  // how far am I from the center?
  float d = distance(p, center);

  vec3 gold = vec3(1.0, 0.75, 0.2);
  vec3 navy = vec3(0.08, 0.1, 0.2);
  gl_FragColor = vec4(d < 0.3 ? gold : navy, 1.0);
}`;

// The same circle, with one line changed: what the pixel does with its distance
const withDistance = (line: string, comment: string) => `
uniform vec2 uResolution;

void main() {
  vec2 p = gl_FragCoord.xy / uResolution.y;
  vec2 center = vec2(0.5 * uResolution.x / uResolution.y, 0.5);
  float d = distance(p, center);

  vec3 gold = vec3(1.0, 0.75, 0.2);
  vec3 navy = vec3(0.08, 0.1, 0.2);
  // ${comment}
  ${line}
  gl_FragColor = vec4(mix(navy, gold, k), 1.0);
}`;

const circleVariants = [
  { label: "Circle", code: circle },
  { label: "Soft edge", code: withDistance("float k = 1.0 - smoothstep(0.25, 0.35, d);", "Fade to navy between 0.25 and 0.35 away") },
  { label: "Glow", code: withDistance("float k = clamp(0.03 / d, 0.0, 1.0);", "Brightest at the center, falling off with distance") },
  { label: "Rings", code: withDistance("float k = step(0.0, sin(d * 60.0));", "Gold wherever sin(distance) is above 0") },
];

const withTime = (body: string) => `
uniform vec2 uResolution;
uniform float uTime;

void main() {
  vec2 p = gl_FragCoord.xy / uResolution.y;
  vec2 center = vec2(0.5 * uResolution.x / uResolution.y, 0.5);
  vec3 gold = vec3(1.0, 0.75, 0.2);
  vec3 navy = vec3(0.08, 0.1, 0.2);
${body}
}`;

const timeVariants = [
  {
    label: "Pulse",
    code: withTime(`
  // The radius depends on the time, so every
  // pixel's answer changes from frame to frame
  float radius = 0.3 + 0.067 * sin(uTime * 2.0);
  float d = distance(p, center);
  gl_FragColor = vec4(d < radius ? gold : navy, 1.0);`),
  },
  {
    label: "Orbit",
    code: withTime(`
  // Move the center instead: around a circle, once every π seconds
  center += 0.25 * vec2(cos(uTime * 2.0), sin(uTime * 2.0));
  float d = distance(p, center);
  gl_FragColor = vec4(d < 0.15 ? gold : navy, 1.0);`),
  },
  {
    label: "Ripples",
    code: withTime(`
  // Rings that travel outward: subtract the time
  // from the distance before taking the sine
  float d = distance(p, center);
  float wave = 0.5 + 0.5 * sin(d * 40.0 - uTime * 4.0);
  // Fade the ripples out toward the edges
  wave *= 1.0 - smoothstep(0.1, 0.9, d);
  gl_FragColor = vec4(mix(navy, gold, wave), 1.0);`),
  },
];

const mandelbrot = mandelbrotShader(fullView);
</script>

<template>
  <div class="sh flex flex-col space-y-8 mb-8">
    <p>Let's talk about shaders. They open up graphical possibilities that feel unbelievable from the perspective of the more common ways of drawing on the web. They feel like a superpower.</p>

    <p>Shaders typically arise in the context of 3D graphics. The basic mental model is that you have shapes (3D objects with 2D surfaces) that are positioned in an ambient 3D space. Think of their surfaces like their skins.</p>

    <p>There are two types of shaders, straddling this distinction: vertex shaders operate on the underlying shape or model, and fragment shaders operate on the "skins" that wrap their bodies.</p>

    <p>Both are deeply interesting, but I have gravitated toward fragment shaders. Many of my experiments involve a simple plane sitting in space, wrapped with a surface that is controlled by my fragment shader, with a camera positioned to view it from above. (That's how the background behind this page is drawn, too.)</p>

    <h3>One job: pick a color</h3>

    <p>How does a fragment shader work? It has a single job: for every "fragment" within the skin, determine what color it should render with. Color is represented with a 4-dimensional vector, containing values between 0 and 1 representing the Red, Green, Blue, and Alpha channels.</p>

    <ColorVector>
      A color as a shader writes it: a <code>vec4</code> of red, green, blue and alpha, each from 0 to 1. Alpha is
      opacity: lower it and the checkerboard behind shows through. A color picker says the same thing in hex, with
      each channel from 0 to 255.
    </ColorVector>

    <p>Think of a fragment as basically being a very small piece of the surface or skin you're "drawing" onto. If the camera is facing a flat plane head-on, this will basically end up being a pixel on the screen, which is another helpful way to think about it.<Footnote>Where the two part ways: a fragment is a candidate for a pixel. When shapes overlap, several fragments can land on the same pixel, and the ones hidden behind the others are thrown away. With antialiasing, one pixel's color can blend more than one. For a single flat plane facing the camera, like the demos here, it's one fragment per pixel.</Footnote></p>

    <p>The strange conceptual leap you have to make is that you are now operating from the perspective of a single piece within the whole. You're going to end up drawing the whole thing, but you have to think from a more local perspective.</p>

    <p>Inside a fragment shader, the principal info that you receive and can operate with is a set of coordinates that tell you where you are, within the overall surface.</p>

    <h3>Drawing a circle</h3>

    <p>Think about how you would draw a circle using the more common and familiar APIs of web graphics.</p>

    <CircleWays>
      Three familiar ways to draw the same circle. Each one describes the circle as a whole: its center, its radius, its
      color. The browser works out which pixels that covers.
    </CircleWays>

    <p>Now think about how we would draw a circle using a fragment shader. What does each individual "fragment" need to care about? Its distance from the circle's center, of course.</p>

    <p>How does that look in the language of the fragment shader? It's written in GLSL, a small language that looks a lot like C. The code below runs once for every pixel in the picture above it. <code>gl_FragCoord</code> is the pixel it's running for, and <code>uResolution</code> is the size of the canvas, which the page passes in.<Footnote>The demos use WebGL 1, where a shader hands back its color by writing to <code>gl_FragColor</code>. In WebGL 2, you declare an output of your own instead, with a line like <code>out vec4 color;</code>, and write to that.</Footnote></p>

    <ShaderDemo :variants="circleVariants">
      There's no circle anywhere in this code: no center and radius handed to a drawing function. Each pixel measures
      its own distance from a point and picks gold or navy. The circle is what all of those separate decisions add up
      to. The other tabs change one line: what the pixel does with its distance.
    </ShaderDemo>

    <p>Well, that's pretty strange. And there's <b>plenty more</b> to explore in terms of the purely spatial effects that we can achieve.</p>

    <h3>Moving it</h3>

    <p>But what about temporal effects? How do we animate anything in this new paradigm?</p>

    <p>Similarly to the spatial case, we have to adopt a more local perspective than we are accustomed to. The pattern is that, as a fragment shader receives info about which coordinate is being represented, it can also receive info about the current "time", represented as a single number.</p>

    <p>Within the shader, we operate on this number to advance the graphical state. This can end up looking and feeling kind of strange, similar to the spatial case.</p>

    <p>Let's think about the traditional APIs for animating something on the web.</p>

    <AnimateWays>
      CSS describes the change and lets the browser play it. With <code>requestAnimationFrame</code>, our code redraws the
      whole circle each frame at its new size. Either way, we're still thinking about the circle as one thing that
      changes.
    </AnimateWays>

    <p>Now let's look at how to accomplish some of those effects with a fragment shader.</p>

    <ShaderDemo :variants="timeVariants" animated>
      The page passes in one more number, <code>uTime</code>, the seconds since the shader started. Every pixel gets
      the same time, and reworks its answer from it, every frame. The pulse is the same one as above, but nothing
      "grows": each pixel just finds a different answer to the same question. The ripples would be hard to draw any
      other way, and here they take one line.
    </ShaderDemo>

    <h3>Why bother?</h3>

    <p>So... that's also kind of weird. Why would we subject ourselves to this shift in perspective?</p>

    <p>Because we can do <a href="https://github.com/zackstout/three-shaders">weird and cool stuff</a> that we couldn't otherwise do. And because it's fast. Really, really fast.</p>

    <p>The first thing I rendered on my own when I was starting out with fragment shaders (beyond following tutorials) was the <a href="https://en.wikipedia.org/wiki/Mandelbrot_set">Mandelbrot set</a>. Its structure lends itself superbly to highlighting the advantages of fragment shaders.</p>

    <p>Here's how it's built. Every point on the plane stands for a complex number, <i>c</i>. Start with <i>z</i> = 0, and apply one step over and over: <i>z</i> becomes <i>z</i><sup>2</sup> + <i>c</i>. For some points, <i>z</i> stays small forever. For others, it eventually races off toward infinity (once it's more than 2 away from zero, it never comes back).<Footnote>Here's why. Say <i>z</i> is more than 2 away from zero, and at least as far out as <i>c</i>. Then |<i>z</i><sup>2</sup> + <i>c</i>| ≥ |<i>z</i>|<sup>2</sup> − |<i>c</i>| ≥ |<i>z</i>|<sup>2</sup> − |<i>z</i>| = |<i>z</i>|(|<i>z</i>| − 1). Since |<i>z</i>| − 1 is more than 1, the next <i>z</i> is farther out still, so the same holds at every step after, and the distance grows without limit. If <i>c</i> itself is more than 2 away, the first step lands on <i>z</i> = <i>c</i>, and the same argument takes over from there.</Footnote> The points that stay small are the Mandelbrot set. Color the rest by how many steps they took to escape, and the edge of the set lights up with endless detail.</p>

    <p>Now look at that recipe from one pixel's point of view. It needs to know where it is, and nothing else: not its neighbors, not what was drawn before. It runs the same short loop as every other pixel, and picks a color. That's exactly the shape of problem a fragment shader is built for. And a graphics card has thousands of small processors, so it can work on thousands of pixels at once.</p>

    <ShaderDemo :variants="[{ label: 'Mandelbrot', code: mandelbrot }]" :ratio="1.5">
      Each pixel runs this loop up to 200 times. The black region is the set itself: the points that never escaped.
    </ShaderDemo>

    <p>Years ago, I implemented the Mandelbrot set with the Canvas 2D API. The performance was... not good. I think it took seven seconds to render one laptop-size frame.</p>

    <p>Computers and browsers have gotten a lot faster since then, so let's race them fairly, on your machine. Below is a deep zoom into the set's edge, where most pixels need hundreds of steps. On the left, the shader draws it. On the right, the same math in plain JavaScript draws it for Canvas 2D, one pixel at a time.</p>

    <MandelbrotRace>
      Both sides draw the same view, at the same size, with the same 1,000-step limit and the same colors. The page
      freezes while the Canvas 2D version runs, because it's using the same thread the page needs to respond.
    </MandelbrotRace>

    <p>That's the superpower: the same arithmetic, spread across the whole graphics card at once. Every page on this site has a fragment shader behind it, and the button in the header switches between them.</p>
  </div>
</template>

<!-- Shared by the post's demos -->
<style>
.sh {
  --diagram-bg: rgba(10, 10, 14, 0.82);
  --diagram-border: rgba(255, 255, 255, 0.12);
}

:root[data-mode="light"] .sh {
  --diagram-bg: rgba(255, 255, 255, 0.88);
  --diagram-border: rgba(0, 0, 0, 0.12);
}

.sh .diagram {
  max-width: 600px;
  padding: 0.75rem;
  border-radius: 0.375rem;
  background: var(--diagram-bg);
  border: 1px solid var(--diagram-border);
}

.sh .diagram figcaption {
  margin-top: 0.75rem;
  font-size: 0.8rem;
  line-height: 1.5;
  opacity: 0.85;
}

.sh .diagram pre.code-block {
  max-width: 100%;
  margin-bottom: 0;
}

.sh .tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-bottom: 0.6rem;
}

.sh .tab {
  padding: 0.15rem 0.7rem;
  font-size: 0.8rem;
  border-radius: 0.25rem;
  border: 1px solid color-mix(in srgb, currentColor 30%, transparent);
  background: color-mix(in srgb, currentColor 4%, transparent);
}

.sh .tab:hover {
  background: color-mix(in srgb, currentColor 12%, transparent);
}

.sh .tab.active {
  border-color: currentColor;
  background: color-mix(in srgb, currentColor 16%, transparent);
}

.sh .tab:disabled {
  opacity: 0.6;
  cursor: progress;
}
</style>

<style scoped>
h3 {
  font-size: 1.25rem;
  font-weight: bold;
  margin-top: 3rem;
}
</style>
