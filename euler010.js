// @ts-check

// The sum of the primes below 10 is 2 + 3 + 5 + 7 = 17.
// Find the sum of all the primes below two million.

const sieve = require("./utils/sieve");

/**
 *
 * @param {number} n
 * @returns {number}
 */
function euler010(n) {
  return sieve(n).reduce((a, b) => a + b);
}

console.log(euler010(2_000_000));
