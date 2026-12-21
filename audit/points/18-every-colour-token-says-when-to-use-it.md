---
number: 18
title: "Every colour token says when to use it"
area: Foundations
kind: list
web: false
---

## About the Foundations area

Design tokens are the named colours, sizes, spacing and other values a design system is built from. Every point also leaves alone what `brief.md` lists, and ends in one of the five results it defines.

## 18. Every colour token says when to use it

### What we look for

Each colour token components use has a one-line description saying when to use it: the job it does, what it acts on, and what it achieves. Each group of colour tokens has one sentence saying what its tokens are for.

### Why it matters

A coding assistant picks a colour by reading about it. "Use to colour supporting text, such as hints and timestamps, so the main content reads first" tells it when to use `text-secondary`. A name alone, or "light grey", leaves it guessing, and it picks by look.

### Which tokens this covers

- The colour tokens components use: text, background, border and icon colours, and any other colour a component places.
- Not base values, such as `--blue-600`, which components never place directly. But if components place base colours directly because no other colour tokens exist, count those.
- Not other kinds of token, such as spacing, type or radius.
- A group is a heading in the source, or a parent object in a token file.

### How a description is written

A description says three things, in this order: the job, what it acts on, and what it achieves. It can end with when not to use the token, and what to use instead.

- It says the job, never the look: no colour named in words ("grey", "white"), no base value (`blue-600`) and no raw value (`#2563eb`).
- It says what is coloured ("supporting text"), never which component uses it ("the Tag").
- It doesn't only repeat the token's name.
- No two descriptions are the same word for word.
- A token named for a meaning keeps that meaning everywhere: success is something complete or healthy; warning, something that needs attention; danger, something failed or an action that can't be undone; info, something new, with no judgement. Judge this from the description's own words, not from how components use the token.

### Example

What we look for, in a stylesheet:

```css
/* Text: the colours for words on a page. */

/* Use to colour the main content of a page, so it reads first. */
--color-text-primary: var(--gray-900);

/* Use to colour supporting text, such as hints and timestamps, so the main content reads first. */
--color-text-secondary: var(--gray-500);

/* Use to fill the main action on a screen, so it stands out from the rest. Not for a second action beside it; use bg-action-quiet. */
--color-bg-action: var(--blue-600);
```

Or in a token file:

```json
"text-secondary": {
  "$value": "{gray.500}",
  "$description": "Use to colour supporting text, such as hints and timestamps, so the main content reads first."
}
```

What we don't want to see: a description of the look, one that repeats the name, one that names a component, and none at all.

```css
/* light grey */
--color-text-secondary: var(--gray-500);

/* text muted */
--color-text-muted: var(--gray-400);

/* Used in the Tag component */
--color-text-tag: var(--gray-700);

--color-text-subtle: var(--gray-300);
```

### How to look

#### Where to look

- The colour groups of the token source named in the system profile. If the profile names several, read each.
- Docs pages and stories in the repository that name a colour token.

#### What to check

| Check | How |
|---|---|
| A description is there | A comment directly above the token (`/* */`, SassDoc `///`, or JSDoc `/** */` in a theme object), a `description` or `$description` field, or a docs page or story in the repository that names the token. Say where it is. |
| It says the job | It names the job, what it acts on and what it achieves, not how the colour looks. All three are needed. |
| It follows the writing rules | No colour words, base values, raw values or component names; it doesn't only repeat the name; no two are the same word for word; meaning words keep their meaning. |
| Each group has its sentence | One sentence above each group of colour tokens, or a group's `$description`, saying what its tokens are for. |

#### Leave alone

- Base values, unless components place them directly because no other colour tokens exist.
- Tokens that aren't colours.

### What to count

This point's answer is a list. See the brief's four kinds of answer.

Lead with the number of colour tokens components use whose description follows the rules, out of all of them. Then give the number of groups with their sentence, out of all the groups.

The items are each colour token with no description, or with one that breaks a rule, saying which rule: it describes the look, names a component, misses a part, repeats the name, or repeats another description. Then each group with no sentence.

### Results

- **Met.** Every colour token components use has a description written to the rules, and every group has its sentence.
- **Needs attention.** Some colour tokens have a description written to the rules, and some have none or one that breaks a rule, or some groups have no sentence.
- **Not in place.** No colour token has a description written to the rules.
- **Couldn't check.** The tokens come from outside the repository, such as an installed package or a sync from a design tool, or the stylesheets can't be read.

### Recommendation

Add a one-line description to each colour token saying its job, what it acts on and what it achieves, starting with the most used.
