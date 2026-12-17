// Self-Incriminating Bug Lines: The Long Comedy Jam — entry for make.fun
// Writes one line to entry.txt. Gate: 1-200 characters.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Bug-report subject line where every step incriminates the reporter:
// proofread twice, sent to 312 staff, confirmed with own password.
// 111 of 200 chars (55.5%).
const ENTRY =
  "BUG: Undo won't unsend the email I proofread twice, sent to all 312 staff, then confirmed with my own password.";

const MIN_CHARS = 1;
const MAX_CHARS = 200;

function validateEntry(text: string): void {
  const n = [...text].length;
  if (n < MIN_CHARS || n > MAX_CHARS || text.trim().length === 0) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${n}`);
  }
  if (text.includes("\n")) throw new Error("entry must be one line");
  for (const slot of ["BUG:", "312 staff", "my own password"]) {
    if (!text.includes(slot)) throw new Error(`entry is missing slot: ${slot}`);
  }
}
validateEntry(ENTRY);

const outDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== ENTRY) throw new Error("entry.txt does not match ENTRY");
