// @ts-check

/**
 *
 * @param {number} from
 * @param {number} to
 * @param {number} [step]
 * @returns {number[]}
 */
function range(from, to, step = 1) {
  const result = [];
  for (let i = from; i <= to; i += step) {
    result.push(i);
  }
  return result;
}

module.exports = range;
