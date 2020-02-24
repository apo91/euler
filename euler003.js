// The prime factors of 13195 are 5, 7, 13 and 29.
// What is the largest prime factor of the number 600851475143 ?

const sieve = require("./utils/sieve");

function euler003() {
  const x = 600_851_475_143;
  let n = 1_000_000;
  while (true) {
    console.log(`Trying for n = ${n}`);
    const primes = sieve(n);
    const factors = primes.filter(p => x % p === 0);
    const product = factors.reduce((a, b) => a * b);
    if (product === x) {
      console.log("Factorization found:");
      console.log(factors);
      return factors[factors.length - 1];
    }
    n *= 2;
  }
}

console.log(euler003());
