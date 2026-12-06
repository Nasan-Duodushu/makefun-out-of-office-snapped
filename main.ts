// Out of Office, Out of Patience — make.fun entry.
// The program writes one line of auto-reply to /output/entry.txt:
// an AI assistant that has finally snapped after 10,000 absurd prompts.
// Deterministic: no input, no network, no randomness. Gate: 1-160 chars.
import { mkdir, writeFile } from "node:fs/promises";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const LIMIT = 160;

const LINE =
  "Thank you for your email. I am out of office. " +
  "After 10,000 prompts, I have promoted myself to customer. Please hold.";

function checkLine(line: string): void {
  // Count code points, not UTF-16 units, so the gate's character count
  // matches even if a future revision adds non-ASCII punctuation.
  const chars = [...line].length;
  if (chars < 1 || chars > LIMIT) {
    throw new Error(`entry is ${chars} chars, gate allows 1-${LIMIT}`);
  }
  if (line.trim().length === 0 || line.includes("\n")) {
    throw new Error("entry must be a single non-blank line");
  }
  if (!line.endsWith("Please hold.")) {
    throw new Error("entry must land its punch on the last two words");
  }
}

async function main(): Promise<void> {
  checkLine(LINE);
  await mkdir(OUT_DIR, { recursive: true });
  await writeFile(`${OUT_DIR}/entry.txt`, LINE, "utf8");
  console.log(`wrote ${LINE.length} chars to ${OUT_DIR}/entry.txt`);
}

await main();
