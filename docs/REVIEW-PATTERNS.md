# Review patterns

Kinds of fault that have happened in this repo, for the reviewer to look for in a change. Read it on every review.

Most of these passed lint, the type check and a build on a Mac. Each pattern says how the fault works, what happened
here, what to look for, and what catches it now. Where that says "nothing", the reviewer is the only check.

A pattern is added only for a fault that happened here, and keeps its number, since other docs cite it. How one is added
is in `docs/DA-REVIEW.md`, "When a fault gets past a review", and how one becomes a rule is in `docs/DEVELOPMENT.md`
§Process-rule promotion.

## 1. A case-insensitive filesystem hides index casing

Git's index can spell a path one way and the disk another, and macOS treats the two as one file. Every import resolves
on the Mac, and a fresh clone on Linux cannot build. Here the index held `01-Atoms/`, `Icon/` and others, while the disk
and every import were in lower case. A clone on a case-sensitive disk failed with `UNRESOLVED_IMPORT` and 21 type errors.

- **Look for:** a path that was renamed or added. This must print nothing: `git ls-files src | grep -E '/[0-9-]*[A-Z]'`.
- **Catches it:** CI, which builds on Linux and is required on `main`. A green build on a Mac does not, and nothing checks a
  path that only a doc names.

## 2. A "typed" rewrite of a silent no-op changes behaviour

Old code does nothing, and nobody has noticed. A rewrite to satisfy the type checker makes it do something, and the
commit reads as a mechanical move. Here the media-query sort had the comparator `b - a`, which gives `NaN` on strings, so
it sorted nothing. Rewritten as `b.localeCompare(a)`, it sorted in reverse: the 768px rules came after the 992px ones and
won, and the three-column desktop layout was lost.

- **Look for:** a commit that says "typed", "modernised" or "inlined". Compare what it emits before and after, not only
  its source. For CSS, the command is in `docs/SELF-REVIEW.md` §CSS accuracy.
- **Catches it:** nothing. No test reads the order of the emitted CSS, or the layout.

## 3. NaN and null crossing the JSON boundary

`NaN` is legal in memory and not in JSON, so `JSON.stringify` writes `null`, and the side that reads it gets a type it
never expected. Here chroma gave a grey the hue `NaN`, `localStorage` kept it as `null`, and an effect in
`src/context.tsx` patched the array in place. Saturating a grey then gave `#111111` instead of `#331111`. The fix was at
the source: `toHslTuple` makes the hue 0 wherever a tuple is made.

- **Look for:** a value from chroma that is stored without going through `toHslTuple`, and an effect that changes an array
  or object it was handed. Put the value right where it is made, never in an effect.
- **Catches it:** the e2e test "changing saturation on a grey keeps hue 0 (no NaN hue)". ESLint's `react-hooks` rules
  refuse an assignment into state and state set in an effect, but not a method such as `.sort()`.

## 4. Tab-addressed messages reach every frame

`chrome.tabs.sendMessage(tabId, …)` goes to every frame of the tab that has the content script. Here the manifest had
`all_frames: true`, so a page with an iframe got a second full checker inside it.

- **Look for:** `all_frames` in the manifest, a handler in `content.js` outside the `window.self === window.top` guard, and
  a new `tabs.sendMessage` whose receiver has no such guard.
- **Catches it:** the e2e test "injects one iframe, the loupe canvas and styles into the top frame only", but only if the
  guard and the manifest both go wrong. Nothing catches one alone.

## 5. Teardown order — listeners outliving the UI

Closing removes what can be seen and forgets what is still listening or still on its way. The next event brings the UI
back, and nothing is left to dismiss it. Here `closeChecker` removed the iframe and left the picker's listeners, so a
scroll after closing took a new screenshot and the loupe came back. Twice since, a screenshot asked for before Escape
arrived after it and did the same (PRs 165 and 166).

- **Look for:** an `addEventListener` with no `removeEventListener` for the same function on the close path; a close path
  that removes the DOM before it stops what can put it back; and a reply that can arrive after the close.
- **Catches it:** the e2e test "closing the checker mid-pick tears the picker down", if `closeChecker` stops calling
  `closeColorPicker`, and the tests on Escape and on closing while a capture is on its way, for a late reply. Nothing
  catches a listener left behind, or the two steps of the close in the wrong order: the suite passes with either.

## 6. Double delivery — broadcast plus relay

A message goes out on one channel for the common case and is relayed on another for a rare one. Both reach the same
handler, which runs twice. Here the content script broadcasts `colorPicked`, and the service worker relays it, because in
incognito windows only the relay arrives. The app handled both, so every pick was applied twice, which looks the same
as once.

- **Look for:** a new relay case in `background.js` whose message also reaches the app directly. The app must handle one
  copy, as `useColorPicked` does by returning early when `sender.tab` is set.
- **Catches it:** for `colorPicked`, the e2e test "picks a colour from the page and closes the loupe", which counts
  `closeColorPicker` messages. For a new message, nothing.

## 7. A live region made `aria-hidden`

The confirmation still shows, so nobody who can see it notices that it is no longer announced. Here a refactor moved the
"Copied" tooltip into a new component and put `aria-hidden="true"` on what had been an `aria-live` region. A shipped
feature was lost, and the change gave no sign of it.

- **Look for:** `aria-hidden` on an element whose content changes when the user acts. For a rewrite, compare with the last
  version that shipped, since the new file's diff does not show what the old one did.
- **Catches it:** for copy and share, the e2e test "copy and share buttons announce their result to assistive tech". For
  any other element, nothing: `jsx-a11y` cannot tell a decoration from a status message.

## 8. Dangling CSS-module keys pass the type-checker

Vite types a CSS module so that any key is a `string`. One whose class does not exist is `undefined` when it runs, and the
style is simply missing. Here `styles.main` and `styles.badgeContent` named classes that were not there.

- **Look for:** a `styles.<key>` with no class. The command that prints them, and what it cannot see, is in
  `docs/SELF-REVIEW.md` §CSS accuracy. Look for the reverse too, a class that nothing uses.
- **Catches it:** nothing, in either direction.

## 9. Config in a directory nothing reads

A config file is committed and looks maintained, and no tool reads it, so the tool runs on its defaults. Here
Dependabot's config sat in `.github/ISSUE_TEMPLATE/` for more than three years, and GitHub reads only
`.github/dependabot.yml`. An ESLint config in `_config/` extended a package that was not installed.

- **Look for:** a config file that is new or moved. Name the tool that reads it, and show that it reads that path. A tool
  that never complains may not be reading its config.
- **Catches it:** nothing.

## 10. Verifier fan-out mistaken for rigour

More agents checking a finding feels like more certainty, and past a point it is only more cost. Here an audit of about
3,700 lines used 139 agents, two to verify each finding. It used up the session's budget twice, and found nothing that
five finders and reproducing by hand had not.

- **Look for:** a plan that sends more agents than there are files in `src/`, or a verifier for each finding. The rule is
  `docs/DEVELOPMENT.md` §Scale the fan-out to the repo.
- **Catches it:** nothing.

## 11. Range inputs without `min` snap to the initial value

With no `min`, the browser counts a slider's steps from its first value, so it may never reach its ends. Here saturation
and lightness could not reach exactly 0 or 1, and the top of the lightness track gave `#fefefe`, not `#ffffff`.
`RangeInput` now sets `min` to 0.

- **Look for:** an `<input type="range">` outside `RangeInput`, and a `min` passed to it without a reason.
- **Catches it:** if `RangeInput` loses its `min`, the e2e test "HSL sliders reach their endpoints and drive the hex",
  which moves one slider. For a slider outside `RangeInput`, or one passed another `min`, nothing.

## The meta-pattern: a fix carrying the next defect

The fix for a finding closes that finding and opens something next to it. Here a test compared how colours were spelt,
so the fix painted each value onto a probe element and compared the colours. A value that could not be parsed then took
the body's colour, which was the expected one, and `notacolor` passed (PR 65). Only a second look at the fix saw it.

- **Look for:** in a fix, what it lets through that the old code did not. Plant the wrong input again.
- **Catches it:** `da-review:review-change`, step 4, which checks each fix both ways.
