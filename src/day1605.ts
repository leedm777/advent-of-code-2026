import _ from "lodash";
import crypto from "node:crypto";
import { parseDecimalInt } from "./aoc.ts";

function isPasswordChar(input: string, idx: number) {
  const hash = crypto.createHash("md5").update(`${input}${idx}`).digest("hex");
  return {
    isPassword: hash.startsWith("00000"),
    ch: hash[5],
  };
}

function generatePassword(input: string, idx: number, length: number): string {
  if (length <= 0) return "";
  let isPassword = false;
  let ch = "";
  while (!isPassword) {
    ({ isPassword, ch } = isPasswordChar(input, idx++));
  }
  return `${ch}${generatePassword(input, idx, length - 1)}`;
}

export function part1([input]: string[]) {
  return generatePassword(input, 0, 8);
}

function generatePassword2(
  input: string,
  idx: number,
  current: string[],
): string[] {
  if (_.every(current, (ch) => ch !== " ")) {
    return current;
  }
  let hash = "";
  while (!(
    hash.startsWith("00000") && current[parseDecimalInt(hash[5])] === " "
  )) {
    hash = crypto.createHash("md5").update(`${input}${idx++}`).digest("hex");
  }
  return generatePassword2(
    input,
    idx,
    current.with(parseDecimalInt(hash[5]), hash[6]),
  );
}

export function part2([input]: string[]) {
  return generatePassword2(input, 0, _.fill(Array(8), " ")).join("");
}
