import _ from "lodash";
import assert from "node:assert/strict";

type Params = {
  seed: string;
  start: number;
  length: number;
};

function parseInput(lines: string[]): Params {
  const ret: Params = {
    seed: "",
    start: NaN,
    length: NaN,
  };
  for (const line of lines) {
    const [name, val] = line.split(": ");
    switch (name) {
      case "Seed":
        ret.seed = val;
        break;
      case "Password start":
        ret.start = parseInt(val);
        break;
      case "Password length":
        ret.length = parseInt(val);
        break;
    }
  }
  assert.ok(ret.seed !== "");
  assert.ok(!isNaN(ret.start));
  assert.ok(!isNaN(ret.length));
  return ret;
}

export function part1(input: string[]) {
  const params = parseInput(input);
  let text = params.seed;
  for (let n = 0; text.length < params.start + params.length; ++n) {
    text += text
      .substring(n, n + n + 1)
      .split("")
      .reverse()
      .join("");
  }
  return text.substring(params.start - 1, params.start - 1 + params.length);
}

export function part2(input: string[]) {
  const params = parseInput(input);
  params.start += 100000000000000;
  return "TODO";
}
