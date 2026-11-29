/* Pack 11: FRC design craft */
(function () {
  const { K, E, seg, clamp, lerp, C } = TF;

  TF.reel({
    id: "cycle-time", title: "Cycle-time math wins matches", topic: "frc", level: 1,
    tags: ["strategy", "cycle time", "scoring"], hook: "Find the slowest step and fix only that",
    deeper: "FRC cycle-time analysis: breaking a cycle into intake, travel, align and score, estimating points per match, and prioritizing design changes",
    scenes: [
      { say: "Before you design a mechanism, do the cycle math. It tells you which mechanism actually matters.", draw: K.title({ kicker: "FRC strategy", title: "Cycle-time math" }) },
      { say: "Break one scoring cycle into steps: intake, drive, line up, score. Time each one honestly.", draw: K.art({ head: "One cycle", draw: (g, t, p) => {
          const steps = [["intake", 2.5, "#4FD1FF"], ["drive", 4, "#FFC24D"], ["align", 3, "#FF6A6A"], ["score", 1, "#47D7A6"]]; let x = 100; const tot = 10.5;
          steps.forEach(([n, s, col], i) => { const w = (s / tot) * 880 * E.out(seg(p, i * 0.12, i * 0.12 + 0.25)); g.rect(x, 760, w, 120, { fill: col, alpha: 0.75, r: 8 }); if (w > 60) { g.text(n, x + w / 2, 840, { font: "mono", size: 28, align: "center", color: "#0A1220" }); g.text(s + " s", x + w / 2, 940, { font: "mono", size: 30, align: "center", color: C.ink }); } x += (s / tot) * 880; });
          if (p > 0.7) g.label("alignment is the biggest slice", 540, 1080, { align: "center", color: C.bad });
        } }) },
      { say: "Points per match is cycles times points per cycle. With 135 seconds of teleop and 10 and a half second cycles, that's about 12 cycles.", draw: K.formula({ head: "Throughput", parts: [["cycles"], ["="], ["135 s", "#4FD1FF", "teleop"], ["/"], ["10.5 s", "#FFC24D", "per cycle"], ["≈"], ["12"]] }) },
      { say: "Shaving 2 seconds off alignment, with vision or a turret like yours, adds about 3 cycles. A faster intake would barely matter.", draw: K.end({ text: "Fix the biggest slice first", sub: "Your turret existed for exactly this: score without stopping to align." }) },
    ],
  });

  TF.reel({
    id: "pushing-traction", title: "Who wins a pushing match?", topic: "frc", level: 1,
    tags: ["traction", "defense", "drivetrain", "friction"], hook: "Weight times grip, not motor power",
    deeper: "FRC pushing matches: traction limits, normal force, wheel tread coefficient, gearing for torque, current limits, and swerve vs tank in contact",
    scenes: [
      { say: "Two robots shove each other. Most people think the one with more motor power wins. Usually it's the one with more grip.", draw: K.title({ kicker: "FRC drivetrains", title: "Pushing matches" }) },
      { say: "The most force a robot can push with is its wheel friction: friction coefficient times the weight on its wheels. Past that, wheels just spin.", draw: K.formula({ head: "Max push", parts: [["F"], ["="], ["μ", "#FFC24D", "tread grip"], ["·"], ["N", "#4FD1FF", "weight on wheels"]], note: "μ ≈ 1 for good tread on carpet → push ≈ your own weight." }) },
      { say: "So with equal weight, better tread wins. And if your motors can already spin the wheels, more power does nothing. That's why teams current limit drivetrains.", draw: K.compare({ head: "What helps", left: { h: "Does help", items: ["Fresh, grippy tread", "Max legal weight", "Weight over driven wheels"] }, right: { h: "Doesn't", items: ["More motor power", "if wheels already slip"] } }) },
      { say: "Swerve modules can also turn to face the push, so all four wheels fight straight back. That's part of why swerve owns defense now.", draw: K.end({ text: "Grip wins, not power" }) },
    ],
  });

  TF.reel({
    id: "swerve-history", title: "Why swerve took over FRC", topic: "frc", level: 1,
    tags: ["swerve", "history", "COTS"], hook: "From rare and custom to nearly every robot",
    deeper: "The history of swerve in FRC: early custom modules, COTS modules from SDS, WCP, REV and others, brushless motors, and software libraries",
    scenes: [
      { say: "A decade ago, only a few elite FRC teams ran swerve. Now it's nearly everywhere. Three things changed.", draw: K.title({ kicker: "FRC history", title: "How swerve took over" }) },
      { say: "First, off the shelf modules. Vendors started selling complete, proven swerve modules, so teams didn't have to design and machine their own.", draw: K.bullets({ head: "What changed", items: [["COTS modules", "buy, bolt on, done"], ["Brushless motors", "small, powerful, built-in encoders"], ["Software", "WPILib kinematics, vendor libraries, path planners"]] }) },
      { say: "Second, brushless motors with integrated controllers and encoders made each module compact and precise. Third, open software made the math a library call.", draw: K.timeline({ head: "Brushless in FRC", items: [["2019", "REV NEO arrives"], ["2020", "Falcon 500"], ["2024", "Kraken X60"]] }) },
      { say: "Now the hard part isn't building swerve. It's tuning it, protecting the modules, and driving it well.", draw: K.end({ text: "Buy the module, master the software" }) },
    ],
  });

  TF.reel({
    id: "master-sketch", title: "Top-down CAD with a master sketch", topic: "cad", level: 2,
    tags: ["Onshape", "master sketch", "design intent"], hook: "How good FRC teams CAD a whole robot fast",
    deeper: "Top-down design in Onshape: master sketches, derived parts, configurations, variables, and design intent for fast iteration",
    scenes: [
      { say: "The fastest FRC CAD teams start every robot the same way: one master sketch that defines the whole robot in 2D.", draw: K.title({ kicker: "Onshape", title: "The master sketch" }) },
      { say: "Draw the frame perimeter, bumper zone, elevator travel, intake reach and game piece path in one side view. Every mechanism is a few lines.", draw: K.art({ head: "Robot on one sketch", draw: (g, t, p) => {
          const k = (a) => E.out(seg(p, a, a + 0.2)); g.rect(220, 980, 640, 120, { stroke: C.line, w: 4, alpha: k(0) }); g.rect(200, 1000, 680, 80, { stroke: C.dim, w: 3, dash: [10, 8], alpha: k(0.1) });
          g.line(420, 980, 420, 520, { color: g.acc, w: 5, alpha: k(0.25) }); g.line(420, 520, 620, 460, { color: g.acc, w: 5, alpha: k(0.35) }); g.circle(860, 940, 60, { stroke: "#FFC24D", w: 4, alpha: k(0.45) });
          g.poly([[900, 940], [760, 900], [520, 760], [440, 560]], { stroke: "#47D7A6", w: 4, dash: [12, 8], alpha: k(0.55) });
          if (p > 0.7) { g.label("frame", 240, 1150, { color: C.line }); g.label("elevator", 360, 500, {}); g.label("piece path", 620, 760, { color: "#47D7A6" }); }
        } }) },
      { say: "Then every part references that sketch. Change the elevator height in one place, and the parts, belts and bearing positions update.", draw: K.bullets({ head: "Why it works", items: [["One source of truth", "geometry lives in one sketch"], ["Derived parts", "mechanisms follow the sketch"], ["Variables", "change one number, rebuild all"]] }) },
      { say: "That's how teams go from game reveal to a full robot CAD in days. Try it this offseason, so you're fast on January 9th.", draw: K.end({ text: "Sketch the robot, then the parts" }) },
    ],
  });

  TF.reel({
    id: "fits", title: "Press fit, slip fit, and H7", topic: "cad", level: 2,
    tags: ["tolerances", "fits", "bearings", "machining"], hook: "How to dimension a bearing bore",
    deeper: "ISO fits and tolerances for shafts and bores: H7/g6 clearance, H7/k6 transition, H7/p6 interference, and practical FRC tolerancing",
    scenes: [
      { say: "When you machined bearing bores for your drivetrain, what size did you aim for? Exactly the bearing size isn't the answer.", draw: K.title({ kicker: "Machining", title: "Designing fits" }) },
      { say: "Fits come in three families. Clearance fits slide. Transition fits are snug. Interference fits need force or heat to assemble.", draw: K.compare({ head: "Three families", left: { h: "Clearance", items: ["Shaft smaller than hole", "Slides, rotates"] }, right: { h: "Interference", items: ["Shaft bigger than hole", "Pressed, stays put"] }, verdict: "Transition fits live in between: snug, may need a tap." }) },
      { say: "Engineers write these with codes like H7 slash g6: a hole tolerance and a shaft tolerance. H7 over p6 is a light press fit for bearings.", draw: K.bullets({ head: "Common codes", items: [["H7 / g6", "precise sliding fit"], ["H7 / k6", "snug, locating"], ["H7 / p6", "light press fit"]] }) },
      { say: "On a 1.125 inch FRC bearing, the difference between slip and press is only about one to two thousandths of an inch. Measure, don't guess.", draw: K.end({ text: "Thousandths decide the fit", sub: "Test-bore a scrap piece first. Every machine cuts a little differently." }) },
    ],
  });

  TF.reel({
    id: "fatigue", title: "Why parts break after a thousand hits", topic: "mechanisms", level: 2,
    tags: ["fatigue", "aluminum", "failure"], hook: "Small loads, repeated, crack metal",
    deeper: "Metal fatigue: S-N curves, endurance limits for steel vs aluminum, crack initiation at stress risers, and designing for cycles",
    scenes: [
      { say: "A bracket survives every hit in week one, then cracks at championships. Same load. That's fatigue.", draw: K.title({ kicker: "Materials", title: "Fatigue" }) },
      { say: "Every load cycle grows microscopic cracks a tiny bit. Enough cycles, and a load far below the material's strength breaks the part.", draw: K.chart({ head: "Stress vs cycles to failure", xr: [3, 8], yr: [0, 1.1], xl: "log₁₀ cycles", yl: "stress", series: [{ pts: Array.from({ length: 26 }, (_, i) => { const x = 3 + i * 0.2; return [x, x < 6 ? 1 - (x - 3) * 0.17 : 0.49]; }), color: "#9FC3EA", label: "steel" }, { pts: Array.from({ length: 26 }, (_, i) => { const x = 3 + i * 0.2; return [x, 0.95 - (x - 3) * 0.13]; }), color: "#FF6A6A", label: "aluminum" }] }) },
      { say: "Steel has an endurance limit: below a certain stress, it lasts essentially forever. Aluminum doesn't. Given enough cycles, any load eventually cracks it.", draw: K.compare({ head: "Steel vs aluminum", left: { h: "Steel", items: ["Endurance limit", "Infinite life if stressed low"] }, right: { h: "Aluminum", items: ["No true limit", "Design for a cycle count"] } }) },
      { say: "Cracks start at sharp corners and holes. Add fillets, deburr edges, and inspect high-cycle parts between events.", draw: K.end({ text: "Round the corners, count the cycles" }) },
    ],
  });

  TF.reel({
    id: "stress-concentration", title: "Why holes triple the stress", topic: "cad", level: 2,
    tags: ["stress concentration", "FEA", "lightening holes"], hook: "Lightening holes, done carefully",
    deeper: "Stress concentration factors: holes, notches, fillet radii, how FEA shows hot spots, and how to place lightening pockets",
    scenes: [
      { say: "You pocketed your drivetrain to save weight. Every hole and corner you cut changes how stress flows. Here's the rule.", draw: K.title({ kicker: "Design for strength", title: "Stress concentrations" }) },
      { say: "Stress flows around a hole like water around a rock. It bunches up at the sides, and for a round hole in a wide plate, peaks at three times the average.", draw: K.art({ head: "Flow around a hole", draw: (g, t, p) => {
          for (let i = 0; i < 13; i++) { const y0 = 620 + i * 50; const pts = []; for (let x = 120; x <= 960; x += 20) { const dx = x - 540, dy = y0 - 920; const r2 = dx * dx + dy * dy; const push = 90 * 90 * dy / Math.max(r2, 9000); pts.push([x, y0 + push * Math.exp(-dx * dx / 60000) * 0.9]); } g.poly(pts, { stroke: Math.abs(y0 - 920) < 130 ? C.bad : C.line, w: 3, alpha: 0.8 }); }
          g.circle(540, 920, 90, { fill: TF.C.bg0, stroke: C.ink, w: 4 }); if (p > 0.5) g.label("Kt ≈ 3 here", 760, 920, { color: C.bad });
        } }) },
      { say: "Sharp inside corners are even worse. A small fillet radius dramatically lowers the peak. That's why pockets should never have sharp corners.", draw: K.bullets({ head: "Rules", items: [["Fillet every inside corner", "bigger radius, lower peak"], ["Keep holes off the load path", "near the neutral axis"], ["Leave material at bolt holes", "they're already stress risers"]] }) },
      { say: "Your Onshape simulation shows exactly these hot spots. Pocket where it's blue, leave metal where it's red.", draw: K.end({ text: "Fillets and placement beat thickness" }) },
    ],
  });

  TF.reel({
    id: "rivets", title: "Why FRC robots are held together by rivets", topic: "mechanisms", level: 1,
    tags: ["rivets", "box tube", "fasteners"], hook: "Blind rivets vs bolts in thin-wall tube",
    deeper: "Blind rivets in FRC: shear strength, sizing, grip range, drilling, removal, and when to use bolts or rivet nuts instead",
    scenes: [
      { say: "Look closely at most FRC robots and you'll see hundreds of little rivets. Not bolts. Here's why.", draw: K.title({ kicker: "FRC fabrication", title: "Rivets everywhere" }) },
      { say: "A blind rivet installs from one side. You can't reach inside a closed box tube to hold a nut, so a fastener that works blind is exactly what you need.", draw: K.timeline({ head: "Installing a blind rivet", items: [["Drill", "match the rivet size"], ["Insert", "from one side"], ["Pull", "mandrel collapses the back"], ["Snap", "mandrel breaks off, done"]] }) },
      { say: "They're fast, cheap, light, and strong in shear. And if you need to remove one, drill the head off.", draw: K.compare({ head: "Rivet vs bolt", left: { h: "Rivet", items: ["One side access", "Seconds to install", "Can't retighten"] }, right: { h: "Bolt", items: ["Needs both sides", "Removable", "Clamps harder"] } }) },
      { say: "Rule of thumb: rivet the structure that never comes apart, bolt the things you'll service.", draw: K.end({ text: "Rivet the frame, bolt the mechanisms" }) },
    ],
  });

  TF.reel({
    id: "chain-vs-belt", title: "Chain or belt?", topic: "mechanisms", level: 1,
    tags: ["chain", "belt", "power transmission"], hook: "#25 chain vs HTD belts",
    deeper: "Choosing chain vs timing belt in FRC: load capacity, stretch, tensioning, wear, noise, center distance flexibility and failure modes",
    scenes: [
      { say: "Your 2025 elevator note said: next time, use belts or chain for the pivot. So which?", draw: K.title({ kicker: "Mechanisms", title: "Chain or belt?" }) },
      { say: "Chain handles big loads and shock, and you can make it any length with a chain breaker. But it stretches and needs tensioning.", draw: K.compare({ head: "Trade-offs", left: { h: "#25 / #35 chain", items: ["Very high load", "Any length", "Stretches, needs tension", "Noisy, needs care"] }, right: { h: "HTD belt", items: ["Light, quiet", "Almost no stretch", "Fixed lengths", "Can skip under shock"] } }) },
      { say: "A good rule: belts for high speed and moderate load, like shooters and drivetrain stages. Chain for slow, high torque final stages, like arm pivots.", draw: K.bullets({ head: "Where each goes", items: [["Belts", "shooters, gearbox stages, light arms"], ["Chain", "big pivots, climbers, heavy arms"], ["Either way", "always plan tensioning"]] }) },
      { say: "For your heavy pivoting elevator, #35 chain on the final stage with a tensioner would have taken that backlash right out.", draw: K.end({ text: "Belts for speed, chain for torque" }) },
    ],
  });

  TF.reel({
    id: "polycarb-loctite", title: "Never put Loctite on polycarbonate", topic: "making", level: 1,
    tags: ["polycarbonate", "threadlocker", "materials"], hook: "The REV test that cracks it",
    deeper: "Chemical stress cracking of polycarbonate: anaerobic threadlockers, solvents, safe alternatives like nylon-insert nuts, and REV's MAXComposite test",
    scenes: [
      { say: "REV has a short where a drop of thread locker makes polycarbonate crack. If your team uses polycarb, watch for this.", draw: K.title({ kicker: "Shop safety", title: "Loctite vs polycarb" }) },
      { say: "Polycarbonate is incredibly tough against impacts. But some chemicals, including many liquid thread lockers, attack it under stress and cause cracks.", draw: K.bullets({ head: "What attacks polycarb", items: [["Liquid threadlockers", "the classic one"], ["Some solvents", "acetone, certain cleaners"], ["Stress makes it worse", "a tight bolt + chemical = cracks"]] }) },
      { say: "Use nylon insert lock nuts instead, or threadlocker only on metal parts away from the plastic. REV's test compares their MAXComposite against polycarbonate.", draw: K.end({ text: "Nylocks near plastic", sub: "Find REV's short in the Videos tab." }) },
    ],
  });

  TF.reel({
    id: "brushless-era", title: "Brushed vs brushless in FRC", topic: "motors", level: 1,
    tags: ["CIM", "brushless", "motors", "go-kart"], hook: "Your tank kart's CIMs vs today's Krakens",
    deeper: "Brushed DC vs brushless motors: commutators and brushes, power density, efficiency, integrated controllers, and why FRC switched",
    scenes: [
      { say: "Your tank drive go kart ran four CIM motors. FRC robots today run brushless motors that are smaller and more powerful. What changed?", draw: K.title({ kicker: "Motors", title: "CIM to Kraken" }) },
      { say: "A brushed motor switches its own coils with spinning copper contacts and carbon brushes. Simple, but brushes wear, spark and waste energy.", draw: K.compare({ head: "Brushed vs brushless", left: { h: "Brushed (CIM)", items: ["Brushes switch current", "Simple controller", "Heavier, less efficient"] }, right: { h: "Brushless", items: ["Electronics switch current", "Needs smart controller", "More power per pound"] } }) },
      { say: "Brushless motors move switching into electronics, which needs rotor position, so FRC motors now come with built in encoders and controllers. One cable, closed loop out of the box.", draw: K.end({ text: "Electronics replaced the brushes", sub: "Same reason your scooter and drone use brushless: efficiency and power density." }) },
    ],
  });
})();
