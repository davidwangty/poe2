# Build guide rules (read before you write or change a guide)

AGENTS.md has the rules that always apply, and `node tools/dev/check.mjs` enforces what a check can catch: its error says what to change. This file has what is left: the order of work, the PoB method, the page syntax and the page format.

## Rules no check catches

1. **Known non-existent names:** `快速前進 (Fast Forward)`, `過載 (Overcharge)`, `Strip Away`.
2. **Read the mechanics file first:** [kb/04-mechanics/support-constraints-1.0.md](kb/04-mechanics/support-constraints-1.0.md).
3. **Check skill tags before routing passives.** Find the main skills' tags on PoE2DB (e.g. traps are `Attack`) and include matching generic notables (Attack damage, Spell damage, Minion …) in the value-per-point comparison.
4. **The passive section names the route notables in route order.**
5. **Where sources disagree, say so in the guide.**

## Order of work (one guide)

1. **Research:** `usage.mjs` on decoded top players, poe.ninja list with the main skill's *Linked Gems*, two or more international guides (`Maxroll`, `Mobalytics`, `Conquest Capped`, `poe-vault`), one Traditional Chinese source (`devilcatpoe.com`, 巴哈姆特 PoE2 版, Gamerch). Write `kb/06-builds/research/<slug>-sources.md` as you go: it is the place for numbers, not the chat.
2. **Calculate:** first `node tools/dev/pob.mjs <build> uniques supports nodes` ([fast-work.md](fast-work.md)), then `tools/pob-headless/` (`pob.mjs`, `optimize.mjs`) for what it cannot answer. Explain the damage as a chain (`kb/04-mechanics/damage-method-1.0.md`). One script per question set, results to JSON in `data/.cache/`, print one table of at most 20 rows.
3. **Route:** edit `tools/lib/build-specs.mjs`, then `node tools/cli.mjs regen-trees <slug>`.
4. **Write** the `.md` (tables generated from the JSON), the companion data, the filter overlays, the rows in `kb/06-builds/README.md`, `kb/home.md`, `filters/README.md`.
5. **Finish:** `node tools/dev/check.mjs` (report the remaining ⚠ warnings to the user), two small screenshots (`shot.mjs`), `node tools/dev/ship.mjs <message file>`.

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
  1. A **Markdown guide** (`<slug>.md`) with stage tabs, persistent checkboxes (Ascendancy + numbered passive nodes), and copyable Trade CLI & Vendor Regex boxes.
  2. A **visual Passive Skill Tree SVG image** (`kb/06-builds/assets/<slug>-tree.svg`) rendered via `node tools/cli.mjs regen-trees <slug>` (targets in `tools/lib/build-specs.mjs`) using **ordered 3-stage color-coding (`Name|Label|1..3`)**, compact numbered circles (`起`, `1`–`N`), two-layer strokes (no SVG `<filter>` on `<line>`), and an **unobstructed right-hand legend panel** (never place text boxes over passive clusters!). The guide's passive section must match the exact `1`–`N` numbering and stages.
  3. **Passive tree design rules:**
     - **Value per point (每點效益):** quantitatively evaluate the marginal DPS / EHP gain per point, so high-value adjacent clusters along the trunk are picked up for build completeness rather than skipped.
     - **Offense-First Campaign Progression:** Act 1–2 (Stage 1) MUST prioritize **damage, attack/cast speed, cooldown recovery, AoE, or movement speed** notables that accelerate campaign clear and bosses — **never** route to pure defensive/ES notables first at Lv 1 (e.g., no `Pure Energy` / `Dampening Shield` in Act 1). Reserve minion sustain/resists & utility for Act 2–3 (Stage 2), and character ES/defenses + outer-ring capstones for Act 4–5+ (Stage 3).
     - **Progression & Enabler-Synergy Rationality (過程成長合理性):** Every notable's scheduled Act MUST be immediately usable by the skills, supports, and Ascendancy nodes **already unlocked in that Act**. Never place a notable whose enabler isn't unlocked yet (e.g., never schedule Stealth-trigger notables like `Prospero's Pact` before `Detonate` (Lv 31) is in the rotation). Synergy & immediate payoff always outrank pure geometric distance!
     - **Outward Monotonic Pathing:** Within each progression tier of already-active synergies, order targets outward from the class start so early Acts progress smoothly without jumping across the tree.
  4. **Companion data:** support gems strictly ordered by socket priority (`①②` core 2 sockets → `③④⑤` Jeweller's Orb unlocks).
  5. A **Complete Skill & Spirit Gem Acquisition & Usage table** listing every skill/spirit gem's **exact Uncut Gem Level / Character Level unlock**, category tab (explicitly flagging cross-class tabs like `秘巫` or `元素`; tab names from the PoE2DB pages `Uncut_Skill_Gem` / `Uncut_Spirit_Gem`), Spirit cost, attribute/low-level (壓等) tips, and exact activation steps (including drag-to-hotbar active releases like `Plague Bearer`).
  6. **Traditional Chinese Vendor Regex** verified against `data/dict/trade-stats.json` and `data/trade/zh/items.json` (exact official `zh-TW` base names), plus **NeverSink 1.0 custom overlay filter** links under `filters/`.
