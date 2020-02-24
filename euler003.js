// The prime factors of 13195 are 5, 7, 13 and 29.
// What is the largest prime factor of the number 600851475143 ?

function sieve(n) {
  const buff = new Uint8Array(n);
  buff[0] = 1;
  buff[1] = 1;
  let pivot = 0;
  while (true) {
    while (buff[pivot] === 1) {
      pivot++;
      if (pivot >= n) {
        const result = [];
        for (let i = 0; i < n; i++) {
          if (buff[i] === 0) {
            result.push(i);
          }
        }
        return result;
      }
    }
    for (let i = pivot * 2; i < n; i += pivot) {
      buff[i] = 1;
    }
    pivot += 1;
  }
}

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
