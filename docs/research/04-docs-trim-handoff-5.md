# Docs trim: handoff from session 5, 28 December 2026

For the next session of this trim. It is a side session's file, so `PROGRESS.md` is not touched. It replaces the fourth
session's handoff.

**Groups 1 and 2 are merged. The first part of group 3, `docs/DA-REVIEW.local.md`, is trimmed and pushed. It has had no
review, and no pull request is open.** The session passed the context guard's second mark (240,000) before the review.

## Decided

- **Alex:** the key is `CC-008`. A count has one home. A rule with no exceptions gets a check wherever one can catch it.
  Judgement rules are allowed for code style only. History goes from every doc.
- **Alex, 28 December 2026:** the trim may edit `docs/ARCHITECTURE.md` and `docs/TESTING.md`, although
  `chore/CC-004-copy-to-clipboard-4` changes them too. Keep that branch.
- **Claude, open to Alex:** the lists and these handoffs are `docs/research/04-docs-trim-*`.

## State

- What changed, and what catches each cut rule now: [the list](04-docs-trim-3-review-frame.md).
- Not checked: the author's second read of the diff, the pre-push suite, and the list's rows against their sources by a
  fresh context. The trimmed agent of group 2 has still not been run.

## In flight

- **`docs/CC-008-trim-review-frame`,** in the worktree `CC-Checker-docs-trim`, beside the checkout. The worktree has no
  `node_modules`: run `npm ci` in it first.

## Next

1. **Finish this pull request:** read the diff, run the pre-push suite, then one `da-review:da-reviewer` pass over the
   whole branch. Its brief asks it to read the removed lines, to match each removed rule to a row of the list, and to say
   for each row of `docs/REVIEW-ESCAPES.md` and each pattern in `docs/REVIEW-PATTERNS.md` which line that is left would
   catch it. Settle the findings and open the pull request.
2. **Then, in a session of its own, `docs/GIT.local.md`** (about 34,000 bytes), to end under 8,000, or
   `docs/WRITING-DOCS.local.md` says why not. Before you rename or cut a section, search the repo for its name. The agent
   file cites §Releases. `docs/SESSION-HANDOFF.local.md` is under already; its prompt, start checks, entry and guard
   sections are the lead's.
3. **Groups 4 and 5:** the other docs, largest first. `docs/BACKLOG.md` decisions (l), (u), (v), (i) and (m), and
   [group 1's list](04-docs-trim-1-loaded-files.md), "Found, for a later group", say what is already known to be wrong in
   them. The reviewer now relies on `docs/SELF-REVIEW.md` and `docs/REVIEW-PATTERNS.md` for what this part cut, so check
   its list before you cut from either.
4. **Group 6:** `docs/research/`. 01 and 02 look spent, with their sources. 03 is live, since the ports are not built.
   Each deletion goes to Alex as a list first.

Each group: the three passes in the brief, a list file of its own, one review that reads the removed lines, then its
pull request. The prompt audit is for groups 1 and 2 only, so the later groups do not load it.

## For Alex

- Optional: which of the eight proposed checks in group 1's list to build.

## To start

- To finish item 1: this file, [the list](04-docs-trim-3-review-frame.md), and `da-review:review-change`.
- For a new group, also the brief: in the AIOS repository (`agentic-os`, beside this repo's parent folder),
  `git show origin/main:spikes/lead-audit/build-3-brief.md`, and `docs/WRITING-DOCS.md` with its local file.
- Opus 5.6 at `high`. Read long docs by section: this session read most of them whole, and that is what filled it.
