# Docs trim: handoff from session 2, 28 December 2026

For the next session of this trim. It is a side session's file, so `PROGRESS.md` is not touched. It replaces the first
session's handoff.

**Group 1, the files every session loads, is trimmed and reviewed, and its fixes are in. Groups 2 to 6 are not
started.**

## Decided

- **Alex:** the key is `CC-008`. A count has one home. A rule with no exceptions gets a check wherever one can catch it.
  Judgement rules are allowed for code style only. History goes from every doc.
- **Claude, open to Alex:** the lists and these handoffs are `docs/research/04-docs-trim-*`.

## State

- What changed, what was kept, the eight proposed checks and what was found for later groups:
  [the list](04-docs-trim-1-loaded-files.md).
- The review, `da-review:da-reviewer` on `e599335..be9c55a`: 0 blocking, 5 material, 6 low. All 11 are fixed. The
  fixes were checked by the session that made them, not by a fresh context.
- Not checked: whether smaller docs lower a session's context. The hub's periodic review measures that.

## In flight

- **Group 1's pull request,** from `docs/CC-008-trim-loaded-files`: `gh pr list --head docs/CC-008-trim-loaded-files
--state all`. The worktree is `CC-Checker-docs-trim`, beside the checkout. Remove both once it has merged.

## Next

1. **Group 2,** from a fresh branch and worktree off `main` once group 1 has merged: `.claude/agents/copilot-surrogate.md`,
   18,218 bytes, its description first. Two of its lines cite decisions (l) and (u), now settled in `docs/BACKLOG.md`,
   and its strikethrough pass goes with (u). nas-stacks has one of 10,565 to compare.
2. **Group 3, one session each:** `docs/DA-REVIEW.local.md` (43,740), then `docs/GIT.local.md` (34,022). Each ends under
   8,000 bytes, or `docs/WRITING-DOCS.local.md` says why not. `docs/SESSION-HANDOFF.local.md` is under already; its
   prompt, start checks, entry and guard sections are the lead's.
3. **Groups 4 and 5:** the other docs, largest first. `docs/BACKLOG.md` decisions (l), (u), (v), (i) and (m), and the
   list's "Found, for a later group", say what is already known to be wrong in them.
4. **Group 6:** `docs/research/`. 01 and 02 look spent, with their sources. 03 is live, since the ports are not built.
   Each deletion goes to Alex as a list first.

Each group: the three passes in the brief, a list file of its own, one review that reads the removed lines, then its
pull request.

## For Alex

- Optional: which of the eight proposed checks to build.
- Optional: `chore/CC-004-copy-to-clipboard-4`, unmerged since 13 September 2026, changes `docs/ARCHITECTURE.md` and
  `docs/TESTING.md`. The package it upgrades is gone from the repo. `docs/GIT.local.md` says not to delete the branch. May
  the trim edit those two docs?

## To start

- The brief: in the AIOS repository, `git show origin/main:spikes/lead-audit/build-3-brief.md`. Then this file, the
  list, and `docs/WRITING-DOCS.md` with its local file. Opus 5.6 at `high`.
