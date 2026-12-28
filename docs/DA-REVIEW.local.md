# Review frame: CC-Checker's settings

The local half of [DA-REVIEW.md](DA-REVIEW.md), the AIOS hub's core, which is never edited here. Its
readers are the hub's reviewer, and `copilot-surrogate`, which is sent to four of its sections.

**Why a review matters here:** what is merged is later uploaded by hand to the Chrome Web Store, and then runs on every
page its users visit. A bad release is undone only by another upload.

## Reviewer instructions

**The rules file is `AGENTS.md`;** `CLAUDE.md` only imports it. Most defects here have broken something in its
§Non-obvious constraints.

**Read on every review:** this section, [REVIEW-PATTERNS.md](REVIEW-PATTERNS.md), and below, §Claim-extraction pass,
§Verification-claim audit and §Severity labels. Then read what the change touches: the sections named in the next list,
and the matching ones of [CONVENTIONS.md](CONVENTIONS.md). For a doc, read [WRITING-DOCS.md](WRITING-DOCS.md) with
[its local file](WRITING-DOCS.local.md), and check against both.

**Where a fault costs most, by path, and what to read for it.**

- **`public/manifest.json`:** a wrong key ships to every user on the next upload and cannot be recalled. Read §The
  manifest, and `docs/ARCHITECTURE.md` §Permissions and resources, which holds the reasons that JSON cannot.
- **`public/app/**`:** runs in every page a user opens and takes pictures of them, and ESLint is the only linter that
  reaches it. Read §Cross-context consistency, §The plain-JS extension scripts, and [SELF-REVIEW.md](SELF-REVIEW.md)
  §Extension accuracy and §Security and privacy.
- **`src/**`:** the controls of an accessibility tool, and all colour state. Read §React and CSS, and SELF-REVIEW
  §React accuracy and §CSS accuracy. For anything that sends or receives a message, §Cross-context consistency too.
- **`vite.config.ts`:** a rewrite that type-checks can change what is emitted. Compare `build/` before and after, not
  the config.
- **`test/**`, `src/**/*.test.ts` and the two test configs:** a test that proves less than its name says. Read
  SELF-REVIEW §Test accuracy.
- **`package.json`, `.nvmrc` and the tool configs:** a major that a peer range refuses, or that changes a call this code
  makes. Run a changed glob and read what it matched.
- **`.github/**`:** decides what is checked. `main` requires the job by its display name, so a renamed job leaves the
  required check unmatched. A config file must be at the path its tool reads.
- **`docs/**`, `AGENTS.md`, `README.md`, `.claude/**`:** one fact stated in several files and corrected in one. Read each
  touched file whole at the head, and search for the other copies by meaning.

**What to be adversarial about.** The silent failure matters most here: a message that vanishes, a permission that
widens, a listener left live after the panel has gone, a style order the build reversed. Then ask:

- **What does it do on a page that fights back?** The host page can restyle, cover or remove the iframe and the loupe,
  and the eyedropper reads whatever the page draws. A selector, a style or a value in `content.js` that trusts the page
  is a finding.
- **Does it need a step by hand to take effect,** such as a reload of the extension card or a version bumped in two
  files? The change says so where that person will see it.

**Never an improvement here** (the core's "The verdict"), however much else gets better: a change that widens the
permissions, and one that adds a way to fail silently.

**Left to others.** `copilot-surrogate` may run beside you on a doc-heavy PR. Report the drift you meet, and do not
run its pass.

## Claim-extraction pass

Before any checklist, list the claims the change makes, its own new prose included, and check each at its source. The
kinds that have been wrong here:

- **A name:** a message `type`, a manifest key, a CSS Module class, an `@value` token, a `localStorage` key, a `data-cc-*`
  attribute, an npm script, a path.
- **A wiring claim:** "the relay handles X", "the guard covers Y".
- **A quantifier or a word of confidence:** "every", "only", "nothing else", "always", "never", "silently".
- **What Chrome, the store or a build tool does.** Check it against its documentation or an observation the repo records
  with a date, never against another doc's restatement. With neither, mark it UNCHECKED and say what would settle it.
- **What the loaded extension does,** where no e2e test covers it. It cites a dated observation, or says it is unverified.

## Verification-claim audit

The core says what evidence a claim needs. What passes for evidence here and is not:

- **A pass of the picker tests, offered for the `activeTab` grant.** They run on a manifest copy with host permissions.
  What else no test covers is in [TESTING.md](TESTING.md) §What is not tested, stated rather than implied, and a claim
  about any of it says who loaded the extension and saw it.
- **A green CI run that held a retry.** CI retries a failed test once (`playwright.config.ts`), so look for "flaky" in
  the reporter's output, not only at the exit code.
- **A quiet console.** A rejected promise in the service worker shows only in DevTools that nobody has open.

## Cross-context consistency

The extension is three programs that agree by string. The contract is the table in `docs/ARCHITECTURE.md` §Message flows,
and three places read the `type`: a switch in `background.js`, a switch in `content.js`, and an `if` in the effect in
`src/hooks/useColorPicked.ts`. Search all three for each `type` the change adds, removes or renames, and check that:

- each message still has a receiver, spelt the same way. An unknown `type` falls through `default:` and nothing says so;
- a new handler in `src/` says whether it takes the relay or the direct copy, and checks its payload as
  `parsePickedColor` does;
- every `addListener` in `background.js` is at the top level, with no `await` before it, or a worker that Chrome restarts
  misses the event;
- nothing is sent from a sub-frame, and the top-frame guard is intact.

## The plain-JS extension scripts

- Each `chrome.*` promise has a `.catch` or a `try`, with a comment saying why the failure can be tolerated.
- An API that may be missing is guarded with `typeof`. Where something is done and undone later, the undoing is
  scheduled before the step that can throw, as `showErrorPopup` does.
- Each node added to the page has a `data-cc-*` attribute and a `cc`-prefixed class, and goes in `closeChecker`.
- A newly restricted scheme is in `RESTRICTED_URL_PATTERNS` and in the e2e test that classifies them.

## The manifest

- Any addition to `permissions`, `host_permissions`, `optional_permissions` or `web_accessible_resources` is BLOCKING
  until the PR body argues for it. Every page can fetch a listed resource, and so detect the extension by it.
- `use_dynamic_url` stays, `matches` is the same in both places, and `run_at` stays `document_idle`, which the e2e `page`
  fixture relies on.
- Each path exists in that case and has no `./` prefix, and each icon is the size its key says, 128 included. The store
  rejected 2.1.0 on 11 September 2026 until both were so.
- It was loaded unpacked after the change. `npm run build` does not validate the manifest.

## React and CSS

- An ARIA attribute added or removed names the WAI-ARIA pattern it follows.
- An effect that adds a listener or a timer removes it in its cleanup.
- A new visual element has its poor-contrast rules, or the change says why it needs none.
- Stylelint's `no-descending-specificity` is off, so check specificity order by eye.

## Severity labels

The core says what each label means. Here:

- **BLOCKING:** a widened permission or web-accessible resource, a message with no receiver, a new silent failure in the
  picker or the error popup, a path that differs only in case, a false claim of verification, an accessibility regression
  on a shipped control.
- **MATERIAL:** a missed convention, an unverified claim stated as fact, a test that proves less than it says.
