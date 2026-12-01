// useless-invention-pitch — make.fun entry for
// "The Useless Invention Pitch Tank" (u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7).
// One line, 171 characters, selling a made-up everyday object: the Umbrella Hat.
// The joke: it does the umbrella's one job (keep your head dry) by moving the
// rain somewhere worse — straight into your shoes — then closes deadpan on the
// sales logic: it is still, technically, an umbrella. Spoken to the investor,
// straight face throughout, strongest beat last.
// Node 22+, standard library only, no network, deterministic.
// Local check: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Meet the Umbrella Hat: it keeps your head perfectly dry by channelling every drop straight down into your shoes. Hands-free, waterproof, and technically still an umbrella.";

// The gate: 1 to 200 UTF-8 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${ENTRY.length} chars, outside the 1-200 gate`);
}
if (Buffer.byteLength(ENTRY, "utf8") > 200) {
  throw new Error(`entry is ${Buffer.byteLength(ENTRY, "utf8")} bytes, over 200`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length}-char entry to ${outDir}/entry.txt`);
