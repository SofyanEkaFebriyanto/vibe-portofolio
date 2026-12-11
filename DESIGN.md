# Design system

Generated from the implemented code. Source of truth lives in
`styles/globals.css` (variables) and `tailwind.config.ts` (mapping);
`.ui-craft/tokens.md` records the measured contrast table.

## Direction

Engineering notebook: warm paper and ink neutrals carry the page, one violet
accent, hairline rules and ruled rows instead of card grids, mono type reserved
for data. Bold through composition and scale, not decoration.

## Color

- Neutrals: warm paper white / blue-black ink, tinted surfaces one step apart.
- Accent: violet (hsl 258). Green = success intent, red = danger intent,
  blue = info/external intent. No orange anywhere.
- Dark mode: same tokens, values inverted; one theme source, no per-page palettes.

## Typography

- Bricolage Grotesque for display and headings (tracking tight, balance wrap).
- Spectral for body and MDX prose (68ch measure), italic used sparingly as accent.
- IBM Plex Mono for dates, tags, stack lists, and counts (tabular numerals).

## Shapes and depth

- Radius scale: 8px controls, 12px cards, 20px panels, pill CTAs.
- Flat by default: full hairline borders, surface tint separation.
  One layered soft shadow token for real elevation (portrait, primary CTA).
- Browser surfaces themed: selection, caret, scrollbar, focus ring.

## Motion

Motion for React (`motion/react`) with `MotionConfig reducedMotion="user"`.
Authored hero moment (stagger + blur + clip reveal), scroll reveals vary per
surface, list filtering animates layout. Durations 120-480ms on an expo-out
curve; exit faster than enter; reduced-motion users get a static page.

## Components

Shared classes in `globals.css`: `.btn-primary`, `.btn-ghost`, `.card`,
`.panel-inverted`, `.tag`, `.input`, `.link-arrow`, `.container-page`.
Icons: one authored SVG set in `components/icons.tsx` (1.75 stroke).
Interactive states everywhere: default, hover, focus-visible, active.
