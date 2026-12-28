# Betrafic

Landing page estática de Betrafic, desarrollada con HTML, CSS y JavaScript puros.

- Sitio publicado: https://betrafic.onrender.com
- Aplicación propia: https://reenwhats-web.onrender.com/
- Repositorio: https://github.com/hugogarcia-art/betrafic

## Secciones

Hero → Servicios → Planes → Sobre nosotros → Habilidades (`#skills`) → ReenWhats (`#reenwhats`) → Prueba de trabajo (`#casos`) → Preguntas frecuentes → CTA final.

- **Habilidades:** Diseño Gráfico, Neuro-Marketing, Copywriting y DeveloperIA.
- **ReenWhats:** producto propio de captación y CRM por WhatsApp, enlazado desde el menú, la sección destacada, el demo, el FAQ y el footer. La sección incluye un demo interactivo del flujo (captación → clasificación IA → CRM) y reproduce automáticamente `assets/reenwhats-demo.mp4` (con `assets/reenwhats-demo.jpg` de portada) cuando grabes y subas tu video real.
- **Portafolio:** galería de creatividades en `assets/prueba01.jpg`, `prueba02.jpg` y `prueba03.jpg` (también acepta `.png`), con lightbox. Las ranuras vacías se ocultan automáticamente cuando hay al menos una imagen.
- **WhatsApp contextual:** cada botón lleva un mensaje prellenado según su sección (`data-whatsapp`), y los planes según `data-plan`.

## Analítica

Compartida entre `index.html` y `venta.html` mediante `analytics.js` (`analyticsConfig`):

- Meta Pixel: `4240831229530839` (con fallback `<noscript>` en `index.html` y `venta.html`)
- Google Analytics 4: `G-1BWV4GMT77`

Eventos enviados a ambas plataformas: `PageView`, `Lead` / `generate_lead` (con `cta_label`, `value` y `currency: BOB` en los planes), `Purchase` / `purchase` (venta cerrada), `section_view`, `outbound_click`, `portfolio_open` y `demo_step`. Los parámetros UTM, `fbclid` y `gclid` se guardan en `sessionStorage` y se adjuntan a cada evento como `traffic_source`.

### Registrar una venta cerrada

Abre `https://betrafic.onrender.com/venta.html` (página interna, excluida de `robots.txt` con `noindex`), elige el plan y el monto cobrado, y confirma. Se envía `Purchase` a Meta y `purchase` a GA4 con monto en BOB, plan y origen de campaña; el historial se guarda solo en el `localStorage` del navegador. También admite acceso rápido con `?plan=pro&monto=1500`.

Marca `purchase` como evento clave en GA4 y `Purchase` como evento de optimización en Meta para medir ingresos reales por campaña.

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
