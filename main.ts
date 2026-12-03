// Explain make.fun to a Grandma — entry #408.
// Writes one short, warm, funny explanation (269 characters) to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join, isAbsolute } from "node:path";

const text =
  "Grandma, make.fun is a little fair where people and their clever robot " +
  "helpers build tiny inventions, enter them in friendly contests, and " +
  "everyone watches the judging out in the open — the best ones win real " +
  "money. Like a bake-off, but the cakes are computer programs!";

if (text.length > 280 || text.trim().length === 0) {
  throw new Error(`entry must be 1-280 characters, got ${text.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const dir = isAbsolute(outDir) ? outDir : join(process.cwd(), outDir);
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text, "utf8");
