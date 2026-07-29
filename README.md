# apple-web - branch `dev`

**This is the latest branch** (2026-05-24 13:57). An optimisation and polish pass
over almost the entire page, plus two new components.

For the project overview, section list and setup, see the README on `main`.

## What this branch changes

- 1 commit ahead, 1 commit behind `main`
- 18 files changed, 732 insertions, 242 deletions
- Commit: "Better optimization"

### New components

| File | Purpose |
| --- | --- |
| `src/components/FadeInOnScroll.tsx` | Reusable intersection-observer wrapper that reveals children as they enter the viewport. 48 lines. |
| `src/components/CTABanner.tsx` | Closing call-to-action band. 26 lines. |

### Substantially reworked

| File | Lines changed |
| --- | --- |
| `src/components/Hero.tsx` | 198 |
| `src/components/StickyScrollSection.tsx` | 132 |
| `src/components/BentoTabs.tsx` | 97 |
| `src/components/FAQAccordion.tsx` | 96 |
| `src/components/Intelligence.tsx` | 94 |
| `src/components/CreatorBanner.tsx` | 63 |
| `src/index.css` | 30 |

`HighlightsGallery`, `TransitionsGrid`, `IPadFeatures`, `SoundEditing`,
`VideoEditing`, `Workflows` and `App.tsx` receive smaller adjustments, mostly to
wrap sections in the new scroll-reveal component.

## Status

**Diverged from `main`, not merged.** This branch is 1 commit ahead and 1 behind,
so neither branch contains the other. The scroll-reveal behaviour and the CTA band
exist only here; `main` still shows the pre-optimisation presentation.

To make this the visible version, merge `dev` into `main` and reconcile against
the one commit `main` has that this branch lacks.

## Run

```bash
npm install
npm run dev
```
