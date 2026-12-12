import { beforeAll, describe, expect, it } from "vitest";
import { part1, part2 } from "./day2610.ts";
import { fetchInput } from "./aoc.ts";

const region1: string[] = [
  "###################",
  "#@#...#@....#@....#",
  "#.#.#.#.###.#.#####",
  "#...#.#.#.#.#.#...#",
  "#.#####.#.#.#.#.#.#",
  "#....S#...#S#...#S#",
  "###################",
];

const region2: string[] = [
  "#########################",
  "#@..#.#@....#@..#.#@....#",
  "#.###.#.#####.#.#.#####.#",
  "#.....#.#...#.#.#.#.#...#",
  "#####.#.#.###.###.#.#.###",
  "#....S#....S#....S#....S#",
  "#########################",
];

const region3: string[] = [
  "#########################",
  "#@..#...#@....#.#@......#",
  "#.#.#.#.#.#####.#.#.#####",
  "#.#...#.#.#.....#.#.....#",
  "#.#######.#.###.#.#####.#",
  "#...#...#.#...#.#.#...#.#",
  "#.#.#.###.###.#.#.###.#.#",
  "#.#....S#.....#S#...#..S#",
  "#########################",
];

const combinedExample: string[] = [...region1, "", ...region2, "", ...region3];

const examples: [string[], number][] = [
  [region1, 28],
  [region2, 36],
  [region3, 48],
  [combinedExample, 48384],
];

const examples2: [string[], number][] = [
  // [[""], 0],
];

describe("day2610", () => {
  let puzzleInput: string[] = [];

  beforeAll(async () => {
    puzzleInput = await fetchInput(2026, 10);
  });

  describe("part 1", () => {
    it.each(examples)("should work with %s -> %s", (exampleInput, expected) => {
      const actual = part1(exampleInput);
      expect(actual).toStrictEqual(expected);
    });
    it("should work with the puzzle input", () => {
      const actual = part1(puzzleInput);
      expect(actual).toStrictEqual(34637611008);
    });
  });

  // eslint-disable-next-line vitest/no-disabled-tests
  describe.skip("part 2", () => {
    it.each(examples2)(
      "should work with %s -> %s",
      (exampleInput, expected) => {
        const actual = part2(exampleInput);
        expect(actual).toStrictEqual(expected);
      },
    );
    // eslint-disable-next-line vitest/no-disabled-tests
    it.skip("should work with the puzzle input", () => {
      const actual = part2(puzzleInput);
      expect(actual).toStrictEqual("TODO");
    });
  });
});
