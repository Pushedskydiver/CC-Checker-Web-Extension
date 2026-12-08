# copilot-surrogate — PR #146 (`docs/CC-007-session-37`, head `5ef4eac`, base `6eb0e83`)

Round 1, discovery. Worktree: `/Users/alexclapperton/Desktop/alex/colour-contrast-checker/cc-surrogate`, detached at
`5ef4eac`; every read there. Scope: `git diff 6eb0e83..5ef4eac --name-only`, 6 files (the brief said 7 and named 6),
238,522 bytes post-filter (under the 20-file / 400 KB ceiling). Each touched file read at HEAD in full, plus
`git show 6eb0e83:PROGRESS.md` §Session 33 and §Session 34, `surrogate-s36.md`, `s36-output.txt`, `firefox.md` lines
49 and 121, `public/app/background.js`, `probe-bg.js`, `probe-page.js`, `f1.mjs`, the three `s36*.mjs` headers and
`docs/SESSION-HANDOFF.md` §6 as ground truth. `gh pr view 146` was the one `gh` call, read-only. Firefox was not
launched (its version was read from `Info.plist`). No PR comments posted. This file is the one write outside the
worktree. `AGENTS.md` and `CLAUDE.md` are untouched; the prose-line count was run anyway because FINDING 1's fix
touches `AGENTS.md`: 149 of about 150.

SUMMARY: about 190 claims extracted, about 165 verified, 7 falsified (2 in text this PR wrote, 2 in kept prose of
touched files, 3 in files the PR does not touch), 1 more unsupported by the recorded evidence, the rest UNCHECKED and
listed. 0 BLOCKING, 1 MATERIAL, 7 LOW, 10 nits. Rows 33 and 34 of `docs/history/SESSIONS.md` match their entries on
every figure. Every "this said …" note in research 03 quotes the old text exactly. Of `surrogate-s36.md`'s LOW 3 to
10 and nits 1 to 9, all are resolved in the files this PR may change; two halves (LOW 4's and LOW 6's) sit in the
loading block and are listed under "For the loading-block rewrite", not as findings.

## Findings

FINDING 1 — AGENTS.md:6-8 (not touched by this PR; the sibling the `docs/ARCHITECTURE.md` rewrite exposes)

Claim (verbatim): "the stated next goal is Safari support, which nothing in this tree has been adapted for yet (`docs/ARCHITECTURE.md` §Safari and other browsers)"
Falsifier: `docs/ARCHITECTURE.md:382`, "Firefox is a target since 7 December 2026 (research 03, decision (h): Firefox first, then Safari)"; `docs/research/03-safari-firefox-ports.md:344`, decision (h), "Settled, 7 December 2026 … Firefox first, with phase 1a's Chrome release named"
Ground truth: the section `AGENTS.md` cites now says Firefox comes first and Safari after it; `AGENTS.md` names Safari as the next goal and does not mention Firefox. Before this PR the two agreed (both stale since 7 December); the PR corrected one and left the other, so the always-loaded file now contradicts the section it points at. The "nothing in this tree has been adapted" half still holds for both browsers. A same-line rewrite keeps the prose count at 149.
Severity: MATERIAL (graded by the brief's duplicate-fact rule, a drifted restatement; nothing ships off this sentence, and the fix is one clause)
Class: duplicate-fact-drift

FINDING 2 — docs/research/03-safari-firefox-ports.md:265-266

Claim (verbatim): "This Mac has Safari 27.0 on macOS 27.0 and Firefox 159.0 (read 8 December 2026; it was 152.0.3 on 17 October, when this said "update Firefox first")"
Falsifier: `sw_vers -productVersion` → 27.0.1; `defaults read /Applications/Safari.app/Contents/Info CFBundleShortVersionString` → 27.0.1; `docs/research/03-sources/experiments.md:5`, "Safari 27.0.1, macOS 27.0.1"
Ground truth: the fold changed the Firefox figure and the read date and left the 17 October Safari and macOS figures under the new date. Firefox 159.0 is right (`Info.plist`). Safari and macOS are 27.0.1, as `experiments.md` has said since Session 35.
Severity: LOW
Class: stale-quantifier

FINDING 3 — commit `600bb46`, message body

Claim (verbatim): "the detail band goes from 4 entries and 32,300 bytes to 2 entries and 18,485"
Falsifier: `git show 600bb46:PROGRESS.md | awk '/^## Session [0-9]/{p=1} /^## Next session loading instructions/{p=0} p' | wc -c` → 18457
Ground truth: 18,457 at `600bb46` and 18,608 at `5ef4eac`, 2 entries at both. The same command gives the message's other two figures (32,300 at `6eb0e83`; 25,882 with Session 33 alone removed), so the method is not the gap. The message cannot be changed (no amend); no file states the figure yet, so the Session 37 entry and row 37 should carry a recomputed one, not this.
Severity: LOW
Class: stale-quantifier

FINDING 4 — docs/research/03-sources/grill-r1.md:1, surrogate-r1.md:1, grill-r2.md:1, surrogate-r2.md:1 (not touched by this PR)

Claim (verbatim): "the fold and its confirm round are in `PROGRESS.md` §Session 33" (the two R1 preambles); "see `PROGRESS.md` §Session 33" (the two R2 preambles)
Falsifier: `grep -n '^## Session' PROGRESS.md` → Sessions 36 and 35 only; `docs/SESSION-HANDOFF.md` §6 "Repoint cites"
Ground truth: `600bb46` archived the entry and repointed three cites, and `5ef4eac` repointed research 03:8-9, which made the same cite. These four are the coordinator's preamble lines above the verbatim reports (the report bodies are records and stay), and they now point at a heading that is not there. The target is `docs/history/SESSIONS.md` row 33, or `git show 6eb0e83:PROGRESS.md` §Session 33.
Severity: LOW
Class: link-integrity

FINDING 5 — docs/research/03-safari-firefox-ports.md:175-179 (§The one design change, the F8 sentence)

Claim (verbatim): "F8 and the Chrome inject-path test call `scripting.executeScript` twice explicitly and assert one iframe and one `closeColorPicker` relay per pick. (F8 ran on the unwrapped file, Firefox 159.0, 1 November 2026: the second explicit injection returned `redeclaration of let scrollStopDelay` and added no iframe, which is the failure the wrap removes. Added 8 December 2026.)"
Falsifier: `experiments.md:54` (row F8); `grep -ciE 'colorPicked|closeColorPicker|getScreenshot' run.mjs f9.mjs s36*.mjs probe-bg.js inject-bg.js` → 0 in each; `PROGRESS.md:466`, "no pick has crossed the relay on Firefox"
Ground truth: the new parenthesis matches the row. The kept sentence still gives F8 an assertion it did not make: no harness script performs a pick, so "one `closeColorPicker` relay per pick" was never read on Firefox, and the two-injection run on the wrapped file has not happened either. The passage reads a run experiment as doing more than it did; the note should say the per-pick half is unrun.
Severity: LOW
Class: reader-precision

FINDING 6 — docs/research/03-safari-firefox-ports.md:260 and :321 (kept prose)

Claim (verbatim): "Firefox extension automation was not researched; phase 1b's proof of working is a manual walk (§Proposal), and `web-ext run` is the lever if automation is wanted later." and "Definition of done, since nothing automated runs it: a loaded temporary add-on walked through the mechanisms table"
Falsifier: `ls docs/research/03-sources/ff-harness/`; `experiments.md:24-26` ("A real toolbar click from the chrome context works") and `:35-36` ("`web-ext run`, WebDriver BiDi via Puppeteer … were not needed and were not tried")
Ground truth: since Session 35 the repo holds a Marionette harness that installs the build, fires a real toolbar click that grants `activeTab`, and reads the iframe, the padding and the popup panel; it ran open, second click, the error popup and storage after a restart, which are four of the walk's steps. Both sentences were true on 17 October and were not rewritten when the rows ran. Not an F-numbered passage, so outside what the fold set out to find.
Severity: LOW
Class: unstruck-superseded-claim

FINDING 7 — docs/research/03-sources/experiments.md:15 (kept prose)

Claim (verbatim): "Every Session 34 attempt ran inside the sandbox, which is what the log's `sandbox_extension_issue_file_to_process failed` line meant"
Falsifier: `PROGRESS.md:551-552`, "four of Session 34's five routes ran inside the sandbox, and the fifth, `open -a Firefox --args`, dropped its arguments"; `git show 6eb0e83:PROGRESS.md` §Session 34, Done, the harness bullet
Ground truth: four of five. This is the claim `surrogate-s35.md` LOW 5 falsified in `PROGRESS.md`; the copy in `experiments.md` was not corrected with it.
Severity: LOW
Class: duplicate-fact-drift

FINDING 8 — docs/GLOSSARY.md:132, README.md:146-149, .claude/agents/spec-grill.md:42-43 (not touched by this PR)

Claim (verbatim): "Safari support is a stated goal with nothing started" (GLOSSARY); "Safari (Safari Web Extensions) is a stated future goal and has not been started. Known gaps … `chrome.action.openPopup` is not available … (`xcrun safari-web-extension-converter`)" (README); "a stated goal with nothing started and five known gaps" (spec-grill)
Falsifier: `PROGRESS.md:266`, where this PR struck the same "nothing started" for `surrogate-s36.md` LOW 10; `docs/ARCHITECTURE.md:365-374` (`openPopup` exists from Safari 16; the packager is the renamed converter)
Ground truth: three more copies of the sentence LOW 10 corrected, none naming Firefox. README's two Safari gaps were rewritten in `docs/ARCHITECTURE.md` in Session 33 and not there. Decision (i) defers README's "chrome extension" wording to phase 1b; it does not name these. The GLOSSARY converter name was `surrogate-s34.md` nit 2, declined then.
Severity: LOW
Class: duplicate-fact-drift

## Nits (no action required)

1. `03-safari-firefox-ports.md:71`, "F3 found that a shared one would also have loaded": F3 read a temporary install, with a manifest warning; a signed install and Chrome's side of a shared manifest are not F3's.
2. `03-safari-firefox-ports.md:121`, "F1, Firefox 159.0: they do", said of five sites: F1's row and `probe-bg.js:16-18` check `tabs.sendMessage`, `action.setPopup` and `action.getPopup`. `captureVisibleTab` (line 84) and `openPopup` (line 43) are seen settling as promises in F5 and F6, not F1.
3. `03-safari-firefox-ports.md:110-111`, "the other two columns are what the documentation says, with the open points named": the Firefox column now carries six readings.
4. `03-safari-firefox-ports.md:347`, (k)'s settled note, "check it on Firefox with the gesture rule on before it ships (one of six such clicks showed no panel, F6's anomaly)": "such" reads as clicks under the rule. The six were at the default pref; under the rule one click is recorded. The bullet's last note says it right.
5. `03-safari-firefox-ports.md:266-267`, "so every row runs here": S6 asks about a `macos-15` runner and S2's second half an iPhone (`experiments.md:38-41` says so).
6. `experiments.md:51`, "`s36-output.txt` covers the revoked half": line 5 of that file also records a granted baseline (iframe present, ping resolved), though not `origins`, the 3 ms or the 475 px.
7. `experiments.md:29-31` lists Session 36's `probe-bg.js` additions without the `error` listener; `ff-harness/README.md:17-18` has it. `README.md:20` gives `?do=msg&type=probe-…[&tabId=n]` and omits `&mode=`, which `probe-mode` needs (`probe-page.js:15`).
8. `experiments.md:5`, "Xcode 27.1", is undated; `xcodebuild -version` prints 27.2 today.
9. `docs/history/SESSIONS.md:44` (row 34), "2 MATERIAL and 2 LOW folded": the entry has one MATERIAL folded and the other (the PR number) "already fixed by `813c2e0` before the report landed".
10. `PROGRESS.md:441-442`, "The one cite of its content (Session 33's review bullet) points at `git show a421a33:PROGRESS.md`": a record of Session 36's act, but the bullet it names is now only in `git show 6eb0e83:PROGRESS.md`.

## `surrogate-s36.md`, finding by finding

- LOW 3 resolved (`experiments.md:33-34`, "as far as it was read", dated).
- LOW 4 resolved in research 03 (k), which now carries the anomaly and its n. Its `PROGRESS.md` half is loading step 5's (k) bullet (`:658-661`), which still has neither: loading block, below.
- LOW 5 resolved (`PROGRESS.md:11`; research 03 (k)). No other line states "140 to 148" or "below 149" as observed.
- LOW 6 overtaken: the work its list under-covered is done. The step itself is loading block, below.
- LOW 7 resolved (`experiments.md:31-33` defines "pass" and names the two script headers' other use).
- LOW 8 resolved (`README.md:17-20`), bar nit 7.
- LOW 9 resolved in `docs/ARCHITECTURE.md`, rewritten in place, no strike; FINDING 1 and FINDING 8 are its siblings.
- LOW 10 resolved (`PROGRESS.md:266`, struck, replaced, dated); FINDING 8 is its siblings.
- Nits 1, 2, 3, 4, 5, 6 and 8 resolved in the rows and passages named. Nit 7 overtaken (both entries archived). Nit 9: the "6k" half is struck and corrected (`PROGRESS.md:515`), consistent with the readings table; the "closing messages" half was already gone at `6eb0e83`.

## For the loading-block rewrite (not findings, per the brief)

- Step 2 ("Archive Session 33 … 30,563 bytes") is done and its figure is stale.
- Step 5, "Research 03's open rows", describes text this PR rewrote; its "still read F1, F2 and F9 as open" and its "152.0.3" and "about:debugging" quotes no longer hold.
- Step 5's (k) bullet lacks the anomaly's n (LOW 4's other half); "Xcode 27.1" in the S6 bullet (nit 8).
- Step 5 says research 03 §Proposal is "not yet rewritten" for F5 and (k): still true at `5ef4eac`.

## Checked and clear

- **Rows 33 and 34 against `git show 6eb0e83:PROGRESS.md`.** Row 33: `22391af` (first commit of #129, on #128's head `9297c26`), 26,578 to 22,773, `6a738ac`, 25 and 16, the BLOCKING pair and "21 of the 22", phases 1a and 1b with 2.2.0, F7 to F9, S7 to S9, (j) and (k), `dd1cfdf`, R2's all 25 FOLDED with 1 MATERIAL, 2 LOW, 5 nits, the surrogate's ~165 / 5 / 5 / 5, `grill-r2.md` and `surrogate-r2.md`, the ~10 KB replies, 153k and 252k, merged nothing. Row 34: `e1c8f5a` (first commit of #132, on `22bed93`), 29,155 to 23,927, `b816d37` and its four files, `26c15d2`, the ESLint ignore (`eslint.config.mjs:16`), five launch routes (three, headless, `open -a Firefox`), `15fd545` and `dfe9f09`, `985670c`, ~96 / 4, `surrogate-s34.md`, 88k to 196k, trigger 2. All ten SHAs exist with the subjects implied. Rows 1 to 34 are contiguous; both dates match the entry headings.
- **The archive.** `600bb46`'s parent is `6eb0e83`, which is on `origin/main`, so the three repointed cites (`PROGRESS.md:547`, `:603`, `:622`) and research 03:8-9 resolve and are not branch hashes. Each lands: the struck `data_collection_permissions` sentence is in Session 34's Review bullet there, 196k − 88k is 108k, pattern 2 is "Checkpoint by effort". The "Session archive" line's "Sessions 33 and 34, 8 December 2026" matches the commit date (00:54Z).
- **Research 03 against the rows.** F1 (Promises, `browser === chrome`, `background.scripts` won, `document` present, no `ServiceWorkerGlobalScope`), F2 (`sender.tab`, non-zero `frameId`), F3 (the warning's text, the temporary install succeeding), F4 (top-level both, iframe not established), F8 (`redeclaration of let scrollStopDelay`, no iframe), F9 (quit and relaunch yes, uninstall no), "F5 and F6 twice", "no S row run". The two notes above the experiments table agree with rows F5, F6 and F8. (k)'s "once in six clicks" and "the one recorded click under the rule" match row F6 and `s36-output.txt` lines 13, 17, 21 and 22.
- **Nothing in research 03 names 152.0.3 or `about:debugging` as current**; both appear only inside "this said" notes. No passage reads F1, F2, F3, F4 or F9 as open; F8 is FINDING 5. The F rows of the question table are the questions, with the dated notes above them.
- **Every "this said" note** (lines 74, 84, 100, 117, 118, 121, 123, 244, 266, 268, 319, 347 and `experiments.md` rows F5, F8 and §Harness status) quotes the pre-fold text exactly, by `git show 5ef4eac --word-diff`.
- **Cited code.** `background.js` lines 26, 33, 43, 58, 63 to 64 and 83 to 88 land; six `chrome.*` call sites and one type reference in `src/`; `firefox.md` lines 49 and 121; `make-builds.mjs:12` has `140.0`; `content.js`'s seven top-level bindings are as listed; nine mechanism rows, five Safari bullets, three picker tests, one service-worker test, 22 tests.
- **`docs/ARCHITECTURE.md:381-384`** against decision (h): the date, the order and "nine experiments … rows F1 to F9" hold; `public/manifest.json` has no `gecko`, `scripting` or `background.scripts`, so "nothing in this tree is adapted" holds. Rewritten in place. Research 03:14-15 and :357-359 describe the change correctly.
- **`ff-harness/README.md`'s new text** against `git diff a421a33..HEAD -- probe-bg.js probe-page.js`: the four handlers and two listeners are Session 36's, and `probe-mode` is held in `__cc.mode`, not `storage.local`.
- **Strikes.** `PROGRESS.md:266` and `:515` each have a dated replacement beside them; research 03:274's two strikes are answered by the next note. No strike was added to a `docs/*.md` rule document. Both research 03 tables render (header and delimiter adjacent at 113-114 and 278-279).

## UNCHECKED

- `prettier --check` and the pre-push suite: the worktree has no `node_modules`.
- Everything about the unsaved first pass, including the "two more" un-awaited clicks in row F6.
- That 159 with the pref off behaves as a 140-to-148 binary, and that the listener's arrival is `activateScripts` (both now stated as inferred).
- Alex's answers of 7 December as events; the repo's record of them is consistent.
- Kept prose read but not re-derived claim by claim: `docs/ARCHITECTURE.md` outside §Safari and other browsers (spot-checked: 22 tests, workers and retries, 475, 5, the one permission), `docs/history/SESSIONS.md` rows 1 to 32, and `PROGRESS.md` above Session 35's entry.
- Every external-behaviour sentence research 03 takes from `firefox.md` and `safari.md`.
