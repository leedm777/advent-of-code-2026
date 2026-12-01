import _ from "lodash";
import { parseDecimalInt } from "./aoc.ts";

export function part1(input: string[]) {
  return _(input)
    .countBy()
    .map((cnt, id) => [parseDecimalInt(id), cnt])
    .orderBy(([_id, cnt]) => cnt, "desc")
    .take(3)
    .map(([id]) => id)
    .reduce(_.multiply);
}

export function part2(input: string[]) {
  return _(input)
    .countBy()
    .map((cnt, id) => [parseDecimalInt(id), cnt])
    .orderBy(([_id, cnt]) => cnt, "asc")
    .take(3)
    .map(([id]) => id)
    .reduce(_.multiply);
}
