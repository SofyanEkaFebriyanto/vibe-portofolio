# Sofyan Eka Febriyanto · Personal Site

**Building with code. Thinking with data.**
_Membangun dengan kode. Berpikir dengan data._

[![Live site](https://img.shields.io/badge/Live-sefy.my.id-2ea44f)](https://sefy.my.id/)
[![Version](https://img.shields.io/badge/version-1.0.0-blue)](CHANGELOG.md)
[![License: MIT (code)](https://img.shields.io/badge/License-MIT%20(code)-yellowgreen)](LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-14.2.5-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.4-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8)](https://tailwindcss.com/)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen)](CONTRIBUTING.md)

**EN:** Personal website of Sofyan Eka Febriyanto, a software developer with a Laravel and Flutter background who is now going deep on Go. The site holds projects, MDX notes, a now page, services, and a bilingual resume. It is a static Next.js site that runs on a homelab box and is also deployed on Vercel.

**ID:** Website pribadi Sofyan Eka Febriyanto, software developer dengan latar belakang Laravel dan Flutter yang sekarang mendalami Go. Situs ini berisi proyek, catatan MDX, halaman now, layanan, dan resume dua bahasa. Dibangun sebagai situs Next.js statis yang berjalan di homelab dan juga di-deploy ke Vercel.

[Live site](https://sefy.my.id/) · [Projects](https://sefy.my.id/projects/) · [Notes](https://sefy.my.id/notes/) · [Services](https://sefy.my.id/services/) · [Resume](https://sefy.my.id/resume/) · [Contact](https://sefy.my.id/contact/)

## Table of Contents / Daftar Isi

- [About / Tentang](#about--tentang)
- [Features / Fitur](#features--fitur)
- [Pages / Halaman](#pages--halaman)
- [Projects / Proyek](#projects--proyek)
- [Notes / Catatan](#notes--catatan)
- [Tech Stack / Teknologi](#tech-stack--teknologi)
- [Project Structure / Struktur Proyek](#project-structure--struktur-proyek)
- [Getting Started / Mulai Cepat](#getting-started--mulai-cepat)
- [Scripts / Perintah](#scripts--perintah)
- [Add a New Note / Tambah Catatan](#add-a-new-note--tambah-catatan)
- [Customize Content / Kustomisasi Konten](#customize-content--kustomisasi-konten)
- [Deploy](#deploy)
- [Contributing / Berkontribusi](#contributing--berkontribusi)
- [Discussions / Diskusi](#discussions--diskusi)
- [Contributors / Kontributor](#contributors--kontributor)
- [Contact / Kontak](#contact--kontak)
- [License / Lisensi](#license--lisensi)
- [Acknowledgements / Ucapan Terima Kasih](#acknowledgements--ucapan-terima-kasih)

## About / Tentang

I am a software developer. I started with Laravel and Flutter, and now I spend most of my time on Go backends, self-hosted systems, and AI tooling that runs on my own machines. I like owning one system end to end: the API, the app, and the server it runs on.

This repository is the source code for [sefy.my.id](https://sefy.my.id/). It contains the site itself, the notes I publish there, and the data behind the projects page. Version 1.0.0 is the first tagged release. It collects everything the site already does in one place. Version 1.0.1 is a design overhaul: new violet token system, ruled-row layouts, SVG icon set, and Motion animation, with all routes and content unchanged.

_Versi Indonesia: Saya software developer. Awalnya Laravel dan Flutter, sekarang saya banyak menghabiskan waktu di backend Go, sistem self-hosted, dan tooling AI yang berjalan di mesin saya sendiri. Saya suka menangani satu sistem dari ujung ke ujung: API, aplikasi, dan server tempat ia berjalan. Repo ini adalah source code untuk sefy.my.id, termasuk catatan dan data di balik halaman proyek. Versi 1.0.0 adalah rilis bertag pertama yang merangkum semua fitur situs saat ini._

Current focus lives in [content/now.ts](content/now.ts) and on the live [/now page](https://sefy.my.id/now/): growing Noir, my voice AI assistant, going deep on Go, and keeping the homelab box healthy.

## Features / Fitur

- 8 pages: home, about, projects, services, notes, now, resume, and contact, plus a custom 404 page.
- 11 MDX notes in `content/notes/`, sorted newest first, with tags and excerpts. Each filename becomes the URL slug.
- 4 projects in `data/projects.ts`. Every project carries context, problem, approach, result, lessons, stack, and links.
- Dark mode and light mode with a theme toggle. The choice persists in `localStorage`, respects `prefers-color-scheme`, and applies before first paint so there is no flash of the wrong theme.
- Bilingual resume page: `public/resume.pdf` (Bahasa Indonesia) and `public/resume-en.pdf` (English).
- SEO basics done properly: per-page canonical URLs with trailing slashes, `sitemap.ts`, `robots.ts`, Open Graph and Twitter metadata with a generated OG image, and a Person JSON-LD schema in the root layout.
- Static export (`output: 'export'` in `next.config.mjs`), so the build is a plain `out/` folder you can host anywhere.
- Contact form that opens the reader's mail client, plus a copy-email button.
- Typography: Bricolage Grotesque for headings, Spectral for body text, IBM Plex Mono for data (dates, tags, stack lists). Colors come from Tailwind theme tokens backed by CSS variables in `styles/globals.css`. Animation: Motion for React, reduced-motion aware.

_Versi Indonesia: 8 halaman (home, about, projects, services, notes, now, resume, contact) plus 404 kustom. 11 catatan MDX terurut dari terbaru, 4 proyek dengan studi kasus lengkap, dark mode tersimpan di localStorage, resume dua bahasa (ID dan EN), SEO lengkap (canonical, sitemap, robots, OG image, JSON-LD), build statis ke folder `out/`, dan form kontak via mail client._

## Pages / Halaman

| Route | Page | Source |
| --- | --- | --- |
| `/` | Home: hero, values, highlights, call to action | `app/page.tsx` |
| `/about/` | About, journey, toolbelt, values | `app/about/page.tsx` |
| `/projects/` | Project list with case-study detail | `app/projects/page.tsx`, `data/projects.ts` |
| `/services/` | Services and how working together goes | `app/services/page.tsx` |
| `/notes/` | Note list, newest first | `app/notes/page.tsx`, `lib/notes.ts` |
| `/notes/[slug]/` | Single note, rendered from MDX | `app/notes/[slug]/page.tsx` |
| `/now/` | Current focus, learning, building | `app/now/page.tsx`, `content/now.ts` |
| `/resume/` | Resume in Bahasa Indonesia and English | `app/resume/page.tsx`, `public/resume*.pdf` |
| `/contact/` | Contact form, email, social links | `app/contact/page.tsx` |

## Projects / Proyek

These are the projects listed on the site, from `data/projects.ts`. Noir App is the featured project on the home page.

| Project | Summary | Stack | Links |
| --- | --- | --- | --- |
| **Noir App** (featured) | Personal AI assistant. Full voice to voice, with an agent that uses tools and a memory that learns. Live 24/7 on my homelab. | Go, Flutter, WebSocket, SQLite, systemd | [GitHub](https://github.com/SofyanEkaFebriyanto/noir-app) · [Live demo](https://noir.sefy.my.id) |
| **URL Shortener** | Full-featured link shortener with a realtime analytics dashboard. | Go, Gin, React, Vite, SQLite, Recharts | [GitHub](https://github.com/SofyanEkaFebriyanto/url-shortener) |
| **API Ujikom** | Laravel REST API for vocational competency exams, validated against 136 test cases. | Laravel, PHP, MySQL | [GitHub](https://github.com/SofyanEkaFebriyanto/api-ujikom) |
| **Kenfa E-commerce** | E-commerce platform built and maintained end to end, live in production. | Laravel, Livewire, MySQL | [Live](https://test.kenfa.id) |

## Notes / Catatan

Notes are short essays on systems, self-hosting, testing, and things I break and fix. Newest first:

| Date | Title | Tags |
| --- | --- | --- |
| 2026-10-07 | [Specialists on call](https://sefy.my.id/notes/specialists-on-call/) | ai, agents, tooling |
| 2026-10-07 | [When losses look like profits](https://sefy.my.id/notes/when-losses-look-like-profits/) | python, finance, data |
| 2026-10-05 | [Stop writing like AI](https://sefy.my.id/notes/stop-writing-like-ai/) | ai, writing, tooling |
| 2026-10-05 | [When port 443 stops working](https://sefy.my.id/notes/when-port-443-stops-working/) | homelab, ssh, debugging |
| 2026-10-04 | [From Laravel to Go: what changed in my head](https://sefy.my.id/notes/from-laravel-to-go/) | go, laravel, learning |
| 2026-10-04 | [One brain, many bodies](https://sefy.my.id/notes/one-brain-many-bodies/) | ai, architecture, noir |
| 2026-10-04 | [Why I self-host everything on a small box](https://sefy.my.id/notes/self-host-everything/) | homelab, self-hosting, infrastructure |
| 2026-10-04 | [136 test cases before a single feature](https://sefy.my.id/notes/test-cases-first/) | testing, laravel, process |
| 2026-01-08 | [Why I document my learning](https://sefy.my.id/notes/why-i-document-my-learning/) | learning, systems, writing |
| 2026-01-05 | [Systems over motivation](https://sefy.my.id/notes/systems-over-motivation/) | systems, process, habits |
| 2025-12-28 | [Building with code, thinking with data](https://sefy.my.id/notes/building-with-code-thinking-with-data/) | data, engineering, decision-making |

## Tech Stack / Teknologi

Versions below match `package.json` at v1.0.1.

| Layer | Choice | Version |
| --- | --- | --- |
| Framework | Next.js (App Router, static export) | 14.2.5 |
| UI | React / React DOM | 18.2.0 |
| Language | TypeScript | 5.4.5 |
| Styling | Tailwind CSS, PostCSS, Autoprefixer | 3.4.4 |
| Typography plugin | `@tailwindcss/typography` | 0.5.13 |
| Content | MDX via `next-mdx-remote` | 6.0.0 |
| Markdown | `remark-gfm` (tables, strikethrough, autolinks) | 4.0.0 |
| Frontmatter | `gray-matter` | 4.0.3 |
| Lint | ESLint with `eslint-config-next` | 8.57.0 / 14.2.5 |
| Fonts | Bricolage Grotesque, Spectral, IBM Plex Mono (via `next/font/google`) | loaded at build time |
| Animation | Motion for React (`motion/react`) | see `package.json` |

## Project Structure / Struktur Proyek

```text
vibe-portofolio/
├── app/                  # Routes (App Router)
│   ├── page.tsx          # Home
│   ├── about/            # /about
│   ├── projects/         # /projects
│   ├── services/         # /services
│   ├── notes/            # /notes and /notes/[slug]
│   ├── now/              # /now
│   ├── resume/           # /resume
│   ├── contact/          # /contact
│   ├── layout.tsx        # Root layout, metadata, fonts, theme script
│   ├── sitemap.ts        # sitemap.xml generation
│   ├── robots.ts         # robots.txt generation
│   ├── opengraph-image.tsx
│   └── not-found.tsx
├── components/           # SiteHeader, SiteFooter, ThemeToggle,
│                         # ProjectCard, NotesList, CopyEmailButton
├── content/
│   ├── notes/            # MDX notes (11 files)
│   └── now.ts            # Now page content
├── data/
│   ├── projects.ts       # Project entries for /projects and the home page
│   └── values.ts         # Home page value cards
├── lib/
│   ├── notes.ts          # MDX loading and sorting
│   ├── seo.ts            # SITE_URL and canonical helper
│   └── format.ts         # Date formatting
├── public/
│   ├── images/           # Profile photo and project cover art
│   ├── resume.pdf        # Resume, Bahasa Indonesia
│   └── resume-en.pdf     # Resume, English
├── styles/
│   └── globals.css       # CSS variables and global styles
├── .github/              # Issue templates, discussion templates, PR template
├── CODE_OF_CONDUCT.md
├── CONTRIBUTING.md
├── CHANGELOG.md
├── LICENSE
├── next.config.mjs       # Static export, trailing slash
├── tailwind.config.ts
└── package.json
```

Generated folders (`.next/`, `out/`, `node_modules/`) are gitignored and are not part of the repo.

## Getting Started / Mulai Cepat

Requirements: Node.js 18.17 or newer (Next.js 14 requires it) and npm.

```bash
git clone https://github.com/SofyanEkaFebriyanto/vibe-portofolio.git
cd vibe-portofolio
npm install
npm run dev
```

Open `http://localhost:3000`.

_Versi Indonesia: clone repo, jalankan `npm install`, lalu `npm run dev`. Situs berjalan di http://localhost:3000._

## Scripts / Perintah

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Production build. Outputs a static site to `out/` |
| `npm run start` | Serve a production build (requires a non-export server build) |
| `npm run lint` | Run ESLint (`next lint`) |

## Add a New Note / Tambah Catatan

1. Create a file in `content/notes/` with a `.mdx` extension. The filename becomes the slug, for example `when-port-443-stops-working.mdx` is served at `/notes/when-port-443-stops-working/`.
2. Add frontmatter at the top:

```mdx
---
title: "Your note title"
date: "2026-02-10"
excerpt: "Short summary shown on the list page."
tags: ["tag-one", "tag-two"]
---
```

3. Write the note body in Markdown/MDX below the frontmatter.

Notes are sorted by `date`, newest first. The `excerpt` falls back to the first 160 characters of the body when it is omitted (see `lib/notes.ts`). Run `npm run build` before publishing to check that the MDX parses.

_Versi Indonesia: buat file `.mdx` baru di folder `content/notes/`, isi frontmatter (title, date, excerpt, tags), lalu tulis isinya. Nama file menjadi slug URL. Catatan terurut berdasarkan tanggal dari yang terbaru._

## Design System / Sistem Desain

Design tokens live in `styles/globals.css` (one CSS variable per intent, light and dark themes), mapped into Tailwind in `tailwind.config.ts`. The operating brief, the token table with measured contrast ratios, and the per-surface spec live in `.ui-craft/`; product context is in `PRODUCT.md` and the visual system summary in `DESIGN.md`.

Animation uses Motion for React (`motion/react`): an authored hero entrance on the home page, scroll reveals on inner pages, and animated filtering on the notes list. All motion respects `prefers-reduced-motion`. The palette is restricted to blue, green, black, white, purple, and red, with violet as the single primary accent.

## Customize Content / Kustomisasi Konten

| What | Where |
| --- | --- |
| Site metadata, fonts, Person schema | `app/layout.tsx` |
| Projects (title, story, stack, links, cover) | `data/projects.ts` |
| Home page value cards | `data/values.ts` |
| Now page lists | `content/now.ts` |
| Notes | `content/notes/*.mdx` |
| Social links and contact email | `app/contact/page.tsx` |
| Resume files | `public/resume.pdf`, `public/resume-en.pdf` |
| Profile photo and project covers | `public/images/` |
| Colors and theme tokens | `styles/globals.css`, `tailwind.config.ts` |
| Canonical URL helper | `lib/seo.ts` (`SITE_URL`) |

## Deploy

### Vercel

1. Push the repository to GitHub.
2. In Vercel, click **Add New Project** and import the repo.
3. Vercel detects Next.js automatically. Use the default build settings.
4. Deploy.

### Static hosting

This site uses `output: 'export'`, so `npm run build` writes a complete static site to `out/`. Point any static host (or your own server) at that folder. Links already use trailing slashes.

### Set the domain

1. In Vercel, open the project and go to **Settings → Domains**.
2. Add `sefy.my.id`.
3. Update DNS records at your domain provider with the values Vercel provides.

The production URL is hardcoded as `SITE_URL` in `lib/seo.ts` and as `metadataBase` in `app/layout.tsx`. Change both if you move the domain.

## Contributing / Berkontribusi

Contributions are welcome. By participating you agree to follow the [Code of Conduct](CODE_OF_CONDUCT.md). Setup steps, branch and commit conventions, and the pull request checklist live in [CONTRIBUTING.md](CONTRIBUTING.md).

Short version:

- Fix a typo or a broken link in a note: open a pull request against `content/notes/`.
- Found a bug on the site: open an issue with the bug template, or a PR if you already know the fix.
- Have an idea: start a thread in [Discussions](#discussions--diskusi) under Ideas before building it. Small scope, clear benefit, easy to review.
- Code changes: branch from `main`, keep the change focused, and make sure `npm run build` and `npm run lint` pass.

_Versi Indonesia: kontribusi diterima dengan mengikuti Code of Conduct. Perbaikan typo di catatan, laporan bug, ide fitur, dan perbaikan kode semuanya boleh, lewat issue, discussion, atau pull request. Detailnya ada di CONTRIBUTING.md._

## Discussions / Diskusi

Questions, ideas, and general chat belong in [GitHub Discussions](https://github.com/SofyanEkaFebriyanto/vibe-portofolio/discussions). Bugs go to [Issues](https://github.com/SofyanEkaFebriyanto/vibe-portofolio/issues) so they stay trackable.

Suggested categories:

| Category | Use it for |
| --- | --- |
| Announcements | Release notes for new versions |
| General | Anything that fits nowhere else |
| Ideas | Feature and content suggestions, designs to discuss first |
| Q&A | Questions about the stack, self-hosting, or how something works |
| Show and tell | Things you built with this code as a starting point |

If you are not sure where a post belongs, start in General and a maintainer will point you to the right place.

## Contributors / Kontributor

Thanks to everyone who has opened an issue, a discussion, or a pull request.

[![Contributors](https://contrib.rocks/image?repo=SofyanEkaFebriyanto/vibe-portofolio&max=24)](https://github.com/SofyanEkaFebriyanto/vibe-portofolio/graphs/contributors)

Maintainer: [Sofyan Eka Febriyanto](https://github.com/SofyanEkaFebriyanto). You can also see the full list on the [contributors graph](https://github.com/SofyanEkaFebriyanto/vibe-portofolio/graphs/contributors).

Want your name here? See [Contributing](#contributing--berkontribusi) above.

## Contact / Kontak

- Website: [sefy.my.id](https://sefy.my.id/)
- Email: [sofyanekafebriyanto@gmail.com](mailto:sofyanekafebriyanto@gmail.com)
- GitHub: [@SofyanEkaFebriyanto](https://github.com/SofyanEkaFebriyanto)
- LinkedIn: [sofyan-eka-febriyanto](https://www.linkedin.com/in/sofyan-eka-febriyanto)
- X: [@SofyanEkaFebriyanto](https://x.com/SofyanEkaFebriyanto)
- Instagram: [@fya.n9](https://www.instagram.com/fya.n9)

For project work, start on the [services page](https://sefy.my.id/services/) or write to the email above. For questions about this repo, a Discussion thread gets a better answer than a DM, because the answer stays searchable.

## License / Lisensi

This repository uses a split license. The split is stated here and in [LICENSE](LICENSE):

| Part | License | Covers |
| --- | --- | --- |
| Code | MIT | Everything under `app/`, `components/`, `lib/`, `styles/`, plus build and tooling configuration |
| Content | All rights reserved | Notes in `content/notes/`, `content/now.ts` text, `public/resume.pdf`, `public/resume-en.pdf`, `public/images/profile.jpg`, and project cover art in `public/images/projects/` |

You may fork and reuse the code under the MIT terms in [LICENSE](LICENSE). Content is copyrighted by Sofyan Eka Febriyanto: please do not republish notes, resume files, or photos, and ask first if you want to reuse them. Third-party dependencies keep their own licenses. See `package.json` for the list.

_Versi Indonesia: kode berlisensi MIT (lihat LICENSE). Konten seperti catatan, file resume, dan foto dilindungi hak cipta dan tidak boleh diterbitkan ulang tanpa izin. Kalau mau memakai konten, tanya dulu lewat email atau Discussion._

## Acknowledgements / Ucapan Terima Kasih

- [Next.js](https://nextjs.org/) and the Vercel team for the framework and hosting
- [Tailwind CSS](https://tailwindcss.com/) for utility styling
- [next-mdx-remote](https://github.com/hashicorp/next-mdx-remote), [gray-matter](https://github.com/jonschlinkert/gray-matter), and [remark-gfm](https://github.com/remarkjs/remark-gfm) for the notes pipeline
- Google Fonts for [Bricolage Grotesque](https://fonts.google.com/specimen/Bricolage+Grotesque), [Spectral](https://fonts.google.com/specimen/Spectral), and [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono)
- [Motion](https://motion.dev/) for React animation
- [Contributor Covenant](https://www.contributor-covenant.org/) for the Code of Conduct text

---

Built by [Sofyan Eka Febriyanto](https://sefy.my.id/). [Back to top](#sofyan-eka-febriyanto--personal-site)
## Security

Please report vulnerabilities privately — see [SECURITY.md](SECURITY.md).
