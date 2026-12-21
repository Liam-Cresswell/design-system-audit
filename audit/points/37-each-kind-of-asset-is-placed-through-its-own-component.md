---
number: 37
title: "Each kind of asset is placed through its own component"
area: Assets
kind: list
web: false
---

## About the Assets area

Where the design system's icons and pictures live and how they reach a screen. An asset here is an icon, a logo, a picture of a person, a status mark (a small mark whose shape or colour says a state, such as a green dot for online), or any other fixed picture the system holds, such as an illustration or a flag. Fonts are not assets here. Every point reads the whole design system's folder, and the system profile says where the assets folder is, if there is one.

## 37. Each kind of asset is placed through its own component

### What we look for

Every icon goes through one icon component, every logo through one logo component, every picture of a person through one avatar component, and every status mark through one status mark component, under the system's own names. Nothing outside the assets folder places an asset raw, as an `<img>`, an `<svg>` or a stylesheet's `url()`, or reaches one by its path.

### Why it matters

One component for each kind means every icon is sized, coloured and named for a screen reader the same way, and a fix to how icons draw reaches every screen. Placed raw, each icon is sized and coloured by hand, and a coding assistant copies whichever one it saw.

### Example

What we look for:

```html
<Icon name="trash" size="md" />
<Logo name="acme" />
<Avatar :src="user.photo" :name="user.name" />
```

Components made one per icon or logo also count, when all of them are built on one shared base that sets the size, the colour and the name, as MUI's `createSvgIcon` does.

What we don't want to see:

```html
<img src="../assets/logos/acme.svg" />          <!-- ← a logo placed raw, by its path -->
<TrashIcon class="h-4 w-4 text-gray-500" />     <!-- ← an icon set's own component, used bare and styled by hand -->
<svg viewBox="0 0 24 24">…</svg>                <!-- ← a drawing written into a component -->
```

### How to look

#### Where to look

- Every file outside the assets folder named in the system profile, for icons, logos, pictures of people and status marks shown on a screen.

#### What to check

| Check | Signs |
|---|---|
| One component for each kind | One icon, one logo, one avatar and one status mark component, under the system's own names, or one shared base all of a kind's components are built on. A kind the system doesn't have needs no component. |
| Nothing placed raw | No `<img>`, `<svg>`, `data:` image or stylesheet `url()` to an asset file outside the assets folder and those components. |
| Icons through the icon component | No icon set's own components imported straight into other components and used bare. |
| Reached by name | No import by path into the assets folder. Logos, avatars and status marks come through the index or the kind's component. |

#### Leave alone

- An `<img>` showing a picture the caller passes in that isn't of a person, such as a card's cover image.
- A chart, and a shape that is the component itself, such as a spinner's ring.
- Tests, stories, demos and docs.
- How an asset is sized or coloured (point 23), and whether it has a name for screen readers (point 31). Count here only that the kind's component was bypassed.

### What to count

This point's answer is a list. See the brief's four kinds of answer.

- **Lead count:** the places an asset is shown that go through its kind's component, out of all the places an asset is shown.
- **Items:** each component or file that places an asset raw or reaches one by its path, by its name, with what it does ("places the Acme logo as a raw image") and how many times.

### Results

- **Met.** Every kind of asset the system has is placed through its one component and reached by its name.
- **Needs attention.** Some files place assets raw or reach them by their paths, or a kind the system has has no component, so that kind is always placed raw.
- **Not in place.** No kind of asset has its own component: every asset is placed raw.
- **Doesn't apply.** The system shows no assets.

### Recommendation

Make one component for each kind of asset, and replace every raw placement and every import by path with it.
