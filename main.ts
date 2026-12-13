// Taste of Home: One Line, One Trick — make.fun entry
// Writes exactly one line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Node 22, no dependencies. Deterministic: same bytes on every run.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The trick is the real one: rendang only tastes like home once the
// coconut milk splits and the beef fries dark in its own oil. The hidden
// piece under the rice is the house rule nobody writes down.
const LINE =
  "Rendang like home: cook it past polite — let the coconut milk split so beef fries dark and caramelised in its own oil, then hide one piece under the rice for whoever washes the wok.";

if (!LINE.trim() || LINE.includes("\n")) {
  throw new Error("entry must be exactly one non-empty line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the validated line");
}
console.log(LINE);
