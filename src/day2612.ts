import _ from "lodash";
import assert from "node:assert";
import { findPath, type Graph } from "./aoc.ts";

type Room = {
  name: string;
  recursive: string[];
  mundane: string[];
};

type Rooms = Record<string, Room>;

export const Wall = "#";
const Space = ".";
export const TheNothing = "X";

function parseRoom(str: string): Room {
  const [nameLine, recursive, mundane] = str.split("\n\n");
  const { name } = /^Room "(?<name>.*)":$/.exec(nameLine)!.groups!;
  return {
    name,
    recursive: recursive.split("\n"),
    mundane: mundane.split("\n"),
  };
}

export function getCell(
  rooms: Rooms,
  name: string,
  rowNum: number,
  colNum: number,
  recursion: number = 9,
) {
  if (recursion === 0) {
    return _.get(rooms, [name, "mundane", rowNum, colNum], TheNothing);
  }

  const grid = rooms[name].recursive;
  assert.strictEqual(grid.length, grid[0].length);
  const size = grid.length;
  const scale = Math.pow(size, recursion);
  const nextName = _.get(
    grid,
    [Math.floor(rowNum / scale), Math.floor(colNum / scale)],
    TheNothing,
  );

  if (nextName === TheNothing) {
    return TheNothing;
  }

  return getCell(
    rooms,
    nextName,
    rowNum % scale,
    colNum % scale,
    recursion - 1,
  );
}

export function parseRooms(input: string[]) {
  return _.keyBy(input.join("\n").split("\n\n\n").map(parseRoom), "name");
}

export function part1(input: string[], recursion: number = 9) {
  const rooms: Rooms = parseRooms(input);
  const width = Math.pow(rooms["T"].mundane.length, recursion + 1);
  const g: Graph<number[]> = {
    start: [NaN, NaN],
    isGoal: ([_rowNum, colNum]: number[]) => colNum === width - 1,
    h: ([_rowNum, colNum]: number[]) => width - colNum,
    getNeighbors: ([rowNum, colNum]: number[]) => {
      if (_.isNaN(rowNum) && _.isNaN(colNum)) {
        return _.range(0, width)
          .map((rowNum) => [rowNum, 0])
          .filter(([r, c]) => getCell(rooms, "T", r, c, recursion) === Space);
      }
      const candidates = [
        [rowNum - 1, colNum],
        [rowNum + 1, colNum],
        [rowNum, colNum - 1],
        [rowNum, colNum + 1],
      ];
      return _.filter(
        candidates,
        ([r, c]) => getCell(rooms, "T", r, c, recursion) === Space,
      );
    },
    getNeighborDistance: () => 1,
    keyify: (node: number[]) => JSON.stringify(node),
  };
  const path = findPath(g);
  assert.ok(path);
  console.log(JSON.stringify(path, null, 2));
  return path.length - 2;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function part2(input: string[]) {
  return "TODO";
}
