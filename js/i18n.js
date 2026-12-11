(() => {
  const storageKey = "site-lang";
  const portuguese = "pt-BR";
  const english = "en";
  const root = document.documentElement;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const typingPhrases = ["Flutter and Java developer", "software engineer", "lifelong learner"];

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
    "hero.lead": `Developer at Glass Group, in Apucarana (PR), Brazil. I build Flutter (Dart) apps and Java systems that run in production on Android and iOS, and I write notes about the technical decisions behind my projects.`,
    "hero.projects": `View projects`,
    "hero.notes": `Read the notes`,
    "hero.scroll": `Go to the About me section`,
    "about.title": `About me`,
    "about.p1": `I've been a developer at Glass Group since 2023, applying SQLite, OOP, MVC, Java and Flutter to build systems that run in production. Before that I worked in technical support at MMexpress, and that experience gave me a practical view of how users really suffer with software.`,
    "about.p2": `The system I work on most day to day is <strong>PowerGO</strong>, in Flutter and Java. I also built the Cresol Empreendedorismo app and ReciGO, from the same family as PowerGO.`,
    "about.p3": `I hold a degree in Software Engineering from UniCesumar. Outside work, I published <strong>Tideline</strong>, a Dart offline-first sync package, and I record the technical decisions I made in it in the <a class="link-inline" href="#notas">notes</a>.`,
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
    "card.powergo": `Sales force platform for distributors and manufacturers. Salespeople take orders offline on their phones, managers follow the team in real time and each order goes straight to the customer's ERP.`,
    "card.cresol": `Cresol app to control and organize visits to members, centrally in one place.`,
    "card.recigo": `Corporate expense app. The team photographs the receipt, even offline, AI reads the amount, date and category, and managers and finance approve the reimbursement in real time.`,
    "card.powergoWeb": `Web side of PowerGO: commercial operations management for distributors, with sales and goals dashboards, team and route tracking and ERP integration.`,
    "card.recigoWeb": `ReciGO web panel: managers review and approve expenses in batches and finance follows reports and dashboards by employee, category and period.`,
    "card.tideline": `Offline-first sync library for Dart. It keeps each change in a local queue, sends it later without duplicating and decides which write wins when two devices edit the same record, with no dependency on Flutter or on a specific database or server.`,
    "link.open": `Open ↗`,
    "link.code": `Code ↗`,
    "ai.title": `Tideline and AI: who did what`,
    "ai.lead": `Tideline came from a need I saw at work: offline-first apps need reliable sync, and I missed a reusable, isolated, well-tested solution for it. I decided to build it as an independent package. I used AI (Claude) to clear up doubts, generate tests and point out possible flaws. The direction, the decisions and the code in the repository went through me.`,
    "ai.mine": `My decisions`,
    "ai.m1": `<strong>The problem and the scope.</strong> I started from a need I saw at work and decided to build a sync engine in pure Dart, with no dependency on Flutter, a database or a server. I defined what goes into the MVP and what stays out.`,
    "ai.m2": `<strong>Every design decision.</strong> I received alternatives with pros and cons and chose: UUID v7, payload typed by codec, adapters in separate repositories, LWW by HLC.`,
    "ai.m3": `<strong>The architecture turn.</strong> I used the package in a real service at work and saw that the all-owning <code>LocalStore</code> didn't fit a typed database. Separating <code>Outbox</code> and <code>RecordStore</code> before 1.0 was my decision.`,
    "ai.m4": `<strong>Publishing and maintenance.</strong> I versioned it, published it on pub.dev and record real-use feedback for upcoming versions.`,
    "ai.process": `My process with AI`,
    "ai.p1": `<strong>I wrote the <code>lib/</code> code by hand.</strong> When I got lost, I consulted the AI to understand the concept or the path, and only moved on once I understood.`,
    "ai.p2": `<strong>I verified everything.</strong> I ran <code>dart format</code>, <code>dart test</code> and <code>dart analyze</code> at every step and made the code commits.`,
    "ai.p3": `<strong>AI helped on three fronts:</strong> it explained HLC, outbox and tombstones, wrote the tests and ran audits that pointed out possible flaws. I evaluated each finding and decided what to fix, like the <code>applyLocal</code> that overwrote a newer record.`,
    "ai.p4": `<strong>Documentation:</strong> README, CHANGELOG and the internal wiki were drafted by the AI from decisions I approved.`,
    "ai.note": `In short: I used AI the way I'd use a patient senior colleague. It sped up my learning and the testing work, but the result only exists because I decided, typed, verified and used it at work.`,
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
    "exp.glassText": `Systems development with Flutter and Java, applying SQLite, OOP, MVC and REST APIs. I work mainly on PowerGO and delivered apps such as Cresol Empreendedorismo and ReciGO.`,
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
    "contact.title": `Let's talk?`,
    "contact.lead": `Open to good conversations about Flutter, Java and offline sync.`,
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

  const applyTyping = (lang) => {
    const typing = document.querySelector("[data-typing]");
    if (!typing) return;
    if (typing.dataset.phrasesPt === undefined) typing.dataset.phrasesPt = typing.dataset.phrases;
    const phrases = lang === english ? JSON.stringify(typingPhrases) : typing.dataset.phrasesPt;
    typing.dataset.phrases = phrases;
    if (reducedMotion) typing.textContent = JSON.parse(phrases)[0];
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
    applyTyping(lang);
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
