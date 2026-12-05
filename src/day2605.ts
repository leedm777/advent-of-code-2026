import _ from "lodash";

type Button = {
  label: string;
  op: (n: number) => number;
};

function parseLine(line: string): Button {
  const label = line.substring(1, line.length - 1);
  let op: (n: number) => number;
  if (label === "bksp") {
    op = (n) => Math.trunc(n / 10);
  } else if (label === "oct") {
    op = (n) => _.parseInt(n.toString(8), 10);
  } else if (label.startsWith("*")) {
    const v = parseInt(label.substring(1));
    op = (n) => n * v;
  } else if (label.startsWith("/")) {
    const v = parseInt(label.substring(1));
    op = (n) => Math.trunc(n / v);
  } else if (label.includes("->")) {
    const [from, to] = label.split("->").map((s) => parseInt(s));
    op = (n) => {
      if (n === 0 && from === 0) return to;
      const digits = [];
      while (n > 0) {
        digits.push(n % 10);
        n = Math.trunc(n / 10);
      }
      let res = 0;
      while (digits.length > 0) {
        let v = digits.pop()!;
        if (v === from) v = to;
        res = res * 10 + v;
        n = Math.trunc(n / 10);
      }
      return res;
    };
  } else {
    const v = parseInt(label);
    op = (n) => n * 10 + v;
  }

  return { label, op };
}

export function part1([input]: string[]) {
  const buttons = _(input).split(" ").map(parseLine).value();
  const seen = new Set<number>([0]);
  const pressed = new Set<number>();
  for (let times = 0; times < 3; ++times) {
    const todo = seen.difference(pressed);
    // console.error(`TODO: ${todo.size} (${times + 1})`);
    for (const v of todo) {
      pressed.add(v);
      for (const b of buttons) {
        const n = b.op(v);
        // console.error(`${v} [${b.label}] => ${n}`);
        seen.add(n);
      }
    }
  }
  return _.sum([...seen]);
}

export function part2(input: string[]) {
  const buttons = _(input).split(" ").map(parseLine).value();
  const seen = new Set<number>([0]);
  const pressed = new Set<number>();
  while (true) {
    const todo = seen.difference(pressed);
    if (todo.size === 0) {
      break;
    }
    // console.error(`TODO: ${todo.size} (${times + 1})`);
    for (const v of todo) {
      pressed.add(v);
      for (const b of buttons) {
        const n = b.op(v);
        if (n < 10000) {
          // console.error(`${v} [${b.label}] => ${n}`);
          seen.add(n);
        }
      }
    }
  }
  return _.sum([...seen]);
}
