# Docs trim: handoff from session 3, 28 December 2026

For the next session of this trim. It is a side session's file, so `PROGRESS.md` is not touched. It replaces the second
session's handoff.

**Group 1 is merged. Group 2, the agent file, is trimmed and pushed, and has had no review. Its pull request is not open.
Groups 3 to 6 are not started.**

## Decided

- **Alex:** the key is `CC-008`. A count has one home. A rule with no exceptions gets a check wherever one can catch it.
  Judgement rules are allowed for code style only. History goes from every doc.
- **Claude, open to Alex:** the lists and these handoffs are `docs/research/04-docs-trim-*`.

## State

- What changed in group 2, and what catches each cut rule now: [the list](04-docs-trim-2-agent-files.md).
- Not checked: the trimmed agent has not been run, and no fresh context has read the removed lines.
- The context guard spoke, in a session started in the primary checkout: its first line at 234,949 tokens and its second
  at 241,904. The `claude-api` skill and its audit guide came just before, and are long.

## In flight

- **Group 2,** on `docs/CC-008-trim-copilot-surrogate`, in the worktree `CC-Checker-docs-trim`, beside the checkout.
  Remove both once its pull request has merged.

## Next

1. **Finish group 2:** `da-review:review-change` on the branch. The review reads the removed lines
   (`git diff origin/main...HEAD`) against the list, and takes the row in `docs/REVIEW-ESCAPES.md` and each pattern in
   `docs/REVIEW-PATTERNS.md`, and says what still catches it. Fix, then open the pull request.
2. **Group 3, one session each:** `docs/DA-REVIEW.local.md` (43,740), then `docs/GIT.local.md` (34,022). Each ends under
   8,000 bytes, or `docs/WRITING-DOCS.local.md` says why not. The agent file now relies on four sections by name:
   §Claim-extraction pass, §Cross-context consistency and §Verification-claim audit in the first, and
   `docs/SELF-REVIEW.md` §Before you write the word verified. Keep them, or change the agent with them.
   `docs/SESSION-HANDOFF.local.md` is under already; its prompt, start checks, entry and guard sections are the lead's.
3. **Groups 4 and 5:** the other docs, largest first. `docs/BACKLOG.md` decisions (l), (u), (v), (i) and (m), and
   [group 1's list](04-docs-trim-1-loaded-files.md), "Found, for a later group", say what is already known to be wrong in
   them.
4. **Group 6:** `docs/research/`. 01 and 02 look spent, with their sources. 03 is live, since the ports are not built.
   Each deletion goes to Alex as a list first.

Each group: the three passes in the brief, a list file of its own, one review that reads the removed lines, then its
pull request. The prompt audit is for groups 1 and 2 only, so the later groups do not load it.

## For Alex

- Optional: which of the eight proposed checks in group 1's list to build.
- Optional: `chore/CC-004-copy-to-clipboard-4`, unmerged since 13 September 2026, changes `docs/ARCHITECTURE.md` and
  `docs/TESTING.md`. The package it upgrades is gone from the repo. `docs/GIT.local.md` says not to delete the branch. May
  the trim edit those two docs?

## To start

- The brief: in the AIOS repository (`agentic-os`, beside this repo's parent folder),
  `git show origin/main:spikes/lead-audit/build-3-brief.md`. Then this file, group 2's list, and `docs/WRITING-DOCS.md`
  with its local file. Opus 5.6 at `high`.
