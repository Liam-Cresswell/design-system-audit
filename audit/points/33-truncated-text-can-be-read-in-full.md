---
number: 33
title: "Truncated text can be read in full"
area: Accessibility
kind: list
web: false
---

## About the Accessibility area

What the design system does for people who use a keyboard or a screen reader (software that reads the screen aloud). Some regions have laws on accessibility, such as the European Accessibility Act; check whether any apply to you. Every point reads the components the system profile lists, in the design system's folder, and uses the words and the five results in the brief.

## 33. Truncated text can be read in full

### What we look for

Wherever text is truncated to fit, the full text shows in the Tooltip, so nothing is hidden for good. Where text passed in sits on one line in a narrow space, something says what happens when it runs long.

### Why it matters

A report name truncated to "Quarterly revenue rep…" hides the part that tells two reports apart. A coding assistant truncates text to keep a layout tidy, and rarely adds a way to read the rest unless the system does it for it.

### Example

What we look for: one component that shows the full text in the Tooltip whenever it truncates it.

```html
<TruncatedText :text="report.name" />   <!-- truncates to one line, and shows the full name in the Tooltip -->
```

What we don't want to see:

```html
<span class="truncate">{{ report.name }}</span>       <!-- ← the rest can never be read -->
<span>{{ report.name.slice(0, 20) + '…' }}</span>     <!-- ← cut in code: the rest is gone, even for a screen reader -->
```

### How to look

#### Where to look

- The classes, styles and code of every component the system profile lists, for what truncates text.
- The places text passed in usually runs long: tags, table cells, menu items, tabs, breadcrumbs, a select's chosen value and card titles.

#### What to check

| Check | Signs |
|---|---|
| Every truncation shows the full text | Each `truncate`, `line-clamp-`, `text-ellipsis`, `text-overflow: ellipsis` or `-webkit-line-clamp` shows the full text in the Tooltip, or a state lifts the truncation. If the system has no Tooltip, a truncation that lifts on focus, or a "show more", counts. |
| Text cut in code | `.slice(`, `.substring(`, lodash's `truncate`, or `'…'` added to text in code is a truncation too, and the rest is gone even for a screen reader. |
| The Tooltip opens from the keyboard too | The truncated text, or the control holding it, can take focus, so the Tooltip opens without a mouse. |
| Long text has a rule in the usual places | In the places above, text passed in under `whitespace-nowrap` in a box with a fixed or maximum width, or as a flex child with no `min-w-0`, and with no truncation, has no rule for long text. |

#### Leave alone

- Text the component writes itself, of a known length.

### What to count

This point's answer is a list. See the brief's four kinds of answer.

- **Lead count:** the truncations found, and how many show the full text, such as "6 of 10"; then the usual places with no rule for long text.
- **Items:** each component that hides truncated text for good, or truncates without a way in from the keyboard, or is a usual place with no rule, by its name, with what is wrong.

### Results

- **Met.** Every truncation shows the full text, the Tooltip opens from the keyboard, and the usual places have a rule for long text.
- **Needs attention.** Some truncations hide text for good, or some usual places have no rule for long text.
- **Not in place.** No truncation shows the full text.

### Recommendation

Truncate text in one component that shows the full text in the Tooltip, and use it wherever text passed in can run long.
