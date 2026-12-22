# Review escapes

Faults that got past a review. The hub's periodic review writes the rows, and they arrive in the hub's next PR to this repo,
so the author of a fix adds none. What each kind means, and what a second row of one class leads to, is in
[`DA-REVIEW.md`](DA-REVIEW.md), "When a fault gets past a review".

| Found      | PR and reviewed commit | The fault                                                                                                                                                                                | What found it                                                                                     | Kind    | What it became                                                                                                             |
| ---------- | ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- | ------- | -------------------------------------------------------------------------------------------------------------------------- |
| 8 Dec 2026 | #129, `6a738ac`        | It corrected "Safari has no `openPopup`" in `docs/ARCHITECTURE.md` and left the same false claim in the reviewer's checklist (`docs/DA-REVIEW.md`) and in `.claude/agents/spec-grill.md` | The confirm round on #146 (`docs/research/03-sources/surrogate-s37-confirm.md`, findings 3 and 4) | outside | Fixed in #149. The hub's `review-change` now says to search for the same fix elsewhere by its meaning as well as its words |
