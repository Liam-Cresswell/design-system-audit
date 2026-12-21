---
number: 16
title: "Base values, and the tokens components use"
area: Foundations
kind: list
web: false
---

## About the Foundations area

Design tokens are the named colours, sizes, spacing and other values a design system is built from. Every point also leaves alone what `brief.md` lists, and ends in one of the five results it defines.

## 16. Base values, and the tokens components use

### What we look for

Every raw value the system uses, such as a colour or a size, is written once as a base value, under one name. The tokens components use, such as the classes they place, point to base values rather than holding values of their own.

### Why it matters

Base values are what everything else is built from. A raw value written in two places drifts apart, and one with no name can't be found or changed safely. With each written once as a base value, and the tokens components use pointing to it, a change is made in one place and reaches every screen. Light and dark work the same way: they change which base value a token points to, and no component changes.

### Example

What we look for: a colour and a size scale as base values, two tokens pointing at the same blue, and dark mode changing only what they point to.

```css
:root {
  /* Base values */
  --blue-400: #60a5fa;
  --blue-600: #2563eb;
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;

  /* Tokens components use */
  --color-action: var(--blue-600);
  --color-focus: var(--blue-600);
}

.dark {
  --color-action: var(--blue-400);
  --color-focus: var(--blue-400);
}
```

What we don't want to see: tokens holding values of their own, the same value written twice, and a component choosing a colour per theme.

```css
:root {
  --color-action: #2563eb;        /* ← a value held by the token itself */
  --color-link: #2563eb;          /* ← the same value written again */
}
```

```html
<button class="bg-blue-600 dark:bg-blue-400">Save</button>   <!-- ← a colour chosen per theme -->
```

### How to look

#### Where to look

- The token source named in the system profile. If the profile names several, read each, starting with the one that holds the most tokens.
- The components, for colours chosen per theme.

#### What to check

| Check | How |
|---|---|
| Base values and tokens told apart | A base value is written out (`#2563eb`, `8px`). A token points to one (`var(--…)`, `{color.blue.600}`). |
| Each raw value written once | Search for the same value written twice within one kind, under different names or in different places. `8px` as a spacing step and as a radius is not a repeat. |
| Tokens point to base values | No colour token components use holds a value of its own. A shadow, a type style or an easing may hold its own parts, as long as every colour inside it points to a base value. |
| Themes change what tokens point to | No component chooses a value per theme: `dark:bg-gray-800`, `.dark &` or `prefers-color-scheme` inside a component's styles, or code that picks a value by colour mode (`isDark ? … : …`, `useColorMode`, `theme.palette.mode`). |

These count as written once:

- A step of a scale that components place directly, such as a spacing or radius step (`p-2`, `rounded-md`). The step is the base value, and needs no second name.
- A scale worked out from one value, such as Tailwind 4's `--spacing`.
- Base values taken from a published palette, such as `tailwindcss/colors`, Radix Colors or Open Props.

With one theme only, say so: the theme check doesn't apply.

#### Leave alone

- A zero, a percentage or a ratio, which need no name.

### What to count

This point's answer is a list. See the brief's four kinds of answer.

Lead with the number of tokens components use that hold a value of their own, out of all the tokens components use.

The items are each token that holds a value of its own, each raw value written more than once (with the names it is written under), and each component that chooses a value per theme, with how many times it does.

### Results

- **Met.** Every raw value is written once as a base value, every token components use points to one, and themes change only which base value a token points to.
- **Needs attention.** Some tokens point to base values, but some hold values of their own, some raw values are written more than once, or some components choose a value per theme.
- **Not in place.** No token points to another: every token holds its own value.
- **Couldn't check.** The tokens come from outside the repository, such as an installed package or a sync from a design tool, or the stylesheets can't be read.

### Recommendation

Write each raw value once as a base value, point the tokens components use to those, and let themes change only which base value a token points to.
