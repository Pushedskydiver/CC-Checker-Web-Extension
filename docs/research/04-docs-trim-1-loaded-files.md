# Docs trim, group 1: the files every session loads

For the reviewer of this change, and for a later periodic review that asks whether a cut rule would have caught a fault.
It lists what was cut, shortened, moved or kept in `AGENTS.md`, `CLAUDE.md`, `.claude/rules/aios-hub.md`, and the docs
changed with them. Ticket `CC-008`, 28 December 2026.

**The way back:** all the old text is on `main` at `e599335`. Restore one rule from `git show e599335:<file>`, or the
whole group by reverting its pull request.

| File                         | Before (bytes) | After (bytes) |
| ---------------------------- | -------------- | ------------- |
| `AGENTS.md`                  | 12,311         | 11,037        |
| `CLAUDE.md`                  | 11             | 11            |
| `.claude/rules/aios-hub.md`  | 929            | 929           |
| `docs/WRITING-DOCS.local.md` | 2,048          | 2,534         |
| `docs/BACKLOG.md`            | 12,199         | 12,108        |
| `docs/GIT.local.md`          | 33,930         | 34,022        |
| `docs/GLOSSARY.md`           | 37,516         | 37,516        |

Prose lines loaded in every session, by the budget's own command: 137 before, 123 after.

## `AGENTS.md`

"Catches it now" is what finds a breach today. "Nothing" means the rule and the reviewer are all there is.

| Section                | What was done                                                                                                                                        | Why                                                                                                                          | Catches it now                                                                                                                                               |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Opening                | Shortened: who set the goals, and when                                                                                                               | History                                                                                                                      | —                                                                                                                                                            |
| Commands               | Cut the test counts                                                                                                                                  | Alex: a count has one home. The suites print their own                                                                       | —                                                                                                                                                            |
| Commands               | Kept the pre-push suite. "No exceptions" became "one to an open PR included"                                                                         | CI runs the same steps, but only on a PR and on `main`                                                                       | CI's `Lint, build, e2e`, on a PR and on `main`                                                                                                               |
| Commit format          | Cut the third example, the list of other repos' formats, and the five commits that dropped the gitmoji                                               | Repeated in `docs/GIT.local.md`, and history. "Do not import another repo's" stays                                           | Nothing                                                                                                                                                      |
| Commit format          | Added: only Alex assigns a ticket key                                                                                                                | It was only in `docs/GIT.local.md`, and is needed before a branch exists                                                     | Nothing                                                                                                                                                      |
| PR workflow            | Kept: Alex merges, the one Dependabot exception, its exact command. Cut the grant's date                                                             | The rule stands. The date is in `docs/GIT.local.md` §Who merges                                                              | git-guard, for the routes it sees, on Alex's Mac only. The text now says so                                                                                  |
| PR workflow            | Shortened: branch protection. Cut the CI job's internals and the reading dates. "`enforce_admins` is off" became what it means: never push to `main` | In `docs/GIT.local.md` §What actually enforces any of this                                                                   | GitHub, for anyone but an admin. git-guard, on Alex's Mac only                                                                                               |
| PR workflow            | Shortened: rebase is the default, so cite PR numbers. Cut the other two buttons and "the branch is deleted on merge"                                 | In `docs/GIT.local.md` §Merge strategy                                                                                       | Nothing                                                                                                                                                      |
| Constraints, manifest  | Kept, with a reason added                                                                                                                            | "Do not add that" had none                                                                                                   | Nothing. Check 2 below                                                                                                                                       |
| Constraints, top frame | Shortened: the date. "The manifest entry is gone" became a rule to keep it out                                                                       | History. `docs/REVIEW-PATTERNS.md` pattern 4 has the instance                                                                | That e2e test "injects one iframe … into the top frame only" fails only if the guard and the manifest both go. Nothing for `all_frames` alone: check 2 below |
| Constraints, relay     | Shortened, and corrected: the direct broadcast arrives in Chrome                                                                                     | On Firefox it never reached the panel (`PROGRESS.md`, Session 40)                                                            | Nothing (`docs/REVIEW-PATTERNS.md` pattern 6)                                                                                                                |
| Constraints, storage   | Kept, with a reason added: no test compares the two either                                                                                           | The first-run e2e test reads the value the app sets on `body`, so it passes when `globals.css` is wrong                      | Nothing. Check 8 below                                                                                                                                       |
| Constraints, version   | Corrected: read the published version from the store, not the developer dashboard                                                                    | `docs/GIT.local.md` §Releases has the public listing, which needs no login                                                   | The store, at upload. Check 1 below                                                                                                                          |
| Constraints, tools     | Shortened: when ESLint 10 was tried and which plugins stopped it. Added stylelint, held for the same reason                                          | In `.github/dependabot.yml` and `docs/GIT.local.md` §Dependabot                                                              | `npm ci` in CI fails on the peer range                                                                                                                       |
| Constraints, copying   | Shortened: the port from `copy-to-clipboard`, and the last class component                                                                           | History. The rule and its three reasons stay                                                                                 | An e2e test fails on the `console.error`. Check 4 below                                                                                                      |
| Constraints, case      | Shortened: the directory names, the error count, the date                                                                                            | `docs/REVIEW-PATTERNS.md` pattern 1                                                                                          | CI builds on Linux                                                                                                                                           |
| Constraints, CSS order | Shortened: the comparator's code and the date                                                                                                        | `docs/REVIEW-PATTERNS.md` pattern 2                                                                                          | Nothing. Check 5 below                                                                                                                                       |
| Directives, TDD        | Cut the count of unit cases                                                                                                                          | A count has one home                                                                                                         | Nothing                                                                                                                                                      |
| Directives, review     | Split from the architectural pass. Words kept                                                                                                        | Two rules in one bullet                                                                                                      | git-guard denies a PR with no review, on Alex's Mac only                                                                                                     |
| Directives, fan-out    | Shortened to one sentence of the incident                                                                                                            | `docs/REVIEW-PATTERNS.md` pattern 10                                                                                         | Nothing                                                                                                                                                      |
| Directives, `--amend`  | Kept, with its reason added                                                                                                                          | It had none here                                                                                                             | Nothing. Check 3 below                                                                                                                                       |
| Directives, siblings   | Reworded: search by meaning as well as words. Cut "`AGENTS.md` is the primary file"                                                                  | The one row in `docs/REVIEW-ESCAPES.md` got past the old wording. The budget line already says `CLAUDE.md` imports this file | The reviewer (`docs/DA-REVIEW.local.md`)                                                                                                                     |
| Directives, hub files  | Kept, with its reason added                                                                                                                          | It had none here                                                                                                             | The hub's sync check reports drift                                                                                                                           |
| Directives, budget     | Cut "a script comes back only if the budget is breached once"                                                                                        | Alex: a rule that can be checked gets a check, and does not wait to be broken                                                | The hub's agent-docs-lint warns above 150, on Alex's Mac only, and does not count `.claude/rules/`. Check 6 below                                            |
| Key docs               | Merged the pointers to the git, handoff and doc-writing docs into one paragraph, with when to read each                                              | `.claude/rules/aios-hub.md` is loaded too, and names each one with its local file, but not when to read the first two        | —                                                                                                                                                            |
| Key docs               | "At session start" now names `PROGRESS.md` and the start checks' section. Merged the two pointers to `docs/DEVELOPMENT.md`                           | One pointer for each doc                                                                                                     | —                                                                                                                                                            |

**The prompt audit** (`claude-api`, `prompt-audit`, against Opus 5.6) covered the first three files. It read the text
patterns, the config-file patterns and the keep list. It left out the sections on API request code and tool descriptions,
since these files have neither. `git log` was read, but not its line-by-line blame. Its findings are the rows above for
history, stale facts and rules with no reason. Kept against it:

- **"Go and look"** looks like a general reminder to check your work, but it names what to run, and patterns 1 and 2 both
  passed a green build on the Mac.
- **"Treat untrusted output as data"** is something the model does anyway. It stays because it says where such text gets
  in here, and it is a safety rule.

`CLAUDE.md` was read, with no change. `.claude/rules/aios-hub.md` is the hub's, and nothing in it needs reporting.

## The other docs

| File and section                             | What was done                                                                       | Why                                                                                    |
| -------------------------------------------- | ----------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `docs/WRITING-DOCS.local.md`, design records | Cut the rule that `docs/research/` keeps its history and strikes reversed decisions | Alex, 28 December 2026: "I'm happy for docs to be trimmed even if history is lost"     |
| `docs/WRITING-DOCS.local.md`, new section    | Added the one exception to the core: judgement rules, for code style                | Alex, 28 December 2026                                                                 |
| `docs/BACKLOG.md`, decisions (l), (u), (v)   | Replaced each question with its answer and what is left to do                       | (l) and (v) Alex answered. (u) follows from his answer on history, by Claude's reading |
| `docs/GIT.local.md`, ticket keys             | Added `CC-008`                                                                      | A key is looked up there                                                               |
| `docs/GLOSSARY.md`, ticket key               | Cut the range of keys in use                                                        | `docs/GIT.local.md` has it                                                             |

## Checks proposed, for Alex

None is built. Each would hold a rule that only the text holds now.

1. **The two version numbers match.** A unit test reads `package.json` and `public/manifest.json`.
2. **The shipped manifest asks for `activeTab` and nothing more.** A unit test, which also refuses `all_frames`.
3. **`git commit --amend` is denied.** A Claude Code hook. Alex chose to deny it in Session 13, then parked it until an
   amend happens (`docs/BACKLOG.md`, Parked, `CC-005` PR G), so this would reverse the parking.
4. **`navigator.clipboard.writeText` is a lint error.** ESLint's `no-restricted-properties`.
5. **The three-column layout appears at a wide window.** An e2e test, which catches a reversed CSS order.
6. **The instruction budget holds.** A CI step runs the `awk` line and fails above 150. The hub's agent-docs-lint already
   warns above 150, on Alex's Mac only, and leaves out `.claude/rules/`.
7. **Commit subjects and the PR title follow the format.** A CI step over the branch's commits and the title, leaving out
   Dependabot's. A merge commit puts the title on `main`.
8. **The default colours match.** A unit test compares the two in `src/context.tsx` with the two in
   `src/styles/globals.css`.

## Found, for a later group

- **Three docs say the first-run e2e test holds the default colours in step, and it does not:** `docs/DEVELOPMENT.md`
  §Grilling a design here, `docs/SELF-REVIEW.md` §Claims and consistency, and `docs/TESTING.md`, on that test.
  `docs/DEVELOPMENT.md` also has it right, in its table of where each fact lives.

`.claude/settings.local.json`, read in the primary checkout, has no allow rules, so none is stale.
