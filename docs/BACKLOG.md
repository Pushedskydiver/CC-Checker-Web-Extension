# Backlog

Work that is carried but is not among the next few steps of `PROGRESS.md`'s newest entry, which points here. Named by
[`SESSION-HANDOFF.local.md`](SESSION-HANDOFF.local.md) as the core's backlog file. An item leaves when it is done or
dropped, and its commit says which.

Moved here on 22 December 2026 from `PROGRESS.md`'s loading instructions, plan and workstreams, cut to what is still
open. The full text is `git show dd868ca:PROGRESS.md`.

## The Firefox and Safari ports (`CC-007`)

The plan is `docs/research/03-safari-firefox-ports.md`, and its lettered decisions are its own, not the letters below.
No code before phase 0 is done; phase 1a (Chrome, two PRs) is the first code. In order:

1. **`da-review-s35.md`'s other LOWs.** LOW 1, a harness-layout candidate for F4's iframe half: one attempt, with
   `windowUtils.sendMouseEvent` or `EventUtils` as the other route; otherwise it stays "not established".
   `ElementClick` does work on the checker's own buttons, in its iframe at the foot of the page (Session 40), which fits
   the layout candidate. LOW 2's other half: quote the permission and sender reads in the rows that rest on them. Its five nits.
2. **Research 03 §Proposal, not yet rewritten for F5, F6 and its decision (k).** Under the status quo a revoked
   Firefox site needs two clicks, which shape 3 removes; (k) as settled moves `openPopup` ahead of the first `await` on
   the restricted-URL path, with a gesture-rule check on Firefox (the call shape showed no panel once in six clicks at
   the default pref, and has one recorded click under the rule, of two). The rewrite also owes a Chrome hand check of the
   reorder, the product's reset order on a restricted URL, whether a `149.0` floor is put to Alex instead, and whether phase 1b's
   definition of done uses the harness. Then grill it, before phase 1a's first PR.
3. **S6's local half needs no Safari UI:** `xcrun safari-web-extension-packager --no-open --no-prompt` on `build/`,
   then `xcodebuild`, from a copy outside the repo. Record it in `experiments.md` with the Xcode and Safari versions.
4. **S1 to S5 and S7 to S9 need Alex's hands** (the Develop menu, "Add Temporary Extension…"). Write the exact steps
   and the readings to take for each, as one message, rather than drive Safari. `probe-page.js` and `probe-bg.js` are
   reusable there if the build is patched the Safari way.

**If a Firefox row needs re-reading:** read `firefox --version` first (159.0 in Session 40), launch with the
Bash tool's `dangerouslyDisableSandbox: true` (`docs/research/03-sources/ff-harness/README.md`), from a copy of
`ff-harness/` in the scratchpad, with `node server.mjs &` first, and send each run's output to a file. Never ask Alex to
launch it.

**Still Alex's:**

- research 03's (d), the add-on ID string: permanent, and needed before the first AMO upload;
- its (e), Safari's channel, and whether iOS is in scope;
- a look at its (k), whose recommendation he accepted before it was written, and whether `149.0` replaces `140.0` as
  the floor. Its (j)'s Safari half waits for the S rows;
- a look at `AGENTS.md`'s opening paragraph, changed in #146 to "Firefox, then Safari" on a reviewer's finding;
- `README.md`'s Safari paragraph, which still says `openPopup` is unavailable there: now, or with phase 1b, as research
  03's (i) has its other wording.

## Code quality (`CC-004`)

**Row 12, the one row left, deferred:** a context reducer or external store, justified by its own unit tests. Rows 7
and 11, which it waited on, have merged (#58 and #126). The other rows, and row 11's slice plan, are settled record in
`git show dd868ca:PROGRESS.md`, §The approved plan and §Row 11's slice plan.

**An accessibility scan,** not started: run axe (`@axe-core/playwright`) inside the app's frame once the checker is open,
as an e2e test of its own. The faults fixed on 4 September 2026 in the live region, the missing `<li>`, `aria-controls`
and the skip links' targets are the kind it would flag.

**Escape during a pick's first capture leaves the loupe up,** not started. The reply to `getScreenshot` reaches
`content.js` after `closeColorPicker` and opens the pick anyway, and a second Escape does nothing, because its listener
in `color-picker-cta.tsx` is spent. The loupe stays until the user picks a colour, closes the checker, or presses a Pick
button again and then Escape. Reproduced on 29 December 2026: always with the capture held for 200ms, and in 3 runs of 6
with Escape sent straight after the click. `content.js` cannot tell a cancelled pick from a new one, but the worker sees
both messages, so it could drop a capture's reply when a `closeColorPicker` came after the request. That was tried with a
stubbed capture, and not built.

### Considered and not built, with the re-entry condition where one was given

The grill of 12 September 2026 killed these. The reasoning in full is in `git show dd868ca:PROGRESS.md`, "What the grill
killed".

- **React Compiler.** Its two seams are separate implementations, and none of its three optional peers is installed.
  It cost 13,145 bytes on the Babel route (259,741 → 272,886, +5.06%), and `npm run lint:js` already errors on a
  conditionally called hook, so it forbids nothing new. Whether `oxc-transform-react` honours `panicThreshold` is
  unchecked. Re-entry: a measured render problem in the panel, or a mode that warns on skipped components without
  failing the build.
- **A shared `messages.ts` built as extra Vite entries.** Two inputs against `codeSplitting: false` gives
  `[INVALID_OPTION]`, a content script cannot `import` as a classic script, and bundling scopes the `isRestrictedUrl`
  global the first e2e test reads. No message name has ever been renamed. Re-entry: the Safari `browser.*` shim
  (settled for Firefox, where none is needed: research 03's (j)).
- **Other React 19 features.** `forwardRef`, `memo`, `useDeferredValue`, `useTransition` and `Activity` are all absent,
  and none answers a problem that has occurred here. No re-entry given.
- **The import-style sweep.** 42 `~/` imports, 27 relative non-CSS, 24 relative CSS and zero cross-tier relative
  imports is what `docs/CONVENTIONS.md` mandates, and it says not to convert existing ones. No re-entry given.
- **A shared package with the sibling web app.** The two `color-utils.ts` share 39 lines, 16 of them more than a brace
  or a bare `return`; of 21 same-named component files, one is byte-identical; and the domain rule has forked, at six
  saved pairs there and five here. Re-entry, both halves required: the second time a colour-utility fix has to be
  hand-applied there, **and** the sibling has a test runner.
- **Adopting `knip`.** Run once for row 3, and stopped: five unused exports and eight unused types, most of them used
  inside their own file, plus `public/app/*.js`, which it cannot resolve from the manifest. Re-entry: the one in
  `docs/CONVENTIONS.md` §Deliberately not adopted.

**Known behaviour, not a bug:** where a copy is refused, `copyText` calls `window.prompt` from inside the cross-origin
panel, and keeps it deliberately. Chrome does not block it (observed live, 12 September 2026). Playwright auto-dismisses
dialogs, so no test has ever seen it.

## The sibling web app

`Pushedskydiver/Colour-Contrast-Checker` is five items behind: the three fixes this repo made on 4 September 2026 (the
grey-hue defect, range inputs that cannot take a `min`, the tab keyboard handling), and two found by running this repo's
unit tests against its `color-utils.ts` (`colorToHsl` and `rgbToHsl` return four elements against a three-tuple
annotation; `getLevel` still uses the strict `>` that #58 fixed here). Five small commits there. Alex accepted on
12 September 2026 that they are worth making; that it is a workstream of its own was decided in-session, so confirm the
shape with him before starting.

## Decisions open for Alex

The letters are the ones they had in `PROGRESS.md`, and docs cite them. A letter missing here is settled: its text is in
`git show dd868ca:PROGRESS.md`, step 7. The next new one is (w).

- **(b)** When the sibling's five fixes start. It was "before or after `CC-004` finishes", and only row 12 is left.
- **(f)** Whether to adopt a mutation gate, whose re-entry condition fired when the colour utilities got unit tests, which
  run in about 100ms. What a gate would cost has not been measured. Coverage thresholds and `fast-check` were waiting on
  the same condition. Until then the builder breaks each changed line by hand (`docs/TESTING.md` §The mutation table).
- **(g)** Whether to adopt `docs/INDEX.md`, which would route policy-adjacent edits by the repo's real PR history. Its
  "after roughly ten PRs" condition fired at 28 merged, 21 of them human-authored.
- **(l) Settled, not yet done** (Alex, 28 December 2026): a count has one home at most. Other docs link to it or leave
  the number out. The home of the two test counts is the table at the top of `docs/TESTING.md`. `AGENTS.md`,
  `copilot-surrogate.md`, `docs/ARCHITECTURE.md`, `docs/DEVELOPMENT.md`, `docs/TESTING.md` and `docs/GLOSSARY.md` are
  done; the other docs follow with their group of the docs trim (`CC-008`). `docs/SELF-REVIEW.md` §Claims and consistency still says that a count is restated on
  purpose, which goes too.
- **(m)** A date drift. Files say the colour-utility unit tests reached 25 cases on **17** September 2026, when the
  history shows the 18th (`4799394`): `README.md`, `docs/CONVENTIONS.md` and
  `docs/SELF-REVIEW.md`. Every count is correct; only the date is wrong. Each goes with its count, under (l).
- **(n)** Whether `lint:js` gains `--max-warnings 0`. In #68, dropping `isBackgroundDark` from an effect's dependencies
  passed `npm run lint`, because `react-hooks/exhaustive-deps` is a warning in the recommended set. The flag cost
  nothing on that branch.
- **(o)** `f91c844` reached `main` with 🏷️ as a `refactor` gitmoji, where the table pins ♻️. Should the table admit 🏷️
  for type-only renames? Default: a slip.
- **(u) Settled, not yet done** (Alex, 28 December 2026): a superseded sentence is rewritten, never struck, in every doc.
  `docs/SELF-REVIEW.md` still holds struck text, which goes with its group. So does what
  still says that struck text or a doc's history is kept: `docs/SESSION-HANDOFF.local.md` §The entry.
- **(v) Settled, not yet done** (Alex, 28 December 2026): where a rule here went against `docs/WRITING-DOCS.md`, the
  core's rule now holds, with one exception, for code style, in `docs/WRITING-DOCS.local.md`. What is left to change, each
  with its group:
    - "A rule becomes a gate only once it has been broken" goes. A rule with no exceptions gets a check wherever one can
      catch it (`docs/CONVENTIONS.md` §Deliberately not adopted, on import tiers). The checks proposed so far are in
      `docs/research/04-docs-trim-1-loaded-files.md`, for Alex.
    - Past commits that broke a rule are no longer called out (`docs/SELF-REVIEW.md` §PR).
- **Labels,** with no letter: whether to adopt a taxonomy for PRs. There is none, and the point set to reconsider it,
  thirty human PRs, has passed.

## Parked, with re-entry on pain (Alex, Session 29)

Each re-enters only when it costs a session real work, named in that session's entry. Until then no session spends
context on them.

- **Research 02 (`CC-006`), items A, C, D, E, G, H and I** (`docs/research/02-workflow-optimisation.md`). The hub's
  adoption on 22 December 2026 overtook much of them, and nobody has yet gone through them against it: its handoff
  replaces the entry shape A and H rework, its reviewer and worker replace three of the four agents C, D and I edit, and
  (i) to (u) above are what is left of H. Re-entry: loading reads alone pass 130k (A, H); a reviewer reply or
  report-file problem costs a fix (C, D); a set of doc fixes big enough to want a worker (E: 7 or more hunks, or 33 or
  more changed lines, Alex, Session 28); or a doc count goes stale again (G). C's settled brief is in
  `git show 2539cfe:PROGRESS.md`, step 5(b).
- **`CC-005` PR G,** the `deny` hook on `git commit --amend` (`docs/research/01-pcr-workflow-port.md` §8, row G; Alex
  chose `deny` in Session 13). Re-entry: an amend.
- **Benchmarking Fable against Opus as the reviewer's model** (Alex, Session 14, then Fable 5.1 against Opus 5.5). The
  reviewer is now the hub's, with its own pin, so a result goes to the hub. Re-entry: a reviewer miss that a different
  model might have caught.
