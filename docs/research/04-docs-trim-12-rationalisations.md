# Docs trim, group 4: the rationalisations

For the reviewer of this change, and for a later periodic review that asks whether a cut rule would have caught a fault.
This part of group 4 is `docs/RATIONALIZATIONS.md`. Ticket `CC-008`, 1 January 2027.

**The way back:** the old text is on `main` at `a63d4e3`: `git show a63d4e3:docs/RATIONALIZATIONS.md`.

**Size:** `docs/RATIONALIZATIONS.md` was 17,075 bytes and is now 4,898.

**What it is for now:** the page to open just before dismissing a finding or skipping a check. The hub's `da-reviewer` is
told to read it at that moment and no earlier, so the page stays, and each of its ten thoughts keeps its words. An entry now
says what is wrong with the thought here, and what settles it. Where `docs/REVIEW-PATTERNS.md` tells the story, the entry
gives the pattern's number.

"Held now" is where the fact is today.

| Section                                                                                | What was done                                                                                                                                                                                                                                | Held now                                                                                                                                           |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Opening: what an entry is made of; which file is read when                             | Shorter. Added that the thoughts any repo has are in the frame, since a reviewer who finds this page need not look there                                                                                                                     | —                                                                                                                                                  |
| Opening: adapted from Alex's other repos; that nearly all the evidence is from one day | Cut                                                                                                                                                                                                                                          | Git                                                                                                                                                |
| Quick reference                                                                        | Cut. It said each entry a second time                                                                                                                                                                                                        | The entries                                                                                                                                        |
| The headline                                                                           | Kept as the opening's last paragraph, with its question. Cut the list of what was wrong that day, and the pre-push command                                                                                                                   | Patterns 1, 2, 3, 4 and 6; `AGENTS.md` §Commands                                                                                                   |
| Every entry: "Why it's seductive"                                                      | Cut. The thought, in its own words, is what a reader recognises                                                                                                                                                                              | Git                                                                                                                                                |
| Every entry: dates, commits, versions, how each was fixed                              | Cut                                                                                                                                                                                                                                          | Git                                                                                                                                                |
| "It builds on my machine."                                                             | Shorter. **Corrected:** its command missed a capital after a number, as in `01-Atoms/`. It is now a pointer to pattern 1's, which sees it                                                                                                    | Pattern 1                                                                                                                                          |
| "It's the same config, just typed."                                                    | Shorter. Its command had no build before it, and is now pattern 2's pointer                                                                                                                                                                  | `docs/SELF-REVIEW.md` §CSS accuracy; the comment in `vite.config.ts`                                                                               |
| "The type-checker would have caught it."                                               | Shorter                                                                                                                                                                                                                                      | Pattern 8; `docs/SELF-REVIEW.md` §CSS accuracy                                                                                                     |
| "The tests pass."                                                                      | Shorter. **Corrected:** it did not say to build before the test is run without the fix, and the e2e suite does not notice a stale build. Cut the count of tests, and the list of what the suite does not cover, which was not the whole list | `docs/TESTING.md`, its first table and §What is not tested                                                                                         |
| "It works when I click it."                                                            | Shorter. Cut why the picker tests run on a patched manifest                                                                                                                                                                                  | `docs/TESTING.md`; `docs/DA-REVIEW.local.md` §Verification-claim audit                                                                             |
| "More reviewers means more rigour."                                                    | Shorter. Cut the limits, which it repeated, and that a further round follows only where a fix changed a decision                                                                                                                             | Pattern 10; `docs/DEVELOPMENT.md` §Scale the fan-out to the repo; `.claude/rules/aios-hub.md` §How work is done, for the rounds                    |
| "It's only a LOW."                                                                     | Shorter. Cut how the live region works                                                                                                                                                                                                       | Pattern 7; `docs/SELF-REVIEW.md` §React accuracy                                                                                                   |
| "I'll fix the a11y later."                                                             | Shorter. Kept the faults it came to, since this is their one home. Cut their number                                                                                                                                                          | —                                                                                                                                                  |
| "It's configured."                                                                     | Shorter. Kept that Dependabot opened PRs in that time, for another reason. Cut the story of CI before it was required                                                                                                                        | Pattern 9                                                                                                                                          |
| "It's merged, so it's shipped."                                                        | Shorter. Cut how the two versions came to disagree. Kept that the store has listed a version that no commit holds. Cut "check the dashboard for the published version", which the public listing shows                                       | `docs/DEVELOPMENT.md` §Merged is not published; `docs/GIT.local.md` §Releases; `docs/SESSION-HANDOFF.local.md` §The entry, for recording an upload |
| How to add an entry                                                                    | Shorter. Cut the commit subject, the quick-reference step, the date and SHA that each entry had to have, and "never invent a count or a date". Added that an entry waits for Alex's yes, as a rule does                                      | `docs/GIT.local.md` §Commit messages; `docs/SELF-REVIEW.md` §Claims and consistency and §Before you write the word verified                        |

**The escape log's one row,** a false claim corrected in one doc and left in another, is met by the review frame's path
list, as before. No entry here covered it.

**Two earlier lists send the reader here** for what this page no longer holds, and are left as they are:

- [the development list](04-docs-trim-8-development.md), for how the versions came to disagree. Git has it, and so has
  `README.md` until its turn;
- [the review frame's list](04-docs-trim-3-review-frame.md), for the command that finds a capital in a path. Pattern 1 has
  it.

**Changed with it:**

- `AGENTS.md` §Key docs said to read this page before a design decision. Nothing in it is about one, so the line now says
  before dismissing a finding, skipping a check or justifying a shortcut.
- `AGENTS.md` §Key docs said to read `docs/REVIEW-PATTERNS.md` when a finding feels familiar. That page, and
  `docs/DA-REVIEW.local.md`, say to read it on every review, and now so does this line.
- `docs/BACKLOG.md`, decision (l): `README.md` is the last live doc that still gives a test count.

## Checks proposed, for Alex

None. What could be checked here is in the earlier lists already.

## Found, for a later group

- `README.md` §Releasing tells how the versions came to disagree, and its two test counts are the last in a live doc outside
  `docs/TESTING.md`.
