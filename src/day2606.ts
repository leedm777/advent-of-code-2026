import _ from "lodash";
import * as aoc from "./aoc.ts";

function parseLine(line: string): [number, number[]] {
  const [aStr, bStrs] = line.split("-");
  const a = aoc.parseDecimalInt(aStr);
  const bs = bStrs.split(",").map(aoc.parseDecimalInt);
  return [a, bs];
}

export function part1(input: string[]) {
  const connetions = _.map(input, parseLine);
  const map: number[][] = [];
  for (const [from, tos] of connetions) {
    for (const to of tos) {
      map[from] = map[from] ?? [];
      map[from].push(to);

      map[to] = map[to] ?? [];
      map[to].push(from);
    }
  }
  const distanceToEdge = map.map((cxns) => {
    if (cxns.length < 4) return 0;
    return NaN;
  });
  let distance = 0;
  let furthestNode = 0;
  while (_.some(distanceToEdge, _.isNaN)) {
    const distanceNodes = _(distanceToEdge)
      .map((v, k) => [k, v])
      .filter(([_k, v]) => v === distance)
      .map(0)
      .value();
    const nextNodes = _(distanceNodes)
      .flatMap((n) => map[n])
      .value();
    for (const n of nextNodes) {
      if (_.isNaN(distanceToEdge[n])) {
        distanceToEdge[n] = distance + 1;
        furthestNode = n;
      }
    }
    ++distance;
  }

  return furthestNode;
}

export function part2(
  input: string[],
  { known, target }: { known: [number, number][]; target: number } = {
    known: [
      [47, 30],
      [29, 59],
      [56, 35],
    ],
    target: 2026,
  },
) {
  const connetions = _.map(input, parseLine);
  const map: number[][] = [];
  for (const [from, tos] of connetions) {
    for (const to of tos) {
      map[from] = map[from] ?? [];
      map[from].push(to);

      map[to] = map[to] ?? [];
      map[to].push(from);
    }
  }
  const edgeLength = Math.sqrt(Object.keys(map).length);
  const grid: number[][] = [];
  const corner = _.findIndex(map, (v) => v?.length === 2);
  _.set(grid, [0, 0], corner);
  for (let row = 0; row < edgeLength; ++row) {
    for (let col = 1; col < edgeLength; ++col) {}
  }
  return grid;
}
