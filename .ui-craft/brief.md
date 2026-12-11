# Brief

## Identity

- Product: personal portfolio + notes for Sofyan Eka Febriyanto, software developer.
- Mode: Experience (portfolio) with Persuade sections (services, contact).
- Audience and tone: expert technical reader; direct, calm, confident without hype.
- Mood the result must earn: precise and warm, bold in composition not in noise.
- Reference anchor: engineering notebook / spec sheet. Hairline rules, ruled
  rows, mono data annotations, typography doing the structuring.
- Signature bet: oversized two-line headline whose last word is italic Spectral
  in the accent, plus a portrait panel offset by a hairline frame.

## Knobs

- CRAFT_LEVEL 8 (polish pass runs)
- MOTION_INTENSITY 8 (expressive, authored hero moment; scroll reveals vary)
- VISUAL_DENSITY 4 (editorial air, structured rules)
- DESIGN_VARIANCE 8 (asymmetric portfolio composition)

## Layout families

- Home: asymmetric hero (type left, portrait right, offset frame), ruled-row
  values, one large featured panel, two ruled secondary rows, inverted CTA band.
- Inner pages: strong heading, ruled rows or flat panels, no repeated
  equal-card grids as page structure.
- Footer: oversized name, then links and legal line.

## Learned constraints

- Palette restricted to blue, green, black, white, purple, red. No orange.
  Primary accent is violet; green is success intent only, red is danger/error
  intent only, blue is info/external-link intent, black/white carry the weight.
- Motion library is allowed and preferred over hand-rolled observers
  (Motion for React). All motion respects prefers-reduced-motion.
- No eyebrow/kicker label above a heading. Headings carry their own weight.
- No emoji or unicode glyphs as icons. One authored SVG stroke set
  (`components/icons.tsx`, lucide-style, 1.75 stroke).
- One label per intent sitewide: contact intent is always
  "Start a project"; projects intent is "See projects".
- No native `<select>` anywhere (none exists; keep it that way).
- No colored border on one side only. Full hairline borders or surface change.
