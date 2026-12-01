import _ from "lodash";
import { parseDecimalInt } from "./aoc.ts";

function isTriangle([a, b, c]: number[]): boolean {
  return a + b > c && a + c > b && b + c > a;
}

function parseLine(str: string): number[] {
  return _.chain(str).trim().split(/\s+/).map(parseDecimalInt).value();
}

export function part1(input: string[]) {
  return _(input).map(parseLine).countBy(isTriangle).value().true;
}

export function part2(input: string[]) {
  const threeTuples = _.map(input, parseLine);
  const transposed = _.zip(...threeTuples);
  const flattened = _.filter(_.flatten(transposed), _.isNumber);
  return _(flattened).chunk(3).countBy(isTriangle).value().true;
}
