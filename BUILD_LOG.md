# Build log — Aether Vale (open world)
- 2026-12-26 ~01:08–01:10 Beijing: built by a Muse subagent (Muse Spark)
  in one session at the user's request for a zero-cost make.fun entry;
  single-file Canvas game written to open-world-game/index.html (52KB).
- Verified then: no external references, JS syntax check passed, headless
  DOM/Canvas smoke test (start, movement, attack, potion, pause) passed.
- 2026-12-26 ~01:26 Beijing: packaged by a second Muse subagent into this
  submission kit (main.ts, LICENSE, README, game/); main.ts re-run locally.
- Missing: vendor/makefun-game.ts (must be copied byte-for-byte from the kit
  starter), 3–4 real screenshots, transcript bundle + makefun-run.json.
## Transcripts — what is missing (not faked)
make.fun requires a transcript bundle (.tar.gz) made by the kit CLI
(`node cli/makefun.mjs bundle`) from the actual agent session logs that built
this entry, plus a run record (makefun-run.json: opening prompt verbatim,
harness/model setup, instruction files / system prompt status). This package
contains NO bundle and NO makefun-run.json: the build sessions were Muse
subagent sessions whose raw session files were not available to the packager,
and reconstructing them from memory is prohibited by the rules. Before
submitting, the entrant must either (a) bundle the real session logs with the
kit CLI, or (b) hand over session exports in the documented format (labelled
"Handed over"; where handed_over_places is none, such entries rank but take
no paid place). BUILD_LOG.md is a human summary only — it is not a transcript.
