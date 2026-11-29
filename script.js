
/* =====================================
   FABIO LIEVORE — WEBSITE SCRIPT
===================================== */

/* ANNO AUTOMATICO */
const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


/* MENU MOBILE */
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Chiudi menu" : "Apri menu"
    );
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Apri menu");
    });
  });
}


/* =====================================
   CONTACT FORM
   Opens the visitor's email application
===================================== */

const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);

    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");

    const subject = encodeURIComponent(
      "Richiesta di contatto dal sito Fabio Lievore"
    );

    const body = encodeURIComponent(
      `Nome: ${name}\n` +
      `Email: ${email}\n\n` +
      `Messaggio:\n${message}`
    );

    const mailtoLink =
      `mailto:info@flvenetaenergy.it?subject=${subject}&body=${body}`;

    window.location.href = mailtoLink;
  });
}


/* =====================================
   COOKIE CONSENT
===================================== */

const cookieBanner = document.getElementById("cookieBanner");
const cookieModal = document.getElementById("cookieModal");

const cookieAccept = document.getElementById("cookieAccept");
const cookieReject = document.getElementById("cookieReject");
const cookieSettings = document.getElementById("cookieSettings");

const cookieClose = document.getElementById("cookieClose");
const cookieSave = document.getElementById("cookieSave");

const analyticsCookies = document.getElementById("analyticsCookies");
const marketingCookies = document.getElementById("marketingCookies");

const COOKIE_KEY = "fabio_lievore_cookie_consent";


/* Show cookie banner if no choice has been saved */
function showCookieBanner() {
  if (!cookieBanner) return;

  const savedConsent = localStorage.getItem(COOKIE_KEY);

  if (!savedConsent) {
    cookieBanner.classList.add("show");
  }
}


/* Hide cookie banner */
function hideCookieBanner() {
  if (!cookieBanner) return;

  cookieBanner.classList.remove("show");
}


/* Save cookie preferences */
function saveCookieConsent(preferences) {
  const consent = {
    necessary: true,
    analytics: Boolean(preferences.analytics),
    marketing: Boolean(preferences.marketing),
    date: new Date().toISOString()
  };

  localStorage.setItem(COOKIE_KEY, JSON.stringify(consent));

  hideCookieBanner();

  if (cookieModal) {
    cookieModal.classList.remove("show");
  }
}


/* Accept all optional cookies */
if (cookieAccept) {
  cookieAccept.addEventListener("click", () => {
    saveCookieConsent({
      analytics: true,
      marketing: true
    });
  });
}


/* Reject optional cookies */
if (cookieReject) {
  cookieReject.addEventListener("click", () => {
    saveCookieConsent({
      analytics: false,
      marketing: false
    });
  });
}


/* Open cookie preferences */
if (cookieSettings) {
  cookieSettings.addEventListener("click", () => {
    if (!cookieModal) return;

    const savedConsent = localStorage.getItem(COOKIE_KEY);

    if (savedConsent) {
      try {
        const preferences = JSON.parse(savedConsent);

        if (analyticsCookies) {
          analyticsCookies.checked = Boolean(
            preferences.analytics
          );
        }

        if (marketingCookies) {
          marketingCookies.checked = Boolean(
            preferences.marketing
          );
        }
      } catch (error) {
        console.warn("Cookie preferences could not be loaded.");
      }
    }

    cookieModal.classList.add("show");
  });
}


/* Close preferences modal */
if (cookieClose) {
  cookieClose.addEventListener("click", () => {
    if (cookieModal) {
      cookieModal.classList.remove("show");
    }
  });
}


/* Close modal by clicking outside the panel */
if (cookieModal) {
  cookieModal.addEventListener("click", (event) => {
    if (event.target === cookieModal) {
      cookieModal.classList.remove("show");
    }
  });
}


/* Save selected preferences */
if (cookieSave) {
  cookieSave.addEventListener("click", () => {
    saveCookieConsent({
      analytics: analyticsCookies
        ? analyticsCookies.checked
        : false,

      marketing: marketingCookies
        ? marketingCookies.checked
        : false
    });
  });
}


/* Initialize cookie banner */
document.addEventListener("DOMContentLoaded", () => {
  showCookieBanner();
});
