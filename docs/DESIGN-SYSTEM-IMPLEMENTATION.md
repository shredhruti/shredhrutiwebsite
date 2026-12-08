# Design System Implementation

Follows `DESIGN-SYSTEM (1).md` (**Royal Emerald & Champagne Gold**).

## Centralized Tokens (`src/styles/tokens.css`)

- `--brand-primary: #06452F` (Royal Emerald)
- `--brand-secondary: #0D6247` (Rich Forest Green)
- `--brand-gold: #C6A13B` (Champagne Gold)
- `--brand-gold-light: #E6D5A3` (Antique Gold)
- `--background: #FFFFFF`, `--background-warm: #FAF8F2`, `--background-soft: #EDF4EF`
- `--text-primary: #17231E`, `--text-heading: #06452F`, `--text-inverse: #FFFFFF`
- AA contrast adjustments: `--text-secondary: #4D5B53` and `--text-accent: #7A5F1A` used for body/eyebrow text on white, warm ivory, and soft botanical surfaces to maintain WCAG 2.2 AA contrast (>4.5:1), while `#917221` and `#C6A13B` are reserved for decorative hairlines and accents.

## Typography

- Headings: `Playfair Display` (`--font-playfair`) loaded via `next/font/google`.
- Body & Controls: `Manrope` (`--font-manrope`) loaded via `next/font/google`.
- Fluid `clamp()` scales defined in `tokens.css` and utility classes in `globals.css`.
