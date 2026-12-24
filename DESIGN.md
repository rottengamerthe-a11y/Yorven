# Yorven Design System & Guardrails

## Brand & Voice
- **Studio:** Yorven (Yorven Technologies), founder-led by Anshuman Sharma.
- **Tone:** Plain, direct, grounded human prose. No corporate agency buzzwords, no synthetic metrics, and no em-dashes (`—`) in visible copy, page titles, or meta descriptions.
- **Attribution:** Public bylines credit **Anshuman Sharma**, never generic placeholders like "Yorven Engineering".

## Typography
- **Font Stack:** `"Inter", -apple-system, BlinkMacSystemFont, sans-serif` across both `--font-display` and `--font-body` for identical rendering on Windows, macOS, iOS, and Android.
- **Weights & Scale:** Headings capped at `600` (max `700` on H1), body text at `400` (`17px` / `1.0625rem`, `line-height: 1.65`).
- **Heading Safety:** Hero H1 uses `clamp(2.125rem, 4.4vw, 3.5rem)`, `line-height: 1.08`, `max-width: 22ch`, `text-wrap: balance`, and `overflow-wrap: break-word`.

## Palette & Surfaces
- **Canvas:** Flat, uniform dark green (`#0A1210`) across the entire page with zero horizontal gradient seams or CSS dot grids.
- **Text Hierarchy:** `#F7FAF9` for primary headings, `#E6EFEA` / `rgba(244, 247, 246, 0.9)` for body copy, `#C4D6D1` for secondary metadata, `#7CC9B1` for restrained sage accents.
- **Primary CTAs:** Calm off-white fill (`#F2F6F4`) with dark text (`#0A1411`) and zero neon drop-shadows.
- **Cards & Rows:** Shared radius tokens (`--radius-card: 18px`, `--radius-row: 12px`), `backdrop-filter: none`, thin `1px` hairlines (`rgba(255, 255, 255, 0.08)`).

## Anti-AI UI Rules
- **Immediate Visibility:** Native browser scrolling only (no Lenis scroll hijacking, no `opacity: 0` scroll-reveal traps, no magnetic cursor physics).
- **Arrows:** Reserve `↗` (`ArrowUpRight`) strictly for external `target="_blank"` links (`Visit live site ↗`, `Google Play ↗`). Internal links and buttons do not use decorative `↗` arrows.
- **Numbering:** Use `01`, `02`, `03` prefixes only on truly sequential steps (`HowItWorks` and Calculator stages), never on unordered service or principle lists.
- **Quotes & Callouts:** No colored left-edge accent stripes or gradient/italicized headline spans.

## Privacy & Analytics
- **Cookieless Analytics:** `@vercel/analytics/react` (`<Analytics />`) only. No Google Analytics (`gtag`), no third-party ad pixels, and no cookie consent banner.
