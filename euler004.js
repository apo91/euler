// A palindromic number reads the same both ways. The largest palindrome made from the product of two 2-digit numbers is 9009 = 91 × 99.
// Find the largest palindrome made from the product of two 3-digit numbers.

function isPalindrome(x) {
  const digits = new Uint8Array(6);
  let j = 0;
  for (let i = 0; i < 6; i++) {
    digits[i] = x % 10;
    x = ~~(x / 10);
    if (x === 0) {
      j = i;
      break;
    }
  }
  const n = Math.ceil(j / 2);
  for (let i = 0; i < 3 && i < n; i++) {
    if (digits[i] !== digits[j - i]) {
      return false;
    }
  }
  return true;
}

function euler004() {
  let bestProduct = 0;
  let bestSolution = null;
  // iterations = (999 - 99 + 1) * (999 - 99) / 2 = 405450
  for (i = 999; i > 99; i--) {
    for (j = i; j > 99; j--) {
      const product = i * j;
      if (isPalindrome(product)) {
        if (product > bestProduct) {
          bestProduct = product;
          bestSolution = [i, j, product];
        }
      }
    }
  }
  return bestSolution;
}

console.log(euler004());
