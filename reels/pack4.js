/* Pack 4: motors, power, electronics, drones, vehicles */
(function () {
  const { K, E, seg, clamp, lerp, C } = TF;
  const D2R = Math.PI / 180;

  function motorArt(g, t, p, o = {}) {
    const cx = 540, cy = 880, R = 300, a = t * (o.spin || 1.2);
    g.circle(cx, cy, R + 30, { stroke: C.line, w: 4 });
    for (let i = 0; i < 14; i++) { const b = a + (i / 14) * Math.PI * 2; g.rect(cx + Math.cos(b) * (R + 10) - 22, cy + Math.sin(b) * (R + 10) - 22, 44, 44, { fill: i % 2 ? "#FF6A6A" : "#4FD1FF", alpha: 0.85, r: 6 }); }
    for (let i = 0; i < 12; i++) { const b = (i / 12) * Math.PI * 2, on = Math.floor(((a * 6) / (Math.PI * 2)) % 3) === i % 3;
      const x = cx + Math.cos(b) * (R - 70), y = cy + Math.sin(b) * (R - 70); const c = g.ctx; c.save(); c.translate(x, y); c.rotate(b);
      g.rect(-50, -26, 100, 52, { fill: on ? "rgba(255,209,102,0.55)" : "#1A2A44", stroke: on ? "#FFD166" : C.line, w: 3, r: 8, glow: on ? 18 : 0 }); c.restore(); }
    g.circle(cx, cy, 120, { fill: "#0A1220", stroke: C.line, w: 4 });
  }

  TF.reel({
    id: "bldc-commutation", title: "How a brushless motor spins", topic: "motors", level: 2,
    tags: ["BLDC", "commutation", "FOC", "Kraken"], hook: "Magnets chasing a rotating magnetic field",
    deeper: "Brushless motor commutation: six-step vs field-oriented control, hall sensors vs sensorless, and why FOC gives more torque per amp",
    scenes: [
      { say: "Every motor on your robots, scooter and drone is brushless. Here's what's actually happening inside.", draw: K.title({ kicker: "Motors", title: "How brushless motors spin", art: (g, t, p) => { g.ctx.save(); g.ctx.translate(540, 1160); g.ctx.scale(0.45, 0.45); g.ctx.translate(-540, -880); motorArt(g, t, p); g.ctx.restore(); } }) },
      { say: "Permanent magnets sit on the rotor. Copper coils sit on the stator. Energize coils in sequence, and the field rotates, dragging the magnets along.", draw: K.art({ head: "Chase the field", draw: (g, t, p) => motorArt(g, t, p) }) },
      { say: "The controller has to know where the rotor is to fire the right coils. That's commutation: hall sensors, an encoder, or reading back-EMF from the coils.", draw: K.bullets({ head: "Knowing rotor angle", items: [["Hall sensors", "cheap, coarse, 6 steps per cycle"], ["Encoder", "precise, enables smooth FOC"], ["Sensorless", "reads back-EMF, struggles at low speed"]] }) },
      { say: "Field oriented control keeps the stator field exactly 90 degrees ahead of the magnets, where torque per amp is highest. That's what the FOC mode on Krakens buys you.", draw: K.formula({ head: "Torque from current", parts: [["τ"], ["="], ["Kₜ", "#FFD166", "motor constant"], ["·"], ["I_q", "#4FD1FF", "torque current"]], note: "FOC puts all current into I_q, the part that makes torque." }) },
    ],
  });

  TF.reel({
    id: "hub-motor", title: "Your scooter's hub motor, explained", topic: "motors", level: 2,
    tags: ["hub motor", "scooter", "go-kart", "outrunner"], hook: "The wheel is the motor",
    deeper: "Hub motors vs mid-drives: torque, gearing, unsprung mass, heat, and sizing for a scooter, kart and 4x5 kW buggy",
    scenes: [
      { say: "Your scooter, your Crazy Kart, and the dune buggy all use hub motors. The wheel itself is the motor.", draw: K.title({ kicker: "Scooter · kart · buggy", title: "The wheel is the motor" }) },
      { say: "It's an outrunner. The stator with coils is bolted to the axle and stays still. The magnets ride inside the rim, so the whole tire spins.", draw: K.art({ head: "Inside out", draw: (g, t, p) => { motorArt(g, t, p, { spin: 0.8 }); g.circle(540, 880, 360, { stroke: C.ink, w: 26, alpha: 0.6 }); g.label("tire = rotor", 540, 1310, { align: "center" }); g.label("axle fixed", 540, 890, { align: "center", color: C.dim }); } }) },
      { say: "No gearbox, so all torque comes straight from the motor. Your 350 watt motor at 36 volts draws about 10 amps at full power.", draw: K.formula({ head: "Power", parts: [["P"], ["="], ["V", "#FFD166", "36 V"], ["·"], ["I", "#4FD1FF", "≈ 9.7 A"]], note: "350 W ÷ 36 V. Peak current at launch runs higher." }) },
      { say: "The downsides: hills are tough without gearing, and all that weight sits on the wheel, as unsprung mass. Suspension has to work harder to keep the tire planted.", draw: K.compare({ head: "Hub motor trade-offs", left: { h: "Pros", items: ["No chain or belt", "Silent", "Simple to build"] }, right: { h: "Cons", items: ["No gear reduction", "Heavy unsprung mass", "Heat stays in the wheel"] } }) },
      { say: "For the buggy's four 5 kilowatt hubs, that unsprung weight is why you need those big one meter shocks.", draw: K.stat({ kicker: "Dune buggy", value: 20, unit: " kW", dp: 0, label: "4 × 5 kW hub motors, one battery each" }) },
    ],
  });

  TF.reel({
    id: "stepper-vs-servo", title: "Why your pendulum couldn't balance", topic: "motors", level: 3,
    tags: ["stepper", "inverted pendulum", "torque", "control"], hook: "Steppers lose torque fast as speed goes up",
    deeper: "Stepper motor torque-speed curves, missed steps, and why balancing robots use BLDC or DC servo motors with current control",
    scenes: [
      { say: "Your inverted pendulum could swing up, but couldn't balance. Your diagnosis was right: the stepper couldn't react fast enough. Here's the physics.", draw: K.title({ kicker: "Inverted pendulum", title: "Why it couldn't balance" }) },
      { say: "A pendulum falls with a time constant set by its length. For about 30 centimeters, that's under 200 milliseconds. Your motor has to act inside that window.", draw: K.formula({ head: "How fast it falls", parts: [["τ"], ["="], ["√", null, ""], ["(L / g)", "#4FD1FF", "effective length"]], note: "L = 0.3 m → τ ≈ 0.17 s. Errors grow about e-fold every τ." }) },
      { say: "Stepper torque drops off a cliff as speed rises, because coil inductance stops current from building between steps. Fast corrections need speed and torque at the same time.", draw: K.chart({ head: "Torque vs speed", xr: [0, 3000], yr: [0, 1.1], xl: "rpm", yl: "torque", series: [{ pts: Array.from({ length: 40 }, (_, i) => { const w = i * 75; return [w, 1 / (1 + Math.pow(w / 600, 1.6))]; }), color: "#FF6A6A", label: "stepper" }, { pts: [[0, 1], [3000, 0.45]], color: "#47D7A6", label: "BLDC servo" }] }) },
      { say: "Your washers helped. More inertia far out raises the effective length, which slows the fall and buys reaction time.", draw: K.bullets({ head: "What helps", items: [["Longer, heavier pendulum", "slower fall, more time"], ["Brushless or DC servo", "torque holds up at speed"], ["Current control", "command torque directly"]] }) },
      { say: "Stepper or servo, the rule is the same: the actuator has to be faster than the instability it's fighting.", draw: K.end({ text: "Actuator faster than the fall", sub: "Same reason your ball balancer's servos fell behind." }) },
    ],
  });

  TF.reel({
    id: "encoders", title: "Absolute vs incremental encoders", topic: "electronics", level: 2,
    tags: ["encoder", "sensors", "pendulum", "swerve"], hook: "Why swerve modules and your pendulum used absolute ones",
    deeper: "Encoder types: quadrature incremental, absolute magnetic and optical, resolution, and when you must know position at power-on",
    scenes: [
      { say: "Your pendulum used an absolute through bore encoder. Swerve modules use them too. Here's the difference that matters.", draw: K.title({ kicker: "Sensors", title: "Absolute vs incremental" }) },
      { say: "An incremental encoder counts ticks from wherever it started. Power it on, and it only knows zero, not where it actually is.", draw: K.art({ head: "Incremental: counts", draw: (g, t, p) => {
          const a = t * 1.5; g.circle(540, 880, 280, { stroke: C.line, w: 4 });
          for (let i = 0; i < 48; i++) { const b = a + (i / 48) * Math.PI * 2; g.line(540 + Math.cos(b) * 240, 880 + Math.sin(b) * 240, 540 + Math.cos(b) * 280, 880 + Math.sin(b) * 280, { color: i % 2 ? C.ink : C.faint, w: 8 }); }
          g.text("count: " + Math.floor(t * 30), 540, 900, { font: "mono", size: 48, align: "center", color: g.acc });
        } }) },
      { say: "An absolute encoder reads a unique pattern at every angle. Power on, and it knows exactly where it is, no homing needed.", draw: K.compare({ head: "At power-on", left: { h: "Incremental", items: ["Starts at zero", "Needs a homing move", "Great resolution, cheap"] }, right: { h: "Absolute", items: ["Knows real angle", "No homing", "Swerve steering, arms"] } }) },
      { say: "That's why swerve modules use absolute encoders for steering. Wheels can be bumped while the robot is off, and it still has to drive straight on enable.", draw: K.end({ text: "If it moves while off, go absolute" }) },
    ],
  });

  TF.reel({
    id: "esc-emi", title: "Why your drone wobbled near its wires", topic: "drones", level: 2,
    tags: ["EMI", "magnetometer", "drone", "wiring"], hook: "Current makes magnetic fields, and compasses notice",
    deeper: "Electromagnetic interference on flight controllers: magnetometer interference from power wiring, twisted pairs, and separation rules",
    scenes: [
      { say: "Your first drone frame oscillated because the ESC and motor wires ran too close to the flight controller. Moving them fixed it. Here's why.", draw: K.title({ kicker: "Wind-sensing drone", title: "Wires that wobble drones" }) },
      { say: "Every wire carrying current makes a magnetic field around it. Motor wires carry tens of amps, switching thousands of times a second.", draw: K.art({ head: "Current → field", draw: (g, t, p) => { g.line(200, 880, 880, 880, { color: C.warn, w: 14 }); for (let i = 1; i <= 4; i++) g.circle(540, 880, i * 70 + ((t * 60) % 70), { stroke: "#4FD1FF", w: 3, alpha: 0.7 - i * 0.12 }); g.label("tens of amps", 540, 1180, { align: "center" }); } }) },
      { say: "The flight controller's compass measures Earth's field, which is tiny by comparison. A nearby power wire can swamp it, and the heading estimate starts to swing.", draw: K.formula({ head: "Field near a wire", parts: [["B"], ["="], ["μ₀", null, ""], ["I", "#FFC24D", "current"], ["/"], ["2πr", "#4FD1FF", "distance"]], note: "30 A at 3 cm: about 200 µT. Earth's field is about 50 µT." }) },
      { say: "Fixes: distance first, since the field falls with distance. Twist the power leads so their fields cancel. And mount the GPS and compass on a mast.", draw: K.bullets({ head: "Fixes", items: [["Distance", "field drops as 1 / r"], ["Twist pairs", "opposite currents cancel"], ["Compass on a mast", "far from the power"]] }) },
    ],
  });

  TF.reel({
    id: "prop-spacing", title: "Why props need elbow room", topic: "drones", level: 2,
    tags: ["propellers", "drone design", "frame"], hook: "Your 25% tip-spacing rule",
    deeper: "Multirotor propeller interference: tip spacing, thrust loss from overlapping wakes, and arm length vs frame stiffness",
    scenes: [
      { say: "Your frame used seven inch props with about a quarter of a prop's diameter between tips. That spacing isn't arbitrary.", draw: K.title({ kicker: "Drone frame design", title: "Props need elbow room" }) },
      { say: "Each prop pulls air in from above and around it. Put two too close, and they fight over the same air, so both lose thrust and get turbulent.", draw: K.art({ head: "Competing inflow", draw: (g, t, p) => {
          [330, 750].forEach((x, j) => { g.line(x - 170, 820, x + 170, 820, { color: g.acc, w: 8 }); for (let i = 0; i < 5; i++) { const k = (t * 0.8 + i / 5) % 1; g.arrow(x - 140 + i * 70, 560 + k * 220, x - 140 + i * 70, 600 + k * 220, { color: C.dim, w: 3, head: 12, alpha: 1 - k }); } });
          g.dim(500, 900, 580, 900, "gap", { color: C.warn });
        } }) },
      { say: "Your 7 inch props with 1.75 inches between tips is exactly 25 percent of diameter. A common rule says keep at least that.", draw: K.stat({ kicker: "Your tip gap", value: 25, unit: "%", dp: 0, label: "1.75 in ÷ 7 in prop diameter" }) },
      { say: "The trade off: longer arms flex more. That's why your lattice truss arms mattered. Stiff and light at the length the props need.", draw: K.end({ text: "Spacing sets arm length. Trusses keep it stiff." }) },
    ],
  });

  TF.reel({
    id: "scooter-trail", title: "Your scooter's zero-trail steering", topic: "vehicles", level: 3,
    tags: ["steering", "trail", "caster", "scooter"], hook: "Why light steering can feel twitchy",
    deeper: "Steering geometry: rake, trail, and self-centering for bikes and scooters, and what changes when suspension compresses",
    scenes: [
      { say: "You designed your scooter so the steering axis passes right through the tire's contact patch. That's called zero trail, and it's a real trade off.", draw: K.title({ kicker: "Electric scooter", title: "Zero-trail steering" }) },
      { say: "Trail is the distance between where the steering axis hits the ground and where the tire touches it. Bikes put the contact patch behind that point.", draw: K.art({ head: "Trail", draw: (g, t, p) => {
          const rake = 20 * D2R; g.circle(540, 1000, 220, { stroke: C.ink, w: 8 });
          const x0 = 540 + Math.tan(rake) * 1220 * 0 + 120, top = [x0 + 300 * Math.sin(rake) + 10, 480];
          g.line(top[0], top[1], 540 + 130, 1220, { color: g.acc, w: 8 });
          g.line(400, 1220, 900, 1220, { color: C.dim, w: 3 });
          g.circle(540, 1220, 12, { fill: C.ink }); g.circle(670, 1220, 12, { fill: g.acc });
          g.dim(540, 1270, 670, 1270, "trail", { color: C.warn, dy: 50 });
        } }) },
      { say: "With trail, the tire drags behind the steering axis like a shopping cart caster, so it self centers. More trail means more stable, but heavier steering.", draw: K.compare({ head: "Trail trade-off", left: { h: "More trail", items: ["Self-centers", "Stable at speed", "Heavier steering"] }, right: { h: "Zero trail", items: ["Light steering", "No self-centering", "Can feel twitchy"] } }) },
      { say: "Your design kept steering light through suspension travel. If it ever feels nervous at speed, a little positive trail is the fix.", draw: K.end({ text: "Trail buys stability, costs effort", sub: "Shopping cart casters and bicycle forks use the same idea." }) },
    ],
  });

  TF.reel({
    id: "brakes-grip", title: "Bigger brakes won't stop you faster", topic: "vehicles", level: 1,
    tags: ["brakes", "friction", "tires", "kart"], hook: "Tires set the limit, not rotors",
    deeper: "Braking physics: tire friction coefficient, weight transfer under braking, ABS, and why brake upgrades are about heat and repeatability",
    scenes: [
      { say: "Engineering Explained has a short on this, and it's true. Bigger brakes don't shorten a single stop. Here's why.", draw: K.title({ kicker: "Vehicle dynamics", title: "Tires stop the car" }) },
      { say: "Any decent brake can lock a wheel. Once it does, the limit is friction between tire and road. Max deceleration equals mu times g.", draw: K.formula({ head: "Max deceleration", parts: [["a"], ["="], ["μ", "#FFC24D", "tire grip"], ["·"], ["g", null, ""]], note: "μ ≈ 1.0 on dry pavement → about 1 g of braking." }) },
      { say: "From 50 kilometers per hour at about 1 g, you stop in roughly 10 meters, whatever rotors you bolt on.", draw: K.formula({ head: "Stopping distance", parts: [["d"], ["="], ["v²", "#4FD1FF", "(13.9 m/s)²"], ["/"], ["2μg", "#FFC24D", "2 · 1 · 9.8"]], note: "≈ 9.9 m. Double the speed, four times the distance." }) },
      { say: "Bigger brakes help with heat. On the tenth hard stop, small brakes fade and big ones don't. For your go karts, tires matter more than rotors.", draw: K.end({ text: "Grip stops you. Brakes survive heat." }) },
    ],
  });

  TF.reel({
    id: "ionic-wind", title: "How your ionic thruster pushes air", topic: "physics", level: 3,
    tags: ["ionic thruster", "corona discharge", "high voltage"], hook: "No moving parts, just ions dragging air",
    deeper: "Electrohydrodynamic thrust: corona discharge, ion mobility, the thrust-per-power relation, and MIT's 2018 ion-drive airplane",
    scenes: [
      { say: "Your ionic thruster had no moving parts: a sharp copper emitter, a flat aluminum collector, and very high voltage. It still made wind.", draw: K.title({ kicker: "Ionic thruster", title: "Wind from voltage" }) },
      { say: "The sharp tip concentrates the electric field so much that it rips electrons off air molecules. That's corona discharge. Now there are ions.", draw: K.art({ head: "Corona at the tip", draw: (g, t, p) => {
          g.poly([[200, 820], [380, 880], [200, 940]], { fill: C.warn, close: true }); g.rect(820, 660, 40, 440, { fill: C.dim, r: 6 });
          const r = TF.rand(3); for (let i = 0; i < 40; i++) { const k = (t * 0.6 + r()) % 1; g.circle(390 + k * 420, 880 + (r() - 0.5) * 300 * k, 6, { fill: "#4FD1FF", alpha: 1 - k * 0.6 }); }
          g.circle(385, 880, 30 + Math.sin(t * 20) * 4, { fill: "rgba(160,120,255,0.5)", glow: 30 });
          g.label("emitter", 260, 1010, { color: C.warn }); g.label("collector", 840, 1170, { color: C.dim, align: "center" });
        } }) },
      { say: "The field pulls the ions toward the collector. On the way, they slam into neutral air molecules and drag them along. That moving air is your thrust.", draw: K.formula({ head: "EHD thrust", parts: [["T"], ["="], ["I", "#FFC24D", "ion current"], ["·"], ["d", "#9EE6FF", "gap"], ["/"], ["μ", "#4FD1FF", "ion mobility"]], note: "Half a milliamp across a 5 cm gap: roughly a tenth of a newton." }) },
      { say: "The odd part: thrust per watt goes up at lower voltage and longer gaps. MIT flew an ion drive airplane with a 5 meter wingspan this way in 2018.", draw: K.end({ text: "No propeller, just ions", sub: "Space ion engines skip the air and throw the ions themselves." }) },
    ],
  });

  TF.reel({
    id: "battery-c-rate", title: "Volts, amp-hours and range", topic: "motors", level: 1,
    tags: ["battery", "scooter", "range", "watt-hours"], hook: "Your scooter's 50 km, checked with math",
    deeper: "Estimating EV range from watt-hours and consumption, C-rates, and how speed and temperature change real-world range",
    scenes: [
      { say: "Your scooter does about 50 kilometers at near top speed on a 36 volt, 20 amp hour pack. Let's check that with math.", draw: K.title({ kicker: "Electric scooter", title: "Range math" }) },
      { say: "Energy is volts times amp hours. 36 times 20 is 720 watt hours.", draw: K.formula({ head: "Pack energy", parts: [["E"], ["="], ["36 V", "#FFD166"], ["×"], ["20 Ah", "#4FD1FF"], ["="], ["720 Wh", "#FF8A3D"]] }) },
      { say: "Small scooters use around 12 to 15 watt hours per kilometer at speed. 720 divided by 14 is about 51 kilometers. Your number checks out.", draw: K.stat({ kicker: "Predicted range", value: 51, unit: " km", dp: 0, label: "720 Wh ÷ ~14 Wh/km at near top speed" }) },
      { say: "Air drag rises with speed squared, so riding slower stretches range a lot. Cold batteries also lose capacity.", draw: K.end({ text: "Watt-hours ÷ Wh per km", sub: "Use the same math for the buggy: four packs, four motors." }) },
    ],
  });

  TF.reel({
    id: "can-bus", title: "CAN bus: how your robot talks", topic: "frc", level: 2,
    tags: ["CAN", "wiring", "electronics", "FRC"], hook: "Two wires, dozens of devices, no collisions",
    deeper: "CAN bus in FRC: differential signaling, termination, arbitration by ID, bus utilization, and CAN FD",
    scenes: [
      { say: "Every motor controller on an FRC robot hangs off two wires, yellow and green. That's the CAN bus.", draw: K.title({ kicker: "FRC electrical", title: "Two wires, everything talks" }) },
      { say: "CAN is differential: one wire goes up while the other goes down. Noise hits both equally, so the receiver subtracts it away.", draw: K.art({ head: "Differential signal", draw: (g, t, p) => {
          const m = g.axes(110, 620, 860, 520, { xr: [0, 1], yr: [-1.6, 1.6] });
          const bit = (x) => (Math.floor(x * 8 + t) % 3 ? 1 : 0); const nz = (x) => 0.25 * Math.sin(x * 50 + t * 9);
          g.plot((x) => 0.6 * bit(x) + nz(x) + 0.2, m, 0, 1, { color: "#FFD166", w: 5, n: 300 });
          g.plot((x) => -0.6 * bit(x) + nz(x) - 0.2, m, 0, 1, { color: "#47D7A6", w: 5, n: 300 });
          g.label("CAN-H", 140, 620, { color: "#FFD166" }); g.label("CAN-L", 140, 1150, { color: "#47D7A6" });
        } }) },
      { say: "Messages have IDs, and lower IDs win ties. If two devices talk at once, the higher priority one keeps going and the other quietly waits. No collisions, no data lost.", draw: K.bullets({ head: "Arbitration", items: [["Every message has an ID", "lower ID = higher priority"], ["Bit-by-bit contest", "the loser backs off instantly"], ["Terminate both ends", "120 Ω, or signals reflect"]] }) },
      { say: "A loose CAN connector can drop everything downstream. That's why teams obsess over wiring, and why CTRE just added a new wire color to make bus runs easier to trace.", draw: K.end({ text: "One loose connector, half a robot", sub: "Check bus utilization in Phoenix Tuner when you add devices." }) },
    ],
  });
})();
