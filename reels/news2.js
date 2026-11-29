/* News pack 2: bigger stories of Oct–Nov 2026, facts checked against the linked coverage */
(function () {
  const { K, E, seg, C } = TF;
  const MON = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
  const lab = (d) => MON[+d.slice(5, 7) - 1] + " " + +d.slice(8, 10);
  function N(o) {
    const scenes = o.s.map((x, i) => (i === 0 && typeof x[1] !== "function" ? { say: x[0], draw: K.headline({ tag: o.tag || "NEWS", src: o.src, date: lab(o.date), title: x[1] || o.title, art: o.art }) } : { say: x[0], draw: x[1] }));
    return TF.reel({ id: o.id, kind: "news", title: o.title, topic: o.topic, date: o.date, sources: [{ label: o.src, url: o.url }], tags: o.tags || [], hook: o.hook || "", q: o.q || 0.8, scenes, deeper: o.deeper });
  }

  N({ id: "n-starship-catch", topic: "space", tag: "SPACE", title: "The tower caught a ship from orbit", src: "Space.com", date: "2026-11-14",
    url: "https://www.space.com/space-exploration/launches-spacecraft/spacex-starship-flight-15-chopsticks-double-catch-super-heavy-ship", hook: "Starship Flight 15: ship caught, booster diverted",
    art: (g, t) => { const y = 1180 - Math.max(0, 1 - ((t * 0.4) % 1.4)) * 140; g.rect(640, 1000, 40, 340, { fill: C.faint }); g.rect(680, 1110, 130, 16, { fill: g.acc }); g.rect(680, 1170, 130, 16, { fill: g.acc }); g.rect(760, y - 260, 70, 300, { fill: "#C8D3E6", r: 30 }); },
    s: [["Starship Flight 15 launched November 13th. The next day, the launch tower caught the upper stage out of the air. A first, after an orbital flight."],
        ["Ship 42 flew about 14 orbits, came back through reentry, flipped, relit its engines, and dropped into the tower's chopstick arms at Starbase.", K.timeline({ head: "Flight 15", items: [["Nov 13", "Launch from Starbase"], ["≈14 orbits", "Ship 42 in space"], ["Nov 14", "Flip, burn, caught by the Pad 2 tower"]] })],
        ["The booster did not get its catch. It was diverted to splash down in the Gulf, and Musk said it was slightly low on fuel.", K.compare({ head: "Two stages, two outcomes", left: { h: "Ship 42", items: ["Orbital flight", "Caught by tower ✓"] }, right: { h: "Super Heavy", items: ["Catch called off", "Splashdown in the Gulf"] } })],
        ["Catching the ship is the hard part of full reuse. It comes in from orbital speed, so the heat shield and the landing burn both have to be perfect.", K.end({ kicker: "Why it matters", text: "Full reuse just got real", sub: "Boosters had been caught three times before. Now the upper stage is reusable too." })]] });

  N({ id: "n-voyager-lightday", topic: "space", tag: "SPACE", title: "Voyager 1 is one light-day away", src: "NASA / EarthSky", date: "2026-11-18",
    url: "https://earthsky.org/space/voyager-1-1-light-day-from-earth-november-17-18-2026/", hook: "A radio message now takes a full day each way",
    s: [["On November 18th, Voyager 1 crossed one light day from Earth, after more than 49 years of flight."],
        ["One light day is about 25.9 billion kilometers. Light itself needs 24 hours to cross it.", K.stat({ kicker: "Distance", value: 25.9, unit: "B km", dp: 1, label: "about 16.1 billion miles" })],
        ["So any command takes a day to arrive, and the reply takes another day. Two days for a single round trip.", K.formula({ head: "Round trip", parts: [["2"], ["×"], ["d", "#CFE3FF", "25.9 billion km"], ["/"], ["c", "#4FD1FF", "speed of light"], ["≈"], ["48 h", "#FF8A3D"]] })],
        ["It's still talking, on hardware from the 1970s. Next up: one light day from the Sun on February 4th, 2027.", K.end({ text: "Two days to say hello", sub: "Imagine debugging a robot with a 48-hour ping." })]] });

  N({ id: "n-biocore", topic: "frc", tag: "FRC", title: "The 2027 game is BIOCORE", src: "FIRST", date: "2026-11-14",
    url: "https://www.firstinspires.org/programs/frc/game-and-season", hook: "Kickoff January 9, 2027",
    s: [["The 2027 FRC game is called BIOCORE, part of the FIRST CANOPY season. The full reveal is at kickoff."],
        ["Kickoff streams January 9th at noon Eastern on the FRC YouTube channel. That's about six weeks away.", K.stat({ kicker: "Kickoff", value: 41, unit: " days", dp: 0, label: "January 9, 2027 · 12:00 p.m. ET on YouTube" })],
        ["FIRST has said there's one type of scoring element, a custom piece made overseas, with AndyMark pre-orders open until kickoff.", K.bullets({ head: "What we know", items: [["One game piece type", "custom, made overseas"], ["Pre-orders", "through AndyMark, until kickoff"], ["Season", "FIRST CANOPY, 2026–27"]] })],
        ["Use the offseason well: prototype generic mechanisms, port your code to 2027, and practice CAD sprints. Game piece size is the first thing to check on January 9th.", K.end({ text: "Six weeks to kickoff", sub: "Custom piece means nobody has one yet. Order early if your team prototypes with real pieces." })]] });

  N({ id: "n-vulcan-fail", topic: "space", tag: "SPACE", title: "Vulcan fails, 40 satellites lost", src: "SpacePolicyOnline / The Register", date: "2026-11-15",
    url: "https://spacepolicyonline.com/?p=91850", hook: "ULA's first total mission loss",
    s: [["ULA's Vulcan rocket failed about ten minutes into its return to flight on November 15th. All 40 Amazon Leo satellites were lost."],
        ["It's ULA's first total mission loss. A preliminary report pointed to a problem with fuel supply to the engines.", K.bullets({ head: "What happened", items: [["≈10 minutes in", "anomaly during ascent"], ["40 satellites", "Amazon Leo, never reached orbit"], ["Early finding", "inadequate fuel supply to the engines"]] })],
        ["The ripple effects: an FAA mishap investigation, Space Force launches waiting, and Amazon moving its next batch to Ariane 6.", K.end({ text: "One rocket, many schedules", sub: "Same family of BE-4 engines also flies on Blue Origin's New Glenn." })]] });

  N({ id: "n-iphone-duo", topic: "computers", tag: "GADGETS", title: "Apple's first foldable: iPhone Duo", src: "TechRadar", date: "2026-10-23",
    url: "https://www.techradar.com/phones/iphone/apple-iphone-duo-review", hook: "$1,999, 5.2 mm thin when open",
    s: [["Apple's first folding phone, the iPhone Duo, went on sale October 23rd. Reviews are in, and they're mostly good."],
        ["It starts at 1999 dollars. Open, it's a 7.6 inch, 120 hertz screen just 5.2 millimeters thick.", K.compare({ head: "Folded vs open", left: { h: "Folded", items: ["11.3 mm thick", "Pocket phone"] }, right: { h: "Open", items: ["5.2 mm thick", "7.6-inch display"] } })],
        ["The engineering challenge is the hinge and crease: a screen that bends hundreds of thousands of times without creasing badly, and a hinge thin enough to disappear.", K.bullets({ head: "Hard parts", items: [["Bend radius", "the screen can't fold flat"], ["Hinge", "thin, strong, dust-proof"], ["IP68", "water sealing with moving parts"]] })],
        ["Check the Videos tab for MKBHD's review and the iPhone Duo versus Samsung Fold shorts.", K.end({ text: "Thin is a hinge problem" })]] });

  N({ id: "n-macbook-oled", topic: "computers", tag: "APPLE", title: "The first touchscreen Mac", src: "9to5Mac", date: "2026-10-28",
    url: "https://9to5mac.com/2026/10/28/apple-announces-redesigned-macbook-pro-its-first-touchscreen-mac/", hook: "Tandem OLED MacBook Pro",
    s: [["Apple announced its first touchscreen Mac: a redesigned MacBook Pro with a tandem OLED display it calls PROLED XDR."],
        ["2000 nits peak, 120 hertz, M5 Pro and M5 Max chips, starting at 2899 dollars. It shipped November 6th.", K.stat({ kicker: "Starting price", value: 2899, unit: "", fmt: (v) => "$" + Math.round(v).toLocaleString("en-US"), label: "14 and 16 inch, M5 Pro or M5 Max" })],
        ["Tandem OLED stacks two light emitting layers. Each one works half as hard for the same brightness, so it's brighter and burns in more slowly.", K.art({ head: "Tandem OLED", draw: (g, t, p) => {
            const k = E.out(seg(p, 0.1, 0.5)); g.rect(220, 860, 640, 70, { fill: "rgba(255,111,181,0.4)", stroke: g.acc, w: 3, r: 8 }); g.rect(220, 860 - 110 * k, 640, 70, { fill: "rgba(255,111,181,0.4)", stroke: g.acc, w: 3, r: 8, alpha: k });
            g.text("emitter 1", 540, 905, { font: "mono", size: 30, align: "center" }); g.text("emitter 2", 540, 905 - 110 * k, { font: "mono", size: 30, align: "center", alpha: k });
            for (let i = 0; i < 6; i++) g.arrow(280 + i * 100, 720 - 110 * k, 280 + i * 100, 620 - 110 * k, { color: "#FFE2F0", w: 3, head: 12, alpha: 0.4 + 0.6 * k });
          } })],
        ["Same trick the iPad Pro used. Expect it on more laptops as costs come down.", K.end({ text: "Two emitters, half the stress each" })]] });

  N({ id: "n-genie4", topic: "ai", tag: "AI", title: "Genie 4: worlds you can walk into", src: "DeepLearning.AI / TechCrunch", date: "2026-10-27",
    url: "https://www.deeplearning.ai/the-batch/world-models-become-robot-playgrounds/", hook: "Real-time world model with sound",
    s: [["Google DeepMind announced Genie 4, a world model that generates an interactive 3D world in real time, now with sound."],
        ["You can steer the scene by typing while it runs. DeepMind says physics improved too. It's a limited research preview, with no technical report yet.", K.bullets({ head: "What's new", items: [["Native audio", "ambient sound and dialogue"], ["Live text steering", "change the world mid-session"], ["Better physics", "per DeepMind, demos only so far"]] })],
        ["Why roboticists care: a world model is a simulator that learned from video. Train a robot in a million imagined worlds before it touches a real one.", K.end({ text: "Simulators learned from video", sub: "Compare Isaac Sim: hand-built physics. World models: learned physics. Both have gaps." })]] });

  N({ id: "n-ventuno-q", topic: "electronics", tag: "BOARDS", title: "Arduino's AI board: VENTUNO Q", src: "CNX Software", date: "2026-08-25",
    url: "https://www.cnx-software.com/2026/08/25/299-arduino-ventuno-q-sbc-combines-qualcomm-dragonwing-iq8-soc-and-stm32h5-mcu/", hook: "Linux plus a real-time MCU, with CAN-FD",
    s: [["James Bruton has been building robots on Arduino's new VENTUNO Q. It's a very different kind of Arduino."],
        ["It pairs a Qualcomm Dragonwing octa core chip, rated around 40 TOPS of AI compute, with an STM32 microcontroller for real time I/O.", K.compare({ head: "Two chips", left: { h: "Dragonwing IQ8", items: ["8 cores, Linux", "≈ 40 TOPS AI", "16 GB RAM"] }, right: { h: "STM32H5", items: ["Cortex-M33", "Real-time I/O", "Arduino code"] } })],
        ["The robotics detail: it has CAN FD built in, the same bus family your FRC motor controllers talk on. And it takes Raspberry Pi HATs and Uno shields.", K.bullets({ head: "For robot builders", items: [["CAN-FD", "talks to motor controllers"], ["Pi HATs + Uno shields", "reuse what you own"], ["Camera input", "vision on board"]] })],
        ["For your dune buggy, that's the Pi and a motor microcontroller on one board.", K.end({ text: "Brain and reflexes on one board" })]] });

  N({ id: "n-toolchangers", topic: "making", tag: "3D PRINTING", title: "Bambu goes all-in on tool changers", src: "3Dnatives / CNC Kitchen", date: "2026-11-25",
    url: "https://www.3dnatives.com/en/bambu-lab-h3c-03112026/", hook: "H3C with 9 tools, then a cheaper P3C",
    s: [["Bambu Lab launched the H3C, a tool changing printer with nine tool heads, at 2499 dollars. Now a cheaper P3C is following."],
        ["Certification photos showed the P3C with seven tool docks, and CNC Kitchen's review calls it half the price, almost as good.", K.compare({ head: "The lineup", left: { h: "H3C", items: ["9 tools", "$2,499"] }, right: { h: "P3C", items: ["7 tool docks", "≈ half the price"] } })],
        ["Why tool changers? A single nozzle has to purge old filament on every color swap. That's piles of waste. Separate nozzles just park and swap.", K.end({ text: "Swap the nozzle, skip the purge", sub: "Also means mixing materials, like PA6-CF structure with TPU grips, in one print." })]] });

  N({ id: "n-atlas-rl", topic: "robots", tag: "ROBOTICS", title: "Atlas mixes classic control with RL", src: "Boston Dynamics (YouTube)", date: "2026-11-10",
    url: "https://www.youtube.com/watch?v=NL65Awuv8gU", hook: "Why the best robots use both",
    s: [["Boston Dynamics' latest Atlas video is about how its controller blends classic motor control with whole body reinforcement learning."],
        ["Classic control is math you write: models, feedforward, PID. Reinforcement learning is a policy trained in simulation by trial and error.", K.compare({ head: "Two toolkits", left: { h: "Classic", items: ["Models + feedback", "Predictable", "Hard for messy contact"] }, right: { h: "RL policy", items: ["Learned in sim", "Handles messy contact", "Harder to guarantee"] } })],
        ["Most cutting edge robots now combine them: learned policies for whole body behavior, trusted control loops underneath. Watch the full video in the Videos tab.", K.end({ text: "Learned on top, classic underneath", sub: "Same structure as your FRC code: a planner on top, PID and feedforward at the motors." })]] });
})();
