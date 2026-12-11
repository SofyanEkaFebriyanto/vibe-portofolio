# Contributing / Berkontribusi

Thanks for helping improve this site. This repository is a personal website, so contributions stay small, focused, and easy to review. If you are unsure whether a change fits, open a [Discussion](https://github.com/SofyanEkaFebriyanto/vibe-portofolio/discussions) first and ask.

_Terima kasih sudah membantu. Repo ini website pribadi, jadi kontribusi dibuat kecil, fokus, dan mudah di-review. Kalau ragu, buka Discussion dulu._

By participating in this project you agree to follow the [Code of Conduct](CODE_OF_CONDUCT.md). Code is released under the MIT License in [LICENSE](LICENSE). Content (notes, resume files, photos) is all rights reserved, see the License section in [README.md](README.md#license--lisensi).

## Ways to Contribute / Cara Berkontribusi

- **Fix a note:** typo, broken link, or unclear sentence in `content/notes/*.mdx`. Open a pull request.
- **Report a bug:** something looks wrong or broken on [sefy.my.id](https://sefy.my.id/). Open an issue with the bug template.
- **Suggest an idea:** new page, new section, better wording. Start a Discussion under Ideas, or open an issue with the feature template.
- **Improve the code:** accessibility fix, cleaner component, better SEO metadata. Open a pull request.
- **Ask a question:** use [Discussions](https://github.com/SofyanEkaFebriyanto/vibe-portofolio/discussions) under Q&A. Questions there help the next person with the same problem.

## Setup / Persiapan

Requirements: Node.js 18.17 or newer and npm.

```bash
git clone https://github.com/SofyanEkaFebriyanto/vibe-portofolio.git
cd vibe-portofolio
npm install
npm run dev
```

Open `http://localhost:3000`. Before you push, run:

```bash
npm run build
npm run lint
```

Both must pass. The build is a static export to `out/`, so a green build means the MDX parses and every route renders.

## Ground Rules / Aturan Main

1. One change per pull request. A typo fix and a layout change do not belong in the same PR.
2. Keep the site calm. This design uses Bricolage Grotesque and Spectral, semantic Tailwind tokens from `tailwind.config.ts`, and CSS variables in `styles/globals.css`. Match what is there instead of adding a new color, font, or animation style.
3. Do not add dependencies lightly. If a change needs a new package, say why in the PR description. The current dependency list is small on purpose.
4. Content is personal. Notes, the now page, resume files, and photos describe one person. Typos and broken links are welcome fixes. Rewriting opinions or adding posts in someone else's voice is not.
5. No generated output in commits. `.next/`, `out/`, and `node_modules/` are gitignored. Do not force-add them.

## Branch and Commit Conventions

Branch from `main` and name the branch by type:

```text
feat/<short-description>    new feature
fix/<short-description>     bug fix
docs/<short-description>    documentation
content/<short-description> note or content change
```

Commit messages follow the pattern already used in this repo's history:

```text
feat: add services page
fix: correct canonical for trailing-slash routes
notes: add essay on self-hosting
seo: add self-referencing canonicals
docs: update README setup steps
```

Write the subject line in lowercase, imperative mood, no trailing period. Keep it under about 72 characters. Add a body paragraph when the why is not obvious from the diff.

_Versi Indonesia: nama branch memakai prefiks feat/, fix/, docs/, content/. Pesan commit mengikuti pola yang sudah dipakai di repo ini, misalnya `feat: ...`, `fix: ...`, `notes: ...`, `seo: ...`._

## Adding or Editing a Note

1. Create or edit a file in `content/notes/` with a `.mdx` extension.
2. Every note starts with frontmatter:

```mdx
---
title: "Your note title"
date: "2026-02-10"
excerpt: "Short summary shown on the list page."
tags: ["tag-one", "tag-two"]
---
```

3. The filename is the URL slug. The list sorts by `date`, newest first.
4. Run `npm run build` and check the note renders at `/notes/<slug>/`.

Notes support GitHub flavored Markdown through `remark-gfm`: tables, strikethrough, task lists, and autolinks work. Avoid raw HTML unless the note needs it, and test any MDX expression by building.

## Pull Request Checklist

- [ ] `npm run build` passes
- [ ] `npm run lint` passes
- [ ] UI changes include a screenshot or a short description of what changed visually
- [ ] New routes are added to `app/sitemap.ts` if they should be indexed
- [ ] New notes include complete frontmatter (title, date, excerpt, tags)
- [ ] No generated folders (`.next/`, `out/`) are included in the diff
- [ ] The PR description says what changed and why, and links the related issue or discussion when there is one

## Reporting Bugs / Melaporkan Bug

Use the bug report template in [Issues](https://github.com/SofyanEkaFebriyanto/vibe-portofolio/issues). Include the page URL, what you expected, what happened, and the browser and device if the problem is visual. A screenshot helps for layout bugs.
