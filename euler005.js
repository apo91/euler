// @ts-check

// Smallest multiple
// 2520 is the smallest number that can be divided by each of the numbers from 1 to 10 without any remainder.
// What is the smallest positive number that is evenly divisible by all of the numbers from 1 to 20?

const sieve = require("./utils/sieve");
const range = require("./utils/range");

/**
 *
 * @param {number} n
 * @returns {Map<number, number>}
 */
function computeFactorizationCoeffs(n, primes) {
  const result = new Map();
  const relevantPrimes = primes.filter(p => p <= n);
  for (const prime of relevantPrimes) {
    let x = n;
    let k = 0;
    while (x > 0) {
      if (x % prime === 0) {
        k++;
        x = ~~(x / prime);
      } else {
        break;
      }
    }
    result.set(prime, k);
  }
  return result;
}

/**
 *
 * @param {number[]} numbers
 * @returns {number}
 */
function smallestEvenlyDivisible(numbers) {
  const max = numbers.reduce((a, b) => Math.max(a, b));
  const primes = sieve(max);
  const factorizationCoeffs = numbers.map(x =>
    computeFactorizationCoeffs(x, primes)
  );
  const resultCoeffs = new Map();
  for (const prime of primes) {
    let maxCoeff = 0;
    for (let i = 0; i < factorizationCoeffs.length; i++) {
      const coeff = factorizationCoeffs[i].get(prime) || 0;
      maxCoeff = Math.max(coeff, maxCoeff);
    }
    resultCoeffs.set(prime, maxCoeff);
  }
  let result = 1;
  for (const prime of primes) {
    result *= Math.pow(prime, resultCoeffs.get(prime));
  }
  return result;
}

function euler005() {
  const numbers = range(1, 20);
  return smallestEvenlyDivisible(numbers);
}

console.log(euler005());
