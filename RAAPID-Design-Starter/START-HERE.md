# RAAPID Design Starter · v005

Everything you need to design a new RAAPID website template.

| File | What it is |
|---|---|
| `RAAPID-DESIGN-RULEBOOK.md` | **Read this first.** The design rules every template must follow. |
| `RAAPID-Website-HomePage-V006.html` | Template T1, the home page. The master for the header, footer and grid, and the look-and-feel reference for new modules. |
| `RAAPID-Website-T2-ProvidersHealthSystems-V001.html` | Template T2, an inner page: T2 banner style hero, Footer 2, solutions with photo tags and check lists, testimonial panel, article carousel. |
| `RAAPID-Website-T3-ProspectiveRiskAdjustment-V001.html` | Template T3, an inner page: T3 split hero, goals band (dark), How It Works ring infographic, Difference rows, FAQ with help card, Footer 2. |
| `RAAPID-Website-T3-RADVAuditReadiness-V001.html` | T3 variation (RADV Audit Readiness): T3 split hero, goals band (dark) with bullet lists, capabilities band, infographic placeholder, Difference rows, FAQ with help card, Footer 2. |
| `RAAPID-Website-T3-RetrospectiveRiskAdjustment-V001.html` | T3 variation (Retrospective Risk Adjustment): T3 split hero, goals band (dark), capabilities band (stacking cards), infographic placeholder, Difference rows, Customer Speak + testimonial, insights, FAQ with help card, Footer 2. |
| `RAAPID-Website-T3-MedicalCoding-V001.html` | T3 variation (Medical Coding): T3 split hero, goals band (dark), infographic placeholder, coverage cards (two columns), Difference rows, T2 article carousel, FAQ with help card, Footer 2. |
| `RAAPID-Website-T12-Search-V001.html` | Template T12, start page: the home page with the header search box (popular searches, then a "Search for …" row while typing). Enter opens the Search results page. |
| `RAAPID-Website-T12-SearchResults-V001.html` | Template T12, Search results: search bar with popular searches, result count and a sticky filter box (Section, Topic, Sort by), result rows; a Filter by / Sort by bar and full-screen filter panel on tablet and phone. Footer 2. |
| `RAAPID-Website-T15-TermsOfService-V001.html` | Template T15, legal page (Terms of Service): sticky contents list, numbered sections, current-section bar on tablet and phone, Footer 2. |
| `RAAPID-Website-T15-PrivacyPolicy-V001.html` | T15 variation (Privacy Policy): the same legal layout plus definition rows, cookie rows, a Grey 50 callout and the contact box. |
| `RAAPID-UI-KIT.html` | The UI kit: text styles, colours, buttons and components. Use the **Desktop · Tablet · Mobile** switch at the top to see each size. |
| `_tools/audit-breaks.js` | Line-break checker: paste it into the browser console on a page to list any word left alone on a line. |
| `CLAUDE.md` | Instructions Claude reads automatically when you work in this folder. |
| `assets/` | The images and icons the templates and the UI kit use. |

## How to start
1. Unzip this folder somewhere you'll keep it, for example your Desktop.
2. Open the `.html` files in Chrome or Safari to see the templates and the UI kit.
3. Open Claude Code in this folder (in Terminal, `cd` into the folder, then run `claude`; or open the folder in the Claude desktop app).
4. Tell Claude whether the page gets **Footer 1 or Footer 2** (Claude will ask first), then give it your page content using the content brief at the end of the rulebook (Section 13).
5. Claude will ask about any missing content, new text styles, new colours or new elements before building. These need approval from the project owner.

## Ground rules (short version)
- Use the supplied content exactly; ask if anything is missing.
- Geist is the only font. Use only UI kit text styles, colours and buttons.
- The header and menu are copied unchanged from the home page. Every page ends with **Footer 1** (headline + CTA) or **Footer 2** (copy + demo form); ask which before starting. Never add a separate CTA band or form section before the footer.
- Use the master's 12-column grid classes and breakpoints only (768 · 992 · 1200). Spacing in multiples of 4.
- Design every page for Desktop (1440), Tablet (768) and Phone (390) using the responsive patterns in rulebook section 4.1.
- Think creatively: design new section modules inspired by the home page; a home module may be reused as it is where it suits the content best.
- Reuse approved elements exactly as registered (rulebook 9, New elements register). Ask before adding a new text style, colour or element.
- Images go in `assets/` as WebP without visible quality loss.

## What's new in v005
- **Header search, wide panel** (T12 pages; UI kit, Components tab: Header search box · Search results): the search icon in the indigo strip now opens a full-width White panel under the header, with the page behind blurred. A large `t-h2-light` field on a Grey 150 underline, then "Popular searches" as violet-arrow rows; typing adds a "Search for “…”" row, and Enter opens the Search results page. Replaces the small box under the strip.
- **Capabilities band, light version** (Retrospective and RADV): the stacking capability cards now sit on a full-bleed **Grey 50** band with navy heading and titles, Grey 700 bullets with RAAPID Violet dashes and 1px Grey 150 lines. The dark-to-dark White line is no longer needed there.
- **New capability icons:** Retrospective uses the purple icon set from `assets/icons-retrospective-risk-adjustment/` (WebP copies in `assets/`, `icon-retro-cap-*.webp`); RADV uses the same purple set.
- **New registered elements** (UI kit, Components tab: Four stats · Serves with open rows): **four stats with a centred heading** (`col-12 col-md-6 col-xl-3`) and **Who RAAPID Serves, open rows** (a variation where each service row opens in place with a one-line description and its Explore link).
- **New approved exception** (rulebook 7.5): in the Goals band (dark), the long line above the enterprise blocks may be 2px Signal Green.

## What's new in v004
- **T12 Search and T15 legal pages** added as worked references, with their new registered elements (UI kit, Components tab): **header search box · search results** and **legal page layout**.
- **Tap targets:** standalone text links get an invisible 44px tap area on tablet and phone; links inside a sentence keep their size (rulebook 4.1, rule 11).
- **Line length:** the 460–760px paragraph range is measured at 1440 and may grow with the type up to 1920 (rulebook 4).
- **New T3 elements** (UI kit, Components tab): **T3 split hero** (copy 6 columns, an empty column, image 5 columns, with a "How It Works" text link), **goals band (dark)** (four goals 2 × 2 on Midnight Indigo; RADV shows the two-column version with bullet lists) and **FAQ help card** ("Still have questions?" under the FAQ heading). All four T3 pages use them.
- **Prospective How It Works:** the ring infographic. Patient Data branches into the ring; step 01 plays on its own once the lines land, then steps 02 and 03 fill the ring in equal thirds as you scroll.
- **RADV** now carries its full content: capabilities band, infographic placeholder, Difference rows and FAQ.
- **Retrospective and RADV:** a 1px White line, inset to the page margins, separates the dark goals band from the dark capabilities band (approved exception).
- **T2 refinements:**
  - Banner artwork floats under the copy on tablet and phone.
  - Hero heading runs full width on tablet.
  - Photo tag reads "01 / 04".
  - Testimonial quote sits on top with the artwork below on tablet and phone.
  - The solution divider is centred in its gap.
  - Insight-card links line up.
- **Footer 2:** a Midnight Indigo overlay over the glass tubes keeps the copy and form clear (all inner pages).
- **Coverage cards:** copy 68% wide.
- **T3 hero images:** a shared placeholder product screen until real screens arrive.

## What's new in v003
- **Three new T3 variations** as worked references: RADV Audit Readiness, Retrospective Risk Adjustment and Medical Coding.
- **T3 hero updated:** heading left, subhead and CTA right, image banner below (also on Prospective).
- **New registered elements** (UI kit, Components tab): line-bullet list, capabilities band (stacking cards) and coverage cards (two columns).
- **New approved exception:** Grey 250 bullets on the navy capabilities band.
- **Coverage cards:** subtext in Grey 950; artwork sits right on Grey 100 with a faded edge, text on the left at every size.
- All template images are WebP without visible quality loss.
- **New colour: Grey 700 (`#454545`)** for body copy on white (ledes, descriptions, sublines, FAQ answers, header menu descriptions). Grey 550 is now for labels, counters and captions only.

## What's new in v002
- **Two footers:** Footer 1 (master) and Footer 2 (inner pages with a demo form). Claude asks which one before each template.
- **Two inner-page heroes:** the T2 banner style and the T3 split head + image banner.
- **New registered elements** (UI kit, Components tab): photo tag (01 / 04), check list, testimonial panel, carousel controls with a counter at every size, article carousel, form fields, Footer 2, image frame + check rows, workflow infographic (3D stack), accordion (steps and FAQ), index rows.
- **New approved exceptions:** check-list lines (rulebook 7.5) and the sticky photo story's 30% fade (rulebook 10).
- **New text style:** Body M Regular (`t-body-m-regular`), used for FAQ questions (answers in Grey 550).
- **Module rule reworded:** design creatively; reusing a home module is allowed where it suits best.
- **Grid note:** `offset-{bp}-N` sets the start column to N + 1 (rulebook 4).
- T2 and T3 are included as worked inner-page references.

When the template is ready, send the `.html` file (and any new images) back to the project owner to publish.
