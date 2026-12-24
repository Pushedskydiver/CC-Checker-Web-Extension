<!-- synced-docs: WRITING-DOCS version 1 -->
# Writing docs

**The goal:** every doc has a reader, tells them what is true now, and is easy for them to use. Read this before writing or changing a doc.

This is the hub's canonical text. Each repo that takes it holds a copy, the canonical byte for byte. What is the repo's own is in `WRITING-DOCS.local.md` beside it, which this doc calls the local file. Edit the canonical in the hub, never a copy.

The local file names each doc that is not Claude's and whose it is, and where rule 10's unbuilt work goes. Where the repo has them, it also names the design records that keep their history, its cleanup doc and its size caps. A rule here holds unless the local file names it and says why it differs.

Alex approved these rules for AIOS on 2026-12-22 and for the hub on 2026-12-23. Why each is here is in the draft he approved, AIOS's `spikes/docs-audit/rules-draft.md`.

## Every doc

1. **It has one reader,** Claude or Alex, and its first lines say what it is for. A doc that both need is written for Alex.
2. **It says only what is true now.** An old answer is replaced, not struck through beside the new one. How we got there stays in git or in a research record.
3. **Each fact has one home.** Every other doc links to it.
4. **A doc nobody opens is deleted.** Git keeps it. That covers a brief, a review or a check once its work is done.

Alex approves the list before a doc is deleted under rule 4. A session's own scratch needs no approval: the handoff clears it. Where the local file names a cleanup doc, its safety rules hold too.

## Docs Claude reads

A doc is Claude's unless this doc or the local file names it as another reader's.

5. **Load only what the moment needs.** What every session needs is always loaded. Everything else is a separate doc, with a pointer that says when to open it.
6. **Give the goal, the reason and how to tell it is done.** Steps only where the order matters.
7. **Leave out what Claude can see for itself** in the code, a tool's own help or another loaded file.
8. **Write a rule so that it can be checked.** "Run `npm test` before committing", not "test your work".
9. **A rule with no exceptions becomes a hook,** where one can catch it. The doc keeps the reason.
10. **No plans in a rules doc.** What is not built yet goes in the backlog.

## Docs Alex reads

These are a list or draft he is asked to approve, the answer at the top of a research record, where the repo keeps them, and each doc the local file names as his. A doc whose reader is neither Claude nor Alex, such as a page for a product's users, is named in the local file, and is written and checked as one of these.

11. **The answer comes first,** then the detail.
12. **No code without its meaning.** "The hosting decision (T2)", not "T2".
13. **Short sentences, everyday words.** Split a sentence that passes 25 words. Keep a paragraph to five sentences at most.
14. **One idea in each table cell or bullet.** An explanation goes in a paragraph.
15. **Who decided and when is said once per section,** not inside the sentence.
16. **One page does one job.** It explains, gives steps, or is looked things up in.
17. **Headings say what is under them,** so that skimming them gives the gist.

## How each is checked

- **A doc Claude reads:** its review asks what is false, repeated, history, or not needed by that reader.
- **A doc Alex reads:** a fresh context that has seen nothing else answers three questions a reader would bring, from the page alone. Alex has the last word on whether it is easy to read.
- **When:** when a doc is written or changed.

## What is let off

Rule 2 does not apply to a design record that the local file names as keeping its history. The local file says how a reversed decision is marked there.
