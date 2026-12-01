export const MAX_CHARS = 200;

export function validateEntry(line: string): string {
  if (typeof line !== "string") throw new TypeError("entry must be a string");
  if (/[\r\n]/.test(line)) throw new Error("entry must be a single line");
  if (line.trim().length === 0) throw new Error("entry must not be blank");
  const chars = Array.from(line).length;
  if (chars < 1 || chars > MAX_CHARS) throw new Error(`entry must be 1..${MAX_CHARS} characters, got ${chars}`);
  if (Buffer.from(line, "utf8").toString("utf8") !== line) throw new Error("entry must be valid UTF-8");
  return line;
}