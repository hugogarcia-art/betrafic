# Betrafic

Landing page estática de Betrafic, desarrollada con HTML, CSS y JavaScript puros.

- Sitio publicado: https://betrafic.onrender.com
- Aplicación propia: https://reenwhats-web.onrender.com/
- Repositorio: https://github.com/hugogarcia-art/betrafic

## Secciones

Hero → Servicios → Planes → Sobre nosotros → Habilidades (`#skills`) → ReenWhats (`#reenwhats`) → Prueba de trabajo (`#casos`) → Preguntas frecuentes → CTA final.

- **Habilidades:** Diseño Gráfico, Neuro-Marketing, Copywriting y DeveloperIA.
- **ReenWhats:** producto propio de captación y CRM por WhatsApp, enlazado desde el menú, la sección destacada, el FAQ y el footer.
- **Portafolio:** galería de creatividades en `assets/prueba01.jpg`, `prueba02.jpg` y `prueba03.jpg` (también acepta `.png`), con lightbox. Las ranuras vacías se ocultan automáticamente cuando hay al menos una imagen.
- **WhatsApp contextual:** cada botón lleva un mensaje prellenado según su sección (`data-whatsapp`), y los planes según `data-plan`.

## Analítica

Configurada en `analyticsConfig` (`script.js`):

- Meta Pixel: `4240831229530839` (con fallback `<noscript>` en `index.html`)
- Google Analytics 4: `G-1BWV4GMT77`

Eventos enviados a ambas plataformas: `PageView`, `Lead` / `generate_lead` (con `cta_label`, `value` y `currency: BOB` en los planes), `section_view`, `outbound_click` y `portfolio_open`. Los parámetros UTM, `fbclid` y `gclid` se guardan en `sessionStorage` y se adjuntan a cada evento como `traffic_source`.

## Imágenes

- Fotografías y creatividades en `assets/`. Las fotos originales tienen versión `.webp` con `<picture>` y atributos `width`/`height` para evitar saltos de layout.
- Para publicar tus creatividades, guarda `prueba01.jpg`, `prueba02.jpg`, `prueba03.jpg` en `assets/` y sube la carpeta a GitHub.

## Abrir en Visual Studio Code

1. Abre esta carpeta en Visual Studio Code.
2. Abre `index.html` en un navegador, o instala la extensión Live Server y elige **Open with Live Server**.
3. Las fotografías se encuentran en `assets/`.

## Publicar en GitHub y Render

1. Sube esta carpeta al repositorio de GitHub. Si el repositorio será público, las fotografías también serán visibles públicamente.
2. En Render, selecciona **New + → Static Site** y conecta el repositorio.
3. Configura la rama `main`, deja **Build Command** vacío y escribe `.` en **Publish Directory**.
4. Selecciona **Create Static Site**. Render publicará la página y te dará una dirección `.onrender.com`.
5. Para actualizar de inmediato sin esperar al auto-deploy, usa **Manual Deploy → Hard Reset** en el panel de Render.

La página no necesita servidor, base de datos ni comandos de compilación. Google Fonts, Meta Pixel y GA4 requieren conexión a internet; el sitio sigue funcionando sin ellos.
