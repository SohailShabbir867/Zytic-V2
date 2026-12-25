import { build, defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { copyFile, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { getMetaTags, getPageSeo, HOME_SCHEMA, SEO_PAGES, SITE_ORIGIN } from './src/data/seo.js';

const escape = (value) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

function buildStaticPages() {
  let config;

  return {
    name: 'zytic-static-pages',
    apply: 'build',
    configResolved(resolved) { config = resolved; },
    async closeBundle() {
      const outDir = resolve(config.root, config.build.outDir);
      const serverDir = resolve(config.root, 'node_modules/.vite/zytic-prerender');
      await build({
        configFile: false,
        root: config.root,
        base: config.base,
        mode: config.mode,
        plugins: [react()],
        build: {
          ssr: resolve(config.root, 'src/entry-server.jsx'),
          outDir: serverDir,
          copyPublicDir: false,
          emptyOutDir: false,
          rollupOptions: { output: { entryFileNames: 'entry-server.mjs' } },
        },
      });

      const { renderPage } = await import(pathToFileURL(resolve(serverDir, 'entry-server.mjs')).href);
      const template = await readFile(resolve(outDir, 'index.html'), 'utf8');
      const publicPaths = Object.keys(SEO_PAGES);
      const basePrefix = config.base.replace(/\/+$/, '');

      if (!template.includes('<!--page-content-->') || !template.includes('<!--page-metadata-->')) {
        throw new Error('Static rendering requires page-content and page-metadata placeholders in index.html.');
      }

      for (const path of [...publicPaths, '/404']) {
        const page = getPageSeo(path);
        const meta = getMetaTags(page)
          .filter(([, , value]) => value)
          .map(([attribute, key, value]) => `<meta ${attribute}="${key}" content="${escape(value)}">`);
        if (page.canonical) meta.push(`<link rel="canonical" href="${escape(page.canonical)}">`);
        if (path === '/') {
          meta.push(`<script id="site-schema" type="application/ld+json">${JSON.stringify(HOME_SCHEMA).replaceAll('<', '\\u003c')}</script>`);
        }

        const ssrLocation = basePrefix + path;
        const html = template
          .replace('id="root"', () => `id="root" data-path="${path}"`)
          .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${escape(page.title)}</title>`)
          .replace('<!--page-metadata-->', () => meta.join('\n    '))
          .replace('<!--page-content-->', () => renderPage(ssrLocation, config.base));
        await writeFile(resolve(outDir, path === '/' ? 'index.html' : `${path.slice(1)}.html`), html);
      }

      await copyFile(resolve(config.root, 'src/assets/about-studio.webp'), resolve(outDir, 'social-preview.webp'));
      await writeFile(resolve(outDir, '.nojekyll'), '');
      await writeFile(resolve(outDir, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE_ORIGIN}/sitemap.xml\n`);
      const urls = publicPaths.map((path) => `  <url><loc>${escape(getPageSeo(path).canonical)}</loc></url>`).join('\n');
      await writeFile(resolve(outDir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
    },
  };
}

const rawBase = process.env.VITE_BASE;
const base = !rawBase ? '/Zytic-V2/' : rawBase === 'root' ? '/' : rawBase;

export default defineConfig({
  base,
  plugins: [react(), buildStaticPages()],
  server: {
    port: 5198,
    open: false,
    proxy: {
      '/api': 'http://127.0.0.1:8787',
    },
  },
});
