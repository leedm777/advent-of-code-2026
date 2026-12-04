import _ from "lodash";
import crypto from "node:crypto";
import { parseDecimalInt } from "./aoc.ts";
import { md5Async } from "./md5-async.ts";

function isPasswordChar(input: string, idx: number) {
  const hash = crypto.createHash("md5").update(`${input}${idx}`).digest("hex");
  return hash.startsWith("00000") ? hash[5] : null;
}

async function isPasswordChar2(input: string, idx: number) {
  const hash = await md5Async(`${input}${idx}`);
  return hash.startsWith("00000") ? hash[5] : null;
}

async function generatePassword(input: string): Promise<string> {
  const length = 8;
  let idx = 0;
  let res = "";
  const q: Promise<string | null>[] = [];
  // preload the queue
  for (; idx < 100; ++idx) {
    q.push(isPasswordChar2(input, idx));
  }
  while (res.length < length) {
    let ch: string | null | undefined = null;
    while (ch === null) {
      ch = await q.shift();
      q.push(isPasswordChar2(input, idx++));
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
