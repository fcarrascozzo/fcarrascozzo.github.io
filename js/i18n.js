(() => {
  const storageKey = "site-lang";
  const portuguese = "pt-BR";
  const english = "en";
  const root = document.documentElement;

  const dictionary = {
    "skip.link": `Skip to content`,
    "nav.label": `Main`,
    "nav.about": `About`,
    "nav.skills": `Skills`,
    "nav.projects": `Projects`,
    "nav.ai": `AI`,
    "nav.notes": `Notes`,
    "nav.experience": `Experience`,
    "nav.contact": `Contact`,
    "lang.switch": `Language`,
    "ui.top": `Back to top`,
    "ui.newTab": ` (opens in a new tab)`,
    "hero.eyebrow": `Hi, I'm`,
    "hero.iam": `I'm a`,
    "hero.role": `Flutter and Java developer`,
    "hero.lead": `I work at Glass Group, in Apucarana (PR), Brazil. I build Flutter (Dart) apps and Java systems.`,
    "hero.projects": `View projects`,
    "hero.notes": `Read the notes`,
    "hero.scroll": `Go to the About me section`,
    "about.title": `About me`,
    "about.p1": `I've been at Glass Group since 2023. Day to day I fix things in PowerGO and build the new features customers ask for, once they're approved, among other things. Before that I did tech support at MMexpress.`,
    "about.p2": `I've been leading <strong>PowerGO</strong> for two and a half years, and the Cresol app too. On ReciGO I helped with a few features.`,
    "about.p3": `I have a Software Engineering degree from UniCesumar. Outside work I made <strong>Tideline</strong>, because of a need I saw at work: syncing data offline. I wrote a bit about it in the <a class="link-inline" href="#notas">notes</a>.`,
    "about.photo": `Photo of Fernando Dias Carrascozzo`,
    "stat.years": `Years in the field, since 2020`,
    "stat.systems": `Systems in production`,
    "stat.platforms": `Platforms: Android and iOS`,
    "stat.package": `Package published on pub.dev`,
    "skills.title": `Skills`,
    "skills.data": `Data and sync`,
    "skills.practice": `Practice`,
    "skill.mvc": `MVC architecture`,
    "skill.oop": `OOP`,
    "skill.idempotency": `Idempotency`,
    "skill.tests": `Automated tests`,
    "skill.support": `Technical support`,
    "projects.title": `Projects`,
    "projects.glass": `Company where I've worked as a developer since 2023.`,
    "projects.web": `Web systems`,
    "projects.personal": `Published personal project.`,
    "alt.powergoIcon": `PowerGO app icon`,
    "alt.cresolIcon": `Cresol Empreendedorismo app icon`,
    "alt.recigoIcon": `ReciGO app icon`,
    "alt.powergoLogo": `PowerGO logo`,
    "alt.recigoLogo": `ReciGO logo`,
    "alt.tidelineBanner": `Tideline banner`,
    "card.powergo": `Sales force app for distributors that works offline. I didn't start it, but I've been leading it for two and a half years and almost all of it has been through my hands.`,
    "card.cresol": `Cresol app to organize visits to members. I lead this one too: I didn't start it, but a lot of the code is mine by now.`,
    "card.recigo": `Expense app: the team takes a picture of the receipt and finance approves the reimbursement. I helped with a few features.`,
    "card.powergoWeb": `Web side of PowerGO: commercial operations management for distributors, with sales and goals dashboards, team and route tracking and ERP integration.`,
    "card.recigoWeb": `ReciGO web panel: managers review and approve expenses in batches and finance follows reports and dashboards by employee, category and period.`,
    "card.tideline": `Dart library for offline sync. It came out of a need I saw at work.`,
    "link.open": `Open ↗`,
    "link.code": `Code ↗`,
    "ai.title": `How I use AI`,
    "ai.general": `At work I use AI to research, to dig into architectures I don't know, to get boilerplate out of the way and to implement faster.`,
    "ai.tideline": `Tideline was different: I wanted to learn, so I wrote the <code>lib/</code> code by hand. AI explained the concepts to me, wrote the tests and the documentation, and reviewed the code looking for bugs.`,
    "notes.title": `Engineering notes`,
    "notes.lead": `Short posts (TIL) about real technical decisions I made while building Tideline.`,
    "note1.date": `Nov 29, 2026`,
    "note1.title": `Why Tideline's timestamp sorts as text`,
    "note1.excerpt": `Hybrid logical clock format, drift limit and what happens in edge cases.`,
    "note2.date": `Dec 3, 2026`,
    "note2.title": `I split the outbox from the records after using it for real`,
    "note2.excerpt": `A test in a real app showed that the all-owning LocalStore didn't fit a typed database.`,
    "note3.date": `Dec 6, 2026`,
    "note3.title": `Last-writer-wins and tombstones: who wins and how to delete`,
    "note3.excerpt": `Why a delete has to become data, and why a write with an equal HLC doesn't win.`,
    "tag.architecture": `Architecture`,
    "tag.conflicts": `Conflicts`,
    "exp.title": `Experience and education`,
    "exp.current": `Current`,
    "exp.glassRole": `Developer`,
    "exp.glassDate": `May 2023 – present`,
    "exp.glassText": `Fixes and new features in PowerGO, as customers request them and they get approved. I lead PowerGO and the Cresol app, and helped with a few ReciGO features.`,
    "exp.mmDuration": `2 years 7 months`,
    "exp.supportRole": `Technical support`,
    "exp.supportDate": `Jul 2021 – May 2023`,
    "exp.supportText": `Customer support and problem solving, with a practical view of how software is used day to day.`,
    "exp.internRole": `Intern`,
    "exp.internDate": `Nov 2020 – Jul 2021`,
    "exp.internText": `First professional contact with technology, part-time.`,
    "edu.label": `Education`,
    "edu.title": `Bachelor's degree in Software Engineering`,
    "edu.meta": `UniCesumar · Completed Dec 2025 · Graduation ceremony Mar 2026`,
    "edu.text": `Foundation in algorithms, databases, architecture and software engineering, applied at work and in Tideline.`,
    "contact.title": `Contact`,
    "contact.package": `tideline package`,
    "footer.built": `Built with HTML, CSS and JS.`,
    "post.back": `← All notes`,
    "post.pubdev": `Tideline on pub.dev ↗`
  };

  const metaBindings = [
    ["title", null, "titleEn"],
    ['meta[name="description"]', "content", "descEn"],
    ['meta[property="og:title"]', "content", "ogTitleEn"],
    ['meta[property="og:description"]', "content", "ogDescEn"],
    ['meta[name="twitter:title"]', "content", "ogTitleEn"],
    ['meta[name="twitter:description"]', "content", "ogDescEn"]
  ];

  const queryAll = (selector, parent = document) => [...parent.querySelectorAll(selector)];

  const readStored = () => {
    try {
      return localStorage.getItem(storageKey);
    } catch {
      return null;
    }
  };

  const writeStored = (lang) => {
    try {
      localStorage.setItem(storageKey, lang);
    } catch {
      return;
    }
  };

  const normalize = (value) => {
    if (!value) return null;
    const lowered = value.toLowerCase();
    if (lowered.startsWith("en")) return english;
    if (lowered.startsWith("pt")) return portuguese;
    return null;
  };

  const detectLanguage = () =>
    normalize(new URLSearchParams(window.location.search).get("lang")) ||
    normalize(readStored()) ||
    normalize(navigator.language) ||
    english;

  const applyTexts = (lang) => {
    queryAll("[data-i18n]").forEach((element) => {
      if (element.dataset.i18nPt === undefined) element.dataset.i18nPt = element.innerHTML;
      const translated = lang === english ? dictionary[element.dataset.i18n] : undefined;
      const next = translated !== undefined ? translated : element.dataset.i18nPt;
      if (element.innerHTML !== next) element.innerHTML = next;
    });
  };

  const applyAttributes = (lang) => {
    queryAll("[data-i18n-attr]").forEach((element) => {
      element.dataset.i18nAttr.split(";").forEach((pair) => {
        const [attribute, key] = pair.split(":");
        const storedName = `data-i18n-pt-${attribute}`;
        if (!element.hasAttribute(storedName)) element.setAttribute(storedName, element.getAttribute(attribute) || "");
        const translated = lang === english ? dictionary[key] : undefined;
        element.setAttribute(attribute, translated !== undefined ? translated : element.getAttribute(storedName));
      });
    });
  };

  const applyMeta = (lang) => {
    const data = root.dataset;
    const values = {
      titleEn: data.titleEn,
      descEn: data.descEn,
      ogTitleEn: data.ogTitleEn || data.titleEn,
      ogDescEn: data.ogDescEn || data.descEn
    };

    metaBindings.forEach(([selector, attribute, key]) => {
      const element = document.querySelector(selector);
      if (!element) return;
      if (element.dataset.i18nPt === undefined) {
        element.dataset.i18nPt = attribute ? element.getAttribute(attribute) || "" : element.textContent;
      }
      const next = lang === english && values[key] ? values[key] : element.dataset.i18nPt;
      if (attribute) element.setAttribute(attribute, next);
      else element.textContent = next;
    });

    const locale = document.querySelector('meta[property="og:locale"]');
    if (locale) locale.setAttribute("content", lang === english ? "en_US" : "pt_BR");
  };

  const applyOptions = (lang) => {
    queryAll("[data-lang-option]").forEach((option) => {
      const isActive = option.dataset.langOption === lang;
      option.classList.toggle("is-active", isActive);
      option.setAttribute("aria-pressed", String(isActive));
    });
  };

  const applyLanguage = (lang) => {
    root.lang = lang;
    applyTexts(lang);
    applyAttributes(lang);
    applyMeta(lang);
    applyOptions(lang);
  };

  const initOptions = () => {
    queryAll("[data-lang-option]").forEach((option) => {
      option.addEventListener("click", () => {
        const next = option.dataset.langOption;
        if (next === root.lang) return;
        applyLanguage(next);
        writeStored(next);
      });
    });
  };

  applyLanguage(detectLanguage());
  initOptions();
})();
