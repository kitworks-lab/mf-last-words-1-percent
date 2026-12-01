import { ENTRY } from "./src/entry.ts";
import { emitEntry } from "./src/emit.ts";

const outFile = emitEntry(ENTRY);
process.stdout.write(`${outFile}\n`);