import { beforeAll, describe, expect, it } from "vitest";
import { part1, part2 } from "./day1605.ts";
import { fetchInput } from "./aoc.ts";

const exampleInput = ["abc"];

describe("day1605", { timeout: 15_000 }, () => {
  let puzzleInput: string[] = [];

  beforeAll(async () => {
    puzzleInput = await fetchInput(2016, 5);
  });

  describe("part 1", () => {
    it("should work with the sample", async () => {
      const actual = await part1(exampleInput);
      expect(actual).toStrictEqual("18f47a30");
    });
    it("should work with the puzzle input", async () => {
      const actual = await part1(puzzleInput);
      expect(actual).toStrictEqual("c6697b55");
    });
  });

  describe("part 2", () => {
    it("should work with the sample", () => {
      const actual = part2(exampleInput);
      expect(actual).toStrictEqual("05ace8e3");
    });
    it("should work with the puzzle input", () => {
      const actual = part2(puzzleInput);
      expect(actual).toStrictEqual("8c35d1ab");
    });
  });
});
