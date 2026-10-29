import path from 'path';
import fs from 'fs';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { createServer, defineConfig, type Plugin, type ViteDevServer } from 'vite';

import runtimeErrorOverlay from '@replit/vite-plugin-runtime-error-modal';
import { loadPublicSitesConfig } from './src/lib/public-sites-config';
import { resolvedPublicSites } from './src/lib/resolve-public-site-urls';
import { INTERNAL_REDIRECTS, externalRedirectFor } from './src/lib/redirects';

const rawPort = process.env.PORT;

if (!rawPort) {
  throw new Error(
    'PORT environment variable is required but was not provided.',
  );
}

const port = Number(rawPort);

if (Number.isNaN(port) || port <= 0) {
  throw new Error(`Invalid PORT value: "${rawPort}"`);
}

const basePath = process.env.BASE_PATH;

if (!basePath) {
  throw new Error(
    'BASE_PATH environment variable is required but was not provided.',
  );
}

const root = path.resolve(import.meta.dirname);

// Resolve config.yaml + runtime flags at build time (was next.config.mjs env).
// Only the resolved public URLs reach the browser bundle.
process.chdir(root);
const publicSites = resolvedPublicSites(loadPublicSitesConfig());

const siteOrigin = (
  process.env.VITE_SITE_URL?.trim() ||
  process.env.VITE_PUBLIC_SITE_URL?.trim() ||
  'https://spineinnovtech.com'
).replace(/\/+$/, '');
process.env.VITE_SITE_ORIGIN = siteOrigin;

/** Next metadata routes (app/sitemap.ts, app/robots.ts) rendered to static files. */
async function renderMetaRoutes(server: ViteDevServer) {
  const sitemapMod = await server.ssrLoadModule('/src/app/sitemap.ts');
  const robotsMod = await server.ssrLoadModule('/src/app/robots.ts');
  const entries = (await sitemapMod.default()) as Array<{
    url: string;
    lastModified?: string | Date;
    changeFrequency?: string;
    priority?: number;
  }>;
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const sitemapXml =
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    entries
      .map(
        (e) =>
          `<url>\n<loc>${esc(e.url)}</loc>\n` +
          (e.lastModified ? `<lastmod>${new Date(e.lastModified).toISOString()}</lastmod>\n` : '') +
          (e.changeFrequency ? `<changefreq>${e.changeFrequency}</changefreq>\n` : '') +
          (e.priority !== undefined ? `<priority>${e.priority}</priority>\n` : '') +
          '</url>',
      )
      .join('\n') +
    '\n</urlset>\n';
  const robots = robotsMod.default() as {
    rules: { userAgent?: string; allow?: string; disallow?: string };
    sitemap?: string;
  };
  const robotsTxt =
    `User-Agent: ${robots.rules.userAgent ?? '*'}\n` +
    (robots.rules.allow ? `Allow: ${robots.rules.allow}\n` : '') +
    (robots.rules.disallow ? `Disallow: ${robots.rules.disallow}\n` : '') +
    (robots.sitemap ? `\nSitemap: ${robots.sitemap}\n` : '');
  return { sitemapXml, robotsTxt };
}

function metaRoutesPlugin(): Plugin {
  let outDir = '';
  let isBuild = false;
  return {
    name: 'spine-meta-routes',
    configResolved(c) {
      outDir = c.build.outDir;
      isBuild = c.command === 'build';
    },
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = (req.url ?? '').split('?')[0];
        if (url !== '/sitemap.xml' && url !== '/robots.txt') return next();
        try {
          const { sitemapXml, robotsTxt } = await renderMetaRoutes(server);
          res.setHeader('Content-Type', url === '/sitemap.xml' ? 'application/xml' : 'text/plain');
          res.end(url === '/sitemap.xml' ? sitemapXml : robotsTxt);
        } catch (err) {
          next(err);
        }
      });
    },
    async closeBundle() {
      if (!isBuild) return;
      const server = await createServer({
        configFile: false,
        root,
        logLevel: 'error',
        resolve: { alias: { '@': path.resolve(root, 'src') } },
        define: sharedDefine,
        server: { middlewareMode: true, hmr: false, ws: false },
        appType: 'custom',
        optimizeDeps: { noDiscovery: true, include: [] },
      });
      try {
        const { sitemapXml, robotsTxt } = await renderMetaRoutes(server);
        fs.writeFileSync(path.join(outDir, 'sitemap.xml'), sitemapXml);
        fs.writeFileSync(path.join(outDir, 'robots.txt'), robotsTxt);
      } finally {
        await server.close();
      }
    },
  };
}

/** Preview server mirrors public/_redirects (301) and worker product-boundary redirects. */
function redirectsPlugin(): Plugin {
  return {
    name: 'spine-redirects',
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        const u = new URL(req.url ?? '/', 'http://local');
        const normalized = u.pathname.replace(/\/+$/, '') || '/';
        const internal = INTERNAL_REDIRECTS[normalized];
        const external = externalRedirectFor(u.pathname, u.search);
        if (internal) {
          res.statusCode = 301;
          res.setHeader('Location', internal + u.search);
          return res.end();
        }
        if (external) {
          res.statusCode = normalized === '/pricing' ? 308 : 302;
          res.setHeader('Location', external);
          return res.end();
        }
        next();
      });
    },
  };
}

const sharedDefine = {
  'import.meta.env.SPINE_PUBLIC_SITES_JSON': JSON.stringify(JSON.stringify(publicSites)),
};

export default defineConfig({
  base: basePath,
  define: sharedDefine,
  plugins: [
    react(),
    tailwindcss(),
    metaRoutesPlugin(),
    redirectsPlugin(),
    runtimeErrorOverlay(),
    ...(process.env.NODE_ENV !== 'production' &&
    process.env.REPL_ID !== undefined
      ? [
          await import('@replit/vite-plugin-cartographer').then((m) =>
            m.cartographer({
              root: path.resolve(import.meta.dirname, '..'),
            }),
          ),
          await import('@replit/vite-plugin-dev-banner').then((m) =>
            m.devBanner(),
          ),
        ]
      : []),
  ],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, 'src'),
      '@assets': path.resolve(
        import.meta.dirname,
        '..',
        '..',
        'attached_assets',
      ),
    },
    dedupe: ['react', 'react-dom'],
  },
  root,
  build: {
    outDir: path.resolve(import.meta.dirname, 'dist/public'),
    emptyOutDir: true,
  },
  server: {
    port,
    strictPort: true,
    host: '0.0.0.0',
    allowedHosts: true,
    fs: {
      strict: true,
    },
  },
  preview: {
    port,
    host: '0.0.0.0',
    allowedHosts: true,
  },
});
