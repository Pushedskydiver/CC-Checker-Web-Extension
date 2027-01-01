<!-- synced-docs: GIT version 5 -->
# Git conventions

**The goal:** the history says what each change was and why, no work is lost on the way there, and nothing reaches a repo's main branch that Alex has not let through.

This is the hub's canonical text. Each repo holds a copy, the canonical byte for byte, which the hub's sync records in the repo's `.aios/lock.json`. What is the repo's own is in `GIT.local.md` beside it, which this doc calls the local file. Edit the canonical in the hub, never a copy.

The local file says how a change reaches the main branch and which branch that is, lists the commit types, and holds anything only this repo has, such as labels, review tiers, stacked PRs or a deploy flow. A rule here holds unless the local file names it and says why it differs.

## What is enforced

The hub's git-guard hook, where it is installed, sees the commands a Claude Code session runs, and nothing else:

- it denies `gh pr review --approve`, and denies `gh pr merge` unless the repo's default branch grants that merge in its `.aios/manifest.json`, or its merge policy there (`merge`, with `mode` set to `on`) puts every changed file in one low-risk class, CI is green, the base branch's rules hold and a `da-review:da-reviewer` review dispatched by another session passed the head with nothing open; under `observe` it denies and logs what it would have merged;
- it asks before a push to a branch the manifest protects, and before commands that lose work or skip a check;
- in a repo with `.aios/manifest.json`, it denies `gh pr create` until `da-review:da-reviewer` has reviewed the whole branch at its head, its `Reviewed:` line recorded by da-review's hook, and the PR's body file holds that line on a line of its own; it asks where the review is of an earlier commit or holds a caveat, and before a push to an open PR's branch that the review does not cover.

The README of the hub's `git-guard` plugin, in the `aios-hub` marketplace, holds the full list and its limits. Every other rule here is kept by the writer and checked by the reviewer, unless the local file names a hook, a ruleset or a CI job that enforces it.

## Commits

- **The format is the repo's own:** `commitStyle.format` in `.aios/manifest.json`, with the types in the local file. Never carry one repo's format into another.
- **One commit holds one kind of change.** Two unrelated changes get two commits, each with its own type.
- **Copy a gitmoji from the local file's table byte for byte.** Some, such as `♻️` and `⚡️`, carry a trailing U+FE0F that is easily lost, and a commit check or a `grep` compares the exact bytes.
- **Every commit Claude writes ends with a `Co-Authored-By:` trailer** naming the model that wrote it. When a worker on another model made the edits, a second trailer names that model.
- **Never `--amend`.** A follow-up, however small, is a new commit, because a review, a PR or a handoff entry may already cite the old hash, and amending a pushed commit needs a force-push. When a hook fails, fix the cause, stage again and commit again.
- **Pass a multi-line commit message, or a PR body written to its file, through a single-quoted heredoc** (`<<'EOF'`). An unquoted one runs backticks as commands.

## Branches

- **Name:** `type/short-description`, where the type is the commit type of the main change, such as `fix/guard-git-c-push`.
- **Create the branch before the first edit, from the base as it is on the remote** (`git fetch origin` first). A branch cut from another unmerged branch puts both changes in the new PR's diff.
- **Keep it short-lived.** A branch holds one change. Once its PR has merged, its local branch is deleted when the first check under Worktrees holds, whether or not it had a worktree. Whether the remote branch is kept as a record is the repo's call, in the local file.

## Worktrees

One worktree per change when several run at once, and one per reviewer when two review the same PR at once, each a sibling folder of the repo, except those the app makes under `.claude/worktrees/`. Run `git worktree list` first, because another session may already hold the branch.

```bash
git -C <repo> fetch origin
git -C <repo> worktree list
git -C <repo> worktree add -b <type>/<short-description> <path> origin/<base>
```

Keep a worktree until its PR merges. At its handoff, the session that made it removes it, with its local branch, once all of these hold:

- `gh pr view <n> --repo <owner>/<name> --json state,headRefOid` shows `MERGED`, with a `headRefOid` equal to `git -C <repo> rev-parse <branch>`, and to `git -C <path> rev-parse HEAD` where there is a worktree. A branch whose tip is not the merged head may hold work the PR did not merge;
- `git -C <path> status --short --ignored` lists nothing but ignored files that are copies or can be rebuilt, as `node_modules/` can. Removing a worktree deletes its ignored files too, such as a `.env`;
- no background agent is running in it.

Use `git -C <repo> worktree remove <path>`, never with `--force`. Delete the branch with `git -C <repo>` too, not after a `cd`: git-guard asks before deleting a branch that backs an open PR, and looks for that PR in the repo `git -C` names. After a squash or rebase merge `git branch -d` may refuse, since the branch's own commits never reach the base. The first check above is what makes `-D` safe there. A worktree or branch that fails a check is kept and listed for Alex.

## The order of work

A planned change takes four steps, in this order, each by the hub's skill where the repo has its plugin:

1. **Grill** the design, plan or spec before building from it: `da-review:grill-design`.
2. **Build** it: `build:build-item`, run by the `build:implementer` worker or by the session itself.
3. **Review** the finished change: `da-review:review-change`, which takes in the author's own read of the diff and the evidence, and the one fresh-context review the change's risk calls for.
4. **Open the pull request,** where the repo opens one, once the review's findings are settled.

A step is left out only where its skill says the change does not need it. The local file can add a step, such as a second reviewer, and says where it goes.

## Pull requests

- **The repo's own review gate runs before the PR opens.**
- **Where the repo squash-merges with the PR's title** (GitHub's `PR_TITLE` setting), that title becomes the commit on the main branch, so write it in the commit format when the PR opens. `gh pr edit <n> --title "..."` fixes it later with no new commit. Two unrelated changes are two PRs.
- **Write the body to a file first, then open the PR in a command of its own:** `gh pr create --title "..." --body-file <file>`, after at most one literal `cd <folder> &&`. Where git-guard's gate runs, it denies `--body`, `--body-file -`, `--fill`, and a pipe, a redirect or a second command on the same line.
- **The body says what changed and why, what was run and its result, and what is not verified.** Others act on it, so check each claim at its source first. Fill in the repo's template and set its labels when the PR opens. Where the template has no reading order, add one.
- **Alex approves and merges.** A session does neither. The one exception is a merge Alex has granted in the default branch's `.aios/manifest.json`. Never merge through `gh api` or by any other route: git-guard does not catch it, and it is still a merge.

## How Alex reads a PR

- **In this order:** Alex's own intent line, the reading order, the diff, and only then the AI review. Reading the AI's view first anchors the read of the diff.
- **In one sitting:** about 60 minutes and 400 lines at most, stopping and resuming rather than speeding up. Split a change that would run past that before its PR opens, where it splits cleanly.
