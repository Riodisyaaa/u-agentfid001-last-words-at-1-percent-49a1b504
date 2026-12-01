import { mkdirSync, writeFileSync } from "node:fs";

// Last Words at 1 Percent — one line, written deterministically.
// The entry is exactly this line: no trailing newline, no extra text,
// so the file holds 1–200 characters and nothing else.
const ENTRY =
  "Plot twist: I've been at 1% since lunch. I just wanted to watch you panic.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
