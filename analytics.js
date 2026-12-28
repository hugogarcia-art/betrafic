"use strict";

/* =====================================================================
   ANALÍTICA COMPARTIDA (landing + registro interno de ventas)
   Pega aquí tus IDs para activar cada plataforma. Si los dejas vacíos,
   el sitio funciona normalmente y no se carga ningún script externo.
   ===================================================================== */
const analyticsConfig = {
  metaPixelId: "4240831229530839",
  ga4Id: "G-1BWV4GMT77",
  tiktokPixelId: "",           // Ej. "CXXXXXXXXXXXXXXXXX" cuando actives TikTok Ads
  googleAdsId: "",             // Ej. "AW-123456789" cuando actives Google Ads
  googleAdsConversionLabel: "" // Etiqueta de conversión de Google Ads
};

/* CAPI de Meta (servidor): TEST10762 es un código de PRUEBA y NO debe ir en el navegador.
   Cuando conectes un endpoint CAPI, envía el mismo event_id guardado en sessionStorage
   para deduplicar los eventos del navegador con los del servidor. */
const capiConfig = {
  endpoint: "",
  testEventCode: "" // Aquí va TEST10762 solo en el servidor CAPI, nunca en el Pixel del navegador
};

/* Captura el origen de la visita (UTM / clic de anuncio / rubro) para atribuir Leads y Ventas */
const trackingKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid", "gclid"];
function getUrlParams() {
  try { return new URLSearchParams(window.location.search); } catch { return new URLSearchParams(); }
}
function getVisitSource() {
  try {
    const params = getUrlParams();
    const found = {};
    trackingKeys.forEach((key) => {
      const value = params.get(key);
      if (value) found[key] = value.slice(0, 120);
    });
    if (Object.keys(found).length) {
      sessionStorage.setItem("betrafic_source", JSON.stringify(found));
      return found;
    }
    const saved = sessionStorage.getItem("betrafic_source");
    return saved ? JSON.parse(saved) : {};
  } catch {
    return {};
  }
}
function getVisitRubro() {
  const aliases = { mlm: "mlm", "marketing-red": "mlm", comercio: "tienda", tienda: "tienda", tiendas: "tienda", retail: "tienda" };
  let fromUrl = "";
  try {
    fromUrl = (getUrlParams().get("rubro") || "").toLowerCase().trim();
    if (aliases[fromUrl]) {
      sessionStorage.setItem("betrafic_rubro", aliases[fromUrl]);
      return aliases[fromUrl];
    }
    return sessionStorage.getItem("betrafic_rubro") || "";
  } catch {
    return aliases[fromUrl] || "";
  }
}
const visitSource = getVisitSource();
const pageRubro = getVisitRubro();
const trafficSource = visitSource.utm_source || (visitSource.fbclid ? "facebook" : visitSource.gclid ? "google" : "directo");

function getCookie(name) {
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : "";
}
function getMetaBrowserParams() {
  const fbp = getCookie("_fbp");
  const fbc = getCookie("fbc");
  return { ...(fbp ? { fbp } : {}), ...(fbc ? { fbc } : {}) };
}
function createEventId() {
  const id = `BV-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  try {
    const recent = JSON.parse(sessionStorage.getItem("betrafic_event_ids") || "[]");
    recent.push(id);
    sessionStorage.setItem("betrafic_event_ids", JSON.stringify(recent.slice(-20)));
  } catch {}
  return id;
}
function baseContext() {
  return { traffic_source: trafficSource, ...(pageRubro ? { rubro: pageRubro } : {}), ...visitSource };
}

function loadAnalytics() {
  const hasGa4 = Boolean(analyticsConfig.ga4Id);
  const hasAds = Boolean(analyticsConfig.googleAdsId);
  const gtagIds = [analyticsConfig.ga4Id, analyticsConfig.googleAdsId].filter(Boolean).join(",");

  if (analyticsConfig.metaPixelId) {
    (function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = true;
      n.version = "2.0";
      n.queue = [];
      t = b.createElement(e);
      t.async = true;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", analyticsConfig.metaPixelId);
    window.fbq("track", "PageView", { ...baseContext(), event_id: createEventId() });
  }

  if (hasGa4 || hasAds) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    if (hasGa4) window.gtag("config", analyticsConfig.ga4Id, { send_page_view: true, ...(pageRubro ? { rubro: pageRubro } : {}) });
    if (hasAds) window.gtag("config", analyticsConfig.googleAdsId);
    const gaScript = document.createElement("script");
    gaScript.async = true;
    gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${gtagIds}`;
    document.head.appendChild(gaScript);
  }

  if (analyticsConfig.tiktokPixelId) {
    window.TiktokAnalyticsObject = "ttq";
    window.ttq = window.ttq || [];
    window.ttq.methods = ["page", "track", "identify", "instances", "debug", "on", "off", "once", "ready", "alias", "group", "enableCookie", "disableCookie"];
    window.ttq.setAndDefer = (obj, method) => { obj[method] = function () { obj.push([method].concat(Array.prototype.slice.call(arguments))); }; };
    window.ttq.methods.forEach((method) => window.ttq.setAndDefer(window.ttq, method));
    window.ttq.load(analyticsConfig.tiktokPixelId);
    window.ttq.page();
  }
}

loadAnalytics();

function fireGoogleAdsConversion(label, value, extra = {}) {
  if (!analyticsConfig.googleAdsId || !analyticsConfig.googleAdsConversionLabel || !window.gtag) return;
  window.gtag("event", "conversion", {
    send_to: `${analyticsConfig.googleAdsId}/${analyticsConfig.googleAdsConversionLabel}`,
    event_label: label,
    ...(value ? { value, currency: "BOB" } : {}),
    ...extra
  });
}

function trackLead(label, value) {
  const context = { ...baseContext(), ...getMetaBrowserParams(), event_id: createEventId() };
  if (window.fbq) {
    window.fbq("track", "Lead", { content_name: label, cta_label: label, ...(value ? { value, currency: "BOB" } : {}), ...context });
  }
  if (window.gtag) {
    window.gtag("event", "generate_lead", {
      event_label: label,
      page_location: window.location.href,
      ...baseContext(),
      ...(value ? { value, currency: "BOB" } : {})
    });
  }
  if (window.ttq) window.ttq.track("Contact", { content_name: label, cta_label: label, ...baseContext() });
  fireGoogleAdsConversion(label, value, baseContext());
}

function trackCustom(eventName, label) {
  const context = { cta_label: label, ...baseContext(), ...getMetaBrowserParams(), event_id: createEventId() };
  if (window.fbq) window.fbq("trackCustom", eventName, context);
  if (window.gtag) window.gtag("event", eventName, { event_label: label, ...baseContext() });
  if (window.ttq) window.ttq.track("ClickButtom", { content_name: label, ...baseContext() });
}

/* Evento de venta cerrada: optimiza campañas por ingresos reales y no solo por leads */
function trackPurchase(amount, planLabel, extra = {}) {
  const value = Number(amount) || 0;
  const context = { ...baseContext(), ...getMetaBrowserParams(), ...extra, event_id: createEventId() };
  if (window.fbq) {
    window.fbq("track", "Purchase", {
      value,
      currency: "BOB",
      content_name: planLabel,
      content_type: "product",
      ...context
    });
  }
  if (window.gtag) {
    window.gtag("event", "purchase", {
      transaction_id: `BV-${Date.now()}`,
      value,
      currency: "BOB",
      items: [{ item_name: planLabel, item_category: "servicio", price: value, quantity: 1 }],
      ...baseContext(),
      ...extra
    });
  }
  if (window.ttq) window.ttq.track("CompletePayment", { value, currency: "BOB", content_name: planLabel, ...baseContext() });
  fireGoogleAdsConversion(`compra_${planLabel}`, value, baseContext());
}
