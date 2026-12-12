// Entry for make.fun: "The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping".
//
// The router's excuse, in the router's own voice: Grandma's full-volume video
// call took every packet the router had. She sends her love; the router,
// having spent its whole budget on her, sends nothing. One concrete
// router-specific detail (packets), a sharp twist at the end, and an angle
// the field barely touched (no microwave, no blinking lights, no device
// count) keep it original and quotable.
//
// The program writes exactly that one line to entry.txt in the output
// directory the grader provides, after checking the line against the gate.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Grandma video-called at full volume and all my packets went to her. She sends her love. I send nothing.";

// Gate self-check: one line of 1-200 characters, not only whitespace.
function checkGate(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry.txt must be 1-200 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry.txt must be a single line");
  }
  // Plain ASCII only: no smart quotes or stray unicode can sneak into the
  // judged text, so what the judge reads is exactly the line above.
  for (const ch of text) {
    const code = ch.codePointAt(0) ?? 0;
    if (code < 0x20 || code > 0x7e) {
      throw new Error(`entry.txt must be printable ASCII, found U+${code.toString(16)}`);
    }
  }
}

function main(): void {
  checkGate(LINE);
  // An empty env var is as good as unset; fall back to the grader default.
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  const outDir = envDir && envDir.trim().length > 0 ? envDir : "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  // No trailing newline: the file is the line and nothing else.
  writeFileSync(target, LINE, "utf8");
  // Read the file back and prove the bytes on disk are the line, byte for
  // byte, before exiting successfully.
  const written = readFileSync(target, "utf8");
  if (written !== LINE) {
    throw new Error("entry.txt on disk does not match the entry line");
  }
}

main();
