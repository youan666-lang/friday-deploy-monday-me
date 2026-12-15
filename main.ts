// Monday Me Is Lawyering Up — one line about deploying on a Friday.
// The rollback plan is a future self; the future self has read the
// pager log and is no longer cooperating with the plan.
// Writes the line to /output/entry.txt (MAKEFUN_OUTPUT_DIR locally:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts).

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const line =
  "I deployed on Friday with a rollback plan called 'Monday me'; Monday me has seen the pager log and is lawyering up.";

const CAP = 140;

function isValid(text: string): boolean {
  if ([...text].length < 1 || [...text].length > CAP) return false;
  if (text.trim() !== text || text.includes("\n")) return false;
  // The joke needs both halves: the named rollback plan and its refusal.
  if (!text.endsWith(".")) return false;
  return text.includes("Monday me") && text.includes("lawyering up");
}

function main(): void {
  if (!isValid(line)) {
    throw new Error(`line must be 1-${CAP} characters, got ${[...line].length}`);
  }
  const dir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), line, { encoding: "utf8", mode: 0o644 });
}

main();
