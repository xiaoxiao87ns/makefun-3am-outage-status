import * as fs from "node:fs";
import * as path from "node:path";

const line =
  "Prod took a nap it wasn't scheduled for. Engineers are awake, logs are open, coffee's hot — next update in 15 minutes.";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || path.join(process.cwd(), "output");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), line, "utf8");
console.log(line);
console.log(`chars: ${line.length}`);
