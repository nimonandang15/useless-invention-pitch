# AGENT.md — useless-invention-pitch

Build notes for the Makefun "The Useless Invention Pitch Tank" entry
(u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7).

- `main.ts` is the whole program: it asserts the line is exactly 171 characters
  with no newline, creates the output directory, and writes the line to
  `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`) with no trailing newline.
- Node 22+ runs TypeScript as-is; no build step, no dependencies, no network.
- Verify with `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`, then
  byte-check the output (`wc -c` should read 171).
- The line: a named made-up object (the Umbrella Hat) with a plain everyday job
  (keep your head dry) it fails to improve — it moves the rain into your shoes —
  sold deadpan to the investor, closing on "technically still an umbrella".
