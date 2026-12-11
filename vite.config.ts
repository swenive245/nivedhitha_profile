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

/**
 * Generates GitHub Pages SPA 404.html fallback and updates robots.txt / sitemap.xml
 * when VITE_SITE_URL is configured.
 */
function staticSiteArtifactsPlugin(basePath: string, siteUrl: string): Plugin {
  const normalizedBase = basePath.endsWith('/') ? basePath : `${basePath}/`;
  const cleanSiteUrl = siteUrl.replace(/\/+$/, '');

  return {
    name: 'static-site-artifacts',
    closeBundle() {
      const distDir = path.resolve(rootDir, 'dist');
      if (!fs.existsSync(distDir)) return;

      // 1. Emit 404.html for GitHub Pages clean-URL SPA routing
      const spa404 = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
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

      // 2. Generate sitemap.xml and robots.txt aligned with siteUrl when configured
      if (cleanSiteUrl) {
        const routes = ['/', '/about', '/services', '/portfolio', '/process', '/blog', '/contact', '/privacy-policy', '/terms'];
        const today = new Date().toISOString().split('T')[0];
        const urls = routes
          .map(
            (route) => `  <url>
    <loc>${cleanSiteUrl}${route === '/' ? '/' : route}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${route === '/' || route === '/blog' ? 'weekly' : 'monthly'}</changefreq>
    <priority>${route === '/' ? '1.0' : route === '/services' || route === '/contact' ? '0.9' : '0.8'}</priority>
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
