import { describe, expect, it } from "vitest";
import { part1, part2 } from "./day2605.ts";
import { fetchInput } from "./aoc.ts";

const examples: [string[], number][] = [
  [["[9] [*9] [/2] [1->9] [oct] [bksp]"], 4268],
];

const examples2: [string[], number][] = [
  // [[""], 0],
];

describe("day2605", () => {
  describe("part 1", () => {
    it.each(examples)("should work with %s -> %s", (exampleInput, expected) => {
      const actual = part1(exampleInput);
      expect(actual).toStrictEqual(expected);
    });
    it("should work with the puzzle input", async () => {
      const puzzleInput = await fetchInput(2026, 5);
      const actual = part1(puzzleInput);
      expect(actual).toBeGreaterThan(16148);
      expect(actual).toBeLessThan(32084);
      expect(actual).toStrictEqual(24948);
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
    it.skip("should work with the puzzle input", async () => {
      const puzzleInput = await fetchInput(2026, 5);
      const actual = part2(puzzleInput);
      expect(actual).toStrictEqual("TODO");
    });
  });
});
