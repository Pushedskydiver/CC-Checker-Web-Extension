# Safari and Firefox ports: research and proposal

The plan for porting the extension to Firefox and then Safari, and the evidence for it. Ticket `CC-007`, one key for both.
Nothing is built. Once the pull requests it leads to merge, the docs they change are the authority.

## The answer

Both ports stay in this repo, with one codebase and one build. Firefox comes first, because it is free and can be tried on
this Mac today.

One design change is needed. Both browsers let the user decide which sites an extension may run on, so the script that
opens the checker may not be on the page when the toolbar button is clicked. The button will check for the script first,
and add it if it is missing.
Each browser also gets its own manifest, the file that describes the extension to it.

All nine Firefox experiments have been run, on Firefox 159. One question is still open there: whether the Copy button works
when the checker is open on a page. None of the nine Safari experiments has been run. Safari also costs 99 USD a year, and
that is not spent until its experiments pass.

## How to read the evidence

The documentation was read on 17 October 2026, and any other date is given beside the fact. Two reports hold the rows,
each with its source, a short quote and a status: `03-sources/safari.md` and `03-sources/firefox.md`. "Row 41" here is line
41 of the report it names. VERIFIED means a primary source: the browser maker's own documentation, source, bug tracker or
staff. A forum post by anyone else is never VERIFIED. Anything UNVERIFIED is in §What must be run before any code, not
stated as fact. `firefox.md`'s closing list of open points leaves out rows 113, 146 and 169, which are unverified in part.
F9 has since settled 169.

What was seen by running the extension, with the browser's version, is in `03-sources/experiments.md`.

## The two questions Alex asked

### Does Safari need its own repo? No.

Apple's packaging tool, `xcrun safari-web-extension-packager` (once `safari-web-extension-converter`;
<https://developer.apple.com/documentation/safariservices/packaging-a-web-extension-for-safari>), generates an
Xcode project with a macOS and/or iOS containing app and a web-extension target. Unless `--copy-resources` is
passed, "the project references the original extension files", and "changes you make to the original extension
update your packaged Safari web extension and vice versa". So the Xcode project can sit in a folder of this repo
(`safari/`) and reference the built files. A second repo would hold only the Xcode project and a copy of them.

What Safari needs that this repo does not have, none of it a reason for a second repo:

- **An Apple Developer Program membership, 99 USD a year**, to distribute at all and to test on an iOS device
  (<https://developer.apple.com/documentation/safariservices/distributing-your-safari-web-extension>,
  <https://developer.apple.com/programs/whats-included/>). Simulators are free, by the report's own claim: Apple's sentence
  covers only the device.
- **An Xcode project**, needed for iOS testing and for any distribution
  (<https://developer.apple.com/documentation/safariservices/running-your-safari-web-extension>). The experiments do not
  need it: since Safari 18.4 a built folder installs temporarily from the Develop menu ("Add Temporary Extension…") and is
  removed after 24 hours or when Safari quits (same page; Safari 18.4 release notes).
- **A distribution channel**: the Mac App Store, or since Safari 18.4 a Developer-ID-signed and notarized app
  outside it (distributing page; 18.4 release notes). iOS is the App Store, as far as Apple's page goes: it does not address
  regional alternative distribution. App Review guideline 4.4 wants the containing app to "include some functionality, such
  as help screens and settings interfaces where possible", and 4.4.2 says extensions "should not claim access to more
  websites than strictly necessary" (<https://developer.apple.com/app-store/review/guidelines/>). Whether the packager's
  default "enable me in Safari" screen satisfies 4.4 is not stated anywhere Apple writes.

### What does Firefox need?

A manifest of its own (decision (c)) with the four changes below, then signing by Mozilla's store (AMO) with a source-code
submission. The three runtime behaviours that had to be seen, not read, all held on Firefox 159.0: `chrome.*` calls with no
callback return Promises (F1), the iframe's messages carry `sender.tab`, and the background's relay reaches the iframe (F2).

1. **`background.scripts` in place of `background.service_worker`.** Firefox has no extension service workers
   (bug 1573659, open since 2019). `public/app/background.js` uses no worker-only API (`self`, `importScripts`) and no DOM,
   so the same file runs as a page in Firefox (F1) and a worker in Chrome. A manifest can also hold both keys: MDN says
   "specify both `scripts` and `service_worker` in the `background` key". Firefox 121 and later then start the page, Chrome
   121 and later ignore `scripts`, and earlier Chromes refuse to load it
   (<https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/manifest.json/background>). Safari, given both,
   runs `scripts` as a page too unless `preferred_environment` says otherwise (same page; WebKit's `WebExtension.cpp`:
   "Scripts takes precedence").
2. **`browser_specific_settings.gecko.id`**: "You must create an ID for signing Manifest V3 extensions; AMO does
   not assign an ID"
   (<https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/manifest.json/browser_specific_settings>).
   Email-shaped, 80 characters or fewer. Current Chromium ignores the whole key without a warning
   (`kIgnoredUnrecognizedKeys`), and an older Chrome printed "Unrecognized manifest key" and ran the extension anyway
   (`firefox.md` row 64). Safari "ignore[s] any unsupported manifest keys".
3. **`browser_specific_settings.gecko.data_collection_permissions: { "required": ["none"] }`**, mandatory for a
   "new extension submitted to addons.mozilla.org from November 3, 2025" (same MDN page; Firefox 140 desktop,
   142 Android). The extension sends nothing anywhere, so `none` is the whole declaration. On Firefox 128 to 139
   an unknown `gecko` sub-key is a warning, not an install error (Firefox 128 release notes).
4. **No `use_dynamic_url`.** "Firefox does not support the `use_dynamic_url` property"
   (<https://extensionworkshop.com/documentation/develop/manifest-v3-migration-guide/>). On 159.0 it is a manifest warning,
   and a temporary install succeeds (F3), so the key goes only so that the extension loads clean. A March 2023 forum post
   shows Firefox 111 rejecting the manifest.

Firefox's `moz-extension://<uuid>` origin is "randomly generated for every browser instance", so the iframe URL is
already per-profile without any key, and `runtime.getURL` from the content script is the documented way to get
it, as now.

## The mechanisms, engine by engine

The nine mechanisms that the iframe design (`docs/ARCHITECTURE.md` §The one decision everything follows from) rests on.
Chrome is today's behaviour. The other two columns are what the documentation says, with what the F rows saw on Firefox
159.0 and the experiment that each open point waits for.

| Mechanism                                                                     | Firefox                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Safari (macOS; iOS where it differs)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `activeTab` from the toolbar click                                            | Since Firefox 48. Grants "the active tab only" (Chrome derives host permissions from the URL); "any navigation resulting in a new document ends the access". No install-time warning.                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Since Safari 14, iOS 15. Apple: "Use the `activeTab` permission to minimize access requests". WebKit attaches a temporary pattern for the current URL on the gesture and clears it when the site changes; "Safari won't display a prompt when granting this permission" (WWDC21).                                                                                                                                                                                                                                                                          |
| `tabs.captureVisibleTab` from the background                                  | Since 47; under `activeTab` only "from Firefox 126" (125 and earlier needed `<all_urls>`). Returns a data URL; the repo passes `format: 'png'`, so the default-format difference is moot.                                                                                                                                                                                                                                                                                                                                                                                                                                             | Since 14, iOS 15. Apple: "Doesn't require `all_urls` permission"; WebKit's error string names "either the 'activeTab' permission or granted host permissions". iOS has unresolved developer-forum reports of cropped or half-resolution captures (iOS 16 to 17), unconfirmed by Apple: experiment S2.                                                                                                                                                                                                                                                      |
| The background relay, addressed by `sender.tab`                               | The background is an event page, not a worker. Whether a message from the iframe carries `sender.tab` is undocumented, and Firefox's own tests do not cover it. F2: it does (`tabId` set, a non-zero `frameId`), every message type in the relay's `switch` reached an embedded extension page, and two picks completed through the product's UI, with `<all_urls>` on the status quo build and with no host access on the shape 3 build. Unlike on Chrome, the content script's direct copy did not reach the embedded page, so there the relay was a pick's only route. Not run: the status quo build with its host access revoked. | Service worker since 15.4, but with both background keys Safari runs the page. WebKit populates `sender.tab` whenever the sending page maps to a tab (`WebExtensionContextAPIRuntimeCocoa.mm`), which an iframe in a tab does; Safari's own behaviour untested: experiment S3. Messages are capped at 64 MiB of JSON, far above a PNG of the viewport.                                                                                                                                                                                                     |
| `document.execCommand('copy')` inside the cross-origin iframe                 | Documented to work in extensions "without special permission in short-lived event handlers triggered by user actions" (MDN, Interact with the clipboard). Firefox supports neither the `Permissions-Policy` header nor the `clipboard-write` directive, so Chrome's `allow` story has no counterpart. F4: `execCommand('copy')` and `writeText` both worked on the top-level extension page. Inside the iframe neither is established, because the harness's click fired nothing there.                                                                                                                                               | WebKit gates copy on `processingUserGesture()` and `writeText` on transient activation, with no origin or policy check in either path; its Permissions-Policy token list has no clipboard entry. Untested in the iframe: experiment S4.                                                                                                                                                                                                                                                                                                                    |
| The iframe panel (`web_accessible_resources` + `getURL`)                      | MV3 object form since 109; "any path can be included" in `matches`. Firefox's own mochitest loads an extension page in an iframe created by a content script, with full extension privileges (bug 1258347, fixed in 49).                                                                                                                                                                                                                                                                                                                                                                                                              | `safari-web-extension://<UUID>`, and "the host of your extension URL changes across every launch of Safari" (WWDC20), so `use_dynamic_url` is "always dynamic" and WebKit does not even read the key. An Apple engineer gave exactly this recipe in June 2025 (`safari.md` row 109): list the HTML under `web_accessible_resources`, build the iframe with `getURL()`.                                                                                                                                                                                     |
| `action.openPopup` for the error popup                                        | Since 109; a user gesture is required before 149. An awaited `setPopup` then `openPopup` inside `onClicked` does not count as the gesture: with the rule switched on by pref on 159, `openPopup` was refused after the `await` and allowed before it (F6). Decision (k).                                                                                                                                                                                                                                                                                                                                                              | Since Safari 16 ("Added the ability to open a Safari Web Extension popover programmatically"). `setPopup({ popup: null })` is accepted from 18; the repo passes `''`, untested: experiment S5.                                                                                                                                                                                                                                                                                                                                                             |
| The `chrome.*` namespace                                                      | Supported "for APIs that are compatible with Chrome", with callbacks. That calls with no callback return Promises, which every `chrome.tabs.*` and `chrome.action.*` call in `background.js` but the popup's reset relies on, is not stated anywhere read. F1: `tabs.sendMessage`, `action.setPopup` and `action.getPopup` do (F5 and F6 saw `captureVisibleTab` and `openPopup` settle as promises), and `browser === chrome` there, so Firefox needs no shim.                                                                                                                                                                       | "Safari web extensions support both the `chrome.*` and `browser.*` namespaces" and "both the callback and `Promise` approaches" (Apple's compatibility page). Whether `chrome.*` without a callback returns a Promise is not said separately (`safari.md` row 41, UNVERIFIED): experiment S8. If it does not, a `globalThis.browser ?? chrome` shim is the fallback.                                                                                                                                                                                       |
| The manifest content script on `<all_urls>`                                   | An opt-in host permission in MV3: "Registered content scripts are only executed if the extension is granted host permissions for the domain." Shown and granted at install from Firefox 127 (not before), revocable per site afterwards. On a revoked site the manifest script does not run (`firefox.md` row 130). A click then goes like this: `initChecker` finds no listener and the error popup appears, a listener arrives in the document after the click, and a second click opens the checker (F5).                                                                                                                          | Does not run until the user grants the site: "the user will see your extension's toolbar icon badge the first time they visit a web site" (WWDC20), and WebKit adds static scripts only for granted patterns. The first click on each new site is the grant; whether the script is injected in time for the same click's `initChecker` is undocumented: experiment S1. `tab.url` in `onClicked` may also be absent until the grant (`safari.md` row 65), and `isRestrictedUrl(undefined)` is `true`, so the error popup would show instead: experiment S7. |
| `localStorage` on the extension origin (`background`, `foreground`, `colors`) | Whether the `moz-extension://` UUID is stable across restarts within a profile is undocumented (`firefox.md` row 169). F9: it is, across a quit and relaunch; an uninstall changes it.                                                                                                                                                                                                                                                                                                                                                                                                                                                | The host changes on every launch (WWDC20) and WebKit's `moveLocalStorageIfNeeded` migrates origin-keyed storage with it, but current Safari's behaviour is not re-documented since 2020 (`safari.md` rows 105 and 113, UNVERIFIED): experiment S9.                                                                                                                                                                                                                                                                                                         |

## The one design change the ports force: how the content script gets in

Chrome injects a manifest content script everywhere at install. Firefox and Safari both treat `<all_urls>` as a
host permission the user controls, so the current flow degrades differently on each. Firefox works on a fresh
install (127 and later), and on a site the user has revoked the first click shows the error popup and the second
opens the checker (F5). Safari badges the icon on every new site and injects only after the grant, with a possible race
against the same click's message (S1) and a possibly empty `tab.url` before it (S7).

The pattern MDN documents for "run on click" is `permissions: ["activeTab", "scripting"]` and
`scripting.executeScript({ target: { tabId }, files: ["app/content.js"] })` inside `action.onClicked`, then
`tabs.sendMessage(initChecker)` (<https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/activeTab_permission>; MDN's `scripting.executeScript` page: it works
"either explicitly as a host permission or using the `activeTab` permission"). Apple documents no such pattern; WebKit
lists `scripting` among its supported permissions (`safari.md` row 219), and App Review guideline 4.4.2 pushes the
same way. Chrome's permission list shows no install warning for `scripting` or `activeTab`
(<https://developer.chrome.com/docs/extensions/reference/permissions-list>).

Three shapes were weighed, and decision (a) settled on the third:

1. **On-click injection everywhere, no manifest script.** Turned down. It changes Chrome's behaviour for every existing
   user, and almost every e2e test loses its resident content script. The harness never clicks the toolbar, so `activeTab`
   is never granted, and injecting from it would need `host_permissions: ["<all_urls>"]` on every test, not the picker tests
   alone. That hollows out `docs/TESTING.md` §Why the picker tests use a patched manifest, and leaves the shipped flow with
   no automated coverage on Chrome.
2. **Two paths: the manifest script for Chrome, on-click injection for Firefox and Safari.** Turned down. Chrome is
   unchanged, but there are two flows to keep in step.
3. **Ping, then inject.** `background.js` keeps its `tabs.sendMessage(initChecker)` and, on
   rejection, calls `scripting.executeScript` and sends again; the manifest gains `scripting`. Chrome's manifest
   keeps its content script, so Chrome users and the e2e harness see no change on any page where the script is
   resident, and the "tab open before install" failure that `background.js` today only reports is fixed.
   Firefox's and Safari's manifests drop the `content_scripts` entry, so neither asks for `<all_urls>` at install, and the
   same `background.js` injects on the click. One code path in the service worker, one manifest difference, and the harness
   stays valid.

What shape 3 brings with it:

- **`content.js` must survive being run twice in one document, and today it cannot.** `scripting.executeScript`
  evaluates the file as a classic script in the tab's isolated world. Its top-level `const` and `let` would be declared
  again in the same global lexical environment, so the second run fails with a `SyntaxError` before any guard can run.
  F8 saw that on Firefox with the file as it is: `redeclaration of let scrollStopDelay`, and no second iframe.
    - **The fix:** the file is wrapped in an IIFE (or a block), with a flag on the isolated world's global
      (`globalThis.__ccCheckerInstalled`, say). The flag is keyed on the listener's existence, never on the DOM: after
      `closeChecker` there is no `[data-cc-checker]`, but the first `onMessage` listener is still registered, so a DOM-keyed
      guard would register a second one and every later message would be handled twice, the fault in
      `docs/REVIEW-PATTERNS.md` §6.
    - **When it happens:** under shape 3 the realistic double run is Chrome's alone, on a click before `document_idle` on a
      loading page. The ping rejects (no listener yet), `executeScript` injects at idle, and the manifest script runs at idle
      too. An extension update also orphans the old listener, so the next ping fails; whether that re-run lands in the same
      world is UNCHECKED. So is whether Chrome's "on click" site access injects the manifest script late, as Firefox seems
      to on a revoked site (F5), which would be another case.
    - **How it is tested:** outside these cases no click runs the file twice, so the Chrome test of the inject path calls
      `scripting.executeScript` twice explicitly, and asserts one iframe and one `closeColorPicker` relay per pick. Neither
      has been read on Firefox with a wrapped file.
- **`document.body` may not exist yet.** The manifest entry's `run_at: document_idle` guarantees a body today;
  `addIframe` and `addCanvas` append to it unguarded. The on-click variant guards for it or waits for
  `DOMContentLoaded`.
- **The inject path needs its own test on Chrome, and a seam to reach it.** The harness never fires
  `action.onClicked`, so `background.js` hoists the click body into a global `handleActionClick(tab)`, registered with
  `chrome.action.onClicked.addListener(handleActionClick)`. A new patched-manifest test (no `content_scripts`,
  `host_permissions: ["<all_urls>"]` so that `executeScript` is legal without the click) calls it through
  `serviceWorker.evaluate`, as the first e2e test calls `isRestrictedUrl`. `docs/TESTING.md` §Why the picker tests use a
  patched manifest is rewritten to name both (phase 1a).
- **In Firefox and Safari the content script is no longer resident on every page.** The `<all_urls>` entry in
  `web_accessible_resources` stays as it is, because the iframe is still built from any site.
- **Chrome's install-time warning for the `<all_urls>` content script stays,** since Chrome's manifest keeps the script. The
  Chrome Web Store listing is re-reviewed for the added `scripting` permission only.
- **`isRestrictedUrl` keeps its place as a fast path.** The `executeScript` rejection catches the engine-specific pages
  (`moz-extension://`, `safari-web-extension://`, addons.mozilla.org) that its Chrome-shaped list does not. If
  `tab.url` is absent on Safari before the grant (S7), the classifier needs a Safari path (treat a missing URL as
  "attempt injection; the rejection decides"), and the `undefinedUrl` case in `test/e2e/extension.spec.ts` changes
  meaning with it.
- **It is also a Chrome release** (§Proposal, phase 1a). Between the upload and any fix, a Chrome user on a page
  where the ping succeeds sees nothing new. Where it fails and `executeScript` also fails they see the error popup, which is
  what they see today.

## Minimum versions

- **Firefox: `strict_min_version: "140.0"`** (decision (b)). The documented facts imply 121 (dual background keys), 126
  (`captureVisibleTab` under `activeTab`), 127 (content-script hosts granted at install), 129 (no attention dot for
  `activeTab`-only MV3 extensions, bug 1851083) and 140 (the data-collection key recognised without a warning). So `140.0`
  admits every behaviour above with no warnings. `128.0` is the floor at which nothing errors, but it admits only browsers
  Mozilla no longer updates: ESR 128's last release was 128.15 on 16 September 2025, and ESR 140's was 140.17 on 29
  September 2026. ESR 153 has shipped since 21 July 2026 (<https://whattrainisitnow.com/calendar/>).
- **Safari.** 15.4 is the MV3 floor (Apple: "Safari 15.4 and later supports manifest versions 2 and 3"); 16 adds
  `openPopup`, which the `typeof` guard already tolerates missing; 18.4 adds temporary install and Developer ID
  distribution, both developer-side. App Review requires the extension to "run on the current version of
  Safari" anyway. `browser_specific_settings.safari.strict_min_version: "15.4"` is the documented choice; on iOS
  the Safari version equals the iOS version.
- **Chrome.** `browserslist` is `chrome >= 111`, and per-browser manifests leave the floor there. A shared manifest carrying
  `background.scripts` would move it to 121, where Chrome starts ignoring the key.

## Does `public/app/*.js` need a build, and does a shared `messages.ts` come back?

Not for Firefox, which needs no shim and no handshake (F1, F2). For Safari it waits for two rows (decision (j)):

- **S8:** if `chrome.*` without a callback returns no Promise, the shim is one line in each plain script plus a typed copy
  for `src/`: three copies of one thing, which is the duplication a shared module would end. Three one-liners are still well
  short of a bundler.
- **S3:** if the iframe's messages arrive without `sender.tab`, passing the tab's id to the iframe is a new message in all
  three contexts, which makes the case for shared constants stronger.

What the ports add:

- **A per-browser manifest step.** Vite copies `public/` verbatim (its `publicDir` default), so a small script
  beside `scripts/package.mjs` (`scripts/manifest.mjs`, say) writes each target's manifest from the base plus a
  per-browser patch:
    - Firefox: the four changes above, with `scripts` replacing `service_worker`, since the dual key only matters for a
      shared manifest, and no `content_scripts`;
    - Safari: `browser_specific_settings.safari`, no `content_scripts`, and the background left as the worker.

    Each target gets its own output directory (`build/` stays Chrome's, for the e2e suite; `build-firefox/`,
    `build-safari/`), so the Linux job can lint the Firefox manifest while e2e runs against Chrome's, and the Xcode project
    references a folder that only ever holds a Safari manifest. `npm run package -- firefox` zips the right one.

- **Possibly one line per file,** for Safari alone. If S8 shows that `chrome.*` returns no Promise,
  `const api = globalThis.browser ?? chrome;` goes at the top of both plain scripts, and a `src/utils/browser-api.ts` typed
  as `typeof chrome` serves the six `src/` call sites. The one type reference, `chrome.runtime.MessageSender` in
  `src/hooks/useColorPicked.ts`, stays. Chrome 148 and later expose `browser.*` itself.
- **`web-ext lint`** (addons-linter) in the Linux CI job, against `build-firefox/`: it is what flags
  `ADDON_ID_REQUIRED`, `BACKGROUND_SERVICE_WORKER_NOFALLBACK` and `MISSING_DATA_COLLECTION_PERMISSIONS`, each
  in the Firefox report.

## Distribution, cost and testing

|                | Firefox                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Safari on macOS                                                                                                                                                                                                                                                                                               | Safari on iOS                                                                                                                                                                |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Channel        | addons.mozilla.org, listed or self-distributed; both signed by AMO, "up to 24 hours", manual review possible at any time. Listed and unlisted versions may share one ID (Mozilla, 2017).                                                                                                                                                                                                                                                                                                                                                              | Mac App Store, or Developer ID plus notarization (Safari 18.4 and later). Notarization "is not App Review".                                                                                                                                                                                                   | App Store (Apple's page does not address regional alternative distribution). Device testing needs the Program; simulators do not (the report's claim, not Apple's sentence). |
| Source review  | Required for bundled or minified code: "You must upload your extension's source code" with a README of build steps, environment and tool versions, and the lockfile; the reviewer rebuilds and "There must be no differences" (<https://extensionworkshop.com/documentation/publish/source-code-submission/>). `npm ci && npm run build` from `.nvmrc`'s Node is the whole recipe today; byte-identical output must be checked once.                                                                                                                  | App Review of the containing app (guideline 4.4), or none under Developer ID.                                                                                                                                                                                                                                 | App Review.                                                                                                                                                                  |
| Cost           | Free.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | 99 USD a year.                                                                                                                                                                                                                                                                                                | Same membership.                                                                                                                                                             |
| CI             | The existing Linux job can lint (`web-ext lint`) and zip the Firefox build.                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | `xcodebuild` on GitHub's `macos-15` image (Xcode 16.4 default); standard GitHub-hosted runners are free for public repositories (<https://docs.github.com/en/billing/managing-billing-for-your-products/about-billing-for-github-actions>), and this one is public. The packager on a runner is untried (S6). | Same image; a simulator run at most.                                                                                                                                         |
| Automated e2e  | Not by Playwright: "Extensions only work in Chromium when launched with a persistent context" (<https://playwright.dev/docs/chrome-extensions>). The Marionette harness in `03-sources/ff-harness/` installs a build, fires a real toolbar click, reads the iframe, the padding and the popup panel, and makes a pick. `web-ext run` is untried.                                                                                                                                                                                                      | None in this harness. Safari 26 "Added support for web extensions in WebDriver", so SafariDriver is a future path.                                                                                                                                                                                            | None.                                                                                                                                                                        |
| Platform notes | Firefox for Android lists MV3 extensions on AMO (since December 2023) and needs at least an empty `gecko_android` object, set only after verifying on a device; BCD oddly marks `web_accessible_resources.matches` false there. Out of scope until desktop ships. Extensions do not run in Firefox private windows by default, and whether one may is "under user control" (<https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/manifest.json/incognito>): a README line, and the toolbar click does nothing there until allowed. | Granting a site "grants the extension access to the site across all profiles, private browsing". A version that "requests more host permissions" is turned off on update (16.4).                                                                                                                              | The loupe uses `mousemove` and `click`; Apple: "Use pointer events instead of mouse events to handle touch interactions." Phase 3 at best.                                   |

## What must be run before any code

Each is a behaviour the design rests on and the documentation does not settle. Every row runs on this Mac, except S6's CI
runner and S2's iPhone half: Firefox from the harness in `03-sources/ff-harness/`, which installs a patched build as a
temporary add-on, and Safari from the Develop menu ("Add Temporary Extension…", 18.4 and later). Results go to
`03-sources/experiments.md`, each with the browser version, and the lines here that rested on the open question are then
rewritten in place.

**Firefox: F1 to F9 have run on 159.0.** The full readings, and what each did not cover, are in the experiments file.

| #   | Question                                                                                                                                                                        | Answer on 159.0                                                                                                                                            | What it decided                                                 |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| F1  | Do `chrome.tabs.*` and `chrome.action.*` calls with no callback return Promises, and does `background.js` load as a page?                                                       | Yes, both.                                                                                                                                                 | No shim for Firefox.                                            |
| F2  | Does a `runtime.sendMessage` from the iframe inside a tab arrive with `sender.tab` set, and does the relay reach the iframe?                                                    | Yes, both, and a pick completes.                                                                                                                           | No tab-id handshake for Firefox (decision (j)).                 |
| F3  | Is `use_dynamic_url` in an MV3 `web_accessible_resources` entry an install error or a warning?                                                                                  | A warning.                                                                                                                                                 | The Firefox patch deletes the key only to load clean.           |
| F4  | Does `execCommand('copy')` return `true` in the iframe's click handler? Does `navigator.clipboard.writeText` also work there?                                                   | On the top-level extension page, yes to both. **In the iframe, not established.**                                                                          | Still open: whether `copyText` is enough as it is.              |
| F5  | With the manifest script kept, does a toolbar click under `activeTab` reach a site whose host permission was revoked?                                                           | The first click shows the error popup, a listener arrives after it, and the second click opens the checker. `captureVisibleTab` works on that first click. | Under shape 3 that first rejection is what triggers the inject. |
| F6  | Does `showErrorPopup`'s awaited `setPopup` then `openPopup` still count as the click's gesture on Firefox below 149?                                                            | No, read on 159 with the gesture rule switched on by pref. At 159's defaults no gesture is needed, and the popup shows.                                    | Decision (k).                                                   |
| F7  | Does `captureVisibleTab` under `activeTab` return the viewport at device pixels, and does a known block sample to its colour?                                                   | Yes, both.                                                                                                                                                 | The loupe's `devicePixelRatio` maths holds.                     |
| F8  | With no `content_scripts` and `activeTab` + `scripting`, does `executeScript` from `onClicked` inject `content.js`, and does the checker open? What does a second injection do? | It injects and opens; the ping before it rejects in 1 ms. A second injection throws on a top-level `let`.                                                  | Shape 3 works on Firefox, and the wrap is needed.               |
| F9  | Are `background`, `foreground` and `colors` still there after a quit and a relaunch?                                                                                            | Yes. An uninstall loses them.                                                                                                                              | `localStorage` stays the store.                                 |

**Safari: none has run.** S1 runs the shape 3 flow against a patched manifest (`permissions: ["activeTab", "scripting"]`,
no `content_scripts`).

| #   | Where  | Question                                                                                                                                                                                                                                                                                                                                        | Decides                                                                                                                         |
| --- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| S1  | Safari | With no `content_scripts` and `activeTab` + `scripting`, does the first click on an ungranted site inject and open the checker, and does the ping resolve, reject or never settle first (no source row covers the no-listener case on Safari)? And with the manifest script instead, is it injected in time for the same click's `initChecker`? | Whether shape 3 works on Safari, and the first-use flow in the README.                                                          |
| S2  | Safari | Does `captureVisibleTab` succeed under the temporary `activeTab` grant on macOS, and does the loupe's `devicePixelRatio` maths hold? Then on an iPhone.                                                                                                                                                                                         | Whether the eyedropper ports; whether iOS is viable at all.                                                                     |
| S3  | Safari | Does the iframe's `runtime.sendMessage` carry `sender.tab`?                                                                                                                                                                                                                                                                                     | Whether the iframe needs a tab-id handshake (decision (j)).                                                                     |
| S4  | Safari | Does `execCommand('copy')` work in the iframe's click handler; is the extension origin a secure context for `navigator.clipboard`?                                                                                                                                                                                                              | Whether `copyText` is enough as it is.                                                                                          |
| S5  | Safari | Does `setPopup({ popup: '' })` unbind the error popup (only `null` is documented, from 18)?                                                                                                                                                                                                                                                     | A one-token change in `background.js` if not; if the popup never shows, decision (k).                                           |
| S6  | CI     | Do `xcrun safari-web-extension-packager --no-open --no-prompt` and `xcodebuild` run on `macos-15`?                                                                                                                                                                                                                                              | Whether Safari gets a CI job, and when.                                                                                         |
| S7  | Safari | In `action.onClicked` on a site not yet granted, is `tab.url` populated?                                                                                                                                                                                                                                                                        | Whether `isRestrictedUrl` needs a Safari path (§The one design change).                                                         |
| S8  | Safari | Does `chrome.tabs.captureVisibleTab(...)` with no callback return a Promise?                                                                                                                                                                                                                                                                    | Whether the shim is needed. Without one, the relay's capture in `background.js` would throw on every pick (`safari.md` row 41). |
| S9  | Safari | Set colours, quit Safari, relaunch, reopen: still there?                                                                                                                                                                                                                                                                                        | Whether WebKit's storage migration survives the per-launch host (`safari.md` rows 105 and 113).                                 |

## Proposal

Order: Firefox first, because it costs nothing, needs no Xcode and no Program membership, its experiments run on
this Mac in minutes, and it forces the per-browser manifest and the injection decision that Safari then reuses.
Phase 1 starts with a Chrome release all the same, since the injection change is in the `background.js` that all three
share.

This section is rewritten for F5, F6 and decision (k), then grilled, before phase 1a's first pull request
(`docs/BACKLOG.md` §The Firefox and Safari ports).

0. **Experiments (no code merged).** F1 to F9 have run. S1 to S9, and F4's iframe half, have not. Output:
   `03-sources/experiments.md`, and this file's open lines rewritten in place. Safari's half of decision (j) at the end.
1. **Phase 1a: Chrome (two PRs, then a release).** First the idempotent `content.js` (the IIFE wrap, the
   listener-keyed flag, the `document.body` guard; no behaviour change, the e2e suite proves it). Then
   `background.js`'s ping-then-inject with `scripting` in the manifest, `handleActionClick` as the seam, and the
   patched-manifest test for the inject path (two explicit injections), with `docs/TESTING.md` §Why the picker tests use a
   patched manifest rewritten to say what it now covers. Two execution contexts, so two PRs (`docs/DEVELOPMENT.md` §One
   change in flight). Released as 2.2.0 (`docs/DEVELOPMENT.md` §Merged is not published), with an observation
   window before 1b builds on it, since the only rollback is another upload. User-visible failure if the inject
   path is wrong on some Chrome: the error popup, which is today's behaviour on an un-scripted tab. No shim here: Chrome
   does not need it, and whether `globalThis.browser` is the same object as `chrome` on Chrome 148 and later is UNCHECKED.
2. **Phase 1b: Firefox (one or two PRs).** Decisions (b) to (d) built: the manifest script and `build-firefox/`,
   `web-ext lint` in CI, the per-browser `error.html` wording, the source-submission README, an AMO account and the first
   listed version. `package.json`'s `name` and `description`, and `README.md`, stop saying "chrome extension". Definition of
   done: a loaded temporary add-on walked through the mechanisms table (open, pick, copy, close and reopen, the error
   popup, a private window, storage after a restart), with the Firefox version in the PR body. The harness runs part of this
   walk, and whether that counts is for this section's rewrite. `docs/ARCHITECTURE.md` and `README.md` updated in the same
   PR.
3. **Phase 2: Safari on macOS.** `safari/` holding the packager's Xcode project referencing `build-safari/`; the
   Program membership; the channel chosen (decision (e)); the containing app's screen; the version derived from
   `package.json` (decision (f)); ignore entries for the packager's template files (`.prettierignore`, ESLint
   `ignores`, `.gitignore` for `xcuserdata/` and `DerivedData/`); a release checklist beside the Chrome one in
   `docs/DEVELOPMENT.md` §Merged is not published; and `README.md`'s Safari paragraph, which still says that `openPopup` is
   unavailable there and that a shim is needed (Alex, 1 January 2027). CI job only if S6 passes and Alex wants it.
4. **Phase 3: Safari on iOS, if ever.** Pointer events for the loupe, `captureVisibleTab` quality on a device, App
   Review. Nothing above depends on it.

### Decisions for Alex

Cited by letter. Alex settled all of these on 7 December 2026, but for (g), on 18 October 2026, and the parts marked open.

- **(a) How the script gets in: shape 3,** ping, then inject. Chrome's manifest keeps the script, and the other two drop it.
  One path in the service worker, with Chrome and the e2e harness unchanged wherever the script is resident, and the
  stale-tab failure fixed. It was Alex's to settle because it adds a permission and changes Chrome.
- **(b) Firefox's `strict_min_version`: `140.0`,** for the reasons in §Minimum versions. **Open:** whether `149.0` should
  replace it. That would remove (k)'s reorder, its check with the gesture rule on and its README sentence for Firefox,
  though not the per-browser `error.html` wording. Every browser under the rule is past its last update: ESR 140 by the
  dates in §Minimum versions, and 141 to 148 by inference from the release train. Nobody has weighed it yet.
- **(c) Manifests: one for each browser, written by a script.** One shared manifest would drop `use_dynamic_url` from
  Chrome, which stops a web page probing `chrome-extension://<static-id>/index.html` for the extension's presence and is what
  the clipboard reasoning in `docs/ARCHITECTURE.md` §Deliberately not changed rests on. It would also raise Chrome's floor
  (§Minimum versions). Safari's background stays the service worker, as Chrome's is and as Apple advises ("Use a service
  worker for better compatibility", `safari.md` row 25). A page with `preferred_environment` is the fallback if the S rows
  show the worker misbehaving.
- **(d) The Firefox add-on ID: email-shaped, 80 characters or fewer.** **Open:** the string itself, which is permanent and
  which Alex names before the first AMO upload. `cc-checker@alexclapperton.co.uk` is only an example.
- **(e) Safari's cost, channel and scope.** The 99 USD is spent after S1 to S9 pass, not before. **Open, with no
  recommendation:** Mac App Store, Developer ID, or both; and whether iOS is in scope at all.
- **(f) Same repo: `safari/` in this one,** with the Xcode project committed and derived data ignored. The package step
  passes `MARKETING_VERSION` and `CURRENT_PROJECT_VERSION` to `xcodebuild` from `package.json`, rather than keeping them in
  `project.pbxproj`, and a one-line check holds that every copy of the version agrees. The two copies there are now have
  drifted once.
- **(g) Ticket key: `CC-007`,** one for both ports, and this file's changes go under it.
- **(h) Order: Firefox first,** with phase 1a's Chrome release named.
- **(i) Doc corrections: made as they are found,** in `docs/ARCHITECTURE.md`. The wording of `package.json` and `README.md`
  waits for phase 1b, when it stops being true.
- **(j) Whether the shim reopens the shared `messages.ts`: not for Firefox.** No shim and no handshake, no question. **Open
  until S3 and S8 run:** Safari's half. If either is needed there, the copies are weighed against a build.
- **(k) The error popup's fallback.** On a restricted URL, call `openPopup` before the first `await`, with `setPopup`
  un-awaited ahead of it. Where a click still shows nothing, accept it and say so in the README. No badge text. The
  `error.html` wording is per browser, since it names the Chrome Web Store. Alex accepted this before it was written down.
    - **Why:** F6. Under the gesture rule, an `await` before `openPopup` loses the click's gesture. That was read on 159 with
      the pref off. That Firefox 140 to 148 behave the same is inferred from `firefox.md` row 121, and no such version ran.
    - **How far the evidence goes:** under the rule, two clicks of the reordered shape ran, and the one recorded showed the
      panel. At the default pref, one of six showed no panel though `openPopup` resolved, unexplained. Those clicks were on
      a web page with the reset scheduled after `openPopup`, not the product's order on a restricted URL.
    - **What it does not cover:** an error shown after an awaited `tabs.sendMessage`.
    - **Owed before it ships:** a check on Firefox with the gesture rule on. The reorder is in the one `background.js`, so
      Chrome gets it too and needs a check by hand: a click on `chrome://extensions`, then another after 600 ms.
