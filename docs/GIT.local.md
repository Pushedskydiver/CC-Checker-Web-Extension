# Git conventions: CC-Checker's settings

For whoever commits, opens a pull request or releases here. The core, [GIT.md](GIT.md), is changed in the AIOS hub.

## How a change reaches `main`

By a pull request into `main`. Alex merges it ([Who merges](#who-merges)), which publishes nothing
([Releases](#releases)).

## What actually enforces any of this

- **Branch protection on `main`** requires a pull request and a green `Lint, build, e2e` (`ci.yml`'s job `quality`). It
  requires no approving review and no up-to-date branch, and blocks force-pushes and deletion.
- **git-guard** (the core's "What is enforced") sees Claude Code sessions on Alex's Mac alone. The merge policy in
  `.aios/manifest.json` is at `observe`, which merges nothing.
- **Nothing checks a commit subject, a branch name or a PR title.**

## Branch strategy

### Naming

`<type>/CC-<n>[-short-slug]`, the type from the [table](#types).

### Ticket keys

Only Alex assigns one. The sibling web app numbers its own `CC-<n>` keys, so the same key there is other work.

- `CC-001`: the 2024 refactor. `CC-002`: the rgb options, then the move to Vite. `CC-003`: the APCA experiment.
- `CC-004`: code quality, and Dependabot's config. `CC-005`: the port of the PCR Formulation workflow.
- `CC-006`: the workflow research, the AIOS hub's adoption, and each sync of its files.
- `CC-007`: the Firefox and Safari ports, one key for both. `CC-008`: the docs trim.

### Live branches

- **`feat/CC-003-apca-3` and `chore/CC-004-copy-to-clipboard-4` are unmerged and stay.** Do not delete them.
- **`dependabot/*` is the bot's.** Never commit to one: comment `@dependabot rebase` or `@dependabot recreate`.

### What needs a PR

Everything, a small doc fix too: no doc here changes so often that a PR costs more than the reasoning it keeps.

One exception to the core's rule against cutting from an unmerged branch: a session that starts while the PR with the
last `PROGRESS.md` entry is open cuts from that PR's head, with that branch as its base, since a branch from `main` would
lack the entry and conflict with it. If the branch comes to hold a hand-resolved merge of `PROGRESS.md`, tell Alex that
it needs the merge-commit button: a rebase meets the conflict again.

## Commit messages

The format is in `AGENTS.md` §Commit format.

### Types

| Type       | Gitmoji | Use for                                   |
| ---------- | ------- | ----------------------------------------- |
| `feat`     | ✨      | New capability                            |
| `fix`      | 🐛      | Bug fix                                   |
| `chore`    | 📦      | Maintenance, dependencies                 |
| `refactor` | ♻️      | Restructuring, no behaviour change        |
| `docs`     | 📝      | Documentation only                        |
| `style`    | 💄      | Formatting, no behaviour change           |
| `test`     | ✅      | Tests only                                |
| `ci`       | 👷      | `.github/` workflows and `dependabot.yml` |
| `build`    | 🔧      | Vite, TypeScript and lint config          |
| `perf`     | ⚡️      | Performance                               |

- **A more specific gitmoji may replace the default:** 🔥 to remove files, ⬆️ for a dependency bump, 🙈 for `.gitignore`.
- **A security fix is a `fix`, and a removal is a `chore` with 🔥.**
- **No scope.** The ticket key has its place, so name the context (`content.js`, `src/`) in the description.
- **Say what broke or what was added,** not `Update <thing>`.
- **Leave Dependabot's subjects and `Revert "…"` as they are.**

### Bodies

Why, what it cost, and what was tried and was wrong, which tells the next reader what plausible fix to distrust. Wrap at
80 columns. For `public/app/*.js` or the manifest, say whether it was run in a real Chrome (build, load unpacked, click
the toolbar) or only by the e2e suite, which cannot grant `activeTab` and never sees the error popup.

A mistake in a committed message is corrected in the PR body.

## Pull requests

### Title

A commit subject's format. A merge commit or a squash puts the PR's title and body on `main`. A rebase uses neither.

### Body

What each heading of `PULL_REQUEST_TEMPLATE.md` wants:

- **Kind of change:** the commit type and the ticket key.
- **Tests:** the cases added or changed, or why none. `docs/TESTING.md` lists what the suite cannot reach.
- **Summary:** why this shape and not the obvious one, what was tried and was wrong, and a reading order. Then the
  reviewer's `Reviewed:` line, on a line of its own and outside any comment, each finding with what became of it, and who
  checked the fixes.
- **Breaking change:** what an installed user would notice: a permission, `minimum_chrome_version`, a `localStorage` key.
- **Other information:** Node and Chrome versions, the pre-push suite's result, and that the merge publishes nothing.

### Labels

None to set. Whether to adopt any is Alex's open question ([BACKLOG.md](BACKLOG.md)).

### Who merges

Alex merges human PRs. No session merges, approves or comments on one. The one exception (Alex, 11 September and
16 December 2026) is a Dependabot PR with a green `Lint, build, e2e`, by the command in `AGENTS.md` §PR workflow.

- Run it from the checkout, with no `cd` before it. git-guard first checks the live PR against `gitGuard.merges` in
  `main`'s `.aios/manifest.json`, and a denial says why. Read the job's log before you run it: green proves that it ran,
  not that it covers the bump.
- **These go to Alex:** a denial, a refusal by Claude Code's own permission check, a red run, a conflict Dependabot cannot
  rebase, and a major that `.github/dependabot.yml` holds back. Never look for another way round.
- When a change makes an indirect dependency direct, ask what its next major does to the code that calls it: Dependabot
  will offer that major, and it can merge green.

## Merge strategy

All three buttons are on, and Alex picks one for each PR. He named rebase the default on 17 September 2026, but
every PR since #71 on 27 September has been a merge commit: decision (h) in [BACKLOG.md](BACKLOG.md).

- **Rebase** replays each commit onto `main`, with its own body and a new hash.
- **A merge commit** keeps the branch's commits and hashes, under one with the PR's title and body.
- **Squash** makes one commit with the PR's title and body, and drops the branch commits' own, so it is not the only
  button. If `git log --oneline main` stops reading as a list of changes, turn off both others.

Cite a PR's number, not a branch's hash, in anything that outlives the branch. Only a merge commit keeps the hash.

### After the merge

GitHub deletes the remote branch. To keep one as a record, say so in the PR body: "Restore branch" on its page brings it
back.

Where a local branch's tip is not the merged head, say what has not landed when you list it for Alex:

```bash
git cherry origin/main <branch>           # "-" has an equivalent on main, "+" does not
```

Look at each `+` before deleting anything, and never script the deletion: one mistyped argument loses unmerged work.
`git diff` against `main` cannot tell you, since it differs once a later PR touches the same files.

Then run `npm ci` and the pre-push suite on the updated `main`, a combination no branch's run has checked.

## Releases

The steps are in [DEVELOPMENT.md](DEVELOPMENT.md#merged-is-not-published). Only here:

- **The published version** is on the
  [public listing](https://chromewebstore.google.com/detail/colour-contrast-checker/nmmjeclfkgjdomacpcflgdkgpphpmnfe).
- **Tag the commit the zip was built from, not the merge,** once the store accepts the upload.

```bash
git tag -a v<version> <sha> -m "Chrome Web Store <version>"
git push origin v<version>
```

## Blast-radius docs

The files in `AGENTS.md` §Process directives, "Policy-adjacent edits", less the hub's copies. Alex reads the substance of
a change to one, whatever its size, since no other human reviews it.
