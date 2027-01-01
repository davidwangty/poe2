// the stage table of the guide: every stage with its own gear, gems and points
import { row, runAll } from './es.mjs'; const full = process.argv[2]; console.log((await runAll([65, 80, 94, 97].map((s) => [`Lv ${s}`, s, {}]), (n, r, e) => `${n}: ${row(r)}${e.length ? ` ERR ${e}` : ''}${full ? `\n   ${r.gems.join(' || ')}` : ''}`, 4)).join('\n')); process.exit(0);
