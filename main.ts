import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I die right before the movie kiss because you've rewound it six nights running; text her, I'm begging you.";

if (entry.length < 1 || entry.length > 280 || entry.includes("\n")) {
  throw new Error("entry must be one line of 1-280 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
