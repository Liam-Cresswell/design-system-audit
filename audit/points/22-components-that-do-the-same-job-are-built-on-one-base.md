---
number: 22
title: "Components that do the same job are built on one base"
area: Components
kind: breakdown
web: false
---

## About the Components area

Every point reads every component in the system profile's list, using brief.md's meaning of a component: each component a file exports, as a `.vue` file, a function that returns markup in a `.tsx` or `.jsx` file, or `defineComponent` in a `.ts` file. Stories, tests, docs and demos are not components.

## 22. Components that do the same job are built on one base

### What we look for

Components that share a job, such as every kind of button or every kind of field, are built on one base that holds what they share: their look, their sizes, their states and how they behave. A base is a component other components are built on, never placed on a screen by itself. Each component adds only what makes it different.

### Why it matters

When six buttons each draw their own box, a fix to the hover look or the focus ring has to be made six times, and one gets missed. A coding assistant building a seventh copies whichever it opened last. Built on one base, the fix is made once and reaches all six, and a new button starts from the base, not from scratch.

### Example

Families that usually share a base, and what the base holds:

| Family | Components built on the base | What the base holds |
|---|---|---|
| Buttons | Button, IconButton, TextButton, DropdownButton | The pressable box: its sizes, variants, states and focus ring |
| Fields | TextField, TextAreaField, SearchField, PasswordField, SelectField | The label, the hint, the error and the box round the input |
| Cards | Card, ButtonCard, WelcomeCard | The frame: its padding, border, radius and shadow |
| Table cells | TextCell, NumberCell, StatusCell | The cell's padding, alignment and borders |
| Menu items | MenuItem, CheckboxMenuItem, LinkMenuItem | The row: its states, its icon and its shortcut |

In Subplane, one button base holds the box for six kinds of button, and one field base holds the label, hint and error for twelve kinds of field.

Point 21 shows a family of buttons. Here is a family of fields, where the base holds the label, the hint and the error, so every field lays them out and wires them to its input the same way.

What we look for: two fields that add only their own input.

```html
<!-- TextField.vue -->
<FieldBase :label="label" :hint="hint" :error="error">
  <input v-model="value" />
</FieldBase>

<!-- SelectField.vue -->
<FieldBase :label="label" :hint="hint" :error="error">
  <SelectTrigger />
</FieldBase>
```

What we don't want to see: two fields that each lay out their own label and error, and no longer match.

```html
<!-- TextField.vue -->
<label class="text-label-sm">{{ label }}</label>
<input v-model="value" />
<p class="text-danger">{{ error }}</p>

<!-- SelectField.vue -->
<span class="text-label-md">{{ label }}</span>   <!-- ← its own label, in another size -->
<SelectTrigger />
<span class="text-warning">{{ error }}</span>    <!-- ← its own error, in another colour -->
```

### How to look

#### Where to look

- Every component in the system profile's list, grouped by the job it does.

#### What to check

| Check | Signs |
|---|---|
| Families | Group the components by what they draw: every component that draws a pressable button, every one that draws an input with a label, every one that draws a framed card. Names often share a word (`…Button`, `…Field`, `…Card`), but confirm by what each draws. |
| A base for each family of two or more | One component the others import and render as their outer element, handing it their size, variant and state. A member the others render as their outer element, such as an IconButton that renders Button, counts as the base here; point 21 judges its level. A table of styles every member applies to its outer element, such as shadcn's `buttonVariants`, also counts as the base, as long as no member adds a box of its own. |
| The base holds what they share | Compare the members' classes. Sizes, states or a focus ring written in two members of one family are shared, and belong in the base. The same classes repeated between different families are point 24's. |
| Each member adds only its difference | An icon button adds its icon, not a box of its own. |

#### Leave alone

- A component with no others that share its job.
- A component that arranges others, such as a button group or a toolbar. It uses the family rather than joining it.
- The behaviour library's own parts, which are not the system's bases.

### What to count

This point's answer is a breakdown, with one row for each family of components. See the brief's four kinds of answer.

- **Lead count:** the families of two or more built on one base, out of all the families of two or more.
- **Items:** each family with no base, listing its members. Then each member that draws its own box beside its family's base, with what it repeats.

### Results

- **Met.** Every family of two or more is built on one base that holds what its members share.
- **Needs attention.** Some families have no base, or some members draw their own beside the base.
- **Not in place.** No family of two or more is built on a base: each member draws its own.
- **Doesn't apply.** No two components share a job.

### Recommendation

For each family, move what its components share into one base, and build each of them on it.
