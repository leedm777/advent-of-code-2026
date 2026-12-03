import _ from "lodash";
import { fetchInput, isErrorWithCode } from "./aoc.ts";
import { Command } from "commander";

const program = new Command();

function parseNumberList(str: string): number[] {
  return _(str)
    .split(",")
    .map((s) => parseInt(s, 10))
    .value();
}

program
  .name("advent-of-code-2026")
  .description("AoC 2026 Solutions")
  .option(
    "--days <days>",
    "Comma seperated list of days to run",
    parseNumberList,
    _.range(1, 26),
  )
  .option(
    "--years <years",
    "Comma seperated list of years to run",
    parseNumberList,
    _.range(15, 26),
  );

async function main(argv: string[]) {
  program.parse(argv);
  const { years, days } = program.opts();

  for (const year of years) {
    for (const day of days) {
      try {
        const dayStr = `${year * 100 + day}`;
        const solver = await import(`./day${dayStr}.ts`);
        const puzzleInput = await fetchInput(year, day);

        console.log(`${year + 2000} Day ${day}:`);

        const begin1 = process.hrtime.bigint();
        const soln1 = solver.part1(puzzleInput);
        const millis1 = (process.hrtime.bigint() - begin1) / 1000000n;
        console.log(
          `  part1: ${JSON.stringify(soln1, null, 2)} (${millis1} ms)`,
        );

        const begin2 = process.hrtime.bigint();
        const soln2 = solver.part2(puzzleInput);
        const millis2 = (process.hrtime.bigint() - begin2) / 1000000n;
        console.log(
          `  part2: ${JSON.stringify(soln2, null, 2)} (${millis2} ms)`,
        );
      } catch (err: unknown) {
        // ERR_MODULE_NOT_FOUND means the solver is missing; skip
        if (isErrorWithCode(err) && err.code === "ERR_MODULE_NOT_FOUND") {
          continue;
        }
        throw err;
      }
    }
  }
}

main(process.argv).catch((err) =>
  process.nextTick(() => {
    throw err;
  }),
);
