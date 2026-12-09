# SEO & discoverability

## How the site is built now
- **Source** (`index.html`, `assets/`) is what you edit. Opened directly, it works with `#hash` links.
- **`node scripts/build.mjs`** pre-renders every page into **`dist/`** with real URLs:
  `/`, `/projects/`, `/projects/<slug>/`, `/about/`, `/contact/`, plus `404.html`, `sitemap.xml` and `robots.txt`.
  Upload the **`dist/`** folder to any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages, S3…).
  It needs Node 18+ and no packages. To preview locally: `npm run preview` → http://localhost:8080
- Each page already contains its real content, so crawlers and social scrapers do not depend on JavaScript.
  In the browser the same pages become a fast single-page app: links use the History API, no full reloads.
- Works at the domain root **or** in a sub-folder (`/portfolio/`): every page declares a `<base>`.

## Before publishing
1. Set your domain in `assets/js/data.js` → `SITE.url` (or run `node scripts/build.mjs https://your-domain.com`).
   It feeds the canonical links, Open Graph URLs, JSON-LD and the sitemap.
2. Add the site to **Google Search Console** and **Bing Webmaster Tools** and submit `sitemap.xml`.
3. Host with HTTPS, gzip/brotli, long cache for `/assets/`, short cache for HTML.
   The host must serve `404.html` for unknown URLs with a real 404 status (all hosts above do).

## What every page gets
- Own `<title>` and meta description (`SITE.seo` in `data.js`; case studies derive theirs from the project).
- Canonical URL, robots, Open Graph + Twitter large card (`assets/img/og-image.png`, 1200×630).
- JSON-LD: `WebSite` + `Person` (job title, employer, `sameAs` → LinkedIn, Medium, GitHub) on every page,
  plus `CollectionPage` / `ProfilePage` / `ContactPage` / `CreativeWork` and a `BreadcrumbList`.
- One `h1` per page, then `h2`s; landmarks, skip link, descriptive alt/aria text, focus moved to the new page.
- Icons: SVG favicon, `apple-touch-icon`, web manifest, theme-color that follows dark/light.
- Performance: deferred scripts, font preconnect + `display=swap`, reserved image ratios (no layout shift),
  colour covers instead of photos, physics loop stops when everything is at rest.

## Next steps, by impact
1. **Content.** Case-study copy is the strongest ranking signal: unique text, concrete outcomes, natural terms
   (design system, accessibility, UX case study). Replace the colour covers with real project images + descriptive `alt`.
2. **Self-host the Inter font** (`woff2` + `@font-face`, `font-display: swap`): removes a third-party request and
   helps Largest Contentful Paint.
3. **Off-site signals.** Publish on Medium and link back; keep name and job title identical on LinkedIn,
   GitHub and Medium (the `sameAs` links already tie them together).
4. **Validate** after launch: Lighthouse (aim 95+), PageSpeed Insights, Rich Results Test, LinkedIn Post Inspector.
5. Optional: privacy-friendly analytics (Plausible, Umami) to see which case studies bring visitors.
