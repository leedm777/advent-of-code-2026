import { beforeAll, describe, expect, it } from "vitest";
import type { Room } from "./day1604.ts";
import {
  decodeRoomName,
  isRealRoom,
  parseRoom,
  part1,
  part2,
} from "./day1604.ts";
import { fetchInput } from "./aoc.ts";

const exampleInput = [
  "aaaaa-bbb-z-y-x-123[abxyz]",
  "a-b-c-d-e-f-g-h-987[abcde]",
  "not-a-real-room-404[oarel]",
  "totally-real-room-200[decoy]",
];

describe("day1604", () => {
  let puzzleInput: string[] = [];

  beforeAll(async () => {
    puzzleInput = await fetchInput(2016, 4);
  });

  describe("part 1", () => {
    it.each([
      [parseRoom("aaaaa-bbb-z-y-x-123[abxyz]"), true],
      [parseRoom("a-b-c-d-e-f-g-h-987[abcde]"), true],
      [parseRoom("not-a-real-room-404[oarel]"), true],
      [parseRoom("totally-real-room-200[decoy]"), false],
    ])("isRealRoom(%s) == %s", (input, expected) => {
      const actual = isRealRoom(input);
      expect(actual).toStrictEqual(expected);
    });
    it("should work with the sample", () => {
      const actual = part1(exampleInput);
      expect(actual).toStrictEqual(1514);
    });
    it("should work with the puzzle input", () => {
      const actual = part1(puzzleInput);
      expect(actual).toBeGreaterThan(666);
      expect(actual).toStrictEqual(361724);
    });
  });

  describe("part 2", () => {
    it("decodeRoomName", () => {
      const room: Room = {
        name: "qzmt-zixmtkozy-ivhz",
        sectorId: 343,
        checksum: "dontcare",
      };
      const decodedName = decodeRoomName(room).name;
      expect(decodedName).toStrictEqual("very encrypted name");
    });
    it("should work with the puzzle input", () => {
      const actual = part2(puzzleInput);
      expect(actual).toStrictEqual(482);
    });
  });
});
