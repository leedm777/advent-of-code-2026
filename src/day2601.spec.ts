import { beforeAll, describe, expect, it } from "vitest";
import { part1, part2 } from "./day2601.ts";
import { fetchInput } from "./aoc.ts";

const exampleInput = [
  "57",
  "57",
  "55",
  "57",
  "76",
  "78",
  "57",
  "45",
  "43",
  "78",
  "43",
  "76",
  "43",
  "78",
  "57",
  "45",
  "57",
  "76",
  "43",
  "43",
  "76",
];

describe("day2601", () => {
  let puzzleInput: string[] = [];

  beforeAll(async () => {
    puzzleInput = await fetchInput(2026, 1);
  });

  describe("part 1", () => {
    it("should work with the sample", () => {
      const actual = part1(exampleInput);
      expect(actual).toStrictEqual(186276);
    });
    it("should work with the puzzle input", () => {
      const actual = part1(puzzleInput);
      expect(actual).toStrictEqual(51261734);
    });
  });

  // eslint-disable-next-line vitest/no-disabled-tests
  describe.skip("part 2", () => {
    it("should work with the sample", () => {
      const actual = part2(exampleInput);
      expect(actual).toStrictEqual("TODO");
    });
    it("should work with the puzzle input", () => {
      const actual = part2(puzzleInput);
      expect(actual).toStrictEqual("TODO");
    });
  });
});
