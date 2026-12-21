---
number: 12
title: "Accessibility is written down and checked"
area: Documentation
kind: checklist
web: false
---

## About the Documentation area

What a coding assistant reads before it builds, and what keeps the design system in shape: the comment that opens each component, the comments in its code, a map of the system, and each area's rules, written down and checked. Each point ends in one of the five results in the brief.

## 12. Accessibility is written down and checked

### What we look for

Written down, where people and assistants read it:

- Which behaviour library to use, and how, so an assistant builds controls from it rather than by hand.
- How controls, pictures and marks are named, so no icon button, picture or mark is left without a name.
- How focus is shown, so no component switches the focus ring off or draws its own.
- That a switched-off control gives its reason, so none is switched off without one.

Checked, before every change lands:

- An accessibility lint, which catches a missing name, a missing `alt` or a hand-written role as the code is written.
- Accessibility tests on components, which catch faults in what a component puts on the page that a lint reading the code can't see.
- Both run on every change, in CI or a git hook, so nothing relies on someone remembering to run them.

### Why it matters

Accessibility breaks quietly: a missing name or a ring switched off looks fine to anyone using a mouse. A guide tells a coding assistant what to do before it starts. A check catches what nobody sighted would notice, and its message tells the assistant what to fix.

### Example

Subplane writes each accessibility rule down, with one right and one wrong example. On every commit, a script reads every component and refuses a control built by hand where the behaviour library has a part, a focus ring switched off, or an icon-only button with no name.

What we look for: checks that run on every pull request.

```js
// eslint.config.js
import vueA11y from 'eslint-plugin-vuejs-accessibility'

export default [
  ...vueA11y.configs['flat/recommended'],   // names, alt text, roles and keyboard
]
```

```ts
// Button.test.ts
import { axe } from 'vitest-axe'

it('has no accessibility faults', async () => {
  const { container } = render(Button, { props: { label: 'Save' } })
  expect(await axe(container)).toHaveNoViolations()
})
```

What we don't want to see: no guide, and no check that would notice a missing name or a switched-off ring.

### How to look

#### Where to look

- The repository's root as well as the design system's folder, since CI, git hooks, lint settings and instructions for assistants usually sit at the root.
- Guides: the README, a docs folder, `CONTRIBUTING.md`, Storybook's written pages, and instructions for assistants (`AGENTS.md`, `CLAUDE.md`, `.cursor/rules`). A guide outside the repository, such as a wiki, can't be read: count only what is in the repository, and say so.
- Checks: the lint settings, the tests and Storybook's settings.

#### What to check

| Check | Signs |
|---|---|
| It is written down | A guide covers the four listed items. |
| An accessibility lint | `eslint-plugin-jsx-a11y` or `eslint-plugin-vuejs-accessibility`, switched on: the plugin's recommended or strict set is extended. |
| Accessibility tests | axe in the tests (`jest-axe`, `vitest-axe`, `@axe-core/playwright`), or Storybook's accessibility addon (`@storybook/addon-a11y`) run by its test runner. The addon counts only with `a11y.test` set to `'error'`: `'todo'` refuses nothing. Count the components that have such a test; a Storybook test run counts for each component that has a story. |

#### A check counts when

- It exists, can fail, and runs on its own: in CI (`.github/workflows`, `.gitlab-ci.yml`, `.circleci/`, `azure-pipelines.yml`, `bitbucket-pipelines.yml`, `Jenkinsfile`), or in a git hook that runs on every commit (husky, lefthook, lint-staged, `.pre-commit-config.yaml`).
- Follow each CI step to the script and the settings it runs.
- A rule set to `warn` without `--max-warnings 0`, a step with `continue-on-error` or `|| true`, or a workflow that runs only after a merge, refuses nothing.

#### What can't be seen

GitHub's settings can't be read from the code, so whether a check must pass before a merge is unknown. Say so as the last sentence of what we found. It doesn't change the result.

### What to count

This point's answer is a checklist, with one row for each item that should be written down and each check. See the brief's four kinds of answer.

- **Lead count:** the items written down, out of the four listed, and the checks that exist, can fail and run on their own, out of the two listed. Add the components with an accessibility test, out of all the components in the system profile.
- **Items:** each listed item the guide doesn't cover, each listed check that is missing, can't fail, or doesn't run on its own, and each component with no accessibility test, named in plain words.

### Results

- **Met.** The guide covers each listed item, and each listed check exists, can fail, and runs on its own.
- **Needs attention.** Some listed items are written down or some listed checks run, but not all.
- **Not in place.** None of the listed items is written down, and none of the listed checks runs.

### Recommendation

Write down how the system meets accessibility in a short guide, and add an accessibility lint and tests that run on every pull request.
