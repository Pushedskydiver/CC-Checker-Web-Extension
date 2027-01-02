# Backlog

Work that is carried but is not among the next few steps, which are in `PROGRESS.md`'s newest entry, and the decisions
open for Alex. An item leaves when it is done or dropped, and its commit says which.

## The Firefox and Safari ports (`CC-007`)

The plan, its experiments (F1 to F9 and S1 to S9) and its own lettered decisions are in
`docs/research/03-safari-firefox-ports.md`. Those letters are not the ones below. No code before its phase 0, the
experiments, is done. Phase 1a (Chrome, two PRs) is the first code. In order:

1. **Whether Copy works inside the panel on Firefox** (F4's iframe half). Make one attempt. Put the probe's iframe at
   the foot of the page first, where the product has it, since a red block may have covered it in the first run.
   Marionette's `ElementClick` does work on the checker's own buttons there. `windowUtils.sendMouseEvent` and
   `EventUtils` are the other routes. If it fails, the row stays "not established".
2. **Research 03 §Proposal, rewritten for F5, F6 and its decision (k),** then grilled, before phase 1a's first PR.
   Decision (k) lists what it still owes: the check on Firefox with the gesture rule on, the hand check on Chrome, and
   the product's own reset order on a restricted URL. Phase 1b's text owes an answer on whether its definition of done
   uses the harness.
3. **S6's local half, which needs no Safari window:** `xcrun safari-web-extension-packager --no-open --no-prompt` on
   `build/`, then `xcodebuild`, from a copy outside the repo. Record it in `docs/research/03-sources/experiments.md`
   with the Xcode and Safari versions.
4. **S1 to S5 and S7 to S9, which need Alex's hands** (the Develop menu, "Add Temporary Extension…"). Write the exact
   steps and the readings to take for each, as one message, rather than drive Safari. `probe-page.js` and
   `probe-bg.js` can be used there if the build is patched the Safari way.

**To read a Firefox row again,** follow `docs/research/03-sources/ff-harness/README.md`. Read `firefox --version`
first, and send each run's output to a file. Never ask Alex to launch it.

**Still Alex's, by the plan's letters:**

- **(d)** the add-on's ID, which is permanent and is needed before the first upload to Mozilla's store;
- **(e)** how the Safari version is distributed, and whether iOS is in scope;
- **(k)** settled, but for a look at the error popup's order of calls, since he accepted the recommendation before it
  was written down;
- **(b)** settled at `140.0` as the lowest Firefox version, but for whether `149.0` should replace it, which would make
  most of (k) unnecessary there.

## Code quality (`CC-004`)

- **A context reducer or an external store,** deferred. It is row 12, the last of the `CC-004` plan, and has to be
  justified by its own unit tests.
- **An accessibility scan,** not started. Run axe (`@axe-core/playwright`) inside the app's frame once the checker is
  open, as an e2e test of its own. It would flag faults like four this repo has had: in the live region, a missing
  `<li>`, `aria-controls`, and the targets of the skip links.

### Considered and not built

Each with what would reopen it, where anything was named.

- **React Compiler:** until the panel has a measured render problem, or the compiler can warn about a component it
  skips without failing the build. It added 13,145 bytes (5%), and forbids nothing new: `npm run lint:js` already
  fails on a hook called conditionally.
- **A shared `messages.ts`, built as extra Vite entries:** until Safari needs a `browser.*` shim. Firefox needs none.
  Vite refuses two inputs with `codeSplitting: false`, a content script cannot `import`, and bundling would hide the
  `isRestrictedUrl` global that the first e2e test reads. No message name has ever been renamed.
- **Other React 19 features** (`forwardRef`, `memo`, `useDeferredValue`, `useTransition`, `Activity`): none answers a
  problem that has occurred here.
- **A shared package with the sibling web app:** until a colour-utility fix has to be applied there by hand a second
  time, **and** the sibling has a test runner. They share little: 16 lines of `color-utils.ts`, and one of 21
  component files with the same name (12 September 2026). They also keep different numbers of saved pairs, five here
  and six there.
- **`knip`:** until dead code is found by hand a second time. The first was dead CSS and two `styles.*` names with no
  class. `knip` reported unused exports and types, most of them used inside their own file, and it cannot resolve
  `public/app/*.js` from the manifest.

## The sibling web app

`Pushedskydiver/Colour-Contrast-Checker` lacks five fixes that this repo has, which are five small commits there:

- the hue of a grey, which is set to 0 only where a slider shows it, and not where the colour is stored;
- the range inputs, which cannot take a `min`;
- the tabs' keyboard handling;
- `colorToHsl` and `rgbToHsl`, which return four elements where their type says three;
- `getLevel`, which uses `>` where it needs `>=`.

Alex agreed that they are worth making (12 September 2026). That they are a workstream of their own is Claude's call,
so confirm it with him before starting.

## Decisions open for Alex

Docs cite these by letter. A letter that is missing is settled, and none is reused: the next new one is (w).

- **(b)** When the sibling's five fixes start.
- **(f)** Whether to adopt a tool for mutation testing. The colour utilities' unit tests, which run in about 100ms,
  make one practical. What it would cost has not been measured. Coverage thresholds and `fast-check` wait on the same
  answer. Until then the builder breaks each changed line by hand (`docs/TESTING.md` §The mutation table).
- **(g)** Whether to adopt `docs/INDEX.md`, which would say, from the repo's real PRs, which docs change together. It
  was put off until there were about ten PRs to draw on, and there are now many more.
- **(n)** Whether `lint:js` gains `--max-warnings 0`. A dependency dropped from an effect passes `npm run lint` today,
  because `react-hooks/exhaustive-deps` is only a warning. The flag passes on the code as it is.
- **(o)** Whether 🏷️ may stand for a `refactor` that only renames types. `f91c844` used it, and `docs/GIT.local.md`
  §Types names other gitmojis that may replace a default, but not that one. Claude's default: it was a slip.
- **(u) Settled, and one place is left** (Alex, 28 December 2026): a superseded sentence is rewritten, never struck,
  in every doc. `docs/SESSION-HANDOFF.local.md` §The entry still says that struck text is kept.
- **(v)** Which of the eighteen proposed checks to build. A rule with no exceptions gets a check wherever one can
  catch it (Alex, 28 December 2026; `docs/DEVELOPMENT.md` §Process-rule promotion), and building one is his call. They
  are in `docs/research/04-docs-trim-1-loaded-files.md`, `docs/research/04-docs-trim-9-conventions.md` and
  `docs/research/04-docs-trim-10-self-review.md`.
- **Labels,** with no letter: whether to adopt a set of them for PRs. It was put off until thirty human PRs, and there
  have been more than a hundred.

- **Titles from outside,** with no letter: whether someone outside the project may leave the `CC` number out of one. If
  so, the README and `docs/GIT.local.md` need the form without it.
- **The instruction budget,** with no letter: whether to cut `AGENTS.md` back under it, now that the hub's rules file
  says some of the same things.
- **The picker's listeners,** with no letter: whether to add an e2e test that they are gone after a pick. With the
  scroll listener's removal taken out of `content.js`, the whole suite still passed.
- **Five small things about the product,** with no letter, read in the code and not changed: they end
  `docs/research/04-docs-trim-9-conventions.md` and `docs/research/04-docs-trim-7-architecture.md`.

## Parked, with re-entry on pain (Alex, Session 29)

Each comes back only when it costs a session real work, named in that session's entry. Until then no session spends
context on them.

- **Who makes a large set of doc fixes (`CC-006`):** a set of doc fixes with 7 or more hunks, or 33 or more changed lines, goes to
  `build:implementer` and not to the main session (Alex, Session 28). Re-entry: a set that size. Measured, it barely
  paid.
- **`CC-005` PR G:** a hook that denies `git commit --amend`, rather than asks (Alex, Session 13). Re-entry: an amend.
  Its tests go both ways:
    - it denies `git -C <path> commit --amend`, `cd <path> && git commit --amend` and
      `git commit -a --no-edit --amend`;
    - it lets through a quoted `--amend` inside `-m`, and `grep -- --amend`;
    - it asks, and does not let the command through, when it cannot parse the command or throws.

    It is done when a real `git commit --amend` has been seen denied, and a real `git branch -D` of a protected branch
    seen to ask, in the permission mode Alex runs, not when its tests pass.
    It splits a command on `&&`, `||`, `;` and `|`, and skips git's global options (`-C`, `-c`, `--git-dir`,
    `--work-tree`) before it reads the subcommand. It also asks before `git branch -D` of a branch that backs an open
    PR, or of one kept without a PR: `chore/CC-004-copy-to-clipboard-4` and `feat/CC-003-apca-3`.
    It finds the open PRs with `gh pr list`, and asks when that fails.

- **Comparing Fable with Opus as the reviewer's model** (Alex, Session 14). The reviewer is the hub's, with its own
  pin, so a result goes to the hub. Re-entry: a fault a reviewer missed that another model might have caught.
