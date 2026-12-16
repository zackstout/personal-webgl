<script setup lang="ts">
// Information theory: measuring surprise, and Shannon's limit on compression.
//
// Outline:
// 1. How much information is in a message? Twenty Questions: each yes/no answer is one bit, and a good
//    question splits the possibilities in half.
// 2. Surprise: an outcome with probability p carries −log₂ p bits. A fair coin flip is 1 bit; a
//    one-in-a-million event is about 20.
// 3. Entropy is the average surprise. A fair coin is 1 bit per flip; a coin that lands heads 90% of the
//    time is about 0.47. Predictable sources carry less information.
// 4. Encoding: fixed-length codes vs. variable-length ones. Morse code already gives common letters short
//    codes (E is a single dot). Prefix codes: no codeword starts another, so you can decode without separators.
// 5. Building the code: Shannon–Fano (split top-down) and Huffman (merge the two rarest, bottom-up;
//    provably optimal for symbol-by-symbol codes). Interactive: type some text and watch the tree build,
//    with each letter's code and the total bits vs. plain 8-bit ASCII.
// 6. Shannon's source coding theorem: on average, no code beats the entropy. Huffman comes within one bit
//    per symbol of it.
// 7. Maybe: Shannon's guessing game for English, and how much of it is redundant.
//
// Notes:
// - Huffman coding is in ~/dev/personal/programming-notes (21_templates/greedy.js lists it).
// - Use "Shannon encodings" carefully: Shannon coding, Shannon–Fano coding and Huffman coding are three
//   different things. Decide which ones the post covers.
// - Shannon's 1948 paper is "A Mathematical Theory of Communication". Link it.
</script>

<template>
  <div class="flex flex-col space-y-8 mb-8">
    <p>Draft.</p>
  </div>
</template>
