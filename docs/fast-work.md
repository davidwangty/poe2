# Fast, correct, cheap: how to answer a build question

Measured on 2026-12-30. Read this before a build calculation, a video or a comparison.

## Order of work

1. **Source:** `node tools/dev/video.mjs <url>` gives title, chapters, build links and the official names in the transcript (12 s, then 0.1 s from the cache). Read only the chapters that matter.
2. **Names:** all names in one `look.mjs` call.
3. **Idea without a PoB file:** `chain.mjs <spec>`: which step of the damage chain is worth the most, which parts touch it (0.1 s). Method: `kb/04-mechanics/damage-method-1.0.md`.
4. **PoB file or guide:** `pob.mjs <build> uniques supports nodes mods "…" --max <div> --ehp -10` in **one** call (about 20 s, minion builds 25 s). It is exact and subtracts the replaced item. Do not write a new script for a question it can answer.
5. **Read the condition column.** PoB treats conditions as always true (50 glory, 10 seconds of build-up). A top row with a condition is a question, not an answer. Then `support-constraints.json`, then `route.mjs` for points.
6. **Write** the result once, `check.mjs`, `ship.mjs`.

## Which PoB way (`tools/pob-headless/worker.lua`)

| Question | Op | Time per case |
| --- | --- | --- |
| a mod line, one more stat | `mods` | 4 ms |
| every unique in every slot | `uniques` (preview) | 4 ms |
| supports in one slot, passives | `supports`, `nodes`, `whatif` | 4 ms |
| real item swap, several slots at once | `gear` | 70 ms |
| other fight settings | `config` (`customMods` replaces, `addMods` adds) | 70 ms |
| another build | `load` | 0.4 s (a new worker: 1.4 s) |

- Many cases go into **one request**; many requests go into `startPool(8)`.
- Fight settings live in `data/build-logic/fights.json`, not in scripts. Without them Rageforged II looks worthless, because the saved character has no rage.

- **The preview (`uniques`) is wrong** for weapons and for a slot whose own skill has supports. `pob.mjs` swaps both for real.
- **Results from before 2026-12-30** of a batch with a weapon swap in it: calculate again before you quote them.
- **Compare two versions of the worker** with `POB_WORKER=<other file in tools/pob-headless>`: same script, same input, `diff` the output. A test that passes once is not a proof: run it three times, and compare the slow way with itself.
- **PoB stays in Lua** (decided 2026-12-30). A Rust version means porting about 42,000 lines again after each PoB update, and saves less than 20 seconds per `pob.mjs` call. Reconsider only for a search over millions of cases.

## Shapes of the data (do not look them up again)

| File | Shape |
| --- | --- |
| `data/dict/uniques.json` | list of `{ slug, zh, en, baseZh, baseEn, kind, req, implicit, mods, modsEn }`, ranges as `(20—30)%` |
| `data/dict/gems.json` | list of `{ zh, en, type, tags, … }`, supports with their numeral |
| `data/tree/nodes-zh.json` | id → `{ zh, en, kind: small / notable / keystone, asc, … }`, texts in Chinese only |
| `data/dict/crafting.json` | `augments[]`: `{ zh, en, slot, lines[{ zh }] }` |
| `loadParts()` in `tools/lib/damage-chain.mjs` | all of the above as `{ zh, en, kind, slot, lines, price (exalted) }`, `perDiv` |
| `guideBuilds()` in `tools/pob-headless/pob.mjs` | `{ title, code }` of each guide's finished character |

## Output

- Own scripts print with `printFit` (`tools/lib/out.mjs`); other commands go through `| node tools/dev/fit.mjs`. The whole text is then in `data/.cache/out/`.
- No Python on this computer: scripts are Node.
