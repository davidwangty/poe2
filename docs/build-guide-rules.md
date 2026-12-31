# Build guide rules (read before you write or change a guide)

`node tools/dev/check.mjs` enforces what a check can catch, and its error says what to change. This file has what is left.

- **Read first:** [all mechanics and rules](../kb/04-mechanics/rules-1.0.md).
- **Check skill tags before routing passives.** Find the main skills' tags on PoE2DB (e.g. traps are `Attack`) and include matching generic notables (Attack damage, Spell damage, Minion …) in the value-per-point comparison.
- **Where sources disagree, say so in the guide.**

## Order of work (one guide)

1. **Research:** `usage.mjs` on decoded top players, poe.ninja list with the main skill's *Linked Gems*, two or more international guides (`Maxroll`, `Mobalytics`, `Conquest Capped`, `poe-vault`), one Traditional Chinese source (`devilcatpoe.com`, 巴哈姆特 PoE2 版, Gamerch). Write `kb/06-builds/research/<slug>-sources.md` as you go: it is the place for numbers, not the chat.
2. **Calculate:** first `node tools/dev/health.mjs <build>`; go through its 「可以想的方向」 one by one and measure the ones that fit. A build idea from a video or a top player becomes one line of kind `idea` in `data/rules.json` (when, what, price). Then `node tools/dev/pob.mjs <build> uniques supports nodes`, last `tools/pob-headless/` (`pob.mjs`, `optimize.mjs`) for what it cannot answer. Explain the damage as a chain (`kb/04-mechanics/damage-method-1.0.md`). One script per question set, results to JSON in `data/.cache/`, print one table of at most 20 rows.
3. **Route:** edit `tools/lib/build-specs.mjs`, then `node tools/cli.mjs regen-trees <slug>`.
4. **Write** the `.md` (tables generated from the JSON), the companion data and the filter overlays.
5. **Finish:** `node tools/dev/health.mjs --all` shows no ✗ for the new codes, `node tools/dev/check.mjs` (report the remaining ⚠ warnings to the user), two small screenshots (`shot.mjs`), `node tools/dev/ship.mjs <message file>`.

## What PoB does not tell you

- **The list is in [the rules](../kb/04-mechanics/rules-1.0.md), group 「PoB 算不準的地方」.** `node tools/dev/health.mjs <build>` prints the ones about your build. Found a new one? Add a line of kind `pob` to `data/rules.json`.
- `withQuestRewards`, class `overridePairs` and attribute picks change the result: use the helpers in `tools/pob-headless/`.
- **Default enemy: a pinnacle boss** (the user's choice). Show the maximum hit with a critical hit next to `TotalEHP`.
- **A published code must be the state of the guide.** Our scripts set supports and attribute picks after the load, so save the state through `ops.xml`. Then check three things: supports against the skill table, attribute requirements, and the numbers against the guide (`mk-codes3.mjs` and `cmp-gems.mjs` in `data/.cache/calc-2026-12/`).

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
