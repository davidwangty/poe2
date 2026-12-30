// Prints at most 5,000 bytes: the terminal tool cuts results of about 5.5 KB and more, and one Chinese character is 3 bytes.
// The whole text goes to data/.cache/out/<name>.txt, and the last line says so.
import fs from 'node:fs'; import path from 'node:path';
const DIR = path.resolve(import.meta.dirname, '../../data/.cache/out');
export function printFit(text, name, limit = 5000) {
  if (Buffer.byteLength(text) <= limit) return console.log(text);
  fs.mkdirSync(DIR, { recursive: true }); fs.writeFileSync(path.join(DIR, `${name}.txt`), text);
  const keep = []; let size = 0; const lines = text.split('\n');
  for (const l of lines) { size += Buffer.byteLength(l) + 1; if (size > limit - 150) break; keep.push(l); }
  console.log(`${keep.join('\n')}\n… ${lines.length - keep.length} more lines: data/.cache/out/${name}.txt`);
}
