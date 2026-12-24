# The hub's shared rules

This file is the AIOS hub's, copied here byte for byte and recorded in `.aios/lock.json`. A change goes to its canonical in the AIOS repository, hub/plugins/synced-docs/files/claude/rules/aios-hub.md, and reaches this copy by a sync. An edit here is drift, which the check reports.

- Before building from a plan or spec, use the `da-review:grill-design` skill.
- To have a planned item built, dispatch `build:implementer`, with the model and effort from the model table.
- Before calling a change done, use the `da-review:review-change` skill.
- How git is used here: `docs/GIT.md`, with this repo's settings in `docs/GIT.local.md`.
- How a session hands off: `docs/SESSION-HANDOFF.md`, with this repo's settings, the model table among them, in `docs/SESSION-HANDOFF.local.md`.
- Before writing or changing a doc, read `docs/WRITING-DOCS.md`, with this repo's settings in `docs/WRITING-DOCS.local.md`.
