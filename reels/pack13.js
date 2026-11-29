/* Pack 13: follow-ups to videos in the feed */
(function () {
  const { K, E, seg, clamp, lerp, C } = TF;

  TF.reel({
    id: "magnus", title: "Backspin makes shots consistent", topic: "frc", level: 2,
    tags: ["Magnus effect", "shooter", "backspin", "2026 robot"], hook: "Why your shooter's wheel speeds matter",
    deeper: "The Magnus effect for FRC shooters: spin ratio, lift coefficient, differential wheel speeds and how backspin flattens trajectories",
    scenes: [
      { say: "Steve Mould's slow motion backspin short shows something your shooter uses every shot: the Magnus effect.", draw: K.title({ kicker: "Shooter physics", title: "Spin makes lift" }) },
      { say: "A spinning ball drags air around with it. With backspin, air moves faster over the top, so the ball gets pushed up, like a wing.", draw: K.art({ head: "Backspin → lift", draw: (g, t, p) => {
          const cx = 540, cy = 860; g.circle(cx, cy, 110, { fill: "#F2C14E", stroke: "#0A1220", w: 4 }); g.line(cx, cy, cx + Math.cos(-t * 5) * 100, cy + Math.sin(-t * 5) * 100, { color: "#0A1220", w: 6 });
          for (let i = 0; i < 6; i++) { const y = 700 + i * 60, k = (t * 0.8 + i * 0.13) % 1; const bend = (y - cy) < 0 ? -40 : 20; g.arrow(980 - k * 860, y + Math.sin(k * Math.PI) * bend * 0.6, 940 - k * 860, y + Math.sin(k * Math.PI) * bend * 0.6, { color: C.line, w: 3, head: 12, alpha: 0.6 }); }
          g.arrow(cx, cy - 120, cx, cy - 260, { color: g.acc, w: 8, p: seg(p, 0.3, 0.6) }); if (p > 0.6) g.label("Magnus lift", cx + 30, cy - 250, {});
        } }) },
      { say: "The lift grows with how fast the ball spins compared to how fast it moves. Change the speed difference between your top and bottom wheels, and you change the spin.", draw: K.formula({ head: "Spin ratio", parts: [["S"], ["="], ["r·ω", "#FF8A3D", "surface spin speed"], ["/"], ["v", "#4FD1FF", "ball speed"]], note: "More backspin → more lift → flatter, longer shots." }) },
      { say: "Teams tune for consistent spin, not maximum spin. The same spin every shot means the same arc every shot, so your lookup table stays valid.", draw: K.end({ text: "Same spin, same arc", sub: "Worn or slipping wheels change spin before they change speed." }) },
    ],
  });

  TF.reel({
    id: "mems-gyro", title: "How a chip senses rotation", topic: "electronics", level: 2,
    tags: ["MEMS", "gyroscope", "IMU", "Coriolis"], hook: "Inside the IMU on your robot and drone",
    deeper: "MEMS gyroscopes: vibrating proof masses, Coriolis force, capacitive sensing, bias drift and temperature compensation",
    scenes: [
      { say: "Your robot's gyro and your drone's IMU have no spinning parts. They sense rotation with a tiny vibrating mass etched into silicon.", draw: K.title({ kicker: "Sensors", title: "MEMS gyroscopes" }) },
      { say: "A microscopic mass vibrates back and forth thousands of times a second. When the chip rotates, the Coriolis effect pushes the mass sideways.", draw: K.art({ head: "Vibrate, then deflect", draw: (g, t, p) => {
          const x = Math.sin(t * 12) * 140, rot = p > 0.4 ? Math.sin(t * 12) * 50 : 0;
          g.rect(240, 640, 600, 440, { stroke: C.line, w: 4, r: 20 }); g.rect(480 + x, 800 + rot, 120, 120, { fill: "rgba(52,211,180,0.35)", stroke: g.acc, w: 4, r: 10 });
          g.arrow(300, 860, 420, 860, { color: C.dim, w: 3 }); g.arrow(780, 860, 660, 860, { color: C.dim, w: 3 });
          if (p > 0.4) { g.arrow(540 + x, 1000, 540 + x, 1000 + rot * 2, { color: C.bad, w: 6 }); g.label("Coriolis push", 760, 1150, { color: C.bad }); }
        } }) },
      { say: "The sideways push is proportional to the rotation rate. Tiny capacitor plates measure that movement, and the chip outputs degrees per second.", draw: K.formula({ head: "Coriolis force", parts: [["F"], ["="], ["2m"], ["·"], ["v", "#34D3B4", "vibration"], ["×"], ["Ω", "#FF8A3D", "rotation"]] }) },
      { say: "The catch is bias drift: a small false rotation that adds up when you integrate heading. That's why gyro quality and temperature compensation matter for field relative driving.", draw: K.end({ text: "Vibration + rotation = sideways force", sub: "Your earbud mic and phone accelerometer are MEMS devices too." }) },
    ],
  });

  TF.reel({
    id: "wire-edm", title: "Wire EDM: cutting metal with sparks", topic: "making", level: 2,
    tags: ["EDM", "machining", "precision"], hook: "No cutting force, micron accuracy",
    deeper: "Wire electrical discharge machining: spark erosion, dielectric fluid, wire materials, surface finish, recast layer and typical tolerances",
    scenes: [
      { say: "Titans of CNC runs a wire EDM unattended. It cuts hardened steel with sparks, using a wire thinner than a pencil lead.", draw: K.title({ kicker: "Machining", title: "Cutting with sparks" }) },
      { say: "A charged brass wire comes close to the part in deionized water. Thousands of sparks a second each melt and blast away a tiny crater of metal.", draw: K.art({ head: "Spark erosion", draw: (g, t, p) => {
          g.rect(200, 640, 680, 460, { fill: "#2A3A55", stroke: C.line, w: 4 }); const x = 260 + ((t * 80) % 560);
          g.line(x, 560, x, 1180, { color: "#FFC24D", w: 4 }); g.rect(200, 640, x - 200, 460, { fill: "rgba(10,18,32,0.75)" });
          for (let i = 0; i < 6; i++) { const y = 660 + ((t * 900 + i * 70) % 420); g.circle(x + 8, y, 6 + ((i * 7) % 4), { fill: "#9EE6FF", glow: 20 }); }
          g.label("water + sparks", 540, 1260, { align: "center" });
        } }) },
      { say: "There's no cutting force, so it can make sharp inside corners, thin walls and hardened parts that would break a milling cutter.", draw: K.compare({ head: "EDM vs milling", left: { h: "Wire EDM", items: ["Any conductive metal, even hardened", "No cutting force", "Slow"] }, right: { h: "Milling", items: ["Fast", "3D shapes", "Rounded inside corners"] } }) },
      { say: "The downsides: it's slow and only cuts conductive materials. But for precise gears and punches, nothing else comes close.", draw: K.end({ text: "Slow, sharp and precise" }) },
    ],
  });

  TF.reel({
    id: "five-axis", title: "Why 5-axis machining exists", topic: "making", level: 2,
    tags: ["5-axis", "CNC", "CAM", "blisk"], hook: "Titans' blisk, explained",
    deeper: "3+2 vs simultaneous 5-axis machining, tool orientation, undercuts, shorter tools, and CAM collision checking",
    scenes: [
      { say: "Titans of CNC machined a blisk: a whole jet engine stage, blades and disk, from one block. You can't do that on a 3 axis mill.", draw: K.title({ kicker: "Machining", title: "Why 5 axes" }) },
      { say: "A 3 axis mill only moves the tool in X, Y and Z, always pointing straight down. Two extra rotary axes let it tilt the tool or the part.", draw: K.art({ head: "Tilt the tool", draw: (g, t, p) => {
          const a = Math.sin(t * 1.2) * 0.5 * E.out(seg(p, 0.2, 0.5));
          g.rect(260, 1000, 560, 180, { fill: "#2A3A55", stroke: C.line, w: 4 }); g.poly([[420, 1000], [480, 860], [600, 860], [660, 1000]], { fill: "#2A3A55", stroke: C.line, w: 4 });
          const c = g.ctx; c.save(); c.translate(540, 820); c.rotate(a); g.rect(-20, -380, 40, 380, { fill: "#C8D3E6" }); g.rect(-60, -520, 120, 150, { fill: "#1A2A44", stroke: C.line, w: 3 }); c.restore();
        } }) },
      { say: "That reaches undercuts and twisted blade surfaces, lets you use shorter, stiffer tools, and often finishes a part in one setup instead of five.", draw: K.bullets({ head: "What you gain", items: [["Undercuts", "surfaces a vertical tool can't see"], ["Short tools", "less stickout, less chatter"], ["One setup", "no re-fixturing errors"]] }) },
      { say: "Your 4 axis machine already has one rotary axis. Fifth axis adds tilt. The CAM and collision checking are where it gets hard.", draw: K.end({ text: "Tilt the tool, skip the setups" }) },
    ],
  });

  TF.reel({
    id: "thread-mill", title: "Thread milling vs tapping", topic: "making", level: 2,
    tags: ["threads", "tapping", "thread milling", "CNC"], hook: "Why shops mill big threads",
    deeper: "Tapping vs thread milling: helical interpolation, tool cost, broken taps, thread fit control and when each wins",
    scenes: [
      { say: "Abom79 thread mills a three quarter inch thread. Most people would just tap it. Here's why machinists often don't.", draw: K.title({ kicker: "Machining", title: "Mill it or tap it?" }) },
      { say: "A tap cuts the whole thread in one plunge. Fast, but if it breaks off in the hole, the part may be scrap.", draw: K.compare({ head: "Two methods", left: { h: "Tap", items: ["One plunge, fast", "One tap per size", "Breaks = scrap risk"] }, right: { h: "Thread mill", items: ["Spirals around the hole", "One tool, many diameters", "Adjustable fit"] } }) },
      { say: "A thread mill moves in a helix: around the hole while dropping one pitch per lap. The CNC does the geometry, so you can fine tune the thread fit by changing the radius.", draw: K.art({ head: "Helical path", draw: (g, t, p) => {
          const pts = []; const n = Math.floor(200 * seg(p, 0, 0.8)); for (let i = 0; i <= n; i++) { const a = i / 200 * Math.PI * 10; pts.push([540 + Math.cos(a) * 180, 640 + i * 3 + Math.sin(a) * 40]); }
          g.poly(pts, { stroke: g.acc, w: 4 }); g.label("one pitch per lap", 540, 1300, { align: "center" });
        } }) },
      { say: "For big or expensive parts, thread milling is the safe choice. For lots of small holes, taps still win on speed.", draw: K.end({ text: "Big or precious: mill it" }) },
    ],
  });

  TF.reel({
    id: "dampers", title: "Springs hold, dampers calm", topic: "vehicles", level: 2,
    tags: ["suspension", "damping", "shocks", "dune buggy"], hook: "What your buggy's hydraulic shocks really do",
    deeper: "Suspension springs vs dampers: natural frequency, damping ratio, compression vs rebound, and motion ratio",
    scenes: [
      { say: "Your dune buggy runs one meter hydraulic shocks. People call the whole thing a shock, but there are two parts doing different jobs.", draw: K.title({ kicker: "Dune buggy", title: "Springs vs dampers" }) },
      { say: "The spring holds the car up and stores energy from bumps. Alone, it would bounce forever, like a pogo stick.", draw: K.chart({ head: "Spring only", xr: [0, 4], yr: [-1.2, 1.2], xl: "time (s)", zero: 0, series: [{ pts: Array.from({ length: 81 }, (_, i) => [i / 20, Math.cos(i / 20 * 6)]), color: "#FF6A6A", label: "bounces" }] }) },
      { say: "The damper pushes oil through small holes, turning motion into heat. It resists speed, not position, so it kills the bounce.", draw: K.chart({ head: "Spring + damper", xr: [0, 4], yr: [-1.2, 1.2], xl: "time (s)", zero: 0, series: [{ pts: Array.from({ length: 81 }, (_, i) => [i / 20, Math.exp(-i / 20 * 1.8) * Math.cos(i / 20 * 6)]), color: "#47D7A6", label: "settles" }] }) },
      { say: "Damping ratio tells you how fast it settles. Road vehicles often sit around 0.3 for comfort. Racers go stiffer for control. Tune rebound separately from compression.", draw: K.formula({ head: "Damping ratio", parts: [["ζ"], ["="], ["c", "#47D7A6", "damping"], ["/"], ["2√(k·m)", "#FFC24D", "critical"]], note: "ζ = 1 settles fastest with no overshoot." }) },
    ],
  });

  TF.reel({
    id: "thermal-resistance", title: "Thermal resistance in one formula", topic: "computers", level: 2,
    tags: ["cooling", "heat sink", "CPU", "motors"], hook: "How hot will it get?",
    deeper: "Thermal resistance networks: junction-to-case, case-to-sink, sink-to-air, heat pipes, and applying it to motors and controllers",
    scenes: [
      { say: "CPU coolers, motor controllers, even your shooter's Krakens all obey one simple heat formula.", draw: K.title({ kicker: "Cooling", title: "How hot will it get?" }) },
      { say: "Heat flows like current, temperature difference acts like voltage, and every layer between hot chip and air is a resistor.", draw: K.formula({ head: "Thermal Ohm's law", parts: [["ΔT"], ["="], ["P", "#FF6A6A", "watts of heat"], ["×"], ["R_th", "#4FD1FF", "°C per watt"]] }) },
      { say: "Stack them: chip to case, case to cooler, cooler to air. A 150 watt CPU with 0.3 degrees per watt total runs 45 degrees above room temperature.", draw: K.timeline({ head: "The chain", items: [["Die → lid", "thermal paste matters"], ["Lid → cooler", "contact pressure"], ["Cooler → air", "fin area + airflow"], ["Total", "150 W × 0.3 °C/W = +45 °C"]] }) },
      { say: "The biggest resistor dominates. Find it first, exactly like hunting the worst connection in your robot's battery wiring.", draw: K.end({ text: "Find the biggest resistor" }) },
    ],
  });

  TF.reel({
    id: "regen-braking", title: "Regenerative braking", topic: "motors", level: 2,
    tags: ["regen", "EV", "motors", "battery"], hook: "Your motor is also a generator",
    deeper: "Regenerative braking: motors as generators, back-EMF, limits from battery charge acceptance and traction, and blending with friction brakes",
    scenes: [
      { say: "Every EV and many e-bikes recover energy when they slow down. The trick: your motor is also a generator.", draw: K.title({ kicker: "Motors", title: "Regenerative braking" }) },
      { say: "Spin a motor and it makes back EMF. If the controller lets that voltage push current back into the battery, the motor makes braking torque and recharges the pack.", draw: K.compare({ head: "Two modes", left: { h: "Driving", items: ["Battery → motor", "Torque forward"] }, right: { h: "Regen", items: ["Motor → battery", "Torque backward"] } }) },
      { say: "Limits: a full or cold battery can't accept much current, and the driven wheels can only brake as hard as their grip allows. Friction brakes fill the gap.", draw: K.bullets({ head: "Regen limits", items: [["Battery acceptance", "full or cold = little regen"], ["Traction", "only driven wheels regen"], ["Low speed", "back-EMF fades near zero"]] }) },
      { say: "On a 40 ton haul truck going downhill, that recovered energy is huge. On your scooter, it's a nice range bonus, if your controller supports it.", draw: K.end({ text: "Brake by charging", sub: "Ask your controller's spec sheet if it supports regen, and set a current limit for it." }) },
    ],
  });

  TF.reel({
    id: "prop-twist", title: "Why propellers are twisted", topic: "drones", level: 2,
    tags: ["propeller", "pitch", "angle of attack"], hook: "The tip moves much faster than the root",
    deeper: "Propeller geometry: pitch, blade twist, angle of attack along the span, and reading a prop's diameter × pitch label",
    scenes: [
      { say: "Look closely at any drone prop: it's steep near the hub and nearly flat at the tip. That twist is the whole design.", draw: K.title({ kicker: "Drones", title: "Why props twist" }) },
      { say: "Every point on the blade travels a circle per revolution. The tip moves much faster than the root, so it meets the air at a shallower angle.", draw: K.art({ head: "Speed along the blade", draw: (g, t, p) => {
          g.line(160, 900, 920, 900, { color: C.line, w: 6 }); g.circle(160, 900, 20, { fill: C.ink });
          for (let i = 1; i <= 5; i++) { const x = 160 + i * 150, L = i * 40; g.arrow(x, 900, x, 900 - L * E.out(seg(p, 0.1, 0.5)), { color: g.acc, w: 5, head: 14 }); }
          if (p > 0.5) g.label("faster at the tip", 760, 640, {});
        } }) },
      { say: "To keep every section at a good angle of attack, the blade angle decreases toward the tip. The goal is the same pitch along the whole blade: the same forward travel per turn.", draw: K.formula({ head: "Blade angle", parts: [["tan β"], ["="], ["pitch", "#7CC8FF", "inches per rev"], ["/"], ["2πr", "#FFC24D", "circle at radius r"]], note: "Bigger r → smaller angle. That's the twist." }) },
      { say: "So a 7 by 4 prop is 7 inches across, with 4 inches of pitch. Higher pitch moves more air per turn but loads the motor harder.", draw: K.end({ text: "Diameter × pitch, explained" }) },
    ],
  });
})();
