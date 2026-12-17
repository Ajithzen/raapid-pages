# RAAPID pages

Design builds of RAAPID website pages, plus the design rules they follow.

```
raapid-pages/
├── RAAPID-Design-Starter/        Main rule reference: starter kit v005 (17 Dec 2026), kept exactly as provided
│   ├── START-HERE.md / CLAUDE.md   how to work on a template (what's new in each version)
│   ├── RAAPID-DESIGN-RULEBOOK.md   the design rulebook (Swiss style, grid, type, colour, lines)
│   ├── RAAPID-UI-KIT.html          type, colour, buttons and components
│   ├── RAAPID-Website-HomePage-V006.html   T1 master: header, footer, grid, look and feel
│   ├── RAAPID-Website-T2-…, T3-… (4), T12-… (2), T15-… (2)   reference templates
│   ├── _tools/audit-breaks.js      line-break checker
│   └── assets/
├── downloads/                    One zip per page: only that page's index.html + the assets it uses
└── pages/
    └── L1/                        Level-1 pages, one folder each, each with its own Vercel link
        └── providers-health-systems/   T2 · Providers & Health Systems
    └── L2/
        └── prospective-risk-adjustment/   T3 · Prospective Risk Adjustment
```

## Pages

| Level | Folder | Page | Live link | Download (page only) |
|---|---|---|---|---|
| L1 | `pages/L1/providers-health-systems/` | T2 · Providers & Health Systems | https://raapid-providers-health-systems.vercel.app | [providers-health-systems.zip](https://github.com/Ajithzen/raapid-pages/raw/main/downloads/providers-health-systems.zip) |
| L2 | `pages/L2/prospective-risk-adjustment/` | T3 · Prospective Risk Adjustment | https://raapid-prospective-risk-adjustment.vercel.app | [prospective-risk-adjustment.zip](https://github.com/Ajithzen/raapid-pages/raw/main/downloads/prospective-risk-adjustment.zip) |
| L2 | `pages/L2/prospective-risk-adjustment/how-it-works/` | T3 · Prospective · How It Works infographic only | https://raapid-prospective-risk-adjustment.vercel.app/how-it-works/ | [prospective-how-it-works.zip](https://github.com/Ajithzen/raapid-pages/raw/main/downloads/prospective-how-it-works.zip) |

Each page folder is a static site: `index.html` plus the `assets/` it uses. No build step.
The download zip holds just one folder with `index.html` and the images it actually uses; unzip and open `index.html` in a browser.

## Rules
Every page follows `RAAPID-Design-Starter/RAAPID-DESIGN-RULEBOOK.md` and the UI kit. The rulebook, UI kit and other provided files are reference only and are not edited.

## How updates go live
1. Edit the page in `RAAPID-Design-Starter/`, copy it into its folder under `pages/`.
2. Rebuild that page's zip in `downloads/` (index.html + only the assets it references).
3. Commit and push to `main`.
4. Vercel redeploys that page automatically (about a minute).

## Adding a new page
Create `pages/<level>/<page-name>/` with its `index.html` and `assets/`, push, then in Vercel: Add New → Project → import `raapid-pages` → set **Root Directory** to that folder. Each page gets its own `*.vercel.app` link.
