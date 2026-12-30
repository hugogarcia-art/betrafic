# Betrafic

Landing page estática de Betrafic, desarrollada con HTML, CSS y JavaScript puros.

- Sitio publicado: https://betrafic.onrender.com
- Aplicación propia: https://reenwhats-web.onrender.com/
- Repositorio: https://github.com/hugogarcia-art/betrafic

## Páginas y secciones

- `index.html`: Hero → Servicios → **Proceso** → Planes → Sobre nosotros → Habilidades → ReenWhats → Prueba de trabajo → Preguntas frecuentes → CTA final + formulario corto.
- `venta.html`: registro interno de ventas cerradas (no indexada).
- `privacidad.html`: aviso de privacidad y cookies.
- `aviso-legal.html`: titularidad y condiciones.
- `404.html`: p?gina de error con retorno al inicio y WhatsApp.

### Decisiones de planes y contacto

- **Mini selector «¿Qué necesitas hoy?»** sobre los planes: resalta el plan recomendado y ofrece un enlace de WhatsApp con el mensaje prellenado; «Aún no lo tengo claro» lleva al formulario corto.
- **Comparativa rápida** debajo de los planes (imágenes, videos, anuncios, gestión, web/CRM, IA, mantenimiento, pauta) con los mismos datos de las tarjetas.
- **Proceso en 4 pasos**: Conversamos → Diseñamos → Lanzamos → Optimizamos.
- **Alternativa a WhatsApp**: formulario corto en `#contacto` (nombre, contacto, plan y objetivo) que arma el mensaje y abre WhatsApp, registrando `Lead` con `cta_label: formulario_contacto`.
- **WhatsApp contextual**: cada botón lleva un mensaje prellenado según su sección (`data-whatsapp`), y los planes según `data-plan`.

### Personalización por rubro

Sin crear páginas nuevas, añade el parámetro a la URL de tu anuncio:

- `?rubro=mlm` (o `marketing-red`): cambia el titular, el párrafo del hero y los mensajes de WhatsApp para emprendedores MLM.
- `?rubro=tienda` (o `comercio`, `tiendas`, `retail`): misma personalización para tiendas y comerciantes.

El rubro se guarda en `sessionStorage` durante la sesión y se adjunta como `rubro` a los eventos de analítica y al CSV de ventas.

### ReenWhats

Producto propio de captación y CRM por WhatsApp, enlazado desde el menú, la sección destacada, el demo, el FAQ y el footer. El demo interactivo muestra el flujo (captación → clasificación IA → CRM) y **reproduce automáticamente `assets/reenwhats-demo.mp4`** (con `assets/reenwhats-demo.jpg` de portada) en cuanto grabes y subas tu video real.

### Portafolio

Galería de creatividades en `assets/prueba01.jpg`, `prueba02.jpg` y `prueba03.jpg` (también acepta `.png`), con lightbox. Las ranuras vacías se ocultan automáticamente cuando hay al menos una imagen.

## Analítica

Compartida entre `index.html` y `venta.html` mediante `analytics.js` (`analyticsConfig`):

| Plataforma | ID | Estado |
|---|---|---|
| Meta Pixel | `4240831229530839` | Activo (+ `<noscript>`) |
| Google Analytics 4 | `G-1BWV4GMT77` | Activo |
| TikTok Pixel | `tiktokPixelId: ""` | Opcional: pega tu ID para activar |
| Google Ads | `googleAdsId` + `googleAdsConversionLabel` | Opcional: pega ambos para activar |

Eventos: `PageView`, `Lead` / `generate_lead` (con `cta_label`, `value`, `currency: BOB`), `Purchase` / `purchase` (venta cerrada), `section_view`, `outbound_click`, `portfolio_open`, `demo_step` y `plan_recommender`. Los parámetros UTM, `fbclid`, `gclid` y `rubro` se guardan en `sessionStorage` y se adjuntan a cada evento como `traffic_source` / `rubro`.

Cada evento de Meta incluye un `event_id` único guardado en `sessionStorage` (`betrafic_event_ids`) junto con `fbp`/`fbc` de las cookies, listo para deduplicar con CAPI.

### Registrar una venta cerrada

Abre `https://betrafic.onrender.com/venta.html` (excluida en `robots.txt` con `noindex`), elige el plan y el monto cobrado, y confirma. Envía `Purchase` a Meta y `purchase` a GA4 con monto en BOB, plan y origen; el historial se guarda solo en el `localStorage` del navegador. Admite `?plan=pro&monto=1500` y **Exportar CSV** para Looker Studio.

Marca `purchase` como evento clave en GA4 y `Purchase` como evento de optimización en Meta.

### Benet (asistente IA)

Widget flotante con base de conocimiento de la landing (planes, servicios, proceso, ReenWhats, contacto, rubros). Incluye **voz masculina** (Web Speech Synthesis, activaci?n manual), **dictado por micr?fono** (SpeechRecognition, seg?n navegador) y bot?n **"Hablar con Hugo"** que abre WhatsApp. Funciona 100% est?tico; para respuestas con LLM real se puede conectar un endpoint m?s adelante.

## Configuración pendiente en consolas externas

Estas tareas dependen de tus accesos y no se resuelven desde el código:

1. **Google Search Console:** verifica `betrafic.onrender.com` (método de etiqueta HTML: pega el `content` en el comentario del `<head>` de `index.html`; o sube el archivo HTML que te entregue Google a la raíz), envía `https://betrafic.onrender.com/sitemap.xml` y revisa *Rendimiento → Consultas*.
2. **GA4 / Meta:** marca `purchase` y `generate_lead` como eventos/conversiones clave y verifica el dominio en Meta Business Settings.
3. **CAPI de Meta:** `TEST10762` es un **código de prueba de servidor**; no va en el Pixel del navegador (marcaría los eventos reales como prueba). Cuando tengas un endpoint CAPI con token, envía los mismos `event_id` que genera `analytics.js` para deduplicar y usa `TEST10762` solo durante las pruebas.
4. **TikTok / Google Ads:** pega los IDs en `analyticsConfig` y configura las etiquetas de conversión en cada plataforma.
5. **Looker Studio:** crea un informe con conectores de **GA4** (`generate_lead`, `purchase`), **Meta Ads** (eventos `Lead`, `Purchase`) y **Google Sheets** subiendo `betrafic-ventas.csv` (exportado desde `venta.html`) para cruzar ingresos por campaña, botón y rubro.

## Imágenes

- Fotografías y creatividades en `assets/`. Las fotos originales tienen versión `.webp` con `<picture>` y atributos `width`/`height` para evitar saltos de layout.
- Sube `prueba01.jpg`, `prueba02.jpg`, `prueba03.jpg` y, cuando grabes la demo, `reenwhats-demo.mp4` + `reenwhats-demo.jpg`.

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
