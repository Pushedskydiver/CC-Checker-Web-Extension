# Docs trim, group 5: the README, and the pages for contributors

For the reviewer of this change, and for a later periodic review that asks whether a cut rule would have caught a fault.
Group 5 is `README.md`, with `PULL_REQUEST_TEMPLATE.md`, the issue template and `CODE_OF_CONDUCT.md`. Ticket `CC-008`,
1 January 2027.

**The way back:** the old text is on `main` at `2f76318`: `git show 2f76318:README.md`.

**Size:** `README.md` was 10,471 bytes and is now 6,537.

**What it is for now:** people outside the repo. Someone who uses the extension reads the first half, and someone who wants
to build or change it reads the second. It is written by the core's rules 11 to 17 (`docs/WRITING-DOCS.md`).

"Held now" is where the fact is today.

| Section                                                                               | What was done                                                                                                                                                                                                                          | Held now                                                                                      |
| ------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| Opening and features                                                                  | Shorter. Added what WCAG is, and that the hex values can be copied. Cut the panel's height, the names of its buttons and "WAI-ARIA"                                                                                                    | `docs/ARCHITECTURE.md`; `src/`                                                                |
| Features: the panel's own text in poor contrast                                       | Kept in plain words. **Corrected:** the buttons turn black or white too, not only the text                                                                                                                                             | `docs/ARCHITECTURE.md` §Styling                                                               |
| Install                                                                               | Now a link to the store's listing, which it did not have. Cut the short name                                                                                                                                                           | `public/manifest.json`                                                                        |
| Install: `activeTab` is the only permission, so the panel works only on a clicked tab | Now §What it can access. **Corrected:** it left out that a script loads on every page, which is what a user would want to know                                                                                                         | `docs/ARCHITECTURE.md` §Permissions and resources                                             |
| Install: pages where the icon opens `error.html`                                      | Now §If the panel does not open. **Added** the commoner cause, a page that was open before the install or an update                                                                                                                    | `public/app/background.js`                                                                    |
| Development: the table of commands                                                    | Cut, but for the ones a contributor runs                                                                                                                                                                                               | `package.json`                                                                                |
| Development: the reload loop                                                          | **Corrected:** `npm run watch` does not notice a change in `public/`, so it needs a build first. Seen on 1 January 2027: a line added to `content.js` under `watch` did not reach `build/`, and one added to `app.tsx` started a build | Here, and `AGENTS.md` §Commands                                                               |
| Development: the suite must be green before every push                                | Now "run every check, then open a pull request", which is what a contributor needs                                                                                                                                                     | `AGENTS.md` §Commands, for each push                                                          |
| Development: when CI became a required check, and the index that had old capitals     | Cut. Kept that GitHub runs the checks and that they must pass                                                                                                                                                                          | `docs/GIT.local.md` §What actually enforces any of this; `docs/REVIEW-PATTERNS.md`, pattern 1 |
| Testing: how the suite works, the patched manifest, what it does not prove            | Cut to a pointer. Kept that it cannot click the toolbar icon                                                                                                                                                                           | `docs/TESTING.md`                                                                             |
| Testing: the two counts and their dates                                               | Cut. That finishes decisions (l) and (m)                                                                                                                                                                                               | `docs/TESTING.md`, the first table                                                            |
| Releasing: the four steps                                                             | Cut to a pointer, since only Alex releases. Kept that a merge does not publish                                                                                                                                                         | `docs/DEVELOPMENT.md` §Merged is not published                                                |
| Releasing: how the versions came to disagree                                          | Cut. That the store has been ahead of this repo is kept elsewhere                                                                                                                                                                      | `AGENTS.md` §Non-obvious constraints; git                                                     |
| Project layout                                                                        | Cut from seventeen rows to seven                                                                                                                                                                                                       | The code                                                                                      |
| Project layout: the three contexts                                                    | Cut. The table says what each does                                                                                                                                                                                                     | `AGENTS.md` §Architecture                                                                     |
| Browser support: Chrome                                                               | Shorter. Cut that there is no `minimum_chrome_version`                                                                                                                                                                                 | `docs/ARCHITECTURE.md` §Permissions and resources                                             |
| Browser support: Safari                                                               | **Not changed.** Some of it is out of date. It is corrected with the Safari work (Alex, 1 January 2027)                                                                                                                                | `docs/research/03-safari-firefox-ports.md` §Corrections to existing docs                      |
| Contributing: the commit format                                                       | Kept as an example. **Corrected:** it did not say that only Alex gives out the `CC` number in it, or that a pull request takes the same title                                                                                          | `docs/GIT.local.md` §Commit messages                                                          |
| Contributing: who merges, and the Dependabot exception                                | Kept that Alex merges. Cut the exception                                                                                                                                                                                               | `docs/GIT.local.md` §Who merges                                                               |

**The other pages:**

- **`PULL_REQUEST_TEMPLATE.md`:** every heading stays, since `docs/GIT.local.md` §Body and every pull request use them. Two
  hints were written for a library: a migration path for "existing applications", and a "CLI version". They now ask what a
  user of the extension would notice, and for the Node and Chrome versions.
- **The issue template:** it asked for the Node, npm and CLI versions and a configuration gist, none of which a user of the
  extension has. It now asks for the page's address, the colours, and the browser's and the extension's versions.
- **`CODE_OF_CONDUCT.md`:** read, and not changed. It is the Contributor Covenant 1.4, and its contact address is the one in
  `package.json`.

**Changed with it:**

- `AGENTS.md` §Commands said to press Reload after a change to `public/app/*.js` or the manifest, and not to build first.
- `docs/DEVELOPMENT.md` §Grilling a design here named the reload after a change under `public/`, and not the build.
- `docs/BACKLOG.md`: decisions (l) and (m) are done and gone, and `docs/WRITING-DOCS.local.md` no longer names (l). The Safari paragraph is no longer a question
  there, and research 03 holds the answer.

## The three-question check

On 1 January 2027 a fresh context read the README alone. It was asked what to do when the panel does not open, what the
extension can see and where the colours are kept, and how to get a fix to `content.js` from a clone to a pull request. It
answered all three from the page. It had to read five things twice, and four were reworded: the message that opens instead
of the panel, "the page's picture", the `CC` number, and "service worker" with `nvm`. The fifth is the Safari paragraph. The
reworded lines have not had a second reader.

## Checks proposed, for Alex

None.
