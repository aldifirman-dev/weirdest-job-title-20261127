// make.fun: Weirdest Job Title: Blind Judge Showdown — Senior Apologizer for Self-Driving Cars
import { mkdir, writeFile } from "node:fs/promises";

// The entry is 39 characters.
const entry = "Senior Apologizer for Self-Driving Cars";

// Keep the competition entry within its length limit and on one nonblank line.
if (entry.length < 1 || entry.length > 60 || /[\r\n]/.test(entry) || !/\S/.test(entry)) {
  throw new Error("Entry must be 1–60 characters, a single non-whitespace line.");
}

await mkdir("/output", { recursive: true });
await writeFile("/output/entry.txt", entry, "utf8");
