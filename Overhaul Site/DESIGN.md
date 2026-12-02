# Ben Power Photography — Visual Design System (`DESIGN.md`)

A high-contrast, darkroom-inspired editorial portfolio and booking system. Designed around restraint, physical print hierarchy, and real concert photography.

## Color Roles (Strict)
- Canvas (`--bg-primary`): `#0a0a0a`
- Elevated Surface (`--bg-secondary`): `#121110`
- Card / Frame Backing (`--bg-card`): `#161513`
- Primary Ink (`--text-primary`): `#f5f0eb`
- Secondary Ink (`--text-secondary`): `#b8b1a9`
- Muted / Spec Ink (`--text-muted`): `#8d867e` (readable >= 4.5:1 on `#0a0a0a`)
- Accent (`--accent`): `#c9a96e` (antique brass gold), hover `#d6b87f`
- Hairline Rule (`--border-subtle`): `rgba(245, 240, 235, 0.11)`
- Gold Accent Rule (`--border-accent`): `rgba(201, 169, 110, 0.34)`

## Banned Patterns (Anti-Slop Rules)
1. **No purple/indigo gradients, neon outer glows, or ambient mesh blobs.**
2. **No glassmorphism slabs** on content sections; navigation bars remain nearly solid (`rgba(10, 10, 10, 0.94)`) so scrolled copy never bleeds through typography.
3. **No pill-button spam (`border-radius: 9999px`)**; buttons and cards use sharp architectural geometry (`0px` on photography frames, `2px` on UI controls) anchored by `1px` structural hairline rules.
4. **No repetitive formulaic eyebrows** (e.g., little brass lines + uppercase tracked micro-labels placed mechanically above every headline). Let the actual headings and photography lead directly.
5. **No card-in-card nesting** or bordered grey boxes where open editorial typography and clean horizontal rules work better.
6. **Consistent horizontal alignment spine**: Every section below the navbar shares `--container-max` (`1400px`) and identical inline container padding (`clamp(1.25rem, 4vw, 3rem)`).

## Typography (Self-Hosted via `@fontsource`)
- Display / Editorial Headings: `'Playfair Display'` (serif, tight negative tracking `-0.02em`)
- Body / Interface: `'Plus Jakarta Sans'` (clean geometric sans, replacing default `Inter`)
- Metadata / Rates / Indices: `'IBM Plex Mono'` (`font-variant-numeric: tabular-nums`)
