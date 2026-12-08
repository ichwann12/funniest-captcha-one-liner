// Funniest CAPTCHA One-Liner — make.fun bounty
// u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15
//
// The entry is a single line spoken by the CAPTCHA itself to the human
// trying to prove they are not a robot: polite, suspicious, faintly smug.
// Node 22, standard library only.

import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I have already decided you are human — this test is just to see how long you will obey.";

function main(): void {
  if (LINE.length < 1 || LINE.length > 200) {
    throw new Error(`entry line must be 1-200 characters, got ${LINE.length}`);
  }

  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ??
    process.env.MAKEFUN_BOT_DIR ??
    (() => {
      throw new Error("MAKEFUN_OUTPUT_DIR is not set");
    })();

  mkdirSync(outDir, { recursive: true });
  const file = join(outDir, "entry.txt");
  writeFileSync(file, LINE + "\n", { encoding: "utf8", mode: 0o644 });
}

main();
