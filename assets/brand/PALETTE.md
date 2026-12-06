# FreeCLI brand palette

## Core tokens

| Token | Hex | Usage |
| --- | --- | --- |
| Plate top | `#12233A` | Rounded-square gradient start (Plus Shell tile) |
| Plate bottom | `#0B1526` | Plate gradient end, primary ink, wordmark fill |
| Plate rim | `#F4F7FB` @ 14% → 0% | Top-edge highlight on plates |
| Arc hi | `#00D2FF` | Concentric strokes, crescent highlight |
| Arc lo | `#009DD8` / `#0486A8` | Arc depth, inner crescent |
| Prompt | `#F4F7FB` → `#DCE5F0` | Chevron / brace highlight on dark |
| Cursor | `#FF3131` | Plus Shell block accent |
| Docs ink | `#4A607A` | Secondary line (lockup tagline) |
| Cobalt | `#3B6EA5` | Links, CLI underline, `freecli.org` in badge |
| Mint | `#7DCEA0` | `Certified` in badge |
| Neutral | `#9CA3AF` | Braces `{` `}` and dash in badge |

## Certification typography

Literal badge shape:

```text
{FreeCLI} Certified - freecli.org
```

Fixed colors (per spec): braces and dash `#9CA3AF`, `Certified` `#7DCEA0`, `freecli.org` `#3B6EA5`.

Per-letter colors use two named sets. A single hex per letter cannot meet WCAG AA (≥ 4.5:1) on both `#0B1526` and `#F4F7FB`; **use `on-dark` for TTY / terminal badges**.

### `on-dark` (recommended for TTY, background `#0B1526`)

| Letter | Hex |
| --- | --- |
| F | `#8ECAE6` |
| r | `#CDB4DB` |
| e (1st) | `#95D5B2` |
| e (2nd) | `#F4A261` |
| C | `#E76F51` |
| L | `#E9ECEF` |
| I | `#48CAE4` |

### `on-light` (docs / `#F4F7FB` surfaces)

| Letter | Hex |
| --- | --- |
| F | `#0369A1` |
| r | `#7C3AED` |
| e (1st) | `#15803D` |
| e (2nd) | `#C2410C` |
| C | `#B91C1C` |
| L | `#1E293B` |
| I | `#0E7490` |

Letter hues align with the mark family (cyan arcs, navy ink, coral cursor, mint accent) without reusing the legacy `{OSO}` letter mapping.

## Contrast (WCAG relative luminance)

Formula: \(L = 0.2126 R + 0.7152 G + 0.0722 B\) on linearized sRGB; ratio \(= (L_{\mathrm{lighter}}+0.05)/(L_{\mathrm{darker}}+0.05)\).

Background luminance: `#0B1526` → **0.0083**; `#F4F7FB` → **0.939**.

### Fixed badge tokens

| Color | On `#0B1526` | On `#F4F7FB` |
| --- | ---: | ---: |
| `#9CA3AF` | 7.20 ✓ | 2.36 |
| `#7DCEA0` | 9.75 ✓ | 1.74 |
| `#3B6EA5` | 3.44 | 4.94 ✓ |

Braces, mint, and cobalt are tuned for dark TTY and light docs respectively, as in the spec.

### `on-dark` letters (on `#0B1526`)

| Letter | Hex | Ratio |
| --- | --- | ---: |
| F | `#8ECAE6` | 10.21 ✓ |
| r | `#CDB4DB` | 9.70 ✓ |
| e | `#95D5B2` | 10.82 ✓ |
| e | `#F4A261` | 8.86 ✓ |
| C | `#E76F51` | 5.91 ✓ |
| L | `#E9ECEF` | 15.41 ✓ |
| I | `#48CAE4` | 9.43 ✓ |

### `on-light` letters (on `#F4F7FB`)

| Letter | Hex | Ratio |
| --- | --- | ---: |
| F | `#0369A1` | 5.52 ✓ |
| r | `#7C3AED` | 5.30 ✓ |
| e | `#15803D` | 4.67 ✓ |
| e | `#C2410C` | 4.82 ✓ |
| C | `#B91C1C` | 6.02 ✓ |
| L | `#1E293B` | 13.61 ✓ |
| I | `#0E7490` | 4.99 ✓ |

All measured letter sets meet **≥ 4.5:1** on their intended background.