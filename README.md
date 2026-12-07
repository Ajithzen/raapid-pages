# RAAPID pages

Design builds of RAAPID website pages. Each page lives in its own folder and is deployed by its own Vercel project, which redeploys automatically on every push to `main`.

| Folder | Page | Live link |
|---|---|---|
| `providers-health-systems/` | T2 · Providers & Health Systems | https://raapid-providers-health-systems.vercel.app |

Each folder is a static site: `index.html` plus the `assets/` it uses. No build step.

## How updates go live
1. Edit the page, copy it into its folder here.
2. Commit and push to `main`.
3. Vercel redeploys that page automatically (about a minute).

## Adding a new page
Create a new folder (e.g. `health-plans/`) with its `index.html` and `assets/`, push, then in Vercel: Add New → Project → import `raapid-pages` → set **Root Directory** to the new folder. Each page gets its own `*.vercel.app` link.
