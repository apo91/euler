// A Pythagorean triplet is a set of three natural numbers, a < b < c, for which,
// a^2 + b^2 = c^2
// For example, 3^2 + 4^2 = 9 + 16 = 25 = 5^2.
// There exists exactly one Pythagorean triplet for which a + b + c = 1000.
// Find the product a * b * c.

function euler009(n) {
  const aMax = n / 3;
  for (let a = 0; a < aMax; a++) {
    const aa = a * a;
    const bMax = (n - a) / 2;
    for (let b = a + 1; b < bMax; b++) {
      const bb = b * b;
      const c = n - a - b;
      const cc = c * c;
      if (aa + bb === cc) {
        return a * b * c;
      }
    }
  }
}

console.log(euler009(1000));
