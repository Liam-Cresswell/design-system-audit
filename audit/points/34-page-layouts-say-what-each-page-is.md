---
number: 34
title: "Page layouts say what each page is"
area: Accessibility
kind: list
web: false
---

## About the Accessibility area

What the design system does for people who use a keyboard or a screen reader (software that reads the screen aloud). Some regions have laws on accessibility, such as the European Accessibility Act; check whether any apply to you. Every point reads the components the system profile lists, in the design system's folder, and uses the words and the five results in the brief.

## 34. Page layouts say what each page is

### What we look for

Where the design system ships page layouts, the components a product's pages are built on, the code of each layout puts out one main title (`<h1>`) and one main region (`<main>`).

### Which code this covers

- The page layouts or page templates in the design system's folder, and the components they place. A page layout is a component named `…Layout`, `…Page`, `…Template` or `AppShell`, or kept in a `layouts/` or `templates/` folder, that takes the page's content as a slot or `children`.
- Not the product's own pages, which the product builds.
- If the design system ships no page layouts, the result is Doesn't apply.

### Why it matters

A screen reader user starts every page at the top and moves by headings and regions. The one main title tells them which page they are on, and the main region lets them skip the menus and go straight to the content. A layout with no title, or no main region, starts every visit in the menus, and two titles leave them unsure which page they are on. A coding assistant builds a page from its layout, so a layout that carries the title and the main region gets every page right without being told.

### Example

What we look for, in a page layout's code:

```html
<!-- PageLayout.vue -->
<nav>…</nav>
<main>
  <h1>{{ title }}</h1>
  <slot />
</main>
```

What we don't want to see:

```html
<!-- PageLayout.vue -->
<div class="page">
  <div class="text-heading-lg">{{ title }}</div>   <!-- ← a title that is only styled -->
  <slot />
</div>                                             <!-- ← no main region -->
```

### How to look

#### Where to look

- The page layouts in the design system's folder, and the components they place.

#### What to check

| Check | Signs |
|---|---|
| One main title | One `<h1>`, or `role="heading"` with `aria-level="1"`, in each layout, counting any the components it places put out. A layout that takes no title and leaves the `<h1>` to its slot counts against the point. |
| One main region | One `<main>`, or `role="main"`, in each layout. Count across layouts that sit inside each other: a `<main>` in both an app shell and the page layout inside it makes two. |
| Titles are real headings | The page's title is an `<h1>`, not text styled to look like one. |

#### Leave alone

- The content a layout takes from the product, such as its slot.

### What to count

This point's answer is a list. See the brief's four kinds of answer.

- **Lead count:** the page layouts, and how many put out one main title and one main region, such as "2 of 3 page layouts".
- **Items:** each layout with its title or main region missing, doubled, or only styled, by its name, with what is wrong.

### Results

- **Met.** Every page layout puts out one main title and one main region.
- **Needs attention.** Some layouts have no main title or region, or more than one.
- **Not in place.** No page layout puts out a main title or a main region.
- **Doesn't apply.** The design system ships no page layouts.

### Recommendation

Give each page layout one `<h1>` for the page's title and one `<main>` round its content.
