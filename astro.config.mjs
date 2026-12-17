import { readdirSync, readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { ACTUALIZADO, SITE_URL } from './src/consts.mjs';

// Fecha real de cada página para el sitemap: sale del campo «actualizado» de su archivo.
const fechas = {};
for (const [carpeta, base] of [['articulos', '/'], ['ejercicios', '/ejercicios/']])
  for (const f of readdirSync(`./src/content/${carpeta}`))
    fechas[`${base}${f.replace('.md', '')}/`] = readFileSync(`./src/content/${carpeta}/${f}`, 'utf8').match(/^actualizado: (\S+)/m)[1];

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  vite: { build: { assetsInlineLimit: 0 } }, // Sin scripts en línea: la política de seguridad (public/_headers) los bloquea.
  integrations: [sitemap({
    namespaces: { news: false, xhtml: false, image: false, video: false },
    serialize: (p) => ({ ...p, lastmod: fechas[new URL(p.url).pathname] ?? ACTUALIZADO }),
  })],
});
