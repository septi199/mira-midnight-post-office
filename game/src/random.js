// A tiny seeded generator (mulberry32) so the stars, dust and floorboards
// land the same way on every load: the screenshots stay reproducible.
export function createRandom(seed) {
  let state = seed >>> 0;
  return function next() {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A fixed spread of values in [0, 1): one call per speck, same every run. */
export function spread(random, count) {
  const values = [];
  for (let i = 0; i < count; i += 1) values.push(random());
  return values;
}
