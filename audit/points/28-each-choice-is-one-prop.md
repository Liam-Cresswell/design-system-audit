---
number: 28
title: "Each choice is one prop"
area: Components
kind: list
web: false
---

## About the Components area

Every point reads every component in the system profile's list, using brief.md's meaning of a component: each component a file exports, as a `.vue` file, a function that returns markup in a `.tsx` or `.jsx` file, or `defineComponent` in a `.ts` file. Stories, tests, docs and demos are not components.

## 28. Each choice is one prop

### What we look for

Each choice a component offers is made in one prop. Props that only matter together are typed together, a part that can sit in two places is two props, and no switch repeats another prop or hides a part. A part that is sometimes there is one optional prop naming it. A component takes what it shows as named props, so a page can't fill it with anything else.

### Why it matters

When one choice is spread across several props, a coding assistant can set them so they contradict each other, such as `primary` and `secondary` both on, or `options` on a text field, and the component does something nobody designed.

### Example

What we look for:

```ts
type ButtonProps = {
  variant?: 'primary' | 'secondary'
  leadingIcon?: IconName
  trailingIcon?: IconName
}

type FieldProps =
  | { type: 'text'; value: string; placeholder?: string }
  | { type: 'select'; value: string; options: Option[] }
```

What we don't want to see:

```ts
type ButtonProps = {
  primary?: boolean
  secondary?: boolean     // ← two switches for one choice
  icon?: IconName
  showIcon?: boolean      // ← repeats whether icon was given
  iconPosition?: string   // ← one part in two places: leadingIcon and trailingIcon
  hideArrow?: boolean     // ← hides a part the component draws itself
}

type FieldProps = {
  type: 'text' | 'select'
  options?: Option[]      // ← only matters for 'select', typed for every field
}
```

And a component that takes what it shows as named props:

```html
<Tag label="Draft" tone="info" />                                <!-- what we look for -->
<Button>Save</Button>                                            <!-- fine: only words inside -->
<Tag><span class="font-bold text-danger">Draft</span></Tag>      <!-- ← what we don't: anything can go inside -->
```

In Vue, `defineProps` merges the shapes of a union into one, so in Vue the first check below is left out and not counted.

### How to look

#### Where to look

- Each component's props, and the code that reads them.

#### What to check

| Check | Signs |
|---|---|
| Props that matter together are typed together | A prop read only when another has one value sits in that shape of a union. Left out in Vue. |
| A part in two places is two props | `leadingIcon` and `trailingIcon`, never `icon` with `iconPosition`. |
| No two switches for one choice | `primary` and `secondary`, `small` and `large`, `labelTop` and `labelLeft`. |
| No switch repeats a prop | `showIcon` beside `icon`, `hideLabel` beside `label`. |
| No switch hides a part the component draws itself | `hideArrow`, `noBorder`. |
| What it shows is named | A component takes what it shows as named props, such as `label`. Content that holds only words, such as `<Button>Save</Button>`, is fine. The finding is open content that takes any markup (`children` in React, a slot in Vue) in a component whose job isn't to hold the page's own content. A card, a dialog, a panel or a page may take open content. |

#### Leave alone

- Props the behaviour library's parts take.

### What to count

This point's answer is a list. See the brief's four kinds of answer.

- **Lead count:** the components with at least one choice spread across props, a switch that repeats a prop or hides a part, or open content where named props would do, out of all the components.
- **Items:** each such component, naming the props involved and what is wrong.

### Results

- **Met.** Every choice in every component is made in one prop, and every component takes what it shows as named props or words.
- **Needs attention.** Some components spread a choice across props, have a switch that repeats a prop or hides a part, or take open content where named props would do.
- **Not in place.** Every component spreads its choices across switches.

### Recommendation

Fold each choice spread across switches into one prop, and type props that only matter together as one shape.
