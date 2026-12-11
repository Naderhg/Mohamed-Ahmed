# Portfolio Architecture and Design

## Architecture

- Static Vite + React frontend (TypeScript), no backend.
- Single RTL landing page at `/`, with project content imported from `client/src/projects.json` and image files served from `client/public/projects/`.
- Project detail is an accessible in-page dialog; no application server, database, user accounts, or persistence are needed.
- The uploaded ZIP is the authoritative artwork source. A mixed interiors/property set inside the supplied doctor's folder is shown separately as the Hampton case study.

## Confirmed design direction: Playful Studio — Dark Palette

A dark, art-school-inspired portfolio with energetic Arabic typography and carefully rationed color; expressive rather than childish, with the client's artwork always in focus.

- **Design movement:** Contemporary independent design studio, editorial portfolio, and Egyptian street-poster energy.
- **Core principles:** Art-first presentation; candid, natural Egyptian copy; tactile details without clutter; accessible, responsive RTL navigation and gallery.
- **Color philosophy:** Deep green-black surfaces frame the work; warm ivory provides legible text; coral brings confident energy; soft lime supplies a playful highlight.
- **Layout paradigm:** Asymmetric gallery rhythm with staggered image cards, a collage-led hero, generous whitespace, and broad editorial type.
- **Signature elements:** Hand-made-looking Arabic monogram with a small star; lime/coral stickers and stamp motifs; numbered project imagery and short project labels.
- **Interaction philosophy:** Fast filter buttons, clear hover and focus states, and image-first case-study modal that closes by button, Escape, or backdrop click.
- **Animation:** Subtle hover lift/scale and modal entrance only; honor `prefers-reduced-motion`.
- **Typography:** Tajawal for Arabic display and body text, bold headlines with compact line-height, calm readable supporting text.
- **Brand essence:** Clear, personality-led graphic design for brands and people who want their work to be recognized. Personality: warm, inventive, direct.
- **Brand voice:** Conversational Egyptian Arabic, confident but not salesy. Examples: «بخلّي البراند يبان ويتحس.» and «عندك فكرة؟ يلا نديها شكل.»
- **Wordmark:** Arabic meem in a coral circular mark, paired with a small green star.
- **Signature brand color:** Coral `#F07856`, supported by deep green-black `#101B19`, warm ivory `#F5EFE5`, and lime `#D5E57D`.
