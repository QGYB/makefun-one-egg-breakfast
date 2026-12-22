import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Crack one egg straight into a spoonful of sizzling chili crisp: the white frills into red, shattering lace and the molten yolk spills over toasty garlic crunch.";

const MAX_CODE_POINTS = 180;

// LF, VT, FF, CR, NEL, LINE SEPARATOR, PARAGRAPH SEPARATOR
const LINE_BREAKS = new Set([0x0a, 0x0b, 0x0c, 0x0d, 0x85, 0x2028, 0x2029]);

function validate(line: string): string {
  if (line.trim().length === 0) {
    throw new Error("entry line is empty");
  }
  const count = [...line].length;
  if (count > MAX_CODE_POINTS) {
    throw new Error(`entry line is ${count} code points, limit is ${MAX_CODE_POINTS}`);
  }
  if ([...line].some((ch) => LINE_BREAKS.has(ch.codePointAt(0)!))) {
    throw new Error("entry line contains a line break");
  }
  return line;
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), validate(LINE), { encoding: "utf8" });
