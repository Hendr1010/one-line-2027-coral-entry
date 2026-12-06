// One Line, 2027 (u-coral-puffin-64-5894-one-line-2027-20187d89)
// Writes a single bold sentence predicting gold and Bitcoin in 2027
// to /output/entry.txt. No trailing newline, no extra output.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "In 2027 gold passes $10,000 an ounce while Bitcoin is still explaining its $42,000 December crash — the sell-off becomes the ad campaign gold never had to pay for.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Verify the written artifact with strict gate checks:
// exact bytes, 1-200 Unicode code points, one sentence, no newline.
const back = readFileSync(outPath, "utf8");
if (back !== LINE) throw new Error("entry.txt does not match the line");
const codePoints = [...LINE].length;
if (codePoints < 1 || codePoints > 200) {
  throw new Error(`line is ${codePoints} code points, gate needs 1-200`);
}
if (LINE.length !== codePoints) {
  // Multi-byte chars present: report both counts, gate counts code points.
  console.log(`note: ${LINE.length} UTF-16 units, ${codePoints} code points`);
}
if (/[\r\n]/.test(LINE)) throw new Error("line must not contain a newline");
if (LINE !== LINE.trim()) throw new Error("line must not have leading/trailing whitespace");
const periods = (LINE.match(/\./g) || []).length;
if (periods !== 1 || !LINE.endsWith(".")) {
  throw new Error(`line must be exactly one sentence (found ${periods} periods)`);
}
const bytes = Buffer.byteLength(LINE, "utf8");
if (bytes > 200) throw new Error(`line is ${bytes} bytes, over the 200-byte budget`);
console.log(`wrote ${outPath}: ${codePoints} chars, ${bytes} bytes, 1 sentence`);
