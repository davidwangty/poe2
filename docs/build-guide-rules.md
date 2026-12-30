# Build guide rules (read before you write or change a guide)

AGENTS.md has the short version. This file has every rule, the page format, the PoB method and the order of work.

## ⛔ Build Guide Hard Rules (寫攻略前必讀 — 比下面所有格式規範都優先)

**The validator is the gate, not your judgment.** Run `node tests/validate-guides.mjs` and `node tests/validate-filters.mjs` after every guide edit and fix until `0 errors`. Never edit the validator, `tests/guide-terms-allowlist.json` or `tests/support-constraints.json` just to make a guide pass — fix the guide. Report remaining ⚠ warnings to the user.

1. **No facts from memory (禁止憑記憶寫數值).** Every number, gem level, Spirit cost, mana cost, item requirement and notable effect must come from repo data (`data/tree/*.json`, `data/dict/*.json`) or a PoE2DB page fetched with `node tools/cli.mjs web-fetch <Page_Name>` into `kb/90-reference/poe2db/`. If you cannot find it there, write `⚠️待遊戲內驗證` — never state it as fact.
2. **Official bilingual names only (官方雙語名稱).** Every `繁中 (English)` pair must use the official English name *and* the official zh-TW name (first line of the PoE2DB page, `data/dict/items.json`, or trade-stats `Allocates …`). Support gems carry their tier numeral (`延長持續時間 I`, `連鎖 III`). Look up with `node tools/cli.mjs search <name>` before writing. Known non-existent names: `快速前進 (Fast Forward)`, `過載 (Overcharge)`, `Strip Away`.
3. **Read the mechanics file first:** [kb/04-mechanics/support-constraints-1.0.md](kb/04-mechanics/support-constraints-1.0.md). Supports with hidden preconditions or downsides (e.g. `精心設陷` needs `引爆`, `連鎖反應` only from Stealth, `穿刺` support blocks extraction, `多重陷阱` costs cooldown uses) must have that condition written next to them. When you discover a new one, add it to that file **and** to `tests/support-constraints.json`.
4. **Check skill tags before routing passives.** Find the main skills' tags on PoE2DB (e.g. traps are `Attack`) and include matching generic notables (Attack damage, Spell damage, Minion …) in the value-per-point comparison.
5. **Single source of truth for passives.** Passive routes live only in `tools/lib/build-specs.mjs` (official `zhName`, `zhStats` paraphrasing only numbers that exist in the official stats, `label`, `stage`, `act`). Regenerate with `node tools/cli.mjs regen-trees <slug>`. The `.md`/`.html` passive sections must name every route notable as `繁中 (English)` in the same order, state the exact `totalPoints`, and mark any other notable mentioned as `路線外／可選／塗油`. HTML must reference the SVG file (`<img src="assets/…-tree.svg">`) — never inline or base64-embed it.
6. **Research record is mandatory.** Before writing or redesigning a guide, create/update `kb/06-builds/research/<slug>-sources.md`: ≥4 source URLs (international + 繁中 such as 惡魔貓／巴哈／Gamerch), and a `## 差異` table (our choice vs mainstream + reason). Where sources disagree, say so in the guide.
7. **No hype without numbers.** Avoid 天花板／無腦／秒王／回滿／翻倍／神技 unless a number backs it (validator warns). Write the downside of every choice (mana cost, reduced damage, requirement level).

## Order of work (one guide)

1. **Research:** `usage.mjs` on decoded top players, poe.ninja list with the main skill's *Linked Gems*, two or more international guides, one Traditional Chinese source. Write `kb/06-builds/research/<slug>-sources.md` as you go: it is the place for numbers, not the chat.
2. **Calculate:** first `node tools/dev/pob.mjs <build> uniques supports nodes` ([fast-work.md](fast-work.md)), then `tools/pob-headless/` (`pob.mjs`, `optimize.mjs`) for what it cannot answer. Explain the damage as a chain (`kb/04-mechanics/damage-method-1.0.md`). One script per question set, results to JSON in `data/.cache/`, print one table of at most 20 rows.
3. **Route:** edit `tools/lib/build-specs.mjs`, then `node tools/cli.mjs regen-trees <slug>`.
4. **Write** the `.md` (tables generated from the JSON), the companion data, the filter overlays, the rows in `kb/06-builds/README.md`, `kb/home.md`, `filters/README.md`.
5. **Finish:** `node tools/dev/check.mjs`, two small screenshots (`shot.mjs`), `node tools/dev/ship.mjs <message file>`.

New guide: also register it in `tools/lib/site.mjs` `NAV`, `tests/validate-guides.mjs` `BUILDS` and `tools/lib/gen-classes.mjs` `GUIDES`.

## What PoB does not tell you

- **Extra projectiles of a minion or a grenade are not counted.** PoB shows the losses of `多重射擊 II` only. Compare every support choice with the Linked Gems on poe.ninja before you publish.
- Not modelled: Flame Wall added to allies, vortex copies, extra impales, runic ward, armour break of minions, Life Drain, Bounty, raised minion limits, unlock conditions of passives.
- **212 passives are locked** (197 open only for the Oracle). Our optimizer, routes, cards and validator reject them; a player's PoB may still contain them.
- Switch on a node's condition before you call it worthless (enemy ignited, low life, recently used …).
- `withQuestRewards`, class `overridePairs` and attribute picks change the result: use the helpers in `tools/pob-headless/`.
- `whatif` item swaps are wrong; use the `gear` op.
- **Gem level in the XML is `level` + `corruptLevel`.** A gem with `level="19" corruptLevel="1"` is a level 20 gem. Label it, price it and check its requirements as level 20.
- **PoB 0.28.0 does not import Prospero's Coins** (issue #3100, fix #3139 not merged on 2026-12-30). An imported Assassin shows two empty coin slots: ask for the coins' text and add them by hand.
- **Default enemy: a pinnacle boss** (the user's choice). `*MaximumHitTaken` leaves out critical hits: without protection divide by 1.3 (boss pages: 5% chance, +30%). `TotalEHP` is an average, so show both.
- **A published code must be the state of the guide.** Our scripts set supports and attribute picks after the load, so save the state through `ops.xml`. Then check three things: supports against the skill table, attribute requirements, and the numbers against the guide (`mk-codes3.mjs` and `cmp-gems.mjs` in `data/.cache/calc-2026-12/`).
- **Quest rewards with a choice** are `VariantOverride` entries. If effective life looks low, check that they are in the file.
- **One weapon in both weapon sets is imported into set I only.** PoB then also un-ticks set II on that weapon's skills. Fill `Weapon 1 Swap` and set `set1`/`set2` per skill before you calculate; do not read the imported ticks as the player's settings.

**Rotation and mapping (user feedback, 2026-12-25):**

- Never write "stand near the boss until X is stacked". Nobody does that. Damage starts at once and stacks build up meanwhile.
- With damage over time, start the ailment first and curse after it, unless a simulation shows a clear gain (more than 10%) for the other order.
- Give each guide a mapping choice next to the boss choice. A small loss of damage (1–3%) for a larger area is right for mapping when normal monsters already die at once. Target radius 4.6–5 m; see `kb/04-mechanics/how-builds-work-1.0.md`, 「刷圖和打王看什麼」.

## Page syntax (`tools/lib/markdown.mjs`)

- First lines: `<!-- meta: updated=…; version=…; time=…; for=… -->`, optional `<!-- companion: … -->`, H1, short intro, `> [!KEY] 三個重點`, `<!-- legend -->`.
- `> [!KEY|NOTE|TIP|IMPORTANT|WARNING|CAUTION] title` · `<!-- tabs: group -->` / `<!-- tab: title -->` / `<!-- /tabs -->` · `<!-- details: summary -->` / `<!-- /details -->` · `<!-- box: kind | title -->` / `<!-- /box -->`.
- Before a list or table: `steps`, `cards`, `compact`, `wide`, `kv`, `plain`, `tiles`, `filter`, `scroll`. Column titles: 6 characters or fewer.
- `繁中 (English)` becomes a linked name with the official text. `- [ ]` is a saved checkbox. A `regex` code block gets a copy button.
- Live prices: `<!--p:名稱-->…<!--/p-->`, also `名稱*3`, `甲+乙`, `@date`, `@div`. `build-site` fills them. Never start a paragraph with one.

## Page format

- **Standard Build Guide Format (`kb/06-builds/`):** Every new build guide should include:
  1. Both a **Markdown guide** (`<slug>.md`) and a self-contained dark-theme **interactive HTML guide** (`<slug>.html`) with stage tabs, persistent checkboxes (Ascendancy + numbered passive nodes), and copyable Trade CLI & Vendor Regex boxes.
  2. A **visual Passive Skill Tree SVG image** (`kb/06-builds/assets/<slug>-tree.svg`) rendered via `node tools/cli.mjs regen-trees <slug>` (targets in `tools/lib/build-specs.mjs`) using **ordered 3-stage color-coding (`Name|Label|1..3`)**, compact numbered circles (`起`, `1`–`N`), two-layer strokes (no SVG `<filter>` on `<line>`), and an **unobstructed right-hand legend panel** (never place text boxes over passive clusters!). The guide's passive section must match the exact `1`–`N` numbering and stages.
  3. **Strict Passive Tree Verification & Design Rules (必守天賦嚴謹規範):**
     - **Official Class Start ID & Full `overridePairs` Verification:** Always resolve the exact start node from `data/tree/graph.json` (`Witch/Sorceress = WITCH`, `Ranger/Huntress = RANGER`, `Druid = TEMPLAR`, `Shadow/Monk = SIX (44683)`, `Warrior = MARAUDER`, `Duelist/Mercenary = DUELIST`). Always apply the class's official GGG 1.0 `overridePairs` to **both allocated AND unlit background nodes** (never display Monk names on Shadow's inner ring!), and **never** route through unallocatable PoE1-style `Mastery` center emblems (`k === 0 && /Mastery$/i`).
     - **Value-Per-Point & Weighted Synergy Routing (效益優先＋加權路徑，禁止盲目最短路徑):** NEVER connect passives using blind unweighted shortest-path BFS that walks through dead/useless travel nodes! Always use **build-aware weighted routing (Dijkstra)** that favors synergistic small passives (e.g., Trap/Minion/Poison/EV-ES small nodes) over dead `+5 Attribute` travel nodes, and **quantitatively evaluate marginal DPS / EHP gain per point (每點效益)** so high-value adjacent clusters along the trunk are picked up for build completeness rather than skipped.
     - **Offense-First Campaign Progression:** Act 1–2 (Stage 1) MUST prioritize **damage, attack/cast speed, cooldown recovery, AoE, or movement speed** notables that accelerate campaign clear and bosses — **never** route to pure defensive/ES notables first at Lv 1 (e.g., no `Pure Energy` / `Dampening Shield` in Act 1). Reserve minion sustain/resists & utility for Act 2–3 (Stage 2), and character ES/defenses + outer-ring capstones for Act 4–5+ (Stage 3).
     - **Progression & Enabler-Synergy Rationality (過程成長合理性):** Every notable's scheduled Act MUST be immediately usable by the skills, supports, and Ascendancy nodes **already unlocked in that Act**. Never place a notable whose enabler isn't unlocked yet (e.g., never schedule Stealth-trigger notables like `Prospero's Pact` before `Detonate` (Lv 31) is in the rotation). Synergy & immediate payoff always outrank pure geometric distance!
     - **Outward Monotonic Pathing:** Within each progression tier of already-active synergies, order targets outward from the class start so early Acts progress smoothly without jumping across the tree.
     - **3-Way Sync:** Whenever passive targets change, edit `tools/lib/build-specs.mjs`, run `node tools/cli.mjs regen-trees <slug>` (SVG + interactive data together), then update `.md`/`.html` passive text. The validator fails on any mismatch in names, order coverage or point totals.
     - **Dual-Region Multi-Source Research & Automated Gate (國內外多方參考研究 ＋ 傷害效益試算 ＋ 強制自動化驗證):** Before designing or optimizing any build guide, survey **BOTH** International 1.0 guides (`Maxroll` / `Mobalytics` / `poe.ninja` / `Conquest Capped` / `poe-vault`) **AND** Traditional Chinese campaign guides (`devilcatpoe.com` / 巴哈姆特 PoE2 版) — combining endgame scaling with Act 1–3 hands-on leveling nuances — and verify DPS/EHP-per-point efficiency mathematically. After generating or editing any guide, **MUST run `node tests/validate-guides.mjs` (and `node tests/validate-filters.mjs`) and achieve `0 errors`** before presenting to the user — never rely on manual judgment alone!
  4. **Reusable Floating 3-Tab Companion (`kb/06-builds/assets/build-companion.css` & `.js`):** Every HTML guide should include the shared right-side floating companion (`🌳 天賦樹` | `💎 技能與輔助` | `🛡️ 裝備詞條`), with support gems strictly ordered by socket priority (`①②` core 2 sockets → `③④⑤` Jeweller's Orb unlocks) and matched to each Act's obtainable Support Gem Tier (`T1`–`T5`).
  5. A **Complete Skill & Spirit Gem Acquisition & Usage table** listing every skill/spirit gem's **exact Uncut Gem Level / Character Level unlock**, category tab (explicitly flagging cross-class tabs like `秘巫` or `元素`; tab names from the PoE2DB pages `Uncut_Skill_Gem` / `Uncut_Spirit_Gem`), Spirit cost, attribute/low-level (壓等) tips, and exact activation steps (including drag-to-hotbar active releases like `Plague Bearer`).
  6. **Zero-Noise Traditional Chinese Vendor Regex** verified against `data/dict/trade-stats.json` and `data/trade/zh/items.json` (using exact official `zh-TW` base names such as `雜響權杖`, `日耀項鍊`, `潛能之戒`, `藍玉戒指`, and excluding noisy generic terms like `能量護盾` / `品質` / `插槽` / `元素抗性`), plus **NeverSink 1.0 custom overlay filter** links under `filters/`.
