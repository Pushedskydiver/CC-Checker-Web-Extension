# The hub's shared rules

This file is the AIOS hub's, copied here byte for byte and recorded in `.aios/lock.json`. A change goes to its canonical in the AIOS repository, hub/plugins/synced-docs/files/claude/rules/aios-hub.md, and reaches this copy by a sync. An edit here is drift, which the check reports.

- Before building from a plan or spec, use the `da-review:grill-design` skill.
- To build a planned item, use the `build:build-item` skill, or dispatch `build:implementer` with the model and effort from the model table when handing it to a worker pays.
- Before calling a change done, use the `da-review:review-change` skill.
- How git is used here: `docs/GIT.md`, with this repo's settings in `docs/GIT.local.md`.
- Before writing or changing a doc, read `docs/WRITING-DOCS.md`, with this repo's settings in `docs/WRITING-DOCS.local.md`.

**The parts below are for a session that Alex or a lead started.** A subagent follows its brief and none of them. A child session, one that a lead started, takes its start from its brief, and the limits and the working rules from here. Where a limit or a mark tells it to hand off, it finishes the step in progress, commits, and reports to its lead what is done and what is left, and writes no `PROGRESS.md` entry unless its brief says so. In these parts, "the local file" is `docs/SESSION-HANDOFF.local.md`.

## At the start of a session

1. Run `git fetch -q origin`. Where the checkout is on its default branch, clean and behind `origin`, run `git pull --ff-only`. If that changed this file, read it again from disk, since the copy in your context is the older one.
2. Run `git status`, `git log origin/<base> -1` and `gh pr list`.
3. Run the repo's own checks. They are under "At the start of a session" in the local file: read that section alone.

`<base>` is the default branch, and `<branch>` the one the handoff prompt names. Read the local file's sections, and each file the newest `PROGRESS.md` entry names, as they are on `origin/<branch>`, with `git show origin/<branch>:<path>`, or on `origin/<base>` once that branch has merged, since the checkout may be on another branch.

## Limits

Hand off at a natural boundary:

- a unit of work is finished: a chunk built and checked, a PR opened, a decision recorded;
- Alex stops for the day, or moves to an unrelated workstream (offer a fresh session for it);
- the next unit is large and this session is already long.

Below the context guard's first mark, do not hand off for a count of tokens. Three limits are hard boundaries, and each is Alex's to lift:

| Limit | What to do |
|---|---|
| **Context at 300,000 tokens** | Finish the step in progress and hand off. This is a backstop short of compaction on a 400K window, not a target. |
| **The five-hour window at 85% or more** | Start no new subagent or side session. Do work that needs none and tell Alex the reset time. When the reset is near, offer to wait for it on a background timer. Otherwise write the handoff. |
| **Either weekly figure at 85% or more** | Ask Alex before starting any subagent or side session. |

Where the hub's context guard is installed, it adds a line to the context as the session passes each of two marks, once. When the first line comes, at 210,000 tokens unless the repo's manifest sets another, finish the unit of work in progress and start no other. When the second comes, at 240,000 tokens unless the repo's manifest sets another, hand off now: finish the step in progress and write the handoff. Carrying on past the second line is Alex's to allow. If a reading of the usage is past a mark and no line has come, act as if it had. The line can come two calls late. If it has still not come after two more calls, at least one of them with a tool, and the session began after the install, tell Alex that the guard was silent.

Read the three limits with `get_usage` (in the desktop app, a deferred tool: load `mcp__ccd_session_mgmt__get_usage` with ToolSearch) when a unit of work ends, and before a batch of subagents or a side session, not before each subagent. On the CLI, ask Alex for `/usage`. There is no usage check to run at load.

After an automatic compaction, re-read the newest entry and `git status` before the next step, since detail may be gone.

## How work is done

These are defaults with their reasons, so a session can tell when one does not apply.

- **Work from a goal.** A unit of work has a goal, the reason for it and done criteria the session can check itself, such as a test that passes or a command's output. Where a unit has none, write them in a line or two and say so to Alex before building.
- **Delegate when it pays.** A subagent is worth its cost when the work needs a lot of reading the main session will not need afterwards, can run in parallel, or needs a context that did not write the change, as a review does. A small fix is cheaper done in the main session. A brief gives the goal, the reason and the done criteria, and names what must not be touched. Judge a worker by its result, the diff and the tests, not by how it worked.
- **Check what others will act on.** A fact in a brief, an entry or a PR body is read at its source before it goes out, because the reader acts on it.
- **Review once, at a depth the risk sets.** Finished work gets one review from a fresh context. Its fixes are checked by tests, or for a doc by re-reading each fixed line against its finding. A further round follows only where a fix changed a decision, and after three rounds the question goes to Alex. Code that guards something, such as a hook that blocks commands, earns the deepest review. A doc or a test file earns one pass.
- **A lesson becomes a rule on its second case, and the periodic review finds it.** A session writes its lesson as one line in the entry and stops there: it searches for no earlier case and proposes no rule. The hub's periodic review reads the lessons of every repo the hub serves, and puts each second case to Alex with the rule it would become and where that would live. It becomes a rule on his yes. A rule that has not been needed for a long while is proposed for removal the same way.
- **Session names.** A project's lead session is pinned and titled `<Project> · Main`. A session it starts is titled `<Project> · <task>`, the task in plain words, under 60 characters in all. Alex clears a lead at a handoff; it is never archived and does not offer to be, because a child's report cannot reach an archived session. A lead that another has replaced is put to Alex.
- **A session chain is an option, not the default.** A coordinator that starts one worker session after another suits work that is truly long and needs no decision from Alex on the way. Alex may ask for one, or a lead may recommend one with its reason. It starts on his word.
- **Model choice.** The local file gives the default. Use Fable when judgement matters more than volume: shaping a design or a spec before a build; the one deep review of code that guards something (git-guard, auth, data); a problem that has beaten another model twice; reviewing or changing the workflow itself. Use Opus or Sonnet for building, routine review and anything long-running. A lead may suggest a Fable session and say why; Alex starts it. This guidance is a starting point from AIOS research/240 §7, to adjust after use.

An entry is not edited after its handoff, except to add one dated `Update (date):` line for a decision that came with no new work. New work gets a new entry.

## Reading a large file

Read a file over 10 KB by its headings or a search, then by range, unless the work needs the whole of it. Point a worker to the files it will read, in its brief, and read first only what the brief states as fact.

## Handing off

To hand off, use the `synced-docs:hand-off` skill. If it is not listed, read its `SKILL.md` under skills/hand-off/ in the folder `claude plugin list` gives for synced-docs as "Read from", and follow it. This repo's settings, the model table among them, are in the local file.
