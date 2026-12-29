# Architecture

For Claude, before changing how the extension's parts fit together, and for whoever reviews that change. It holds what
the code cannot say for itself: the contract between the three programs, the reason for each manifest key, and what was
decided against. The three contexts themselves are in `AGENTS.md` §Architecture, and the words in
[GLOSSARY.md](GLOSSARY.md).

## The one decision everything follows from

**The checker is a web page the extension injects into the tab, not a popup.** A popup closes when the user clicks
anywhere else, and the eyedropper exists so that the user can click on the page. So the manifest's `action` has no
`default_popup`, and the toolbar click opens an iframe instead. Four things follow:

1. **The iframe is cross-origin.** It is `chrome-extension://` inside an `http(s)` page. Neither side can reach the
   other's DOM, so all that passes between them is a `chrome.runtime` message.
2. **The service worker is a relay.** `chrome.runtime.sendMessage` from the iframe reaches the extension's own pages and
   worker, not content scripts, and the iframe does not know its tab's id. The worker is told both the tab and the window
   by `sender.tab`, so it passes the message on, and it is the one that calls `captureVisibleTab`.
3. **The async clipboard API is blocked in the iframe,** with no `allow` attribute or with a bare
   `allow="clipboard-write"`, so copying goes through
   `document.execCommand('copy')` ([§Deliberately not changed](#deliberately-not-changed)).
4. **The panel is always 475px tall.** `IFRAME_HEIGHT` in `content.js` sets the iframe's height, and pads the host page's
   `body` by as much so that nothing is hidden under it. The app inside responds to width only.

## Execution contexts

- **The content script** has no `chrome.tabs` and cannot capture. It acts in the top frame only, because the service
  worker addresses a tab and every frame in it receives the message.
- **The service worker** has no DOM. Chrome stops it when it is idle, so it keeps nothing that matters once it has
  stopped. The one thing it does keep is each tab's last close of the picker, for a capture that is still in flight.
- **The extension page** cannot see the host page. It owns the state, in the extension origin's `localStorage`.
- **The error popup,** `public/error.html`, is static, with no script.

The three programs share no module, so a message's name is a string repeated in each. Nothing type-checks the two plain
scripts, so a name changed in one place and missed in another is found only by the e2e suite.

## Message flows

This table is the contract. Each message is `{ type, … }`.

| `type`             | Route                                    | Other fields                                |
| ------------------ | ---------------------------------------- | ------------------------------------------- |
| `initChecker`      | Worker → content script                  | `message`, which nothing reads              |
| `closeChecker`     | Iframe → worker → content script         | None                                        |
| `getScreenshot`    | Iframe → worker → content script         | Out: `key`. Back: `key`, `data` (a PNG URL) |
| `updateScreenShot` | Content script → worker → content script | Out: none. Back: `data`                     |
| `colorPicked`      | Content script → worker → iframe         | `key`, `rgb: [r, g, b]`                     |
| `closeColorPicker` | Iframe → worker → content script         | None                                        |

`key` is `background` or `foreground`: the colour being picked.

- **The worker passes on only what came from a tab,** and **the iframe handles only what the worker passed on.** In a
  normal window the content script's `colorPicked` also reaches the iframe directly. In an incognito window only the
  relay does, so the direct copy, which has `sender.tab` set, is the one ignored.
- **One pick, in order:** the iframe sends `getScreenshot`, the worker captures the tab, and the content script shows the
  loupe. A scroll or a resize hides it and sends `updateScreenShot`, whose reply shows it again on a new capture. A click
  sends `colorPicked`. The iframe checks that, sets the colour, and sends `closeColorPicker`, as Escape does too.
- **A capture overtaken by a `closeColorPicker` or a `closeChecker` does not bring the loupe back.** The worker drops the
  reply to `getScreenshot`, because `content.js` cannot tell a cancelled pick from a new one. `content.js` ignores the
  reply to `updateScreenShot` itself, while no pick is open.
- **An invalid `colorPicked` is dropped whole,** with one `console.warn`, and the loupe stays open.
- **`devicePixelRatio` is read on every mouse move,** because the page's zoom, and so the screenshot's scale, can change
  after the script has loaded.
- **`closeChecker()` calls `closeColorPicker()` before it removes anything.** Otherwise a scroll after closing asks for a
  new capture, and the loupe comes back with no panel to dismiss it.

## Permissions and resources

The reasons for `public/manifest.json`, which cannot hold a comment.

- **`permissions` is `activeTab` alone.** A click on the toolbar button grants the one tab it was clicked on, and that
  grant is all that lets `captureVisibleTab` run. A host permission would let the extension capture a tab nobody clicked
  it on.
- **`content_scripts` has no `all_frames`,** and `content.js` listens only where `window.self === window.top`. Without
  both, each iframe on a page would get a checker of its own.
- **`web_accessible_resources` needs only what the host page itself fetches,** which is `index.html`. What that loads in
  turn, such as `/assets/*` and `/images/*`, comes from the extension's own fixed origin and needs no entry. Verified on
  4 September 2026: the favicons and the Buy Me a Coffee logo, neither of them listed, load with HTTP 200 inside the
  iframe. The font is listed too, and nobody has recorded why.
- **`use_dynamic_url: true`** gives `index.html` an address that changes each session, which Chrome redirects to the
  fixed one. A web page can find out which extensions a user has by asking for such a file at a fixed address, and we
  read the changing one as the way to prevent that (Chrome's page on `web_accessible_resources`, 29 December 2026). It is
  also why a bare `allow="clipboard-write"` does not work.
- **There is no `minimum_chrome_version`.** The floor is `browserslist` in `package.json`, `chrome >= 111`, which is what
  the CSS is built for.

The error popup shows on a restricted URL, and wherever `initChecker` finds no content script, as in a tab opened before
an install or an update. The order of the steps in `showErrorPopup`, and the reason for it, are in its comments.

## State

`src/context.tsx` owns it: the two current colours as HSL tuples, and the saved pairs as hex. All else is derived on each
render and never stored. `AGENTS.md` §Non-obvious constraints has the three `localStorage` keys.

- **A stored value is not trusted.** An older build, or a hand edit, may have left another shape. `readStoredColor` falls
  back to the default and `readStoredColors` drops the bad entries, since a throw there would be inside render.
- **Hue is normalised where a tuple is made, never in an effect.** chroma-js gives a grey's hue as `NaN`, which
  `JSON.stringify` turns into `null`, and saturating a colour with that hue gives another grey instead of a red.
  `toHslTuple` makes it 0, and `readStoredColor` does the same for a stored `null`.
- **The default colours have three homes, and nothing links them:** `context.tsx`, `:root` in `src/styles/globals.css`,
  and `public/error.html`. The stylesheet's pair paints first, until the provider writes the current pair onto `body`, so
  a mismatch between those two shows as a flash.

## Build pipeline

`vite build` copies `public/` to `build/` as it is, and bundles all of `src/` into one script and one stylesheet. The
page loads once, inside the iframe, so there is nothing to load lazily: hence `modulePreload: false` and
`codeSplitting: false`.

- **Vite strips types and does not check them.** `npm run lint:ts` is the only type check.
- **`postcss-sort-media-queries` sorts each source file by itself.** The `width >=` queries are in ascending order within one
  module's rules, not across the whole emitted file. How that order was once reversed is in
  [REVIEW-PATTERNS.md](REVIEW-PATTERNS.md), pattern 2.

## Styling

The rules for writing CSS are in [CONVENTIONS.md](CONVENTIONS.md) §CSS.

- **A breakpoint is a width of the user's window,** because the panel is as wide as the window. The main layout is one
  column, then two from `--bp-medium`, then three from `--bp-large`.
- **The theme is two custom properties,** `--background-color` and `--foreground-color`. The provider writes them onto
  `body`, and the components take their colours from them. The exceptions are the Buy Me a Coffee button's
  background and the saved swatches. There is no theme object in JavaScript.
- **Poor contrast is switched in CSS.** Below a ratio of 3 the panel's own controls would vanish against its background,
  so they turn black or white. The provider writes `data-contrast` (`poor` or `ok`) and `data-background` (`dark` or
  `light`) onto `body`, and each component's stylesheet selects on the two. No component reads either from the context.
- **`1rem` is 10px,** set on `html` in `globals.css`. Text weight comes from `font-variation-settings: 'wght'`, since
  Avenir Next is a variable font.

## Testing seam

How the suite loads the extension, stands in for the toolbar click and patches the manifest is in
[TESTING.md](TESTING.md) §How the e2e suite reaches the extension.

These names are the contract with it, so renaming one fails the suite: `#ratio`, `#grades li` with its `aria-label`,
`input#background`, `input#foreground` and the two custom properties in the panel; `[data-cc-checker]`,
`[data-cc-canvas-wrapper]` and `[data-cc-styles]` on the host page.

## Safari and other browsers

Firefox, then Safari, are the next goals, and nothing here is adapted for either. The plan, the evidence and what has been
tried are in [research 03](research/03-safari-firefox-ports.md). What this design rests on, and where the two differ:

- **The content script on every page:** both treat `<all_urls>` as access the user grants, and can take back, site by
  site. So the script may be missing when the toolbar is clicked. This is the one that changes the design.
- **The service worker as the relay:** Firefox has none for extensions and runs `background.js` as a page, so use nothing
  in it that only a worker has. The relay works in Firefox 159, where the content script's direct copy does not reach the
  panel. Not yet tried in Safari.
- **Copying inside the iframe:** not established in Firefox, and not yet tried in Safari.
- **`captureVisibleTab` under `activeTab`:** documented for both, in Firefox from 126. Not yet tried in Safari.
- **`use_dynamic_url`:** Chromium only, from Chrome 130. Firefox does not support it, and Safari's address changes at
  each launch whatever the manifest says.
- **`chrome.action.openPopup`:** in Safari from 16. Firefox before 149 needs a user gesture, and an `await` before the call
  loses it. In Safari, whether `setPopup({ popup: '' })` unbinds the popup is untested.
- **`chrome.*` with promises:** works in Firefox 159 with no shim. Not yet tried in Safari.

Edge is Chromium, and `RESTRICTED_URL_PATTERNS` covers its own pages and its add-ons store.

## Deliberately not changed

Each with what would reopen it.

- **`document.execCommand('copy')`, not `navigator.clipboard.writeText`.** Measured on 12 September 2026 across five
  variants of the iframe:
    - **Why the async API fails:** a bare `allow="clipboard-write"` gives the permission to the origin in the iframe's
      `src`. With `use_dynamic_url` that is the session's address, never the fixed one that the page loads with, so
      `writeText` throws `NotAllowedError`, as with no attribute at all. Without `use_dynamic_url` the attribute worked.
    - **What would grant it:** `allow="clipboard-write *"`, or naming `chrome-extension://${chrome.runtime.id}`. A host
      page that sends `Permissions-Policy: clipboard-write=()` still revokes it, and `execCommand` kept working on that
      page. So the async API could only ever be added in front of `execCommand`, never replace it.
    - **Not even inside a `try`.** The attempt alone logs a permissions-policy `console.error` on every copy, seen in the
      suite's Chromium on 13 September 2026 with `copy-to-clipboard` 4.x, which tries `writeText` first. So what this app
      used of 3.3.3 was ported to `src/utils/copy-text.ts`, and the dependency was removed.
    - **Do not test for it with `navigator.permissions.query`.** It said `granted` in all eight runs, the blocked ones too.
    - **Reopen it** with an attempt behind `document.featurePolicy.allowsFeature('clipboard-write')`, once that is seen to
      log nothing. This is untested, and Safari has no `featurePolicy`.
- **`activeTab` as the only permission:** until a feature needs another. `docs/DEVELOPMENT.md` §Grilling a design
  here has the questions to ask first.
- **The 475px panel:** until a panel that can be resized or docked is designed. The host page's padding and the layout both
  assume the number.
- **`localStorage` as the store:** until the colours must follow the user between browsers or profiles.
  `chrome.storage.sync` would do that, for one more permission.
- **No `minimum_chrome_version`:** until the code needs an API that is missing from a version `browserslist` still allows.
