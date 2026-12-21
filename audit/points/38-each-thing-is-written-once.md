---
number: 38
title: "Each thing is written once"
area: Code quality
kind: list
web: false
---

## About the Code quality area

How the design system's code is written. Code files are `.ts`, `.tsx`, `.js`, `.jsx` and `.vue` files in the design system's folder. For both points, search the folder first, then read every component file in full and every search hit elsewhere. Never read a sample and scale it up.

## 38. Each thing is written once

### What we look for

Every code file says each thing once. There are no two functions (named pieces of code that each do one job) with the same body, no branches (the different paths code can take, such as `if` and `else`) that do the same thing, no element built twice where one could serve, no decision made in two places by two rules, and no value stored that nothing reads.

### Why it matters

A coding assistant copies the code it reads. A lookup written twice, or a decision made two ways, spreads to every component written after it, and a fix lands in one place but not the other.

### Example

What we look for: one lookup for each decision.

```ts
const sizeClasses = { sm: 'h-6 px-2', md: 'h-8 px-3', lg: 'h-10 px-4' }
const classes = cn(sizeClasses[size], variantClasses[variant])
```

What we don't want to see:

```ts
const padding = size === 'sm' ? 'px-2' : size === 'md' ? 'px-3' : 'px-4'
const height = size === 'sm' ? 'h-6' : size === 'lg' ? 'h-10' : 'h-8'   // ← the same choice, made again by another rule
if (open) { close() } else { close() }                                  // ← two branches doing the same
const result = format(value)
return result                                                           // ← stored only to be returned
```

### How to look

#### Where to look

- Every code file in the design system's folder. Repeats count within one file and across files.

#### What to check

| Check | Signs |
|---|---|
| No repeated functions | No two functions, in one file or in two, with the same body. |
| No branches that do the same | No `if` and `else`, `switch` or `? :` whose sides run the same code, and no condition tested twice in one chain. |
| No element built twice | A `v-if` and `v-else`, or a JSX `? :`, whose two sides share their tag, content and classes and differ by one attribute. The same tag or component, with the same classes, built in two places that one variable or loop could join. |
| One rule for each decision | Two `? :` or `if` chains in one file that switch on the same prop, such as `size` or `variant`, so the two can disagree. |
| No stored value unread | No `const` returned on the very next line that nothing else reads, and no value set and never read. |

#### Leave alone

- Files a tool writes, and tests.
- A run of classes copied between components, which point 24 counts.
- A prop nothing reads, which point 26 counts.

### What to count

This point's answer is a list. See the brief's four kinds of answer.

- **Lead count:** the code files with no case of any check, out of the code files read.
- **Items:** each file with cases, by the component or file name, with what repeats ("the size choice made twice") and how many cases, most cases first.

### Results

- **Met.** No code file read has a case of any check.
- **Needs attention.** Some code files have cases, and some don't.
- **Not in place.** Every code file read has at least one case.

### Recommendation

Join each repeated function, element and decision into one, and delete the values nothing reads.
