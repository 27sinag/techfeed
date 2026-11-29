/* Follow-ups: short "why it works" reels that play right after a real video.
   Written from each video's transcript; they explain the principle underneath, not a recap. */
(function () {
  const { K, E, seg, C } = TF;
  TF.follows = TF.follows || {};
  function CX(o) {
    const r = TF.reel({ id: o.id, title: o.title, topic: o.topic, level: 2, tags: o.tags || [], hook: o.hook || "", companionOnly: true, q: 0.7,
      scenes: o.s.map((x) => ({ say: x[0], draw: x[1] })) });
    o.follows.forEach((v) => { (TF.follows["yt-" + v] = TF.follows["yt-" + v] || []).push(o.id); });
    if (o.note) TF.note(o.id, o.note);
    return r;
  }
  const T = (title, kicker) => K.title({ kicker: kicker || "Why it works", title });

  CX({ id: "cx-chip-formation", topic: "making", follows: ["7Vulr7k24a0"], title: "What you saw: a chip forming",
    s: [["That electron microscope footage shows metal being sheared, not sliced. The tool pushes, and the metal fails along a thin shear zone.", T("How a chip forms")],
        ["Soft aluminum can pile up and weld itself to the edge. That's built up edge, and it wrecks surface finish.", K.compare({ head: "Clean vs built-up edge", left: { h: "Clean cut", items: ["Sharp, polished edge", "Enough speed", "Chips slide off"] }, right: { h: "Built-up edge", items: ["Dull or rough edge", "Too slow", "Aluminum sticks"] } })],
        ["That's why aluminum cutters are polished, run fast, and often use air or coolant. Same rules as your CAM.", K.end({ text: "Sharp, fast, and clear the chips" })]],
    note: { more: "Metal cutting is controlled shear: the chip forms along a shear plane ahead of the tool. In soft, gummy aluminum, material can weld onto the cutting edge (built-up edge), changing the tool's effective geometry. Polished flutes, sharp edges, higher surface speed and good chip evacuation prevent it.", related: ["feeds-speeds", "n-cd-chips"] } });

  CX({ id: "cx-backspin-friction", topic: "physics", follows: ["INq7pAmaUuk"], title: "Backspin and friction",
    s: [["At contact, friction pushes against the direction the ball's surface is sliding. With backspin, the bottom surface slides forward, so friction points backward.", T("Spin meets the ground")],
        ["That backward push slows the ball, or even sends it back toward you. Spin turns into a change of direction.", K.formula({ head: "At the contact patch", parts: [["v_contact"], ["="], ["v", "#4FD1FF", "ball speed"], ["+"], ["r·ω", "#FF8A3D", "spin"]], note: "Friction acts opposite v_contact until the ball rolls without slipping." })],
        ["Your shooter uses the same physics in reverse: the ball rolls against the hood, and friction there creates the backspin.", K.end({ text: "Friction trades speed for spin" })]],
    note: { more: "Friction at the contact point opposes the relative sliding velocity of the surfaces. For a ball with backspin, that velocity points forward at the bottom, so friction pushes backward, slowing the ball and reducing spin until it rolls without slipping.", related: ["magnus", "flywheel-energy"] } });

  CX({ id: "cx-wafer-math", topic: "chips", follows: ["_gbDFq5h9KI"], title: "The math of a wafer",
    s: [["Ninety GPUs on one 300 millimeter wafer. Bigger chips mean fewer per wafer, and also more of them ruined by defects.", T("Why big chips cost so much", "Chips")],
        ["A common yield model: the chance a chip has zero defects drops exponentially with its area.", K.formula({ head: "Yield", parts: [["Y"], ["≈"], ["e^(−D·A)", "#FF7AC8", "defects × area"]], note: "D = 0.1 per cm², A = 6 cm² → Y ≈ 55%" })],
        ["That's why chiplets took over: several small dies have far better yield than one giant one.", K.end({ text: "Small dies, better yield" })]],
    note: { more: "Dies per wafer depends on wafer area over die area minus edge losses. Yield falls with die area because a single defect can kill a die. That's the economic case for chiplets and advanced packaging.", math: "Y = e^(−D·A)\nD = 0.1 /cm², A = 6 cm² → 0.55", related: ["euv", "x3d-cache"] } });

  CX({ id: "cx-maglev-stage", topic: "chips", follows: ["V8m9UTl9aqw"], title: "Magnetic levitation stages",
    s: [["That wafer stage floats on magnets, driven by linear motors. No wheels, no screws, no contact.", T("Floating on magnets", "Precision motion")],
        ["A leadscrew has backlash and friction. A linear motor pushes the stage directly with magnetic force, so motion is smooth and repeatable.", K.compare({ head: "Two ways to move", left: { h: "Leadscrew", items: ["Contact + friction", "Backlash", "Cheap"] }, right: { h: "Linear motor", items: ["No contact", "No backlash", "Very fast, costly"] } })],
        ["Then a second fine stage makes nanometer corrections. Coarse plus fine is a classic precision trick, like the JWST mirror actuators.", K.end({ text: "Coarse stage + fine stage" })]],
    note: { more: "Lithography stages combine a long-stroke coarse stage with a short-stroke fine stage. Magnetic levitation and linear motors remove friction and backlash; laser interferometers measure position.", related: ["cx-jwst-hexapod", "backlash"] } });

  CX({ id: "cx-nozzle", topic: "space", follows: ["NdKvcTyQWnM", "-hH8qWBogZY"], title: "Why nozzles widen after the throat",
    s: [["Squeeze a gas through a narrowing pipe and it speeds up, until it reaches the speed of sound at the throat. Then something strange happens.", T("The de Laval nozzle", "Rocket physics")],
        ["Past Mach 1, the gas speeds up as the nozzle widens, because its density drops faster than its velocity rises.", K.bullets({ head: "Two regimes", items: [["Subsonic", "narrower → faster"], ["Throat", "flow chokes at Mach 1"], ["Supersonic", "wider → faster"]] })],
        ["Expand too much or too little for the outside pressure and you get those shock diamonds in the exhaust.", K.end({ text: "Narrow to Mach 1, widen past it" })]],
    note: { more: "Mass flow is density × velocity × area. Below Mach 1, density barely changes, so smaller area means higher velocity. Above Mach 1, density falls faster than velocity rises, so area must grow to keep accelerating the flow.", related: ["rocket-equation", "cx-regen-cooling"] } });

  CX({ id: "cx-regen-cooling", topic: "space", follows: ["-_tsuln0cYk"], title: "How fuel keeps an engine from melting",
    s: [["Integza's engine burns near 2700 degrees Celsius, in an aluminum chamber that melts below 600. The fuel is the coolant.", T("Regenerative cooling", "Rocket engines")],
        ["Fuel flows through channels in the chamber wall before it's injected, soaking up heat. The wall stays cool, and the warm fuel burns better.", K.timeline({ head: "Fuel's path", items: [["Tank", "cold fuel"], ["Wall channels", "absorbs heat"], ["Injector", "pre-warmed fuel"], ["Chamber", "burns"]] })],
        ["Aluminum works because it conducts heat so well, pulling heat through the thin wall into the fuel fast enough.", K.end({ text: "The fuel is the coolant" })]],
    note: { more: "Regenerative cooling routes propellant through channels in the chamber and nozzle walls. High thermal conductivity, thin walls and fast coolant flow keep the wall temperature far below the gas temperature.", related: ["thermal-resistance", "cx-nozzle"] } });

  CX({ id: "cx-jwst-hexapod", topic: "mechanisms", follows: ["7GfyVqJF4ao"], title: "JWST's mirrors sit on your ball balancer",
    s: [["Each JWST mirror segment rides on six actuators arranged as a hexapod. That's a Stewart platform, the same family as your ball balancing robot.", T("A precision Stewart platform", "Mechanisms")],
        ["Each actuator has a coarse stage for big moves and a fine stage for nanometer adjustments.", K.compare({ head: "Your platform vs JWST", left: { h: "Ball balancer", items: ["3 servos", "Millimeters", "Fast"] }, right: { h: "JWST segment", items: ["6 actuators + curvature", "Nanometers", "Very slow, very precise"] } })],
        ["Same inverse kinematics idea: choose the tilt you want, then compute each leg independently.", K.end({ text: "Same math, nanometer scale" })]],
    note: { more: "A hexapod controls six degrees of freedom: three translations and three rotations. JWST adds a radius-of-curvature adjustment per segment. Coarse and fine stages combine long range with fine resolution.", related: ["stewart-ik", "cx-maglev-stage"] } });

  CX({ id: "cx-threadless", topic: "mechanisms", follows: ["O6T0xFj_LAk"], title: "Lead from a tilted bearing",
    s: [["Tilt a bearing slightly against a smooth shaft, and as the shaft spins, the bearing walks along it, like a screw thread made of rolling contact.", T("A screw with no threads")],
        ["The tilt angle sets the lead: how far it moves per revolution.", K.formula({ head: "Lead per rev", parts: [["lead"], ["="], ["π·D", "#4FD1FF", "shaft circumference"], ["·"], ["tan θ", "#FF8A3D", "tilt"]], note: "D = 8 mm, θ = 2° → ≈ 0.88 mm per rev" })],
        ["Because it only grips by friction, it slips if something jams. That's a built in safety clutch.", K.end({ text: "Friction screw, free clutch" })]],
    note: { more: "Rolling-ring or threadless drives use tilted bearings pressed against a smooth shaft. Lead depends on tilt angle. Load capacity is limited by friction and preload, which also makes them slip safely under overload.", math: "lead = π D tan θ", related: ["belt-math", "backlash"] } });

  CX({ id: "cx-one-way", topic: "mechanisms", follows: ["JFWMrC0TZSw", "V0H6ChgRe44"], title: "One-way clutches and ratchets",
    s: [["A one way bearing spins freely one way and locks the other. Inside, little sprags wedge between the races when you reverse.", T("Motion that only goes one way", "Mechanisms")],
        ["Pair two one way elements with bevel gears, and you can turn back and forth motion into one direction of rotation.", K.bullets({ head: "Where they show up", items: [["Bike freehubs", "coast without pedaling"], ["FRC climbers", "hold the robot up when power cuts"], ["Starters + winches", "drive one way, release the other"]] })],
        ["For climbers, a ratchet means the robot stays hanging after the buzzer, with no power at all.", K.end({ text: "Hold without power" })]],
    note: { more: "Sprag clutches use tilted wedges that jam between races in one direction. Ratchets use a pawl on teeth. Both transmit torque one way only, which makes them ideal for holding loads.", related: ["planetary", "gear-stages"] } });

  CX({ id: "cx-exact-constraint", topic: "mechanisms", follows: ["ks-YMKs5T-E"], title: "Pin and slot, not two pins",
    s: [["Wintergatan's viewers said the same thing: use a slot instead of a second pin. That's exact constraint.", T("Exact constraint")],
        ["Two tight pins try to fix the same direction twice. Any tiny position error, and the parts bind. One pin plus one slot locates the part with no fight.", K.compare({ head: "Locating a part", left: { h: "Two pins", items: ["Over-constrained", "Binds with tiny errors"] }, right: { h: "Pin + slot", items: ["Exactly constrained", "Assembles every time"] } })],
        ["Same idea for elevator bearing blocks: let one side float, or the rails fight each other.", K.end({ text: "Constrain each motion once" })]],
    note: { more: "A rigid body has six degrees of freedom. Exact constraint uses one constraint per degree of freedom. Extra constraints force parts to deform to fit, causing binding and wear.", related: ["cascade-rig", "tapered-rollers"] } });

  CX({ id: "cx-decoupling", topic: "electronics", follows: ["Tyx6Hwu-OU0"], title: "Why decoupling caps can backfire",
    s: [["Decoupling capacitors are local energy reservoirs next to each chip. But real capacitors have a little inductance, and that's where things go wrong.", T("Decoupling caps", "Electronics")],
        ["Capacitance plus inductance makes a resonant circuit. At its resonant frequency, it can ring instead of smoothing the supply.", K.formula({ head: "Resonance", parts: [["f"], ["="], ["1 / (2π√(LC))", "#34D3B4", "LC circuit"]], note: "Short leads and close placement keep L small." })],
        ["Rule: put small caps right at the power pins with short traces, and add a bigger bulk cap nearby.", K.end({ text: "Close, short and layered" })]],
    note: { more: "Every capacitor has parasitic inductance from its leads and traces. Combined with capacitance, it forms an LC circuit that can resonate. Good layout minimizes loop area and inductance.", related: ["resonance-chatter", "pcb-made"] } });

  CX({ id: "cx-interferometry", topic: "electronics", follows: ["k4AEZ35VklM"], title: "Measuring nanometers with a laser",
    s: [["Breaking Taps' encoder uses self mixing interferometry: laser light bounces off a target and back into the laser diode itself.", T("Laser interferometry")],
        ["As the target moves, the returning light shifts in and out of phase, so the signal ripples. One ripple per half wavelength of motion.", K.formula({ head: "Resolution", parts: [["Δx"], ["="], ["λ", "#FF6A6A", "650 nm"], ["/ 2"], ["="], ["325 nm", "#34D3B4", "per fringe"]], note: "Interpolating between fringes goes far finer." })],
        ["Count fringes, and you measure displacement smaller than a wavelength of light.", K.end({ text: "Count light waves to measure motion" })]],
    note: { more: "Interferometers measure displacement by counting interference fringes. Each fringe corresponds to λ/2 of motion. Laser diodes with multiple modes complicate the signal, which is part of what the video explores.", related: ["encoders", "cx-maglev-stage"] } });

  CX({ id: "cx-balloon", topic: "physics", follows: ["J5xUnREwFhw"], title: "Why weather balloons pop",
    s: [["As a weather balloon rises, outside pressure drops, so the gas inside expands. At around 30 kilometers, air pressure is only about one percent of sea level.", T("Rising balloons grow", "Atmosphere")],
        ["Pressure times volume stays about constant at fixed temperature, so a big pressure drop means a big volume increase, until the rubber bursts.", K.formula({ head: "Boyle's law", parts: [["P₁V₁"], ["="], ["P₂V₂", "#4FD1FF"]], note: "100× less pressure → roughly 100× the volume (cold air reduces it some)" })],
        ["Balloons measure wind by drifting with it and tracking their position. Your drone measured wind by fighting it.", K.end({ text: "Drift with it, or fight it" })]],
    note: { more: "Atmospheric pressure falls roughly exponentially with altitude. Latex balloons expand until the material fails. Wind is measured from GPS track as the balloon drifts.", related: ["drone-wind", "drag-fusion"] } });

  CX({ id: "cx-voltage-current", topic: "motors", follows: ["SrcK8Urw7FE"], title: "Why higher voltage runs cooler",
    s: [["rctestflight noticed the battery wires ran no hotter at higher voltage. That's the key reason EVs keep raising pack voltage.", T("Volts vs amps", "Power")],
        ["Same power, higher voltage means less current. Wire heating goes with current squared.", K.formula({ head: "Wire losses", parts: [["P_loss"], ["="], ["I²", "#FF6A6A", "current²"], ["·"], ["R", "#4FD1FF", "wire"]], note: "Double the voltage → half the current → one quarter the heat" })],
        ["That's why your dune buggy uses four separate packs, and why FRC robots at 12 volts need such thick wire.", K.end({ text: "Higher voltage, less heat" })]],
    note: { more: "For a given power, current scales as 1/V. Resistive losses scale with I², so higher-voltage systems lose less to wiring and connectors. The trade-off is insulation and safety at higher voltages.", math: "P = V I, P_loss = I² R", related: ["battery-sag", "pack-layout", "breakers-wire"] } });

  CX({ id: "cx-absorption-fridge", topic: "making", follows: ["doZ5e4YVdEs"], title: "A fridge with no compressor",
    s: [["Applied Science built an Einstein Szilard absorption refrigerator. It cools using heat, with no moving parts.", T("Cooling with heat", "Thermodynamics")],
        ["A refrigerant boils at low partial pressure, absorbing heat. Instead of a compressor, a heat source drives it back out of solution so the cycle repeats.", K.compare({ head: "Two fridges", left: { h: "Compressor", items: ["Electric motor", "Moving parts", "Efficient"] }, right: { h: "Absorption", items: ["Heat source", "No moving parts", "Silent"] } })],
        ["That's why campers and RVs use absorption fridges: they can run on a gas flame.", K.end({ text: "Heat in, cold out" })]],
    note: { more: "Absorption refrigerators replace the compressor with an absorber and generator. A heat source drives the refrigerant out of the absorbing liquid. The video's design operates at roughly 15 bar to keep ammonia liquid near room temperature.", related: ["thermal-resistance"] } });

  CX({ id: "cx-gasket-foam", topic: "keyboards", follows: ["LhMDKg53_os"], title: "Why gasket mounts feel softer",
    s: [["Glarses points out the gasket mount and foam layers in these boards. That's where most of the typing feel comes from.", T("Gasket mount", "Keyboards")],
        ["In a gasket mount, the plate floats on rubber strips instead of being bolted to the case. Keys flex a little and noise doesn't travel into the case.", K.bullets({ head: "What each layer does", items: [["Gaskets", "soft mounting, less harshness"], ["Plate foam", "fills the cavity, less ping"], ["Case foam", "deadens hollow sound"]] })],
        ["Your Alice used stacked acrylic plates bolted together. A gasket version would feel softer and sound deeper.", K.end({ text: "Float the plate" })]],
    note: { more: "Mounting style changes how vibration travels from switches into the case. Gaskets add damping and compliance; foam reduces cavity resonance.", related: ["switch-curves", "cnc-keyboard-case"] } });

  CX({ id: "cx-smps", topic: "electronics", follows: ["9ae7Q87jPgU", "VzZQz0cOMsc"], title: "How switching power supplies work",
    s: [["PC power supplies and phone chargers both turn wall AC into low voltage DC. The trick is switching fast.", T("Switch-mode power", "Electronics")],
        ["Rectify the AC to high voltage DC, chop it at very high frequency with transistors, then use a small transformer to step it down.", K.timeline({ head: "Inside", items: [["Rectify", "AC → high-voltage DC"], ["Switch", "transistors chop it fast"], ["Transform", "small high-frequency transformer"], ["Regulate", "feedback across isolation"]] })],
        ["Higher switching frequency means a smaller transformer. That's why gallium nitride chargers are so compact.", K.end({ text: "Switch faster, shrink the magnetics" })]],
    note: { more: "Switch-mode supplies use high-frequency switching to shrink transformers and inductors. Feedback crosses the isolation barrier with optocouplers. Quality differences show in filtering, protection and efficiency.", related: ["usb-pd", "cx-decoupling"] } });

  CX({ id: "cx-spot-welding", topic: "making", follows: ["7N6G35yZd_k", "HpTq9XRGzh8"], title: "How 3,500 welds hold a car",
    s: [["A car body gets thousands of spot welds, mostly by robots. Each one takes a fraction of a second.", T("Resistance spot welding", "Manufacturing")],
        ["Copper electrodes squeeze two sheets together and pass a huge current through them. Resistance at the joint heats it until a small nugget melts and fuses.", K.formula({ head: "Heat", parts: [["Q"], ["="], ["I²", "#FF6B4A", "current²"], ["·"], ["R", "#4FD1FF", "contact"], ["·"], ["t", "#FFC24D", "time"]] })],
        ["Same principle as building battery packs with a spot welder, just at car scale.", K.end({ text: "Squeeze, zap, fuse" })]],
    note: { more: "Resistance spot welding uses electrode force plus high current for a short time. Heat concentrates at the sheet interface due to contact resistance. Robots place welds precisely and repeatably.", related: ["pack-layout", "A7vkrnLDdfo"] } });

  CX({ id: "cx-afm", topic: "physics", follows: ["xKlqsv4nCao"], title: "Seeing atoms by touch",
    s: [["An atomic force microscope doesn't use light. It taps the surface with a tip only 20 to 30 nanometers wide.", T("Imaging by touch", "Microscopes")],
        ["The cantilever vibrates near its resonant frequency. Touching the surface changes the vibration, and a laser bouncing off the cantilever measures it.", K.bullets({ head: "How it builds an image", items: [["Resonating cantilever", "sensitive to tiny forces"], ["Laser readout", "measures deflection"], ["Scan + record", "height at every point"]] })],
        ["It's the same trick as a guitar string changing pitch when you touch it, turned into a 3D map.", K.end({ text: "Feel the surface, map the heights" })]],
    note: { more: "In tapping mode, the cantilever oscillates and its amplitude changes when the tip interacts with the surface. Feedback keeps amplitude constant, and the control signal maps height.", related: ["cx-interferometry", "resonance-chatter"] } });

  CX({ id: "cx-downwind", topic: "physics", follows: ["0_VdGzEk5-M", "2GUah9xHVto"], title: "Going faster than what pushes you",
    s: [["How can a cart or a boat go faster than the wind pushing it? The key is being in contact with two things moving relative to each other.", T("Faster than the wind", "Physics")],
        ["Veritasium's cart touches the board and the floor. Gearing between them, like a lever, lets it exceed their relative speed.", K.compare({ head: "Two media", left: { h: "Cart", items: ["Board + floor", "Gear ratio does it"] }, right: { h: "Sailboat", items: ["Air + water", "Keel resists sideways slip"] } })],
        ["No laws broken. Energy comes from the relative motion between the two media.", K.end({ text: "Two media, one lever" })]],
    note: { more: "A vehicle in contact with two media moving relative to each other can use the relative motion like a lever. Sailboats sailing across the wind use the keel to resist sideways motion and can exceed wind speed.", related: ["prop-momentum", "gear-stages"] } });

  CX({ id: "cx-prng", topic: "software", follows: ["uXuQF_PPg5U"], title: "Random numbers from a formula",
    s: [["Veritasium walks through von Neumann's middle square method: square a number, keep the middle digits, repeat. It looks random, but it's completely predictable.", T("Pseudo-random numbers", "Software")],
        ["Same seed, same sequence, every time. Weak generators also fall into short repeating loops.", K.code({ head: "Middle-square", lines: ["x = 5667", "x*x = 32114889", "next = middle digits", "repeat → looks random"] })],
        ["Robot code uses predictable randomness on purpose: a fixed seed makes simulations repeatable, which makes bugs reproducible.", K.end({ text: "Same seed, same results" })]],
    note: { more: "Pseudo-random number generators produce deterministic sequences from a seed. Good generators have long periods and pass statistical tests. Cryptographic applications need different, unpredictable generators.", related: ["git-robot", "log-replay"] } });

  CX({ id: "cx-bayes", topic: "math", follows: ["2QSkkhbl3v4"], title: "Why the 99% test misleads",
    s: [["One in a thousand people have the disease. The test catches 99 percent and has a 1 percent false positive rate. A positive result still means only about a 9 percent chance.", T("Base rates matter", "Math")],
        ["Picture a thousand people. One is sick and tests positive. Of the 999 healthy people, about 10 test positive by mistake.", K.stat({ kicker: "Chance you're sick", value: 9, unit: "%", dp: 0, label: "≈ 1 true positive out of ≈ 11 positives" })],
        ["Same trap in robots: a jam detector that's rarely wrong can still be wrong most of the time it fires, if real jams are rare.", K.end({ text: "Check the base rate" })]],
    note: { more: "Bayes' theorem combines the base rate with test accuracy. When a condition is rare, false positives can outnumber true positives even for accurate tests.", math: "P(sick | +) = P(+ | sick) P(sick) / P(+)\n≈ 0.99×0.001 / (0.99×0.001 + 0.01×0.999) ≈ 0.09", related: ["state-machine", "kalman-45"] } });

  CX({ id: "cx-standard-cells", topic: "chips", follows: ["Bez-2cvYja0"], title: "From transistors to a processor",
    s: [["Zoom into a chip and transistors are grouped into small logic gates called standard cells: NAND, NOR, NOT and friends.", T("Standard cells", "Chips")],
        ["Software places millions of cells in rows, then routes wires across many metal layers stacked above, connected by vertical vias.", K.bullets({ head: "The stack", items: [["Transistors", "bottom layer"], ["Standard cells", "gates built from transistors"], ["Metal layers", "a dozen or more levels of wiring"]] })],
        ["Your keyboard matrix is a tiny version of the same idea: a grid of rows and columns with switches where they cross.", K.end({ text: "Gates, then wiring, many layers up" })]],
    note: { more: "Standard-cell design uses a library of pre-designed gates. Automated place-and-route tools arrange them and connect them through metal interconnect layers.", related: ["euv", "cx-wafer-math"] } });

  CX({ id: "cx-hbm-server", topic: "ai", follows: ["3aGjOJBppbE"], title: "15,000 watts of air-cooled AI",
    s: [["That server has eight GPUs, each with 288 gigabytes of memory, about 2.3 terabytes total, and pulls around 15 kilowatts.", T("An AI server's power budget", "AI hardware")],
        ["Large language models need that memory to hold their weights close to the compute. Memory capacity often decides which models fit at all.", K.stat({ kicker: "Total GPU memory", value: 2.3, unit: " TB", dp: 1, label: "8 GPUs × 288 GB" })],
        ["And every watt becomes heat. Cooling 15 kilowatts with air takes huge fans and heat sinks, the thermal resistance reel at data center scale.", K.end({ text: "Memory decides, cooling limits" })]],
    note: { more: "AI servers pack high-bandwidth memory next to each GPU. Power density is so high that cooling is a primary design constraint.", related: ["gpu-vs-cpu", "thermal-resistance", "dram-cell"] } });

  // existing reels that make good follow-ups
  const pair = {
    hy8WZoA7MqQ: "brakes-grip", KfjIqPHkA_4: "motor-curve", FnsCPFEBqek: "scooter-trail", "Z-2pTzSZtLU": "brazil-nut", ZZTC_dXcC2o: "hdd-flying-head",
    "x-VfmexNHpE": "thermal-resistance", UIe8e_LCN64: "rocket-equation", egqmVONb5EQ: "heat-shield", m2oGDCvDmdE: "n-starship-catch", "v8yRgjUn-BQ": "n-starship-catch",
    "9yii_nvXaPM": "rocket-equation", Tu8ajyDQeFk: "swerve-kin", KBkqJZ9JPc8: "pa6cf-print", tGaAeZEUFbc: "magnus", NL65Awuv8gU: "n-atlas-rl",
    "94AMYAVnpsk": "rl-sim2real", "2tUC0DuPjaM": "ai-firmware", BEKRoZj6otc: "ai-firmware", V3X8Xe5W04g: "n-toolchangers", _JglpJQn95Q: "n-toolchangers",
    VNjxXm2dC2A: "injection-molding", hTo2xCdgCw0: "alice-ergo", "wa6i-k0qRuI": "pcb-made", x8jBEWj4KuU: "thread-mill", agXk1WoUlT0: "thread-mill",
    B8ohDNBsR_o: "feeds-speeds", UlBFeDhGzx0: "vla", Jatwf_XOncE: "n-ai-physics", nIzRMNjTm50: "dram-cell", qbsb9DpdZ6s: "llm-next-token",
    "-fcfBUX_8f8": "prop-momentum", "1ZCKszfKBOE": "rocket-equation", Jl2c7DTncZU: "polycarb-loctite", AQFrpZaOpcQ: "n-starship-catch", "1ivM6ftRk1A": "wire-edm",
    jYNgeb0Mn48: "five-axis", SOJPPrXQ_F8: "n-starship-catch", zRYDe4JAmeA: "ring-vs-disc", S_PmvmiMGLg: "lqr-pendulum", BUZjVdzA4Jg: "mems-gyro",
    "2ZKOv0lt9vg": "keyboard-ghosting", Bd3ToFjd5KY: "switch-curves", HBuAaJVx9ns: "hall-effect", "0P9YdPQozrU": "feeds-speeds", qntAdstLGPA: "feeds-speeds",
    "4QaANF4JWQs": "hub-motor", "eKug8Xz-oIs": "hub-motor", "A7vkrnLDdfo": "pack-layout", "j9-aJrMwyrY": "pack-layout", "6TdOrsv4iWo": "cascade-pid-drone",
    "3K8Or2XZWCw": "n-hera", "gzYBSy_2bxU": "n-voyager-lightday", "6CCBl4ZGF3g": "n-vulcan-fail", ESABTN4VtrA: "fold-hinge", "2reQut8WNGc": "oled-burnin",
    sFfPkUJd_Jk: "n-genie4", J0OgzyKM7bE: "n-ventuno-q", "9fK8VFkE3Ao": "n-ventuno-q", rBmcemHrqB4: "usb-pd", PGd7VKud2h0: "x3d-cache",
    GBxwJxQbYl4: "frame-gen", mr8bMFCGzrQ: "frame-budget", "0VhEYE40AMY": "frame-budget", Q2oRXBBlnwM: "quad-yaw", INq7pAmaUuk: "magnus",
  };
  Object.entries(pair).forEach(([v, rid]) => { const k = "yt-" + v; (TF.follows[k] = TF.follows[k] || []).push(rid); });
})();
