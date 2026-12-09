import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry: string =
  "chore: minor tidy-up, no behavior change (214 files, +8,431/-8,429; the other two lines are load-bearing)";

if (entry.length >= 120) throw new Error(`entry too long: ${entry.length} >= 120`);
if (entry.includes("\n")) throw new Error("entry must be one line");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
