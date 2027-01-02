# AGENTS.md — PoE2 knowledge base

Personal **Path of Exile 2 (1.0.x, Conquerors of Wraeclast)** knowledge base, website and CLI. International server, Softcore Trade, client language Traditional Chinese (`zh-TW`). Live site: https://davidwangty.github.io/poe2/ (GitHub Pages, from `main`).

Notes are in Traditional Chinese with bilingual names: `繁中 (English)`.

## Rules that always apply

1. **No facts from memory.** Every number, gem level, cost and effect comes from `data/`, PoB or a PoE2DB page. Not found → write `⚠️待遊戲內驗證`.
2. **Official names only,** supports with their numeral. Look them up first: `node tools/dev/look.mjs <name> …`.
3. **The validators decide.** Fix the guide, never the validator, `tests/guide-terms-allowlist.json` or `data/rules.json` just to pass. A new mechanic, support condition or gear limit is one line in `data/rules.json` (fields: header of `tools/lib/rules.mjs`).
4. **Passive routes live only in `tools/lib/build-specs.mjs`.**
5. **No passive point without `route.mjs`.** Shared points never continue from a weapon set node, and set I never from set II. Before you name a point to the player, `node tools/dev/route.mjs <build> <plan>` must end with `✓`; give the connecting node it prints. Rules: [docs/passive-point-rules.md](docs/passive-point-rules.md).
6. **No hype without a number,** and write the downside of every choice.
7. **Before you write or change a build guide, read [docs/build-guide-rules.md](docs/build-guide-rules.md)** (format, research record, PoB traps, page syntax). For page looks: [DESIGN.md](DESIGN.md).
8. Generated files (`*.html`, `kb/README.md`, tree SVG, `filters/*.filter`) are never edited by hand.
9. Do not scrape `poe2wiki.net`. Caches go to `data/.cache/` (not in git).

## Commands (Node ≥ 22, no dependencies)

| Command | What it does |
| --- | --- |
| `node tools/dev/look.mjs <names or ids…> [--full]` | official text, needs, tier, anoint cost and price of anything: gems, uniques, item bases, affixes, runes, passives, keywords, with the rules about it. A nearly right name is found too |
| `node tools/dev/look.mjs --text "移動速度" [--type affix] [--tag boots]` · `<gem> --levels 1,20 [--quality 20]` · `--shape [type]` | everything whose effect holds the words (`--type rule`: only the mechanics) · effect per gem level · fields for a script. Scripts read data with `records()` from `tools/lib/records.mjs`, not from the JSON files |
| `node tools/dev/pob.mjs <build> uniques supports nodes mods "…"` | exact PoB answers in one call: every unique, support and notable ranked, with EHP, price and what breaks; `<build>` = xml file or guide name |
| `node tools/dev/health.mjs <build>` · `--all` | health check of a character or a published build: what breaks a rule of `data/rules.json`, empty sockets, weapon set lines, directions worth a thought (kind `idea`), then every rule about what it uses. Run it first when the user asks about their character, and on every new PoB code. `<build>` = xml file, code file or guide name |
| `node tools/dev/chain.mjs <spec>` · `--mech 中毒` | damage chain without PoB: what each step is worth, who applies, amplifies or caps a mechanic |
| `node tools/dev/video.mjs <url>` · `… \| node tools/dev/fit.mjs` | video: chapters, build links, official names, transcript · any output cut to one tool result |
| `node tools/dev/check.mjs` | builds the site and runs all validators, prints problems only |
| `node tools/dev/shot.mjs <page> <out.png> [--phone] [--at "#anchor"]` | small screenshot; `--scan [text]` checks all pages for overflow |
| `node tools/dev/route.mjs <build> [plan]` | checks weapon set lines of a PoB code and of every step; prints where each point connects |
| `node tools/dev/ship.mjs <message file>` | check, commit, push, wait for the live page |
| `node tools/dev/daily.mjs [--no-sync]` | daily update: prices, movers, new patch notes, farm ranking → `kb/07-economy/daily-1.0.md`. Rewrite `data/daily/notes.md` every day; tracked items: `data/daily/watch.json` |
| `node tools/dev/price.mjs <jobs.json>` · `--status` | many trade searches: saves every answer, goes on where it stopped, uses the relay when it answers · what is left of the budget. Every script that asks the trade site goes through `TradeClient` (`tools/lib/trade-gate.mjs`), so the player's own price checks keep their share: never call the site directly |
| `tools/value-filter/update-filter.cmd` | daily value filter (≥1 exalted, T15): prices, build, check, install in the game folder. Settings `data/value-filter/config.json` |
| `node tools/dev/token-report.mjs [--sources]` | tokens per commit of this session |
| `node tools/cli.mjs help` | all data commands: `search`, `price`, `stat`, `passive`, `trade --live`, `regen-trees <slug>`, `build-filter`, `web-fetch <Page>`, `economy`, `sync-*`, `gen-*` |
| `node calc/verify-codes.mjs` · `node calc/run.mjs [guide …] [--save]` | public calculation data (`calc/README.md`): published PoB codes against the codes page · upgrade tables against `calc/<guide>/out/`. When a ladder or a published code changes, update `calc/` in the same commit. No names, hashes or Notes in there |
| `tools/pob-headless/` | PoB without a window: `pob.mjs`, `optimize.mjs` (tree), `usage.mjs <folder>` (what top players use) |

## Compact instructions

Write the summary in 1,200 words or fewer: the user's latest request in their words, constraints that are not in this file, uncommitted files, the next step, open tasks (or the name of the memory note that holds them), and mistakes that must not be repeated. Leave out numbers that are in `kb/` or `data/`, source URLs, finished work, file contents and lists of past messages.
