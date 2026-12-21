---
number: 25
title: "Nothing restyles a component from outside"
area: Components
kind: list
web: false
---

## About the Components area

Every point reads every component in the system profile's list, using brief.md's meaning of a component: each component a file exports, as a `.vue` file, a function that returns markup in a `.tsx` or `.jsx` file, or `defineComponent` in a `.ts` file. Stories, tests, docs and demos are not components.

## 25. Nothing restyles a component from outside

### What we look for

A component's look comes from its own props alone. No page passes in classes or styles, and nothing swaps the element it places. Only bases take classes, from the components built on them.

### Why it matters

If a page can restyle a component, a coding assistant will, and each screen drifts a little from the system. When props are the only way to change a component, every screen uses the system as designed, and a fix reaches all of them.

### Example

What we look for:

```html
<Card size="md" tone="default">…</Card>
```

What we don't want to see:

```html
<Card class="p-6 bg-white shadow-xl" style="border-radius: 12px">…</Card>   <!-- ← restyled by a page -->
<Button as="a" wrapperClassName="mt-4">…</Button>                            <!-- ← element swapped, a styling prop -->
```

### How to look

#### Where to look

- Each component's props.
- Where components are used inside the design system's folder.

#### What to check

| Check | Signs |
|---|---|
| No class or style taken | No `className`, `class`, `style`, `sx` or `…ClassName` prop, on any component but a base. |
| Vue passes classes through | In Vue, a component takes any `class` it is given onto its root unless it sets `inheritAttrs: false`. A component that doesn't set it, other than a base, takes classes. |
| No element swapping | No `as`, `asChild` or `component` prop of the system's own. |
| No styles handed through | No `{...rest}` or `v-bind="$attrs"` whose type lets `class`, `className` or `style` through. |
| Nothing restyles a component where it's used | No `class`, `className` or `style` given to a component where it is used. |

#### Leave alone

- A base taking classes from the components of its own family.
- The behaviour library's own `as-child` or `asChild` on its own parts.
- Attributes for wiring and assistive tech, such as `id`, `aria-…` and `data-…`.
- Stories, tests and docs.

### What to count

This point's answer is a list. See the brief's four kinds of answer.

- **Lead count:** the components, other than bases, that take a class, a style or an element to swap, out of all the components other than bases.
- **Items:** each component that takes one, saying what it takes. Then each place that passes a class or a style to a component, with how many.

### Results

- **Met.** No component but a base takes a class, a style or an element to swap.
- **Needs attention.** Some components take a class, a style or an element to swap.
- **Not in place.** Every component but the bases takes a class or a style from outside.

### Recommendation

Remove class and style props from every component but a base, and add a prop for each change pages really need.
