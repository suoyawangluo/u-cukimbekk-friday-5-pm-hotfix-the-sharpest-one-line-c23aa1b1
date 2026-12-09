import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "fix(checkout): stop empty carts 500ing; weekend restored";
if (entry.length < 1 || entry.length > 100 || entry.includes("\n")) {
  throw new Error(`entry must be one line of 1-100 characters, got ${entry.length}`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
