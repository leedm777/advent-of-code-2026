import _ from "lodash";

function patternMatches(patternStr: string, label: string): boolean {
  const pattern = patternStr.split("");
  for (let i = 0; i < label.length; ++i) {
    const p = pattern[i % pattern.length];
    const c = label[i];
    if (p === "?" && c === "?") {
      continue;
    }
    if (p === "?") {
      pattern[i % pattern.length] = c;
      continue;
    }
    if (c === "?") {
      continue;
    }
    if (p !== c) {
      return false;
    }
  }
  return true;
}

function findMinInstructions(label: string): number {
  let p = label;
  let res = p;
  while (p.length > 0) {
    if (patternMatches(p, label)) {
      res = p;
    }
    p = p.substring(0, p.length - 1);
  }
  return res.length;
}

export function part1(input: string[]) {
  return _(input).map(findMinInstructions).sum();
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function part2(input: string[]) {
  return "TODO";
}
