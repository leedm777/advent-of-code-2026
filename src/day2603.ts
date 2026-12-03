import _ from "lodash";

export function part1(input: string[]) {
  const height = input.length;
  const width = input[0].length;

  let ctr = 0;
  for (let row = 0; row < height - 1; ++row) {
    for (let col = 0; col < width - 1; ++col) {
      const ch = input[row][col];
      if (ch === "#") {
        const maxSquare = Math.min(height - row - 1, width - col - 1);
        for (let square = 1; square <= maxSquare; ++square) {
          if (
            input[row + square][col] === "#" &&
            input[row][col + square] === "#" &&
            input[row + square][col + square] === "#"
          ) {
            ++ctr;
          }
        }
      }
    }
  }
  return ctr;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function part2(input: string[]) {
  return "TODO";
}
