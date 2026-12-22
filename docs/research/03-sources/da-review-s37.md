_Coordinator's note (Session 37): the reviewer could not write this file, so the report below is its reply, extracted from the agent transcript verbatim from its first heading on. Its LOW 1 and LOW 2 were folded in `825f1f4`, the rest in this report's own commit, `88de44c`; the account is in `git show dd868ca:PROGRESS.md`, §Session 37. MATERIAL 1's falsifier ran on 22 December 2026 and the relay held (`experiments.md`, row F2)._

# da-review — PR #146 (`docs/CC-007-session-37`, head `5ef4eac`, base `6eb0e83`)

Worktree: `/Users/alexclapperton/Desktop/alex/colour-contrast-checker/cc-da`, detached at `5ef4eac`; every read there, and paths below are relative to it. Scope: `git diff 6eb0e83..5ef4eac` (6 files, +67/−211, docs only). Round 1, discovery. Firefox was not launched; its version was read from the app bundle's `Info.plist`. No PR comments posted.

SUMMARY: 0 BLOCKING, 1 MATERIAL, 4 LOW, 8 nits. Not nit-floor, on one finding. The four MATERIAL findings of `da-review-s35.md` are resolved by the text at this head, and nothing in rows F5, F6, F8 or decision (k) contradicts `s36-output.txt` or the scripts.

## Checklist anchors (top 3)

1. `docs/DA-REVIEW.md:138-163` Claim-extraction pass: wiring assertions ("the relay handles X") and behaviour claims are checked "against documentation or an observation, never a restatement", and `:160` puts the diff's own new prose in scope.
2. `docs/DA-REVIEW.md:117-136` Verification-claim audit: the command and what it printed, the control for a negative result, and "Claims unverifiable from the laptop must say so".
3. `docs/DA-REVIEW.md:466-481` Docs and prose: "Every claim about the loaded extension is dated or marked unverified; e2e coverage gaps are listed, not implied away" (`:475-476`).

Also applied:
- `docs/DA-REVIEW.md:61-62`: the red flag for a schema pair read on one side, "a message sender and its receiver".
- `docs/DA-REVIEW.md:170-174`: a message with no listener.
- `docs/REVIEW-PATTERNS.md:121-139` (§6): broadcast plus relay.
- `docs/CONVENTIONS.md:77-83`: state the scope limit.
- `docs/RATIONALIZATIONS.md:147-168` ("It works when I click it") and `:188-206` ("It's only a LOW"): the second is why finding 1 is not left at the LOW the last review gave it.

## Findings

### MATERIAL 1 — "the relay works unchanged" is now in two new sentences, and no message has crossed the relay on Firefox

**Claim.** Three places assert it:
- `docs/research/03-safari-firefox-ports.md:117`, new: "F2, Firefox 159.0: it does (`tabId` set, a non-zero `frameId`), so the relay works unchanged".
- `:231-232`, new: "F2 found `sender.tab` on Firefox 159.0, so Firefox needs no shim and no handshake, and (j) is settled for it".
- `:274` and `docs/research/03-sources/experiments.md:48`, standing: "the relay unchanged (F2)" and "The relay works unchanged".

**Evidence.** F2 read one leg of a two-leg mechanism.
- `ff-harness/run.mjs:13-17` embeds `probe.html?do=sender`, which sends one `runtime.sendMessage` and records the sender. That is the iframe-to-background leg only.
- The return leg is the one a pick depends on. `public/app/content.js:72-76` broadcasts `colorPicked`, `public/app/background.js:91-95` relays it with `tabs.sendMessage(tabId, r)`, and `src/hooks/useColorPicked.ts:30` (`if (sender.tab) return;`) drops the direct copy. The relayed copy is the only route by which a pick reaches the app.
- Whether `tabs.sendMessage` reaches a `moz-extension://` iframe's `runtime.onMessage` on Firefox is in no row and no script. `firefox.md` rows 145 and 221 cover a content script receiving it and the iframe's sender, not this.
- The relay `switch` (`background.js:70-99`) has not run a case on Firefox in any recorded run:
  - F7's capture came from the probe's `onClicked` (`probe-bg.js:43-46`), not from `getScreenshot`.
  - F8's close was the probe's own `tabs.sendMessage` (`probe-bg.js:78`, `run.mjs:89`), not the iframe's `closeChecker`.
  - `t.tab.windowId`, which `background.js:84` needs, is recorded by the probe and quoted nowhere.
- `da-review-s35.md` LOW 2 said this, and `PROGRESS.md:465-466` and `:656-657` still list "say no pick has crossed the relay on Firefox" as not done. This PR rewrote the rows without that sentence and repeated the conclusion twice.

**Likelihood.** Low that it fails. Firefox `main`'s `ConduitsParent.sys.mjs` `tab` filter matches on extension id, the top browsing context and `frameId`, with no `envType` test, so an extension iframe in the tab should receive it. That reading came through a fetch summariser on 8 December 2026; it is not 159's tag and not a run. If it did fail, picks would vanish silently on Firefox and (j) would reopen with a new message in all three contexts.

**Falsifier (needs Firefox; not run).**
1. Add a `do=listen` mode to `probe-page.js` that registers `runtime.onMessage` and shows `{ type, 'tab' in sender }`.
2. Embed it as `run.mjs:13` does, then have the background `tabs.sendMessage(tabId, { type: 'colorPicked', … })`.
3. Receipt with no `sender.tab` confirms the return leg; no receipt falsifies the sentence.
4. With the checker open, send `{ type: 'getScreenshot', key: 'background' }` from the embedded page and read `[data-cc-canvas-wrapper]`'s computed `display`. `block` shows the relay, `captureVisibleTab(t.tab.windowId)` and delivery in one reading.

**Fix without a run.** One clause at `:117`, `:231-232` and `experiments.md:48`: F2 read `sender.tab` on the iframe-to-background leg; the return leg and the relay `switch` have not run on Firefox; (j) is settled for Firefox on that leg. Phase 1b's definition of done ("open, pick, …", `:321-323`) is the backstop, but it comes after the design is built.

**Severity: MATERIAL** — an unverified claim stated as fact (`DA-REVIEW.md:492`), in the design input for the port.

### LOW 1 — `AGENTS.md` still names Safari as the next goal

**Claim.** `docs/ARCHITECTURE.md:382-384`: "Firefox is a target since 7 December 2026 (research 03, decision (h): Firefox first, then Safari)."

**Evidence.**
- The sentence is supported: decision (h) at research 03 `:344`, the nine F rows on 159.0, and nothing in `public/` adapted.
- `AGENTS.md:6-8` says "the stated next goal is Safari support" and points at that section, which now gives the opposite order. It is always loaded.
- `docs/GLOSSARY.md:132` and `.claude/agents/spec-grill.md:42-43` say "nothing started". That drift predates this PR.
- Decision (i) at `:345` defers `package.json` and `README.md` to phase 1b and names none of these three. `README.md:146-150` is covered by it.
- `docs/DEVELOPMENT.md:452` is a re-entry condition and does not contradict.

**Falsifier.** `grep -n 'next goal' AGENTS.md`.

**Severity: LOW.** Fix the clause now, or add `AGENTS.md` to (i)'s deferred list so the wait is written down. The factual-drift pass proper is `copilot-surrogate`'s.

### LOW 2 — Four cites of the archived Session 33 entry were not repointed

**Claim.** `600bb46`'s message: "The cites of the two entries' content … point at `git show 6eb0e83:PROGRESS.md`."

**Evidence.**
- The first line of each of `grill-r1.md`, `grill-r2.md`, `surrogate-r1.md` and `surrogate-r2.md` in `docs/research/03-sources/` still ends "in `PROGRESS.md` §Session 33", which no longer exists.
- Those first lines are coordinator prose above a verbatim body, as `surrogate-r2.md` finding 3 treated them.
- `docs/SESSION-HANDOFF.md` §6 "Repoint cites" covers them.

**Falsifier.** `grep -rn 'PROGRESS.md. §Session 33' docs/research/03-sources/*.md`.

**The archive is otherwise sound:**
- `6eb0e83` is on `main`, so `git show 6eb0e83:PROGRESS.md` holds both entries under any merge button.
- The band measures 32,300 bytes at base and 18,608 at head by the §6 `awk`.
- Rows 33 and 34 match the archived entries on every figure I checked: `22391af`, 26,578 to 22,773, `6a738ac`, `dd1cfdf`, ~165 claims and 5 falsified, 153k and 252k, `e1c8f5a`, 29,155 to 23,927, `b816d37`, `26c15d2`, `15fd545`, `dfe9f09`, `985670c`, ~96 claims and 4 falsified, 196k.
- Nothing a later session needs is out of reach.

**Severity: LOW.**

### LOW 3 — Decision (k) names a Firefox check only, and the reorder ships to Chrome in the same file

**Claim.** Research 03 `:347`: call `openPopup` before the first `await`, with `setPopup` un-awaited ahead of it, "and check it on Firefox with the gesture rule on before it ships".

**Evidence.**
- Shape 3 is "the same `background.js` … One code path" (`:158-159`), so the reorder changes Chrome's restricted-URL path too.
- That path is the 4 September 2026 incident's function, and the e2e suite does not cover the error popup UI (`DA-REVIEW.md:132-134`).
- Nothing in the tree reads Chrome's behaviour for an un-awaited `setPopup` followed at once by `openPopup`. Whether it breaks is speculative; that it is uncovered is not.
- The observed shape is not the shipping shape in two ways:
  - Every `sync-open` click ran on the web page (`s36-output.txt` lines 13, 17, 21-22: `tabUrl` `http://127.0.0.1:8765/…`), not on a restricted URL.
  - The probe schedules its reset after awaiting `openPopup` (`probe-bg.js:34-38`); the product must keep the reset ahead of it (`background.js:30-37`).

**Falsifier (Chrome, by hand).** Load unpacked with the reorder and click on `chrome://extensions`: the popup opens. Click again after 600 ms: `onClicked` fires, so the popup is unbound.

**Severity: LOW.** It belongs in the §Proposal rewrite `PROGRESS.md` already plans before `spec-grill`.

### LOW 4 — (k)'s live range is, by research 03's own dates, browsers Mozilla no longer updates

**Claim.** `:347`: "(k) is live wherever the rule applies", meaning 140 to 148.

**Evidence.**
- `:209-212`: "ESR 153 has shipped since 21 July 2026 and 140's last release was 140.17 on 29 September 2026", and that argument is what rejected `128.0`.
- By the same reading, every browser under the gesture rule is past its last update.
- A `strict_min_version` of `149.0` would remove (k)'s Firefox half: the reorder, the pref-off check and the README sentence. The text does not weigh that.
- Decision (b) is Alex's and settled at `140.0`. The dates were read on 17 October 2026 and I did not re-read them.

**Severity: LOW, no action needed in this PR.** One sentence in (k) would record that the alternative was seen. Safari's S5 may still want the reorder.

## Dispatch point 2: the four MATERIAL findings of `da-review-s35.md`

- **M1 (F5): resolved.** `experiments.md:51` matches `s36-output.txt` line 6 on every reading: the no-click ping rejected; click 1 rejected with `error.html` open and the capture resolved; the later ping resolved with no iframe; click 2 gave the iframe, 475px and no panel. The mechanism is marked unobserved, the missing same-age control is stated, and the signed-install parenthetical is gone. Optional falsifier: revoke, load a fresh document, wait the same interval with no click, then ping. A resolve would mean the click was not the cause.
- **M2 (F6 gesture): resolved.** Lines 11 to 13 give the live control, `await-open` rejected with no panel, and `sync-open` resolved with the panel. That also shows `triggerAction` sets the user-input state. "140 to 148" is marked inferred from `firefox.md` line 121, which reads as cited. Falsifier: a 140 ESR binary through `s36.mjs`'s two modes.
- **M3 (console line): resolved, and better supported than the row says.** Besides the three readings, line 11 has a probe navigation plus a caught `openPopup` rejection with an empty console, and line 12 a caught `openPopup` rejection beside a resolved ping with an empty console. So neither the probe page nor a caught `openPopup` logs the line. `onClickedFired: 2` (line 20) answers the stuck-popup candidate.
- **M4 (F8): resolved.** See nit 8 for one word.
- **Decision (k)'s counts hold.** One recorded click under the rule (line 13), and six `sync-open` clicks at the default pref, one of them anomalous. Falsifier for the anomaly: 20 `sync-open` clicks with the pref off, sampling panel state from 150 ms.

## Nits (no action required)

1. Research 03 `:71`, "F3 found that a shared one would also have loaded": it drops "as a temporary add-on, with a warning; AMO's linter not run". Item 4 at `:98-99` has it right, and `da-review-s35.md` nit 4 warned of this reading.
2. `:177-178`, "the second explicit injection returned `redeclaration…`": in F8 as run the click injected first, so the first explicit `executeScript` was already the file's second run (`run.mjs:85-87`, `experiments.md:54`). "A second run of the file" is exact.
3. `:347`, settled sentence: "(one of six such clicks showed no panel)" follows "with the gesture rule on", but the six were at the default pref. The trailing note has it right.
4. `:265-266`: "Safari 27.0 on macOS 27.0 and Firefox 159.0 (read 8 December 2026…)". Today `sw_vers` gives 27.0.1 and Safari's bundle 27.0.1, as `experiments.md:5` says. Firefox's bundle reads 159.0.
5. `experiments.md:51`, "`s36-output.txt` covers the revoked half": line 5 also holds a granted baseline (iframe present, ping resolved). Line 7's three console lines, in a window holding up to three rejected `tabs.sendMessage` calls, are the nearest thing to a read of F6's "should log that one line"; that is a count, not an attribution.
6. `ff-harness/README.md`: `?do=msg` also takes `&mode=` (`probe-page.js:15`, `s36.mjs:57`).
7. `600bb46`'s message says 18,485 bytes after the archive; the §6 `awk` gives 18,457 at `600bb46`. It is in the message only and cannot be amended.
8. `experiments.md:54`, "neither the status quo nor shape 3 has both": true of the Firefox builds. Shape 3's Chrome build has both (research 03 `:171-173`). Add "on Firefox".

## Checked and clear

- **Rewritten cells against their rows:**
  - F1: Promises, `browser === chrome`, the document background, and the five `background.js` line numbers 26, 58, 84, 33 and 43.
  - F2: the quoted fields.
  - F3: the warning text.
  - F4: top-level only.
  - F9: relaunch yes, uninstall no.
  - Phase 0, 1a and 1b wording.
  - The struck Session 35 readings.
- **`docs/ARCHITECTURE.md:382-384`** against decision (h) and the experiment rows.
- **`ff-harness/README.md` and §Harness status** against `probe-bg.js` (the in-memory `__cc.mode`, both listeners) and the script headers ("second pass", "third pass").
- **Formatting:** prettier 3.10.2 `--check` passes on `PROGRESS.md`, `docs/ARCHITECTURE.md`, `docs/history/SESSIONS.md` and research 03. I ran it with the main checkout's pinned binary from the worktree, because the worktree has no `node_modules`. `03-sources/` is prettier-ignored.
- **Untouched:** no `src/**`, `public/**`, manifest or config change, and no added or renamed path. Both commits follow the format.
- **Not run:** the pre-push suite (docs only), any Firefox or Chrome session, and a claim-by-claim pass over `PROGRESS.md`'s reworded lines, which is `copilot-surrogate`'s.
