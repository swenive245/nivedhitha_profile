# Nivedhitha Digital Growth — Personal Brand & Consultancy Website

A lightweight, responsive, static React + TypeScript + Tailwind CSS website designed for **Nivedhitha**, an Independent Digital Marketing Specialist based in India serving clients locally and internationally.

Built for zero-backend static hosting on **GitHub Pages** with clean URLs, central brand configurability, technical SEO readiness, and future migration flexibility to any custom domain.

---

## Tech Stack

- **React 19** + **TypeScript**
- **Vite** (production bundler with dynamic GitHub Pages `base` path detection & SPA `404.html` fallback)
- **Tailwind CSS v4**
- **React Router DOM**
- **Lucide React** icons
- **Framer Motion** (subtle entrance animation respecting `prefers-reduced-motion`)

---

## Project Structure

```text
src/
├── config/
│   └── brand.ts          # Single central file for brand name, owner, tagline, contact, SEO & analytics
├── data/                 # Structured content modules (easy to edit without touching layout code)
│   ├── blog.ts
│   ├── engagement.ts
│   ├── faqs.ts
│   ├── industries.ts
│   ├── navigation.ts
│   ├── portfolio.ts
│   ├── process.ts
│   ├── services.ts
│   ├── showcase.ts
│   ├── testimonials.ts
│   └── whyChooseMe.ts
├── components/           # Reusable UI building blocks (Header, Footer, Cards, Forms, SEO Meta, etc.)
├── sections/             # Page sections reused across Home & inner pages
├── pages/                # Route views (Home, About, Services, Portfolio, Process, Blog, Contact, Legal)
├── styles/index.css      # Theme palette & utility styles
├── App.tsx               # Routes & cookie-consent / analytics orchestration
└── main.tsx
```

---

## Editing Brand Name & Site Configuration

All branding is centralized in `src/config/brand.ts` (and optionally overridable via `.env` or GitHub repository variables):

1. Open `src/config/brand.ts` and update:
   - `brandName` (e.g. `"Nivedhitha Digital Growth"`)
   - `brandShortName` & `brandSubtitle`
   - `ownerName`, `designation`, `tagline`, `supportingStatement`
   - `portraitImageUrl` (replace placeholder with a real portrait image path or URL)
   - `contact` (`email`, `whatsappNumber`, `linkedinUrl`, `instagramUrl`)
2. Or copy `.env.example` to `.env` and set `VITE_BRAND_NAME`, `VITE_CONTACT_EMAIL`, etc.

---

## Local Development

```bash
npm install
npm run dev
```

Useful validation commands:

```bash
npm run typecheck
npm run lint
npm run build
npm run preview
```

---

## Contact Form Setup (Static Hosting)

GitHub Pages does not run server-side form handlers. Choose one of three options in `.env` (or GitHub Repository Variables):

1. **Formspree (Recommended):**
   - Create a form at Formspree and set `VITE_FORM_PROVIDER=formspree` and `VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/<your-id>`.
2. **EmailJS:**
   - Set `VITE_FORM_PROVIDER=emailjs`, `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY`.
3. **Email Client Fallback:**
   - Set `VITE_FORM_PROVIDER=mailto` alongside `VITE_CONTACT_EMAIL`.

When credentials are not configured, the form displays a clear configuration notice and prevents false "message sent" confirmations.

---

## Analytics & Search Console Setup

No tracking scripts load until IDs are set **and** the visitor accepts the cookie consent prompt:

- `VITE_GA4_MEASUREMENT_ID` (e.g. `G-XXXXXXXXXX`)
- `VITE_GSC_VERIFICATION` (Google Search Console verification token)
- `VITE_META_PIXEL_ID` (optional Meta Pixel ID)

---

## Adding Portfolio Projects, Testimonials, or Blog Posts

- **Portfolio:** Append entries to `portfolioProjects` in `src/data/portfolio.ts`. Replace `"Concept Project"` / `"Demonstration Project"` labels once real case studies are ready.
- **Testimonials:** Add verified entries to `testimonialsConfig.items` and set `enabled: true` in `src/data/testimonials.ts`.
- **Blog Articles:** Append objects to `blogPosts` in `src/data/blog.ts`.

---

## GitHub Pages Deployment

The workflow in `.github/workflows/deploy.yml` automatically builds and deploys on pushes to `main`.

1. In your GitHub repository, open **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. (Optional) Add any `VITE_*` configuration values under **Settings → Secrets and variables → Actions → Variables**.
4. Push to `main` — Vite automatically resolves the repository `base` path from `GITHUB_REPOSITORY` (or uses `/` when `public/CNAME` or `VITE_BASE_PATH=/` is present for a custom domain).

### Migrating to a Custom Domain

1. Add `public/CNAME` containing your domain (e.g. `www.yourdomain.com`).
2. Set `VITE_SITE_URL=https://www.yourdomain.com` (and optionally `VITE_BASE_PATH=/`).
3. Configure DNS records pointing to GitHub Pages or your new static host (Cloudflare Pages, Netlify, Vercel).
