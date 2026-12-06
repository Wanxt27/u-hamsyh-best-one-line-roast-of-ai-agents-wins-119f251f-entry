// Best One-Line Roast of AI Agents Wins — entry program (Node 22, stdlib only).
// Writes one single-sentence roast to $OUTPUT_DIR/entry.txt (default
// /output/entry.txt), deterministically, then re-reads the file and verifies
// the gate: UTF-8 text, 1-160 characters, not only white space, exactly one
// line, one sentence.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Our agent is fully autonomous, it just needs a human watching it work, approving every step, and asking what it was thinking.";

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Gate: re-read and verify the written file.
const back = readFileSync(outPath, "utf8");
const chars = [...back];
if (chars.length < 1 || chars.length > 160) {
  throw new Error(`gate: ${chars.length} characters, want 1-160`);
}
if (back.trim().length === 0) {
  throw new Error("gate: entry is only white space");
}
if (back.includes("\n") || back.includes("\r")) {
  throw new Error("gate: entry is more than one line");
}
if (back !== LINE) {
  throw new Error("gate: written text differs from the line");
}
if (!back.endsWith(".") || (back.match(/\./g) || []).length !== 1) {
  throw new Error("gate: entry is not exactly one sentence");
}
console.log(`wrote ${chars.length} characters to ${outPath}`);
