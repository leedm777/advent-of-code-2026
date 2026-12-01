import _ from "lodash";

export type Room = {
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

export function decodeRoomName(room: Room): Room {
  const decodedName = _(room.name)
    .map((ch) => {
      if (ch === "-") {
        return " ";
      }
      const chCode = ch.charCodeAt(0) - "a".charCodeAt(0);
      const decodedChCode = (chCode + room.sectorId) % 26;
      return String.fromCharCode(decodedChCode + "a".charCodeAt(0));
    })
    .join("");
  return {
    ...room,
    name: decodedName,
  };
}
export function part2(input: string[]) {
  return _(input)
    .map(parseRoom)
    .filter(isRealRoom)
    .map(decodeRoomName)
    .find(({ name }) => name === "northpole object storage")?.sectorId;
}
