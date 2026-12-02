import _ from "lodash";
import crypto from "node:crypto";
import { parseDecimalInt } from "./aoc.ts";

function isPasswordChar(input: string, idx: number) {
  const hash = crypto.createHash("md5").update(`${input}${idx}`).digest("hex");
  return hash.startsWith("00000") ? hash[5] : null;
}

function generatePassword(input: string): string {
  const length = 8;
  let idx = 0;
  let res = "";
  while (res.length < length) {
    let ch: string | null = null;
    while (ch === null) {
      ch = isPasswordChar(input, idx++);
    }
    res = `${res}${ch}`;
  }
  return res;
}

export function part1([input]: string[]) {
  return generatePassword(input);
}

function generatePassword2(input: string): string[] {
  let idx = 0;
  const res = _.fill(Array(8), " ");
  while (_.some(res, (ch) => ch === " ")) {
    let hash = "";
    while (!(
      hash.startsWith("00000") && res[parseDecimalInt(hash[5])] === " "
    )) {
      hash = crypto.createHash("md5").update(`${input}${idx++}`).digest("hex");
    }
    res[parseDecimalInt(hash[5])] = hash[6];
  }
  return res;
}

export function part2([input]: string[]) {
  return generatePassword2(input).join("");
}
