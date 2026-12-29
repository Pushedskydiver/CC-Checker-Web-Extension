# Glossary

For Claude: what this repo's words mean, where a word has a second meaning, a different name in the code, or a sense you
could not guess. Use them the same way in comments, commit messages, `PROGRESS.md` and review findings. How each thing
works is in the file or doc named with it.

## Extension

- **Execution context,** or "context" on its own: one of the three programs below. They share no code and agree only
  by message. Two other things go by the same word: `src/context.tsx` is a React context, and a "fresh context" or the
  "context guard" is about what a Claude session holds.
- **Content script:** `public/app/content.js`, in the page the user is on, which is the **host page**.
- **Service worker:** `public/app/background.js`.
- **Extension page:** the React app, `index.html` and `src/`, in an iframe on the host page.
- **The panel:** that iframe, `[data-cc-checker]`, 475px tall at the foot of the host page. "The checker" is the panel
  with all that comes with it: the loupe and the added style. In the code,
  `[data-cc-checker]` is the iframe alone, but `initChecker` and `closeChecker` act on all of it.
- **Relay:** the service worker passing a message on between the other two. In a normal window `colorPicked` also
  reaches the extension page straight from the content script. That is the **direct copy,** and it is ignored, since in
  an incognito window only the relay arrives.
- **Message names** are in `docs/ARCHITECTURE.md` §Message flows. Mind the capitals: `getScreenshot`, but
  `updateScreenShot`.
- **Eyedropper,** or "picker": the whole feature that takes a colour from the host page. The **loupe** is the round
  magnifier that follows the mouse while it runs, `[data-cc-canvas-wrapper]`.
- **`activeTab` grant:** the right to capture one tab, which Chrome gives when the user clicks the toolbar button on
  it. Having `activeTab` in the manifest is not the grant.
- **Patched manifest:** the copy with wider permissions that the e2e picker tests load, never the shipped one
  (`docs/TESTING.md` §How the e2e suite reaches the extension).
- **Dynamic URL:** what `use_dynamic_url: true` in the manifest gives: an address for `index.html` that changes each
  session, so that a page cannot tell the extension is installed by asking for a file at a fixed address.
- **Restricted page:** one the checker cannot open on, by `isRestrictedUrl` in `background.js`, such as `chrome://` or
  the Web Store. A tab opened before the extension was installed or updated is not one, though it shows the same
  **error popup** (`public/error.html`) until it is reloaded.

## Colour

- **HSL tuple:** `[h, s, l]`, with `h` in degrees, and `s` and `l` from 0 to 1. Its type, `TColorTuple`, is also the
  type of an RGB triple, so the type alone does not say which one you have.
- **Hue normalisation:** storing a grey's hue, which chroma-js gives as `NaN`, as 0 (`docs/ARCHITECTURE.md` §State).
- **Ratio:** the WCAG 2 contrast ratio, from 1 to 21, `contrast` in the code. The panel shows two decimals, and the
  grades use the unrounded number.
- **Grades:** the four passes or fails, for AA and AAA at normal and large text. The code calls them `level`.
- **Poor contrast:** a ratio below 3, where the panel's own controls turn black or white so that they can still be
  read (`docs/ARCHITECTURE.md` §Styling).
- **Saved colours:** the pairs the user keeps, stored under `colors`. The current pair is stored too, under
  `background` and `foreground`, and is not one of them.
- **Share URL:** a link that opens the current pair in the sibling web app, https://colourcontrast.cc.

## Process

- **The hub:** the AIOS repository, which holds the docs, skills and reviewer that Alex's repos share.
- **Merged, uploaded, published:** three different things. Merged is on `main`. Uploaded is with the Chrome Web Store
  for its review. Published is what users have. A change that is only merged is never called "shipped", "live" or
  "released" (`docs/DEVELOPMENT.md` §Merged is not published).
- **Re-entry:** what would have to happen for something set aside to be taken up again.
- **`spec-grill`, `da-review` and `implementer`,** in records up to 22 December 2026: this repo's own agents, now the
  hub's `da-review:grill-design`, `da-review:da-reviewer` and `build:implementer`.
