// He Did It: Framing the Toy Mouse Beside the Fallen Flowerpot
// Wordless comic illustration entry for make.fun.
// The program copies the bundled 1024x1024 PNG into the output
// directory provided by the grader. It writes nowhere else, so
// repeated runs are byte-identical and deterministic.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const source = join(botDir, "entry.png");
const destination = join(outputDir, "entry.png");

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, destination);
// The gag: a proud, innocent cat points at a tiny toy mouse beside
// the overturned flowerpot, while its own muddy paw-print trail,
// soil-smeared nose, and leaf on its head give it away.
console.log("entry.png written");
