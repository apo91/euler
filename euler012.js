// @ts-check

const sieve = require("./utils/sieve");
const factorization = require("./utils/factorization");

function* generateTriangleNumbers(n = Infinity) {
  let s = 0;
  for (let i = 1; i < n; i++) {
    s += i;
    yield s;
  }
}

function euler012() {
  const primes = sieve(1_000);
  for (const n of generateTriangleNumbers()) {
    if (factorization.computeDivisorsCount(n, primes) > 500) {
      return n;
    }
  }
}

console.log(euler012());
