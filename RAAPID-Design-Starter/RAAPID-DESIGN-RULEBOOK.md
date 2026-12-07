# RAAPID Website — Design Rulebook & Guidebook

**Version 1.3 · 3 December 2026**

This is the rulebook for designing every page template on the RAAPID marketing website. When content for a new template is supplied, design the page by following this file. The finished home page (template **T1**) and the **UI kit** are the visual reference. Every new template must look and behave like it belongs on the same site.

**Inspiration, not a copy.** The home page sets the *look and feel*. New templates should not reuse its section modules as they are. Design **new modules** for each page's content, in the same Swiss style, with the same type, colours, spacing, grid, buttons and square corners. Only the things in Section 3 stay exactly the same on every page: the header, the footer and the fixed system rules.

| Source of truth | File |
|---|---|
| Home page (T1): the master for the header, footer and grid, and the look-and-feel reference for new modules | `RAAPID-Website-HomePage-V006.html` (or the latest version) |
| UI kit: typography, colours and buttons | `RAAPID-UI-KIT.html` |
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
8. **Invent modules, keep the system.** Design fresh section modules for each new template, inspired by the home page but not copied from it. Build them only from the fixed system (Section 3.4). Show them in a wireframe for approval first (rule 4 applies to any new element inside them).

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
- **One primary action per view.** Use "Request a demo" (primary) for conversion and text links for exploring.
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
Use the home page as a source of ideas, not as a set of blocks to paste. When you design a module:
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
- **Row 2, navigation:** white, 80px tall, a three-part grid of **logo · menu (centred) · Request a demo**.
  - Logo `assets/raapid-logo.svg`, 57px tall (47px on phones).
  - Menu items use `t-link-s-regular`, Grey 950, with a 2px violet underline on hover or when open, and a violet chevron. The items are: **Health Plans ▾ · Providers & Health Systems ▾ · Platform ▾ · Insights · RAAPID Labs · About ▾**.
  - The "Request a demo" button is `rb rb-primary rb-compact` and shows only its icon on phones.
- **Mega panels:** white panel, 1px Grey 150 border with a 1px Grey 950 top rule, 40px padding, an intro column plus 3 columns. Each link has a 44px icon from `assets/icons-893745/`, a title, an arrow and a Grey 550 description.
- **Behaviour:** sticky. It hides when scrolling down and slides back on scroll up as frosted glass (`rgba(255,255,255,.68)`, 18px blur). At the very top it's solid white.
- **Below 1440px** the menu drops to a second row (rows 72px + 56px; 64px + 48px on phones) and scrolls sideways if needed.

### 3.2 Footer: copy exactly, never redesign
Copy the whole `<footer class="site-footer rb-navy">…</footer>` block, its CSS and its scripts **unchanged**.

Structure:
- A full-bleed Midnight Indigo background with a violet glow at the base. The glass-tube artwork (`img-footer-tubes.webp`) sits in the top-right corner and fades out.
- **Intro:** a closing headline in `t-h2-light` + `t-h2-bold` (Violet 100) across 8 columns, then the `rb-primary` "Request a demo" button 48px below.
- **Link columns:** above them, a rule in Indigo 700 with 64px of space; then 5 page columns plus a wider Contact column. Column headings are `t-link-s-medium` in Violet 300; links are `t-link-xs-medium` in Violet 150, turning white and underlined on hover. Social icons are 24px.
- **Bottom bar:** "© 2026 RAAPID…" on the left, the security badges (AICPA SOC, HIPAA, HITRUST r2, SOC 2 Type 2) centred, and Privacy and Terms on the right.

Templates can change the **footer headline text** if a page needs a more specific closing line, but not its style or layout. Everything else stays fixed.

### 3.3 Page shell
Every template has the same `<head>` (Geist 300–700 from Google Fonts only, the `js` class script), the same CSS token blocks (Sections 4–6) and the same body class `rb-white`. Then: header, then `<main>` with sections, then footer, then the shared scripts.

### 3.4 The fixed system (never changes on a new page)
| Fixed | Where it's defined |
|---|---|
| Header and menu, copied exactly | 3.1 |
| Footer, copied exactly (only the headline text may change) | 3.2 |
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

| Token | Desktop | ≤1280 | ≤960 | ≤640 |
|---|---|---|---|---|
| Columns | 12 | 12 | 12 | 12 (most content stacks to 1) |
| `--grid-gap` (gutter) | 32px | 32px | 24px | 24px |
| `--page-x` (side margin) | 80px | 48px | 32px | 16px |
| `--max` (content width) | 1700px | 1700px | 1700px | 1700px |

- **Container:** `.container { max-width: 1700px; margin: 0 auto; padding: 0 var(--page-x); }`. Every section is a `section.container` inside `<main>`.
- **Full-bleed sections** (ticker, logo strip, photo bands, footer) break out of the container with `max-width: none; padding-inline: 0`. Their *content* still lines up with the page's left content edge: `padding-inline: max(var(--page-x), calc((100% - var(--max)) / 2 + var(--page-x)))`.
- **Reading inset:** content-heavy, centred sections (Difference, Platform, Who RAAPID Serves) sit inside a **1090px** centred column. Use the same 1090px inset for text-led sections on new templates.
- **Hero copy** spans the **centre 8 of 12 columns**: `calc((100% - 11 * gap) / 12 * 8 + 7 * gap)`. It goes full width at ≤960px.
- **Common splits:** 3 equal columns (stats, pillars); 2 columns with a 64px gap (audience columns); **7/5** (news); 6/12 for copy on a photo band; text | image | gutter | stats at 256:387:36:321 (proof).
- **Breakpoints** (use these and no others): `1439px` (menu to two rows), `1280px`, `1189px` (complex diagrams reflow), `1100px` (two-column layouts stack), `960px` (tablet: tokens shrink), `640px` (phone).
- Line length: keep paragraphs to **460–760px** (`max-width`) even when the column is wider.

---

## 5. Spacing

Every value is a **multiple of 4**. Use the tokens and never type ad-hoc values. Spacing follows **proximity**: related things sit closer than unrelated things.

| Token | Desktop | ≤960 | ≤640 | Use |
|---|---|---|---|---|
| `--space-pair` | 8 | 8 | 8 | Inside a pair: label ↔ value, title ↔ its sub-line |
| `--space-close` | 16 | 16 | 12 | Heading → its paragraph, list items, stat → label |
| `--space-item` | 24 | 24 | 16 | Eyebrow → heading, paragraph → CTA, text → its link |
| `--space-group` | 48 | 40 | 40 | Between groups inside a section |
| `--head-gap` | 64 | 48 (56 at ≤1100) | 40 | Section heading group → section content |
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

| Class | Weight | Size / line height | Tracking | Use |
|---|---|---|---|---|
| `t-display-l` | 300 | 140 / 110 | −5% | Very large statements (rare) |
| `t-display-m` | 300 | 96 / 96 | −3% | Big stat numbers (violet) |
| `t-h1-light` + `t-h1-bold` | 300 / 700 | 64 / 64 | −5% | Page H1 and **main section headings** |
| `t-h2-light` / `-regular` / `-bold` | 300 / 400 / 700 | 48 / 52 | −5% | Band headings (Labs), footer headline, big proof figures |
| `t-h3-semibold` | 600 | 36 / 36 | −3% | Card / column / pillar titles |
| `t-h3-light` | 300 | 36 / 36 | −3% | Quiet section titles (logo strip) |
| `t-h4-bold-upper` | 700 | 32 / 32 | 0 | Diagram column headers |
| `t-body-l-light` / `-regular` / `-bold` | 300 / 400 / 700 | 24 / 34 | −3% / 0 | Lead story text, large intros |
| `t-body-l-bold-upper` | 700 | 24 / 34 | 0 | Short uppercase labels |
| `t-body-m-bold` | 700 | 20 / 28 | 0 | Taglines, item titles |
| `t-body-s-regular` / `-bold` | 400 / 700 | 18 / 28 | 0 | **Default body copy**, descriptions |
| `t-body-xs-regular` | 400 | 16 / 20 | 0 | Small print, copyright, diagram notes |
| `t-link-s-regular` / `-medium` / `-bold` | 400 / 500 / 700 | 18 / 23 | 0 | Menu items, list rows; **button labels use `-medium`** |
| `t-link-xs-regular` / `-medium` | 400 / 500 | 16 / 21 | 0 | Utility links, footer links |
| `t-link-xs-bold-upper` | 700 | 16 / 21 | +2% | Mega-panel titles |
| `t-eyebrow` | 400 | 14 / 20 | 0, uppercase | Label above a heading |

Heading rules:
- **One H1 per page.** Section titles are `<h2>` elements but usually styled with `t-h1-light` + `t-h1-bold` spans, which is the home page's section voice.
- **Light + Bold pairing:** the base text is Light and the key phrase is Bold. Bold either the payoff phrase or the first phrase, not random words. One bold run per heading.
- **Colour:** all headings and sub-headings are **navy `#21154A`** on light backgrounds; body copy stays neutral (Grey 950 or Grey 550). On dark or violet surfaces, headings are white (or Violet 100 in the footer).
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
| `--grey-550` | `#6B6B6B` | Secondary text, descriptions, labels |
| `--grey-950` | `#111111` | Body text; the 2px dark closing line of a list (7.5) |

**No new colours without permission.** Use only the colours listed in this section and in the UI kit. If a design seems to need a new colour, tint or shade, ask the user first, explain where and why, and wait for a yes. Once a new colour is approved:
- name it by its lightness, `(100 − L*) × 10` rounded to the nearest 50, so the existing numbers never change;
- add it to the UI kit (swatches, pairings and CSS export) and to this section before using it.

### 7.3 Approved text pairings
| Text on background | Use |
|---|---|
| Navy on White | Headings |
| Grey 950 on White | Body |
| Grey 550 on White (5.3:1) | Secondary text |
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
- **Allowed exception, column top lines:** when two columns sit side by side and each holds stacked text items (like the news section on the home page), a 1px Grey 150 line may sit on top of each column, with 24px below it, so both columns start on the same line. Never put a line after the last item in that case.

**On dark backgrounds (Midnight Indigo, as in the footer):** lines are 1px **Indigo 700 `#4D446E`**, as on the home page footer.

**Diagram lines (exception):** lines inside a diagram are part of the artwork, not separators, so the separator rules don't apply to them. The platform infographic uses 2px Grey 950 lines under its column headers and along its base, and 1px Grey 950 connectors. New diagrams follow the same style.
---

## 8. Components

### 8.1 Buttons (`.rb`)
Copy the button CSS block from the master. There are four types:

| Type | Class | Look | When |
|---|---|---|---|
| Primary | `rb rb-primary` | Solid fill + 4-corner CTA icon + `t-link-s-medium` label, padding 20/28/20/24, gap 16 | The main action, usually **"Request a demo"**. **One per view.** |
| Secondary | `rb rb-secondary` | 1px outline in the surface accent, padding 20/24 | Needs more weight than a link but mustn't compete with the primary |
| Text link | `rb rb-link` | Label + 15×13 arrow, gap 12, underline + arrow moves 4px on hover | Follow-on actions under content: "Explore…", "Read…", "View…" |
| Compact | `rb rb-primary rb-compact` | Padding 12/16, 20px icon | Tight spaces (phone header); label can hide but keep `aria-label` |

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
Number in `t-display-m`, RAAPID violet, then the label in `t-body-s-regular` Grey 550 (Grey 950 on hover), with `--space-pair` (8px) between them and **no lines**. Left-aligned, across the full page width (page margin to page margin). The digits roll in when the stats scroll into view. Use 3 per row; they stack on phones.

### 8.5 Proof figure (case-study style)
Figure in `t-h2-bold` navy, then a description in `t-body-s-regular` Grey 550, then a text link ("Explore success story"). Separate stories with 1px Grey 150 rules, with no rule above the first one.

### 8.6 Images
- Square corners and `object-fit: cover`. Crop to the grid, never float.
- Hover zoom on clickable image cards: `scale(1.04–1.06)` over 0.6s.
- **Missing image?** Use a grey placeholder (`.ph`, Grey 150) and **ask for the file**. Never invent imagery.
- Compress large images to WebP/JPEG web copies in `assets/` and keep the originals untouched.
- Imagery style: violet/periwinkle 3D glass shapes, clinical-tech abstract forms, real people in healthcare/office settings. Keep it calm, light and premium.
- Meaningful images need descriptive `alt` text. Decorative ones get `alt=""`.

### 8.7 Icons
Menu and product icons come from `assets/icons-893745/` (72px PNGs shown at 44px). Interface icons (search, arrow, close, social) are inline SVGs that use `currentColor`. Pillar icons are 3D illustrations with a slow float. Don't mix icon styles within one section.

---

## 9. Home page module reference (T1): inspiration, not templates

These are the modules on the home page. Study them to understand the look and feel: how they use the grid, type contrast, negative space, Grey 50 boxes and lines. **Don't copy them onto new pages as they are.** Design new modules in the same spirit (Section 2.1). Components inside them (buttons, eyebrow, arrow list, stats, proof figure) are part of the system and can be reused.

| # | Pattern | Layout | Type | Use it for |
|---|---|---|---|---|
| P1 | **Full-screen hero** | Centre 8/12, centred, fills the first screen; violet glow + curve streaks; scroll cue | Eyebrow · `t-h1-light`+bold · `t-body-m-bold` tagline · `t-body-s-regular` lede · primary CTA | Home only, or major landing pages |
| P2 | **Stats row** | 3 equal columns | `t-display-m` violet + `t-body-s-regular` | Headline numbers right after a hero |
| P3 | **Logo marquee** | Within the page margins; logos fade out towards the margins (not the screen edges); greyscale → colour on hover | `t-h3-light` centred title | Client or partner proof |
| P4 | **Three pillars** | 1090 inset; heading, then 3 columns | Eyebrow · `t-h1` heading · icon · `t-h3-semibold` · `t-body-s-regular` | Values, benefits, "how it works" in 3 |
| P5 | **Gradient ticker** | Full-bleed navy → violet gradient band, scrolling text | White | Recognition / backing line |
| P6 | **Centred head + diagram** | Centred head (max 1040), diagram at 1090 | Eyebrow · `t-h1` · `t-body-s-regular` lede | Platform / architecture explainers |
| P7 | **Two audience columns** | 1090 inset, 2 columns with a 64px gap; image panel with an eyebrow + `t-h3-semibold` on it; text; arrow list; text link | | Splitting content by audience or product line |
| P8 | **Partners strip** | Grey 50 box, 48px padding (24px sides on phones); `t-body-l-bold` lead line, then the sentence | `t-body-l-light` + the link as a tertiary CTA (`rb rb-link`, violet + arrow) inline in the sentence, in `t-body-l-bold` | Secondary message under a section |
| P9 | **Proof grid** | Heading over text \| tall image \| gutter \| 3 stacked proof figures | `t-h1` heading · proof figures (8.5) | Case-study results, "why trust us" |
| P10 | **Full-bleed photo band** | Photo edge to edge with a dark left overlay; copy in the left 6/12 | `t-h2-light`+bold white · `t-body-s-regular` · primary CTA (`rb-navy`) | Featured destination (Labs, events, careers) |
| P11 | **News 7/5** | Lead story 7 cols (text over a 16:10 image); 3 side stories in 5 cols (text \| image), sharing the lead story's height equally; Grey 150 lines on top of each column and between side stories only, none after the last; link `--space-close` (16px) under its headline | Lead `t-body-l-regular`+bold; side `t-body-s-regular`+bold; text links | News, insights, resources |
| P12 | **Footer** | Fixed (Section 3.2) | | Every page |

**Inner-page starting points** (proposed for templates T2 onward; treat them as directions to design from, not fixed layouts):
- **Inner-page hero:** not full-screen. Left-aligned on the grid, with an eyebrow (the parent section, e.g. "HEALTH PLANS"), then an H1 in `t-h1-light`+`t-h1-bold` across 8 columns, a `t-body-s-regular` lede (max 760px), then a primary CTA. Optional media on the right in a 7/5 split, or a full-bleed image below. Top padding `1.2 × --section-y`.
- **Long-form text (articles, legal):** a single column 760px wide on the grid's left edge (or 8/12). Body in `t-body-s-regular`, subheads in `t-h3-semibold` navy, `--space-group` before each subhead and `--space-close` after. Quotes in `t-body-l-light` with a 2px violet left rule.
- **Forms (contact, demo):** square inputs, 1px Grey 150 border, 2px violet bottom border on focus, labels in `t-link-xs-medium` Grey 950, help/error text in `t-body-xs-regular`, primary submit button. Put the form in a 5/12 column next to 7/12 of persuasive copy and proof.
- **Cards grid (resources, team):** 3 or 4 columns, image on top (square corners), then title (spacing only, no line) in `t-body-s-bold` or `t-h3-semibold`, then a text link. No card backgrounds or shadows.
- **Every page ends** with its last content section, then the footer (whose headline and CTA close the page). Don't add a separate "CTA band" right before the footer.

Any new module or element (tags, form fields and so on) must be approved by the user, then added to the UI kit and to the register below. Every later template reuses approved elements exactly (Section 0, rule 4).

### New elements register
Add each new element here when it's approved, so every template uses the same version.

| Element | First used in | UI kit section | Notes |
|---|---|---|---|
| *(none yet)* | | | |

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

- [ ] Header and footer are byte-for-byte copies of the master (only the footer headline may differ)
- [ ] Only `.t-*` type classes; no ad-hoc font sizes or weights
- [ ] Every spacing value is a token or a multiple of 4
- [ ] Everything aligns to the 12-column grid; insets are 1090px or the 8/12 hero width
- [ ] Headings are navy on light backgrounds; one H1; Light + Bold pairing used well
- [ ] Only Geist is loaded and used; no other font
- [ ] Only UI kit colours; no new colour without the user's permission; no reduced-opacity colours (effects excepted)
- [ ] Text styles, colours and buttons match the UI kit exactly, with no overrides
- [ ] Square corners everywhere
- [ ] Grey boxes are Grey 50; no lines used for hierarchy; lines on white are only 1px Grey 150 between items or a 2px Grey 950 closing line before a CTA; Indigo 700 on dark
- [ ] Modules are newly designed in the home page's look and feel, not copied from it; negative space used on purpose; sharp corners, no shadows
- [ ] The pentagon appears only in eyebrow labels, never as a bullet
- [ ] One primary CTA per view; button types match their roles; surface class set on every coloured section
- [ ] Text contrast is at least 4.5:1 (3:1 for 24px+ text)
- [ ] Semantic HTML: `section` with `aria-labelledby`, `nav`, lists for lists, `alt` text, visible `:focus-visible`
- [ ] Works with `prefers-reduced-motion`
- [ ] Checked in the browser at **1440px** and at **phone width (375px)**, plus 960px for two-column layouts; no horizontal scroll
- [ ] Images compressed (WebP/JPEG) in `assets/`; originals kept
- [ ] Content matches what the user supplied, word for word; anything missing was asked about, not invented
- [ ] No new text style was used without the user's approval
- [ ] Every new element was approved, added to the UI kit and the new elements register, and matches earlier templates

---

## 13. How to make a new template

1. **Content in.** The user supplies page content (text, images, links). Check it for gaps and send the user one list of questions about anything missing or unclear. Don't build until they've answered.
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
