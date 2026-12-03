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

const examples2: [string[], number][] = [
  [["#...#", ".....", ".....", ".....", "#...#"], 1],
  [[".#...", "....#", ".....", "#....", "...#."], 1],
  [["..#..", ".....", "#...#", ".....", "..#.."], 1],
  [
    [
      "....#..",
      ".......",
      "#......",
      ".......",
      "......#",
      ".......",
      "..#....",
    ],
    1,
  ],
  [
    [
      "..#....",
      "....#..",
      ".#....#",
      "...#...",
      "#....#.",
      "..#....",
      "....#..",
    ],
    6,
  ],
  [["#.###", ".##.#", "##.##", ".#.#.", ".##.#"], 5],
  [
    [
      "#######",
      "#######",
      "#######",
      "#######",
      "#######",
      "#######",
      "#######",
    ],
    196,
  ],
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
      expect(actual).toStrictEqual(352);
    });
  });

  describe("part 2", () => {
    it.each(examples2)(
      "should work with %s -> %d",
      (exampleInput, expected) => {
        const actual = part2(exampleInput);
        expect(actual).toStrictEqual(expected);
      },
    );
    it("should work with the puzzle input", () => {
      const actual = part2(puzzleInput);
      expect(actual).toStrictEqual(1794);
    });
  });
});
