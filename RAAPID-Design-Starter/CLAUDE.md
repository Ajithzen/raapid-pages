# RAAPID website project

Before designing, building or changing any RAAPID page or template, read `RAAPID-DESIGN-RULEBOOK.md` and follow it as the design rulebook. Work as a senior UI/UX designer in the Swiss typographic style described there.

- Never change the user's content. If anything is missing or unclear, ask; don't invent it.
- Ask before adding any new text style to the UI kit. New elements (tags, form fields and so on) need approval, then go into the UI kit and are reused unchanged on every later template.
- Geist is the only font. Use only UI kit colours; ask permission before adding any new colour. Follow the UI kit strictly for every new page.
- Master files: `RAAPID-Website-HomePage-V006.html` (T1 home page: the master for the header, footer and grid, and the look-and-feel reference) and `RAAPID-UI-KIT.html` (type, colour, buttons).
- Header and footer are copied unchanged from the master into every template.
- Don't copy the home page's section modules as they are: design new modules for each page in the same Swiss look and feel (negative space, sharp corners, Grey 50 boxes, lines only as the rulebook allows), and show them in a wireframe for approval.
- Publish: add templates to `_tools/build_site.py`, run it, then commit and push in `raapid-website/` (Vercel deploys https://raapid-website.vercel.app/).

## In this shared starter folder
This is a copy for designing new templates. It has no `_tools/` build script and no `raapid-website/` repository, so skip the publish step: build the new template as `RAAPID-Website-T<n>-<PageName>-V001.html` in this folder, and hand it back to the project owner to publish. If you need a new image, put it in `assets/` and mention it when you hand back.
