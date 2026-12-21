---
number: 27
title: "One name for each job"
area: Components
kind: breakdown
web: false
---

## About the Components area

Every point reads every component in the system profile's list, using brief.md's meaning of a component: each component a file exports, as a `.vue` file, a function that returns markup in a `.tsx` or `.jsx` file, or `defineComponent` in a `.ts` file. Stories, tests, docs and demos are not components.

## 27. One name for each job

### What we look for

A prop that does the same job has the same name, and takes the same words, in every component. Where the web has a word for the job, such as `disabled`, it is that word.

### Why it matters

A coding assistant learns a component from its props. When one says `variant` and another `kind`, or `variant` means colour in one component and importance in another, it guesses, and the screen comes out wrong. One name per job lets it use any component right the first time.

### Example

The names Subplane uses, for reference. The table is Subplane's: any name passes if it is used for its job everywhere and doesn't clash with a web attribute on the same element.

| Job | Name | Words it takes |
|---|---|---|
| Which version of the component | `type` | The component's own |
| How big the whole component is | `size` | `xs`, `sm`, `md`, `lg`, `xl` |
| How important an action is | `variant` | `primary`, `secondary`, `tertiary` |
| What a colour means | `tone` | `info`, `success`, `warning`, `danger` and others |
| Where a part sits | `position` | `left`, `right`, `top`, `bottom`, `centred` |
| Where something that opens appears | `placement` | The behaviour library's words, such as `bottom start` |
| Whether it is the chosen one | `selected` | Yes or no |
| Whether it can be used | `disabled` | Yes or no |
| The main words | `label` | Text |
| A value a person changes | `value`, with `defaultValue` and `onValueChange` | In Vue, `v-model` |
| Something happened | `on` and what it reports, such as `onOpenChange` | In Vue, an emit such as `update:open` |

What we look for:

```html
<Button variant="primary" size="md" disabled />
<Badge tone="danger" size="sm" />
<Tag tone="success" size="sm" />
```

What we don't want to see:

```html
<Button kind="primary" size="medium" isDisabled />   <!-- ← kind for variant, medium for md, isDisabled for disabled -->
<Badge variant="error" size="s" />                  <!-- ← variant means colour here, importance on Button -->
<Tag color="green" small />                         <!-- ← a colour by its look, size as a yes-or-no -->
```

### How to look

#### Where to look

- Each component's props (the props type in React, `defineProps` in Vue) and its events (`defineEmits` in Vue).

#### What to check

| Check | Signs |
|---|---|
| Two names for one job | `variant`, `kind`, `appearance` and `intent` each choosing importance in different components. |
| One name for two jobs | `variant` choosing importance in one component and colour in another. |
| Different words for one name | `size: 'sm' \| 'md'` in one component, `'small' \| 'medium'` in another. |
| The web's own words | `disabled`, `required`, `readOnly`, `maxLength`, never `isDisabled` or `isRequired`. A system that uses the behaviour library's own name everywhere, such as React Aria's `isDisabled`, meets this check, since one name still does one job. |
| No clash with the web | A prop's name doesn't clash with a web attribute on the same element, such as a `type` prop for the component's version on a component that draws a `<button>`. |
| Colour by meaning | `tone="danger"`, never `color="red"`. |
| Events named for what they report | `onOpenChange` reports opening and closing; nothing beside it reports the same, such as `onToggle` or `onClose`. |
| Changing values come with their start and event | `value`, `defaultValue` and `onValueChange` together, or `v-model` in Vue. |
| No prop for what the person does | No `hovered`, `focused` or `pressed` prop, and no `state` prop taking `hover`, `focus` or `press`. |

#### Leave alone

- The behaviour library's own props on its own parts.
- Attributes for wiring and assistive tech, such as `id` and `aria-…`.
- Switches that stand for one choice, such as `small` and `large`, which point 28 counts.

### What to count

This point's answer is a breakdown, with one row for each job a prop does. See the brief's four kinds of answer.

- **Lead count:** the jobs the components' props do, and how many of them have one name and one set of words everywhere.
- **Items:** each job with two or more names or sets of words, naming each and the components that use it. Then each name used for two jobs, each web word replaced by another, each name that clashes with a web attribute, each event that repeats another, each changing value missing its start or its event, and each prop for what the person does.

### Results

- **Met.** Every job has one name, taking the same words, in every component, and every check above holds.
- **Needs attention.** Some jobs have two names or sets of words, some names do two jobs, or some of the other checks above don't hold.
- **Not in place.** No job has one name across the components: each component names its props its own way.

### Recommendation

List the jobs props do, choose one name and one set of words for each, and rename the rest to match.
