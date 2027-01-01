# Colour Contrast Checker

A Chrome extension that checks the contrast between two colours against WCAG, without leaving the page you are looking
at. WCAG is the web's accessibility standard, and it sets how much text must stand out from its background.

**[Install it from the Chrome Web Store](https://chromewebstore.google.com/detail/colour-contrast-checker/nmmjeclfkgjdomacpcflgdkgpphpmnfe)**

## What it does

Click the toolbar icon, and a panel opens at the bottom of the page. Choose a background colour and a foreground
colour, and it shows:

- the contrast ratio, which updates with every change
- a pass or fail for AA and AAA, the two WCAG levels it checks, for normal and large text

To choose and keep colours, you can:

- type a hex value, or move the RGB or HSL sliders
- pick a colour from the page with the eyedropper, which magnifies what is under the pointer
- swap the two colours
- save up to five pairs, newest first
- copy either hex value, or a link that opens the same pair on [colourcontrast.cc](https://colourcontrast.cc), the web version
  ([its source](https://github.com/Pushedskydiver/Colour-Contrast-Checker))

Screen readers announce when something has been copied, and the arrow keys move between the RGB and HSL tabs. If the
two colours are too close to read, the panel's own labels and buttons turn black or white, so you can still use it.

## If the panel does not open

Clicking the icon shows a short message instead of the panel in two cases:

- **The page was already open when you installed or updated the extension.** Reload the page, then click the icon again.
- **The extension cannot run on the page.** This includes Chrome's own pages, the Chrome Web Store, other extensions'
  pages and files opened from your computer.

## What it can access

- **A screenshot of the tab, only after you click.** The eyedropper reads its colours from one. Chrome allows
  that only on a tab where you have clicked the icon. This is the `activeTab` permission, the only one it asks for.
- **Every page, to wait for your click.** A small script loads on each page so that the panel can open there. It does
  nothing until you click the icon.
- **Your colours stay in your browser.** The current pair and the saved pairs are stored there. A link you copy
  holds its two colours, so whoever you send it to sees them.

## Run it from source

You need npm and Node 24. If you have [nvm](https://github.com/nvm-sh/nvm), `nvm use` selects that version.

1. Install and build:

    ```bash
    npm ci
    npm run build
    ```

2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and choose the `build/` folder.

There is no dev server, because the code needs Chrome's extension APIs. Instead, run `npm run watch`, which rebuilds each
time you save. Then:

- after a change in `src/`, reload the page the panel is open on
- after a change in `public/`, which `watch` does not notice, run `npm run build`. Then click **Reload** on the
  extension's card in `chrome://extensions`, and reload the page

## Check your change

The browser tests need Playwright's own Chromium. Install it once, and again when `@playwright/test` is updated:

```bash
npx playwright install chromium
```

Then run every check:

```bash
npm run lint && npm run test:unit && npm run build && npm run test:e2e
```

GitHub runs the same checks on each pull request, and they must pass before it is merged. `npm run format` fixes the
formatting that `lint` complains about.

The tests cannot click the toolbar icon, so try that by hand. [docs/TESTING.md](docs/TESTING.md) lists what else they
miss, and how to add a test.

## Find your way around the code

| Where                      | What is there                                                                                     |
| -------------------------- | ------------------------------------------------------------------------------------------------- |
| `src/`                     | The panel, a React app                                                                            |
| `public/app/content.js`    | The script on each page, which opens the panel and runs the eyedropper                            |
| `public/app/background.js` | The background script (a service worker), which handles the icon's click and takes the screenshot |
| `public/manifest.json`     | The extension's name, version and permissions                                                     |
| `public/error.html`        | The message shown where the panel cannot open                                                     |
| `test/e2e/`                | The browser tests. Unit tests are beside the code they test, in `src/utils/`                      |
| `docs/`                    | The longer guides. [ARCHITECTURE.md](docs/ARCHITECTURE.md) says how it all fits                   |

## Browser support

Chrome and other Chromium browsers. The styles are built for Chrome 111 and later.

Safari (Safari Web Extensions) is a stated future goal and has not been started. Known gaps,
recorded so the first attempt does not rediscover them: `chrome.action.openPopup` is not
available; `web_accessible_resources[].use_dynamic_url` is Chromium-only; Safari packages
extensions through Xcode (`xcrun safari-web-extension-converter`); `captureVisibleTab` support and
`activeTab` semantics need re-verifying; and Safari prefers the `browser.*` namespace, so a shim
or polyfill is needed. Nothing in the code has been adapted for any of this yet.

## Contributing

Issues and pull requests are welcome.

- **To report a bug or ask for a feature,** [open an issue](https://github.com/Pushedskydiver/CC-Checker-Web-Extension/issues/new/choose).
- **To change the code,** run [every check](#check-your-change), then open a pull request and fill in its template. Say
  whether you added tests.
- **Title each commit, and the pull request,** like `fix: CC-002 - 🐛 Fix issue with rgb options being in wrong order`.
  Alex Clapperton, who maintains the project, gives out the `CC` numbers, so ask for one in an issue before you start.
  The types and emoji are in [docs/GIT.local.md](docs/GIT.local.md#types).

Alex reviews and merges pull requests. Merging does not publish: a release is
[a separate step](docs/DEVELOPMENT.md#merged-is-not-published) that Alex takes by hand.

Please follow the [code of conduct](CODE_OF_CONDUCT.md). Claude Code also works on this project, from the instructions in
[AGENTS.md](AGENTS.md).

## Licence

MIT. See [LICENSE](LICENSE).
