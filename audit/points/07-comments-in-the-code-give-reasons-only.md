---
number: 7
title: "Comments in the code give reasons only"
area: Documentation
kind: list
web: false
---

## About the Documentation area

What a coding assistant reads before it builds, and what keeps the design system in shape: the comment that opens each component, the comments in its code, a map of the system, and each area's rules, written down and checked. Each point ends in one of the five results in the brief.

## 7. Comments in the code give reasons only

### What we look for

A comment inside a component's code explains why a line is written the way it is, such as a browser quirk or a library's workaround, and nothing else.

### Why it matters

A coding assistant reads every comment as true. A comment that repeats the code goes stale the day the code changes, and one that describes another file goes stale when that file does. A comment that gives the reason for a line that looks wrong stops the next change from undoing it.

### Example

What we look for:

```ts
// Safari fires blur before click on a menu item, so close on pointerdown instead.
onPointerDown(close)
```

What we don't want to see:

```ts
// Set loading to true                       ← repeats the code
loading.value = true
// ---------- Handlers ----------            ← a banner
// const old = format(date)                  ← code switched off
// See Table.vue for how rows are drawn      ← describes another file
```

### How to look

#### Where to look

- Every comment inside the code of the components in the system profile's list: `//`, `/* */` and `{/* */}`, and `<!-- -->` in a Vue template.

#### What to check

| Check | Signs |
|---|---|
| It gives a reason | It says why: a cause, a named browser or library, or a link to an issue. A comment that says in words what the next line does repeats it. A TODO gives no reason unless it says why the code is as it is. |
| No switched-off code | No code kept in a comment. |
| No banners | No lines of dashes, or titles naming a part of the file. |
| Names no other file | No comment describing another file. |

#### Leave alone

- The comment that opens the component (point 6).
- A comment on a prop or on what the file exports.
- A note a tool reads, such as `eslint-disable` or `@ts-expect-error`.
- A licence header, and a link to an issue or a spec.

### What to count

This point's answer is a list. See the brief's four kinds of answer.

- **Lead count:** the comments inside the components' code that give a reason, out of all of them.
- **Items:** each component with comments that repeat the code, keep switched-off code, mark sections or describe other files, named as a person sees it, with how many of each.

### Results

- **Met.** Every comment inside the code gives a reason the code can't. Code with no comments inside it is Met.
- **Needs attention.** Some comments give a reason, and some repeat the code, keep switched-off code, mark sections or describe other files.
- **Not in place.** None of the comments inside the code gives a reason.

### Recommendation

Delete the comments that repeat the code, the switched-off code and the banners, and keep the ones that give a reason.
