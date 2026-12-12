import { beforeAll, describe, expect, it } from "vitest";
import { part1, part2 } from "./day2611.ts";
import { fetchInput } from "./aoc.ts";

const examples: [string[], number][] = [
  [
    [
      "acc = acc + 48 if acc < 460",
      "acc = 1538 - acc",
      "acc = 2109 - acc if acc > 1055",
      "acc = acc + 513",
      "acc = acc + -8 if acc > 1554",
      "acc = 3937 - acc",
      "acc = 4773 - acc if acc > 2385",
      "acc = acc + 1 if acc > 2380",
      "acc = 4765 - acc if acc < 2382",
      "acc = acc + -1 if acc < 2384",
      "acc = 4769 - acc if acc < 2385",
      "acc = acc + -359",
    ],
    3545,
  ],
];

const examples2: [string[], number][] = [
  // [[""], 0],
];

describe("day2611", () => {
  let puzzleInput: string[] = [];

  beforeAll(async () => {
    puzzleInput = await fetchInput(2026, 11);
  });

  describe("part 1", () => {
    it.each(examples)("should work with %s -> %s", (exampleInput, expected) => {
      const actual = part1(exampleInput);
      expect(actual).toStrictEqual(expected);
    });
    it("should work with the puzzle input", () => {
      const actual = part1(puzzleInput);
      expect(actual).toStrictEqual(5083369);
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
