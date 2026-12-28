# Development Process

How a change to Colour Contrast Checker gets from an edit on Alex's Mac to a zip in the Chrome Web
Store. Companion docs: `docs/SELF-REVIEW.md` and `docs/DA-REVIEW.local.md` — the author's checklist and the
reviewer's, in that order. Commit and branch mechanics live in `docs/GIT.md` and `docs/GIT.local.md`; the recurring
defect classes and the excuses for skipping steps live in `docs/REVIEW-PATTERNS.md` and
`docs/RATIONALIZATIONS.md`.

**Adapted from the `docs/DEVELOPMENT.md` in nas-stacks, moe and chief-clancy** — Alex's other
repos, where the same two collaborators (Alex and Claude Code) work the same way. Those are a NAS
compose stack and two TypeScript monorepos with registries, changesets and release pipelines. This
repo is a single Manifest V3 Chrome extension: one Vite build, one Playwright suite, and a zip
uploaded by hand. The sections that survived are the ones about _how work is reviewed and how it
reaches users_; everything keyed to npm publishing or container deploys is named under
[§Not ported](#not-ported). The incidents cited are this repo's own, nearly all from the
4 September 2026 audit of the `feat/vite-migration` branch.

---

## Quick reference

1. **Make the change.** One thing at a time — [§One change in flight](#one-change-in-flight).
   Branch `<type>/CC-<n>[-short-slug]`, commits `<type>: CC-<n> - <gitmoji> Description`
   (`AGENTS.md` §Commit format, with the types in `docs/GIT.local.md`).
2. **Run the gates** — [§The commands](#the-commands). All four, not just the one that covers
   the file you touched.
3. **Review gate** — grill the design if it needs one, build, read your own diff, then one independent
   review. [§The review gate](#the-review-gate).
4. **Push and open the PR.** CI runs `quality` on Linux — the only case-sensitive checkout in the
   loop. Watch it.
5. **Alex merges.** Claude never merges a human PR; green Dependabot PRs are delegated
   (`docs/GIT.local.md` §Who merges). Which button is his call per PR; rebase is the default
   (`docs/GIT.local.md` §Merge strategy).
6. **(Release only) `npm run package`, then upload the zip in the Web Store dashboard.** Merged is
   not published — [§Merged is not published](#merged-is-not-published).

---

## The commands

Every command below exists in `package.json` and was run on 4 September 2026. There is no task
runner and no dev server: the app needs `chrome.*` APIs, so it only runs loaded as an extension.

| Command             | What it proves                                                                                                                                         | Cost            |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------- |
| `npm run lint`      | `lint:ts` (tsc over `tsconfig.json` and `tsconfig.node.json`), `lint:js` (ESLint), `lint:css` (Stylelint), `format:check` (Prettier) all pass          | ~4s             |
| `npm run test:unit` | the 60 Vitest cases over `src/utils/color-utils.ts`, `src/utils/parse-color-input.ts` and `src/utils/parse-picked-color.ts` pass; no browser, no build | ~0.1s           |
| `npm run build`     | Vite emits `build/` — one JS file, one CSS file, `public/` and the manifest copied verbatim                                                            | under 1s        |
| `npm run test:e2e`  | the built extension loads in headless Chromium and the 22 Playwright tests in `test/e2e/` pass, eyedropper and clipboard included                      | ~10s, 4 workers |
| `npm test`          | `build` then `test:e2e` — use it when unsure the build is fresh                                                                                        | ~10s            |
| `npm run watch`     | rebuilds `build/` on save for manual testing                                                                                                           | continuous      |
| `npm run package`   | `build`, then zips `build/` to `cc-checker-<version>.zip`, dotfiles excluded                                                                           | seconds         |

The pre-push suite, which must be green before every push:

```bash
npm run lint && npm run test:unit && npm run build && npm run test:e2e
```

Playwright's Chromium is installed once per machine, and again after a `@playwright/test` bump (the pinned
build changes with the package): `npx playwright install chromium`. Prettier
takes its config from `.editorconfig`; there is no `.prettierrc`.

**What the e2e suite does not cover**, so nobody mistakes 22 green tests for a tested release: a
real toolbar click and the `activeTab` grant behind it (the picker tests run a manifest copy with
`host_permissions: ["<all_urls>"]` because Playwright cannot click the toolbar), the error popup,
incognito, a real (not stubbed) refusal of the copy command, the Web Store package, and Safari — the share button's
clipboard value is asserted as of 12 September 2026. Those are checked by hand:

```bash
npm run build
# chrome://extensions → Developer mode → Load unpacked → build/
```

After changing `public/app/*.js` or `public/manifest.json`, press Reload on the extension card;
after changing `src/`, rebuild and reload the page the checker is open on.

**Do not skip a gate because the diff "obviously" does not touch it.** The media-query ordering
regression fixed on 4 September 2026 was introduced by inlining the PostCSS config into
`vite.config.ts` — a change that looked like build plumbing and broke the three-column desktop
layout, which only the emitted CSS could show.

---

## The lifecycle — a change, end to end

```
edit on a branch
  ↓
local gates  ───────── npm run lint && npm run test:unit && npm run build && npm run test:e2e
  ↓
review gate  ───────── the author's own read and evidence → one independent review
  ↓
push + PR    ───────── CI: the `quality` job on ubuntu-latest (lint, unit, build, e2e)
  ↓
Alex merges to main
  ↓
⟵ NOTHING HAPPENS HERE ⟶   the Web Store has no idea main changed
  ↓
(release only) bump version in package.json AND public/manifest.json
  ↓
npm run package  →  cc-checker-<version>.zip
  ↓
Alex uploads the zip in the Chrome Web Store developer dashboard
  ↓
store review, then users update
```

### Merged is not published

**A merged PR changes what `main` says. It changes nothing that any user is running.** There is no
release workflow, no store API call, nothing between `main` and the Chrome Web Store except a
person with a zip file and the developer dashboard. Never describe a change as "shipped", "live" or
"released" when it is merged — not in a commit body, a PR description or `PROGRESS.md`. Say which
it is.

Releasing, in order:

1. Bump `version` in **both** `package.json` and `public/manifest.json`. They are not linked, and
   on 4 September 2026 they disagreed (1.6.1 against 1.6.2, the manifest having regressed from an
   earlier 1.6.4); 1.7.0 was chosen to be safely above anything that may have been uploaded, and
   was not — the public listing showed 2.0.1 on 11 September 2026, so the release is 2.1.0.
2. **Check the currently published version before uploading.** It is not recorded anywhere in
   this repo, and the store rejects a version that is not greater than the one it already has. The
   public listing page shows it without the dashboard (URL in `docs/GIT.local.md` §Releases).
3. `npm run package`, then upload `cc-checker-<version>.zip` by hand.
4. Once the store accepts it, tag the commit the zip was built from (`docs/GIT.local.md` §Releases).

The version bump is part of a release, not of every PR — a feature PR that bumps the manifest
version is claiming a release it cannot perform.

### CI, and what it can and cannot do

`.github/workflows/ci.yml` runs one job, `quality`, on every pull request and every push to `main`:
`npm ci`, `npm run lint`, `npm run test:unit`, `npm run build`,
`npx playwright install --with-deps chromium`, `npm run test:e2e`, with `test-results/` kept for
seven days on failure. In CI Playwright runs 2
workers with 1 retry (`playwright.config.ts`).

**CI is the only case-sensitive checkout in the loop, and that is the main thing it is for.** On
4 September 2026 the Git index tracked `01-Atoms/`, `02-Molecules/`, `Icon/`, `Ratio/` and
`Header/` while the disk and every import used lowercase. macOS's case-insensitive filesystem plus
`core.ignorecase=true` hid it: the build was green on the Mac and a fresh clone on Linux could not
build (`UNRESOLVED_IMPORT` plus 21 TS2307 errors, reproduced on a case-sensitive APFS image). The
fix was re-indexing (`git rm -r --cached src/components && git add src/components`) and
`core.ignorecase=false`; the gate is the Linux runner. A green build on the author's Mac is not
evidence for a case-sensitive checkout.

**Branch protection on `main`, re-checked with `gh api` on 29 September 2026:** a pull request
required with **no approving review** (`required_approving_review_count` 0), stale reviews dismissed
on push, force-pushes and deletions blocked, and **`Lint, build, e2e` is a required status check**
(`strict` off). `enforce_admins` is off. There is no second human reviewer (Alex, 29 September 2026), so the review is the
hub's reviewer plus Alex's own pass. The 11 September reading said one approving review; when the setting
changed is not recorded. The check was deliberately left non-required until
it had been observed green — a check never seen passing is not evidence of anything — and that
happened on PR #28's first run (lint, build, 18/18 e2e in 56 s on `ubuntu-latest`), so it was made
required the same day. A red check now blocks the merge button; a green one still only proves the
job passed, not that the job covers your change.

Housekeeping, done 11 September 2026: PRs #18–#25 (2024 Dependabot bumps against the old
CRA/webpack tree) were closed, not merged; `.github/dependabot.yml`, moved on 4 September to where
GitHub reads it (it sat under `.github/ISSUE_TEMPLATE/` since 2022), started producing PRs as soon
as it reached the default branch.

### One change in flight

**One branch, one PR, one concern.** `feat/vite-migration` is the cautionary example: the
build-tool migration, React 19, a TypeScript 7 toolchain, lint-config rewrites and a dozen
behavioural fixes landed on one branch between March and September 2026, and the 4 September 2026
audit had to attribute each regression to its cause one at a time, by hands-on reproduction,
because the branch history could not. An audit trail is only useful if it also establishes cause.

The same rule applies across the three execution contexts: a PR that changes
`public/app/content.js`, `public/app/background.js` and `src/` together is three changes, and the
message flow between them is exactly where the double-handled `colorPicked` and the
live-after-close picker listeners were hiding.

---

## The review gate

The order is the hub's: grill the design, build, review, open the PR ([`GIT.md`](GIT.md), "The order of work"). Two
things come from here:

1. **Architectural pass — before writing anything.** Does the approach fit the three-context
   architecture and `AGENTS.md`? Does it widen permissions beyond `activeTab`? This is judgement,
   not a checklist. The question this repo keeps needing: _is this patching a symptom where the
   boundary should have been sanitised?_ The NaN hue was long patched by an effect rewriting state
   in place; the fix that held normalises hue to 0 in `toHslTuple` (`src/utils/color-utils.ts`),
   where the value is created.
2. **Every PR an agent opens gets one review,** by `da-review:da-reviewer`, from a fresh context, never the
   writer's own (Alex, 22 December 2026). `da-review:review-change` holds the method: the author's own read and
   evidence first, which here is `docs/SELF-REVIEW.md`, then the review, then the fixes. git-guard opens no PR without
   it, so that skill's "None" row, for a typo or a doc's wording, does not apply to a PR. There is no cheaper reviewer
   on the other side — no deploy that fails loudly thirty seconds later.

What the reviewer reads, and where a fault costs most by path, is in
[`DA-REVIEW.local.md`](DA-REVIEW.local.md#reviewer-instructions). On a doc-heavy PR a session may also run
`copilot-surrogate`, which reads every touched file at HEAD in full and grep-falsifies its claims. **Findings stay
in-chat. No agent posts PR comments; Alex owns the PR's audit trail.**

After a review's fixes, read the changed lines again against `docs/SELF-REVIEW.md`: fixes introduce fresh line-level
slips, and a self-review completed before them is stale.

### Grilling a design here

`da-review:grill-design` holds the method and the shared questions. Grill a `docs/BACKLOG.md` or `PROGRESS.md`
workstream before it is built, a release plan, a permission or manifest change being argued for, the Firefox and Safari
ports, or a rule being promoted into `docs/CONVENTIONS.md` or `docs/GIT.local.md`. Its brief takes these with it, each
drawn from what has gone wrong here:

- **What signal proves this worked in a real Chrome?** The e2e suite proves the built extension loads in headless
  Chromium and the content script → service worker → iframe flow works, with the eyedropper under a _patched_ manifest.
  If the design's proof is "the tests pass", ask which of the gaps in
  [§The commands](#the-commands) it is silent on, and whether it has a loaded-unpacked step, with a named observer, for
  each.
- **Does it need a permission or a gesture the harness cannot grant?** `captureVisibleTab` is legal only after a toolbar
  click on that tab, and Playwright cannot click the toolbar. `chrome.action.openPopup` may not exist. A design that
  quietly needs `tabs`, `storage`, `scripting` or a host permission widens the install warning for every user; make it
  say so.
- **What happens inside an iframe? In incognito? In Firefox and Safari?** The tab is not one document.
  `tabs.sendMessage` without a `frameId` reaches every frame; only the top frame hosts the checker, and only the
  service-worker relay reaches the iframe in incognito windows. How the other two browsers differ is in
  `docs/research/03-safari-firefox-ports.md`. A design that says "the tab" without saying which frame, which window mode
  and which browser is hiding its interesting part.
- **What does this do on a page that fights back?** The host page can restyle, cover or remove the iframe and the loupe,
  set its own `!important`, and render whatever it likes under the eyedropper. A design that assumes a cooperative host
  document has not been tried on a hostile one.
- **What is the rollback?** There is no deploy to revert. A released defect is undone only by another upload with a
  higher version, after store review, and the content script runs on every page in the meantime. A design that touches
  `public/app/content.js`, `captureVisibleTab` or the manifest states what a user sees between the bad upload and the
  fix.
- **What has to be kept in step by hand?** The version in two files, a reload of the extension card after a `public/**`
  change, the published version on a dashboard the repo cannot see, `DEFAULT_BACKGROUND` kept equal to
  `--background-color` in `src/styles/globals.css`. The first-run e2e test holds the colour pair; nothing yet holds the
  version pair.
- **Is its own fan-out scaled to the thing being checked?**
  ([§Scale the fan-out to the repo](#scale-the-fan-out-to-the-repo))

Give the reviewer the precedent too: for a plan in several commits, the approved CC-004 plan
(`git show dd868ca:PROGRESS.md`) and `docs/research/01-pcr-workflow-port.md` §8, against
[§The lifecycle](#the-lifecycle--a-change-end-to-end), whose _merged is not published_ is the step most plans forget; for
a rule, `docs/CONVENTIONS.md` §Authoring these rules and [§Process-rule promotion](#process-rule-promotion); for the
manifest, `docs/ARCHITECTURE.md` §Permissions and resources.

Five faults show what a grill is worth here. Each was found by reproduction on 4 September 2026, after the code was
written, and one question of the design would have shown it: the media-query comparator (what does the thing you are
replacing actually do?), `all_frames: true` (what happens inside an iframe?), the version pair (what is kept in step by
hand?), the 139-agent audit (is the fan-out scaled?) and the Dependabot config GitHub never read (what signal proves it
worked?).

### Building a planned item

`build:implementer`, by `build:build-item`, on the model and effort in `docs/SESSION-HANDOFF.local.md`. What this repo
adds to the skill:

- **A choice that is Alex's stops the worker:** a permission, a manifest entry, a dependency, a release, a policy line
  or a ticket key.
- **One green commit per slice.** The red run goes in the report and is never committed, so a rebase merge replays no
  red commit onto `main`.
- **A mutation table** for every behaviour change or guarded refactor in `src/**` or `public/app/**`
  ([`TESTING.md`](TESTING.md#the-mutation-table)).
- **A fresh worktree has no `node_modules`:** run `npm ci` before any other command there.
- **The coordinator runs the pre-push suite** on the branch's head, in the checkout that pushes, immediately before the
  push. The worker still runs what proves each slice, and the full suite once on the final tree if the item touches
  `src/**`, `public/app/**` or `test/**`.

### What must be true before asking Alex to merge

**Claude does not merge human PRs and has no standing authority to** (Dependabot's green bumps are
the one delegated exception — `docs/GIT.local.md` §Who merges). The criteria below are a pre-merge
checklist, not a permission grant. All must hold before the handover; if one does not, fix it
rather than raising it as a caveat:

- `npm run lint`, `npm run test:unit`, `npm run build` and `npm run test:e2e` green **locally and
  in CI**. CI is a
  required check, but a green tick proves the job ran, not that it exercises your change — go and
  look at the `quality` job's log.
- The author's read and the one review both completed, and the PR body says which commit the review covered and who
  checked the fixes made after it.
- Every BLOCKING and MATERIAL finding fixed, or answered with the evidence that it is wrong, and every LOW fixed or
  given its reason, in the PR body. A BLOCKING one left unfixed goes to Alex first.
- The `version` fields untouched unless this PR _is_ the release, in which case both files moved
  together.
- No merge conflicts with `main`.

**Any of these needs Alex's attention on the substance, not just the merge button** — say which
one fired when you hand over:

- `public/manifest.json` changed, especially `permissions`, `host_permissions`,
  `content_scripts` or `web_accessible_resources`. `activeTab`-only is a deliberate choice, and
  the store reviews permission widening on its own.
- Anything touching page injection (`public/app/content.js`) or captured screenshots
  (`captureVisibleTab` in `public/app/background.js`). The extension runs in every `<all_urls>`
  page and takes pictures of them; that is a privacy surface, and on 4 September 2026 it was found
  injecting a full checker into every embedded iframe.
- `.github/workflows/**` or `.github/dependabot.yml` changed.
- A review finding dismissed rather than fixed, at any severity, if it mentioned privacy,
  permissions or a behavioural regression.
- A review and its author, or two review passes, disagreed on a factual claim. Resolve it at the primary source — the file, the
  emitted `build/` output, the running extension — not by picking the pass that sounded more
  thorough.

---

## Review rounds, fan-out and worktrees

**One review, and another round only where a fix changed a decision, three at most** (`da-review:review-change`; Alex,
22 December 2026). The fixes themselves are checked by the evidence run again, and for a doc by re-reading each fixed
line against its finding.

**A fix is the likeliest place for the next defect,** so check it both ways: the finding is gone, and nothing beside it
opened. The case here is Session 8's: the fix to a LOW, a test probe rewritten to compare colours and not spellings, made
an unparsable value (`notacolor`) pass, and only a second look saw it (pattern 2, in `git show 2d63577^:PROGRESS.md`).
For a test, that means planting the wrong input again after the fix. Report what was checked honestly, rather than
manufacture findings to prove that a round ran.

### Scale the fan-out to the repo

**On 4 September 2026 a 139-agent audit workflow — two verifiers per finding across roughly sixty
findings — exhausted the session budget twice, on a repo of about 3.7k lines of code.** Five
finders plus hands-on reproduction (a case-sensitive disk image, a child iframe, a grey on the
saturation slider) had already found everything that mattered; the verifier swarm added cost and no
defects. "More verifiers" is not more rigour. Set the size of a verification pass by the size of
the thing being verified: here, one reviewer over the whole diff is
proportionate, and a verifier per finding is not. When the agents you are about to dispatch
outnumber the files in `src/`, stop and reproduce by hand instead.

**Cap concurrent review agents at two, and settle by shell first.** On 12 September 2026 four
verification agents were dispatched at once on the code-quality brief and **all four died on HTTP
429** — "You've hit your session limit" — before doing any work; the discovery round's findings
survived only because they had already returned. Same class as the 4 September incident by a
different mechanism (a rate limit rather than a context budget), which makes it the second instance
and so the trigger to write the number down. The shape that worked: split the claims into what a
`grep`, `diff` or `node` one-liner can settle — do those inline — and what genuinely needs a build
or a browser harness, then spend at most two agents on those. Of the nine claims falsified on that
workstream, the coordinator settled four at the primary source in single commands.

**Every concurrent reviewer or implementer gets its own worktree, named in the dispatch prompt.** The rule
fired in Session 8 pattern 5 (`git show 2d63577^:PROGRESS.md`), Session 9 pattern 3
(`git show 24fc475:PROGRESS.md`) and Session 10, and Session 12 pattern 4 (`git show 075e38d:PROGRESS.md`) adds
why: a reviewer reading the live main checkout sees whatever the coordinator does there, and had to re-take every figure mid-walk.

- A reviewer gets `git worktree add --detach <path> <sha>`, and reads `git show <sha>:<path>` or that
  worktree, never the live main checkout.
- A fresh worktree has no `node_modules`: run `npm ci` before any `npx`, or a bare `npx prettier` fetches
  from the registry instead of the pinned binary (Session 10 pattern 2).
- Remove the worktrees when done.
- The `Agent` tool's `isolation: worktree` (`docs/research/01-pcr-workflow-port.md`, R1 L1) was trialled
  once, on 29 September 2026, with `worktree.baseRef` unset, so R1 L1's `"head"` is
  still untested. It started at `main`, not the checkout's HEAD, with no
  `node_modules`, and left a harness branch to delete; the reviewer detached to the PR head by hand. It is
  not yet the rule.

---

## Session handoff

The hub's [`SESSION-HANDOFF.md`](SESSION-HANDOFF.md), with this repo's settings in
[`SESSION-HANDOFF.local.md`](SESSION-HANDOFF.local.md): the prompt, the checks at the start of a session, one PR per
session, where old entries are and the model table.

---

## Process-rule promotion

A practice becomes a rule in one of these docs when it has fired **twice** on real work and Alex says yes, and it
becomes a _gate_ when reader discipline has demonstrably failed to hold it, which is his call too. A rule that every
repo needs goes to the hub instead. The ladder:

| Stage       | What it looks like                                                        | Example here                                                  |
| ----------- | ------------------------------------------------------------------------- | ------------------------------------------------------------- |
| Observation | noted in the session, nothing written                                     | —                                                             |
| Recorded    | written into `PROGRESS.md` or `docs/REVIEW-PATTERNS.md` where it happened | the 4 September 2026 findings                                 |
| Promoted    | a rule in `AGENTS.md` or `docs/*.md`                                      | one change in flight; "verify emitted CSS order"              |
| Gated       | a check in `ci.yml` or a lint rule                                        | the `quality` job on Linux; `react-hooks/set-state-in-effect` |

**Promotion to a gate is not a reward for importance; it is what you do when the rule cannot be
held by attention.** Two worked examples, both from 4 September 2026.

**The case-sensitivity incident is gated by the CI job, not by a rule.** "Directory names are
lowercase" was already the convention and every import honoured it — the index did not, and no
amount of reading the tree on a Mac could show that. The check that catches it is a checkout on a
filesystem that cares, which is what `quality` on `ubuntu-latest` is. `core.ignorecase=false`
locally is the belt; the Linux runner is the braces.

**The effect-mutates-state class is gated by ESLint.** The NaN-hue bug lived in an effect that
patched state in place after the fact. `eslint-plugin-react-hooks` 7's recommended set — active in
`eslint.config.mjs` at error level — includes `react-hooks/immutability` (state mutated in place)
and `react-hooks/set-state-in-effect` (state rewritten from an effect). The rule "sanitise at the
boundary, never patch state in effects" is in `docs/REVIEW-PATTERNS.md` for the reader; the lint
rules are there for when the reader forgets.

**Don't promote at n=1**, and don't build the gate before the rule has been broken. This branch
removed `stylelint-order` (installed, no order rules configured) and `_config/eslint.json`
(extending a config never installed): a check nobody needed is the same mistake in a
cheaper-looking wrapper.

---

## State-surface ownership

Each fact has one home ([`WRITING-DOCS.md`](WRITING-DOCS.md), rule 3), and the table says which it is here. When a fact
moves, the pointer and the old copy are updated in the same commit.

| Fact kind                                            | Home                                                                                         | Why there                                                                                                                                                                           |
| ---------------------------------------------------- | -------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Stable process rules, review discipline, conventions | `docs/*.md`, `AGENTS.md`                                                                     | reviewed and versioned. `CLAUDE.md` only imports `AGENTS.md`, not a second home                                                                                                     |
| Git, review, handoff and doc rules of Alex's repos   | the AIOS hub; its copies here are the files `.aios/lock.json` lists                          | never edited here: a change goes to the hub and comes back by a sync. What is this repo's is in the `.local.md` beside each                                                         |
| Session state, what shipped, what is next            | `PROGRESS.md`                                                                                | read first at session start; older entries are in git history                                                                                                                       |
| Work carried but not next, and open decisions        | `docs/BACKLOG.md`                                                                            | the newest entry points to it and does not copy it                                                                                                                                  |
| What each path risks, for a reviewer                 | `docs/DA-REVIEW.local.md` §Reviewer instructions                                             | the hub's reviewer reads it first and whole                                                                                                                                         |
| What the extension may do                            | `public/manifest.json`                                                                       | the store and the browser read it; docs describe, the manifest enforces                                                                                                             |
| The published version                                | the Chrome Web Store dashboard                                                               | it is not in this repo — check it, do not guess it                                                                                                                                  |
| Default colours                                      | `src/context.tsx` (`DEFAULT_BACKGROUND` / `DEFAULT_FOREGROUND`) and `src/styles/globals.css` | two homes by necessity — they must stay in sync; only the comment in `context.tsx` guards that (the first-run e2e test reads the variable the app sets, not the stylesheet default) |
| Why a specific line is the way it is                 | the file itself, in a comment                                                                | `public/app/background.js` and `vite.config.ts` are the models                                                                                                                      |
| What is actually enforced                            | `.github/workflows/ci.yml`, `eslint.config.mjs`, `stylelint.config.mjs`                      | docs describe, checks enforce                                                                                                                                                       |

**The rule this table exists to prevent** is a fact filed under a heading narrower than the fact.
The version mismatch found on 4 September 2026 was exactly that: the version lived in two files
nobody had written down as a pair, so each was bumped as if it were the only one.

---

## Not ported

Named rather than silently dropped, so a future reader knows these were considered.

**Doc-port decision — 4 September 2026.** Ported from nas-stacks, moe and chief-clancy.
**Adopted:** this doc, `docs/ARCHITECTURE.md`, `docs/CONVENTIONS.md`, `docs/DA-REVIEW.md`,
`docs/SELF-REVIEW.md`, `docs/TESTING.md`, `docs/GIT.md`, `docs/REVIEW-PATTERNS.md`,
`docs/RATIONALIZATIONS.md`, `docs/GLOSSARY.md`, the `PROGRESS.md` / `docs/history/SESSIONS.md` pair (the archive was deleted on 22 December 2026),
and the three `.claude/agents/` (`da-review`, `copilot-surrogate`, `spec-grill`). On 22 December 2026 the AIOS hub's
git, review and handoff docs, its reviewer and its skills replaced this repo's own, and `copilot-surrogate` alone of
the agents stayed. **Deferred with a re-entry
condition, or dropped outright:**

- **`docs/INDEX.md`.** It routes policy-adjacent edits against real PR history, and on
  4 September 2026 this repo had seven merged PRs, three of them human-authored. Re-entry: after
  roughly ten PRs, when there is something to route against. **That condition has fired** —
  28 merged, 21 human-authored on 17 September 2026 — so adopting it is now a decision
  rather than a wait.
- **Changesets, semver tooling, npm publishing, release workflows.** Nothing here is published to
  npm; the release is a zip and a dashboard. Re-entry: the day a Web Store upload is automated —
  at which point [§Merged is not published](#merged-is-not-published) needs rewriting.
- **`docs/OPERATIONS.md`, `VISION`, `PERSONAS`, `LIFECYCLE`, `VISUAL-ARCHITECTURE`,
  `TECHNICAL-REFERENCE`, `COMPARISON`, `roles/`, `guides/`, persona and Slack material.** No
  equivalent — no running service, no persona team, no roadmap beyond the Firefox and Safari ports.
- **`.github/copilot-instructions.md` and the Copilot / CodeRabbit review steps.** No bot reviewer
  is integrated here; `copilot-surrogate` covers the reads-HEAD-not-diff scope in-chat. Re-entry:
  if a bot reviewer is enabled, its dispatch, wait and triage mechanics belong in
  [§The review gate](#the-review-gate).
- **Mutation testing.** ~~There are no unit tests to mutate; the suite is end-to-end. Re-entry: when
  the pure colour utilities in `src/utils/color-utils.ts` get unit tests, and not before.~~ They got
  them on 17 September 2026 (25 Vitest cases), so the condition is met and the decision is open.
- **Phase Validation Protocol, auto-merge criteria, HITL trigger taxonomy.** Chief-clancy's
  autonomous-merge apparatus. Here Alex merges — there is no autonomy to gate. The hub's merge policy is at
  `observe`, which merges nothing.
- **Review checks of the sources:** nas-stacks' watchdog-signal and deploy-reachability audits (nothing here pings a
  watchdog; the deploy path is one manual upload), and moe's per-line convention list (ESLint, Stylelint and Prettier
  enforce it here).
- **`AGENTS.md` generation and sync tables.** `AGENTS.md` is the real file and
  `CLAUDE.md` imports it: no generator, no second copy to drift, and the budget is an `awk` line the author runs, not a CI check.
- **Task-sizing tables in LOC.** The meaningful unit here is which execution context a change
  touches, not how many lines moved; ten lines in `content.js` run in every page on the web.

---

## When to update this doc

A new step enters the review gate; the pre-push suite gains or loses a command; a rule gets
promoted to a gate (update both the ladder and whatever now enforces it); the required status
checks or branch protection on `main` change (rewrite
[§CI](#ci-and-what-it-can-and-cannot-do) to say so); the Web Store upload
is automated (rewrite [§The lifecycle](#the-lifecycle--a-change-end-to-end) rather than amending
it); Safari support starts (packaging gains an Xcode path and the lifecycle forks).
