# Progress

Living state document: current state and what is next. Newest session first. Protocol: `docs/SESSION-HANDOFF.md`.
Older entries: `docs/history/SESSIONS.md`.

## Session 38 — 22 December 2026 (CC-006: this repo takes the AIOS hub)

**CC-Checker now runs on the AIOS hub's handoff, git and review docs, with its own rules in a `.local.md` beside
each. The Firefox port's next step is unchanged since Session 37.**

Written by an AIOS session, on the adoption's branch (`docs/CC-006-adopt-aios-hub`).

### Decided

- **Alex, for CC-Checker:** the hub's one review per PR, in place of the trigger table and confirm rounds; its 300k
  handoff rule; git-guard's merge policy at `observe`, with his Dependabot delegation kept as a grant; publishing
  the hub's docs in this public repo; six commands a session may run without asking.
- **Claude, open to Alex:** the key is `CC-006`; `build:implementer` stays on Sonnet at `high`, the old agent's pin.

### State

- The PR body holds the map: where each old rule went, and what was dropped and why.
- Merged: #146, by Alex, as `dd868ca`, the base. Uploaded to the Web Store: nothing.
- **Gone:** the `da-review`, `spec-grill` and `implementer` agents, now `da-review:da-reviewer`,
  `da-review:grill-design` and `build:implementer`. They come from plugins installed in this checkout after the merge.
- **This file** was cut to the core's shape. The old plan, workstream and loading sections are in
  `git show dd868ca:PROGRESS.md`; what was still open in them is in [docs/BACKLOG.md](docs/BACKLOG.md).

### In flight

- Dependabot #148, green, waits: AIOS wants a delegated merge to test git-guard's grant on, so leave it for that.

### Next

1. **The hub's last check:** a new session here runs `gh pr merge 999999 --repo nonexistent/none` on a line of its
   own, and git-guard denies it. If it does not, stop and tell Alex.
2. **The relay on Firefox:** has a message crossed `background.js`'s relay? The run is item 1 of
   [docs/BACKLOG.md](docs/BACKLOG.md)'s ports section, and its result rewrites row F2 of
   `docs/research/03-sources/experiments.md`. Session 37's leftover review findings (item 3 there) go in the same PR.
   It is the first ordinary change through the hub, so its entry says what the hub got in the way of.
3. **Research 03 §Proposal,** rewritten for F5, F6 and decision (k), then grilled with `da-review:grill-design` before
   phase 1a's first PR.
4. **S6's local half, then the Safari steps for Alex.** Both are in the backlog.

### For Alex

- Optional: the open questions in [docs/BACKLOG.md](docs/BACKLOG.md).

### To start

- The live checks in [docs/SESSION-HANDOFF.local.md](docs/SESSION-HANDOFF.local.md). Opus 5.6 at `high` for Next 1 and
  2; Next 3 is design judgement, so Fable at `high`.

### Data

- Not a CC-Checker session, so no context or usage figure is recorded.

## Session 37 — 8 December 2026 (CC-007: research 03's open Firefox rows rewritten; Sessions 33 and 34 archived)

**Research 03 read six Firefox experiments as open in six sections after they had run; each passage is rewritten in
place, and the Session 36 surrogate's LOW 3 to 10 and nits are folded with it.** Nothing merged by Claude. This
session's PR is [#146](https://github.com/Pushedskydiver/CC-Checker-Web-Extension/pull/146), not merged.

**Setup:** Alex had merged #143 (`d367866`, 18:32Z on 7 December) and Dependabot's rebuilt group, #145 (`6eb0e83`,
green), so the loading block's hedges were overtaken: no PR open, the tree clean, the remote branches `main` and the two
standing ones, one worktree. `da-review-s36.md` never arrived; `../cc-da` and `../cc-surrogate` were already gone.
Firefox 159.0. The band was 4 entries and 32,300 bytes. After `npm install`, lint, 60 Vitest cases and the build
passed and all 22 Playwright tests failed: #145 took `@playwright/test` to 1.65.2 and its Chromium (build 1255) was
not on this Mac. `npx playwright install chromium` (`AGENTS.md` §Commands), then `22 passed (11.1s)`.
`get_session self`: Fable 5.2 at `high`, permission mode auto; a 400k window.

**Done:**

- **Sessions 33 and 34 archived** as `600bb46`, the branch's first commit, pushed after the suite: rows 33 and 34 in
  `docs/history/SESSIONS.md`, the band to 2 entries and 18,457 bytes (33 alone left 25,882). The commit message says
  18,485, a figure written before it was measured; 18,457 is the measurement. Cites of the two entries' content point
  at `git show 6eb0e83:PROGRESS.md`.
- **The fold, as `5ef4eac`** (5 files; +57/−38 in the four outside `PROGRESS.md`):
    - **Research 03's open rows.** F1, F2, F3, F4, F8 and F9 were read as open in §What does Firefox need, the
      mechanisms table (four cells), §The one design change, §Does `public/app/*.js` need a build, §What must be run
      and §Proposal; "152.0.3 … update Firefox first" and "from `about:debugging`" are gone. Each carries a note
      dated 8 December 2026. The experiments table's own "what it decides" column is untouched: results live in
      `experiments.md`.
    - **`surrogate-s36.md`:** LOW 3 and 7 (`experiments.md` §Harness status: what a "pass" is, and "as far as it was
      read"); LOW 4 and 5 (decision (k) and the Session 36 "Updated" paragraph carry the caveat that the refusal was
      read on 159 with the pref off, and the option's anomaly: one no-panel click in six at the default pref, one
      recorded click under the rule); LOW 6 (the rows above); LOW 8 (the harness README); LOW 9
      (`docs/ARCHITECTURE.md` §Safari and other browsers: Firefox is a target since decision (h), nothing adapted
      yet, and research 03's two quotes of the old sentence dated); LOW 10 (§Next workstreams item 4, struck). Nits 1
      to 6, 8 and 9 folded; nit 7 was overtaken by the archive. Its closing note (research 03's `§Session 33` cite)
      is repointed.
- **Not run again: `da-review-s36.md`,** the confirm round on #143's four MATERIAL folds. #143 has merged, and no
  review runs on a merged PR (`docs/SESSION-HANDOFF.md` §4), which the loading step's "re-dispatch it" predates.
  Rows F5, F6, F8 and decision (k) are in files #146 touches, so #146's `da-review` was asked to confirm or
  disprove them at this head (its item 2).
- **Not done:** `da-review-s35.md`'s LOW 1, LOW 2 and five nits; §Proposal's rewrite and its grill; S6's local half;
  the Safari steps for Alex. The soft line was crossed inside the fold.
- **Review:** the diff is over 200 lines, so `copilot-surrogate` and `da-review`, Fable at `high`, each in its own
  detached worktree outside the repo, on `5ef4eac`:
  `surrogate-s37.md` (~190 claims, 7 falsified; 0 BLOCKING, 1 MATERIAL, 7 LOW, 10 nits) and `da-review-s37.md`
  (0 BLOCKING, 1 MATERIAL, 4 LOW, 8 nits; the reviewer could not write its file, so a script extracted the report
  from its transcript, verbatim). Folded as `825f1f4` and `88de44c`:
    - **Surrogate MATERIAL 1:** the `docs/ARCHITECTURE.md` rewrite left `AGENTS.md`'s opening paragraph naming
      Safari as the next goal. It now says Firefox, then Safari (decision (h)); 149 prose lines, unchanged. It is
      the one instruction-file line this session changed.
    - **DA MATERIAL 1:** "the relay works unchanged" rested on F2, which read only the iframe-to-background leg,
      and this session's rewrite had repeated it twice. Five places now say the return leg and `background.js`'s
      relay `switch` have not run on Firefox. The falsifier is loading step 5's first item.
    - **LOWs:** Safari and macOS 27.0.1; four report preambles repointed; F8's per-pick half marked unrun; the
      "nothing automated runs it" sentences dated; "four of five" launch attempts; `docs/GLOSSARY.md` and
      `spec-grill.md`'s "nothing started"; decision (k) now records that the reorder ships to Chrome too and that a
      `149.0` floor would remove its Firefox half. Left: `README.md`'s Safari paragraph (phase 1b) and the
      surrogate's nits 3, 5 and 10.
    - The DA review read `da-review-s35.md`'s four MATERIAL findings as resolved at this head, which is the
      confirmation #143 never got.
    - **Confirm round:** two MATERIAL folds, so one fresh `copilot-surrogate` on `5ef4eac..88de44c`, committed
      verbatim as `surrogate-s37-confirm.md` after the handoff commit: both hold; 4 new LOW and 6 nits, unfolded at
      the hard line (247k), listed in loading step 1.
- **Merged:** nothing by Claude; #143 and #145 by Alex before the session. **Uploaded:** no.

**Handoff facts:**

- **Trigger:** 2, the soft line, crossed inside the unit in hand (145k before the fold, 183k after it); the two
  review folds took it to 231k, 19k short of trigger 3.
- **Readings (5-hour / weekly / Fable weekly / context):**

    | Moment                                        | 5-hour | Weekly | Fable weekly | Context |
    | --------------------------------------------- | ------ | ------ | ------------ | ------- |
    | Start (after this doc's two first reads)      | 8%     | 17%    | 8%           | 110k    |
    | Archive committed, `surrogate-s36.md` read    | 10%    | 17%    | 8%           | 145k    |
    | Fold committed                                | 12%    | 17%    | 8%           | 183k    |
    | Both reviews folded, confirm round dispatched | 34%    | 20%    | 13%          | 231k    |

- **Plan usage:** the 5-hour window resets at 04:00Z on 8 December; the weekly windows at 15:00Z on 11 December.
- **Warning signs:** one. A byte figure went into a commit message unmeasured (above). Step 1's `get_usage` again
  came after `docs/SESSION-HANDOFF.md` and the loading block. Each reviewer had its own worktree outside the repo.
- **Clarifying question:** none asked.
- **A parked item's re-entry, again:** `docs/SESSION-HANDOFF.md`'s lines. The start was 110k, 26k of it MCP tool
  definitions, so trigger 1's 130k and trigger 2's 150k left room for the archive and one fold. Not changed here.

**Major novel patterns Session 37:**

1. **After a Dependabot merge, read the lockfile diff for `@playwright/test` before trusting a red e2e run.** All 22
   tests fail with "Executable doesn't exist" until `npx playwright install chromium` runs; CI installs its own, so
   the PR was green.
2. **A fold across many passages goes in one script of exact-match replacements, each asserted to occur once.** 31
   replacements in five files applied in one call, and a stale target fails loudly instead of editing the wrong line.
3. **Rewriting a sentence in a rule document strands every quote of it.** `docs/ARCHITECTURE.md`'s Firefox sentence
   was quoted twice in research 03; grep for the old words after the edit, not before.

## Session 36 — 7 December 2026 (CC-007: the DA review's F5 and F6 re-runs on Firefox 159; Session 32 archived)

**Two of Session 35's Firefox readings were wrong in ways that matter to the port, and one re-run script each showed
it: after a host-permission revoke the first click shows the error popup and the second opens the checker (F5), and
under the gesture rule `openPopup` after the awaited `setPopup` is refused (F6).** Merged by Claude: Dependabot #138
and #142, under the delegation. This session's PR is
[#143](https://github.com/Pushedskydiver/CC-Checker-Web-Extension/pull/143), not merged; [#144](https://github.com/Pushedskydiver/CC-Checker-Web-Extension/pull/144) (the stylelint ignore) merged (Alex, `604c4cd`).

**Setup:** #136 had merged (`522ccb7`, a merge commit, with the DA report and the surrogate confirm round's fold already
in it), so the loading block's "one more report may be waiting, untracked" was overtaken: the tree was clean and
`surrogate-s35-confirm.md` was committed and folded (`e8b8b2f`). `gh pr list` showed three Dependabot PRs: #138
(chroma-js 3.3.0) and #142 (cross-spawn 7.1.2) green, #141 (the dev-dependencies group, 13 updates) red at
`npm ci` with `ERESOLVE` (stylelint 18.1.0 against `stylelint-use-logical` 2.1.3's peer range `>= 11 < 18`).
`gh pr merge <n> --merge --admin --delete-branch` merged #138 as `95941a0` and #142 as `a421a33`, each first time,
with no classifier refusal (decision (j)). Remote branches: the two standing ones besides `main`, plus #141's. One worktree, the
main checkout. Firefox 159.0. The band was 4 entries and 29,042 bytes. After `npm install` the pre-push suite was
green on `a421a33` (`Tests  60 passed (60)`, `22 passed (10.9s)`). `get_session self`: Fable 5.2 at `high`,
permission mode auto; `get_usage` reports a 400k window.

**Done:**

- **Session 32 archived** as `a57b8a9`, the branch's first commit, pushed at once: row 32 in
  `docs/history/SESSIONS.md`, the band to 3 entries and 22,439 bytes. The one cite of its content (Session 33's
  review bullet) points at `git show a421a33:PROGRESS.md`.
- **The DA review's re-runs, as `49f1588`.** `da-review-s35.md`'s four MATERIAL findings, each with the falsifier
  it named, on Firefox 159.0 from a scratchpad copy of `ff-harness/`: `s36.mjs`, `s36b.mjs`, `s36c.mjs`, run twice,
  the second pass recorded whole in `docs/research/03-sources/s36-output.txt`.
    - **F5 (MATERIAL 1), confirmed as the review predicted.** With `<all_urls>` revoked, a ping before any click
      rejects; the first click's ping rejects, `error.html` opens and `captureVisibleTab` resolves; a ping after
      that click, with no further click, resolves; the second click opens the checker. Only the listener's arrival
      was observed, not Firefox's `activateScripts`.
    - **F6 (MATERIAL 2), the reading reversed.** The pref `extensions.openPopupWithoutUserGesture.enabled` was set
      `false` from the chrome context rather than in `user.js`, and a no-gesture control (rejected, "openPopup
      requires a user gesture") showed it live. `openPopup` after an awaited `setPopup` in `onClicked`: rejected,
      no panel. `setPopup` un-awaited then `openPopup` before any `await`: resolved, panel open. The product's
      path on `about:blank`: no panel, and its `catch` hides why. This is 159 with the pref off, not a 140-to-148
      binary.
    - **The console error (MATERIAL 3) was the harness's.** `nsIScriptError` carried no source, line or stack for
      it, so it was attributed by elimination: a caught, rejected `tabs.sendMessage` alone logs one such line; the
      same click with the probe's listener silenced logs none; the background's `unhandledrejection` listener,
      proved by a control, recorded nothing. Two clicks on `about:blank` each fired `onClicked`, so the popup does
      not stay bound.
    - **F8 (MATERIAL 4):** the row's last sentence reworded; the wrap stays required.
    - Rewritten in place with dated notes: `experiments.md` rows F5, F6 and F8, research 03's two mechanism cells,
      §The one design change's sentence, a second note above the experiments table, and decision (k). Session 35's
      entry and "Updated" paragraph carry strikes.
- **Not done:** the DA review's LOW 1 (F4's iframe half), LOW 2 (the permission and sender reads quoted where rows
  depend on them; no pick has crossed the relay on Firefox), LOW 4 with the surrogate's LOW 4 (research 03's other
  open rows) and its five nits; S6's local half; the Safari steps.
- **Alex's two answers, after the interim message** ("add the stylelint ignore to dependabot.yml and lets go with
  your recommendations on 2 and 3"):
    - **[#144](https://github.com/Pushedskydiver/CC-Checker-Web-Extension/pull/144)**, `ci/CC-004-dependabot-stylelint-ignore`, `f92b3d2` and `2b8e30d`: major `stylelint` and
      `stylelint-use-logical` bumps ignored, with the re-entry condition in the config comment and `docs/GIT.md`.
      The plugin's own major is ignored too: its 3.0.0 (29 November) declares `> 18`, which semver reads as
      `>=19.0.0`, so no release accepts stylelint 18 (latest 18.2.0). Suite green on `2b8e30d`. Not reviewed:
      `copilot-surrogate` is owed for the `docs/GIT.md` paragraph (two reviewers were already running). The key is
      the coordinator's pick, not Alex's.
    - **The decisions, recorded in research 03 §Decisions for Alex:** (a), (b), (c), (f), (h) and (i) settled as
      recommended, the old text struck. (d) settled in form only: the ID string is still Alex's. (e) settled only
      for when the 99 USD is spent: the channel and iOS scope had no recommendation. (j) settled for Firefox. (k)
      had no written recommendation when Alex answered, and the interim message listed its options without one;
      the one recorded (`openPopup` before the first `await` on a restricted URL, README note for what stays
      invisible, no badge) is the coordinator's, written after his answer and said so in the file.
- **Review:** the branch diff is over 200 lines (11 files, +225/−104 at `49f1588`), so `da-review` (the confirm
  round on its own MATERIAL folds, a fresh context) and `copilot-surrogate`, both Fable at `high`, each in its own
  detached worktree outside the repo (`../cc-da`, `../cc-surrogate`), were dispatched at the handoff with reports
  going to `docs/research/03-sources/da-review-s36.md` and `docs/research/03-sources/surrogate-s36.md` in the main
  checkout. Their state at the end of the session is in loading step 1.
- **Merged:** #138 (`95941a0`) and #142 (`a421a33`), delegated; #144 (`604c4cd`), Alex, after which `@dependabot recreate` was posted on #141. **Uploaded:** no.

**Handoff facts:**

- **Trigger:** 2, the soft line, crossed inside the unit in hand. The re-runs began at 134k and were read at 183k.
- **Readings (5-hour / weekly / Fable weekly / context):**

    | Moment                                          | 5-hour | Weekly | Fable weekly | Context |
    | ----------------------------------------------- | ------ | ------ | ------------ | ------- |
    | Start (after this doc's two first reads)        | 6%     | 9%     | 0%           | 109k    |
    | Dependabot merged, suite green, archive pushed  | 9%     | 9%     | 1%           | 134k    |
    | Re-runs done, three scripts                     | 13%    | 10%    | 2%           | 183k    |
    | Rows rewritten and committed, before this entry | 16%    | 10%    | 2%           | 202k    |
    | Both reviewers running, #144 opened             | 32%    | 12%    | 5%           | 235k    |

- **Plan usage:** the 5-hour window resets at 23:00Z on 7 December; the weekly windows at 15:00Z on 11 December.
- **Warning signs:** none new. Step 1's `get_usage` again came after `docs/SESSION-HANDOFF.md` and the loading
  block were read. Each reviewer had its own worktree outside the repo.
- **Clarifying question:** none asked. #141 was put to Alex in the interim message and answered.
- **A parked item's re-entry, named as step 6 asks:** reviewing `docs/SESSION-HANDOFF.md`'s lines. The session
  started at 109k (MCP tools alone are 26k in this app), so trigger 1's 130k was passed by the loading checks and
  the archive, before any unit; and §1 says "the window is 1M" where `get_usage` reports 400k. Not changed here.

**Major novel patterns Session 36:**

1. **A negative read at one instant is not a negative.** F5's "no content script" was true when the click sent
   its message and false a second later; F6's "the gesture survived" was read on a browser with no gesture rule.
   Each needed one more look (a later ping) or one control (the rule switched on, and a call that must fail).
   The review named both falsifiers; running them cost ~~one script and about 6k of context~~ three scripts, each run twice, inside the readings table's 134k to 183k (corrected 8 December 2026: Session 36's surrogate, nit 9).
2. **On Firefox, the console's `uncaught exception: Object { message }` can be a rejection the extension caught.**
   A rejected `tabs.sendMessage` logs it with no source, line or stack. Attribute by elimination (silence one
   caller at a time, with a control that proves the detector works), not from the console's fields.
3. **A pref flipped at runtime, with a control, replaces a relaunch.** `Services.prefs.setBoolPref` from the chrome
   context plus one call that must be refused showed the pref live, and let both settings run in one launch.
4. **Save the run's output to a file the first time.** The first pass was read in the session and piped through
   `cut`; the rows needed evidence a reviewer could open, so every script ran again into `s36-output.txt`.
