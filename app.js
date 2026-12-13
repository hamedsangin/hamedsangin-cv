/**
 * Interactive behaviors and 5-language rendering engine for hamedsangin.cv.
 * Supported languages: English (en), Italian (it), German (de), French (fr), Persian (fa - RTL).
 * Zero external runtime dependencies — clean Vanilla JS.
 */
(function () {
  "use strict";

  const data = window.SITE_DATA;
  const i18n = window.SITE_I18N;
  if (!data || !i18n) return;

  const SUPPORTED_CODES = i18n.supported.map((l) => l.code);

  const appState = {
    lang: "en",
    pubTab: "published",
    pubTier: "all",
    pubQuery: "",
    revealed: {
      email: false,
      phone: false
    }
  };

  // =========================================================================
  // Utilities & Translation Lookup
  // =========================================================================

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getLocale() {
    return i18n.translations[appState.lang] || i18n.translations.en;
  }

  function getByPath(obj, path) {
    return path.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
  }

  function tStatus(raw) {
    const loc = getLocale();
    return (loc.ui.statuses && loc.ui.statuses[raw]) || raw;
  }

  function arrowChar() {
    return appState.lang === "fa" ? "↖" : "↗";
  }

  async function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
  }

  function tierClass(tier) {
    if (tier === "Q1") return "tier-badge--q1";
    if (tier === "Q2") return "tier-badge--q2";
    return "tier-badge--other";
  }

  // =========================================================================
  // Language Management & Switcher
  // =========================================================================

  function resolveInitialLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const urlLang = (params.get("lang") || "").toLowerCase();
      if (SUPPORTED_CODES.includes(urlLang)) return urlLang;
      const saved = (localStorage.getItem("hs-lang") || "").toLowerCase();
      if (SUPPORTED_CODES.includes(saved)) return saved;
    } catch (_) {}
    const docLang = (document.documentElement.getAttribute("lang") || "").toLowerCase();
    return SUPPORTED_CODES.includes(docLang) ? docLang : "en";
  }

  function setLanguage(code, options) {
    const opts = options || {};
    const next = SUPPORTED_CODES.includes(code) ? code : "en";
    appState.lang = next;

    const meta = i18n.supported.find((l) => l.code === next) || i18n.supported[0];
    document.documentElement.setAttribute("lang", meta.code);
    document.documentElement.setAttribute("dir", meta.dir);

    if (opts.persist !== false) {
      try {
        localStorage.setItem("hs-lang", next);
      } catch (_) {}
    }

    if (opts.updateUrl) {
      try {
        const url = new URL(window.location.href);
        url.searchParams.set("lang", next);
        window.history.replaceState({}, "", url.toString());
      } catch (_) {}
    }

    const loc = getLocale();
    document.title = loc.meta.title;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute("content", loc.meta.description);

    // Update static data-i18n nodes
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const val = getByPath(loc, el.getAttribute("data-i18n"));
      if (typeof val === "string") {
        el.textContent = val;
      }
    });

    const leadEl = document.getElementById("hero-lead");
    if (leadEl && loc.hero.leadHtml) {
      leadEl.innerHTML = loc.hero.leadHtml;
    }

    const searchInput = document.getElementById("pub-search");
    if (searchInput) {
      searchInput.setAttribute("placeholder", loc.ui.searchPlaceholder);
    }

    const langCurrentCode = document.getElementById("lang-current-code");
    if (langCurrentCode) langCurrentCode.textContent = meta.short;

    const langToggle = document.getElementById("lang-toggle");
    if (langToggle) langToggle.setAttribute("aria-label", loc.ui.langMenuLabel);

    const menuToggle = document.getElementById("menu-toggle");
    if (menuToggle) menuToggle.setAttribute("aria-label", loc.ui.openMenu);

    syncThemeButtonLabel();
    renderLanguageControls();
    renderAllSections();
  }

  function renderLanguageControls() {
    const menuEl = document.getElementById("lang-menu");
    const mobileBarEl = document.getElementById("mobile-lang-bar");

    if (menuEl) {
      menuEl.innerHTML = i18n.supported
        .map(
          (l) => `
          <button
            type="button"
            role="menuitemradio"
            id="lang-opt-${l.code}"
            class="lang-option ${appState.lang === l.code ? "is-active" : ""}"
            aria-checked="${appState.lang === l.code}"
            data-lang="${l.code}"
            dir="${l.dir}"
          >
            <span>${escapeHtml(l.native)}</span>
            <span class="lang-option-code">${escapeHtml(l.short)}</span>
          </button>`
        )
        .join("");

      menuEl.querySelectorAll(".lang-option").forEach((btn) => {
        btn.addEventListener("click", () => {
          setLanguage(btn.dataset.lang, { updateUrl: true });
          closeLangMenu();
        });
      });
    }

    if (mobileBarEl) {
      mobileBarEl.innerHTML = i18n.supported
        .map(
          (l) => `
          <button
            type="button"
            class="mobile-lang-btn ${appState.lang === l.code ? "is-active" : ""}"
            data-lang="${l.code}"
            aria-pressed="${appState.lang === l.code}"
          >${escapeHtml(l.native)}</button>`
        )
        .join("");

      mobileBarEl.querySelectorAll(".mobile-lang-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          setLanguage(btn.dataset.lang, { updateUrl: true });
        });
      });
    }
  }

  function closeLangMenu() {
    const switcher = document.getElementById("lang-switcher");
    const toggle = document.getElementById("lang-toggle");
    if (switcher) switcher.classList.remove("is-open");
    if (toggle) toggle.setAttribute("aria-expanded", "false");
  }

  function initLanguageSwitcher() {
    const switcher = document.getElementById("lang-switcher");
    const toggle = document.getElementById("lang-toggle");
    if (!switcher || !toggle) return;

    toggle.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = switcher.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    document.addEventListener("click", (e) => {
      if (!switcher.contains(e.target)) closeLangMenu();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLangMenu();
    });
  }

  // =========================================================================
  // Theme Toggle (Light / Dark)
  // =========================================================================

  function syncThemeButtonLabel() {
    const toggleBtn = document.getElementById("theme-toggle");
    if (!toggleBtn) return;
    const loc = getLocale();
    const isDark = (document.documentElement.getAttribute("data-theme") || "light") === "dark";
    const label = isDark ? loc.ui.switchToLight : loc.ui.switchToDark;
    toggleBtn.setAttribute("aria-pressed", String(isDark));
    toggleBtn.setAttribute("aria-label", label);
    toggleBtn.setAttribute("title", label);
  }

  function initTheme() {
    const toggleBtn = document.getElementById("theme-toggle");
    if (!toggleBtn) return;

    const getTheme = () => document.documentElement.getAttribute("data-theme") || "light";
    syncThemeButtonLabel();

    toggleBtn.addEventListener("click", () => {
      const next = getTheme() === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("hs-theme", next);
      } catch (_) {}
      syncThemeButtonLabel();
    });

    if (window.matchMedia) {
      window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
        try {
          if (!localStorage.getItem("hs-theme")) {
            document.documentElement.setAttribute("data-theme", e.matches ? "dark" : "light");
            syncThemeButtonLabel();
          }
        } catch (_) {}
      });
    }
  }

  // =========================================================================
  // Mobile Navigation & Scroll Indicators
  // =========================================================================

  function initNavigation() {
    const menuToggle = document.getElementById("menu-toggle");
    const mobileNav = document.getElementById("mobile-nav");
    const progressBar = document.getElementById("scroll-progress");
    const navLinks = Array.from(document.querySelectorAll(".nav-desktop .nav-link"));

    if (menuToggle && mobileNav) {
      const closeMenu = () => {
        mobileNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      };

      menuToggle.addEventListener("click", () => {
        const isOpen = mobileNav.classList.toggle("is-open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
      });

      mobileNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMenu);
      });

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeMenu();
      });
    }

    // Reliable smooth scroll-to-top for footer Back to top and header brand links
    document.querySelectorAll('a[href="#top"]').forEach((topLink) => {
      topLink.addEventListener("click", (e) => {
        e.preventDefault();
        const reduceMotion =
          window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
        if (window.location.hash) {
          try {
            window.history.replaceState(null, "", window.location.pathname + window.location.search);
          } catch (_) {}
        }
      });
    });

    function updateScrollProgress() {
      if (!progressBar) return;
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      progressBar.style.width = `${pct.toFixed(2)}%`;
    }

    window.addEventListener("scroll", updateScrollProgress, { passive: true });
    updateScrollProgress();

    // Deterministic single-active nav link scroll spy
    const sections = navLinks
      .map((link) => {
        const id = link.getAttribute("href")?.slice(1);
        const el = id ? document.getElementById(id) : null;
        return el ? { link, el } : null;
      })
      .filter(Boolean);

    function updateActiveNav() {
      if (!sections.length) return;
      const offset = 140;
      const scrollY = window.scrollY + offset;
      const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      let current = sections[0];
      if (nearBottom) {
        current = sections[sections.length - 1];
      } else {
        for (const item of sections) {
          if (item.el.offsetTop <= scrollY) {
            current = item;
          }
        }
      }
      navLinks.forEach((l) => l.classList.toggle("is-active", l === current.link));
    }

    window.addEventListener("scroll", updateActiveNav, { passive: true });
    updateActiveNav();
  }

  // =========================================================================
  // Render Sections (Locale-Aware)
  // =========================================================================

  function renderHero() {
    const loc = getLocale();
    const summaryEl = document.getElementById("hero-summary");
    const secondaryEl = document.getElementById("hero-secondary-summary");
    const metricsEl = document.getElementById("metrics-ledger");

    if (summaryEl) summaryEl.textContent = loc.hero.summary;
    if (secondaryEl) secondaryEl.textContent = loc.hero.secondarySummary;

    if (metricsEl) {
      metricsEl.innerHTML = loc.hero.stats
        .map(
          (stat) => `
          <div class="metric-item">
            <span class="metric-value ltr-isolate">${escapeHtml(stat.value)}</span>
            <span class="metric-label">${escapeHtml(stat.label)}</span>
          </div>`
        )
        .join("");
    }

    document.querySelectorAll(".hero-quick-links .arrow").forEach((el) => {
      el.textContent = arrowChar();
    });
  }

  function renderResearchAndProjects() {
    const loc = getLocale();
    const themesEl = document.getElementById("research-themes");
    const projectsEl = document.getElementById("projects-grid");
    const arr = arrowChar();

    if (themesEl) {
      themesEl.innerHTML = loc.researchThemes
        .map(
          (theme) => `
          <article class="theme-item">
            <span class="theme-index ltr-isolate">${escapeHtml(theme.index)}</span>
            <h4 class="theme-title">${escapeHtml(theme.title)}</h4>
            <p class="theme-detail">${escapeHtml(theme.detail)}</p>
          </article>`
        )
        .join("");
    }

    if (projectsEl) {
      projectsEl.innerHTML = loc.projects
        .map((proj, idx) => {
          const baseProj = data.projects[idx] || { links: [] };
          const linksHtml = (baseProj.links || [])
            .map((link, lIdx) => {
              const label = (proj.linkLabels && proj.linkLabels[lIdx]) || link.label;
              return `
                <a class="text-link" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">
                  ${escapeHtml(label)} <span class="arrow" aria-hidden="true">${arr}</span>
                </a>`;
            })
            .join("");

          return `
            <article class="project-card">
              <div class="project-meta">
                <span class="project-category">${escapeHtml(proj.category)}</span>
                <span class="project-year">${escapeHtml(proj.year)}</span>
              </div>
              <h4 class="project-title">${escapeHtml(proj.title)}</h4>
              <p class="project-desc">${escapeHtml(proj.description)}</p>
              <div class="project-tags">
                ${proj.tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}
              </div>
              <div class="project-links">${linksHtml}</div>
            </article>`;
        })
        .join("");
    }
  }

  // =========================================================================
  // Publications Interactive Explorer
  // =========================================================================

  function renderPublications() {
    const tabsEl = document.getElementById("pub-tabs");
    const filtersEl = document.getElementById("pub-tier-filters");
    const panelEl = document.getElementById("pub-panel");
    if (!tabsEl || !panelEl) return;

    const loc = getLocale();
    const pubs = data.publications;
    const arr = arrowChar();

    const tabs = [
      { id: "published", label: loc.ui.tabs.published, count: pubs.published.length },
      { id: "inProgress", label: loc.ui.tabs.inProgress, count: pubs.inProgress.length + pubs.inPreparation.length },
      { id: "conferences", label: loc.ui.tabs.conferences, count: pubs.conferences.length },
      { id: "books", label: loc.ui.tabs.books, count: pubs.books.length }
    ];

    const q1Count = pubs.published.filter((p) => p.tier === "Q1").length;
    const q2Count = pubs.published.filter((p) => p.tier === "Q2").length;
    const otherCount = pubs.published.length - q1Count - q2Count;

    const tierFilters = [
      { id: "all", label: `${loc.ui.tiers.all} (${pubs.published.length})` },
      { id: "Q1", label: `${loc.ui.tiers.Q1} (${q1Count})` },
      { id: "Q2", label: `${loc.ui.tiers.Q2} (${q2Count})` },
      { id: "other", label: `${loc.ui.tiers.other} (${otherCount})` }
    ];

    tabsEl.innerHTML = tabs
      .map(
        (tab) => `
        <button
          type="button"
          role="tab"
          id="pub-tab-${tab.id}"
          class="pub-tab ${appState.pubTab === tab.id ? "is-active" : ""}"
          aria-selected="${appState.pubTab === tab.id}"
          data-tab="${tab.id}"
        >
          ${escapeHtml(tab.label)}
          <span class="pub-tab-count ltr-isolate">${tab.count}</span>
        </button>`
      )
      .join("");

    tabsEl.querySelectorAll(".pub-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        appState.pubTab = btn.dataset.tab;
        renderPublications();
      });
    });

    if (filtersEl) {
      if (appState.pubTab !== "published") {
        filtersEl.innerHTML = "";
      } else {
        filtersEl.innerHTML = tierFilters
          .map(
            (f) => `
            <button
              type="button"
              id="tier-filter-${f.id}"
              class="filter-btn ${appState.pubTier === f.id ? "is-active" : ""}"
              aria-pressed="${appState.pubTier === f.id}"
              data-tier="${f.id}"
            >${escapeHtml(f.label)}</button>`
          )
          .join("");

        filtersEl.querySelectorAll(".filter-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            appState.pubTier = btn.dataset.tier;
            renderPublications();
          });
        });
      }
    }

    function matchesQuery(textParts) {
      const q = appState.pubQuery.trim().toLowerCase();
      if (!q) return true;
      return textParts.join(" ").toLowerCase().includes(q);
    }

    if (appState.pubTab === "published") {
      const items = pubs.published.filter((item) => {
        const tierOk =
          appState.pubTier === "all" ||
          (appState.pubTier === "Q1" && item.tier === "Q1") ||
          (appState.pubTier === "Q2" && item.tier === "Q2") ||
          (appState.pubTier === "other" && item.tier !== "Q1" && item.tier !== "Q2");
        const queryOk = matchesQuery([item.title, item.journal, item.tier, item.year, ...(item.topics || [])]);
        return tierOk && queryOk;
      });

      if (!items.length) {
        panelEl.innerHTML = `<div class="pub-empty">${escapeHtml(loc.ui.noMatchesPubs)}</div>`;
        return;
      }

      panelEl.innerHTML = `<div class="pub-list">${items
        .map((item, idx) => {
          const citation = `Sangin, H. (${item.year}). "${item.title}." ${item.journal}. ${item.url}`;
          return `
            <article class="pub-row">
              <div class="pub-year-col">
                <span class="pub-year ltr-isolate">${escapeHtml(item.year)}</span>
                <span class="tier-badge ${tierClass(item.tier)}">${escapeHtml(tStatus(item.tier))}</span>
              </div>
              <div class="pub-body">
                <h3 class="pub-title pub-title--latin">
                  <a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.title)}</a>
                </h3>
                <p class="pub-venue pub-venue--latin"><em>${escapeHtml(item.journal)}</em></p>
                <div class="pub-topics">
                  ${(item.topics || []).map((t) => `<span class="pub-topic">${escapeHtml(t)}</span>`).join("")}
                </div>
              </div>
              <div class="pub-actions">
                <a class="pub-action-btn" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">
                  ${escapeHtml(loc.ui.doi)} ${arr}
                </a>
                <button
                  type="button"
                  class="pub-action-btn cite-btn"
                  id="cite-pub-${idx}"
                  data-citation="${escapeHtml(citation)}"
                  aria-label="${escapeHtml(loc.ui.cite)}"
                >
                  ${escapeHtml(loc.ui.cite)}
                </button>
              </div>
            </article>`;
        })
        .join("")}</div>`;
    } else if (appState.pubTab === "inProgress") {
      const submitted = pubs.inProgress.filter((item) =>
        matchesQuery([item.title, item.journal, item.status, item.tier, item.date])
      );
      const prep = pubs.inPreparation.filter((title) => matchesQuery([title]));

      if (!submitted.length && !prep.length) {
        panelEl.innerHTML = `<div class="pub-empty">${escapeHtml(loc.ui.noMatchesManuscripts)}</div>`;
        return;
      }

      const submittedHtml = submitted.length
        ? `
          <h3 class="subsection-title">${escapeHtml(loc.sections.pubSubmittedHeading)}</h3>
          <div class="pub-list">
            ${submitted
              .map(
                (item) => `
                <article class="pub-row">
                  <div class="pub-year-col">
                    <span class="pub-year ltr-isolate">2026</span>
                    <span class="tier-badge ${tierClass(item.tier)}">${escapeHtml(tStatus(item.tier))}</span>
                  </div>
                  <div class="pub-body">
                    <h4 class="pub-title pub-title--latin">${escapeHtml(item.title)}</h4>
                    <p class="pub-venue pub-venue--latin"><em>${escapeHtml(item.journal)}</em> · ${escapeHtml(item.date)}</p>
                  </div>
                  <div class="pub-actions">
                    <span class="tier-badge tier-badge--other">${escapeHtml(tStatus(item.status))}</span>
                  </div>
                </article>`
              )
              .join("")}
          </div>`
        : "";

      const prepHtml = prep.length
        ? `
          <div class="inprep-block">
            <h3 class="subsection-title">${escapeHtml(loc.sections.pubInPrepHeading)}</h3>
            <ol class="inprep-list">
              ${prep.map((title) => `<li><span class="pub-title--latin">${escapeHtml(title)}</span></li>`).join("")}
            </ol>
          </div>`
        : "";

      panelEl.innerHTML = submittedHtml + prepHtml;
    } else if (appState.pubTab === "conferences") {
      const items = pubs.conferences.filter((item) =>
        matchesQuery([item.title, item.venue, item.location, item.format, item.year])
      );

      if (!items.length) {
        panelEl.innerHTML = `<div class="pub-empty">${escapeHtml(loc.ui.noMatchesConf)}</div>`;
        return;
      }

      panelEl.innerHTML = `<div class="pub-list">${items
        .map(
          (item) => `
          <article class="pub-row">
            <div class="pub-year-col">
              <span class="pub-year">${escapeHtml(tStatus(item.year))}</span>
            </div>
            <div class="pub-body">
              <h3 class="pub-title pub-title--latin">
                <a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.title)}</a>
              </h3>
              <p class="pub-venue pub-venue--latin"><em>${escapeHtml(item.venue)}</em>${item.location && item.location !== item.format ? ` · ${escapeHtml(item.location)}` : ""}</p>
              <div class="pub-topics">
                <span class="pub-topic">${escapeHtml(tStatus(item.format))}</span>
              </div>
            </div>
            <div class="pub-actions">
              <a class="pub-action-btn" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">
                ${escapeHtml(loc.ui.link)} ${arr}
              </a>
            </div>
          </article>`
        )
        .join("")}</div>`;
    } else if (appState.pubTab === "books") {
      const items = pubs.books.filter((item) => matchesQuery([item.title, item.role]));

      if (!items.length) {
        panelEl.innerHTML = `<div class="pub-empty">${escapeHtml(loc.ui.noMatchesBooks)}</div>`;
        return;
      }

      panelEl.innerHTML = `<div class="pub-list">${items
        .map(
          (item) => `
          <article class="pub-row">
            <div class="pub-year-col">
              <span class="tier-badge ${item.role === "Author" ? "tier-badge--q2" : "tier-badge--other"}">
                ${escapeHtml(tStatus(item.role === "Author" ? "Author" : "Translator"))}
              </span>
            </div>
            <div class="pub-body">
              <h3 class="pub-title pub-title--latin">
                <a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.title)}</a>
              </h3>
              <p class="pub-venue">${escapeHtml(tStatus(item.role))} · ${escapeHtml(loc.ui.nlaiCatalog)}</p>
            </div>
            <div class="pub-actions">
              <a class="pub-action-btn" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">
                ${escapeHtml(loc.ui.catalog)} ${arr}
              </a>
            </div>
          </article>`
        )
        .join("")}</div>`;
    }

    panelEl.querySelectorAll(".cite-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const text = btn.getAttribute("data-citation");
        if (!text) return;
        try {
          await copyToClipboard(text);
          btn.textContent = getLocale().ui.copied;
          btn.classList.add("is-copied");
          setTimeout(() => {
            btn.textContent = getLocale().ui.cite;
            btn.classList.remove("is-copied");
          }, 1800);
        } catch (_) {}
      });
    });
  }

  function initPublicationsSearch() {
    const searchInput = document.getElementById("pub-search");
    if (!searchInput) return;
    searchInput.addEventListener("input", (e) => {
      appState.pubQuery = e.target.value;
      renderPublications();
    });
  }

  // =========================================================================
  // Render Background (Education, Experience, Teaching, Awards, Peer Review)
  // =========================================================================

  function renderBackground() {
    const loc = getLocale();
    const arr = arrowChar();

    const eduEl = document.getElementById("education-timeline");
    const expEl = document.getElementById("experience-timeline");
    const teachEl = document.getElementById("teaching-list");
    const awardsEl = document.getElementById("awards-grid");
    const reviewEl = document.getElementById("peer-review-groups");
    const certEl = document.getElementById("certificates-list");

    if (eduEl) {
      eduEl.innerHTML = loc.education
        .map(
          (ed) => `
          <article class="timeline-item">
            <div class="timeline-period">${escapeHtml(ed.period)}</div>
            <h4 class="timeline-title">${escapeHtml(ed.degree)}</h4>
            <p class="timeline-org">${escapeHtml(ed.institution)} · ${escapeHtml(ed.location)}</p>
            <p class="timeline-detail">${escapeHtml(ed.detail)}</p>
          </article>`
        )
        .join("");
    }

    if (expEl) {
      expEl.innerHTML = loc.experience
        .map(
          (ex) => `
          <article class="timeline-item">
            <div class="timeline-period">${escapeHtml(ex.period)}</div>
            <h4 class="timeline-title">${escapeHtml(ex.role)}</h4>
            <p class="timeline-org">${escapeHtml(ex.org)} · ${escapeHtml(ex.location)}</p>
            <p class="timeline-detail">${escapeHtml(ex.detail)}</p>
          </article>`
        )
        .join("");
    }

    if (teachEl) {
      teachEl.innerHTML = loc.teaching
        .map(
          (t) => `
          <div class="teaching-row">
            <div>
              <span class="teaching-role">${escapeHtml(t.role)}</span>
              <span class="teaching-org"> — ${escapeHtml(t.org)}</span>
            </div>
            <span class="teaching-period">${escapeHtml(t.period)}</span>
          </div>`
        )
        .join("");
    }

    if (awardsEl) {
      awardsEl.innerHTML = loc.awards
        .map((a, idx) => {
          const url = data.awards[idx] ? data.awards[idx].url : null;
          return `
            <article class="award-card">
              <span class="award-year">${escapeHtml(a.year)}</span>
              <h4 class="award-title">
                ${
                  url
                    ? `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(a.title)} ${arr}</a>`
                    : escapeHtml(a.title)
                }
              </h4>
              <span class="award-org">${escapeHtml(a.org)}</span>
              <p class="award-detail">${escapeHtml(a.detail)}</p>
            </article>`;
        })
        .join("");
    }

    if (reviewEl) {
      reviewEl.innerHTML = data.peerReview
        .map((group, idx) => {
          const pubTitle = (loc.peerReviewPublishers && loc.peerReviewPublishers[idx]) || group.publisher;
          return `
            <div>
              <h4 class="review-publisher">${escapeHtml(pubTitle)}</h4>
              <div class="review-list">
                ${group.journals
                  .map(
                    (j) => `
                    <a class="journal-chip ltr-isolate" href="${escapeHtml(j.url)}" target="_blank" rel="noopener noreferrer">
                      ${escapeHtml(j.name)}
                      <span>${escapeHtml(j.tier)}</span>
                    </a>`
                  )
                  .join("")}
              </div>
            </div>`;
        })
        .join("");
    }

    if (certEl) {
      certEl.innerHTML = data.certificates
        .map(
          (c) => `
          <div class="cert-item">
            <div class="cert-title pub-title--latin">
              ${
                c.url
                  ? `<a href="${escapeHtml(c.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(c.title)} ${arr}</a>`
                  : escapeHtml(c.title)
              }
            </div>
            <div class="cert-meta pub-venue--latin">${escapeHtml(c.issuer)} · ${escapeHtml(c.year)}</div>
          </div>`
        )
        .join("");
    }
  }

  // =========================================================================
  // Render Skills & Languages
  // =========================================================================

  function renderSkills() {
    const loc = getLocale();
    const skillsEl = document.getElementById("skills-grid");
    const langEl = document.getElementById("languages-list");

    if (skillsEl) {
      skillsEl.innerHTML = data.skills
        .map((cat, idx) => {
          const tCat = loc.skills[idx] || { category: cat.category, sublabels: [] };
          return `
            <article class="skill-column">
              <h3 class="skill-cat-title">${escapeHtml(tCat.category)}</h3>
              ${cat.groups
                .map((g, gIdx) => {
                  const sublabel = (tCat.sublabels && tCat.sublabels[gIdx]) || g.label;
                  return `
                    <div class="skill-subgroup">
                      <p class="skill-sublabel">${escapeHtml(sublabel)}</p>
                      <div class="skill-items">
                        ${g.items.map((item) => `<span class="skill-pill ltr-isolate">${escapeHtml(item)}</span>`).join("")}
                      </div>
                    </div>`;
                })
                .join("")}
            </article>`;
        })
        .join("");
    }

    if (langEl) {
      langEl.innerHTML = loc.languages
        .map(
          (l) => `
          <div class="lang-item">
            <span class="lang-name">${escapeHtml(l.name)}</span>
            <span class="lang-level">${escapeHtml(l.level)} (<span class="ltr-isolate">${escapeHtml(l.code)}</span>)</span>
          </div>`
        )
        .join("");
    }
  }

  // =========================================================================
  // Render Contact Profiles & Email Copy
  // =========================================================================

  function renderContact() {
    const loc = getLocale();
    const listEl = document.getElementById("profile-links-list");
    const links = data.profile.links;
    const subs = loc.profilesSub;
    const arr = arrowChar();

    const profiles = [
      {
        name: "Google Scholar",
        sub: subs.googleScholar,
        url: links.googleScholar,
        icon: '<path d="M12 3 2 9l10 6 10-6-10-6Z"/><path d="M6 12v5c0 1.8 2.7 3 6 3s6-1.2 6-3v-5"/>'
      },
      {
        name: "ORCID",
        sub: subs.orcid,
        url: links.orcid,
        ltrSub: true,
        icon: '<circle cx="12" cy="12" r="9"/><path d="M9 9.5v5.5M9 7.5h.01M12 9.5h2a2.75 2.75 0 0 1 0 5.5h-2v-5.5Z"/>'
      },
      {
        name: "ResearchGate",
        sub: subs.researchGate,
        url: links.researchGate,
        icon: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>'
      },
      {
        name: "LinkedIn",
        sub: subs.linkedin,
        url: links.linkedin,
        ltrSub: true,
        icon: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>'
      },
      {
        name: "GitHub",
        sub: subs.github,
        url: links.github,
        icon: '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>'
      },
      {
        name: "Eurac Research",
        sub: subs.eurac,
        url: links.eurac,
        icon: '<path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6"/>'
      },
      {
        name: "X (Twitter)",
        sub: subs.x,
        url: links.x,
        ltrSub: true,
        icon: '<path d="M4 4l16 16M20 4 4 20"/>'
      },
      {
        name: "Telegram",
        sub: subs.telegram,
        url: links.telegram,
        ltrSub: true,
        icon: '<path d="m22 2-7 20-4-9-9-4 20-7Z"/><path d="M22 2 11 13"/>'
      },
      {
        name: "Instagram",
        sub: subs.instagram,
        url: links.instagram,
        ltrSub: true,
        icon: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none"/>'
      },
      {
        name: "Food4Rhino",
        sub: subs.food4rhino,
        url: "https://www.food4rhino.com/en/app/chameleonpcm",
        icon: '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m12 12 8-4.5M12 12v9M12 12 4 7.5"/>'
      }
    ];

    if (listEl) {
      listEl.innerHTML = profiles
        .map(
          (p, i) => `
          <a class="profile-link-row" id="profile-link-${i}" href="${escapeHtml(p.url)}" target="_blank" rel="noopener noreferrer">
            <div class="profile-link-left">
              <svg viewBox="0 0 24 24" aria-hidden="true">${p.icon}</svg>
              <div>
                <div class="profile-link-name">${escapeHtml(p.name)}</div>
                <div class="profile-link-sub ${p.ltrSub ? "ltr-isolate" : ""}">${escapeHtml(p.sub)}</div>
              </div>
            </div>
            <span class="profile-link-arrow" aria-hidden="true">${arr}</span>
          </a>`
        )
        .join("");
    }
    syncProtectedContactLabels();
  }

  function decodeVault(bytes) {
    const vault = data.profile.contactVault;
    if (!vault || !Array.isArray(bytes)) return "";
    const chars = bytes.map((b, i) => String.fromCharCode(b ^ ((vault.k + i * 7) & 0x7f)));
    return chars.reverse().join("");
  }

  function syncProtectedContactLabels() {
    const loc = getLocale();
    const emailBtn = document.getElementById("reveal-email-btn");
    const phoneBtn = document.getElementById("reveal-phone-btn");
    if (emailBtn && !emailBtn.classList.contains("is-copied")) {
      emailBtn.textContent = appState.revealed.email ? loc.ui.copy : loc.ui.revealEmail;
    }
    if (phoneBtn && !phoneBtn.classList.contains("is-copied")) {
      phoneBtn.textContent = appState.revealed.phone ? loc.ui.copy : loc.ui.revealPhone;
    }
  }

  function revealEmailInDom() {
    const vault = data.profile.contactVault;
    const slot = document.getElementById("contact-email-slot");
    if (!vault || !slot) return "";
    const email = decodeVault(vault.e);
    if (!appState.revealed.email) {
      slot.innerHTML = `<a class="contact-value ltr-isolate" id="contact-email-link" href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a>`;
      appState.revealed.email = true;
      syncProtectedContactLabels();
    }
    return email;
  }

  function revealPhoneInDom() {
    const vault = data.profile.contactVault;
    const slot = document.getElementById("contact-phone-slot");
    if (!vault || !slot) return "";
    const phoneHref = decodeVault(vault.p);
    const phoneDisplay = decodeVault(vault.pd);
    if (!appState.revealed.phone) {
      slot.innerHTML = `<a class="contact-value ltr-isolate" id="contact-phone-link" href="tel:${escapeHtml(phoneHref)}">${escapeHtml(phoneDisplay)}</a>`;
      appState.revealed.phone = true;
      syncProtectedContactLabels();
    }
    return phoneDisplay;
  }

  function initProtectedContacts() {
    const emailBtn = document.getElementById("reveal-email-btn");
    const phoneBtn = document.getElementById("reveal-phone-btn");
    const sendEmailBtn = document.getElementById("contact-send-email");

    if (emailBtn) {
      emailBtn.addEventListener("click", async (e) => {
        if (e && e.isTrusted === false) return;
        if (!appState.revealed.email) {
          revealEmailInDom();
          return;
        }
        try {
          const email = decodeVault(data.profile.contactVault.e);
          await copyToClipboard(email);
          emailBtn.textContent = getLocale().ui.copied;
          emailBtn.classList.add("is-copied");
          setTimeout(() => {
            emailBtn.classList.remove("is-copied");
            syncProtectedContactLabels();
          }, 1800);
        } catch (_) {}
      });
    }

    if (phoneBtn) {
      phoneBtn.addEventListener("click", async (e) => {
        if (e && e.isTrusted === false) return;
        if (!appState.revealed.phone) {
          revealPhoneInDom();
          return;
        }
        try {
          const phoneDisplay = decodeVault(data.profile.contactVault.pd);
          await copyToClipboard(phoneDisplay);
          phoneBtn.textContent = getLocale().ui.copied;
          phoneBtn.classList.add("is-copied");
          setTimeout(() => {
            phoneBtn.classList.remove("is-copied");
            syncProtectedContactLabels();
          }, 1800);
        } catch (_) {}
      });
    }

    if (sendEmailBtn) {
      sendEmailBtn.addEventListener("click", (e) => {
        if (e && e.isTrusted === false) return;
        const email = revealEmailInDom();
        if (email) {
          window.location.href = `mailto:${email}?subject=${encodeURIComponent("Research Inquiry — hamedsangin.cv")}`;
        }
      });
    }
  }

  function renderAllSections() {
    renderHero();
    renderResearchAndProjects();
    renderPublications();
    renderBackground();
    renderSkills();
    renderContact();
  }

  // =========================================================================
  // Subtle Scroll Reveal
  // =========================================================================

  function initReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    els.forEach((el) => observer.observe(el));
  }

  // =========================================================================
  // Boot
  // =========================================================================

  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initNavigation();
    initLanguageSwitcher();
    initPublicationsSearch();
    initProtectedContacts();
    setLanguage(resolveInitialLang(), { persist: false, updateUrl: false });
    initReveal();

    const yearEl = document.getElementById("footer-year");
    if (yearEl) {
      yearEl.textContent = String(Math.max(2026, new Date().getFullYear()));
    }
  });
})();
