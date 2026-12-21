---
number: 26
title: "Props are typed exactly"
area: Components
kind: list
web: false
---

## About the Components area

Every point reads every component in the system profile's list, using brief.md's meaning of a component: each component a file exports, as a `.vue` file, a function that returns markup in a `.tsx` or `.jsx` file, or `defineComponent` in a `.ts` file. Stories, tests, docs and demos are not components.

## 26. Props are typed exactly

### What we look for

Each prop is typed by exactly what it takes, written out in the component's own props, and the component reads every prop it declares.

### Why it matters

A coding assistant trusts a component's types. A `string` where only three words work, a type borrowed from another component that brings props this one ignores, or a prop nothing reads, each lets it write code that looks right and does nothing.

### Example

What we look for (in Vue, the same type goes in `defineProps<ButtonProps>()`):

```ts
type ButtonProps = {
  label: string
  size?: 'sm' | 'md' | 'lg'
  leadingIcon?: IconName
}
```

What we don't want to see:

```ts
type ButtonProps = Omit<LinkProps, 'href'> & {   // ← props borrowed from another component
  label: any                                     // ← no type
  size?: string                                  // ← any text, though only three sizes work
  legacyMode?: boolean                           // ← never read
}
```

### How to look

#### Where to look

- Each component's props (the props type in React, `defineProps` in Vue) and its events (`defineEmits` in Vue).
- The code and template that read them.

#### What to check

| Check | Signs |
|---|---|
| Exact types | No `string` where fixed words work, such as a `string` used as a lookup key or compared with fixed words, and no `any` or `unknown`. Without TypeScript, `PropTypes.oneOf` or a Vue `validator` listing the words is exact; `PropTypes.string` or `type: String` alone is loose. |
| Written out in the component's own props | No props borrowed whole from another component's type, such as `Omit<…>`, `Pick<…>` or `ComponentProps<…>`, and no web element's whole set of attributes, such as `extends ButtonHTMLAttributes`. Picking a named attribute from a web element, such as `Pick<ButtonHTMLAttributes, 'type'>`, is fine. |
| Every prop read | Each prop is used in the component's code or template, or handed on. |
| Every event declared | In Vue, every event the component sends is listed in `defineEmits`. |

#### Leave alone

- A component handing a prop to its own base under the base's type.
- Props the behaviour library's parts take.
- A type parameter, such as `T` for the value a select holds.

### What to count

This point's answer is a list. See the brief's four kinds of answer.

- **Lead count:** the components with at least one prop that is loosely typed, borrowed or never read, out of all the components.
- **Items:** each such component, naming the props and what is wrong with each: loosely typed, borrowed or never read.

### Results

- **Met.** Every prop of every component is typed exactly, written out in the component's own props, and read.
- **Needs attention.** Some components have props that are loosely typed, borrowed or never read.
- **Not in place.** No component's props are typed exactly.

### Recommendation

Type each prop by the words it takes, write each component's props out in full, and delete the props nothing reads.
