// @ts-check

// The following iterative sequence is defined for the set of positive integers:
// n → n/2 (n is even)
// n → 3n + 1 (n is odd)
// Using the rule above and starting with 13, we generate the following sequence:
// 13 → 40 → 20 → 10 → 5 → 16 → 8 → 4 → 2 → 1
// It can be seen that this sequence (starting at 13 and finishing at 1) contains 10 terms. Although it has not been proved yet (Collatz Problem),
// it is thought that all starting numbers finish at 1.
// Which starting number, under one million, produces the longest chain?
// NOTE: Once the chain starts the terms are allowed to go above one million.

/**
 *
 * @param {number} n
 * @param {number[]} [cache]
 * @returns {number}
 */
function collatzSequenceLength(n, cache = null) {
  let len = 1;
  while (n !== 1) {
    n = n % 2 === 0 ? n / 2 : n * 3 + 1;
    if (cache && cache[n]) {
      return len + cache[n];
    }
    len += 1;
  }
  return len;
}

function euler014() {
  const N = 1_000_000;
  let maxSequenceLength = 1;
  let maxSequenceStart = 1;
  const cache = new Array(N).fill(0);
  for (let i = 1; i < N; i++) {
    const sequenceLength = collatzSequenceLength(i, cache);
    cache[i] = sequenceLength;
    if (sequenceLength > maxSequenceLength) {
      maxSequenceLength = sequenceLength;
      maxSequenceStart = i;
    }
  }
  return maxSequenceStart;
}

console.log(euler014());
