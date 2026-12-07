# copilot-surrogate — PR #143 (`docs/CC-007-session-36`, head `036b0af`, base `a421a33`)

Worktree: `/Users/alexclapperton/Desktop/alex/colour-contrast-checker/cc-surrogate`, detached at `036b0af`; every
read there. Scope: `git diff a421a33..036b0af --name-only`, 11 files, about 231 KB post-filter (under the 20-file /
400 KB ceiling). Each touched file read at HEAD in full, plus `da-review-s35.md`, `firefox.md` line 121,
`public/app/background.js`, `lib.mjs`, `make-builds.mjs` and `docs/SESSION-HANDOFF.md` §1, §6, §7 as ground truth.
`gh` was used read-only. Firefox was not launched. No PR comments posted. This file is the one write outside the
worktree. `AGENTS.md` and `CLAUDE.md` are untouched, so the prose-line budget was not run.

SUMMARY: about 200 claims extracted, about 170 verified, 6 falsified (4 in files this PR touches, 2 of those in
text this PR wrote; 2 in kept prose), 4 more unsupported by the recorded evidence, the rest UNCHECKED and listed.
0 BLOCKING, 0 MATERIAL, 10 LOW, 9 nits. Nothing above LOW. Every SHA, PR number, byte figure, diff figure and
quoted string in the new `PROGRESS.md` text reproduced except the one in LOW 1.

## Findings

FINDING 1 — PROGRESS.md:427

Claim (verbatim): "#136 had merged (`522ccb7`, rebased, with the DA report and the surrogate confirm round's fold already in it)"
Falsifier: `git log --format='%h %p %s' -1 522ccb7`; `gh pr view 136 --json mergeCommit`
Ground truth: `522ccb7` has two parents (`a8463b8`, `e8b8b2f`) and carries the PR title: the merge-commit button, not a rebase. The branch was already based on `a8463b8` (`git merge-base a8463b8 e8b8b2f`), which may be what was meant. The same line's `e8b8b2f` cite resolves on `main` only because it was a merge commit.
Severity: LOW
Class: factual-claim-against-code

FINDING 2 — docs/research/03-sources/experiments.md:50 (F6, the anomaly sentence)

Claim (verbatim): "the first pass's un-awaited click at the default pref showed no open panel at 1.5 s though `openPopup` resolved; the five later ones, two of them sampled from 150 ms, all showed it."
Falsifier: `grep -n 'sync-open' docs/research/03-sources/s36-output.txt`
Ground truth: the recorded file holds three un-awaited clicks at the default pref, all with the panel: line 17 (`s36.mjs`, read at 1.5 s) and lines 21 and 22 (`s36b.mjs`, sampled from 150 ms). "Five" needs two unrecorded ones. If they are `s36b.mjs`'s first pass ("Each script ran twice", line 31), those were sampled from 150 ms too and the figure is four of five, not two; if line 13 (pref off) is counted, it ran before the default-pref click, not later. No reading of the file or the scripts gives "five, two of them from 150 ms". The anomaly itself rests wholly on the unsaved pass.
Severity: LOW
Class: stale-quantifier

FINDING 3 — docs/research/03-sources/experiments.md:31-32; PROGRESS.md:506-507

Claim (verbatim): "The first pass was read in the session and not saved, and differed only in F6's one anomaly."
Falsifier: PROGRESS.md:506-507, "The first pass was read in the session and piped through `cut`"
Ground truth: the pass was truncated when read and is not saved, so "differed only in" is a comparison nobody can re-run, made against output that was not seen whole. Say "as far as it was read", or drop "only".
Severity: LOW
Class: unverified-verification-claim

FINDING 4 — docs/research/03-safari-firefox-ports.md:359-362; PROGRESS.md:807-810

Claim (verbatim): "The re-run opened a third option for the restricted-URL case: `openPopup` called before the first `await` was allowed, with `setPopup` un-awaited ahead of it." and "so either the restricted-URL path calls `openPopup` before its first `await` or (k)'s fallback is chosen. Put it to Alex with (k)."
Falsifier: `s36-output.txt` line 13 against `experiments.md:50`'s anomaly
Ground truth: true as observed, on one recorded click under the rule (line 13). But the row records that this same call shape (un-awaited `setPopup`, then `openPopup`) once resolved with no panel, and neither place that puts the option to Alex carries that. An un-awaited `setPopup` racing `openPopup` is the obvious candidate (speculation, not observed). The option should travel with its one anomaly and its n.
Severity: LOW (the nearest thing here to MATERIAL: it is a decision input)
Class: reader-precision

FINDING 5 — PROGRESS.md:10-11 and :808-809; docs/research/03-safari-firefox-ports.md:359

Claim (verbatim): "`openPopup` after an `await` is refused wherever the gesture rule applies, Firefox 140 to 148 (F6)"; "which Firefox 140 to 148 refuses"; "so (k) is live for Firefox below 149"
Falsifier: `experiments.md:50`, "this is 159 with the pref off, not one of those binaries"; PROGRESS.md:454-455 says the same
Ground truth: no 140-to-148 binary ran. The refusal was observed on 159 with `extensions.openPopupWithoutUserGesture.enabled` set `false`; that this equals those versions' behaviour is an inference from `firefox.md` line 121 and the DA review's source reading. The row and the entry keep the caveat; the "Updated" paragraph and loading step 5, the two places read cold, drop it. The floor "140" is also decision (b)'s recommendation and the harness build's value (`make-builds.mjs:12`), not yet Alex's answer.
Severity: LOW
Class: external-behaviour

FINDING 6 — PROGRESS.md:798-802 (loading step 5, "Research 03's open rows")

Claim (verbatim): "§What does Firefox need, §The mechanisms table, §The one design change, §Does `public/app/*.js` need a build, §What must be run and §Decisions for Alex still read F1, F2 and F9 as open"
Falsifier: an `awk` over `docs/research/03-safari-firefox-ports.md` printing each `F<n>` with its section heading
Ground truth: §The one design change names only F5 and F8 (its open sentences are F8's, lines 169-171). §Decisions for Alex names F3 and F6, not F1, F2 or F9. Omitted: §Proposal (F1 twice, lines 302 and 308, and "F1 to F9" at 296), §Method (F9, line 32), and F3, read as open four times (lines 71, 96, 332, 335-336). The step's "find the rest by F-number" rescues it; the list as written under-covers.
Severity: LOW
Class: factual-claim-against-code

FINDING 7 — s36b.mjs:1, s36c.mjs:1 against s36-output.txt:1 and experiments.md:31, :50

Claim (verbatim): "Session 36, second pass: whose is the "uncaught exception"…" / "Session 36, third pass" against "`s36-output.txt` is the second pass, recorded whole" and "the first pass's un-awaited click"
Falsifier: read the three headers together
Ground truth: "pass" means the second and third script in the script comments and the second run of all three in the output header and the rows. A reader who takes `s36.mjs` as "the first pass" finds its recorded sync-open click (line 17) showing the panel, against the row's "showed no open panel".
Severity: LOW
Class: terminology

FINDING 8 — docs/research/03-sources/ff-harness/README.md:15-19

Claim (verbatim): "`probe-bg.js` — records F1's promise checks at load, every toolbar click (…) and `probe-*` messages (sender shape for F2, revoke for F5, explicit injections for F8), all into `storage.local`." and "`probe.html?do=sender|results|ls-set|ls-get|decode`"
Falsifier: `grep -n "probe-\|__cc.mode\|unhandledrejection" docs/research/03-sources/ff-harness/probe-bg.js`; `probe-page.js:14-15`
Ground truth: the new bullet (lines 30-31) is right, but the file descriptions above it were not updated. `probe-bg.js` now also has `probe-ping-tab`, `probe-mode` (held in memory, not `storage.local`), `probe-openpopup`, `probe-reject` and two error listeners; `probe-page.js` has `do=msg` with `type`, `tabId` and now `mode`. `experiments.md:29-31` lists the additions, so the two descriptions of one file disagree.
Severity: LOW
Class: duplicate-fact-drift

FINDING 9 — docs/ARCHITECTURE.md:382 (not touched by this PR; a stale sibling)

Claim (verbatim): "Firefox is not a target and nothing has been checked against it."
Falsifier: `docs/research/03-sources/experiments.md` rows F1 to F9
Ground truth: nine rows have been checked against Firefox 159.0 since 1 November 2026, two of them again on 7 December. Research 03 §Corrections defers only the "not a target" half to decision (h). False since Session 35, not introduced here; a living rule document, so rewritten in place, not struck.
Severity: LOW
Class: unstruck-superseded-claim

FINDING 10 — PROGRESS.md:264-267 (kept prose, §Next workstreams item 4)

Claim (verbatim): "Safari, and now Firefox: the next session's primary work … Research first, nothing built. Stated goal, nothing started. Start from `docs/ARCHITECTURE.md` §Safari and other browsers."
Falsifier: `ls docs/research/03-safari-firefox-ports.md docs/research/03-sources/experiments.md`
Ground truth: "nothing built" holds; "nothing started" and the starting point do not, since research 03 (Session 32), the harness (34) and F1 to F9 (35, 36). Stale since Session 32, not introduced here.
Severity: LOW
Class: unstruck-superseded-claim

## Nits (no action required)

1. `experiments.md:49` (F5). Not in `s36-output.txt`: "A temporary install starts with `<all_urls>` granted" (the script reads `origins` only after the revoke), and the baseline's "resolved in 3 ms" and "475 px padding" (line 5 logs `hasIframe`, `ping`, `tabId` only). All three are the 1 November run's, which has no saved output; the "Read on" cell's "re-read 7 Dec" covers the revoked half only.
2. `experiments.md:49` result cell, "then the click injects the script", and `:52` "(the click puts the manifest script into a revoked site's document)" state as fact what the notes mark "only the listener's arrival was observed". The file's presence is fair (click 2 opened the checker in a build with no `scripting`); that the click caused it rests on a no-click ping about 0.8 s after load and a post-click ping about 1.5 s after the click, with no same-age no-click control.
3. `experiments.md:50`, "its caught `initChecker` rejection on a page with no listener will log that one line": an inference, not one of the "three readings". `s36-output.txt` line 7's three lines are consistent with it and are not cited.
4. `experiments.md:52` (F8), "F5 adds a Firefox case under the status quo": under the status quo nothing calls `executeScript`, so the file runs once per document; a Firefox double run needs the manifest script and an inject path together, which neither the status quo nor shape 3 has. Research 03:166 ("Under shape 3 the realistic double run is Chrome-only") is consistent; the row does not say what would run the second copy.
5. `03-safari-firefox-ports.md:264`: the 1 November note still asserts "the popup shows after the await (F6)" and "gets no manifest content script (F5)" unmarked; the correction is the next paragraph. Decision (g) in the same file uses a strike for this.
6. `03-safari-firefox-ports.md:117`: "the click then does both:" is followed by three things.
7. `PROGRESS.md:778`: by the step's own figure, archiving Session 33 (6,418 bytes) leaves 24,145, still over 24,000, so Session 34 goes too unless the fold shrinks the band. "Archive until it is under" already covers it.
8. `PROGRESS.md:433`, "the two standing ones", against "the three standing ones" in Sessions 32 to 35 and the three names in loading step 3 (`main` counted or not).
9. `PROGRESS.md:818-819`, "put to Alex on … 7 December (Sessions 34 to 36's closing messages)": Session 36's entry records no re-ask (Sessions 34 and 35 each do) and the closing message postdates the commit. `PROGRESS.md:500`, "one script and about 6k of context", sits beside a readings table that shows 134k to 183k for "three scripts".

## Checked and clear

- **SHAs and PRs.** `95941a0` (#138), `a421a33` (#142), both merge commits made 7 December; `a57b8a9` is the branch's first commit, `49f1588` its second; `e8b8b2f`, `b816d37`, `66f2fa9`, `4e70daa`, `993f49f`, `0fae782`, `6c42f70`, `a8463b8` all exist with the subjects claimed. #143 is open, `docs/CC-007-session-36` on `main`, head `036b0af`. #141 is open, 13 updates, `Lint, build, e2e` failing at `npm ci` with `ERESOLVE`, `stylelint@18.1.0` against `stylelint-use-logical@2.1.3`'s peer `>= 11 < 18` (the run log, verbatim). `dependabot.yml` ignores major `eslint` and `@eslint/js` only, as step 5 says.
- **Figures.** `git diff --shortstat a421a33..49f1588`: 11 files, +225/−104. The band, by §6's `awk`: 29,042 bytes and 4 entries at `a421a33`, 22,439 and 3 at `a57b8a9`, 30,563 and 4 at `036b0af`. The same command reproduces Session 35's known 31,237 at `a8463b8` and 20,331 at `66f2fa9`. 22 Playwright tests by `grep -cE '^\s*test\('`. Firefox 159.0 (`Info.plist`). Live remote branches match step 3.
- **Quotes.** "One more report may be waiting, untracked" is in `a421a33`'s loading step 1; "The window is 1M" is in `docs/SESSION-HANDOFF.md` §1; triggers 1 (130k) and 2 (150k) are numbered as cited; the three "this row/cell said" notes quote the old text exactly.
- **`docs/history/SESSIONS.md` row 32.** Every figure matches `git show a421a33:PROGRESS.md` §Session 32: `f7f3077` (first commit of #128), 25,572 to 19,939, `be835b7`, 143 and 168 rows, twelve experiments, nine decisions, the grill's 2 / 9 / 11 / 3 and "all 22", dispatch at 244k, 97k to 211k, trigger 3. The surrogate's 4 / 9 / 3 matches Session 33's regrade and `surrogate-r1.md`'s sixteen `Severity:` lines. Rows 1 to 32 are contiguous.
- **F5 and F6 against `s36-output.txt`.** Every other reading in rows F5 and F6 is in the file: `origins` `[]`, the pre-click ping rejected, click 1 (`hasIframe` false, `error.html` panel, ping rejected, capture resolved), the later ping resolved, click 2 (iframe, `475px`, no panel); the pref `true` and not user-set, then `false`; the no-gesture control's message; await-open rejected with no panel; sync-open resolved with the panel; `about:blank` with the pref off, no panel; `onClickedFired: 2`; the three attribution readings (`s36c` lines 25 and 26, `s36b` line 19's empty `unhandled`, `s36c` line 24's control). The file is whole: 15, 4 and 3 result lines for 15, 4 and 3 `log` calls, and its one timestamp is 7 December 2026, 18:16:41Z.
- **Rows against code.** `showErrorPopup` awaits `setPopup` (`background.js:33`), resets after 500 ms (`:35-37`) and swallows `openPopup`'s rejection (`:45-47`); `/^about:/` is restricted (`:10`), so the `about:blank` click sends no `initChecker`. `firefox.md` line 121 is the before-149 row. Research 03's kept cites of `background.js` lines 26, 33, 43, 58, 84, 63 to 64 and 83 to 88 still land.
- **Research 03.** The two mechanism cells, §The one design change's sentence, the 7 December note and (k) agree with the rows and with each other. Both tables render: the notes sit above the header with a blank line between, and header and delimiter are adjacent at 108-109 and 268-269. `prettier --check` passes on `PROGRESS.md`, `docs/history/SESSIONS.md` and the research file.
- **Strikes.** Both Session 35 strikes (the entry's F5/F6 clause and the "Updated" paragraph) have a dated replacement beside them, and no unstruck statement in `PROGRESS.md` contradicts either. No `docs/*.md` rule document states an F5 or F6 reading at all.
- **`ff-harness/README.md`'s new bullet.** The three scripts exist; each ends in `process.exit(0)` with no `Marionette:Quit`, so "leaves Firefox running" is right. The new comments in `probe-bg.js` describe the code beside them.

## UNCHECKED

- Every usage reading, reset time, "MCP tools alone are 26k", "about 6k of context", `get_session self`'s output, and that the merges met no classifier refusal.
- `Tests  60 passed (60)` and `22 passed (10.9s)` as a run: the worktree has no `node_modules`. 22 is confirmed by grep; 60 agrees with `AGENTS.md`.
- Everything about the first pass, since it was not saved.
- That 159 with the pref off behaves as a 140-to-148 binary, and that the listener's arrival is `activateScripts`.
- Who merged #138 and #142: `gh` reports Alex's account for both, as a delegated merge through his `gh` would.
- The 7 December closing message.

One note for the next session, not a finding: research 03:8-9 cites "`PROGRESS.md` §Session 33" for its review state, and loading step 2 archives Session 33, so that cite needs repointing in the archive commit (§6 Repoint cites).
