---
number: 17
title: "Each kind of token is one set, named for its jobs"
area: Foundations
kind: breakdown
web: false
---

## About the Foundations area

Design tokens are the named colours, sizes, spacing and other values a design system is built from. Every point also leaves alone what `brief.md` lists, and ends in one of the five results it defines.

## 17. Each kind of token is one set, named for its jobs

### What we look for

The tokens components use for colours, type, spacing, radius, border width, shadows, layering (what sits in front), transparency, motion and icon line weights each form one set, named for the jobs they do, and no two tokens in a kind do the same job. The framework's own defaults are switched off. Spacing alone may be a numbered scale, the system's own or the framework's.

### Why it matters

A coding assistant reaches for any token that exists. If `gray-500` and `z-50` are there, it uses them, and every screen picks slightly differently. One set named for jobs, such as `text-secondary` or `z-dialog`, tells it which one to use.

### Example

What we look for:

```html
<p class="text-secondary text-body-md">Last edited 2 hours ago</p>
<div class="z-dialog shadow-overlay">…</div>
```

What we don't want to see:

```html
<p class="text-gray-500 text-sm leading-5 font-normal">Last edited 2 hours ago</p>
<div class="z-50 shadow-lg">…</div>
```

### How to look

#### Where to look

- The token source named in the system profile. If the profile names several, read each, starting with the one that holds the most tokens.
- In Tailwind 4, the `@theme` block of the stylesheet. In Tailwind 3, `theme` in `tailwind.config`.
- The classes and styles the components place.

#### Kind by kind

| Kind | What we look for | What we don't want to see |
|---|---|---|
| Colour | `text-secondary`, `bg-surface`, `border-danger` | `text-gray-500`, `bg-blue-600`, or a library's palette: MUI `grey[500]`, Vuetify `grey-darken-1`, Chakra `gray.500` |
| Type | One token sets font, size, line height and weight together: `text-body-md`, `text-label-sm` | Each chosen separately: `text-sm leading-5 font-medium`, or a weight or line height placed beside a type token |
| Spacing | Steps from one scale: `p-2`, `gap-3` | Two scales at once, such as the system's `space-2` beside the framework's `p-2` |
| Radius and border width | Named for the job, or steps of one scale: `rounded-control`, `border-hairline` | The framework's `rounded-lg` beside the system's |
| Shadows | Named for how raised the thing is: `shadow-raised`, `shadow-overlay` | The framework's `shadow-lg` beside the system's |
| Layering | Named for what sits in front: `z-dropdown`, `z-dialog`, `z-toast` | Numbers: `z-10`, `z-50` |
| Transparency | Named for the state it shows: `opacity-disabled` | Amounts: `opacity-50`, `opacity-60` |
| Motion | Named movements and timings: `animate-fade-in`, `duration-quick` | Numbers and defaults: `duration-300`, `ease-in-out` |
| Icon line weights | Named weights: `stroke-regular`, `stroke-bold` | Numbers: `stroke-1`, `stroke-2` |

For type, a set can be written as a Tailwind 3 `fontSize` entry with its line height, a Tailwind 4 `--text-*` with its `--line-height`, a CSS class or a Sass mixin. It counts when one name gives all four.

#### The framework's defaults

- Tailwind 4: the defaults are off when the `@theme` block clears them, such as `--color-*: initial;` for the colours or `--*: initial;` for everything. Classes such as `z-50`, `opacity-60`, `duration-300` and `stroke-2` still work with any number whatever `@theme` clears, so for these kinds judge by what components place.
- Tailwind 3: the defaults are off when `theme` sets a kind directly, such as `theme.colors`. Setting it inside `theme.extend` only adds to them.
- A quick test: search the components for the framework's default names (`gray-`, `slate-`, `blue-`, `z-50`, `shadow-lg`).
- Token sets with no framework, such as CSS variables, Sass or a theme object, have no defaults to switch off. Check the components don't use a library's own palette instead.

A class named for how it looks counts only where a component places it. Being available in the config is not enough.

#### Leave alone

- Base values, which may be named for how they look.
- Values that carry no design choice, such as `0`, `full`, `auto` and `none`.
- Values typed into components in brackets, inline styles or attributes, such as `p-[13px]` or `stroke-width="1.5"`, which point 23 counts.
- A kind no component uses, which needs no set. Say so.

### What to count

This point's answer is a breakdown, with one row for each kind of token. See the brief's four kinds of answer.

For each kind, count the components that place a default, a numbered value (other than spacing) or a library's palette. Lead with the total number of components that do, out of all the components.

The items are each such component, with the classes it places that aren't the system's and how many, and each kind where two tokens do the same job, naming the two.

### Results

- **Met.** Every kind components use has one set named for its jobs, no two tokens in a kind do the same job, and no component places a default, a numbered value or a library's palette.
- **Needs attention.** Some kinds have a set named for their jobs, but some components place defaults, numbered values or a library's palette, or some kinds have two tokens for one job.
- **Not in place.** No kind has a set of its own: components place only the framework's defaults or a library's palette.
- **Couldn't check.** The tokens come from outside the repository, such as an installed package or a sync from a design tool, or the stylesheets can't be read.

### Recommendation

Name each token for its job, give each job one token, and switch off the framework's defaults so only the system's tokens can be used.
