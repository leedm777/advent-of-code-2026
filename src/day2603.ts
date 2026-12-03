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

export function part2(input: string[]) {
  const height = input.length;
  const width = input[0].length;

  let ctr = 0;
  const tracker: Record<string, boolean> = {};
  for (let row = 0; row < height - 1; ++row) {
    for (let col = 0; col < width - 1; ++col) {
      const ch = input[row][col];
      if (ch === "#") {
        for (let drow = 0; drow + row < height; ++drow) {
          for (let dcol = 0; dcol + col < width; ++dcol) {
            if (drow === 0 && dcol === 0) continue;
            if (
              input[row + drow]?.[col + dcol] === "#" &&
              input[row + drow + dcol]?.[col + dcol - drow] === "#" &&
              input[row + dcol]?.[col - drow] === "#"
            ) {
              const coords = _.orderBy([
                [row, col],
                [row + drow, col + dcol],
                [row + drow + dcol, col + dcol - drow],
                [row + dcol, col - drow],
              ]);
              const s = JSON.stringify(coords);
              if (tracker[s]) {
                continue;
              }
              tracker[s] = true;
              ++ctr;
            }
          }
        }
      }
    }
  }
  return ctr;
}
