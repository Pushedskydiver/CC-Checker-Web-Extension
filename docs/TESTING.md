# Testing

For whoever writes, changes or runs a test here. What each test asserts is in the test itself, under a title that says
it. This doc holds what the tests cannot say: how to run them, how to write one that can fail, and what a green run does
not prove.

| Suite                                                                  | Runs                                                       | Command             | Tests |
| ---------------------------------------------------------------------- | ---------------------------------------------------------- | ------------------- | ----- |
| `test/e2e/extension.spec.ts`, on the harness in `test/e2e/fixtures.ts` | The built extension in headless Chromium, by Playwright    | `npm run test:e2e`  | 28    |
| `src/utils/*.test.ts`                                                  | The pure functions, by Vitest, with no browser or `chrome` | `npm run test:unit` | 60    |

This is the one home of the two counts. Change one in the commit that adds or removes a test. A drop that no change
meant is a red flag.

## Commands

The pre-push suite is in `AGENTS.md` §Commands. For one test, or a failed one:

```bash
npx playwright test -g "NaN hue"                              # one e2e test, matched on its title
npx vitest run src/utils/color-utils.test.ts                  # one unit test file
npx playwright show-trace test-results/<test-dir>/trace.zip   # replay a failed e2e test
```

- **`npm run test:e2e` does not notice a stale `build/`,** only a missing one. After a change to `src/` or `public/`, run
  `npm run build` first, or `npm test`, which does both.
- **`--headed` does nothing,** because the `context` fixture passes `headless: true` itself. To watch a run, change that
  locally and do not commit it.
- **A failed CI run keeps its traces** for seven days, as the artefact `playwright-test-results`.

## How the e2e suite reaches the extension

- **`channel: 'chromium'` is pinned** because Playwright's default headless shell cannot load an extension: without it
  the service worker never registers.
- **`openChecker` stands in for the toolbar click.** It sends `initChecker` from the service worker, as `background.js`
  does, so `chrome.action.onClicked` never fires and `activeTab` is never granted.
- **Each test gets its own profile, server and page.** That costs a browser launch each time, and it stays: the app saves
  to `localStorage`, so a shared profile would make the order of the tests matter.

### Why the picker tests use a patched manifest, and why that is honest

`captureVisibleTab`, which the eyedropper needs, works only after a real toolbar click on that tab, and Playwright cannot
click the toolbar. So the `colour picker (needs captureVisibleTab)` block sets `patched: true`, which loads a copy of
`build/` whose manifest adds `host_permissions: ["<all_urls>"]`.

Only that permission differs. The content script, the relay, the loupe and the pixel read are the shipped code. What it
hides is the `activeTab` grant, which is the first entry under
[What is not tested](#what-is-not-tested-stated-rather-than-implied).

## What is not tested, stated rather than implied

A green run says nothing about any of these. `README.md` says how to load the built extension, to check one by hand.

- **A real toolbar click and the `activeTab` grant** that the shipped manifest depends on to capture a tab.
- **The error popup.** `isRestrictedUrl` is tested. `showErrorPopup`, which binds `error.html`, opens it and unbinds it, is
  not.
- **Incognito.** `useColorPicked` handles the relay alone because of it, and the suite runs in a normal profile.
- **A stopped service worker.** No test stops it, so none shows that a pick still works once `lastClose` in
  `background.js` is lost.
- **A real refusal to copy.** The test stubs `document.execCommand` to return false, and dismisses the `window.prompt` that
  then opens. Chrome did show a `window.prompt` from inside the panel (seen by hand, 12 September 2026, with the library
  that `copyText` replaced the next day).
- **The Web Store package:** the zip, and what the store accepts.
- **The value the hex copy button copies.** The share button's is tested, and both use `CopyCta`.
- **The three homes of the default colours.** The first-run test compares the input with the custom property that the app
  itself sets, so it passes when `src/styles/globals.css` or `public/error.html` holds another colour.
- **Any page but the harness's own.** No test runs on a page whose styles or scripts fight the panel.
- **Layout.** No screenshot is compared, and nothing reads the order of the emitted CSS.
- **What the poor-contrast colours paint.** That test reads the custom properties each control sets, not the outline,
  border or hover style that uses them.
- **In `useColorPicked`,** the order of its two calls, and the removal of its listener.
- **Firefox and Safari.** Nothing here runs either.

## Writing a test

### Which suite

A pure function in `src/utils/` gets a Vitest file beside it. Anything that needs the DOM or `chrome.*` is an e2e test:
nothing here mocks `chrome`. A function moved out of a component to be unit tested still needs an e2e test that shows the
app calls it.

### One slice at a time, and red first

One test, the code that passes it, then the next. A slice is one case from a user's action to what they see: "saturating a
grey gives `#331111`", not "every branch of `toHslTuple`". Tests written in bulk test imagined behaviour.

For a bug, the first test reproduces it, and is seen to fail before the fix. One that passes on the unfixed code has
reproduced nothing.

### In an e2e test

- **Act and look as a user would,** through the `Frame` that `openChecker` returns and the host `page`. Import nothing from
  `src/`. Go round the interface only for what a user cannot cause or see: a call in the service worker, a relayed
  message (`sendToActiveTab`), a stubbed refusal, or what is in `localStorage`.
- **Find elements by role and accessible name,** so that the test fails when the accessibility does. An id is fine where it
  is the app's own contract, such as a skip link's target.
- **Assert on named, visible values:** the ratio, an input, a custom property, an ARIA attribute, the cursor.
  `readAppState` reads most of them at once. No snapshots: one would break on every style change and be approved unread.
- **Set a range input with `setRange`, never by assigning `.value`.** React tracks that property, so after a plain
  assignment it sees no change and never calls `onChange`. Playwright's `fill` works on a range too, but the suite uses
  `setRange` for every slider, to keep one way. Either way the browser moves a value to the slider's nearest step without
  an error, so assert on the hex. Use `fill` for the text inputs.
- **Wait for a condition, not a time.** `waitForTimeout` is for proving that something did not happen, which cannot be
  waited for, and for the content script's start, which gives no signal (the `page` fixture). Keep it short, and say what
  it is for.
- **Count what must happen once.** A colour applied twice looks the same as once, so the pick test counts
  `closeColorPicker` messages: two would mean that `useColorPicked` handled both copies.
- **A fixture that opens a server calls `closeAllConnections()` before `close()`.** Chromium keeps its sockets alive, so
  without it every assertion passes and the test still times out.

CI retries a failed test once. Treat a pass on the retry as a finding, not a pass.

### In a unit test

**Test both sides of a threshold.** With only the passing side, a threshold that drifts down goes unseen, and `getLevel`
would grade a failing pair as a pass.

`#ratio` rounds to two decimals and the grades do not, so a ratio of 4.498 shows as `4.50` and fails AA. That is not a
bug: WCAG's thresholds are not rounded to.

## The mutation table

For every behaviour change or guarded refactor in `src/**` or `public/app/**`, whoever builds it breaks each changed
line or rule by hand at least once: invert a condition, change a value, delete a rule (breaking its selector counts),
drop an effect dependency. For a test that pins a visible outcome, mutate the layer that produces the outcome, such as
the stylesheet, as well as the one that decides it. For each mutant:

- run the narrowest command that should catch it (`npx vite build && npx playwright test -g "<title>"`, or
  `npx vitest run <file>`);
- record the result (`1 failed`), restore the file, and confirm green again, all before committing the slice, so no
  mutant can reach a commit.

A mutant that stays green is a finding, not something to drop. Pick values that differ from every plausible wrong
answer, not only from the right one: a test value that equals the fallback hides the fallback. A refactor guarded by an
existing test has no new red run, and the table is its evidence. A docs-only change has none.

This is done by hand. Whether to adopt a tool that does it is Alex's open question ([BACKLOG.md](BACKLOG.md), decision (f)).
