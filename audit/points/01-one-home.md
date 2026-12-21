---
number: 1
title: "One home"
area: Infrastructure
kind: list
web: false
---

## About the Infrastructure area

Every point in this area reads from the design system's folder, and from the rest of the repository where its Where to look says so. The system profile names the folder, the framework and the list of components.

## 1. One home

### What we look for

Every part of the design system sits in its folder, and nothing in that folder reaches into the product's code.

### Why it matters

A coding assistant finds a design system by where it sits. If parts of it live in several places, or lean on the product's code, the assistant has to guess where the system ends, and builds from the wrong copy.

### Example

What we look for:

```text
packages/
  designsystem/
    tokens.css
    components/
      Button.vue
    icons/
apps/
  web/
    src/pages/Settings.vue      imports Button from '@acme/designsystem'
```

What we don't want to see:

```text
packages/
  designsystem/
    components/
      Button.vue
apps/
  web/
    src/styles/colors.css       ← tokens outside the design system
    src/components/Button.vue   ← a copy of the design system's button
```

```ts
// packages/designsystem/components/Table.vue
import { formatDate } from '../../../apps/web/src/utils/date'   // ← reaches into the product
```

### How to look

#### Where to look

- The design system's folder, named in the system profile.
- Every file outside the folder, for parts of the system and for what the product imports.

#### What to check

| Check | How |
|---|---|
| The product takes its parts from the folder | Search every file outside the folder for the buttons, fields and icons it imports, and count those that don't come from the folder. If the repository holds no product, this check doesn't apply: say so. A docs site or a Storybook is not a product. |
| No part sits outside the folder | Look for tokens in an app's own stylesheet, icons in another package, and components drawn outside the folder. A product file counts as a copy only if it draws the same element without importing the design system's version; one that wraps the design system's component is not a copy. |
| Nothing in the folder reaches out | Read every import in the folder. Before judging where an import goes, resolve path aliases (`@/`, `~/`) through `paths` in `tsconfig.json` and the `alias` in the bundler's settings. An import that leaves the folder, by a climbing path (`../../app/…`) or by a product package's name, reaches out. |

Another package in the repository counts as product, unless the design system's package file lists it and it is not an app.

Tokens defined outside the folder are counted here. Point 15 judges the definitions inside it.

#### Leave alone

- Tests, build settings and hidden folders.
- Imports of installed libraries.
- An icon set installed as a library, as point 35 allows.

### What to count

This point's answer is a list. See the brief's four kinds of answer.

- **Lead count:** the parts of the system found outside its folder (components, token files and icon sets), out of all its parts found; then the folder's files that import from outside it.
- **Items:** each part outside the folder, by its name, with where it sits and whether it is a copy; each file in the folder that reaches out, with what it imports; each product screen that draws its own copy of a component, with which one.

### Results

- **Met.** Every part of the system sits in its folder, and nothing in the folder imports from outside it but installed libraries.
- **Needs attention.** Some parts sit outside the folder or are copied into the product, or some of the folder's files import product code.
- **Not in place.** None of the system's components sit in the folder: they are spread through the product.

### Recommendation

Move the parts that sit outside into the design system's folder, and replace each copy with an import of the original.
