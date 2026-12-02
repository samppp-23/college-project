# Design tokens

Raw CSS custom properties live in `frontend-lab/src/index.css`. They are declared
once on `:root` (light) and overridden on `[data-theme="dark"]`, then re-exposed as
Tailwind utilities through `@theme inline` so JSX never contains a hex value.

The `data-theme` attribute is set on `<html>` by `ThemeContext` (`src/context/ThemeContext.jsx`),
which defaults to `prefers-color-scheme` and remembers the user's choice in `localStorage`.

## Colour

| Token | CSS variable | Light | Dark | Tailwind utility | Usage |
|---|---|---|---|---|---|
| Background | `--bg` | `#f8fafc` | `#0b1220` | `bg-bg` | Page background, input fills |
| Surface | `--surface` | `#ffffff` | `#131c2e` | `bg-surface` | Cards, navbar, raised panels |
| Foreground | `--text` | `#0f172a` | `#e2e8f0` | `text-fg` | Body text and headings |
| Muted | `--muted` | `#64748b` | `#94a3b8` | `text-muted` | Secondary text, labels, placeholders |
| Primary | `--primary` | `#0ea5e9` | `#38bdf8` | `bg-primary`, `text-primary`, `outline-primary` | CTAs, links, focus rings |
| Primary contrast | `--primary-contrast` | `#ffffff` | `#06202e` | `text-primary-contrast` | Text on primary buttons |
| Border | `--border` | `#e2e8f0` | `#243049` | `border-line` | Card and input outlines, navbar rule |

## Shape & type

| Token | CSS variable | Light | Dark | Tailwind utility | Usage |
|---|---|---|---|---|---|
| Radius | `--radius` | `0.75rem` | `0.75rem` | `rounded-card` | Cards, buttons, inputs |
| Font family | `--font-sans` | `"Inter", system-ui, sans-serif` | same | `font-sans` | Global type stack on `body` |

## Why tokens beat hard-coded colours

1. **One edit, whole UI** — changing `--primary` recolours every button, link and focus ring,
   including dark mode, instead of hunting hex values across files.
2. **Theme is a single switch** — `[data-theme="dark"]` swaps the entire palette; nothing in
   JSX needs to know which theme is active.
3. **No stray colours** — `@theme inline` maps each token to a utility, so components can only
   reference the system (`bg-surface`), keeping contrast and branding consistent.
