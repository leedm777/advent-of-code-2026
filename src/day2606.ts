import _ from "lodash";
import * as aoc from "./aoc.ts";
import * as im from "immutable";
import { isCollection } from "immutable";

function parseLine(line: string): [number, number[]] {
  const [aStr, bStrs] = line.split("-");
  const a = aoc.parseDecimalInt(aStr);
  const bs = bStrs.split(",").map(aoc.parseDecimalInt);
  return [a, bs];
}

function buildMap(input: string[]) {
  const connections = _.map(input, parseLine);
  const map: number[][] = [];
  for (const [from, tos] of connections) {
    for (const to of tos) {
      map[from] = map[from] ?? [];
      map[from].push(to);

      map[to] = map[to] ?? [];
      map[to].push(from);
    }
  }
  return map;
}

export function part1(input: string[]) {
  const map = buildMap(input);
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

type Grid = number[][];

function isCorner(cxns: number[]): boolean {
  return cxns?.length === 2;
}

function isEdgeOrCorner(cxns: number[]): boolean {
  return cxns.length === 2 || cxns.length === 3;
}

function isMiddle(cxns: number[]): boolean {
  return cxns.length === 4;
}

function solveTopRow(grid: Grid, map: number[][], edgeLength: number): Grid {
  const corner = _.findIndex(map, isCorner);

  // pick one to go in a corner
  let prior = corner;
  _.set(grid, [0, 0], prior);
  // and pick an edge
  let current = map[corner][0];
  _.set(grid, [0, 1], current);

  // and the rest fall into place
  for (let colNum = 2; colNum < edgeLength; ++colNum) {
    const next = _(map[current])
      .filter((id) => isEdgeOrCorner(map[id]))
      .reject((id) => id === prior)
      .value();
    if (next.length !== 1) {
      throw new Error(`Trouble finding next for ${current} (${next})`);
    }
    _.set(grid, [0, colNum], next[0]);
    prior = current;
    current = next[0];
  }

  return grid;
}

function solveSides(grid: Grid, map: number[][], edgeLength: number) {
  let priorLeft = _.get(grid, [0, 1]);
  let currentLeft = _.get(grid, [0, 0]);
  let priorRight = _.get(grid, [0, edgeLength - 2]);
  let currentRight = _.get(grid, [0, edgeLength - 1]);

  for (let rowNum = 1; rowNum < edgeLength; ++rowNum) {
    const nextLeft = _(map[currentLeft])
      .filter((id) => isEdgeOrCorner(map[id]))
      .reject((id) => id === priorLeft)
      .value();
    if (nextLeft.length !== 1) {
      throw new Error(`Trouble finding next for ${currentLeft} (${nextLeft})`);
    }
    _.set(grid, [rowNum, 0], nextLeft[0]);
    priorLeft = currentLeft;
    currentLeft = nextLeft[0];

    const nextRight = _(map[currentRight])
      .filter((id) => isEdgeOrCorner(map[id]))
      .reject((id) => id === priorRight)
      .value();
    if (nextRight.length !== 1) {
      throw new Error(
        `Trouble finding next for ${currentRight} (${nextRight})`,
      );
    }
    _.set(grid, [rowNum, edgeLength - 1], nextRight[0]);
    priorRight = currentRight;
    currentRight = nextRight[0];
  }
}

function solveBottomRow(grid: Grid, map: number[][], edgeLength: number): Grid {
  let current = _.get(grid, [edgeLength - 1, 0]);
  let prior = _.get(grid, [edgeLength - 2, 0]);

  // and the rest fall into place
  for (let colNum = 1; colNum < edgeLength; ++colNum) {
    const next = _(map[current])
      .filter((id) => isEdgeOrCorner(map[id]))
      .reject((id) => id === prior)
      .value();
    if (next.length !== 1) {
      throw new Error(`Trouble finding next for ${current} (${next})`);
    }
    _.set(grid, [edgeLength - 1, colNum], next[0]);
    prior = current;
    current = next[0];
  }

  return grid;
}

function solveMiddle(grid: Grid, map: number[][], edgeLength: number) {
  for (let rowNum = 1; rowNum < edgeLength - 1; ++rowNum) {
    for (let colNum = 1; colNum < edgeLength - 1; ++colNum) {
      const above = _.get(grid, [rowNum - 1, colNum]);
      const left = _.get(grid, [rowNum, colNum - 1]);
      const current = _.findIndex(
        map,
        (cxns) =>
          cxns && isMiddle(cxns) && cxns.includes(above) && cxns.includes(left),
      );
      if (current === -1) {
        throw new Error(`Trouble finding next for ${above} and ${left}`);
      }
      _.set(grid, [rowNum, colNum], current);
    }
  }
}

function delta(p1: [number, number], p2: [number, number]): [number, number] {
  return [p1[0] - p2[0], p1[1] - p2[1]];
}

function findInGrid(grid: Grid, val: number): [number, number] {
  for (let rowNum = 0; rowNum < grid.length; ++rowNum) {
    for (let colNum = 0; colNum < grid[rowNum].length; ++colNum) {
      if (grid[rowNum][colNum] === val) {
        return [rowNum, colNum];
      }
    }
  }
  throw new Error(`Trouble finding ${val} in grid`);
}

function buildGrid(map: number[][]) {
  const edgeLength = Math.sqrt(Object.keys(map).length);
  const grid: Grid = [];
  solveTopRow(grid, map, edgeLength);
  solveSides(grid, map, edgeLength);
  solveBottomRow(grid, map, edgeLength);
  solveMiddle(grid, map, edgeLength);
  return grid;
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
  const map = buildMap(input);
  const grid = buildGrid(map);
  const rotate = ([rowNum, colNum]: [number, number]): [number, number] => [
    colNum,
    grid.length - rowNum - 1,
  ];
  const flip = ([rowNum, colNum]: [number, number]): [number, number] => [
    grid.length - rowNum - 1,
    colNum,
  ];
  const fns: ((a: [number, number]) => [number, number])[] = [
    _.identity,
    rotate,
    _.flow([rotate, rotate]),
    _.flow([rotate, rotate, rotate]),
    _.flow([flip]),
    _.flow([flip, rotate]),
    _.flow([flip, rotate]),
    _.flow([flip, rotate, rotate, rotate]),
  ];

  const p1 = findInGrid(grid, 1);
  const p2 = findInGrid(grid, 2);
  const p3 = findInGrid(grid, 3);

  const known1to2 = delta(known[0], known[1]);
  const known2to3 = delta(known[1], known[2]);
  const known1to3 = delta(known[0], known[2]);

  const xform = _.find(fns, (fn) => {
    const d1to2 = delta(fn(p1), fn(p2));
    const d2to3 = delta(fn(p2), fn(p3));
    const d1to3 = delta(fn(p1), fn(p3));

    return (
      _.isEqual(d1to2, known1to2) &&
      _.isEqual(d2to3, known2to3) &&
      _.isEqual(d1to3, known1to3)
    );
  });

  if (!xform) {
    throw new Error("No transform found");
  }

  const offset = delta(known[0], xform(p1));

  const t = _.zip(offset, xform(findInGrid(grid, target))).map(_.sum);

  return `${t[0]},${t[1]}`;
}
