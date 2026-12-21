---
number: 31
title: "Every control, picture and mark has a name"
area: Accessibility
kind: list
web: false
---

## About the Accessibility area

What the design system does for people who use a keyboard or a screen reader (software that reads the screen aloud). Some regions have laws on accessibility, such as the European Accessibility Act; check whether any apply to you. Every point reads the components the system profile lists, in the design system's folder, and uses the words and the five results in the brief.

## 31. Every control, picture and mark has a name

### What we look for

Every control shown only as an icon, every picture that means something, and every mark or colour that carries a meaning, such as a red dot for "failed", has a name a screen reader says. An icon-only control or a mark shows the same name to a sighted person in the system's one Tooltip, the component that shows a hint beside something.

### Why it matters

A screen reader can only say what the code tells it. A button showing only a bin icon is announced as "button", a chart with no name is silence, and a red dot means "failed" only to someone who can see it and tell red from green. A coding assistant can't see the icon it places: a required label prop is what stops it shipping a button with no name. A Tooltip that shows the same name helps everyone else know what an icon does, and one Tooltip means every hint looks and behaves the same.

### Example

What we look for:

```html
<IconButton icon="trash" label="Delete" />   <!-- the label is read aloud and shown in the Tooltip -->
<img src="/avatars/ana.png" alt="Ana Silva" />
<img src="/patterns/dots.svg" alt="" />       <!-- decoration: an empty alt tells the screen reader to skip it -->
<StatusMark tone="danger" label="Failed" />   <!-- the mark's meaning, in words -->
```

What we don't want to see:

```html
<button><TrashIcon /></button>                        <!-- ← announced as "button" -->
<img src="/charts/revenue.png" />                     <!-- ← no name -->
<span title="Delete">…</span>                         <!-- ← a hint in the browser's own box, not the Tooltip -->
<span class="h-2 w-2 rounded-full bg-danger"></span>  <!-- ← "failed" shown only by colour -->
<span class="dot" aria-label="Failed"></span>         <!-- ← a name on a plain span isn't reliably read -->
```

### How to look

#### Where to look

- Every component the system profile lists that shows a button or link with only an icon, a picture, an avatar, a drawing, or a mark, dot or badge whose colour carries a meaning.
- The icon component, or the icon library, for whether it hides icons from screen readers by default (`aria-hidden`).
- Every hint the components show.

#### What to check

| Check | Signs |
|---|---|
| Icon-only controls are named | `aria-label`, `aria-labelledby` or visually hidden text (`sr-only`, `visually-hidden`), from a label prop the component requires. An optional label, or an `aria-label` only passed through from whoever places the component, counts against the point. |
| Pictures are named | Every `<img>` has an `alt`: words for a picture that means something, empty for decoration. |
| Drawings are named or hidden | An `<svg>` that means something has a name; one that is decoration has `aria-hidden="true"`. |
| Marks and colours are named | A status mark, dot or badge that shows a meaning by colour carries visually hidden text, or `role="img"` with `aria-label`. An `aria-label` on a bare `<span>` or `<div>` is not a name. |
| One Tooltip | One Tooltip component, and every hint shows through it. |
| No `title` hints | No `title="…"` used as a hint or a name, which shows in the browser's own box and many screen readers skip. |

#### Leave alone

- An icon or a mark beside visible words, which already say what it means.
- Buttons inside the library's own parts, such as a calendar's arrows.
- The `<title>` element inside an `<svg>`, which is a name, and `title` on an `<iframe>`.

### What to count

This point's answer is a list. See the brief's four kinds of answer.

- **Lead count:** the icon-only controls, pictures and marks found, and how many have a name, such as "23 of 31".
- **Items:** each component with something unnamed, by its name, with what is unnamed and how many; and each hint shown outside the one Tooltip.

### Results

- **Met.** Every icon-only control, every picture that means something and every mark that carries a meaning has a name, and every hint shows in the one Tooltip.
- **Needs attention.** Some icon-only controls, pictures or marks have no name, or some hints use `title` or a second tooltip.
- **Not in place.** No icon-only control, picture or mark has a name.

### Recommendation

Give every icon-only control and every mark that carries a meaning a required label, read aloud and shown in the one Tooltip, and give every picture an `alt`.
