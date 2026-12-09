/* ==========================================================================
   Minimal 2D rigid-body physics (no dependencies)
   - A body is a rigid group of discs, so pills, rounded boxes and circles all
     collide through the same simple disc/disc test.
   - Sequential-impulse solver with friction, bounce and sleeping.
   - A soft "mouse spring" lets the pointer drag one body at a time.
   Units are CSS pixels and seconds, y points down.
   ========================================================================== */

const ITERATIONS = 8;     // solver passes per step
const SPRING_OMEGA = 22;  // stiffness of the drag spring (rad/s)
const MAX_SPEED = 1800;   // px/s, avoids tunnelling

class Body {
  constructor({ x, y, angle = 0, vx = 0, vy = 0, w = 0, discs, mass, inertia, restitution = 0.45, friction = 0.5 }) {
    Object.assign(this, { x, y, angle, vx, vy, w, restitution, friction });
    this.entered = false; // true once fully inside the box: only then the ceiling applies
    this.setShape(discs, mass, inertia);
  }

  /** discs: [{x, y, r}] in local space (relative to the body centre). */
  setShape(discs, mass, inertia) {
    this.discs = discs;
    this.invMass = 1 / mass;
    this.invInertia = 1 / inertia;
    this.radius = Math.max(...discs.map((d) => Math.hypot(d.x, d.y) + d.r)); // bounding circle
  }
}

class World {
  constructor(width, height, { gravity = 750 } = {}) { // low gravity = light, floaty feel
    this.width = width;
    this.height = height;
    this.top = 0; // ceiling: pills spawn above it, fall in, and can never leave again
    this.gravity = gravity;
    this.bodies = [];
    this.drag = null;
    this.sleeping = false; // the whole world rests when every body is calm
    this.rest = 0;         // seconds spent calm
  }

  add(body) { this.bodies.push(body); return body; }

  resize(width, height) {
    this.width = width;
    this.height = height;
    for (const b of this.bodies) {
      b.x = Math.min(Math.max(b.x, 0), width);
      b.y = Math.min(b.y, height);
    }
    this.wake();
  }

  wake() { this.sleeping = false; this.rest = 0; }

  /** True when nothing moves, so the render loop can stop. */
  get asleep() { return this.sleeping; }

  /* ---- pointer dragging ------------------------------------------------ */
  grab(body, x, y) {
    const c = Math.cos(body.angle), s = Math.sin(body.angle);
    const dx = x - body.x, dy = y - body.y;
    this.drag = { body, ax: c * dx + s * dy, ay: -s * dx + c * dy, tx: x, ty: y }; // anchor in local space
    this.wake();
  }

  moveDrag(x, y) {
    if (!this.drag) return;
    this.drag.tx = x;
    this.drag.ty = y;
    this.wake();
  }

  release() { this.drag = null; }

  applyDrag(dt) {
    const d = this.drag;
    if (!d) return;
    const b = d.body, c = Math.cos(b.angle), s = Math.sin(b.angle);
    const rx = c * d.ax - s * d.ay, ry = s * d.ax + c * d.ay;     // anchor offset in world space
    const m = 1 / b.invMass, k = m * SPRING_OMEGA ** 2, damp = 2 * m * SPRING_OMEGA;
    let fx = k * (d.tx - (b.x + rx)) - damp * (b.vx - b.w * ry);
    let fy = k * (d.ty - (b.y + ry)) - damp * (b.vy + b.w * rx);
    const max = m * 12000, len = Math.hypot(fx, fy);
    if (len > max) { fx *= max / len; fy *= max / len; }
    b.vx += fx * dt * b.invMass;
    b.vy += fy * dt * b.invMass;
    b.w += (rx * fy - ry * fx) * dt * b.invInertia;
  }

  /* ---- simulation step ------------------------------------------------- */
  step(dt) {
    if (this.sleeping) return;
    const bodies = this.bodies;
    for (const b of bodies) {
      if (!(this.drag && this.drag.body === b)) b.vy += this.gravity * dt; // held bodies ignore gravity
      b.vx /= 1 + 0.4 * dt; // a little air drag keeps the fall soft
      b.vy /= 1 + 0.4 * dt;
      b.w /= 1 + 0.8 * dt;
    }
    this.applyDrag(dt);

    const contacts = [];
    for (const b of bodies) {
      b.world = this.worldDiscs(b);
      if (!b.entered && b.world.every((d) => d.y - d.r >= this.top)) b.entered = true;
    }
    for (const b of bodies) this.wallContacts(b, contacts);
    for (let i = 0; i < bodies.length; i++)
      for (let j = i + 1; j < bodies.length; j++) this.pairContacts(bodies[i], bodies[j], contacts);
    this.solve(contacts, dt);

    for (const b of bodies) {
      const speed = Math.hypot(b.vx, b.vy);
      if (speed > MAX_SPEED) { b.vx *= MAX_SPEED / speed; b.vy *= MAX_SPEED / speed; }
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.angle += b.w * dt;
      this.keepInside(b);
    }
    this.updateSleep(dt);
  }

  /** Hard guarantee: after every step no disc is outside the box. */
  keepInside(b) {
    const c = Math.cos(b.angle), s = Math.sin(b.angle);
    let left = 0, right = 0, top = 0, floor = 0;
    for (const d of b.discs) {
      const x = b.x + c * d.x - s * d.y, y = b.y + s * d.x + c * d.y;
      left = Math.max(left, d.r - x);
      right = Math.max(right, x + d.r - this.width);
      floor = Math.max(floor, y + d.r - this.height);
      if (b.entered) top = Math.max(top, this.top - (y - d.r));
    }
    b.x += left - right;
    b.y += top - floor;
    if ((left > 0 && b.vx < 0) || (right > 0 && b.vx > 0)) b.vx = 0;
    if ((floor > 0 && b.vy > 0) || (top > 0 && b.vy < 0)) b.vy = 0;
  }

  worldDiscs(b) {
    const c = Math.cos(b.angle), s = Math.sin(b.angle);
    return b.discs.map((d) => ({ x: b.x + c * d.x - s * d.y, y: b.y + s * d.x + c * d.y, r: d.r }));
  }

  /* ---- collision detection --------------------------------------------- */
  // A contact's normal points from body `a` to body `b` (b = null for the walls).
  contact(a, b, nx, ny, px, py, pen) { return { a, b, nx, ny, px, py, pen, accN: 0, accT: 0 }; }

  wallContacts(b, out) {
    const { width: W, height: H, top } = this;
    for (const d of b.world) {
      if (d.y + d.r > H) out.push(this.contact(b, null, 0, 1, d.x, H, d.y + d.r - H));
      if (b.entered && d.y - d.r < top) out.push(this.contact(b, null, 0, -1, d.x, top, top - (d.y - d.r)));
      if (d.x - d.r < 0) out.push(this.contact(b, null, -1, 0, 0, d.y, d.r - d.x));
      if (d.x + d.r > W) out.push(this.contact(b, null, 1, 0, W, d.y, d.x + d.r - W));
    }
  }

  pairContacts(a, b, out) {
    const dx = b.x - a.x, dy = b.y - a.y, R = a.radius + b.radius;
    if (dx * dx + dy * dy > R * R) return; // bounding circles apart
    for (const p of a.world) {
      for (const q of b.world) {
        const ex = q.x - p.x, ey = q.y - p.y, rr = p.r + q.r, d2 = ex * ex + ey * ey;
        if (d2 >= rr * rr) continue;
        const d = Math.sqrt(d2);
        const nx = d > 1e-6 ? ex / d : 0, ny = d > 1e-6 ? ey / d : -1, pen = rr - d;
        out.push(this.contact(a, b, nx, ny, p.x + nx * (p.r - pen / 2), p.y + ny * (p.r - pen / 2), pen));
      }
    }
  }

  /* ---- solver ----------------------------------------------------------- */
  relVel(c, dx, dy) { // velocity of b relative to a at the contact point, along (dx, dy)
    const { a, b } = c;
    let vx = -(a.vx - a.w * c.ray), vy = -(a.vy + a.w * c.rax);
    if (b) { vx += b.vx - b.w * c.rby; vy += b.vy + b.w * c.rbx; }
    return vx * dx + vy * dy;
  }

  effMass(c, dx, dy) {
    const { a, b } = c, ca = c.rax * dy - c.ray * dx;
    let k = a.invMass + a.invInertia * ca * ca;
    if (b) { const cb = c.rbx * dy - c.rby * dx; k += b.invMass + b.invInertia * cb * cb; }
    return k;
  }

  impulse(c, px, py) {
    const { a, b } = c;
    a.vx -= px * a.invMass;
    a.vy -= py * a.invMass;
    a.w -= a.invInertia * (c.rax * py - c.ray * px);
    if (b) {
      b.vx += px * b.invMass;
      b.vy += py * b.invMass;
      b.w += b.invInertia * (c.rbx * py - c.rby * px);
    }
  }

  solve(contacts, dt) {
    for (const c of contacts) {
      const { a, b } = c;
      c.rax = c.px - a.x; c.ray = c.py - a.y;
      if (b) { c.rbx = c.px - b.x; c.rby = c.py - b.y; }
      c.kn = this.effMass(c, c.nx, c.ny);
      c.kt = this.effMass(c, -c.ny, c.nx);
      c.mu = Math.sqrt(a.friction * (b ? b.friction : a.friction));
      const vn = this.relVel(c, c.nx, c.ny);
      const e = Math.sqrt(a.restitution * (b ? b.restitution : a.restitution));
      const bounce = vn < -120 ? -e * vn : 0;                              // ignore tiny impacts
      const bias = Math.min(600, (0.2 / dt) * Math.max(c.pen - 0.5, 0));   // push out of overlap
      c.target = Math.max(bounce, bias);
    }
    for (let it = 0; it < ITERATIONS; it++) {
      for (const c of contacts) {
        let l = (c.target - this.relVel(c, c.nx, c.ny)) / c.kn;            // normal impulse
        const accN = Math.max(c.accN + l, 0);
        l = accN - c.accN; c.accN = accN;
        this.impulse(c, c.nx * l, c.ny * l);

        const tx = -c.ny, ty = c.nx, max = c.mu * c.accN;                  // friction impulse
        let lt = -this.relVel(c, tx, ty) / c.kt;
        const accT = Math.min(Math.max(c.accT + lt, -max), max);
        lt = accT - c.accT; c.accT = accT;
        this.impulse(c, tx * lt, ty * lt);
      }
    }
  }

  /* ---- sleeping --------------------------------------------------------- */
  updateSleep(dt) {
    const calm = this.bodies.every((b) => b.vx ** 2 + b.vy ** 2 < 400 && Math.abs(b.w) < 0.3);
    this.rest = calm && !this.drag ? this.rest + dt : 0;
    if (this.rest > 0.4) {
      this.sleeping = true;
      for (const b of this.bodies) b.vx = b.vy = b.w = 0;
    }
  }
}
