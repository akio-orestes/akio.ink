/* ==========================================================================
   Tags playground (Home)
   Draggable pills that drop from the top, bounce and pile up at the bottom.
   Needs physics.js. Usage: const stop = initTags(boxElement); stop() to clean up.
   Responsive: the pills scale with the box width (--s) and the world is
   resized with it. Respects prefers-reduced-motion (pre-settled pile).
   ========================================================================== */

function initTags(box) {
  const STEP = 1 / 120; // fixed physics step
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const world = new World(box.clientWidth, box.clientHeight);
  const items = [...box.querySelectorAll(".tag")].map((el) => ({ el, kind: el.dataset.kind, body: null, w: 0, h: 0, shape: null }));
  let raf = 0, last = 0, acc = 0, z = 1, started = false, dead = false;

  /* ---- collision shape for each kind of tag ------------------------------ */
  function shapeFor(kind, w, h) {
    const discs = [];
    let area;
    if (kind === "circle") {
      discs.push({ x: 0, y: 0, r: w / 2 });
      area = Math.PI * (w / 2) ** 2;
    } else if (kind === "pill") { // fully rounded: a row of overlapping discs
      const r = h / 2, half = w / 2 - r, n = Math.max(2, Math.ceil((half * 2) / (r * 0.5)) + 1);
      for (let i = 0; i < n; i++) discs.push({ x: -half + (2 * half * i) / (n - 1), y: 0, r });
      area = w * h - (4 - Math.PI) * r * r;
    } else { // "tall": rounded rectangle, corner radius matches the CSS (0.23 × width)
      const r = w * 0.23, ix = w / 2 - r, iy = h / 2 - r;
      const nx = Math.ceil((ix * 2) / (r * 0.7)) + 1, ny = Math.ceil((iy * 2) / (r * 0.7)) + 1;
      for (let i = 0; i < nx; i++)
        for (let j = 0; j < ny; j++) discs.push({ x: -ix + (2 * ix * i) / (nx - 1), y: -iy + (2 * iy * j) / (ny - 1), r });
      area = w * h - (4 - Math.PI) * r * r;
    }
    const mass = area / 100; // arbitrary units: only ratios matter
    const inertia = kind === "circle" ? (mass * (w / 2) ** 2) / 2 : (mass * (w * w + h * h)) / 12;
    return { discs, mass, inertia };
  }

  /* ---- sizing: scale pills with the box, measure them, rebuild shapes ----- */
  // phone 0.72 → tablet ~0.95 → desktop 1
  const scaleFor = (W) => (W <= 400 ? 0.72 : W <= 800 ? 0.72 + ((W - 400) / 400) * 0.23 : Math.min(1, 0.95 + ((W - 800) / 360) * 0.05));
  function layout() {
    const W = box.clientWidth, H = box.clientHeight;
    box.style.setProperty("--s", scaleFor(W));
    world.resize(W, H);
    for (const it of items) {
      it.w = it.el.offsetWidth;
      it.h = it.el.offsetHeight;
      if (!it.w || !it.h) continue;
      it.shape = shapeFor(it.kind, it.w, it.h);
      if (it.body) it.body.setShape(it.shape.discs, it.shape.mass, it.shape.inertia);
    }
  }

  /* ---- start: drop the pills one after another ---------------------------- */
  function spawn() {
    const order = items.map((_, i) => i).sort(() => Math.random() - 0.5); // random horizontal slots
    items.forEach((it, i) => {
      if (!it.shape) return;
      it.body = world.add(new Body({
        x: world.width * (0.08 + 0.84 * ((order[i] + 0.5) / items.length)),
        y: -it.h - i * 85,
        angle: (Math.random() - 0.5) * 1.2,
        vx: (Math.random() - 0.5) * 120,
        w: (Math.random() - 0.5) * 4,
        ...it.shape,
      }));
    });
    box.classList.add("is-ready");
    if (reduced) { for (let i = 0; i < 1000; i++) world.step(STEP); render(); } // already settled, no motion
    else wake();
  }

  function render() {
    for (const it of items) {
      if (!it.body) continue;
      const b = it.body;
      it.el.style.transform = `translate(${(b.x - it.w / 2).toFixed(2)}px, ${(b.y - it.h / 2).toFixed(2)}px) rotate(${b.angle.toFixed(4)}rad)`;
    }
    box.dataset.state = world.asleep ? "resting" : "moving";
  }

  function frame(t) {
    raf = 0;
    if (dead) return;
    acc += Math.min(0.05, (t - last) / 1000);
    last = t;
    for (let n = 0; acc >= STEP && n < 6; n++, acc -= STEP) world.step(STEP);
    render();
    if (!world.asleep) raf = requestAnimationFrame(frame);
  }

  function wake() { // (re)start the render loop
    if (raf || dead) return;
    last = performance.now();
    acc = 0;
    raf = requestAnimationFrame(frame);
  }

  /* ---- pointer dragging --------------------------------------------------- */
  const point = (e) => {
    const r = box.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  items.forEach((it) => {
    const { el } = it;
    el.addEventListener("pointerdown", (e) => {
      if (!it.body || e.button > 0) return;
      e.preventDefault();
      el.setPointerCapture(e.pointerId);
      el.classList.add("is-dragging");
      el.style.zIndex = ++z;
      const p = point(e);
      world.grab(it.body, p.x, p.y);
      wake();
    });
    el.addEventListener("pointermove", (e) => {
      if (!el.hasPointerCapture(e.pointerId)) return;
      const p = point(e);
      world.moveDrag(p.x, p.y);
      wake();
    });
    const drop = () => { el.classList.remove("is-dragging"); world.release(); wake(); };
    el.addEventListener("pointerup", drop);
    el.addEventListener("pointercancel", drop);
  });

  /* ---- lifecycle ----------------------------------------------------------- */
  layout();
  const resizer = new ResizeObserver(() => { layout(); if (started) { render(); wake(); } });
  resizer.observe(box);
  if (document.fonts) document.fonts.ready.then(() => { if (!dead) { layout(); if (started) { render(); wake(); } } });

  const viewer = new IntersectionObserver(([entry]) => { // start when the box is on screen
    if (entry.isIntersecting && !started) { started = true; viewer.disconnect(); spawn(); }
  }, { threshold: 0.2 });
  viewer.observe(box);

  return function stop() {
    dead = true;
    cancelAnimationFrame(raf);
    resizer.disconnect();
    viewer.disconnect();
  };
}
