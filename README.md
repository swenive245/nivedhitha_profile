# Vectarise Analytics — Official Company Website

Official static web platform for **Vectarise Analytics** (`https://vectariseanalytics.in`) — a Digital Technology, AI, Analytics, and Business Growth Solutions company serving Indian and international businesses.

---

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 8** (production bundler with custom-domain root `/` build, `CNAME` bundling, `404.html` SPA fallback, and `sitemap.xml` / `robots.txt` generation)
- **Tailwind CSS v4**
- **React Router DOM v7**
- **Lucide React** icons + custom Vectarise geometric SVG brand mark
- **Framer Motion** (subtle entrance animation respecting `prefers-reduced-motion`)

---

## Project Structure

```text
public/
├── CNAME                 # Custom domain declaration (vectariseanalytics.in)
├── favicon.svg           # Vectarise geometric brand favicon
├── og-cover.svg          # Vectarise Analytics social sharing card
├── robots.txt
└── sitemap.xml
src/
├── config/
│   ├── brand.ts          # Central company identity, founders, domain, contact, analytics & form config
│   └── consent.ts        # Cookie consent persistence helper
├── data/                 # Modular content modules
│   ├── blog.ts
│   ├── engagement.ts
│   ├── faqs.ts
│   ├── industries.ts
│   ├── navigation.ts
│   ├── portfolio.ts      # Live Client Projects, Personal Projects, Concept & Demonstration Projects
│   ├── process.ts
│   ├── services.ts       # Modular Digital Marketing, AI & Automation, Data & Analytics, Web & Software
│   ├── showcase.ts
│   ├── testimonials.ts
│   └── whyChooseMe.ts
├── components/           # Reusable UI components
├── sections/             # Modular homepage & inner page sections
├── pages/                # Route views (/, /about, /services, /portfolio, /process, /blog, /contact, legal)
└── styles/index.css      # Deep navy + electric blue/cyan design tokens
```

---

## Central Brand & Environment Configuration

All company details live in `src/config/brand.ts` and can be overridden via `.env` (see `.env.example`) or GitHub Actions Repository Variables:

- `VITE_BRAND_NAME=Vectarise Analytics`
- `VITE_BRAND_SHORT=VECTARISE`
- `VITE_BRAND_SUBTITLE=ANALYTICS`
- `VITE_BRAND_OWNER=Nivedhitha`
- `VITE_BRAND_DESIGNATION=Founder | AI, Analytics & Digital Solutions`
- `VITE_SITE_URL=https://vectariseanalytics.in`
- `VITE_BASE_PATH=/`

---

## Local Development

```bash
npm install
npm run dev
```

Validation commands:

```bash
npm run typecheck
npm run lint
npm run build
npm run preview
```

---

## Contact Form & Analytics Readiness

- **Google Apps Script (Recommended, Free):** Deploy `scripts/google-apps-script-contact.gs` under `vectariseanalytics@gmail.com` as a Web App (`Execute as: Me`, `Who has access: Anyone`) and set `VITE_FORM_PROVIDER=apps_script` + `VITE_APPS_SCRIPT_URL=<your /exec URL>` in `.env` or GitHub Actions Variables. Optionally paste a Google Sheet ID into `SPREADSHEET_ID` inside the script to log leads automatically.
- **Alternative Providers:** Supports Formspree (`VITE_FORM_PROVIDER=formspree`), EmailJS (`VITE_FORM_PROVIDER=emailjs`), or transparent `mailto` fallback when `VITE_CONTACT_EMAIL` is configured.
- **Analytics:** `VITE_GA4_MEASUREMENT_ID`, `VITE_GSC_VERIFICATION`, and `VITE_META_PIXEL_ID` remain inactive until set and consented to via the cookie banner.

---

## GitHub Pages + Custom Domain (`vectariseanalytics.in`)

1. `public/CNAME` contains `vectariseanalytics.in`, and `vite.config.ts` resolves `base: '/'` automatically whenever `public/CNAME` is present.
2. `.github/workflows/deploy.yml` builds and deploys `dist/` (including `CNAME`, `404.html`, `sitemap.xml`, `robots.txt`) on pushes to `main`.
3. In GitHub **Settings → Pages**:
   - **Source:** GitHub Actions
   - **Custom domain:** `vectariseanalytics.in`
   - Enable **Enforce HTTPS** once DNS propagation completes.
