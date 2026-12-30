(() => {
  "use strict";
  const config = window.PORTFOLIO_CONFIG;
  const C = window.PortfolioComponents;
  if (!config || !C) return;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const setText = (selector, value) => $$(selector).forEach(node => node.textContent = value);
  const setHTML = (selector, html) => { const node = $(selector); if (node) node.innerHTML = html; };

  // Resolve portfolio content from the central configuration.
  setText("[data-profile='name']", config.profile.name);
  setText("[data-profile='location']", config.profile.location);
  setText("[data-profile='availability']", config.profile.availability);
  setText("[data-profile='focus']", config.profile.focus);
  setText("[data-profile='tagline']", config.profile.tagline);
  setText("[data-profile='aboutLead']", config.profile.aboutLead);
  setText("[data-profile='aboutBody']", config.profile.aboutBody);
  document.title = `${config.profile.name} — Portfolio & Résumé`;
  const emailNode = $("[data-contact='email']");
  if (emailNode) { emailNode.href = `mailto:${config.profile.email}`; emailNode.innerHTML = `${C.escapeHTML(config.profile.email)} <span>↗</span>`; }

  setHTML("#about-facts", config.facts.map(f => `<div class="fact"><strong>${C.escapeHTML(f.value)}</strong><span>${C.escapeHTML(f.label)}</span></div>`).join(""));
  setHTML("#skills-grid", config.skills.map(s => `<article class="skill-card"><div class="skill-icon" aria-hidden="true">${C.escapeHTML(s.icon)}</div><h3>${C.escapeHTML(s.title)}</h3><ul>${s.items.map(i => `<li>${C.escapeHTML(i)}</li>`).join("")}</ul></article>`).join(""));
  setHTML("#experience-list", config.experience.map((e, i) => `<article class="timeline-item"><div class="timeline-marker" aria-hidden="true">${String(i + 1).padStart(2, "0")}</div><div class="timeline-body"><div class="timeline-top"><div><h3>${C.escapeHTML(e.role)}</h3><p class="company">${C.escapeHTML(e.company)}</p></div><span class="period">${C.escapeHTML(e.period)}</span></div><p>${C.escapeHTML(e.description)}</p><div class="tag-list">${C.tagList(e.tags)}</div></div></article>`).join(""));
  setHTML("#education-list", config.education.map(e => `<article class="education-card"><span class="education-period">${C.escapeHTML(e.period)}</span><h3>${C.escapeHTML(e.title)}</h3><p class="company">${C.escapeHTML(e.institution)}</p><p>${C.escapeHTML(e.detail)}</p></article>`).join(""));
  setHTML("#contact-links", config.profile.links.map(l => C.externalLink(l.url, l.label, "contact-link")).join(""));
  $("#year").textContent = new Date().getFullYear();

  const projectCategories = ["All", ...new Set(config.projects.map(p => p.category))];
  const filterHost = $("#project-filters");
  const projectHost = $("#projects-grid");
  let activeCategory = "All";
  function renderProjects() {
    filterHost.innerHTML = projectCategories.map(cat => `<button type="button" class="filter-button${cat === activeCategory ? " is-active" : ""}" data-filter="${C.escapeHTML(cat)}" aria-pressed="${cat === activeCategory}">${C.escapeHTML(cat)}</button>`).join("");
    projectHost.innerHTML = config.projects.filter(p => activeCategory === "All" || p.category === activeCategory).map(C.projectCard).join("");
  }
  filterHost.addEventListener("click", event => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    activeCategory = button.dataset.filter;
    renderProjects();
  });
  renderProjects();
  setHTML("#dashboards-grid", config.dashboards.map(C.dashboardCard).join(""));

  // Theme preference: saved locally, with system preference as first-visit default.
  const themeButton = $(".theme-toggle");
  function updateThemeButton() {
    const dark = document.documentElement.dataset.theme === "dark";
    themeButton.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
    themeButton.setAttribute("title", dark ? "Switch to light theme" : "Switch to dark theme");
  }
  updateThemeButton();
  themeButton.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("portfolio-theme", next); } catch (_) { /* Storage may be disabled. */ }
    updateThemeButton();
  });

  // Accessible mobile navigation; close after selection or Escape.
  const menuButton = $(".menu-toggle");
  const nav = $("#primary-nav");
  function closeMenu() { menuButton.setAttribute("aria-expanded", "false"); menuButton.setAttribute("aria-label", "Open navigation"); nav.classList.remove("is-open"); }
  menuButton.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") !== "true";
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    nav.classList.toggle("is-open", open);
  });
  $$("a", nav).forEach(link => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", event => { if (event.key === "Escape") closeMenu(); });

  // Progressive enhancement: reveal elements when they enter the viewport.
  const revealTargets = $$(".section-heading, .about-intro, .fact, .skill-card, .timeline-item, .education-card, .project-card, .dashboard-card, .contact-panel");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    revealTargets.forEach(el => el.classList.add("reveal"));
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    revealTargets.forEach(el => observer.observe(el));
  }
})();