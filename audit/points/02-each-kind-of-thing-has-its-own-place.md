---
number: 2
title: "Each kind of thing has its own place"
area: Infrastructure
kind: breakdown
web: false
---

## About the Infrastructure area

Every point in this area reads from the design system's folder, and from the rest of the repository where its Where to look says so. The system profile names the folder, the framework and the list of components.

## 2. Each kind of thing has its own place

### What we look for

Inside the design system's folder, each kind of thing has its own place: the foundations (the tokens), the assets (icons and pictures), the components, the layouts and the helpers, or the system's own names for the same split. A layout is a template a page or a section is built on, such as a page shell. Layout pieces such as Stack, Grid or Box are components.

### Why it matters

A coding assistant looks for a thing where its kind lives. With a place for each kind, it finds the colour tokens, the icon set or the button straight away, and puts a new one beside the rest of its kind. With everything mixed in one folder, it searches, guesses, and puts new things wherever they land.

### Example

What we look for. Subplane's folder has `foundations/`, `assets/`, `components/` and `layouts/`, with `lib/` for helpers.

```text
packages/designsystem/
  foundations/     the tokens
  assets/          icons, logos and pictures
  components/      what is placed on a screen
  layouts/         what pages are built from
  lib/             helpers
```

What we don't want to see:

```text
packages/designsystem/
  src/
    Button.vue
    colors.ts          ← tokens among the components
    logo.svg           ← a picture among the components
    PageShell.vue      ← a layout among the components
    utils.ts           ← helpers among the components
```

### How to look

#### Where to look

- The design system's folder, all the way down.

#### What to check

| Check | Signs |
|---|---|
| A place for each kind | Folders that hold one kind each: tokens, assets, components, layouts, helpers. Other names count, such as `tokens/`, `styles/`, `icons/`, `ui/` or `templates/`. Separate packages for tokens, icons and components count as places of their own. |
| Nothing in another kind's place | No token file or layout among the components, and no component among the tokens. |
| Helpers kept apart | Code that is no component, such as helpers and hooks, sits in its own place (`lib/`, `utils/`, `composables/`). |

Pictures and icons outside the assets folder are counted in point 35. Here, say only whether assets have a place.

#### Leave alone

- Tests, stories, build settings and hidden folders.
- A component's own stylesheet, types, sub-parts, tests and stories kept beside it.
- A kind the system doesn't have: a system with no layouts needs no place for them.

### What to count

This point's answer is a breakdown, with one row for each kind of thing: foundations, assets, components, layouts and helpers. See the brief's four kinds of answer.

- **Lead count:** the kinds the system has, and how many have a place of their own; then the files sitting in another kind's place.
- **Items:** each kind with no place of its own, by name; each file sitting in another kind's place, with the kind it belongs to.

### Results

- **Met.** Every kind the system has has its own place, and no file sits in another kind's place.
- **Needs attention.** Some kinds have their own place and some don't, or some files sit in another kind's place.
- **Not in place.** No kind has a place of its own: everything sits together.

### Recommendation

Give each kind of thing its own folder, foundations, assets, components, layouts and helpers, and move each file into its kind's.
