---
number: 15
title: "One source for tokens"
area: Foundations
kind: list
web: false
---

## About the Foundations area

Design tokens are the named colours, sizes, spacing and other values a design system is built from. Every point also leaves alone what `brief.md` lists, and ends in one of the five results it defines.

## 15. One source for tokens

### What we look for

Every design token is defined in one source inside the design system's folder, laid out in a fixed order, and no other stylesheet or component defines its own.

### Why it matters

A coding assistant looks a token up before it uses one. With one source in a known order, it finds each token in the same place every time, and one change reaches every component. With tokens spread across files, it finds one copy, misses the other, and the two drift apart.

### Example

What we look for: one file, each kind of token in its own block, base values first. A folder of token files that a build turns into one stylesheet is one source too.

```css
/* packages/designsystem/tokens.css */
:root {
  /* Base values */
  --blue-600: #2563eb;
  --space-2: 8px;

  /* Colour */
  --color-action: var(--blue-600);

  /* Spacing */
  --space-control: var(--space-2);
}

.dark {
  --color-action: var(--blue-400);   /* the dark theme, in the same source */
}
```

What we don't want to see: a second source inside the folder, and a component defining a token of its own with a raw value.

```css
/* packages/designsystem/styles/legacy.css */
:root {
  --brand-blue: #2563eb;          /* ← a second source */
}
```

```html
<!-- packages/designsystem/components/Card.vue -->
<style>
.card { --card-bg: #f8fafc; }     /* ← a component defining its own token */
</style>
```

### How to look

#### Where to look

- Start from where the system profile says tokens are defined.
- Then search the whole design system's folder, the components' own stylesheets and style blocks included, for any other place a token is defined. Tokens defined outside the folder, such as in an app, are point 1's.

#### What to check

| Check | How |
|---|---|
| Where tokens are defined | CSS variables in a `:root` block, a Tailwind theme (`@theme` in a stylesheet, or `theme` in `tailwind.config`), token files (`tokens.json`), Sass variables, or a theme object in code. |
| What is part of the one source | A block in the source that sets the same tokens again for a theme (`.dark`, `[data-theme]`, `prefers-color-scheme`) is part of it. So is a Tailwind config or `@theme inline` block that only maps names to variables the source defines. |
| A second definition | A second `:root` block or theme that defines tokens of its own, or a component's stylesheet that defines a token holding a raw value. A component's variable that only points to a token (`--card-bg: var(--color-surface)`) is not a definition. |
| A fixed order | Each kind's tokens sit in one block, not mixed with another kind's, and base values come before the tokens that point to them. |
| Tokens nothing uses | Search the components for each token, and list the ones nothing uses. In Tailwind 4, a token such as `--color-action` is used by any class ending `-action`. |

Count only named definitions: `--x:`, `$x:`, or a key in a theme or token file. A value written straight into a component, with no name, is point 23's.

#### Leave alone

- A library's own variables, such as `--radix-*`.

### What to count

This point's answer is a list. See the brief's four kinds of answer.

Lead with the number of tokens defined outside the main source, out of all the tokens defined, and the number of files that define tokens. After the main count, give the number of tokens nothing uses; it doesn't change the result.

The items are each file, other than the main source, that defines tokens: its name, how many tokens it defines, and whether it holds a second source or a component's own tokens. Then any kind whose tokens are mixed in with another kind's, and any base value that comes after the tokens pointing to it.

### Results

- **Met.** One source defines every token, each kind in its own block with base values first, and nothing else in the folder defines one.
- **Needs attention.** One source defines some of the tokens, and others are defined elsewhere in the folder, or the source mixes kinds or puts base values after the tokens that point to them.
- **Not in place.** No token is defined anywhere: values are written straight into components and stylesheets.
- **Couldn't check.** The tokens come from outside the repository, such as an installed package or a sync from a design tool, or the stylesheets can't be read.

### Recommendation

Move every token into one source, each kind in its own block with base values first, and delete the definitions elsewhere.
