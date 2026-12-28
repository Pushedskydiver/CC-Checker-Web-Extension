# Docs trim: handoff from session 7, 28 December 2026

For the next session of this trim. It is a side session's file, so `PROGRESS.md` is not touched. It replaces the sixth
session's handoff.

**Groups 1 and 2, and the review frame of group 3, are merged. The last part of group 3, `docs/GIT.local.md`, is trimmed,
and its pull request waits for Alex to merge it. Groups 4 to 6 are not started.**

## Decided

- **Alex:** the key is `CC-008`. A count has one home. A rule with no exceptions gets a check wherever one can catch it.
  Judgement rules are allowed for code style only. History goes from every doc.
- **Alex, 28 December 2026:** the trim may edit `docs/ARCHITECTURE.md` and `docs/TESTING.md`, although
  `chore/CC-004-copy-to-clipboard-4` changes them too. Keep that branch.
- **Alex, 28 December 2026:** a merge commit is the default button, not a rebase. Every live doc says so.
- **Claude, open to Alex:** the lists and these handoffs are `docs/research/04-docs-trim-*`.

## State

- What changed in the git settings, and what catches each cut rule now: [the list](04-docs-trim-4-git-settings.md).
- Every `docs/*.local.md` is under 8,000 bytes.
- Not checked: the trimmed agent of group 2 has still not been run. Its first run will be on the next doc-heavy pull
  request that uses it.

## In flight

- **The git settings,** on `docs/CC-008-trim-git-settings`, in the worktree `CC-Checker-docs-trim`, beside the checkout.
  Remove both once its pull request has merged.

## Next

1. **Groups 4 and 5:** the other docs, largest first, one group to a session. `docs/BACKLOG.md` decisions (l), (u), (v),
   (i) and (m), [group 1's list](04-docs-trim-1-loaded-files.md) and
   [the git settings' list](04-docs-trim-4-git-settings.md), each under "Found, for a later group", say what is already
   known to be wrong in them.
    - The reviewer relies on `docs/SELF-REVIEW.md`, `docs/REVIEW-PATTERNS.md`, `docs/CONVENTIONS.md` and
      `docs/ARCHITECTURE.md` for what the review frame cut, so check
      [its list](04-docs-trim-3-review-frame.md) before you cut from any of them.
    - `docs/GIT.local.md` now relies on `docs/DEVELOPMENT.md` §Merged is not published for the release steps, and on its
      §What must be true before asking Alex to merge for reading the CI run.
2. **Group 6:** `docs/research/`. 01 and 02 look spent, with their sources. 03 is live, since the ports are not built.
   Each deletion goes to Alex as a list first.

Each group: the three passes in the brief, a list file of its own, one review that reads the removed lines, then its
pull request. The prompt audit is for groups 1 and 2 only, so the later groups do not load it.

## For Alex

- Optional: which of the eight proposed checks in group 1's list to build.

## To start

- This file, and the brief: in the AIOS repository (`agentic-os`, beside this repo's parent folder),
  `git show origin/main:spikes/lead-audit/build-3-brief.md`, and `docs/WRITING-DOCS.md` with its local file. Before
  calling the change done, `da-review:review-change`.
- Opus 5.6 at `high`. Read long docs by section: reading them whole is what filled session 5.
