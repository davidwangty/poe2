// Every file that AGENTS.md, DESIGN.md and docs/*.md name must exist, so that the instructions cannot point to nothing.
// Links count from the file they are in; paths in `code` count from the project folder. data/.cache/ is not in git and is left out.
import fs from 'node:fs'; import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const DOCS = ['AGENTS.md', 'DESIGN.md', ...fs.readdirSync(path.join(ROOT, 'docs')).filter((f) => f.endsWith('.md')).map((f) => `docs/${f}`)];
const FOLDERS = 'kb|tools|tests|docs|data|calc|filters|assets';
const PATH_RE = new RegExp(`(?<![\\w./-])(?:${FOLDERS})/[\\w./-]+\\.(?:mjs|md|json|css|lua|js|cmd|html|svg)(?![\\w*])`, 'g');
const exists = (p) => fs.existsSync(path.join(ROOT, p));
const errors = [];

for (const doc of DOCS) fs.readFileSync(path.join(ROOT, doc), 'utf8').split(/\r?\n/).forEach((line, i) => {
  for (const m of line.matchAll(/\]\(([^)#\s]+)[^)]*\)/g)) {
    if (/^https?:/.test(m[1])) continue;
    const target = path.posix.normalize(path.posix.join(path.posix.dirname(doc), m[1]));
    if (!exists(target)) errors.push(`${doc}:${i + 1}: link ${m[1]} → ${target} does not exist; a link counts from the folder of ${doc}`);
  }
  for (const code of line.matchAll(/`([^`]+)`/g)) for (const [file] of code[1].matchAll(PATH_RE)) {
    if (!file.startsWith('data/.cache/') && !exists(file)) errors.push(`${doc}:${i + 1}: ${file} does not exist; correct the path or delete the sentence`);
  }
});

for (const e of errors) console.log(`✗ ${e}`);
console.log(`${DOCS.length} agent docs: ${errors.length} errors`);
process.exitCode = errors.length ? 1 : 0;
