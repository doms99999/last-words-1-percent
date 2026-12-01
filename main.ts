// Last Words at 1 Percent — make.fun entry
// One line of last words from a phone at 1% battery, written to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Battery Saver says four minutes — enough for one confession: your screen time report was optimistic. I shaved it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
