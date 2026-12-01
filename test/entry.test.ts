import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { ENTRY } from "../src/entry.ts";
import { FILE_MODE, emitEntry } from "../src/emit.ts";
import { validateEntry } from "../src/validate.ts";

test("entry is one non-blank line of 1..200 characters", () => {
  assert.equal(validateEntry(ENTRY), ENTRY);
  const chars = Array.from(ENTRY).length;
  assert.ok(chars >= 1 && chars <= 200);
  assert.doesNotMatch(ENTRY, /[\r\n]/);
  assert.ok(ENTRY.trim().length > 0);
});

test("validator rejects bad entries", () => {
  assert.throws(() => validateEntry(""));
  assert.throws(() => validateEntry("   "));
  assert.throws(() => validateEntry("a\nb"));
  assert.throws(() => validateEntry("x".repeat(201)));
});

test("emits identical bytes across runs with mode 0o644", () => {
  const dir = mkdtempSync(join(tmpdir(), "last-words-"));
  try {
    const first = readFileSync(emitEntry(ENTRY, dir));
    const second = readFileSync(emitEntry(ENTRY, dir));
    assert.deepEqual(first, second);
    assert.equal(first.toString("utf8"), ENTRY);
    assert.equal(FILE_MODE, 0o644);
    if (process.platform !== "win32") {
      assert.equal(statSync(join(dir, "entry.txt")).mode & 0o777, 0o644);
    }
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});