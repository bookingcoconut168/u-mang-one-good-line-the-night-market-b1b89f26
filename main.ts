import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY =
  "At closing time the night market smells of charcoal and rain, the last lanterns flicker over empty stalls, and the vendors finally sit down to eat what nobody bought.";

// Gate: entry must be 1-200 chars, one sentence about a night market.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().split(/[.!?]/).filter(Boolean).length !== 1) {
  throw new Error(`entry violates gate: ${ENTRY.length} chars`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), ENTRY, "utf8");
