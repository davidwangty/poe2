// Installs a headless Path of Building (PoE2) under data/.cache/pob-headless (gitignored).
// Run: node tools/pob-headless/setup.mjs [--tag v0.27.0] [--luajit <path to luajit.exe>]
//
// How it works: PoB's Lua sources use syntax that stock LuaJIT rejects (+=, continue, ?.). PoB ships its own lua51.dll that
// understands it, so we run a normal dynamically linked luajit.exe against that DLL. luajit.exe only refuses the DLL because of a
// version-stamp symbol, which is renamed in our local copy. PoB itself runs unmodified.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { POB_DIR, startPob } from './pob.mjs';

const argv = process.argv.slice(2);
const opt = (k, d) => { const i = argv.indexOf('--' + k); return i >= 0 ? argv[i + 1] : d; };
const REPO_URL = 'https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2';
const repo = path.join(POB_DIR, 'repo');
const runtime = path.join(POB_DIR, 'runtime');
const git = (...a) => execFileSync('git', a, { cwd: fs.existsSync(repo) ? repo : POB_DIR, stdio: ['ignore', 'pipe', 'inherit'], encoding: 'utf8' });

async function latestTag() {
  const r = await fetch('https://api.github.com/repos/PathOfBuildingCommunity/PathOfBuilding-PoE2/releases/latest');
  if (!r.ok) throw new Error('GitHub API ' + r.status);
  return (await r.json()).tag_name;
}

fs.mkdirSync(runtime, { recursive: true });
const tag = opt('tag') ?? await latestTag();
console.log('PoB2 ' + tag);

// 1. source (sparse: skips old passive trees and the exporter)
if (!fs.existsSync(repo)) git('clone', '--quiet', '--depth', '1', '--branch', tag, '--filter=blob:none', '--no-checkout', REPO_URL, repo);
else git('fetch', '--quiet', '--depth', '1', 'origin', `refs/tags/${tag}:refs/tags/${tag}`);
git('sparse-checkout', 'init', '--no-cone');
fs.writeFileSync(path.join(repo, '.git/info/sparse-checkout'), ['/src/*', '!/src/TreeData/0_*', '!/src/Export', '/runtime/lua/*', '/runtime/lua51.dll', '/runtime/lua-utf8.dll', '/changelog.txt', '/LICENSE.md', '/manifest.xml', ''].join('\n'));
git('checkout', '--quiet', '--force', tag);

// 2. LuaJIT executable
const exe = path.join(runtime, 'luajit.exe');
const from = opt('luajit');
if (from) fs.copyFileSync(from, exe);
if (!fs.existsSync(exe)) {
  console.error(`Missing ${exe}\nInstall any x64 LuaJIT 2.1 build that is dynamically linked to lua51.dll, then run again with --luajit <path to luajit.exe>`);
  process.exit(1);
}
const dll = path.join(repo, 'runtime', 'lua51.dll');
const stamp = (b) => b.toString('latin1').match(/luaJIT_version_2_1_\d+/)?.[0];
const want = stamp(fs.readFileSync(dll));
const bin = fs.readFileSync(exe);
const have = stamp(bin);
if (!want || !have || want.length !== have.length) throw new Error(`cannot match LuaJIT version stamps (${have} -> ${want})`);
if (have !== want) { bin.write(want, bin.indexOf(have, 0, 'latin1'), 'latin1'); fs.writeFileSync(exe, bin); }
fs.copyFileSync(dll, path.join(runtime, 'lua51.dll'));

// 3. self test
const pob = await startPob();
const v = await pob.ask({ op: 'version' });
pob.close();
console.log(`OK: headless PoB ${v.version}, passive tree ${v.tree}`);
process.exit(0);
