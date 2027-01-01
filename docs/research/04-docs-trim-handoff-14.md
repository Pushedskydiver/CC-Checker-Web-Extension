# Docs trim: handoff for session 14, 1 January 2027

For the next session of this trim. It is a side session's file, so `PROGRESS.md` is not touched. It replaces session 13's
handoff.

**Groups 1 to 3 are merged, and so are five docs of group 4: testing, glossary, architecture, development and
conventions. The sixth, `docs/SELF-REVIEW.md`, is trimmed, in the pull request that holds this file. Next is
`docs/REVIEW-PATTERNS.md`.**

## Decided

- **Alex:** the key is `CC-008`. A count has one home. A rule with no exceptions gets a check wherever one can catch it.
  Judgement rules are allowed for code style only. History goes from every doc.
- **Alex, 28 December 2026:** the trim may edit `docs/ARCHITECTURE.md` and `docs/TESTING.md`, although
  `chore/CC-004-copy-to-clipboard-4` changes them too. Keep that branch.
- **Alex, 28 December 2026:** a merge commit is the default button. Every live doc says so.
- **Claude, open to Alex:** the lists and these handoffs are `docs/research/04-docs-trim-*`. The one home of the two test
  counts is the table at the top of `docs/TESTING.md`. The glossary holds only words with a meaning a reader could not
  guess. A rule in `docs/CONVENTIONS.md` gives its reason, and no longer an incident with its date.
- **Claude, open to Alex:** `docs/SELF-REVIEW.md` holds the lines to check by eye. Six rules that `AGENTS.md` or the review
  frame also has are kept there as such, and its opening names them. Two rules were
  dropped outright: a missing breakpoint import, which the build now refuses, and `RefObject` as the type of a ref.

## State

- What was cut from the self-review doc, and where each thing is held now: [the list](04-docs-trim-10-self-review.md).
- Every `docs/*.local.md` is under 8,000 bytes.
- Faults were planted on 1 January 2027 to see what catches them. A `100%%` keyframe and a class that does not exist get
  past the linters and the build. A breakpoint that is not imported stops the build.
- A shortened rule can lose a condition. Compare each one with its old text.
- To save time, run the pre-push suite's independent parts side by side: the four lint scripts, the unit tests, and the
  build followed by the e2e suite.
- Not checked: the trimmed agent of group 2 has still not been run. Its first run will be on the next doc-heavy pull
  request that uses it.

## In flight

- **This pull request,** on `docs/CC-008-trim-self-review`, in the worktree
  `.claude/worktrees/affectionate-elgamal-5fe2d8` inside the checkout. Alex merges it. If it is still open when the next
  session starts, that session branches from its head.

## Next

1. **Groups 4 and 5:** the other docs, largest first, one to a session: `docs/REVIEW-PATTERNS.md`, then
   `docs/RATIONALIZATIONS.md` and `README.md`. `docs/BACKLOG.md` decisions (l), (v) and (m), and each earlier list under
   "Found, for a later group", say what is already known to be wrong in them: lists [4](04-docs-trim-4-git-settings.md),
   [5](04-docs-trim-5-testing.md), [6](04-docs-trim-6-glossary.md), [7](04-docs-trim-7-architecture.md),
   [8](04-docs-trim-8-development.md), [9](04-docs-trim-9-conventions.md) and [10](04-docs-trim-10-self-review.md).
    - The reviewer relies on `docs/REVIEW-PATTERNS.md` for what the review frame cut, so check
      [its list](04-docs-trim-3-review-frame.md) before you cut from it.
    - The development doc relies on patterns 1 to 4, 9 and 10 and "The meta-pattern", for each incident.
    - The architecture doc relies on patterns 1 to 6, for each incident. The "Held now" column of
      [its list](04-docs-trim-7-architecture.md) says for what.
    - The conventions rely on patterns 1 to 3 and 5. The same column of [their list](04-docs-trim-9-conventions.md) says
      for what.
    - The self-review doc relies on patterns 1 to 8 and 11 and §Hygiene fixed alongside, for each incident it used to
      tell. Pattern 2 quotes one of its lines, "Mobile-first order in the built CSS, not the config", which is still there.
2. **Group 6:** `docs/research/`. 01 and 02 look spent, with their sources. 03 is live, since the ports are not built.
   Each deletion goes to Alex as a list first.

Each group: the doc-rule and hard-rule passes in the brief, a list file of its own, one review that reads the removed
lines, then its pull request. The prompt audit was for groups 1 and 2 only, so do not load it.

## For Alex

All optional:

- Which of the eighteen proposed checks to build: eight in [group 1's list](04-docs-trim-1-loaded-files.md), eight in
  [the conventions' list](04-docs-trim-9-conventions.md) and two in [this one's](04-docs-trim-10-self-review.md).
- Four small things about the product, read and not changed, are at the end of
  [the conventions' list](04-docs-trim-9-conventions.md). One more, a font that may not need to be web-accessible, is at the
  end of [the architecture doc's list](04-docs-trim-7-architecture.md).
- One moderate [Dependabot alert](https://github.com/Pushedskydiver/CC-Checker-Web-Extension/security/dependabot/179) on
  `main`, which nobody has looked into.

## To start

- This file, and the brief: in the AIOS repository (`agentic-os`, beside this repo's parent folder),
  `git show origin/main:spikes/lead-audit/build-3-brief.md`, and `docs/WRITING-DOCS.md` with its local file. Before
  calling the change done, `da-review:review-change`.
- Opus 5.6 at `high`. Read long docs by section, and squeeze a table's padding first (`tr -s ' '`). Session 13 was at
  187,000 tokens before it wrote a line, and past the first mark before its review, by reading whole the docs that lean on its own. Search those for the citing lines
  instead.
