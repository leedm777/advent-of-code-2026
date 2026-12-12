import _ from "lodash";
import assert from "node:assert";

function parseLine(line: string) {
  //       "acc = acc + 48 if acc < 460",
  //       "acc = 1538 - acc",
  const [acc, eq, lhs, op, rhs, iff, acc2, comp, compVal] = line.split(" ");

  assert.strictEqual(acc, "acc");
  assert.strictEqual(eq, "=");

  let fn: (n: number) => number;
  if (op === "+") {
    assert.strictEqual(lhs, "acc");
    fn = (acc) => acc + parseInt(rhs);
  } else {
    assert.strictEqual(op, "-");
    assert.strictEqual(rhs, "acc");
    fn = (acc) => parseInt(lhs) - acc;
  }

  if (!_.isNil(iff)) {
    assert.strictEqual(acc2, "acc");
    const compFn = comp === "<" ? _.lt : _.gt;
    const fnReal = fn;
    fn = (acc) => (compFn(acc, parseInt(compVal)) ? fnReal(acc) : acc);
  }

  return fn;
}

export function part1(input: string[]) {
  const ops = input.map(parseLine);
  return _.reduce(ops, (acc, op) => op(acc), 2026);
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function part2(input: string[]) {
  return "TODO";
}
