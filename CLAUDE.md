# Portfolio website: Shailesh Adhikari

Static portfolio for a Lead Machine Learning Engineer. Visitors should grasp level, focus and evidence within one screen.

Read before changing anything (`PLAN.md`, `RESUME.md` and `CASE_STUDY_QUESTIONS.md` are git-ignored and exist only on the owner's machine; never commit them):
- `docs/PLAN.md`: scope, page structure, build steps, hosting and launch
- `docs/DESIGN.md`: colour, type, layout, components, motion
- `docs/RESUME.md`: source of truth for every fact on the site

## Commands

- `npm run dev`: local server
- `npm run check`: type and content checks
- `npm run build`: static build into `dist/`
- `npm run resume:pdf`: rebuild the site and regenerate `public/files/Resume_shailesh.pdf` (needs Google Chrome)

## Where things live

- `src/data/profile.ts`: roles, skills, education, certifications, links. Used by both the home page and `/resume`.
- `src/content/work/*.md`: case studies. Schema in `src/content.config.ts`.
- `src/styles/global.css`: design variables and shared styles.

## Content rules

- Never invent metrics, clients, dates, titles or outcomes. If `docs/RESUME.md` or the user has not said it, leave it out and add a question to `docs/CASE_STUDY_QUESTIONS.md`.
- Do not edit `docs/RESUME.md` unless asked. Correct its typos in site copy only.
- No client logos, screenshots or confidential detail without the user's permission.
- Write in plain first person, American spelling. No hype words, no filler.
- After changing `profile.ts` or a case study, run `npm run resume:pdf` so the generated PDF matches. The Resume buttons link to the owner's own PDF on Google Drive (`person.resume` in `profile.ts`); remind them to update it if facts change.

## Design rules

- Soft and subtle. Use the variables in `global.css`; no hard-coded colours in components.
- Small text and links use `--accent-ink`, never `--accent`, which is too light to read at small sizes.
- One typeface (Figtree), light theme only.
- Motion is limited to hover and focus feedback plus the portrait slideshow and the "Email me" plane, and must respect `prefers-reduced-motion`.
- Everything works by keyboard and at 375 px wide.

## Technical rules

- Astro and plain CSS. Ask before adding a UI framework, CSS library or client-side dependency.
- Keep client JavaScript minimal; pages must be readable without it.
- Never commit original photos: they can hold GPS data. Publish only the crops in `src/assets/portraits/`, made by `scripts/crop-portraits.mjs`.
- `reference/` is the old site: git-ignored and never published.

## Workflow

- Before calling a change done: run `npm run check` and `npm run build`, and look at the affected pages at phone and desktop widths.
- Commit, push or deploy only when the user asks.
- When a decision changes scope or design, update `docs/PLAN.md` or `docs/DESIGN.md` in the same change.
