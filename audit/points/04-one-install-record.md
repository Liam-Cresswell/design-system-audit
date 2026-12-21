---
number: 4
title: "One install record"
area: Infrastructure
kind: facts
web: false
---

## About the Infrastructure area

Every point in this area reads from the design system's folder, and from the rest of the repository where its Where to look says so. The system profile names the folder, the framework and the list of components.

## 4. One install record

### What we look for

One package manager (the tool that installs libraries, such as pnpm, npm or Yarn) installs the design system, from one lockfile, and the repository names which package manager that is.

### Why it matters

A lockfile records the exact version of every library installed. A coding assistant installs before it builds. With two records side by side, it picks one and lands on versions nobody else has, and its work breaks on a teammate's machine.

### Example

What we look for:

```text
repository/
  package.json          "packageManager": "pnpm@10.4.0"
  pnpm-lock.yaml
  packages/designsystem/
```

What we don't want to see:

```text
repository/
  package.json
  pnpm-lock.yaml
  package-lock.json            ← a second package manager's record
  packages/designsystem/
    yarn.lock                  ← a second record inside the design system
```

### How to look

#### Where to look

- The root of the repository.
- The design system's folder and any packages inside it.
- Other projects in the repository, to tell their records apart.

#### What to check

| Check | How |
|---|---|
| Every lockfile | Find each `pnpm-lock.yaml`, `package-lock.json`, `npm-shrinkwrap.json`, `yarn.lock`, `bun.lock` and `bun.lockb` in the repository. A lockfile listed in `.gitignore` counts as none. |
| Which one installs the design system | Usually the one at the root of the workspace that holds its folder, as `pnpm-workspace.yaml` or `workspaces` in the root package file lists it. |
| One package manager named | `packageManager` or `devEngines` in the root package file. |

#### Leave alone

- Lockfiles of example apps, docs sites or other projects outside the design system's folder, each with its own install. Name them in what you found.
- Test material and hidden folders.

### What to count

This point's answer is facts: each lockfile found and whose it is, and the package manager the root package file names. See the brief's four kinds of answer.

- **Lead count:** the lockfiles that cover the design system, and the package managers they come from.
- **Items:** each lockfile beyond the one the system installs from, with where it sits and which package manager wrote it; a missing `packageManager`.

### Results

- **Met.** One lockfile, from one package manager, covers the design system, and the root package file names that package manager.
- **Needs attention.** A second lockfile sits beside it, a lockfile sits inside the design system's folder or one of its parts, or no package manager is named.
- **Not in place.** No lockfile covers the design system.

### Recommendation

Keep the one lockfile the team installs from, delete the others, and name that package manager in the root package file.
