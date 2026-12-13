# AGENTS.md — PoE2 Knowledge Base Workspace Guide

This repository is the user's personal **Path of Exile 2 (Patch 1.0.0 — Conquerors of Wraeclast)** knowledge base and CLI toolkit.

## Player Profile
- **Server:** International (`https://www.pathofexile.com`)
- **In-game Language:** Traditional Chinese (`zh-TW` / 繁體中文)
- **Active League:** `Conquerors of Wraeclast` (Softcore Trade) — configured in `config.json`
- **Preferred Notes Style:** Traditional Chinese explanations with bilingual (`繁中 (English)`) item, skill, gem, stat, and ascendancy names for International Trade & PoB2 compatibility.

## Available CLI Tools (Node.js >= 22, zero external deps)
Run with `node tools/cli.mjs <command>` (on Windows PowerShell, prefer `node tools/cli.mjs` or `npm.cmd run ...` because `npm.ps1` may be blocked by execution policy).

| Command | Network? | Purpose |
| --- | --- | --- |
| `node tools/cli.mjs sync-all` | Yes | Refresh Trade2 EN/TW data, Exiled-Exchange-2 bilingual dict, PoE2DB index, passive tree, poe.ninja economy & meta, glossaries, and `kb/02-classes/` |
| `node tools/cli.mjs economy` | Yes | Update `data/economy/` and `kb/07-economy/prices-*.md` from poe.ninja |
| `node tools/cli.mjs meta` | Yes | Update `kb/06-builds/meta-*.md` from poe.ninja build-index-state |
| `node tools/cli.mjs search <q>` | Offline | Bilingual search across items, gems, currency, PoE2DB index, and Trade2 stats |
| `node tools/cli.mjs price <q>` | Offline | Look up cached economy prices in `zh-TW` or `en` |
| `node tools/cli.mjs stat <q>` | Offline | Find official Trade2 stat IDs (`explicit.stat_...`, `pseudo...`) from `zh-TW` or `en` |
| `node tools/cli.mjs passive <q>` | Offline | Search Keystones, Notables, and Ascendancy nodes from the synced passive tree |
| `node tools/cli.mjs trade [item] [--stat "詞綴>=N"] [--live]` | Optional (`--live`) | Build International Trade2 search URL from Traditional Chinese input; `--live` queries live listings |
| `node tools/cli.mjs pob-import <pobb.in\|code> [--name slug]` | Yes (if URL) | Decode PoB2 build, translate gems/uniques to `zh-TW`, save to `kb/06-builds/imported/` |
| `node tools/cli.mjs web-fetch <slug> [...]` | Yes | Fetch bilingual PoE2DB pages into `kb/90-reference/poe2db/` |
| `node tools/cli.mjs gen-classes` | Offline | Regenerate `kb/02-classes/*.md` from synced passive tree |
| `node tools/cli.mjs render-tree --class <C> --targets "N1\|Label1,..." --out <svg>` | Offline | Render real PoE2 1.0 passive tree route SVG image from official coordinates |

## Conventions
- Do **not** scrape `poe2wiki.net` programmatically (it is gated by an anti-bot proof-of-work challenge).
- Keep large/ephemeral caches under `data/.cache/` (gitignored).
- When adding new guides to `kb/`, write in Traditional Chinese and include English names in parentheses for items, gems, stats, and mechanics.
- **Standard Build Guide Format (`kb/06-builds/`):** Every new build guide should include:
  1. Both a **Markdown guide** (`<slug>.md`) and a self-contained dark-theme **interactive HTML guide** (`<slug>.html`) with stage tabs, persistent checkboxes (Ascendancy + numbered passive nodes), and copyable Trade CLI & Vendor Regex boxes.
  2. A **visual Passive Skill Tree SVG image** (`kb/06-builds/assets/<slug>-tree.svg`) rendered via `node tools/cli.mjs render-tree` using **ordered 3-stage color-coding (`Name|Label|1..3`)**, compact numbered circles (`起`, `1`–`N`), two-layer strokes (no SVG `<filter>` on `<line>`), and an **unobstructed right-hand legend panel** (never place text boxes over passive clusters!). The guide's passive section must match the exact `1`–`N` numbering and stages.
  3. A **Complete Skill & Spirit Gem Acquisition & Usage table** listing every skill/spirit gem's **exact Uncut Gem Level / Character Level unlock**, category tab (explicitly flagging cross-class tabs like `Occult / 神秘學`), Spirit cost, attribute/low-level (壓等) tips, and exact activation steps (including drag-to-hotbar active releases like `Plague Bearer`).
  4. **Traditional Chinese All-in-One Vendor Regex** verified against `data/dict/trade-stats.json`, plus **NeverSink 1.0 custom overlay filter** links if created under `filters/`.
