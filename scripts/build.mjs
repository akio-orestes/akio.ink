#!/usr/bin/env node
/* ==========================================================================
   Static build — pre-renders every page to its own HTML file.

   Why: the site is a single-page app. Search engines only see what is in the HTML,
   and a #hash is not a page for them. This script reuses the site's own templates
   (assets/js/data.js + views.js) to write real, content-filled pages with their own
   URL, title, description, canonical link, social tags and structured data.

   Usage:   node scripts/build.mjs [https://your-domain.com]
   Output:  ./dist  (upload this folder to any static host)
   No dependencies, Node 18+.
   ========================================================================== */

import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const read = (...p) => fs.readFileSync(path.join(root, ...p), "utf8");

/* 1. Load the site's data and templates (they have no DOM dependencies) ------- */
const ctx = vm.createContext({});
for (const f of ["data.js", "views.js"]) vm.runInContext(read("assets/js", f), ctx, { filename: f });
vm.runInContext('ROUTING = "path"', ctx);
const run = (code) => vm.runInContext(code, ctx);
const SITE = run("SITE"), PROJECTS = run("PROJECTS"), JOBS = run("JOBS");
const origin = (process.argv[2] || SITE.url).replace(/\/$/, "");
const today = new Date().toISOString().slice(0, 10);

/* 2. Routes ------------------------------------------------------------------- */
const routes = [
  { key: "home", page: "home", dir: "" },
  { key: "projects", page: "projects", dir: "projects/" },
  { key: "about", page: "about", dir: "about/" },
  { key: "contact", page: "contact", dir: "contact/" },
  ...PROJECTS.map((p) => ({ key: p.slug, page: "projects", dir: `projects/${p.slug}/`, project: p })),
];

/* 3. HTML helpers -------------------------------------------------------------- */
const attr = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const text = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const swap = (html, re, replacement) => { // replacement: string (used literally) or function
  if (!new RegExp(re.source, re.flags.replace("g", "")).test(html)) throw new Error(`Template changed: nothing matches ${re}`);
  return html.replace(re, typeof replacement === "function" ? replacement : () => replacement);
};
const shell = read("index.html");

/* 4. Structured data ------------------------------------------------------------ */
function jsonLd(r, seo, pageUrl) {
  const site = `${origin}/`;
  const person = {
    "@type": "Person", "@id": `${site}#person`, name: SITE.name, url: site,
    image: `${origin}/assets/img/og-image.png`, jobTitle: JOBS[0].role, email: `mailto:${SITE.email}`,
    description: "Product and interaction designer focused on design systems, accessibility and digital products.",
    worksFor: { "@type": "Organization", name: JOBS[0].company },
    knowsAbout: ["Product design", "Interaction design", "UX design", "UI design", "Design systems", "Accessibility"],
    sameAs: SITE.social.map((s) => s.url),
  };
  const graph = [
    { "@type": "WebSite", "@id": `${site}#website`, url: site, name: SITE.name, inLanguage: "en", publisher: { "@id": person["@id"] } },
    person,
  ];
  const type = { home: "WebPage", projects: "CollectionPage", about: "ProfilePage", contact: "ContactPage" }[r.key] || "WebPage";
  const webpage = { "@type": type, "@id": `${pageUrl}#webpage`, url: pageUrl, name: seo.title, description: seo.description, inLanguage: "en", isPartOf: { "@id": `${site}#website` } };
  if (r.key === "about") webpage.mainEntity = { "@id": person["@id"] }; else webpage.about = { "@id": person["@id"] };
  graph.push(webpage);
  if (r.project) {
    graph.push({ "@type": "CreativeWork", "@id": `${pageUrl}#work`, name: `${r.project.name} — ${r.project.category}`, description: seo.description,
      genre: r.project.category, datePublished: String(r.project.year), inLanguage: "en", url: pageUrl,
      creator: { "@id": person["@id"] }, mainEntityOfPage: { "@id": `${pageUrl}#webpage` } });
  }
  if (r.key !== "home") {
    const crumbs = [["Home", site]];
    if (r.project || r.key === "projects") crumbs.push(["Projects", `${origin}/projects/`]);
    if (r.project) crumbs.push([r.project.name, pageUrl]);
    else if (r.key !== "projects") crumbs.push([r.key[0].toUpperCase() + r.key.slice(1), pageUrl]);
    graph.push({ "@type": "BreadcrumbList", itemListElement: crumbs.map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) });
  }
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }, null, 2);
}

/* 5. Build one page -------------------------------------------------------------- */
function buildPage(r, { notFound = false } = {}) {
  const pageUrl = `${origin}/${r.dir}`;
  const seo = notFound ? SITE.seo.notfound : r.project ? run(`projectSeo(PROJECTS.find((p) => p.slug === ${JSON.stringify(r.project.slug)}))`) : SITE.seo[r.page];
  const view = notFound ? run("views.notfound()") : r.project ? run(`projectView(PROJECTS.find((p) => p.slug === ${JSON.stringify(r.project.slug)}))`) : run(`views.${r.page}()`);
  const base = notFound ? "/" : "../".repeat(r.dir.split("/").filter(Boolean).length) || "./";
  let h = shell;

  h = swap(h, /<html lang="en" data-theme="dark">/, '<html lang="en" data-theme="dark" data-routing="path">');
  h = swap(h, /<meta charset="utf-8">/, `<meta charset="utf-8">\n  <base href="${base}">`); // lets every relative URL work from any depth or sub-folder
  h = swap(h, /<title>[\s\S]*?<\/title>/, `<title>${text(seo.title)}</title>`);
  h = swap(h, /<meta name="description" content="[^"]*">/, `<meta name="description" content="${attr(seo.description)}">`);
  for (const [p, v] of [["og:title", seo.title], ["og:description", seo.description], ["twitter:title", seo.title], ["twitter:description", seo.description]]) {
    h = swap(h, new RegExp(`<meta (?:property|name)="${p}" content="[^"]*">`), `<meta ${p.startsWith("og") ? "property" : "name"}="${p}" content="${attr(v)}">`);
  }
  h = swap(h, /(<meta (?:property="og:image"|name="twitter:image") content=")[^"]*(">)/g, (m, a, b) => `${a}${origin}/assets/img/og-image.png${b}`);
  if (notFound) {
    h = swap(h, /<meta name="robots" content="[^"]*">/, '<meta name="robots" content="noindex, follow">');
    h = swap(h, /\s*<link rel="canonical" href="[^"]*">/, "");
    h = swap(h, /\s*<meta property="og:url" content="[^"]*">/, "");
    h = swap(h, /\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/, "");
  } else {
    h = swap(h, /<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${pageUrl}">`);
    h = swap(h, /<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${pageUrl}">`);
    h = swap(h, /<script type="application\/ld\+json">[\s\S]*?<\/script>/, `<script type="application/ld+json">\n${jsonLd(r, seo, pageUrl)}\n  </script>`);
  }
  h = swap(h, /<\/head>/, '  <noscript><style>.reveal,.reveal-words .word>span{opacity:1!important;transform:none!important;filter:none!important}.tags{display:none}</style></noscript>\n</head>');

  // header: real links, current page, project counter
  const pageKey = notFound ? "" : r.page;
  h = swap(h, /<a class="nav-link( nav-cta)?" data-route="(\w+)" href="#\w+">/g, (m, cta = "", k) =>
    `<a class="nav-link${cta}${k === pageKey ? " is-active" : ""}" data-route="${k}"${k === pageKey ? ' aria-current="page"' : ""} href="${k === "home" ? "./" : k + "/"}">`);
  h = swap(h, /<a class="skip" href="#home"/, '<a class="skip" href="./"');
  h = swap(h, /<a class="logo" href="#home"/, '<a class="logo" href="./"');
  h = swap(h, /<sup class="count" id="project-count" aria-hidden="true"><\/sup><span class="sr-only" id="project-count-sr"><\/span>/,
    `<sup class="count" id="project-count" aria-hidden="true">${PROJECTS.length}</sup><span class="sr-only" id="project-count-sr"> (${PROJECTS.length} projects)</span>`);

  // content + footer
  h = swap(h, /<main id="app" tabindex="-1">[\s\S]*?<\/main>/, `<main id="app" tabindex="-1" data-route="${notFound ? "notfound" : r.key}">${view}</main>`);
  h = swap(h, /<div class="container footer-links" id="footer-links"><\/div>/, `<div class="container footer-links" id="footer-links">${run("footerHtml()")}</div>`);
  return h;
}

/* 6. Write everything -------------------------------------------------------------- */
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });
fs.cpSync(path.join(root, "assets"), path.join(dist, "assets"), { recursive: true });
fs.copyFileSync(path.join(root, "site.webmanifest"), path.join(dist, "site.webmanifest"));

for (const r of routes) {
  fs.mkdirSync(path.join(dist, r.dir), { recursive: true });
  fs.writeFileSync(path.join(dist, r.dir, "index.html"), buildPage(r));
}
fs.writeFileSync(path.join(dist, "404.html"), buildPage({ key: "notfound", page: "notfound", dir: "" }, { notFound: true }));

const priority = (r) => (r.key === "home" ? "1.0" : r.key === "projects" ? "0.9" : r.project ? "0.8" : "0.7");
fs.writeFileSync(path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  routes.map((r) => `  <url>\n    <loc>${origin}/${r.dir}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${priority(r)}</priority>\n  </url>`).join("\n") +
  `\n</urlset>\n`);
fs.writeFileSync(path.join(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`);

console.log(`Built ${routes.length} pages + 404.html → ${path.relative(process.cwd(), dist) || "dist"}  (origin: ${origin})`);
if (origin.includes("your-domain.com")) console.log("⚠  Set SITE.url in assets/js/data.js (or pass your domain as an argument) before publishing.");
