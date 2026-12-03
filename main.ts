import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// ---------------------------------------------------------------------------
// The line: a one-line review written as the cat judging its human.
// Why this line: it uses the review format itself as the joke (a star rating
// split across two verdicts), it lands its twist on the door ritual — the cat
// asks to go out, then immediately demands back in, and the human's job is
// just to operate the door — and it grounds the comedy in two concrete,
// shared-house details: the warm laptop as the cat's heated bed, and the
// meow/open/leave/close loop every cat owner knows. It stays past the usual
// can-opener and empty-bowl material by making the human's door policy the
// thing being reviewed, not the food. One sentence, nothing wasted.
// ---------------------------------------------------------------------------
const LINE =
  "Five stars for the warm laptop, zero for the door policy: I meow, he opens it, I leave, he closes it, repeat.";

// Gate guard: the sealed scorer requires /output/entry.txt to be UTF-8 text
// of 1 to 120 characters, not only whitespace. Fail loudly here instead of
// shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 120) {
  throw new Error(`entry line must be 1-120 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}
if (LINE.includes("\n")) {
  throw new Error("entry line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
