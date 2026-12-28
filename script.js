"use strict";

const whatsappNumber = "59167573862";
const planMessages = {
  basico: "Hola, quiero comenzar con el Plan Básico de Betrafic por 499 Bs. Me gustaría recibir más información.",
  pro: "Hola, quiero comenzar con el Plan Pro de Betrafic por 1.500 Bs. Me gustaría recibir más información.",
  ultra: "Hola, quiero comenzar con el Plan Ultra Premium de Betrafic por 7.500 Bs. Me gustaría recibir más información."
};
const planValues = { basico: 499, pro: 1500, ultra: 7500 };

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
  ["servicios", "planes", "fundador", "skills", "reenwhats", "casos", "preguntas", "contacto"]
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

document.querySelector("#current-year").textContent = String(new Date().getFullYear());
