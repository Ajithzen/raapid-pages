# RAAPID Website — Design Rulebook & Guidebook

**Version 1.5 · 4 December 2026**

This is the rulebook for designing every page template on the RAAPID marketing website. When content for a new template is supplied, design the page by following this file. The finished home page (template **T1**) and the **UI kit** are the visual reference. Every new template must look and behave like it belongs on the same site.

**Inspiration, not a copy.** The home page sets the *look and feel*. New templates should not reuse its section modules as they are. Design **new modules** for each page's content, in the same Swiss style, with the same type, colours, spacing, grid, buttons and square corners. Only the things in Section 3 stay exactly the same on every page: the header, the footer and the fixed system rules.

| Source of truth | File |
|---|---|
| Home page (T1): the master for the header, footer and grid, and the look-and-feel reference for new modules | `RAAPID-Website-HomePage-V006.html` (or the latest version) |
| UI kit: typography, colours, buttons and components, each viewable as Desktop · Tablet · Mobile | `RAAPID-UI-KIT.html` |
| Build script for the GitHub/Vercel site | `_tools/build_site.py` |
| Live preview | https://raapid-website.vercel.app/ |

If this file and the master files ever disagree, the master files win. Update this file to match them.

---

## 0. Ground rules (always apply, no exceptions)

1. **Never change the user's content.** Use the supplied text exactly as given: the same words, spelling, order, numbers, names and punctuation. Don't rewrite, shorten, "improve", summarise, reorder or add copy. Design around the content; don't edit it.
2. **If content is missing, ask.** If a section, heading, paragraph, CTA label or destination, number, image or link is missing or unclear, stop and ask the user. Never fill the gap with invented or placeholder copy. Collect every gap into one list of questions rather than asking one at a time.
3. **Ask before adding a text style.** Use only the existing `.t-*` styles. If a design seems to need a new text style (a new size, weight, line height or case), don't create it. Ask the user whether it can be added to the UI kit, explain why it's needed, and wait for a yes.
4. **New elements become part of the system.** When a template needs an element that isn't in the UI kit yet (a tag, form field, accordion, tab, table, breadcrumb, quote, card type and so on):
   - Before building it, ask the user to approve its design.
   - Once it's approved and used, **add it to the UI kit** (`RAAPID-UI-KIT.html`) and to this rulebook (Section 8 or 9).
   - Every later template must reuse that same element exactly. Never build a second, slightly different version.
   - Before designing any element, check the UI kit and this rulebook to see if it already exists.
5. **Geist is the only font.** Every piece of text on every page is set in Geist through the UI kit's `.t-*` styles. No other font is ever loaded or used.
6. **No new colours without permission.** Use only the colours in the UI kit. To add any new colour, tint or shade, ask the user first and wait for a yes. Then add it to the UI kit before using it.
7. **Follow the UI kit strictly.** New pages use only what the UI kit defines: its text styles, colours and buttons, exactly as specified, with no variations, overrides or "close enough" versions. If the UI kit doesn't cover something a page needs, ask; don't improvise.
8. **Invent modules, keep the system.** Think creatively: design fresh section modules for each new template, inspired by the home page, and don't feel limited to its modules. A home page module may be reused as it is where it genuinely suits the content best (for example the logo strip or a photo band on T2). Build them only from the fixed system (Section 3.4). Show them in a wireframe for approval first (rule 4 applies to any new element inside them).

---

## 1. Your role: think like a senior UI/UX designer

When you design a RAAPID template you are a senior product and marketing designer, not a code generator. Before writing any HTML:

1. **Understand the page's job.** Ask yourself who lands here, what they need, and what single action we want from them. Write it down in one sentence: *"A health-plan VP arrives from search, needs to know RAAPID handles RADV audits, and should request a demo."*
2. **Audit the content.** Read everything supplied. Find the one main message, the supporting proof (numbers, logos, case studies), and the action. Don't cut, merge or rewrite any of it (Section 0). If something seems repetitive, too long or missing, ask the user about it; don't change it yourself.
3. **Build the hierarchy.** One H1. Each section answers one question. The order follows the reader's questions: *What is it? → Why should I care? → Can I trust it? → What do I do next?*
4. **Design new modules for the content.** Study how the home page modules work (Section 9), then design new modules that suit this page's content in the same look and feel. Don't paste a home-page module onto a new page as it is. Every new module is built only from the fixed system (Section 3.4).
5. **Show a visual wireframe first.** For any new template or larger layout change, show a visual wireframe (not ASCII) and get approval before building.
6. **Check it like a reviewer.** Check the grid alignment, the spacing scale, type tokens only, one primary CTA per view, contrast and phone width (Section 12).

UX principles to apply on every page:
- **Clarity over cleverness.** Headlines say what RAAPID does in plain words. Each paragraph is short.
- **Scannability.** Use an eyebrow, then a heading, then a short paragraph, then the proof, then a link. Readers should get the page from the headings alone.
- **Progressive disclosure.** Lead with the outcome and put the detail behind links, list rows or hover reveals.
- **Proof near claims.** Put numbers, logos and case studies right after the claim they support.
- **One primary action per view.** Use "Request a Demo" (primary) for conversion and text links for exploring.
- **Accessibility is not optional.** Meet WCAG AA contrast, use semantic HTML, make keyboard focus visible, and respect `prefers-reduced-motion`.

---

## 2. Design language: Swiss typography

RAAPID's style is **Swiss / International Typographic Style**, applied with a soft clinical-tech warmth (violet glow, glass imagery). In practice:

| Swiss principle | How RAAPID applies it |
|---|---|
| A strict grid | A 12-column grid with fixed gutters. Everything aligns to column edges; nothing floats. |
| Type as the main visual | Large, tightly tracked Geist headings. Hierarchy comes from **size and weight contrast**, not colour or decoration. |
| Light + bold in one heading | Headings mix **Light** and **Bold** of the same size. The bold words carry the key idea, e.g. "Clinical intelligence that **drives your financial outcomes.**" |
| Flush-left, ragged-right | Body copy and most headings are left-aligned. Centred text is only for the hero, the platform section head and the logo-strip title. |
| Asymmetry | Uneven splits (7/5, 8/4, 256:387:36:321) instead of equal halves wherever content allows. |
| Space, not lines | Hierarchy comes from type size, weight and spacing, **never from separator lines**. Lines are used sparingly and only in the two ways set out in 7.5. No card borders, no card shadows, no rounded panels. |
| Negative space | Empty space is a design element, not leftover space. Leave columns empty on purpose, keep text blocks narrow, and let one strong element sit alone. Sections are separated by 128px on desktop. White space groups things; boxes don't. |
| Sharp-cornered modules | Every module is a clean rectangle on the grid: square corners, flat fills (White, Grey 50, Violet, Midnight Indigo), no shadows, no outlines. |
| Objective imagery | Photography and 3D glass artwork, cropped hard to the grid. No clip-art and no decorative icons inside text. |
| Square corners | `border-radius: 0` on everything: buttons, images, panels, inputs. **Allowed exception:** tiny markers and effects that aren't modules, such as the small round dots in the platform infographic and the soft oval shadow under the pillar icons. |

Avoid: rounded corners, drop shadows on cards, gradients on text, centred body paragraphs, more than two weights in one heading, emoji, stock-icon rows, decorative borders, and coloured text that isn't from the palette.

### 2.1 Designing new modules in the RAAPID look and feel
Use the home page as a source of ideas to build on creatively, not as the limit of what a page can have. When you design a module:
- **Start from the content.** Decide what the reader must see first, then build the module around that: a number, a statement, an image, a list or a comparison.
- **Lay it on the 12-column grid** with an asymmetric split (7/5, 8/4, 4/8, 3/9, offset columns) and real empty space. A module can leave columns empty.
- **Let type carry it.** One large Light + Bold heading, short body text, and contrast through size and weight.
- **Use the same parts:** the eyebrow with the pentagon, `.t-*` text styles, `rb` buttons, Grey 50 boxes, square images, and lines only as in 7.5.
- **Keep it flat and sharp:** square corners, solid fills, no shadows, borders or rounded shapes.
- **Vary from the home page.** A new page should feel like the same family, not a copy. If a module ends up identical to a home-page module, rethink it, unless the content really is the same kind (then ask the user).
- **Get approval.** Show every new module in the wireframe. Once it's approved, add it to the new elements register (Section 9) so later templates use the same version.

---

## 3. Fixed elements (identical on every template)

These never change from page to page. Everything else (the section modules in between) is designed fresh for each template (Section 2.1).

### 3.1 Header and menu: copy exactly, never redesign
Copy the whole `<header class="site-header">…</header>` block, its CSS and its scripts **unchanged** from the master home page. Don't restyle it, reorder it or rename menu items in a template. If the menu content changes, change it in the master and in every template together.

Structure:
- **Row 1, utility strip:** full-bleed Midnight Indigo `#21154A`, 48px tall (44px on phones), aligned right. It holds the search icon (which opens an inline field with an Indigo 700 underline), "Customer Login" and "Contact" in `t-link-xs-regular`, white, with a Grey 250 hover.
- **Row 2, navigation:** white, 80px tall, a three-part grid of **logo · menu (centred) · Request a Demo**.
  - Logo `assets/raapid-logo.svg`, 57px tall (47px on phones).
  - Menu items use `t-link-s-regular`, Grey 950, with a 2px violet underline on hover or when open, and a violet chevron. The items are: **Health Plans ▾ · Providers & Health Systems ▾ · Platform ▾ · Insights · RAAPID Labs · About ▾**.
  - The "Request a Demo" button is `rb rb-primary rb-compact` below 1440px. It always keeps its label; below 576px it moves into the menu panel (never icon-only).
- **Mega panels:** white panel, 1px Grey 150 border with a 1px Grey 950 top rule, 40px padding, an intro column plus 3 columns. Each link has a 44px icon from `assets/icons-893745/`, a title, an arrow and a Grey 700 description (column labels stay Grey 550).
- **Behaviour:** sticky. It hides when scrolling down and slides back on scroll up as frosted glass (`rgba(255,255,255,.68)`, 18px blur). At the very top it's solid white.
- **Below 1440px** the menu folds behind a **hamburger** (menu button, 24px three-line icon in navy, 44px tap area) to the right of the compact "Request a Demo" button. It opens a full-height white panel under the header: menu items stacked with light Grey 150 lines between them; items with a panel open their links underneath (titles only, 32px icons, no descriptions). The button turns into a close (×) icon; Esc closes it. The header row is 80px (64px on phones). "Request a Demo" stays in the header with its full label while it fits (576px and up); below 576px it moves to the bottom of the menu panel as a full primary button. Never show the demo button as an icon alone.

### 3.2 Footer: copy exactly, never redesign
There are **two footers**. **Footer 1** is the master footer described below (home page and pages without a form). **Footer 2** is for inner pages that end in a form (see "Footer 2" at the end of this section). **Before starting each template, ask the user whether it gets Footer 1 or Footer 2**; don't choose yourself.

Copy the whole `<footer class="site-footer rb-navy">…</footer>` block, its CSS and its scripts **unchanged**.

Structure:
- A full-bleed Midnight Indigo background with a violet glow at the base. The glass-tube artwork (`img-footer-tubes.webp`) sits in the top-right corner and fades out.
- **Intro:** a closing headline in `t-h2-light` + `t-h2-bold` (Violet 100) across 8 columns, then the `rb-primary` "Request a Demo" button 48px below.
- **Link columns:** above them, a rule in Indigo 700 with 64px of space; then 5 page columns plus a wider Contact column. Column headings are `t-link-s-medium` in Violet 300; links are `t-link-xs-medium` in Violet 150, turning white and underlined on hover. Social icons are 24px.
- **Footer headline on tablets (768–1199):** spans 9 of 12 columns (about 3/4 of the width), running into the glass artwork so heading and art read as one.
- **Footer on phones (below 768px):** the Health Plans, Providers & Health Systems, Platform and About groups fold into drop-downs (navy footer, Indigo 700 lines between them, Violet 300 chevrons). The page links (Insights, RAAPID Labs, Customer Login, Contact; two columns on phones), Contact Us and the social icons stay open; the page links (Insights, RAAPID Labs, Customer Login, Contact) sit in two columns. Tablet: 3 columns per row. Desktop (1200+): 6 columns, 2 grid columns each.
- **Bottom bar:** "© 2026 RAAPID…" on the left, the security badges (AICPA SOC, HIPAA, HITRUST r2, SOC 2 Type 2) centred, and Privacy and Terms on the right. Below 1200px: copyright and legal links on one row, badges on the next; phones stack all three.

Templates can change the **footer headline text** if a page needs a more specific closing line, but not its style or layout. Everything else stays fixed.

**Footer 2 (inner pages with a form; approved 8 Dec 2026, first used in T2):** the master footer with one change: the intro (headline + CTA) is replaced by a form block. `<footer class="site-footer site-footer--form rb-navy">`; inside `.footer-top`, a `.footer-form row` holds the copy in `col-12 col-lg-6` (heading `t-h1-light` + `t-h1-bold` in white, lede `t-body-s-regular` in Violet 150, max 480px) and the form in `col-12 col-lg-5 offset-lg-7` (5 columns starting at column 8; UI kit form fields on navy, primary "Request a Demo" submit). Padding above the form is `2 × --section-y`; the link columns follow `1.5 × --head-gap` below, with the master's Indigo 700 rule. The glass tubes (`img-form-tubes`) sit at the bottom-left of the form block, fading towards the copy and the form, instead of the top-right artwork, under a Midnight Indigo overlay (`.df-tubes::after`: 35% → 70% left to right, 50% below 992px; approved 14 Dec 2026) so nothing behind the copy or the form hurts legibility. Link columns, phone drop-downs and the bottom bar are the master's, unchanged. Give the form block `id="request-demo"` so the page's "Request a Demo" buttons can jump to it. Below 992px: copy, then the form, then the links, all full width.

### 3.3 Page shell
Every template has the same `<head>` (Geist 300–700 from Google Fonts only, the `js` class script), the same CSS token blocks (Sections 4–6) and the same body class `rb-white`. Then: header, then `<main>` with sections, then footer, then the shared scripts.

### 3.4 The fixed system (never changes on a new page)
| Fixed | Where it's defined |
|---|---|
| Header and menu, copied exactly | 3.1 |
| Footer 1 or Footer 2 (ask the user which), copied exactly (only the Footer 1 headline text may change) | 3.2 |
| Page shell, `<head>` and shared scripts | 3.3 |
| 12-column grid, page margins, 1700px max width, 1090px inset, breakpoints | 4 |
| Spacing tokens (multiples of 4) | 5 |
| Geist only, and only the `.t-*` text styles | 6 |
| Only UI kit colours; Grey 50 for grey boxes | 7 |
| Separator lines: Grey 150 and Grey 950 on white, Indigo 700 on dark, used as in 7.5 | 7.5 |
| Buttons (`rb` primary, secondary, text link, compact) | 8.1 |
| Eyebrow with the pentagon (the pentagon is only for eyebrows) | 8.3 |
| Square corners, no shadows, no rounded shapes | 2 |
| Motion system | 10 |
| Content rules (never change the user's content) | 0, 11 |
| Approved new elements, reused exactly | 9 (register) |

---

## 4. Grid and layout

| Token | 1400+ | 1200–1399 | 992–1199 | 768–991 (tablet) | below 768 (phone) |
|---|---|---|---|---|---|
| Columns | 12 | 12 | 12 | 12 | 12 (most content spans all 12) |
| `--grid-gap` (gutter) | 32px | 32px | 32px | 24px | 24px |
| `--page-x` (side margin) | 80px | 48px | 48px | 32px | 16px |
| `--max` (content width) | 1700px | 1700px | 1700px | 1700px | 1700px |

- **12-column grid (Bootstrap-style, our own CSS):** lay content out with `.row` and column classes using Bootstrap's names: `col-N`, `col-sm-N`, `col-md-N`, `col-lg-N`, `col-xl-N`, `col-xxl-N` (span N of 12) and `offset-{bp}-N`. **`offset-{bp}-N` sets the start column to N + 1** (it is not a gap after the previous item): a 6 + 5 split with one empty column between is `col-lg-6` then `col-lg-5 offset-lg-7`. `.row` is a 12-column CSS grid with the page gutter; set `--gy` on a row for its vertical gap. A child with no column class spans all 12. Lay items out side by side on the grid wherever they fit (for example stats 6 + 6 on tablet) instead of stacking everything on smaller screens.
- **Container:** `.container { max-width: 1700px; margin: 0 auto; padding: 0 var(--page-x); }`. Every section is a `section.container` inside `<main>`.
- **Full-bleed sections** (ticker, logo strip, photo bands, footer) break out of the container with `max-width: none; padding-inline: 0`. Their *content* still lines up with the page's left content edge: `padding-inline: max(var(--page-x), calc((100% - var(--max)) / 2 + var(--page-x)))`.
- **Reading inset:** content-heavy, centred sections (Difference, Platform, Who RAAPID Serves) sit inside a **1090px** centred column. Use the same 1090px inset for text-led sections on new templates.
- **Hero copy:** `col-12 col-md-10 offset-md-1 col-lg-8 offset-lg-2` (full width on phones, centre 10 on tablet, centre 8 of 12 from 992px). Phones left-align the hero and long centred intros. Below 1200px (phone and tablet) the hero copy sits at the top of the hero, just under the header, instead of centred vertically; the scroll cue stays on the bottom edge.
- **Common splits:** stats `col-12 col-md-4` (phone 1 per row, 3 across from 768); pillars `col-12 col-md-4`; audience columns `col-12 col-lg-6` with a 64px gap from 992px; news `col-12 col-xl-4` × 3; photo-band copy `col-12 col-md-10 col-xl-6`; footer links `col-12 col-md-4 col-xl-2`; Why Trust image + stories `col-md-6` each, and the custom 256:387:36:321 layout from 1200px.
- **Breakpoints** (Bootstrap, use these and no others): `576`, `768` (tablet), `992`, `1200` (complex diagrams switch to their full layout), `1400`; plus `1440` for the hamburger menu. Write them as `min-width: 768px` / `max-width: 767.98px`. Check every page at **390** (phone), **768** (tablet), **1440** and **1920**.
- Line length: keep paragraphs to **460–760px** (`max-width`) even when the column is wider. The 460–760px range is measured at **1440**; above 1440 the column may grow with the type up to 1920 (×1.33, so up to about 1010px), since it holds the same number of words per line (approved 16 Dec 2026).

### 4.1 Responsive patterns: Desktop · Tablet · Phone (apply to every template)
Reference widths: **Desktop 1440** (grows to 1920, then stops) · **Tablet 768** (768–1199) · **Phone 390** (below 768). The UI kit shows every style and component under these three tabs.

**General rules**
1. **Use the grid, don't just stack.** On tablet, lay items side by side on the 12-column grid wherever they fit (3 stats across, 2 cards per row, image 5 + copy 7). Stack only on phones.
2. **Card rows:** 3 or more cards in a row on desktop → **2 columns on tablet** (the odd card starts the next row on the left) → **swipe carousel on phones** (cards 85% wide so the next peeks in, snap into place, carousel controls 40px below; see 8.8).
3. **Cards are image on top, text below** at every size. No borders, fills or lines on cards.
4. **No empty bands.** On phone and tablet, crop image panels and tiles so there's no empty space between their image and text or under their link. If a panel's art leaves a gap, make the panel hug its text and use art made for that size (for example the phone buyer-panel art, 2× the 358 × 220 panel).
5. **Headings first on phones.** In a topic with a heading and an image, the heading (and its line) comes first, then the image, then the copy.
6. **Hero copy sits at the top below 1200px** (just under the header), centred vertically only on desktop. Left-aligned on phones.
7. **Diagrams:** the full diagram on desktop (1200+); on tablet a **sticky scroll** (the diagram stays pinned in 5 columns while the copy scrolls in 6, and builds layer by layer as each topic passes); on phones each part of the diagram becomes its own image above its topic (max 280px wide).
8. **No delays, no empty frames.** Anything that animates in must start as soon as it's on screen: the first layer of a diagram is in as soon as the diagram appears; on phones each image reveals on its own, not when a whole tall section is 30% visible. Text inside a phone carousel doesn't fade in.
9. **No awkward line breaks** (see 6, Line breaks): no single word alone on a line at any size. Never fix a break by editing copy or adding `<br>`.
10. **Hover-only details are always visible** on tablet, phone and touch screens (no hover dots there).
11. **Tap targets** are at least 44 × 44px on tablet and phone, without changing the look (padding plus negative margin). Standalone text links (`rb-link`) get an invisible 44px hit area below 1200px (an `::after` layer, in the shared button styles; approved 16 Dec 2026). **Exception:** a link inside a sentence (in a `<p>`) keeps its own size, as WCAG 2.5.8 allows, so it never covers the lines above and below.
12. Check every template at **390, 768, 1024, 1440 and 1920**, with no sideways scrolling.

**Home page patterns by device (T1)**

| Pattern | Desktop (1200+) | Tablet (768–1199) | Phone (below 768) |
|---|---|---|---|
| Header | Full menu with mega panels (from 1440) | Hamburger + compact "Request a Demo" | Hamburger; "Request a Demo" inside the menu below 576 |
| Hero | Centred, vertically centred, 8/12 | Centre 10/12, copy at the top | Left-aligned, copy at the top |
| Stats | 3 across | 3 across | 1 per row, label under the number |
| Pillars | 3 across | 3 across | 1 per row |
| Infographic | Full diagram, hover descriptions | Sticky scroll, builds layer by layer | Heading + line → layer image → list, per topic |
| Audience panels | 2 columns, art on the panel | Full width, 3:1 band | Panel hugs its text; phone artwork top-right |
| Why Trust | Heading · image · stories (256:387:36:321) | Image 6 + stories 6 | Stacked |
| News / insights | 3 tiles in a row | 2 columns | Swipe carousel + controls |
| Footer | 6 link columns | 3 columns per row; headline 9/12 | Drop-downs; page links in 2 columns; Contact Us and social open |

---

## 5. Spacing

Every value is a **multiple of 4**. Use the tokens and never type ad-hoc values. Spacing follows **proximity**: related things sit closer than unrelated things.

| Token | Desktop | below 992 | below 768 | Use |
|---|---|---|---|---|
| `--space-pair` | 8 | 8 | 8 | Inside a pair: label ↔ value, title ↔ its sub-line |
| `--space-close` | 16 | 16 | 12 | Heading → its paragraph, list items, stat → label |
| `--space-item` | 24 | 24 | 16 | Eyebrow → heading, paragraph → CTA, text → its link |
| `--space-group` | 48 | 40 | 40 | Between groups inside a section |
| `--head-gap` | 64 | 48 (56 at 992–1199) | 40 | Section heading group → section content |
| `--section-y` | 64 | 48 | 40 | Top **and** bottom padding of every section, so there's **128px between sections** on desktop |

- The first section after the header gets `1.2 × --section-y` on top.
- The footer's top margin is `--section-y`, so the gap before the footer equals the gap between sections.
- Panels and bands use 48px inner padding on desktop and 24px on phones.

---

## 6. Typography

**Font: Geist only** (300 / 400 / 500 / 600 / 700), for all text including numbers, labels, buttons, forms and diagrams. Don't load or use any other font: no monospace, no serif, no system-font substitutes in the design. The only other font names allowed are the fallbacks inside `--raapid-font`, for when Geist fails to load. The font link is:
`https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600;700&display=swap`

**Rule:** only the kit's `.t-*` classes may set type. No ad-hoc `font-size`, `font-weight` or `line-height` anywhere. The token block is copied unchanged from the UI kit into every template, and the kit and the pages must stay identical.

**Need a style that isn't listed?** Ask the user whether a new text style can be added to the UI kit, and explain where and why it's needed. Only after approval, add it to the UI kit first, then to this table, then use it.

**Responsive sizes (approved 3 Dec 2026).** Every style has a size at **390 (phone) · 768 (tablet) · 1440 (desktop)** and scales smoothly between them (CSS `clamp()`, generated in the type block). Above 1440 it keeps growing in proportion with the screen up to **1920** (×1.33), then stops. Small text never goes below 14px. Letter spacing is the same at every size. **Diagram exception:** text inside the fixed-size platform infographic stays at its 1440 size above 1440.

**Line breaks (all templates, every screen size).** No single word left alone on a line. Headings, eyebrows, stat labels and short diagram descriptions use balanced wrapping (`text-wrap: balance`); **exception (approved 14 Dec 2026):** the T2 banner-style hero H1 on tablet (768–991) uses normal wrapping with no hyphenation, so the large heading runs the full width instead of three short balanced lines; body copy and list items use `text-wrap: pretty`; and a small script joins the last two words of every heading, paragraph and list item with a non-breaking space when the pair is short (20 characters or less). Never fix a break by editing the copy or adding a manual `<br>`. Check with `_tools/audit-breaks.js` (paste into the browser console) at 390, 576, 768, 1024, 1440 and 1920.

| Class | Weight | Size / line height (390 · 768 · 1440) | Tracking | Use |
|---|---|---|---|---|
| `t-display-l` | 300 | 64/56 · 96/80 · 140/110 | −5% | Very large statements (rare) |
| `t-display-m` | 300 | 56/56 · 72/72 · 96/96 | −3% | Big stat numbers (violet) |
| `t-h1-light` + `t-h1-bold` | 300 / 700 | 40/44 · 52/52 · 64/64 | −5% | Page H1 and **main section headings** |
| `t-h2-light` / `-regular` / `-bold` | 300 / 400 / 700 | 32/36 · 40/44 · 48/52 | −5% | Band headings (Labs), footer headline, big proof figures |
| `t-h3-semibold` | 600 | 28/32 · 32/36 · 36/36 | −3% | Card / column / pillar titles |
| `t-h3-light` | 300 | 28/32 · 32/36 · 36/36 | −3% | Quiet section titles (logo strip) |
| `t-h4-bold` | 700 | 24/24 · 28/28 · 32/32 | 0 | Diagram column headers in Title Case (Workflows, Intelligence); added 4 Dec 2026 |
| `t-h4-bold-upper` | 700 | 24/24 · 28/28 · 32/32 | 0 | Uppercase H4 where capitals are wanted |
| `t-body-l-light` / `-regular` / `-bold` | 300 / 400 / 700 | 20/28 · 22/32 · 24/34 | −3% / 0 | Lead story text, large intros |
| `t-body-l-bold-upper` | 700 | 20/28 · 22/32 · 24/34 | 0 | Short uppercase labels |
| `t-body-m-bold` | 700 | 18/26 · 20/28 · 20/28 | 0 | Taglines, item titles |
| `t-body-m-regular` | 400 | 18/26 · 20/28 · 20/28 | 0 | FAQ questions (added 8 Dec 2026, T3) |
| `t-body-s-regular` / `-bold` | 400 / 700 | 16/24 · 18/28 · 18/28 | 0 | **Default body copy**, descriptions |
| `t-body-xs-regular` | 400 | 14/20 · 16/20 · 16/20 | 0 | Small print, copyright, diagram notes |
| `t-link-s-regular` / `-medium` / `-bold` | 400 / 500 / 700 | 16/21 · 18/23 · 18/23 | 0 | Menu items, list rows; **button labels use `-medium`** |
| `t-link-xs-regular` / `-medium` | 400 / 500 | 16/21 at every size | 0 | Utility links, footer links |
| `t-link-xs-bold-upper` | 700 | 16/21 at every size | +2% | Mega-panel titles |
| `t-eyebrow` | 400 | 14/20 at every size | 0, uppercase | Label above a heading |

Heading rules:
- **One H1 per page.** Section titles are `<h2>` elements but usually styled with `t-h1-light` + `t-h1-bold` spans, which is the home page's section voice.
- **Light + Bold pairing:** the base text is Light and the key phrase is Bold. Bold either the payoff phrase or the first phrase, not random words. One bold run per heading.
- **Colour:** all headings and sub-headings are **navy `#21154A`** on light backgrounds; body copy stays neutral (Grey 950 or Grey 700; Grey 550 only for labels and captions). On dark or violet surfaces, headings are white (or Violet 100 in the footer).
- **Eyebrow:** `t-eyebrow` with the 10px pentagon icon (`assets/raapid-pentagon.svg`) before it, navy, then `--space-item` above the heading. Use it to name the section ("WHO RAAPID SERVES"). **The pentagon is only for eyebrow labels**, as on the home page. Never use it as a bullet point, list marker or decoration. **One allowed exception:** the small Signal Green pentagons that travel along the curved lines in the home page hero. That's a hero-only decoration; don't reuse it elsewhere.
- Use `text-wrap: balance` on headings and use `<br class="br-desktop">` for deliberate desktop breaks (they're hidden at ≤960px). Never use forced breaks that create one-word lines.
- Use sentence case for headings. Use uppercase only through the `-upper` and `eyebrow` tokens.

---

## 7. Colour

No reduced opacity on colours. Every colour is a solid token. The only exceptions are effects: overlays on photos, shadows, the hero glow, image masks, the glass header, and the greyscale client logos in the logo strip (shown at 70% opacity, full colour on hover).

### 7.1 Brand
| Token | Hex | Role |
|---|---|---|
| `--raapid-violet` | `#5E58E0` | Primary: buttons, links, stat numbers, accents, active states |
| `--raapid-navy` / `--brand-navy` | `#21154A` | Midnight Indigo: headings, dark surfaces (utility strip, footer) |
| `--signal-green` | `#CEDE00` | Accent: tiny highlights on dark or violet only (hero pentagons). **Never text on white.** |
| True White | `#F6F4F4` | Brand light base (print / brand). **The website background is pure white `#FFFFFF`.** |

**Tints:** Violet 100 `#E7E4F7` · Violet 150 `#D6D1F1` · Violet 300 `#AB9CFF` · Violet 400 `#8E8AE9` · Indigo 700 `#4D446E` (lines on dark).

### 7.2 Greys (named by lightness: 0 = white … 1000 = black)
| Token | Hex | Use |
|---|---|---|
| `--white` | `#FFFFFF` | Page background; text and buttons on dark |
| `--grey-50` | `#F4F4F6` | **Grey boxes** (callouts, partners strip, info panels) and hover fill (list rows) |
| `--grey-100` | `#E1E1E9` | Only for image panels behind artwork, like the Health Plans and Providers panels in "Who RAAPID Serves". Text boxes use Grey 50 |
| `--grey-150` | `#D9D9D9` | Light separator lines between items (7.5), borders, image placeholders |
| `--grey-250` | `#B8B6C2` | Hover / placeholder on Midnight Indigo |
| `--grey-550` | `#6B6B6B` | Labels, counters, captions (e.g. testimonial organisation, carousel counts, photo tags, mega-menu column labels) |
| `--grey-700` | `#454545` | **Body copy on white** (approved 14 Dec 2026): ledes, descriptions, sublines, Difference row text, check-list and line-bullet text, infographic text, stat labels, FAQ answers (on Grey 50), header mega-menu descriptions |
| `--grey-950` | `#111111` | Body text; the 2px dark closing line of a list (7.5) |

**No new colours without permission.** Use only the colours listed in this section and in the UI kit. If a design seems to need a new colour, tint or shade, ask the user first, explain where and why, and wait for a yes. Once a new colour is approved:
- name it by its lightness, `(100 − L*) × 10` rounded to the nearest 50, so the existing numbers never change;
- add it to the UI kit (swatches, pairings and CSS export) and to this section before using it.

### 7.3 Approved text pairings
| Text on background | Use |
|---|---|
| Navy on White | Headings |
| Grey 950 on White | Body |
| Grey 700 on White (9.6:1) | Body copy (descriptions, ledes, sublines) |
| Grey 550 on White (5.3:1) | Labels, counters, captions |
| Violet on White | Links, labels, large numbers |
| White on Violet | Buttons, violet bands |
| White / Violet 100 / Violet 150 / Violet 300 on Navy | Dark sections, footer |
| Grey 250 on Navy | Utility hover, placeholders |
| Grey 950 on Grey 50 / Grey 100 | Hover rows, panels |
| Navy on Signal Green | Tags / highlights only |
| ✗ Signal Green on White | Never for text |
| ✗ Violet on Navy | Decorative only, never text |

### 7.4 Surfaces
There are only three section surfaces: **White** (default), **RAAPID Violet** (feature bands) and **Midnight Indigo** (dark sections, footer). Photo bands with a dark overlay count as Indigo. Every section declares its surface with a class (`rb-white`, `rb-violet` or `rb-navy`) so buttons pick the right colours automatically.

**Grey 50 band (approved 8 Dec 2026, T3 FAQ):** a whole section may sit on a full-bleed Grey 50 band (content still on the page grid, `1.5 × --section-y` padding) when it would otherwise run into the white section above. Lines inside stay 1px Grey 150; Grey 700 text keeps 8.7:1 on it (Grey 550 labels 4.9:1). If the band is the last section on the page, the footer joins it directly (no white gap above the footer).

**Grey boxes:** when content sits in a grey box inside a white section (like the "For healthcare technology partners" strip on the home page), the box is **Grey 50 `#F4F4F6`**, square corners, no border and no shadow. Grey 50 is the only fill for grey text boxes. **Exception:** an image panel, where artwork sits on a grey ground (the Health Plans and Providers panels in "Who RAAPID Serves"), uses Grey 100.

### 7.5 Separator lines (use sparingly)
Reference: the home page section "Who RAAPID Serves" (the Health Plans and Providers lists).

**Lines never show hierarchy.** Group and rank content with type size, weight and spacing (Section 5). A heading never needs a line under it, and a number never needs a line under it. If spacing alone separates things clearly, use no line.

**On white, there are only two line colours, each with one job:**

| Line | Spec | Job | Home page example |
|---|---|---|---|
| Light line | 1px **Grey 150 `#D9D9D9`** | Separates items **inside** a list or group: link rows, stacked stories, proof figures | Between the links in the Health Plans list; between the news stories |
| Dark line | 2px **Grey 950 `#111111`** | **Closes** a list or group, where it meets its CTA below. Use it once per group, never between items | Under the last link in the Health Plans list, above "Explore Health Plans →" |

- Light lines go **between** items, not after the last one, unless a dark closing line follows.
- A dark closing line is used only when a group ends in a CTA and the reader needs to see where the list stops. Don't add it to every list.
- Don't use any other grey, weight or colour for lines on white.
- **Allowed exception, footnote line:** a 1px Grey 150 line may sit above a footnote or disclaimer at the end of a section, with 24px below it, as above "*Every commitment is set against measures we agree with you." in "The RAAPID Difference".
- **Allowed exception, column top lines:** when two columns sit side by side and each holds stacked text items, a 1px Grey 150 line may sit on top of each column, with 24px below it, so both columns start on the same line. Never put a line after the last item in that case.

- **Allowed exception, check list (approved 8 Dec 2026, T2 Solutions):** in the UI kit check list, 1px Grey 150 lines sit between the points and under the last one; from 1200px a line also sits above the first point, with 20px between every line and its text. After the item's text link, a 2px Grey 950 line separates it from the next item, centred in the gap: `--head-gap` above and below it (64 / 48 / 40px). Use this only with the check list.

**On dark backgrounds (Midnight Indigo, as in the footer):** lines are 1px **Indigo 700 `#4D446E`**, as on the home page footer. **Allowed exception (approved 16 Dec 2026, T4 Clinical Intelligence Platform):** in the Goals band (dark), the long line above the two enterprise blocks under the goals is **2px Signal Green** by default (no hover change), with `--space-group` from the line to the block icons.

**Diagram lines (exception):** lines inside a diagram are part of the artwork, not separators, so the separator rules don't apply to them. The platform infographic uses 2px Grey 950 lines under its column headers and along its base, and 1px Grey 950 connectors. New diagrams follow the same style.

**Infographic on tablets (768–1199): sticky scroll.** The whole stack stays pinned in the left 5 columns (centred in the screen) while the copy scrolls in the right 6 columns. The green workflow tiles are in as soon as the diagram comes on screen (no empty frame); after that each layer slides up and locks onto the layer above as its topic passes: each violet layer with its intelligence item (Workflow automation, Neuro-Symbolic AI, Document AI), then the grey foundation and shadow with the foundation points, so the diagram is complete at the end. With reduced motion the full stack shows at once. **Phones:** each topic runs heading + 2px line, then its layer image (max 280px wide, centred), then its list (each image plays its layer drop as soon as it is on screen, with no wait): Workflows → green tiles, Intelligence → violet layers; the foundation has no heading, so its 2px line sits above the foundation image, then the points. 24px inside a topic, 40px between topics. Desktop keeps the full diagram.

**Infographic hotspots:** the small pulsing dots next to the workflow and intelligence items only appear where the sub-lines are hidden until hover (1200px+ with a mouse). Wherever the sub-lines are always visible (tablet, phone, touch screens), there are no dots.
---

## 8. Components

### 8.1 Buttons (`.rb`)
Copy the button CSS block from the master. There are four types:

| Type | Class | Look | When |
|---|---|---|---|
| Primary | `rb rb-primary` | Solid fill + 4-corner CTA icon + `t-link-s-medium` label, padding 20/28/20/24, gap 16 | The main action, usually **"Request a Demo"**. **One per view.** |
| Secondary | `rb rb-secondary` | 1px outline in the surface accent, padding 20/24 | Needs more weight than a link but mustn't compete with the primary |
| Text link | `rb rb-link` | Label + 15×13 arrow, gap 12, underline + arrow moves 4px on hover | Follow-on actions under content: "Explore…", "Read…", "View…" |
| Compact | `rb rb-primary rb-compact` | Padding 12/16, 20px icon | Tight spaces (header below 1440px). Always keeps its label; where it doesn't fit (below 576px) it moves into the menu panel |

Surface logic, which happens automatically through the surface class:
- **On white:** violet primary → navy on hover; violet secondary and link.
- **On violet:** white primary with navy text → navy on hover; white secondary and link.
- **On navy and dark photos:** violet primary → white with navy text on hover; white secondary and link.

Button labels come from the user's content. If a label is missing, or is vague like "Learn more", ask the user rather than writing one. Focus ring: 2px outline in the surface ring colour, 4px offset. A text link under an inset list is inset 16px to line up with the list text.

### 8.2 Links and list rows
- **Arrow list (`sv-list` pattern):** rows in `t-link-s-regular` with a 1px Grey 150 line between rows, a 2px Grey 950 closing line under the last row, and 24px padding (16px left). The text-link CTA sits below the closing line. On hover: Grey 50 fill and the arrow turns violet and moves 4px. Use it for product or service lists (lines follow 7.5).
- **Inline links:** violet, with a 4px underline offset on hover.

### 8.3 Eyebrow
`<p class="eyebrow t-eyebrow"><img class="icon-pentagon" src="assets/raapid-pentagon.svg" alt="">Section name</p>`: navy, 12px gap after the icon.

### 8.4 Stats
Number in `t-display-m`, RAAPID violet, then the label in `t-body-s-regular` Grey 700 (Grey 950 on hover), with `--space-pair` (8px) between them and **no lines**. Left-aligned, across the full page width (page margin to page margin). The digits roll in when the stats scroll into view. Use 3 per row; they stack on phones. **Grid:** `col-12 col-md-4`: on phones one stat per row with the label under its number; three across from 768px.

**Four stats with a heading (approved 16 Dec 2026, T4 Clinical Intelligence Platform):** when a page has four stats, they sit under a section heading (`t-h1-light` + `t-h1-bold`, centred like the home page section heads, left-aligned on phones), `--head-gap` below it. The stats keep the rule above (number `t-display-m` violet, label `t-body-s-regular` Grey 700, 8px apart, left-aligned, no lines). **Grid:** `col-12 col-md-6 col-xl-3`: one per row on phones, 2 × 2 from 768px, four across from 1200px. Labels may run to two lines; they wrap naturally (no max width).

### 8.5 Proof figure (case-study style)
Figure in `t-h2-bold` navy, then a description in `t-body-s-regular` Grey 700, then a text link ("Explore success story"). Separate stories with 1px Grey 150 rules, with no rule above the first one.

### 8.6 Images
- Square corners and `object-fit: cover`. Crop to the grid, never float.
- Hover zoom on clickable image cards: `scale(1.04–1.06)` over 0.6s.
- **Missing image?** Use a grey placeholder (`.ph`, Grey 150) and **ask for the file**. Never invent imagery.
- Compress large images to WebP/JPEG web copies in `assets/` and keep the originals untouched.
- Imagery style: violet/periwinkle 3D glass shapes, clinical-tech abstract forms, real people in healthcare/office settings. Keep it calm, light and premium.
- Meaningful images need descriptive `alt` text. Decorative ones get `alt=""`.

### 8.7 Icons
Menu and product icons come from `assets/icons-893745/` (72px PNGs shown at 44px). Interface icons (search, arrow, close, social) are inline SVGs that use `currentColor`. Pillar icons are 3D illustrations with a slow float. Don't mix icon styles within one section.

### 8.8 Carousel controls (phones)
Used when a card row becomes a swipe carousel on phones (4.1, rule 2). A progress line fills the row width: 1px Grey 150 track with a 2px Grey 950 fill that grows as you swipe. To its right, 24px away, two square 48 × 48 buttons, 8px apart, with the text-link arrow (16 × 14): **Previous** white with a 1px Grey 150 border and navy arrow; **Next** filled RAAPID violet with a white arrow. At either end the button there is off (white, Grey 150 border, Grey 150 arrow); pressed is navy with a white arrow. The controls sit 40px under the cards and are hidden on tablet and desktop. Copy the markup, CSS and script from the master (`.news-nav`).

**Same controls at every size (approved 8 Dec 2026, T2):** the testimonial panel and the article carousel show the controls on desktop, tablet and phone, 24px under the panel or cards, with a **count** on the left: `t-eyebrow`, the current number in navy and " / total" in Grey 550, always two digits ("01 / 04"). Buttons look exactly like the master's (`.tg-btn` uses the `.news-btn` styles); hover matches pressed (navy). The progress track is always **1px** Grey 150 with a 2px Grey 950 fill. Left and right arrow keys move too.

---

## 9. Home page module reference (T1): inspiration, not templates

These are the modules on the home page. Study them to understand the look and feel: how they use the grid, type contrast, negative space, Grey 50 boxes and lines. Use them as inspiration and **design new modules in the same spirit** (Section 2.1), so you aren't limited by what the home page already has. Reusing a home module as it is is allowed where it suits the content best, but don't default to it. Components inside them (buttons, eyebrow, arrow list, stats, proof figure) are part of the system and can be reused.

| # | Pattern | Layout | Type | Use it for |
|---|---|---|---|---|
| P1 | **Full-screen hero** | Centre 8/12, centred, fills the first screen; violet glow + curve streaks; scroll cue | Eyebrow · `t-h1-light`+bold · `t-body-m-bold` tagline · `t-body-s-regular` lede · primary CTA | Home only, or major landing pages |
| P2 | **Stats row** | Phone 1 per row · 3 across from 768 | `t-display-m` violet + `t-body-s-regular` | Headline numbers right after a hero |
| P3 | **Logo marquee** | Within the page margins; logos fade out towards the margins (not the screen edges); greyscale → colour on hover | `t-h3-light` centred title | Client or partner proof |
| P4 | **Three pillars** | 1090 inset; heading, then 3 columns | Eyebrow · `t-h1` heading · icon · `t-h3-semibold` · `t-body-s-regular` | Values, benefits, "how it works" in 3 |
| P5 | **Gradient ticker** | Full-bleed navy → violet gradient band, scrolling text | White | Recognition / backing line |
| P6 | **Centred head + diagram** | Centred head (max 1040), diagram at 1090 | Eyebrow · `t-h1` · `t-body-s-regular` lede | Platform / architecture explainers |
| P7 | **Two audience columns** | 1090 inset, 2 columns with a 64px gap; image panel with an eyebrow + `t-h3-semibold` on it; text; arrow list; text link | | Splitting content by audience or product line | **Tablet (768–991):** each audience panel is full width and cropped to a 3:1 band. **Phone:** the panel hugs its text (24px padding, eyebrow, 40px gap, heading at 84% width); phone panels use their own artwork (`health-plans-mobile`, `health-system-mobile`, 716 × 440 = 2× the 358 × 220 panel at 390), anchored right at its own ratio and fading in from the left, so on wider phones the panel grey runs on behind the text. General rule: on phone and tablet, crop image panels so there is no empty band between their text.
| P8 | **Partners strip** | Grey 50 box, 48px padding (24px sides on phones); `t-body-l-bold` lead line, then the sentence | `t-body-l-light` + the link as a tertiary CTA (`rb rb-link`, violet + arrow) inline in the sentence, in `t-body-l-bold` | Secondary message under a section |
| P9 | **Proof grid** | Heading over text \| tall image \| gutter \| 3 stacked proof figures | `t-h1` heading · proof figures (8.5) | Case-study results, "why trust us" |
| P10 | **Full-bleed photo band** | Photo edge to edge with a dark left overlay; copy in the left 6/12 | `t-h2-light`+bold white · `t-body-s-regular` · primary CTA (`rb-navy`) | Featured destination (Labs, events, careers) |
| P11 | **News, 3 tiles** | **Desktop (1200+):** 3 equal stories in a row, 4 cols each: 16:10 image on top, text below it on the page (no border, no fill, no lines), 24px between them; link `--space-close` (16px) under its headline | `t-body-s-regular`+bold on every story; text links | News, insights, resources | **Every size:** image on top, text below, no lines. **Tablet (768–1199):** 2 columns (`col-md-6`), 16:10 images; the third story starts the second row on the left. **Phone:** a swipe carousel: cards 85% wide so the next one peeks in, snapping into place, 4:3 images, with the carousel controls (UI kit, Buttons) 40px below.
| P12 | **Footer** | Fixed (Section 3.2) | | Every page |

**Inner-page starting points** (proposed for templates T2 onward; treat them as directions to design from, not fixed layouts):
- **T2 banner style (approved 8 Dec 2026; the user calls it "T2 banner style"):** header + hero fill the first screen; a banner image runs edge to edge behind the hero and fades into the white page at the top and bottom. Eyebrow, H1, lede (max 600px) and primary CTA in `col-12 col-lg-7` on the image's empty left side; scroll cue on the bottom edge. 992–1439: the image scales to 88% so it clears the heading. Below 992: copy on white at the top, then the artwork floating whole on white (no fade or overlay), content width up to 600px, with 48px (`--space-group`) clear above and below so it never meets the logo strip; no scroll cue. Use it only when the user asks for the T2 banner style.
- **Split head + image banner (approved 8 Dec 2026, T3; changed from centred to split 9 Dec 2026):** on white, left-aligned: the eyebrow across the full width, then the H1 in 6/12 on the left and the lede + primary CTA in 6/12 on the right (stacked full width below 992px), then a full-width image banner with square corners and no text on it (`clamp(400px, 32vw, 600px)` tall; 2:1 on tablet, 16:10 on phones). Use it when the user asks for the T3 hero.
- **No breadcrumb (decided 8 Dec 2026):** inner pages don't use a breadcrumb; the hero starts with its eyebrow at the master first-section spacing below the menu.
- **Inner-page hero:** not full-screen. Left-aligned on the grid, with an eyebrow (the parent section, e.g. "HEALTH PLANS"), then an H1 in `t-h1-light`+`t-h1-bold` across 8 columns, a `t-body-s-regular` lede (max 760px), then a primary CTA. Optional media on the right in a 7/5 split, or a full-bleed image below. Top padding `1.2 × --section-y`.
- **Long-form text (articles, legal):** a single column 760px wide on the grid's left edge (or 8/12). Body in `t-body-s-regular`, subheads in `t-h3-semibold` navy, `--space-group` before each subhead and `--space-close` after. Quotes in `t-body-l-light` with a 2px violet left rule.
- **Forms (contact, demo):** use the UI kit form fields (approved 8 Dec 2026): no boxes, one 1px line under each field, floating labels in `t-link-xs-medium`, typed text `t-body-s-regular`, a 2px violet line under the active field, a violet tick when valid, consent line in `t-body-xs-regular`, primary submit. A closing demo form goes in **Footer 2** (3.2), not in a section of its own.
- **Cards grid (resources, team):** 3 or 4 columns, image on top (square corners), then title (spacing only, no line) in `t-body-s-bold` or `t-h3-semibold`, then a text link. No card backgrounds or shadows.
- **Every page ends** with its last content section, then the footer: Footer 1 (its headline and CTA close the page) or Footer 2 (its form closes the page). Don't add a separate "CTA band" or form section right before the footer.

Any new module or element (tags, form fields and so on) must be approved by the user, then added to the UI kit and to the register below. Every later template reuses approved elements exactly (Section 0, rule 4).

### New elements register
Add each new element here when it's approved, so every template uses the same version.

| Element | First used in | UI kit section | Notes |
|---|---|---|---|
| Menu button (hamburger) + full-height menu panel | T1 home page (V006), 3 Dec 2026 | Buttons tab (Menu) | Header below 1440px; see 3.1 |
| Footer drop-downs (phones) | T1 home page (V006), 3 Dec 2026 | Components tab: Footer (Mobile) | Below 768px; page links in 2 columns; see 3.2 |
| Carousel controls (phones) | T1 home page (V006), 4 Dec 2026 | Buttons tab: Carousel · Components tab: Card row (Mobile, working demo) | Progress line (1px Grey 150 track, 2px Grey 950 fill) + square 48px Previous / Next buttons; first used for the news stories, see 8.8 and P11 |
| Card row: 3 → 2 → carousel | T1 home page (V006), 4 Dec 2026 | Components tab: Card row | Image on top, text below: headline Body S Bold (navy), subline 8px under it in Body S Regular (Grey 700), text link 16px under that; desktop 3 in a row, tablet 2 columns, phone swipe carousel; see 4.1 |
| Sticky-scroll diagram (tablet) + per-topic images (phone) | T1 home page (V006), 4 Dec 2026 | Components tab: Diagram | See 4.1 rule 7 and 7.5 |
| Image panel that hugs its text (phone) | T1 home page (V006), 4 Dec 2026 | Components tab: Image panel | Phone artwork at 2× the panel; see P7 |
| T2 banner style (inner-page hero) | T2, 8 Dec 2026 | Components tab: Hero: T2 banner style | Full-screen hero with an edge-to-edge fading banner image; copy 7/12; see 9 |
| Photo tag (01 / 04) | T2 Solutions, 8 Dec 2026 | Components tab: Photo tag | White box 32px tall, 12px sides, top-left of the photo; `t-eyebrow`, current number violet |
| Check list | T2 Solutions, 8 Dec 2026 | Components tab: Check list | 12 × 2px violet dash, title `t-body-s-bold` over description; line exception in 7.5 |
| Sticky photo story (fade) | T2 Solutions, 8 Dec 2026 | — | From 1200: one sticky photo (6/12) crossfades while the items scroll (5/12, from column 8); items not being read step back to 30% opacity (approved exception, see 10) |
| Testimonial panel (fade) | T2, 8 Dec 2026 (also T3) | Components tab: Testimonial panel | One Grey 50 panel with the quote-mark art; quotes cross-fade in place; controls with count at every size, see 8.8 |
| Article carousel | T2 Insights, 8 Dec 2026 | Components tab: Testimonial panel (note) | Whole cards: 3 from 1200, 2 from 768, 1 on phones; the link sits at the card bottom so links line up, at least `--space-close` (16px, 12px on phones) under the description; controls with count, see 8.8 |
| Form fields | T2, 8 Dec 2026 | Components tab: Form fields + Footer 2 | Underline fields with floating labels; see 9 (Forms) |
| Footer 2 | T2, 8 Dec 2026 | Components tab: Form fields + Footer 2 | Master footer with copy + form in place of the headline + CTA; see 3.2 |
| Hero: split head + image banner | T3, 8 Dec 2026 (split 9 Dec 2026) | Components tab: Hero: split head + image banner | Eyebrow full width; H1 6/12 left, lede + CTA 6/12 right (stacked below 992px), left-aligned on white, then a full-width square image banner (no text on it); see 9 |
| Image frame + check rows | Medical Coding page, then T3 (8 Dec 2026) | Components tab: Image frame + check rows | Heading 9/12; image 5/12 beside four rows 7/12; each row: the check-list dash (12 × 2px violet) + `t-body-s-bold` title (5) and `t-body-s-regular` Grey 700 text (7), top-aligned; 1px Grey 150 lines, Grey 50 hover. Replaces the goal boxes on T3 |
| Line-bullet list | T3 · RADV Audit Readiness, 9 Dec 2026 | Components tab: Image frame + check rows | A list in place of a row's text: 8 × 1px Grey 950 line bullet, 12px from the top, text indented 20px; `t-body-s-regular` Grey 700, 8px between items; wrapped lines align with the text. Use it whenever a row or column's copy is bulleted |
| Capabilities band (stacking cards) | T3 · Retrospective Risk Adjustment, 9 Dec 2026 | Components tab: Capabilities band | Full-bleed navy band (1.5 × section-y), grows 95% → 100% as it enters (not when it follows another dark band, e.g. the Goals band: then it stays full width with a 1px White line between the two (exception to 7.5's Indigo 700 lines on dark, user's choice), inset to the page margins, approved 14 Dec 2026); one navy card per capability that pins and stacks (20px offset, covered card to 96%) from 768 × 700 up; 64px 3D icon (52px phones), `t-h2-light` White title 5/12, bullets from column 7 in `t-body-s-regular` Grey 250 with 12 × 2px Signal Green dashes; 1px Indigo 700 line above each card. **Grey 250 on navy is approved here for body bullets** (exception to 7.3) |
| Coverage cards (two columns) | T3 · Medical Coding, 9 Dec 2026 | Components tab: Coverage cards | Home "Who RAAPID Serves" cards inset to 1090px: Grey 100 art panel (heading `t-h3-semibold` + Grey 950 subtext top-left; Grey 550 is too light on the panel), list with 12 × 2px violet dashes and no lines between points, bold violet payment label. At every width the art sits at the right in its own shape on plain Grey 100, the card text takes the left 68% (heading may wrap) and the panel grows to fit its text, so text never runs over the art: phones 128px art bottom-right, 768–1599 200px art bottom-right (panel min 200px), 1600+ 240px bottom-right |
| Workflow infographic (3D stack) | T3 How It Works, 8 Dec 2026 | Components tab: Workflow infographic | Isometric stack (data, platform, evidence band, Signal Green step tiles) between two lists; diagram lines per 7.5; CSS stand-ins until art is supplied |
| Accordion (steps and FAQ) | T3, 8 Dec 2026 | Components tab: Accordion | `details` items, violet + / −, 1px Grey 150 lines between; numbered for steps (first open), plain for FAQ (questions in `t-body-m-regular` navy, answers in `t-body-s-regular` Grey 700; the FAQ section sits in a full-bleed Grey 50 band with `1.5 × --section-y` padding so it separates from the white section above; each FAQ question is a box (`--space-item` side padding: 24px, 16px on phones; 8px from an open question to its answer) that fills Grey 100 on hover, with no underline, and its answer turns Grey 950 while filled (Grey 550 would be 4.1:1 on Grey 100); all closed, pinned heading from 1200, FAQ JSON-LD) |
| T3 split hero | T3 · Medical Coding, 14 Dec 2026 (all T3s) | Components tab: T3 split hero | Copy 6/12, 1 empty column, image 5/12 (centred, light Midnight Indigo shadow); primary CTA + text link 48px apart; full first screen from 992; stacked below 992 |
| Goals band (dark) | T3 · Medical Coding, 14 Dec 2026 (all T3s) | Components tab: Goals band (dark) | Full-bleed Midnight Indigo (1.5 × section-y), White heading, 1.5 × section-y to 2 × 2 goals (cols 3–7 / 8–12 from 1200), 48px gaps; 1px Indigo 700 line above each goal (2px Signal Green on hover); `t-h3-light` White titles, `t-body-s-regular` Grey 250 text (as the Capabilities band); no fills. With two goals that carry bullet lists (RADV): 2 columns, bullets in Grey 250 with 12 × 2px Signal Green dashes, 16px apart; inline links Violet 300 |
| FAQ help card | T3 · Medical Coding, 14 Dec 2026 (all T3s with an FAQ) | Components tab: FAQ help card | White card (max 520px, 24px padding) 48px under the FAQ heading: `t-body-l-bold` navy title, 16px, `t-body-s-regular` Grey 700 line, 24px, `rb-primary rb-compact` button |
| How It Works ring infographic (Prospective) | T3 · Prospective, 14 Dec 2026 (Figma "infographic-prospective_ 9") | Prospective page, How It Works | Centred heading + lede, then Patient Data (five sources) → ring with the three glass layers → result; scroll-stepped from 1200 (each stop plays step 01 / 02 / 03; the RAAPID Violet arc fills the ring in equal thirds, 120° / 240° / 360°, its tip (last 45%, at most 150°) fading to 30%; step 01 plays on its own 0.3s after the Patient Data lines land, steps 02 and 03 follow on scroll; the step rule stays hidden until the 01 title arrives), all steps listed under the full ring below 1200. Kit type only (t-h4-bold, t-body-l-bold, t-body-xs-regular, t-eyebrow; ring text drawn at the Body XS and Eyebrow sizes) and kit colours only |
| Index rows (icon · heading · text) | T2 and T3, 8 Dec 2026 | Components tab: Index rows | 1090 inset; icon 2 · heading 5 · text 5 on desktop; 1px Grey 150 lines between rows |
| Four-stat row with heading | T4 Clinical Intelligence Platform, 16 Dec 2026 | Components tab: Four stats · Serves with open rows | Centred section heading (left on phones), `--head-gap`, then four stats `col-12 col-md-6 col-xl-3`; stats as 8.4 |
| Who RAAPID Serves: open rows (variation) | T4 Clinical Intelligence Platform, 16 Dec 2026 | Components tab: Four stats · Serves with open rows | Same cards as the home module (Grey 100 art panel, 1090 inset), but each list row is a `details` row with the accordion's violet + instead of the arrow: 24px padding (16px left), Grey 950 `t-link-s-regular`; hover and open fill the row with the module's hover colour, the open title turns navy bold; the opened part shows a `t-body-s-regular` Grey 700 line and an Explore text link, 16px apart. Use when each service needs a one-line description before its link |
| Header search (wide panel) | T12 Search Results, 16 Dec 2026 (wide panel same day, after apple.com) | Components tab: Header search box · Search results | The strip's search icon opens a full-width White panel under the header, page behind blurred under a Grey 50 veil; 1090 column: `t-h2-light` navy field with search icon and close on a 1px Grey 150 underline, then "Popular searches" (`t-eyebrow` Grey 550) and violet-arrow rows in `t-link-s-medium` Grey 950 (44px); typing adds a "Search for “…”" row; Enter / row opens the Search results page (`?q=`); Esc, close or a click outside closes. Copied unchanged into the header of every template that has search |
| Search results page | T12 Search Results, 16 Dec 2026 | Components tab: Header search box · Search results | Grey 50 search bar (72px, 2px violet bottom line, × Clear) + popular searches as underlined links; count + term (`t-body-m-regular` Grey 700 / `t-body-l-bold` navy) and a sticky Grey 50 filter box in cols 1–4 (Section, Topic, Sort by drop-downs, 20px tick boxes), results from col 6: navy title + violet arrow, Grey 700 description (max 760), Grey 550 path, 1px Grey 150 lines between; below 992 a sticky White Filter by | Sort by bar and a full-screen filter panel |
| Legal page layout | T15 Terms of Service and Privacy Policy, 16 Dec 2026 | Components tab: Legal page layout | Sticky contents list cols 1–3 (violet number, Grey 700 title, 44px rows, 1px Grey 150 lines; current section navy medium with a 2px violet bar); text from col 5; numbered section heads (violet `t-h3-light` number + navy `t-h3-semibold`), `--head-gap` apart with no lines; definition and cookie rows (term column 176–235px, 1px Grey 150 lines); Grey 50 callout; below 992 a fixed 48px White current-section bar that opens the list |

---

## 10. Motion

Motion is quiet, purposeful and always respects `prefers-reduced-motion: reduce`.

| Element | Behaviour |
|---|---|
| Headings (`.split-head`) | Reveal line by line: rise 20px + fade, soft spring (`--spring-soft`), about 714ms per line |
| Text blocks (`.rv`) | Rise 20px + fade as one block when scrolled into view, 800ms |
| Stats | Slot-machine digit roll, once |
| Buttons | 0.15s colour change; CTA icon corners move 3px inwards; text-link arrow moves 4px |
| Image cards | Zoom 1.04–1.06 over 0.6s on hover |
| Header | Hides on scroll down, returns as glass on scroll up |
| Diagram sticky scroll (tablet) | The diagram is pinned; each layer slides up 72px → 0 and fades in as its topic passes; the first layer is in as soon as the diagram is on screen |
| Phone diagram images | Each image plays its layer drop the moment it's on screen (no waiting for the whole section) |
| Carousel (phone) | Native swipe with snap; buttons slide one card; progress line follows the scroll; no text fade inside the carousel |
| Sticky photo story (1200+) | The photo crossfades (0.7s) to the item in the middle of the screen; the other items sit at **30% opacity** and return to full strength as they reach the middle (approved exception to the no-reduced-opacity rule, 8 Dec 2026; the text is always readable at full strength when it is being read) |
| Testimonial panel | Quote and name cross-fade in place, 0.45s |
| Ambient | Hero glow breathing, curve streaks, floating pillar icons, marquees. **Only one ambient animation per section.** |

Copy the scripts from the master; don't write new animation systems. Add `split-head` to section headings. The body-text reveal applies itself to `<main>` text automatically.

---

## 11. Content rules
- **Use the user's content exactly as given.** Never change, rewrite, shorten, reorder or add words, numbers or names (Section 0).
- **Missing content means asking the user.** That covers missing headings, eyebrows, CTA labels, link destinations, numbers, images and alt text. Don't invent statistics, client names, quotes, copy or imagery.
- **Choosing the Light / Bold split** in a heading is a design choice. If it's not obvious which phrase to bold, ask.
- **If content doesn't fit the design** (for example a heading that's too long for a module), redesign the module or ask the user. Never edit the text to make it fit.
- The only things you may write yourself are invisible accessibility text (such as `aria-label` on icon buttons) and decorative `alt=""`. Meaningful image `alt` text should come from the user. If it hasn't been supplied, propose it and ask.
- **Brand names to respect as written:** RAAPID (always uppercase), Health Plans, Providers & Health Systems, RAAPID Labs, AIDE.

---

## 12. Accessibility and quality checklist (before handing over)

- [ ] Header and footer are byte-for-byte copies of the master (only the Footer 1 headline may differ; Footer 2 swaps the intro for the form block, 3.2)
- [ ] Only `.t-*` type classes; no ad-hoc font sizes or weights
- [ ] Every spacing value is a token or a multiple of 4
- [ ] Everything aligns to the 12-column grid; insets are 1090px or the 8/12 hero width
- [ ] Headings are navy on light backgrounds; one H1; Light + Bold pairing used well
- [ ] Only Geist is loaded and used; no other font
- [ ] Only UI kit colours; no new colour without the user's permission; no reduced-opacity colours (effects and the sticky photo story excepted)
- [ ] Text styles, colours and buttons match the UI kit exactly, with no overrides
- [ ] Square corners everywhere
- [ ] Grey boxes are Grey 50; no lines used for hierarchy; lines on white are only 1px Grey 150 between items or a 2px Grey 950 closing line before a CTA; Indigo 700 on dark
- [ ] Modules are designed creatively for this page's content in the home page's look and feel (home modules reused only where they suit best); negative space used on purpose; sharp corners, no shadows
- [ ] The pentagon appears only in eyebrow labels, never as a bullet
- [ ] One primary CTA per view; button types match their roles; surface class set on every coloured section
- [ ] Text contrast is at least 4.5:1 (3:1 for 24px+ text)
- [ ] Semantic HTML: `section` with `aria-labelledby`, `nav`, lists for lists, `alt` text, visible `:focus-visible`
- [ ] Works with `prefers-reduced-motion`
- [ ] Checked in the browser at **390** (phone), **768** (tablet), **1440** and **1920**; no horizontal scroll at any width; layouts use the 12-column grid classes
- [ ] Images compressed (WebP/JPEG) in `assets/`; originals kept
- [ ] Content matches what the user supplied, word for word; anything missing was asked about, not invented
- [ ] No new text style was used without the user's approval
- [ ] Every new element was approved, added to the UI kit and the new elements register, and matches earlier templates
- [ ] Responsive patterns follow 4.1: grid on tablet (not just stacked), card rows 2-up on tablet and a carousel on phones, image on top of text in cards, no empty bands in panels, headings before images on phones
- [ ] Nothing animates in late: first elements appear as soon as they're on screen
- [ ] No single word alone on a line at 390, 576, 768, 1024, 1440 or 1920 (run `_tools/audit-breaks.js`)
- [ ] Tap targets at least 44px on tablet and phone

---

## 13. How to make a new template

1. **Content in.** Ask the user whether the template gets **Footer 1 or Footer 2** (3.2) before anything else. The user supplies page content (text, images, links). Check it for gaps and send the user one list of questions about anything missing or unclear. Don't build until they've answered.
2. **Plan.** Write the page's job (Section 1), then design new modules for the content in the home page's look and feel (Section 2.1). List any new text styles or new elements the page would need and ask for approval. Show a visual wireframe and get approval.
3. **Build.** Create `RAAPID-Website-T<n>-<PageName>-V001.html` in the project folder by copying the master's `<head>`, token CSS, button CSS, header, footer and scripts. Then build the `<main>` sections with the approved new modules. Image paths are `assets/...`.
4. **Check** against Section 12 in the browser.
5. **Publish.** Add the template to `TEMPLATES` in `_tools/build_site.py`, e.g. `('T2', 'Health Plans', 'RAAPID-Website-T2-HealthPlans-V001.html', 't2-health-plans')`. Run `python3 _tools/build_site.py`, then commit and push in `raapid-website/`. Vercel updates https://raapid-website.vercel.app/ automatically.
6. **Versioning.** Keep earlier versions frozen. Make changes in a new version (V002, V003…) when the user asks for one, and back up before large changes in `_backups/`.

### Content brief format (for the user to fill in)
```
Template: T2 – <page name>
Page job: <who arrives, what they need, what we want them to do>
Primary CTA: <label → destination>
Sections (in order):
  1. <eyebrow> / <headline> / <paragraph> / <links or proof> / <image file or "need image">
  2. …
Images supplied: <file names>
Anything to avoid:
```
