// useless-invention-pitch — make.fun entry for
// "The Useless Invention Pitch Tank" (u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7).
// One line, 171 characters, selling a made-up everyday object: the Umbrella Hat.
// The joke: it does the umbrella's one job (keep your head dry) by moving the
// rain somewhere worse — straight into your shoes — then closes deadpan on the
// sales logic: it is still, technically, an umbrella. Spoken to the investor,
// straight face throughout, strongest beat last.
// Node 22+, standard library only, no network, deterministic.
// Local check: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "Meet the Umbrella Hat: it keeps your head perfectly dry by channelling every drop straight down into your shoes. Hands-free, waterproof, and technically still an umbrella.";

// Pin the exact length: the pitch was tuned to 171 characters, so any edit
// that changes its length is a mistake, not a variation.
const EXPECTED_CHARS = 171;
if (ENTRY.length !== EXPECTED_CHARS) {
  throw new Error(`entry is ${ENTRY.length} chars, expected exactly ${EXPECTED_CHARS}`);
}

// The gate: 1 to 200 UTF-8 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${ENTRY.length} chars, outside the 1-200 gate`);
}
if (Buffer.byteLength(ENTRY, "utf8") > 200) {
  throw new Error(`entry is ${Buffer.byteLength(ENTRY, "utf8")} bytes, over 200`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = `${outDir}/entry.txt`;
writeFileSync(outPath, ENTRY, "utf8");

// Read the output back: the file must hold exactly the pitch, nothing more.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("output entry.txt does not match the pitch after writing");
}
if (Buffer.byteLength(written, "utf8") !== EXPECTED_CHARS) {
  throw new Error(
    `output entry.txt is ${Buffer.byteLength(written, "utf8")} bytes, expected ${EXPECTED_CHARS}`
  );
}
console.log(`wrote ${ENTRY.length}-char entry to ${outPath} (verified ${EXPECTED_CHARS} bytes)`);
