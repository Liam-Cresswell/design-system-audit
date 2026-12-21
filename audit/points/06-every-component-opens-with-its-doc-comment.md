---
number: 6
title: "Every component opens with its doc comment"
area: Documentation
kind: list
web: false
---

## About the Documentation area

What a coding assistant reads before it builds, and what keeps the design system in shape: the comment that opens each component, the comments in its code, a map of the system, and each area's rules, written down and checked. Each point ends in one of the five results in the brief.

## 6. Every component opens with its doc comment

### What we look for

Every component's file opens with a comment that says, at the least, what the component is, when to use it, and when not to use it, naming what to use instead.

### Why it matters

A coding assistant reads the top of a component's file before it uses it. A comment there that says when to use the component, and when to use another instead, is how it picks the right one. A doc kept somewhere else, such as a docs site, drifts from the code and isn't in front of the assistant when it chooses. A comment that only repeats the props goes stale when they change.

### Example

What we look for: Subplane's shape, which adds the component's name and its level (point 21).

```ts
/**
 * Stamp
 * A short label that marks an item with one fact about it.
 *
 * Level: component
 *
 * When to use:
 * - Marking an item with its status, such as draft or archived
 *
 * When not to use:
 * - Starting an action with a click. Use Button.
 */
```

In a Vue file, the same comment is the first thing in `<script setup>` or `<script>`. In a React file, it can also sit directly above the exported component, after the imports.

What we don't want to see: a comment that repeats the name and the props, and says nothing about when to use the component.

```ts
/**
 * Stamp component.
 * @param tone - the tone
 * @param label - the label
 */
```

### How a doc comment is written

- Each part can be prose or bullets, under any heading. A part counts if it is said.
- Each "when to use" bullet names a job the component does, not a place it appears: "Marking an item with its status", never "Used on the dashboard".
- Each "when not to use" bullet names the case, then the component, or the plain HTML element, to use instead.
- Each bullet is 120 characters at most.
- Every component the comment names is one the system has.
- The comment writes no value, such as a colour or a size, and doesn't list the props.

### How to look

#### Where to look

- Every component in the system profile's list: the top of its file, and the lines directly above the exported component.

#### What to check

| Check | Signs |
|---|---|
| A comment opens the component | `/**` at the top of a `.tsx` or `.jsx` file, or directly above the exported component. In Vue, the first thing in `<script setup>` or `<script>`. |
| It says what the component is | A sentence saying what it is. |
| When to use | At least one part naming a job the component does. |
| When not to use | At least one part naming a case, and the component or plain HTML element to use instead. |
| It follows the writing rules | No places, values or props, and every component it names exists. |

#### Leave alone

- Files that hold no component, such as helpers and index files.
- A file that exports several parts of one component, such as `Select` and `SelectItem`. It needs one comment, not one per part.
- The level line, which point 21 reads.

### What to count

This point's answer is a list. See the brief's four kinds of answer.

- **Lead count:** the components whose comment says what the component is, when to use it and when not to, and follows the writing rules, out of all the components in the system profile.
- **Items:** each component with no comment, or whose comment misses a part or breaks a writing rule, named as a person sees it, with what is missing or wrong.

### Results

- **Met.** Every component opens with a comment that says what it is, when to use it and when not to, and no comment breaks the writing rules.
- **Needs attention.** Some components have such a comment, and some have none, miss a part, or break the writing rules.
- **Not in place.** No component's comment says when to use it and when not to.

### Recommendation

Open every component's file with a comment saying what it is, when to use it and when not to, starting with the components most often confused, such as the buttons and the fields.
