# Jack Bahadur Rana — HR & Administration Portfolio

Static, zero-dependency personal portfolio and installable Progressive Web App (PWA) for **Jack Bahadur Rana** (*Asst. Manager – HR & Admin*), built for GitHub Pages.

## Highlights

- **Executive Snapshot & Experience Timeline:** Covers 5 years across **Apollo Supply Chain**, **Maruthi Plastics & Packaging Chennai Pvt. Ltd.**, and **Imperial Auto Industries** (300+ monthly payroll scope, zero audit non-compliance, HRONE HRMS rollout, greenfield plant set-up, and casual labour governance).
- **Interactive UX:**
  - Light / Dark theme toggle (saved in `localStorage`)
  - Domain filter pills across Core Competencies (*Payroll & Compliance*, *HR & Workforce*, *Systems & Plant Admin*)
  - Accessible case-study modal breakdowns under *Key Initiatives & Research*
  - One-click **Save / Print Resume PDF** (dedicated `@media print` resume header & layout)
  - Direct **Email**, **Call**, **Copy Email/Phone**, and client-side **vCard (`.vcf`)** download
- **SEO & PWA Ready:** Open Graph & Twitter preview card (`icons/og-card.png`), `Person` JSON-LD schema, transparent & maskable app icons, and offline-capable service worker (`service-worker.js`).

## Package Structure

- `index.html` — Single-page portfolio, print stylesheet, structured data, and interactive scripts
- `manifest.json` — Web App Manifest with `any` and `maskable` icons plus launcher shortcuts
- `service-worker.js` — Network-first HTML and stale-while-revalidate asset caching (`jack-rana-portfolio-v6`)
- `icons/icon-192.png` & `icons/icon-512.png` — Transparent-corner app icons (`purpose: "any"`)
- `icons/icon-maskable-512.png` — Full-bleed safe-zone icon (`purpose: "maskable"`)
- `icons/og-card.png` — `1200x630` Open Graph / LinkedIn preview card
- `README.txt` — Quick deployment checklist

## Deploying to GitHub Pages

1. Upload the site files (`index.html`, `manifest.json`, `service-worker.js`, `README.md`, and the `icons/` folder) to the root of your GitHub repository. *(You can omit `icons.zip` from the live upload as it is only a local backup archive.)*
2. Commit changes to the `main` branch.
3. Open **Settings → Pages**, select **Deploy from a branch**, choose `main` and `/(root)`, and click **Save**.
4. Open the published HTTPS URL and optionally verify `Install app` / `Add to Home screen` in Chrome or Edge.

## Pre-Publish Checklist

- Verify all personal details, job titles, dates, and contact info (`ranagms37@gmail.com`, `+91 81240 03585`).
- Confirm the LinkedIn URL (`https://www.linkedin.com/in/jack-rana`) resolves to the intended profile.
- Once your live GitHub Pages URL is published, you may optionally add `<link rel="canonical" href="https://<username>.github.io/<repo>/" />` and `og:url` in `index.html`.
