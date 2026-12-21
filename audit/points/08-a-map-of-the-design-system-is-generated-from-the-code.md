---
number: 8
title: "A map of the design system is generated from the code"
area: Documentation
kind: facts
web: false
---

## About the Documentation area

What a coding assistant reads before it builds, and what keeps the design system in shape: the comment that opens each component, the comments in its code, a map of the system, and each area's rules, written down and checked. Each point ends in one of the five results in the brief.

## 8. A map of the design system is generated from the code

### What we look for

A map of the design system, every component with one line on when to use it and the props it takes, is generated from the code whenever the code changes. Nobody edits it by hand, so it always matches the code.

### Why it matters

A coding assistant can't read a whole design system before every task. A map tells it what exists and where, in a few pages, so it uses what is there rather than building something new beside it. Generated from the code, the map can't drift. Written by hand, it is wrong within weeks.

### Example

Subplane rebuilds its map after every push. Every agent gets a short index each turn, every component with one line on when to use it, and can ask for the full map with each component's props, words, states, tokens and icons.

What we look for:

```md
# Design system map
Generated from commit 4f2a9c1. Do not edit.

## Actions
- Button: an action on the page. Sizes sm, md, lg. Variants primary, secondary, tertiary.
- IconButton: an action shown only as an icon. Takes a label, shown in the Tooltip.

## Inputs
- TextField: a single line of text. Takes label, hint and error.
```

What we don't want to see: a list of components written by hand in a README, months behind the code, or no list at all.

### How to look

#### Where to look

- The repository, the package scripts, the CI workflows and the build, for anything that writes a list of the components.
- The instructions for assistants (`AGENTS.md`, `CLAUDE.md`, `.cursor/rules`), for a link to it.

#### What to check

| Check | Signs |
|---|---|
| A map exists | A file listing the components: a generated Markdown file or a components manifest. A Storybook or docs site counts only through a file an assistant can open in the repository, such as Storybook's `index.json`, a docgen `components.json` or shadcn's `registry.json`. A deployed web address alone doesn't count. |
| Generated from the code | A script or build step writes it. |
| Kept current | It is written again on every change, push, build or deploy, not run by hand. Compare its list with the components in the system profile. |
| Says when to use each | Each component has at least one line on when to use it, such as one read from its doc comment (point 6). |
| Holds the props | Each component's props and the words each takes. A component's states, tokens and icons count in the map's favour, but aren't needed for Met. |
| An assistant can reach it | It sits in the repository, or the instructions for assistants point to it. |

### What to count

This point's answer is facts: where the map is, what writes it and when, and what it holds. See the brief's four kinds of answer.

- **Lead count:** the components the map lists with a line on when to use it and its props, out of the components in the system profile.
- **Items:** each component the map leaves out, or lists without its when-to-use line or its props, and each gap in the map itself, such as "written by hand" or "not written again on change".

### Results

- **Met.** A map generated from the code on every change lists every component with when to use it and its props, and an assistant can reach it.
- **Needs attention.** A map exists, but it is written or run by hand, misses some components, or lacks some when-to-use lines or props.
- **Not in place.** There is no map of the design system.

### Recommendation

Generate a map of the design system from the code on every change, with one line per component on when to use it and its props, and point the instructions for assistants to it.
