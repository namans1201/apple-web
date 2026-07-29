# apple-web

A single-page Apple-style product marketing site, built as a front-end study in
scroll-driven layout and sectioned storytelling. The page is composed of 14
independent section components stacked inside one scroll container, on a black
canvas with Tailwind utility styling.

There is no backend, no routing and no data fetching. Everything is static
presentation.

## Stack

- React 19 with TypeScript
- Vite
- Tailwind CSS utility classes
- 6 runtime dependencies

## Structure

`src/App.tsx` mounts the sections in fixed order. Each file under
`src/components/` owns one band of the page:

```
src/
  App.tsx                       section order and page shell
  components/
    GlobalNav.tsx               top-level Apple-style nav
    LocalNav.tsx                sticky product sub-nav
    Hero.tsx                    opening hero
    CreatorBanner.tsx           creator callout band
    HighlightsGallery.tsx       horizontal highlight reel
    VideoEditing.tsx            video feature band
    VisualSearchTabs.tsx        tabbed visual search feature
    Intelligence.tsx            intelligence feature band
    TransitionsGrid.tsx         transitions grid
    SoundEditing.tsx            audio feature band
    Workflows.tsx               workflow feature band
    IPadFeatures.tsx            device feature grid
    FAQAccordion.tsx            expandable FAQ
    Footer.tsx                  site footer
    StickyScrollSection.tsx     shared sticky-scroll wrapper
```

## Run

```bash
npm install
npm run dev
```

The dev server prints its URL on start.

```bash
npm run build     # production build
```

## Branches

| Branch | Head | Last commit | Relative to `main` | What it contains |
| --- | --- | --- | --- | --- |
| `main` (default) | `7edad01b` | 2026-05-24 13:33 | baseline | The 14-section page as originally built. |
| `dev` | `7ba1eaad` | 2026-05-24 13:57 | 1 ahead, 1 behind | Latest. An optimisation and polish pass over almost the whole page: 18 files changed, 732 insertions, 242 deletions. Adds two new components, `CTABanner.tsx` (closing call-to-action band) and `FadeInOnScroll.tsx` (reusable intersection-observer reveal wrapper). Substantially reworks `Hero.tsx` (198 lines changed) and `StickyScrollSection.tsx` (132 lines), and touches `BentoTabs`, `FAQAccordion`, `Intelligence`, `CreatorBanner` and `index.css`. Commit: "Better optimization". |

**Latest branch: `dev`**, 2026-05-24 13:57, roughly 24 minutes ahead of `main`.

`dev` and `main` have diverged rather than one simply following the other:
`dev` is 1 commit ahead and 1 behind. The scroll-reveal work and the CTA band
exist only on `dev`, so `main` is the older presentation. Merge `dev` into
`main` if you want the default branch to show the optimised version.
