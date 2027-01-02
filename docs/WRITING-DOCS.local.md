# Writing docs: CC-Checker's settings

The local half of [WRITING-DOCS.md](WRITING-DOCS.md), which is the AIOS hub's core, copied byte for byte and recorded
in `.aios/lock.json`. The core calls this the local file, and what is here applies to CC-Checker only. A change to the
core goes to the hub's canonical, `hub/plugins/synced-docs/docs/WRITING-DOCS.md` in the AIOS repository, and reaches the
copy by a sync.

## Docs that are not Claude's

The repo is public, and these are for people outside it, so each is written and checked as one of the core's "Docs Alex
reads":

- **`README.md`** is for the extension's users, and for anyone who wants to build it or contribute.
- **`CODE_OF_CONDUCT.md`, `PULL_REQUEST_TEMPLATE.md`** and the issue template in `.github/ISSUE_TEMPLATE/` are for
  contributors.

## Where this repo differs from the core

- **Rule 8, for code style only.** `CONVENTIONS.md` may hold a rule that rests on judgement, such as when a comment
  earns its length, because rewording it so that it can be ticked would lose what it asks for. Every other rule must
  be one that can be checked (Alex, 28 December 2026).

Nothing here keeps its history. That covers `docs/research/` too, and struck-through text: "I'm happy for docs to be
trimmed even if history is lost" (Alex, 28 December 2026). A research record goes once its work is finished, its answer
is in a live doc with the reason, and nothing still runs or loads it. Alex approves the list first (the core's rule 4).

## What the rules use here

- **Rule 10's backlog** is [BACKLOG.md](BACKLOG.md). The next few steps are in `PROGRESS.md`'s newest entry.
- **Two places still go against the core,** both in `SESSION-HANDOFF.local.md`, and the core's rule holds. §The entry
  says that struck text is kept ([BACKLOG.md](BACKLOG.md), decision (u)). §The context guard's two marks overrides a
  sentence that the core no longer has.
- **The one size cap** is the instruction-file budget, in `AGENTS.md` §Process directives with the command that counts
  it.
- **What goes in which file** is in [CONVENTIONS.md](CONVENTIONS.md) §Where a thing gets written down, and which file
  owns a fact (rule 3) is in [DEVELOPMENT.md](DEVELOPMENT.md) §State-surface ownership.
- **What to check in a doc before its review** is in [SELF-REVIEW.md](SELF-REVIEW.md) §Before you write the word
  verified and §Claims and consistency.

## This repo's own rules

- A citation names a section, not a line number.
- Prose uses British spelling. Code identifiers keep their existing `color` spelling.
