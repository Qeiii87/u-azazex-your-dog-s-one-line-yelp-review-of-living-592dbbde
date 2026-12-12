// Your Dog's One-Line Yelp Review of Living With You
// A program that writes one line to /output/entry.txt: a Yelp-style
// review of living with its owner, written from the dog's point of view.
// The grader runs `node /bot/main.ts` with cwd `/`, so the
// output directory comes from MAKEFUN_OUTPUT_DIR ("/output"
// in the grader) and never from a relative path.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The line: four stars, not five — dinner is always late and the
// human hogs the couch. The exact household detail is the good
// slipper, still half-eaten under the bed. The thing that keeps
// this dog renewing its lease is the 6pm belly rubs.
const LINE =
  "★★★★☆ — Dinner is always late, my human hogs the couch, and the good slipper is still half-eaten under the bed. But those 6pm belly rubs? Worth renewing my lease.";

if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`entry line must be 1-199 characters, got ${LINE.length}`);
}

if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE, "utf8");
