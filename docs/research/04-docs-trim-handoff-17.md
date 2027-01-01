# Docs trim: handoff for session 17, 1 January 2027

For the next session of this trim. It is a side session's file, so `PROGRESS.md` is not touched. It replaces session 16's
handoff.

**Groups 1 to 4 are merged. Group 5, `README.md` and the pages for contributors, is trimmed, in the pull request that holds
this file. Next are the last three live docs, and then group 6, the research records.**

## Decided

- **Alex:** the key is `CC-008`. A count has one home. A rule with no exceptions gets a check wherever one can catch it.
  Judgement rules are allowed for code style only. History goes from every doc.
- **Alex, 28 December 2026:** the trim may edit `docs/ARCHITECTURE.md` and `docs/TESTING.md`, although
  `chore/CC-004-copy-to-clipboard-4` changes them too. Keep that branch.
- **Alex, 28 December 2026:** a merge commit is the default button. Every live doc says so.
- **Alex, 1 January 2027:** sync all four hub files that were behind, knowing that the longer rules file takes the
  always-loaded files past the budget of about 150 prose lines. They stand at 160.
- **Claude, open to Alex:** the lists and these handoffs are `docs/research/04-docs-trim-*`. The one home of the two test
  counts is the table at the top of `docs/TESTING.md`. The glossary holds only words with a meaning a reader could not
  guess. A rule in `docs/CONVENTIONS.md` gives its reason, and no longer an incident with its date.
- **Claude, open to Alex:** `docs/REVIEW-PATTERNS.md` keeps every pattern, number and heading, and
  `docs/RATIONALIZATIONS.md` stays, with its ten thoughts in their own words.
- **Claude, open to Alex, in the README:** it says that a small script loads on every page, which it did not say before. It
  tells a contributor to ask Alex for a `CC` number in an issue, since only he gives one out.

## State

- What was cut from the README, and where each thing is held now: [the list](04-docs-trim-13-readme.md).
- The pre-push suite passed on this pull request's final text, on 1 January 2027. Only Markdown has changed in it.
- A fresh context answered three questions from the README alone, and the list says what was reworded after it.
- The one review found eight faults, none blocking, and all eight are fixed. Claude checked the fixes, not a fresh context.
- A shortened rule can lose a condition. Compare each one with its old text.
- Not checked: the trimmed agent of group 2 has still not been run. Its first run will be on the next doc-heavy pull
  request that uses it.

## In flight

- **This pull request,** on `docs/CC-008-trim-readme`, in the worktree `.claude/worktrees/affectionate-elgamal-5fe2d8`
  inside the checkout. Alex merges it. If it is still open when the next session starts, that session branches from its
  head.

## Next

1. **The live docs that no list covers.** All three are Claude's:
    - `docs/BACKLOG.md`: what has been done, what is told as history, and what `docs/research/03-safari-firefox-ports.md`
      says already. Its letters are cited, so none is reused.
    - `docs/SESSION-HANDOFF.local.md`, less what the switch to the hand-off skill rewrites, which is the lead's: the prompt, the
      start checks, the entry and the guard's marks (the brief, "Never touch"). What is left of decision (u) is in §The
      entry, so it waits for the lead too.
    - `docs/REVIEW-ESCAPES.md`, which is short.
2. **Group 6:** `docs/research/`. 01 and 02 look spent, with their sources. 03 is live, since the ports are not built.
   The lists and handoffs of this trim are spent once it is done, but for what a later periodic review needs from them
   (the brief, "The way back"). Each deletion goes to Alex as a list first.

Each group: the doc-rule and hard-rule passes in the brief, a list file of its own, one review that reads the removed
lines, then its pull request. The prompt audit was for groups 1 and 2 only, so do not load it.

## For Alex

All optional:

- **May someone outside the project leave the `CC` number out of a title?** If so, the README and `docs/GIT.local.md` need
  the form without one. The format in `AGENTS.md` has one in every title.
- **When to correct the README on Safari:** now, or with the Safari work (phase 1b in `docs/BACKLOG.md` §The Firefox and
  Safari ports). Its paragraph is the one part of the README that was not touched, and some of it is out of date.
- Whether to cut `AGENTS.md` back under its budget, now that the hub's rules file says some of the same things. It needs a
  session of its own, and the switch to the hand-off skill, which is the lead's, will change some of the same lines.
- Whether to add an e2e test that the picker's listeners are gone after a pick. With `content.js`'s removal of the scroll
  listener taken out, the whole e2e suite passed, and each later scroll would ask for a screenshot of the page.
- Which of the eighteen proposed checks to build: eight in [group 1's list](04-docs-trim-1-loaded-files.md), eight in
  [the conventions' list](04-docs-trim-9-conventions.md) and two in
  [the self-review list](04-docs-trim-10-self-review.md).
- Four small things about the product, read and not changed, are at the end of
  [the conventions' list](04-docs-trim-9-conventions.md). One more, a font that may not need to be web-accessible, is at the
  end of [the architecture doc's list](04-docs-trim-7-architecture.md).
- One moderate [Dependabot alert](https://github.com/Pushedskydiver/CC-Checker-Web-Extension/security/dependabot/179) on
  `main`, for `minimatch` below 11.0.25, a development dependency. The open
  [Dependabot pull request 167](https://github.com/Pushedskydiver/CC-Checker-Web-Extension/pull/167) moves it to 11.0.31,
  and its checks are green.

## To start

- This file, and the brief: in the AIOS repository (`agentic-os`, beside this repo's parent folder),
  `git show origin/main:spikes/lead-audit/build-3-brief.md`, and `docs/WRITING-DOCS.md` with its local file. Before
  calling the change done, `da-review:review-change`.
- Opus 5.6 at `high`. Read long docs by section, and squeeze a table's padding first (`tr -s ' '`). Search the docs that
  lean on yours for the lines that cite it, and do not read them whole.

**Update (1 January 2027):** Alex answered when to correct the README on Safari: with the Safari work. That is phase 2 of
`docs/research/03-safari-firefox-ports.md`, which now holds it, and not phase 1b, as this entry says above. Leave the
paragraph alone until then.

**Data:** about 215,000 tokens of context at the handoff. The unit was finished as the context guard's first mark passed.
