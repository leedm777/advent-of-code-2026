import { beforeAll, describe, expect, it } from "vitest";
import { part1, part2 } from "./day1603.ts";
import { fetchInput } from "./aoc.ts";

const exampleInput = ["  785  516  744", "    5   10   25"];
const exampleInput2 = [
  "101 301 501",
  "102 302 502",
  "103 303 503",
  "201 401 601",
  "202 402 602",
  "203 403 603",
];

describe("day1603", () => {
  let puzzleInput: string[] = [];

  beforeAll(async () => {
    puzzleInput = await fetchInput(2016, 3);
  });

  describe("part 1", () => {
    it("should work with the sample", () => {
      const actual = part1(exampleInput);
      expect(actual).toStrictEqual(1);
    });
    it("should work with the puzzle input", () => {
      const actual = part1(puzzleInput);
      expect(actual).toStrictEqual(862);
    });
  });

  describe("part 2", () => {
    it("should work with the sample", () => {
      const actual = part2(exampleInput2);
      expect(actual).toStrictEqual(6);
    });
    it("should work with the puzzle input", () => {
      const actual = part2(puzzleInput);
      expect(actual).toStrictEqual(1577);
    });
  });
});
