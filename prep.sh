#!/bin/bash

#
# Prep for today's challenge. You'll need to grab the session cookie from the
# browser and put the cookie value into .session-cookie.txt for authentication.
#

# Puzzles are released at midnight Eastern time
export TZ=America/New_York

if ! test -e .session-cookie.txt; then
  echo "$0: missing .session-cookie.txt for authentication" >&2
  exit 1
fi

day=${1:-$(date +%d)}
day=$((10#${day})) # strip leading zeros
year=${2:-$(date +%Y)}

if test ${year} -lt 100; then
  year=$(( 2000 + year ))
fi

year_day=$(( (year-2000) * 100 + day ))
problem=./inputs/day${year_day}.html
input=./inputs/day${year_day}.txt
url=https://adventofcode.com/${year}/day/${day}
session_cookie=$(cat .session-cookie.txt)

# always fetch the puzzle text, since it updates for part 2
mkdir -p ./inputs/
curl \
  --output "${problem}" \
  --fail \
  -H "Cookie: session=${session_cookie}" \
  "${url}"

if test $? -ne 0; then
  echo "${problem} failed to download puzzle" >&2
  exit 1
fi

if ! test -e "${input}"; then
  curl \
    --output "${input}" \
    --fail \
    -H "Cookie: session=${session_cookie}" \
    "${url}"/input

  if test $? -ne 0; then
    echo "${input} failed to download input" >&2
    exit 1
  fi
fi

if test -e src/day"${year_day}".ts; then
  echo "day${year_day}.ts already exists" >&2
  exit 0
fi

head "${input}"

cat <<EOF > "src/day${year_day}.ts"
import _ from "lodash";

export function part1(input: string[]) {
  return "TODO";
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function part2(input: string[]) {
  return "TODO";
}
EOF

cat <<EOF > "src/day${year_day}.spec.ts"
import { beforeAll, describe, expect, it } from "vitest";
import { part1, part2 } from "./day${year_day}.ts";
import { fetchInput } from "./aoc.ts";

const examples: [string[], number][] = [
  // [[""], 0],
];

const examples2: [string[], number][] = [
  // [[""], 0],
];

describe("day${year_day}", () => {
  let puzzleInput: string[] = [];

  beforeAll(async () => {
    puzzleInput = await fetchInput(${year}, ${day});
  });

  describe("part 1", () => {
    it.each(examples)("should work with %s -> %s", (exampleInput, expected) => {
      const actual = part1(exampleInput);
      expect(actual).toStrictEqual(expected);
    });
    // eslint-disable-next-line vitest/no-disabled-tests
    it.skip("should work with the puzzle input", () => {
      const actual = part1(puzzleInput);
      expect(actual).toStrictEqual("TODO");
    });
  });

  // eslint-disable-next-line vitest/no-disabled-tests
  describe.skip("part 2", () => {
    it.each(examples2)(
      "should work with %s -> %s",
      (exampleInput, expected) => {
        const actual = part2(exampleInput);
        expect(actual).toStrictEqual(expected);
      },
    );
    // eslint-disable-next-line vitest/no-disabled-tests
    it.skip("should work with the puzzle input", () => {
      const actual = part2(puzzleInput);
      expect(actual).toStrictEqual("TODO");
    });
  });
});
EOF

open "${url}"
