import { chmodSync, existsSync, mkdirSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { validateEntry } from "./validate.ts";

export const FILE_MODE = 0o644;

export function emitEntry(line: string, outDir: string = process.env.OUTPUT_DIR || "/output"): string {
  const text = validateEntry(line);
  if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, "entry.txt");
  const tmpFile = join(outDir, ".entry.txt.tmp");
  writeFileSync(tmpFile, text, { encoding: "utf8", mode: FILE_MODE });
  chmodSync(tmpFile, FILE_MODE);
  renameSync(tmpFile, outFile);
  chmodSync(outFile, FILE_MODE);
  return outFile;
}