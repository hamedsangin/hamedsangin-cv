/**
 * Interactive behaviors and rendering engine for hamedsangin.cv.
 * Zero external runtime dependencies — clean Vanilla JS.
 */
(function () {
  "use strict";

  const data = window.SITE_DATA;
  if (!data) return;

  // =========================================================================
  // Utilities
  // =========================================================================

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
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
  // Theme Toggle (Light / Dark)
  // =========================================================================

  function initTheme() {
    const toggleBtn = document.getElementById("theme-toggle");
    if (!toggleBtn) return;

    const getTheme = () => document.documentElement.getAttribute("data-theme") || "light";

    function syncButton(theme) {
      const isDark = theme === "dark";
      toggleBtn.setAttribute("aria-pressed", String(isDark));
      toggleBtn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
      toggleBtn.setAttribute("title", isDark ? "Switch to light mode" : "Switch to dark mode");
    }

    syncButton(getTheme());

    toggleBtn.addEventListener("click", () => {
      const next = getTheme() === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("hs-theme", next);
      } catch (_) {}
      syncButton(next);
    });

    if (window.matchMedia) {
      window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
        try {
          if (!localStorage.getItem("hs-theme")) {
            const next = e.matches ? "dark" : "light";
            document.documentElement.setAttribute("data-theme", next);
            syncButton(next);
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

    // Scroll progress hairline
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
  // Render Hero & Static Sections
  // =========================================================================

  function renderHero() {
    const summaryEl = document.getElementById("hero-summary");
    const secondaryEl = document.getElementById("hero-secondary-summary");
    const metricsEl = document.getElementById("metrics-ledger");

    if (summaryEl) summaryEl.textContent = data.profile.summary;
    if (secondaryEl) secondaryEl.textContent = data.profile.secondarySummary;

    if (metricsEl) {
      metricsEl.innerHTML = data.profile.stats
        .map(
          (stat) => `
          <div class="metric-item">
            <span class="metric-value">${escapeHtml(stat.value)}</span>
            <span class="metric-label">${escapeHtml(stat.label)}</span>
          </div>`
        )
        .join("");
    }
  }

  function renderResearchAndProjects() {
    const themesEl = document.getElementById("research-themes");
    const projectsEl = document.getElementById("projects-grid");

    if (themesEl) {
      themesEl.innerHTML = data.researchThemes
        .map(
          (theme) => `
          <article class="theme-item">
            <span class="theme-index">${escapeHtml(theme.index)}</span>
            <h4 class="theme-title">${escapeHtml(theme.title)}</h4>
            <p class="theme-detail">${escapeHtml(theme.detail)}</p>
          </article>`
        )
        .join("");
    }

    if (projectsEl) {
      projectsEl.innerHTML = data.projects
        .map(
          (proj) => `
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
            <div class="project-links">
              ${proj.links
                .map(
                  (link) => `
                  <a class="text-link" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">
                    ${escapeHtml(link.label)} <span class="arrow" aria-hidden="true">↗</span>
                  </a>`
                )
                .join("")}
            </div>
          </article>`
        )
        .join("");
    }
  }

  // =========================================================================
  // Publications Interactive Explorer
  // =========================================================================

  function initPublications() {
    const tabsEl = document.getElementById("pub-tabs");
    const filtersEl = document.getElementById("pub-tier-filters");
    const searchInput = document.getElementById("pub-search");
    const panelEl = document.getElementById("pub-panel");
    if (!tabsEl || !panelEl) return;

    const pubs = data.publications;
    const state = {
      tab: "published",
      tier: "all",
      query: ""
    };

    const tabs = [
      { id: "published", label: "Journal Articles", count: pubs.published.length },
      { id: "inProgress", label: "In Progress", count: pubs.inProgress.length + pubs.inPreparation.length },
      { id: "conferences", label: "Conferences", count: pubs.conferences.length },
      { id: "books", label: "Books", count: pubs.books.length }
    ];

    const q1Count = pubs.published.filter((p) => p.tier === "Q1").length;
    const q2Count = pubs.published.filter((p) => p.tier === "Q2").length;
    const otherCount = pubs.published.length - q1Count - q2Count;

    const tierFilters = [
      { id: "all", label: `All (${pubs.published.length})` },
      { id: "Q1", label: `Q1 (${q1Count})` },
      { id: "Q2", label: `Q2 (${q2Count})` },
      { id: "other", label: `Q3 & Other (${otherCount})` }
    ];

    function renderTabs() {
      tabsEl.innerHTML = tabs
        .map(
          (tab) => `
          <button
            type="button"
            role="tab"
            id="pub-tab-${tab.id}"
            class="pub-tab ${state.tab === tab.id ? "is-active" : ""}"
            aria-selected="${state.tab === tab.id}"
            data-tab="${tab.id}"
          >
            ${escapeHtml(tab.label)}
            <span class="pub-tab-count">${tab.count}</span>
          </button>`
        )
        .join("");

      tabsEl.querySelectorAll(".pub-tab").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.tab = btn.dataset.tab;
          renderTabs();
          renderFilters();
          renderList();
        });
      });
    }

    function renderFilters() {
      if (!filtersEl) return;
      if (state.tab !== "published") {
        filtersEl.innerHTML = "";
        return;
      }
      filtersEl.innerHTML = tierFilters
        .map(
          (f) => `
          <button
            type="button"
            id="tier-filter-${f.id}"
            class="filter-btn ${state.tier === f.id ? "is-active" : ""}"
            aria-pressed="${state.tier === f.id}"
            data-tier="${f.id}"
          >${escapeHtml(f.label)}</button>`
        )
        .join("");

      filtersEl.querySelectorAll(".filter-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.tier = btn.dataset.tier;
          renderFilters();
          renderList();
        });
      });
    }

    function matchesQuery(textParts) {
      const q = state.query.trim().toLowerCase();
      if (!q) return true;
      return textParts.join(" ").toLowerCase().includes(q);
    }

    function renderList() {
      if (state.tab === "published") {
        const items = pubs.published.filter((item) => {
          const tierOk =
            state.tier === "all" ||
            (state.tier === "Q1" && item.tier === "Q1") ||
            (state.tier === "Q2" && item.tier === "Q2") ||
            (state.tier === "other" && item.tier !== "Q1" && item.tier !== "Q2");
          const queryOk = matchesQuery([item.title, item.journal, item.tier, item.year, ...(item.topics || [])]);
          return tierOk && queryOk;
        });

        if (!items.length) {
          panelEl.innerHTML = `<div class="pub-empty">No matching publications found. Try clearing the search or filter.</div>`;
          return;
        }

        panelEl.innerHTML = `<div class="pub-list">${items
          .map((item, idx) => {
            const citation = `Sangin, H. (${item.year}). "${item.title}." ${item.journal}. ${item.url}`;
            return `
              <article class="pub-row">
                <div class="pub-year-col">
                  <span class="pub-year">${escapeHtml(item.year)}</span>
                  <span class="tier-badge ${tierClass(item.tier)}">${escapeHtml(item.tier)}</span>
                </div>
                <div class="pub-body">
                  <h3 class="pub-title">
                    <a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.title)}</a>
                  </h3>
                  <p class="pub-venue"><em>${escapeHtml(item.journal)}</em></p>
                  <div class="pub-topics">
                    ${(item.topics || []).map((t) => `<span class="pub-topic">${escapeHtml(t)}</span>`).join("")}
                  </div>
                </div>
                <div class="pub-actions">
                  <a class="pub-action-btn" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">
                    DOI ↗
                  </a>
                  <button
                    type="button"
                    class="pub-action-btn cite-btn"
                    id="cite-pub-${idx}"
                    data-citation="${escapeHtml(citation)}"
                    aria-label="Copy citation"
                  >
                    Cite
                  </button>
                </div>
              </article>`;
          })
          .join("")}</div>`;
      } else if (state.tab === "inProgress") {
        const submitted = pubs.inProgress.filter((item) =>
          matchesQuery([item.title, item.journal, item.status, item.tier, item.date])
        );
        const prep = pubs.inPreparation.filter((title) => matchesQuery([title]));

        if (!submitted.length && !prep.length) {
          panelEl.innerHTML = `<div class="pub-empty">No matching manuscripts found.</div>`;
          return;
        }

        const submittedHtml = submitted.length
          ? `
            <h3 class="subsection-title">Under Revisions &amp; Under Review</h3>
            <div class="pub-list">
              ${submitted
                .map(
                  (item) => `
                  <article class="pub-row">
                    <div class="pub-year-col">
                      <span class="pub-year">2026</span>
                      <span class="tier-badge ${tierClass(item.tier)}">${escapeHtml(item.tier)}</span>
                    </div>
                    <div class="pub-body">
                      <h4 class="pub-title">${escapeHtml(item.title)}</h4>
                      <p class="pub-venue"><em>${escapeHtml(item.journal)}</em> · ${escapeHtml(item.date)}</p>
                    </div>
                    <div class="pub-actions">
                      <span class="tier-badge tier-badge--other">${escapeHtml(item.status)}</span>
                    </div>
                  </article>`
                )
                .join("")}
            </div>`
          : "";

        const prepHtml = prep.length
          ? `
            <div class="inprep-block">
              <h3 class="subsection-title">Manuscripts in Preparation</h3>
              <ol class="inprep-list">
                ${prep.map((title) => `<li>${escapeHtml(title)}</li>`).join("")}
              </ol>
            </div>`
          : "";

        panelEl.innerHTML = submittedHtml + prepHtml;
      } else if (state.tab === "conferences") {
        const items = pubs.conferences.filter((item) =>
          matchesQuery([item.title, item.venue, item.location, item.format, item.year])
        );

        if (!items.length) {
          panelEl.innerHTML = `<div class="pub-empty">No matching conference papers found.</div>`;
          return;
        }

        panelEl.innerHTML = `<div class="pub-list">${items
          .map(
            (item) => `
            <article class="pub-row">
              <div class="pub-year-col">
                <span class="pub-year">${escapeHtml(item.year)}</span>
              </div>
              <div class="pub-body">
                <h3 class="pub-title">
                  <a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.title)}</a>
                </h3>
                <p class="pub-venue"><em>${escapeHtml(item.venue)}</em>${item.location && item.location !== item.format ? ` · ${escapeHtml(item.location)}` : ""}</p>
                <div class="pub-topics">
                  <span class="pub-topic">${escapeHtml(item.format)}</span>
                </div>
              </div>
              <div class="pub-actions">
                <a class="pub-action-btn" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">
                  Link ↗
                </a>
              </div>
            </article>`
          )
          .join("")}</div>`;
      } else if (state.tab === "books") {
        const items = pubs.books.filter((item) => matchesQuery([item.title, item.role]));

        if (!items.length) {
          panelEl.innerHTML = `<div class="pub-empty">No matching books found.</div>`;
          return;
        }

        panelEl.innerHTML = `<div class="pub-list">${items
          .map(
            (item) => `
            <article class="pub-row">
              <div class="pub-year-col">
                <span class="tier-badge ${item.role === "Author" ? "tier-badge--q2" : "tier-badge--other"}">
                  ${item.role === "Author" ? "Author" : "Translator"}
                </span>
              </div>
              <div class="pub-body">
                <h3 class="pub-title">
                  <a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.title)}</a>
                </h3>
                <p class="pub-venue">${escapeHtml(item.role)} · National Library of Iran Catalog</p>
              </div>
              <div class="pub-actions">
                <a class="pub-action-btn" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">
                  Catalog ↗
                </a>
              </div>
            </article>`
          )
          .join("")}</div>`;
      }

      // Bind citation copy handlers
      panelEl.querySelectorAll(".cite-btn").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const text = btn.getAttribute("data-citation");
          if (!text) return;
          try {
            await copyToClipboard(text);
            const prev = btn.textContent;
            btn.textContent = "Copied ✓";
            btn.classList.add("is-copied");
            setTimeout(() => {
              btn.textContent = prev;
              btn.classList.remove("is-copied");
            }, 1800);
          } catch (_) {}
        });
      });
    }

    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        state.query = e.target.value;
        renderList();
      });
    }

    renderTabs();
    renderFilters();
    renderList();
  }

  // =========================================================================
  // Render Education, Experience, Awards, Peer Review & Certificates
  // =========================================================================

  function renderBackground() {
    const eduEl = document.getElementById("education-timeline");
    const expEl = document.getElementById("experience-timeline");
    const teachEl = document.getElementById("teaching-list");
    const awardsEl = document.getElementById("awards-grid");
    const reviewEl = document.getElementById("peer-review-groups");
    const certEl = document.getElementById("certificates-list");

    if (eduEl) {
      eduEl.innerHTML = data.education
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
      const combined = [...data.experience.research, ...data.experience.consulting];
      expEl.innerHTML = combined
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
      teachEl.innerHTML = data.experience.teaching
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
      awardsEl.innerHTML = data.awards
        .map(
          (a) => `
          <article class="award-card">
            <span class="award-year">${escapeHtml(a.year)}</span>
            <h4 class="award-title">
              ${
                a.url
                  ? `<a href="${escapeHtml(a.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(a.title)} ↗</a>`
                  : escapeHtml(a.title)
              }
            </h4>
            <span class="award-org">${escapeHtml(a.org)}</span>
            <p class="award-detail">${escapeHtml(a.detail)}</p>
          </article>`
        )
        .join("");
    }

    if (reviewEl) {
      reviewEl.innerHTML = data.peerReview
        .map(
          (group) => `
          <div>
            <h4 class="review-publisher">${escapeHtml(group.publisher)}</h4>
            <div class="review-list">
              ${group.journals
                .map(
                  (j) => `
                  <a class="journal-chip" href="${escapeHtml(j.url)}" target="_blank" rel="noopener noreferrer">
                    ${escapeHtml(j.name)}
                    <span>${escapeHtml(j.tier)}</span>
                  </a>`
                )
                .join("")}
            </div>
          </div>`
        )
        .join("");
    }

    if (certEl) {
      certEl.innerHTML = data.certificates
        .map(
          (c) => `
          <div class="cert-item">
            <div class="cert-title">
              ${
                c.url
                  ? `<a href="${escapeHtml(c.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(c.title)} ↗</a>`
                  : escapeHtml(c.title)
              }
            </div>
            <div class="cert-meta">${escapeHtml(c.issuer)} · ${escapeHtml(c.year)}</div>
          </div>`
        )
        .join("");
    }
  }

  // =========================================================================
  // Render Skills & Languages
  // =========================================================================

  function renderSkills() {
    const skillsEl = document.getElementById("skills-grid");
    const langEl = document.getElementById("languages-list");

    if (skillsEl) {
      skillsEl.innerHTML = data.skills
        .map(
          (cat) => `
          <article class="skill-column">
            <h3 class="skill-cat-title">${escapeHtml(cat.category)}</h3>
            ${cat.groups
              .map(
                (g) => `
                <div class="skill-subgroup">
                  <p class="skill-sublabel">${escapeHtml(g.label)}</p>
                  <div class="skill-items">
                    ${g.items.map((item) => `<span class="skill-pill">${escapeHtml(item)}</span>`).join("")}
                  </div>
                </div>`
              )
              .join("")}
          </article>`
        )
        .join("");
    }

    if (langEl) {
      langEl.innerHTML = data.languages
        .map(
          (l) => `
          <div class="lang-item">
            <span class="lang-name">${escapeHtml(l.name)}</span>
            <span class="lang-level">${escapeHtml(l.level)} (${escapeHtml(l.code)})</span>
          </div>`
        )
        .join("");
    }
  }

  // =========================================================================
  // Render Contact Profiles & Email Copy
  // =========================================================================

  function renderContact() {
    const listEl = document.getElementById("profile-links-list");
    const copyBtn = document.getElementById("copy-email-btn");
    const links = data.profile.links;

    const profiles = [
      {
        name: "Google Scholar",
        sub: "H-index 9 · Citation Profile",
        url: links.googleScholar,
        icon: '<path d="M12 3 2 9l10 6 10-6-10-6Z"/><path d="M6 12v5c0 1.8 2.7 3 6 3s6-1.2 6-3v-5"/>'
      },
      {
        name: "ORCID",
        sub: "0000-0002-1446-2500",
        url: links.orcid,
        icon: '<circle cx="12" cy="12" r="9"/><path d="M9 9.5v5.5M9 7.5h.01M12 9.5h2a2.75 2.75 0 0 1 0 5.5h-2v-5.5Z"/>'
      },
      {
        name: "ResearchGate",
        sub: "Publications & Full-Text Preprints",
        url: links.researchGate,
        icon: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>'
      },
      {
        name: "LinkedIn",
        sub: "linkedin.com/in/hamedsangin",
        url: links.linkedin,
        icon: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>'
      },
      {
        name: "GitHub",
        sub: "@hamedsangin · Open Source & Datasets",
        url: links.github,
        icon: '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>'
      },
      {
        name: "Eurac Research",
        sub: "Institute for Renewable Energy · Bolzano",
        url: links.eurac,
        icon: '<path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6"/>'
      },
      {
        name: "X (Twitter)",
        sub: "@HamedSangin",
        url: links.x,
        icon: '<path d="M4 4l16 16M20 4 4 20"/>'
      },
      {
        name: "Telegram",
        sub: "@sir_architect",
        url: links.telegram,
        icon: '<path d="m22 2-7 20-4-9-9-4 20-7Z"/><path d="M22 2 11 13"/>'
      },
      {
        name: "Instagram",
        sub: "@hamed.sangin",
        url: links.instagram,
        icon: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none"/>'
      },
      {
        name: "Food4Rhino Plugins",
        sub: "ChameleonPCM & BPSimulation Weather Tools",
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
                <div class="profile-link-sub">${escapeHtml(p.sub)}</div>
              </div>
            </div>
            <span class="profile-link-arrow" aria-hidden="true">↗</span>
          </a>`
        )
        .join("");
    }

    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        try {
          await copyToClipboard(data.profile.email);
          copyBtn.textContent = "Copied ✓";
          copyBtn.classList.add("is-copied");
          setTimeout(() => {
            copyBtn.textContent = "Copy";
            copyBtn.classList.remove("is-copied");
          }, 1800);
        } catch (_) {}
      });
    }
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
    renderHero();
    renderResearchAndProjects();
    initPublications();
    renderBackground();
    renderSkills();
    renderContact();
    initReveal();

    const yearEl = document.getElementById("footer-year");
    if (yearEl) {
      yearEl.textContent = String(Math.max(2026, new Date().getFullYear()));
    }
  });
})();
