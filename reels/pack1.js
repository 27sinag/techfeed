/* Pack 1: explainers tied to Sina's own builds */
(function () {
  const { K, E, seg, clamp, lerp, C } = TF;
  const D2R = Math.PI / 180;

  // ---------- shared art ----------
  function wheelRect(g, x, y, ang, o = {}) {
    const c = g.ctx; c.save(); c.translate(x, y); c.rotate(ang);
    g.rect(-24, -58, 48, 116, { fill: o.fill || "#1A2A44", stroke: o.color || C.line, w: 4, r: 10 });
    c.restore();
  }
  function carTop(g, dl, dr, o = {}) {
    const fx = 390, rx = 690, fy = 720, ry = 1140;
    g.rect(420, 650, 240, 560, { fill: "rgba(159,195,234,0.06)", stroke: "rgba(159,195,234,0.5)", w: 3, r: 40 });
    g.line(fx, fy, rx, fy, { color: C.faint, w: 4 }); g.line(fx, ry, rx, ry, { color: C.faint, w: 4 });
    g.line(540, fy, 540, ry, { color: C.faint, w: 3, dash: [10, 10] });
    wheelRect(g, fx, fy, -dl, { color: o.lc }); wheelRect(g, rx, fy, -dr, { color: o.rc });
    wheelRect(g, fx, ry, 0); wheelRect(g, rx, ry, 0);
  }
  function axleRay(g, x0, y0, d, col, p) {
    const s = (1140 - y0) / Math.max(0.01, Math.sin(d));
    const x1 = x0 - Math.cos(d) * s;
    g.line(x0, y0, x1, 1140, { color: col, w: 4, dash: [14, 10], p });
    return x1;
  }

  // ===== 1. Ackermann =====
  TF.reel({
    id: "ackermann", title: "Why the inner wheel turns more", topic: "vehicles", level: 2,
    tags: ["steering", "dune buggy", "geometry"], hook: "Ackermann steering, the geometry your dune buggy needs",
    deeper: "Ackermann steering geometry for a 4-wheel hub-motor dune buggy, including how to lay out steering arms and when to use electronic differential",
    scenes: [
      { say: "Your dune buggy's front wheels should not point the same way in a turn. Here's why.",
        draw: K.title({ kicker: "Dune buggy build", title: "Why the inner wheel turns more",
          art: (g, t) => { const a = E.out(seg(t, 0.8, 1.6)); g.ctx.save(); g.ctx.globalAlpha *= a; g.ctx.translate(800, 1060); g.ctx.scale(0.4, 0.4); g.ctx.translate(-540, -650); carTop(g, 0.5 * a, 0.33 * a); g.ctx.restore(); } }) },
      { say: "In a turn, every wheel rolls around one shared center. Point both fronts the same angle, and their axle lines miss each other.",
        draw: K.art({ head: "Parallel steer", draw: (g, t, p) => {
          const d = 40 * D2R * E.out(seg(p, 0, 0.3)); carTop(g, d, d, { lc: C.bad, rc: C.bad });
          const k = seg(p, 0.35, 0.8);
          const a = axleRay(g, 390, 720, d, C.bad, k), b = axleRay(g, 690, 720, d, C.bad, k);
          g.line(0, 1140, 690, 1140, { color: C.dim, w: 3, dash: [6, 10], p: seg(p, 0.3, 0.5) });
          if (p > 0.8) { g.circle(Math.max(30, a), 1140, 18, { fill: C.bad }); g.circle(b, 1140, 18, { fill: C.bad }); g.label("2 centers = tire scrub", 540, 1290, { color: C.bad, align: "center" }); }
        } }) },
      { say: "So one tire gets dragged sideways. That's scrub: it eats grip, chews tires, and fights the steering.",
        draw: K.art({ head: "Scrub", draw: (g, t, p) => {
          const d = 40 * D2R; carTop(g, d, d, { lc: C.bad, rc: C.bad });
          for (let i = 0; i < 9; i++) { const k = (t * 1.6 + i / 9) % 1; g.line(390 - 20 - k * 120, 720 + (i - 4) * 12, 390 - 30 - k * 160, 720 + (i - 4) * 14, { color: C.warn, w: 3, alpha: 1 - k }); }
          g.arrow(390, 720, 300, 760, { color: C.warn, w: 6, p: E.out(seg(p, 0.2, 0.5)) });
          g.text("sideways drag", 120, 830, { font: "mono", size: 32, color: C.warn, alpha: seg(p, 0.4, 0.6) });
        } }) },
      { say: "Ackermann fixes it. Turn the inner wheel more, and all the axle lines meet on the rear axle, at one turning center.",
        draw: K.art({ head: "Ackermann", draw: (g, t, p) => {
          const k = E.out(seg(p, 0, 0.35)); const di = 48.6 * D2R * k, dO = 32.1 * D2R * k;
          carTop(g, di, dO, { lc: g.acc, rc: g.acc });
          const kk = seg(p, 0.35, 0.75); axleRay(g, 390, 720, Math.max(0.01, di), g.acc, kk); axleRay(g, 690, 720, Math.max(0.01, dO), g.acc, kk);
          g.line(20, 1140, 690, 1140, { color: g.acc, w: 3, dash: [6, 10], p: kk });
          if (p > 0.75) { g.dot(24, 1140, 20); g.pulse(24, 1140, 22, t); g.label("inner 48.6°", 250, 600, { color: g.acc }); g.label("outer 32.1°", 640, 600, { color: g.acc }); }
        } }) },
      { say: "The rule: cotangent of the outer angle, minus cotangent of the inner angle, equals track width over wheelbase.",
        draw: K.formula({ head: "The Ackermann condition", parts: [["cot δₒ", g => null, "outer"], ["−"], ["cot δᵢ", null, "inner"], ["="], ["w", "#FFC24D", "track"], ["/"], ["L", "#FFC24D", "wheelbase"]].map((x) => [x[0], typeof x[1] === "string" ? x[1] : null, x[2]]),
          note: "Wider track or shorter wheelbase means a bigger difference between the two angles." }) },
      { say: "The cheap trick: angle both steering arms so their lines point at the middle of the rear axle. The tie rod then does the math for you.",
        draw: K.art({ head: "Lay out the arms", draw: (g, t, p) => {
          carTop(g, 0, 0);
          const k = E.out(seg(p, 0.1, 0.5));
          const ax = (x0) => [x0 + (540 - x0) * 0.26 * k, 720 + 420 * 0.26 * k];
          const A = ax(390), B = ax(690);
          g.line(390, 720, A[0], A[1], { color: g.acc, w: 10 }); g.line(690, 720, B[0], B[1], { color: g.acc, w: 10 });
          g.line(A[0], A[1], B[0], B[1], { color: C.ink, w: 6, alpha: seg(p, 0.4, 0.55) });
          g.line(390, 720, 540, 1140, { color: g.acc, w: 3, dash: [10, 12], p: seg(p, 0.5, 0.8) });
          g.line(690, 720, 540, 1140, { color: g.acc, w: 3, dash: [10, 12], p: seg(p, 0.5, 0.8) });
          if (p > 0.8) { g.dot(540, 1140, 18); g.label("aim here", 540, 1270, { align: "center" }); g.label("tie rod", 540, 830, { align: "center", color: C.ink }); }
        } }) },
      { say: "With four hub motors, you get a bonus: slow the inner wheels in software, and the buggy turns even tighter.",
        draw: K.end({ text: "Aim the arms at the rear axle", sub: "Bonus with 4 hub motors: an electronic differential slows the inner wheels so they don't fight the turn." }) },
    ],
  });

  // ===== 2. Spindexer jams =====
  function balls(g, cx, cy, R, n, ang, o = {}) {
    for (let i = 0; i < n; i++) {
      const a = ang + (i / n) * Math.PI * 2, rr = R * (0.55 + 0.35 * ((i * 37) % 10) / 10);
      g.circle(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, 46, { fill: o.fill || "#F2C14E", stroke: "#0A1220", w: 4 });
    }
  }
  TF.reel({
    id: "spindexer-jam", title: "Why balls jam (and how to break the arch)", topic: "frc", level: 2,
    tags: ["spindexer", "indexing", "granular flow", "2026 robot"], hook: "Granular jamming: the physics behind your spindexer jams",
    deeper: "Granular arching and jamming in FRC ball indexers and spindexers: outlet sizing, agitation, reversing, and throughput",
    scenes: [
      { say: "Your spindexer jammed for the same reason grain silos clog. Balls form arches.",
        draw: K.title({ kicker: "Team 4253 · 2026", title: "Why balls jam", sub: "Granular arching, and how to break it." }) },
      { say: "When balls squeeze toward an exit, a few of them push against each other and the walls. That ring of contact holds up everything behind it.",
        draw: K.art({ head: "The arch", draw: (g, t, p) => {
          g.poly([[220, 560], [460, 1040], [460, 1240]], { stroke: C.line, w: 6 }); g.poly([[860, 560], [620, 1040], [620, 1240]], { stroke: C.line, w: 6 });
          const arch = [[468, 1000], [540, 960], [612, 1000]];
          arch.forEach(([x, y], i) => g.circle(x, y, 46, { fill: p > 0.4 ? g.acc : "#F2C14E", stroke: "#0A1220", w: 4 }));
          for (let r = 0; r < 3; r++) for (let i = 0; i < 4 + r; i++) g.circle(390 - r * 50 + i * 100 + (r % 2) * 0, 860 - r * 95, 46, { fill: "#F2C14E", stroke: "#0A1220", w: 4, alpha: 0.9 });
          const k = seg(p, 0.4, 0.7);
          g.arrow(468, 1000, 420, 1060, { color: C.ink, w: 5, p: k }); g.arrow(612, 1000, 660, 1060, { color: C.ink, w: 5, p: k });
          g.arrow(540, 960, 540, 1030, { color: C.ink, w: 5, p: k });
          if (p > 0.7) g.label("force chain", 540, 1300, { align: "center" });
        } }) },
      { say: "Rule of thumb from bulk solids: an opening smaller than about five to six ball diameters can arch. Yours was one ball wide on purpose, so it needs help.",
        draw: K.stat({ kicker: "Arching risk", value: 5, unit: "–6×", dp: 0, label: "ball diameters: outlets narrower than this can bridge", size: 220 }) },
      { say: "Three fixes break the arch. Reverse the spin. Add agitation, like cones and star wheels. Or keep the outlet fed one ball at a time.",
        draw: K.bullets({ head: "Break the arch", items: [["Reverse briefly", "Unloads the force chain so balls reshuffle"], ["Agitate", "Cones, star wheels, extra rollers keep contacts moving"], ["Meter the exit", "One indexing roller pulls a single file"]] }) },
      { say: "You found all three in season. Your redesign idea is the big one: a bigger spindexer moves more balls per turn, so throughput goes up.",
        draw: K.end({ text: "Bigger drum, more balls per turn", sub: "Throughput ≈ balls per revolution × rpm. At 250 rpm, every extra pocket counts." }) },
    ],
  });

  // ===== 3. Flywheel energy =====
  TF.reel({
    id: "flywheel-energy", title: "Why you made 2 lb flywheels", topic: "frc", level: 2,
    tags: ["shooter", "flywheel", "energy", "2026 robot"], hook: "Flywheel energy math for a heavy-ball shooter",
    deeper: "Flywheel sizing for FRC shooters: stored energy, rpm drop per shot, recovery time, and motor current",
    scenes: [
      { say: "Heavy game piece, fast shooting. The trick was mass. Here's the energy math behind your brass flywheels.",
        draw: K.title({ kicker: "Shooter design", title: "Why 2 lb flywheels?",
          art: (g, t) => { g.gear(800, 1250, 130, 1, t * 6, { fill: "rgba(255,138,61,0.12)", stroke: g.acc }); g.circle(800, 1250, 130, { stroke: g.acc, w: 6 }); } }) },
      { say: "Stored energy is one half I omega squared. Two 2 pound discs, 4 inches across, at 6000 rpm, hold about 460 joules.",
        draw: K.formula({ head: "Energy in the wheel", parts: [["E"], ["="], ["½"], ["I", "#FF8A3D", "inertia"], ["ω²", "#4FD1FF", "speed²"]],
          note: "Assumed: two 0.91 kg solid discs, 4 in diameter, 6000 rpm → I ≈ 0.0023 kg·m², E ≈ 460 J" }) },
      { say: "A half pound ball leaving at about 12 meters per second takes roughly 16 joules. That's under 4 percent of what's stored.",
        draw: K.stat({ kicker: "Energy per shot", value: 16, unit: " J", dp: 0, label: "0.23 kg ball at ~12 m/s, under 4% of the stored 460 J" }) },
      { say: "Energy goes with speed squared, so losing 3.5 percent of energy only costs about 2 percent of rpm. The next ball sees nearly the same wheel.",
        draw: K.chart({ head: "RPM after each shot", xr: [0, 6], yr: [5000, 6100], xl: "shots in 1 s", yl: "rpm",
          series: [
            { pts: Array.from({ length: 61 }, (_, i) => { const x = i / 10; const drop = Math.floor(x) * 110; return [x, 6000 - drop + Math.min(drop, (x % 1) * 60)]; }), color: "#FF8A3D", label: "heavy" },
            { pts: Array.from({ length: 61 }, (_, i) => { const x = i / 10; const drop = Math.floor(x) * 160; return [x, Math.max(5000, 6000 - drop * 1.2)]; }).map(([x, y]) => [x, y]), color: "#8FA3BF", label: "light" },
          ] }) },
      { say: "Light wheels sag shot after shot because the motor can't refill them fast enough. Heavy wheels coast through the burst. That's how you hit six balls a second.",
        draw: K.end({ text: "Mass buys consistency", sub: "The catch: heavy wheels take longer to spin up. Spin up early, then shoot the burst." }) },
    ],
  });

  // ===== 4. Backlash =====
  function meshTeeth(g, x, y, phase, gap, col) {
    // rack-like close-up: driving tooth and driven tooth with gap
    g.rect(x - 220, y - 40, 180, 80, { fill: "#1A2A44", stroke: C.line, w: 4, r: 6 });
    g.rect(x + 40 + gap, y - 40, 180, 80, { fill: "#1A2A44", stroke: col || C.line, w: 4, r: 6 });
  }
  TF.reel({
    id: "backlash", title: "Backlash: the slop between gear teeth", topic: "mechanisms", level: 2,
    tags: ["gears", "elevator", "2025 robot", "precision"], hook: "Why your pivoting elevator lost placement accuracy",
    deeper: "Gear backlash in FRC pivots: causes, measuring it, anti-backlash methods (spring preload, split gears, belts, chain, high-reduction final stage)",
    scenes: [
      { say: "Your 2025 elevator pivot wandered by a few degrees. The culprit was backlash, the free play between gear teeth.",
        draw: K.title({ kicker: "Team 8503 · 2025", title: "Backlash", sub: "The free play that made your elevator miss." }) },
      { say: "Gear teeth need a little clearance to mesh. When the load flips direction, the gear rotates through that gap before teeth touch again.",
        draw: K.art({ head: "The gap", draw: (g, t, p) => {
          const s = Math.sin(t * 2.2); const off = s > 0 ? 0 : -50 * Math.min(1, -s * 3);
          g.ctx.save(); g.ctx.translate(off, 0);
          for (let i = 0; i < 4; i++) g.poly([[260 + i * 160, 820], [300 + i * 160, 700], [360 + i * 160, 700], [400 + i * 160, 820]], { fill: "#1A2A44", stroke: C.line, w: 4, close: true });
          g.ctx.restore();
          for (let i = 0; i < 4; i++) g.poly([[330 + i * 160, 640], [370 + i * 160, 760], [430 + i * 160, 760], [470 + i * 160, 640]].map(([x, y]) => [x - 70, y + 120 - 120]), { fill: "rgba(255,138,61,0.15)", stroke: g.acc, w: 4, close: true });
          g.label(s > 0 ? "load pushes → contact" : "load flips → free travel", 540, 1060, { align: "center", color: s > 0 ? C.good : C.bad });
          g.dim(300, 920, 350, 920, "gap", { color: C.warn });
        } }) },
      { say: "On a long arm the gap gets multiplied. Just one degree at the pivot moves the end of a five foot elevator about an inch.",
        draw: K.art({ head: "Amplified at the tip", draw: (g, t, p) => {
          const a = (Math.sin(t * 2) * 1.5 - 60) * D2R;
          g.circle(260, 1150, 26, { fill: g.acc });
          const L = 760; g.line(260, 1150, 260 + Math.cos(a) * L, 1150 + Math.sin(a) * L, { color: C.line, w: 18 });
          g.circle(260 + Math.cos(a) * L, 1150 + Math.sin(a) * L, 22, { fill: C.ink });
          g.text("1° at pivot", 300, 1240, { font: "mono", size: 32, color: g.acc });
          g.text("≈ 1 in at 5 ft", 640, 560, { font: "mono", size: 36, color: C.warn });
        } }) },
      { say: "You fixed it with tension springs that preload the gears, so the teeth always touch on one side. Other options: a split anti-backlash gear, or belts and chain, which you'd pick next time.",
        draw: K.compare({ head: "Taking up slack", left: { h: "Gears", items: ["Compact", "Wear opens the gap", "Needs preload springs"] }, right: { h: "Belt / chain", items: ["Teeth always loaded", "Tensioner takes up wear", "Bigger, quieter"] }, verdict: "Also: put the biggest reduction in the last stage, so upstream slop shrinks." }) },
      { say: "The key insight: backlash upstream gets divided by every reduction after it. Only the final stage really matters.",
        draw: K.end({ text: "Slop is divided by every stage after it", sub: "Make the final stage tight: big reduction, preloaded, or belt driven." }) },
    ],
  });

  // ===== 5. Keyboard ghosting =====
  function matrix(g, pressed, o = {}) {
    const x0 = 260, y0 = 640, s = 230;
    for (let r = 0; r < 3; r++) g.line(x0 - 90, y0 + r * s, x0 + 2 * s + 90, y0 + r * s, { color: o.rowCol && o.rowCol[r] ? o.rowCol[r] : C.faint, w: 6 });
    for (let c = 0; c < 3; c++) g.line(x0 + c * s, y0 - 90, x0 + c * s, y0 + 2 * s + 90, { color: o.colCol && o.colCol[c] ? o.colCol[c] : C.faint, w: 6 });
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
      const k = pressed[r * 3 + c];
      g.rect(x0 + c * s - 52, y0 + r * s - 52, 104, 104, { fill: k === 2 ? "rgba(255,106,106,0.35)" : k ? "rgba(183,156,255,0.35)" : "#16243A", stroke: k === 2 ? C.bad : k ? g.acc : C.line, w: 4, r: 14 });
      if (o.diodes) { const dx = x0 + c * s + 70, dy = y0 + r * s; g.poly([[dx - 18, dy - 16], [dx - 18, dy + 16], [dx + 12, dy]], { fill: C.warn, close: true }); g.line(dx + 14, dy - 16, dx + 14, dy + 16, { color: C.warn, w: 4 }); }
    }
    g.text("ROWS", 120, y0 - 120, { font: "mono", size: 28, color: C.dim }); g.text("COLS", x0 + 2 * s + 40, y0 - 120, { font: "mono", size: 28, color: C.dim });
  }
  TF.reel({
    id: "keyboard-ghosting", title: "Ghost keys and the diode fix", topic: "keyboards", level: 2,
    tags: ["matrix", "diodes", "QMK", "Alice build"], hook: "Why your hand-wired Alice needed a diode on every switch",
    deeper: "Keyboard matrix ghosting and masking, why per-switch diodes allow full NKRO, and COL2ROW vs ROW2COL in QMK",
    scenes: [
      { say: "Remember the phantom keypresses on your hand-wired Alice? That's ghosting, and it's built into how keyboard matrices work.",
        draw: K.title({ kicker: "Custom Alice build", title: "Ghost keys", sub: "Why every switch got its own diode." }) },
      { say: "A matrix saves pins. Your Pro Micro scans one row at a time and reads which columns light up. Each switch is just a bridge between a row and a column.",
        draw: K.art({ head: "Scan a row", draw: (g, t, p) => {
          const r = Math.floor(t * 1.5) % 3; const rowCol = [0, 1, 2].map((i) => (i === r ? g.acc : null));
          const pressed = [0, 0, 0, 0, 1, 0, 0, 0, 0]; matrix(g, pressed, { rowCol, colCol: [null, r === 1 ? g.acc : null, null] });
          g.label("row " + (r + 1) + " driven", 540, 1250, { align: "center" });
        } }) },
      { say: "Now hold three keys at the corners of a rectangle. Current sneaks backwards through one of them, and the fourth corner reads as pressed. A ghost.",
        draw: K.art({ head: "Sneak path", draw: (g, t, p) => {
          const pressed = [1, 1, 0, 1, p > 0.55 ? 2 : 0, 0, 0, 0, 0];
          matrix(g, pressed, { rowCol: [g.acc, null, null], colCol: [null, p > 0.4 ? C.bad : null, null] });
          const k = seg(p, 0.2, 0.55);
          g.poly([[260, 640], [490, 640], [490, 870], [260, 870]].slice(0, 1 + Math.floor(k * 3.99)), { stroke: C.bad, w: 10, glow: 20 });
          if (p > 0.55) g.label("ghost!", 490, 1010, { color: C.bad, align: "center" });
        } }) },
      { say: "A diode lets current flow one way only. Put one on every switch, and the backwards path is blocked. Every combination reads correctly.",
        draw: K.art({ head: "One-way valves", draw: (g, t, p) => {
          matrix(g, [1, 1, 0, 1, 0, 0, 0, 0, 0], { diodes: p > 0.25, rowCol: [g.acc, null, null] });
          if (p > 0.5) g.label("reverse path blocked ✓", 540, 1250, { color: C.good, align: "center" });
        } }) },
      { say: "Your diodes point from column to row, so in QMK the setting is COL2ROW. Get that backwards and nothing types at all.",
        draw: K.code({ head: "QMK config", lines: ["// config.h", "#define MATRIX_ROWS 5", "#define MATRIX_COLS 13", "#define DIODE_DIRECTION COL2ROW", "", "// 5 + 13 = 18 pins → 65 keys"], hl: [3] }) },
      { say: "Rows plus columns is pins, rows times columns is keys. That's how 18 pins ran 65 switches.",
        draw: K.end({ text: "Rows + cols = pins. Rows × cols = keys.", sub: "5 × 13 matrix: 18 pins, up to 65 switches, zero ghosts with diodes." }) },
    ],
  });

  // ===== 6. Drone wind =====
  TF.reel({
    id: "drone-wind", title: "Your drone is a wind sensor", topic: "drones", level: 3,
    tags: ["wind estimation", "IMU", "UCSC research", "multirotor"], hook: "How a hovering drone's tilt gives away the wind speed",
    deeper: "Estimating wind speed from multirotor attitude: the tilt-drag balance, the dynamic particle model, calibration against an anemometer, and error sources",
    scenes: [
      { say: "To hold still in wind, a drone has to lean into it. That lean angle tells you how hard the wind is blowing.",
        draw: K.title({ kicker: "UC Santa Cruz research", title: "Your drone is a wind sensor" }) },
      { say: "Thrust tilts with the drone. The vertical part holds the weight. The sideways part cancels the wind's drag.",
        draw: K.art({ head: "Lean into it", draw: (g, t, p) => {
          const th = 14 * D2R * E.out(seg(p, 0.05, 0.3)) + Math.sin(t * 3) * 0.01;
          const cx = 540, cy = 860; const c = g.ctx;
          for (let i = 0; i < 7; i++) { const k = (t * 0.9 + i / 7) % 1; g.arrow(980 - k * 300 - 120, 620 + i * 70, 980 - k * 300 - 260, 620 + i * 70, { color: C.dim, w: 3, alpha: 0.6 * (1 - Math.abs(k - 0.5) * 2) + 0.1 }); }
          c.save(); c.translate(cx, cy); c.rotate(-th);
          g.rect(-210, -14, 420, 28, { fill: "#1A2A44", stroke: C.line, w: 4, r: 8 });
          [-210, 210].forEach((x) => { g.rect(x - 14, -40, 28, 30, { fill: C.line }); g.line(x - 120, -48, x + 120, -48, { color: g.acc, w: 6, alpha: 0.7 }); });
          g.arrow(0, 0, 0, -300 * seg(p, 0.3, 0.5), { color: g.acc, w: 7 });
          c.restore();
          const kk = seg(p, 0.5, 0.8);
          g.arrow(cx, cy, cx, cy - 290 * kk, { color: C.ink, w: 5, dash: [10, 8] });
          g.arrow(cx, cy, cx - 72 * kk, cy, { color: C.ink, w: 5, dash: [10, 8] });
          g.arrow(cx + 300, cy + 140, cx + 300 - 120 * kk, cy + 140, { color: C.dim, w: 5 });
          if (p > 0.8) { g.label("thrust", 620, 520); g.label("drag from wind", 700, 1060, { color: C.dim }); g.label("θ", 470, 760, { color: C.ink }); }
        } }) },
      { say: "Balance the forces and you get this. Tangent of the tilt equals drag over weight. Drag grows with wind speed squared.",
        draw: K.formula({ head: "Force balance", parts: [["tan θ"], ["="], ["½ρC", "#7CC8FF", "drag"], ["Av²", "#7CC8FF", "area · wind²"], ["/"], ["mg", "#FFC24D", "weight"]], note: "Solve for v: wind speed = √( 2·m·g·tan θ / (ρ·Cd·A) )" }) },
      { say: "The IMU already logs tilt. So the flight log becomes a wind log, if you calibrate drag against a real anemometer, like your Trisonica Mini.",
        draw: K.bullets({ head: "From log to wind", items: [["Tilt from the IMU", "roll and pitch in every ArduPilot log"], ["Calibrate Cd·A", "fly beside the Trisonica Mini anemometer"], ["Check against ERA5", "your altitude-adjusted wind profile"]] }) },
      { say: "Your result, around three meters per second, landed in the same ballpark as ERA5. A cheap printed frame doing a weather instrument's job.",
        draw: K.stat({ kicker: "Your estimate", value: 3.4, unit: " m/s", dp: 1, label: "horizontal wind from tilt, same ballpark as ERA5 reanalysis" }) },
    ],
  });

  // ===== 7. Two-link IK =====
  function arm(g, a1, a2, L1, L2, ox, oy, col) {
    const x1 = ox + Math.cos(a1) * L1, y1 = oy - Math.sin(a1) * L1;
    const x2 = x1 + Math.cos(a1 + a2) * L2, y2 = y1 - Math.sin(a1 + a2) * L2;
    g.line(ox, oy, x1, y1, { color: col || C.line, w: 22 }); g.line(x1, y1, x2, y2, { color: col || C.line, w: 16 });
    g.circle(ox, oy, 26, { fill: "#0A1220", stroke: C.ink, w: 5 }); g.circle(x1, y1, 20, { fill: "#0A1220", stroke: C.ink, w: 5 }); g.circle(x2, y2, 14, { fill: g.acc });
    return [x2, y2, x1, y1];
  }
  function ik(x, y, L1, L2, up) {
    const d2 = x * x + y * y; let c2 = (d2 - L1 * L1 - L2 * L2) / (2 * L1 * L2); c2 = clamp(c2, -1, 1);
    const a2 = (up ? 1 : -1) * Math.acos(c2);
    const a1 = Math.atan2(y, x) - Math.atan2(L2 * Math.sin(a2), L1 + L2 * Math.cos(a2));
    return [a1, a2];
  }
  TF.reel({
    id: "ik-two-link", title: "Inverse kinematics in 45 seconds", topic: "robots", level: 3,
    tags: ["robot arm", "IK", "5-DOF arm", "law of cosines"], hook: "The law-of-cosines trick behind your robot arm's IK",
    deeper: "Closed-form inverse kinematics for a 2-link planar arm extended to a 5-DOF arm with a wrist: decoupling position and orientation",
    scenes: [
      { say: "Forward kinematics: joint angles in, hand position out. Inverse kinematics flips it. Where should the joints go to reach this point?",
        draw: K.title({ kicker: "5-DOF arm project", title: "Inverse kinematics", sub: "Point in, joint angles out." }) },
      { say: "For two links, it's just a triangle. The shoulder, the elbow and the target. You know all three side lengths.",
        draw: K.art({ head: "It's a triangle", draw: (g, t, p) => {
          const tx = 300 + Math.cos(t * 0.8) * 120, ty = 330 + Math.sin(t * 0.8) * 80;
          const [a1, a2] = ik(tx, ty, 380, 320, false);
          const [x2, y2, x1, y1] = arm(g, a1, a2, 380, 320, 300, 1180);
          g.line(300, 1180, x2, y2, { color: g.acc, w: 4, dash: [12, 10], alpha: seg(p, 0.3, 0.5) });
          if (p > 0.5) { g.label("L1", (300 + x1) / 2 - 90, (1180 + y1) / 2, { color: C.ink }); g.label("L2", (x1 + x2) / 2 + 20, (y1 + y2) / 2, { color: C.ink }); g.label("d", (300 + x2) / 2 + 30, (1180 + y2) / 2 + 40); }
        } }) },
      { say: "The law of cosines gives the elbow angle directly. Then one atan2 gives the shoulder.",
        draw: K.formula({ head: "Elbow from the law of cosines", parts: [["cos θ₂"], ["="], ["(d² − L1² − L2²)", "#FF9F68", "triangle"], ["/"], ["2·L1·L2"]], note: "θ₁ = atan2(y, x) − atan2(L2·sin θ₂, L1 + L2·cos θ₂)" }) },
      { say: "Notice there are two answers: elbow up and elbow down. Your code has to pick one, every time.",
        draw: K.art({ head: "Two solutions", draw: (g, t, p) => {
          const tx = 420, ty = 300;
          const s1 = ik(tx, ty, 380, 320, false), s2 = ik(tx, ty, 380, 320, true);
          g.ctx.save(); g.ctx.globalAlpha = 0.95; arm(g, s1[0], s1[1], 380, 320, 300, 1180, C.line); g.ctx.restore();
          g.ctx.save(); g.ctx.globalAlpha = E.out(seg(p, 0.3, 0.6)); arm(g, s2[0], s2[1], 380, 320, 300, 1180, g.acc); g.ctx.restore();
          g.pulse(300 + tx, 1180 - ty, 18, t);
          if (p > 0.6) { g.label("elbow up", 760, 600, { color: C.line }); g.label("elbow down", 760, 1000); }
        } }) },
      { say: "For your 5 DOF arm: solve the wrist center with this triangle, then let the last two joints set orientation. Base yaw is just atan2 of the target.",
        draw: K.bullets({ head: "Scale it to 5 DOF", items: [["Base yaw = atan2(y, x)", "turn the plane toward the target"], ["Shoulder + elbow", "this triangle, aimed at the wrist center"], ["Wrist pitch + roll", "whatever is left to point the tool"]] }) },
    ],
  });

  // ===== 8. PID =====
  function simArm(kp, ki, kd, T = 3, dt = 0.005) {
    // pivot arm with gravity, setpoint 60 deg
    let th = 0, w = 0, I = 0, prevE = null; const sp = 60 * D2R; const pts = [];
    for (let t = 0; t <= T; t += dt) {
      const e = sp - th; I += e * dt; const de = prevE == null ? 0 : (e - prevE) / dt; prevE = e;
      let u = kp * e + ki * I + kd * de; u = clamp(u, -12, 12);
      const acc = (u * 9 - 3.2 * w - 18 * Math.cos(th)) / 1.0;
      w += acc * dt; th += w * dt;
      if (Math.round(t / dt) % 10 === 0) pts.push([t, th / D2R]);
    }
    return pts;
  }
  // clean second-order step responses (teaching curves): final value, damping ratio, natural freq
  function step(fin, z, wn, T = 3) {
    const pts = [], wd = wn * Math.sqrt(1 - z * z);
    for (let t = 0; t <= T; t += 0.02) pts.push([t, fin * (1 - Math.exp(-z * wn * t) * (Math.cos(wd * t) + (z / Math.sqrt(1 - z * z)) * Math.sin(wd * t)))]);
    return pts;
  }
  const pP = step(47, 0.32, 6), pPI = step(60, 0.4, 5), pPID = step(60, 0.92, 6.5);
  TF.reel({
    id: "pid-50", title: "PID in 50 seconds", topic: "controls", level: 1,
    tags: ["PID", "arm", "tuning", "WPILib"], hook: "What P, I and D each actually do to an arm",
    deeper: "PID tuning for an FRC arm with gravity: why P alone droops, how I removes steady-state error, why D damps, and when to use feedforward instead",
    scenes: [
      { say: "PID is three reactions to one number: the error between where your arm is and where you want it.",
        draw: K.title({ kicker: "Controls", title: "PID in 50 seconds" }) },
      { say: "P pushes in proportion to the error. But gravity pulls the arm down, so P alone settles short. That leftover is steady state error.",
        draw: K.chart({ head: "P only", xr: [0, 3], yr: [0, 80], xl: "time (s)", yl: "angle (°)", series: [{ pts: [[0, 60], [3, 60]], color: "#4A5D78" }, { pts: pP, color: "#4FD1FF", label: "sags" }] }) },
      { say: "I adds up error over time. The longer you're short, the harder it pushes, until the gap closes. The price is overshoot.",
        draw: K.chart({ head: "P + I", xr: [0, 3], yr: [0, 80], xl: "time (s)", yl: "angle (°)", series: [{ pts: [[0, 60], [3, 60]], color: "#4A5D78" }, { pts: pP, color: "#4A5D78" }, { pts: pPI, color: "#FFC24D", label: "overshoots" }] }) },
      { say: "D reacts to how fast the error is changing. It brakes the arm as it approaches the target, so the overshoot disappears.",
        draw: K.chart({ head: "P + I + D", xr: [0, 3], yr: [0, 80], xl: "time (s)", yl: "angle (°)", series: [{ pts: [[0, 60], [3, 60]], color: "#4A5D78" }, { pts: pPI, color: "#4A5D78" }, { pts: pPID, color: "#47D7A6", label: "settles" }] }) },
      { say: "Pro tip for arms: cancel gravity with a feedforward term first. Then PID only has to fix small errors, and it barely needs I at all.",
        draw: K.formula({ head: "Arm output", parts: [["u"], ["="], ["kG·cos θ", "#47D7A6", "feedforward"], ["+"], ["PID(e)", "#4FD1FF", "feedback"]], note: "Gravity is predictable. Don't make I learn it every match." }) },
    ],
  });
})();
