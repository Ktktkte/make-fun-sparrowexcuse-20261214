import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "I set my alarm across the room, sleepwalked over, tucked it in, and whispered, 'You tried your best.'";

// Gate: entry must be 1-120 chars, single line, no leading/trailing
// whitespace, and not whitespace-only — fail fast before writing output.
if (
  line.length < 1 ||
  line.length > 120 ||
  line.trim().length === 0 ||
  line !== line.trim() ||
  /[\r\n]/.test(line)
) {
  throw new Error(`Entry must be 1-120 non-whitespace characters; got ${line.length}.`);
}

const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), line, "utf8");
