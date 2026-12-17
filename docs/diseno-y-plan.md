# Diseño y plan · Cuaderno para hijos adultos de padres emocionalmente inmaduros

Aprobado el 16-12-2026.

## Para qué
Sitio público, gratuito y en español (Chile y Latinoamérica, tuteo) para adultos que crecieron con padres emocionalmente inmaduros. Inspirado en el libro de Lindsay C. Gibson; nunca se presenta como material oficial.

## Enfoque
- **Astro estático** (elegido). Se descartaron un script propio de HTML (plantillas, sitemap y metadatos a mano) y Eleventy (peor manejo de componentes).
- Hosting: Cloudflare Pages en `*.pages.dev`, $0. La URL vive en una sola variable (`SITE_URL` en `src/consts.mjs`).
- Solo `/cuaderno/` carga JavaScript propio.

## Reglas globales
- Clave de localStorage `gibson-cuaderno-v1` y forma del estado: intactas.
- Los cálculos deben dar lo mismo que el cuaderno original (`tests/golden.json`).
- Las respuestas nunca salen del navegador. Cero cookies, cero recursos de terceros (salvo Cloudflare Web Analytics, que no usa cookies y nunca se carga en el cuaderno).
- Ningún texto copiado del libro. Las preguntas son redacción propia.
- Contraste AA, foco visible, teclado completo, modo oscuro, pensado primero para el celular.
- Ninguna línea de crisis sin fuente oficial.

## Dirección visual: cuaderno escolar forrado
Papel de forro de color, etiqueta blanca con doble filete y hoja cuadriculada. Cada color significa un bloque:

| Bloque | Ejercicios | Color |
|---|---|---|
| Tus padres | 1–3 | azul |
| Tus patrones | 4–5 | rojo |
| Tu verdadero yo | 6–8 | verde |
| Tus vínculos | 9–10 | amarillo |

Títulos en Besley (serif de libro escolar), texto en Atkinson Hyperlegible Next. Ambas alojadas en el sitio.

## Etapas
1. Arquitectura (hecha)
2. Cuaderno migrado: datos, cálculos, prompt, interfaz, `#e1`…`#e10` y `#resultados` (hecha)
3. Páginas de contenido, home, ejercicios, legales, 404 (hecha)
4. SEO: metadatos, JSON-LD, sitemap, robots, imagen OG (hecha)
5. Auditoría: Lighthouse ≥95 en móvil, accesibilidad, enlaces (hecha)
6. Deploy e instrucciones: ver `DESPLIEGUE.md`

## Casos que no pueden fallar en la etapa 2
- Datos guardados del cuaderno anterior se abren sin perder nada.
- Datos corruptos en localStorage no rompen la página.
- Navegador sin almacenamiento (modo privado): funciona y avisa que no se guardará.
- Texto con `<`, comillas o saltos de línea se muestra tal cual y no ejecuta nada.
- Dos pestañas abiertas no se pisan las respuestas.
