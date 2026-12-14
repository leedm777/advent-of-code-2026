import _ from "lodash";
import assert from "node:assert";

type Room = {
  name: string;
  recursive: string[];
  mundane: string[];
};

type Rooms = Record<string, Room>;

export const Wall = "#";
const Space = ".";
export const TheNothing = " ";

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
  let str = "";
  for (let rowNum = 0; rowNum < 25; ++rowNum) {
    for (let colNum = 0; colNum < 25; ++colNum) {
      str += getCell(rooms, "T", rowNum, colNum, 1);
    }
    str += "\n";
  }
  console.log(str);
  return str;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function part2(input: string[]) {
  return "TODO";
}
