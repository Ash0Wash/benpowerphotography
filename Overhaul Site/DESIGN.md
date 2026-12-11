# Ben Power Photography — Minimal Portfolio Design System (`DESIGN.md`)

An ultra-minimal, monochrome photography portfolio. Pure `#000000` canvas, `#ffffff` ink, sharp `0px` frames, and thin `4px` gutters so the photography carries the entire site without marketing copy, gold accents, or template UI clutter.

## Color Roles
- Canvas (`--bg-primary`): `#000000`
- Elevated Surface (`--bg-secondary`): `#0a0a0a`
- Card / Frame Backing (`--bg-card`): `#080808`
- Primary Ink (`--text-primary`): `#ffffff`
- Secondary Ink (`--text-secondary`): `#b5b5b5`
- Muted Ink (`--text-muted`): `#7a7a7a`
- Accent (`--accent`): `#ffffff`
- Hairline Rule (`--border-subtle`): `rgba(255, 255, 255, 0.14)`
- Strong Rule (`--border-strong`): `rgba(255, 255, 255, 0.3)`

## Core Principles
1. **Zero AI marketing bloat**: No editorial credibility bars, stat counters, multi-paragraph SEO blocks, gold accents, pill buttons, or rounded card stacks.
2. **Splash entrance (`/`)**: Full-viewport randomized photo crossfade (from `data/hero-config.json`), hidden header/footer, centered title + 1-line descriptor + `enter` link into `/work/concerts`.
3. **Stripped header**: Sticky `#000000` header (`63px` high, no bottom border) with bold uppercase wordmark `BEN POWER` and 4 uppercase links: `LIVE`, `PORTRAIT`, `ABOUT`, `CONTACT`.
4. **Pure photo grids**: `4px` black gutters, `0px` border radius, zero text at rest on gallery cards, centered uppercase title on hover.
5. **Unlinked directories**: `/services` (minimal monochrome rate sheet) and `/press` exist as standalone shareable URLs outside main navigation.

## Typography
- Primary / Interface / Headings: `'DM Sans'` (self-hosted via `@fontsource/dm-sans`)
- Monospace (Admin / Utility / Rates): `'IBM Plex Mono'`
