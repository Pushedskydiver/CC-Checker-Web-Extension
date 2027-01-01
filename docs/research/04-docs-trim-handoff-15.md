# Docs trim: handoff for session 15, 1 January 2027

For the next session of this trim. It is a side session's file, so `PROGRESS.md` is not touched. It replaces session 14's
handoff.

**Groups 1 to 3 are merged, and so are six docs of group 4: testing, glossary, architecture, development, conventions and
self-review. The seventh, `docs/REVIEW-PATTERNS.md`, is trimmed, in the pull request that holds this file. Next is
`docs/RATIONALIZATIONS.md`.**

## Decided

- **Alex:** the key is `CC-008`. A count has one home. A rule with no exceptions gets a check wherever one can catch it.
  Judgement rules are allowed for code style only. History goes from every doc.
- **Alex, 28 December 2026:** the trim may edit `docs/ARCHITECTURE.md` and `docs/TESTING.md`, although
  `chore/CC-004-copy-to-clipboard-4` changes them too. Keep that branch.
- **Alex, 28 December 2026:** a merge commit is the default button. Every live doc says so.
- **Claude, open to Alex:** the lists and these handoffs are `docs/research/04-docs-trim-*`. The one home of the two test
  counts is the table at the top of `docs/TESTING.md`. The glossary holds only words with a meaning a reader could not
  guess. A rule in `docs/CONVENTIONS.md` gives its reason, and no longer an incident with its date.
- **Alex, 1 January 2027:** sync all four hub files that were behind, knowing that the longer rules file takes the
  always-loaded files past the budget of about 150 prose lines. They stand at 160.
- **Claude, open to Alex:** `docs/REVIEW-PATTERNS.md` keeps every pattern, number and heading, since other docs and the
  earlier lists cite them. Its table of single slips, §Hygiene fixed alongside, is gone.

## State

- What was cut from the review patterns, and where each thing is held now: [the list](04-docs-trim-11-review-patterns.md).
- The hub's check says that all six managed files are in sync. The sync is a commit of its own, under `CC-006`, the key
  that `.aios/manifest.json` sets for one.
- The pre-push suite passed on 1 January 2027, on the commit the review read. Only Markdown has changed since.
- The one review found five faults, none blocking, and all five are fixed. Claude checked the fixes, not a fresh context.
- A shortened rule can lose a condition. Compare each one with its old text.
- Not checked: the trimmed agent of group 2 has still not been run. Its first run will be on the next doc-heavy pull
  request that uses it.

## In flight

- **This pull request,** on `docs/CC-008-trim-review-patterns`, in the worktree
  `.claude/worktrees/affectionate-elgamal-5fe2d8` inside the checkout. Alex merges it. If it is still open when the next
  session starts, that session branches from its head.

## Next

1. **Groups 4 and 5:** the other docs, one to a session: `docs/RATIONALIZATIONS.md`, then `README.md`. `docs/BACKLOG.md`
   decisions (l) and (m), and each earlier list under "Found, for a later group", say what is already known to be
   wrong in them: lists [4](04-docs-trim-4-git-settings.md), [5](04-docs-trim-5-testing.md),
   [6](04-docs-trim-6-glossary.md), [7](04-docs-trim-7-architecture.md), [8](04-docs-trim-8-development.md),
   [9](04-docs-trim-9-conventions.md), [10](04-docs-trim-10-self-review.md) and [11](04-docs-trim-11-review-patterns.md).
    - Seven entries of `docs/RATIONALIZATIONS.md` tell a story that `docs/REVIEW-PATTERNS.md` also tells, in patterns 1, 2,
      4, 6, 7, 8, 9 and 10. Search the other docs and the lists for what they rely on it for before you cut.
2. **Group 6:** `docs/research/`. 01 and 02 look spent, with their sources. 03 is live, since the ports are not built.
   Each deletion goes to Alex as a list first.

Each group: the doc-rule and hard-rule passes in the brief, a list file of its own, one review that reads the removed
lines, then its pull request. The prompt audit was for groups 1 and 2 only, so do not load it.

## For Alex

All optional:

- Whether to cut `AGENTS.md` back under its budget, now that the hub's rules file says some of the same things. It needs a
  session of its own, and the switch to the hand-off skill, which is the lead's, will change some of the same lines.
- Whether to add an e2e test that the picker's listeners are gone after a pick. With `content.js`'s removal of the scroll
  listener taken out, all 28 tests passed, and each later scroll would ask for a screenshot of the page.
- Which of the eighteen proposed checks to build: eight in [group 1's list](04-docs-trim-1-loaded-files.md), eight in
  [the conventions' list](04-docs-trim-9-conventions.md) and two in
  [the self-review list](04-docs-trim-10-self-review.md).
- Four small things about the product, read and not changed, are at the end of
  [the conventions' list](04-docs-trim-9-conventions.md). One more, a font that may not need to be web-accessible, is at the
  end of [the architecture doc's list](04-docs-trim-7-architecture.md).
- One moderate [Dependabot alert](https://github.com/Pushedskydiver/CC-Checker-Web-Extension/security/dependabot/179) on
  `main`, which nobody has looked into.

## To start

- This file, and the brief: in the AIOS repository (`agentic-os`, beside this repo's parent folder),
  `git show origin/main:spikes/lead-audit/build-3-brief.md`, and `docs/WRITING-DOCS.md` with its local file. Before
  calling the change done, `da-review:review-change`.
- Opus 5.6 at `high`. Read long docs by section, and squeeze a table's padding first (`tr -s ' '`). Search the docs that
  lean on yours for the lines that cite it, and do not read them whole.
