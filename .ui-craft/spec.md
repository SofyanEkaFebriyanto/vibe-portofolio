# Surface spec (post-redesign)

## Global

- Skip-to-content link, visible focus ring (accent, 2px, 2px offset) on every
  interactive element, 44px minimum touch targets.
- Header: wordmark with accent diamond, primary nav with `aria-current`,
  theme toggle (SVG sun/moon), mobile menu with `aria-expanded`,
  `aria-controls`, Escape to close, closes on route change.
- Footer: oversized name, short positioning line, footer nav, © line in mono.

## Home

- Hero (Experience): clamp-scaled display headline, italic accent word,
  subcopy ≤ 2 sentences at 18-20px, dual CTA, portrait panel with offset
  hairline frame and mono availability caption. Motion: staggered blur/rise
  entrance plus clip-path portrait reveal (the one authored moment).
- Values: ruled rows with hover wash, sliding title, rotating diamond marker.
- Highlights: featured project in one large tinted panel (type + image),
  then two ruled rows (latest note, now) with mono meta below the title.
- CTA band: inverted ink panel, left-aligned copy, single accent button.

## Inner pages

- About: long-form intro, timeline as ruled rows with mono years, toolbelt
  tags, shared ValuesList, contact CTA arrow link.
- Services: ruled service rows (title/desc/tags), reason list with SVG check
  chips, numbered process steps (real sequence, numbers allowed), inverted CTA.
- Projects: featured panel, flat project cards with ruled definition lists,
  case-study section with heading carrying its own label.
- Notes: pinned starter panel, searchable ruled list with animating filter,
  mono date meta, arrow button affordance, designed empty state with clear action.
- Note detail: back link, display title, mono date, standfirst, tags, prose
  at 68ch with full-border blockquotes.
- Now: data sections (focused/learning/building) as ruled rows with diamond
  markers, updated date in mono, avoiding panel.
- Contact: labeled form (autocomplete, inputMode), shared `.input` with
  border-strong boundary and accent focus ring, copy-email with success
  state (green check + live region), external social links in info blue.
- Resume: download buttons (primary/ghost with download icon), flat summary
  panels, mono skill tags.
- 404: large accent status numeral, heading, recovery actions.

## States

Interactive components ship default, hover, focus-visible, and active states.
Notes search ships empty state. Copy button ships success state with cleanup.
Loading/error states: none of the surfaces fetch client-side, so none invented.
