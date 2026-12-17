// JSON-LD de cada página. Un solo @graph, con la organización y el sitio compartidos por @id.
import { AUTOR, AUTOR_URL, IMAGEN, LIBRO, SITE_NAME, SITE_URL } from '../consts.mjs';

const abs = (r) => new URL(r, SITE_URL).href;
const ORG = { '@type': 'Organization', '@id': abs('/#editor'), name: AUTOR, url: AUTOR_URL || abs('/aviso-legal/') };
const SITIO = { '@type': 'WebSite', '@id': abs('/#sitio'), url: abs('/'), name: SITE_NAME, inLanguage: 'es', publisher: { '@id': ORG['@id'] } };

export const sitio = (descripcion) => ({ ...SITIO, description: descripcion });

// ruta: la misma lista que usan las migas visibles, [[href, texto], …]; el último es la página actual.
export const migas = (ruta, pagina) => ({
  '@type': 'BreadcrumbList',
  itemListElement: ruta.map(([h, t], i) => ({ '@type': 'ListItem', position: i + 1, name: t, item: abs(h || pagina) })),
});

export const articulo = (d, pagina) => ({
  '@type': 'Article', headline: d.h1, description: d.descripcion, inLanguage: 'es',
  mainEntityOfPage: abs(pagina), image: [abs(IMAGEN.src)],
  datePublished: d.publicado.toISOString().slice(0, 10), dateModified: d.actualizado.toISOString().slice(0, 10),
  author: { '@id': ORG['@id'] }, publisher: { '@id': ORG['@id'] }, isPartOf: { '@id': SITIO['@id'] }, isAccessibleForFree: true,
  mentions: { '@type': 'Book', name: LIBRO.titulo, author: { '@type': 'Person', name: LIBRO.autora } },
});

export const faq = (grupos) => ({
  '@type': 'FAQPage', inLanguage: 'es',
  mainEntity: grupos.flatMap(([, qs]) => qs).map((q) => ({ '@type': 'Question', name: q.p, acceptedAnswer: { '@type': 'Answer', text: q.r.join(' ') } })),
});

// Se escapa «<» para que ningún texto pueda cerrar la etiqueta <script>.
export const json = (nodos) => JSON.stringify({ '@context': 'https://schema.org', '@graph': [ORG, ...(nodos.some((n) => n['@type'] === 'WebSite') ? [] : [SITIO]), ...nodos] }).replaceAll('<', '\\u003c');
