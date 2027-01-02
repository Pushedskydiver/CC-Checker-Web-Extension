# Docs trim: handoff for session 18, 2 January 2027

For the next session of this trim. It is a side session's file, so `PROGRESS.md` is not touched. It replaces session 17's
handoff.

**Groups 1 to 5 are trimmed, and every live doc is covered. The last part of group 5 is in the pull request that holds this
file. Group 6, the research records, is all that is left.**

## Decided

- **Alex:** the key is `CC-008`. A count has one home. A rule with no exceptions gets a check wherever one can catch it.
  Judgement rules are allowed for code style only. History goes from every doc.
- **Alex, 28 December 2026:** the trim may edit `docs/ARCHITECTURE.md` and `docs/TESTING.md`, although
  `chore/CC-004-copy-to-clipboard-4` changes them too. Keep that branch.
- **Alex, 1 January 2027:** the README's Safari paragraph is corrected with the Safari work, phase 2 of
  `docs/research/03-safari-firefox-ports.md`. Leave it alone until then. The always-loaded files stand at 160 prose lines,
  past the budget of about 150, with his yes.
- **Claude, open to Alex:** research 02's parked items A, C, D, G, H and I have left the backlog as done or overtaken, and
  only E is left. The reason for each is in [the list](04-docs-trim-14-backlog.md).
- **Claude, open to Alex:** the lists and these handoffs are `docs/research/04-docs-trim-*`.

## State

- What was cut, and where each thing is held now: [the list](04-docs-trim-14-backlog.md).
- The pre-push suite passed on this branch on 2 January 2027: 60 unit tests and 28 e2e tests. Only Markdown has changed.
- The one review found one MATERIAL fault and five LOW. All six are fixed. Claude checked the fixes, not a fresh context.
- A shortened rule can lose a condition. Compare each one with its old text.
- Not checked: the trimmed agent of group 2 has still not been run. Its first run will be on the next doc-heavy pull
  request that uses it.

## In flight

- **This pull request,** on `docs/CC-008-trim-backlog`, in the worktree `.claude/worktrees/affectionate-elgamal-5fe2d8`
  inside the checkout. Alex merges it. If it is still open when the next session starts, that session branches from its
  head.

## Next

1. **Group 6:** `docs/research/`. Each deletion goes to Alex as a list first, after the three checks under "Spent records"
   in the brief.
    - **01 and 02 look spent,** with 02's sources. One thing still rests on 01: the design of the parked amend hook (`CC-005`
      PR G). That, and what else points to them, is in the list, "Found, for group 6".
    - **03 is live,** since the ports are not built. It holds struck text, which can go. Its review reports may be spent.
    - **The lists and handoffs of this trim** are spent once it is done, but for what a later periodic review needs from them
      (the brief, "The way back"). The backlog's decision (v) needs the proposed checks in three of them.
2. **The report to Alex** that the brief asks for, with the bytes before and after.

Group 6 gets the doc-rule pass, a list file of its own and one review that reads the removed lines, then its pull request.

## For the lead

- `docs/SESSION-HANDOFF.local.md` §The context guard's two marks still says that it overrides a sentence of the core, and the
  core no longer has it. §The entry still says that struck text is kept.

## For Alex

All optional:

- **May someone outside the project leave the `CC` number out of a title?** If so, the README and `docs/GIT.local.md` need
  the form without one. The format in `AGENTS.md` has one in every title.
- Whether to cut `AGENTS.md` back under its budget, now that the hub's rules file says some of the same things. It needs a
  session of its own, and the switch to the hand-off skill, which is the lead's, will change some of the same lines.
- Whether to add an e2e test that the picker's listeners are gone after a pick. With `content.js`'s removal of the scroll
  listener taken out, the whole e2e suite passed, and each later scroll would ask for a screenshot of the page.
- Which of the eighteen proposed checks to build: decision (v) in `docs/BACKLOG.md`.
- Four small things about the product, read and not changed, are at the end of
  [the conventions' list](04-docs-trim-9-conventions.md). One more, a font that may not need to be web-accessible, is at the
  end of [the architecture doc's list](04-docs-trim-7-architecture.md).
- One moderate Dependabot alert on `main`, for `minimatch` below 11.0.25, a development dependency. The open
  [Dependabot pull request 167](https://github.com/Pushedskydiver/CC-Checker-Web-Extension/pull/167) moves it to 11.0.31.

## To start

- This file, and the brief: in the AIOS repository (`/Users/alexclapperton/Desktop/alex/agentic-os`),
  `git show origin/main:spikes/lead-audit/build-3-brief.md`, and `docs/WRITING-DOCS.md` with its local file. Before
  calling the change done, `da-review:review-change`.
- Opus 5.6 at `high`. Read long docs by section, and squeeze a table's padding first (`tr -s ' '`). Research 03 is 71,796
  bytes: read it by heading.

**Data:** about 225,000 tokens of context when this was written, before the review. The context guard's first line came at 213,957,
and the unit was finished.
