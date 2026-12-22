_Coordinator's note (Session 37): the verifier could not write this file, so the report below is its reply, extracted from the agent transcript verbatim from its first heading on. Its four LOWs and six nits were not folded then: the session was at its hard line. Settled in Session 40 (22 December 2026): the PARTIAL, LOW 2, LOW 4's `docs/TESTING.md` half and the nits are folded. LOW 1, LOW 3, LOW 4's `docs/DA-REVIEW.md` half and nit 5's `spec-grill.md` half were overtaken by the hub's adoption, which cut or rewrote those passages (#149)._

# copilot-surrogate, confirm round — PR #146 (`docs/CC-007-session-37`), fold `5ef4eac..88de44c`, base `6eb0e83`

Round 2, confirm or disprove. Worktree `/Users/alexclapperton/Desktop/alex/colour-contrast-checker/cc-da`, detached at `88de44c`; every read there. Firefox not launched (version read from `Info.plist`). No PR comments. `prettier --check` was run from the worktree with the main checkout's pinned 3.10.2 binary by absolute path (the worktree has no `node_modules`); nothing else touched the main checkout.

SUMMARY: both MATERIAL folds hold. Of 13 round-1 findings at LOW or above, 10 FOLDED, 1 PARTIAL, 2 deliberately left (known). About 80 claims in the fold's added text: 72 verified, 2 falsified in the letter, 2 imprecise, 4 UNCHECKED. New: 0 BLOCKING, 0 MATERIAL, 4 LOW, 6 nits. No sentence in research 03 or `experiments.md` still says the relay, a pick or the return leg was observed on Firefox; one unstruck copy stands in `PROGRESS.md:20`.

## Round-1 findings

| Finding | Status | Line that shows it |
| --- | --- | --- |
| Surrogate 1 (MATERIAL), DA LOW 1: `AGENTS.md` next goal | FOLDED | `AGENTS.md:6-8` |
| Surrogate 2: Safari and macOS 27.0 | FOLDED | research 03 `:263`; `sw_vers` and Safari's bundle read 27.0.1 today |
| Surrogate 3: `600bb46`'s 18,485 | LEFT (known) | no file states the figure |
| Surrogate 4, DA LOW 2: four preambles | FOLDED | line 1 of `grill-r1.md`, `grill-r2.md`, `surrogate-r1.md`, `surrogate-r2.md`; `6eb0e83` is on `origin/main` and holds §Session 33 |
| Surrogate 5: F8's per-pick half | FOLDED | research 03 `:177` |
| Surrogate 6: "automation was not researched" | PARTIAL | `:258` carries the note; `:319` ("since nothing automated runs it") is unchanged, with its correction 60 lines away |
| Surrogate 7: "Every Session 34 attempt" | FOLDED | `experiments.md:15`, matching `PROGRESS.md:551-552` |
| Surrogate 8: "nothing started" copies | FOLDED for `docs/GLOSSARY.md:132` and `.claude/agents/spec-grill.md:43`; `README.md` LEFT (known) | |
| DA MATERIAL 1: "the relay works unchanged" | FOLDED | research 03 `:117`, `:230`, `:272`, `:344`; `experiments.md:47` |
| DA LOW 3: (k) ships to Chrome | FOLDED | research 03 `:345`, the 8 December note |
| DA LOW 4: (k)'s live range | FOLDED | same note |

## The two MATERIAL folds

1. **`AGENTS.md:6-8`: holds.**
   - Decision (h) (research 03 `:342`) reads "Settled, 7 December 2026 (Alex, taking the recommendation): Firefox first", so the order, the attribution and the date are right.
   - `public/manifest.json` has no `gecko`, `scripting` or `background.scripts`, so "neither adapted for" holds.
   - It agrees with `docs/ARCHITECTURE.md:382-384`. `docs/GLOSSARY.md:132` and `spec-grill.md:43` do not contradict it, though neither names Firefox (nit 5).
   - Budget: the §Process directives `awk` over `AGENTS.md CLAUDE.md` prints 149, and the same command prints 149 at `5ef4eac`, the figure `surrogate-s37.md:11` records.
2. **The relay: holds in research 03 and `experiments.md`.**
   - `grep -ciE 'colorPicked|closeColorPicker|getScreenshot|updateScreenShot'` is 0 in every harness script, so "no pick has crossed the relay" is true.
   - The replacement does not overstate. Its one inexact phrase understates (nit 1).
   - Two kept sentences still frame F2 as the whole question (nit 2).

## New findings

FINDING 1 — PROGRESS.md:20
Claim (verbatim): "the results hold research 03's recommendation: no promise shim, the relay unchanged, `use_dynamic_url` a warning"
Falsifier: `grep -rnE 'relay (works )?unchanged' --include='*.md' .`
Ground truth: this is the fifth copy of DA MATERIAL 1's sentence, and the fold did not reach it. It sits in the "Updated 1 November 2026" paragraph, which already carries a Session 36 strike for F5, so the convention is a strike with a dated replacement. It is outside the loading block and the Session 37 entry. I did not read the uncommitted `PROGRESS.md`, so it may already be fixed there.
Severity: LOW. Class: unstruck-superseded-claim.

FINDING 2 — docs/research/03-safari-firefox-ports.md:272
Claim (verbatim): "(F5; the two struck readings are corrected in the next note)"
Falsifier: `sed -n '272p' … | grep -o '~~[^~]*~~'` prints three strikes.
Ground truth: the fold added a third strike ("the relay unchanged (F2)"), corrected inline, not in the next note. "The other two" is exact.
Severity: LOW. Class: stale-quantifier (written by the fold).

FINDING 3 — .claude/agents/spec-grill.md:99-101 (kept prose in a file the fold touched)
Claim (verbatim): "Safari lacks `openPopup` and `use_dynamic_url`, prefers `browser.*`, packages through Xcode"
Falsifier: `docs/ARCHITECTURE.md:365`, "`chrome.action.openPopup` exists from Safari 16".
Ground truth: the fold removed "five known gaps" at `:43` and left the five listed here, the first of them false since Session 33's correction. `spec-grill` is the agent due to grill §Proposal's rewrite.
Severity: LOW. Class: duplicate-fact-drift.

FINDING 4 — siblings of the `AGENTS.md` fold in files this PR does not touch
Claims (verbatim): `docs/TESTING.md:302-303`, "(Safari, the stated next target)"; `docs/DA-REVIEW.md:246-247`, "Safari is a future concern, not a plan: `use_dynamic_url` and `chrome.action.openPopup` are Chromium-only".
Falsifier: `grep -rn 'Safari' docs/*.md .claude/agents/*.md`; decision (h); `docs/ARCHITECTURE.md:365`.
Ground truth: the next target is Firefox since 7 December; `openPopup` is in Safari 16 and Firefox 109; research 03 §Proposal is a plan. Round 1's grep was for "nothing started" and missed both phrasings. Fix now, or name them beside `README.md` as waiting for phase 1b.
Severity: LOW. Class: duplicate-fact-drift.

## Nits (no action required)

1. Research 03 `:117` and `experiments.md:47`, "the relay `switch` … have not run on Firefox". The product listener is in every harness build (`make-builds.mjs:24-27`), and F2's `probe-sender` from a tab passed `background.js:73` and reached the `switch` at its `default`. No case has run, which is what `da-review-s37.md` line 35 says.
2. Research 03 `:279` (F2 "Decides: Whether the relay works unchanged") and `:72-74` ("The two runtime behaviours that had to be confirmed by running") predate the return-leg reading, which makes a third.
3. `:345`, "would remove (k)'s Firefox half altogether". The per-browser `error.html` wording in (k) stays whatever the floor. The DA listed the reorder, the pref-off check and the README sentence. §Minimum versions dates only ESR 140; 141 to 148 being out of support follows from the release train, and those dates were read on 17 October.
4. `:345`, "one ran under the rule". `experiments.md:30` says each script ran twice, so two ran and one is recorded. The trailing note's "the one recorded click" is exact.
5. `docs/ARCHITECTURE.md:362` still opens the section `AGENTS.md` cites with "Safari support … is the stated future goal". `spec-grill.md:3` and `:42` name only "the Safari port". `docs/DEVELOPMENT.md:428` says "no roadmap beyond "Safari, eventually"".
6. `da-review-s37.md:1`, "Its fold is in the same commit": its LOW 1 and LOW 2 were folded in `825f1f4`. `PROGRESS.md` §Session 37 does not exist at `88de44c` (known, lands in the last commit).

## Checked and clear

- **Versions:** Firefox 159.0 and Xcode 27.2 today. "As read in Session 35" holds, by `surrogate-s35.md:88` (`xcodebuild -version` gave 27.1 on 1 November). "27.0 for both on 17 October" matches the text at `6eb0e83`.
- **`:121`:** `probe-bg.js:16-18` checks exactly the three calls named. `captureVisibleTab` and `openPopup` settle through `__race` in `s36-output.txt` lines 6, 12 and 13.
- **`:177`:** `run.mjs:73-86` has the click inject first, so the first explicit `executeScript` is the file's second run. `content.js` is unwrapped at HEAD.
- **`:345` note:** every `sync-open` click in `s36-output.txt` (lines 13, 17, 21, 22) has a `127.0.0.1:8765` `tabUrl`. `probe-bg.js:34-38` schedules the reset after `openPopup` settles; `background.js:33-43` schedules it before.
- **`experiments.md`:** `:30`, both listeners entered `probe-bg.js` in `49f1588`. `:50`, the granted baseline matches line 5 of `s36-output.txt`. `:53`, "on Firefox" is right. The "this said" quote at `:47` is exact.
- **`ff-harness/README.md:20`:** `&mode=` matches `probe-page.js:15`.
- **`docs/history/SESSIONS.md:44`:** matches `git show 6eb0e83:PROGRESS.md` §Session 34's Review bullet.
- **Strikes and formatting:** no strike was added to a rule document. `prettier --check` passes on `AGENTS.md`, `CLAUDE.md`, `docs/GLOSSARY.md`, `docs/history/SESSIONS.md`, research 03, `spec-grill.md`, `docs/ARCHITECTURE.md` and `PROGRESS.md`.

## UNCHECKED

- The 1 November `run.mjs` output is not saved, so F8's error string and F2's field values rest on the rows.
- Everything about the unsaved first pass, including how many clicks ran under the rule.
- Mozilla's release dates, and that 141 to 148 are out of support.
- That `da-review-s37.md` is the transcript verbatim.
- `docs/GLOSSARY.md`, `docs/history/SESSIONS.md` and `docs/ARCHITECTURE.md` were grepped for the fold's facts, not re-read in full. The pre-push suite was not run.
