# Development process

For whoever plans, builds, hands over or releases a change here. The order of work is the hub's ([GIT.md](GIT.md), "The
order of work"), its skills hold the method, and the commands are in `AGENTS.md` §Commands. This doc holds what this repo
adds to them.

## One change in flight

**One branch, one PR, one concern.** The Vite migration put a build tool, React 19, a TypeScript toolchain and a dozen
fixes on one branch, and each regression then had to be traced to its cause by hand, because the history could not say.

**A PR that changes `content.js`, `background.js` and `src/` together is three changes.** Faults here hide in the messages
between them. Size a task by which of the three it touches, not by its lines: ten lines in `content.js` run in every page.

## The review gate

Before writing anything, take the architectural pass in `AGENTS.md` §Process directives. The question it most often needs
here: _does this patch a symptom, where the value should have been made right at its source?_ The grey-hue fault was first
patched in an effect, and went only when `toHslTuple` made the hue 0 (`docs/REVIEW-PATTERNS.md`, pattern 3).

**Every PR an agent opens gets one review,** by `da-review:da-reviewer`, from a fresh context (Alex, 22 December 2026).
`da-review:review-change` has a "None" row, for a typo or a doc's wording. It does not apply to a PR here, since git-guard
opens none without a review. No deploy follows that would fail loudly, so a fault that gets past waits for a user.

### Grilling a design here

Grill, by `da-review:grill-design`, a workstream from `docs/BACKLOG.md` or `PROGRESS.md` before it is built, a release
plan, a change to a permission or the manifest, the Firefox and Safari ports, and a rule about to go into
`docs/CONVENTIONS.md` or `docs/GIT.local.md`. Add these questions to the skill's own:

- **What signal proves this worked in a real browser?** If the proof is "the tests pass", which entries of
  [what is not tested](TESTING.md#what-is-not-tested-stated-rather-than-implied) does it leave open? For each, the design
  has a step with the extension loaded unpacked, and names who looks.
- **Does it need a permission, or a gesture the suite cannot make?** `captureVisibleTab` works only after a toolbar click
  on that tab. A design that needs a new permission says so and argues for it, since the store reviews any widening.
  Chrome's permission list gives `tabs` a warning at install, and `scripting` and `storage` none (29 December 2026).
- **Which frame, which window and which browser?** A design that says "the tab" has not answered. A message to a tab
  reaches every frame, only the relay reaches the panel in an incognito window, and `docs/ARCHITECTURE.md` §Safari and
  other browsers says how the other two differ.
- **What does it do on a page that fights back?** The host page can restyle, cover or remove the iframe and the loupe, use
  `!important`, and draw anything under the eyedropper.
- **What do users have until a fix lands?** A bad release is undone only by another upload with a higher version, after
  the store's review. A design that touches `content.js`, `captureVisibleTab` or the manifest says what a user sees in the
  meantime.
- **What has to be kept in step by hand?** Here that is the version in two files, the default colours in three, and a
  build and a reload of the extension card after a change under `public/`. No check holds any of them.
- **Is its own fan-out scaled to the thing being checked?** ([§Scale the fan-out](#scale-the-fan-out-to-the-repo))

Give the reviewer what the design should match:

- **A plan in several commits:** the approved `CC-004` plan (`git show dd868ca:PROGRESS.md`), and
  [§Merged is not published](#merged-is-not-published), the step most plans forget.
- **A rule:** `docs/CONVENTIONS.md` §Authoring these rules, and [§Process-rule promotion](#process-rule-promotion).
- **The manifest:** `docs/ARCHITECTURE.md` §Permissions and resources.

### Building a planned item

By `build:implementer`, on the model and effort in `docs/SESSION-HANDOFF.local.md`. This repo adds:

- **A choice that is Alex's stops the worker:** a permission, a manifest entry, a dependency, a release, a policy line or a
  ticket key.
- **One green commit per slice.** The red run goes in the report and is never committed, so no red commit reaches `main`.
- **A mutation table** for each behaviour change or guarded refactor in `src/**` or `public/app/**`
  ([TESTING.md](TESTING.md#the-mutation-table)).
- **`npm ci` before any other command in a fresh worktree,** which has no `node_modules`. A bare `npx` there fetches from
  the registry, not the pinned version.
- **The coordinator runs the pre-push suite,** on the branch's head, in the checkout that pushes, just before the push. The
  worker runs what proves each slice, and the full suite once on the final tree if the item touches `src/**`,
  `public/app/**` or `test/**`.

### What must be true before asking Alex to merge

`da-review:review-change`, "Done", holds, and so do these. Fix one that does not, rather than raising it as a caveat:

- The pre-push suite is green locally, whatever the diff touched, and CI is green. Read the log of CI's `quality` job:
  green proves that it ran, not that it covers the change.
- The `version` fields are untouched, unless the PR is the release. Then both have moved together.
- There is no conflict with `main`.

**Some changes need Alex to read the substance.** Say which of these applies when you hand over:

- `public/manifest.json` changed.
- `public/app/content.js` or `captureVisibleTab` in `background.js` changed. They run in every page and take pictures of
  it, so they are a matter of privacy.
- `.github/workflows/**` or `.github/dependabot.yml` changed, or a file `docs/GIT.local.md` §Blast-radius docs names.
- A finding about privacy, a permission or a behaviour that got worse was dismissed and not fixed, at any severity.
- A review and the author, or two reviews, disagreed on a fact. Settle it at the source first: the file, what `build/`
  holds, or the running extension, not whichever sounded more thorough.

## Scale the fan-out to the repo

Set the size of a check by the size of what is checked. Here one reviewer reads the whole diff, and no finding gets a
verifier of its own. If the agents you are about to send outnumber the files in `src/`, reproduce the fault by hand
instead. The 139-agent audit behind this is `docs/REVIEW-PATTERNS.md`, pattern 10.

- **Two agents at once, at most.** Four sent together on 12 September 2026 all died on the session limit (HTTP 429)
  before doing any work.
- **Settle by shell first** whatever a `grep`, a `diff` or one `node` line can answer. Agents get what needs a build or a
  browser.
- **Each concurrent reviewer or builder gets its own worktree, named in its brief.** One that reads the live checkout sees
  whatever the coordinator does there, and has had to take its figures again. For a reviewer it is
  `git worktree add --detach <path> <sha>`. Remove it afterwards.
- **Do not rely on the `Agent` tool's `isolation: worktree` for this.** In its one trial, on 29 September 2026, with
  `worktree.baseRef` unset, it started at `main` and not at the commit under review. The setting `"head"` is untested.

## Merged is not published

**A merge changes what `main` says, and nothing that a user runs.** No workflow and no store API joins the two. Say
"merged", "uploaded" or "published", whichever is true, in a commit, a PR and `PROGRESS.md` (`docs/GLOSSARY.md`
§Process).

To release:

1. Read the published version on the store's public listing ([GIT.local.md](GIT.local.md#releases)). The store refuses a
   version that is not greater, and it has been ahead of this repo before.
2. In a PR, set `version` above it in both `package.json` and `public/manifest.json`. This is part of a release alone: a
   feature PR that bumps it claims a release it cannot make.
3. On `main`, once that has merged, build, load `build/` unpacked, and check by hand each entry of
   [what is not tested](TESTING.md#what-is-not-tested-stated-rather-than-implied) that a loaded extension can show. Say
   which were not checked.
4. From the same commit, Alex runs `npm run package` and uploads `cc-checker-<version>.zip` in the store's developer
   dashboard.
5. Once the store accepts it, tag the commit the zip was built from ([GIT.local.md](GIT.local.md#releases)).

## Process-rule promotion

- **A practice becomes a rule** in `AGENTS.md` or `docs/` when real work has needed it twice, and Alex says yes. The first
  time, it is written up in `docs/REVIEW-PATTERNS.md`, or in the `PROGRESS.md` entry of the session that met it.
- **A rule with no exceptions gets a check,** wherever one can catch it: a test, a lint rule, a CI step or a hook. It does
  not wait to be broken first (Alex, 28 December 2026). Whether to build one is his call.
- **A new check is seen to fail on a planted fault** (`docs/CONVENTIONS.md` §Verify a gate can fail), and to pass once in
  CI before it is required on `main`.
- **A rule that every repo needs** goes to the hub.

## State-surface ownership

Each fact has one home ([WRITING-DOCS.md](WRITING-DOCS.md), rule 3). When one moves, its old copy and every pointer to it
change in the same commit. `docs/CONVENTIONS.md` §Where a thing gets written down says which file takes which kind of
thing. These are the homes it does not name:

| Fact                                         | Home                                                                                         |
| -------------------------------------------- | -------------------------------------------------------------------------------------------- |
| Git, review, handoff and doc rules           | The AIOS hub, in the files `.aios/lock.json` lists. What is this repo's is in `*.local.md`   |
| What each path risks, for a reviewer         | `docs/DA-REVIEW.local.md` §Reviewer instructions                                             |
| What the extension may do                    | `public/manifest.json`. The reasons are in `docs/ARCHITECTURE.md` §Permissions and resources |
| The published version                        | The store's public listing. It is not in this repo                                           |
| The default colours                          | Three files that nothing links: `docs/ARCHITECTURE.md` §State                                |
| How many tests there are, and what they miss | `docs/TESTING.md`                                                                            |
| Commit types and ticket keys                 | `docs/GIT.local.md`                                                                          |

A fact filed under a heading narrower than itself gets lost. The version was in two files that nobody had written down as
a pair, so each was bumped as if it were the only one.

## Deliberately not adopted

Each with what would reopen it. `docs/BACKLOG.md` has two more that are Alex's to decide, a mutation gate (f) and an index
of docs (g).

- **Release tooling,** such as changesets or a release workflow: until a store upload is automated. The release is one zip
  and a dashboard, and nothing goes to npm.
- **A bot reviewer on GitHub:** until Alex turns one on. Who starts it, waits for it and sorts its findings then goes in
  [§The review gate](#the-review-gate).
