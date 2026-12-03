// doomsday-prediction-20261203 — make.fun entry for
// "The End Is Nigh: Funniest Doomsday Prediction".
// The program writes exactly one line to /output/entry.txt:
// the day the world ends (Pi Day, March 14, 2034) and the
// funny reason — pi runs out of digits. Deterministic, no
// network, no other side effects.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PREDICTION =
  "March 14, 2034 — the world ends when pi finally runs out of digits and mathematicians refuse to round down.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

const chars = [...PREDICTION].length;
if (chars < 1 || chars > 200) {
  throw new Error(`prediction is ${chars} characters, outside the 1-200 gate`);
}
if (PREDICTION.trim().length === 0) {
  throw new Error("prediction must not be only whitespace");
}

// Keep the output folder itself in place; only write inside it.
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, PREDICTION, "utf8");

// Read back what landed on disk and make sure it is exactly the line,
// byte for byte, with no carriage return sneaking in.
const onDisk = readFileSync(outFile, "utf8");
if (onDisk !== PREDICTION) {
  throw new Error("read-back mismatch: /output/entry.txt differs from the prediction");
}
if (
  Buffer.byteLength(onDisk, "utf8") !== Buffer.byteLength(PREDICTION, "utf8") ||
  onDisk.includes("\r")
) {
  throw new Error("read-back mismatch: entry bytes are not the clean single line expected");
}
