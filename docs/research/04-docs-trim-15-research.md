# Docs trim, group 6: the research records

For the reviewer of this change, and for a later periodic review that asks whether a cut rule would have caught a fault.
This is the last group: `docs/research/`. Ticket `CC-008`, 2 January 2027.

**The way back:** the old text is on `main` at `e1bda83`, for example
`git show e1bda83:docs/research/03-safari-firefox-ports.md`.

**Size, in bytes:**

| File                                         | Before    | After   |
| -------------------------------------------- | --------- | ------- |
| The 36 files deleted                         | 468,707   | 0       |
| `03-safari-firefox-ports.md`                 | 71,796    | 57,800  |
| `03-sources/experiments.md`                  | 15,394    | 14,489  |
| `docs/research/`, with this trim's own files | 1,035,482 | 564,255 |

"Held now" is where the fact is today.

## Deleted, with Alex's yes of 2 January 2027

| Files                                                                     | Why it was spent                                                     | Held now                                                                                                                    |
| ------------------------------------------------------------------------- | -------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `01-pcr-workflow-port.md`                                                 | Its work is finished, but for the amend hook, which is parked        | `docs/BACKLOG.md` §Parked, `CC-005` PR G: how the hook splits a command, which options it skips, and its branch guard       |
| `02-workflow-optimisation.md` and `02-sources/` (20 files)                | Done or overtaken ([the backlog's list](04-docs-trim-14-backlog.md)) | `docs/BACKLOG.md` §Parked, for item E; `docs/SESSION-HANDOFF.local.md` §One PR per session, for the date of Alex's decision |
| 13 reviews in `03-sources/`: `da-review-s*`, `grill-r*` and `surrogate-*` | Their findings are folded into research 03 and `experiments.md`      | `experiments.md`: row F5, why Firefox's script comes late; row F9, the profile that was not tried                           |
| `04-docs-trim-handoff-18.md`                                              | Replaced by the next handoff                                         | `docs/BACKLOG.md` §Decisions, for the four open questions with no letter                                                    |

A fresh agent read the 13 reviews in full for anything unsettled. Claude read 01 and 02, and did not read 02's sources
again.

## `03-safari-firefox-ports.md`

Every lettered decision and every F and S row is kept, since `docs/BACKLOG.md` cites them, and so is every heading but the
four named here. §Decisions for Alex has a shorter heading. Nothing was decided again.

| Section                                                                | What was done                                                                                                                                                                                                    | Held now                                    |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| §Why                                                                   | Replaced by §The answer, in plain words for Alex                                                                                                                                                                 | Here                                        |
| §Method                                                                | Now §How to read the evidence. Cut who ran the research, the count of rows, and which pages were fetched twice. Kept what VERIFIED means, and the three rows that the Firefox report's own open points leave out | Git                                         |
| §Corrections to existing docs found on the way                         | Cut. `docs/ARCHITECTURE.md` is corrected. The two still to do, `package.json` with `README.md`, and the README's Safari paragraph, are now in phases 1b and 2                                                    | §Proposal                                   |
| §Sources                                                               | Cut. Each link is now beside the fact it supports                                                                                                                                                                | Here                                        |
| Every dated note, such as "until 8 December 2026 this read …"          | Cut. The line says only what is true now. When each experiment ran is in the experiments file                                                                                                                    | `03-sources/experiments.md`                 |
| The struck text in decisions (a) to (i)                                | Cut. The reason for each choice is kept, and for each shape or option turned down                                                                                                                                | Here                                        |
| The finding numbers of the old reviews (B1, M1, L1 and the like)       | Cut                                                                                                                                                                                                              | Git                                         |
| What must be run: one table, and two dated notes that gave its results | Now two tables. Firefox's has each answer in a line. Safari's is unchanged but for S1, S3, S4 and S8, which pointed at Firefox's rows or at line numbers                                                         | Here                                        |
| Decision (k)                                                           | Its two dated notes are now four short points                                                                                                                                                                    | Here                                        |
| Decision (b)                                                           | The `149.0` option moved here from (k), since `docs/BACKLOG.md` files it under (b)                                                                                                                               | Here                                        |
| The messages.ts section                                                | Cut that the re-entry condition was in `PROGRESS.md`. It is in the backlog                                                                                                                                       | `docs/BACKLOG.md` §Considered and not built |

**Corrected, since each was out of date:**

- "No harness script makes a pick" was false from 22 December 2026, when `s40.mjs` made two. What is still unread on Firefox
  is a second injection of a wrapped file, and a pick after it.
- "21 of the 22 e2e tests" lose the content script under shape 1. There are 28 tests now, so it says "almost every".
- Line numbers in `background.js` had moved. They are now names.
- `docs/GIT.md` §Releases is now `docs/DEVELOPMENT.md` §Merged is not published, and two other section names were old.
- "Nothing automated" can test Firefox, in the distribution table: the harness can, and has.

**Not redesigned:** §Proposal was cut and corrected as above. It still has to be rewritten for F5, F6 and decision (k),
then grilled. That is the next step of the
ports (`docs/BACKLOG.md`), not of this trim.

## `03-sources/`

| File                                                          | What was done                                                                                                                       |
| ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `experiments.md`                                              | The opening is shorter. Cut seven notes on what a row once said. No reading has changed                                             |
| `ff-harness/launch-ff.sh`                                     | **Corrected:** its second line said "Firefox 152". Only the comment has changed                                                     |
| `ff-harness/README.md`                                        | Added that `user.js` empties Firefox's list of restricted sites, so a reading on a Mozilla site is not what a user gets             |
| `ff-harness/s36.mjs`, `ff-harness/s40.mjs`                    | Their first lines no longer name a deleted review                                                                                   |
| `firefox.md`, `safari.md`, `s36-output.txt`, `s40-output.txt` | Not changed, and not read whole again. They are evidence, and the plan cites the two reports by line, so a cut would move every row |

## `docs/WRITING-DOCS.local.md`

The line saying that the docs are being brought into line, one group at a time, now names the one place left, since this is
the last group. Cut the promise that each rule which cannot yet be checked is changed with its group.

## This trim's own files

The fifteen lists stay until the hub's periodic review has measured the trim, since it looks in them for a cut rule that
would have caught a fault. Three hold the checks that decision (v) in `docs/BACKLOG.md` asks about. This is Claude's call,
open to Alex.

## Found, and not changed

- `docs/REVIEW-ESCAPES.md` and `PROGRESS.md` cite `surrogate-s37-confirm.md`, which is now
  `git show e1bda83:docs/research/03-sources/surrogate-s37-confirm.md`. The first file's rows are the hub's to write, and
  the second is the lead's.

## Checks proposed, for Alex

None.
