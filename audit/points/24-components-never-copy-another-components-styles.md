---
number: 24
title: "Components never copy another component's styles"
area: Components
kind: list
web: false
---

## About the Components area

Every point reads every component in the system profile's list, using brief.md's meaning of a component: each component a file exports, as a `.vue` file, a function that returns markup in a `.tsx` or `.jsx` file, or `defineComponent` in a `.ts` file. Stories, tests, docs and demos are not components.

## 24. Components never copy another component's styles

### What we look for

When a component needs something another component already draws, such as a button, it uses that component. It never copies that component's styles onto an element of its own.

### Why it matters

A component that copies a button's classes misses every later fix to the button, and a coding assistant copies the copy. Using the component keeps one source for each look.

### Example

What we look for:

```html
<!-- Dialog.vue -->
<Button variant="primary">Save</Button>
```

What we don't want to see: a button's classes copied onto a plain element, and another component's styles put on a different element.

```html
<!-- Dialog.vue -->
<button class="h-8 px-3 rounded-md bg-action text-on-action">Save</button>   <!-- ← the button's classes, copied -->
<a :class="buttonVariants({ variant: 'primary' })">Save</a>                 <!-- ← the button's styles, borrowed -->
```

### How to look

#### Where to look

- Every component's classes and imports.

#### What to check

| Check | Signs |
|---|---|
| Copied classes | The same four or more size, colour or shape classes, in any order, in components of different families. |
| Borrowed styles | A component importing another's table of styles (`buttonVariants`, `…Classes`, `…Styles`, or a `cva` table, a helper that builds classes from props) to style its own element. |
| Hand-built copies | A plain element, such as a `<button>`, an `<input>` or a panel frame, carrying two or more of another component's size, colour or shape classes. |

#### Leave alone

- A component built on its own base, using the base's styles, or applying its family's table of styles (point 22).
- A component importing its own table of styles from a file beside it.
- Repeats inside one file, which are point 38's.
- The helper that joins classes, such as `cn`.

### What to count

This point's answer is a list. See the brief's four kinds of answer.

- **Lead count:** the components that copy or borrow another component's styles, out of all the components.
- **Items:** each component that copies or borrows, with whose look it copies and in how many places.

### Results

- **Met.** No component copies or borrows another's styles.
- **Needs attention.** Some components copy or borrow another's styles, or build by hand something the system already has.
- **Not in place.** No component gets another's look by using it: every one that needs another's look copies or borrows its styles.

### Recommendation

Replace each copied or borrowed look with the component that owns it, and where that look is needed on another element, give the owner a prop or a sibling component for it, such as `href` or a `LinkButton`.
