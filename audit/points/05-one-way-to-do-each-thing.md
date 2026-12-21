---
number: 5
title: "One way to do each thing"
area: Infrastructure
kind: breakdown
web: false
---

## About the Infrastructure area

Every point in this area reads from the design system's folder, and from the rest of the repository where its Where to look says so. The system profile names the folder, the framework and the list of components.

## 5. One way to do each thing

### What we look for

The design system is built with one framework, styled one way, and written in one language whose types are checked strictly.

### Why it matters

A coding assistant writes code like the code around it. With two frameworks, two ways of styling, or some files untyped, it copies whichever file it opened last, and the next component matches neither. Types tell it exactly what each component takes, so it guesses less.

### Example

What we look for:

```text
packages/designsystem/
  components/Button.vue        Vue, styled with Tailwind classes
  components/Dialog.vue        Vue, styled with Tailwind classes
  tsconfig.json                "strict": true
```

What we don't want to see:

```text
packages/designsystem/
  components/Button.vue        Vue
  components/Chart.tsx         ← React beside Vue
  components/Card.module.scss  ← Sass beside Tailwind
  utils/format.js              ← untyped JavaScript beside TypeScript
  tsconfig.json                ← "strict": false
```

### How to look

#### Where to look

- The package file's dependencies.
- The component files listed in the system profile.
- The TypeScript settings (`tsconfig.json`), and every settings file it extends or references.
- The lockfile, for the versions really installed.

#### What to check

| Check | Signs in the package file | Signs in the files |
|---|---|---|
| One framework | `react`, `vue`, `svelte`, `@angular/core`, `solid-js` | What each file imports. Judge a file's framework by its imports, not its extension: a `.tsx` file that imports `vue` is Vue. |
| One way of styling | `tailwindcss`, `sass`, `less`, `styled-components`, `@emotion/*`, `@vanilla-extract/*` | `.scss`, `.less`, `.module.css`, `<style lang="scss">` in a Vue file, styles written in code |
| One language, checked strictly | `typescript` | `.js` beside `.ts`, `<script>` without `lang="ts"` in a Vue file |

- For each of the three, count the component files that use each way. The way with the most files is the main one, and the rest are second ways.
- Strict checking is on when the settings covering the components have `"strict": true` once every `extends` and `references` is followed, and nothing later turns `noImplicitAny` or `strictNullChecks` off.

#### Versions

- Check the framework only. Read the version really installed from the lockfile, not the range in the package file.
- Name the installed major version and the latest you know of. One major version behind still counts as current.

#### Leave alone

- Tool settings files, such as `eslint.config.js` or `vite.config.js`.
- Tests, stories, demos and hidden folders.
- A stylesheet that only defines tokens, fonts or resets.
- An inline style that sets a value worked out while the page runs, such as a position.

### What to count

This point's answer is a breakdown, with one row each for the framework, the way of styling and the language. See the brief's four kinds of answer.

- **Lead count:** the component files that differ from the main framework, way of styling or language, out of all the component files.
- **Items:** each second framework, way of styling or language, with the files that use it; strict checking, if it is off; the framework, if it is more than one major version behind.

### Results

- **Met.** Every component file uses the main framework, way of styling and language, strict checking is on, and the framework is current.
- **Needs attention.** Some component files use a second framework, way of styling or language, strict checking is off, the system is written in JavaScript with no type checking, or the framework is more than one major version behind.
- **Not in place.** There is no main way: no framework, way of styling or language is used by more than half the component files.

### Recommendation

Keep the framework, way of styling and language most files already use, move the rest over to it, and turn strict type checking on.
