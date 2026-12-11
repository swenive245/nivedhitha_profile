import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.dirname(fileURLToPath(import.meta.url));

/**
 * Resolves the Vite base path without hardcoding any username or repository name.
 * Priority:
 * 1. Explicit VITE_BASE_PATH (e.g. "/" for custom domain or "/repo/" for project site)
 * 2. Automatic GitHub Actions detection via GITHUB_REPOSITORY (unless CNAME exists)
 * 3. "/" for local development & custom domains
 */
function resolveBasePath(env: Record<string, string>): string {
  const explicit = env.VITE_BASE_PATH?.trim();
  if (explicit) {
    return explicit.endsWith('/') ? explicit : `${explicit}/`;
  }

  const hasCustomDomainCname = fs.existsSync(path.resolve(rootDir, 'public/CNAME'));
  if (hasCustomDomainCname) {
    return '/';
  }

  const ghRepo = process.env.GITHUB_REPOSITORY;
  if (ghRepo && ghRepo.includes('/')) {
    const [, repoName] = ghRepo.split('/');
    // User/organization root pages (<user>.github.io) serve at "/"
    if (repoName.endsWith('.github.io')) {
      return '/';
    }
    return `/${repoName}/`;
  }

  return '/';
}

interface StaticRouteMeta {
  route: string;
  title: string;
  description: string;
  priority: string;
  changefreq: 'weekly' | 'monthly';
}

const staticRoutesMeta: StaticRouteMeta[] = [
  {
    route: '/',
    title: 'Vectarise Analytics | AI, Analytics & Digital Solutions',
    description:
      'Turning Technology & Intelligence into Business Growth. Vectarise Analytics provides SEO, Google Ads, Meta Ads, AI automation, data analytics, and custom web software for businesses in India and worldwide.',
    priority: '1.0',
    changefreq: 'weekly',
  },
  {
    route: '/about',
    title: 'About Vectarise Analytics | Technology, AI & Digital Growth Company',
    description:
      'Vectarise Analytics is a technology and digital solutions company led by Nivedhitha, helping Indian and international businesses build stronger digital systems, analytics and automation.',
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    route: '/services',
    title: 'Services: Digital Marketing, AI Automation, Analytics & Web Development | Vectarise Analytics',
    description:
      'Explore modular services from Vectarise Analytics: SEO, Google Ads, Meta Ads, AI agent & workflow automation, business intelligence dashboards, and custom web & e-commerce software.',
    priority: '0.9',
    changefreq: 'weekly',
  },
  {
    route: '/portfolio',
    title: 'Portfolio: Live Client Work, Software & Blueprints | Vectarise Analytics',
    description:
      'View Vectarise Analytics projects including HoneyBee Learning (live e-commerce platform), BPS Expense Tracker, BPS Income, and digital marketing & analytics blueprints.',
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    route: '/process',
    title: 'Our Approach & Engagement Models | Vectarise Analytics',
    description:
      'Discover how Vectarise Analytics delivers digital marketing, AI automation, analytics and software projects—plus one-time project and monthly retainer options.',
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    route: '/contact',
    title: 'Contact Vectarise Analytics | Start a Digital, AI or Analytics Project',
    description:
      'Contact Vectarise Analytics (vectariseanalytics@gmail.com, +91 95971 77983) to discuss Digital Marketing, AI & Automation, Data Analytics, or Web & Software Development.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    route: '/privacy-policy',
    title: 'Privacy Policy | Vectarise Analytics',
    description: 'Privacy policy notice for Vectarise Analytics (https://vectariseanalytics.in).',
    priority: '0.4',
    changefreq: 'monthly',
  },
  {
    route: '/terms',
    title: 'Terms & Conditions | Vectarise Analytics',
    description: 'Terms and conditions notice for Vectarise Analytics (https://vectariseanalytics.in).',
    priority: '0.4',
    changefreq: 'monthly',
  },
];

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/**
 * Generates:
 * 1. GitHub Pages SPA 404.html fallback
 * 2. Route-specific static HTML shells (dist/<route>/index.html) so search & AI
 *    crawlers receive HTTP 200 OK and accurate per-route title/meta/canonical tags
 * 3. sitemap.xml and AI-crawler-friendly robots.txt
 */
function staticSiteArtifactsPlugin(basePath: string, siteUrl: string): Plugin {
  const normalizedBase = basePath.endsWith('/') ? basePath : `${basePath}/`;
  const cleanSiteUrl = siteUrl.replace(/\/+$/, '');

  return {
    name: 'static-site-artifacts',
    closeBundle() {
      const distDir = path.resolve(rootDir, 'dist');
      if (!fs.existsSync(distDir)) return;

      // 1. Emit 404.html for unknown routes / fallback SPA routing
      const spa404 = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex, nofollow" />
    <title>Redirecting…</title>
    <script>
      (function () {
        var base = ${JSON.stringify(normalizedBase)};
        var target = window.location.pathname + window.location.search + window.location.hash;
        try {
          sessionStorage.setItem('gh_spa_redirect', target);
        } catch (e) {}
        window.location.replace(base);
      })();
    </script>
  </head>
  <body style="background:#071426;color:#ffffff;font-family:system-ui,sans-serif;"></body>
</html>
`;
      fs.writeFileSync(path.join(distDir, '404.html'), spa404, 'utf-8');

      // 2. Emit per-route HTTP-200 HTML shells with tailored SEO & OG metadata
      const baseIndexHtmlPath = path.join(distDir, 'index.html');
      if (fs.existsSync(baseIndexHtmlPath) && cleanSiteUrl) {
        const baseHtml = fs.readFileSync(baseIndexHtmlPath, 'utf-8');
        for (const meta of staticRoutesMeta) {
          if (meta.route === '/') continue;

          const routeCanonical = `${cleanSiteUrl}${meta.route}`;
          const safeTitle = escapeHtmlAttr(meta.title);
          const safeDesc = escapeHtmlAttr(meta.description);

          const routeHtml = baseHtml
            .replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`)
            .replace(
              /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
              `<meta name="description" content="${safeDesc}" />`
            )
            .replace(
              /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
              `<link rel="canonical" href="${routeCanonical}" />`
            )
            .replace(
              /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
              `<meta property="og:title" content="${safeTitle}" />`
            )
            .replace(
              /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
              `<meta property="og:description" content="${safeDesc}" />`
            )
            .replace(
              /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
              `<meta property="og:url" content="${routeCanonical}" />`
            )
            .replace(
              /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
              `<meta name="twitter:title" content="${safeTitle}" />`
            )
            .replace(
              /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
              `<meta name="twitter:description" content="${safeDesc}" />`
            );

          const routeDir = path.join(distDir, meta.route.replace(/^\/+/, ''));
          fs.mkdirSync(routeDir, { recursive: true });
          fs.writeFileSync(path.join(routeDir, 'index.html'), routeHtml, 'utf-8');
        }
      }

      // 3. Generate sitemap.xml and robots.txt aligned with siteUrl
      if (cleanSiteUrl) {
        const today = new Date().toISOString().split('T')[0];
        const urls = staticRoutesMeta
          .map(
            (meta) => `  <url>
    <loc>${cleanSiteUrl}${meta.route === '/' ? '/' : meta.route}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${meta.changefreq}</changefreq>
    <priority>${meta.priority}</priority>
  </url>`
          )
          .join('\n');

        const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
        fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemap, 'utf-8');

        const robots = `User-agent: *
Allow: /

User-agent: Googlebot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Bingbot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: GPTBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

Sitemap: ${cleanSiteUrl}/sitemap.xml
`;
        fs.writeFileSync(path.join(distDir, 'robots.txt'), robots, 'utf-8');
      }
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const basePath = resolveBasePath(env);
  const siteUrl = env.VITE_SITE_URL?.trim() || 'https://vectariseanalytics.in';

  return {
    base: basePath,
    plugins: [
      react(),
      tailwindcss(),
      staticSiteArtifactsPlugin(basePath, siteUrl),
    ],
    build: {
      outDir: 'dist',
      sourcemap: false,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules/react') || id.includes('node_modules/react-router')) {
              return 'react-vendor';
            }
            if (id.includes('node_modules/framer-motion')) {
              return 'motion';
            }
            if (id.includes('node_modules/lucide-react')) {
              return 'icons';
            }
            return undefined;
          },
        },
      },
    },
  };
});
