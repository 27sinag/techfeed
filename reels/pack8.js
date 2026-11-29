/* Pack 8: how things are made, space, and flight control */
(function () {
  const { K, E, seg, clamp, lerp, C } = TF;

  TF.reel({
    id: "anodizing", title: "Anodizing: why FRC parts come back colored", topic: "making", level: 2,
    tags: ["anodizing", "aluminum", "finishing", "tolerances"], hook: "And why your bearing bores might shrink",
    deeper: "Aluminum anodizing: Type II vs Type III, dye and sealing, coating growth vs penetration, masking and tolerancing bores",
    scenes: [
      { say: "Those colored FRC parts aren't painted. They're anodized: the aluminum's surface is turned into a hard oxide that soaks up dye.", draw: K.title({ kicker: "Finishing", title: "Anodizing" }) },
      { say: "The part is the positive electrode in an acid bath. Current grows a thick, porous oxide layer out of the aluminum itself.", draw: K.art({ head: "Grown, not applied", draw: (g, t, p) => {
          g.rect(160, 600, 760, 640, { stroke: C.line, w: 4, r: 16, fill: "rgba(79,209,255,0.06)" }); const k = E.out(seg(p, 0.1, 0.8));
          g.rect(440, 680, 200, 460, { fill: "#8FA3BF" }); g.rect(440 - 18 * k, 680 - 18 * k, 200 + 36 * k, 460 + 36 * k, { stroke: g.acc, w: 6 + 6 * k, r: 4 });
          for (let i = 0; i < 6; i++) { const y = 700 + ((t * 120 + i * 80) % 420); g.circle(330, y, 8, { stroke: C.dim, w: 2 }); g.circle(750, 1140 - ((t * 140 + i * 70) % 420), 8, { stroke: C.dim, w: 2 }); }
          g.label("+ part", 540, 1300, { align: "center" });
        } }) },
      { say: "The pores take dye, then hot water or sealant closes them, locking the color in. That's why anodize doesn't chip like paint.", draw: K.timeline({ head: "The process", items: [["Clean + etch", "remove oil and old oxide"], ["Anodize", "acid bath, current on"], ["Dye", "pores soak up color"], ["Seal", "pores close, color locked"]] }) },
      { say: "Catch: the layer grows partly outward, so bores get smaller and shafts get bigger. Tight bearing bores either get masked, or machined a hair oversize.", draw: K.end({ text: "Coatings change dimensions", sub: "Hard anodize can be tens of microns thick. Ask your sponsor shop how they handle bores." }) },
    ],
  });

  TF.reel({
    id: "injection-molding", title: "Why one plastic part took 4 years", topic: "making", level: 2,
    tags: ["injection molding", "DFM", "draft", "molds"], hook: "der8auer's story, explained",
    deeper: "Design for injection molding: draft, uniform walls, ribs, sink, gate placement, mold cost and tolerance stack",
    scenes: [
      { say: "der8auer spent four years on one simple plastic part. Injection molding is cheap per part and brutally expensive to get right.", draw: K.title({ kicker: "Manufacturing", title: "The 4-year plastic part" }) },
      { say: "Molten plastic is shot into a steel mold at high pressure, cooled, and ejected. Each cycle takes seconds. The mold can cost tens of thousands of dollars.", draw: K.compare({ head: "The economics", left: { h: "Per part", items: ["Cents", "Seconds per cycle"] }, right: { h: "Up front", items: ["Expensive steel mold", "Weeks per change"] } }) },
      { say: "Design rules: add draft so parts slide out, keep walls one thickness so they cool evenly, and use ribs instead of thick sections, or you get sink marks.", draw: K.bullets({ head: "Molding rules", items: [["Draft angles", "1–2° so it releases"], ["Uniform walls", "uneven cooling warps parts"], ["Ribs, not blocks", "thick spots sink and void"]] }) },
      { say: "Every mistake means cutting steel again. That's why companies 3D print prototypes first, the way you iterate printed parts on the robot.", draw: K.end({ text: "Print to learn, mold to scale" }) },
    ],
  });

  TF.reel({
    id: "pcb-made", title: "How a circuit board is made", topic: "electronics", level: 1,
    tags: ["PCB", "manufacturing", "keyboard"], hook: "What your hand-wired Alice skipped",
    deeper: "PCB fabrication and assembly: copper layers, imaging, etching, drilling, plating, solder mask, pick-and-place and reflow",
    scenes: [
      { say: "Your Alice keyboard was hand wired, every switch soldered to wire. Commercial boards use a printed circuit board instead. Here's how one is made.", draw: K.title({ kicker: "Electronics", title: "How PCBs are made" }) },
      { say: "Start with fiberglass coated in copper. Print the circuit pattern as a resist, then etch away all the copper you don't want.", draw: K.timeline({ head: "Fabrication", items: [["Copper-clad board", "fiberglass + copper foil"], ["Image + etch", "keep only the traces"], ["Drill + plate", "holes connect the layers"], ["Solder mask", "the green coat"], ["Silkscreen", "labels on top"]] }) },
      { say: "Then assembly. Solder paste goes on through a stencil, a pick and place machine drops parts, and an oven melts the solder in one pass.", draw: K.bullets({ head: "Assembly", items: [["Stencil paste", "solder on every pad"], ["Pick and place", "thousands of parts an hour"], ["Reflow oven", "all joints at once"]] }) },
      { say: "For a keyboard, a PCB puts the diodes and matrix in copper, so building it is just soldering switches. Your next board could be your own PCB design.", draw: K.end({ text: "Your next keyboard: design the PCB", sub: "KiCad is free, and fab houses ship small runs cheaply." }) },
    ],
  });

  TF.reel({
    id: "keycaps", title: "Doubleshot vs dye-sub keycaps", topic: "keyboards", level: 1,
    tags: ["keycaps", "PBT", "ABS", "manufacturing"], hook: "How the legends get on the key",
    deeper: "Keycap manufacturing: doubleshot molding, dye sublimation, laser etching, pad printing, ABS vs PBT and keycap profiles",
    scenes: [
      { say: "The letters on your keycaps can be made four different ways, and only some will never wear off.", draw: K.title({ kicker: "Keyboards", title: "How legends are made" }) },
      { say: "Doubleshot: two plastics molded together, the legend goes all the way through. It can't wear off, ever.", draw: K.bullets({ head: "The methods", items: [["Doubleshot", "two plastics molded together, permanent"], ["Dye-sub", "ink soaks into PBT, very durable"], ["Laser etch", "cheap, can look fuzzy"], ["Pad print", "ink on top, wears off"]] }) },
      { say: "Material matters too. ABS gets shiny where your fingers rub. PBT is harder and stays textured, but it's tougher to mold in sharp colors.", draw: K.compare({ head: "ABS vs PBT", left: { h: "ABS", items: ["Bright colors", "Shines with use", "Higher-pitched sound"] }, right: { h: "PBT", items: ["Stays textured", "Deeper sound", "Dye-sub friendly"] } }) },
      { say: "Glance at your most used keys. If they're shiny, that's ABS wearing smooth.", draw: K.end({ text: "Shine means ABS" }) },
    ],
  });

  TF.reel({
    id: "pack-layout", title: "What's inside your 36 V scooter pack", topic: "motors", level: 2,
    tags: ["lithium-ion", "battery pack", "series", "parallel"], hook: "Cells in series add volts, in parallel add amp-hours",
    deeper: "Building lithium-ion packs: series/parallel layout, cell matching, BMS balancing, nickel strip current, and fusing",
    scenes: [
      { say: "Your scooter runs a 36 volt, 20 amp hour pack. It's built from small cylindrical cells, wired in a grid.", draw: K.title({ kicker: "Electric scooter", title: "Inside the pack" }) },
      { say: "A lithium ion cell is about 3.6 volts nominal. Ten in series makes 36 volts. That's called 10S.", draw: K.formula({ head: "Series adds voltage", parts: [["10"], ["×"], ["3.6 V", "#FFD166", "per cell"], ["="], ["36 V", "#FF8A3D", "10S"]] }) },
      { say: "Parallel adds capacity. With 5 amp hour cells, four in parallel gives 20 amp hours. So a likely layout is 10S 4P: 40 cells.", draw: K.art({ head: "10S4P", draw: (g, t, p) => {
          for (let s = 0; s < 10; s++) for (let q = 0; q < 4; q++) { const k = E.out(seg(p, (s * 4 + q) * 0.012, (s * 4 + q) * 0.012 + 0.1)); g.circle(150 + s * 88, 720 + q * 110, 38, { fill: "rgba(255,209,102,0.25)", stroke: g.acc, w: 4, alpha: k }); }
          g.text("10 in series → 36 V", 150, 1220, { font: "mono", size: 32, color: C.ink }); g.text("4 in parallel → 20 Ah", 150, 1280, { font: "mono", size: 32, color: C.ink });
        } }) },
      { say: "The BMS watches every series group and balances them, because the weakest group limits the whole pack. That's also why the new e-bike rules focus on BMS and cells.", draw: K.end({ text: "The weakest cell group sets the pack", sub: "Your Dune buggy's four separate packs avoid one big series string." }) },
    ],
  });

  TF.reel({
    id: "ball-bearing-made", title: "How a ball bearing is made", topic: "making", level: 1,
    tags: ["bearings", "grinding", "precision"], hook: "Balls round to a tenth of a micron",
    deeper: "Ball bearing manufacturing: forging rings, heat treatment, grinding and superfinishing raceways, ball lapping and grades",
    scenes: [
      { say: "Every motor, wheel and joint on your robots spins on bearings. Making one is a masterclass in precision.", draw: K.title({ kicker: "How it's made", title: "Ball bearings" }) },
      { say: "The rings are forged or turned from bearing steel, hardened in a furnace, then ground and superfinished so the raceways are mirror smooth.", draw: K.timeline({ head: "Rings", items: [["Turn", "rough shape from tube or forging"], ["Heat treat", "harden to ~60 HRC"], ["Grind", "raceways to microns"], ["Superfinish", "mirror surface"]] }) },
      { say: "The balls start as wire cut into slugs, pressed into rough spheres, then rolled between plates for days until they're round to a fraction of a micron.", draw: K.stat({ kicker: "Top-grade ball roundness", value: 0.08, unit: " µm", dp: 2, label: "grade G3: about 1/1000 of a hair's width" }) },
      { say: "Then rings, balls and a cage are matched and assembled. Your donated crossed roller bearings went through the same kind of precision steps.", draw: K.end({ text: "Precision is mostly grinding" }) },
    ],
  });

  TF.reel({
    id: "rocket-equation", title: "The rocket equation", topic: "space", level: 2,
    tags: ["rocket equation", "staging", "delta-v"], hook: "Why rockets are mostly fuel",
    deeper: "The Tsiolkovsky rocket equation, specific impulse, mass ratio, why staging helps, and the delta-v budget to orbit",
    scenes: [
      { say: "Why is a rocket over 90 percent fuel? One equation explains the whole problem.", draw: K.title({ kicker: "Space", title: "The rocket equation" }) },
      { say: "Change in velocity equals exhaust speed times the log of starting mass over ending mass. The log is the killer.", draw: K.formula({ head: "Tsiolkovsky", parts: [["Δv"], ["="], ["vₑ", "#CFE3FF", "exhaust speed"], ["·"], ["ln(m₀ / m_f)", "#FF8A3D", "mass ratio"]] }) },
      { say: "Getting to orbit takes about 9.4 kilometers per second, including losses. With good engines, that still means most of the launch mass has to be propellant.", draw: K.stat({ kicker: "To low Earth orbit", value: 9.4, unit: " km/s", dp: 1, label: "orbital speed plus gravity and drag losses" }) },
      { say: "Staging cheats the log: drop empty tanks and engines on the way up, so you stop carrying dead weight. Starship's catches are about reusing those stages.", draw: K.end({ text: "Drop dead weight, go faster" }) },
    ],
  });

  TF.reel({
    id: "orbit-falling", title: "Orbit is falling and missing", topic: "space", level: 1,
    tags: ["orbits", "gravity", "ISS"], hook: "The ISS is in free fall right now",
    deeper: "Orbital mechanics basics: circular orbit speed, why astronauts float, orbital period, and how a burn changes the orbit",
    scenes: [
      { say: "Astronauts on the space station float, but gravity there is still about 90 percent of what you feel. So why do they float?", draw: K.title({ kicker: "Space", title: "Falling and missing" }) },
      { say: "They're falling. The station falls toward Earth constantly, but moves sideways so fast that the ground curves away just as fast as it drops.", draw: K.art({ head: "Fall around", draw: (g, t, p) => {
          g.circle(540, 1080, 260, { fill: "#1E3A5F", stroke: C.line, w: 4 });
          const a = t * 0.9; g.circle(540, 1080, 420, { stroke: C.faint, w: 3, dash: [10, 10] });
          const x = 540 + Math.cos(a) * 420, y = 1080 + Math.sin(a) * 420; g.dot(x, y, 16);
          g.arrow(x, y, x - Math.sin(a) * 140, y + Math.cos(a) * 140, { color: g.acc, w: 5 }); g.arrow(x, y, x - Math.cos(a) * 90, y - Math.sin(a) * 90, { color: C.bad, w: 5 });
        } }) },
      { say: "In low orbit that sideways speed is about 7.7 kilometers per second. The station laps the planet in about 90 minutes.", draw: K.stat({ kicker: "ISS speed", value: 7.7, unit: " km/s", dp: 1, label: "one orbit about every 90 minutes" }) },
      { say: "Everything inside falls at the same rate, so nothing presses on anything. That's weightlessness: not zero gravity, just shared falling.", draw: K.end({ text: "Weightless means falling together" }) },
    ],
  });

  TF.reel({
    id: "quad-yaw", title: "How a quadcopter turns without a rudder", topic: "drones", level: 2,
    tags: ["quadcopter", "yaw", "torque", "props"], hook: "Two props spin one way, two the other",
    deeper: "Multirotor control: motor mixing for roll, pitch, yaw and thrust, reaction torque, and why yaw authority is the weakest axis",
    scenes: [
      { say: "A quadcopter has no rudder, no tail rotor. So how does it turn in place?", draw: K.title({ kicker: "Drones", title: "Yaw without a rudder" }) },
      { say: "Two props spin clockwise and two spin counterclockwise. Each one twists the frame the opposite way it spins. Balanced, they cancel out.", draw: K.art({ head: "Opposite spins cancel", draw: (g, t, p) => {
          const pos = [[340, 680, 1], [740, 680, -1], [340, 1080, -1], [740, 1080, 1]]; const yawing = p > 0.55;
          g.line(340, 680, 740, 1080, { color: C.line, w: 10 }); g.line(740, 680, 340, 1080, { color: C.line, w: 10 });
          pos.forEach(([x, y, d]) => { const fast = yawing && d > 0; const a = t * (fast ? 14 : 9) * d; g.circle(x, y, 120, { stroke: d > 0 ? g.acc : "#4FD1FF", w: 3, alpha: 0.5 }); g.line(x - Math.cos(a) * 110, y - Math.sin(a) * 110, x + Math.cos(a) * 110, y + Math.sin(a) * 110, { color: d > 0 ? g.acc : "#4FD1FF", w: fast ? 12 : 7 }); });
          if (yawing) g.label("clockwise pair speeds up → body yaws the other way", 540, 1300, { align: "center" });
        } }) },
      { say: "To yaw, speed up one pair and slow the other. Total thrust stays the same, so it holds altitude, but the twist no longer cancels, so the body rotates.", draw: K.bullets({ head: "Motor mixing", items: [["Thrust", "all four up or down"], ["Roll / pitch", "one side faster than the other"], ["Yaw", "one spin pair faster than the other"]] }) },
      { say: "Yaw is the weakest axis, since it relies on drag torque, not thrust. That's why drones turn slower than they tilt.", draw: K.end({ text: "Yaw comes from prop drag" }) },
    ],
  });

  TF.reel({
    id: "cascade-pid-drone", title: "A flight controller is loops inside loops", topic: "drones", level: 3,
    tags: ["PID", "cascade control", "ArduPilot", "rate loop"], hook: "Angle loop outside, rate loop inside",
    deeper: "Cascaded control in multirotors: position, velocity, angle and rate loops, loop rates, and tuning inner loops first",
    scenes: [
      { say: "Your drone's Loiter mode is not one PID loop. It's four, nested like Russian dolls.", draw: K.title({ kicker: "Wind-sensing drone", title: "Loops inside loops" }) },
      { say: "Position error asks for a velocity. Velocity error asks for a tilt angle. Angle error asks for a rotation rate. The rate loop finally commands the motors.", draw: K.timeline({ head: "The cascade", items: [["Position", "where to be"], ["Velocity", "how fast to get there"], ["Angle", "how far to tilt"], ["Rate", "how fast to rotate"], ["Motors", "mixer → ESCs"]] }) },
      { say: "Each inner loop runs faster than the one outside it. The rate loop runs hundreds of times a second, so the outer loops can treat it as instant.", draw: K.compare({ head: "Loop speeds", left: { h: "Inner (rate)", items: ["Hundreds of Hz", "Gyro feedback", "Tune first"] }, right: { h: "Outer (position)", items: ["Tens of Hz", "GPS + EKF", "Tune last"] } }) },
      { say: "Tune from the inside out. If the rate loop is sloppy, nothing outside it can be good. Same rule works for your FRC mechanisms.", draw: K.end({ text: "Tune inside out" }) },
    ],
  });

  TF.reel({
    id: "dshot", title: "DShot: how ESCs went digital", topic: "drones", level: 2,
    tags: ["ESC", "DShot", "PWM", "telemetry"], hook: "From pulse widths to packets with checksums",
    deeper: "ESC protocols: PWM, OneShot, Multishot, DShot frame format, bidirectional DShot and RPM-based filtering",
    scenes: [
      { say: "Your flight controller tells each ESC how hard to spin its motor. The old way used pulse width. Modern drones send digital packets called DShot.", draw: K.title({ kicker: "Drones", title: "DShot" }) },
      { say: "Old PWM encodes throttle as a pulse between one and two milliseconds long. Any timing jitter becomes throttle noise.", draw: K.art({ head: "PWM: width = throttle", draw: (g, t, p) => {
          const m = g.axes(110, 640, 860, 380, { xr: [0, 1], yr: [-0.2, 1.4] }); const w = 0.25 + 0.15 * (0.5 + 0.5 * Math.sin(t * 2));
          g.plot((x) => ((x % 0.5) < w * 0.5 ? 1 : 0), m, 0, 1, { color: g.acc, w: 5, n: 600 });
        } }) },
      { say: "DShot sends 16 bits: 11 for throttle, one telemetry flag, and a 4 bit checksum. Corrupt packets get thrown out instead of twitching the motor.", draw: K.code({ head: "One DShot frame", lines: ["[ throttle: 11 bits ][ T: 1 ][ CRC: 4 ]", "", "DShot600 = 600,000 bits per second", "one frame ≈ 27 µs"], hl: [0] }) },
      { say: "Bidirectional DShot sends motor RPM back. ArduPilot and Betaflight use it to aim notch filters exactly at prop noise. Remember the FFT reel?", draw: K.end({ text: "Digital throttle, RPM for free" }) },
    ],
  });

  TF.reel({
    id: "heat-shield", title: "Reentry heat isn't friction", topic: "space", level: 2,
    tags: ["reentry", "heat shield", "Starship"], hook: "It's air being squeezed",
    deeper: "Atmospheric reentry heating: shock-layer compression, ablative vs reusable thermal protection, and Starship's hexagonal tiles",
    scenes: [
      { say: "Starship Flight 15 came back from orbit through a wall of plasma. Most people think that's friction. It mostly isn't.", draw: K.title({ kicker: "Space", title: "Reentry heat" }) },
      { say: "At orbital speed, air can't move out of the way. It piles up in a shock wave in front of the vehicle and gets compressed, and compressed gas gets hot. Thousands of degrees.", draw: K.art({ head: "Shock layer", draw: (g, t, p) => {
          g.rect(470, 720, 140, 420, { fill: "#C8D3E6", r: 60 }); const k = 0.5 + 0.5 * Math.sin(t * 8);
          g.poly([[380, 1260], [400, 820], [540, 640], [680, 820], [700, 1260]], { stroke: "#FF8A3D", w: 10 + k * 4, glow: 40 });
          for (let i = 0; i < 12; i++) { const y = 400 + ((t * 300 + i * 70) % 260); g.line(300 + i * 40, y, 300 + i * 40, y + 40, { color: C.dim, w: 3 }); }
          g.label("compressed air → plasma", 540, 1330, { align: "center" });
        } }) },
      { say: "Two ways to survive. Ablative shields char and flake away, carrying heat with them. Reusable tiles insulate so well the hot outside never reaches the structure.", draw: K.compare({ head: "Heat shields", left: { h: "Ablative", items: ["Burns away on purpose", "Single use", "Apollo, Dragon"] }, right: { h: "Reusable tiles", items: ["Insulate, survive", "Inspect and reuse", "Shuttle, Starship"] } }) },
      { say: "Catching a ship only pays off if the tiles survive. That's the hidden half of full reuse.", draw: K.end({ text: "Compression, not friction" }) },
    ],
  });
})();
