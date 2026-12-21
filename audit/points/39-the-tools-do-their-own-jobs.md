---
number: 39
title: "The tools do their own jobs"
area: Code quality
kind: list
web: false
---

## About the Code quality area

How the design system's code is written. Code files are `.ts`, `.tsx`, `.js`, `.jsx` and `.vue` files in the design system's folder. For both points, search the folder first, then read every component file in full and every search hit elsewhere. Never read a sample and scale it up.

## 39. The tools do their own jobs

### What we look for

The code leaves to the types, the framework and the class helper what they already do. Types are the labels that say what each value may be. The class helper is the one function that joins style names, such as `cn` or `clsx`. So there is no check the types already settle, no state copied by hand, and class names are joined with the system's one helper.

### Why it matters

A coding assistant copies the code it reads. A guard the types already make, or state kept in step by hand beside the framework's own way, spreads to every component after it, and hides the real problems among the false ones.

### Example

What we look for: a value worked out from others, and classes joined with the helper.

```ts
const fullName = computed(() => `${first.value} ${last.value}`)
const classes = cn('rounded-md', disabled && 'opacity-disabled')
```

What we don't want to see:

```ts
const fullName = ref('')
watch([first, last], () => { fullName.value = `${first.value} ${last.value}` })   // ← state copied by hand
if (label !== undefined && label) { … }                                            // ← label is a string: the types settle this
const classes = ['rounded-md', disabled ? 'opacity-disabled' : ''].join(' ')      // ← classes joined by hand
```

In React, the same copy is an effect that sets state: `useEffect(() => setFullName(…), [first, last])`.

### How to look

#### Where to look

- Every code file in the design system's folder.
- The class helper named in the system profile, if there is one.
- The TypeScript settings, to see whether strict checking is on.

#### What to check

| Check | Signs |
|---|---|
| No check the types settle | No condition always true or always false by the types, no `?.` or `??` on a value that is always there, and no `as` or `!` giving a value the type it already has. A default set again, such as `props.size ?? 'md'` where `withDefaults` or the props' own default already sets it, counts. Count only where the type is written in the file or its props. |
| No state copied by hand | No effect (`useEffect`), watcher (`watch`) or `watchEffect` that only sets state worked out from props or other state, and no watcher that copies a prop into local state, a job Vue's `defineModel` (Vue 3.4 and later) does. Work it out instead: `computed` in Vue, while rendering in React. |
| Classes joined with the one helper | No class list joined with `.join(' ')`, `+` or a template string. Vue's own `:class` array and object forms are the framework's helper and count as joined; a template string inside `:class` doesn't. |

#### Leave alone

- An effect or a watcher that talks to something outside the component, such as a timer, the page or the network.
- A value a library hands over, whose type the library sets.
- Files a tool writes, and tests.

When strict type checking (`strict` or `strictNullChecks`) is off, leave out the first check and say so. When the system has no class helper, leave out the last check and say so.

### What to count

This point's answer is a list. See the brief's four kinds of answer.

- **Lead count:** the code files with no case of any check, out of the code files read.
- **Items:** each file with cases, by the component or file name, with what it does ("copies a value by hand instead of working it out") and how many cases, most cases first.

### Results

- **Met.** No code file read has a case of any check.
- **Needs attention.** Some code files have cases, and some don't.
- **Not in place.** Every code file read has at least one case.

### Recommendation

Remove the checks the types already settle, work out copied state instead of keeping it in step, and join every class list with the one helper.
