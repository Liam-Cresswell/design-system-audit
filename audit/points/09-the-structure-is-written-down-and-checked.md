---
number: 9
title: "The structure is written down and checked"
area: Documentation
kind: checklist
web: false
---

## About the Documentation area

What a coding assistant reads before it builds, and what keeps the design system in shape: the comment that opens each component, the comments in its code, a map of the system, and each area's rules, written down and checked. Each point ends in one of the five results in the brief.

## 9. The structure is written down and checked

### What we look for

Written down, where people and assistants read it:

- Where the design system's folder is and what goes where, so an assistant puts a new file in the right place.
- Which package manager installs it, so nobody installs with another.
- What it is built with, its framework and its way of styling, so nobody brings in a second one.

Checked, before every change lands:

- A lint rule that refuses imports leaving the folder, so the system keeps standing on its own.
- An install that fails when the lockfile is out of date, so everyone gets the same versions.
- Both run on every change, in CI or a git hook, so nothing relies on someone remembering to run them.

### Why it matters

A coding assistant follows the rules it is given until it forgets one, or meets a case nobody wrote down. A guide tells it the structure before it starts. A check catches the mistake whoever made it, and its message tells the assistant what to fix.

### Example

Subplane writes its folder's structure in a short guide beside the code. A script reads the folder against that same structure on every commit, and refuses a change that moves, renames or deletes any part of it.

What we look for: a guide that states the structure.

```md
# The design system's structure

packages/designsystem/
  tokens.css     every token, base values first
  components/    one folder per component
  icons/         the icon set
```

And checks that run on every pull request.

```yaml
# .github/workflows/checks.yml
on: pull_request
jobs:
  checks:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: pnpm install --frozen-lockfile
      - run: pnpm lint
```

What we don't want to see: a guide that says nothing of the structure, and a check nothing runs on its own.

```text
README.md        "Run npm install to get started."
package.json     "lint": "eslint ."      ← only runs when someone types it
```

### How to look

#### Where to look

- The repository's root as well as the design system's folder, since CI, git hooks, lint settings and instructions for assistants usually sit at the root.
- Guides: the README, a docs folder, `CONTRIBUTING.md`, and instructions for assistants (`AGENTS.md`, `CLAUDE.md`, `.cursor/rules`). A guide outside the repository, such as a wiki, can't be read: count only what is in the repository, and say so.
- Checks: the lint settings, the scripts in the package files, and any scripts of the team's own.
- Where checks run: CI workflows and git hooks.

#### What to check

| Check | Signs |
|---|---|
| The structure is written down | A guide names the folder, what goes where, the package manager, the framework and the way of styling. |
| Imports stay in the folder | A lint rule that refuses imports leaving it: `no-restricted-imports`, dependency-cruiser, module boundaries. It counts only if its patterns refuse paths outside the folder. If the design system is a repository of its own, count this as held. |
| The lockfile is kept | An install that fails when the lockfile is out of date: `--frozen-lockfile`, `npm ci`, `--immutable`. pnpm and Yarn 2 or later install from a frozen lockfile by default in CI, so a plain `pnpm install` or `yarn install` in a CI step counts. |
| Each kind keeps its place | A script of the team's own that refuses a file in the wrong place, or a folder moved or renamed. It counts in the system's favour, but isn't needed for Met. |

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

Write the structure down in a short guide beside the code, and add checks for it that run on every pull request.
