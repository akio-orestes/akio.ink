/* ==========================================================================
   Akio Orestes — portfolio runtime
   Router, SEO tags, theme, mobile menu, contact form. The HTML itself comes from
   views.js. Needs data.js, views.js, physics.js and tags.js to be loaded first.

   Two routing modes (see ROUTING in views.js):
   - hash (default): #projects, #memento … used while developing and in the preview.
   - path: real URLs (projects/memento/). The dist build marks <html data-routing="path">
     and ships every page pre-rendered, so the content is also there for search engines.
   ========================================================================== */

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
const app = $("#app");
const root = document.documentElement;
ROUTING = root.dataset.routing === "path" ? "path" : "hash";

/* ---------- SEO: tab title, description and social-card tags ---------------- */

function applySeo({ title, description }) {
  document.title = title;
  const set = (selector, value) => { const el = $(selector); if (el) el.setAttribute("content", value); };
  set('meta[name="description"]', description);
  set('meta[property="og:title"]', title);
  set('meta[property="og:description"]', description);
  set('meta[name="twitter:title"]', title);
  set('meta[name="twitter:description"]', description);
}

/* ---------- Projects list: calm hover preview ------------------------------ */
/* The preview opens in the page flow, which moves the rows below it. To keep the
   page predictable:
   - only a real mouse movement over a row opens it (after a short pause), so scrolling
     with the wheel never opens or closes anything;
   - only the row under the pointer reacts; the side margins are not part of the list;
   - when the row that opens is below one that closes, the scroll position follows the
     layout change, so the row stays under the pointer instead of sliding away. */

function initProjectList(list) {
  let open = null, timer = 0, raf = 0, lastX = -999, lastY = -999;

  function holdSteady(row) {
    cancelAnimationFrame(raf);
    const docTop = () => row.getBoundingClientRect().top + window.scrollY;
    const start = docTop(), until = performance.now() + 650;
    let applied = 0;
    const tick = () => {
      const shift = docTop() - start;        // how far the row was pushed by layout changes (not by the user's scroll)
      if (Math.abs(shift - applied) >= 0.5) { window.scrollBy(0, shift - applied); applied = shift; }
      if (performance.now() < until && open === row) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  }

  function setOpen(row) {
    if (row === open) return;
    if (open) open.classList.remove("is-open");
    open = row;
    list.classList.toggle("has-open", Boolean(row));
    if (row) { row.classList.add("is-open"); holdSteady(row); }
  }

  const onMove = (e) => {
    if (e.pointerType !== "mouse") return;
    if (Math.hypot(e.clientX - lastX, e.clientY - lastY) < 3) return; // browsers re-fire the last position after a scroll: ignore it
    lastX = e.clientX; lastY = e.clientY;
    const row = e.target.closest(".project-row");
    clearTimeout(timer);
    if (row !== open) timer = setTimeout(() => setOpen(row), 110);
  };
  const onLeave = () => { clearTimeout(timer); timer = setTimeout(() => setOpen(null), 220); };

  list.addEventListener("pointermove", onMove);
  list.addEventListener("pointerleave", onLeave);
  return () => { clearTimeout(timer); cancelAnimationFrame(raf); };
}

/* ---------- Router --------------------------------------------------------- */

/** "home", "projects", "about", "contact" or a project slug, from the current URL. */
function currentKey() {
  if (ROUTING === "hash") return location.hash.slice(1) || "home";
  const base = new URL(document.baseURI).pathname;                       // "/" or "/portfolio/"
  const path = location.pathname.slice(base.length).replace(/\/$/, ""); // "projects/memento"
  return path.startsWith("projects/") ? path.slice("projects/".length) : path || "home";
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); observer.unobserve(e.target); }
  });
}, { threshold: 0.12 });

let renders = 0;
let stopTags = null; // cleans up the Home tags physics when leaving the page
let stopList = null; // same for the Projects list hover

function render() {
  if (stopTags) { stopTags(); stopTags = null; }
  if (stopList) { stopList(); stopList = null; }
  const key = currentKey();
  const project = PROJECTS.find((p) => p.slug === key);
  const page = project ? "projects" : PAGES.includes(key) ? key : ROUTING === "path" ? "notfound" : "home";

  // On the first load of a pre-rendered page the markup is already there: just attach behaviour.
  const hydrating = renders === 0 && app.dataset.route === key && app.children.length > 0;
  if (!hydrating) {
    app.innerHTML = project ? projectView(project) : views[page]();
    app.style.animation = "none"; void app.offsetWidth; app.style.animation = "";
    scrollTo(0, 0);
  }
  app.dataset.route = key;
  setMenu(false);

  applySeo(project ? projectSeo(project) : SITE.seo[page]);
  $$(".nav-link").forEach((a) => {
    const active = a.dataset.route === page;
    a.classList.toggle("is-active", active);
    active ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current");
  });
  $$(".reveal, .reveal-words", app).forEach((el) => observer.observe(el));
  const tagsBox = $(".tags", app);
  if (tagsBox) stopTags = initTags(tagsBox);
  const projectList = $(".project-list", app);
  if (projectList) stopList = initProjectList(projectList);
  if (++renders > 1) app.focus({ preventScroll: true }); // move focus to the new page
}

if (ROUTING === "hash") {
  window.addEventListener("hashchange", render);
} else {
  // Real URLs: handle internal links without a full page load.
  const basePath = new URL(document.baseURI).pathname;
  document.addEventListener("click", (e) => {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest("a[href]");
    if (!a || a.target || a.hasAttribute("download") || a.origin !== location.origin || !a.pathname.startsWith(basePath)) return;
    e.preventDefault();
    if (a.href !== location.href) history.pushState({}, "", a.href);
    render();
  });
  window.addEventListener("popstate", render);
}

/* ---------- Theme ---------------------------------------------------------- */

const THEME_COLORS = { dark: "#2b2b2b", light: "#d9d7d1" }; // browser UI colour on phones

function setTheme(theme) {
  root.dataset.theme = theme;
  const meta = $('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", THEME_COLORS[theme]);
  $$("[data-theme-btn]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.themeBtn === theme)));
  try { localStorage.setItem("akio-theme", theme); } catch (e) { /* storage unavailable */ }
}
try { const saved = localStorage.getItem("akio-theme"); if (saved) setTheme(saved); } catch (e) { /* ignore */ }
$$("[data-theme-btn]").forEach((b) => b.addEventListener("click", () => setTheme(b.dataset.themeBtn)));

/* ---------- Mobile / tablet menu ------------------------------------------ */

const menuBtn = $(".menu-btn");
const isMenuOpen = () => menuBtn.getAttribute("aria-expanded") === "true";

function setMenu(open) {
  document.body.classList.toggle("menu-open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}
menuBtn.addEventListener("click", () => setMenu(!isMenuOpen()));
document.addEventListener("click", (e) => { if (!e.target.closest(".main-nav")) setMenu(false); });
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && isMenuOpen()) { setMenu(false); menuBtn.focus(); }
});
matchMedia("(min-width: 1200px)").addEventListener("change", () => setMenu(false));

/* ---------- Contact form ---------------------------------------------------- */
/* Sent with fetch to SITE.formEndpoint (FormSubmit), which e-mails SITE.email.
   If the request fails the visitor gets a ready-to-send mailto: link instead. */

const mailtoFallback = (d) =>
  `mailto:${SITE.email}?subject=${encodeURIComponent(`Portfolio contact (${d.topic}) — ${d.name}`)}&body=${encodeURIComponent(`${d.message}\n\n${d.name} · ${d.email}`)}`;

function showSent(d) {
  const box = $("#contact-box");
  box.innerHTML = `
    <div class="sent">
      <span class="sent-check"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>
      <h2 tabindex="-1"></h2>
      <p></p>
      <button class="button" type="button" data-again><span class="button-label">Send another message</span></button>
    </div>`;
  $("h2", box).textContent = `Thanks, ${d.name}.`;
  $("p", box).textContent = `Your message is on its way. I’ll reply to ${d.email} soon.`;
  $("h2", box).focus();
}

app.addEventListener("click", (e) => {
  if (e.target.closest("[data-again]")) { $("#contact-box").innerHTML = contactForm(); $("#contact-form input[name=name]").focus(); }
});

app.addEventListener("submit", async (e) => {
  if (e.target.id !== "contact-form") return;
  e.preventDefault();
  const form = e.target;
  const d = Object.fromEntries(new FormData(form));
  if (d._honey) return showSent(d); // hidden field filled in: it's a bot, pretend it worked

  const button = $("button[type=submit]", form), label = $(".button-label", button), status = $(".form-status", form);
  button.disabled = true;
  label.textContent = "Sending…";
  status.textContent = "";
  const timer = new AbortController();
  const timeout = setTimeout(() => timer.abort(), 12000);
  try {
    const res = await fetch(SITE.formEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        name: d.name, email: d.email, topic: d.topic, message: d.message,
        _subject: `Portfolio contact (${d.topic}) — ${d.name}`, _template: "table", _captcha: "false",
      }),
      signal: timer.signal,
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || String(json.success) !== "true") throw new Error(json.message || res.statusText);
    showSent(d);
  } catch (err) {
    button.disabled = false;
    label.textContent = "Send message";
    status.innerHTML = `Couldn’t send your message right now. <a class="underline" href="${mailtoFallback(d)}">Send it from your email app</a> instead.`;
  } finally {
    clearTimeout(timeout);
  }
});

/* ---------- Init ------------------------------------------------------------ */

const footerLinks = $("#footer-links");
if (!footerLinks.children.length) footerLinks.innerHTML = footerHtml(); // already there in pre-rendered pages
$("#skip-link").addEventListener("click", (e) => { e.preventDefault(); app.focus(); });
$("#project-count").textContent = PROJECTS.length; // always reflects the number of projects
$("#project-count-sr").textContent = ` (${PROJECTS.length} projects)`;
render();
