# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.0.1] - 2026-12-11

Design overhaul. The content, routes, and SEO plumbing from 1.0.0 are unchanged; the visual system and motion are rebuilt.

### Added

- Motion for React (`motion` package): authored hero entrance on the home page, scroll reveals on inner pages, animated filtering on the notes list. All motion respects `prefers-reduced-motion` via `MotionConfig` and CSS.
- Design memory files: `PRODUCT.md`, `DESIGN.md`, and `.ui-craft/` (brief with learned constraints, token table with measured contrast ratios, surface spec).
- Semantic color tokens: surface, card, accent-text, border-strong, success, danger, and info, mapped in `tailwind.config.ts` from CSS variables in `styles/globals.css`.
- IBM Plex Mono for data (dates, tags, stack lists, counts) and an authored SVG icon set in `components/icons.tsx`.
- Accessibility affordances: skip-to-content link, visible focus ring on every interactive element, `aria-current` navigation state, `aria-expanded`/`aria-controls` mobile menu with Escape to close, designed empty state for notes search, success state for the copy-email button.

### Changed

- New palette: warm paper and ink neutrals with a single violet accent (the previous blue accent is retired), green reserved for success intent, red for danger intent, blue for external links.
- Home page recomposed: oversized two-tone headline, portrait panel with mono availability caption, values as ruled rows, one featured panel plus two ruled highlight rows, inverted ink call-to-action band.
- Equal card grids replaced with ruled rows on about, services, notes, and now pages; section eyebrows removed sitewide; buttons share `.btn-primary`/`.btn-ghost` classes with one label per intent.
- Type scale raised (display headings to 4xl-6xl with tight tracking and balanced wrapping); prose measure capped at 68ch; blockquotes use a full hairline border instead of a one-sided accent bar.

### Fixed

- Theme toggle no longer uses emoji (sun/moon glyphs), replaced with SVG icons. Touch targets raised to 44px (menu button, nav links, theme toggle, form controls).
- Removed the global link hover color that set accent text on accent buttons.
- Verified: build and lint pass, detector clean, all text color pairs at or above 4.5:1 in both themes, no horizontal overflow from 320px to 1280px.

## [1.0.0] - 2026-12-11

First tagged release. Version 1.0.0 collects everything the site already contained: the full page set, 11 notes, 4 projects, dark mode, SEO plumbing, and the bilingual resume. It also adds the community files a public repo needs: license, code of conduct, contributing guide, changelog, and GitHub templates.

### Added

- Pages: home, about, projects, services, notes (`/notes` and `/notes/[slug]`), now, resume, contact, and a custom 404 page.
- 11 MDX notes in `content/notes/`, loaded by `lib/notes.ts` with gray-matter frontmatter (title, date, excerpt, tags), sorted newest first, rendered with `next-mdx-remote` and `remark-gfm`.
- 4 projects in `data/projects.ts` with full case-study fields (context, problem, approach, result, lessons, stack, links): Noir App (featured), URL Shortener, API Ujikom, and Kenfa E-commerce.
- Services page listing backend APIs, mobile apps, web apps, AI integration, and deploy and self-hosting, with a five-step engagement process.
- Dark mode and light mode: theme toggle component, CSS variables in `styles/globals.css`, persistence in `localStorage`, `prefers-color-scheme` support, and an inline pre-paint script in the root layout to prevent a flash of the wrong theme.
- Bilingual resume page with `public/resume.pdf` (Bahasa Indonesia) and `public/resume-en.pdf` (English).
- SEO: site-wide metadata in `app/layout.tsx` (Open Graph, Twitter cards, robots directives, Person JSON-LD), per-page self-referencing canonicals via `lib/seo.ts`, `app/sitemap.ts` with trailing-slash URLs, `app/robots.ts`, and a generated Open Graph image (`app/opengraph-image.tsx`).
- Static export build: `output: 'export'` and `trailingSlash: true` in `next.config.mjs`, producing a deployable `out/` folder.
- Contact page with a mailto form and a copy-email button.
- Community files for v1.0.0: `LICENSE` (MIT for code, all rights reserved for content), `CODE_OF_CONDUCT.md` (Contributor Covenant 2.1), `CONTRIBUTING.md`, this changelog, a rewritten bilingual `README.md`, ESLint config (`.eslintrc.json`), and `.github/` templates for issues, discussions, and pull requests.
- Removed stray placeholder files `test` and `test.txt` from the repo root.

### Changed

- Home page title changed from a plain "Home" to the full name plus "Software Developer" for clearer search results.
- `next-mdx-remote` upgraded from 4.4.1 to 6.0.0 to pass the Vercel security gate.
- README rewritten for v1.0.0: corrected domain (`sefy.my.id`), full feature list, project and note tables, setup, deploy, discussions, contributors, and license sections in English and Bahasa Indonesia.

### Fixed

- MDX crash in the "when port 443 stops working" note caused by an unescaped backtick interacting with `remark-gfm`.
- Vercel build failure caused by the `next-mdx-remote` 4.4.1 security gate.
- `npm run lint` now passes: added the missing ESLint config and escaped unescaped apostrophes in the about and contact pages (`react/no-unescaped-entities`).

[Unreleased]: https://github.com/SofyanEkaFebriyanto/vibe-portofolio/compare/v1.0.1...HEAD
[1.0.1]: https://github.com/SofyanEkaFebriyanto/vibe-portofolio/releases/tag/v1.0.1
[1.0.0]: https://github.com/SofyanEkaFebriyanto/vibe-portofolio/releases/tag/v1.0.0
