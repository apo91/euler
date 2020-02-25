// @ts-check

/**
 *
 * @param {number} n
 * @param {number[]} sortedPrimes
 * @returns {Map<number, number>}
 */
function computeFactorizationCoeffs(n, sortedPrimes) {
  const result = new Map();
  for (const prime of sortedPrimes) {
    if (prime > n) break;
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
 * @param {number} n
 * @param {number[]} sortedPrimes
 * @returns {number}
 */
function computeDivisorsCount(n, sortedPrimes) {
  const coeffs = computeFactorizationCoeffs(n, sortedPrimes);
  return Array.from(coeffs.values(), x => x + 1).reduce((a, b) => a * b, 1);
}

module.exports.computeFactorizationCoeffs = computeFactorizationCoeffs;
module.exports.computeDivisorsCount = computeDivisorsCount;
