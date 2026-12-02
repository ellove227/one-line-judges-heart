import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const base = new URL(".", import.meta.url).pathname;
const line = readFileSync(join(base, "line.txt"), "utf8").replace(/\s+$/, "");
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), line + "\n");
console.log(line);
