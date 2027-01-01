# Docs trim, group 4: the review patterns

For the reviewer of this change, and for a later periodic review that asks whether a cut rule would have caught a fault.
This part of group 4 is `docs/REVIEW-PATTERNS.md`. Ticket `CC-008`, 1 January 2027.

**The way back:** the old text is on `main` at `e43e106`: `git show e43e106:docs/REVIEW-PATTERNS.md`.

**Size:** `docs/REVIEW-PATTERNS.md` was 18,285 bytes and is now about 8,800.

**What it is for now:** the kinds of fault to look for in a review, each with its story in a few sentences, since other docs
and the earlier lists send the reader here for the story. All eleven patterns and the meta-pattern are kept, under the same
numbers and headings. Each now has the same two lines: "Look for", and "Catches it", which says "nothing" where that is so.

"Held now" is where the fact is today.

| Section                                                                                                           | What was done                                                                                                                                                         | Held now                                                                                                    |
| ----------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Opening: the living document, the migration's history, the sibling repos it was adapted from                      | Cut to what the page is for. Kept that every pattern happened here                                                                                                    | Git                                                                                                         |
| Opening: one case is recorded, a second is the trigger to promote                                                 | Cut to two pointers                                                                                                                                                   | `docs/DA-REVIEW.md`, "When a fault gets past a review"; `docs/DEVELOPMENT.md` §Process-rule promotion       |
| Every pattern: dates, commits, the file paths of code since fixed, how each was fixed                             | Cut, but for a fix that is the rule to follow (patterns 3, 6 and 11)                                                                                                  | Git                                                                                                         |
| 1, index casing                                                                                                   | Shorter. The command now covers all of `src`, not only `src/components`                                                                                               | —                                                                                                           |
| 2, the typed rewrite                                                                                              | Shorter. Its command had no build before it, so it is now a pointer. Cut the type shim and "add a layout test when the layout is next touched"                        | `docs/SELF-REVIEW.md` §CSS accuracy, for the command; `docs/TESTING.md` §What is not tested, for the layout |
| 3, `NaN` and `null`                                                                                               | Shorter. **Corrected:** it said that the effect could not come back without a lint failure. ESLint does not see a method that changes an array                        | `docs/CONVENTIONS.md` §TypeScript and React has the limit too                                               |
| 4, every frame                                                                                                    | Shorter. Cut that `frameId` targeting was not adopted. Added that the test fails only if the guard and the manifest both go wrong                                     | [Group 1's list](04-docs-trim-1-loaded-files.md), for the test                                              |
| 5, teardown order                                                                                                 | Shorter. **Added** the two later cases, a screenshot that arrives after the close (PRs 165 and 166), and what to look for                                             | —                                                                                                           |
| 6, double delivery                                                                                                | **Corrected:** the handler is in `useColorPicked`, not `src/context.tsx`, and a test does count the copies                                                            | `docs/TESTING.md` §In an e2e test                                                                           |
| 7, the hidden live region                                                                                         | Shorter. Kept "compare with the last version that shipped"                                                                                                            | —                                                                                                           |
| 8, dangling keys                                                                                                  | Shorter. The method is now a pointer to the command. Cut "two in one sweep is not yet recurrence", which went against decision (v)                                    | `docs/SELF-REVIEW.md` §CSS accuracy; check 17 in [the self-review list](04-docs-trim-10-self-review.md)     |
| 9, config nothing reads                                                                                           | Shorter. Cut the pull request that proved the move                                                                                                                    | Git                                                                                                         |
| 10, fan-out                                                                                                       | Shorter. Cut "findings arriving faster than they can be reproduced", and "zero findings is a legitimate outcome"                                                      | `docs/DEVELOPMENT.md` §Scale the fan-out to the repo; the hub's `da-reviewer` agent file, for zero findings |
| 11, range inputs                                                                                                  | Shorter                                                                                                                                                               | —                                                                                                           |
| Hygiene: `100%%`, the `<li>`, the tabs, `showErrorPopup`, `windowId`                                              | Cut. Each is a rule with its reason elsewhere                                                                                                                         | `docs/SELF-REVIEW.md` §CSS accuracy, §React accuracy and §Extension accuracy                                |
| Hygiene: two typos, `RefObject` and `StrictMode`, `.nvmrc`, the `format` glob, `lint:css --fix` reaching `build/` | Cut. Each was a single slip, now fixed, with no rule behind it                                                                                                        | The code and the configs                                                                                    |
| The meta-pattern                                                                                                  | Kept PR 65's case. Cut the sibling repos' account, and the comparison with pattern 2                                                                                  | `da-review:review-change`, step 4                                                                           |
| How this file is used: who reads it, and when                                                                     | Cut                                                                                                                                                                   | `docs/DA-REVIEW.local.md` §Reviewer instructions                                                            |
| How this file is used: a pattern that hardens into a rule is removed from here                                    | **Dropped.** It was not followed: patterns 1 and 3 had become checks and stayed, and other docs need their stories. The page now says that a pattern keeps its number | —                                                                                                           |

**Earlier lists that name §Hygiene fixed alongside** (6, 7, 9 and 10) are records, and are left as they are. The rows above
say where each fault is held now.

**The escape log's one row,** a false claim corrected in one doc and left in another, is met by the review frame's path
list, as before. No pattern here covered it.

**Changed with it:** `docs/BACKLOG.md`, decision (v).

## The hub's files, synced first

Alex chose to sync all four files that were behind (1 January 2027): `GIT.md`, `SESSION-HANDOFF.md`, `WRITING-DOCS.md` and
`.claude/rules/aios-hub.md`. Two lines of `AGENTS.md` changed with them:

- §Key docs said that the rules file names `docs/SESSION-HANDOFF.md`, which it no longer does.
- §Process directives now says that the rules file took the always-loaded files past the budget of about 150 prose lines.

## Found, for a later group

- `docs/RATIONALIZATIONS.md` tells the stories of patterns 1, 2, 7, 8, 9 and 10 again, at length.
- `docs/SESSION-HANDOFF.local.md` §The context guard's two marks now repeats the core, and its last paragraph overrides a
  sentence that the core no longer has. That section is the lead's to change, with the switch to the hand-off skill.
- `AGENTS.md` and the new rules file may say some things twice, such as one review from a fresh context. Cutting those is
  the way back under the budget.
