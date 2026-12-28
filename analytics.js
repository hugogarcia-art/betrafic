"use strict";

/* =====================================================================
   ANALÍTICA COMPARTIDA (landing + registro interno de ventas)
   Pega aquí tus IDs para activar el seguimiento. Si los dejas vacíos,
   el sitio funciona normalmente y no se carga ningún script externo.
   ===================================================================== */
const analyticsConfig = {
  metaPixelId: "4240831229530839",
  ga4Id: "G-1BWV4GMT77"
};

/* Captura el origen de la visita (UTM / clic de anuncio) para atribuir cada Lead y cada Venta */
const trackingKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid", "gclid"];
function getVisitSource() {
  try {
    const params = new URLSearchParams(window.location.search);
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
const visitSource = getVisitSource();
const trafficSource = visitSource.utm_source || (visitSource.fbclid ? "facebook" : visitSource.gclid ? "google" : "directo");

function loadAnalytics() {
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
    window.fbq("track", "PageView");
  }

  if (analyticsConfig.ga4Id) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("config", analyticsConfig.ga4Id, { send_page_view: true });
    const gaScript = document.createElement("script");
    gaScript.async = true;
    gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${analyticsConfig.ga4Id}`;
    document.head.appendChild(gaScript);
  }
}

loadAnalytics();

function trackLead(label, value) {
  const payload = { content_name: label, cta_label: label, traffic_source: trafficSource, ...visitSource };
  if (value) {
    payload.value = value;
    payload.currency = "BOB";
  }
  if (window.fbq) {
    window.fbq("track", "Lead", payload);
  }
  if (window.gtag) {
    window.gtag("event", "generate_lead", {
      event_label: label,
      page_location: window.location.href,
      traffic_source: trafficSource,
      ...visitSource,
      ...(value ? { value, currency: "BOB" } : {})
    });
  }
}

function trackCustom(eventName, label) {
  if (window.fbq) {
    window.fbq("trackCustom", eventName, { cta_label: label, traffic_source: trafficSource, ...visitSource });
  }
  if (window.gtag) {
    window.gtag("event", eventName, { event_label: label, traffic_source: trafficSource, ...visitSource });
  }
}

/* Evento de venta cerrada: optimiza campañas por ingresos reales y no solo por leads */
function trackPurchase(amount, planLabel, extra = {}) {
  const value = Number(amount) || 0;
  const context = { traffic_source: trafficSource, ...visitSource, ...extra };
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
      ...context
    });
  }
}
