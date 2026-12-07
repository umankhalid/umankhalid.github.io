# Prompt: Restyle my portfolio in the "Model Space" design system

> Paste everything below this line into your AI coding tool, together with the code of the portfolio you want restyled.

---

You are restyling an existing portfolio website. **Keep all of its content, sections, data and functionality.** Replace only its visual design (fonts, colours, background, spacing, layout, components and motion) with the design system described below. Follow the values exactly. Do not invent extra colours, shadows, gradients, rounded corners or animations.

## 1. The idea: what the site should feel like

The design is called **"Model Space"**. It treats the website like an architect's or engineer's drawing set:

- **Light theme = a white print.** Dark navy ink on pale grey drafting paper. Crisp, quiet, technical.
- **Dark theme = a blueprint.** Pale blue-white lines on deep blueprint navy.
- Everything is **drawn, not moulded**: 1px hairline borders, near-square corners (2px), flat surfaces, no drop shadows on cards, no glassmorphism, no gradient buttons.
- **One typeface** (Archivo) does everything. Its *width axis* separates roles: **wide** for titles, **normal** for reading, **condensed** for dates, numbers and metadata.
- **Two accents only:** **cobalt blue** for links and interactive controls, **hi-vis orange** (like a site safety vest) for "you are here", "current" and text selection. Orange is never decorative.
- Behind everything sits a faint **survey contour-line pattern** spreading from the top-right corner, plus two very soft colour washes, like level lines on a site plan.
- Lists read like **ledgers and schedules**: rows separated by hairlines, a dark ink rule on top of each list, dates in a narrow condensed column on the left.

Picture it: a calm, pale sheet of paper with fine concentric contour lines rippling out from the top right corner. A white top bar with a bold, extra-wide name on the left and small grey tab labels on the right; the current tab has a short, thick orange bar under it. Below, a large wide-set black name, a portrait in a thin-bordered frame, and justified body text. Sections are separated by thin grey lines, not boxes. Inner pages open with a dark photographic banner carrying a big white wide-set title. Cards are white rectangles with a 1px grey outline that turns dark ink on hover. Nothing floats, glows or bounces.

## 2. Font

Use **Archivo**, the variable version with both **weight (100 to 900)** and **width (62% to 125%)** axes. The width axis is essential: without it the design does not work.

Load it with either option:

**Option A: Google Fonts**
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:ital,wdth,wght@0,62..125,100..900;1,62..125,100..900&display=swap" rel="stylesheet">
```

**Option B: self-hosted (preferred, as in the reference site)**
```css
@font-face {
  font-family: "Archivo";
  font-style: normal;
  font-weight: 100 900;
  font-stretch: 62% 125%;
  font-display: swap;
  src: url("../fonts/archivo-latin.woff2") format("woff2");
}
@font-face {
  font-family: "Archivo";
  font-style: italic;
  font-weight: 100 900;
  font-stretch: 62% 125%;
  font-display: swap;
  src: url("../fonts/archivo-italic-latin.woff2") format("woff2");
}
```
Preload the main woff2 file in `<head>`. Icons: Font Awesome 6 (solid and brands), small and muted.

### Typography rules

| Role | Size | `font-stretch` | Weight | Other |
|---|---|---|---|---|
| Hero name (h1) | `clamp(1.5rem, 6.4vw, 3.75rem)` | `125%` | 800 | `letter-spacing: -0.03em; line-height: 1; white-space: nowrap` |
| Page/tab title | `--text-3xl` | `122%` (wide) | 750 | `letter-spacing: -0.02em; line-height: 1.02` |
| Logo / name in top bar | `1.0625rem` | `122%` | 750 | `letter-spacing: -0.01em` |
| Section title (h2) | `--text-xl` | `110%` (semi-wide) | 700 | `letter-spacing: -0.01em` |
| Card / item title | `--text-md` to `--text-xl` | `110%` for large titles | 650 to 700 | `line-height: 1.2 to 1.35`, `text-wrap: balance` |
| Body text | `1rem` (bio `--text-md`) | `100%` | 400 | `line-height: 1.6 to 1.65`, colour `--text-secondary` |
| Small labels, eyebrows, legends | `--text-xs` / `--text-sm` | `110%` | 600 | colour `--text-muted`, sentence case (no ALL CAPS) |
| Dates, counts, numbers, metadata, chips | `--text-sm` / `--text-base` | `80%` (condensed) | 500 | `font-variant-numeric: tabular-nums`, colour `--text-muted` |
| Big statistics | `1.75rem` to `2.25rem` | `80%` | 700 | `line-height: 1`, tabular numbers |

- Headings: colour `--text-primary`, weight 650, `line-height: 1.2`, `text-wrap: balance`.
- `strong`/`b`: weight 650, colour `--text-primary`.
- **Running text is justified** (`text-align: justify; hyphens: auto`) for paragraphs, descriptions, author lists and list items.
- Venue/journal names in italic.
- Links: cobalt, 1px underline offset `0.18em`, underline at 40% opacity that becomes solid on hover.

```css
--font-sans: "Archivo", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
--font-mono: ui-monospace, SFMono-Regular, Consolas, "Liberation Mono", monospace;
--wide: 122%;      /* titles */
--semi-wide: 110%; /* sub-headings, labels */
--cond: 80%;       /* dates, counts, metadata */

--text-xs: 0.75rem;
--text-sm: 0.8125rem;
--text-base: 0.9375rem;
--text-md: 1.0625rem;
--text-lg: 1.1875rem;
--text-xl: clamp(1.25rem, 0.5vw + 1.1rem, 1.5rem);
--text-2xl: clamp(1.6rem, 1.2vw + 1.2rem, 2.1rem);
--text-3xl: clamp(2.1rem, 2.6vw + 1.3rem, 3.1rem);
```

## 3. Colour palette (use these tokens everywhere, no hard-coded colours)

```css
:root {
  /* Light theme: white print */
  --bg-primary:   #f2f4f6; /* drafting paper: page background */
  --bg-secondary: #ffffff; /* sheet: cards, top bar, panels */
  --bg-tertiary:  #e6eaee; /* wells, image placeholders, hover fills */
  --text-primary:   #101b2b; /* ink: headings, strong text, solid fills */
  --text-secondary: #3b4757; /* body copy */
  --text-muted:     #5d6979; /* captions, dates, metadata */
  --border-color:  #d3d9e0; /* hairlines */
  --border-strong: #101b2b; /* ink rules, hover outlines */

  --accent:       #2148c0; /* cobalt: links, active controls, charts */
  --accent-hover: #142f86;
  --signal:       #e8590c; /* hi-vis orange: selection & "current" ONLY */
  --signal-ink:   #101b2b; /* text on orange */
  --success:      #0b7a5f;

  --overlay: rgba(16, 27, 43, 0.62);
  --shadow-color: rgba(16, 27, 43, 0.08);
  --shadow-lg: rgba(16, 27, 43, 0.16);

  /* Background pattern */
  --bg-line:      rgba(16, 27, 43, 0.11);
  --bg-wash:      rgba(33, 72, 192, 0.10);
  --bg-wash-warm: rgba(232, 89, 12, 0.06);

  /* Category hues (tags, charts, topic dots) */
  --c0: #2148c0; --c1: #b8661a; --c2: #1f8a70; --c3: #7a4fb0; --c4: #b8443c;
  --c5: #4d7397; --c6: #6f7f24; --c7: #a3557a; --c8: #0a7ea4;
}

[data-theme="dark"] {
  /* Dark theme: blueprint */
  --bg-primary:   #0d1830;
  --bg-secondary: #13213d;
  --bg-tertiary:  #1b2d50;
  --text-primary:   #eaf0fa;
  --text-secondary: #b9c6dc;
  --text-muted:     #91a2bf;
  --border-color:  #2a3d63;
  --border-strong: #9db9ec;

  --accent:       #8fb4ff;
  --accent-hover: #c2d6ff;
  --signal:       #ff8a3d;
  --signal-ink:   #0d1830;
  --success:      #4fd1ae;

  --overlay: rgba(4, 9, 20, 0.72);
  --shadow-color: rgba(0, 0, 0, 0.35);
  --shadow-lg: rgba(0, 0, 0, 0.55);

  --bg-line:      rgba(169, 195, 242, 0.13);
  --bg-wash:      rgba(143, 180, 255, 0.12);
  --bg-wash-warm: rgba(255, 138, 61, 0.06);

  --c0: #8fb4ff; --c1: #e9a45c; --c2: #63cdb0; --c3: #bb96ea; --c4: #ef8b82;
  --c5: #9bb8d6; --c6: #bccb66; --c7: #e09cbb; --c8: #5fc4e0;
}
```

**How colour is used:**
- Page = `--bg-primary`. Cards, top bar, panels = `--bg-secondary`. Placeholders and hover fills = `--bg-tertiary`.
- Primary buttons and filled states use **ink** (`--text-primary`) as the fill with `--bg-primary` text. They are **not** blue.
- Cobalt (`--accent`) is for links, "read more" text links, active filters, chart bars and the first/most important statistic.
- Orange (`--signal`) appears only as: the 3px bar under the active nav tab, the 3px left bar on the active sidebar item, the 8px square before a current role/ongoing project, the left border of a results banner, "accepted"/"editor's choice" badges, chart-bar hover, and `::selection` (`background: var(--signal); color: var(--signal-ink)`).
- Set `<meta name="theme-color" content="#f2f4f6">`.

## 4. Background (the signature detail; copy exactly)

```css
body {
  font-family: var(--font-sans);
  font-size: 1rem;
  line-height: 1.6;
  color: var(--text-secondary);
  background: var(--bg-primary);
  min-height: 100vh;
  display: flex;
  flex-direction: column; /* footer sits at the bottom on short pages */
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeLegibility;
}

/* Survey contour rings spreading from the top-right corner, a bit lighter
   behind the middle of the page so text stays readable. Fixed. */
body::before {
  content: "";
  position: fixed;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background: repeating-radial-gradient(ellipse 120% 100% at 100% 0%,
              transparent 0 39px, var(--bg-line) 39px 40px);
  -webkit-mask-image: radial-gradient(ellipse 60% 60% at 50% 50%, rgba(0,0,0,.55), #000 100%);
          mask-image: radial-gradient(ellipse 60% 60% at 50% 50%, rgba(0,0,0,.55), #000 100%);
}

/* Two soft washes: cobalt top-right, a trace of orange bottom-left */
body::after {
  content: "";
  position: fixed;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background:
    radial-gradient(ellipse 60% 55% at 100% 0%, var(--bg-wash), transparent 70%),
    radial-gradient(ellipse 50% 50% at 0% 100%, var(--bg-wash-warm), transparent 70%);
}
```
Remove any existing background images, particles, animated gradients or noise textures.

## 5. Shape, depth, spacing, motion

```css
/* Shape: drawn, not moulded */
--radius: 2px;              /* every corner, buttons included. No pills, no 8 to 24px radii */

/* Depth: flat. Cards have NO box-shadow. Only modals/overlays get one */
--elev-3: 0 24px 60px var(--shadow-lg), 0 4px 12px var(--shadow-color);

/* Spacing, 4px base */
--space-1: 4px;  --space-2: 8px;   --space-3: 12px; --space-4: 16px;
--space-5: 20px; --space-6: 24px;  --space-8: 32px; --space-10: 40px;
--space-12: 48px; --space-16: 64px; --space-20: 80px;

/* Layout */
--gutter: clamp(20px, 4vw, 56px);
--header-height: 64px;

/* Motion: only in response to something the visitor does */
--t-fast: 0.12s ease;
--t-normal: 0.2s ease;
--t-slow: 0.3s cubic-bezier(0.2, 0.7, 0.2, 1);
```
- Hover = border turns from `--border-color` to `--border-strong`, or a fill swaps to ink. No lifts, scales, glows or shadows.
- Only transition `background-color`, `border-color`, `color` (0.12s).
- New page/tab content fades in (`opacity 0 → 1`, 0.18s ease-out). No scroll-triggered reveal animations.
- Accordions open by animating `grid-template-rows: 0fr → 1fr` (0.3s).
- `html { scroll-behavior: smooth; scroll-padding-top: calc(var(--header-height) + 16px); }`
- Respect `prefers-reduced-motion` by disabling all animations and transitions.
- `:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }`

## 6. Page layout

### Top bar (sticky)
- `position: sticky; top: 0; z-index: 1100;` background `--bg-secondary`, `border-bottom: 1px solid var(--border-color)`. Height 64px.
- Inner row: `max-width: 1480px; margin: 0 auto; padding: 0 24px; display: flex; align-items: center; gap: 20px`.
- **Left:** the owner's name as the logo (wide 122%, weight 750, ink colour, no underline; turns cobalt on hover).
- **Right:** nav tabs, then a theme toggle and (on mobile) a menu button.
- Nav tabs: `0.875rem`, weight 500, colour `--text-secondary`, padding `0 9px`, full bar height. Hover → ink. **Active tab:** ink colour, weight 700, and a **3px orange bar** flush with the bottom edge of the bar (`left/right: 9px; bottom: -1px`). Reserve the bold width with a hidden `::before { content: attr(data-label); font-weight: 700; height: 0; visibility: hidden }` so tabs don't shift.
- Group related tabs (e.g. Research / Background / Contact) and separate groups with a short 1px vertical hairline; group names are visually hidden on desktop.
- Theme toggle and icon buttons: 40×40px, transparent, 1px transparent border that becomes `--border-strong` on hover. Theme saved in `localStorage` and applied in `<head>` before paint via `data-theme` on `<html>`.
- **Below 1180px:** tabs collapse into a full-screen sheet under the bar (background `--bg-secondary`), tabs stacked at `--text-md` with 46px rows, group names shown as small muted semi-wide labels, active tab gets a `--bg-tertiary` fill and a **3px orange bar on the left**.

### Main column
```css
.container {
  flex: 1;
  width: 100%;
  max-width: 1240px;
  margin: 0 auto;
  padding: 48px var(--gutter) 64px;   /* 32px top below 1180px */
}
```

### Home: hero
- Two columns: `grid-template-columns: minmax(220px, 300px) minmax(0, 1fr); gap: 48px; align-items: start; padding-bottom: 48px`.
- **Left column:** portrait in a `4 / 5` frame, `1px solid var(--border-color)`, background `--bg-tertiary`, `object-fit: cover; object-position: center 30%`. Optional crossfade to an alternative photo on hover (opacity 0.35s). Under it, a **metrics readout** box (white, 1px border, 16px padding): three stats in a row (big condensed numbers in ink + small muted labels), then a hairline and a cobalt link line with a small ↗ icon.
- **Right column:** the huge extra-wide name (h1), a one-line role/title below in ink (`--text-lg`, 600), then 2–3 justified bio paragraphs at `--text-md`, line-height 1.65.
- ≤720px: one column; portrait and metrics sit side by side (`200px | 1fr`). ≤560px: everything stacks, portrait max-width 240px.

### Home: sections below the hero
Each is a `section` with `padding: 40px 0; border-top: 1px solid var(--border-color)`, and an h2 section title. Examples:
- **Research interests / focus areas:** a "schedule" list, 5fr, beside a large visual (image, diagram or 3D canvas, no background of its own), 7fr. The list has a 1px **ink** rule on top and hairlines between rows. Each row = name (600) on the left and a muted condensed count on the right. The selected row gets a white background, a 104px `4/3` thumbnail on the left, bolder title and a short description.
- **Highlights:** grid `1.1fr | 1fr`. The newest item is a tall lead card spanning 3 rows (picture on top, ≥240px, then a semi-wide `--text-xl` title and 4-line description). The others are horizontal cards (148px thumbnail | text). Card meta line: small muted icon + type on the left, condensed date pushed right. Titles clamp to 3 lines, details to 2. A cobalt underlined "Read more" text link sits at the bottom.
- **News ledger:** an accordion list with an ink rule on top. Each row is a button in a grid: `5rem date | 1.25rem icon | title + summary | chevron`. Row hover = white fill. Rows expand in place to show text, images (`auto-fit, minmax(220px, 1fr)`) and links.

### Inner pages / tabs: cover header
Every inner page opens with:
```css
.tab-cover {
  position: relative;
  display: flex;
  align-items: flex-end;
  min-height: clamp(150px, 20vw, 250px);
  padding: 24px 32px;
  background: #101b2b center / cover no-repeat;  /* plus a page-specific photo */
  isolation: isolate;
  margin-bottom: 40px;
}
.tab-cover::before {           /* ink wash so the white title is always legible */
  content: ""; position: absolute; inset: 0; z-index: -1;
  background: linear-gradient(to top, rgba(10,18,32,.86), rgba(10,18,32,.38) 70%, rgba(10,18,32,.30));
}
.tab-cover h1 { color: #fff; font-size: var(--text-3xl); font-stretch: 122%; font-weight: 750; letter-spacing: -0.02em; line-height: 1.02; }
```
Use a relevant photo per page (architecture, construction, technical imagery suits it best). Optional one-sentence lede under the cover in `--text-md`, `--text-secondary`.

### Education & Experience: timeline ledger
- One block per organisation: `grid-template-columns: 96px 1fr; gap: 24px; padding: 32px 0; border-bottom: 1px solid var(--border-color)`.
- Left: a 96×96 logo tile with a **white** background, 1px border, 8px padding, `object-fit: contain`.
- Right: organisation name (semi-wide, `--text-xl`, 700), department in muted text, then a list of roles separated by hairlines. Each role: `grid-template-columns: 11.5rem 1fr` with the **condensed date** on the left and title (`--text-md`, 700) + details on the right.
- A current role: date in ink, bold, preceded by an **8×8px orange square**.
- Facts as a definition list: `5.5rem` condensed muted `dt` | `dd`.
- ≤720px: 64px logo, roles stack.

### Skills
- Two CSS columns (`columns: 2; column-gap: 64px`), one below 960px.
- Each category: h3 (semi-wide, `--text-lg`) with a muted icon and a **1px ink rule** under it.
- Each skill row: logo 22px + name (600) on the left, a **4-segment meter** on the right (72px wide, four 8px-tall boxes with 1px ink borders, filled segments solid ink, 3px gaps). No progress bars, no percentages, no colour gradients. Optional muted description underneath.

### Publications / list-heavy pages
- Top: a stats strip `3fr | 2fr`. Left: 3 stat tiles in a grid where 1px gaps show the border colour (`gap: 1px; background: var(--border-color)`), each tile white with a big condensed number (first number in cobalt) and a muted label. Right: a small bar chart per year (cobalt bars, max 28px wide, 3px top corners, orange on hover, condensed year labels on an ink baseline).
- Body: `grid-template-columns: 240px 1fr; gap: 48px`. Left: a **sticky sidebar** (category buttons 38px tall, active = `--bg-tertiary` fill + 3px orange left bar + bold, counts in condensed muted text; then search input and checkbox filters with `accent-color: var(--text-primary)`). Below 900px the sidebar turns into a horizontally scrollable strip under the top bar, and the active marker moves to a 3px orange underline.
- Each entry: `grid-template-columns: 2.25rem 1fr`, the number in the left margin (condensed, muted), then title (`--text-md`, 650), authors (owner's name bold + underlined), venue in italic, then small square badges (1px border, condensed `--text-sm`). Important badges: ink border + bold; "accepted/award" badges: orange border with 14% orange tint.
- A filter results banner: white, `border-left: 3px solid var(--signal)`, 12px 16px padding.

### Projects: "plates"
- One project per row: card `grid-template-columns: 5fr 7fr`, white, 1px border, hover → ink border. Image left (`min-height: 240px; object-fit: cover`), info right (24px 32px padding).
- Info: condensed muted meta line (dates, status), title (semi-wide `--text-xl`, 700), role (600), muted funding line, 3-line description, chips, and a cobalt underlined "View details" link pinned to the bottom.
- Status marker: an 8×8 hollow square; ongoing = filled orange square + ink bold text.
- ≤720px: image on top at `16 / 9`.

### Awards & certificates
- Awards: ledger rows `4.5rem condensed date | content`, hairlines, an ink-ruled subheading on top.
- Certificates: grid `repeat(auto-fill, minmax(190px, 1fr))`, gap 16px. Card = white, 1px border, image area `4 / 3` on white with `object-position: top`, caption 12px padding, 600. Clicking opens a modal / zoom.

### Activities, talks, contact
- Talks: horizontal cards `180px thumbnail | info`, max-width 760px; small muted condensed badge, `--text-md` title, meta rows with small icons, cobalt action link.
- Reviewing/service: a ledger with `13rem heading | list` rows.
- Contact: cards in `repeat(auto-fit, minmax(300px, 1fr))`, each `40px icon tile | label + value | 44px copy button`. Label small muted, value `--text-md` 600. Below: a map + location panel grid `1.7fr | minmax(260px, 1fr)` inside one bordered box; panel has a semi-wide eyebrow, title, address under a hairline, and buttons at the bottom.

### Footer
`border-top: 1px solid var(--border-color)`; inner `max-width: 1240px`, `padding: 24px var(--gutter)`, `--text-sm`, copyright in muted text. On ≥1200px the social icons live in a **floating vertical toolbar** fixed to the right edge, vertically centred: white, 1px border, 38×38 square cells separated by hairlines, each icon in its brand colour, filled with that colour on hover (white or ink icon). Below 1200px those icons sit as a row in the footer.

## 7. Components

**Buttons**
```css
.btn {
  display: inline-flex; align-items: center; gap: 8px;
  min-height: 44px; padding: 10px 18px;
  border: 1px solid var(--border-strong); border-radius: 2px;
  background: transparent; color: var(--text-primary);
  font-size: var(--text-base); font-weight: 600; line-height: 1.2; text-decoration: none;
}
.btn:hover { background: var(--text-primary); color: var(--bg-primary); }
.btn-primary { background: var(--text-primary); color: var(--bg-primary); }
.btn-primary:hover { background: var(--accent); border-color: var(--accent); color: var(--bg-secondary); }
```

**Chips / tags:** `padding: 3px 9px; border: 1px solid var(--border-color); border-radius: 2px; background: var(--bg-secondary); font-size: var(--text-sm); font-stretch: 80%; font-weight: 500;` in a wrapping flex row with 6px gaps.

**Cards (generic):** `background: var(--bg-secondary); border: 1px solid var(--border-color);` → hover `border-color: var(--border-strong)`. No radius beyond 2px, no shadow.

**Lists / ledgers:** container `border-top: 1px solid var(--border-strong)`, rows `border-bottom: 1px solid var(--border-color)`, hover fill `--bg-secondary`.

**Inputs:** min-height 40px, 1px border, 2px radius, white background, ink text, muted placeholder, ink border on hover, leading muted icon at 12px.

**Modals:** overlay `var(--overlay)`; panel max-width 860px, white, **1px ink border**, `box-shadow: var(--elev-3)`, padding `clamp(24px, 4vw, 48px)`. Square 44×44 close button top-right (fills ink on hover). Title semi-wide `--text-2xl` 750. Facts table with ink rule on top and `8.5rem | 1fr` rows. Numbered steps with condensed counters. Callout boxes: `--bg-tertiary` with a 3px green left border.

**Scroll-to-top:** fixed bottom-right, 44×44 square, white with ink border, fades in after scrolling, fills ink on hover.

**Image placeholders:** `--bg-tertiary` with a centred muted icon.

## 8. Responsive breakpoints

| Width | Change |
|---|---|
| ≥1200px | Social icons float as a vertical toolbar on the right edge |
| <1380px | Secondary header buttons drop their text labels (icon only) |
| <1180px | Nav folds into a full-screen menu sheet; header 56px; container top padding 32px |
| <960px | Interests/visual, highlights, stats, skills columns, sidebars and map grids stack to one column; sidebars become horizontal scrolling tab strips with orange underline |
| <900px | Publications sidebar becomes a sticky strip with a collapsible "Filters" panel |
| <720px | Hero stacks; project plates put the image on top (16:9); timeline logos shrink to 64px; date columns stack above content; news rows hide their icon column |
| <560px | Stats go to 2 columns; highlight thumbnails 104px; contact icons hidden |

Always: no horizontal page scroll, 44px minimum touch targets, `--gutter` side padding.

## 9. Do / Don't

**Do**
- Use hairlines and whitespace to separate content; use an ink rule to start a list.
- Put dates, counts and numbers in condensed tabular figures.
- Use wide stretch for titles so they feel like drawing title blocks.
- Keep both themes fully working, with every colour coming from a token.
- Keep text justified in paragraphs; keep headings left-aligned.
- Add print styles: hide header, floating icons and background pattern; covers print as plain black titles.

**Don't**
- No rounded cards, pill buttons, gradients on components, glassmorphism, neon glows or drop shadows on cards.
- No second typeface. No ALL-CAPS tracking-heavy labels.
- No hover lifts, scale effects, parallax, typing effects, particle backgrounds or scroll reveals.
- Don't use orange for decoration or blue for big filled buttons.
- Don't add colours outside the palette (except brand colours on social icons and the category hues `--c0` to `--c8` for tags and charts).

## 10. Acceptance checklist

- [ ] Archivo variable font loads with working width axis (titles visibly wider, dates visibly narrower).
- [ ] Light theme looks like ink on pale grey paper; dark theme looks like a navy blueprint; toggle persists across reloads with no flash.
- [ ] Contour-line background and soft washes visible but subtle; fixed while scrolling.
- [ ] Sticky white top bar with an orange underline under the active tab.
- [ ] All corners 2px; no card shadows; hover only changes border/fill colour.
- [ ] Every inner page has the dark photo cover with a large white wide title.
- [ ] Lists use ink top rule + hairline rows + condensed date column.
- [ ] Layout holds at 375px, 720px, 960px, 1180px and 1440px with no horizontal scroll.
- [ ] All existing content and features of my site still work.
