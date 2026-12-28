# Docs trim: handoff from session 1, 28 December 2026

For the next session of this trim. It is a side session's file, so `PROGRESS.md` is not touched.

**Group 1, the files every session loads, is trimmed, committed and pushed. It has had no independent review, and its pull
request is not open. Groups 2 to 6 are not started.**

## Decided

- **Alex:** the key is `CC-008`. A count has one home. A rule with no exceptions gets a check wherever one can catch it.
  Judgement rules are allowed for code style only. History goes from every doc.
- **Claude, open to Alex:** the lists and these handoffs are `docs/research/04-docs-trim-*`.

## State

- What changed, what was kept and the seven proposed checks: [the list](04-docs-trim-1-loaded-files.md).
- Not checked: whether smaller docs lower a session's context. The hub's periodic review measures that.

## In flight

- **The review and the pull request for group 1.** The branch is `docs/CC-008-trim-loaded-files`, cut from `e599335`, and
  its worktree is `CC-Checker-docs-trim`, beside the checkout. Remove both once the pull request has merged.

## Next

1. **Finish group 1,** in the worktree above. Dispatch `da-review:da-reviewer` once, by the `da-review:review-change`
   skill, on the range `e599335..HEAD`, and ask it to read the removed lines of the diff and not only the list: each
   removed rule has a row, each shortened rule kept its conditions, and each moved one is pointed to from where it is
   needed. Give it Alex's decisions above. Settle its findings, then open the pull request with its `Reviewed:` line. No
   other group starts in that session unless its context is still short.
2. **Group 2:** `.claude/agents/copilot-surrogate.md`, 18,218 bytes, its description first. Two of its lines cite
   decisions (l) and (u), now settled in `docs/BACKLOG.md`. nas-stacks has one of 10,565 to compare.
3. **Group 3, one session each:** `docs/DA-REVIEW.local.md` (43,740), then `docs/GIT.local.md` (33,930). Each ends under
   8,000 bytes, or `docs/WRITING-DOCS.local.md` says why not. `docs/SESSION-HANDOFF.local.md` is under already; its
   prompt, start checks, entry and guard sections are the lead's.
4. **Groups 4 and 5:** the other docs, largest first. `docs/BACKLOG.md` decisions (l), (u), (v), (i) and (m) say what is
   already known to be wrong in them.
5. **Group 6:** `docs/research/`. 01 and 02 look spent, with their sources. 03 is live, since the ports are not built.
   Each deletion goes to Alex as a list first.

## For Alex

- Optional: which of the seven proposed checks to build.
- Optional: `chore/CC-004-copy-to-clipboard-4`, unmerged since 13 September 2026, changes `docs/ARCHITECTURE.md` and
  `docs/TESTING.md`. The package it upgrades is gone from the repo. `docs/GIT.local.md` says not to delete the branch. May
  the trim edit those two docs?

## To start

- The brief: in the AIOS repository, `git show origin/main:spikes/lead-audit/build-3-brief.md`. Then this file, the
  list, and `docs/WRITING-DOCS.md` with its local file. Opus 5.6 at `high`.

## Data

- The context guard spoke twice: its first line at 213,221 tokens, its second at 243,808. The second ended the session
  before the review.
