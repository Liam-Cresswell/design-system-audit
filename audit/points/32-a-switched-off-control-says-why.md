---
number: 32
title: "A switched-off control says why"
area: Accessibility
kind: list
web: false
---

## About the Accessibility area

What the design system does for people who use a keyboard or a screen reader (software that reads the screen aloud). Some regions have laws on accessibility, such as the European Accessibility Act; check whether any apply to you. Every point reads the components the system profile lists, in the design system's folder, and uses the words and the five results in the brief.

## 32. A switched-off control says why

### What we look for

Every control that can be switched off takes a reason with it, and the reason reaches everyone: in the Tooltip, or as words beside the control, where keyboard and screen-reader users can reach it too. Controls are switched off one way across the system.

### Why it matters

A greyed-out button with no reason is a dead end: the person doesn't know whether they did something wrong, or what to do next. With the reason required beside the switch, a coding assistant can't switch a control off without saying why.

### Example

What we look for: the reason required whenever the control is switched off.

```ts
type SaveButtonProps =
  | { disabled?: false; disabledReason?: never }
  | { disabled: true; disabledReason: string }
```

Shown in the Tooltip, from an element round the control that can take focus, since a control switched off with `disabled` takes no pointer and no focus:

```html
<Button disabled disabledReason="Add a name first">Save</Button>
```

Or kept focusable with `aria-disabled`, with the reason in words beside it:

```html
<Button aria-disabled="true" aria-describedby="save-why">Save</Button>
<p id="save-why">Add a name first</p>
```

What we don't want to see:

```html
<Button disabled>Save</Button>                              <!-- ← no reason -->
<Button disabled title="Add a name first">Save</Button>     <!-- ← a reason in the browser's own box -->
<Button class="opacity-50 pointer-events-none">Save</Button> <!-- ← only greyed out -->
```

### How to look

#### Where to look

- Every component the system profile lists that takes `disabled`, or a library's name for it, such as `isDisabled`.

#### What to check

| Check | Signs |
|---|---|
| A reason comes with the switch | A component that can be switched off also takes a reason, required whenever it is switched off. A reason prop that is optional, or not tied to `disabled`, counts against the point. In Vue, `defineProps` merges the shapes of a union, so a reason checked by a validator or a warning while developing counts as required. |
| The reason reaches everyone | The reason shows through the one Tooltip, opened from an element that can take focus, or as words beside the control tied with `aria-describedby`. |
| Switched off one way | One way across the system: `disabled`, or `aria-disabled` with the control kept focusable. A class that only greys the control out is a finding. |

#### Leave alone

- Bases (components that only other components render), whose components pass on the reason.
- Options inside a list the library manages.

### What to count

This point's answer is a list. See the brief's four kinds of answer.

- **Lead count:** the components that can be switched off, and how many require a reason that everyone can reach, such as "5 of 11".
- **Items:** each component that can be switched off without a reason, with a reason keyboard or screen-reader users can't reach, or switched off another way, by its name, with what is wrong.

### Results

- **Met.** Every control that can be switched off requires a reason, everyone can reach it, and controls are switched off one way.
- **Needs attention.** Some controls can be switched off without a reason, with a reason not everyone can reach, or in a second way.
- **Not in place.** No control that can be switched off takes a reason.
- **Doesn't apply.** No component can be switched off.

### Recommendation

Add a reason beside `disabled` on every control, required whenever it is on, and show it where keyboard and screen-reader users can reach it, in the Tooltip or beside the control.
