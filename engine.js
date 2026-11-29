/* TechFeed reel engine
   One canvas renderer for every Claude-made reel. Logical frame is 1080x1920 (9:16).
   Live mode: plays in the feed with captions and optional voice.
   Render mode: deterministic frame-by-frame drawing for MP4 export. */
(function () {
  const W = 1080, H = 1920;
  const TF = (window.TF = window.TF || {});
  TF.W = W; TF.H = H;
  TF.ENGINE_REV = "2"; // bump when reel visuals change, so the render pipeline re-renders
  TF.reels = TF.reels || [];
  TF.sims = TF.sims || [];
  TF.clips = TF.clips || [];
  TF.media = TF.media || {};
  TF.notes = TF.notes || {};
  TF.note = (id, o) => { TF.notes[id] = Object.assign(TF.notes[id] || {}, o); };

  // ---------- palette ----------
  const C = {
    bg0: "#0A1220", bg1: "#0F1B2E", grid: "rgba(150,190,255,0.055)", gridMajor: "rgba(150,190,255,0.10)",
    ink: "#EAF2FF", dim: "#8FA3BF", faint: "#4A5D78", line: "#9FC3EA", panel: "rgba(20,34,56,0.82)",
    good: "#47D7A6", bad: "#FF6A6A", warn: "#FFC24D",
  };
  const TOPIC = {
    frc:        { label: "FRC",              accent: "#FF8A3D" },
    mechanisms: { label: "Mechanisms",       accent: "#FF8A3D" },
    controls:   { label: "Controls",         accent: "#4FD1FF" },
    vehicles:   { label: "Vehicle dynamics", accent: "#FFC24D" },
    motors:     { label: "Motors & power",   accent: "#FFD166" },
    drones:     { label: "Drones & flight",  accent: "#7CC8FF" },
    making:     { label: "Making",           accent: "#FF6B4A" },
    cad:        { label: "CAD & sim",        accent: "#5BE0C6" },
    electronics:{ label: "Electronics",      accent: "#34D3B4" },
    keyboards:  { label: "Keyboards",        accent: "#B79CFF" },
    computers:  { label: "Computers",        accent: "#FF6FB5" },
    chips:      { label: "Chips",            accent: "#FF7AC8" },
    ai:         { label: "AI",               accent: "#A79BFF" },
    software:   { label: "Software",         accent: "#8AB4FF" },
    math:       { label: "Math",             accent: "#F5D06F" },
    space:      { label: "Space",            accent: "#CFE3FF" },
    news:       { label: "News",             accent: "#FF5A6E" },
    robots:     { label: "Robots",           accent: "#FF9F68" },
    physics:    { label: "Physics",          accent: "#9EE6FF" },
  };
  TF.C = C; TF.TOPIC = TOPIC;
  TF.accent = (topic) => (TOPIC[topic] || TOPIC.news).accent;

  const FONT = {
    display: '"Barlow Condensed", "Arial Narrow", "Helvetica Neue", sans-serif',
    body: '"Barlow", "Helvetica Neue", Arial, sans-serif',
    mono: '"JetBrains Mono", "SFMono-Regular", Menlo, monospace',
  };
  TF.FONT = FONT;
  TF.fontsReady = (async () => {
    try {
      if (!document.fonts) return;
      await Promise.race([
        Promise.all([
          document.fonts.load('800 100px "Barlow Condensed"'), document.fonts.load('600 100px "Barlow Condensed"'),
          document.fonts.load('500 40px "Barlow"'), document.fonts.load('700 40px "Barlow"'),
          document.fonts.load('500 30px "JetBrains Mono"'),
        ]),
        new Promise((r) => setTimeout(r, 3500)),
      ]);
    } catch (e) {}
  })();

  // ---------- math helpers ----------
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const lerp = (a, b, t) => a + (b - a) * t;
  const seg = (p, a, b) => clamp((p - a) / (b - a));
  const E = {
    lin: (t) => t,
    out: (t) => 1 - Math.pow(1 - clamp(t), 3),
    in: (t) => Math.pow(clamp(t), 3),
    inOut: (t) => { t = clamp(t); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; },
    back: (t) => { t = clamp(t); const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); },
    spring: (t) => { t = clamp(t); return 1 - Math.cos(t * 4.5 * Math.PI) * Math.exp(-t * 6); },
    sine: (t) => 0.5 - 0.5 * Math.cos(Math.PI * clamp(t)),
  };
  TF.clamp = clamp; TF.lerp = lerp; TF.seg = seg; TF.E = E;
  // deterministic pseudo-random
  TF.rand = function (seed) { let s = seed >>> 0 || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); };

  // ---------- graphics wrapper ----------
  function G(ctx) {
    this.ctx = ctx; this.W = W; this.H = H; this.acc = "#FF8A3D"; this.C = C; this.E = E;
    this.clamp = clamp; this.lerp = lerp; this.seg = seg; this.T = 0;
  }
  const gp = G.prototype;
  gp.bg = function () {
    const c = this.ctx;
    const gr = c.createLinearGradient(0, 0, 0, H);
    gr.addColorStop(0, C.bg1); gr.addColorStop(1, C.bg0);
    c.fillStyle = gr; c.fillRect(0, 0, W, H);
    c.lineWidth = 1;
    for (let x = 0; x <= W; x += 60) { c.strokeStyle = x % 300 === 0 ? C.gridMajor : C.grid; c.beginPath(); c.moveTo(x + 0.5, 0); c.lineTo(x + 0.5, H); c.stroke(); }
    for (let y = 0; y <= H; y += 60) { c.strokeStyle = y % 300 === 0 ? C.gridMajor : C.grid; c.beginPath(); c.moveTo(0, y + 0.5); c.lineTo(W, y + 0.5); c.stroke(); }
    // vignette
    const vg = c.createRadialGradient(W / 2, H * 0.42, H * 0.2, W / 2, H * 0.5, H * 0.75);
    vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(0,0,0,0.45)");
    c.fillStyle = vg; c.fillRect(0, 0, W, H);
  };
  gp.alpha = function (a) { this.ctx.globalAlpha = clamp(a); };
  gp.save = function () { this.ctx.save(); };
  gp.restore = function () { this.ctx.restore(); };
  gp.font = function (o) {
    const f = o.font || "display";
    const size = o.size || 60;
    const weight = o.weight || (f === "display" ? 700 : f === "mono" ? 500 : 500);
    return `${o.italic ? "italic " : ""}${weight} ${size}px ${FONT[f] || f}`;
  };
  gp.measure = function (s, o = {}) { this.ctx.font = this.font(o); return this.ctx.measureText(s).width; };
  gp.wrap = function (s, maxW, o = {}) {
    this.ctx.font = this.font(o);
    const words = String(s).split(/\s+/); const lines = []; let cur = "";
    for (const w of words) {
      if (w === "\\n") { lines.push(cur); cur = ""; continue; }
      const test = cur ? cur + " " + w : w;
      if (this.ctx.measureText(test).width > maxW && cur) { lines.push(cur); cur = w; } else cur = test;
    }
    if (cur) lines.push(cur);
    return lines;
  };
  // text(str, x, y, opts) -> returns bottom y. opts: size, weight, font, color, align, base, maxW, lh, alpha, spacing, upper
  gp.text = function (s, x, y, o = {}) {
    const c = this.ctx; c.save();
    if (o.alpha != null) c.globalAlpha *= clamp(o.alpha);
    c.font = this.font(o); c.fillStyle = o.color || C.ink; c.textAlign = o.align || "left"; c.textBaseline = o.base || "alphabetic";
    if (o.spacing) try { c.letterSpacing = o.spacing + "px"; } catch (e) {}
    let str = o.upper ? String(s).toUpperCase() : String(s);
    const size = o.size || 60, lh = o.lh || size * 1.12;
    const lines = o.maxW ? this.wrap(str, o.maxW, o) : str.split("\n");
    if (o.shadow) { c.shadowColor = o.shadow; c.shadowBlur = o.blur || 24; }
    lines.forEach((ln, i) => {
      if (o.stroke) { c.strokeStyle = o.stroke; c.lineWidth = o.strokeW || 8; c.lineJoin = "round"; c.strokeText(ln, x, y + i * lh); }
      c.fillText(ln, x, y + i * lh);
    });
    c.restore();
    return y + (lines.length - 1) * lh;
  };
  // typed text reveal: shows first n chars by progress
  gp.type = function (s, x, y, p, o = {}) { const n = Math.floor(String(s).length * clamp(p)); return this.text(String(s).slice(0, n), x, y, o); };
  gp.line = function (x1, y1, x2, y2, o = {}) {
    const c = this.ctx; c.save(); if (o.alpha != null) c.globalAlpha *= clamp(o.alpha);
    c.strokeStyle = o.color || C.line; c.lineWidth = o.w || 4; c.lineCap = o.cap || "round";
    if (o.dash) c.setLineDash(o.dash);
    if (o.glow) { c.shadowColor = o.color || C.line; c.shadowBlur = o.glow; }
    const t = o.p == null ? 1 : clamp(o.p);
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(lerp(x1, x2, t), lerp(y1, y2, t)); c.stroke(); c.restore();
  };
  gp.arrow = function (x1, y1, x2, y2, o = {}) {
    const t = o.p == null ? 1 : clamp(o.p); if (t <= 0.001) return;
    const ex = lerp(x1, x2, t), ey = lerp(y1, y2, t);
    this.line(x1, y1, ex, ey, o);
    const a = Math.atan2(ey - y1, ex - x1), h = o.head || 26;
    const c = this.ctx; c.save(); if (o.alpha != null) c.globalAlpha *= clamp(o.alpha);
    c.fillStyle = o.color || C.line; c.beginPath();
    c.moveTo(ex + Math.cos(a) * 4, ey + Math.sin(a) * 4);
    c.lineTo(ex - Math.cos(a - 0.42) * h, ey - Math.sin(a - 0.42) * h);
    c.lineTo(ex - Math.cos(a + 0.42) * h, ey - Math.sin(a + 0.42) * h);
    c.closePath(); c.fill(); c.restore();
  };
  gp.circle = function (x, y, r, o = {}) {
    const c = this.ctx; c.save(); if (o.alpha != null) c.globalAlpha *= clamp(o.alpha);
    c.beginPath(); c.arc(x, y, Math.max(0, r), o.a0 || 0, o.a1 == null ? Math.PI * 2 : o.a1, !!o.ccw);
    if (o.glow) { c.shadowColor = o.fill || o.stroke || C.line; c.shadowBlur = o.glow; }
    if (o.fill) { c.fillStyle = o.fill; c.fill(); }
    if (o.stroke) { c.strokeStyle = o.stroke; c.lineWidth = o.w || 4; if (o.dash) c.setLineDash(o.dash); c.stroke(); }
    c.restore();
  };
  gp.rect = function (x, y, w, h, o = {}) {
    const c = this.ctx; c.save(); if (o.alpha != null) c.globalAlpha *= clamp(o.alpha);
    const r = Math.min(o.r || 0, Math.abs(w) / 2, Math.abs(h) / 2);
    c.beginPath();
    if (r > 0 && c.roundRect) c.roundRect(x, y, w, h, r); else c.rect(x, y, w, h);
    if (o.glow) { c.shadowColor = o.fill || o.stroke; c.shadowBlur = o.glow; }
    if (o.fill) { c.fillStyle = o.fill; c.fill(); }
    if (o.stroke) { c.shadowBlur = 0; c.strokeStyle = o.stroke; c.lineWidth = o.w || 4; if (o.dash) c.setLineDash(o.dash); c.stroke(); }
    c.restore();
  };
  gp.poly = function (pts, o = {}) {
    if (!pts.length) return;
    const c = this.ctx; c.save(); if (o.alpha != null) c.globalAlpha *= clamp(o.alpha);
    c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
    if (o.close) c.closePath();
    if (o.glow) { c.shadowColor = o.stroke || o.fill; c.shadowBlur = o.glow; }
    if (o.fill) { c.fillStyle = o.fill; c.fill(); }
    if (o.stroke) { c.strokeStyle = o.stroke; c.lineWidth = o.w || 4; c.lineJoin = "round"; c.lineCap = "round"; if (o.dash) c.setLineDash(o.dash); c.stroke(); }
    c.restore();
  };
  gp.tr = function (x, y, rot = 0, s = 1) { this.ctx.translate(x, y); if (rot) this.ctx.rotate(rot); if (s !== 1) this.ctx.scale(s, s); };
  // gear outline centered at x,y
  gp.gear = function (x, y, r, teeth, ang, o = {}) {
    const c = this.ctx, depth = o.depth || Math.max(8, r * 0.12), pts = [];
    for (let i = 0; i < teeth; i++) {
      const a = ang + (i / teeth) * Math.PI * 2, s = (Math.PI * 2) / teeth;
      pts.push([a - s * 0.25, r - depth], [a - s * 0.15, r], [a + s * 0.15, r], [a + s * 0.25, r - depth]);
    }
    c.save(); if (o.alpha != null) c.globalAlpha *= clamp(o.alpha);
    c.beginPath(); pts.forEach(([a, rr], i) => { const px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr; i ? c.lineTo(px, py) : c.moveTo(px, py); }); c.closePath();
    c.fillStyle = o.fill || "rgba(159,195,234,0.10)"; c.fill(); c.strokeStyle = o.stroke || C.line; c.lineWidth = o.w || 4; c.stroke();
    c.beginPath(); c.arc(x, y, r * 0.18, 0, Math.PI * 2); c.stroke();
    c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(ang) * r * 0.6, y + Math.sin(ang) * r * 0.6); c.stroke();
    c.restore();
  };
  gp.spring = function (x1, y1, x2, y2, coils = 8, width = 30, o = {}) {
    const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, nx = -uy, ny = ux, pts = [[x1, y1]];
    const lead = Math.min(20, L * 0.1);
    pts.push([x1 + ux * lead, y1 + uy * lead]);
    const n = coils * 2;
    for (let i = 1; i < n; i++) { const t = lead + ((L - 2 * lead) * i) / n, s = i % 2 ? 1 : -1; pts.push([x1 + ux * t + nx * width * s, y1 + uy * t + ny * width * s]); }
    pts.push([x2 - ux * lead, y2 - uy * lead], [x2, y2]);
    this.poly(pts, { stroke: o.color || C.line, w: o.w || 4, alpha: o.alpha });
  };
  gp.wheel = function (x, y, r, ang, o = {}) {
    this.circle(x, y, r, { fill: o.fill || "#1B2A42", stroke: o.stroke || C.line, w: o.w || 5 });
    this.circle(x, y, r * 0.55, { stroke: o.stroke || C.line, w: 3, alpha: 0.6 });
    for (let i = 0; i < 4; i++) { const a = ang + (i * Math.PI) / 2; this.line(x, y, x + Math.cos(a) * r * 0.55, y + Math.sin(a) * r * 0.55, { color: o.stroke || C.line, w: 3, alpha: 0.6 }); }
  };
  gp.label = function (s, x, y, o = {}) {
    const size = o.size || 30, pad = size * 0.45;
    const w = this.measure(s, { font: "mono", size, weight: 600 }) + pad * 2, h = size * 1.55;
    const ax = o.align === "center" ? x - w / 2 : o.align === "right" ? x - w : x;
    this.rect(ax, y - h / 2, w, h, { fill: o.fill || "rgba(10,18,32,0.88)", stroke: o.color || this.acc, w: 3, r: 10, alpha: o.alpha });
    this.text(s, ax + pad, y + size * 0.36, { font: "mono", size, weight: 600, color: o.color || this.acc, alpha: o.alpha });
    return w;
  };
  gp.dim = function (x1, y1, x2, y2, s, o = {}) {
    const col = o.color || C.dim;
    this.arrow((x1 + x2) / 2, (y1 + y2) / 2, x1, y1, { color: col, w: 2.5, head: 16, alpha: o.alpha });
    this.arrow((x1 + x2) / 2, (y1 + y2) / 2, x2, y2, { color: col, w: 2.5, head: 16, alpha: o.alpha });
    this.text(s, (x1 + x2) / 2 + (o.dx || 0), (y1 + y2) / 2 + (o.dy == null ? -16 : o.dy), { font: "mono", size: o.size || 30, color: col, align: "center", alpha: o.alpha });
  };
  // axes: returns mapper {x(v), y(v)} for data ranges
  gp.axes = function (x, y, w, h, o = {}) {
    const xr = o.xr || [0, 1], yr = o.yr || [0, 1], a = o.alpha == null ? 1 : o.alpha;
    this.line(x, y + h, x + w, y + h, { color: C.dim, w: 3, alpha: a });
    this.line(x, y, x, y + h, { color: C.dim, w: 3, alpha: a });
    if (o.xl) this.text(o.xl, x + w, y + h + 50, { font: "mono", size: 26, color: C.dim, align: "right", alpha: a });
    if (o.yl) this.text(o.yl, x + 12, y - 18, { font: "mono", size: 26, color: C.dim, alpha: a });
    if (o.zero != null) { const zy = y + h - ((o.zero - yr[0]) / (yr[1] - yr[0])) * h; this.line(x, zy, x + w, zy, { color: C.faint, w: 2, dash: [10, 10], alpha: a }); }
    return { x: (v) => x + ((v - xr[0]) / (xr[1] - xr[0])) * w, y: (v) => y + h - ((v - yr[0]) / (yr[1] - yr[0])) * h, x0: x, y0: y, w, h };
  };
  // plot a function f over [a,b] up to progress p
  gp.plot = function (f, m, a, b, o = {}) {
    const n = o.n || 160, upto = clamp(o.p == null ? 1 : o.p), pts = [];
    for (let i = 0; i <= n * upto; i++) { const xv = a + ((b - a) * i) / n; pts.push([m.x(xv), m.y(f(xv))]); }
    this.poly(pts, { stroke: o.color || this.acc, w: o.w || 6, glow: o.glow, alpha: o.alpha, dash: o.dash });
    return pts[pts.length - 1];
  };
  gp.panel = function (x, y, w, h, o = {}) { this.rect(x, y, w, h, { fill: o.fill || C.panel, stroke: o.stroke || "rgba(159,195,234,0.25)", w: 2, r: o.r == null ? 28 : o.r, alpha: o.alpha }); };
  gp.dot = function (x, y, r, col, a) { this.circle(x, y, r, { fill: col || this.acc, glow: 18, alpha: a }); };
  gp.pulse = function (x, y, r, t, col) { const k = (t * 1.2) % 1; this.circle(x, y, r + k * r * 1.4, { stroke: col || this.acc, w: 4, alpha: 1 - k }); };
  TF.G = G;

  // ---------- components: each returns draw(g, t, p, s) ----------
  const K = (TF.K = {});
  // big kinetic title
  K.title = (o) => (g, t, p) => {
    const a = E.out(seg(t, 0, 0.5));
    if (o.kicker) g.text(o.kicker, 90, 640, { font: "mono", size: 34, weight: 600, color: g.acc, upper: true, spacing: 4, alpha: a });
    g.line(90, 680, 90 + 260 * E.out(seg(t, 0.1, 0.7)), 680, { color: g.acc, w: 6 });
    const lines = g.wrap(o.title, 900, { font: "display", size: o.size || 132, weight: 800 });
    lines.forEach((ln, i) => {
      const k = E.out(seg(t, 0.15 + i * 0.12, 0.65 + i * 0.12));
      g.save(); g.ctx.translate(0, (1 - k) * 60);
      g.text(ln, 86, 820 + i * (o.size || 132) * 1.0, { font: "display", size: o.size || 132, weight: 800, color: C.ink, alpha: k, upper: o.upper !== false });
      g.restore();
    });
    if (o.sub) g.text(o.sub, 90, 860 + lines.length * (o.size || 132) * 1.0, { font: "body", size: 44, weight: 500, color: C.dim, maxW: 880, lh: 58, alpha: E.out(seg(t, 0.7, 1.3)) });
    if (o.art) o.art(g, t, p);
  };
  // count-up stat
  K.stat = (o) => (g, t, p) => {
    const k = E.out(seg(t, 0.1, 1.4));
    const v = lerp(o.from || 0, o.value, k);
    const txt = (o.fmt ? o.fmt(v) : (Math.abs(o.value) >= 100 ? Math.round(v).toLocaleString("en-US") : v.toFixed(o.dp == null ? 1 : o.dp))) + (o.unit || "");
    if (o.kicker) g.text(o.kicker, W / 2, 560, { font: "mono", size: 34, weight: 600, color: g.acc, upper: true, spacing: 4, align: "center", alpha: E.out(seg(t, 0, 0.4)) });
    g.text(txt, W / 2, 860, { font: "display", size: o.size || 260, weight: 800, color: C.ink, align: "center", shadow: g.acc + "55", blur: 40 });
    g.text(o.label, W / 2, 980, { font: "body", size: 48, weight: 500, color: C.dim, align: "center", maxW: 880, lh: 60, alpha: E.out(seg(t, 0.6, 1.2)) });
    if (o.art) o.art(g, t, p);
  };
  // staggered bullet list
  K.bullets = (o) => (g, t, p) => {
    if (o.head) g.text(o.head, 90, 470, { font: "display", size: 92, weight: 800, color: C.ink, upper: true, maxW: 900, lh: 96, alpha: E.out(seg(t, 0, 0.4)) });
    const y0 = o.y0 || 660, gap = o.gap || 168, n = o.items.length;
    const span = o.span || 0.75;
    o.items.forEach((it, i) => {
      const at = (o.at && o.at[i] != null) ? o.at[i] : 0.25 + (i * span) / Math.max(1, n);
      const k = E.out(seg(p, at, at + 0.08));
      const y = y0 + i * gap;
      g.save(); g.ctx.translate((1 - k) * -40, 0);
      g.rect(90, y - 30, 14, 14, { fill: g.acc, alpha: k });
      g.text(typeof it === "string" ? it : it[0], 136, y - 6, { font: "body", size: 52, weight: 700, color: C.ink, maxW: 860, lh: 60, alpha: k });
      if (Array.isArray(it) && it[1]) g.text(it[1], 136, y + 52, { font: "body", size: 38, weight: 500, color: C.dim, maxW: 860, lh: 48, alpha: k });
      g.restore();
    });
  };
  // A vs B
  K.compare = (o) => (g, t, p) => {
    if (o.head) g.text(o.head, W / 2, 460, { font: "display", size: 84, weight: 800, align: "center", upper: true, maxW: 950, lh: 88, alpha: E.out(seg(t, 0, 0.4)) });
    const cols = [o.left, o.right], xs = [70, 560], cw = 450;
    cols.forEach((col, j) => {
      const k = E.out(seg(t, 0.2 + j * 0.3, 0.8 + j * 0.3));
      g.panel(xs[j], 560, cw, 640, { alpha: k, stroke: j ? g.acc : "rgba(159,195,234,0.35)" });
      g.text(col.h, xs[j] + cw / 2, 650, { font: "display", size: 64, weight: 800, color: j ? g.acc : C.line, align: "center", upper: true, alpha: k });
      (col.items || []).forEach((it, i) => {
        const kk = E.out(seg(p, 0.3 + j * 0.25 + i * 0.07, 0.4 + j * 0.25 + i * 0.07));
        g.text(it, xs[j] + 36, 760 + i * 104, { font: "body", size: 40, weight: 600, color: C.ink, maxW: cw - 70, lh: 46, alpha: kk });
      });
    });
    if (o.verdict) g.text(o.verdict, W / 2, 1290, { font: "body", size: 44, weight: 700, color: g.acc, align: "center", maxW: 900, lh: 54, alpha: E.out(seg(p, 0.8, 0.95)) });
  };
  // formula with highlighted parts: parts = [[text, color|null, note]]
  K.formula = (o) => (g, t, p) => {
    if (o.head) g.text(o.head, W / 2, 520, { font: "mono", size: 34, weight: 600, color: g.acc, align: "center", upper: true, spacing: 4, alpha: E.out(seg(t, 0, 0.4)) });
    const size = o.size || 120;
    const widths = o.parts.map((pt) => g.measure(pt[0], { font: "display", size, weight: 700 }));
    const total = widths.reduce((a, b) => a + b, 0) + (o.parts.length - 1) * 18;
    const sc = Math.min(1, 960 / total);
    let x = W / 2 - (total * sc) / 2;
    g.save(); g.ctx.translate(x, 820); g.ctx.scale(sc, sc);
    let cx = 0, lastRight = -1e9, lastDrop = 0;
    o.parts.forEach((pt, i) => {
      const k = E.out(seg(p, 0.05 + i * 0.07, 0.15 + i * 0.07));
      g.save(); g.ctx.translate(0, (1 - k) * 30);
      g.text(pt[0], cx, 0, { font: "display", size, weight: 700, color: pt[1] || C.ink, alpha: k });
      g.restore();
      if (pt[2]) {
        const kk = E.out(seg(p, 0.45 + i * 0.05, 0.55 + i * 0.05));
        const ns = 30 / sc > 44 ? 44 : 30 / sc, nw = g.measure(pt[2], { font: "mono", size: ns }), mid = cx + widths[i] / 2;
        const drop = mid - nw / 2 < lastRight + 14 && lastDrop === 0 ? 52 / Math.min(1, sc) : 0;
        g.line(mid, 40, mid, 40 + (90 + drop) * kk, { color: pt[1] || C.dim, w: 3 });
        g.text(pt[2], mid, 175 + drop, { font: "mono", size: ns, color: pt[1] || C.dim, align: "center", alpha: kk });
        lastRight = mid + nw / 2; lastDrop = drop;
      }
      cx += widths[i] + 18;
    });
    g.restore();
    if (o.note) g.text(o.note, W / 2, 1180, { font: "body", size: 44, weight: 600, color: C.dim, align: "center", maxW: 900, lh: 56, alpha: E.out(seg(p, 0.7, 0.9)) });
  };
  // animated line chart. series: [{pts:[[x,y]...], color, label}]
  K.chart = (o) => (g, t, p) => {
    if (o.head) g.text(o.head, 90, 470, { font: "display", size: 80, weight: 800, upper: true, maxW: 900, lh: 84, alpha: E.out(seg(t, 0, 0.4)) });
    const m = g.axes(120, 620, 860, 620, { xr: o.xr, yr: o.yr, xl: o.xl, yl: o.yl, zero: o.zero });
    o.series.forEach((s, j) => {
      const k = seg(p, 0.1 + j * 0.15, 0.75 + j * 0.1);
      const pts = s.pts, n = Math.max(1, Math.floor(pts.length * k));
      g.poly(pts.slice(0, n).map(([x, y]) => [m.x(x), m.y(y)]), { stroke: s.color || g.acc, w: 7, glow: 14 });
      if (s.label && k > 0.98) { const l = pts[pts.length - 1]; g.label(s.label, m.x(l[0]) - 10, m.y(l[1]) - 50, { color: s.color || g.acc, align: "right", size: 26 }); }
    });
  };
  // vertical timeline
  K.timeline = (o) => (g, t, p) => {
    if (o.head) g.text(o.head, 90, 460, { font: "display", size: 84, weight: 800, upper: true, maxW: 900, lh: 88, alpha: E.out(seg(t, 0, 0.4)) });
    const n = o.items.length, y0 = 600, gap = Math.min(170, 760 / Math.max(1, n - 1));
    g.line(150, y0, 150, y0 + gap * (n - 1), { color: C.faint, w: 4, p: E.out(seg(p, 0, 0.5)) });
    o.items.forEach((it, i) => {
      const k = E.out(seg(p, 0.1 + (i * 0.7) / n, 0.2 + (i * 0.7) / n));
      const y = y0 + i * gap;
      g.circle(150, y, 16, { fill: i === (o.hi == null ? n - 1 : o.hi) ? g.acc : C.line, alpha: k, glow: 12 });
      g.text(it[0], 200, y + 12, { font: "mono", size: 34, weight: 600, color: g.acc, alpha: k });
      g.text(it[1], 420, y + 12, { font: "body", size: 40, weight: 600, color: C.ink, maxW: 600, lh: 46, alpha: k });
    });
  };
  // code typing
  K.code = (o) => (g, t, p) => {
    if (o.head) g.text(o.head, 90, 470, { font: "display", size: 80, weight: 800, upper: true, maxW: 900, alpha: E.out(seg(t, 0, 0.4)) });
    g.panel(70, 560, 940, 80 + o.lines.length * 56, { fill: "rgba(6,12,22,0.92)" });
    const total = o.lines.join("\n").length; let shown = Math.floor(total * E.lin(seg(p, 0.05, 0.75)));
    o.lines.forEach((ln, i) => {
      const s = ln.slice(0, Math.max(0, shown)); shown -= ln.length + 1;
      const hl = o.hl && o.hl.includes(i);
      if (hl) g.rect(80, 588 + i * 56, 920, 50, { fill: g.acc + "22" });
      g.text(s, 110, 625 + i * 56, { font: "mono", size: 32, weight: 500, color: hl ? g.acc : C.ink });
    });
  };
  // news headline card
  K.headline = (o) => (g, t, p) => {
    const a = E.out(seg(t, 0, 0.4));
    const tag = o.tag || "NEWS", tw = g.measure(tag, { font: "mono", size: 32, weight: 700 }) + 40;
    g.rect(90, 500, tw * E.out(seg(t, 0, 0.5)), 58, { fill: g.acc, r: 8 });
    g.text(tag, 110, 542, { font: "mono", size: 32, weight: 700, color: "#0A1220", alpha: a });
    if (o.src) g.text(o.src + (o.date ? "  ·  " + o.date : ""), 90 + tw + 24, 542, { font: "mono", size: 28, color: C.dim, alpha: a, maxW: 960 - tw - 40 });
    if (!o.art) {
      // default: a live signal trace across the lower half
      const pts = []; const ph = t * 2.2;
      for (let x = 70; x <= 1010; x += 8) { const u = (x - 70) / 940; const env = Math.exp(-Math.pow((u - ((t * 0.25) % 1.2)) * 5, 2)); pts.push([x, 1180 + Math.sin(u * 40 + ph) * 70 * env + Math.sin(u * 9 + ph * 0.5) * 8]); }
      g.line(70, 1180, 1010, 1180, { color: C.faint, w: 2, dash: [6, 10] });
      g.poly(pts, { stroke: g.acc, w: 4, glow: 16, alpha: E.out(seg(t, 0.4, 1)) });
      g.text("LIVE · " + (o.date || "THIS WEEK"), 70, 1320, { font: "mono", size: 26, color: C.dim, spacing: 3, alpha: E.out(seg(t, 0.6, 1.2)) });
    }
    const lines = g.wrap(o.title, 900, { font: "display", size: o.size || 104, weight: 800 });
    lines.forEach((ln, i) => {
      const k = E.out(seg(t, 0.15 + i * 0.1, 0.6 + i * 0.1));
      g.text(ln, 88, 700 + i * (o.size || 104), { font: "display", size: o.size || 104, weight: 800, alpha: k, upper: true });
    });
    if (o.art) o.art(g, t, p);
  };
  // end card
  K.end = (o) => (g, t, p) => {
    const a = E.out(seg(t, 0, 0.5));
    g.text(o.kicker || "THE TAKEAWAY", W / 2, 600, { font: "mono", size: 34, weight: 600, color: g.acc, align: "center", spacing: 4, alpha: a });
    g.text(o.text, W / 2, 760, { font: "display", size: o.size || 96, weight: 800, align: "center", maxW: 920, lh: (o.size || 96) * 1.02, upper: true, alpha: E.out(seg(t, 0.15, 0.7)) });
    if (o.sub) g.text(o.sub, W / 2, 1160, { font: "body", size: 42, weight: 500, color: C.dim, align: "center", maxW: 880, lh: 54, alpha: E.out(seg(t, 0.6, 1.1)) });
    if (o.art) o.art(g, t, p);
  };
  // generic: big label + custom art
  K.art = (o) => (g, t, p) => {
    if (o.head) g.text(o.head, 90, 440, { font: "display", size: o.hsize || 84, weight: 800, upper: true, maxW: 900, lh: (o.hsize || 84) * 1.02, alpha: E.out(seg(t, 0, 0.4)) });
    o.draw(g, t, p);
  };

  // ---------- reel model ----------
  const WPS = 2.75; // narration words per second estimate for live mode
  function estDur(say) { const w = String(say || "").trim().split(/\s+/).filter(Boolean).length; return Math.max(2.4, w / WPS + 0.7); }
  TF.estDur = estDur;
  TF.reel = function (spec) {
    spec.kind = spec.kind || "reel";
    spec.scenes.forEach((s) => { if (!s.dur) s.dur = estDur(s.say); });
    TF.reels.push(spec); return spec;
  };
  TF.sim = function (spec) { spec.kind = "sim"; TF.sims.push(spec); return spec; };
  TF.reelDuration = (r, durs) => r.scenes.reduce((a, s, i) => a + (durs ? durs[i] : s.dur), 0);

  // caption chunking: split narration into word groups
  function chunks(say) {
    const words = String(say || "").split(/\s+/).filter(Boolean); const out = []; let cur = [];
    for (const w of words) {
      cur.push(w);
      const len = cur.join(" ").length;
      if (len > 26 || /[.,;:!?]$/.test(w) && len > 12 || cur.length >= 6) { out.push(cur); cur = []; }
    }
    if (cur.length) out.push(cur);
    return out;
  }
  function wordTimes(say, dur) {
    const words = String(say || "").split(/\s+/).filter(Boolean);
    const weights = words.map((w) => w.replace(/[^\w]/g, "").length + 2.2 + (/[.,;:!?]$/.test(w) ? 3 : 0));
    const tot = weights.reduce((a, b) => a + b, 0) || 1, t0 = 0.12, span = Math.max(0.5, dur - 0.45);
    let acc = 0; return weights.map((w) => { const s = t0 + (acc / tot) * span; acc += w; return s; });
  }
  TF.drawCaption = function (g, say, t, dur) {
    if (!say) return;
    const ch = chunks(say), times = wordTimes(say, dur);
    let wi = 0, ci = 0, idx = 0;
    for (let i = 0; i < ch.length; i++) { const first = idx; if (times[first] <= t) ci = i; idx += ch[i].length; }
    idx = 0; for (let i = 0; i < ci; i++) idx += ch[i].length;
    const words = ch[ci]; const y = 1440;
    const size = 62, font = { font: "body", size, weight: 800 };
    const space = g.measure(" ", font);
    const widths = words.map((w) => g.measure(w, font));
    const total = widths.reduce((a, b) => a + b, 0) + space * (words.length - 1);
    const sc = Math.min(1, 940 / total);
    let x = W / 2 - (total * sc) / 2;
    const c = g.ctx; c.save(); c.translate(x, y); c.scale(sc, sc);
    let cx = 0;
    words.forEach((w, j) => {
      const wt = times[idx + j]; const on = t >= wt; const cur = on && (j === words.length - 1 || t < times[idx + j + 1]);
      g.text(w, cx, 0, { ...font, color: cur ? g.acc : on ? C.ink : "rgba(234,242,255,0.55)", stroke: "rgba(5,10,18,0.9)", strokeW: 12 });
      cx += widths[j] + space;
    });
    c.restore();
  };

  // header strip drawn on every frame
  TF.drawChrome = function (g, reel, si, nScenes) {
    const tp = TOPIC[reel.topic] || TOPIC.news;
    g.text((tp.label + (reel.series ? "  ·  " + reel.series : "")).toUpperCase(), 70, 150, { font: "mono", size: 30, weight: 600, color: g.acc, spacing: 3 });
    // scene ticks
    const w = 940 / nScenes;
    for (let i = 0; i < nScenes; i++) g.rect(70 + i * w, 182, w - 10, 6, { fill: i <= si ? g.acc : "rgba(159,195,234,0.18)", r: 3 });
    g.text("TECHFEED", 1010, 150, { font: "mono", size: 26, weight: 700, color: C.faint, align: "right", spacing: 3 });
  };

  // draw reel at absolute time T (seconds). durs optional override per scene.
  TF.drawReel = function (ctx, reel, T, durs, opts = {}) {
    const g = new G(ctx); g.acc = reel.accent || TF.accent(reel.topic); g.T = T;
    const ds = durs || reel.scenes.map((s) => s.dur);
    let si = 0, acc = 0;
    while (si < ds.length - 1 && T >= acc + ds[si]) { acc += ds[si]; si++; }
    const s = reel.scenes[si], t = Math.max(0, T - acc), dur = ds[si], p = clamp(t / dur);
    ctx.save(); g.bg();
    // scene enter fade
    const fin = clamp(t / 0.22);
    ctx.globalAlpha = 0.25 + 0.75 * fin;
    try { (s.draw || (() => {}))(g, t, p, s); } catch (e) { if (!TF._warned) { console.warn("scene draw error", reel.id, si, e); TF._warned = 1; } }
    ctx.globalAlpha = 1;
    TF.drawChrome(g, reel, si, ds.length);
    if (opts.captions !== false) TF.drawCaption(g, s.cap || s.say, t, dur);
    ctx.restore();
    return { si, t, p, dur, total: ds.reduce((a, b) => a + b, 0) };
  };

  // ---------- live player ----------
  // ReelPlayer(canvas, reel, {voice}) : play(), pause(), seek(T), onEnd, onTime
  TF.ReelPlayer = function (canvas, reel, o = {}) {
    const ctx = canvas.getContext("2d");
    const self = this; let T = o.startAt || 0, playing = false, last = 0, raf = 0, spokenScene = -1, speaking = false;
    const ds = reel.scenes.map((s) => s.dur);
    const total = ds.reduce((a, b) => a + b, 0);
    function fit() {
      const r = canvas.getBoundingClientRect(); const dpr = Math.min(2, window.devicePixelRatio || 1);
      const w = Math.max(2, Math.round(r.width * dpr)), h = Math.max(2, Math.round(r.height * dpr));
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      const sc = Math.min(w / W, h / H);
      ctx.setTransform(sc, 0, 0, sc, (w - W * sc) / 2, (h - H * sc) / 2);
      ctx.fillStyle = C.bg0; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillRect(0, 0, w, h); ctx.restore();
    }
    function sceneAt(T) { let si = 0, acc = 0; while (si < ds.length - 1 && T >= acc + ds[si]) { acc += ds[si]; si++; } return { si, acc }; }
    function frame(now) {
      raf = 0;
      const dt = last ? Math.min(0.1, (now - last) / 1000) : 0; last = now;
      if (playing) {
        const { si, acc } = sceneAt(T);
        if (o.voice && o.voice() && spokenScene !== si) { spokenScene = si; speaking = true; TF.speak(reel.scenes[si].say, () => { speaking = false; }); }
        let nt = T + dt;
        // hold at scene end while voice is still talking
        if (o.voice && o.voice() && speaking && nt >= acc + ds[si] - 0.05) nt = acc + ds[si] - 0.05;
        T = nt;
        if (T >= total) { T = total; playing = false; self.onEnd && self.onEnd(); }
      }
      fit(); TF.drawReel(ctx, reel, Math.min(T, total - 0.001));
      self.onTime && self.onTime(T, total);
      if (playing) raf = requestAnimationFrame(frame);
    }
    this.total = total;
    this.play = () => { if (playing) return; if (T >= total - 0.01) { T = 0; spokenScene = -1; } playing = true; last = 0; if (!raf) raf = requestAnimationFrame(frame); };
    this.pause = () => { playing = false; TF.stopSpeech(); spokenScene = sceneAt(T).si; speaking = false; };
    this.toggle = () => (playing ? this.pause() : this.play());
    this.isPlaying = () => playing;
    this.seek = (t) => { T = clamp(t, 0, total - 0.01); spokenScene = sceneAt(T).si; speaking = false; TF.stopSpeech(); if (!raf) raf = requestAnimationFrame(frame); };
    this.time = () => T;
    this.redraw = () => { if (!raf) raf = requestAnimationFrame(frame); };
    this.destroy = () => { playing = false; if (raf) cancelAnimationFrame(raf); raf = 0; };
    this.restartVoice = () => { spokenScene = -1; };
    TF.fontsReady.then(() => this.redraw());
    this.redraw();
  };

  // ---------- voice (live mode) ----------
  let ttsNS = null, ttsTried = false;
  TF.initTTS = async function () {
    if (ttsTried) return ttsNS; ttsTried = true;
    try { if (window.claude && window.claude.use) ttsNS = await window.claude.use("tts"); } catch (e) { ttsNS = null; }
    return ttsNS;
  };
  TF.speak = function (text, done) {
    TF.stopSpeech();
    if (!text) { done && done(); return; }
    if (ttsNS) {
      ttsNS.speak(text, { rate: 1.08 }).then(() => done && done(), () => done && done());
      return;
    }
    if ("speechSynthesis" in window) {
      try {
        const u = new SpeechSynthesisUtterance(text);
        u.rate = 1.05; u.pitch = 1;
        const vs = speechSynthesis.getVoices();
        const pick = vs.find((v) => /Samantha|Ava|Allison|Google US English|Aria|Jenny/i.test(v.name) && /en/i.test(v.lang)) || vs.find((v) => /^en/i.test(v.lang));
        if (pick) u.voice = pick;
        u.onend = () => done && done(); u.onerror = () => done && done();
        speechSynthesis.speak(u);
        return;
      } catch (e) {}
    }
    done && done();
  };
  TF.stopSpeech = function () {
    try { if (ttsNS) ttsNS.stop(); } catch (e) {}
    try { if ("speechSynthesis" in window) speechSynthesis.cancel(); } catch (e) {}
  };

  // ---------- poster for clips (YouTube etc.) ----------
  TF.drawClipPoster = function (ctx, clip, T) {
    const g = new G(ctx); g.acc = TF.accent(clip.topic); T = T || 0;
    g.bg();
    const rnd = TF.rand(hash(clip.id));
    // generative motif: drifting rings and spokes
    for (let i = 0; i < 7; i++) {
      const x = 140 + rnd() * 800, y = 380 + rnd() * 700, r = 60 + rnd() * 220;
      g.circle(x, y, r, { stroke: i % 2 ? g.acc : C.line, w: 2 + rnd() * 3, alpha: 0.12 + rnd() * 0.2, dash: rnd() > 0.5 ? [8, 14] : null });
      g.line(x - r, y, x + r, y, { color: C.line, w: 1.5, alpha: 0.12 });
    }
    g.rect(70, 300, 940, 6, { fill: g.acc, r: 3 });
    g.text((clip.short ? "SHORT" : "VIDEO") + "  ·  " + (clip.channel || "").toUpperCase(), 70, 380, { font: "mono", size: 32, weight: 700, color: g.acc, spacing: 3, maxW: 940 });
    const lines = g.wrap(clip.title, 900, { font: "display", size: 112, weight: 800 });
    lines.slice(0, 5).forEach((ln, i) => g.text(ln, 66, 560 + i * 112, { font: "display", size: 112, weight: 800, upper: true }));
    const yb = 560 + Math.min(5, lines.length) * 112 + 40;
    if (clip.why) g.text(clip.why, 70, yb, { font: "body", size: 46, weight: 500, color: C.dim, maxW: 900, lh: 60 });
    // play button
    const k = 0.5 + 0.5 * Math.sin(T * 2.4);
    g.circle(W / 2, 1480, 120 + k * 8, { fill: g.acc, glow: 40 });
    g.poly([[W / 2 - 34, 1420], [W / 2 - 34, 1540], [W / 2 + 62, 1480]], { fill: "#0A1220", close: true });
    g.text(clip.short ? "YOUTUBE SHORT" : clip.end ? "BEST MINUTE · OF " + Math.round((clip.full || 0) / 60) + " MIN VIDEO" : "FULL VIDEO · YOUTUBE", W / 2, 1680, { font: "mono", size: 34, weight: 600, color: C.dim, align: "center" });
  };
  function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  TF.hash = hash;

  // ---------- generated reels (from Claude live) ----------
  // Build a reel from plain data (no code): {title, topic, scenes:[{type, say, ...fields}]}
  TF.fromData = function (d) {
    const map = {
      title: (s) => K.title({ kicker: s.kicker, title: s.title || d.title, sub: s.sub }),
      stat: (s) => K.stat({ kicker: s.kicker, value: +s.value || 0, unit: s.unit || "", label: s.label || "", dp: s.dp }),
      bullets: (s) => K.bullets({ head: s.head, items: (s.items || []).slice(0, 5) }),
      compare: (s) => K.compare({ head: s.head, left: { h: s.leftTitle || "A", items: (s.left || []).slice(0, 5) }, right: { h: s.rightTitle || "B", items: (s.right || []).slice(0, 5) }, verdict: s.verdict }),
      formula: (s) => K.formula({ head: s.head, parts: (s.parts || []).map((x, i) => [String(x.text || x), i % 2 ? null : null, x.note || ""]), note: s.note }),
      timeline: (s) => K.timeline({ head: s.head, items: (s.items || []).slice(0, 6).map((x) => [String(x.when || x[0] || ""), String(x.what || x[1] || "")]) }),
      code: (s) => K.code({ head: s.head, lines: (s.lines || []).slice(0, 10).map(String) }),
      end: (s) => K.end({ text: s.text || "", sub: s.sub }),
    };
    const scenes = (d.scenes || []).slice(0, 8).map((s) => ({ say: String(s.say || ""), draw: (map[s.type] || map.bullets)(s) }));
    return TF.reel({ id: d.id, title: String(d.title || "New reel"), topic: TOPIC[d.topic] ? d.topic : "news", hook: d.hook || "", tags: d.tags || [], scenes, generated: true, level: d.level || 2 });
  };
})();
