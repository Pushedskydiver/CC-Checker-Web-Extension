# Docs trim: handoff for session 19, 2 January 2027

For the next session of this trim. It is a side session's file, so `PROGRESS.md` is not touched. It takes the place of
[session 18's](04-docs-trim-handoff-18.md), which is on the list below.

**Group 6 is checked and its deletion list is with Alex. No file has been deleted or trimmed yet.**

## Decided

- Everything under "Decided" in session 18's handoff still holds.
- **Alex, 2 January 2027:** delete stale branches, worktrees, scratch folders and temporary files too. Done, below.
- **Claude, open to Alex:** the fourteen trim lists stay until the hub's periodic review has measured this trim, since it
  looks in them for a cut rule that would have caught a fault. Three also hold decision (v)'s proposed checks.

## The deletion list: 36 files, 468,707 of the folder's 1,035,482 bytes

Delete none before Alex's yes. If the answer is not in an `Update` line here or in the prompt, ask him.

| Files                                                                      | Before it goes                                                                                                                                                                                                                                                                                                                                              |
| -------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `01-pcr-workflow-port.md`                                                  | Move to the backlog's `CC-005` PR G: split on `&&`, `\|\|`, `;` and `\|`, and skip git's global options before reading the subcommand. Leave out its branch guard and its list of docs, which the hub's git-guard and this trim have overtaken: check that first                                                                                            |
| `02-workflow-optimisation.md`, and `02-sources/` (20 files)                | `docs/SESSION-HANDOFF.local.md` §One PR per session cites it for Decision 5: put "(Alex, 6 October 2026)" there. Backlog, Parked, item E names it: drop the name. `.prettierignore` names both                                                                                                                                                              |
| The 13 reviews in `03-sources/`: `da-review-s*`, `grill-r*`, `surrogate-*` | Move one fact to `experiments.md`, row F5: a toolbar click on Firefox grants `activeTab`, then runs `activateScripts`, so the manifest script arrives after `initChecker`. It was read in Firefox's source, not run. Then repoint research 03, `experiments.md` rows F2, F5 and F8, the first lines of `s36.mjs` and `s40.mjs`, and backlog, ports 1, LOW 1 |
| `04-docs-trim-handoff-18.md`                                               | Move what is open under its "For Alex" to the backlog                                                                                                                                                                                                                                                                                                       |

**They stay, since the ports are not built:** research 03, and in `03-sources/` `firefox.md`, `safari.md`,
`experiments.md`, both output files and `ff-harness/`.

## State

- A fresh context read all 13 reviews in full against the files that stay. It found the one fact above, and two small
  ones: no `.catch` on `showErrorPopup`'s two `setPopup` calls (already in the conventions' list), and that F9 did not
  try a Firefox profile that deletes site data on close (a clause for row F9). Claude did not read them all again.
- **Cleaned:** eight merged local branches, this repo's ended sessions' scratch, and three logs beside the checkout.
  Kept: `feat/CC-003-apca-3` and its stash, `chore/CC-004-copy-to-clipboard-4`, both Dependabot branches, and
  `claude/affectionate-elgamal-5fe2d8`, which goes with this worktree.
- **Kept for Alex:** `/private/tmp/claude-501/s/058543886439/scratchpad/memory-before-tidy`, the only copy of ten memories
  that the tidy of 1 January removed. A restart may clear it.

## In flight

- The branch `docs/CC-008-research-records`, with this file alone. No pull request is open.

## Next

1. With Alex's yes, make the moves above, then delete.
2. Trim research 03: the struck text, the dated notes and §Corrections where done. Keep every lettered decision and F and
   S row, which the backlog cites. It also cites `docs/history/SESSIONS.md`, which is gone.
3. In `ff-harness/`, correct "Firefox 152" in `launch-ff.sh`, and say in the README that `profile/user.js` empties
   Firefox's list of restricted sites.
4. Write the group's list file, run `da-review:review-change`, open the pull request, and write the brief's report.

## For the lead

- `docs/REVIEW-ESCAPES.md` cites `surrogate-s37-confirm.md`, and its rows are the hub's. Once the file is gone, the cite
  reads as `git show e1bda83:docs/research/03-sources/surrogate-s37-confirm.md`.
- Session 18's two lines for the lead still hold.

## To start

- This file, session 18's, the brief it names, and `docs/WRITING-DOCS.md` with its local file. Opus 5.6 at `high`.

**Data:** 213,831 tokens at the context guard's first line, which ended the session.
