import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry text lives in sentence.ts so it can be edited on its own.
import { ENTRY } from "./sentence.ts";

function validate(text: string): string {
  if (text.length < 1) throw new Error("entry must be at least 1 character");
  if (text.length > 199) throw new Error(`entry must be at most 199 characters (got ${text.length})`);
  if (/\s$/.test(text)) throw new Error("entry must not end with trailing whitespace");
  return text;
}

function main(): void {
  const out = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
  const entry = validate(ENTRY);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, entry, "utf8");
  console.log(`wrote ${entry.length} characters to ${out}`);
}

main();
