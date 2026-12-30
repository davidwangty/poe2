# Build guide rules (read before you write or change a guide)

`node tools/dev/check.mjs` enforces what a check can catch, and its error says what to change. This file has what is left.

- **Read first:** [support conditions](../kb/04-mechanics/support-constraints-1.0.md).
- **Check skill tags before routing passives.** Find the main skills' tags on PoE2DB (e.g. traps are `Attack`) and include matching generic notables (Attack damage, Spell damage, Minion …) in the value-per-point comparison.
- **Where sources disagree, say so in the guide.**

## Order of work (one guide)

1. **Research:** `usage.mjs` on decoded top players, poe.ninja list with the main skill's *Linked Gems*, two or more international guides (`Maxroll`, `Mobalytics`, `Conquest Capped`, `poe-vault`), one Traditional Chinese source (`devilcatpoe.com`, 巴哈姆特 PoE2 版, Gamerch). Write `kb/06-builds/research/<slug>-sources.md` as you go: it is the place for numbers, not the chat.
2. **Calculate:** first `node tools/dev/pob.mjs <build> uniques supports nodes` ([fast-work.md](fast-work.md)), then `tools/pob-headless/` (`pob.mjs`, `optimize.mjs`) for what it cannot answer. Explain the damage as a chain (`kb/04-mechanics/damage-method-1.0.md`). One script per question set, results to JSON in `data/.cache/`, print one table of at most 20 rows.
3. **Route:** edit `tools/lib/build-specs.mjs`, then `node tools/cli.mjs regen-trees <slug>`.
4. **Write** the `.md` (tables generated from the JSON), the companion data and the filter overlays.
5. **Finish:** `node tools/dev/check.mjs` (report the remaining ⚠ warnings to the user), two small screenshots (`shot.mjs`), `node tools/dev/ship.mjs <message file>`.

## What PoB does not tell you

- **Extra projectiles of a minion or a grenade are not counted.** PoB shows the losses of `多重射擊 II` only. Compare every support choice with the Linked Gems on poe.ninja before you publish.
- Not modelled: Flame Wall added to allies, vortex copies, extra impales, runic ward, armour break of minions, Life Drain, Bounty, raised minion limits, unlock conditions of passives.
- **A player's PoB may contain passives that are locked in the game** (197 of the 212 open only for the Oracle).
- Switch on a node's condition before you call it worthless (enemy ignited, low life, recently used …).
- `withQuestRewards`, class `overridePairs` and attribute picks change the result: use the helpers in `tools/pob-headless/`.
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

- After the meta line: optional `<!-- companion: … -->`, H1, short intro, `> [!KEY] 三個重點`, `<!-- legend -->`.
- `> [!KEY|NOTE|TIP|IMPORTANT|WARNING|CAUTION] title` · `<!-- tabs: group -->` / `<!-- tab: title -->` / `<!-- /tabs -->` · `<!-- details: summary -->` / `<!-- /details -->` · `<!-- box: kind | title -->` / `<!-- /box -->`.
- Before a list or table: `steps`, `cards`, `compact`, `wide`, `kv`, `plain`, `tiles`, `filter`, `scroll`. Column titles: 6 characters or fewer.
- `繁中 (English)` becomes a linked name with the official text. `- [ ]` is a saved checkbox. A `regex` code block gets a copy button.
- Live prices: `<!--p:名稱-->…<!--/p-->`, also `名稱*3`, `甲+乙`, `@date`, `@div`. `build-site` fills them.

## Page format

1. **Guide:** stage tabs, copyable trade searches and vendor regex (base names from `data/trade/zh/items.json`, stats from `data/dict/trade-stats.json`), links to the files in `filters/`.
2. **Skill table:** for every skill and spirit gem the uncut gem level or character level that unlocks it, the category tab (say so when it is another class's tab, such as `秘巫` or `元素`; tab names from the PoE2DB pages `Uncut_Skill_Gem` / `Uncut_Spirit_Gem`), spirit cost, attribute and low-level (壓等) tips, and how to activate it (also a release that must be dragged to the hotbar, such as `Plague Bearer`).
3. **Supports** in socket order: the two core sockets (`①②`), then the ones from Jeweller's Orbs (`③④⑤`).
4. **Passive route:**
   - Compare the gain in damage and effective life **per point**, so that a strong cluster next to the trunk is not skipped.
   - Acts 1–2: damage, speed, cooldown recovery, area or movement speed. Acts 2–3: minion sustain, resistances, utility. From Act 4: the character's own defence and the outer-ring capstones.
   - A notable comes only when the skills, supports and ascendancy nodes of that act can use it (`Prospero's Pact` not before `Detonate`, Lv 31). This counts more than distance.
   - Within one tier, go outward from the class start.
