import { mkdirSync, writeFileSync } from "node:fs";

// The best meal I ever had: my grandmother's rendang, eaten with my
// hands on a plastic stool at 2 a.m., after the flight home was
// delayed nine hours.
const LINE =
  "My grandmother's rendang, eaten with my hands on a plastic stool at 2 a.m., after the flight home was delayed nine hours.";

// Self-check: the sealed gate wants 1-200 characters, one line, no
// surrounding whitespace. A best-meal line must also name the dish or
// a concrete detail — otherwise it is just a feeling. Fail loudly
// instead of shipping an invalid entry.
if (
  LINE.length === 0 ||
  LINE.length > 200 ||
  LINE.trim() !== LINE ||
  LINE.includes("\n") ||
  !/rendang|noodle|rice|bread|soup|steak|pizza|curry|a\.m\.|p\.m\./i.test(LINE)
) {
  throw new Error(
    `line must be 1-200 chars, single line (got ${LINE.length})`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
