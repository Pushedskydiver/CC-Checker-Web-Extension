# Progress

Living state document: current state and what is next. Newest session first. Protocol: `docs/SESSION-HANDOFF.md`.
It holds the three newest entries. Older ones are in git history (`docs/SESSION-HANDOFF.local.md` §The backlog and the
archive).

## Session 40 — 22 December 2026 (CC-007: a pick crosses the relay on Firefox)

**On Firefox 159.0 every message in `background.js`'s relay reaches the embedded page, and a pick completes through the
product's own UI, with no host access on the shape 3 build. The next work is research 03's Proposal.**

### Decided

- **Claude, open to Alex:** the run was not grilled. `da-review:grill-design` skips a change that is small, easy to undo
  and settled by running it.
- **Claude, open to Alex:** the run also covered the shape 3 build (`activeTab` and `scripting`, no host access), which
  the backlog item did not ask for, because `<all_urls>` alone could have been what let the relay capture.

### State

- **The run:** `s40.mjs` in `docs/research/03-sources/ff-harness/`, output in `docs/research/03-sources/s40-output.txt`,
  reading in row F2 of `experiments.md`. Two passes agreed. Research 03's four passages that rested on F2 are rewritten.
- **New, and different from Chrome:** the content script's direct `colorPicked` never reached the embedded page, so on
  Firefox the relay is a pick's only route.
- **Not covered:** the status quo build with its host access revoked, a private window, a signed install, a real resize
  or scroll, any version but 159.0.
- **Session 37's leftover findings** are settled; line 1 of `surrogate-s37-confirm.md` says which way each went.
- Nothing in `src/` or `public/` changed. Merged: nothing. Uploaded to the Web Store: nothing.
- **Review:** `da-review:da-reviewer` on the branch before its last commit: ready, 2 LOW, both fixed in that commit and
  checked by this session, not by a fresh context.
- **What the hub got in the way of:** nothing was blocked up to that commit. One cost: a fix after the review moves the
  head past the reviewed commit, and `docs/GIT.md` has git-guard ask before the PR opens, even for two LOWs. The PR's
  body says what the gate did.

### In flight

- This session's PR, for Alex to merge.

### Next

1. **Research 03 §Proposal,** rewritten for F5, F6 and decision (k), then grilled with `da-review:grill-design` before
   phase 1a's first PR: item 2 of [docs/BACKLOG.md](docs/BACKLOG.md)'s ports section.
2. **S6's local half, then the Safari steps for Alex:** items 3 and 4 there.
3. **On the next green Dependabot PR:** a delegated merge run by Claude to its end, on Alex's word typed in that session
   (`docs/GIT.local.md` §Who merges). It is what is left of the hub's last check.
4. **Small:** three docs still describe `PROGRESS.md` entries "up to Session 37", which has now left the file:
   `docs/SESSION-HANDOFF.local.md`, `docs/DA-REVIEW.local.md` and `.claude/agents/copilot-surrogate.md`.

### For Alex

- Optional: the open questions in [docs/BACKLOG.md](docs/BACKLOG.md).

### To start

- The live checks in [docs/SESSION-HANDOFF.local.md](docs/SESSION-HANDOFF.local.md). Next 1 is design judgement, so
  Fable at `high`.

### Lesson

- The first e2e run after `npx playwright install chromium` timed out once, in one test of 22. Three reruns passed.

### Data

- 235k tokens of context before the review. The boundary is the unit of work: its PR opens.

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
