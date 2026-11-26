// Texts From Your Future Self — make.fun bounty entry.
// Writes one funny text message from your future self to /output/entry.txt
// (or $MAKEFUN_OUTPUT when set, for local testing).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Future you here: stop buying the extended warranty. You live to 94, the toaster outlives us both, and yes — the crypto finally moons. Sell it.";

const out = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, ENTRY + "\n", "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${out}`);
