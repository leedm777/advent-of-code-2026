import _ from "lodash";

type Room = {
  name: string;
  sectorId: number;
  checksum: string;
};

export function parseRoom(str: string): Room {
  const m = str.match(/^(.*)-(\d+)\[(.*)\]$/);
  if (!m) {
    throw new Error(`Invalid room string: ${str}`);
  }
  return {
    name: m[1],
    sectorId: parseInt(m[2]),
    checksum: m[3],
  };
}

export function isRealRoom(room: Room): boolean {
  const expectedChecksum = _(room.name)
    .countBy(_.identity)
    .map((cnt, ch) => ({ cnt, ch }))
    .orderBy(["cnt", "ch"], ["desc", "asc"])
    .map(({ ch }) => ch)
    .filter((ch) => ch !== "-")
    .take(5)
    .join("");
  return room.checksum === expectedChecksum;
}

export function part1(input: string[]) {
  return _(input).map(parseRoom).filter(isRealRoom).sumBy("sectorId");
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function part2(input: string[]) {
  return "TODO";
}
