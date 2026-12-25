import _ from "lodash";
import * as aoc from "./aoc.ts";
import * as im from "immutable";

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

type IdToNeighbors = im.Map<number, readonly number[]>;
type IdToLocation = im.Map<number, readonly [number, number]>;

function parseInput(input: string[]): IdToNeighbors {
  const mutmap = buildMap(input);
  let map = im.Map<number, readonly number[]>();
  for (const [val, neighbors] of mutmap.entries()) {
    if (_.isNil(neighbors)) {
      continue;
    }

    map = map.set(val, neighbors);
  }
  return map;
}

function isUnoccupied(
  knownLocations: IdToLocation,
  loc: readonly [number, number],
): boolean {
  return knownLocations.every((knownLoc) => !_.isEqual(knownLoc, loc));
}

function findSingleNeighbors(
  knownLocations: IdToLocation,
  knownNeighbor: number,
  id: number,
): IdToLocation[] {
  const loc = knownLocations.get(knownNeighbor);
  if (_.isNil(loc)) {
    return [];
  }
  const [rowNum, colNum] = loc;

  return _([
    [rowNum - 1, colNum],
    [rowNum + 1, colNum],
    [rowNum, colNum - 1],
    [rowNum, colNum + 1],
  ] as [number, number][])
    .filter((trialLoc: [number, number]) => {
      return isUnoccupied(knownLocations, trialLoc);
    })
    .map((trialLoc) => knownLocations.set(id, trialLoc))
    .value();
}

function distance(
  loc1: readonly [number, number],
  loc2: readonly [number, number],
): [number, number] {
  return [Math.abs(loc1[0] - loc2[0]), Math.abs(loc1[1] - loc2[1])];
}

function findDoubleNeighbors(
  knownLocations: IdToLocation,
  [n1, n2]: number[],
  id: number,
): IdToLocation[] {
  const loc1 = knownLocations.get(n1);
  const loc2 = knownLocations.get(n2);
  if (!loc1 || !loc2) {
    return [];
  }

  const [dRow, dCol] = distance(loc1, loc2);
  if (dRow === 1 && dCol === 1) {
    return _([
      [loc1[0], loc2[1]],
      [loc2[0], loc1[1]],
    ] as [number, number][])
      .filter((trialLoc: [number, number]) => {
        return isUnoccupied(knownLocations, trialLoc);
      })
      .map((trialLoc) => knownLocations.set(id, trialLoc))
      .value();
  } else if (dRow === 0 && dCol === 2) {
    return _([[loc1[0], (loc1[1] + loc2[1]) / 2]] as [number, number][])
      .filter((trialLoc: [number, number]) => {
        return isUnoccupied(knownLocations, trialLoc);
      })
      .map((trialLoc) => knownLocations.set(id, trialLoc))
      .value();
  } else if (dRow === 2 && dCol === 0) {
    return _([[(loc1[0] + loc2[0]) / 2, loc1[1]]] as [number, number][])
      .filter((trialLoc: [number, number]) => {
        return isUnoccupied(knownLocations, trialLoc);
      })
      .map((trialLoc) => knownLocations.set(id, trialLoc))
      .value();
  } else {
    // Two square are not in the correct position, no viable placement
    return [];
  }
}

function solveLocations(
  idToNeighbors: IdToNeighbors,
  knownLocations: IdToLocation,
): IdToLocation | null {
  const knownIds = knownLocations.keySeq().toArray();
  const remainingIds = _.xor(knownIds, idToNeighbors.keySeq().toArray());

  if (_.isEmpty(remainingIds)) {
    // done!
    return knownLocations;
  }

  const knownNeighbors = _(remainingIds)
    .map((id) => ({
      id,
      neighbors: _.intersection(knownIds, idToNeighbors.get(id)),
    }))
    .orderBy(({ neighbors }) => neighbors.length, "desc")
    .filter(({ neighbors }) => neighbors.length > 0)
    .value();

  if (_.isEmpty(knownNeighbors)) {
    return null;
  }

  const [{ id, neighbors }] = knownNeighbors;

  switch (neighbors.length) {
    case 4:
      throw new Error("TODO");
    case 3:
      throw new Error("TODO");
    case 2: {
      const guesses = findDoubleNeighbors(knownLocations, neighbors, id);
      for (const guess of guesses) {
        const keep = solveLocations(idToNeighbors, guess);
        if (keep) return keep;
      }
      return null;
    }

    case 1: {
      const guesses = findSingleNeighbors(knownLocations, neighbors[0], id);
      for (const guess of guesses) {
        const keep = solveLocations(idToNeighbors, guess);
        if (keep) return keep;
      }
      return null;
    }
    default:
      throw new Error(`Unexpected number of neighbors: ${neighbors.length}`);
  }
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
  const idToNeighbors = parseInput(input);
  let knownLocations = im.Map<number, [number, number]>();
  for (let i = 0; i < known.length; ++i) {
    knownLocations = knownLocations.set(i + 1, known[i]);
  }
  const solved = solveLocations(idToNeighbors, knownLocations);
  const targetLoc = solved?.get(target);
  return targetLoc?.join(",");
}
