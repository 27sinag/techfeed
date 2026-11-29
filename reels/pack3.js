/* Pack 3: making, materials, CAD, bearings */
(function () {
  const { K, E, seg, clamp, lerp, C } = TF;
  const D2R = Math.PI / 180;

  TF.reel({
    id: "al-6061-bend", title: "Why 6061 cracks when you bend it", topic: "making", level: 2,
    tags: ["aluminum", "6061-T6", "scooter", "sheet metal"], hook: "And why you TIG-welded your scooter instead",
    deeper: "Aluminum alloys for fabrication: 5052 vs 6061 tempers, minimum bend radius, heat-affected zone strength loss, and post-weld heat treatment",
    scenes: [
      { say: "On your scooter you TIG welded 6061 instead of bending it, because 6061 cracks on tight bends. Here's the metallurgy.", draw: K.title({ kicker: "Electric scooter build", title: "Why 6061 cracks" }) },
      { say: "6061 T6 is heat treated so tiny precipitates pin the metal's crystal structure. That makes it strong, but it can't stretch much before it tears.", draw: K.compare({ head: "Two alloys", left: { h: "5052-H32", items: ["Strain hardened", "Bends tight, ~1× thickness", "Weaker"] }, right: { h: "6061-T6", items: ["Precipitation hardened", "Needs a big bend radius", "~40% stronger"] }, verdict: "Bend 5052. Machine or weld 6061." }) },
      { say: "On a bend, the outside surface stretches. Tighter radius, more stretch. Past what T6 can take, it cracks on the outside of the bend.", draw: K.formula({ head: "Outer-fiber strain", parts: [["ε"], ["≈"], ["t", "#FF6B4A", "thickness"], ["/"], ["(2R + t)", "#4FD1FF", "radius"]], note: "1/4 in plate on a 1/4 in radius: ε ≈ 33%. 6061-T6 stretches about 8–12%." }) },
      { say: "Welding has its own catch. The heat undoes the T6 treatment near the weld, and that zone drops to roughly 60 percent of the original strength.", draw: K.stat({ kicker: "Strength near the weld", value: 60, unit: "%", dp: 0, label: "of 6061-T6's strength in the heat-affected zone, roughly" }) },
      { say: "So design welded 6061 frames around the weaker zone: put welds away from peak stress, or add gussets. Your boxy frame was a good call.", draw: K.end({ text: "Weld where stress is low", sub: "Or re-heat-treat the whole part after welding, if you have the oven." }) },
    ],
  });

  TF.reel({
    id: "tig-aluminum", title: "Why TIG uses AC for aluminum", topic: "making", level: 2,
    tags: ["TIG", "welding", "aluminum"], hook: "The invisible oxide layer you have to blast off",
    deeper: "TIG welding aluminum: AC balance, frequency, tungsten prep, filler choice 4043 vs 5356, and cleaning",
    scenes: [
      { say: "Steel gets TIG welded on DC. Aluminum needs AC. The reason is a skin you can't see.", draw: K.title({ kicker: "Welding", title: "AC for aluminum" }) },
      { say: "Aluminum instantly grows an oxide layer that melts at about 2000 degrees Celsius, while the metal underneath melts at about 660.", draw: K.compare({ head: "Melting points", left: { h: "Aluminum", items: ["≈ 660 °C"] }, right: { h: "Its oxide", items: ["≈ 2,070 °C"] }, verdict: "Melt the metal and the oxide just floats on top." }) },
      { say: "AC flips polarity many times a second. One half cleans, blasting the oxide off. The other half digs in and melts the metal.", draw: K.art({ head: "Two halves", draw: (g, t, p) => {
          const m = g.axes(110, 640, 880, 480, { xr: [0, 1], yr: [-1.2, 1.2], zero: 0 });
          g.plot((x) => (Math.sin(x * Math.PI * 6) > 0 ? 1 : -0.6), m, 0, 1, { color: g.acc, w: 6, p: seg(p, 0.05, 0.6), n: 600 });
          if (p > 0.6) { g.label("penetration (EN)", 300, 600, {}); g.label("cleaning (EP)", 700, 1170, { color: "#4FD1FF" }); }
        } }) },
      { say: "Balance control sets how much time goes to each half. More cleaning gives a frosty border around the bead. More penetration gives a narrower, deeper weld.", draw: K.bullets({ head: "Dial it in", items: [["AC balance", "cleaning vs penetration"], ["AC frequency", "higher = tighter arc"], ["Clean first", "stainless brush, acetone"]] }) },
    ],
  });

  TF.reel({
    id: "feeds-speeds", title: "Feeds and speeds in 50 seconds", topic: "making", level: 2,
    tags: ["CNC", "CAM", "chip load", "aluminum"], hook: "The two formulas behind every toolpath you write",
    deeper: "Feeds and speeds for small CNC mills in aluminum: surface speed, chip load, radial chip thinning, adaptive clearing and spindle limits",
    scenes: [
      { say: "Every toolpath you write in CAM comes down to two numbers: spindle speed and feed rate. Here's where they come from.", draw: K.title({ kicker: "CNC · CAM", title: "Feeds and speeds" }) },
      { say: "Speed starts with surface speed, how fast the cutting edge moves through material. Carbide in aluminum can run hundreds of feet per minute.", draw: K.formula({ head: "Spindle speed", parts: [["RPM"], ["="], ["3.82", null, ""], ["·"], ["SFM", "#FF6B4A", "surface ft/min"], ["/"], ["D", "#4FD1FF", "tool dia (in)"]], note: "800 SFM with a 1/4 in endmill → 12,200 RPM. Most small mills cap near 10,000." }) },
      { say: "Feed comes from chip load, how thick a chip each tooth takes. Too thin and the tool rubs and heats up. Too thick and it breaks.", draw: K.formula({ head: "Feed rate", parts: [["F"], ["="], ["RPM"], ["·"], ["z", "#FFC24D", "flutes"], ["·"], ["cₗ", "#FF6B4A", "chip load"]], note: "10,000 × 3 flutes × 0.002 in = 60 in/min" }) },
      { say: "Here's the trap. With a light side cut, chips get thinner than you programmed. That's chip thinning. Adaptive toolpaths bump the feed up to make up for it.", draw: K.art({ head: "Chip thinning", draw: (g, t, p) => {
          g.circle(400, 900, 160, { stroke: C.line, w: 5 }); g.circle(400, 900, 160, { fill: "rgba(255,107,74,0.12)" });
          const k = E.out(seg(p, 0.2, 0.6)); g.rect(560 - 60 * k, 680, 380, 440, { fill: "rgba(159,195,234,0.10)", stroke: C.dim, w: 3 });
          g.label("light radial cut → thin chips", 540, 1240, { align: "center" });
          g.text("fix: raise feed", 540, 1320, { font: "mono", size: 32, color: g.acc, align: "center", alpha: seg(p, 0.6, 0.8) });
        } }) },
      { say: "Rule of thumb: the chips should come off hot and the part should stay cool. If the part's hot, you're rubbing, not cutting.", draw: K.end({ text: "Hot chips, cool part" }) },
    ],
  });

  TF.reel({
    id: "climb-vs-conv", title: "Climb vs conventional milling", topic: "making", level: 2,
    tags: ["milling", "CNC", "manual mill", "finish"], hook: "Which way the tool bites, and why it matters",
    deeper: "Climb vs conventional milling: chip formation, surface finish, work hardening, deflection and backlash on manual machines",
    scenes: [
      { say: "Same endmill, same path, opposite directions. One gives a mirror finish. The other can yank the part on a manual mill.", draw: K.title({ kicker: "Machining", title: "Climb vs conventional" }) },
      { say: "In conventional milling, each tooth starts thin and ends thick. It rubs before it bites, which hurts finish and heats the edge.", draw: K.art({ head: "Conventional", draw: (g, t, p) => {
          const a = -t * 3; g.circle(540, 820, 150, { stroke: C.line, w: 5 }); for (let i = 0; i < 3; i++) { const b = a + i * 2.094; g.line(540, 820, 540 + Math.cos(b) * 150, 820 + Math.sin(b) * 150, { color: C.ink, w: 6 }); }
          g.rect(100, 970, 880, 220, { fill: "rgba(159,195,234,0.10)", stroke: C.dim, w: 3 });
          g.arrow(820, 640, 960, 640, { color: "#4FD1FF", w: 5 }); g.text("feed", 830, 610, { font: "mono", size: 28, color: "#4FD1FF" });
          g.text("thin → thick chip", 540, 1290, { font: "mono", size: 34, color: g.acc, align: "center" });
        } }) },
      { say: "In climb milling the tooth starts thick and exits thin. Cleaner cut, better finish, less heat. It's the default on rigid CNC machines.", draw: K.compare({ head: "Pick one", left: { h: "Conventional", items: ["Thin → thick chip", "Rubs on entry", "Safe with backlash"] }, right: { h: "Climb", items: ["Thick → thin chip", "Better finish", "Needs no backlash"] } }) },
      { say: "The catch: climb milling pulls the work toward the cutter. On a manual mill with leadscrew backlash, the table can lurch. Your CNC has ballscrews, so climb away.", draw: K.end({ text: "CNC: climb. Loose manual mill: conventional." }) },
    ],
  });

  TF.reel({
    id: "lathe-css", title: "Why the lathe speeds up while facing", topic: "making", level: 2,
    tags: ["lathe", "Tormach", "G96", "turning"], hook: "Constant surface speed, G96",
    deeper: "CNC lathe turning: G96 constant surface speed vs G97, max spindle clamp G50, and why the center of a facing pass is tricky",
    scenes: [
      { say: "Watch a CNC lathe face a part. As the tool moves toward the center, the spindle winds up faster and faster. That's on purpose.", draw: K.title({ kicker: "Tormach lathe", title: "Constant surface speed" }) },
      { say: "What matters to the tool is surface speed: how fast metal passes the edge. At the same RPM, the outside of a part moves much faster than the middle.", draw: K.art({ head: "Same RPM, different speed", draw: (g, t, p) => {
          const a = t * 4; g.circle(540, 880, 300, { stroke: C.line, w: 5 }); g.circle(540, 880, 90, { stroke: C.line, w: 4 });
          g.dot(540 + Math.cos(a) * 300, 880 + Math.sin(a) * 300, 16); g.dot(540 + Math.cos(a) * 90, 880 + Math.sin(a) * 90, 12, "#4FD1FF");
          g.label("fast", 870, 620, {}); g.label("slow", 620, 760, { color: "#4FD1FF" });
        } }) },
      { say: "G96 tells the control to hold surface speed constant, so RPM rises as the diameter shrinks.", draw: K.formula({ head: "G96 math", parts: [["RPM"], ["="], ["3.82"], ["·"], ["SFM", "#FF6B4A", "held constant"], ["/"], ["D", "#4FD1FF", "shrinking"]], note: "At D → 0, RPM → ∞. So you clamp it." }) },
      { say: "Near the center the math wants infinite RPM, so you cap it with a max spindle speed. Always set that clamp before you run a facing pass.", draw: K.end({ text: "G96 plus a spindle clamp", sub: "G50 S-max on most controls, or the max RPM field in PathPilot's conversational screens." }) },
    ],
  });

  TF.reel({
    id: "waterjet-vs-cnc", title: "Waterjet or CNC mill?", topic: "making", level: 1,
    tags: ["waterjet", "CNC", "FRC", "manufacturing"], hook: "How you decided which parts went where",
    deeper: "Choosing between abrasive waterjet, router, and CNC mill for FRC parts: tolerance, taper, edge finish, 3D features and cost",
    scenes: [
      { say: "Your portfolio says it plainly: 2D plates went to the waterjet, real 3D parts went on the 4 axis mill. Here's the logic.", draw: K.title({ kicker: "Team 4253 shop", title: "Waterjet or mill?" }) },
      { say: "An abrasive waterjet fires garnet in water at around 600 meters per second. It cuts anything, with no heat, but only straight through.", draw: K.stat({ kicker: "Jet speed", value: 600, unit: " m/s", dp: 0, label: "roughly twice the speed of sound in air" }) },
      { say: "That makes it perfect for plates, gussets and gearbox sides. But edges taper slightly, and holes come out rough, so bearing bores get finished on a mill.", draw: K.compare({ head: "Trade-offs", left: { h: "Waterjet", items: ["Any 2D profile", "No heat, no tool wear", "Slight taper, rough holes"] }, right: { h: "CNC mill", items: ["Pockets, steps, 3D", "Tight bores", "Slower setup"] } }) },
      { say: "The pro move: waterjet the profile, then put it on the mill just to ream bearing bores and add pockets. Fast and accurate.", draw: K.end({ text: "Jet the profile, mill the precision" }) },
    ],
  });

  TF.reel({
    id: "pa6cf-print", title: "Printing nylon-carbon parts that last", topic: "making", level: 2,
    tags: ["3D printing", "PA6-CF", "anisotropy", "gears"], hook: "Your herringbone hood rack was PA6-CF. Here's the care and feeding",
    deeper: "Printing engineering filaments like PA6-CF: drying, annealing, layer orientation, and designing printed gears",
    scenes: [
      { say: "Your shooter's adjustable hood ran on a printed herringbone rack in PA6 carbon fiber. Great material, if you handle it right.", draw: K.title({ kicker: "Shooter hood", title: "Printing PA6-CF" }) },
      { say: "Printed parts are weakest between layers. Pull along the layers and they're strong. Pull them apart and they can split at a fraction of the strength.", draw: K.art({ head: "Layer lines matter", draw: (g, t, p) => {
          for (let i = 0; i < 12; i++) g.rect(260, 640 + i * 44, 560, 38, { fill: i % 2 ? "#22324D" : "#1A2A44", stroke: C.line, w: 2, r: 4 });
          g.arrow(240, 900, 110, 900, { color: C.good, w: 7, p: seg(p, 0.2, 0.4) }); g.arrow(840, 900, 970, 900, { color: C.good, w: 7, p: seg(p, 0.2, 0.4) });
          g.arrow(540, 620, 540, 500, { color: C.bad, w: 7, p: seg(p, 0.5, 0.7) }); g.arrow(540, 1180, 540, 1300, { color: C.bad, w: 7, p: seg(p, 0.5, 0.7) });
          if (p > 0.4) g.label("strong", 180, 860, { color: C.good }); if (p > 0.7) g.label("weak", 640, 500, { color: C.bad });
        } }) },
      { say: "Nylon soaks up water from the air, and wet nylon prints stringy and weak. Dry it right before printing, and store it sealed.", draw: K.bullets({ head: "Nylon rules", items: [["Dry it", "several hours warm before printing"], ["Hardened nozzle", "carbon fiber eats brass"], ["Orient for load", "teeth loads along layers"], ["Anneal", "optional, for heat and stiffness"]] }) },
      { say: "Why herringbone? Each half is a helical gear, and the two angled halves cancel each other's side thrust. Smooth mesh, no axial push on your hood.", draw: K.end({ text: "Two helixes cancel the side push", sub: "Helical teeth mesh gradually, so they're quieter and spread the load." }) },
    ],
  });

  TF.reel({
    id: "truss-arms", title: "Why your drone arms used trusses", topic: "cad", level: 2,
    tags: ["drone", "bending", "truss", "3D printing"], hook: "Put material where bending stress lives",
    deeper: "Bending stress and second moment of area: why trusses and I-beams beat solid sections per gram, and how infill relates",
    scenes: [
      { say: "Your printed drone arms used lattice trusses instead of solid infill. That's the same reason bridges and I beams look the way they do.", draw: K.title({ kicker: "Wind-sensing drone", title: "Trusses beat solid" }) },
      { say: "When an arm bends, the top stretches and the bottom squishes. The middle barely does anything. It's called the neutral axis.", draw: K.art({ head: "Bending stress", draw: (g, t, p) => {
          const b = Math.sin(t * 2) * 30 * E.out(seg(p, 0, 0.3));
          g.poly([[160, 840], [920, 840 + b]], { stroke: C.line, w: 4 });
          for (let i = 0; i <= 10; i++) { const y = 700 + i * 28, s = (i - 5) / 5; g.line(160 + 380, y, 160 + 380 + s * 160, y, { color: s < 0 ? "#4FD1FF" : C.bad, w: 6 }); }
          g.line(540, 840, 940, 840, { color: g.acc, w: 3, dash: [10, 8] }); g.label("neutral axis", 780, 790, {});
          g.text("tension", 720, 1010, { font: "mono", size: 30, color: C.bad }); g.text("compression", 640, 680, { font: "mono", size: 30, color: "#4FD1FF" });
        } }) },
      { say: "Stress grows with distance from that axis. So material far from the middle works hard, and material near the middle mostly adds weight.", draw: K.formula({ head: "Bending stress", parts: [["σ"], ["="], ["M", "#FF8A3D", "moment"], ["·"], ["y", "#5BE0C6", "distance"], ["/"], ["I", "#4FD1FF", "stiffness"]], note: "I grows with distance squared. Move material outward, stiffness jumps." }) },
      { say: "A truss keeps thick top and bottom rails and uses thin diagonals to carry the shear between them. Same stiffness, a fraction of the plastic.", draw: K.end({ text: "Material far from the middle", sub: "Same reason FRC teams use box tube instead of solid bar." }) },
    ],
  });

  TF.reel({
    id: "double-shear", title: "Why your pivot bolts bent", topic: "mechanisms", level: 2,
    tags: ["bolts", "shear", "suspension", "scooter"], hook: "Single shear, double shear, and the spacer fix",
    deeper: "Bolted pivot joints: single vs double shear, bending from gaps, bushing and spacer design, and clamping a pivot correctly",
    scenes: [
      { say: "Your scooter's M8 suspension bolts bent under load. Spacers fixed it. Here's the mechanics behind that fix.", draw: K.title({ kicker: "Scooter suspension", title: "Bent pivot bolts" }) },
      { say: "If there's a gap between the plates, the bolt becomes a little beam. The load pushes on it like a diving board, and bending stress is far worse than shear.", draw: K.art({ head: "The gap problem", draw: (g, t, p) => {
          const b = 30 * E.out(seg(p, 0.2, 0.6));
          g.rect(300, 640, 60, 480, { fill: "#1A2A44", stroke: C.line, w: 4 }); g.rect(720, 640, 60, 480, { fill: "#1A2A44", stroke: C.line, w: 4 });
          g.rect(460, 760, 160, 240, { fill: "rgba(255,138,61,0.15)", stroke: g.acc, w: 4 });
          g.poly([[250, 880], [540, 880 + b], [830, 880]], { stroke: C.ink, w: 22 });
          g.arrow(540, 600, 540, 740, { color: C.bad, w: 7 }); if (p > 0.6) g.label("bolt bends", 540, 1220, { color: C.bad, align: "center" });
        } }) },
      { say: "Fill the gap with thick spacers and the load goes straight into the plates. The bolt only clamps the stack, so it sees almost pure shear.", draw: K.compare({ head: "Before vs after", left: { h: "Gap", items: ["Bolt acts as a beam", "Bending stress", "Bolt yields"] }, right: { h: "Spacers", items: ["Load bears on spacer", "Bolt clamps the stack", "Plates carry the force"] } }) },
      { say: "Best practice for pivots: double shear, a bushing or bearing for the motion, and a tight clamped stack so nothing rattles.", draw: K.end({ text: "Clamp the stack, let the bushing spin" }) },
    ],
  });

  TF.reel({
    id: "tapered-rollers", title: "Tapered roller bearings in your arm", topic: "mechanisms", level: 3,
    tags: ["bearings", "robot arm", "preload"], hook: "Why NSK 30206s carry radial and axial load",
    deeper: "Tapered roller bearing arrangements: back-to-back vs face-to-face, preload, and stiffness for robot joints",
    scenes: [
      { say: "Your robot arm joints used NSK 30206 tapered roller bearings, with a cup and cone design you tighten from one side. Here's why tapered.", draw: K.title({ kicker: "5-DOF robot arm", title: "Tapered roller bearings" }) },
      { say: "A ball bearing is happiest with radial load. A tapered roller sits at an angle, so it carries radial load and thrust along the shaft at the same time.", draw: K.art({ head: "Angled rollers", draw: (g, t, p) => {
          const c = g.ctx; c.save(); c.translate(540, 900); c.rotate(-0.35);
          g.rect(-200, -60, 400, 120, { fill: "rgba(255,159,104,0.18)", stroke: g.acc, w: 5, r: 18 }); c.restore();
          g.arrow(540, 640, 540, 790, { color: "#4FD1FF", w: 7, p: seg(p, 0.2, 0.4) }); g.arrow(240, 900, 360, 900, { color: C.warn, w: 7, p: seg(p, 0.45, 0.65) });
          if (p > 0.4) g.label("radial", 600, 660, { color: "#4FD1FF" }); if (p > 0.65) g.label("axial", 160, 840, { color: C.warn });
        } }) },
      { say: "Used in pairs facing opposite ways, they lock the joint in both axial directions. Tighten them together and you set preload, which removes play.", draw: K.compare({ head: "Paired arrangements", left: { h: "Back-to-back", items: ["Wide effective span", "Resists tipping moment", "Robot joints, spindles"] }, right: { h: "Face-to-face", items: ["Narrow span", "Tolerates misalignment", "Cheaper housings"] } }) },
      { say: "Preload is the secret to a stiff arm. A little squeeze removes clearance, so the joint doesn't wobble when the arm reaches out.", draw: K.end({ text: "Preload kills wobble", sub: "Too much preload heats the bearing. Snug, then back off a touch." }) },
    ],
  });

  TF.reel({
    id: "crossed-roller", title: "The $500 bearing in your arm's base", topic: "mechanisms", level: 2,
    tags: ["crossed roller", "bearings", "robot arm", "precision"], hook: "One bearing that resists every load direction",
    deeper: "Crossed roller bearings: geometry, moment capacity, precision classes like P5, and why robot bases and turntables use them",
    scenes: [
      { say: "Precision Motion Industries donated four P5 crossed roller bearings to your arm project, worth over 2000 dollars. One went in the base yaw axis. Here's why that bearing is special.", draw: K.title({ kicker: "5-DOF robot arm", title: "Crossed roller bearings" }) },
      { say: "Cylindrical rollers sit in a V groove, and every other one is turned 90 degrees. Half carry load one way, half the other.", draw: K.art({ head: "Alternating rollers", draw: (g, t, p) => {
          for (let i = 0; i < 7; i++) { const x = 180 + i * 120, y = 880, c = g.ctx; c.save(); c.translate(x, y); c.rotate(i % 2 ? Math.PI / 4 : -Math.PI / 4); g.rect(-38, -38, 76, 76, { fill: i % 2 ? "rgba(255,159,104,0.3)" : "rgba(79,209,255,0.25)", stroke: i % 2 ? g.acc : "#4FD1FF", w: 4, r: 6, alpha: E.out(seg(p, i * 0.06, i * 0.06 + 0.2)) }); c.restore(); }
          g.line(120, 800, 960, 800, { color: C.line, w: 4 }); g.line(120, 960, 960, 960, { color: C.line, w: 4 });
        } }) },
      { say: "So a single thin bearing handles radial load, thrust both ways, and tipping moment. Perfect for a turntable carrying an arm sticking out to the side.", draw: K.bullets({ head: "One bearing, all loads", items: [["Radial", "side push"], ["Axial", "both directions"], ["Moment", "the arm's leverage"]] }) },
      { say: "P5 is the precision class. Runout in microns. For a robot base, that means the whole arm starts from a rock solid axis.", draw: K.end({ text: "Thin, stiff, precise", sub: "Industrial robots and rotary tables use the same bearing at their base." }) },
    ],
  });

  TF.reel({
    id: "planimeter", title: "A machine that integrates", topic: "math", level: 3,
    tags: ["Green's theorem", "planimeter", "calculus"], hook: "Your 3D-printed planimeter, explained",
    deeper: "How the polar planimeter implements Green's theorem: the wheel measures the normal component of motion, and the integral telescopes to area",
    scenes: [
      { say: "You printed a polar planimeter: trace around a shape and a wheel tells you its area. It's Green's theorem made of plastic.", draw: K.title({ kicker: "Polar planimeter", title: "A machine that integrates" }) },
      { say: "Green's theorem says the area inside a closed curve can be found by walking only along its boundary.", draw: K.formula({ head: "Green's theorem (area)", parts: [["A"], ["="], ["∮", "#F5D06F", "around the edge"], ["x dy", "#4FD1FF", ""]], note: "No need to fill the inside. The boundary knows the area." }) },
      { say: "The planimeter's wheel only rolls when the tracer arm moves sideways to itself. Sliding along the arm just skids. So it measures exactly the part of motion the integral needs.", draw: K.art({ head: "The rolling wheel", draw: (g, t, p) => {
          const a = t * 0.9; const px = 300, py = 1150; const ex = px + Math.cos(a * 0.6 - 0.9) * 380, ey = py + Math.sin(a * 0.6 - 0.9) * 380;
          const tx = 600 + Math.cos(a) * 180, ty = 760 + Math.sin(a) * 140;
          g.circle(600, 760, 180, { stroke: C.dim, w: 3, dash: [8, 8] });
          g.line(px, py, ex, ey, { color: C.line, w: 10 }); g.line(ex, ey, tx, ty, { color: g.acc, w: 10 });
          g.circle(px, py, 14, { fill: C.ink }); g.circle(tx, ty, 12, { fill: g.acc, glow: 12 });
          const wx = lerp(ex, tx, 0.4), wy = lerp(ey, ty, 0.4); g.circle(wx, wy, 26, { stroke: "#4FD1FF", w: 5 });
          g.label("pole", px, py + 60, { color: C.ink, align: "center" }); g.label("wheel", wx + 60, wy, { color: "#4FD1FF" });
        } }) },
      { say: "Go once around the shape and everything else cancels. Area equals arm length times distance the wheel rolled. You got within 8.5 percent on a circle.", draw: K.formula({ head: "The readout", parts: [["A"], ["="], ["L", "#FF8A3D", "tracer arm"], ["·"], ["s", "#4FD1FF", "wheel roll"]], note: "Your same-length arms simplified the calibration." }) },
    ],
  });
})();
