import { beforeAll, describe, expect, it } from "vitest";
import { part1, part2 } from "./day2607.ts";
import { fetchInput } from "./aoc.ts";

const examples: [string[], string][] = [
  [
    [
      "A is at 10606,13707",
      "B is +17,-161 from A",
      "C is -91,+60 from D",
      "E is at 10379,13888",
      "G is +0,-0 from H",
      "SHOVEL is between F and C",
      "F is at 9960,13817",
      "D is between E and B",
    ],
    "10185,13797",
  ],
];

const examples2: [string[], number][] = [
  // [[""], 0],
];

describe("day2607", () => {
  let puzzleInput: string[] = [];

  beforeAll(async () => {
    puzzleInput = await fetchInput(2026, 7);
  });

  describe("part 1", () => {
    it.each(examples)("should work with %s -> %s", (exampleInput, expected) => {
      const actual = part1(exampleInput);
      expect(actual).toStrictEqual(expected);
    });
    it("should work with the puzzle input", () => {
      const actual = part1(puzzleInput);
      expect(actual).toStrictEqual("17517,15487");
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
