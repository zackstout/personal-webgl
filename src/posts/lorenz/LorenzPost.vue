<script setup lang="ts">
// The Lorenz attractor: chaos, simulation, and drawing it with WebGL.
//
// Outline:
// 1. Edward Lorenz's 1963 weather model: three variables, three equations.
//    dx/dt = σ(y − x), dy/dt = x(ρ − z) − y, dz/dt = xy − βz, classically σ = 10, ρ = 28, β = 8/3.
// 2. The story: rerunning a simulation from a printout rounded to three decimals (0.506 instead of
//    0.506127) gave a completely different forecast. Sensitive dependence on initial conditions, the
//    "butterfly effect" (his 1972 talk asked whether a butterfly in Brazil could set off a tornado in Texas).
// 3. Simulating it: Euler's method, a step at a time. What the step size does, and why RK4 is better.
//    In a chaotic system, numerical error grows the same way a nudge to the start does.
// 4. The strange attractor: bounded, never repeating, never crossing itself, a fractal with a dimension of
//    about 2.06.
// 5. Interactive: two particles starting a hair apart, following together and then splitting. Then
//    thousands at once.
// 6. On the GPU: keep each particle's position in a texture and step them all in a fragment shader, two
//    textures taking turns (ping-ponging, as in the cellular automata post). Link the shaders post.
//
// Notes:
// - Earlier version: ~/dev/personal/three-shaders/13-lorenz-attractor. It uses σ = 8 (not the classic 10),
//   ρ = 28, β = 8/3, and lays 500 particles along one trajectory, stepped with Euler's method on the CPU
//   with dt = 0.01. The three-shaders README links to it.
// - The Shader Backgrounds project card mentions "particles tracing a Lorenz attractor"; this post could
//   back that up.
// - Check the details of the 0.506 story and the butterfly talk's title against a source.
</script>

<template>
  <div class="flex flex-col space-y-8 mb-8">
    <p>Draft.</p>
  </div>
</template>
