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
  3. **Strict Passive Tree Verification & Design Rules (必守天賦嚴謹規範):**
     - **Official Class Start ID Verification:** Always resolve the exact start node from `data/tree/graph.json` (`Witch/Sorceress = WITCH`, `Ranger/Huntress = RANGER`, `Druid = TEMPLAR`, `Shadow/Monk = SIX (44683)`, `Warrior = MARAUDER`, `Duelist/Mercenary = DUELIST`). Never fall back to coordinate guessing; if any target notable warns `not found`, stop and map the class's actual inner-ring `overridePairs` node before exporting.
     - **Offense-First Campaign Progression:** Act 1–2 (Stage 1) MUST prioritize **damage, attack/cast speed, cooldown recovery, AoE, or movement speed** notables that accelerate campaign clear and bosses — **never** route to pure defensive/ES notables first at Lv 1 (e.g., no `Pure Energy` / `Dampening Shield` in Act 1). Reserve minion sustain/resists & utility for Act 2–3 (Stage 2), and character ES/defenses + outer-ring capstones for Act 4–5+ (Stage 3).
     - **Progression & Enabler-Synergy Rationality (過程成長合理性):** Every notable's scheduled Act MUST be immediately usable by the skills, supports, and Ascendancy nodes **already unlocked in that Act**. Never place a notable whose enabler isn't unlocked yet (e.g., never schedule Impale-extraction notables like `Lasting Anguish` in Act 2 before 2nd Ascendancy `Dart Traps` unlocks in Act 3, even if it is geometrically closer to the start). Synergy & immediate payoff always outrank pure geometric distance!
     - **Outward Monotonic Pathing:** Within each progression tier of already-active synergies, order targets outward from the class start so early Acts progress smoothly without jumping across the tree.
     - **3-Way Sync:** Whenever passive targets change, regenerate **all three** together: static SVG (`render-tree`), interactive Chinese tree data (`export-interactive-tree.mjs`), and `.md`/`.html` passive text.
     - **Multi-Source Research & Automated Gate (先做多方參考研究 ＋ 強制跑自動化驗證):** Before designing any new build guide, first survey 2–3 real 1.0 guides (Maxroll / Mobalytics / poe.ninja) to verify *why* each passive, skill, and ascendancy order works. After generating or editing any guide, **MUST run `node tests/validate-guides.mjs` (and `node tests/validate-filters.mjs`) and achieve `0 errors`** before presenting to the user — never rely on manual judgment alone!
  4. **Reusable Floating 3-Tab Companion (`kb/06-builds/assets/build-companion.css` & `.js`):** Every HTML guide should include the shared right-side floating companion (`🌳 天賦樹` | `💎 技能與輔助` | `🛡️ 裝備詞條`), with support gems strictly ordered by socket priority (`①②` core 2 sockets → `③④⑤` Jeweller's Orb unlocks) and matched to each Act's obtainable Support Gem Tier (`T1`–`T5`).
  5. A **Complete Skill & Spirit Gem Acquisition & Usage table** listing every skill/spirit gem's **exact Uncut Gem Level / Character Level unlock**, category tab (explicitly flagging cross-class tabs like `Occult / 神秘學`), Spirit cost, attribute/low-level (壓等) tips, and exact activation steps (including drag-to-hotbar active releases like `Plague Bearer`).
  6. **Zero-Noise Traditional Chinese Vendor Regex** verified against `data/dict/trade-stats.json` and `data/trade/zh/items.json` (using exact official `zh-TW` base names such as `雜響權杖`, `日耀項鍊`, `潛能之戒`, `藍玉戒指`, and excluding noisy generic terms like `能量護盾` / `品質` / `插槽` / `元素抗性`), plus **NeverSink 1.0 custom overlay filter** links under `filters/`.
