import { beforeAll, describe, expect, it } from "vitest";
import { part1, part2 } from "./day2603.ts";
import { fetchInput } from "./aoc.ts";

const examples: [string[], number][] = [
  [["#...#", ".....", ".....", ".....", "#...#"], 1],
  [[".#..#", ".....", ".....", ".#..#", "....."], 1],
  [[".....", ".....", ".##..", ".##..", "....."], 1],
  [["#.###", ".##.#", "##.##", ".#.#.", ".##.#"], 1],
  [["#.#.#", ".....", "#.#.#", ".....", "#.#.#"], 5],
  [["#####", "#####", "#####", "#####", "#####"], 30],
];

describe("day2603", () => {
  let puzzleInput: string[] = [];

  beforeAll(async () => {
    puzzleInput = await fetchInput(2026, 3);
  });

  describe("part 1", () => {
    it.each(examples)("should work with %s -> %d", (exampleInput, expected) => {
      const actual = part1(exampleInput);
      expect(actual).toStrictEqual(expected);
    });
    it("should work with the puzzle input", () => {
      const actual = part1(puzzleInput);
      expect(actual).toStrictEqual("TODO");
    });
  });

  // eslint-disable-next-line vitest/no-disabled-tests
  describe.skip("part 2", () => {
    it("should work with the sample", () => {
      const actual = part2(examples[0][0]);
      expect(actual).toStrictEqual("TODO");
    });
    // eslint-disable-next-line vitest/no-disabled-tests
    it.skip("should work with the puzzle input", () => {
      const actual = part2(puzzleInput);
      expect(actual).toStrictEqual("TODO");
    });
  });
});
