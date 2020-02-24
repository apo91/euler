// @ts-check

/**
 *
 * @param {number} n
 * @returns {number[]}
 */
function sieve(n) {
  const buff = new Uint8Array(n);
  buff[0] = 1;
  buff[1] = 1;
  let pivot = 0;
  while (true) {
    while (buff[pivot] === 1 && pivot < n) {
      pivot++;
    }
    if (pivot >= n) {
      const result = [];
      for (let i = 0; i < n; i++) {
        if (buff[i] === 0) {
          result.push(i);
        }
      }
      return result;
    }
    for (let i = pivot * 2; i < n; i += pivot) {
      buff[i] = 1;
    }
    pivot += 1;
  }
}

module.exports = sieve;
