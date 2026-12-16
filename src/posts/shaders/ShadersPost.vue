<script setup lang="ts">
// Depths, alongside the Shader Backgrounds project card.
// A full draft is in notes/depths-shader-post-draft.md, ready to port:
// How it works (uniforms, no animation unless you scroll), three rules for staying out of the way,
// then one section per theme (Crosses, Topography, Dither, Truchet, Moiré), shipping some and keeping some,
// and a closing "what I'm looking for".
</script>

<template>
  <div class="flex flex-col space-y-8 mb-8">
    <p>Let's talk about shaders. They open up many graphical possibilities that feel unbelievable from the perspective of the more common web-based graphics practices. They feel like a superpower.</p>

    <p>Shaders typically arise in the context of 3d graphics. The basic mental model is that you have shapes -- 3d objects with 2d surfaces -- that are positioned in an ambient 3d space. Think of their surfaces like their skins.</p>

    <p>There are two types of shaders, straddling this distinction: vertex shaders operate on the underlying shape or model, and fragment shaders operate on the "skins" that wrap their bodies.</p>

    <p>Both are deeply interesting, but I have gravitated toward fragment shaders. Many of my experiments involve a simple plane sitting in space, wrapped with a surface that is controlled by my fragment shader, with a camera positioned to view it from above.</p>

    <p>How does a fragment shader work? It has a single job: for every "fragment" within the skin, determine what color it should render with. Color is represented with a 4-dimensional vector, containing values between 0 and 1 representing the Red, Green, Blue, and Alpha channels.</p>

    <p>TODO: quick rendering of a 4d vector with 4 channels, maybe with a color picker on the side</p>

    <p>Think of a fragment as basically being a very small piece of the surface or skin you're "drawing" onto. If the camera is facing a flat plane head-on, this will basically end up being a pixel on the screen, which is another helpful way to think about it.</p>

    <p>The strange conceptual leap you have to make is that, you are now operating from the perspective of a single piece within the whole. You're going to end up drawing the whole thing, but you have to think from a more local perspective.</p>

    <p>Inside a fragment shader, the principal info that you receive and can operate with is a set of coordinates that tell you where you are, within the overall surface.</p>

    <p>Think about how you would draw a circle using the more common and familiar APIs of web graphics.</p>

    <p>TODO: show how to do this with canvas2d, svg, maybe also css</p>

    <p>Now think about how we would draw a circle using a fragment shader. What does each individual "fragment" need to care about? Its distance from the circle's center, of course.</p>

    <p>How does that look in the language of the fragment shader?</p>

    <p>TODO: show how it looks</p>

    <p>Well, that's pretty strange. And there's <b>plenty more</b> to explore in terms of the purely spatial effects that we can achieve.</p>

    <p>But what about temporal effects? How do we animate anything in this new paradigm?</p>

    <p>Similarly to the spatial case, we have to adopt a more local perspective that we are accustomed to. The pattern is that, as a fragment shader receives info about which coordinate is being represented, it can also receive info about the current "time", reprsented as a single number.</p>

    <p>Within the shader, we operate on this number to advance the graphical state. This can end up looking and feeling kind of strange, similar to the spatial case.</p>

    <p>Let's think about the traditional APIs for animating something on the web.</p>

    <p>TODO: DO SO</p>

    <p>Now let's look at how to accomplish some of those effects with a fragment shader.</p>

    <p>TODO: DO SO</p>
  </div>
</template>
