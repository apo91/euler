// @ts-nocheck

// 2^15 = 32768 and the sum of its digits is 3 + 2 + 7 + 6 + 8 = 26.
// What is the sum of the digits of the number 2^1000?

function euler016() {
  let n = 1n;
  for (let i = 0; i < 1000; i++) {
    n *= 2n;
  }
  return n
    .toString()
    .split("")
    .map(Number)
    .reduce((a, b) => a + b);
}

console.log(euler016());
