# Design

Direction: **misty lavender**. Soft and subtle, calm and modern. The accent picks up the lilac shirt in the portrait. Quiet does not mean faint: text stays easy to read.

## Colour

Defined as CSS variables in `src/styles/global.css`.

| Variable | Value | Use |
|---|---|---|
| `--bg` | `#F6F6F9` | Page background |
| `--surface` | `#ECECF3` | Tinted bands and quiet panels |
| `--line` | `#DAD9E6` | Dividers |
| `--ink` | `#2E3142` | Headings and body text |
| `--ink-soft` | `#5A5E73` | Dates, places, secondary text |
| `--accent` | `#7A74A8` | Shapes and graph nodes only |
| `--accent-ink` | `#5F588F` | Links, buttons, focus ring |

Text must reach at least 4.5:1 contrast. `--accent` does not, so it is never used for small text. Light theme only for now; a dark theme would override these variables.

## Type

Figtree, self-hosted, one family. Weights: 400 for text, 500 for labels, 600 for headings. Sentence case throughout.

| Step | Size | Use |
|---|---|---|
| Display | 2.25 to 3.5rem, fluid | Opening statement |
| Title | 1.6 to 2.1rem, fluid | Section headings |
| Subtitle | 1.25rem | Project and role names |
| Body | 1.0625rem, line height 1.65 | Text, at most 65 characters per line |
| Small | 0.9375rem | Dates, tools |

## Layout

- Content width up to 1080 px, left-aligned, with fluid side margins.
- Sections are separated by space, with a thin line only between items in a list.
- Projects and roles are rows, not cards. No drop shadows.
- Corners: 6 px on buttons, 20 px on the portrait.
- From 800 px wide, sections place the heading left and content right. Below that, a single column.

## Signature element: the tool map

The old site's stock node-network picture, redrawn from real data: four projects on the left, the tools they used on the right, lines between them. Generated from the case study `tools` lists, so it cannot drift from the content.

- **Home intro**: a faint, decorative fragment, hidden from screen readers. It fades in behind the portrait and never crosses the text.
- **Toolkit**: readable version. Hovering or focusing a project highlights its tools.
- **Below 800 px**: hidden; the grouped skills list carries the same information.

## Links

The resume PDF and certificates open in a new tab through `NewTabLink.astro`, which also tells screen readers. All other links open in the same tab.

## Motion

Hover and focus feedback, 200 ms, the portrait slideshow, and the paper plane beside "Email me" (two small nudges on load, then it flies off and returns on hover or focus). No scroll animations. Turned off when the visitor prefers reduced motion.

## Photos

Five portraits in the intro, shown as a slideshow (`Portraits.astro`): a soft 1.2 s crossfade every 5 s.

- Starts with the temple photo. Dots pick a photo; a button pauses and plays. Hovering also pauses.
- With reduced motion it starts paused and changes instantly. Without JavaScript the first photo shows.
- All crops are 4:5 with the face in the upper half and passers-by out of frame. No retouching.
- Originals stay on the owner's machine; the published crops carry no metadata.

## Pages

- **Home**: intro, selected work, experience, toolkit, teaching, education and certifications, contact.
- **Case study**: title and one-line summary; role, organisation, period and tools; context, approach, result; next project.
- **Resume**: compact, print-first, A4.
- **404**: one sentence and a link home.
