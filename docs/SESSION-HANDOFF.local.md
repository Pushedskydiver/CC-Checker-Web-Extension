# Session handoff: CC-Checker's settings

The local half of [SESSION-HANDOFF.md](SESSION-HANDOFF.md), which is the AIOS hub's core, copied byte for byte and
recorded in `.aios/lock.json`. The core calls this the local file, and what is here applies to CC-Checker only. A
change to the core goes to the hub's canonical, `hub/plugins/synced-docs/docs/SESSION-HANDOFF.md` in the AIOS
repository, and reaches the copy by a sync. The protocol this replaced on 22 December 2026 is
`git show dd868ca:docs/SESSION-HANDOFF.md`.

## Limits

The core's section 1, unchanged (Alex, 22 December 2026).

## Handoff prompt

```text
Continue CC-Checker-Web-Extension.
1. Run git fetch, then read the newest entry of PROGRESS.md: git show origin/<branch>:PROGRESS.md. Follow its "To start".
2. Read docs/SESSION-HANDOFF.md and docs/SESSION-HANDOFF.local.md as they are on origin/<branch>, and apply them to this session too.
3. Then carry on with the Next list. Ask me only what the entry marks as mine to decide.
```

The handing-off session fills in `<branch>`: the branch the entry is on, or `main` once its PR has merged.

## At the start of a session

Run these first, so the entry is read against the repo as it is:

- `git status --short`;
- `git log --oneline -5 origin/main`, against the entry's own end state;
- `gh pr list`;
- the remote branches (`git branch -r`), and `git worktree list`;
- the pre-push suite (`AGENTS.md` §Commands).

Then:

- **A handoff written before its PR merges is stale within minutes.** These checks say what has merged since. A
  hedge that a merge has overtaken ("unless Alex has merged…") is corrected in the new entry, not in the old one.
- **No review runs on a PR after it has merged** (Alex, 29 September 2026). A handoff that merged unreviewed stays
  unreviewed, and the next session corrects its stale lines in its own entry.
- **A step that names no rule and no decision by Alex deserves a question before it is followed.** One post-merge
  review (#77) was copied forward by three handoffs until it read as a rule, though no rule document held it.

## One PR per session

Each session has one PR: the archive move is its first commit, and the handoff entry its last (Alex's Decision 5,
`docs/research/02-workflow-optimisation.md`).

- Push the branch after the archive commit, so a session that stops before its handoff loses nothing.
- **Where the PR's one review comes in.** git-guard denies `gh pr create` until `da-review:da-reviewer` has reviewed
  the whole branch, so the PR opens after the review, not after the archive commit. Write the entry before the review
  where you can, so that the review covers it. An entry committed after it needs no second review: git-guard asks, and
  the answer is Alex's.
- Where a limit in the core's section 1 forbids the review's subagent, push the branch, put it in the prompt's
  `<branch>`, and say under In flight that the PR is still to be opened.
- A session that starts while the last entry's PR is still open cuts from that PR's head
  ([GIT.local.md](GIT.local.md) §What needs a PR).

## The entry

The core's section 4, under the heading `## Session <N> — <date> (<CC-n>: <headline>)`, newest first.

- **State says both "merged" and "uploaded to the Web Store"**, or that neither happened. They are different: a merge
  publishes nothing ([DEVELOPMENT.md](DEVELOPMENT.md#merged-is-not-published)).
- Entries up to Session 37 are in an older shape and may hold `~~struck~~` reasoning, kept as record.

## The backlog and the archive

The backlog is [BACKLOG.md](BACKLOG.md). Docs cite its lettered decisions by letter, so a letter is never reused.

The archive is [`docs/history/SESSIONS.md`](history/SESSIONS.md). An entry moves there verbatim, as the core says. Its
table holds the sessions archived before 22 December 2026, one line each, whose full text is in git.

**One override of the core's section 5.** The oldest entry leaves in the session's first commit, not in the commit that
writes the fourth, so `PROGRESS.md` holds two entries while a session works and three at its end. The reason is the
rule below, which needs one commit whose parent still holds the entry.

**Repoint each citation of an archived entry's content** to `git show <sha>^:PROGRESS.md`, where `<sha>` is the
session PR's first commit on `main`: its merge commit or its first branch commit under the merge-commit button, its
first commit there under rebase or squash. That parent still holds the entry under any merge button. Never use a branch
hash, which a rebase re-hashes.

## Model and effort

The default for a session is Opus 5.6 (`claude-opus-5-6`) at `high`. Opus 5.6 and Sonnet 5.6 both default to `medium`
in Claude Code (AIOS research/244 C2), so the effort is stated too. An entry names another only with its reason.

| Work                                                                            | Model    | Effort |
| ------------------------------------------------------------------------------- | -------- | ------ |
| Research, plans, orchestrating a change through review                          | Opus 5.6 | high   |
| Building a planned item: `build:implementer`, with these as dispatch parameters | `sonnet` | high   |
| The Firefox and Safari ports' design judgement, where the evidence conflicts    | Fable    | high   |
| Mechanical: a Dependabot merge, a count sweep                                   | Sonnet   | medium |

Pinned workers keep their pins, so dispatch one with no `model`: this repo's `copilot-surrogate`, and the hub's
`da-review:da-reviewer`. The skill that dispatches `da-reviewer` says when to raise its effort.
