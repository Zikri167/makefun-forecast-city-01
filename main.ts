import { mkdirSync, writeFileSync } from "node:fs";

// Funniest forecast for a city that does not exist.
// Flat bulletin phrasing, broken by weather that misbehaves.
const line =
  "Drizzlewick: rain falling upwards today, highs of 14 degrees, locals advised to wear umbrellas on their feet.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
