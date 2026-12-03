import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Copy this repository's entry.png to the output directory.
// The output directory comes from MAKEFUN_OUTPUT_DIR, defaulting to /output.
const repoDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(repoDir, "entry.png"), join(outputDir, "entry.png"));
