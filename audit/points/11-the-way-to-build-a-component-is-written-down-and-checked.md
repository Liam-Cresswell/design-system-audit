---
number: 11
title: "The way to build a component is written down and checked"
area: Documentation
kind: checklist
web: false
---

## About the Documentation area

What a coding assistant reads before it builds, and what keeps the design system in shape: the comment that opens each component, the comments in its code, a map of the system, and each area's rules, written down and checked. Each point ends in one of the five results in the brief.

## 11. The way to build a component is written down and checked

### What we look for

Written down, where people and assistants read it, in the system's own words, such as atoms, primitives or `intent`:

- How to state a component's level, so an assistant knows what to place on a screen and what to build on.
- The groups components sit in, named for their jobs, so a new one goes in its job's group.
- That a component is built on its family's base, so a new one starts from the base.
- The props' names and words, so every component uses the same ones.
- How components are styled: with tokens only, and taking no class from outside.

Checked, before every change lands:

- A lint that refuses props nothing reads, so every prop does something.
- A lint that refuses a class or style passed into a component, so pages can't restyle it.
- Both run on every change, in CI or a git hook, so nothing relies on someone remembering to run them.

Typed-in values are refused by the lint point 10 reads.

### Why it matters

A coding assistant writes a new component like the last one it read. A guide tells it the system's way before it starts. A check catches the unused prop or the class passed in, whoever wrote it, and its message tells the assistant what to fix.

### Example

Subplane writes each rule for components down, with one right and one wrong example. On every commit, a script reads every component and refuses a prop named outside the agreed names, a value typed in, or a class taken from outside.

What we look for: a guide to writing a component.

```md
## Writing a component

- Put it in its job's group: actions, inputs, navigation or data-display.
- State its level in its opening comment: base, component or pattern.
- Build it on its family's base, and add only what makes it different.
- Props: `size` (sm, md, lg), `variant` (primary, secondary, tertiary), `tone` (info, success, warning, danger).
- Take what it shows as named props, such as `label`.
- Style only with tokens. No component but a base takes a class.
```

And a check that runs on every pull request.

```js
// eslint.config.js
rules: {
  'vue/no-unused-properties': 'error',   // every prop is read
}
```

What we don't want to see: a guide that says nothing about writing a component, and lint settings left at their defaults.

### How to look

#### Where to look

- The repository's root as well as the design system's folder, since CI, git hooks, lint settings and instructions for assistants usually sit at the root.
- Guides: the README, a docs folder, `CONTRIBUTING.md`, Storybook's written pages, and instructions for assistants (`AGENTS.md`, `CLAUDE.md`, `.cursor/rules`). A guide outside the repository, such as a wiki, can't be read: count only what is in the repository, and say so.
- Checks: the lint settings, type tests, and any scripts of the team's own.

#### What to check

| Check | Signs |
|---|---|
| The way to build a component is written down | A guide covers the five listed items, in the system's own words. |
| Unused props are refused | `react/no-unused-prop-types`, `vue/no-unused-properties`, or a type check that fails on them. |
| Classes from outside are refused | `react/forbid-component-props`, which refuses `className` and `style` passed to a component by default, `vue/no-restricted-props`, or a script that refuses a `class`, `className` or `style` prop. |
| Prop names are held | A script, a lint rule or a type test of the team's own that refuses a prop outside the agreed names. It counts in the system's favour, but isn't needed for Met. |
| Groups are held | A script of the team's own that refuses a component outside a group, or a group the guide doesn't name. It counts in the system's favour, but isn't needed for Met. |

#### A check counts when

- It exists, can fail, and runs on its own: in CI (`.github/workflows`, `.gitlab-ci.yml`, `.circleci/`, `azure-pipelines.yml`, `bitbucket-pipelines.yml`, `Jenkinsfile`), or in a git hook that runs on every commit (husky, lefthook, lint-staged, `.pre-commit-config.yaml`).
- Follow each CI step to the script and the settings it runs.
- A rule set to `warn` without `--max-warnings 0`, a step with `continue-on-error` or `|| true`, or a workflow that runs only after a merge, refuses nothing.

#### What can't be seen

GitHub's settings can't be read from the code, so whether a check must pass before a merge is unknown. Say so as the last sentence of what we found. It doesn't change the result.

### What to count

This point's answer is a checklist, with one row for each item that should be written down and each check. See the brief's four kinds of answer.

- **Lead count:** the items written down, out of the five listed, and the checks that exist, can fail and run on their own, out of the two listed.
- **Items:** each listed item the guide doesn't cover, and each listed check that is missing, can't fail, or doesn't run on its own, named in plain words.

### Results

- **Met.** The guide covers each listed item, and each listed check exists, can fail, and runs on its own.
- **Needs attention.** Some listed items are written down or some listed checks run, but not all.
- **Not in place.** None of the listed items is written down, and none of the listed checks runs.

### Recommendation

Write the way to build a component down in a short guide, and add checks for it that run on every pull request.
