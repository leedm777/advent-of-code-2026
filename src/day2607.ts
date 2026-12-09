import _ from "lodash";
import * as aoc from "./aoc.ts";

interface Location {
  id: string;
  where(instructions: Record<string, Location>): [number, number];
}

function parseLine(line: string): Location {
  const staticLocation = /^(?<id>[^ ]+) is at (?<x>\d+),(?<y>\d+)$/.exec(
    line,
  )?.groups;
  if (staticLocation) {
    return {
      id: staticLocation.id,
      where() {
        return [
          aoc.parseDecimalInt(staticLocation.x),
          aoc.parseDecimalInt(staticLocation.y),
        ];
      },
    };
  }

  const offsetLocation =
    /^(?<id>[^ ]+) is (?<dx>([+-])\d+),(?<dy>([+-])\d+) from (?<from>[^ ]+)$/.exec(
      line,
    )?.groups;
  if (offsetLocation) {
    return {
      id: offsetLocation.id,
      where(instructions) {
        const instruction = instructions[offsetLocation.from];
        if (!instruction) {
          throw new Error(`${line}: Unknown location: ${offsetLocation.id}`);
        }
        const [x, y] = instruction.where(instructions);
        return [
          x + aoc.parseDecimalInt(offsetLocation.dx),
          y + aoc.parseDecimalInt(offsetLocation.dy),
        ];
      },
    };
  }

  const betweenLocation =
    /^(?<id>[^ ]+) is between (?<a>[^ ]+) and (?<b>[^ ]+)$/.exec(line)?.groups;
  if (betweenLocation) {
    return {
      id: betweenLocation.id,
      where(instructions) {
        const aId = instructions[betweenLocation.a];
        if (!aId) {
          throw new Error(`${line}: Unknown location: ${betweenLocation.a}`);
        }
        const bId = instructions[betweenLocation.b];
        if (!bId) {
          throw new Error(`${line}: Unknown location: ${betweenLocation.b}`);
        }

        const a = aId.where(instructions);
        const b = bId.where(instructions);
        return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      },
    };
  }

  throw new Error(`Invalid line: ${line}`);
}

export function part1(input: string[]) {
  const instructions = _(input).map(parseLine).keyBy("id").value();
  return instructions["SHOVEL"].where(instructions).join(",");
}

export function part2(input: string[]) {
  const instructions = _(input).map(parseLine).keyBy("id").value();
  return instructions["X"].where(instructions).join(",");
}
