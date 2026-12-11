# Tokens

Single source of truth: CSS variables in `styles/globals.css`, mapped in
`tailwind.config.ts`. No per-page palettes, no hardcoded hex in components
(except `viewport.themeColor` in `app/layout.tsx`, which mirrors `--bg`).

## Color tokens (HSL channels)

| Token | Light | Dark | Intent |
| --- | --- | --- | --- |
| `--bg` | 40 24% 97% | 222 30% 8% | page background, warm paper / ink |
| `--surface` | 0 0% 100% | 222 24% 12% | cards, inputs |
| `--card` | 42 22% 95% | 222 22% 14% | tinted panels, hover wash |
| `--text` | 222 28% 11% | 40 20% 96% | primary text, inverted panels |
| `--muted` | 222 14% 40% | 220 12% 72% | secondary text |
| `--accent` | 258 78% 52% | 258 90% 74% | violet: CTA, active, focus, links |
| `--accent-text` | 0 0% 100% | 258 55% 13% | text on accent |
| `--border` | 220 15% 80% | 220 16% 26% | decorative hairlines |
| `--border-strong` | 220 16% 58% | 220 16% 44% | input/button boundaries (≥3:1) |
| `--success` | 152 60% 30% | 152 62% 56% | copied/available states |
| `--danger` | 350 72% 44% | 355 85% 70% | error/destructive intent |
| `--info` | 217 85% 46% | 213 90% 68% | external links |
| `--ring` | 258 78% 52% | 258 90% 74% | focus-visible outline |

Measured contrast (WCAG ratio, computed from the HSL values above):
light text on bg 16.57, muted on bg 5.91, accent on bg 6.90,
accent-text on accent 7.32, success on bg 4.98, danger on bg 5.61,
info on bg 5.45, border-strong on bg 3.10.
Dark: text on bg 17.27, muted on bg 9.08, accent on bg 6.33,
accent-text on accent 6.12, success on bg 9.96, danger on bg 6.70,
info on bg 7.44, border-strong on bg 3.46.
Every text pairing passes 4.5:1 in both themes.

## Type

- Display/headings: Bricolage Grotesque 500/600, tracking -0.02em or tighter.
- Body/long-form: Spectral 400/500 + italic for emphasis.
- Data only (dates, tags, stack, counts): IBM Plex Mono, tabular numbers.

## Radius, shadow, motion

- Radius: control 8px, card 12px, panel 20px, pill CTAs full.
- Shadow: layered `panel` token, only on elevated elements (portrait, primary CTA).
- Motion durations: 120 / 200 / 320 / 480ms; easing `cubic-bezier(0.22, 1, 0.36, 1)`.
  Exit is faster than enter. Everything yields to prefers-reduced-motion.
