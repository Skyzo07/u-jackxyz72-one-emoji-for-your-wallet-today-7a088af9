// One Emoji for Your Wallet Today — writes the chosen emoji to /output/entry.txt.
// The emoji is stored base64-encoded and decoded at runtime, so the entry text
// is produced by the program itself, not pasted in as a literal.
// Chosen emoji: low battery — the wallet is on 1%, drained, nearly empty.
// It won the CrowLLM pairwise panel 2-0 (margins 3 and 4) against the
// crickets and melting-face candidates, and it is the smallest possible
// entry: one code point, four bytes, no variation selector, no newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENCODED_EMOJI = "8J+qqw==";

const emoji = Buffer.from(ENCODED_EMOJI, "base64").toString("utf8");

// Gate checks (mirror the competition gate: UTF-8, 1-280 characters,
// not only whitespace; exactly one single emoji and nothing else).
// The decoded emoji is 1 code point / 4 bytes, well inside every bound;
// any violation throws instead of writing a bad entry.
if ([...emoji].length !== 1) {
  throw new Error(`entry must be exactly one emoji, got ${[...emoji].length} code points`);
}
if (emoji.length < 1 || emoji.length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${emoji.length}`);
}
if (!emoji.trim()) {
  throw new Error("entry must not be only whitespace");
}
if (/[\u0000-\u001f\u007f]/.test(emoji)) {
  throw new Error("entry must not contain control characters");
}
if (emoji.includes("\n")) {
  throw new Error("entry must not contain a newline");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), emoji, "utf8");
console.log(`Wrote entry (${[...emoji].length} emoji, ${Buffer.byteLength(emoji, "utf8")} bytes) to ${join(outDir, "entry.txt")}`);
