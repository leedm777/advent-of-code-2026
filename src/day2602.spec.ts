import { beforeAll, describe, expect, it } from "vitest";
import { part1, part2 } from "./day2602.ts";
import { fetchInput } from "./aoc.ts";

const exampleInputs: [string, number][] = [
  ["roygbv", 11],
  ["vbgyor", 30],
  ["vvvvvv", 35],
];

const exampleInputs2: [string, number][] = [
  ["rybryb", 32],
  ["vrvbvg", 33],
  ["groovyyoyo", 55],
  ["roygbvroygbvroygbv", 103],
];

describe("day2602", () => {
  let puzzleInput: string[] = [];

  beforeAll(async () => {
    puzzleInput = await fetchInput(2026, 2);
  });

  describe("part 1", () => {
    it.each(exampleInputs)(
      "should work with %s -> %d",
      (exampleInput, expected) => {
        const actual = part1([exampleInput]);
        expect(actual).toStrictEqual(expected);
      },
    );
    it("should work with the puzzle input", () => {
      const actual = part1(puzzleInput);
      expect(actual).toStrictEqual(3577);
    });
  });

  describe("part 2", () => {
    it.each(exampleInputs2)(
      "should work with %s -> %d",
      (exampleInput, expected) => {
        const actual = part2([exampleInput]);
        expect(actual).toStrictEqual(expected);
      },
    );
    it("should work with the puzzle input", () => {
      const actual = part2(puzzleInput);
      expect(actual).toStrictEqual(5947);
    });
  });
});
