---
number: 3
title: "One package"
area: Infrastructure
kind: facts
web: false
---

## About the Infrastructure area

Every point in this area reads from the design system's folder, and from the rest of the repository where its Where to look says so. The system profile names the folder, the framework and the list of components.

## 3. One package

### What we look for

The design system is one package with its own name, and its package file lists every library its code uses. A library is anything the code imports that is not a relative path, a path alias or a built-in part of Node.

### Why it matters

A package is what a coding assistant installs and imports by name. If the system has no name of its own, is split into many small packages, or uses libraries its package file never lists, the assistant can't tell what the system needs, and builds on whatever the product happens to have installed.

### Example

What we look for, in `packages/designsystem/package.json`:

```json
{
  "name": "@acme/designsystem",
  "dependencies": {
    "vue": "3.5.13",
    "reka-ui": "2.12.0",
    "tailwindcss": "4.1.0"
  }
}
```

What we don't want to see: a package file with no name, missing `reka-ui` although the components import it. (`"private": true` on its own is fine.)

```json
{
  "private": true,
  "dependencies": {
    "vue": "3.5.13"
  }
}
```

### How to look

#### Where to look

- The package file (`package.json`) at the top of the design system's folder, named in the system profile.
- Any package files inside the folder.
- The imports in the folder's code and stylesheets.

#### What to check

| Check | How |
|---|---|
| The system has a name | Read `name` in the package file at the top of the folder. |
| It is one package | Look for package files of its parts inside the folder. Parts published as separate packages are fine when they share one scope (`@acme/…`) and one package gathers them. |
| Every library is listed | Name each library by the first part of its import path, or the first two when it is scoped (`@radix-ui/react-dialog`). Each one appears in the package file's `dependencies` or `peerDependencies`. A library the build compiles away, such as a type-only import or Tailwind in a stylesheet built to plain CSS, may sit in `devDependencies`: say which ones you counted that way. |

#### Leave alone

- Libraries used only by tool settings or build scripts.

### What to count

This point's answer is facts: the package file and its name, and any packages inside the folder. See the brief's four kinds of answer.

- **Lead count:** the libraries the system's code imports, and how many its package file lists.
- **Items:** each library imported but not listed, with the files that import it; a missing name; each part published as a separate package with no shared scope or no package that gathers it.

### Results

- **Met.** The folder is one named package, or named parts gathered under one scope, and its package file lists every library its code imports.
- **Needs attention.** The package file gives no name, the parts are separate packages with no shared scope and no package that gathers them, or some libraries the code imports aren't listed.
- **Not in place.** The folder has no package file of its own. This includes a system kept inside an app's source folder.

### Recommendation

Give the folder one package file with a name, and list in it every library the system's code imports.
