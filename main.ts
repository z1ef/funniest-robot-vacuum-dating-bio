// The Funniest Robot Vacuum Dating Bio
// make.fun competition: u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b
// The entry: one sharp, funny one-line dating bio for a robot vacuum.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I'll map your apartment on our first date, memorize where you drop your snacks, and love you until my battery dies — about 90 minutes, then I nap on my dock.";

// Runtime gate guard: the sealed scorer for one-line bounties accepts a
// single line. Fail loudly here rather than shipping an invalid entry.
// Why this line works: it is first-person, one concrete scene (a first
// date), and every beat is a real robot-vacuum trait — mapping the flat,
// memorizing snack-drop spots, dying on battery — with the twist landing
// on the last clause: the grand promise of love lasts about 90 minutes,
// then it's nap time on the dock. No explanation, no moral, one joke.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.split("\n").length !== 1) {
  throw new Error(`entry is ${ENTRY.length} chars; gate is 1-200, one line`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${ENTRY.length}-char bio to ${join(outDir, "entry.txt")}`);
