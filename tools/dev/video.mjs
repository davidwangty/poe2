#!/usr/bin/env node
// node tools/dev/video.mjs <YouTube url> [--lang zh-TW]   title, chapters, links (PoB, poe.ninja) and the official names that are said, in one call.
// The transcript with time stamps goes to data/.cache/yt/<id>.txt: read only the parts you need. Needs yt-dlp.
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process'; import { ROOT, loadParts } from '../lib/damage-chain.mjs'; import { printFit } from '../lib/out.mjs';
const url = process.argv[2]; const id = url?.match(/(?:v=|youtu\.be\/|shorts\/|live\/)([\w-]{11})/)?.[1]; if (!id) { console.error('usage: node tools/dev/video.mjs <YouTube url> [--lang zh-TW]'); process.exit(1); }
const li = process.argv.indexOf('--lang'); const want = li > 0 ? process.argv[li + 1] : null; const dir = path.join(ROOT, 'data/.cache/yt'); fs.mkdirSync(dir, { recursive: true });
const yt = (...a) => execFileSync('yt-dlp', ['--skip-download', '--no-warnings', ...a, `https://www.youtube.com/watch?v=${id}`], { encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'pipe'] });
const infoFile = path.join(dir, `${id}.json`); if (!fs.existsSync(infoFile)) fs.writeFileSync(infoFile, yt('--dump-json')); const v = JSON.parse(fs.readFileSync(infoFile, 'utf8'));
const mm = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`; const file = path.join(dir, `${id}.txt`);
if (!fs.existsSync(file)) {
  const made = Object.keys(v.subtitles || {}).filter((l) => l !== 'live_chat'), auto = Object.keys(v.automatic_captions || {}); const order = [want, 'zh-TW', 'zh-Hant', 'zh', v.language, 'en'].filter(Boolean); const spoken = [want, `${v.language}-orig`, v.language, 'en-orig', 'en'].filter(Boolean); // automatic captions: the spoken language. A machine translation is worse and YouTube answers 429; a dubbed video has one `-orig` for each dub
  const lang = order.find((l) => made.includes(l)) || made[0] || spoken.find((l) => auto.includes(l));
  if (lang) { yt('--write-subs', '--write-auto-subs', '--sub-langs', lang, '--sub-format', 'json3', '-o', path.join(dir, id)); const j = JSON.parse(fs.readFileSync(path.join(dir, `${id}.${lang}.json3`), 'utf8')); let o = '', last = -99; for (const e of j.events) { if (!e.segs) continue; const t = e.tStartMs / 1000; const s = e.segs.map((x) => x.utf8).join('').replace(/\s+/g, ' ').trim(); if (!s) continue; if (t - last >= 30) { o += `\n[${mm(t)}] `; last = t; } o += `${s} `; } fs.writeFileSync(file, o.trim()); }
}
const text = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : ''; const all = `${text}\n${v.description}`; const low = all.toLowerCase(); const out = [`${v.title}｜${v.channel}｜${mm(v.duration)}｜${v.upload_date}`];
if (v.chapters?.length) out.push(`章節：${v.chapters.map((c) => `${mm(c.start_time)} ${c.title}`).join('；')}`);
out.push(...[...new Set(v.description.match(/https?:\/\/\S+/g) || [])].filter((u) => /pobb|poe\.?ninja|pastebin|poe2db|maxroll|mobalytics/.test(u)).map((u) => `連結：${u}`));
const said = []; for (const p of loadParts().parts) { const n = Math.max(p.zh?.length > 2 ? all.split(p.zh).length - 1 : 0, p.en?.length > 5 ? low.split(p.en.toLowerCase()).length - 1 : 0); if (n && !said.some((x) => x.en === p.en)) said.push({ ...p, n }); }
out.push(`提到的正式名稱：${said.sort((a, b) => b.n - a.n).slice(0, 40).map((p) => `${p.zh}（${p.en}，${p.slot}）${p.n}`).join('；') || '沒有（字幕可能是俗名，用 look.mjs 查）'}`, text ? `字幕：data/.cache/yt/${id}.txt（${text.split('\n').length} 段，每段 30 秒）` : '沒有字幕');
printFit(out.join('\n'), `video-${id}`);
