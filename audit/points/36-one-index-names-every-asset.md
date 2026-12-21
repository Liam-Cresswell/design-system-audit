---
number: 36
title: "One index names every asset"
area: Assets
kind: list
web: false
---

## About the Assets area

Where the design system's icons and pictures live and how they reach a screen. An asset here is an icon, a logo, a picture of a person, a status mark (a small mark whose shape or colour says a state, such as a green dot for online), or any other fixed picture the system holds, such as an illustration or a flag. Fonts are not assets here. Every point reads the whole design system's folder, and the system profile says where the assets folder is, if there is one.

## 36. One index names every asset

### What we look for

One file names every asset other than icons, by the name it is reached by. A line saying what each folder holds counts in the system's favour, but is not needed.

### Why it matters

A coding assistant reaches an asset by its name. With one index, it finds every logo in one list and imports it by name. Without one, it imports by path, and moving one file breaks every import.

### Example

What we look for. This is Subplane's index, which also has a line for each folder.

```ts
// assets/index.ts
// icons/: the icon set.
// logos/: the brand marks of the tools we connect to.
// avatars/: pictures of people.
// status-marks/: marks that say where a thing stands.

// Logos
export { AcmeLogo } from './logos/acme'

// Status marks
export { OnlineMark } from './status-marks/online'
```

A name map inside a kind's own component counts as that kind's index:

```ts
// Logo.vue
const logos = { acme: AcmeLogo, globex: GlobexLogo }
```

What we don't want to see: no index, so every logo is found only by its path.

### How to look

#### Where to look

- The assets folder named in the system profile. If the profile names none, look across the whole design system's folder.
- The components that place each kind of asset, for a name map.

#### What to check

| Check | Signs |
|---|---|
| One index | One file at the top of the assets folder, such as `index.ts`, names the assets, or each kind's component holds a name map. |
| Every asset named | Every asset other than an icon is named, once, whatever formats it comes in. |
| Assets only | The index exports assets and nothing else. Types of asset names (`LogoName`) and each kind's own component count as assets. |

#### Leave alone

- Icons, which are reached through the icon component by their names (point 37).
- Imports by path, which point 37 counts.

### What to count

This point's answer is a list. See the brief's four kinds of answer.

- **Lead count:** the assets other than icons that the index names, out of all the assets other than icons (one per mark, whatever its formats).
- **Items:** each asset the index doesn't name, by its name, with its folder; and anything else the index exports, by name.

### Results

- **Met.** One index, or one name map for each kind, names every asset other than icons, and exports nothing else.
- **Needs attention.** The index misses some assets or exports other things, or there are separate indexes for each folder with no one file above them.
- **Not in place.** There is no index and no name map.
- **Doesn't apply.** The system holds no assets beyond an installed icon set. Say which set.

### Recommendation

Write one index at the top of the assets folder that names every asset other than icons.
