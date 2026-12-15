// Monday Me Is Lawyering Up
// The program writes its entry text to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const entry = "I deployed on Friday with a rollback plan called 'Monday me'; Monday me has seen the pager log and is lawyering up.";

function countChars(text: string): number {
  return [...text].length;
}

function isValid(text: string): boolean {
  const chars = countChars(text);
  if (chars < 1 || chars > 140) return false;
  if (text.trim() !== text) return false;
  if (!/Monday me/.test(text) || !/pager log/.test(text)) return false;
  return true;
}

function main(): void {
  if (!isValid(entry)) {
    throw new Error(
      `entry must be 1-140 characters, got ${countChars(entry)} chars`,
    );
  }
  const targetDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
  if (!existsSync(targetDir)) mkdirSync(targetDir, { recursive: true });
  writeFileSync(join(targetDir, "entry.txt"), entry, { encoding: "utf8", mode: 0o644 });
}

main();
