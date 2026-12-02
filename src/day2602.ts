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

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function part2(input: string[]) {
  return "TODO";
}
