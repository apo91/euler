// @ts-check

const range = require("./utils/range");

function euler006() {
  const numbers = range(1, 100);
  const sumOfSquares = numbers.reduce((sum, x) => sum + x * x, 0);
  const sum = numbers.reduce((a, b) => a + b);
  const squareOfSum = sum * sum;
  return squareOfSum - sumOfSquares;
}

console.log(euler006());
