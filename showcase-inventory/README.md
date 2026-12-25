# Showcase inventory

This folder is a review ledger for the Android screen captures collected for the website. The labels
describe the visible state, not a concept render.

## Decision key

- **Landing**: selected for the short public showcase.
- **Docs**: useful evidence for product or troubleshooting documentation.
- **Hold**: a transient loading or incomplete state; keep it available for later review.

## Reviewed captures

| File | Visible state | Decision |
| --- | --- | --- |
| `01-library-dark.png` | Library with saved papers, dark theme | Landing |
| `02-search-dark.png` | Launch splash screen, dark theme; not a Search capture | Hold |
| `03-updates-dark.png` | Empty Updates destination, dark theme | Docs |
| `04-history-dark.png` | History destination, dark theme | Docs |
| `05-more-dark.png` | More destination, dark theme | Docs |
| `06-appearance-dark.png` | Appearance settings, dark theme | Docs |
| `07-sources-dark.png` | Sources with unavailable provider states | Landing |
| `08-backup-dark.png` | Backup destination, dark theme | Docs |
| `09-import-pdf-dark.png` | Import PDF destination, dark theme | Docs |
| `10-collections-dark.png` | Collections destination, dark theme | Docs |
| `11-about-dark.png` | About destination, dark theme | Docs |
| `12-detail-arxiv-attention-dark.png` | arXiv detail for *Attention Is All You Need* | Landing |
| `13-reader-attention-mobile-dark.png` | Reader while the mobile paper is loading | Hold |
| `14-reader-attention-html-mobile-dark-top.png` | Mobile reader at the start of the cached paper | Landing |
| `15-library-light.png` | Library with saved papers, light theme | Landing |
| `16-library-empty-dark-error-state.png` | Empty Library with recovery action, dark theme | Docs |
| `17-library-dark-restored.png` | Library after returning to the seeded state, dark theme | Hold |
| `17-library-light.png` | Library loading state, light theme | Hold |
| `../public/showcase/emulator-library.png` | Local API 36 emulator Library with six saved papers and status counts | Docs |
| `../public/showcase/emulator-search-attention.png` | Local emulator Search results for Attention | Docs |
| `../public/showcase/emulator-more.png` | Local emulator More hub with grouped settings | Docs |
| `../public/showcase/release-2026-09-07-stats.png` | Local emulator Stats hub with reading time and grouped metrics | Docs |
| `../public/showcase/emulator-download-queue.png` | Local emulator queue with completed PDF task rows | Docs |
| `../public/showcase/emulator-download-active.png` | Local emulator Paper Detail with a live download percentage | Docs |
| `../public/showcase/emulator-reader-attention.png` | Local emulator cached Attention reader | Docs |
| `../public/showcase/emulator-reader-cgp.png` | Local emulator cached CGP-Tuning reader with normalization warning | Docs |

The landing page uses only the selected files copied into `public/showcase/`. The original inventory
files stay here so a later review can compare decisions without replacing a capture with a mockup.

The emulator captures above are deliberately single-state evidence, not Light/Dark pairs. The
corresponding host-side audit records provider calls, cache structure, asset counts, and failure
behavior in the Android repository's `docs/TESTING.md`.

## Recaptured landing set

The `recaptured-2026-08-23/` directory contains the ten landing captures recaptured from the connected
`emulator-5554` device on 2026-08-23: Library, Search, Paper detail, Mobile reader, and Sources in
both Light and Dark mode. Each pair uses the same seeded paper data and visible destination state.

The prior public copies were moved to `archive-before-recapture-2026-08-23/` before the recaptured files
were copied into `public/showcase/`. This keeps the earlier evidence available while making the public
landing set match its labels.

During the follow-up visual review, the Search Light file was found to contain a Dark capture. The
incorrect public copy is preserved in `archive-before-search-light-fix-2026-08-23/`; the corrected
Search Light capture now replaces both the public copy and the dated recapture in the table below.

## December 2026 recapture

On 2026-12-25 the Library, Search, Paper detail, and Sources pairs, plus More and Download queue in Light,
were recaptured on an API 37 emulator from host commit `b11b5a9` with the Warm paper preset. The files are
in `public/showcase/`. The Library, Search, and Paper detail files they replace are unchanged in
`recaptured-2026-08-23/`.

- The arXiv source was a test build, so Sources lists arXiv as both installed and available.
- The recaptured mobile reader pair is on hold. That build collapses each author affiliation into a
  "Details" control, and the toolbar covers the first line at the top of a paper. The August pair stays until
  the app is fixed and the reader is captured again.
- `sources-error-*.png` now appears only in the docs, as evidence of failure states.

## Theme-paired landing captures

The landing page now keeps Light and Dark evidence paired for every selected destination. These are
the approved public copies under `public/showcase/`; their alt text and captions change with the selected
site theme as well.

| Destination | Light capture | Dark capture |
| --- | --- | --- |
| Library | `library-light.png` | `library-dark.png` |
| Search | `search-light.png` | `search-dark.png` |
| Paper detail | `arxiv-detail-light.png` | `arxiv-detail-dark.png` |
| Mobile reader | `attention-mobile-light.png` | `attention-mobile-dark.png` |
| Sources | `sources-light.png` | `sources-dark.png` |
