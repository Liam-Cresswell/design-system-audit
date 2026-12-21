---
number: 13
title: "The assets are written down and checked"
area: Documentation
kind: checklist
web: false
---

## About the Documentation area

What a coding assistant reads before it builds, and what keeps the design system in shape: the comment that opens each component, the comments in its code, a map of the system, and each area's rules, written down and checked. Each point ends in one of the five results in the brief.

## 13. The assets are written down and checked

### What we look for

Written down, where people and assistants read it:

- Where each kind of asset the system has sits, so a new one goes in the right folder.
- The one index that names every asset, so an assistant reaches each by its name.
- Which component places each kind, so nobody places one raw.

Checked, before every change lands:

- A script or lint that refuses an image file outside the assets folder.
- A lint that refuses an asset reached by its path rather than through the index.
- Both run on every change, in CI or a git hook, so nothing relies on someone remembering to run them.

### Why it matters

A coding assistant that needs a logo searches for it. Without the layout written down, it adds a second copy wherever it lands. Without a check, nothing stops it importing the logo by its path and placing it raw, and the next assistant copies that.

### Example

Subplane writes its assets index's layout in a short guide beside the code. On every commit, a script reads the assets folder and the index, and refuses an asset outside its folder, one the index doesn't name, or one reached by its path.

What we look for: an index that names every asset by its folder.

```ts
// assets/index.ts
// icons/: the icon set.
// logos/: the brand marks of the tools we connect to.

// Logos
export { AcmeLogo } from './logos/acme'
```

And a check that refuses a path into the assets folders.

```js
// eslint.config.js
'no-restricted-imports': ['error', {
  patterns: [{ group: ['**/assets/*/*'], message: 'Import assets from the assets index.' }],
}]
```

What we don't want to see: no guide, and nothing that would stop a logo being imported by its path.

### How to look

#### Where to look

- The assets folder named in the system profile.
- The repository's root as well as the design system's folder, since CI, git hooks, lint settings and instructions for assistants usually sit at the root.
- Guides: the README, a docs folder, `CONTRIBUTING.md`, and instructions for assistants (`AGENTS.md`, `CLAUDE.md`, `.cursor/rules`). A guide outside the repository, such as a wiki, can't be read: count only what is in the repository, and say so.
- Checks: the lint settings and any scripts of the team's own.

#### What to check

| Check | Signs |
|---|---|
| It is written down | A guide covers the three listed items, for each kind of asset the system has. If icons come from an installed package and the system holds no asset files, the guide names the package and the component that places its icons. |
| Assets stay in place | A script or lint that refuses an image file outside the assets folder. |
| Assets are reached by name | `no-restricted-imports`, or a script, refusing imports by path into the assets folders. |
| Every asset is named in the index | A script of the team's own that refuses an asset the index doesn't name. It counts in the system's favour, but isn't needed for Met. |

#### A check counts when

- It exists, can fail, and runs on its own: in CI (`.github/workflows`, `.gitlab-ci.yml`, `.circleci/`, `azure-pipelines.yml`, `bitbucket-pipelines.yml`, `Jenkinsfile`), or in a git hook that runs on every commit (husky, lefthook, lint-staged, `.pre-commit-config.yaml`).
- Follow each CI step to the script and the settings it runs.
- A rule set to `warn` without `--max-warnings 0`, a step with `continue-on-error` or `|| true`, or a workflow that runs only after a merge, refuses nothing.

#### Leave alone

- How many assets are actually imported by path today, which point 37 counts. This point judges only whether a guide and checks exist.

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
- **Doesn't apply.** The system holds no assets and places no icons.

### Recommendation

Write down where assets sit, the index and the component for each kind in a short guide, and add checks for them that run on every pull request.
