import { beforeAll, describe, expect, it } from "vitest";
import { part1, part2 } from "./day2604.ts";
import { fetchInput } from "./aoc.ts";

const examples: [string[], number][] = [
  [["rgbrgbrgbr"], 3], // rgb
  [["?rv"], 2], // vr
  [["o??v???y"], 5], // ovyvo
  [["??bg?v??"], 4], // bvbg
  [["??b?????"], 1], // b
  [["???"], 1], // anything
  [
    [
      // all examples together
      "rgbrgbrgbr",
      "?rv",
      "o??v???y",
      "??bg?v??",
      "??b?????",
      "???",
    ],
    16,
  ],
];

const examples2: [string[], number][] = [
  // [[], 0],
];

describe("day2604", () => {
  let puzzleInput: string[] = [];

  beforeAll(async () => {
    puzzleInput = await fetchInput(2026, 4);
  });

  describe("part 1", () => {
    it.each(examples)("should work with %s -> %s", (exampleInput, expected) => {
      const actual = part1(exampleInput);
      expect(actual).toStrictEqual(expected);
    });
    it("should work with the puzzle input", () => {
      const actual = part1(puzzleInput);
      expect(actual).toStrictEqual(7920);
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
