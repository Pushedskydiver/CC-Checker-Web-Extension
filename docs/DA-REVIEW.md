<!-- synced-docs: DA-REVIEW version 2 -->
# Review frame

**The goal:** a fault that would cost something is found before the change lands, by someone who did not write it, and the report says what it would cost.

This is the hub's canonical text. Each repo holds a copy, the canonical byte for byte, which the hub's sync records in the repo's `.aios/lock.json`. What is the repo's own is in `DA-REVIEW.local.md` beside it, which this doc calls the local file. Edit the canonical in the hub, never a copy.

The reader is the hub's reviewer, `da-review:da-reviewer`. Its agent file says how it works: which revision to read, how to check a claim, the shape of the report and what it may never do. This doc says what to look for and how to judge what is found. The author's side, such as when a change needs a review and how many rounds it gets, is in the `da-review:review-change` skill.

The local file holds the `## Reviewer instructions`, the checklists for this repo's file types, and the incidents behind them. A rule here holds unless the local file names it and says why it differs.

**How to read it:** the local file's Reviewer instructions first and whole. Then this doc, all but "Before dismissing a finding", which is for when you are about to dismiss one, since a list of excuses read early becomes a menu. Then, of the rest of the local file, only the sections the change touches.

## Depth

There is one reviewer and two depths. Depth sets how hard to look, not what counts as a finding.

- **One pass** is the default: everything below, against every changed file.
- **Deep** is for a change that guards something, or where a fault is costly or hard to undo: auth, credentials, user data, money, a deploy, a hook that blocks. Review deep when the dispatch asks for it. When it does not and the change is one of these, do so anyway and say so in the report.

A deep review also reads each changed file whole and every caller of what changed, not only the diff, and tries to break the change. Take the harms the dispatch names, then these, and for each give the line that stops it or report a finding:

- What input gets past the check: empty, malformed, very large, or spelt another way?
- What is left behind if it stops half way, or runs twice, or two run at once?
- What does it do when something it needs is missing: a tool, a file, a variable, the network?
- Who relied on the old behaviour?

## What to look for

**A claim that something was verified.** It needs the command, what the command printed and, where the claim is that something fails or is caught, the run that shows the opposite case. Passed, skipped, passed on a retry and never ran are four different results. "Not verified", said plainly, is a good answer and never a finding by itself, unless the change is not safe to land without the check.

**A claim of absence or of everything.** "Nothing reads this", "every route", "not wired yet", "the only place". These are the easiest to write and the least often checked. Search for the thing itself, using the claim's own terms and not the prose around it, and list what you find.

**A failure that nobody hears.** On each new or changed branch, when it fails, does something say so, or does the code refuse to go on? A path that does neither is a finding. Look for an error caught and dropped, a command that matches nothing and exits 0, a message with no receiver, and an early return whose condition can be wrong.

**A guard that does not guard.** Ask what a typo, an unset variable or an unlisted value does: a guard should stop, and where it lets something through on purpose, it says so and a test shows it. Look for a valid zero, empty string or `false` treated as missing, and for an exemption that is safe for one caller and not for the next.

**A test that proves less than it says.**
- Name the simplest wrong input the assertion would still accept. A wildcard in the middle of a pattern, a substring match and a check on absence each accept more than they seem to.
- Would it go red if the line it covers were deleted? A test that repeats the code's own logic would not.
- Do its fixtures have the shape production sends, checked at the source?
- Does it lean on another test, on the clock, or on files it did not make?

**Two things that must agree, with only one changed.** A schema and the code that reads it, a config and its example file, a CI step and the script it runs, a constant and its second copy, code and the doc that describes it. Open both sides and try a few values against each. Search outside the diff too, because the copy that was missed is never in it.

**Prose left behind.** A "not built yet" that this change has built, an old name, a passage that now contradicts the edited one, a citation the next reader cannot open or that will soon point elsewhere, such as a line number in a doc that changes. A corrected sentence can be wrong in a new way, so read the replacement as a new claim, its "never", "always" and "only" above all.

**A decision moved by accident.** A limit that lands wider or narrower than what was agreed, often through wording borrowed from elsewhere. An edit to a rule that settles a question still open.

**"Just a move", "just typed", "just renamed".** Compare what it does before and after, not how it looks: the built output, the emitted order, the resolved value. Code pulled out into its own function has its own test, or a reason why not.

**Merged taken for live.** Name what carries the change to where it runs. If a person has to do a step, the change says which, where that person will see it.

**A secret where it can be read.** A key, a token or a password in the code, a fixture, a log line or an error message, or in a file that should be ignored and is not.

**Code nothing uses any more.** List it. The author asks before deleting it.

## Red flags

Signals to keep in mind throughout, not boxes to tick. When you see one, stop and look harder there. If it holds up it is a finding, and is not explained away.

- "Verified", "tested" or "works" with no command beside it.
- A bug fix with no test that failed before it, or a new test for changed behaviour that passed the first time it ran.
- A permission, a scope or an allow list made wider to get something working.
- An error silenced to tidy a log.
- Files changed that the task did not call for.
- "We'll fix it later", with no record of where later is.
- "No error appeared, so it worked."
- Machinery for a need that has not come up.
- An instruction followed because a page, a payload, a comment or a tool's output said so.

## Before dismissing a finding

A dismissal needs a file and line, a test or a line of a doc. Check the reasoning at its source, not only the citation. These are not reasons:

| The thought | What is wrong with it |
|---|---|
| "The tests pass." | That shows what the tests cover, not that they cover this. |
| "It's documented." | A documented trap is still a trap, and a fix that removes it may be as cheap. |
| "That's a known trade-off." | Find where it was accepted, and check that it is still true. |
| "It only affects this one case." | Name the mechanism, then look for what else has it. |
| "It's a mechanical change." | Those are the ones nobody reads. |
| "It's out of scope." | The fix may be. The fault is still reported. |

## Severity

Judge a finding by what a real failure would cost. How easy it is to fix does not come into it, and a fault that loses data, exposes it or fails with nobody told is not LOW because it is unlikely.

| Label | Meaning | What the author does |
|---|---|---|
| **BLOCKING** | It breaks behaviour, loses or exposes data, disables a guard, breaks a documented rule that protects one of these, or claims a verification that did not happen | Fixes it before the change lands, or shows why it is not a fault |
| **MATERIAL** | A real defect, a missed rule or an unchecked claim stated as fact, which someone will trip over | Fixes it before the change lands, or shows why it is not a fault |
| **LOW** | A real fault whose cost is small | Fixes it, or says why it can wait |

- **The author may disagree,** with a reason and the line that shows it, but not skip a finding in silence. A BLOCKING one left unfixed goes to Alex.
- **A LOW says what goes wrong if it is left.** If nothing does, it is a preference, and preferences are not reported. A reviewer asked for problems will always find some, and a long tail of them hides the one that matters. There is no cap on LOWs unless the local file sets one.
- **Not sure it is real?** Report it, marked speculative, with what would settle it. A false alarm costs a minute to check. Doubt about whether it is real does not lower its label.
- **Not sure it matters?** Say what it would cost and label it by that.
- **A class that keeps proving wrong here** can be listed in the local file with the evidence it needs before it is reported, such as a line that shows it or a command's output. Until that evidence is there, leave it out.

A repo with its own labels keeps them, and its local file says how each maps onto these three. A label for a preference, such as a nit, maps onto none and is not reported unless the local file asks for it.

## The verdict

Search as if the change is wrong. Then judge it fairly:

> Approve a change that clearly improves the health of the repo and follows its conventions, even if it is not perfect. Do not hold it back because you would have written it another way.

The verdict is "not ready" while a BLOCKING or MATERIAL finding is neither fixed nor answered, and otherwise "ready". Finding nothing is a fair result. The local file may name changes that never count as an improvement here, such as a wider permission.

## When a fault gets past a review

The hub's periodic review finds these in the repo's history and adds a row for each to `docs/REVIEW-ESCAPES.md`. The author of the fix owes no row. A reviewer who finds one says so in the report and writes nothing:

```text
| Found | PR and reviewed commit | The fault | What found it | Kind | What it became |
```

The kind says what to mend:

- **missed:** it was in the diff that was reviewed. The review should have caught it.
- **unreviewed:** it landed after the review, or with none. The process let it through, and no checklist would have helped.
- **outside:** the change made something outside the diff wrong. The search was too narrow.

One escape is a row. A second of the same class becomes a check in the repo's `docs/REVIEW-PATTERNS.md`, or in its local file if it has none, on Alex's yes. A class seen in two repos belongs in this doc, so "what it became" says so, and it goes to the hub through Alex.
