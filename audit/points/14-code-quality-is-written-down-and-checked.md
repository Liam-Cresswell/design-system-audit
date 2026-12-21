---
number: 14
title: "Code quality is written down and checked"
area: Documentation
kind: checklist
web: false
---

## About the Documentation area

What a coding assistant reads before it builds, and what keeps the design system in shape: the comment that opens each component, the comments in its code, a map of the system, and each area's rules, written down and checked. Each point ends in one of the five results in the brief.

## 14. Code quality is written down and checked

### What we look for

Written down, where people and assistants read it:

- How code is written in the system: each thing once, and nothing done by hand that the types, the framework or the class helper already do, so an assistant writes new code the same way. The class helper is the one function that joins class names, such as `clsx` or `cn`.

Checked, before every change lands:

- A strict type check, so code whose types don't add up never lands.
- A lint that refuses repeated functions, branches that do the same, and checks the types already settle.
- A lint that refuses state copied by an effect, in a React system.
- All of them run on every change, in CI or a git hook, so nothing relies on someone remembering to run them.

### Why it matters

A coding assistant copies the code it reads, and repeated or needless code looks fine to a quick reader. A guide tells the assistant the system's way before it starts. A check catches the repeat or the needless guard whoever wrote it, and its message tells the assistant what to fix.

### Example

Subplane writes each code rule down, with one right and one wrong example. On every commit, a script reads every code file and refuses two functions with one body, a check the types already settle, state copied by an effect, or classes joined by hand.

What we look for: lint rules that run on every pull request.

```js
// eslint.config.js
rules: {
  '@typescript-eslint/no-unnecessary-condition': 'error',        // a check the types already settle
  '@typescript-eslint/no-unnecessary-type-assertion': 'error',   // an `as` that changes nothing
  'sonarjs/no-identical-functions': 'error',                      // two functions with one body
  'sonarjs/no-all-duplicated-branches': 'error',                  // branches that all do the same
}
```

What we don't want to see: no guide, and lint settings left at their defaults.

### How to look

#### Where to look

- The repository's root as well as the design system's folder, since CI, git hooks, lint settings and instructions for assistants usually sit at the root.
- Guides: the README, a docs folder, `CONTRIBUTING.md`, and instructions for assistants (`AGENTS.md`, `CLAUDE.md`, `.cursor/rules`). A guide outside the repository, such as a wiki, can't be read: count only what is in the repository, and say so.
- Checks: the TypeScript settings, the lint settings, and any scripts of the team's own.

#### What to check

| Check | Signs |
|---|---|
| It is written down | A guide says how code is written in the system. |
| Types are checked strictly | `"strict": true`, and `tsc --noEmit` or `vue-tsc --noEmit` run as a check. |
| Repeats and needless checks are refused | Rules such as `@typescript-eslint/no-unnecessary-condition`, `sonarjs/no-identical-functions` and `sonarjs/no-all-duplicated-branches`, set to `error`. |
| Copied state is refused | In React, `react-hooks/set-state-in-effect` (eslint-plugin-react-hooks 6 or later) or `eslint-plugin-react-you-might-not-need-an-effect`, set to `error`. Vue has no common rule for this, so in a Vue system leave this check out of the count. |

#### A check counts when

- It exists, can fail, and runs on its own: in CI (`.github/workflows`, `.gitlab-ci.yml`, `.circleci/`, `azure-pipelines.yml`, `bitbucket-pipelines.yml`, `Jenkinsfile`), or in a git hook that runs on every commit (husky, lefthook, lint-staged, `.pre-commit-config.yaml`).
- Follow each CI step to the script and the settings it runs.
- A rule set to `warn` without `--max-warnings 0`, a step with `continue-on-error` or `|| true`, or a workflow that runs only after a merge, refuses nothing.

#### What can't be seen

GitHub's settings can't be read from the code, so whether a check must pass before a merge is unknown. Say so as the last sentence of what we found. It doesn't change the result.

### What to count

This point's answer is a checklist, with one row for each item that should be written down and each check. See the brief's four kinds of answer.

- **Lead count:** whether the one listed item is written down, and the checks that exist, can fail and run on their own, out of the three listed, or two in a Vue system.
- **Items:** the listed item if the guide doesn't cover it, and each listed check that is missing, can't fail, or doesn't run on its own, named in plain words.

### Results

- **Met.** The guide covers the listed item, and each listed check exists, can fail, and runs on its own.
- **Needs attention.** The item is written down or some listed checks run, but not all.
- **Not in place.** The item isn't written down, and none of the listed checks runs.

### Recommendation

Write down how code is written in a short guide, and switch on a strict type check and lint rules for it that run on every pull request.
