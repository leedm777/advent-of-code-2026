import _ from "lodash";
import crypto from "node:crypto";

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

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function part2(input: string[]) {
  return "TODO";
}
