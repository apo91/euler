// @ts-check

// Starting in the top left corner of a 2×2 grid, and only being able to move to the right and down,
// there are exactly 6 routes to the bottom right corner.
// How many such routes are there through a 20×20 grid?
// https://projecteuler.net/problem=15

function euler015(n) {
  const ix = (r, c) => r * (n + 1) + c;
  const paths = new Array((n + 1) * (n + 1)).fill(0);
  for (let i = n; i >= 0; i--) {
    for (let k = 0; k <= i; k++) {
      paths[ix(i - k, i)] = Math.max(1, (paths[ix(i - k + 1, i)] || 0) + (paths[ix(i - k, i + 1)] || 0));
      paths[ix(i, i - k)] = Math.max(1, (paths[ix(i + 1, i - k)] || 0) + (paths[ix(i, i - k + 1)] || 0));
    }
  }
  return paths[0];
}

console.log(euler015(20));
