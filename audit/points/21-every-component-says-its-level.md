---
number: 21
title: "Every component says its level"
area: Components
kind: list
web: false
---

## About the Components area

Every point reads every component in the system profile's list, using brief.md's meaning of a component: each component a file exports, as a `.vue` file, a function that returns markup in a `.tsx` or `.jsx` file, or `defineComponent` in a `.ts` file. Stories, tests, docs and demos are not components.

## 21. Every component says its level

### What we look for

Every component is one of three levels, and says which: a base that other components are built on, a component placed on a screen, or a pattern that puts components together. The system may call them something else, such as primitives, components and patterns, or atoms, molecules and organisms.

### Why it matters

A coding assistant must know whether a piece is finished, to place on a screen, or a base to build on. Without that, it places a base straight on a screen, or builds a new component from scratch beside the base meant for it.

### Example

How the three levels work together, in one family of buttons. Every button needs the same pressable box, sizes, variants, states and focus ring, so the base holds them once. Each component adds only what makes it different, and a pattern puts finished components together.

```text
ButtonBase     base        holds the pressable box: sizes, variants, states, the focus ring
  Button       component   adds a label
  IconButton   component   adds an icon, and a tooltip with its name
SearchBar      pattern     puts a TextField and an IconButton together
```

```html
<!-- ButtonBase.vue: a base. Never placed on a screen. -->
<button :class="[sizeClasses[size], variantClasses[variant]]" :disabled="disabled">
  <slot />
</button>

<!-- IconButton.vue: a component. Placed on screens. -->
<ButtonBase :size="size" :variant="variant" :disabled="disabled">
  <Icon :name="icon" />
</ButtonBase>

<!-- SearchBar.vue: a pattern. Puts components together. -->
<TextField label="Search" />
<IconButton icon="search" label="Search" />
```

What we look for: the level stated one way in every component, either as a line in its opening comment or by the folder it sits in.

```ts
/**
 * ButtonBase
 * The pressable box every button is built on.
 * Level: base
 */
```

```text
components/
  base/        ButtonBase.vue, FieldBase.vue
  components/  Button.vue, IconButton.vue, TextField.vue
  patterns/    SearchBar.vue
```

What we don't want to see: three pieces side by side with nothing saying which to place.

```text
components/
  Button.vue
  ButtonBase.vue
  ButtonCore.vue     ← which of the three goes on a screen?
```

### How to look

#### Where to look

- Each component's opening comment.
- The folder names and file names in the design system's folder.
- Storybook titles, if there is a Storybook.

#### What to check

| Check | Signs |
|---|---|
| Each component's level is stated | A line in its opening comment, the folder it sits in, or a naming rule. A naming rule counts only if every level can be read from it: a `…Base` ending alone leaves the other two levels unsaid. |
| One way, everywhere | The level is stated the same way in every component, not a folder for some and a comment for others. |
| The stated level matches what it does | A base is rendered by other components and by no screen. A component renders a base, the behaviour library's parts or the web's own elements, and is placed on screens. A pattern renders two or more of the system's components that a screen could also place alone, not counting icons or other asset components. |
| Bases aren't placed on screens | Patterns and pages use components, not the bases those components are built on. |

#### Leave alone

- Files that hold no component, such as helpers.
- Layouts and page templates, which are left out of the count.

### What to count

This point's answer is a list. See the brief's four kinds of answer.

- **Lead count:** the components that state a level, one way, matching what they do, out of all the components.
- **Items:** each component with no level, a level that doesn't match what it does, or a level stated another way, saying which. Then each base placed on a screen, with where.

### Results

- **Met.** Every component states its level, one way, the level matches what it does, and no base is placed on a screen.
- **Needs attention.** Some components don't state a level, state one that doesn't match what they do, or state it another way, or some bases are placed on screens.
- **Not in place.** No component states its level.

### Recommendation

Choose one way to state a level, such as a line in each component's opening comment, and give every component one.
