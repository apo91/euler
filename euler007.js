// @ts-check

// By listing the first six prime numbers: 2, 3, 5, 7, 11, and 13, we can see that the 6th prime is 13.
// What is the 10 001st prime number?

const sieve = require("./utils/sieve");

function approximateSieveSize(n) {
  // https://en.wikipedia.org/wiki/Prime_number_theorem
  return ~~(n * Math.log(n) + n * Math.log(Math.log(n)));
}

function euler007() {
  const primes = sieve(approximateSieveSize(10001));
  return primes[10001 - 1];
}

console.log(euler007());
