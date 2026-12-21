// Proud, Then Horizontal Again — entry program (Node 22, stdlib only).
//
// One-line excuse for sleeping through an alarm, chosen from a dozen
// drafts against the judge brief: comedy first, then fresh and
// specific, then something a real person would mutter half asleep.
// The winner avoids the stock dead-phone / broken-alarm lines. Its
// setup is a small victory (waking at the 7 a.m. alarm and sitting
// up proud), the turn is self-sabotage (lying back down to
// celebrate), and the payoff is the specific, believable 9:40
// resurfacing. The repeated "woke" makes the loop land fast and
// wastes no words. The program writes exactly that text to
// /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry, I woke at the 7 a.m. alarm, sat up feeling proud, lay back down to celebrate, and woke up at 9:40.";

// The sealed scorer only accepts 1-140 characters of non-whitespace
// text on exactly one line. Validate before writing so a bad line
// fails loudly here instead of silently scoring 0. The opening check
// below guards the brief: it must read as a spoken excuse from the
// first word, not as a standalone anecdote about alarms.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry line must be 1-140 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be blank or whitespace-only");
  }
  if (line.includes("\n") || line.includes("\r") || line.includes("\t")) {
    throw new Error("entry line must be exactly one line (no newline or tab)");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not have leading or trailing space");
  }
  if (!line.startsWith("Sorry, I woke")) {
    throw new Error("entry line must open as a spoken excuse");
  }
  if (!line.includes("alarm")) {
    throw new Error("entry line must name the alarm it slept through");
  }
  // The payoff is the specific resurfacing time; without it the line
  // is only a setup. Guard it so a future edit cannot drop the punch.
  if (!line.endsWith("woke up at 9:40.")) {
    throw new Error("entry line must land on the 9:40 payoff");
  }
}

validateLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`wrote ${outDir}/entry.txt (${LINE.length} chars)`);
