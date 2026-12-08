# Research 03 experiments — results

The output of research 03 §What must be run before any code: one row per experiment, each result with the
browser version it was read on. **Status (Session 35, 1 November 2026): F1 to F9 ran on Firefox 159.0; no
Safari row has run.** **Session 36 (7 December 2026) re-ran F5 and F6 on 159.0 for `da-review-s35.md`'s four MATERIAL findings, and rows F5, F6 and F8 are rewritten.** Safari 27.0.1, macOS 27.0.1, Xcode 27.1 (as read in Session 35; Xcode is 27.2 on 8 December 2026). Firefox was 152.0.3 when the harness was written
(Session 34) and 159.0 when it first ran; it was updated between the sessions.

## Harness status

The Firefox harness is in `ff-harness/` (its README says what each file does). Session 34 could not launch
Firefox from this app; Session 35 did, and the whole Firefox set ran in one session:

- **The launch needs the session shell's sandbox off.** `launch-ff.sh` run through the Bash tool with
  `dangerouslyDisableSandbox: true` had Marionette listening on 2828 within a second and the profile
  initialised (22 files). Four of Session 34's five attempts ran inside the sandbox (the fifth, `open -a Firefox --args`, dropped its arguments), which is what the log's
  `sandbox_extension_issue_file_to_process failed` line meant: the parent could not issue sandbox extensions to
  `plugin-container.app`. Alex's own terminal was not needed.
- **Firefox 159 grants system access by environment variable, not flag.** The first chrome-context script
  failed with "System access is required. Start Firefox with the `MOZ_REMOTE_ALLOW_SYSTEM_ACCESS=1`
  environment variable"; `launch-ff.sh` now exports it and keeps the 152-era `--remote-allow-system-access`
  flag.
- **`Addon:Uninstall` destroys any tab showing the extension's own pages**, so `lib.mjs`'s `install` parks the
  current tab on `about:blank` first. The runner's first failure ("no such window") was that.
- **A real toolbar click from the chrome context works:**
  `ExtensionParent.apiManager.global.browserActionFor(policy.extension).triggerAction(window)` granted
  `activeTab` (F5's `captureVisibleTab` resolved on a site with no host permission) and opened the popup (F6).
- **Session 36's re-runs** are `s36.mjs` (F5's later ping and second click; F6 with the gesture rule switched on by
  `Services.prefs.setBoolPref` from the chrome context, checked live by a no-gesture control), `s36b.mjs` and
  `s36c.mjs` (whose the console error is). They need `probe-bg.js`'s Session 36 additions: `probe-ping-tab`,
  `probe-mode` (`await-open`, `sync-open`, `quiet`), `probe-openpopup`, `probe-reject`, and the `unhandledrejection` and `error` listeners. Each script ran twice; `s36-output.txt` is the second pass, recorded whole. A "pass" here and in the rows is one
  run of all three scripts (the header comments of `s36b.mjs` and `s36c.mjs` use it for the second and third
  script). The first pass was read in the session through `cut` and not saved; as far as it was read, it differed
  in F6's one anomaly (8 December 2026: this said "differed only in").
- **Session 34's untested alternatives** (`web-ext run`, WebDriver BiDi via Puppeteer) were not needed and
  were not tried.

Safari rows (S1 to S5 and S7 to S9) need the Develop menu ("Add Temporary Extension…", Safari 18.4 and
later); only S6, and S2's iPhone half, need the packager's Xcode project (research 03 §Does Safari need its
own repo). None was attempted, and S6's local half (`xcrun safari-web-extension-packager --no-open
--no-prompt`, then `xcodebuild`) is the one row that needs no Safari UI.

## Results

| #   | Browser (version) | Result  | Read on | Notes |
| --- | ----------------- | ------- | ------- | ----- |
| F1  | Firefox 159.0 | Promises | 1 Nov 2026 | `tabs.sendMessage`, `action.setPopup` and `action.getPopup` with no callback each return a `Promise`; `action.openPopup` is a function; `browser === chrome`. The background ran as a document (`background.scripts` won over `service_worker`: no `ServiceWorkerGlobalScope`, `document` present). No shim needed. |
| F2  | Firefox 159.0 | `sender.tab` set | 1 Nov 2026 | A `runtime.sendMessage` from `probe.html` inside an iframe in a web tab arrived with `sender.tab` (`tabId` 3, `frameId` 21474836481, `url` and `origin` the `moz-extension://` page); the same from a top-level extension tab had `frameId` 0. The relay works unchanged; no tab-id handshake (decision (j)). |
| F3  | Firefox 159.0 | warning | 1 Nov 2026 | `use_dynamic_url` in `web_accessible_resources` is a manifest warning ("An unexpected property was found in the WebExtension manifest"), and `Addon:Install` (temporary) succeeds; the build without it loads with no warnings. The manifests also omit `data_collection_permissions`, and the temporary install raised no warning for it. |
| F4  | Firefox 159.0 | top-level yes; iframe not established | 1 Nov 2026 | On the top-level extension page a Marionette `ElementClick` on the Copy button gave `execCommand('copy')` `true`, `navigator.clipboard.writeText` resolved, `isSecureContext` true, and the system clipboard held the written value. Inside `probe.html` embedded in the web tab the same click fired nothing (`#out` stayed empty twice, 2.5 s, no click error), so the iframe case is not established by this harness, not failed. |
| F5  | Firefox 159.0 | first click the error popup, and a listener is in the document afterwards; second click the checker; `activeTab` works | 1 Nov 2026, re-read 7 Dec 2026 | A temporary install starts with `<all_urls>` granted (`permissions.getAll().origins`). With it, the click's ping resolved in 3 ms and the checker opened (iframe, 475 px padding). After `permissions.remove({ origins: ['<all_urls>'] })` (`origins` then `[]`), a fresh document has no content script: a ping before any click rejected ("Could not establish connection. Receiving end does not exist."). The first click's ping rejected the same way, the checker did not open, `error.html` opened in the popup panel, and `captureVisibleTab` resolved under the click's `activeTab`. A ping sent after that click, with no further click, resolved: a listener had arrived in the document after `onClicked` sent `initChecker`. `da-review-s35.md` MATERIAL 1 reads that as `activateScripts` in Firefox's click path; only the listener's arrival was observed here, not the mechanism. A second click then opened the checker (iframe, 475 px padding, no popup). So the status quo on a revoked site is the error popup on the first click and the checker on the second, and the file can be in a document without any `executeScript`. A signed install's default was not tested. The granted-state readings (`origins` at install, the 3 ms ping, the 475 px padding) are the 1 November run's, which has no saved output; `s36-output.txt` covers the revoked half and a granted baseline (iframe present, ping resolved), and it has no same-age no-click control, so that the click caused the listener's arrival is the likely reading, not a measured one (8 December 2026: the result cell said "then the click injects the script"). _Rewritten 7 December 2026 (Session 36, `s36.mjs`): the 1 November row read "a fresh document got no content script" from the first click alone, and its result was "content script needs the host grant"._ |
| F6  | Firefox 159.0 | popup shows on 159; refused after an `await` under the gesture rule | 1 Nov 2026, re-read 7 Dec 2026 | At 159's defaults a click on `about:blank` (`tab.url` populated, restricted) opened `customizationui-widget-panel` showing `error.html` after the awaited `setPopup`, and two such clicks in a row each fired `onClicked`, so the 500 ms reset unbinds the popup. That says nothing about the gesture: `extensions.openPopupWithoutUserGesture.enabled` is `true` by default on 159 and `openPopup` then needs none. With the pref set `false` in the running browser, on 159: `openPopup` from a message handler with no click rejected "openPopup requires a user gesture" (the control: the pref is live); `openPopup` after an awaited `setPopup` inside `onClicked` rejected with the same message and no panel opened; `setPopup` un-awaited then `openPopup` with no `await` before it resolved and the panel opened; the product's own path on `about:blank` opened no panel, and its `catch` swallows the rejection, so that click shows nothing. The await loses the gesture, so decision (k) is live for the versions that apply the rule (140 to 148: `strict_min_version` is 140.0, and `firefox.md` line 121 has the rule ending at 149); this is 159 with the pref off, not one of those binaries. The console's `uncaught exception: Object { message }` was the harness's own ping: a rejected `tabs.sendMessage` logs that line on Firefox even when the caller catches it, with no source, line or stack. Three readings: a caught, rejected ping alone at a tab with no listener logged one line; the same `about:blank` click with the probe's listener silenced logged none, with the panel open; and the background page's `unhandledrejection` listener, which recorded a control rejection, recorded nothing for the click. The product's error path on a restricted URL leaves no console error; its caught `initChecker` rejection on a page with no listener should log that one line (inferred from the first reading, not read separately). One anomaly: the first pass's un-awaited click at the default pref showed no open panel at 1.5 s though `openPopup` resolved; the later ones all showed it: three in `s36-output.txt`, two of them sampled from 150 ms, and two more in the unsaved first pass. _Rewritten 7 December 2026 (Session 36, `s36.mjs`, `s36b.mjs`, `s36c.mjs`): the 1 November row read "the gesture survived the await on 159", said "below 149" could not be read on this Mac, and left the console error unattributed._ |
| F7  | Firefox 159.0 | device pixels; colours exact | 1 Nov 2026 | The capture was 2560 × 1682 for `innerWidth` 1280, `innerHeight` 841, `devicePixelRatio` 2; the red block sampled `[255, 0, 0]` at (50, 50) and the blue page `[0, 0, 255]` at (300, 300), both scaled by the ratio. The loupe maths holds. |
| F8  | Firefox 159.0 | shape 3 works; a second injection throws | 1 Nov 2026 | With no `content_scripts` and `activeTab` + `scripting`: first ping rejected in 1 ms, `executeScript` resolved in 9 ms, second ping resolved in 6 ms, checker open. A second click found the script (first ping resolved, 1 ms, no inject). An explicit `executeScript` on the same document returns `error: "redeclaration of let scrollStopDelay"` and adds no iframe; after `closeChecker` the iframe is gone, a further injection errors the same way, and the next click reopens the checker. On Firefox under shape 3, a build with no manifest script, the ping-first flow never ran the file twice. The wrap stays required for the Chrome cases in research 03 §The one design change, and F5 shows the manifest script's listener reaching a revoked Firefox document after a click, so a Firefox build that kept the manifest script beside an inject path could run the file twice; neither the status quo nor shape 3 has both (8 December 2026: this said "F5 adds a Firefox case under the status quo"). _Last two sentences rewritten 7 December 2026 (Session 36): the row ended "an idempotent wrap is only needed if something else does", against research 03's own analysis (`da-review-s35.md` MATERIAL 4)._ |
| F9  | Firefox 159.0 | survives quit and relaunch | 1 Nov 2026 | `background`, `foreground` and `colors` written on the extension origin read back after `Marionette:Quit`, a relaunch and a reinstall: `extensions.webextensions.uuids` kept the id's UUID across the restart (temporary add-ons are removed at shutdown, the pref is not). An uninstall-then-reinstall within a session changed the UUID (`bf80a141…` → `13764d37…`), so the origin survives a restart but not an uninstall: `Addon:Uninstall` clears the id's UUID, shutdown does not. |
| S1  | Safari            | not run |         |       |
| S2  | Safari            | not run |         |       |
| S3  | Safari            | not run |         |       |
| S4  | Safari            | not run |         |       |
| S5  | Safari            | not run |         |       |
| S6  | CI                | not run |         |       |
| S7  | Safari            | not run |         |       |
| S8  | Safari            | not run |         |       |
| S9  | Safari            | not run |         |       |
