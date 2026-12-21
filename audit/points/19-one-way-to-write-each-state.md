---
number: 19
title: "One way to write each state"
area: Foundations
kind: breakdown
web: false
---

## About the Foundations area

Design tokens are the named colours, sizes, spacing and other values a design system is built from. Every point also leaves alone what `brief.md` lists, and ends in one of the five results it defines.

## 19. One way to write each state

### What we look for

Each interaction state, hover, focus, pressed, selected and disabled, is styled one way in every component.

### Why it matters

A coding assistant copies how it sees a hover or a disabled look written. With one way for each state, every control answers the mouse, the keyboard and touch alike. Written several ways, one button keeps its hover look after a tap and another never dims when it is switched off.

### Example

What we look for: two components writing each state the same way.

```html
<button class="data-hovered:bg-action-hover data-focus-visible:outline-focus data-disabled:opacity-disabled">Save</button>
<a class="data-hovered:underline data-focus-visible:outline-focus data-disabled:opacity-disabled">Help</a>
```

Subplane's way goes one step further: it defines each state once, as a name of its own in the token source (`state-hover`, `state-disabled`), which reads the behaviour library's mark underneath. A component writes `state-hover:` whatever element it is on.

What we don't want to see: hover written two ways, and disabled written two ways.

```html
<button class="hover:bg-action-hover disabled:opacity-50">Save</button>
<a class="data-[hover]:underline aria-disabled:opacity-40">Help</a>
```

### How to look

#### Where to look

- The classes and stylesheets of every component.
- The behaviour library's own type files in `node_modules`, for the marks it sets on an element. You may read them for this. If they aren't installed, judge whether each state is written one way, and say the library check couldn't be made.

#### What to check

A way is what the selector reads, not how it is spelled: the browser's own state, a library's `data-` mark, an ARIA attribute, or a class set from a prop. `hover:` and `:hover` are one way.

| State | Common ways it is written |
|---|---|
| Hover | `hover:`, `:hover`, `data-hovered`, `data-[hover]`, `data-highlighted`, Panda or Chakra `_hover` |
| Focus | `focus:`, `focus-visible:`, `:focus-visible`, `data-focus-visible` |
| Pressed | `active:`, `:active`, `data-pressed` |
| Selected | `aria-selected:`, `data-selected`, `data-[state=checked]`, `data-[state=on]`, `aria-[current=page]` |
| Disabled | `disabled:`, `:disabled`, `data-disabled`, `aria-disabled:`, Panda or Chakra `_disabled`, a class such as `is-disabled` or `--disabled` set from a prop |

- For each state, count the different ways it is written across components.
- Where the library marks one state differently on different controls, such as `data-state=checked` on a checkbox and `data-state=on` on a toggle, each mark is the one way for its control.
- Where the behaviour library marks a state, check components read its mark rather than the browser's own. Where it marks none, the browser's own is fine.

#### Leave alone

- The behaviour library's own files, other than reading its marks.
- Whether focus shows only for the keyboard, which point 30 judges.
- How a control is switched off, `disabled` or `aria-disabled`, which point 32 judges.
- The amount a disabled look fades, which point 17 judges.

### What to count

This point's answer is a breakdown, with one row for each state: hover, focus, pressed, selected and disabled. See the brief's four kinds of answer.

Lead with the number of states written more than one way, out of the states the components style.

The items are each state written more than one way, naming each way and how many components write it that way.

### Results

- **Met.** Each state the components style is written one way across every component.
- **Needs attention.** Some states are written one way, and some are written two or more ways.
- **Not in place.** No state is written one way: every state the components style is written two or more ways.

### Recommendation

Choose one way to write each state, and use it in every component.
