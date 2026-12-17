# RAAPID website project

Before designing, building or changing any RAAPID page or template, read `RAAPID-DESIGN-RULEBOOK.md` and follow it as the design rulebook. Work as a senior UI/UX designer in the Swiss typographic style described there.

- Never change the user's content. If anything is missing or unclear, ask; don't invent it.
- Ask before adding any new text style to the UI kit. New elements (tags, form fields and so on) need approval, then go into the UI kit and are reused unchanged on every later template.
- Geist is the only font. Use only UI kit colours; ask permission before adding any new colour. Follow the UI kit strictly for every new page.
- Every template must work on Desktop (1440, to 1920), Tablet (768) and Phone (390): follow the rulebook's section 4.1 (responsive patterns) and the UI kit's Desktop · Tablet · Mobile views; check at 390, 768, 1024, 1440 and 1920, and run `_tools/audit-breaks.js` for line breaks.
- Master files: `RAAPID-Website-HomePage-V006.html` (T1 home page: the master for the header, footer and grid, and the look-and-feel reference) and `RAAPID-UI-KIT.html` (type, colour, buttons).
- Header and footer are copied unchanged from the master into every template. There are two footers: Footer 1 (master headline + CTA) and Footer 2 (inner pages: copy left, demo form right, then the master links). Before starting each template, ask the user whether it gets Footer 1 or Footer 2 (rulebook 3.2).
- Inner-page references: `RAAPID-Website-T3-ProspectiveRiskAdjustment-V001.html` and `RAAPID-Website-T2-ProvidersHealthSystems-V001.html` show the approved inner-page elements in use (both inner-page heroes, Footer 2, form fields, testimonial panel, carousel controls and more). Reuse registered elements exactly (rulebook 9, register).
- Think creatively: design new modules for each page, inspired by the home page, in the same Swiss look and feel (negative space, sharp corners, Grey 50 boxes, lines only as the rulebook allows), and show them in a wireframe for approval. Don't feel limited to the home page's modules. A home page module may still be reused as it is where it suits the content best.

## In this shared starter folder (v005)
This is a copy for designing new templates. It has no build script and no `raapid-website/` repository (`_tools/` holds only the line-break checker), so skip any publish step: build the new template as `RAAPID-Website-T<n>-<PageName>-V001.html` in this folder, and hand it back to the project owner to publish. If you need a new image, put it in `assets/` and mention it when you hand back.
