# Conventions

For Claude, before writing or reviewing code here: how `src/`, its CSS and `public/app/` are written, and where a reason
or a rule is written down. A rule that a tool holds names the tool. The others are held by this page and the review
alone. What breaks the extension, and not only its style, is in `AGENTS.md` §Non-obvious constraints.

To see the style, read `src/components/01-atoms/badge/` and `src/components/02-molecules/color-control/`.

## Authoring these rules

- **A rule that a tool can hold goes in the tool's config,** not here (`docs/DEVELOPMENT.md` §Process-rule promotion,
  which also says when a practice becomes a rule).
- **A rule here gives its reason, as the concrete thing that goes wrong.** Style may rest on judgement, such as when a
  comment earns its length. Then the reason has to be clear enough to settle a case the rule does not name.
- **If a rule forces code that is hard to read,** say so in the PR and change the rule or its config there, rather than
  work round it. The commit that changes or removes one says why.

### Where a thing gets written down

| It belongs in                                             | When                                                                                               |
| --------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| The source file, next to the line                         | Why a value, a guard or an order is as it is. The default. A doc points to it and does not copy it |
| `eslint.config.mjs`, `stylelint.config.mjs`, `tsconfig.*` | What a tool can hold, and each relaxation, with a comment saying why                               |
| `.github/workflows/ci.yml`                                | What must be green before a merge                                                                  |
| `docs/`                                                   | How work is done, reviewed, tested and released                                                    |
| `PROGRESS.md`                                             | What is finished and what is next. Never a rule                                                    |
| `docs/BACKLOG.md`                                         | Work carried but not next, and decisions open for Alex                                             |
| `AGENTS.md`                                               | Only what a session must know before it touches anything, and pointers to the rest                 |

`docs/DEVELOPMENT.md` §State-surface ownership has the homes of single facts.

## Comments

- **Say why, not what.** `min = 0` in `range-input.tsx` needs no gloss. That a slider with no `min` can never reach
  exactly 0 or 1 does, because nobody could work it out from the value.
- **Name what went wrong, and the date,** not a principle. "4 September 2026: every pick was handled twice, because the
  broadcast and the relay both arrive here" can be checked. "For robustness" cannot.
- **Say how a claim was checked,** if it was. If it was not, say that.
- **Say where a check stops.** `test/e2e/fixtures.ts` says that the picker tests load a patched manifest, and so that the
  real toolbar grant is not covered.
- **Put it on the line someone would change.** Length is no fault: one value may need a paragraph. A comment that
  repeats the code, or that the code has overtaken, is one.

## TypeScript and React

- **A component is a plain typed arrow function,** `export const Name = ({ … }: TName) => …`, with its prop type above it
  in the same file. ESLint refuses `React.FC`, `FC` and `FunctionComponent`, which add nothing to a typed parameter.
  `children` comes from the prop type.
- **Exports are named,** but for `App` and `ColourContrastProvider`.
- **Every declared type starts with `T`,** and is a `type`, not an `interface`. The interfaces in `src/context.tsx` and
  `wcag.tsx` stay as they are.
- **Destructure a tuple with defaults,** `const [h, s = 0, l = 0] = hsl`, rather than index it and assert:
  `noUncheckedIndexedAccess` makes each element possibly `undefined`.
- **Do not change a value you were handed.** Copy it, change the copy and pass that on, as `ColourControl.handleChange`
  does. ESLint's `react-hooks/immutability` refuses an assignment into state, a context value, a prop or a hook's argument.
  It does not see a method that changes the array, such as `.sort()` or `.reverse()`, nor a change made in a plain
  function.
- **An effect only reaches outside React:** it subscribes, writes to `body`, or cleans up. ESLint refuses one that sets
  state as it runs. Where a subscription needs current state, use `useEffectEvent`, as `useColorPicked` does, so that it
  subscribes once.
- **Only `src/context.tsx` touches `localStorage`.** A component changes a colour through the functions that
  `useColourContrast` returns, so the stored colour and the shown one cannot differ.
- **In `src/`, only `useColorPicked.ts`, `color-picker-cta.tsx` and `actions.tsx` call `chrome.*`.** Keep it to those, or
  say why not.
- **Conditional classes go through `clsx`.**

## Files and naming

- **Files and directories are kebab-case.** A hook is the exception: it has a file of its own in `src/hooks/`, with the
  hook's name (`useTabbed.ts`). Only `useColourContrast` has none: it is beside its context, in `src/context.tsx`.
- **The tiers are numbered:** `01-atoms`, `02-molecules`, `03-organisms`, `04-layouts`. A component imports from its own
  tier or a lower number, never a higher one, so that no two tiers depend on each other. Nothing
  checks this.
- **A component's directory holds `<name>.tsx` and `<name>.module.css`,** the second only if it has styles. An organism's
  own parts go in `components/` inside it.
- **Import by `~/` from another directory, and relatively from the same one, from a sibling in the same tier, or between
  an organism and its own `components/`:** `~/utils/color-utils`, but `../text/text`. `src/app.tsx` and
  `src/context.tsx` use `./`, being at the root.
- **Imports come in four groups, with a blank line between:** packages, project modules, the CSS module, then
  `import type`. Nothing checks the order. ESLint does refuse an import used only for types that is not marked `type`.
- **Rename a file's case with `git mv`,** and in a commit of its own. `AGENTS.md` says what goes wrong with case.
- **A new `.ts` file at the root of the repo goes in the `include` of `tsconfig.node.json`.** Left out, it is never
  type-checked, and nothing says so.

## CSS

- **CSS Modules only,** one for each component. `src/styles/globals.css` is the one global sheet.
- **Shared styles are in `src/styles/modules/`.** `container` and `typography` come in by `composes`, and a breakpoint by
  `@value`. Import each breakpoint where it is used, and write no pixel width in a media query:

    ```css
    @value containers: '../../../styles/modules/container.module.css';
    @value --breakpoints: '../../../styles/modules/breakpoints.module.css';
    @value --bp-medium from --breakpoints;

    .layout {
    	composes: container from containers;

    	@media (width >= --bp-medium) {
    		/* … */
    	}
    }
    ```

- **Mobile first.** The base rule is the narrow layout, and `width >=` queries widen it. For a style that only the narrow
  layout needs, each breakpoint has a `_max` twin for `width <=`.
- **Class names are camelCase.** Nothing checks this, and some are built in code: `text.tsx` has
  ``styles[`${size}Text`]``.
- **Take colours from `--background-color` and `--foreground-color`,** through a custom property of the component's own,
  such as `--badge-bg-color`. They change as the app runs, so `custom-properties` stays `false` in `vite.config.ts`.
- **Poor contrast is two rules in the component's stylesheet,** not a class: one for
  `:global(body[data-contrast='poor'][data-background='light'])`, which makes whatever shows against the panel black, and
  the `dark` twin, which makes it white (`docs/ARCHITECTURE.md` §Styling). Text on a control's own background takes the
  opposite colour, as in `cta.module.css`.
- **Stylelint refuses** a physical property where a logical one exists (`margin-left`, `width`), `!important`, and nesting
  past four levels. It does not read the CSS string in `public/app/content.js`, which uses the first two on purpose: it
  places a loupe at the mouse's position on someone else's page, and has to beat that page's styles.

## The plain-JS extension scripts

`AGENTS.md` says what these two files cannot use. The rules for a `chrome.*` call, an API that may be missing, a node added
to the page and a newly restricted address are in [DA-REVIEW.local.md](DA-REVIEW.local.md) §The plain-JS extension scripts.
The order of closing down is in `docs/ARCHITECTURE.md` §Message flows.

- **Check for `null` whatever you look up in the page,** in every handler. The page is not ours, and its scripts can
  remove our nodes at any time.
- **Match the format by hand:** tabs and single quotes. `.prettierignore` leaves out `public/`, so ESLint is the only tool
  that reads these files.

## Formatting and linting

- **Prettier's settings come from `.editorconfig`.** There is no `.prettierrc`.
- **Fix the code rather than silence a rule.** If a rule is wrong for a set of files, relax it for them in the config, with
  the reason, as `eslint.config.mjs` does for `test/**`. Failing that, disable it for one file, with the reason. Do not
  disable a single line. Nothing stops one but the review, and the tree has none.

## Quality gates

### Verify a gate can fail

**When you add or change a check, plant a fault, see the check refuse it, and take the fault out.** One that has never
failed looks the same as one that cannot. For a lint rule, pass the fault in by `--stdin`, so that no probe file is left in
the tree:

```bash
echo "export const A: React.FC = () => null;" | npx eslint --stdin --stdin-filename src/zz.tsx
```

Where no check can see a fault, such as the order of the emitted CSS, a person reads the output, and the doc says so.

## Deliberately not adopted

Each with what would reopen it. `knip` and a mutation gate are in `docs/BACKLOG.md`.

- **Limits on complexity, and `eslint-plugin-functional`:** until reviews have twice found a file too long to read.
- **An import-sort plugin:** until Alex takes the check proposed for it (`docs/BACKLOG.md`, decision (v)). It would be a new
  dependency.
- **Zod:** until something has to be parsed that a guard written by hand, as in `src/utils/parse-picked-color.ts`, cannot
  check readably.
- **A `Result` type:** until a caller needs to know why a call failed. Now each such function returns `null` or `false`.
