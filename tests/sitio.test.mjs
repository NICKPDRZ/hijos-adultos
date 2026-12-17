// Revisa el sitio ya compilado (dist). Ejecuta antes: npm run build
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { EJERCICIOS } from '../src/lib/datos.mjs';
import { LINEAS } from '../src/lib/ayuda.mjs';
import { MEDICION, SITE_URL } from '../src/consts.mjs';

// Única excepción a «nada de terceros»: el medidor sin cookies, que nunca va en el cuaderno.
const MEDIDOR = /<script type="module" src="https:\/\/static\.cloudflareinsights\.com\/beacon\.min\.js"[^>]*><\/script>/g;
const D = new URL('../dist/', import.meta.url);
const paginas = readdirSync(D, { recursive: true }).map((f) => f.replaceAll('\\', '/')).filter((f) => f.endsWith('.html') && !/^google[0-9a-f]+\.html$/.test(f))
  .map((f) => ({ f, ruta: '/' + f.replace(/index\.html$/, ''), html: readFileSync(new URL(f, D), 'utf8') }))
  .map((p) => ({ ...p, medidores: p.html.match(MEDIDOR)?.length ?? 0, html: p.html.replace(MEDIDOR, '') }));
const dec = (s) => s.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&');
const uno = (h, re) => dec(h.match(re)?.[1] ?? '');
const titulo = (p) => uno(p.html, /<title>(.*?)<\/title>/s);
const desc = (p) => uno(p.html, /<meta name="description" content="(.*?)"/s);

test('hay 24 páginas, una por ejercicio', () => {
  assert.equal(paginas.length, 24);
  for (const e of EJERCICIOS) {
    const p = paginas.find((x) => x.ruta === `/ejercicios/${e.slug}/`);
    assert.ok(p, e.slug);
    assert.ok(p.html.includes(`href="/cuaderno/#${e.hash}"`), `${e.slug} abre su ejercicio`);
  }
});

test('título y descripción únicos y dentro del largo', () => {
  for (const campo of [titulo, desc]) assert.equal(new Set(paginas.map(campo)).size, paginas.length);
  for (const p of paginas) {
    assert.ok(titulo(p) && titulo(p).length <= 60, `${p.f}: título de ${titulo(p).length}`);
    assert.ok(desc(p) && desc(p).length <= 155, `${p.f}: descripción de ${desc(p).length}`);
  }
});

test('un h1 por página, idioma y encabezados sin saltos', () => {
  for (const p of paginas) {
    assert.match(p.html, /<html lang="es"/);
    const n = [...p.html.matchAll(/<h([1-6])[\s>]/g)].map((m) => +m[1]);
    assert.equal(n.filter((x) => x === 1).length, 1, p.f);
    const cuerpo = n.slice(n.indexOf(1));
    cuerpo.forEach((x, i) => i && assert.ok(x - cuerpo[i - 1] <= 1, `${p.f}: salto h${cuerpo[i - 1]} a h${x}`));
  }
});

test('los enlaces internos y sus anclas existen', () => {
  const hashes = new Set(['inicio', 'resultados', ...EJERCICIOS.map((e) => e.hash)]);
  for (const p of paginas) for (const [, h] of p.html.matchAll(/<a\s[^>]*?href="([^"]+)"/g)) {
    if (/^(https?:|tel:|mailto:)/.test(h)) continue;
    const u = new URL(h, 'https://x' + p.ruta);
    const destino = paginas.find((x) => x.ruta === u.pathname);
    assert.ok(destino || existsSync(new URL('.' + u.pathname, D)), `${p.f} -> ${h}`);
    if (u.hash) {
      const id = decodeURIComponent(u.hash.slice(1));
      assert.ok((u.pathname === '/cuaderno/' && hashes.has(id)) || destino.html.includes(`id="${id}"`), `${p.f} -> ${h}`);
    }
  }
});

test('ninguna página queda sin enlaces que lleven a ella', () => {
  for (const p of paginas.filter((x) => x.f !== '404.html'))
    assert.ok(paginas.some((o) => o !== p && o.html.includes(`href="${p.ruta}"`)), p.ruta);
});

test('privacidad: sin recursos de terceros y JavaScript solo donde hace falta', () => {
  for (const p of paginas) {
    for (const [, u] of p.html.matchAll(/<(?:script|img|iframe|source)\b[^>]*?\ssrc="([^"]+)"/g)) assert.ok(u.startsWith('/'), `${p.f}: ${u}`);
    for (const [t] of p.html.matchAll(/<link\b[^>]*>/g)) if (/stylesheet|preload|preconnect|icon/.test(t)) assert.ok(!/href="https?:/.test(t), `${p.f}: ${t}`);
    assert.ok(!/document\.cookie/.test(p.html));
    if (!['/cuaderno/', '/privacidad/'].includes(p.ruta)) assert.ok(!/<script(?![^>]*ld\+json)/.test(p.html), `${p.f} carga JavaScript`);
  }
});

test('el cuaderno no se mide; el resto, una sola vez', () => {
  for (const p of paginas) {
    assert.equal(p.medidores, MEDICION && p.ruta !== '/cuaderno/' ? 1 : 0, p.f);
    assert.ok(!p.html.includes('cloudflareinsights'), p.f);
  }
});

test('avisos, ayuda en crisis y libro en todas las páginas', () => {
  for (const p of paginas) {
    assert.match(p.html, /no diagnostica ni reemplaza la terapia/, p.f);
    for (const l of LINEAS) assert.ok(p.html.includes(`tel:${l.tel}`), `${p.f}: ${l.pais}`);
    assert.ok(p.html.includes('editorialsirio.com'), p.f);
  }
  for (const r of ['/', '/cuaderno/', '/privacidad/']) assert.match(paginas.find((p) => p.ruta === r).html, /no salen de tu navegador|solo en este navegador/i);
});

const meta = (p, n) => dec(p.html.match(new RegExp(`<meta (?:property|name)="${n}" content="(.*?)"`, 's'))?.[1] ?? '');
const grafo = (p) => JSON.parse(p.html.match(/ld\+json">(.*?)<\/script>/s)?.[1] ?? '{"@graph":[]}')['@graph'];
const visible = (p) => dec(p.html.replace(/<script.*?<\/script>/gs, '').replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ');

test('canónica, Open Graph y Twitter en todas las páginas', () => {
  const png = readFileSync(new URL('compartir.png', D));
  assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630]);
  for (const p of paginas) {
    for (const n of ['og:title', 'twitter:title']) assert.equal(meta(p, n), titulo(p), `${p.f} ${n}`);
    for (const n of ['og:description', 'twitter:description']) assert.equal(meta(p, n), desc(p), `${p.f} ${n}`);
    for (const n of ['og:image', 'twitter:image']) assert.equal(meta(p, n), new URL('/compartir.png', SITE_URL).href, p.f);
    assert.equal(meta(p, 'twitter:card'), 'summary_large_image');
    const c = p.html.match(/rel="canonical" href="(.*?)"/)?.[1];
    if (p.f === '404.html') { assert.equal(c, undefined); assert.match(p.html, /name="robots" content="noindex"/); }
    else { assert.equal(c, SITE_URL + p.ruta); assert.equal(meta(p, 'og:url'), c); assert.ok(!/noindex/.test(p.html), p.f); }
  }
});

test('datos estructurados: el tipo correcto en cada página y fieles a lo visible', () => {
  for (const p of paginas.filter((x) => x.f !== '404.html')) {
    const g = grafo(p), de = (t) => g.filter((n) => n['@type'] === t);
    assert.equal(de('WebSite').length, 1, p.f);
    assert.equal(de('BreadcrumbList').length, p.ruta === '/' ? 0 : 1, p.f);
    assert.equal(de('Article').length, /^\/ejercicios\/.+|padre|internalizador|fantasia|parentificacion/.test(p.ruta) ? 1 : 0, p.f);
    assert.equal(de('FAQPage').length, p.ruta === '/preguntas-frecuentes/' ? 1 : 0, p.f);
    const h1 = dec(p.html.match(/<h1[^>]*>(.*?)<\/h1>/s)[1]);
    for (const a of de('Article')) { assert.equal(a.headline, h1); assert.match(a.datePublished, /^\d{4}-\d\d-\d\d$/); assert.ok(a.dateModified >= a.datePublished); }
    for (const f of de('FAQPage')) for (const q of f.mainEntity) { assert.ok(visible(p).includes(q.name), q.name); assert.ok(visible(p).includes(q.acceptedAnswer.text), q.name); }
    for (const b of de('BreadcrumbList')) for (const i of b.itemListElement) assert.ok(paginas.some((x) => SITE_URL + x.ruta === i.item), `${p.f}: ${i.item}`);
    const ids = new Set(g.map((n) => n['@id']));
    JSON.stringify(g, (k, v) => { if (v && typeof v === 'object' && Object.keys(v).join() === '@id') assert.ok(ids.has(v['@id']), v['@id']); return v; });
  }
});

test('sitemap y robots.txt', () => {
  const sm = readFileSync(new URL('sitemap-0.xml', D), 'utf8');
  const locs = [...sm.matchAll(/<loc>(.*?)<\/loc><lastmod>\d{4}-/g)].map((m) => m[1]).sort();
  assert.deepEqual(locs, paginas.filter((p) => p.f !== '404.html').map((p) => SITE_URL + p.ruta).sort());
  const r = readFileSync(new URL('robots.txt', D), 'utf8');
  assert.ok(r.includes(`Sitemap: ${SITE_URL}/sitemap-index.xml`));
  assert.ok(!/^Disallow: \//m.test(r));
});

test('el archivo de verificación de Google sigue publicado', () => {
  assert.equal(readFileSync(new URL('google1005f21a7fa34fbc.html', D), 'utf8').trim(), 'google-site-verification: google1005f21a7fa34fbc.html');
});

test('cabeceras de seguridad: nada puede enviarse a otros sitios', () => {
  const archivo = readFileSync(new URL('_headers', D), 'utf8').replace(/\r/g, '');
  const bloque = (ruta) => archivo.split(/\n(?=\/)/).find((b) => b.startsWith(ruta + '\n'));
  const regla = (ruta, n) => bloque(ruta).match(/^  Content-Security-Policy: (.*)/m)[1].split(';').map((x) => x.trim().split(' ')).find((x) => x[0] === n)?.slice(1);
  for (const r of ['/*', '/cuaderno/*']) {
    assert.deepEqual(regla(r, 'default-src'), ["'none'"]);
    assert.deepEqual(regla(r, 'form-action'), ["'none'"]);
    const extra = (u) => (r === '/*' ? [u] : []);
    assert.deepEqual(regla(r, 'connect-src'), ["'self'", ...extra('https://cloudflareinsights.com')]);
    assert.deepEqual(regla(r, 'script-src'), ["'self'", ...extra('https://static.cloudflareinsights.com')]);
  }
  // Sin quitar antes la general, Cloudflare uniría las dos cabeceras.
  assert.match(bloque('/cuaderno/*'), /^  ! Content-Security-Policy$/m);
  assert.match(bloque('/cuaderno/*'), /^  Referrer-Policy: no-referrer$/m);
  // La política bloquea scripts en línea: ninguna página puede depender de ellos.
  for (const p of paginas) for (const [t] of p.html.matchAll(/<script\b[^>]*>/g)) assert.match(t, /ld\+json|src="\/_astro\//, p.f);
});
