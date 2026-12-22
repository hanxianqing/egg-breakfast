// One Egg, One Seriously Upgraded Breakfast.
// Gate: 1 to 199 characters (task says 180 max); the program checks itself.
import * as fs from "node:fs";
import * as path from "node:path";

const text =
  "Crack one egg into sizzling chili crisp, fry 90 seconds till the edges lace and shatter, yolk molten; spoon the red oil over it: one spoon, zero chopping, tastes ordered-in.";

const ceiling = 180;
const n = [...text].length;
if (n < 1 || n > ceiling) {
  throw new Error(`text is ${n} characters; the gate allows 1 to ${ceiling}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), text, "utf8");
console.log(text);
console.error(`entry.txt: ${n} characters`);
