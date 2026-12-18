/* Instant Talent: navegación, movimiento accesible e interacciones. */
(() => {
  "use strict";

  const menuButton = document.querySelector("[data-menu-toggle]");
  const mobileNavigation = document.querySelector("#mobile-navigation");
  const mobileLinks = mobileNavigation
    ? Array.from(mobileNavigation.querySelectorAll("a[href^='#']"))
    : [];
  const header = document.querySelector("[data-header]");
  const progressBar = document.querySelector(".scroll-progress__bar");
  const backToTop = document.querySelector("[data-back-to-top]");
  const hero = document.querySelector(".hero");
  const heroArt = document.querySelector(".hero-art");
  const policyFrame = document.querySelector(".policy-visual__frame");
  const contactForm = document.querySelector("[data-contact-form]");
  const formStatus = document.querySelector("[data-form-status]");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const desktopViewport = window.matchMedia("(min-width: 768px)");
  const desktopParallax = window.matchMedia(
    "(min-width: 1024px) and (hover: hover) and (pointer: fine)"
  );
  let previousBodyOverflow = "";
  let scrollFrame = 0;

  function setMenuOpen(isOpen, returnFocus = false) {
    if (!menuButton || !mobileNavigation) return;

    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute(
      "aria-label",
      isOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"
    );
    mobileNavigation.hidden = !isOpen;

    if (isOpen) {
      previousBodyOverflow = document.body.style.overflow;
      document.body.classList.add("menu-open");
      window.requestAnimationFrame(() => mobileLinks[0]?.focus());
      return;
    }

    document.body.classList.remove("menu-open");
    document.body.style.overflow = previousBodyOverflow;
    if (returnFocus) menuButton.focus();
  }

  menuButton?.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    setMenuOpen(!isOpen);
  });

  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("click", (event) => {
    if (
      menuButton?.getAttribute("aria-expanded") === "true" &&
      !mobileNavigation?.contains(event.target) &&
      !menuButton.contains(event.target)
    ) {
      setMenuOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (menuButton?.getAttribute("aria-expanded") !== "true") return;

    if (event.key === "Escape") {
      setMenuOpen(false, true);
      return;
    }

    if (event.key !== "Tab" || mobileLinks.length === 0) return;
    const firstLink = mobileLinks[0];
    const lastLink = mobileLinks[mobileLinks.length - 1];

    if (event.shiftKey && document.activeElement === firstLink) {
      event.preventDefault();
      lastLink.focus();
    } else if (!event.shiftKey && document.activeElement === lastLink) {
      event.preventDefault();
      firstLink.focus();
    }
  });

  desktopViewport.addEventListener("change", (event) => {
    if (event.matches) setMenuOpen(false);
  });

  function updateScrollUI() {
    scrollFrame = 0;
    const scrollableHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const progress =
      scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;

    if (progressBar) {
      progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
    }

    header?.classList.toggle("is-compact", window.scrollY > 24);
    backToTop?.classList.toggle("is-visible", window.scrollY > 560);

    if (!reducedMotion.matches && desktopParallax.matches) {
      if (hero && heroArt) {
        const bounds = hero.getBoundingClientRect();
        if (bounds.bottom > 0 && bounds.top < window.innerHeight) {
          const offset = Math.max(-28, Math.min(28, -bounds.top * 0.045));
          heroArt.style.transform = `translate3d(0, ${offset}px, 0)`;
        }
      }
      if (policyFrame) {
        const bounds = policyFrame.getBoundingClientRect();
        if (bounds.bottom > 0 && bounds.top < window.innerHeight) {
          const centerOffset =
            window.innerHeight / 2 - (bounds.top + bounds.height / 2);
          const offset = Math.max(-12, Math.min(12, centerOffset * 0.025));
          policyFrame.style.setProperty("--policy-parallax-y", `${offset}px`);
        }
      }
    } else {
      heroArt?.style.removeProperty("transform");
      policyFrame?.style.removeProperty("--policy-parallax-y");
    }
  }

  function requestScrollUpdate() {
    if (!scrollFrame) scrollFrame = window.requestAnimationFrame(updateScrollUI);
  }

  window.addEventListener("scroll", requestScrollUpdate, { passive: true });
  window.addEventListener("resize", requestScrollUpdate, { passive: true });
  requestScrollUpdate();

  const revealItems = document.querySelectorAll("[data-reveal]");
  if (reducedMotion.matches || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -36px 0px" }
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  }

  const sections = Array.from(
    document.querySelectorAll("main section[id]")
  );
  const navigationLinks = document.querySelectorAll(
    ".site-nav__link, .mobile-nav__link"
  );

  if ("IntersectionObserver" in window && sections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries.filter((entry) => entry.isIntersecting);
        if (visibleSections.length === 0) return;

        visibleSections.sort(
          (first, second) =>
            second.intersectionRatio - first.intersectionRatio
        );
        const activeId = visibleSections[0].target.id;

        navigationLinks.forEach((link) => {
          const isActive = link.getAttribute("href") === `#${activeId}`;
          if (isActive) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
          link.classList.toggle("is-active", isActive);
        });
      },
      { rootMargin: "-34% 0px -54% 0px", threshold: [0, 0.2, 0.5, 0.8] }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }

  const counters = document.querySelectorAll("[data-count]");
  if ("IntersectionObserver" in window && !reducedMotion.matches) {
    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const counter = entry.target;
          const target = Number(counter.dataset.count);
          const numberText = counter.firstChild;
          if (!Number.isFinite(target) || !numberText) {
            observer.unobserve(counter);
            return;
          }

          const startTime = performance.now();
          const duration = 1100;

          function animateCounter(now) {
            const progress = Math.min(1, (now - startTime) / duration);
            const eased = 1 - (1 - progress) ** 3;
            numberText.nodeValue = String(Math.round(target * eased));
            if (progress < 1) window.requestAnimationFrame(animateCounter);
          }

          window.requestAnimationFrame(animateCounter);
          observer.unobserve(counter);
        });
      },
      { threshold: 0.55 }
    );

    counters.forEach((counter) => counterObserver.observe(counter));
  }

  document.querySelectorAll("[data-cta]").forEach((cta) => {
    cta.addEventListener("click", () => {
      console.log("[Instant Talent · CTA]", {
        accion: cta.dataset.cta,
        fecha: new Date().toISOString()
      });
    });
  });

  contactForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    if (formStatus) {
      formStatus.textContent =
        "Solicitud validada. Esta demostración no envía ni almacena tus datos.";
    }

    console.log("[Instant Talent · Contacto]", {
      evento: "solicitud_simulada",
      servicio: contactForm.elements.servicio.value,
      fecha: new Date().toISOString()
    });
  });

  document.querySelectorAll("[data-current-year]").forEach((year) => {
    year.textContent = String(new Date().getFullYear());
  });

  reducedMotion.addEventListener?.("change", (event) => {
    if (!event.matches || !("IntersectionObserver" in window)) return;
    revealItems.forEach((item) => item.classList.add("is-visible"));
    heroArt?.style.removeProperty("transform");
    policyFrame?.style.removeProperty("--policy-parallax-y");
  });
})();
