# Progress

Living state document: current state and what is next. Newest session first. Protocol: `docs/SESSION-HANDOFF.md`.
It holds the three newest entries. Older ones are in git history (`docs/SESSION-HANDOFF.local.md` §The backlog and the
archive).

## Session 39 — 22 December 2026 (CC-006: the hub's eighth review, landed here)

**The hub's docs here are up to date with its eighth periodic review, and the session archive is deleted. The next work
is unchanged: whether a message crosses the relay on Firefox.**

Written by an AIOS session, on `docs/CC-006-hub-sync`. No code changed.

### Decided

- **Alex, for every repo the hub serves (22 December 2026):** the archives of old entries are deleted, since git holds
  every line; an entry leaves `PROGRESS.md` only once it is on `main`; the hub's periodic review writes the escape rows,
  not the author of a fix.
- **Claude, open to Alex:** this repo's own rule that the oldest entry leaves in a session's first commit is dropped. It
  served the archive, and the core's rule (it leaves when the fourth is written) now holds here too.

### State

- Synced: SESSION-HANDOFF version 13 and DA-REVIEW version 2. `docs/REVIEW-ESCAPES.md` has its first row, on #129.
- The archive, `docs/history/SESSIONS.md`, is whole at `3146553`. Research notes that link to it keep their links.
- **Session 38's two open items:** a new session here saw git-guard deny `gh pr merge 999999 --repo nonexistent/none`,
  so that one is done. The delegated merge of Dependabot #148 did not run to its end: Claude Code's own permission check
  refused it, not git-guard, and Alex merged it himself (`b7f0c4c`). What is left is Next 4.
- Merged: #148 and #149. Uploaded to the Web Store: nothing.

### In flight

- Nothing.

### Next

1. **The relay on Firefox:** has a message crossed `background.js`'s relay? The run is item 1 of
   [docs/BACKLOG.md](docs/BACKLOG.md)'s ports section, and its result rewrites row F2 of
   `docs/research/03-sources/experiments.md`. Session 37's leftover review findings (item 3 there) go in the same PR.
   It is the first ordinary change through the hub, so its entry says what the hub got in the way of.
2. **Research 03 §Proposal,** rewritten for F5, F6 and decision (k), then grilled with `da-review:grill-design` before
   phase 1a's first PR.
3. **S6's local half, then the Safari steps for Alex.** Both are in the backlog.
4. **On the next green Dependabot PR:** a delegated merge run by Claude to its end, on Alex's word typed in that session
   (`docs/GIT.local.md` §Who merges). It is what is left of the hub's last check.

### For Alex

- Optional: the open questions in [docs/BACKLOG.md](docs/BACKLOG.md).

### To start

- The live checks in [docs/SESSION-HANDOFF.local.md](docs/SESSION-HANDOFF.local.md). Opus 5.6 at `high` for Next 1;
  Next 2 is design judgement, so Fable at `high`.

### Data

- Not a CC-Checker session, so no context or usage figure is recorded.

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
