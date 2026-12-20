import {
  uiContent as uiContentEn,
  fullStackProjects as fullStackProjectsEn,
  wordpressProjects as wordpressProjectsEn,
  stack as stackEn,
  aboutMeCards as aboutMeCardsEn,
  currentStack as currentStackEn,
} from "../data/data.js";
import {
  uiContent as uiContentEs,
  fullStackProjects as fullStackProjectsEs,
  wordpressProjects as wordpressProjectsEs,
  stack as stackEs,
  aboutMeCards as aboutMeCardsEs,
  currentStack as currentStackEs,
} from "../data/data.es.js";

const JOYSTICK_ICON_PATH = "../assets/svgs/joystick.svg";
const LANGUAGE_STORAGE_KEY = "portfolio-language";
const DEFAULT_LANGUAGE = "en";
const CV_FILE_BY_LANGUAGE = {
  en: "../assets/cv/cv_26_en.pdf",
  es: "../assets/cv/cv_26_es.pdf",
};

const localizedContent = {
  en: {
    ui: uiContentEn,
    fullStackProjects: fullStackProjectsEn,
    wordpressProjects: wordpressProjectsEn,
    stack: stackEn,
    aboutMeCards: aboutMeCardsEn,
    currentStack: currentStackEn,
  },
  es: {
    ui: uiContentEs,
    fullStackProjects: fullStackProjectsEs,
    wordpressProjects: wordpressProjectsEs,
    stack: stackEs,
    aboutMeCards: aboutMeCardsEs,
    currentStack: currentStackEs,
  },
};

const JOYSTICK_ICON_FALLBACK = `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 30" width="20" height="30" fill="none" style="image-rendering: pixelated;">
    <rect x="0" y="24" width="20" height="6" fill="#66004c"/>
    <rect x="0" y="24" width="20" height="1" fill="#8a3f73"/>
    <rect x="0" y="28" width="20" height="2" fill="#3f002f"/>
    <rect x="0" y="12" width="20" height="12" fill="#e2cfe2"/>
    <rect x="0" y="23" width="20" height="1" fill="#f0e2f0"/>
    <rect x="4" y="19" width="12" height="2" fill="#5a003f"/>
    <rect x="6" y="17" width="8" height="2" fill="#5a003f"/>
    <rect x="8" y="16" width="4" height="1" fill="#5a003f"/>
    <g class="joystick-handle">
      <rect x="9" y="9" width="2" height="7" fill="#7f2b68"/>
      <rect x="9" y="10" width="1" height="6" fill="#bf97bf"/>
      <rect x="7" y="6" width="6" height="3" fill="#5a003f"/>
      <rect x="8" y="9" width="4" height="1" fill="#5a003f"/>
      <rect x="7" y="3" width="6" height="3" fill="#7a2f63"/>
      <rect x="8" y="2" width="4" height="1" fill="#7a2f63"/>
      <rect x="10" y="3" width="2" height="2" fill="#d8bfd8"/>
    </g>
  </svg>
`;

let joystickIconMarkup = JOYSTICK_ICON_FALLBACK;
let currentData = localizedContent[DEFAULT_LANGUAGE];
let menuStateUpdater = null;

async function loadJoystickIcon() {
  try {
    const response = await fetch(JOYSTICK_ICON_PATH);
    if (!response.ok) {
      throw new Error(`Failed to load joystick SVG: ${response.status}`);
    }
    joystickIconMarkup = await response.text();
  } catch (error) {
    console.warn("Using fallback joystick SVG markup.", error);
    joystickIconMarkup = JOYSTICK_ICON_FALLBACK;
  }
}

function injectStaticJoystickIcons() {
  document.querySelectorAll("[data-joystick-icon]").forEach((slot) => {
    slot.innerHTML = joystickIconMarkup;
  });
}

function setElementText(id, value) {
  const element = document.getElementById(id);
  if (element && typeof value === "string") {
    element.textContent = value;
  }
}

function setElementHtml(id, value) {
  const element = document.getElementById(id);
  if (element && typeof value === "string") {
    element.innerHTML = value;
  }
}

function setElementAttribute(id, attribute, value) {
  const element = document.getElementById(id);
  if (element && typeof value === "string") {
    element.setAttribute(attribute, value);
  }
}

function getCvFilePath(language = DEFAULT_LANGUAGE) {
  return CV_FILE_BY_LANGUAGE[language] ?? CV_FILE_BY_LANGUAGE[DEFAULT_LANGUAGE];
}

function updateCvLinks(language) {
  const cvFilePath = getCvFilePath(language);
  setElementAttribute("nav-cv-link", "href", cvFilePath);
  setElementAttribute("section-two-cv-button", "data-cv-href", cvFilePath);
}

function updateLanguageButtons(language) {
  document.querySelectorAll(".lang-button").forEach((button) => {
    const isActive = button.dataset.language === language;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

function applyStaticContent(content, isMenuOpen = false) {
  const { ui } = content;

  document.documentElement.lang = ui.htmlLang;
  document.title = ui.metaTitle;
  setElementAttribute("meta-description", "content", ui.metaDescription);
  setElementAttribute("og-title", "content", ui.metaTitle);
  setElementAttribute("og-description", "content", ui.metaDescription);
  updateCvLinks(ui.locale);

  setElementAttribute(
    "menu-toggle",
    "aria-label",
    isMenuOpen ? ui.menu.toggleClose : ui.menu.toggleOpen,
  );
  setElementText("nav-cv-link", ui.menu.cv);
  setElementText("nav-work-link", ui.menu.currentWork);
  setElementText("nav-portfolio-link", ui.menu.portfolio);
  setElementText("nav-about-link", ui.menu.about);
  setElementText("stack-menu", ui.menu.currentStack);
  setElementText("nav-contact-link", ui.menu.contact);
  setElementText("nav-googleplus-link", ui.menu.googlePlus);
  setElementAttribute("nav-googleplus-link", "aria-label", ui.menu.openGooglePlusJoke);
  setElementAttribute("nav-googleplus-link", "title", ui.menu.openGooglePlusJoke);
  setElementAttribute("language-switcher", "aria-label", ui.menu.languageSwitcherLabel);
  document
    .querySelectorAll('.projects-nav-btn[data-carousel-direction="prev"]')
    .forEach((button) => {
      button.setAttribute("aria-label", ui.projectsCarousel.previous);
      button.setAttribute("title", ui.projectsCarousel.previous);
    });
  document
    .querySelectorAll('.projects-nav-btn[data-carousel-direction="next"]')
    .forEach((button) => {
      button.setAttribute("aria-label", ui.projectsCarousel.next);
      button.setAttribute("title", ui.projectsCarousel.next);
    });

  const englishButton = document.querySelector('.lang-button[data-language="en"]');
  const spanishButton = document.querySelector('.lang-button[data-language="es"]');
  if (englishButton) {
    englishButton.setAttribute("aria-label", ui.menu.switchToEnglish);
    englishButton.setAttribute("title", ui.menu.switchToEnglish);
  }
  if (spanishButton) {
    spanishButton.setAttribute("aria-label", ui.menu.switchToSpanish);
    spanishButton.setAttribute("title", ui.menu.switchToSpanish);
  }

  setElementAttribute("nav-image", "aria-label", ui.accessibility.navImage);
  setElementAttribute("laptop-image", "alt", ui.accessibility.laptopImage);
  setElementAttribute("imac-image", "alt", ui.accessibility.imacImage);
  setElementAttribute("iphone-image", "alt", ui.accessibility.iphoneImage);
  setElementAttribute("space-image", "alt", ui.accessibility.spaceImage);
  setElementAttribute("alterego-image", "alt", ui.accessibility.alteregoImage);

  // screen readers get both phrases at once; the typed text is decorative
  setElementText("hero-kicker-sr", ui.hero.kickerPhrases.join(". "));
  heroTypewriterRestart?.();
  renderShareLinks(ui.share);
  setElementText("hero-name", ui.hero.name);
  setElementText("hero-old-text", ui.hero.oldText);
  setElementText("hero-new-text", ui.hero.newText);
  setElementHtml("hero-description", ui.hero.descriptionHtml);
  updateHeroMore();
  setElementHtml("watchme", ui.hero.watchMeHtml);

  setElementHtml("section-two-title", ui.sectionTwo.titleHtml);
  setElementText("section-two-button-cv", ui.sectionTwo.cvButton);
  setElementText("section-two-button-portfolio", ui.sectionTwo.portfolioButton);

  renderCurrentWork(ui.currentWork);

  setElementText("last-projects-title", ui.sections.lastProjectsTitle);
  setElementText("last-projects-subtitle", ui.sections.lastProjectsSubtitle);
  setElementText("wordpress-title", ui.sections.wordpressTitle);
  setElementText("wordpress-subtitle", ui.sections.wordpressSubtitle);
  setElementText("about-section-title", ui.sections.aboutTitle);
  setElementText("about-section-subtitle", ui.sections.aboutSubtitle);
  setElementText("stack-section-title", ui.sections.stackTitle);
  setElementText("stack-section-subtitle", ui.sections.stackSubtitle);
  setElementText("contact-title", ui.sections.contactTitle);
  setElementText("contact-subtitle", ui.sections.contactSubtitle);

  setElementHtml("form-legend", ui.form.legendHtml);
  setElementText("contact-kicker", ui.form.kicker);
  setElementText("contact-intro", ui.form.intro);
  setElementText("contact-direct-label", ui.form.directLabel);
  setElementText("form-name-label", ui.form.nameLabel);
  setElementAttribute("name", "placeholder", ui.form.namePlaceholder);
  setElementText("form-email-label", ui.form.emailLabel);
  setElementAttribute("email", "placeholder", ui.form.emailPlaceholder);
  setElementText("form-message-label", ui.form.messageLabel);
  setElementAttribute("message", "placeholder", ui.form.messagePlaceholder);
  setElementText("form-privacy-title", ui.form.privacyTitle);
  setElementHtml("form-privacy-copy", ui.form.privacyBodyHtml);

  const privacy = ui.form.privacyModal;
  if (privacy) {
    setElementText("privacy-modal-kicker", privacy.kicker);
    setElementText("privacy-modal-title", privacy.title);
    setElementText("privacy-modal-close-text", privacy.close);
    setElementHtml(
      "privacy-modal-list",
      privacy.items.map((item) => `<div class="privacy-modal-item"><dt>${item.label}</dt><dd>${item.text}</dd></div>`).join(""),
    )
  }
  setElementText("form-privacy-checkbox", ui.form.agree);
  setElementText("tooltiptext", ui.form.tooltip);

  setElementText("submit-button-text", ui.form.submit);
  setElementAttribute("submit-button-form", "data-sending-text", ui.form.sending);
  setElementText("form-error", ui.form.error);

  setElementAttribute("back-to-top-link", "title", ui.footer.backToTop);
  setElementAttribute("back-to-top-link", "aria-label", ui.footer.backToTop);
  setElementText("footer-follow-title", ui.footer.followTitle);
  setElementAttribute("social-dock", "aria-label", ui.footer.socialLabel);
  setElementText("social-email-label", ui.footer.emailLabel);
  setElementAttribute("social-email-link", "aria-label", ui.footer.emailLabel);
  setElementText("copyright-label", ui.footer.copyrightLabel);
  setElementText("elias", ` ${ui.footer.authorName}`);
  setElementText("copyright-separator", ui.footer.separator);
  setElementText("copyright-role", ui.footer.copyrightRole);

  setElementText("modal-kicker", ui.modal.kicker);
  setElementText("modal-title", ui.modal.title);
  setElementHtml("modal-body-copy", ui.modal.bodyHtml);
  setElementText("modal-confirm-button", ui.modal.confirmButton);

  setElementText("googleplus-joke-title", ui.googlePlusJoke.title);
  setElementText("googleplus-joke-text", ui.googlePlusJoke.text);
  setElementText("googleplus-joke-close", ui.googlePlusJoke.close);
  setElementAttribute("googleplus-joke-close", "aria-label", ui.googlePlusJoke.close);
  setElementAttribute("googleplus-joke-image", "alt", ui.googlePlusJoke.imageAlt);

  updateLanguageButtons(content.ui.locale);
}

// ============================================
// RENDERING FUNCTIONS
// ============================================

/**
 * Render "current work" section
 */
function renderCurrentWork(work) {
  if (!work) return;

  setElementText("current-work-title", work.title);
  setElementText("current-work-subtitle", work.subtitle);
  setElementText("current-work-company", work.company);
  setElementText("current-work-role", work.role);
  setElementHtml("current-work-description", work.descriptionHtml);
  setElementText("current-work-label", work.featuredLabel);
  setElementText("current-work-project", work.projectName);
  setElementText("current-work-project-description", work.projectDescription);

  const tagList = document.getElementById("current-work-tags");
  if (tagList && Array.isArray(work.tags)) {
    tagList.innerHTML = work.tags
      .map(
        (tag) => `
        <li class="current-work-tag">
            <span class="current-work-tag-inner">
                <span class="current-work-tag-icon" style="--icon-scale: ${tag.scale ?? 1}"><img src="${tag.icon}" alt="" width="40" height="40" loading="lazy"></span>
                <span>${tag.name}</span>
            </span>
        </li>
    `,
      )
      .join("");
  }

  const highlights = document.getElementById("current-work-highlights");
  if (highlights && Array.isArray(work.projectHighlights)) {
    highlights.innerHTML = work.projectHighlights.map((item) => `<li>${item}</li>`).join("");
  }

  renderWorkCarousel(work);
}

// ============================================
// CURRENT WORK CAROUSEL (screenshots of the platform's websites)
// ============================================
const WORK_CAROUSEL_INTERVAL_MS = 5500;
let workCarouselIndex = 0;
let workCarouselElapsed = 0;

function renderWorkCarousel(work) {
  const region = document.getElementById("work-carousel");
  const track = document.getElementById("work-carousel-track");
  const progress = document.getElementById("work-carousel-progress");
  if (!region || !track || !progress || !Array.isArray(work.gallery)) return;

  const { label, previous, next, goTo, visit } = work.carousel;
  const total = work.gallery.length;
  region.setAttribute("aria-label", label);

  track.innerHTML = work.gallery
    .map((item, index) => {
      const image = `<img src="${item.src}" alt="${item.alt}" width="1440" height="900" loading="${index === 0 ? "eager" : "lazy"}" decoding="async">`;
      // Public websites open in a new tab; internal tools (no url) stay as a plain screenshot
      const content = item.url
        ? `<a class="work-carousel-link" href="${item.url}" target="_blank" rel="noopener" aria-label="${visit}: ${item.name}">
                ${image}
                <span class="work-carousel-visit" aria-hidden="true">${visit} &gt;</span>
            </a>`
        : image;
      return `
        <figure class="work-carousel-slide" aria-roledescription="slide" aria-label="${index + 1} / ${total}: ${item.name}">
            ${content}
        </figure>
    `;
    })
    .join("");

  // One clickable segment per website; the active one fills up while autoplay runs
  progress.innerHTML = work.gallery
    .map(
      (item, index) =>
        `<button type="button" class="work-carousel-segment" data-index="${index}" aria-label="${goTo} ${item.name}"><span class="work-carousel-segment-fill"></span></button>`,
    )
    .join("");

  region.querySelectorAll(".work-carousel-btn").forEach((button) => {
    const buttonLabel = button.dataset.workDir === "prev" ? previous : next;
    button.setAttribute("aria-label", buttonLabel);
    button.setAttribute("title", buttonLabel);
  });

  showWorkSlide(workCarouselIndex, { keepProgress: true });
}

// Retro loading bar: the fill grows in discrete blocks instead of smoothly
const WORK_SEGMENT_STEPS = 12;

function setWorkSegmentProgress(ratio) {
  const active = document.querySelector(".work-carousel-segment.is-active");
  const clamped = Math.min(Math.max(ratio, 0), 1);
  const stepped = Math.floor(clamped * WORK_SEGMENT_STEPS) / WORK_SEGMENT_STEPS;
  active?.style.setProperty("--progress", String(stepped));
}

function showWorkSlide(index, { keepProgress = false } = {}) {
  const gallery = currentData.ui.currentWork?.gallery ?? [];
  if (!gallery.length) return;

  workCarouselIndex = (index + gallery.length) % gallery.length;
  if (!keepProgress) workCarouselElapsed = 0;

  document.querySelectorAll(".work-carousel-slide").forEach((slide, slideIndex) => {
    const isActive = slideIndex === workCarouselIndex;
    slide.classList.toggle("is-active", isActive);
    slide.setAttribute("aria-hidden", String(!isActive));
    // hidden slides must not be reachable with Tab
    slide.querySelector(".work-carousel-link")?.setAttribute("tabindex", isActive ? "0" : "-1");
  });

  document.querySelectorAll(".work-carousel-segment").forEach((segment, segmentIndex) => {
    const isActive = segmentIndex === workCarouselIndex;
    segment.classList.toggle("is-active", isActive);
    segment.classList.toggle("is-done", segmentIndex < workCarouselIndex);
    segment.setAttribute("aria-current", String(isActive));
    segment.style.setProperty("--progress", isActive ? "0" : segmentIndex < workCarouselIndex ? "1" : "0");
  });
  setWorkSegmentProgress(workCarouselElapsed / WORK_CAROUSEL_INTERVAL_MS);

  const item = gallery[workCarouselIndex];
  setElementHtml(
    "work-carousel-caption",
    `<span class="work-carousel-name">${item.name}</span><span class="work-carousel-detail">${item.detail}</span>`,
  );
  setElementText(
    "work-carousel-counter",
    `${String(workCarouselIndex + 1).padStart(2, "0")} / ${String(gallery.length).padStart(2, "0")}`,
  );
}

/**
 * Autoplay driven by requestAnimationFrame so the segment fill and the slide
 * change stay in sync. Pausing (hover, keyboard focus, off-screen, hidden tab)
 * freezes the progress where it is instead of restarting it. With
 * prefers-reduced-motion there's no autoplay and the active segment shows full.
 */
/**
 * Contact form + "thanks" popup (#thanks-modal).
 * The form is a Netlify Form: it is sent with fetch (urlencoded POST to "/"),
 * so the visitor stays on the page. The popup only opens once Netlify has
 * accepted the message; if the request fails, an error line shows under the
 * button and what was typed is kept. The popup closes with its button, the
 * overlay or Escape.
 */
function initContactForm() {
  const form = document.getElementById("message-form");
  const modal = document.getElementById("thanks-modal");
  const submitButton = document.getElementById("submit-button-form");
  const submitText = document.getElementById("submit-button-text");
  const errorLine = document.getElementById("form-error");
  if (!form || !modal || !submitButton) return;

  const setOpen = (isOpen) => {
    modal.hidden = !isOpen;
    modal.setAttribute("aria-hidden", String(!isOpen));
    modal.classList.toggle("is-open", isOpen);
    document.body.classList.toggle("thanks-open", isOpen);
    if (isOpen) {
      modal.querySelector(".thanks-modal-close")?.focus({ preventScroll: true });
    }
  };

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (submitButton.disabled) return;

    const idleText = submitText?.textContent;
    submitButton.disabled = true;
    if (submitText) submitText.textContent = submitButton.dataset.sendingText || idleText;
    if (errorLine) errorLine.hidden = true;

    // Netlify's notification email only shows the message field, so the
    // sender's name and email are written at the top of it (they are still
    // sent as their own fields too) and the name goes in the subject.
    const fields = new URLSearchParams(new FormData(form));
    // single line only: these two end up in the subject / header lines
    const oneLine = (value) => (value || "").replace(/[\r\n]+/g, " ").trim();
    const senderName = oneLine(fields.get("name"));
    const senderEmail = oneLine(fields.get("email"));
    fields.set("subject", `Portfolio: mensaje de ${senderName}`);
    fields.set(
      "message",
      `Nombre: ${senderName}\nEmail: ${senderEmail}\n\n${fields.get("message") || ""}`,
    );

    let sent = false;
    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: fields.toString(),
      });
      sent = response.ok;
    } catch {
      sent = false;
    }

    if (submitText) submitText.textContent = idleText;
    if (sent) {
      form.reset();
      setOpen(true);
    } else if (errorLine) {
      errorLine.hidden = false;
    }
    // re-evaluates the fields: disabled again after a reset, enabled to retry
    formInputNotEmpty();
  });

  modal.addEventListener("click", (event) => {
    if (event.target.closest("[data-modal-close]")) {
      setOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("is-open")) {
      setOpen(false);
    }
  });
}

/**
 * Privacy policy popup. Opened from the "Privacy Policy" link inside the form's
 * privacy note (delegated: that copy is re-rendered on language change).
 * Closes with the button, the overlay or Escape, and returns focus to the link.
 */
function initPrivacyModal() {
  const modal = document.getElementById("privacy-modal");
  if (!modal) return;
  let opener = null;

  const setOpen = (isOpen) => {
    modal.hidden = !isOpen;
    modal.classList.toggle("is-open", isOpen);
    document.body.classList.toggle("privacy-open", isOpen);
    if (isOpen) {
      // focus the button for keyboard users, but keep the text scrolled to the top
      modal.querySelector(".privacy-modal-close")?.focus({ preventScroll: true });
      const card = modal.querySelector(".privacy-modal-card");
      if (card) card.scrollTop = 0;
    } else {
      opener?.focus();
      opener = null;
    }
  };

  document.addEventListener("click", (event) => {
    const openButton = event.target.closest("[data-privacy-open]");
    if (openButton) {
      event.preventDefault();
      opener = openButton;
      setOpen(true);
      return;
    }
    if (event.target.closest("[data-privacy-close]") && modal.classList.contains("is-open")) {
      setOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("is-open")) {
      setOpen(false);
    }
  });
}

function initWorkCarousel() {
  const region = document.getElementById("work-carousel");
  if (!region) return;

  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let frameId = null;
  let lastTimestamp = null;
  let isHovered = false;
  let isKeyboardFocused = false;
  let isVisible = true;

  const canPlay = () =>
    !reducedMotionQuery.matches && !isHovered && !isKeyboardFocused && isVisible && !document.hidden;

  const tick = (timestamp) => {
    frameId = null;
    if (!canPlay()) {
      lastTimestamp = null;
      return;
    }
    if (lastTimestamp !== null) {
      workCarouselElapsed += Math.min(timestamp - lastTimestamp, 100);
      if (workCarouselElapsed >= WORK_CAROUSEL_INTERVAL_MS) {
        showWorkSlide(workCarouselIndex + 1);
      } else {
        setWorkSegmentProgress(workCarouselElapsed / WORK_CAROUSEL_INTERVAL_MS);
      }
    }
    lastTimestamp = timestamp;
    frameId = window.requestAnimationFrame(tick);
  };

  const play = () => {
    region.classList.toggle("is-static", reducedMotionQuery.matches);
    if (frameId !== null || !canPlay()) return;
    lastTimestamp = null;
    frameId = window.requestAnimationFrame(tick);
  };

  region.addEventListener("click", (event) => {
    const directionButton = event.target.closest(".work-carousel-btn");
    const segment = event.target.closest(".work-carousel-segment");
    if (directionButton) {
      showWorkSlide(workCarouselIndex + (directionButton.dataset.workDir === "prev" ? -1 : 1));
    } else if (segment) {
      showWorkSlide(Number(segment.dataset.index));
    }
  });

  region.addEventListener("mouseenter", () => {
    isHovered = true;
  });
  region.addEventListener("mouseleave", () => {
    isHovered = false;
    play();
  });
  region.addEventListener("focusin", (event) => {
    if (!event.target.matches(":focus-visible")) return;
    isKeyboardFocused = true;
  });
  region.addEventListener("focusout", (event) => {
    if (region.contains(event.relatedTarget)) return;
    isKeyboardFocused = false;
    play();
  });

  const shot = region.querySelector(".current-work-shot");
  let touchStartX = null;
  shot?.addEventListener("touchstart", (event) => {
    touchStartX = event.touches[0].clientX;
  }, { passive: true });
  shot?.addEventListener("touchend", (event) => {
    if (touchStartX === null) return;
    const deltaX = event.changedTouches[0].clientX - touchStartX;
    touchStartX = null;
    if (Math.abs(deltaX) < 40) return;
    showWorkSlide(workCarouselIndex + (deltaX < 0 ? 1 : -1));
  }, { passive: true });

  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      isVisible = entries.some((entry) => entry.isIntersecting);
      play();
    }).observe(region);
  }
  document.addEventListener("visibilitychange", play);
  reducedMotionQuery.addEventListener("change", play);

  play();
}

/**
 * Hero kicker typewriter: types each phrase, holds it, deletes it and moves on
 * ("Ready player one" -> "We live in a twilight world", a nod to Tenet).
 * Reads the phrases from the current language every cycle, so switching
 * language restarts it. With prefers-reduced-motion it just shows the first one.
 */
let heroTypewriterRestart = null;

function initHeroTypewriter() {
  const target = document.getElementById("hero-kicker-text");
  if (!target) return;

  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const TYPE_MS = 75;
  const DELETE_MS = 35;
  const HOLD_MS = 2200;
  const GAP_MS = 450;
  let timer = null;
  let phraseIndex = 0;
  let charIndex = 0;
  let deleting = false;

  const phrases = () => currentData.ui.hero.kickerPhrases ?? [];

  const tick = () => {
    const list = phrases();
    if (!list.length) return;
    const phrase = list[phraseIndex % list.length];

    if (!deleting) {
      charIndex += 1;
      target.textContent = phrase.slice(0, charIndex);
      if (charIndex >= phrase.length) {
        deleting = true;
        timer = window.setTimeout(tick, HOLD_MS);
        return;
      }
      timer = window.setTimeout(tick, TYPE_MS);
    } else {
      charIndex -= 1;
      target.textContent = phrase.slice(0, Math.max(charIndex, 0));
      if (charIndex <= 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % list.length;
        timer = window.setTimeout(tick, GAP_MS);
        return;
      }
      timer = window.setTimeout(tick, DELETE_MS);
    }
  };

  const start = () => {
    window.clearTimeout(timer);
    phraseIndex = 0;
    charIndex = 0;
    deleting = false;
    if (reducedMotionQuery.matches) {
      target.textContent = phrases()[0] ?? "";
      return;
    }
    target.textContent = "";
    timer = window.setTimeout(tick, GAP_MS);
  };

  heroTypewriterRestart = start;
  reducedMotionQuery.addEventListener("change", start);
  start();
}

/**
 * Sticky menu: fixed bar that is transparent over the hero; once you scroll
 * past it, it gets a dark glass background and "@eliasmmata" slides in next
 * to the ghost (like La Vinilo's header). Scrolling down hides it, scrolling
 * up brings it back. Never hides while the menu is open.
 */
function initStickyNav() {
  const nav = document.getElementById("inicio");
  const shell = nav?.closest(".hero-shell");
  if (!nav || !shell) return;

  const root = document.documentElement;
  let lastY = window.scrollY;
  let frame = null;

  const measure = () => {
    root.style.setProperty("--nav-h", `${nav.offsetHeight}px`);
    // left edge of the content column, so the fixed bar's content lines up
    const body = document.body.getBoundingClientRect();
    root.style.setProperty("--content-x", `${Math.max(body.left, 0)}px`);
  };

  const update = () => {
    frame = null;
    const y = window.scrollY;
    const menuOpen = document.body.classList.contains("menu-open");
    const floating = y > nav.offsetHeight;
    nav.classList.toggle("is-floating", floating);
    nav.classList.toggle("is-past-hero", y > shell.offsetHeight - nav.offsetHeight);
    if (!menuOpen && floating && y > lastY + 4) {
      nav.classList.add("is-hidden");
    } else if (y < lastY - 4 || !floating || menuOpen) {
      nav.classList.remove("is-hidden");
    }
    lastY = y;
  };

  const schedule = () => {
    if (frame === null) frame = window.requestAnimationFrame(update);
  };

  measure();
  update();
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", () => {
    measure();
    schedule();
  });
  window.addEventListener("load", measure);
}

/**
 * Mobile only: the hero intro is clamped to a few lines with a "read more"
 * toggle (the button is hidden on larger screens via CSS).
 */
function updateHeroMore() {
  const desc = document.getElementById("hero-description");
  const button = document.getElementById("hero-more");
  if (!desc || !button) return;
  const expanded = desc.classList.contains("is-expanded");
  button.textContent = expanded ? currentData.ui.hero.readLess : currentData.ui.hero.readMore;
  button.setAttribute("aria-expanded", String(expanded));
}

function initHeroMore() {
  const button = document.getElementById("hero-more");
  button?.addEventListener("click", () => {
    document.getElementById("hero-description")?.classList.toggle("is-expanded");
    updateHeroMore();
  });
}

/**
 * Mobile: the About levels become a swipeable carousel; keep "1 / 4" and the
 * arrow states in sync (the controls are hidden on larger screens).
 */
function initAboutCarousel() {
  const track = document.getElementById("about-cards-container");
  const counter = document.getElementById("about-counter");
  const controls = document.getElementById("about-controls");
  if (!track || !counter || !controls) return;

  let frame = null;
  const update = () => {
    frame = null;
    const levels = track.querySelectorAll(".about-level");
    if (levels.length < 2) return;
    const step = levels[1].offsetLeft - levels[0].offsetLeft || 1;
    const index = Math.min(Math.round(track.scrollLeft / step), levels.length - 1);
    if (counter.childElementCount !== levels.length * 2 - 1) {
      // mini level map as pagination: 01 • 02 • 03 • 04 (tap to jump)
      counter.innerHTML = [...levels]
        .map((_, i) => {
          const n = String(i + 1).padStart(2, "0");
          const tile = `<button type="button" class="about-pip" data-index="${i}" aria-label="${currentData.ui.aboutSection?.levelLabel ?? ""} ${n}">${n}</button>`;
          return i === 0 ? tile : `<span class="about-pip-dots" aria-hidden="true"></span>${tile}`;
        })
        .join("");
    }
    counter.querySelectorAll(".about-pip").forEach((pip, i) => {
      pip.classList.toggle("is-active", i === index);
      pip.classList.toggle("is-done", i < index);
      pip.setAttribute("aria-current", String(i === index));
    });
    controls.querySelector('[data-carousel-direction="prev"]').toggleAttribute("disabled", track.scrollLeft <= 8);
    controls.querySelector('[data-carousel-direction="next"]').toggleAttribute(
      "disabled",
      track.scrollLeft + track.clientWidth >= track.scrollWidth - 8,
    );
  };
  const schedule = () => {
    if (frame === null) frame = window.requestAnimationFrame(update);
  };
  counter.addEventListener("click", (event) => {
    const pip = event.target.closest(".about-pip");
    if (!pip) return;
    const level = track.querySelectorAll(".about-level")[Number(pip.dataset.index)];
    if (level) track.scrollTo({ left: level.offsetLeft - track.offsetLeft - parseFloat(getComputedStyle(track).paddingLeft), behavior: "smooth" });
  });
  track.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  schedule();
}

/**
 * Share buttons in the hero HUD: build each network's share URL from the
 * current page URL + localized text; the last button copies the link.
 */
const SHARE_URLS = {
  whatsapp: (url, text) => `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`,
  linkedin: (url) => `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
  facebook: (url) => `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
  telegram: (url, text) => `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`,
};
const SHARE_NAMES = { whatsapp: "WhatsApp", linkedin: "LinkedIn", facebook: "Facebook", telegram: "Telegram" };

function renderShareLinks(share) {
  if (!share) return;
  const url = window.location.href.split("#")[0];
  // visible: a David Bowie line; screen readers get the plain "Share" label
  setElementText("hero-share-label", share.tagline ?? share.label);
  setElementAttribute("hero-share", "aria-label", share.label);

  document.querySelectorAll("#hero-share [data-share]").forEach((el) => {
    const network = el.dataset.share;
    if (network === "copy") {
      el.setAttribute("aria-label", share.copy);
      el.setAttribute("title", share.copy);
      return;
    }
    const label = `${share.via} ${SHARE_NAMES[network]}`;
    el.setAttribute("href", SHARE_URLS[network](url, share.text));
    el.setAttribute("aria-label", label);
    el.setAttribute("title", label);
  });
}

function initShareCopy() {
  const button = document.querySelector('#hero-share [data-share="copy"]');
  if (!button) return;
  button.addEventListener("click", async () => {
    const url = window.location.href.split("#")[0];
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      window.prompt(currentData.ui.share.copy, url);
      return;
    }
    const { copied, copy } = currentData.ui.share;
    button.classList.add("is-copied");
    button.setAttribute("title", copied);
    button.setAttribute("aria-label", copied);
    window.setTimeout(() => {
      button.classList.remove("is-copied");
      button.setAttribute("title", copy);
      button.setAttribute("aria-label", copy);
    }, 1800);
  });
}

/**
 * Pac-man eats the stack logos as they drift into his mouth (works with the
 * auto-scroll and with manual swipes, since it just follows scrollLeft):
 * - each tile squeezes into the mouth (--bite 0..1 drives a CSS transform)
 * - when a tile reaches the mouth: gulp animation, "+10" popup, score up
 */
function initPacmanEater(containerId) {
  const track = document.getElementById(containerId);
  const wrap = track?.closest(".hero-stack-wrap");
  const pacman = wrap?.querySelector(".hero-pacman");
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const scoreEl = document.getElementById("hero-score");
  if (!track || !wrap || !pacman) return;

  let score = 0;
  let frame = null;
  const lastX = new WeakMap();

  const popScore = () => {
    score += 10;
    if (scoreEl) scoreEl.textContent = String(score).padStart(6, "0");
    if (reducedMotionQuery.matches) return;

    pacman.classList.remove("is-gulping");
    void pacman.offsetWidth; // restart the animation
    pacman.classList.add("is-gulping");

    const pop = document.createElement("span");
    pop.className = "hero-pacman-pop";
    pop.textContent = "+10";
    wrap.appendChild(pop);
    // remove on animation end, with a timer fallback (if the animation never
    // runs the popups would otherwise pile up)
    pop.addEventListener("animationend", () => pop.remove(), { once: true });
    window.setTimeout(() => pop.remove(), 1200);
  };

  const update = () => {
    frame = null;
    const pacSize = pacman.offsetWidth;
    const mouthTip = pacSize * 0.95;
    const mouthCentre = pacSize * 0.5;

    track.querySelectorAll(".tech-item").forEach((tile) => {
      const x = tile.offsetLeft - track.scrollLeft; // tile's left edge inside the wrap
      const width = tile.offsetWidth || 1;
      const bite = Math.min(Math.max((mouthTip - x) / (width + mouthTip - mouthCentre), 0), 1);
      tile.style.setProperty("--bite", bite.toFixed(3));

      const prev = lastX.get(tile);
      if (prev !== undefined && prev >= mouthTip && x < mouthTip) popScore();
      lastX.set(tile, x);
    });
  };

  const schedule = () => {
    if (frame === null) frame = window.requestAnimationFrame(update);
  };

  track.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  schedule();
}

/**
 * Render current stack items.
 * Items are rendered twice: the second (aria-hidden) set is only shown on mobile,
 * where the grid becomes a single auto-scrolling row that loops seamlessly.
 */
function renderCurrentStack(stackData, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const renderItems = (isClone) =>
    stackData
      .map(
        (item) => `
        <div class="tech-item tech-item--${item.tile ?? "light"}${item.bg ? " has-bg" : ""}${isClone ? " tech-item--clone" : ""}"${isClone ? ' aria-hidden="true"' : ""} style="--logo-scale: ${item.scale ?? 1};${item.bg ? ` --tile-bg: ${item.bg};` : ""}">
            <img class="${item.imgClass}" src="${item.src}" alt="${isClone ? "" : item.alt}">
        </div>
    `,
      )
      .join("");

  container.innerHTML = renderItems(false) + renderItems(true);
}

/**
 * Make the tech logos row drift on its own while staying
 * swipeable. Pauses while the user touches it, when off-screen and when
 * the user prefers reduced motion.
 */
function initTechMarquee(containerId) {
  const track = document.getElementById(containerId);
  if (!track) return;

  // runs on every viewport now (the hero HUD is a single auto-scrolling row everywhere)
  const mobileQuery = window.matchMedia("all");
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const SPEED_PX_PER_SECOND = 28;
  const RESUME_DELAY_MS = 2500;

  let position = 0;
  let lastTimestamp = null;
  let frameId = null;
  let isInteracting = false;
  let resumeTimer = null;
  let isVisible = true;

  // Width of one full set of logos (distance from the first original item to the first clone)
  const getLoopWidth = () => {
    const firstItem = track.querySelector(".tech-item:not(.tech-item--clone)");
    const firstClone = track.querySelector(".tech-item--clone");
    if (!firstItem || !firstClone) return 0;
    return firstClone.offsetLeft - firstItem.offsetLeft;
  };

  const wrapPosition = () => {
    const loopWidth = getLoopWidth();
    if (loopWidth <= 0) return;
    if (track.scrollLeft >= loopWidth) {
      track.scrollLeft -= loopWidth;
    }
  };

  const shouldRun = () =>
    mobileQuery.matches && !reducedMotionQuery.matches && isVisible && !isInteracting && !document.hidden;

  const step = (timestamp) => {
    frameId = null;
    if (!shouldRun()) {
      lastTimestamp = null;
      return;
    }

    if (lastTimestamp !== null) {
      const elapsed = Math.min(timestamp - lastTimestamp, 64);
      position += (SPEED_PX_PER_SECOND * elapsed) / 1000;
      const loopWidth = getLoopWidth();
      if (loopWidth > 0 && position >= loopWidth) {
        position -= loopWidth;
      }
      track.scrollLeft = position;
    }
    lastTimestamp = timestamp;
    frameId = window.requestAnimationFrame(step);
  };

  const start = () => {
    if (frameId !== null || !shouldRun()) return;
    position = track.scrollLeft;
    lastTimestamp = null;
    frameId = window.requestAnimationFrame(step);
  };

  const pause = () => {
    isInteracting = true;
    window.clearTimeout(resumeTimer);
  };

  const scheduleResume = () => {
    window.clearTimeout(resumeTimer);
    resumeTimer = window.setTimeout(() => {
      isInteracting = false;
      start();
    }, RESUME_DELAY_MS);
  };

  track.addEventListener("pointerdown", pause, { passive: true });
  track.addEventListener("touchstart", pause, { passive: true });
  track.addEventListener("wheel", () => {
    pause();
    scheduleResume();
  }, { passive: true });
  track.addEventListener("pointerup", scheduleResume, { passive: true });
  track.addEventListener("pointercancel", scheduleResume, { passive: true });
  track.addEventListener("touchend", scheduleResume, { passive: true });
  track.addEventListener("scroll", () => {
    if (isInteracting) wrapPosition();
  }, { passive: true });

  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      isVisible = entries.some((entry) => entry.isIntersecting);
      start();
    }).observe(track);
  }

  document.addEventListener("visibilitychange", start);
  mobileQuery.addEventListener("change", () => {
    track.scrollLeft = 0;
    start();
  });
  reducedMotionQuery.addEventListener("change", start);

  start();
}

/**
 * Project cards on a horizontal reel (freelance + WordPress): clean screenshot;
 * on hover a CRT-style overlay shows the ghost (poking out on top), title,
 * stack/description and the arcade "see more" button. The whole card links out.
 * The screenshot keeps the project id so the existing #id background rules apply.
 */
function renderReelCards(projects, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = projects
    .map((project, index) => {
      const stage = String(index + 1).padStart(2, "0");
      const stack = project.description
        .split(/,\s*/)
        .map((tech) => tech.trim())
        .filter(Boolean)
        .join(" · ");

      return `
        <a class="reel-card" href="${project.url}" target="_blank" rel="noopener" aria-label="${project.title}: ${project.buttonText}">
            <span class="reel-card-shot" id="${project.id}"></span>
            <span class="reel-card-overlay" aria-hidden="true">
                <img class="reel-card-ghost" src="../images/personal/space.jpg" alt="">
                <span class="reel-card-hud">
                    <span class="reel-card-hud-stage">Stage ${stage}</span>
                    <span class="reel-card-hud-start">Press start</span>
                </span>
                <span class="reel-card-title">${project.title}</span>
                <span class="reel-card-stack">${stack}</span>
                <span class="button-section-three reel-card-button">
                    <span>${project.buttonText}</span>
                    ${joystickIconMarkup}
                </span>
            </span>
        </a>
    `;
    })
    .join("");
}

/**
 * Keeps the reel counter ("1-3 / 6") and the arrow states in sync with the scroll
 */
function updateReel(reelId) {
  const reel = document.getElementById(reelId);
  const track = reel?.querySelector(".reel-track");
  const counter = reel?.querySelector(".reel-counter");
  if (!reel || !track) return;

  const cards = track.querySelectorAll(".reel-card");
  if (!cards.length) return;

  const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
  const step = cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : cards[0].getBoundingClientRect().width + gap;
  const perView = Math.max(1, Math.round((track.clientWidth + gap) / step));
  const first = Math.min(Math.round(track.scrollLeft / step) + 1, cards.length);
  const last = Math.min(first + perView - 1, cards.length);

  if (counter) {
    counter.textContent = first === last ? `${first} / ${cards.length}` : `${first}-${last} / ${cards.length}`;
  }

  // progress rail: pac-man sits on the dot that matches the scroll position
  const rail = reel.querySelector(".reel-rail");
  if (rail) {
    const dot = parseFloat(getComputedStyle(rail).getPropertyValue("--dot")) || 22;
    const dots = Math.max(2, Math.floor(rail.clientWidth / dot));
    const maxScroll = track.scrollWidth - track.clientWidth;
    const progress = maxScroll > 0 ? Math.min(Math.max(track.scrollLeft / maxScroll, 0), 1) : 0;
    const index = Math.round(progress * (dots - 1));
    const previous = Number(rail.dataset.index || 0);
    if (index !== previous) reel.dataset.railDir = index < previous ? "back" : "forward";
    rail.dataset.index = String(index);
    rail.style.setProperty("--n", String(dots));
    rail.style.setProperty("--i", String(index));
    reel.classList.toggle("has-chase", index >= 3);
    reel.classList.toggle("is-rail-end", index === dots - 1);
  }

  // small tolerance: scroll-snap can rest a few px off (the cartridge's pixel border margin)
  const atStart = track.scrollLeft <= 8;
  const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 8;
  reel.querySelector('[data-carousel-direction="prev"]')?.toggleAttribute("disabled", atStart);
  reel.querySelector('[data-carousel-direction="next"]')?.toggleAttribute("disabled", atEnd);
}

function initReel(reelId) {
  const track = document.getElementById(reelId)?.querySelector(".reel-track");
  if (!track) return;

  let frame = null;
  const schedule = () => {
    if (frame !== null) return;
    frame = window.requestAnimationFrame(() => {
      frame = null;
      updateReel(reelId);
    });
  };

  track.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  window.addEventListener("load", schedule);
  schedule();
}

/**
 * Render stack cards
 */
function renderStack(stackItems, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  // "Power-up" cards: icon tile + code, title, pitch, skill chips and a button
  // that jumps to the section that proves it. `featured` gets the plum card.
  container.innerHTML = stackItems
    .map((service, index) => {
      const code = `PWR-${String(index + 1).padStart(2, "0")}`;
      const skills = Array.isArray(service.skills)
        ? `<ul class="power-card-skills">${service.skills.map((skill) => `<li>${skill}</li>`).join("")}</ul>`
        : "";

      return `
        <article class="card power-card${service.featured ? " is-featured" : ""}" style="--power: ${service.color ?? "var(--color-accent-cyan)"}">
            <div class="power-card-head">
                <span class="power-card-icon"><i class="fa-solid ${service.icon}" aria-hidden="true"></i></span>
                <span class="power-card-code">${code}</span>
            </div>
            <h4>${service.title}</h4>
            <p>${service.description}</p>
            ${skills}
            <div class="button-container">
                <button type="button" class="card-button" onclick="window.location.href='${service.buttonUrl}'">
                    <span>${service.buttonText}</span>
                    ${joystickIconMarkup}
                </button>
            </div>
        </article>
    `;
    })
    .join("");
}

/**
 * Render the About "player card" (label, name, stats)
 */
function renderAboutPlayer(about) {
  if (!about) return;

  setElementText("about-player-kicker", about.playerLabel);
  setElementText("about-player-name", about.playerName);
  setElementText("about-portrait-hint", about.portraitHint);

  const stats = document.getElementById("about-stats");
  if (stats && Array.isArray(about.stats)) {
    stats.innerHTML = about.stats
      .map(
        (stat) => `
        <div class="about-stat">
            <dt>${stat.label}</dt>
            <dd>${stat.value}</dd>
        </div>
    `,
      )
      .join("");
  }
}

/**
 * Render about me cards as numbered "levels" on a timeline
 */
function renderAboutCards(cards, containerId, levelLabel = "") {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = cards
    .map((card, index) => {
      const number = String(index + 1).padStart(2, "0");
      const descriptionHtml = Array.isArray(card.description)
        ? card.description.map((paragraph) => `<p>${paragraph}</p>`).join("")
        : `<p>${card.description}</p>`;

      return `
        <li class="about-level">
            <span class="about-level-number" aria-hidden="true">${number}</span>
            <div class="about-level-body">
                <p class="about-level-kicker"><span>${levelLabel} ${number}</span><span class="about-path" aria-hidden="true"></span></p>
                <h4 class="about-level-title">${card.title}</h4>
                <div class="about-card-copy">
                  ${descriptionHtml}
                </div>
                <button
                    type="button"
                    class="button-section-four"
                    onclick="${card.buttonUrl.startsWith("#") ? `location.href='${card.buttonUrl}'` : `window.open('${card.buttonUrl}', '_blank', 'noopener')`}"
                >
                    <span>${card.buttonText}</span>
                    ${joystickIconMarkup}
                </button>
            </div>
        </li>
    `;
    })
    .join("");
}

function persistLanguage(language) {
  try {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
  } catch (error) {
    console.warn("Unable to persist language preference.", error);
  }
}

function getInitialLanguage() {
  try {
    const storedLanguage = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (storedLanguage && localizedContent[storedLanguage]) {
      return storedLanguage;
    }
  } catch (error) {
    console.warn("Unable to read language preference.", error);
  }

  return navigator.language?.toLowerCase().startsWith("es") ? "es" : DEFAULT_LANGUAGE;
}

function renderLocalizedContent(language, isMenuOpen = false) {
  const safeLanguage = localizedContent[language] ? language : DEFAULT_LANGUAGE;
  currentData = localizedContent[safeLanguage];

  applyStaticContent(currentData, isMenuOpen);

  renderReelCards(currentData.fullStackProjects, "fullstack-projects-container");
  updateReel("freelance-reel");
  renderReelCards(currentData.wordpressProjects, "wordpress-projects-container");
  updateReel("wordpress-reel");
  renderStack(currentData.stack, "stack-container");
  renderAboutPlayer(currentData.ui.aboutSection);
  renderAboutCards(currentData.aboutMeCards, "about-cards-container", currentData.ui.aboutSection?.levelLabel);
  renderCurrentStack(currentData.currentStack, "current-stack-container");

  formInputNotEmpty();
  persistLanguage(safeLanguage);
}

// ============================================
// FORM VALIDATION
// ============================================
function formInputNotEmpty() {
  const emailReg = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
  const mailInput = document.getElementById("email");
  const nameInput = document.getElementById("name");
  const messageInput = document.getElementById("message");
  const privacyInput = document.getElementById("privacy");
  const submitButton = document.getElementById("submit-button-form");
  const tooltip = document.getElementById("tooltiptext");

  if (
    !nameInput ||
    !mailInput ||
    !messageInput ||
    !privacyInput ||
    !submitButton ||
    !tooltip
  ) {
    return;
  }

  if (
    nameInput.value === "" ||
    mailInput.value === "" ||
    !mailInput.value.match(emailReg) ||
    messageInput.value === "" ||
    !privacyInput.checked
  ) {
    submitButton.disabled = true;
    tooltip.style.display = "";
  } else {
    submitButton.disabled = false;
    tooltip.style.display = "none";
  }
}

window.formInputNotEmpty = formInputNotEmpty;

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener("DOMContentLoaded", async function () {
  const burgerButton = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("main-menu");
  const googlePlusLink = document.getElementById("nav-googleplus-link");
  const googlePlusModal = document.getElementById("googleplus-joke-modal");
  const sectionTwoCvButton = document.getElementById("section-two-cv-button");

  let isMenuOpen = false;
  const setGooglePlusModalState = (isOpen) => {
    if (!googlePlusModal) return;
    googlePlusModal.hidden = !isOpen;
    googlePlusModal.setAttribute("aria-hidden", String(!isOpen));
    googlePlusModal.classList.toggle("is-open", isOpen);
    document.body.classList.toggle("googleplus-open", isOpen);
  };

  if (burgerButton && mobileMenu) {
    menuStateUpdater = (isOpen) => {
      isMenuOpen = isOpen;
      mobileMenu.classList.toggle("is-open", isOpen);
      burgerButton.setAttribute("aria-expanded", String(isOpen));
      burgerButton.setAttribute(
        "aria-label",
        isOpen ? currentData.ui.menu.toggleClose : currentData.ui.menu.toggleOpen,
      );
      document.body.classList.toggle("menu-open", isOpen);
    };

    burgerButton.addEventListener("click", function () {
      menuStateUpdater(!mobileMenu.classList.contains("is-open"));
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", function () {
        menuStateUpdater(false);
      });
    });

    document.addEventListener("pointerdown", function (event) {
      if (!mobileMenu.classList.contains("is-open")) return;

      const target = event.target;
      if (mobileMenu.contains(target) || burgerButton.contains(target)) return;

      menuStateUpdater(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        if (googlePlusModal?.classList.contains("is-open")) {
          setGooglePlusModalState(false);
          return;
        }
        menuStateUpdater(false);
      }
    });
  }

  if (googlePlusLink && googlePlusModal) {
    googlePlusLink.addEventListener("click", function (event) {
      event.preventDefault();
      if (menuStateUpdater) {
        menuStateUpdater(false);
      }
      setGooglePlusModalState(true);
    });

    googlePlusModal.querySelectorAll("[data-googleplus-close]").forEach((control) => {
      control.addEventListener("click", function () {
        setGooglePlusModalState(false);
      });
    });
  }

  if (sectionTwoCvButton) {
    sectionTwoCvButton.addEventListener("click", function () {
      const cvHref =
        sectionTwoCvButton.dataset.cvHref ?? getCvFilePath(currentData.ui.locale);
      window.open(cvHref, "_blank", "noopener");
    });
  }

  document.querySelectorAll(".projects-nav-btn").forEach((button) => {
    button.addEventListener("click", function () {
      const targetId = button.dataset.carouselTarget;
      const direction = button.dataset.carouselDirection;
      const track = targetId ? document.getElementById(targetId) : null;
      if (!track) return;

      const cards = track.querySelectorAll(".project-card, .reel-card, .card, .about-level");
      const gapValue = getComputedStyle(track).columnGap || getComputedStyle(track).gap || "0";
      const gap = parseFloat(gapValue) || 0;
      // distance between two consecutive cards (includes gap and any margins)
      const step =
        cards.length > 1
          ? cards[1].offsetLeft - cards[0].offsetLeft
          : cards[0]
            ? cards[0].getBoundingClientRect().width + gap
            : track.clientWidth * 0.85;
      const offset = direction === "next" ? step : -step;
      track.scrollBy({ left: offset, behavior: "smooth" });
    });
  });

  document.querySelectorAll(".lang-button").forEach((button) => {
    button.addEventListener("click", function () {
      const targetLanguage = button.dataset.language;
      renderLocalizedContent(targetLanguage, false);
      if (menuStateUpdater) {
        menuStateUpdater(false);
      }
    });
  });


  // Set current year
  const yearElement = document.getElementById("year");
  if (yearElement) {
    yearElement.innerHTML = new Date().getFullYear();
  }

  await loadJoystickIcon();
  injectStaticJoystickIcons();

  const initialLanguage = getInitialLanguage();
  renderLocalizedContent(initialLanguage, isMenuOpen);
  initTechMarquee("current-stack-container");
  initPacmanEater("current-stack-container");
  initShareCopy();
  initHeroTypewriter();
  initStickyNav();
  initHeroMore();
  initAboutCarousel();
  initWorkCarousel();
  initPrivacyModal();
  initContactForm();
  initReel("freelance-reel");
  initReel("wordpress-reel");

  // Everything is rendered: lift the boot screen (see <head> in index.html).
  // Waits for the web fonts too, so the text doesn't reflow when they swap in,
  // but never longer than a moment.
  await Promise.race([
    document.fonts?.ready ?? Promise.resolve(),
    new Promise((resolve) => setTimeout(resolve, 1200)),
  ]);
  document.documentElement.classList.remove("is-booting");
});
