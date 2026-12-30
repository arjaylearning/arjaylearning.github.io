# Portfolio & Online Résumé

A responsive, static portfolio built with semantic HTML, modern CSS and vanilla JavaScript. No framework, package manager, bundler or build step is required.

## Features

- Responsive navigation with accessible mobile menu and skip link
- Light/dark theme with saved preference and system-theme default
- Centralized content in `js/portfolio.config.js`
- Reusable render helpers in `js/components.js`
- Project category filters and dashboard showcase cards
- Downloadable résumé PDF at `assets/resume.pdf`
- Responsive layouts, keyboard focus styles and reduced-motion support
- SEO metadata, semantic landmarks and lazy-loaded showcase images
- Relative asset paths that work from GitHub Pages repository subpaths

## Run locally

Because this is a static site, no install step is needed. Open `index.html` directly, or use a local static server for a more realistic test:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Customize content

Edit **`js/portfolio.config.js`**. It contains the profile, facts, skills, experience, education, projects and dashboards.

- Update `profile.name`, `profile.email`, location, tagline and links.
- Replace sample experience and education details with verified information.
- Add a project object to `projects`. Set `category`, `description`, `technologies`, and optional `demo` / `github` URLs.
- Add a dashboard object to `dashboards`. Replace its `image` with a screenshot in `assets/images/`, and add a live demo link if available.
- Empty optional URLs are intentionally hidden from the UI.
- Use only links you own or are authorized to share.

The content supplied in this starter is conservative sample copy. Review every item before publishing. Replace `Your Name`, `hello@example.com`, generic organization labels and any sample project/dashboard content. The included résumé PDF is a starter résumé and should be reviewed and personalized before use.

## Replace the résumé

Replace `assets/resume.pdf` with your final PDF while keeping the same filename, or update the download link in `index.html`. Keep the PDF concise, accessible and consistent with the portfolio.

## Replace preview images

Add optimized PNG, JPG, WebP or SVG files under `assets/images/` and update the corresponding `image` and `alt` properties in the configuration. Prefer WebP/AVIF for photographic screenshots when practical. Keep meaningful alt text.

## GitHub Pages deployment

1. Create a GitHub repository and add these project files to its root.
2. Commit and push to the default branch.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the default branch and `/ (root)`, then save.
6. Wait for the deployment URL shown in Pages settings.

All internal navigation and asset references are relative (`assets/...`, `css/...`, `js/...`), so the project works at both a user-site root and a project-site subpath such as `https://username.github.io/repository/`.

For a custom domain, configure it in GitHub Pages and add the DNS records recommended by GitHub. HTTPS should remain enabled.

## Quality checks

Before publishing:
- Open the site at desktop and mobile widths.
- Test navigation, project filters, theme persistence, résumé download and all external links.
- Check the browser console for errors.
- Run an HTML validator and an accessibility audit (for example, axe DevTools or Lighthouse).
- Replace all sample content and verify every claim, date, URL and résumé detail.

## Project structure

```text
portfolio-web-app/
├── index.html
├── README.md
├── .gitignore
├── css/
│   └── styles.css
├── js/
│   ├── app.js
│   ├── components.js
│   └── portfolio.config.js
└── assets/
    ├── resume.pdf
    └── images/
        ├── favicon.svg
        ├── project-quality.svg
        ├── project-data.svg
        ├── project-process.svg
        ├── dashboard-operations.svg
        └── dashboard-quality.svg
```
## Browser support

Targets current Chrome, Edge, Firefox and Safari, including mobile browsers. The implementation uses broadly supported platform APIs and progressively enhances animations with `IntersectionObserver`. If storage is unavailable, the theme toggle still works for the current page session.

First Version Portfolio Project
