# Rationalisations

What you tell yourself just before you skip a check or dismiss a finding. Read it at that moment, and not at the start
of a review, since a list of excuses read early becomes a menu. If your reason is here, it does not hold until you
have done what the entry says.

Each of these was believed in this repo, and was wrong. The ones that any repo has are in `docs/DA-REVIEW.md`, "Before
dismissing a finding". How each fault works is in `docs/REVIEW-PATTERNS.md`, by the pattern numbers given here.

**Most of them are one thought: "I ran the check, so it is checked."** A branch here built, linted and worked when
clicked, with a layout that had never rendered and a build that failed on Linux. So ask what would have to be true for
the check to have seen the fault. Not "did it build", but "did it build somewhere the fault could show".

## Build

### "It builds on my machine."

A Mac hides a path whose case is wrong, from Git, `tsc` and Vite alike (pattern 1). CI, on Linux, is the proof. Before
a push that adds or renames a path, run pattern 1's command.

### "It's the same config, just typed."

The old code may have done nothing, and the typed version may do something (pattern 2). Where an edit made for the
types touches what orders, filters or compares, read the output and not the types.

### "The type-checker would have caught it."

It proves the shape of a CSS-module import, not that the class exists (pattern 8), and that a path resolves on this
disk, not on one that minds case. For a class, run the command in `docs/SELF-REVIEW.md` §CSS accuracy. For a path,
pattern 1's.

## Test

### "The tests pass."

They speak only for what they cover. Say what that is, and check the fault against `docs/TESTING.md` §What is not
tested, stated rather than implied. For a fix, take it out, build, run the test and see it fail, then put the fix back
and build again. A test that stays green does not test it, but `npm run test:e2e` does not notice a stale `build/`, so
a fix taken out and not built looks the same.

### "It works when I click it."

A click shows one page and one path. A pick that was handled twice looked like one pick (pattern 6), and a second
checker inside an iframe cannot be seen on a page that has none (pattern 4). Say which context you exercised, the
content script, the service worker or the panel, and which message went between them. For a change to a message or the
manifest, write the e2e test first, and keep the click for what the suite cannot reach.

## Review

### "More reviewers means more rigour."

Sixty agents that say "confirmed" are not more evidence than five (pattern 10). Reproduce the fault by hand, and keep
to the limits in `docs/DEVELOPMENT.md` §Scale the fan-out to the repo.

### "It's only a LOW."

Severity is who it hits and what the product promises, not how many lines it takes. A refactor took the "Copied"
message away from screen readers (pattern 7), in a tool that exists for accessibility. Ask who the user is for whom it
is not "only". `docs/DA-REVIEW.local.md` §Severity labels makes an accessibility regression on a shipped control
BLOCKING.

### "I'll fix the a11y later."

Here accessibility is the feature, so it ships in the same slice as the component. Put off once, it came back as
several faults: saved colours outside any list item, tabs that named no panel and swallowed most keys, and skip links
whose target could not take the focus. The linter passed them all, because it checks one element and not how two
relate. Walk `docs/SELF-REVIEW.md` §React accuracy. If it has to wait, list it in the PR, and not only in chat, as
that page's §NOTICED BUT NOT TOUCHING shows, with what it waits for.

## Ship

### "It's configured."

A file that is committed may be one that nothing reads (pattern 9). Nor is activity proof: Dependabot opened PRs here
in 2023 and 2024 while its config sat in the wrong folder, because its security updates do not need the file. Find
what only that file could have caused, such as a PR whose title names your group, or a run on the Actions tab, and
cite it with its date. Until then, say "configured, never seen to run".

### "It's merged, so it's shipped."

A merge changes `main` and nobody's browser. Users run what the store last published from a zip that Alex uploaded,
and the store has listed a version that no commit here holds. Say "merged", "uploaded" or "published", whichever is
true, and follow `docs/DEVELOPMENT.md` §Merged is not published.

## Adding one

One is added on Alex's yes, as `docs/DEVELOPMENT.md` §Process-rule promotion says. It is a thought that someone here
acted on and that proved wrong, in the words they used: a tidied version is one that nobody recognises as their own.
Say what happened here, and give a command that exists or a question with an answer. If a pattern tells the story,
give its number and do not tell it again.
