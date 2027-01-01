# Self-review

For Claude, on a finished change, before its independent review: what to look for here, line by line, that the pre-push
suite mostly cannot see. `da-review:review-change` holds the method, and this page adds this repo's part to its steps 1
and 2. Walk the changed lines again after the review's fixes.

What breaks the extension as a whole is in `AGENTS.md` §Non-obvious constraints, and what the reviewer asks is in
[DA-REVIEW.local.md](DA-REVIEW.local.md). A few of their rules are here too, as lines to check: the top-frame guard,
`sender.tab`, the empty `default:`, `showErrorPopup`, derived values and `host_permissions`. Change one of those in each
place.

## Reviewers

- **`da-review:da-reviewer`** gives the one review each change gets. A change to `public/manifest.json`,
  `public/app/content.js` or the capture (`captureVisibleTab` in `public/app/background.js`) takes the skill's deep row:
  it handles what users have on screen, and a bad upload cannot be recalled.
- **`copilot-surrogate`,** this repo's own, is optional, on a doc-heavy PR. It reads each touched file whole and tries to
  show its factual claims false.

## NOTICED BUT NOT TOUCHING

List what you would improve outside the task, in the PR or in chat, and do not fix it. A drive-by fix hides the real
change and is harder to revert, and one in `public/app/content.js` runs on every page a user opens. If the thing has to
wait for something, say what:

```
NOTICED BUT NOT TOUCHING:
- the loupe's 66ms scroll-stop delay in public/app/content.js is a magic number
→ Want me to add this to docs/BACKLOG.md?
```

Code that nothing uses, such as a class nothing composes or a `switch` case no message reaches, is listed the same way.
Ask before deleting it, and do not keep it without saying so.

## Before you write the word verified

This covers commit messages, PR bodies, comments, docs and your replies.

- **A sentence with _verified_, _confirmed_, _tested_, _proven_ or _works_ has its command beside it,** as it was run, and
  what it printed: `<n> passed (<time>)`, not "e2e passes". Without them, say less.
- **Say which of these you did,** since they prove different things:
    - **Ran the e2e suite:** the built extension loads in headless Chromium, and the three contexts talk to each other. The
      picker tests run on a patched manifest.
    - **Loaded it unpacked** (`AGENTS.md` §Commands): the only way to see a real toolbar click, the `activeTab` grant, the
      error popup or an incognito window. Say which of them you looked at, or that you did not.
- **A green build on a Mac says nothing about the case of a path.** Only CI, on Linux, does. Until its run has finished,
  write "not yet verified on a case-sensitive checkout".
- **A negative has its search beside it:** "nothing else sends this message", "no other module uses this class".

## Diff walk

- No commented-out code, stray `console.log`, or `TODO` with no owner. The `console.warn` calls in
  `public/app/background.js` are meant, and each starts with `CC Checker:`.
- No lint rule is disabled for a single line, and one disabled for a file says why (`docs/CONVENTIONS.md` §Formatting and
  linting).
- `package-lock.json` changed only where `package.json` did. If it moved by itself, the Node or npm that wrote it was a
  different version.

## Extension accuracy

For a change to the manifest, walk `docs/DA-REVIEW.local.md` §The manifest too.

- **A message name is spelt the same everywhere.** Both switches end in an empty `default:`, so a name that matches in all
  but one place does nothing and says nothing. The casing is not regular: `getScreenshot`, but `updateScreenShot`.

    ```bash
    grep -rnoE "'(initChecker|getScreenshot|updateScreenShot|closeColorPicker|closeChecker|colorPicked)'" src public/app test
    ```

- **A new listener for messages in `content.js`** goes inside `if (window.self === window.top)`, since every frame gets
  every message.
- **A new listener in `src/`** returns early when `sender.tab` is set, as `useColorPicked.ts` does, or a message
  that the worker relays is handled twice. **A new relay case in `background.js`** goes below the `tabId === undefined` return.
- **The worker sends to a tab through `sendToTab`,** which catches. The one exception is in `onClicked`, which catches by
  hand, because there the failure is what shows the error popup.
- **`captureVisibleTab` has a `.catch` of its own, and takes `t.tab.windowId`.** `null` would mean the current window,
  which may not be the one that asked.
- **In `showErrorPopup`,** the reset, `setPopup({ tabId, popup: '' })`, is scheduled before anything that can throw,
  `openPopup` is guarded with `typeof`, and both `setPopup` calls name the `tabId`. Otherwise one failure leaves
  `error.html` as the popup for every later click.
- **A listener that the picker adds** is removed in `closeColorPicker`, which `closeChecker` calls before it
  removes anything.

## React accuracy

- **What can be worked out from `background` and `foreground` is worked out on each render,** as `contrast` and `level`
  are in `src/context.tsx`. It is not put in state or in `localStorage`, where it could disagree with them.

The linter sees none of these:

- **A button's label does not change to announce a result.** The result goes in a live region, as in `CopyCta`.
- **A live region is in the DOM before the event, and its text is put in on the event.** Showing a region that already
  holds the text announces nothing.
- **Each child of a `<ul>` is an `<li>`,** with any button inside it.
- **Each `role="tab"` has `aria-controls` naming a real panel.** The arrow keys wrap, Home and End work, and only the keys
  that the hook handles are `preventDefault`ed.
- **The target of a skip link can take the focus.** One that is not a control, such as `#ratio` or `#grades`, needs
  `tabIndex={-1}`. An input does not, and would leave the Tab order with it.
- **A slider goes through `RangeInput`,** whose `min` is 0 unless a caller passes another. Do not pass one without a
  reason. With no `min`, the browser counts steps from the first value, and the slider can never reach exactly 0 or 1.

## CSS accuracy

`npm run lint` and the build pass with any of these wrong.

- **Mobile-first order in the built CSS, not the config.** After a change to a breakpoint, a media query or
  `vite.config.ts`, read what is emitted:

    ```bash
    npm run build && grep -o "@media[^{]*" build/assets/index-*.css
    ```

    Within one module, `(width>=768px)` comes before `(width>=992px)`, or the desktop layout is lost. The whole list is not
    in order, because each file is sorted by itself.

- **Each `styles.<key>` has its class.** CSS Modules are typed so that any key is a `string`, and one with no class is
  `undefined` when it runs. This prints each key that the component's own stylesheet does not have. Check by
  hand what it cannot see: a key built in code, such as ``styles[`${tooltipPosition}Tooltip`]``, and a component with no
  stylesheet of its own name, which it skips, such as `tab.tsx` and `panel.tsx`:

    ```bash
    find src -name '*.tsx' | while read -r f; do css="${f%.tsx}.module.css"; [ -f "$css" ] || continue; grep -oE 'styles\.[A-Za-z]+' "$f" | cut -d. -f2 | sort -u | while read -r k; do grep -qE "\.$k([^A-Za-z]|$)" "$css" || echo "$f: styles.$k not in $(basename "$css")"; done; done
    ```

- **Read each `@keyframes` block you touch.** Its selectors are percentages, `from` or `to`. One typed as `100%%` is
  dropped from the build, and nothing says so.

## Test accuracy

How to write a test is in [TESTING.md](TESTING.md) §Writing a test, and the mutation table that a change to behaviour needs
is under its own heading there. Then check that:

- **The new test failed on the code before the change.** One that was green before proves nothing about it.
- **`patched: true` is set only on the `colour picker (needs captureVisibleTab)` block.** A test that passes only on the
  patched manifest tests a permission that the extension does not have.
- **It asserts a value the app made,** as `readAppState` reads them. A test that works out the ratio again with chroma-js
  tests the library.
- **A count is exact:** `toBe(1)` for the iframe. `toBeGreaterThan(0)` would pass with two of them.
- **Its name says what it asserts,** so that a red line in CI can be understood without opening the file.

## Claims and consistency

- **A script that a doc names exists.** There is no `dev`, `start` or `typecheck`. This prints them all:

    ```bash
    node -e "console.log(Object.keys(require('./package.json').scripts))"
    ```

- **A path in prose runs from the root of the repo.** In a link it runs from the file.
- **A number comes from its source,** not from the last doc that gave it. The two test counts have one home, the table in
  `docs/TESTING.md`, and any other count has one at most.
- **The Markdown you touched is formatted,** with `node_modules/.bin/prettier --write <file>`. Tell the reviewer of a table
  it padded again, so that the padding is not read as an edit.
- **An item that the change finishes leaves `docs/BACKLOG.md`.**

## Security and privacy

- **A screenshot is taken only when the user acts, and is never kept.** That is a click on a Pick button
  (`getScreenshot`), or a scroll or a resize during a pick (`updateScreenShot`). It goes back to the tab that asked, for
  the loupe, and nowhere else. A change that stores it or sends it on is BLOCKING until Alex agrees
  to it.
- **The shipped manifest has no `host_permissions`.** Only `test/e2e/fixtures.ts` may name them:

    ```bash
    grep -rn "host_permissions" public src test
    ```

- **What comes from the page, a message or `localStorage` is checked before it is used,** and a bad value is dropped or
  falls back to the default. `parsePickedColor`, `readStoredColor` and `readStoredColors` show how.
- **The share URL holds the two hex values and nothing else:** no address, title or picture of the page.
- **The iframe keeps `referrerpolicy="no-referrer"`,** and loads `chrome.runtime.getURL('index.html')`, never a remote
  address.
- **There is no API, token or `.env` here.** A change that brings one in goes to Alex first.

## Before the PR, and before the merge

What the PR's title and body hold is in `docs/GIT.local.md` §Pull requests. What must be true before you ask Alex to merge
is in `docs/DEVELOPMENT.md` §The review gate.
