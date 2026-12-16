<script setup lang="ts">
// Bayes' theorem, probability, and why our intuition gets it wrong.
// Home page tie-in (notes/site-progress.md): Mountains, learning and the climb. Updating beliefs as
// evidence arrives is what learning is.
//
// Outline:
// 1. A puzzle intuition fails: a rare condition (say 1 in 100), a test that catches 90% of cases and
//    false-alarms 9% of the time. You test positive: how worried should you be? Most people say about
//    90%. The answer is about 9%.
// 2. Count people, not percentages (Gigerenzer's "natural frequencies"). Of 1,000 people, 10 have it and
//    9 of them test positive; of the 990 who don't, about 89 test positive anyway. So 9 of 98 positives
//    are real. Interactive: a grid of 1,000 dots, with sliders for the base rate, hit rate and false alarms.
// 3. The theorem falls out of the picture: P(A | B) = P(B | A) · P(A) / P(B). Name the parts:
//    prior, likelihood, evidence, posterior.
// 4. Base rate neglect: the mistake in (1) is ignoring how rare the condition was to begin with.
// 5. Updating: today's posterior is tomorrow's prior. Test positive twice and the 9% climbs.
//    The odds form makes this one multiplication per clue: posterior odds = prior odds × likelihood ratio.
// 6. Close on learning: you never jump straight to certainty, and strong priors take strong evidence.
//
// Notes:
// - Maybe Monty Hall as a second puzzle, or as a footnote. It's well-worn, so only if the picture adds something.
// - Check the numbers in (1) and (2) before publishing, and keep them the same in the text and the demo.
// - Keep the math light: the dot grid should carry the argument, with the formula as a summary of it.
</script>

<template>
  <div class="flex flex-col space-y-8 mb-8">
    <p>Draft.</p>
  </div>
</template>
