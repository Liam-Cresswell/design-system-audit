---
number: 10
title: "The token source is written down and checked"
area: Documentation
kind: checklist
web: false
---

## About the Documentation area

What a coding assistant reads before it builds, and what keeps the design system in shape: the comment that opens each component, the comments in its code, a map of the system, and each area's rules, written down and checked. Each point ends in one of the five results in the brief.

## 10. The token source is written down and checked

### What we look for

Written down, where people and assistants read it:

- Where a new token goes, so it lands beside the rest of its kind.
- How a token is named, so a new one is named for its job.
- That every colour token carries a description saying when to use it (point 18).

Checked, before every change lands:

- A check that fails on a token pointing at nothing, so a broken reference never lands.
- A lint that refuses colours and sizes typed in outside the token source, so components keep using tokens.
- Both run on every change, in CI or a git hook, so nothing relies on someone remembering to run them.

### Why it matters

A coding assistant adds tokens as often as it uses them. Without a written layout it puts a new one wherever it lands, names it however it likes, leaves comments of its own that go stale, and the source loses its order one token at a time. A check catches the token in the wrong place, the stray comment, or the colour typed into a component, and its message tells the assistant what to fix.

### Example

Subplane writes its token file's layout down in its rules. On every commit, a script reads every line of the file against that layout, and refuses a token in the wrong group, a raw value outside the base values, or any comment the layout doesn't call for.

What we look for: the layout written at the top of the source.

```css
/*
 * tokens.css: every token in the design system.
 * Base values first, then the tokens components use, grouped by kind:
 * Colour, Type, Spacing, Shadow, Layering, Transparency, Motion.
 * Name a token for its job, and write one line above each colour token saying when to use it.
 */
```

And a check that refuses a colour typed outside the source, run on every pull request.

```js
// stylelint.config.js
export default {
  rules: { 'color-no-hex': true },
  overrides: [{ files: ['tokens.css'], rules: { 'color-no-hex': null } }],
}
```

What we don't want to see: a stray comment, and a token added wherever it landed with a value of its own.

```css
/* TODO: tidy these up */
--color-new-blue: #3b82f6;
```

### How to look

#### Where to look

- The token source named in the system profile. If it names several, read the one components use most, and name the others.
- The repository's root as well as the design system's folder, since CI, git hooks, lint settings and instructions for assistants usually sit at the root.
- Guides: a comment at the top of the token source, a README beside it, a docs page, and instructions for assistants (`AGENTS.md`, `CLAUDE.md`, `.cursor/rules`). A guide outside the repository, such as a wiki, can't be read: count only what is in the repository, and say so.
- Checks: the stylesheet and code lint settings, the token build, and any scripts of the team's own.

#### What to check

| Check | Signs |
|---|---|
| The layout is written down | A guide or a comment at the top of the source says where a new token goes and how it is named. One folder per kind, with a README, counts. |
| Tokens point at something real | A token build that fails on a token pointing at nothing (Style Dictionary, a token schema), `stylelint-value-no-unknown-custom-properties` for CSS variables, or a strict type check when tokens are a TypeScript object. |
| No value typed outside the source | A stylesheet lint that refuses typed-in colours and sizes, such as Stylelint's `color-no-hex` or `stylelint-declaration-strict-value`, or a lint that refuses values in brackets or the framework's defaults, such as `tailwindcss/no-arbitrary-value`. |
| The source keeps its order | A script of the team's own that refuses a token out of place or a stray comment. It counts in the system's favour, but isn't needed for Met. |

#### A check counts when

- It exists, can fail, and runs on its own: in CI (`.github/workflows`, `.gitlab-ci.yml`, `.circleci/`, `azure-pipelines.yml`, `bitbucket-pipelines.yml`, `Jenkinsfile`), or in a git hook that runs on every commit (husky, lefthook, lint-staged, `.pre-commit-config.yaml`).
- Follow each CI step to the script and the settings it runs.
- A rule set to `warn` without `--max-warnings 0`, a step with `continue-on-error` or `|| true`, or a workflow that runs only after a merge, refuses nothing.

#### What can't be seen

GitHub's settings can't be read from the code, so whether a check must pass before a merge is unknown. Say so as the last sentence of what we found. It doesn't change the result.

### What to count

This point's answer is a checklist, with one row for each item that should be written down and each check. See the brief's four kinds of answer.

- **Lead count:** the items written down, out of the three listed, and the checks that exist, can fail and run on their own, out of the two listed.
- **Items:** each listed item the guide doesn't cover, and each listed check that is missing, can't fail, or doesn't run on its own, named in plain words.

### Results

- **Met.** The guide covers each listed item, and each listed check exists, can fail, and runs on its own.
- **Needs attention.** Some listed items are written down or some listed checks run, but not all.
- **Not in place.** None of the listed items is written down, and none of the listed checks runs.

### Recommendation

Write down where a new token goes and how it is named, beside the token source, and add checks for it that run on every pull request.
