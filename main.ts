import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Okay, deal: I go sleep right now, but right now starts after one more story, please please?";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
