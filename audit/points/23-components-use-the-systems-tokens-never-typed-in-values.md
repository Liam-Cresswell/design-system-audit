---
number: 23
title: "Components use the system's tokens, never typed-in values"
area: Components
kind: list
web: false
---

## About the Components area

Every point reads every component in the system profile's list, using brief.md's meaning of a component: each component a file exports, as a `.vue` file, a function that returns markup in a `.tsx` or `.jsx` file, or `defineComponent` in a `.ts` file. Stories, tests, docs and demos are not components.

## 23. Components use the system's tokens, never typed-in values

### What we look for

Every component takes its colours, sizes, spacing and other values from the system's tokens, never from a value typed in.

### Why it matters

A component with its own colour or spacing misses every later fix, and a coding assistant copies it into the next one. Built only from tokens, a fix to a token reaches every screen.

### Example

What we look for:

```html
<div class="flex gap-2 p-3 bg-surface text-primary rounded-md">
  <Icon name="info" />
  <span>Saved</span>
</div>
```

What we don't want to see:

```html
<div class="flex gap-[6px] p-[13px] bg-[#f8fafc]" style="border-radius: 6px">
  <Icon name="info" />
  <span>Saved</span>
</div>
```

### How to look

#### Where to look

- The classes, inline styles and style blocks of every component.
- Styles written in code: `styled`, `css`, `sx`, and `cva` or `tv` tables (helpers that build classes from props).

#### What to check

| Where a value is typed in | Signs |
|---|---|
| A class | A value in brackets: `p-[13px]`, `bg-[#f8fafc]`, `w-[320px]`, `z-[999]`. |
| An inline style | A style holding a value: `style="border-radius: 6px"`. |
| A component's own stylesheet | A hex code, `rgb(`, or a size in `px` or `rem` in a style block or stylesheet beside the component. |
| Styles written in code | A value inside a `styled`, `css` or `sx` style, or inside a `cva` or `tv` table. |

#### Leave alone

- Values that carry no design choice, such as `0`, `full`, `auto`, `none`, `transparent`, `currentColor` and `inherit`, and percentages and ratios.
- A value worked out from a prop or while the page runs, such as a progress bar's width or `w-[var(--trigger-width)]`.
- The framework's own classes on its scale, such as `p-3`, `text-gray-500` or a plain `border`. They aren't typed in: point 17 judges the scale.
- Attributes on an `<svg>` drawn inside a component, which point 37 counts, and a line weight set on the icon component, which point 17 counts.
- A number handed to a library's own setting, such as the gap a popover opens at (`offset={6}`).
- Timings and curves a script library plays, such as an animation library's duration or easing.
- The icon set's own files.
- Colours chosen per theme, which point 16 covers.

### What to count

This point's answer is a list. See the brief's four kinds of answer.

- **Lead count:** the components that type in at least one value, out of all the components, and the number of typed-in values in all.
- **Items:** each component that types in a value, with how many, most first.

### Results

- **Met.** No component types in a value.
- **Needs attention.** Some components type in values.
- **Not in place.** Every component types in values of its own.

### Recommendation

Replace each typed-in value with the token that does its job, adding one to the token source where none fits.
