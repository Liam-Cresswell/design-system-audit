---
number: 35
title: "Icons and assets sit in one assets folder"
area: Assets
kind: list
web: false
---

## About the Assets area

Where the design system's icons and pictures live and how they reach a screen. An asset here is an icon, a logo, a picture of a person, a status mark (a small mark whose shape or colour says a state, such as a green dot for online), or any other fixed picture the system holds, such as an illustration or a flag. Fonts are not assets here. Every point reads the whole design system's folder, and the system profile says where the assets folder is, if there is one.

## 35. Icons and assets sit in one assets folder

### What we look for

Every asset sits in one assets folder, each kind in a folder of its own, and each asset sits there once.

### Why it matters

A coding assistant that needs a logo searches for it. With marks scattered beside components, it finds two copies and picks one. One folder per kind means one place to look, and one copy to find.

### Example

What we look for:

```text
assets/
  icons/          the icon set
  logos/          brand marks
  avatars/        pictures of people
  status-marks/   marks that say where a thing stands
  index.ts        names every asset (point 36)
```

What we don't want to see:

```text
components/
  Header/
    logo.svg              ← a logo beside a component
  Avatar/
    default-avatar.png    ← a picture beside a component
public/
  logo-old.svg            ← a second copy of the logo
```

### How to look

#### Where to look

- The whole design system's folder, for image files (`.svg`, `.png`, `.jpg`, `.jpeg`, `.gif`, `.webp`, `.avif`, `.ico`), and for code files that draw a fixed picture as an `<svg>` or hold a `data:` image.

#### What to check

| Check | Signs |
|---|---|
| One assets folder | Every asset sits inside one folder. The folder's name doesn't matter. Kinds in sibling folders with no shared parent, such as `icons/` beside `images/` at the top, count as no one assets folder. |
| A folder for each kind | Icons, logos, pictures of people, status marks and any other kind the system holds each sit in a folder of their own. Other names count. |
| One copy of each | A copy is a file with the same contents as another (compare the two files' hashes), or the same mark under another name. One mark kept in two formats, side by side in its folder, is one asset. |
| Drawn marks are assets | A code file that draws a fixed picture, such as a logo as an `<svg>`, sits in the assets folder. A tick, a chevron or a cross drawn inside a component is an icon, and counts. |

#### Leave alone

- An icon set installed as a library, such as `lucide-react` or `@lucide/vue`, which needs no icons folder.
- A shape that is the component itself, such as a spinner's ring.
- A component that draws from what it is given, such as a chart.
- `dist/` and `node_modules/`, and tests, stories, demos and docs.
- Whether each kind has a place at the top of the design system's folder, which point 2 judges. Here, count files.

### What to count

This point's answer is a list. See the brief's four kinds of answer.

- **Lead count:** the assets that sit in the assets folder, in their kind's folder, once, out of all the assets found.
- **Items:** each asset that sits outside the assets folder, outside its kind's folder, or twice, by its name (such as "the Acme logo"), with what is wrong ("beside the Header component", "a second copy") and where it sits.

### Results

- **Met.** Every asset sits in the assets folder, in its kind's folder, once.
- **Needs attention.** Some assets sit outside the assets folder or their kind's folder, or sit twice.
- **Not in place.** There is no assets folder: every asset sits beside the components that use it.
- **Doesn't apply.** The system holds no image files and no drawn marks, because its icons come from an installed set. Say which set.

### Recommendation

Make one assets folder with a folder for each kind, move every asset into it, and delete the copies.
