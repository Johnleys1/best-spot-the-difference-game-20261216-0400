// Double Take Bakery — Spot the Difference
// Copies the static game into MAKEFUN_OUTPUT_DIR using only the Node
// standard library, so it runs with nothing installed.
// Run with: node main.ts
import { cpSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const gameDir = join(here, "game");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");

mkdirSync(outDir, { recursive: true });
// Game files at the output root (index.html opens directly)…
cpSync(gameDir, outDir, { recursive: true });
// …and the game folder itself, preserved as-is.
cpSync(gameDir, join(outDir, "game"), { recursive: true });

console.log("Double Take Bakery copied to " + outDir);
