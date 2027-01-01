# Docs trim: handoff from session 12, 1 January 2027

For the next session of this trim. It is a side session's file, so `PROGRESS.md` is not touched. It replaces the eleventh
session's handoff.

**Groups 1 to 3 are merged, and so are four docs of group 4: testing, glossary, architecture and development.
`docs/CONVENTIONS.md` is trimmed and pushed, but not reviewed, and it has no pull request yet. The rest of groups 4 and 5,
and group 6, are not started.**

The context guard's second line came before the review could start, so this session stopped there.

## Decided

- **Alex:** the key is `CC-008`. A count has one home. A rule with no exceptions gets a check wherever one can catch it.
  Judgement rules are allowed for code style only. History goes from every doc.
- **Alex, 28 December 2026:** the trim may edit `docs/ARCHITECTURE.md` and `docs/TESTING.md`, although
  `chore/CC-004-copy-to-clipboard-4` changes them too. Keep that branch.
- **Alex, 28 December 2026:** a merge commit is the default button. Every live doc says so.
- **Claude, open to Alex:** the lists and these handoffs are `docs/research/04-docs-trim-*`. The one home of the two test
  counts is the table at the top of `docs/TESTING.md`. The glossary holds only words with a meaning a reader could not
  guess, so how each thing works is in the doc that owns it. A rule in `docs/CONVENTIONS.md` gives its reason, and no
  longer an incident with its date.

## State

- What was cut from the conventions, and where each thing is held now: [the list](04-docs-trim-9-conventions.md).
- Every `docs/*.local.md` is under 8,000 bytes.
- The pre-push suite was green on this branch's text before the handoff was finished (1 January 2027). To save time, run
  its independent parts side by side: the four lint scripts, the unit tests, and the build followed by the e2e suite.
- Not checked: the trimmed agent of group 2 has still not been run. Its first run will be on the next doc-heavy pull
  request that uses it.

## In flight

- **The conventions,** on `docs/CC-008-trim-conventions`, in the worktree `.claude/worktrees/affectionate-elgamal-5fe2d8`
  inside the checkout. Remove both once its pull request has merged.

## Next

1. **Finish the conventions.** Run `da-review:review-change` on the branch: one review, which reads the removed lines as
   the brief's "Done when" asks, and matches each to a row of the list. Settle its findings, run the pre-push suite, and
   open the pull request for Alex.
2. **Groups 4 and 5:** the other docs, largest first, one to a session: `docs/SELF-REVIEW.md`, then
   `docs/REVIEW-PATTERNS.md`, `docs/RATIONALIZATIONS.md` and `README.md`. `docs/BACKLOG.md` decisions (l), (u), (v) and
   (m), and each earlier list under "Found, for a later group", say what is already known to be wrong in them: lists
   [4](04-docs-trim-4-git-settings.md), [5](04-docs-trim-5-testing.md), [6](04-docs-trim-6-glossary.md),
   [7](04-docs-trim-7-architecture.md), [8](04-docs-trim-8-development.md) and [9](04-docs-trim-9-conventions.md).
    - The reviewer relies on `docs/SELF-REVIEW.md` and `docs/REVIEW-PATTERNS.md` for what the review frame cut, so check
      [its list](04-docs-trim-3-review-frame.md) before you cut from either.
    - The development doc relies on `docs/REVIEW-PATTERNS.md`, patterns 1 to 4, 9 and 10 and "The meta-pattern", for each
      incident, and on `docs/SELF-REVIEW.md` §Reviewers.
    - The architecture doc relies on `docs/REVIEW-PATTERNS.md`, patterns 1 to 6, for each incident, and on
      `docs/SELF-REVIEW.md` §Extension accuracy. The "Held now" column of [its list](04-docs-trim-7-architecture.md) says
      for what.
    - The conventions rely on `docs/SELF-REVIEW.md` §CSS accuracy, §React accuracy and §Extension accuracy, and on
      `docs/REVIEW-PATTERNS.md`, patterns 1 to 3 and 5. The same column of [their list](04-docs-trim-9-conventions.md)
      says for what.
    - `docs/TESTING.md` relies on `docs/SELF-REVIEW.md` §Test accuracy, for which tests may use the patched manifest.
3. **Group 6:** `docs/research/`. 01 and 02 look spent, with their sources. 03 is live, since the ports are not built.
   Each deletion goes to Alex as a list first.

Each group: the doc-rule and hard-rule passes in the brief, a list file of its own, one review that reads the removed
lines, then its pull request. The prompt audit was for groups 1 and 2 only, so do not load it.

## For Alex

- Four small things about the product, read and not changed, are at the end of
  [the conventions' list](04-docs-trim-9-conventions.md). One more, a font that may not need to be web-accessible, is at the
  end of [the architecture doc's list](04-docs-trim-7-architecture.md).
- Optional: which of the ten proposed checks to build, eight in [group 1's list](04-docs-trim-1-loaded-files.md) and two in
  the conventions' list.

## To start

- This file, and the brief: in the AIOS repository (`agentic-os`, beside this repo's parent folder),
  `git show origin/main:spikes/lead-audit/build-3-brief.md`, and `docs/WRITING-DOCS.md` with its local file. Before
  calling the change done, `da-review:review-change`.
- Opus 5.6 at `high`. Read long docs by section, and squeeze a table's padding first (`tr -s ' '`). Session 12 passed both
  marks before its review, by reading every doc that leans on the conventions whole, with the source beside them. Search
  those for the citing lines instead.
