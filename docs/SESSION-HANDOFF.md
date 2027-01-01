<!-- synced-docs: SESSION-HANDOFF version 15 -->
# Session handoff

**The goal:** a new session can carry the work on from the newest `PROGRESS.md` entry alone, without asking Alex anything he has already decided, and without redoing work that is done.

**Why this doc is short.** Alex does not read `PROGRESS.md`; the next session does. Every line of this doc and of an entry is context the next session pays for before it starts work, so both hold only what that session needs. Version 11 replaced a longer protocol of token triggers, load checks and session data, which left a session a fifth to a third of its soft line for work (AIOS research/240 §2 and §7).

This is the hub's canonical text. Each repo holds a copy, the canonical byte for byte, which the hub's sync records in the repo's `.aios/lock.json`, and its own settings are in `SESSION-HANDOFF.local.md` beside it, which this doc calls the local file. Edit the canonical in the hub, never a copy. "AIOS research/NN" is a record in the AIOS repository's `research/` folder.

## 1. When to hand off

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

## 2. What a handoff consists of

1. **The entry,** in section 4's shape, committed.
2. **Nothing left only in the session.** A decision, a finding or a brief the next session will act on is in a committed file. A chat or a transcript is not a record. A preference of Alex's that should load on its own also goes to memory.
3. **Background work settled.** A background subagent ends with its session: commit its output, or say in the entry that it can be run again and from what inputs.
4. **Cleanup.** Clear this session's scratch, remove its finished worktrees with their local branches, and run the `check-synced-docs` skill, listing any warning under Next. Leave anything a running agent still needs, and say so.
5. **One line to Alex** saying why now, with the local file's prompt as a text block to paste.

An entry is not edited after its handoff, except to add one dated `Update (date):` line for a decision that came with no new work. New work gets a new entry.

## 3. The handoff prompt

It is in the local file, and it is small, because the entry carries the state.

## 4. The entry

Aim for under 40 lines, not counting blank ones (AIOS's Session 269 entry, the first in this shape, has about 35). An entry that needs more is holding something that belongs in a file it can point to.

1. **One bold sentence:** where the work stands.
2. **Decided:** each decision, who made it (Alex or Claude) and where it is recorded. Claude's own calls are marked as Claude's, so Alex can overrule one.
3. **State:** what shipped, by commit or path. Say what was checked and how in a line, and say plainly what was not checked. Git holds the rest.
4. **In flight:** anything running, half done or left uncommitted, and any cleanup skipped.
5. **Next:** an ordered list. A carried item is written by name with a pointer to its scope, never only as "see the earlier entry". Work that is not among the next few steps lives in the project's backlog file, which the local file names, and the entry points to it.
6. **For Alex:** the open questions, each marked as blocking or optional. A fault found in a hub file is never fixed in the copy: it is named here, marked "hub fault", and Alex carries it to the hub.
7. **To start:** what to read first, and the model and effort if they differ from the local file's default. No rule is restated here.
8. **Lesson,** only if something went wrong that could happen again: one line saying what happened. Whether it has happened before is the periodic review's to find (section 6).
9. **One line of data:** the context at handoff, from `get_usage`, and which boundary or limit ended the session.

## 5. Keeping the file small

`PROGRESS.md` holds its three newest entries, in every repo. When a fourth is written, the oldest leaves the file in the same commit, and anything in it still to be done is in the backlog by then. An entry leaves only once it is on the default branch, because a squash merge keeps no copy of one written and removed inside the same PR; until then the file may hold more than three. No repo keeps an archive file. An entry that has left is history, read only when a newer one points to it, and git holds it: in `git log -p -- PROGRESS.md` or, where the repo once had an archive, in that file at the commit the local file names.

## 6. How work is done between handoffs

These are defaults with their reasons, so a session can tell when one does not apply.

- **Work from a goal.** A unit of work has a goal, the reason for it and done criteria the session can check itself, such as a test that passes or a command's output. Where a unit has none, write them in a line or two and say so to Alex before building.
- **Delegate when it pays.** A subagent is worth its cost when the work needs a lot of reading the main session will not need afterwards, can run in parallel, or needs a context that did not write the change, as a review does. A small fix is cheaper done in the main session. A brief gives the goal, the reason and the done criteria, and names what must not be touched. Judge a worker by its result, the diff and the tests, not by how it worked.
- **Check what others will act on.** A fact in a brief, an entry or a PR body is read at its source before it goes out, because the reader acts on it.
- **Review once, at a depth the risk sets.** Finished work gets one review from a fresh context. Its fixes are checked by tests, or for a doc by re-reading each fixed line against its finding. A further round follows only where a fix changed a decision, and after three rounds the question goes to Alex. Code that guards something, such as a hook that blocks commands, earns the deepest review. A doc or a test file earns one pass.
- **A lesson becomes a rule on its second case, and the periodic review finds it.** A session writes its lesson as one line in the entry and stops there: it searches for no earlier case and proposes no rule. The hub's periodic review reads the lessons of every repo the hub serves, and puts each second case to Alex with the rule it would become and where that would live. It becomes a rule on his yes. A rule that has not been needed for a long while is proposed for removal the same way.
- **Session names.** A project's lead session is pinned and titled `<Project> · Main`. A session it starts is titled `<Project> · <task>`, the task in plain words, under 60 characters in all. Alex clears a lead at a handoff; it is never archived and does not offer to be, because a child's report cannot reach an archived session. A lead that another has replaced is put to Alex.
- **A session chain is an option, not the default.** A coordinator that starts one worker session after another suits work that is truly long and needs no decision from Alex on the way. Alex may ask for one, or a lead may recommend one with its reason. It starts on his word.
- **Model choice.** The local file gives the default. Use Fable when judgement matters more than volume: shaping a design or a spec before a build; the one deep review of code that guards something (git-guard, auth, data); a problem that has beaten another model twice; reviewing or changing the workflow itself. Use Opus or Sonnet for building, routine review and anything long-running. A lead may suggest a Fable session and say why; Alex starts it. This guidance is a starting point from AIOS research/240 §7, to adjust after use.
