# Docs trim: handoff for session 16, 1 January 2027

For the next session of this trim. It is a side session's file, so `PROGRESS.md` is not touched. It replaces session 15's
handoff.

**Groups 1 to 3 are merged, and so are seven docs of group 4: testing, glossary, architecture, development, conventions,
self-review and the review patterns. The eighth, `docs/RATIONALIZATIONS.md`, is trimmed, in the pull request that holds
this file. Next is `README.md`.**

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
  earlier lists cite them.
- **Claude, open to Alex:** `docs/RATIONALIZATIONS.md` stays, since the hub's reviewer is told to open it before it
  dismisses a finding. It keeps its ten thoughts in their own words, and no longer says why each is tempting.

## State

- What was cut from the rationalisations, and where each thing is held now: [the list](04-docs-trim-12-rationalisations.md).
- The pre-push suite passed on 1 January 2027. Only Markdown has changed in this pull request.
- The one review found ten faults, none blocking, and all ten are fixed. Claude checked the fixes, not a fresh context.
- A shortened rule can lose a condition. Compare each one with its old text.
- Not checked: the trimmed agent of group 2 has still not been run. Its first run will be on the next doc-heavy pull
  request that uses it.

## In flight

- **This pull request,** on `docs/CC-008-trim-rationalizations`, in the worktree
  `.claude/worktrees/affectionate-elgamal-5fe2d8` inside the checkout. Alex merges it. If it is still open when the next
  session starts, that session branches from its head.

## Next

1. **Group 5:** `README.md`. It is for people outside the repo, so it is written by the core's rules 11 to 17, and a fresh
   context answers the three questions from the page alone (`docs/WRITING-DOCS.md` §How each is checked). Known to be wrong
   or repeated in it: `docs/BACKLOG.md` decisions (l) and (m), and "Found, for a later group" in lists
   [5](04-docs-trim-5-testing.md), [7](04-docs-trim-7-architecture.md), [8](04-docs-trim-8-development.md) and
   [12](04-docs-trim-12-rationalisations.md).
    - List 7's points on §Browser support wait for Alex: when to correct the README on Safari is his
      (`docs/BACKLOG.md` §The Firefox and Safari ports).
2. **The pages no list covers yet:** `CODE_OF_CONDUCT.md`, `PULL_REQUEST_TEMPLATE.md` and the issue template, which are
   short, and `docs/BACKLOG.md`. They can go with the README if it leaves room.
3. **Group 6:** `docs/research/`. 01 and 02 look spent, with their sources. 03 is live, since the ports are not built.
   Each deletion goes to Alex as a list first.

Each group: the doc-rule and hard-rule passes in the brief, a list file of its own, one review that reads the removed
lines, then its pull request. The prompt audit was for groups 1 and 2 only, so do not load it.

## For Alex

All optional:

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
