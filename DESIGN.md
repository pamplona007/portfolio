# DESIGN.md — portfolio

The source of truth for this site's visual system. Read `design/SYSTEM-SHEET.md` for the component budget.

## Commit sheet — the field

1. **Peak / signature.** The technology field is the page. Forty technologies he actually uses are set in three depth layers around his name, and selecting a project brings that project's stack forward while the rest recedes; the project's name, description, role, year and stack sit inside the field. The field answers "what did he build this with", not "look at my chips".
2. **Colour.** Warm paper `oklch(0.958 0.014 82)` with warm ink and a single oxblood accent `oklch(0.43 0.145 25)`. The accent marks only the selected project and interactive focus; the field's depth comes from type size and opacity, never from colour blocks.
3. **Type.** Cormorant Garamond is the personality: the name is one line at `clamp(2.6rem, 9.4vw, 8.6rem)`. Instrument Sans carries the field, metadata and controls. One serif, one grotesque, no third family.
4. **Grid break.** The field runs edge to edge behind the name, and the selected project block sits inside the field rather than beside it. Rows below are a flat editorial ledger, not cards.
5. **Motion budget.** One orchestrated entrance (name and field, opacity + 14px, 70ms stagger) and one reaction: field depth re-sorts on selection/focus (opacity + 8px + scale, 220ms). No parallax, no scroll-jacking, no marquee. Reduced motion gets the same static composition with all layers present.
6. **Reflex check.** a) A developer portfolio uses a chip wall or a dark grid of logos. b) Anti-reflex is cream editorial with huge display type and no content. c) Ours makes the stack the material of one interactive composition, with the work's own data controlling it.
7. **House tells broken.** No near-black page, no mono service labels, no decorative color slab, no numbered Swiss table.

**Named anti-references:** floating tech-chip wall · decorative colored slab · numbered Swiss table · generic gradient hero · glassmorphism · logo marquee · scroll-jacking.

## Concept

A typographic field of real technologies, arranged in depth, wired to four real projects. Warm paper, warm ink, one oxblood accent. The field is the hero on the home route; the other routes share the type and palette but do not repeat the composition.

## Colour tokens

Defined in `src/styles/variables.css`. OKLCH only; no component hard-codes a colour.

| token | value | role |
|---|---|---|
| `--paper` | `oklch(0.958 0.014 82)` | warm page ground |
| `--paper-raised` | `oklch(0.930 0.018 82)` | inset panels, quiet button rest |
| `--paper-sunk` | `oklch(0.895 0.020 82)` | disabled, loader ground |
| `--ink` | `oklch(0.210 0.018 65)` | headings, body, near field layer |
| `--ink-secondary` | `oklch(0.370 0.018 65)` | prose, mid field layer |
| `--ink-muted` | `oklch(0.490 0.020 65)` | labels, far field layer (≥4.5:1 on paper) |
| `--rule` | `oklch(0.820 0.020 75)` | hairlines |
| `--rule-strong` | `oklch(0.600 0.025 70)` | emphasised rules |
| `--accent` | `oklch(0.430 0.145 25)` | oxblood: active project, links, focus |
| `--accent-deep` | `oklch(0.340 0.130 25)` | hover, error text |
| `--accent-soft` | `oklch(0.920 0.030 25)` | selection tint |
| `--on-accent` | `oklch(0.975 0.010 80)` | text on oxblood |

Rules:
- Oxblood is the only saturated hue. Do not add a second accent.
- No gradient text, no decorative gradients, no coloured slabs.
- No glass, no backdrop blur, no glow shadows. Shadows are not used; hierarchy comes from rules and scale.
- Other text uses tokens, never opacity. Field layers may use opacity for depth only while staying at or above 4.5:1.

## Type tokens

| token | use |
|---|---|
| `--font-display` | Cormorant Garamond, headings and the name |
| `--font-text` | Instrument Sans, field, body, labels, controls |
| `--step--1` | captions, labels, meta |
| `--step-0` | body |
| `--step-1` | lead paragraph |
| `--step-2` | section headings |
| `--step-3` | page titles |
| `--step-4` | hero name |
| `--step-5` | large display moments |

Rules:
- Display: weight 500–600, line-height 0.98–1.05, tracking ≥ −0.03em, `text-wrap: balance`.
- Body: 65–75ch measure, line-height 1.55–1.65, `text-wrap: pretty`.
- Labels: uppercase, `--step--1`, letter-spacing 0.14em, `--ink-muted`.
- Numerals in ledgers, stats and index: `font-variant-numeric: tabular-nums`.
- No mono family. No third font.
- Never set type below 0.75rem.

## Fonts and licences

- **Cormorant Garamond** — `public/fonts/cormorant-garamond.woff2`, latin subset, SIL Open Font License 1.1. Licence text: `public/fonts/OFL-CormorantGaramond.txt`. Source: `https://github.com/google/fonts/tree/main/ofl/cormorantgaramond` (served by Google Fonts).
- **Instrument Sans** — `public/fonts/instrument-sans.woff2`, latin subset, SIL Open Font License 1.1. Licence text: `public/fonts/OFL-InstrumentSans.txt`. Source: `https://github.com/google/fonts/tree/main/ofl/instrumentsans` (served by Google Fonts).
- Both files are self-hosted and preloaded from `index.html`; the site makes no third-party font request.

## Spacing, layout, radius

- Spacing scale `--space-1`…`--space-30` (4px base). Section rhythm varies: tight ledgers, airy index and hero.
- Container `--container: 82rem`, gutter `--gutter: clamp(1.25rem, 5vw, 5rem)`.
- Radii: **zero** on surfaces and controls. The only circle is a status dot, if used. No pill buttons.
- Borders: 1px `--rule`, 1px `--rule-strong` for emphasis, 2px for the active nav rule and focus.
- The field band runs edge to edge; text never does.

## Motion

Tokens `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`, `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`.

| moment | properties | duration | easing |
|---|---|---|---|
| field + name entrance | opacity, translateY(14px) | 700ms, 70ms stagger | ease-out |
| field reaction | opacity, colour, scale(1.08) | 220ms | ease-out |
| section reveal | opacity, translateY(12px) | 520ms, 60ms stagger | ease-out |
| hover / focus colour | colour, background | 140ms | ease |

Rules:
- transform and opacity only. No width/height/top/left animation.
- No animation on keyboard-repeated controls.
- One reveal per element, fired once.
- `prefers-reduced-motion: reduce`: no entrance, no reaction transition, everything visible immediately at full field depth.

## Components

- **Button**: `solid` (oxblood, on-accent) and `quiet` (transparent, ink, 1px rule). No border radius. Minimum target 44px. Visible focus ring 2px accent, 3px offset.
- **Tech field**: 40 real technologies in three size/opacity layers, edge to edge. Decorative duplicate of the skills list and project stacks, so `aria-hidden`; a live status announces the selected project's stack.
- **Project selector**: real buttons; hover, focus and click all set the active project. Active state is oxblood plus a 2px accent rule.
- **Project row**: title button (when interactive), description, and a three-part role/year/stack ledger. No numbers, no slab, no cards.
- **Ledger row**: role/degree, organisation, period right-aligned; hairline between rows, no cards.
- **Input**: label above, 1px bottom rule, 44px minimum height, focus rule 2px accent. Error: accent-deep text plus `aria-invalid` and `aria-describedby`.

## Content rules

- Never invent projects, metrics, employers, testimonials or claims.
- Never repeat the job title more than once per viewport.
- Keep all existing project, skill, experience and education records.
- Rewrites are limited to hierarchy repair: a heading that was a paragraph, a label that was missing, a localized form error.

## Anti-references

Floating tech-chip wall · decorative colored slab · numbered Swiss table · gradient hero · glassmorphism · gradient text · identical card grids · logo marquee · scroll-jacking · mono labels in every corner · near-black "premium" default.
