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

## Design records that keep their history

`docs/research/`, whose three proposals each open by saying they are a record, not instructions. A reversed decision
there is struck through, with what replaced it beside it, as Decision 1 in
[02-workflow-optimisation.md](research/02-workflow-optimisation.md) is.

## What the rules use here

- **Rule 10's backlog** is [BACKLOG.md](BACKLOG.md). The next few steps are in `PROGRESS.md`'s newest entry.
- **Five rules here that go against the core** wait for the docs trim: [BACKLOG.md](BACKLOG.md), decision (v). Until
  then the core's rule holds.
- **The one size cap** is the instruction-file budget, in `AGENTS.md` §Process directives with the command that counts
  it.
- **What goes in which file** is in [CONVENTIONS.md](CONVENTIONS.md) §Where a thing gets written down, and which file
  owns a fact (rule 3) is in [DEVELOPMENT.md](DEVELOPMENT.md) §State-surface ownership.
- **What to check in a doc before its review** is in [SELF-REVIEW.md](SELF-REVIEW.md) §Before you write the word
  verified and §Claims and consistency.

## This repo's own rules

- A citation names a section, not a line number.
- Prose uses British spelling. Code identifiers keep their existing `color` spelling.
