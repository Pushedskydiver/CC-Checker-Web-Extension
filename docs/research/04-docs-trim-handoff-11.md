# Docs trim: handoff from session 11, 29 December 2026

For the next session of this trim. It is a side session's file, so `PROGRESS.md` is not touched. It replaces the tenth
session's handoff.

**Groups 1 to 3 are merged, and so are `docs/TESTING.md`, `docs/GLOSSARY.md` and `docs/ARCHITECTURE.md` from group 4.
`docs/DEVELOPMENT.md` is done, and its pull request waits for Alex to merge it. The rest of groups 4 and 5, and group 6,
are not started.**

## Decided

- **Alex:** the key is `CC-008`. A count has one home. A rule with no exceptions gets a check wherever one can catch it.
  Judgement rules are allowed for code style only. History goes from every doc.
- **Alex, 28 December 2026:** the trim may edit `docs/ARCHITECTURE.md` and `docs/TESTING.md`, although
  `chore/CC-004-copy-to-clipboard-4` changes them too. Keep that branch.
- **Alex, 28 December 2026:** a merge commit is the default button. Every live doc says so.
- **Claude, open to Alex:** the lists and these handoffs are `docs/research/04-docs-trim-*`. The one home of the two test
  counts is the table at the top of `docs/TESTING.md`. The glossary holds only words with a meaning a reader could not
  guess, so how each thing works is in the doc that owns it.

## State

- What was cut from the development doc, and where each thing is held now: [the list](04-docs-trim-8-development.md).
- Every `docs/*.local.md` is under 8,000 bytes.
- Not checked: the trimmed agent of group 2 has still not been run. Its first run will be on the next doc-heavy pull
  request that uses it.

## In flight

- **The development doc,** on `docs/CC-008-trim-development`, in the worktree `CC-Checker-docs-trim`, beside the checkout. Remove
  both once its pull request has merged.

## Next

1. **Groups 4 and 5:** the other docs, largest first, one to a session:
   `docs/CONVENTIONS.md`, then `docs/SELF-REVIEW.md`, `docs/REVIEW-PATTERNS.md`, `docs/RATIONALIZATIONS.md` and
   `README.md`. `docs/BACKLOG.md` decisions (l), (u), (v) and (m),
   [the git settings' list](04-docs-trim-4-git-settings.md), [the testing doc's list](04-docs-trim-5-testing.md),
   [the glossary's list](04-docs-trim-6-glossary.md), [the architecture doc's list](04-docs-trim-7-architecture.md) and
   [the development doc's list](04-docs-trim-8-development.md), each under "Found, for a later group", say what is
   already known to be wrong in them.
    - The reviewer relies on `docs/SELF-REVIEW.md`, `docs/REVIEW-PATTERNS.md` and `docs/CONVENTIONS.md` for what the review frame cut, so check
      [its list](04-docs-trim-3-review-frame.md) before you cut from any of them.
    - The glossary relies on `docs/CONVENTIONS.md`. The "Why" column of [its list](04-docs-trim-6-glossary.md) says for
      what.
    - The development doc now relies on `docs/CONVENTIONS.md` §Where a thing gets written down, for the homes its own
      table leaves out, and §Verify a gate can fail. It relies on `docs/REVIEW-PATTERNS.md`, patterns 1 to 4, 9 and 10 and
      "The meta-pattern", for each incident, and on `docs/SELF-REVIEW.md` §Reviewers.
    - The architecture doc now relies on `docs/REVIEW-PATTERNS.md`, patterns 1 to 6, for each incident, on
      `docs/CONVENTIONS.md` for how CSS and TypeScript are written, and on `docs/SELF-REVIEW.md` §Extension accuracy. The
      "Held now" column of [its list](04-docs-trim-7-architecture.md) says for what.
    - `docs/TESTING.md` relies on `docs/SELF-REVIEW.md` §Test accuracy, for which tests may use the patched manifest.
2. **Group 6:** `docs/research/`. 01 and 02 look spent, with their sources. 03 is live, since the ports are not built.
   Each deletion goes to Alex as a list first.

Each group: the doc-rule and hard-rule passes in the brief, a list file of its own, one review that reads the removed
lines, then its pull request. The prompt audit was for groups 1 and 2 only, so do not load it.

## For Alex

- Two things about the product, found and not changed, are at the end of
  [the architecture doc's list](04-docs-trim-7-architecture.md): a loupe that may come back after Escape, which a session
  of its own was working on when this was written, and a font that may not need to be web-accessible.
- Optional: which of the eight proposed checks in group 1's list to build. One would hold the default colours in the app
  and the stylesheet together, which nothing does now.

## To start

- This file, and the brief: in the AIOS repository (`agentic-os`, beside this repo's parent folder),
  `git show origin/main:spikes/lead-audit/build-3-brief.md`, and `docs/WRITING-DOCS.md` with its local file. Before
  calling the change done, `da-review:review-change`.
- Opus 5.6 at `high`. Read long docs by section, and squeeze a table's padding first (`tr -s ' '`): reading them whole is
  what filled session 5.
