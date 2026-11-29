/* Pack 9: the tech inside this year's products */
(function () {
  const { K, E, seg, clamp, lerp, C } = TF;

  TF.reel({
    id: "frame-gen", title: "How frame generation fakes frames", topic: "computers", level: 2,
    tags: ["DLSS", "FSR", "frame generation", "GPU"], hook: "More frames on screen, same input lag",
    deeper: "AI frame generation: optical flow, motion vectors, interpolated frames, latency vs base frame rate, and Reflex/anti-lag",
    scenes: [
      { say: "Hardware Unboxed says NVIDIA oversold frame generation. To judge that, you need to know what it actually does.", draw: K.title({ kicker: "PC hardware", title: "Frame generation" }) },
      { say: "The game renders real frames. Between each pair, an AI model guesses an in between frame from motion vectors. Displayed frames can double or more.", draw: K.art({ head: "Real vs generated", draw: (g, t, p) => {
          for (let i = 0; i < 8; i++) { const real = i % 2 === 0; const k = E.out(seg(p, i * 0.08, i * 0.08 + 0.2)); g.rect(100 + i * 112, 760, 96, 160, { fill: real ? "rgba(255,111,181,0.35)" : "rgba(159,195,234,0.12)", stroke: real ? g.acc : C.dim, w: 3, r: 10, alpha: k, dash: real ? null : [8, 6] }); }
          g.text("rendered", 150, 980, { font: "mono", size: 28, color: g.acc }); g.text("generated", 260, 1040, { font: "mono", size: 28, color: C.dim });
        } }) },
      { say: "The catch: generated frames don't read your input. How responsive the game feels still depends on the real frame rate underneath.", draw: K.compare({ head: "What changes", left: { h: "Smoothness", items: ["Looks like 120 fps", "Fluid motion"] }, right: { h: "Responsiveness", items: ["Still feels like 60", "Input only hits real frames"] } }) },
      { say: "So it's great when you already have a decent base frame rate, and misleading when vendors compare it against games running without it.", draw: K.end({ text: "Smoother, not faster", sub: "Judge a GPU by its rendered frames, then add generation as a bonus." }) },
    ],
  });

  TF.reel({
    id: "frame-budget", title: "Why some console games run 30 fps", topic: "computers", level: 1,
    tags: ["frame time", "GTA 6", "CPU", "consoles"], hook: "It's a time budget, not a choice",
    deeper: "Frame time budgets, CPU vs GPU bottlenecks, simulation cost in open-world games, and why 30 vs 60 fps is a design trade",
    scenes: [
      { say: "GTA 6 launched on consoles this month, and the 30 versus 60 fps argument is everywhere. Here's the engineering underneath.", draw: K.title({ kicker: "Gaming tech", title: "The frame budget" }) },
      { say: "Frames per second is really a time budget. At 60 fps, everything has to happen in 16.7 milliseconds. At 30, you get 33.3.", draw: K.compare({ head: "Per-frame budget", left: { h: "60 fps", items: ["16.7 ms per frame"] }, right: { h: "30 fps", items: ["33.3 ms per frame"] } }) },
      { say: "In that time the CPU simulates the world: traffic, crowds, physics, AI. The GPU draws it. A dense city can max out the CPU no matter how low you set graphics.", draw: K.bullets({ head: "Where the time goes", items: [["CPU", "simulation, AI, physics, draw calls"], ["GPU", "pixels, lighting, effects"], ["Slowest one", "sets the frame rate"]] }) },
      { say: "Same thing on your robot. The 20 millisecond loop has a budget too, and if your code runs long, everything waits.", draw: K.end({ text: "Frame rate is a time budget", sub: "Your roboRIO loop runs at 50 Hz for the same reason: predictable time per cycle." }) },
    ],
  });

  TF.reel({
    id: "usb-pd", title: "How USB-C negotiates power", topic: "electronics", level: 2,
    tags: ["USB-C", "Power Delivery", "chargers"], hook: "Why one cable can charge a phone or a laptop",
    deeper: "USB Power Delivery: CC line negotiation, PDOs, fixed vs PPS, EPR up to 48 V, e-marked cables and trigger boards for projects",
    scenes: [
      { say: "The same USB C cable charges earbuds at 5 watts and a laptop at 100. The charger and device have a conversation first.", draw: K.title({ kicker: "Electronics", title: "USB-C power talk" }) },
      { say: "Every USB C port starts at a safe 5 volts. Then the device asks over the CC wire: what voltages can you do? The charger lists its options.", draw: K.timeline({ head: "The handshake", items: [["Plug in", "5 V by default"], ["Charger offers", "5, 9, 15, 20 V…"], ["Device picks", "one voltage and current"], ["Switch", "charger moves to that voltage"]] }) },
      { say: "Standard Power Delivery tops out at 20 volts, 5 amps: 100 watts. Extended range goes to 48 volts and 240 watts, with special cables.", draw: K.stat({ kicker: "USB PD maximum", value: 240, unit: " W", dp: 0, label: "48 V × 5 A with extended power range" }) },
      { say: "Project tip: a tiny PD trigger board can ask any charger for 12 or 20 volts. Arduino's VENTUNO Q runs off USB C PD at 9 to 20 volts this way.", draw: K.end({ text: "Ask the charger for the volts you need" }) },
    ],
  });

  TF.reel({
    id: "tops", title: "What TOPS actually measures", topic: "ai", level: 2,
    tags: ["NPU", "TOPS", "edge AI", "Raspberry Pi"], hook: "8 vs 26 vs 40 TOPS on this week's boards",
    deeper: "AI accelerator specs: TOPS, INT8 vs FP16, sparsity, memory bandwidth, and why real model speed differs from peak numbers",
    scenes: [
      { say: "This week's boards brag about TOPS: 8 on the Banana Pi, 26 on a Hailo 8, about 40 on Arduino's VENTUNO Q. What does that number mean?", draw: K.title({ kicker: "Edge AI", title: "What TOPS means" }) },
      { say: "TOPS is trillions of operations per second, usually tiny 8 bit integer multiply adds. It's a peak number, with every unit busy at once.", draw: K.formula({ head: "Peak TOPS", parts: [["units", "#A79BFF", "MAC units"], ["×"], ["2", null, "ops each"], ["×"], ["clock", "#4FD1FF", "Hz"]] }) },
      { say: "Real models rarely hit peak. Memory speed, unsupported layers, and moving data on and off the chip often matter more than raw TOPS.", draw: K.bullets({ head: "What really limits speed", items: [["Memory bandwidth", "feeding the units"], ["Precision", "INT8 vs FP16 halves the numbers"], ["Software support", "unsupported layers fall back to CPU"]] }) },
      { say: "For your ball tracker, even a few TOPS runs a small detector at full frame rate. Benchmark the actual model before you trust the label.", draw: K.end({ text: "TOPS is a ceiling, not a speed" }) },
    ],
  });

  TF.reel({
    id: "oled-burnin", title: "Why OLEDs burn in", topic: "computers", level: 1,
    tags: ["OLED", "burn-in", "displays", "tandem OLED"], hook: "Every pixel is a tiny light that wears out",
    deeper: "OLED aging: differential wear by subpixel color, compensation algorithms, pixel shifting, and how tandem stacks extend life",
    scenes: [
      { say: "Apple just put OLED in the MacBook Pro, a screen that shows the same menu bar for hours. Burn in is the obvious worry.", draw: K.title({ kicker: "Displays", title: "OLED burn-in" }) },
      { say: "Each OLED subpixel makes its own light, and the organic material slowly dims the more it's driven. Blue wears fastest.", draw: K.art({ head: "Uneven wear", draw: (g, t, p) => {
          for (let i = 0; i < 9; i++) { const worn = i >= 3 && i <= 5; ["#FF6A6A", "#47D7A6", "#4FD1FF"].forEach((col, j) => { g.rect(150 + i * 88 + j * 26, 740, 22, 260, { fill: col, alpha: worn ? (j === 2 ? 0.35 : 0.6) : 0.95, r: 4 }); }); }
          g.label("static menu bar here", 540, 1080, { align: "center" });
        } }) },
      { say: "Static elements wear their pixels more than the rest, leaving a faint ghost. Tandem OLED splits the work across two stacked layers, so each wears much slower.", draw: K.bullets({ head: "Defenses", items: [["Tandem stacks", "half the current per layer"], ["Pixel shifting", "move static UI slightly"], ["Compensation", "the panel tracks wear and boosts dim pixels"]] }) },
      { say: "Dark mode and auto hiding the dock both help. And laptops refresh content more than TVs showing a news ticker all day.", draw: K.end({ text: "Burn-in is uneven aging" }) },
    ],
  });

  TF.reel({
    id: "eink-rlcd", title: "E-ink vs reflective LCD", topic: "electronics", level: 1,
    tags: ["e-ink", "RLCD", "displays", "low power"], hook: "Which screen to use for a low-power project",
    deeper: "Reflective display technologies: electrophoretic e-paper, memory-in-pixel LCD, RLCD, refresh rates and power use",
    scenes: [
      { say: "GreatScott compared e ink and reflective LCD side by side. Both read like paper in sunlight. They work completely differently.", draw: K.title({ kicker: "Displays", title: "E-ink vs RLCD" }) },
      { say: "E ink moves charged black and white particles. Once they're in place, the image stays with zero power. But changing it is slow.", draw: K.compare({ head: "Two approaches", left: { h: "E-ink", items: ["Particles move", "Holds image unpowered", "Slow refresh"] }, right: { h: "Reflective LCD", items: ["Liquid crystal shutters", "Needs power to hold", "Fast, video-capable"] } }) },
      { say: "Rule: a sign or dashboard that changes rarely wants e ink. A live gauge that updates many times a second wants reflective LCD.", draw: K.end({ text: "Rare updates: e-ink. Live data: RLCD.", sub: "A battery readout on your scooter? RLCD. A pit display that updates per match? E-ink." }) },
    ],
  });

  TF.reel({
    id: "wifi-sensing", title: "Wi-Fi can sense you moving", topic: "electronics", level: 2,
    tags: ["Wi-Fi sensing", "privacy", "radio"], hook: "Your router can see motion, no camera needed",
    deeper: "Wi-Fi sensing with channel state information: multipath, Doppler, presence and breathing detection, and privacy implications",
    scenes: [
      { say: "Gamers Nexus and Level1 Techs dug into Wi Fi sensing: routers that detect people moving through a house. No camera involved.", draw: K.title({ kicker: "Wireless", title: "Wi-Fi sensing" }) },
      { say: "Wi Fi signals bounce off walls and people on their way to your devices. Move, and those reflections change.", draw: K.art({ head: "Multipath", draw: (g, t, p) => {
          g.rect(160, 900, 80, 60, { fill: "#34D3B4", r: 8 }); g.rect(840, 900, 80, 60, { fill: "#34D3B4", r: 8 });
          const px = 540 + Math.sin(t * 1.2) * 140; g.circle(px, 760, 40, { fill: C.ink }); g.rect(px - 30, 800, 60, 160, { fill: C.ink, r: 20 });
          g.line(240, 920, 840, 920, { color: C.line, w: 3, dash: [10, 8] }); g.line(240, 910, px, 800, { color: g.acc, w: 3 }); g.line(px, 800, 840, 910, { color: g.acc, w: 3 });
          g.line(240, 940, 540, 1200, { color: C.dim, w: 2 }); g.line(540, 1200, 840, 940, { color: C.dim, w: 2 });
        } }) },
      { say: "Modern chips measure exactly how each frequency arrived, called channel state information. Software can read motion, presence, even breathing from it.", draw: K.bullets({ head: "What it can detect", items: [["Presence", "someone in the room"], ["Motion", "walking, falling"], ["Breathing", "tiny periodic chest motion"]] }) },
      { say: "Useful for smart homes, and a real privacy question, since walls don't stop it. Worth knowing who controls your router.", draw: K.end({ text: "Radio sees motion" }) },
    ],
  });

  TF.reel({
    id: "leap-seconds", title: "Why computers hate leap seconds", topic: "software", level: 1,
    tags: ["time", "leap second", "NTP"], hook: "Jeff Geerling celebrates their end",
    deeper: "Timekeeping: UTC vs TAI, leap seconds, NTP leap smearing, the 2012 leap second bugs, and the plan to end leap seconds by 2035",
    scenes: [
      { say: "Jeff Geerling just made a video celebrating no more leap seconds. Here's why programmers are so happy.", draw: K.title({ kicker: "Software", title: "Leap seconds" }) },
      { say: "Earth's spin is slightly irregular. Since 1972, timekeepers have added 27 leap seconds to keep clocks in line with the planet. The last one was in 2016.", draw: K.stat({ kicker: "Leap seconds since 1972", value: 27, unit: "", dp: 0, label: "an extra 23:59:60 each time" }) },
      { say: "A minute with 61 seconds breaks assumptions everywhere. In 2012 one crashed servers across the internet. Big companies now smear the extra second over a whole day.", draw: K.bullets({ head: "The workarounds", items: [["Leap smear", "slow clocks slightly for hours"], ["Use TAI", "a time scale with no leaps"], ["Plan", "stop adding them by 2035"]] }) },
      { say: "Lesson for your own code: never assume time is simple. Use monotonic clocks for measuring durations, like your robot loop timers do.", draw: K.end({ text: "Measure with monotonic clocks" }) },
    ],
  });

  TF.reel({
    id: "periscope-zoom", title: "How phones fit a zoom lens sideways", topic: "computers", level: 1,
    tags: ["periscope", "camera", "optics", "smartphone"], hook: "Folded optics in a 1 cm thick phone",
    deeper: "Periscope telephoto cameras: prism folding, focal length vs sensor size, optical image stabilization and continuous optical zoom",
    scenes: [
      { say: "Flagships like the upcoming Vivo X500 Ultra pack long periscope zoom lenses into phones less than a centimeter thick. The trick is turning the light sideways.", draw: K.title({ kicker: "Phone cameras", title: "Periscope zoom" }) },
      { say: "Zoom needs a long focal length: a long distance between lens and sensor. A phone isn't thick enough to fit that straight back.", draw: K.formula({ head: "Magnification", parts: [["zoom"], ["∝"], ["f", "#FF6FB5", "focal length"]], note: "A 5× tele needs many millimeters of light path." }) },
      { say: "So a prism bends incoming light 90 degrees, and the lens stack runs along the length of the phone, where there's room.", draw: K.art({ head: "Fold the light", draw: (g, t, p) => {
          g.rect(120, 840, 840, 160, { stroke: C.line, w: 4, r: 30 }); g.poly([[180, 860], [300, 860], [180, 980]], { fill: "rgba(207,227,255,0.4)", stroke: C.ink, w: 3, close: true });
          for (let i = 0; i < 3; i++) g.rect(420 + i * 150, 870, 30, 100, { fill: "rgba(79,209,255,0.35)", r: 14 }); g.rect(880, 870, 30, 100, { fill: g.acc });
          const k = seg(p, 0.1, 0.8); g.arrow(240, 620, 240, 900, { color: C.warn, w: 4, p: Math.min(1, k * 2) }); if (k > 0.5) g.arrow(240, 920, 870, 920, { color: C.warn, w: 4, p: (k - 0.5) * 2 });
        } }) },
      { say: "Same idea as a real submarine periscope. Engineering inside phones is mostly about finding a direction where there's space.", draw: K.end({ text: "Turn the problem sideways" }) },
    ],
  });

  TF.reel({
    id: "fold-hinge", title: "How a folding screen doesn't snap", topic: "computers", level: 2,
    tags: ["foldable", "hinge", "UTG", "iPhone Duo"], hook: "Ultra-thin glass and a teardrop hinge",
    deeper: "Foldable phone engineering: ultra-thin glass, neutral axis design, teardrop/waterdrop hinges, crease and fatigue testing",
    scenes: [
      { say: "The iPhone Duo folds a glass covered screen in half, hundreds of times a day. Glass shouldn't survive that. Here's how it does.", draw: K.title({ kicker: "Foldables", title: "Bending glass" }) },
      { say: "First, the glass is ultra thin, around 30 microns. Bending strain scales with thickness, so thin glass can flex where thick glass would crack.", draw: K.formula({ head: "Bending strain", parts: [["ε"], ["≈"], ["t", "#FF6FB5", "thickness"], ["/"], ["2R", "#4FD1FF", "bend radius"]], note: "Same math as your 6061 bend. Thinner or bigger radius = less strain." }) },
      { say: "Second, the hinge never folds the screen flat. It curls it into a teardrop shape inside the body, keeping the bend radius large.", draw: K.art({ head: "Teardrop fold", draw: (g, t, p) => {
          const k = 0.5 + 0.5 * Math.sin(t * 1.4); g.poly([[160, 700], [700, 700]], { stroke: C.line, w: 10 }); g.poly([[160, 1060], [700, 1060]], { stroke: C.line, w: 10 });
          const pts = []; for (let i = 0; i <= 40; i++) { const a = -Math.PI / 2 + (i / 40) * Math.PI; pts.push([700 + Math.cos(a) * (120 + 60 * k), 880 + Math.sin(a) * 180]); } g.poly(pts, { stroke: g.acc, w: 10 });
          g.label("big radius, no sharp crease", 540, 1200, { align: "center" });
        } }) },
      { say: "Your scooter taught the same rule in aluminum: bend radius versus thickness decides whether a material survives.", draw: K.end({ text: "Thin material, big radius" }) },
    ],
  });

  TF.reel({
    id: "hdd-flying-head", title: "A hard drive head flies 3 nm up", topic: "computers", level: 2,
    tags: ["hard drive", "air bearing", "precision"], hook: "Branch Education's video, in 40 seconds",
    deeper: "Hard drive mechanics: air-bearing sliders, flying height, voice coil actuators, track density and helium-filled drives",
    scenes: [
      { say: "Branch Education just showed the gap between a hard drive head and its spinning platter: about 3 nanometers. Here's how that's possible.", draw: K.title({ kicker: "Computers", title: "Flying 3 nm up" }) },
      { say: "The platter spins at 7200 rpm, dragging a thin layer of air or helium with it. The head is shaped like a tiny wing, and it rides on that layer.", draw: K.art({ head: "An air bearing", draw: (g, t, p) => {
          g.circle(540, 1500, 700, { stroke: C.line, w: 6 }); for (let i = 0; i < 10; i++) { const x = 100 + ((t * 300 + i * 100) % 900); g.arrow(x, 800, x + 60, 800, { color: C.dim, w: 3, head: 12 }); }
          g.rect(420, 740, 240, 40, { fill: g.acc, r: 6 }); g.line(660, 760, 960, 600, { color: C.ink, w: 8 });
          g.dim(700, 785, 700, 802, "few nm", { color: C.warn, dx: 90, dy: 10 });
        } }) },
      { say: "That's thousands of times thinner than a human hair. A fingerprint or a speck of smoke would be a mountain at that scale. That's why drives are sealed.", draw: K.stat({ kicker: "Flying height", value: 3, unit: " nm", dp: 0, label: "about 1/25,000 of a hair's width" }) },
      { say: "An arm moved by a voice coil, like a speaker, swings the head to the right track in milliseconds. Precision mechanisms at their absolute limit.", draw: K.end({ text: "Fly on air, a few atoms up" }) },
    ],
  });
})();
