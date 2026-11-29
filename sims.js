/* Interactive reels: small simulations you can drag and tune */
(function () {
  const { C, E, clamp, lerp } = TF;
  const D2R = Math.PI / 180;
  function stageCanvas(el) {
    const cv = document.createElement("canvas"); cv.style.cssText = "position:absolute;inset:0;width:100%;height:100%;touch-action:none"; el.appendChild(cv);
    const ctx = cv.getContext("2d");
    const fit = () => { const r = el.getBoundingClientRect(); const d = Math.min(2, devicePixelRatio || 1); cv.width = Math.max(2, r.width * d); cv.height = Math.max(2, r.height * d); const s = cv.width / TF.W; ctx.setTransform(s, 0, 0, s, 0, 0); };
    fit(); const g = new TF.G(ctx);
    const toLogical = (e) => { const r = cv.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * TF.W, ((e.clientY - r.top) / r.height) * TF.H]; };
    return { cv, ctx, g, fit, toLogical };
  }
  function ui(el) { const d = document.createElement("div"); d.className = "sim-ui"; el.appendChild(d); return d; }
  function slider(box, label, min, max, step, val, fmt, on) {
    const l = document.createElement("label"); const s = document.createElement("span"); s.textContent = label;
    const r = document.createElement("input"); r.type = "range"; r.min = min; r.max = max; r.step = step; r.value = val; r.id = "sim-" + label.replace(/\W/g, "");
    const o = document.createElement("output"); o.textContent = fmt(val);
    r.addEventListener("input", () => { o.textContent = fmt(+r.value); on(+r.value); });
    r.addEventListener("pointerdown", (e) => e.stopPropagation());
    l.appendChild(s); l.appendChild(r); l.appendChild(o); box.appendChild(l); return r;
  }
  function buttons(box, list) { const d = document.createElement("div"); d.className = "sbtns"; list.forEach(([t, fn]) => { const b = document.createElement("button"); b.textContent = t; b.addEventListener("click", (e) => { e.stopPropagation(); fn(b); }); d.appendChild(b); }); box.appendChild(d); return d; }
  function loop(fn) { let on = true, last = performance.now(); const f = (now) => { if (!on) return; const dt = Math.min(0.05, (now - last) / 1000); last = now; fn(dt, now / 1000); requestAnimationFrame(f); }; requestAnimationFrame(f); return () => (on = false); }
  function head(g, kicker, title) { g.text(kicker, 70, 150, { font: "mono", size: 30, weight: 600, color: g.acc, spacing: 3, upper: true }); g.text("INTERACTIVE", 1010, 150, { font: "mono", size: 26, weight: 700, color: C.faint, align: "right", spacing: 3 }); g.text(title, 70, 270, { font: "display", size: 76, weight: 800, upper: true, maxW: 940, lh: 78 }); }

  // ===== PID arm tuner =====
  TF.sim({
    id: "sim-pid-arm", title: "Tune an arm yourself", topic: "controls", hook: "Drag the gains. Watch it sag, overshoot, or settle.", level: 2,
    mount(el, api) {
      const S = stageCanvas(el); const g = S.g; g.acc = api.acc; const box = ui(el);
      let kp = 6, ki = 0, kd = 0.4, ff = false, sp = 60 * D2R, th = 0, w = 0, I = 0, prevE = 0, hist = [], t = 0;
      slider(box, "kP", 0, 20, 0.1, kp, (v) => v.toFixed(1), (v) => (kp = v));
      slider(box, "kI", 0, 20, 0.1, ki, (v) => v.toFixed(1), (v) => (ki = v));
      slider(box, "kD", 0, 2, 0.02, kd, (v) => v.toFixed(2), (v) => (kd = v));
      buttons(box, [["New target", () => { sp = (20 + Math.random() * 100) * D2R; I = 0; }], ["Gravity FF: off", (b) => { ff = !ff; b.textContent = "Gravity FF: " + (ff ? "on" : "off"); }], ["Reset", () => { th = 0; w = 0; I = 0; hist = []; }]]);
      const stop = loop((dt) => {
        for (let i = 0; i < 4; i++) {
          const h = dt / 4, e = sp - th; I = clamp(I + e * h, -3, 3); const de = (e - prevE) / h; prevE = e;
          let u = kp * e + ki * I + kd * de + (ff ? 2.0 * Math.cos(th) : 0); u = clamp(u, -12, 12);
          const acc = (u * 9 - 4 * w - 18 * Math.cos(th)); w += acc * h; th += w * h; t += h;
        }
        hist.push([t, th / D2R]); if (hist.length > 360) hist.shift();
        g.bg(); head(g, "Controls · try it", "Tune the arm");
        const px = 300, py = 760, L = 330;
        g.line(px, py, px + Math.cos(-sp) * (L + 40), py + Math.sin(-sp) * (L + 40), { color: C.faint, w: 3, dash: [10, 10] });
        g.line(px, py, px + Math.cos(-th) * L, py + Math.sin(-th) * L, { color: C.line, w: 26 }); g.circle(px, py, 30, { fill: "#0A1220", stroke: C.ink, w: 6 });
        g.circle(px + Math.cos(-th) * L, py + Math.sin(-th) * L, 22, { fill: g.acc, glow: 16 });
        g.text((th / D2R).toFixed(1) + "°", 740, 560, { font: "display", size: 90, weight: 800 }); g.text("target " + (sp / D2R).toFixed(0) + "°", 740, 620, { font: "mono", size: 30, color: C.dim });
        const m = g.axes(110, 900, 860, 230, { xr: [Math.max(0, t - 6), Math.max(6, t)], yr: [-20, 160] });
        g.line(110, m.y(sp / D2R), 970, m.y(sp / D2R), { color: C.faint, w: 2, dash: [8, 8] });
        g.poly(hist.map(([a, b]) => [m.x(a), m.y(clamp(b, -20, 160))]), { stroke: g.acc, w: 5 });
        const err = Math.abs(sp - th) / D2R; g.label(err < 1.5 && Math.abs(w) < 0.05 ? "settled ✓" : ff ? "feedforward on" : "P sags under gravity", 540, 1190, { align: "center", color: err < 1.5 ? C.good : g.acc });
      });
      const ro = new ResizeObserver(() => S.fit()); ro.observe(el);
      return { destroy() { stop(); ro.disconnect(); } };
    },
  });

  // ===== Ackermann =====
  TF.sim({
    id: "sim-ackermann", title: "Steer it: Ackermann vs parallel", topic: "vehicles", hook: "Drag the steering and see where the turning centers land.", level: 2,
    mount(el, api) {
      const S = stageCanvas(el); const g = S.g; g.acc = api.acc; const box = ui(el);
      let steer = 25, ack = true, wb = 420, tr = 300;
      slider(box, "steer", 0, 45, 0.5, steer, (v) => v.toFixed(1) + "°", (v) => (steer = v));
      slider(box, "track", 200, 380, 5, tr, (v) => (v / 4).toFixed(0) + " cm", (v) => (tr = v));
      buttons(box, [["Mode: Ackermann", (b) => { ack = !ack; b.textContent = "Mode: " + (ack ? "Ackermann" : "parallel"); }]]);
      const stop = loop(() => {
        g.bg(); head(g, "Vehicle dynamics · try it", "Find the turning center");
        const cx = 640, fy = 640, ry = fy + wb, xi = cx - tr / 2, xo = cx + tr / 2;
        // inner angle = steer; outer from Ackermann or same
        const di = Math.max(0.5, steer) * D2R; const R = wb / Math.tan(di) + tr / 2; // R to vehicle centerline at rear axle
        const dout = ack ? Math.atan(wb / (R + tr / 2)) : di;
        g.rect(cx - tr / 2 + 30, fy - 60, tr - 60, wb + 120, { fill: "rgba(159,195,234,0.06)", stroke: C.line, w: 3, r: 30 });
        const wheel = (x, y, a) => { const c = g.ctx; c.save(); c.translate(x, y); c.rotate(-a); g.rect(-20, -48, 40, 96, { fill: "#1A2A44", stroke: C.ink, w: 4, r: 8 }); c.restore(); };
        wheel(xi, fy, di); wheel(xo, fy, dout); wheel(xi, ry, 0); wheel(xo, ry, 0);
        const ray = (x0, d, col) => { const s = (ry - fy) / Math.sin(d); const x1 = x0 - Math.cos(d) * s; g.line(x0, fy, x1, ry, { color: col, w: 4, dash: [12, 10] }); return x1; };
        g.line(0, ry, xo, ry, { color: C.dim, w: 3, dash: [6, 10] });
        const a = ray(xi, di, g.acc), b = ray(xo, dout, ack ? g.acc : C.bad);
        g.circle(clamp(a, 10, 1070), ry, 16, { fill: g.acc }); g.circle(clamp(b, 10, 1070), ry, 16, { fill: ack ? g.acc : C.bad });
        g.text("inner " + (di / D2R).toFixed(1) + "°   outer " + (dout / D2R).toFixed(1) + "°", 70, 1150, { font: "mono", size: 34, color: C.ink });
        const miss = Math.abs(a - b); g.label(miss < 3 ? "one turning center ✓" : "centers miss by " + (miss / 4).toFixed(0) + " cm: scrub", 70, 1215, { color: miss < 3 ? C.good : C.bad });
      });
      const ro = new ResizeObserver(() => S.fit()); ro.observe(el);
      return { destroy() { stop(); ro.disconnect(); } };
    },
  });

  // ===== Keyboard matrix =====
  TF.sim({
    id: "sim-matrix", title: "Make a ghost key", topic: "keyboards", hook: "Tap three corners of a rectangle. Then add diodes.", level: 2,
    mount(el, api) {
      const S = stageCanvas(el); const g = S.g; g.acc = api.acc; const box = ui(el);
      const N = 4; const pressed = new Set(); let diodes = false;
      buttons(box, [["Diodes: off", (b) => { diodes = !diodes; b.textContent = "Diodes: " + (diodes ? "on" : "off"); }], ["Clear keys", () => pressed.clear()]]);
      const x0 = 290, y0 = 500, s = 165;
      S.cv.addEventListener("pointerdown", (e) => {
        const [x, y] = S.toLogical(e); const c = Math.round((x - x0) / s), r = Math.round((y - y0) / s);
        if (r >= 0 && r < N && c >= 0 && c < N && Math.abs(x - (x0 + c * s)) < 75 && Math.abs(y - (y0 + r * s)) < 75) { const k = r * N + c; pressed.has(k) ? pressed.delete(k) : pressed.add(k); e.stopPropagation(); }
      });
      function scan() {
        // Without diodes: connected components through pressed switches between rows and columns
        const read = new Set();
        for (let r = 0; r < N; r++) {
          if (diodes) { for (let c = 0; c < N; c++) if (pressed.has(r * N + c)) read.add(r * N + c); continue; }
          const rows = new Set([r]), cols = new Set(); let grew = true;
          while (grew) { grew = false; pressed.forEach((k) => { const rr = Math.floor(k / N), cc = k % N; if (rows.has(rr) && !cols.has(cc)) { cols.add(cc); grew = true; } if (cols.has(cc) && !rows.has(rr)) { rows.add(rr); grew = true; } }); }
          cols.forEach((c) => read.add(r * N + c));
        }
        return read;
      }
      const stop = loop((dt, now) => {
        g.bg(); head(g, "Keyboards · try it", "Make a ghost key");
        const read = scan();
        for (let r = 0; r < N; r++) g.line(x0 - 90, y0 + r * s, x0 + (N - 1) * s + 90, y0 + r * s, { color: C.faint, w: 5 });
        for (let c = 0; c < N; c++) g.line(x0 + c * s, y0 - 90, x0 + c * s, y0 + (N - 1) * s + 90, { color: C.faint, w: 5 });
        for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
          const k = r * N + c, p = pressed.has(k), rd = read.has(k), ghost = rd && !p;
          g.rect(x0 + c * s - 62, y0 + r * s - 62, 124, 124, { fill: ghost ? "rgba(255,106,106,0.35)" : p ? "rgba(183,156,255,0.4)" : "#16243A", stroke: ghost ? C.bad : p ? g.acc : C.line, w: 4, r: 16, glow: ghost ? 20 : 0 });
          if (ghost) g.text("👻", x0 + c * s, y0 + r * s + 18, { font: "body", size: 52, align: "center" });
          if (diodes) { const dx = x0 + c * s + 80, dy = y0 + r * s; g.poly([[dx - 14, dy - 12], [dx - 14, dy + 12], [dx + 10, dy]], { fill: C.warn, close: true }); }
        }
        const ghosts = [...read].filter((k) => !pressed.has(k)).length;
        g.text("pressed " + pressed.size + "   reported " + read.size, 70, 1150, { font: "mono", size: 34 });
        g.label(ghosts ? ghosts + " ghost key" + (ghosts > 1 ? "s" : "") + ": current sneaks backwards" : pressed.size >= 3 ? "no ghosts ✓" : "tap three corners of a rectangle", 70, 1215, { color: ghosts ? C.bad : C.good });
      });
      const ro = new ResizeObserver(() => S.fit()); ro.observe(el);
      return { destroy() { stop(); ro.disconnect(); } };
    },
  });

  // ===== Swerve joystick =====
  TF.sim({
    id: "sim-swerve", title: "Drive a swerve base", topic: "frc", hook: "Drag to translate, slide to spin. Watch each module pick its own angle.", level: 2,
    mount(el, api) {
      const S = stageCanvas(el); const g = S.g; g.acc = api.acc; const box = ui(el);
      let vx = 0, vy = -0.6, w = 0.4, ang = [0, 0, 0, 0], drag = false, rot = 0, pos = [540, 820];
      slider(box, "spin", -1, 1, 0.01, w, (v) => v.toFixed(2), (v) => (w = v));
      buttons(box, [["Field-centric: off", (b) => { S.fc = !S.fc; b.textContent = "Field-centric: " + (S.fc ? "on" : "off"); }], ["Center", () => { pos = [540, 820]; rot = 0; }]]);
      const pad = [540, 1220], R = 120;
      const setPad = (e) => { const [x, y] = S.toLogical(e); let dx = (x - pad[0]) / R, dy = (y - pad[1]) / R; const m = Math.hypot(dx, dy); if (m > 1) { dx /= m; dy /= m; } vx = dx; vy = dy; };
      S.cv.addEventListener("pointerdown", (e) => { const [x, y] = S.toLogical(e); if (Math.hypot(x - pad[0], y - pad[1]) < R * 1.6) { drag = true; setPad(e); S.cv.setPointerCapture(e.pointerId); e.stopPropagation(); } });
      S.cv.addEventListener("pointermove", (e) => drag && setPad(e));
      S.cv.addEventListener("pointerup", () => { drag = false; vx = 0; vy = 0; });
      const stop = loop((dt) => {
        // field-centric: rotate command into robot frame
        let cx = vx, cy = vy; if (S.fc) { const c = Math.cos(-rot), s = Math.sin(-rot); [cx, cy] = [cx * c - cy * s, cx * s + cy * c]; }
        rot += w * dt * 1.5; const cr = Math.cos(rot), sr = Math.sin(rot);
        const wx = S.fc ? vx : vx * cr - vy * sr, wy = S.fc ? vy : vx * sr + vy * cr;
        pos[0] = clamp(pos[0] + wx * 240 * dt, 200, 880); pos[1] = clamp(pos[1] + wy * 240 * dt, 480, 960);
        g.bg(); head(g, "FRC · try it", "Drive a swerve base");
        const c = g.ctx; c.save(); c.translate(pos[0], pos[1]); c.rotate(rot);
        g.rect(-150, -150, 300, 300, { fill: "rgba(159,195,234,0.06)", stroke: C.line, w: 4, r: 22 }); g.arrow(0, 40, 0, -60, { color: C.dim, w: 3, head: 14 });
        [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([mx, my], i) => {
          const x = mx * 110, y = my * 110; const mvx = cx + my * w, mvy = cy - mx * w; const sp = Math.hypot(mvx, mvy);
          if (sp > 0.02) ang[i] = Math.atan2(mvy, mvx) + Math.PI / 2;
          c.save(); c.translate(x, y); c.rotate(ang[i]); g.rect(-18, -34, 36, 68, { fill: "#1A2A44", stroke: sp > 0.02 ? g.acc : C.ink, w: 4, r: 6 }); c.restore();
          if (sp > 0.02) g.arrow(x, y, x + mvx * 90, y + mvy * 90, { color: g.acc, w: 5, head: 16 });
        });
        c.restore();
        g.circle(pad[0], pad[1], R, { stroke: C.line, w: 4, fill: "rgba(159,195,234,0.05)" }); g.circle(pad[0] + vx * R, pad[1] + vy * R, 46, { fill: g.acc, glow: 18 });
        g.text("drag", pad[0], pad[1] + R + 60, { font: "mono", size: 28, color: C.dim, align: "center" });
      });
      const ro = new ResizeObserver(() => S.fit()); ro.observe(el);
      return { destroy() { stop(); ro.disconnect(); } };
    },
  });

  // ===== Flywheel burst =====
  TF.sim({
    id: "sim-flywheel", title: "Size a shooter flywheel", topic: "frc", hook: "Change mass and rpm. See how much each shot costs.", level: 2,
    mount(el, api) {
      const S = stageCanvas(el); const g = S.g; g.acc = api.acc; const box = ui(el);
      let mass = 0.9, rpm = 6000, rad = 2, shots = [];
      slider(box, "mass kg", 0.1, 2, 0.05, mass, (v) => v.toFixed(2), (v) => (mass = v));
      slider(box, "rpm", 2000, 7000, 100, rpm, (v) => v.toFixed(0), (v) => (rpm = v));
      slider(box, "radius in", 1, 3, 0.1, rad, (v) => v.toFixed(1), (v) => (rad = v));
      const stop = loop((dt, now) => {
        const r = rad * 0.0254, I = 2 * 0.5 * mass * r * r, wv = (rpm * 2 * Math.PI) / 60, E0 = 0.5 * I * wv * wv;
        const shotE = 0.5 * 0.227 * 12 * 12 * 1.15; // ball KE plus ~15% spin and losses
        g.bg(); head(g, "Shooter design · try it", "Energy per shot");
        g.gear(300, 760, 70 + rad * 40, 1, now * rpm * 0.002, { stroke: g.acc, fill: "rgba(255,138,61,0.10)" }); g.circle(300, 760, 70 + rad * 40, { stroke: g.acc, w: 6 });
        g.text(E0.toFixed(0) + " J", 560, 720, { font: "display", size: 120, weight: 800 }); g.text("stored in two wheels", 560, 780, { font: "mono", size: 28, color: C.dim });
        g.text((100 * shotE / E0).toFixed(1) + "% per shot", 560, 880, { font: "display", size: 64, weight: 800, color: shotE / E0 > 0.08 ? C.bad : C.good });
        // burst chart: 6 shots, 60 ms motor recovery assumed partial
        const m = g.axes(110, 960, 860, 220, { xr: [0, 6], yr: [0, rpm * 1.05], xl: "shots", yl: "rpm" });
        let wcur = wv, pts = [[0, rpm]];
        for (let i = 1; i <= 6; i++) { const e = Math.max(0, 0.5 * I * wcur * wcur - shotE); wcur = Math.sqrt((2 * e) / I); wcur = Math.min(wv, wcur + (wv - wcur) * 0.25); pts.push([i, (wcur * 60) / (2 * Math.PI)]); }
        g.poly(pts.map(([a, b]) => [m.x(a), m.y(b)]), { stroke: g.acc, w: 6 }); pts.forEach(([a, b]) => g.circle(m.x(a), m.y(b), 9, { fill: g.acc }));
        g.label("after 6 quick shots: " + pts[6][1].toFixed(0) + " rpm", 70, 1270, {});
      });
      const ro = new ResizeObserver(() => S.fit()); ro.observe(el);
      return { destroy() { stop(); ro.disconnect(); } };
    },
  });
})();

/* More sims */
(function () {
  const { C, E, clamp, lerp } = TF;
  const D2R = Math.PI / 180;
  function stageCanvas(el) {
    const cv = document.createElement("canvas"); cv.style.cssText = "position:absolute;inset:0;width:100%;height:100%;touch-action:none"; el.appendChild(cv);
    const ctx = cv.getContext("2d");
    const fit = () => { const r = el.getBoundingClientRect(); const d = Math.min(2, devicePixelRatio || 1); cv.width = Math.max(2, r.width * d); cv.height = Math.max(2, r.height * d); const s = cv.width / TF.W; ctx.setTransform(s, 0, 0, s, 0, 0); };
    fit(); const g = new TF.G(ctx);
    const toLogical = (e) => { const r = cv.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * TF.W, ((e.clientY - r.top) / r.height) * TF.H]; };
    return { cv, ctx, g, fit, toLogical };
  }
  function ui(el) { const d = document.createElement("div"); d.className = "sim-ui"; el.appendChild(d); return d; }
  function slider(box, label, min, max, step, val, fmt, on) {
    const l = document.createElement("label"); const s = document.createElement("span"); s.textContent = label;
    const r = document.createElement("input"); r.type = "range"; r.min = min; r.max = max; r.step = step; r.value = val; r.id = "sim2-" + label.replace(/\W/g, "");
    const o = document.createElement("output"); o.textContent = fmt(val);
    r.addEventListener("input", () => { o.textContent = fmt(+r.value); on(+r.value); }); r.addEventListener("pointerdown", (e) => e.stopPropagation());
    l.appendChild(s); l.appendChild(r); l.appendChild(o); box.appendChild(l); return r;
  }
  function buttons(box, list) { const d = document.createElement("div"); d.className = "sbtns"; list.forEach(([t, fn]) => { const b = document.createElement("button"); b.textContent = t; b.addEventListener("click", (e) => { e.stopPropagation(); fn(b); }); d.appendChild(b); }); box.appendChild(d); return d; }
  function loop(fn) { let on = true, last = performance.now(); const f = (now) => { if (!on) return; const dt = Math.min(0.05, (now - last) / 1000); last = now; fn(dt, now / 1000); requestAnimationFrame(f); }; requestAnimationFrame(f); return () => (on = false); }
  function head(g, kicker, title) { g.text(kicker, 70, 150, { font: "mono", size: 30, weight: 600, color: g.acc, spacing: 3, upper: true }); g.text("INTERACTIVE", 1010, 150, { font: "mono", size: 26, weight: 700, color: C.faint, align: "right", spacing: 3 }); g.text(title, 70, 270, { font: "display", size: 76, weight: 800, upper: true, maxW: 940, lh: 78 }); }

  // ===== Balance the pendulum (game) =====
  TF.sim({
    id: "sim-pendulum-game", title: "Balance the pendulum yourself", topic: "controls", hook: "Drag the cart. Feel why your stepper couldn't keep up.", level: 2,
    mount(el, api) {
      const S = stageCanvas(el); const g = S.g; g.acc = api.acc; const box = ui(el);
      let L = 0.5, x = 540, xv = 0, th = 0.05, w = 0, target = 540, drag = false, best = 0, alive = 0, lag = 0, hist = [];
      slider(box, "length m", 0.2, 1.2, 0.05, L, (v) => v.toFixed(2), (v) => (L = v));
      slider(box, "lag ms", 0, 150, 5, lag, (v) => v.toFixed(0), (v) => (lag = v));
      buttons(box, [["Restart", () => { th = 0.05; w = 0; alive = 0; }]]);
      S.cv.addEventListener("pointerdown", (e) => { drag = true; target = S.toLogical(e)[0]; S.cv.setPointerCapture(e.pointerId); e.stopPropagation(); });
      S.cv.addEventListener("pointermove", (e) => { if (drag) target = S.toLogical(e)[0]; });
      S.cv.addEventListener("pointerup", () => (drag = false));
      const stop = loop((dt, now) => {
        hist.push([now, target]); while (hist.length && hist[0][0] < now - lag / 1000 - 0.001) hist.shift();
        const cmd = lag ? hist[0][1] : target;
        const ax = clamp((cmd - x) * 60 - xv * 14, -9000, 9000); xv += ax * dt; x = clamp(x + xv * dt, 120, 960);
        const axm = ax / 1000; // px/s² → m/s² (1000 px ≈ 1 m)
        const fallen = Math.abs(th) > 1.2;
        if (!fallen) { const alpha = (9.81 * Math.sin(th) - axm * Math.cos(th)) / (L * 0.75); w += alpha * dt; th += w * dt; alive += dt; best = Math.max(best, alive); }
        g.bg(); head(g, "Controls · game", "Keep it upright");
        const by = 1050, len = 300 + L * 300;
        g.line(100, by + 40, 980, by + 40, { color: C.faint, w: 6 });
        g.rect(x - 90, by - 10, 180, 60, { fill: "#1A2A44", stroke: C.ink, w: 4, r: 10 });
        const tx = x + Math.sin(th) * len, ty = by - Math.cos(th) * len;
        g.line(x, by, tx, ty, { color: fallen ? C.bad : C.line, w: 16 }); g.circle(tx, ty, 30, { fill: fallen ? C.bad : g.acc, glow: 16 });
        g.text(alive.toFixed(1) + " s", 70, 470, { font: "display", size: 96, weight: 800, color: fallen ? C.bad : C.ink });
        g.text("best " + best.toFixed(1) + " s   ·   τ ≈ " + (Math.sqrt(L * 0.75 / 9.81) * 1000).toFixed(0) + " ms", 70, 530, { font: "mono", size: 30, color: C.dim });
        g.label(fallen ? "fell — tap Restart" : drag ? "steer the cart under it" : "drag anywhere to move the cart", 540, 1180, { align: "center", color: fallen ? C.bad : g.acc });
      });
      const ro = new ResizeObserver(() => S.fit()); ro.observe(el);
      return { destroy() { stop(); ro.disconnect(); } };
    },
  });

  // ===== Tipping sandbox =====
  TF.sim({
    id: "sim-tipping", title: "Raise the elevator, slam the brakes", topic: "frc", hook: "Find the deceleration where your robot tips.", level: 2,
    mount(el, api) {
      const S = stageCanvas(el); const g = S.g; g.acc = api.acc; const box = ui(el);
      let hgt = 0.3, dec = 4, base = 0.28, tilt = 0, tw = 0, braking = false, tBr = 0;
      slider(box, "CG height m", 0.15, 1.0, 0.01, hgt, (v) => v.toFixed(2), (v) => (hgt = v));
      slider(box, "brake m/s²", 1, 12, 0.1, dec, (v) => v.toFixed(1), (v) => (dec = v));
      slider(box, "CG→wheel m", 0.15, 0.4, 0.01, base, (v) => v.toFixed(2), (v) => (base = v));
      buttons(box, [["Brake!", () => { braking = true; tBr = 0; tilt = 0; tw = 0; }]]);
      const stop = loop((dt) => {
        const lim = 9.81 * base / hgt; const tips = dec > lim;
        if (braking) { tBr += dt; const a = tBr < 0.6 ? dec : 0; const torque = a * hgt * Math.cos(tilt) - 9.81 * (base * Math.cos(tilt) - hgt * Math.sin(tilt)); if (tilt > 0 || torque > 0) { tw += torque * 3 * dt; tilt = Math.max(0, tilt + tw * dt); } if (tilt > 1.3) tilt = 1.3; if (tBr > 2.5) { braking = false; } }
        else { tilt *= 0.9; tw = 0; }
        g.bg(); head(g, "Robot design · try it", "When does it tip?");
        const px = 760, py = 1060, s = 500; const c = g.ctx; c.save(); c.translate(px, py); c.rotate(tilt);
        g.rect(-base * s * 2, -70, base * s * 2, 70, { fill: "#1A2A44", stroke: C.line, w: 4, r: 10 });
        g.rect(-base * s - 20, -70 - hgt * s * 1.6, 40, hgt * s * 1.6, { fill: "rgba(255,138,61,0.25)", stroke: g.acc, w: 3 });
        g.circle(-base * s, -hgt * s, 18, { fill: C.ink }); c.restore(); g.circle(px, py, 12, { fill: C.warn });
        g.line(80, py + 2, 1000, py + 2, { color: C.faint, w: 4 });
        g.text("limit " + lim.toFixed(1) + " m/s²", 70, 520, { font: "display", size: 72, weight: 800, color: tips ? C.bad : C.good });
        g.text("a_max = g · d / h", 70, 580, { font: "mono", size: 30, color: C.dim });
        g.label(tips ? "this brake tips the robot" : "safe at this braking", 540, 1180, { align: "center", color: tips ? C.bad : C.good });
      });
      const ro = new ResizeObserver(() => S.fit()); ro.observe(el);
      return { destroy() { stop(); ro.disconnect(); } };
    },
  });

  // ===== Kalman tuner =====
  TF.sim({
    id: "sim-kalman", title: "Tune a Kalman filter", topic: "controls", hook: "Trust the sensor more, or the model more. Watch the estimate change.", level: 3,
    mount(el, api) {
      const S = stageCanvas(el); const g = S.g; g.acc = api.acc; const box = ui(el);
      let noise = 0.5, Q = 0.01, R = 0.25, seed = 1;
      slider(box, "sensor noise", 0.05, 1.2, 0.05, noise, (v) => v.toFixed(2), (v) => (noise = v));
      slider(box, "trust model", 0, 1, 0.01, 0.5, (v) => (v * 100).toFixed(0) + "%", (v) => { Q = Math.pow(10, -3.5 + 3 * (1 - v)); });
      buttons(box, [["New data", () => (seed = Math.floor(Math.random() * 1e6))]]);
      const stop = loop((dt, now) => {
        const r = TF.rand(seed); const pts = []; let est = 0, P = 1, err = 0;
        for (let i = 0; i <= 120; i++) { const t = i / 40; const x = Math.sin(t * 1.3) + 0.3 * t; const z = x + (r() - 0.5) * 2 * noise; R = noise * noise / 3;
          if (i) { est += (Math.sin(t * 1.3) - Math.sin((t - 0.025) * 1.3)) + 0.3 * 0.025; P += Q; } const Kg = P / (P + R); est += Kg * (z - est); P *= 1 - Kg; err += Math.abs(est - x); pts.push([t, x, z, est]); }
        g.bg(); head(g, "Estimation · try it", "Model vs sensor");
        const m = g.axes(110, 440, 860, 620, { xr: [0, 3], yr: [-1.6, 2.6] });
        pts.forEach((q) => g.circle(m.x(q[0]), m.y(q[2]), 5, { fill: "#FFC24D", alpha: 0.5 }));
        g.poly(pts.map((q) => [m.x(q[0]), m.y(q[1])]), { stroke: C.faint, w: 3, dash: [8, 8] });
        g.poly(pts.map((q) => [m.x(q[0]), m.y(q[3])]), { stroke: g.acc, w: 6, glow: 10 });
        g.text("avg error " + (err / pts.length).toFixed(3), 70, 1150, { font: "mono", size: 34 });
        g.label("dashed = truth · dots = sensor · line = estimate", 70, 1215, {});
      });
      const ro = new ResizeObserver(() => S.fit()); ro.observe(el);
      return { destroy() { stop(); ro.disconnect(); } };
    },
  });
})();
