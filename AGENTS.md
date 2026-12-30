# AGENTS.md — PoE2 knowledge base

Personal **Path of Exile 2 (1.0.x, Conquerors of Wraeclast)** knowledge base, website and CLI. International server, Softcore Trade, client language Traditional Chinese (`zh-TW`). Live site: https://davidwangty.github.io/poe2/ (GitHub Pages, from `main`).

Notes are in Traditional Chinese with bilingual names: `繁中 (English)`.

## Rules that always apply

1. **No facts from memory.** Every number, gem level, cost and effect comes from `data/`, PoB or a PoE2DB page. Not found → write `⚠️待遊戲內驗證`.
2. **Official names only,** supports with their numeral. Look them up first: `node tools/dev/look.mjs <name> …`.
3. **The validators decide.** Fix the guide, never the validator, `tests/guide-terms-allowlist.json` or `tests/support-constraints.json` just to pass. A new support condition goes into `kb/04-mechanics/support-constraints-1.0.md` and `tests/support-constraints.json`.
4. **Passive routes live only in `tools/lib/build-specs.mjs`.** Offence first in Acts 1–2, no notable before its enabler, no locked passives.
5. **No passive point without `route.mjs`.** Shared points never continue from a weapon set node, and set I never from set II. Before you name a point to the player, `node tools/dev/route.mjs <build> <plan>` must end with `✓`; give the connecting node it prints. Rules: [docs/passive-point-rules.md](docs/passive-point-rules.md).
6. **No hype without a number,** and write the downside of every choice.
7. **Before you write or change a build guide, read [docs/build-guide-rules.md](docs/build-guide-rules.md)** (format, research record, PoB traps, page syntax). For page looks: [DESIGN.md](DESIGN.md).
8. **Build questions:** first [docs/fast-work.md](docs/fast-work.md) (order of work, which PoB way, known traps); damage is reasoned as a chain, see `kb/04-mechanics/damage-method-1.0.md`.
9. Generated files (`*.html`, `kb/README.md`, tree SVG, `filters/*.filter`) are never edited by hand.
10. Do not scrape `poe2wiki.net`. Caches go to `data/.cache/` (not in git). `share/` stays out of commits.

## Commands (Node ≥ 22, no dependencies)

| Command | What it does |
| --- | --- |
| `node tools/dev/look.mjs <names…> [--full]` | official text, tier, anoint cost and price of anything |
| `node tools/dev/pob.mjs <build> uniques supports nodes mods "…"` | exact PoB answers in one call: every unique, support and notable ranked, with EHP, price and what breaks; `<build>` = xml file or guide name |
| `node tools/dev/chain.mjs <spec>` · `--mech 中毒` | damage chain without PoB: what each step is worth, who applies, amplifies or caps a mechanic |
| `node tools/dev/video.mjs <url>` · `… \| node tools/dev/fit.mjs` | video: chapters, build links, official names, transcript · any output cut to one tool result |
| `node tools/dev/check.mjs` | builds the site and runs all validators, prints problems only |
| `node tools/dev/shot.mjs <page> <out.png> [--phone] [--at "#anchor"]` | small screenshot; `--scan [text]` checks all pages for overflow |
| `node tools/dev/route.mjs <build> [plan]` | checks weapon set lines of a PoB code and of every step; prints where each point connects |
| `node tools/dev/ship.mjs <message file>` | check, commit, push, wait for the live page |
| `node tools/dev/daily.mjs [--no-sync]` | daily update: prices, movers, new patch notes, farm ranking → `kb/07-economy/daily-1.0.md`. Advice on the page: `data/daily/notes.md` (rewrite it every day); tracked items: `data/daily/watch.json` |
| `tools/value-filter/update-filter.cmd` | daily value filter (≥1 exalted, T15): prices from poe.ninja and Trade2, build, check, install in the game folder. Settings `data/value-filter/config.json`, state `data/.cache/value-filter/`, test `tests/value-filter.test.mjs` |
| `node tools/dev/token-report.mjs [--sources]` | tokens per commit of this session |
| `node tools/cli.mjs help` | all data commands: `search`, `price`, `stat`, `passive`, `trade --live`, `regen-trees <slug>`, `build-filter`, `web-fetch <Page>`, `economy`, `sync-*`, `gen-*` |
| `node calc/verify-codes.mjs` · `node calc/run.mjs [guide …] [--save]` | public calculation data (`calc/README.md`): published PoB codes against the codes page · upgrade tables against `calc/<guide>/out/`. When a ladder or a published code changes, update `calc/` in the same commit. No names, hashes or Notes in there |
| `tools/pob-headless/` | PoB without a window: `pob.mjs`, `optimize.mjs` (tree), `usage.mjs <folder>` (what top players use) |

## Token rules

The cost is the context that is re-read on every call (half), what is added to it (a third) and thinking. So:

- **One call per question set.** Put independent lookups, edits and checks into one command or one parallel block. Do not verify by hand what `check.mjs` covers.
- **Print 40 lines or 5,000 bytes at most** (a Chinese character is 3 bytes, so about 1,600 of them; more is cut and costs a second call). Long results go to a file; print the table that decides something. Never `cat` data files, generated html, filters or whole guides: use `look.mjs`, `grep -n` with `cut -c1-160`, or a line range.
- **Do not re-read** what you just wrote or what is already in the context.
- **Reuse scripts.** Look in `tools/dev/`, `tools/pob-headless/` and `data/.cache/calc-2026-12/` before you write a new one.
- **Numbers belong in the research record,** not in the chat or the summary. Generate tables from JSON instead of typing them.
- **Screenshots:** one desktop (0.6 scale) and one phone per changed page.
- **Think in proportion:** short for lookups, edits and wiring; long only for a calculation model, a contradiction or a page's structure.
- **One topic per session.** When a guide or topic is live, update the task note in memory and suggest `/clear`.

## Compact instructions

Write the summary in 1,200 words or fewer: the user's latest request in their words, constraints that are not in this file, uncommitted files, the next step, open tasks (or the name of the memory note that holds them), and mistakes that must not be repeated. Leave out numbers that are in `kb/` or `data/`, source URLs, finished work, file contents and lists of past messages.
