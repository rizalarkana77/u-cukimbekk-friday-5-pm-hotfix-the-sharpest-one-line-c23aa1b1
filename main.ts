// Friday 5 PM Hotfix: one commit subject, no filler.
// It names what broke (the login loop), that it is patched, and lets
// the hour carry the wit: the weekend is restored, nothing more said.
// Restraint is the point; a tired engineer reads this in one glance.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "fix(auth): login loop patched at Friday 5pm; weekend restored";

const length = [...line].length;
if (length < 1 || length > 100) {
  throw new Error(`gate: entry.txt must be 1-100 characters, got ${length}`);
}
if (line.includes("\n")) {
  throw new Error("entry must be exactly one line");
}
for (const required of [
  "fix(auth):",
  "login loop",
  "patched",
  "Friday 5pm",
  "weekend restored",
]) {
  if (!line.includes(required)) {
    throw new Error(`commit line must state ${required}`);
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(`entry.txt written: ${length} characters, one line`);
