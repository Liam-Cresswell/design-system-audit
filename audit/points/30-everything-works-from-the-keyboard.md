---
number: 30
title: "Everything works from the keyboard"
area: Accessibility
kind: list
web: false
---

## About the Accessibility area

What the design system does for people who use a keyboard or a screen reader (software that reads the screen aloud). Some regions have laws on accessibility, such as the European Accessibility Act; check whether any apply to you. Every point reads the components the system profile lists, in the design system's folder, and uses the words and the five results in the brief.

## 30. Everything works from the keyboard

### What we look for

Every control can be reached and used from the keyboard, focus moves through a page in reading order, and wherever the keyboard is, the system's one focus ring shows it.

### Why it matters

Many people never use a mouse, including people with motor impairments and people who use a screen reader. A control only a click can reach is one they can't use, focus that jumps around loses them, and a hidden focus ring leaves them guessing where they are. A coding assistant copies what it sees, so one mistake becomes many.

### Example

What we look for: the ring defined once from tokens, applied to every element the keyboard reaches, and shown only for the keyboard.

```css
:focus-visible {
  outline: var(--focus-ring-width) solid var(--color-focus);
  outline-offset: var(--focus-ring-offset);
}
```

What we don't want to see:

```html
<button class="outline-none">Save</button>                      <!-- ← the ring switched off -->
<button class="focus:ring-2 focus:ring-blue-500">Save</button>  <!-- ← a ring of its own, shown on a click too -->
<input tabindex="3" />                                          <!-- ← focus order forced out of reading order -->
<div @click="open">Settings</div>                               <!-- ← only a click can reach it -->
```

### How to look

#### Where to look

- The classes, styles and attributes of every component the system profile lists.
- The base stylesheet, a shared class or mixin, or the bases, for where the focus ring is defined.

#### What to check

| Check | Signs |
|---|---|
| Every control can be reached | No click handler on an element the keyboard can't reach, such as a `<div>` or `<span>` with no library part and no `tabindex="0"`. A `<div>` or `<span>` with `tabindex="0"` also handles Enter and Space. `tabindex="-1"` on a control outside a list the library manages is a finding. |
| Reading order | No `tabindex` above 0. Focus moved by code (`autofocus`, `focus()`) only into something just opened, such as a dialog or a menu. |
| The ring is never switched off | No `outline-none`, `outline-hidden`, `outline: none` or `outline: 0` on a control without a ring for the keyboard beside it, and no rule switching the outline off for every element at once. `outline-none` beside a `focus-visible` ring on the same element is not switched off. |
| One ring | The ring is defined once from tokens, in a global rule, a base, a mixin or a shared class, and components apply it. A component setting its own ring colour, width or offset, or drawing focus with its own ring, border or shadow, is a finding. |
| Shown for the keyboard alone | The ring uses `focus-visible`, or a library's `data-focus-visible`, not `focus`, so a click doesn't show it. |
| Drag-only actions | Anything worked by dragging, panning, zooming or resizing also works with the arrow keys from an element that can take focus. |

#### Leave alone

- Elements kept out of the Tab order on purpose, such as the rows of a list the library moves focus through with the arrow keys.
- A dialog's own box, which takes focus from code.
- Focus returned to what opened a dialog or menu when it closes, and focus moved to a field with an error.
- The field that filters a list, which may switch the ring off while the list shows where focus is.

### What to count

This point's answer is a list. See the brief's four kinds of answer.

- **Lead count:** the controls checked, and how many pass every check, such as "41 of 48 controls".
- **Items:** each component that fails a check, by its name, with what fails (can't be reached, order forced, ring switched off, a ring of its own, ring shown on a click, drag only) and how many times.

### Results

- **Met.** Every control can be reached and used from the keyboard, focus moves in reading order, and every control shows the one focus ring, for the keyboard alone.
- **Needs attention.** Some controls fail one of the checks.
- **Not in place.** No control can be reached from the keyboard, or no focus ring is shown anywhere.

### Recommendation

Define one focus ring from tokens and apply it everywhere, remove every rule that switches it off, and make every control reachable and usable from the keyboard.
