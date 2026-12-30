/* Small reusable rendering helpers. No framework or runtime dependency. */
(() => {
  "use strict";
  const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));
  const safeURL = value => {
    try { const url = new URL(value, window.location.href); return ["http:", "https:", "mailto:"].includes(url.protocol) ? url.href : ""; }
    catch { return ""; }
  };
  const tagList = items => (items || []).map(item => `<span class="tag">${escapeHTML(item)}</span>`).join("");
  const externalLink = (url, label, className = "text-link") => {
    const safe = safeURL(url);
    return safe ? `<a class="${className}" href="${escapeHTML(safe)}" target="_blank" rel="noopener noreferrer">${escapeHTML(label)} ↗</a>` : "";
  };
  const projectCard = item => `<article class="project-card" data-category="${escapeHTML(item.category)}">
    <div class="project-image"><img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.alt || "")}" loading="lazy" width="720" height="420"></div>
    <div class="project-content"><div class="card-kicker"><span>${escapeHTML(item.category)}</span><span>${escapeHTML(item.type || "Project")}</span></div>
    <h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.description)}</p><div class="tag-list">${tagList(item.technologies)}</div>
    <div class="card-links">${externalLink(item.demo, "Live demo")}${externalLink(item.github, "Source code")}</div></div></article>`;
  const dashboardCard = item => `<article class="dashboard-card"><a class="dashboard-image" href="${escapeHTML(item.image)}" target="_blank" rel="noopener noreferrer" aria-label="Open image preview for ${escapeHTML(item.title)}"><img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.alt || "")}" loading="lazy" width="900" height="560"><span class="image-open">View preview ↗</span></a>
    <div class="dashboard-content"><p class="eyebrow">DASHBOARD SHOWCASE</p><h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.description)}</p><div class="tag-list">${tagList(item.technologies)}</div><div class="card-links">${externalLink(item.demo, "Live dashboard")}${externalLink(item.github, "Source files")}</div></div></article>`;
  window.PortfolioComponents = { escapeHTML, safeURL, tagList, externalLink, projectCard, dashboardCard };
})();