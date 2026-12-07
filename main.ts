import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One funny sentence excusing another delay of a game studio's biggest game.
// Revision: recast the flat draft as a formal studio announcement quietly
// falling apart, and pushed the joke one absurd step further — the guild
// elects a mayor and refuses to leave the starting village at all.
const line =
  "We regret to announce another delay: our tutorial worked so well that the playtesters formed a guild, elected a mayor, and now refuse to leave the starting village and start the actual game.";

if (!line.trim()) {
  throw new Error("entry must not be blank");
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (line.length > 200) {
  throw new Error(`entry is ${line.length} characters; the limit is 200`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(`Wrote entry.txt (${line.length} characters) to ${outputDir}`);
