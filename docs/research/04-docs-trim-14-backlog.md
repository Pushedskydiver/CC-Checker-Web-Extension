# Docs trim, group 5: the backlog, the handoff settings and the escape log

For the reviewer of this change, and for a later periodic review that asks whether a cut rule would have caught a fault.
These are the last live docs that no list covered: `docs/BACKLOG.md`, `docs/SESSION-HANDOFF.local.md` and
`docs/REVIEW-ESCAPES.md`. Ticket `CC-008`, 2 January 2027.

**The way back:** the old text is on `main` at `e4436e8`, for example `git show e4436e8:docs/BACKLOG.md`.

**Size, in bytes:**

| File                            | Before | After |
| ------------------------------- | ------ | ----- |
| `docs/BACKLOG.md`               | 10,436 | 8,495 |
| `docs/SESSION-HANDOFF.local.md` | 6,785  | 6,392 |
| `docs/REVIEW-ESCAPES.md`        | 1,704  | 1,704 |

"Held now" is where the fact is today.

## `docs/BACKLOG.md`

Every letter and every number in the ports list is kept, since other docs cite them.

| Section                                                                                 | What was done                                                                                                                                                         | Held now                                                            |
| --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| Opening: who names this file; that it was moved from `PROGRESS.md` on 22 December 2026  | Cut                                                                                                                                                                   | `docs/SESSION-HANDOFF.local.md` §The backlog and the archive; git   |
| Ports 1: LOW 1 of `da-review-s35.md`                                                    | Kept, and now says what it is about: Copy inside the panel on Firefox. Added from the review that the iframe is moved first, before another way to click is tried     | Here                                                                |
| Ports 1: the other half of LOW 2, quote the permission and sender reads                 | Cut as done. Row F2 of `experiments.md` says that the relay ran with no host origin, and `s40-output.txt` holds the permissions read. F2 names `windowId` too         | `docs/research/03-sources/experiments.md`                           |
| Ports 1: the review's five nits                                                         | Cut. The review marked them "no action required". Two are still true, and are in "Found" below                                                                        | `docs/research/03-sources/da-review-s35.md`                         |
| Ports 2: what F5, F6 and (k) say                                                        | Cut to the names of what is still owed                                                                                                                                | `docs/research/03-safari-firefox-ports.md`, decision (k) and row F5 |
| Ports 3 and 4                                                                           | Kept                                                                                                                                                                  | Here                                                                |
| Reading a Firefox row again: the sandbox flag, the copy in the scratchpad, `server.mjs` | Cut to a pointer. Kept the version, the output file and never asking Alex                                                                                             | `docs/research/03-sources/ff-harness/README.md`                     |
| Still Alex's: (j)'s Safari half                                                         | Cut. The plan says that it waits for the S rows                                                                                                                       | Research 03, decision (j)                                           |
| Still Alex's: `149.0` as the lowest version                                             | Kept, now under the plan's own letter for it, (b)                                                                                                                     | Here                                                                |
| Still Alex's: a look at `AGENTS.md`'s opening paragraph, "Firefox, then Safari"         | Cut. He settled that order on 7 December 2026                                                                                                                         | Research 03, decision (h)                                           |
| Row 12: which rows merged, and where the plan is                                        | Cut                                                                                                                                                                   | `docs/DEVELOPMENT.md` §Grilling a design here; git                  |
| Accessibility scan                                                                      | Kept                                                                                                                                                                  | Here                                                                |
| Considered: the pointer to the grill, and the dates                                     | Cut                                                                                                                                                                   | Git                                                                 |
| Considered: React Compiler                                                              | Shorter. Cut its two routes, the peers that are not installed, and the unchecked option                                                                               | Git                                                                 |
| Considered: `messages.ts`, React 19, the shared package, `knip`                         | Shorter. Each condition is kept                                                                                                                                       | Here                                                                |
| Considered: the import-style sweep                                                      | Cut. The rule it would have changed asks for both forms                                                                                                               | `docs/CONVENTIONS.md` §Files and naming                             |
| Known behaviour: a refused copy calls `window.prompt`                                   | Moved. **Corrected:** it said that no test had seen the prompt, and the e2e test for a refused copy expects it                                                        | `docs/TESTING.md` §What is not tested; `src/utils/copy-text.ts`     |
| The sibling web app                                                                     | Now a list. Read again on 2 January 2027 in its `main`: none of the five is fixed there. Cut where each was found                                                     | Here                                                                |
| Decisions, opening: where the text of a settled letter is                               | Cut the pointer, `git show dd868ca:PROGRESS.md`, step 7                                                                                                               | Git                                                                 |
| Decision (b): "before or after `CC-004` finishes"                                       | Cut to the question                                                                                                                                                   | Here                                                                |
| Decisions (f), (g), (n), (v) and Labels                                                 | Shorter. Read again: `npx eslint . --max-warnings 0` passes, and 115 human pull requests have merged                                                                  | Here                                                                |
| Decision (o): the table "pins ♻️"                                                       | **Corrected:** `docs/GIT.local.md` lets a more specific gitmoji replace a default. The question is whether 🏷️ is one                                                  | Here                                                                |
| Decision (u)                                                                            | Kept until the lead changes §The entry                                                                                                                                | Here                                                                |
| Parked: research 02, items A, C, D, G, H and I                                          | Cut as done or overtaken. See below                                                                                                                                   | Below                                                               |
| Parked: research 02, item E                                                             | Kept, with its threshold                                                                                                                                              | Here                                                                |
| Parked: `CC-005` PR G                                                                   | Kept. Added from research 01 what its tests must cover, that it asks when it fails, and what shows that it works. The rest of its design is still only in research 01 | Here; research 01 §PR G, the hook                                   |
| Parked: the reviewer's model                                                            | Kept, with no model versions                                                                                                                                          | Here                                                                |

**Research 02's items,** read against the repo on 2 January 2027. Dropping them is Claude's call, open to Alex, who parked
them:

- **A, what a session reads at its start:** done. `AGENTS.md` §Key docs and the core name it, and `PROGRESS.md` holds three
  entries. It was to come back if those reads passed 130k tokens, and so was H.
- **C and D, the agents' reports and briefs:** overtaken. Three of the four agents are now the hub's. Group 2 trimmed the
  fourth, `copilot-surrogate`. They were to come back if a reviewer's reply or report file cost a fix. C's settled brief
  was for all four, and is in `git show 2539cfe:PROGRESS.md`, step 5(b).
- **G, one home for each fact:** done as a rule (`docs/WRITING-DOCS.md`, rule 3), and the test counts have one home.
  It was to come back if a count in a doc went stale again.
- **H, stale decisions:** the three still open, (f), (g) and (o), are in the backlog under their own letters.
- **I, small faults:** the agent it names is gone, and so is the sentence in `docs/REVIEW-PATTERNS.md`.

## `docs/SESSION-HANDOFF.local.md`

Only the sections that the switch to the hand-off skill leaves alone. The prompt, the start checks, §One PR per session,
§The entry and the guard's marks are the lead's.

| Section                                                                | What was done                                                                                           | Held now                             |
| ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------ |
| Opening: the protocol this replaced                                    | Cut                                                                                                     | Git                                  |
| Limits                                                                 | **Corrected:** it said that this repo differs from the core, which now has the guard's two marks itself | `docs/SESSION-HANDOFF.md`, section 1 |
| The backlog and the archive: when the archive was deleted, and by whom | Cut. Kept how to read it, since old records cite it                                                     | Here                                 |
| Model and effort: the source of the default effort                     | Cut the pointer, kept the fact                                                                          | Here                                 |

## `docs/REVIEW-ESCAPES.md`

Read, and not changed. Its rows are the hub's to write.

## Found, for group 6

- `docs/REVIEW-ESCAPES.md` cites `docs/research/03-sources/surrogate-s37-confirm.md`, and §One PR per session cites research
  02 for Alex's Decision 5. Both need an answer before either file goes.
- `.prettierignore` names research 02 and its sources.
- `docs/research/03-sources/ff-harness/launch-ff.sh` still says "Firefox 152" in its second line, and the harness's README
  does not say that `profile/user.js` empties Firefox's list of restricted sites.
- The backlog's `CC-005` PR G still rests on research 01 §PR G, the hook, for the matcher, the protected branches and the
  docs to change with it. Move them or drop them before research 01 goes.

## Checks proposed, for Alex

None.
