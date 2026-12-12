import _ from "lodash";
import * as aoc from "./aoc.ts";

function splitRegion(region: string[]) {
  const borders = _.filter(_.range(region[0].length), (colNum) =>
    _(region)
      .map((row) => row[colNum])
      .every((ch) => ch === "#"),
  );

  return _(borders)
    .zip(_.tail(borders))
    .filter((pair): pair is [number, number] => !_.isNil(pair[1]))
    .map(([a, b]) => _.map(region, (row) => row.slice(a, b + 1)))
    .value();
}

function solveMaze(maze: string[]) {
  const g: aoc.Graph<number[]> = {
    start: [1, 1],
    isGoal: (node: number[]) => _.get(maze, node) === "S",
    h: aoc.dijkstraHeuristic,
    getNeighbors: (node: number[]) => {
      const [row, col] = node;
      return _.filter(
        [
          [row - 1, col],
          [row + 1, col],
          [row, col - 1],
          [row, col + 1],
        ],
        (node) => _.get(maze, node) !== "#",
      );
    },
    getNeighborDistance: (_n1: number[], _n2: number[]) => 1,
    keyify: (node: number[]) => JSON.stringify(node),
  };

  return aoc.findPath(g);
}

function scoreRegion(region: string[]) {
  const mazes = splitRegion(region);
  return _(mazes)
    .map(solveMaze)
    .map((path) => path.length - 1)
    .sum();
}

export function part1(input: string[]) {
  const regions = aoc.splitArray(input, _.isEmpty);
  return _(regions).map(scoreRegion).reduce(_.multiply);
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function part2(input: string[]) {
  return "TODO";
}
