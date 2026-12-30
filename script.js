"use strict";

const whatsappNumber = "59167573862";
const planMessages = {
  basico: "Hola, quiero comenzar con el Plan Básico de Betrafic por 499 Bs. Me gustaría recibir más información.",
  pro: "Hola, quiero comenzar con el Plan Pro de Betrafic por 1.500 Bs. Me gustaría recibir más información.",
  ultra: "Hola, quiero comenzar con el Plan Ultra Premium de Betrafic por 7.500 Bs. Me gustaría recibir más información."
};
const planValues = { basico: 499, pro: 1500, ultra: 7500 };
const planLabels = { basico: "Plan Básico", pro: "Plan Pro", ultra: "Plan Ultra Premium" };

/* Personalización del titular y del mensaje de WhatsApp según ?rubro=mlm o ?rubro=tienda */
const rubroContent = {
  mlm: {
    title: 'Impulsa tu negocio MLM con publicidad digital <span>e inteligencia artificial.</span>',
    lead: "En Betrafic creamos campañas para atraer prospectos a tu oportunidad, contenidos que explican tu propuesta y herramientas de IA para dar seguimiento a cada contacto. Acompañamos a emprendedores de MLM que comercializan productos físicos.",
    whatsapp: {
      nav_whatsapp: "Hola, soy emprendedor MLM y quiero información sobre publicidad digital e IA para mi negocio.",
      hero_whatsapp: "Hola, tengo un negocio MLM y quiero conversar sobre campañas para captar prospectos.",
      cta_final_whatsapp: "Hola, quiero impulsar mi negocio MLM con Betrafic. ¿Podemos conversar?",
      float_whatsapp: "Hola, quiero recibir información sobre campañas para mi negocio MLM."
    }
  },
  tienda: {
    title: 'Haz crecer tu tienda con publicidad digital <span>e inteligencia artificial.</span>',
    lead: "En Betrafic diseñamos anuncios para que más personas conozcan tus productos, gestionamos campañas y desarrollamos herramientas de IA para atender consultas y organizar clientes. Acompañamos a comerciantes que venden productos físicos.",
    whatsapp: {
      nav_whatsapp: "Hola, tengo una tienda y quiero información sobre publicidad digital e IA.",
      hero_whatsapp: "Hola, tengo una tienda y quiero conversar sobre anuncios para vender más productos.",
      cta_final_whatsapp: "Hola, quiero hacer crecer mi tienda con Betrafic. ¿Podemos conversar?",
      float_whatsapp: "Hola, quiero recibir información sobre publicidad para mi tienda."
    }
  }
};
if (typeof pageRubro !== "undefined" && rubroContent[pageRubro]) {
  const variant = rubroContent[pageRubro];
  const heroTitle = document.getElementById("hero-title");
  const heroLead = document.querySelector(".hero-lead");
  if (heroTitle) heroTitle.innerHTML = variant.title;
  if (heroLead) heroLead.textContent = variant.lead;
  Object.entries(variant.whatsapp).forEach(([cta, message]) => {
    const link = document.querySelector(`[data-cta="${cta}"]`);
    if (link) link.dataset.whatsapp = message;
  });
}

document.querySelectorAll("[data-plan]").forEach((link) => {
  const plan = link.dataset.plan;
  if (planMessages[plan]) {
    link.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(planMessages[plan])}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }
});

document.querySelectorAll("[data-whatsapp]").forEach((link) => {
  link.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(link.dataset.whatsapp)}`;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
});

/* Atribución de cada clic a WhatsApp y a la app ReenWhats */
document.querySelectorAll("[data-plan], [data-whatsapp], .whatsapp-float").forEach((link) => {
  const label = link.dataset.cta || (link.dataset.plan ? `plan_${link.dataset.plan}` : "whatsapp");
  const value = link.dataset.plan ? planValues[link.dataset.plan] : undefined;
  link.addEventListener("click", () => trackLead(label, value));
});

document.querySelectorAll("[data-cta]:not([data-plan]):not([data-whatsapp])").forEach((link) => {
  link.addEventListener("click", () => trackCustom("outbound_click", link.dataset.cta));
});

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

function setMenuOpen(isOpen) {
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
  navLinks.classList.toggle("is-open", isOpen);
  document.body.classList.toggle("menu-open", isOpen);
}

menuToggle.addEventListener("click", () => {
  setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    menuToggle.focus();
    setMenuOpen(false);
  }
});

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

/* Animated proof counters */
const formatNumber = (value) => new Intl.NumberFormat("es-BO").format(value);
const counters = document.querySelectorAll(".counter[data-count]");
const animateCounter = (el) => {
  const target = Number(el.dataset.count) || 0;
  const prefix = el.dataset.prefix || "";
  const duration = 1400;
  const start = performance.now();
  const step = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = `${prefix}${formatNumber(Math.round(target * eased))}`;
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};

if ("IntersectionObserver" in window) {
  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach((el) => counterObserver.observe(el));
}

/* Highlight active nav link while scrolling */
const navAnchors = Array.from(document.querySelectorAll(".nav-links > a[href^='#']"));
const trackedSections = navAnchors
  .map((anchor) => document.querySelector(anchor.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window && trackedSections.length) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navAnchors.forEach((anchor) => {
        anchor.classList.toggle("is-active", anchor.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  trackedSections.forEach((section) => sectionObserver.observe(section));
}

/* Embudo: registra qué secciones ve cada visitante (solo si la analítica está activa) */
if ((analyticsConfig.metaPixelId || analyticsConfig.ga4Id) && "IntersectionObserver" in window) {
  const funnelObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      trackCustom("section_view", entry.target.id);
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.4 });
  ["servicios", "proceso", "planes", "fundador", "skills", "reenwhats", "casos", "preguntas", "contacto"]
    .forEach((id) => {
      const section = document.getElementById(id);
      if (section) funnelObserver.observe(section);
    });
}

/* Portfolio gallery: placeholder until prueba01/02/03 are uploaded; hide empty slots once any image exists */
const portfolioGrid = document.querySelector(".portfolio-grid");
const portfolioShots = Array.from(document.querySelectorAll(".portfolio-shot"));

function syncPortfolio() {
  const available = portfolioShots.filter((shot) => {
    const img = shot.querySelector("img");
    return !shot.classList.contains("is-missing") && img.naturalWidth > 0;
  });
  const hasMedia = available.length > 0;
  portfolioShots.forEach((shot) => {
    shot.hidden = hasMedia && !available.includes(shot);
  });
  if (portfolioGrid) portfolioGrid.dataset.count = hasMedia ? String(available.length) : "3";
}

portfolioShots.forEach((shot) => {
  const img = shot.querySelector("img");
  let triedPng = false;
  img.addEventListener("error", () => {
    if (!triedPng && img.src.endsWith(".jpg")) {
      triedPng = true;
      img.src = img.src.replace(/\.jpg$/, ".png");
      return;
    }
    shot.classList.add("is-missing");
    syncPortfolio();
  });
  img.addEventListener("load", syncPortfolio);
  if (img.complete && img.naturalWidth === 0) img.dispatchEvent(new Event("error"));
});
syncPortfolio();

const lightbox = document.getElementById("lightbox");
const lightboxImg = lightbox?.querySelector(".lightbox-img");
const lightboxLabel = lightbox?.querySelector(".lightbox-label");
const lightboxClose = lightbox?.querySelector(".lightbox-close");
let lastFocused = null;

function closeLightbox() {
  if (!lightbox || lightbox.hidden) return;
  lightbox.hidden = true;
  document.body.classList.remove("lightbox-open");
  lightboxImg.removeAttribute("src");
  lastFocused?.focus();
}

document.querySelectorAll(".portfolio-shot").forEach((shot) => {
  shot.addEventListener("click", () => {
    if (!lightbox || shot.classList.contains("is-missing")) return;
    lastFocused = shot;
    lightboxImg.src = shot.dataset.full;
    lightboxImg.alt = shot.querySelector("img").alt;
    lightboxLabel.textContent = shot.dataset.label || "";
    lightbox.hidden = false;
    document.body.classList.add("lightbox-open");
    trackCustom("portfolio_open", shot.dataset.label || "creatividad");
    lightboxClose.focus();
  });
});

lightboxClose?.addEventListener("click", closeLightbox);
lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && lightbox && !lightbox.hidden) closeLightbox();
});

/* Demo interactiva de ReenWhats; si se sube assets/reenwhats-demo.mp4 se muestra el video real */
const demoSteps = Array.from(document.querySelectorAll(".demo-step"));
demoSteps.forEach((stepButton) => {
  stepButton.addEventListener("click", () => {
    const step = stepButton.dataset.demoStep;
    demoSteps.forEach((button) => {
      const active = button === stepButton;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll(".demo-panel").forEach((panel) => {
      const active = panel.dataset.demoPanel === step;
      panel.hidden = !active;
      panel.classList.toggle("is-active", active);
    });
    trackCustom("demo_step", `reenwhats_step_${step}`);
  });
});

const demoVideo = document.getElementById("demo-video");
const demoMock = document.querySelector(".demo-mock");
if (demoVideo && demoMock) {
  const demoSource = demoVideo.querySelector("source");
  const showRealDemo = () => {
    demoVideo.hidden = false;
    demoMock.hidden = true;
  };
  const keepMock = () => {
    demoVideo.hidden = true;
    demoMock.hidden = false;
  };
  demoVideo.addEventListener("loadedmetadata", showRealDemo, { once: true });
  demoSource?.addEventListener("error", keepMock);
  const probeDemoVideo = () => {
    fetch(demoSource.getAttribute("src"), { method: "HEAD" })
      .then((response) => {
        if (!response.ok) return;
        demoVideo.preload = "metadata";
        demoVideo.load();
        if (demoVideo.readyState >= 1) showRealDemo();
      })
      .catch(keepMock);
  };
  const spotlightSection = document.getElementById("reenwhats");
  if (spotlightSection && "IntersectionObserver" in window) {
    const demoObserver = new IntersectionObserver((entries, observer) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        probeDemoVideo();
        observer.disconnect();
      }
    }, { rootMargin: "200px" });
    demoObserver.observe(spotlightSection);
  } else {
    probeDemoVideo();
  }
}

/* Mini selector "¿Qué necesitas hoy?" → resalta el plan y ofrece WhatsApp prellenado */
const helperFeedback = document.getElementById("helper-feedback");
document.querySelectorAll(".helper-option").forEach((button) => {
  button.addEventListener("click", () => {
    const choice = button.dataset.recommend;
    trackCustom("plan_recommender", choice);
    if (choice === "formulario") {
      document.getElementById("contacto")?.scrollIntoView({ behavior: "smooth" });
      document.getElementById("contact-form")?.querySelector("input")?.focus({ preventScroll: true });
      return;
    }
    document.querySelectorAll(".plan-card").forEach((card) => card.classList.remove("is-recommended"));
    const card = document.querySelector(`[data-plan="${choice}"]`)?.closest(".plan-card");
    card?.classList.add("is-recommended");
    card?.scrollIntoView({ behavior: "smooth", block: "center" });
    if (!helperFeedback || !planMessages[choice]) return;
    const message = planMessages[choice];
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    helperFeedback.hidden = false;
    helperFeedback.innerHTML = "";
    helperFeedback.append(document.createTextNode(`Te recomendamos el ${planLabels[choice]}. `));
    const link = document.createElement("a");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Escribir por WhatsApp ↗";
    link.addEventListener("click", () => trackLead(`helper_${choice}_whatsapp`, planValues[choice]));
    helperFeedback.append(link);
  });
});

/* Alternativa al chat: formulario corto que abre WhatsApp con el mensaje ya armado */
const contactForm = document.getElementById("contact-form");
contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(contactForm);
  const nombre = String(data.get("nombre") || "").trim();
  const contacto = String(data.get("contacto") || "").trim();
  const plan = String(data.get("plan") || "");
  const mensaje = String(data.get("mensaje") || "").trim();
  const rubroPrefix = pageRubro === "mlm" ? "Soy emprendedor MLM. " : pageRubro === "tienda" ? "Tengo una tienda. " : "";
  const text = `Hola, soy ${nombre}${planLabels[plan] ? ` y me interesa el ${planLabels[plan]}` : ""}. ${rubroPrefix}Mi contacto es ${contacto}.${mensaje ? ` Objetivo: ${mensaje}` : ""} ¿Podemos conversar?`;
  trackLead("formulario_contacto", planValues[plan]);
  const note = document.getElementById("contact-form-note");
  if (note) {
    note.hidden = false;
    note.textContent = "Abriendo WhatsApp con tu mensaje…";
  }
  window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
});

/* Aviso de cookies no intrusivo */
const cookieBar = document.getElementById("cookie-bar");
const cookieAccept = document.getElementById("cookie-accept");
if (cookieBar && cookieAccept) {
  const showCookieBar = () => {
    cookieBar.hidden = false;
    document.body.classList.add("cookie-visible");
  };
  try {
    if (localStorage.getItem("betrafic_cookie_notice") !== "ok") showCookieBar();
  } catch {
    showCookieBar();
  }
  cookieAccept.addEventListener("click", () => {
    cookieBar.hidden = true;
    document.body.classList.remove("cookie-visible");
    try { localStorage.setItem("betrafic_cookie_notice", "ok"); } catch {}
  });
}

/* Benet: asistente IA flotante con conocimiento de la landing (texto + voz) */
(function () {
  const toggle = document.getElementById("benet-toggle");
  const panel = document.getElementById("benet-panel");
  const closeBtn = document.getElementById("benet-close");
  const form = document.getElementById("benet-form");
  const input = document.getElementById("benet-input");
  const messages = document.getElementById("benet-messages");
  const suggestions = document.getElementById("benet-suggestions");
  const voiceBtn = document.getElementById("benet-voice");
  const micBtn = document.getElementById("benet-mic");
  const statusEl = document.getElementById("benet-status");
  if (!toggle || !panel || !form || !input || !messages) return;

  const wa = (text) => `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
  const knowledge = [
    { k: ["hola", "buenas", "hey", "saludos", "que tal"], a: () => "¡Hola! Soy Benet 🤖. Puedo contarte sobre los planes, servicios, el proceso, ReenWhats o cómo empezar. ¿Qué necesitas?" },
    { k: ["quien eres", "que eres", "benet", "tu nombre", "asistente"], a: () => "Soy Benet, el asistente de Betrafic. Conozco esta landing y te ayudo a resolver dudas rápido. Si quieres hablar con una persona, te conecto por WhatsApp." },
    { k: ["plan", "planes", "precio", "precios", "cuanto", "costo", "cuesta", "bs", "bolivianos", "basico", "pro", "ultra"], a: () => `Tenemos 3 planes (servicio; la pauta publicitaria se paga aparte):\n• <strong>Básico — 499 Bs</strong>: 3 imágenes + 3 carrusel, 5 anuncios, activación desde 25 Bs/día.\n• <strong>Pro — 1.500 Bs</strong> (recomendado): 6 videos, 6 imágenes, 9 carrusel, +15 anuncios, gestión y bono de pauta de respuestas. Mantenimiento opcional 250 Bs.\n• <strong>Ultra Premium — 7.500 Bs</strong>: web + app/CRM + agente IA 24/7, 3 campañas, +45 anuncios, +18 videos, bono 50 imágenes, desde 75 Bs/día. Mantenimiento 250 Bs.\n<a href="${wa("Hola, quiero ayuda para elegir un plan de Betrafic.")}" target="_blank" rel="noopener noreferrer">Pedir recomendación por WhatsApp ↗</a>` },
    { k: ["basico", "empezar", "barato", "economico"], a: () => `El <strong>Plan Básico (499 Bs)</strong> es ideal para empezar: 3 imágenes publicitarias, 3 de carrusel, 5 anuncios y activación de publicidad (inversión desde 25 Bs/día, aparte). <a href="${wa(planMessages.basico)}" target="_blank" rel="noopener noreferrer">Quiero el Básico ↗</a>` },
    { k: ["pro", "recomendado", "crecer"], a: () => `El <strong>Plan Pro (1.500 Bs)</strong> es el recomendado: 6 videos de 30 s, 6 imágenes, 9 carrusel, +15 anuncios, gestión de anuncios y bono de pauta de respuestas (presupuesto a elección). Mantenimiento opcional 250 Bs. <a href="${wa(planMessages.pro)}" target="_blank" rel="noopener noreferrer">Quiero el Pro ↗</a>` },
    { k: ["ultra", "premium", "completo", "sistema", "crm", "agente", "automatiz"], a: () => `El <strong>Ultra Premium (7.500 Bs)</strong> es la solución integral: página web con asistente virtual, app con dashboard/CRM, agente IA 24/7, 3 campañas, +45 anuncios, +18 videos, bono de 50 imágenes y mantenimiento de 250 Bs (pauta desde 75 Bs/día, aparte). <a href="${wa(planMessages.ultra)}" target="_blank" rel="noopener noreferrer">Quiero el Ultra ↗</a>` },
    { k: ["servicio", "servicios", "hacen", "ofrecen", "publicidad", "contenido", "video", "imagen", "web", "desarrollo"], a: () => "Betrafic ofrece: <strong>Publicidad digital</strong> (campañas y gestión), <strong>Producción de contenido</strong> (videos, imágenes, carruseles), <strong>Inteligencia artificial</strong> (agentes virtuales 24/7) y <strong>Desarrollo web</strong> (páginas y sistemas/CRM)." },
    { k: ["proceso", "como trabajan", "pasos", "metodo", "trabajan"], a: () => "Trabajamos en 4 pasos: <strong>1. Conversamos</strong> (objetivos y presupuesto) → <strong>2. Diseñamos</strong> (creatividades y campañas) → <strong>3. Lanzamos</strong> (publicidad y herramientas) → <strong>4. Optimizamos</strong> (revisión y ajustes según lo contratado)." },
    { k: ["reenwhats", "reen", "whats", "captacion", "crm whatsapp"], a: () => `ReenWhats es una app propia de Betrafic para <strong>captación, CRM y preparación de audiencias por WhatsApp</strong> con clasificación de contactos por IA. <a href="https://reenwhats-web.onrender.com/" target="_blank" rel="noopener noreferrer" data-cta="benet_reenwhats">Ver ReenWhats ↗</a>` },
    { k: ["fundador", "hugo", "quien es hugo", "sobre", "experiencia", "ventas", "resultados"], a: () => "El fundador es <strong>Hugo García</strong>, trafficker autodidacta en La Paz, Bolivia. Ha invertido más de 50.000 Bs en publicidad digital y con estas estrategias se registraron más de 1.000 ventas comercializando productos físicos (MLM y comercios)." },
    { k: ["habilidades", "diseño", "neuro", "copy", "copywriting", "developer", "developeria"], a: () => "Las habilidades de Hugo son: <strong>Diseño Gráfico</strong>, <strong>Neuro-Marketing</strong>, <strong>Copywriting</strong> y <strong>DeveloperIA</strong> (software + IA). Es la base con la que se construyen las estrategias y productos como ReenWhats." },
    { k: ["contacto", "whatsapp", "hablar", "empezar", "agendar", "numero", "tel", "escribir", "humano", "hugo", "persona", "asesor"], a: () => `Claro, te conecto con Hugo por WhatsApp al <strong>+591 67573862</strong>. <a href="${wa("Hola Hugo, vengo del asistente Benet en la web y quiero conversar sobre Betrafic.")}" target="_blank" rel="noopener noreferrer" data-cta="benet_human_whatsapp">Hablar con Hugo por WhatsApp ↗</a> También puedes usar el formulario al final de la página.` },
    { k: ["mlm", "red", "multinivel"], a: () => `Acompañamos a emprendedores MLM con campañas para captar prospectos y seguimiento. <a href="${wa("Hola, tengo un negocio MLM y quiero información sobre campañas.")}" target="_blank" rel="noopener noreferrer">Hablar por mi negocio MLM ↗</a>` },
    { k: ["tienda", "comercio", "producto", "vender", "negocio"], a: () => `Acompañamos a tiendas y comerciantes con anuncios para vender productos físicos y atraer clientes. <a href="${wa("Hola, tengo una tienda/comercio y quiero vender más con publicidad.")}" target="_blank" rel="noopener noreferrer">Hablar por mi tienda ↗</a>` },
    { k: ["pauta", "inversion", "anuncio", "anuncios", "publicidad aparte", "incluye publicidad"], a: () => "La inversión en pauta/anuncios se paga <strong>aparte</strong> del servicio. Referencias: Básico desde 25 Bs/día, Pro a elección del cliente, Ultra desde 75 Bs/día." },
    { k: ["mantenimiento"], a: () => "El mantenimiento contempla revisión de anuncios y ajustes/cambios de contenido según el alcance. En <strong>Pro</strong> es opcional (250 Bs) y en <strong>Ultra</strong> está incluido como 250 Bs." },
    { k: ["ubicacion", "donde", "bolivia", "la paz", "pais"], a: () => "Betrafic está en <strong>La Paz, Bolivia</strong> y atiende por WhatsApp al +591 67573862." },
    { k: ["privacidad", "cookies", "datos"], a: () => 'Puedes ver el <a href="privacidad.html">aviso de privacidad y cookies</a> y el <a href="aviso-legal.html">aviso legal</a>.' },
    { k: ["gracias", "ok", "genial", "perfecto", "listo"], a: () => "¡Con gusto! Si quieres, dime tu rubro o tu objetivo y te recomiendo el plan ideal. 😊" }
  ];

  const normalize = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9\s]/g, " ").trim();
  function answerFor(text) {
    const q = normalize(text);
    let best = null;
    let score = 0;
    knowledge.forEach((item) => {
      let s = 0;
      item.k.forEach((kw) => { if (q.includes(normalize(kw))) s += normalize(kw).split(" ").length; });
      if (s > score) { score = s; best = item; }
    });
    if (best && score > 0) return best.a();
    return `Puedo ayudarte con <strong>planes</strong>, <strong>servicios</strong>, <strong>proceso</strong>, <strong>ReenWhats</strong> o <strong>contacto</strong>. También puedes escribirnos directo: <a href="${wa("Hola, tengo una consulta sobre Betrafic: " + text.slice(0, 120))}" target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>`;
  }

  /* Voz (masculina) + dictado */
  const synth = window.speechSynthesis;
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  let voiceOn = false;
  let recognition = null;
  let listening = false;

  try { voiceOn = localStorage.getItem("betrafic_benet_voice") === "on"; } catch {}

  function pickMaleVoice() {
    const voices = synth?.getVoices?.() || [];
    const es = voices.filter((v) => /^es([-_]|$)/i.test(v.lang));
    const pool = es.length ? es : voices;
    const maleHints = /(male|hombre|mascul|raul|diego|pablo|miguel|carlos|jorge|andres|alvaro|enrique|juan|david|javier|pedro|sergio|tomas|nicolas|oscar)/i;
    const femaleHints = /(female|mujer|femen|helena|sabina|laura|paulina|monica|lucia|elena|carmen|sofia|conchita)/i;
    return (
      pool.find((v) => maleHints.test(v.name) && /^es/i.test(v.lang)) ||
      pool.find((v) => /^es/i.test(v.lang) && !femaleHints.test(v.name) && /google|microsoft/i.test(v.name)) ||
      pool.find((v) => /^es[-_]mx/i.test(v.lang) && !femaleHints.test(v.name)) ||
      pool.find((v) => /^es/i.test(v.lang) && !femaleHints.test(v.name)) ||
      pool[0] || null
    );
  }

  function speak(text) {
    if (!voiceOn || !synth || !text) return;
    const plain = String(text).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    if (!plain) return;
    synth.cancel();
    const utter = new SpeechSynthesisUtterance(plain.slice(0, 600));
    const voice = pickMaleVoice();
    if (voice) { utter.voice = voice; utter.lang = voice.lang; }
    else { utter.lang = "es-BO"; }
    utter.rate = 1;
    utter.pitch = 0.88;
    utter.volume = 1;
    synth.speak(utter);
  }

  function setStatus(text) {
    if (!statusEl) return;
    statusEl.innerHTML = "";
    const dot = document.createElement("i");
    statusEl.append(dot, document.createTextNode(" " + text));
  }

  function syncVoiceUi() {
    if (voiceBtn) {
      voiceBtn.classList.toggle("is-active", voiceOn);
      voiceBtn.setAttribute("aria-pressed", String(voiceOn));
      voiceBtn.setAttribute("aria-label", voiceOn ? "Desactivar voz de Benet" : "Activar voz de Benet");
      voiceBtn.title = voiceOn ? "Desactivar voz" : "Activar voz";
    }
    if (statusEl && !listening) setStatus(voiceOn ? "Asistente de Betrafic · voz activa" : "Asistente de Betrafic · en línea");
  }

  if (synth) {
    synth.addEventListener?.("voiceschanged", syncVoiceUi);
    synth.getVoices();
  }
  if (voiceBtn && !synth) {
    voiceBtn.style.display = "none";
  }
  if (micBtn && !SpeechRec) {
    micBtn.style.display = "none";
  }

  voiceBtn?.addEventListener("click", () => {
    voiceOn = !voiceOn;
    try { localStorage.setItem("betrafic_benet_voice", voiceOn ? "on" : "off"); } catch {}
    syncVoiceUi();
    if (!voiceOn && synth) synth.cancel();
    if (voiceOn) speak("Hola, soy Benet. ¿En qué puedo ayudarte?");
    trackCustom("benet_voice", voiceOn ? "on" : "off");
  });

  function stopListening() {
    listening = false;
    micBtn?.classList.remove("is-listening");
    micBtn?.setAttribute("aria-pressed", "false");
    syncVoiceUi();
  }

  micBtn?.addEventListener("click", () => {
    if (!SpeechRec) return;
    if (listening && recognition) { recognition.stop(); return; }
    synth?.cancel();
    recognition = new SpeechRec();
    recognition.lang = "es-BO";
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;
    listening = true;
    micBtn.classList.add("is-listening");
    micBtn.setAttribute("aria-pressed", "true");
    setStatus("Escuchando… háblame");
    recognition.onresult = (event) => {
      let transcript = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }
      input.value = transcript.trim();
      const last = event.results[event.results.length - 1];
      if (last && last.isFinal) {
        stopListening();
        handleQuestion(input.value);
      }
    };
    recognition.onerror = () => { stopListening(); setStatus("No pude escucharte. Intenta de nuevo."); };
    recognition.onend = () => { stopListening(); };
    try { recognition.start(); trackCustom("benet_mic", "start"); } catch { stopListening(); }
  });

  function addMessage(text, who) {
    const div = document.createElement("div");
    div.className = `agent-msg ${who === "user" ? "agent-msg-user" : "agent-msg-bot"}`;
    if (who === "user") div.textContent = text;
    else div.innerHTML = text;
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
    if (who === "bot") speak(text);
  }

  function openPanel(open) {
    panel.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
    if (open) {
      trackCustom("benet_open", "benet");
      syncVoiceUi();
      input.focus({ preventScroll: true });
    } else {
      if (synth) synth.cancel();
      if (recognition && listening) try { recognition.stop(); } catch {}
      stopListening();
      toggle.focus({ preventScroll: true });
    }
  }

  toggle.addEventListener("click", () => openPanel(panel.hidden));
  closeBtn?.addEventListener("click", () => openPanel(false));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden) openPanel(false); });

  function handleQuestion(text) {
    const q = String(text || "").trim();
    if (!q) return;
    addMessage(q, "user");
    input.value = "";
    if (suggestions) suggestions.hidden = true;
    trackCustom("benet_question", q.slice(0, 60));
    window.setTimeout(() => addMessage(answerFor(q), "bot"), 220);
  }

  form.addEventListener("submit", (e) => { e.preventDefault(); handleQuestion(input.value); });
  suggestions?.querySelectorAll(".agent-suggest").forEach((btn) => {
    btn.addEventListener("click", () => handleQuestion(btn.dataset.q || btn.textContent));
  });
  messages.addEventListener("click", (e) => {
    const link = e.target.closest("a[data-cta]");
    if (link) trackCustom("outbound_click", link.dataset.cta);
  });

  syncVoiceUi();
})();

document.querySelector("#current-year").textContent = String(new Date().getFullYear());
