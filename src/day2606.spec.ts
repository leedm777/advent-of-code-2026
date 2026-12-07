import { beforeAll, describe, expect, it } from "vitest";
import { part1, part2 } from "./day2606.ts";
import { fetchInput } from "./aoc.ts";

const examples: [string[], number][] = [
  [["7-8", "6-9,8", "1-4,6", "5-7,6,2", "9-2,4", "3-1", "8-3"], 6],
];

const examples2: [string[], string][] = [[examples[0][0], "12,22"]];

describe("day2606", () => {
  let puzzleInput: string[] = [];

  beforeAll(async () => {
    puzzleInput = await fetchInput(2026, 6);
  });

  describe("part 1", () => {
    it.each(examples)("should work with %s -> %s", (exampleInput, expected) => {
      const actual = part1(exampleInput);
      expect(actual).toStrictEqual(expected);
    });
    it("should work with the puzzle input", () => {
      const actual = part1(puzzleInput);
      expect(actual).toStrictEqual(1245);
    });
  });

  describe("part 2", () => {
    it.each(examples2)(
      "should work with %s -> %s",
      (exampleInput, expected) => {
        const actual = part2(exampleInput, {
          known: [
            [11, 20],
            [10, 22],
            [12, 20],
          ],
          target: 7,
        });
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
