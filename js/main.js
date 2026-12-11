(() => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const supportsIntersectionObserver = "IntersectionObserver" in window;

  const queryAll = (selector, root = document) => [...root.querySelectorAll(selector)];

  const easeOutCubic = (progress) => 1 - Math.pow(1 - progress, 3);

  const parsePhrases = (rawJson) => {
    try {
      const parsed = JSON.parse(rawJson);
      return Array.isArray(parsed) ? parsed.filter((phrase) => typeof phrase === "string" && phrase) : [];
    } catch {
      return [];
    }
  };

  const initCurrentYear = () => {
    const target = document.querySelector("[data-current-year]");
    if (target) target.textContent = String(new Date().getFullYear());
  };

  const initTypingEffect = () => {
    const target = document.querySelector("[data-typing]");
    if (!target || prefersReducedMotion) return;

    if (parsePhrases(target.dataset.phrases).length === 0) return;

    const delays = { typing: 80, erasing: 40, holding: 1500 };
    let phraseIndex = 0;
    let visibleLength = 0;
    let isErasing = false;

    const step = () => {
      if (document.hidden) {
        setTimeout(step, delays.holding);
        return;
      }

      const phrases = parsePhrases(target.dataset.phrases);
      if (phrases.length === 0) return;

      const phrase = phrases[phraseIndex % phrases.length];
      visibleLength = Math.min(visibleLength, phrase.length);
      target.textContent = phrase.slice(0, visibleLength);

      if (!isErasing && visibleLength === phrase.length) {
        isErasing = true;
        setTimeout(step, delays.holding);
        return;
      }
      if (isErasing && visibleLength === 0) {
        isErasing = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
      }

      visibleLength += isErasing ? -1 : 1;
      setTimeout(step, isErasing ? delays.erasing : delays.typing);
    };

    step();
  };

  const initMobileMenu = () => {
    const toggle = document.querySelector(".menu-toggle");
    const menu = document.getElementById("menu");
    if (!toggle || !menu) return;

    const isOpen = () => toggle.getAttribute("aria-expanded") === "true";
    const setOpen = (open) => {
      menu.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
    };

    toggle.addEventListener("click", () => setOpen(!isOpen()));
    menu.addEventListener("click", (event) => {
      if (event.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape" || !isOpen()) return;
      setOpen(false);
      toggle.focus();
    });
  };

  const initScrollEffects = () => {
    const header = document.querySelector(".site-header");
    const progressBar = document.querySelector(".scroll-progress");
    const backToTop = document.querySelector(".to-top");
    const thresholds = { headerBackground: 30, backToTop: 600 };
    let frameScheduled = false;

    const update = () => {
      frameScheduled = false;
      const offset = window.scrollY;
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollableHeight > 0 ? offset / scrollableHeight : 0;

      if (header) header.classList.toggle("is-scrolled", offset > thresholds.headerBackground);
      if (progressBar) progressBar.style.transform = `scaleX(${ratio})`;
      if (backToTop) backToTop.classList.toggle("is-visible", offset > thresholds.backToTop);
    };

    window.addEventListener(
      "scroll",
      () => {
        if (frameScheduled) return;
        frameScheduled = true;
        requestAnimationFrame(update);
      },
      { passive: true }
    );

    if (backToTop) {
      backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
      });
    }

    update();
  };

  const initActiveNavigation = () => {
    const links = queryAll(".site-nav__link");
    const sections = queryAll("main section[id]");
    if (!supportsIntersectionObserver || links.length === 0 || sections.length === 0) return;

    const markCurrent = (sectionId) => {
      links.forEach((link) => {
        const isCurrent = link.getAttribute("href") === `#${sectionId}`;
        if (isCurrent) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) markCurrent(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
  };

  const animateCount = (element) => {
    const target = Number(element.dataset.countTo);
    if (!Number.isFinite(target)) return;

    const duration = 1400;
    const startTime = performance.now();

    const frame = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      element.textContent = String(Math.round(target * easeOutCubic(progress)));
      if (progress < 1) requestAnimationFrame(frame);
    };

    requestAnimationFrame(frame);
  };

  const initReveal = () => {
    const elements = queryAll(".reveal");
    const showImmediately = !supportsIntersectionObserver || prefersReducedMotion;

    if (showImmediately) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    queryAll("[data-count-to]").forEach((counter) => {
      counter.textContent = "0";
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          queryAll("[data-count-to]", entry.target).forEach(animateCount);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.15 }
    );

    elements.forEach((element) => observer.observe(element));
  };

  const initExternalLinkHints = () => {
    queryAll('a[target="_blank"]').forEach((link) => {
      const hint = document.createElement("span");
      hint.className = "visually-hidden";
      hint.dataset.i18n = "ui.newTab";
      hint.textContent = " (abre em nova aba)";
      link.append(hint);
    });
  };

  initCurrentYear();
  initTypingEffect();
  initMobileMenu();
  initScrollEffects();
  initActiveNavigation();
  initReveal();
  initExternalLinkHints();
})();
