import _ from "lodash";

const Obstruction = "#";
const Damaged = ".";
const UpDown = "|";
const LeftRight = "-";
const DownRight = "F";
const DownLeft = "7";
const UpRight = "L";
const UpLeft = "J";

const TimeToPrint: Record<string, number> = {
  "|": 2,
  "-": 3,
  F: 5,
  "7": 7,
  L: 11,
  J: 13,
};

function getCell(grid: string[][], row: number, col: number): string {
  if (row < 0 || row >= grid.length || col < 0 || col >= grid[row].length) {
    return Obstruction;
  }
  return grid[row][col];
}

function score(grid: string[][]) {
  let ret = 0;
  for (const [rowNum, row] of grid.entries()) {
    for (const [colNum, cell] of row.entries()) {
      ret += (TimeToPrint[cell] || 0) * (1 + rowNum + colNum * 1000);
    }
  }
  return ret;
}

export function repair(grid: string[][]) {
  const repaired = _.cloneDeep(grid);
  let fixed = true;

  while (fixed) {
    fixed = false;
    for (const [rowNum, row] of repaired.entries()) {
      for (const [colNum, cell] of row.entries()) {
        if (cell !== Damaged) {
          continue;
        }
        const cellAbove = getCell(repaired, rowNum - 1, colNum);
        const cellBelow = getCell(repaired, rowNum + 1, colNum);
        const cellLeft = getCell(repaired, rowNum, colNum - 1);
        const cellRight = getCell(repaired, rowNum, colNum + 1);

        const upBlocked = [Obstruction, LeftRight, UpLeft, UpRight].includes(
          cellAbove,
        );
        const upTrace = [UpDown, DownLeft, DownRight].includes(cellAbove);
        const downBlocked = [
          Obstruction,
          LeftRight,
          DownLeft,
          DownRight,
        ].includes(cellBelow);
        const downTrace = [UpDown, UpLeft, UpRight].includes(cellBelow);
        const leftBlocked = [Obstruction, UpDown, UpLeft, DownLeft].includes(
          cellLeft,
        );
        const leftTrace = [LeftRight, UpRight, DownRight].includes(cellLeft);
        const rightBlocked = [Obstruction, UpDown, UpRight, DownRight].includes(
          cellRight,
        );
        const rightTrace = [LeftRight, UpLeft, DownLeft].includes(cellRight);

        // const UpDown = "|";
        if (
          (leftBlocked && rightBlocked && !upBlocked && !downBlocked) ||
          (upTrace && downTrace)
        ) {
          fixed = true;
          _.set(repaired, [rowNum, colNum], UpDown);
        }
        // const LeftRight = "-";
        else if (
          (!leftBlocked && !rightBlocked && upBlocked && downBlocked) ||
          (leftTrace && rightTrace)
        ) {
          fixed = true;
          _.set(repaired, [rowNum, colNum], LeftRight);
        }
        // const DownRight = "┌";
        else if (
          (leftBlocked && !rightBlocked && upBlocked && !downBlocked) ||
          (rightTrace && downTrace)
        ) {
          fixed = true;
          _.set(repaired, [rowNum, colNum], DownRight);
        }
        // const DownLeft = "┐";
        else if (
          (!leftBlocked && rightBlocked && upBlocked && !downBlocked) ||
          (leftTrace && downTrace)
        ) {
          fixed = true;
          _.set(repaired, [rowNum, colNum], DownLeft);
        }
        // const UpRight = "└";
        else if (
          (leftBlocked && !rightBlocked && !upBlocked && downBlocked) ||
          (upTrace && rightTrace)
        ) {
          fixed = true;
          _.set(repaired, [rowNum, colNum], UpRight);
        }
        // const UpLeft = "┘";
        else if (
          (!leftBlocked && rightBlocked && !upBlocked && downBlocked) ||
          (upTrace && leftTrace)
        ) {
          fixed = true;
          _.set(repaired, [rowNum, colNum], UpLeft);
        }
      }
    }
  }
  return repaired;
}

function unicode(ch: string) {
  switch (ch) {
    case DownRight:
      return "┌";
    case DownLeft:
      return "┐";
    case UpRight:
      return "└";
    case UpLeft:
      return "┘";
    default:
      return ch;
  }
}

function print(grid: string[][]) {
  for (const row of grid) {
    console.log(row.map((ch) => unicode(ch)).join(""));
  }
}

export function part1(input: string[]) {
  const grid = input.map((line) => line.split(""));
  const repaired = repair(grid);
  if (process.env.AOC_DEBUG) {
    print(repaired);
  }
  return score(repaired);
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function part2(input: string[]) {
  return "TODO";
}
