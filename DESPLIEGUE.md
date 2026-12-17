# Publicar el sitio

Todo lo de esta guía es gratis, salvo el dominio propio, que es opcional. Los nombres de los botones corresponden a la documentación de Cloudflare de diciembre de 2026 y pueden cambiar.

## 1. Conectar GitHub con Cloudflare Pages

Necesitas el proyecto en un repositorio de GitHub y una cuenta gratuita en [Cloudflare](https://dash.cloudflare.com/sign-up).

1. En el panel de Cloudflare, entra a **Workers & Pages** y elige **Create application**.
2. Al final de la página, usa el enlace para continuar a Pages (**Get started** o **Continue to Pages**). No uses la opción de Workers que aparece primero.
3. Elige **Import an existing Git repository**, luego **GitHub**, y autoriza a Cloudflare. Puedes darle acceso solo a este repositorio.
4. Selecciona el repositorio y pulsa **Begin setup**.
5. Completa estos datos:

   | Campo | Valor |
   |---|---|
   | Project name | `hijosadultos` |
   | Production branch | `main` |
   | Framework preset | Astro |
   | Build command | `npm run build` |
   | Build output directory | `dist` |

6. Guarda y despliega. La versión de Node se toma sola del archivo `.nvmrc`.

Desde ahí, cada cambio que subas a `main` se publica automáticamente. El plan gratuito permite 500 publicaciones al mes.

### Comprueba la dirección

El nombre del proyecto define la dirección. Si `hijosadultos` está ocupado, Cloudflare te dará otra. En ese caso, cambia `SITE_URL` en `src/consts.mjs` por la dirección real, sin barra final, y sube el cambio. Si no lo haces, Google recibirá direcciones equivocadas.

## 2. Estadísticas sin cookies

Ya están activas con Cloudflare Web Analytics. Para verlas, entra a **Web Analytics** en el panel de Cloudflare y elige el sitio.

- **No uses el botón Enable de Metrics** en el proyecto de Pages: pondría el medidor también en el cuaderno, donde prometemos no medir nada. La política de seguridad lo bloquearía, pero es mejor no activarlo.
- El identificador está en `MEDICION`, dentro de `src/consts.mjs`. Si cambias de dominio, agrega el sitio nuevo en **Web Analytics** → **Add a site** y copia ahí su `token`.
- Para apagarlas, deja `MEDICION` vacío y borra la sección «Estadísticas de visitas» de `src/pages/privacidad.astro`.

## 3. Dominio propio (opcional)

**Decídelo pronto.** Las respuestas quedan ligadas a la dirección del sitio: si la cambias, quienes ya respondieron no verán sus respuestas en la nueva.

1. En el proyecto, entra a **Custom domains** y elige **Set up a custom domain**.
2. Escribe el dominio y pulsa **Continue**.
   - **Dominio principal** (`midominio.cl`): primero agrégalo a tu cuenta de Cloudflare y cambia sus servidores de nombres (NS) donde lo compraste.
   - **Subdominio** (`padres.midominio.cl`): basta con crear en tu proveedor un registro `CNAME` llamado `padres` que apunte a `hijosadultos.pages.dev`. Haz primero el paso 1; si no, el sitio mostrará un error 522.
3. Cambia `SITE_URL` en `src/consts.mjs` por `https://tu-dominio` y sube el cambio.
4. Redirige la dirección `pages.dev` al dominio con **Bulk Redirects** de Cloudflare, para que Google no vea dos copias.
5. Agrega el dominio nuevo en Search Console y envía otra vez el sitemap.

## 4. Lista para después de publicar

### El mismo día

- [ ] Abrir la home, un artículo y el cuaderno en un teléfono real.
- [ ] Responder algo, cerrar el navegador, volver y comprobar que sigue ahí. Después, probar **Borrar todos mis datos**.
- [ ] Abrir una dirección inventada, como `/hola/`, y ver la página 404 del sitio.
- [ ] Comprobar que `/robots.txt` y `/sitemap-index.xml` muestran la dirección correcta.
- [ ] Compartir la home por WhatsApp y ver que aparece la imagen.
- [ ] Revisar las cabeceras en [securityheaders.com](https://securityheaders.com).
- [ ] Medir la home y el cuaderno en [PageSpeed Insights](https://pagespeed.web.dev).

### Google Search Console

- [ ] Entrar a [Search Console](https://search.google.com/search-console), elegir **Prefijo de la URL** y escribir la dirección completa del sitio.
- [ ] Pulsar **Verificar**. El archivo de verificación ya está en `public/google1005f21a7fa34fbc.html`. No lo borres: Google lo revisa cada cierto tiempo. Si cambias de dominio, usa la verificación por **etiqueta HTML** y pega el valor de `content` en `GOOGLE`, dentro de `src/consts.mjs`.
- [ ] En **Sitemaps**, enviar `sitemap-index.xml`.
- [ ] En **Inspección de URLs**, solicitar la indexación de la home, `/cuaderno/` y los siete artículos.
- [ ] Opcional: importar el sitio en [Bing Webmaster Tools](https://www.bing.com/webmasters) desde Search Console.

### Prueba de resultados enriquecidos

- [ ] Probar un artículo y un ejercicio en la [prueba de Google](https://search.google.com/test/rich-results). Deben aparecer **Artículos** y **Rutas de exploración**.
- [ ] Las preguntas frecuentes no aparecerán: Google retiró ese formato en mayo de 2026. Sus datos se pueden revisar en [validator.schema.org](https://validator.schema.org).

### Las semanas siguientes

- [ ] A la semana, revisar **Páginas** en Search Console y corregir errores.
- [ ] Al mes, ver en **Rendimiento** con qué búsquedas llega la gente y ajustar títulos o escribir sobre lo que preguntan.
- [ ] Cada 6 meses, volver a comprobar las líneas de crisis.

## Si algo falla

| Problema | Qué revisar |
|---|---|
| Falla la publicación | El registro del despliegue en Cloudflare. Luego ejecuta `npm ci` y `npm test` en tu computador |
| Publicaste un error | En **Deployments**, abre el menú de tres puntos de una versión anterior y elige **Rollback to this deployment** |
| No hay estadísticas | Que `MEDICION` coincida con el `token` del sitio en Web Analytics. Los bloqueadores de anuncios también las ocultan |
| Google muestra otra dirección | `SITE_URL` en `src/consts.mjs` |
