// Único lugar donde cambia la dirección del sitio. Si compras un dominio, edítala aquí
// (o define SITE_URL en Cloudflare Pages) y vuelve a desplegar.
export const SITE_URL = globalThis.process?.env?.SITE_URL || 'https://hijosadultos.pages.dev';
export const SITE_NAME = 'Hijos Adultos';
export const AUTOR = SITE_NAME; // Quién firma. Si pones otro nombre, también aparecerá en el pie y en el aviso legal.
export const AUTOR_URL = ''; // Si la completas, la firma se convierte en enlace.
export const CONTACTO = '';  // Correo o URL pública. Si está vacío, las páginas legales no muestran contacto.
export const GOOGLE = '';    // Código de Search Console (solo el valor de content="…"). Ver DESPLIEGUE.md.
// Identificador público de Cloudflare Web Analytics. Vacío = sin estadísticas. Nunca se carga en /cuaderno/.
export const MEDICION = 'cda9c4bf927c4a6390ba97af6a87865f';
export const ACTUALIZADO = '2026-12-17'; // Páginas sin fecha propia: home, cuaderno, preguntas, legales. Cámbiala al editarlas.
export const IMAGEN = { src: '/compartir.png', ancho: 1200, alto: 630, alt: 'Etiqueta de un cuaderno escolar con el texto: Ejercicios para hijos adultos de padres emocionalmente inmaduros. Gratis y privado.' };
export const LIBRO = {
  titulo: 'Hijos adultos de padres emocionalmente inmaduros',
  autora: 'Lindsay C. Gibson',
  comprar: 'https://www.editorialsirio.com/hijos-adultos-de-padres-emocionalmente-inmaduros/',
};
export const MENU = [
  ['/ejercicios/', 'Ejercicios'],
  ['/que-es-un-padre-emocionalmente-inmaduro/', 'Qué es'],
  ['/tipos-de-padres-emocionalmente-inmaduros/', 'Los 4 tipos'],
  ['/internalizador-vs-externalizador/', 'Tu estilo'],
  ['/fantasia-curativa-y-rol-yo/', 'Fantasía y rol'],
  ['/preguntas-frecuentes/', 'Preguntas'],
];
