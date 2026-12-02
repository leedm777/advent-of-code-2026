import _ from "lodash";

const distance: Record<string, number> = {
  r: 0,
  o: 1,
  y: 2,
  g: 3,
  b: 4,
  v: 5,
};

export function part1([input]: string[]) {
  let pos = 0;
  for (const ch of input) {
    const current = pos % 6;
    const next = distance[ch];
    if (next > current) {
      pos += next - current;
    } else {
      pos += 6 - current + next;
    }
  }
  return pos;
}

export function part2([input]: string[]) {
  let pos = 0;
  const steps = _(input)
    .map((ch) => distance[ch])
    // sort 0 first, but everything else is in descending order
    .orderBy((x) => (x === 0 ? Infinity : x), "desc")
    .value();
  for (const next of steps) {
    const current = pos % 6;
    if (next > current) {
      pos += next - current;
    } else {
      pos += 6 - current + next;
    }
  }
  return pos;
}
