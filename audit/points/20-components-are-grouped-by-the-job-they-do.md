---
number: 20
title: "Components are grouped by the job they do"
area: Components
kind: list
web: false
---

## About the Components area

Every point reads every component in the system profile's list, using brief.md's meaning of a component: each component a file exports, as a `.vue` file, a function that returns markup in a `.tsx` or `.jsx` file, or `defineComponent` in a `.ts` file. Stories, tests, docs and demos are not components.

## 20. Components are grouped by the job they do

### What we look for

Components sit in groups named for the job they do for a person, such as actions, inputs, navigation and data display. Layouts, where the system has them, are grouped the same way. Keeping layouts apart from components is point 2's check.

### Why it matters

A coding assistant looks for a component by the job it needs done: something a person presses, something that takes a value. Grouped by job, it finds every option for that job in one place and picks the right one. Grouped in one long list, by team or by when they were built, it takes the first match and stops looking.

### Example

What we look for. These are Subplane's groups.

```text
components/
  actions/        things a person presses to act, such as a button or a menu
  inputs/         things that take a value, such as a field, a checkbox or a switch
  navigation/     things that move between pages, or between parts of a page
  data-display/   things that show information, such as a table, a tag or a tooltip
layouts/
  sections/       finished pieces placed whole into a page, such as a panel or a modal
  pages/          the product's pages, each built on a shared shell
```

What we don't want to see:

```text
components/
  Button.vue
  Checkbox.vue
  DataTable.vue
  Dialog.vue
  …                 ← sixty more in one flat list
  legacy/
  new/              ← grouped by when they were built
```

### How to look

#### Where to look

- The components and layouts folders.
- Storybook's sidebar, if there is a Storybook.

#### What to check

| Check | Signs |
|---|---|
| Grouped by job | Folders named for what their components do for a person. Any name for a person's job counts, such as `feedback`, `overlays`, `forms` or `layout`. Don't judge against Subplane's four. |
| Each group named for its job | The name says the job, such as `inputs`, not `forms-v2`, and each job has one group. |
| Each component in its job's group | A field sits with the inputs, a tab with navigation. Read each component's job from its doc comment, or from what it draws. A component is in the wrong group only when another of the system's own groups names its job more closely. |
| One way of grouping | Not by job in one place and by team, age or alphabet in another. |
| The folders decide | The folders decide the result. Where the folders are flat but Storybook's sections group the components by job, the result is Needs attention. |

#### Leave alone

- Bases and helpers kept beside the components they serve.
- Folders for level (point 21) above or below the job groups. They are not a second way of grouping.

### What to count

This point's answer is a list. See the brief's four kinds of answer.

- **Lead count:** the components that sit in a group named for their job, out of all the components.
- **Items:** each component that sits outside a job group, or in a group when another of the system's groups names its job more closely, with the group it sits in. Then each group not named for a job, with how many components it holds.

### Results

- **Met.** Every component sits in a group named for its job.
- **Needs attention.** Some components sit outside a job group or in the wrong one, some groups are named for something other than a job, or the folders are flat and only Storybook groups the components by job.
- **Not in place.** No component sits in a group named for its job.

### Recommendation

Group the components by the job they do, and move each into its job's group.
