import { beforeAll, describe, expect, it } from "vitest";
import { part1, part2, repair } from "./day2609.ts";
import { fetchInput } from "./aoc.ts";

const example = ["...#..", "......", "F...F.", "L..7..", "......", "...#.."];

const expected = ["F-7#F7", "L.....", "F..JF.", "L..7..", "F.....", "L-J#LJ"];

const tinyExample = ["F-7", "|#|", "L-J"];
const tinyExpected = tinyExample;

const largerExample = [
  "..........",
  ".|.F..|...",
  "..|....-..",
  "...L.F-..J",
  "L...#...-.",
  ".....-...|",
  "..7#L..|..",
  "|.........",
  "..||..-.-.",
  "..........",
];
const largerExpected = [
  "F7F-.....7",
  "|||F..|L..",
  "..||FJL-..",
  "...LJF-..J",
  "L..7#L..-7",
  "F..JF-.F7|",
  "|F7#L..|||",
  "|||F...JLJ",
  "||||..---7",
  "LJLJL----J",
];

const examples: [string[], number][] = [
  // [example, 290521],
  // [tinyExample, 50104],
  [largerExample, 1853455],
];

const repairExamples: [string[], string[]][] = [
  [example, expected],
  [tinyExample, tinyExpected],
  [largerExample, largerExpected],
];

const examples2: [string[], number][] = [
  // [[""], 0],
];

describe("day2609", () => {
  let puzzleInput: string[] = [];

  beforeAll(async () => {
    puzzleInput = await fetchInput(2026, 9);
  });

  describe("part 1", () => {
    it.each(repairExamples)("should repair %s", (exampleInput, expected) => {
      const actual = repair(exampleInput.map((line) => line.split("")));
      expect(actual.map((line) => line.join(""))).toStrictEqual(expected);
    });
    it.each(examples)("should work with %s -> %s", (exampleInput, expected) => {
      const actual = part1(exampleInput);
      expect(actual).toStrictEqual(expected);
    });
    it("should work with the puzzle input", () => {
      const actual = part1(puzzleInput);
      expect(actual).toStrictEqual(8117765593);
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
