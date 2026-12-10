/* ==========================================================================
   Akio Orestes — views (templates)
   Pure functions that turn data.js into HTML strings. They never touch the DOM,
   so the same code runs in the browser (main.js) and in Node (scripts/build.mjs,
   which pre-renders every page for search engines).
   ========================================================================== */

const PAGES = ["home", "projects", "about", "contact"];

/* "hash": links look like #projects (development and the single-file preview).
   "path": real URLs like projects/memento/ (the dist build sets this). */
let ROUTING = "hash";

/** Internal link for a page ("home", "projects", "about", "contact") or a project slug. */
const url = (key) => {
  if (ROUTING === "hash") return `#${key}`;
  if (key === "home") return "./";
  return PAGES.includes(key) ? `${key}/` : `projects/${key}/`;
};

/* ---------- Icons ---------------------------------------------------------- */

const brand = (path) => `<svg class="brand-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`;
const ICONS = {
  linkedin: brand("M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"),
  medium: brand("M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z"),
  github: brand("M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"),
  mail: `<svg class="brand-icon is-line" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m3.5 7.5 8.5 6.5 8.5-6.5"/></svg>`,
  arrow: `<svg class="arrow-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>`,
};

/* ---------- Template helpers ----------------------------------------------- */

/** Wraps each word so it can reveal one after the other. */
const words = (text, offset = 0) =>
  text.split(" ").map((w, i) => `<span class="word"><span style="--i:${i + offset}">${w}</span></span>`).join(" ");

/* ---------- Project covers (colour tiles that replace the photos) ---------- */

const hexToRgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const mix = (hex, target, t) =>
  "#" + hexToRgb(hex).map((v, i) => Math.round(v + (target[i] - v) * t).toString(16).padStart(2, "0")).join("");

/**
 * Colour tile for a project, with no text. Variant 0 is the main image: the project
 * colour on the left, softly lighter to the right. Variants 1-5 are gradients of it.
 * alt = "" marks the cover as decorative.
 */
function cover(p, variant = 0, ratio = "16/9", alt, extra = "") {
  const shade = (target, t) => mix(p.color, target, t);
  const label = alt === undefined ? `${p.name} project image` : alt;
  const a11y = label ? `role="img" aria-label="${label}"` : `aria-hidden="true"`;
  const vars = `--c:${p.color};--c-soft:${shade([255, 255, 255], 0.14)};--c-hi:${shade([255, 255, 255], 0.22)};--c-lo:${shade([0, 0, 0], 0.2)};--r:${ratio}`;
  return `<div class="cover v${variant} ${extra}" ${a11y} style="${vars}"></div>`;
}

/** Image slot i of a case study: 0-3 are full width, 4-5 form the final pair. */
const figure = (p, i) => cover(p, i, i > 3 ? "21/20" : "16/9", `${p.name} project image ${i + 1}`, "reveal");

/* ---------- Components ------------------------------------------------------ */

const projectCard = (p) => `
  <a class="project-card reveal" href="${url(p.slug)}">
    <div class="card-head"><b>${p.name}</b><span>${p.category}</span></div>
    <div class="card-media">${cover(p, 0, "16/9", "")}<span class="card-view" aria-hidden="true">VIEW</span></div>
  </a>`;

const projectRow = (p) => `
  <a class="project-row" href="${url(p.slug)}">
    <div class="row-main">
      <b class="row-name">${p.name}</b>
      <span class="row-cat">${p.category}</span>
      <span class="row-year">${p.year}</span>
      <span class="row-role">${SITE.role}</span>
      <span class="row-go"><span class="row-go-text">VIEW</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg></span>
    </div>
    <div class="row-preview"><div>${cover(p, 0, "21/9", "")}</div></div>
  </a>`;

/** Work experience entry, with the company's round logo. */
const job = (j) => `
  <article class="job reveal">
    <img class="job-logo" src="${j.logo}" alt="" width="48" height="48" loading="lazy">
    <div><h2>${j.company}</h2><em>${j.role}</em>${j.text.map((t) => `<p>${t}</p>`).join("")}</div>
    <span class="job-period">${j.period}</span>
  </article>`;

const caseBlock = ({ heading, text }) =>
  `<div class="case"><h2 class="reveal">${heading}</h2><p class="reveal">${text}</p></div>`;

const TAG_ICONS = {
  asterisk: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9" stroke-width="3"/></svg>`,
  arrow: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5v17M5 13.5l7 7 7-7" stroke-width="1.8"/></svg>`,
};

const tag = (t) => {
  if (t.kind === "circle") return `<div class="tag tag-circle" data-kind="circle">${TAG_ICONS[t.icon]}</div>`;
  if (t.kind === "tall") return `<div class="tag tag-tall" data-kind="tall"><span class="tag-in${t.flip ? " flip" : ""}">${t.text}${t.dot ? '<i class="dot"></i>' : ""}</span></div>`;
  return `<div class="tag tag-pill" data-kind="pill">${t.text}</div>`;
};

const TOPICS = ["Hiring", "Collaboration or project", "Just saying hi!"];

const contactForm = () => `
  <form class="form" id="contact-form" action="${SITE.formEndpoint.replace("/ajax/", "/")}" method="POST">
    <input type="hidden" name="_subject" value="New message from the portfolio">
    <input type="hidden" name="_template" value="table">
    <input type="hidden" name="_captcha" value="false">
    <fieldset class="topics">
      <legend>What’s it about?</legend>
      <div class="chips">${TOPICS.map((t, i) => `<label class="chip"><input type="radio" name="topic" value="${t}"${i === 0 ? " checked" : ""}><span>${t}</span></label>`).join("")}</div>
    </fieldset>
    <label class="field"><small>Name</small><input name="name" required autocomplete="name" placeholder="Your name"></label>
    <label class="field"><small>Email</small><input name="email" type="email" required autocomplete="email" placeholder="you@email.com"></label>
    <label class="field"><small>Message</small><textarea name="message" rows="4" required placeholder="Tell me more about your idea, project or opportunity"></textarea></label>
    <input class="sr-only" name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true">
    <div class="form-actions">
      <button class="button" type="submit"><span class="button-label">Send message</span>${ICONS.arrow}</button>
      <p class="form-status" role="status" aria-live="polite"></p>
    </div>
  </form>`;

/* ---------- Pages ----------------------------------------------------------- */

const views = {
  home: () => `
    <section class="container tags-wrap"><div class="tags" aria-hidden="true">${TAGS.map(tag).join("")}</div></section>
    <section class="container hero">
      <h1 class="sr-only">${SITE.name}, product and interaction designer</h1>
      <p class="lead">${SITE.intro}</p>
    </section>
    <section class="container works-head">
      <h2 class="section-title reveal-words">${words("Selected")}<br>${words("Works.", 1)}</h2>
      <a class="see-all reveal" href="${url("projects")}">See all <span class="arrow" aria-hidden="true">↗</span></a>
    </section>
    <div class="works-grid-wrap"><div class="container">
      <div class="works-grid">${PROJECTS.slice(0, 6).map(projectCard).join("")}</div>
    </div></div>`,

  projects: () => `
    <section class="page-title"><div class="container"><h1 class="display reveal-words">${words("Projects")}</h1></div></section>
    <div class="container"><div class="project-list">${PROJECTS.map(projectRow).join("")}</div></div>`,

  about: () => `
    <section class="container about-intro"><h1 class="display reveal-words">${words("About Me.")}</h1></section>
    <div class="about-body"><div class="about-grid">
      <aside class="about-aside reveal">
        <div class="aside-block"><small>Experience</small><b>2019-Now</b></div>
        <div class="aside-block"><small>Software</small><ul>${SITE.software.map((s) => `<li>${s}</li>`).join("")}</ul></div>
      </aside>
      <div class="jobs">${JOBS.map(job).join("")}</div>
    </div></div>`,

  contact: () => `
    <section class="page-title"><div class="container"><h1 class="display reveal-words">${words("Contact me")}</h1></div></section>
    <section class="container contact">
      <div class="contact-info reveal">
        <p class="availability"><span class="pulse" aria-hidden="true"></span>Available for new projects</p>
        <p class="contact-lead">${SITE.contactLead}</p>
        <a class="contact-mail" href="mailto:${SITE.email}">${SITE.email}${ICONS.arrow}</a>
        <ul class="social-list" aria-label="Social networks">${SITE.social.map((s) =>
          `<li><a class="social" href="${s.url}" target="_blank" rel="noopener">${ICONS[s.icon]}<span>${s.name}</span><span class="sr-only">(opens in a new tab)</span></a></li>`).join("")}</ul>
      </div>
      <div class="contact-form reveal" id="contact-box">${contactForm()}</div>
    </section>`,

  notfound: () => `
    <section class="page-title"><div class="container"><h1 class="display">Page not found</h1></div></section>
    <section class="container contact">
      <div class="contact-info">
        <p class="contact-lead">The page you’re looking for doesn’t exist or has moved.</p>
        <a class="button" href="${url("home")}"><span class="button-label">Back to home</span></a>
      </div>
    </section>`,
};

/** Case-study page. Same template for every project. */
const projectView = (p) => `
  <article>
    <section class="project-head"><div class="container"><h1 class="display reveal-words">${words(p.title)}</h1></div></section>
    <div class="container project-body">
      <div class="meta-row">
        <dl class="meta">${[["Date", p.year], ["Category", p.category], ["Client", p.name], ["Project Duration", p.duration], ["Project Role", SITE.role]]
          .map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join("")}</dl>
        <a class="visit" href="${SITE.visitUrl}" target="_blank" rel="noopener">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9s1.3-6.4 3.8-9z"/></svg>
          Visit <span aria-hidden="true">↗</span><span class="sr-only">(opens in a new tab)</span>
        </a>
      </div>
      ${p.sections.map((s, i) => figure(p, i) + caseBlock(s)).join("")}
      <div class="pair">${figure(p, 4)}${figure(p, 5)}</div>
    </div>
  </article>`;

/* ---------- Footer ---------------------------------------------------------- */

function footerHtml() {
  const link = (href, icon, text, external = true) =>
    `<a class="underline" href="${href}"${external ? ' target="_blank" rel="noopener"' : ""}>${ICONS[icon]}<span>${text}</span> <span class="arrow" aria-hidden="true">↗</span>${external ? '<span class="sr-only">(opens in a new tab)</span>' : ""}</a>`;
  return `<a class="underline" href="${url("home")}">© ${SITE.name}</a>` +
    SITE.social.map((s) => link(s.url, s.icon, s.name)).join("") +
    link(`mailto:${SITE.email}`, "mail", "Email", false);
}

/* ---------- SEO text for a case study --------------------------------------- */

/** Case-study meta: first lines of the first section, cut at a word boundary. */
const projectSeo = (p) => {
  const text = p.sections[0].text;
  return {
    title: `${p.name} — ${p.category} case study | ${SITE.name}`,
    description: text.length > 155 ? text.slice(0, 155).replace(/\s+\S*$/, "") + "…" : text,
  };
};
