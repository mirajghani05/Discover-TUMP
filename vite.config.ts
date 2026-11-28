import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const routes = [
  '', '/villages', '/villages/tump', '/villages/balicha', '/villages/mand', '/villages/zamoran',
  '/history', '/culture', '/geography', '/agriculture', '/education', '/healthcare',
  '/tourism', '/district', '/businesses', '/news', '/news/tump-district-notification',
  '/news/first-khuli-kachehri-tump', '/news/tump-qalat-archaeological-record',
  '/map', '/gallery', '/contribute', '/search',
];

function seoFiles(siteUrl: string): Plugin {
  return {
    name: 'discover-tump-seo-files',
    apply: 'build',
    closeBundle() {
      const base = siteUrl.replace(/\/$/, '');
      const today = new Date().toISOString().slice(0, 10);
      const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map((route) => `  <url><loc>${base}${route}</loc><lastmod>${today}</lastmod><changefreq>weekly</changefreq><priority>${route === '' ? '1.0' : '0.7'}</priority></url>`).join('\n')}\n</urlset>\n`;
      writeFileSync(resolve(process.cwd(), 'dist/sitemap.xml'), xml);
      writeFileSync(resolve(process.cwd(), 'dist/robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`);
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const siteUrl =
    env.VITE_SITE_URL ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'https://discover-tump.vercel.app');

  return {
    plugins: [react(), seoFiles(siteUrl)],
    resolve: {
      alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    },
    build: {
      target: 'es2020',
      rollupOptions: {
        output: {
          manualChunks: {
            leaflet: ['leaflet', 'react-leaflet'],
            react: ['react', 'react-dom', 'react-router-dom'],
          },
        },
      },
    },
  };
});
