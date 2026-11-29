/* Pack 5: keyboards, computers, chips, AI, software */
(function () {
  const { K, E, seg, clamp, lerp, C } = TF;

  function keyArt(g, t, travel, o = {}) {
    const x = 540, y = 760, k = travel; // 0..1 pressed
    g.rect(x - 170, y - 140 + 80 * k, 340, 110, { fill: "#22324D", stroke: C.line, w: 4, r: 18 }); // cap
    g.rect(x - 30, y - 30 + 80 * k, 60, 150, { fill: "rgba(183,156,255,0.35)", stroke: g.acc, w: 3, r: 6 }); // stem
    g.rect(x - 190, y + 130, 380, 120, { fill: "#16243A", stroke: C.line, w: 4, r: 10 }); // housing
    if (o.magnet) { g.rect(x - 20, y + 60 + 80 * k, 40, 30, { fill: "#FF6A6A", r: 4 }); g.rect(x - 60, y + 330, 120, 40, { fill: "#34D3B4", r: 6 }); g.text("Hall sensor", x, y + 420, { font: "mono", size: 28, color: "#34D3B4", align: "center" }); }
  }

  TF.reel({
    id: "hall-effect", title: "Hall-effect keyboards and rapid trigger", topic: "keyboards", level: 2,
    tags: ["hall effect", "magnetic switches", "rapid trigger"], hook: "Why gaming boards went magnetic",
    deeper: "Hall-effect and TMR keyboard switches: analog travel sensing, adjustable actuation, rapid trigger, calibration and drift",
    scenes: [
      { say: "Glarses says gaming keyboards are over, and magnetic switches are a big reason. Here's what changed inside.", draw: K.title({ kicker: "Keyboards", title: "Magnetic switches" }) },
      { say: "A normal mechanical switch is a gate: two metal leaves touch and close a circuit. On or off, at one fixed point.", draw: K.art({ head: "Mechanical: contact", draw: (g, t, p) => { const k = 0.5 - 0.5 * Math.cos(t * 2.4); keyArt(g, t, k); g.label(k > 0.55 ? "contact ✓" : "open", 540, 1170, { align: "center", color: k > 0.55 ? C.good : C.dim }); } }) },
      { say: "A Hall effect switch has a magnet in the stem and a sensor under it. The sensor reads how close the magnet is, so the keyboard knows exactly how far the key is pressed.", draw: K.art({ head: "Magnetic: distance", draw: (g, t, p) => { const k = 0.5 - 0.5 * Math.cos(t * 2.4); keyArt(g, t, k, { magnet: true }); g.text((k * 4).toFixed(2) + " mm", 860, 700, { font: "display", size: 72, weight: 800, align: "center", color: g.acc }); } }) },
      { say: "That unlocks rapid trigger. The key resets the instant it starts rising, not at a fixed point. Faster repeated taps, and you can set actuation from a feather touch to a full press.", draw: K.compare({ head: "What you gain", left: { h: "Mechanical", items: ["Fixed actuation", "Fixed reset point", "Debounce delay"] }, right: { h: "Hall effect", items: ["Adjustable actuation", "Rapid trigger", "No contact bounce"] } }) },
      { say: "Bonus nerd point: no metal contacts means no bounce, so no debounce delay. That's milliseconds back on every press.", draw: K.end({ text: "Measure the distance, not the contact" }) },
    ],
  });

  TF.reel({
    id: "switch-curves", title: "Linear, tactile, clicky: the force curves", topic: "keyboards", level: 1,
    tags: ["switches", "force curve", "mechanical keyboards"], hook: "What switch names actually describe",
    deeper: "Reading mechanical switch force curves: actuation force, bottom-out, tactile bump shapes, click mechanisms, and spring weights",
    scenes: [
      { say: "Linear, tactile and clicky aren't marketing words. They describe the force you feel as you press. Here are the curves.", draw: K.title({ kicker: "Keyboards", title: "Read the force curve" }) },
      { say: "Linear: force rises smoothly from top to bottom. Just the spring.", draw: K.chart({ head: "Linear", xr: [0, 4], yr: [0, 80], xl: "travel (mm)", yl: "grams", series: [{ pts: [[0, 35], [4, 62]], color: "#B79CFF", label: "linear" }] }) },
      { say: "Tactile: a bump partway down that tells your finger the key has actuated. Then the force drops, and you can stop pressing.", draw: K.chart({ head: "Tactile", xr: [0, 4], yr: [0, 80], xl: "travel (mm)", yl: "grams", series: [{ pts: [[0, 35], [0.8, 45], [1.4, 62], [2, 44], [4, 64]], color: "#FF9F68", label: "bump" }] }) },
      { say: "Clicky adds a sharp snap at the bump, a separate part that makes the sound. Loud, unmistakable, and not office friendly.", draw: K.chart({ head: "Clicky", xr: [0, 4], yr: [0, 80], xl: "travel (mm)", yl: "grams", series: [{ pts: [[0, 38], [1.6, 60], [1.75, 40], [4, 62]], color: "#FFC24D", label: "snap" }] }) },
      { say: "Creamy, thocky, clacky? That's mostly the case, plate, foam and keycaps, not the switch. Same switch can sound totally different in two boards.", draw: K.end({ text: "Switch sets feel. Build sets sound." }) },
    ],
  });

  TF.reel({
    id: "alice-ergo", title: "Why the Alice layout angles its keys", topic: "keyboards", level: 1,
    tags: ["Alice", "ergonomics", "layout"], hook: "The geometry of your first build",
    deeper: "Keyboard ergonomics: ulnar deviation, split and angled layouts, tenting, column stagger, and the Alice vs Arisu family",
    scenes: [
      { say: "Your first build was an Alice layout, with the middle keys slanted. That angle exists for your wrists.", draw: K.title({ kicker: "Custom Alice build", title: "Why the keys are angled" }) },
      { say: "On a straight keyboard, your hands sit close together, so your wrists bend outward. That's called ulnar deviation, and it adds up over hours.", draw: K.art({ head: "Wrists bend outward", draw: (g, t, p) => {
          const k = E.out(seg(p, 0.1, 0.5)); const ang = 0.32 * (1 - k);
          [[-1, 360], [1, 720]].forEach(([s, x]) => { const c = g.ctx; c.save(); c.translate(x, 1080); c.rotate(s * ang); g.rect(-70, -320, 140, 320, { fill: "rgba(183,156,255,0.18)", stroke: g.acc, w: 4, r: 40 }); c.restore(); });
          g.rect(200, 620, 680, 140, { fill: "#16243A", stroke: C.line, w: 4, r: 14 });
          g.label(k > 0.9 ? "angled halves → straight wrists" : "bent wrists", 540, 1260, { align: "center", color: k > 0.9 ? C.good : C.bad });
        } }) },
      { say: "Alice splits the alpha keys into two halves and rotates them apart, so your forearms can come in at their natural angle and your wrists stay straight.", draw: K.bullets({ head: "The Alice fix", items: [["Two halves, angled", "matches your forearms"], ["Split spacebar", "one per thumb"], ["Still one board", "easier than a full split"]] }) },
      { say: "Next level is a true split like the UHK 80 in the Videos tab, where you set the angle and width yourself.", draw: K.end({ text: "Straight wrists, all day" }) },
    ],
  });

  TF.reel({
    id: "qmk-tap-hold", title: "One key, two jobs: QMK tap-hold", topic: "keyboards", level: 2,
    tags: ["QMK", "firmware", "layers", "home row mods"], hook: "Make a key type on tap and act as Ctrl on hold",
    deeper: "QMK mod-tap and layer-tap: tapping term, permissive hold, home row mods, and combos",
    scenes: [
      { say: "You flashed QMK onto your Pro Micro. Here's a trick that makes a small board feel huge: one key, two jobs.", draw: K.title({ kicker: "QMK firmware", title: "Tap it, or hold it" }) },
      { say: "Mod tap: tap the key and it types a letter. Hold it and it becomes a modifier like Control. The firmware decides by timing.", draw: K.code({ head: "keymap.c", lines: ["// tap = A, hold = Left Ctrl", "MT(MOD_LCTL, KC_A)", "", "// tap = Space, hold = layer 1", "LT(1, KC_SPC)", "", "#define TAPPING_TERM 200  // ms"], hl: [1, 4] }) },
      { say: "Tapping term is the cutoff. Release before 200 milliseconds and it's a tap. Hold past it and it's the modifier.", draw: K.art({ head: "Timing decides", draw: (g, t, p) => {
          const m = g.axes(110, 700, 860, 260, { xr: [0, 400], yr: [0, 1], xl: "ms held" });
          g.rect(m.x(0), 700, m.x(200) - m.x(0), 260, { fill: "rgba(71,215,166,0.15)" }); g.rect(m.x(200), 700, m.x(400) - m.x(200), 260, { fill: "rgba(183,156,255,0.18)" });
          g.text("tap → 'a'", m.x(100), 850, { font: "mono", size: 36, align: "center", color: C.good }); g.text("hold → Ctrl", m.x(300), 850, { font: "mono", size: 36, align: "center", color: g.acc });
          const x = ((t * 120) % 400); g.line(m.x(x), 690, m.x(x), 970, { color: C.ink, w: 4 });
        } }) },
      { say: "Layer tap does the same with whole layers. Hold space, and your letter keys become arrows and numbers. Fewer keys, less reaching.", draw: K.end({ text: "Fewer keys, more power", sub: "Home row mods put Ctrl, Alt, Shift and GUI under your resting fingers." }) },
    ],
  });

  TF.reel({
    id: "input-latency", title: "Where keyboard latency actually comes from", topic: "keyboards", level: 2,
    tags: ["latency", "polling rate", "USB", "debounce"], hook: "8000 Hz polling and what it really buys",
    deeper: "End-to-end input latency: matrix scan, debounce algorithms, USB polling, OS and game frame timing, and display latency",
    scenes: [
      { say: "Keyboards brag about 8000 hertz polling. But polling is just one stage of the delay between your finger and the screen.", draw: K.title({ kicker: "Keyboards", title: "Where the lag lives" }) },
      { say: "The chain: scan the matrix, debounce, wait for the next USB poll, then the game, then the display.", draw: K.timeline({ head: "Finger to photon", items: [["Scan", "read the matrix, < 1 ms"], ["Debounce", "often 5 ms by default"], ["USB poll", "1 ms at 1 kHz, 0.125 ms at 8 kHz"], ["Game frame", "≈ 4–16 ms"], ["Display", "a few ms more"]] }) },
      { say: "Going from 1000 to 8000 hertz saves under a millisecond on average. A 5 millisecond debounce costs more than that. QMK defaults to 5.", draw: K.compare({ head: "Biggest wins", left: { h: "Small", items: ["1 kHz → 8 kHz polling", "≈ 0.4 ms average"] }, right: { h: "Bigger", items: ["Smarter debounce", "Higher refresh monitor", "Hall effect (no bounce)"] } }) },
      { say: "So before you pay for polling rate, check debounce. Eager debounce reports the first edge immediately, and ignores bounces after.", draw: K.end({ text: "Fix debounce before polling", sub: "In QMK: DEBOUNCE_TYPE sym_eager_pk is a popular choice." }) },
    ],
  });

  TF.reel({
    id: "llm-next-token", title: "How an LLM writes one word at a time", topic: "ai", level: 1,
    tags: ["LLM", "tokens", "transformers"], hook: "Everything is next-token prediction",
    deeper: "How large language models generate text: tokenization, logits, softmax, temperature and sampling, and the context window",
    scenes: [
      { say: "Every chatbot, including the one that writes these reels, does one thing over and over: predict the next token.", draw: K.title({ kicker: "AI", title: "One token at a time" }) },
      { say: "Text gets chopped into tokens, chunks about three quarters of a word long. Each becomes a list of numbers the model can do math on.", draw: K.art({ head: "Tokens", draw: (g, t, p) => {
          const toks = ["The", " fly", "wheel", " stores", " energy"]; let x = 90;
          toks.forEach((tk, i) => { const k = E.out(seg(p, i * 0.1, i * 0.1 + 0.2)); const w = g.measure(tk, { font: "mono", size: 48 }) + 40; g.rect(x, 760, w, 90, { fill: "rgba(167,155,255,0.18)", stroke: g.acc, w: 3, r: 12, alpha: k }); g.text(tk, x + 20, 820, { font: "mono", size: 48, alpha: k }); x += w + 14; });
        } }) },
      { say: "The model outputs a probability for every possible next token. Pick one, append it, and run the whole thing again.", draw: K.art({ head: "Next-token odds", draw: (g, t, p) => {
          const opts = [["energy", 0.62], ["power", 0.17], ["momentum", 0.11], ["heat", 0.06], ["cheese", 0.001]];
          opts.forEach(([w, v], i) => { const k = E.out(seg(p, 0.1 + i * 0.08, 0.4 + i * 0.08)); g.text(w, 110, 700 + i * 110, { font: "mono", size: 40 }); g.rect(420, 665 + i * 110, 540 * v * k + 4, 50, { fill: i ? C.line : g.acc, r: 8 }); g.text((v * 100).toFixed(v < 0.01 ? 1 : 0) + "%", 440 + 540 * v * k, 705 + i * 110, { font: "mono", size: 30, color: C.dim }); });
        } }) },
      { say: "Temperature controls how adventurous the pick is. Low temperature takes the top choice. Higher temperature samples more variety.", draw: K.end({ text: "Predict, pick, append, repeat", sub: "Everything else, reasoning included, is built from that loop." }) },
    ],
  });

  TF.reel({
    id: "attention", title: "Attention: how words look at each other", topic: "ai", level: 3,
    tags: ["transformer", "attention", "AI"], hook: "The mechanism inside every transformer",
    deeper: "Self-attention: queries, keys and values, the softmax weighting, multi-head attention, and why it scales with context length squared",
    scenes: [
      { say: "In \"the arm lifted the gripper because it was light\", what does \"it\" mean? Attention is how a model figures that out.", draw: K.title({ kicker: "AI", title: "Attention" }) },
      { say: "Every token makes a query: what am I looking for? And a key: what do I offer? Matching queries to keys gives a score for every pair.", draw: K.art({ head: "Scores between tokens", draw: (g, t, p) => {
          const w = ["arm", "lifted", "gripper", "it", "light"]; w.forEach((s, i) => g.text(s, 120 + i * 190, 640, { font: "mono", size: 34, align: "center" }));
          const r = [0.1, 0.05, 0.7, 0.05, 0.1]; r.forEach((v, i) => { const k = E.out(seg(p, 0.2, 0.7)); g.line(120 + 3 * 190, 1080, 120 + i * 190, 680, { color: g.acc, w: 2 + v * 30 * k, alpha: 0.25 + v }); });
          g.text("it", 120 + 3 * 190, 1130, { font: "mono", size: 44, align: "center", color: g.acc });
        } }) },
      { say: "Those scores become weights, and each token builds its new meaning as a weighted blend of everyone's values. Here, it leans hard on gripper.", draw: K.formula({ head: "Attention", parts: [["softmax", "#A79BFF", "weights"], ["(QKᵀ/√d)", "#4FD1FF", "match scores"], ["·"], ["V", "#FFC24D", "content"]] }) },
      { say: "Stack dozens of these layers, each with many heads looking for different patterns, and you get a model that tracks meaning across a whole document.", draw: K.end({ text: "Every token asks every other token", sub: "That's also why long contexts cost so much: pairs grow with length squared." }) },
    ],
  });

  TF.reel({
    id: "gpu-vs-cpu", title: "Why AI runs on GPUs", topic: "computers", level: 1,
    tags: ["GPU", "CPU", "parallel", "AI hardware"], hook: "A few smart cores vs thousands of simple ones",
    deeper: "CPU vs GPU architecture: latency vs throughput, SIMT, tensor cores, memory bandwidth, and why matrix multiplies map so well",
    scenes: [
      { say: "A CPU is a few brilliant workers. A GPU is thousands of simple ones. AI needs the crowd.", draw: K.title({ kicker: "Computers", title: "Why AI runs on GPUs" }) },
      { say: "CPU cores are built for tricky, branching tasks done fast one after another. GPU cores are built to do the same simple math on huge piles of numbers at once.", draw: K.art({ head: "Few vs many", draw: (g, t, p) => {
          for (let i = 0; i < 8; i++) g.rect(110 + (i % 4) * 100, 640 + Math.floor(i / 4) * 100, 80, 80, { fill: "rgba(255,111,181,0.25)", stroke: g.acc, w: 3, r: 10 });
          g.text("CPU · 8 big cores", 110, 900, { font: "mono", size: 30 });
          for (let i = 0; i < 160; i++) { const on = (i + Math.floor(t * 20)) % 7 === 0; g.rect(560 + (i % 16) * 27, 620 + Math.floor(i / 16) * 27, 22, 22, { fill: on ? g.acc : "rgba(159,195,234,0.35)", r: 3 }); }
          g.text("GPU · thousands of small cores", 560, 940, { font: "mono", size: 26 });
        } }) },
      { say: "Neural networks are mostly matrix multiplies: millions of independent multiply adds. Perfect for the crowd.", draw: K.formula({ head: "The core operation", parts: [["Y"], ["="], ["W", "#FF6FB5", "weights"], ["·"], ["X", "#4FD1FF", "data"]], note: "Every output number is its own independent dot product." }) },
      { say: "The real bottleneck now is memory, feeding all those cores. That's why AI chips use stacked HBM, and why RAM prices jumped this year.", draw: K.end({ text: "Compute is cheap. Feeding it isn't." }) },
    ],
  });

  TF.reel({
    id: "euv", title: "How EUV prints a chip", topic: "chips", level: 2,
    tags: ["EUV", "lithography", "ASML", "semiconductors"], hook: "Lasers, tin droplets, and the most precise mirrors ever",
    deeper: "EUV lithography: the tin plasma light source, multilayer mirrors, photoresist, numerical aperture and High-NA EUV",
    scenes: [
      { say: "The tiniest features on modern chips are printed with light you can't see, made in one of the wildest ways in engineering.", draw: K.title({ kicker: "Chips", title: "How EUV prints a chip" }) },
      { say: "A laser hits a falling droplet of molten tin, about fifty thousand times a second. The tin flashes into plasma that glows at 13.5 nanometers.", draw: K.art({ head: "The light source", draw: (g, t, p) => {
          const y = ((t * 900) % 700) + 500; g.circle(540, y, 14, { fill: "#C8D3E6" });
          const hit = Math.abs(y - 880) < 40; g.line(140, 880, 520, 880, { color: C.bad, w: 6, alpha: hit ? 1 : 0.3 });
          if (hit) g.circle(540, 880, 70, { fill: "rgba(170,140,255,0.6)", glow: 50 });
          g.label("13.5 nm light", 540, 1220, { align: "center" });
        } }) },
      { say: "That light is absorbed by almost everything, even air, so it runs in vacuum, and lenses won't work. It bounces off curved mirrors made of alternating silicon and molybdenum layers.", draw: K.stat({ kicker: "Wavelength", value: 13.5, unit: " nm", dp: 1, label: "about 30× shorter than visible violet light" }) },
      { say: "The mirrors reflect only about 70 percent each, so most of the light is lost before it reaches the wafer. That's why the source has to be so ridiculously bright.", draw: K.end({ text: "Shorter light, smaller transistors", sub: "Check the Videos tab: Branch Education shows it in motion." }) },
    ],
  });

  TF.reel({
    id: "x3d-cache", title: "Why X3D chips win at games", topic: "chips", level: 2,
    tags: ["3D V-Cache", "AMD", "cache", "CPU"], hook: "Stacking cache right on top of the cores",
    deeper: "AMD 3D V-Cache: hybrid bonding, L3 cache size, why games are cache-sensitive, and the thermal trade-offs",
    scenes: [
      { say: "Hardware Unboxed just benchmarked the 5800X3D against the 9800X3D. Both win games for the same reason: a giant stack of cache.", draw: K.title({ kicker: "Chips", title: "Stacked cache" }) },
      { say: "Main memory is slow compared to a CPU core. Cache is a small, fast pantry right next to the cores. A miss means waiting dozens of nanoseconds for RAM.", draw: K.compare({ head: "How far is the data?", left: { h: "L3 cache", items: ["≈ 10 ns", "Next to the cores"] }, right: { h: "DRAM", items: ["≈ 70+ ns", "Across the board"] } }) },
      { say: "X3D chips bond an extra slab of cache directly on top of the processor die, tripling L3 to around 96 megabytes.", draw: K.art({ head: "3D stacking", draw: (g, t, p) => {
          const k = E.out(seg(p, 0.2, 0.6)); g.rect(240, 940, 600, 120, { fill: "#2A1E34", stroke: g.acc, w: 4, r: 10 }); g.text("CPU die (32 MB L3)", 540, 1010, { font: "mono", size: 30, align: "center" });
          g.rect(240, 940 - 130 - (1 - k) * 200, 600, 110, { fill: "#3A2050", stroke: g.acc, w: 4, r: 10, alpha: k }); g.text("+64 MB stacked cache", 540, 940 - 65 - (1 - k) * 200, { font: "mono", size: 30, align: "center", alpha: k });
        } }) },
      { say: "Games jump around big worlds of data, so more of it stays close. Fewer trips to RAM means higher, steadier frame rates.", draw: K.end({ text: "Keep the data close" }) },
    ],
  });

  TF.reel({
    id: "dram-cell", title: "A bit of RAM is a leaky bucket", topic: "computers", level: 2,
    tags: ["DRAM", "memory", "refresh", "HBM"], hook: "Why memory has to be refreshed thousands of times a second",
    deeper: "DRAM cells: one transistor and one capacitor, refresh, row buffers, DDR vs HBM, and why DRAM scaling is hard",
    scenes: [
      { say: "Every bit in your RAM is a tiny capacitor holding a bit of charge, and it leaks. Your computer is constantly topping them back up.", draw: K.title({ kicker: "Computers", title: "RAM leaks" }) },
      { say: "One transistor, one capacitor. Charged is a one, empty is a zero. But the charge leaks away in milliseconds.", draw: K.art({ head: "1 transistor, 1 capacitor", draw: (g, t, p) => {
          const lvl = 1 - ((t * 0.45) % 1); g.rect(460, 640, 160, 420, { stroke: C.line, w: 5, r: 10 }); g.rect(470, 650 + 400 * (1 - lvl), 140, 400 * lvl, { fill: g.acc, alpha: 0.6 }); g.line(380, 1000 * 0 + 1056, 700, 1056, { color: C.warn, w: 3, dash: [8, 8] });
          g.text(lvl > 0.5 ? "reads as 1" : "refresh!", 700, 760, { font: "mono", size: 40, color: lvl > 0.5 ? C.ink : C.bad });
        } }) },
      { say: "So the memory controller reads and rewrites every row, every 64 milliseconds. That's what the D in DRAM means: dynamic.", draw: K.stat({ kicker: "Refresh window", value: 64, unit: " ms", dp: 0, label: "every row rewritten, all the time" }) },
      { say: "AI chips stack DRAM dies into HBM towers right next to the GPU. Those stacks are eating the world's memory supply, which is why phone and PC RAM got expensive.", draw: K.end({ text: "HBM ate the RAM supply" }) },
    ],
  });

  TF.reel({
    id: "opencv-ball", title: "How your ball tracker saw the ball", topic: "robots", level: 2,
    tags: ["OpenCV", "computer vision", "ball balancer", "Raspberry Pi"], hook: "HSV masks, contours, and a centroid",
    deeper: "Color-based object tracking in OpenCV: HSV thresholds, morphology, contours, minEnclosingCircle, and handling lighting changes",
    scenes: [
      { say: "Your ball balancing robot tracked an orange ping pong ball with OpenCV on a Pi 4, even as it moved closer and farther. Here's the pipeline.", draw: K.title({ kicker: "Ball-balancing robot", title: "How it saw the ball" }) },
      { say: "Step one: convert the image from RGB to HSV. Hue is the color itself, separate from brightness, so shadows don't change it much.", draw: K.compare({ head: "Why HSV", left: { h: "RGB", items: ["Brightness mixed in", "Shadows shift all 3"] }, right: { h: "HSV", items: ["Hue = color", "Value = brightness", "Easy to threshold"] } }) },
      { say: "Step two: keep only pixels in the orange hue range. That's a mask. Clean it up with erode and dilate to kill speckles.", draw: K.art({ head: "Mask", draw: (g, t, p) => {
          const r = TF.rand(11); for (let i = 0; i < 160; i++) { const x = 140 + r() * 800, y = 560 + r() * 640; g.rect(x, y, 14, 14, { fill: "#FFFFFF", alpha: p < 0.5 ? 0.5 : 0.08 }); }
          const bx = 540 + Math.cos(t) * 160, by = 880 + Math.sin(t * 1.3) * 120; g.circle(bx, by, 90, { fill: "#FFFFFF" });
          if (p > 0.5) g.label("speckles removed", 540, 1270, { align: "center" });
        } }) },
      { say: "Step three: find the biggest contour and fit a circle. Its center is the ball's position, and its radius tells you distance.", code: 1, draw: K.code({ head: "Pipeline", lines: ["hsv = cv2.cvtColor(frame, cv2.COLOR_BGR2HSV)", "mask = cv2.inRange(hsv, lo, hi)", "mask = cv2.morphologyEx(mask, cv2.MORPH_OPEN, k)", "cnts, _ = cv2.findContours(mask, ...)", "(x, y), r = cv2.minEnclosingCircle(max(cnts, key=cv2.contourArea))"], hl: [4] }) },
      { say: "The center feeds your PID loop for the platform. Vision was fast enough. The servos were the bottleneck, which you diagnosed right.", draw: K.end({ text: "Mask, contour, circle, center" }) },
    ],
  });

  TF.reel({
    id: "nand-ssd", title: "How an SSD remembers with no power", topic: "computers", level: 2,
    tags: ["SSD", "NAND", "flash", "storage"], hook: "Trapped electrons and TLC vs QLC",
    deeper: "NAND flash: charge trap cells, SLC/TLC/QLC voltage levels, write amplification, wear leveling and SLC caching",
    scenes: [
      { say: "Unplug your laptop for a year and the SSD still has your files. That's because each cell traps electrons in an insulated cage.", draw: K.title({ kicker: "Computers", title: "Trapped electrons" }) },
      { say: "Push electrons into the trap, and the cell's threshold voltage shifts. Read the voltage, and you know what's stored.", draw: K.art({ head: "Voltage levels", draw: (g, t, p) => {
          const lv = [["SLC", 2], ["TLC", 8], ["QLC", 16]];
          lv.forEach(([n, k], j) => { const y = 650 + j * 220; g.text(n, 110, y + 40, { font: "mono", size: 40, color: g.acc }); for (let i = 0; i < k; i++) g.rect(300 + i * (660 / k), y, 660 / k - 6, 60, { fill: "rgba(255,111,181," + (0.2 + 0.7 * i / k) + ")", r: 4, alpha: E.out(seg(p, j * 0.2, j * 0.2 + 0.3)) }); g.text(Math.log2(k) + " bit" + (k > 2 ? "s" : ""), 980, y + 40, { font: "mono", size: 30, color: C.dim, align: "right" }); });
        } }) },
      { say: "More levels means more bits per cell and cheaper drives, but the levels get crowded. QLC is slower to write and wears out sooner than TLC.", draw: K.compare({ head: "TLC vs QLC", left: { h: "TLC", items: ["3 bits per cell", "Faster, tougher"] }, right: { h: "QLC", items: ["4 bits per cell", "Cheaper per TB", "Fewer write cycles"] } }) },
      { say: "Drives hide this with wear leveling, spreading writes across every cell, and a fast SLC cache that fills first.", draw: K.end({ text: "More bits per cell, less margin" }) },
    ],
  });
})();
