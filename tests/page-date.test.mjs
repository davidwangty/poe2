// The `updated=` date of a generated page moves only when the content changes: not in a fresh clone, where every data file is new.
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { pageDate, writePage } from '../tools/lib/core.mjs';
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'page-date-')), file = path.join(dir, 'page.md'); let errors = 0; const ok = (what, pass) => { if (!pass) { errors++; console.log(`✗ ${what}`); } };
const page = (date, body, eol = '\n') => ['<!-- generated -->', `<!-- meta: updated=${date}; version=1; time=1; for=x -->`, '', body].join(eol), read = () => fs.readFileSync(file, 'utf8');
ok('a new page is written', writePage(file, page('2026-01-01', 'a')) && read() === page('2026-01-01', 'a'));
ok('same content keeps the old date', !writePage(file, page('2026-02-02', 'a')) && read() === page('2026-01-01', 'a'));
ok('new content takes the new date', writePage(file, page('2026-02-02', 'b')) && read() === page('2026-02-02', 'b'));
fs.writeFileSync(file, page('2026-02-02', 'b', '\r\n')); ok('Windows line ends are not new content', !writePage(file, page('2026-03-03', 'b')));
ok('today looks like a date', /^\d{4}-\d\d-\d\d$/.test(pageDate()));
fs.rmSync(dir, { recursive: true }); console.log(errors ? `page-date: ${errors} failed` : 'page-date: PASS'); process.exitCode = errors ? 1 : 0;
