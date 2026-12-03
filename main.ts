// doomsday-prediction-20261203 — make.fun entry
// Writes one single line: the funniest doomsday prediction —
// February 29, 2080, when leap day demands overtime pay and
// time itself goes on strike.
// No network, fully deterministic; the only side effect is
// writing /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "February 29, 2080 — the world ends when leap day demands overtime pay and time itself goes on strike.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// Gate: the entry must be 1-200 characters, a single line, not whitespace only.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry length ${LINE.length} is outside the 1-200 character gate`);
}
if (LINE.includes("\n") || LINE.includes("\r") || LINE.trim().length === 0) {
  throw new Error("entry must be a single non-empty line");
}

// Create the output folder if needed, never remove it.
mkdirSync(OUT_DIR, { recursive: true });

// Write the prediction with no trailing newline.
writeFileSync(OUT_FILE, LINE, "utf8");

// Read-back verification: the file on disk must match the line exactly,
// so a stale or partial write can never slip through unnoticed.
// The check also re-asserts the gate on the bytes actually written,
// including the no-carriage-return rule for a single clean line.
const written = readFileSync(OUT_FILE, "utf8");
if (written !== LINE) {
  throw new Error("read-back verification failed: /output/entry.txt does not match the entry");
}
if (written.length < 1 || written.length > 200 || written.includes("\n") || written.includes("\r")) {
  throw new Error(`read-back length ${written.length} is outside the 1-200 character gate`);
}
