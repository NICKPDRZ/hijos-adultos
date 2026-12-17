# Hijos Adultos

Sitio gratuito en español con diez ejercicios de autoconocimiento para personas que crecieron con padres emocionalmente inmaduros. Está inspirado en el libro de Lindsay C. Gibson, *Hijos adultos de padres emocionalmente inmaduros*, y no es material oficial. No es un diagnóstico ni reemplaza la terapia.

- **Privado:** las respuestas se guardan solo en el navegador de cada persona. No hay servidor, cuentas ni cookies.
- **Estático:** hecho con [Astro](https://astro.build). Solo `/cuaderno/` y `/privacidad/` usan JavaScript propio.
- **Estadísticas sin cookies:** Cloudflare Web Analytics, en todas las páginas menos en el cuaderno.

## Usarlo en tu computador

Necesitas [Node.js](https://nodejs.org) 22.23.4 o superior.

```bash
npm install
npm run dev
```

Abre la dirección que aparece en la terminal, normalmente `http://localhost:4321`.

| Comando | Para qué sirve |
|---|---|
| `npm run dev` | Ver el sitio mientras lo editas |
| `npm run build` | Generar el sitio final en `dist/` |
| `npm run preview` | Ver el sitio final, después de `build` |
| `npm test` | Generar el sitio y revisar cálculos, enlaces, SEO y seguridad |
| `npm run imagen` | Rehacer la imagen para redes y el ícono (necesita Chrome) |

## Dónde cambiar cada cosa

| Quiero cambiar… | Archivo |
|---|---|
| Dirección del sitio, autor, contacto, enlace del libro, menú | `src/consts.mjs` |
| Artículos | `src/content/articulos/` |
| Explicación de cada ejercicio | `src/content/ejercicios/` |
| Preguntas frecuentes | `src/lib/preguntas.mjs` |
| Líneas de ayuda en crisis | `src/lib/ayuda.mjs` |
| Preguntas del cuaderno | `src/lib/datos.mjs` |
| Estadísticas (`MEDICION`; vacío las apaga) | `src/consts.mjs` |
| Cabeceras de seguridad | `public/_headers` |

Al editar un artículo o un ejercicio, actualiza su fecha `actualizado`. En el resto de las páginas, cambia `ACTUALIZADO` en `src/consts.mjs`.

## Antes de tocar el cuaderno

- **No cambies la clave `gibson-cuaderno-v1`** ni la forma de los datos en `src/lib/estado.mjs`. Quienes ya respondieron perderían sus respuestas.
- **No agregues, quites ni reordenes preguntas** en `src/lib/datos.mjs`. Cada respuesta se guarda según su posición y quedaría asociada a otra pregunta. Corregir la redacción sí es seguro.

## Mantenimiento

- **Cada 6 meses:** comprueba las líneas de crisis en la fuente oficial anotada junto a cada una y actualiza `REVISADO` en `src/lib/ayuda.mjs`.
- **Cada cierto tiempo:** ejecuta `npm outdated`, actualiza y corre `npm test` antes de publicar.

## Publicarlo

Los pasos para Cloudflare Pages, un dominio propio y Search Console están en [DESPLIEGUE.md](DESPLIEGUE.md). Las decisiones de diseño están en [docs/diseno-y-plan.md](docs/diseno-y-plan.md).
