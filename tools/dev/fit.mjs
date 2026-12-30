#!/usr/bin/env node
// any command | node tools/dev/fit.mjs [name]   prints at most 5,000 bytes, keeps the whole text in data/.cache/out/<name>.txt
import { printFit } from '../lib/out.mjs';
let s = ''; process.stdin.setEncoding('utf8'); for await (const c of process.stdin) s += c;
printFit(s.trimEnd(), process.argv[2] || 'fit');
