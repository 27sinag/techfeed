/* Extra info for packs 4–6 */
(function () {
  const N = TF.note;

  N("bldc-commutation", {
    more: "Six-step (trapezoidal) commutation energizes two of three phases at a time based on six rotor positions, which causes torque ripple. Field-oriented control measures phase currents, transforms them into a rotating frame (d and q axes), and controls the torque-producing q current directly.\n\nFOC needs accurate rotor angle, from an encoder or an observer, but gives smoother torque, quieter motors and more torque per amp.",
    terms: [["Commutation", "switching which coils get current as the rotor turns"], ["d / q axes", "flux-producing vs torque-producing current components"], ["Back-EMF", "voltage the spinning motor generates"]],
    math: "τ = (3/2) · p · λ · I_q (surface-magnet motor)\np = pole pairs, λ = magnet flux linkage",
    try: "Watch a motor controller's phase currents on an oscilloscope (or a log) in six-step vs FOC mode.",
    related: ["hub-motor", "brushless-era", "gimbal-foc", "CFZuXUEn2UA"],
  });
  N("hub-motor", {
    more: "Hub motors trade gearing for simplicity. Without reduction, they need lots of copper and magnets to make low-speed torque, so they're heavy for their power. Geared hub motors add a small planetary inside the hub to fix that.\n\nUnsprung mass (wheel, tire, motor) hurts ride and grip because the suspension has to accelerate it over every bump.",
    terms: [["Outrunner", "rotor (magnets) outside the stator"], ["Unsprung mass", "mass not supported by the suspension"], ["Geared hub", "hub motor with an internal planetary reduction"]],
    math: "Current at power: I = P / V = 350 W / 36 V ≈ 9.7 A\nWheel torque ≈ P / ω; at 25 km/h on a 10 in wheel, ω ≈ 54 rad/s → ≈ 6.4 N·m",
    try: "Measure your scooter's no-load top speed and wheel diameter to back out the motor's Kv.",
    related: ["pack-layout", "battery-c-rate", "torque-vectoring", "eKug8Xz-oIs"],
  });
  N("stepper-vs-servo", {
    more: "Steppers move in fixed steps open loop; if load torque exceeds available torque, they skip steps silently. Their torque falls with speed because coil inductance limits how fast current rises each step. Higher supply voltage helps.\n\nBalancing needs fast torque control, which is why most balancing robots use DC or brushless motors with current control, or closed-loop steppers driven hard.",
    terms: [["Pull-out torque", "max torque a stepper holds at a given speed"], ["Microstepping", "smaller steps by shaping coil currents"], ["Closed-loop stepper", "stepper with an encoder that corrects missed steps"]],
    math: "Time constant τ = √(L_eff / g)\nL_eff = 0.3 m → τ ≈ 0.175 s; L_eff = 1.0 m → τ ≈ 0.32 s",
    try: "Play the pendulum game with lag set to 50 ms, then 100 ms, and notice when it becomes impossible.",
    related: ["sim-pendulum-game", "lqr-pendulum", "gimbal-foc", "S_PmvmiMGLg"],
  });
  N("encoders", {
    more: "Incremental quadrature encoders output two square waves 90° apart; the order of edges gives direction, and counting edges gives position. Absolute encoders output a unique code per angle, using magnets, optical patterns or capacitive sensing.\n\nMultiturn absolute encoders also track how many revolutions have passed, which matters on mechanisms that rotate more than once.",
    terms: [["Quadrature", "two signals 90° apart that encode direction"], ["CPR / PPR", "counts per revolution / pulses per revolution"], ["Through-bore", "encoder the shaft passes through"]],
    try: "Read your pendulum's encoder at its zero position after several power cycles to confirm it truly is absolute.",
    related: ["swerve-kin", "k4AEZ35VklM", "stepper-vs-servo"],
  });
  N("esc-emi", {
    more: "Magnetometers are the most sensitive sensors on a drone because Earth's field is only about 25–65 µT. Current through power wires creates fields of similar size a few centimeters away. ArduPilot can compensate with 'compassmot', which learns field vs throttle current.\n\nTwisting the positive and negative leads makes their fields cancel, and keeping high-current wires away from the flight controller helps the gyro and accelerometer too.",
    terms: [["EMI", "electromagnetic interference"], ["Compassmot", "ArduPilot's compass-motor interference calibration"], ["Twisted pair", "wires twisted so their fields cancel"]],
    math: "B = μ₀ I / (2π r)\n30 A at 3 cm → ≈ 200 µT",
    try: "Run compassmot in Mission Planner and see how much your compass deflects at full throttle.",
    related: ["fft-notch", "dshot", "cascade-pid-drone"],
  });
  N("prop-spacing", {
    more: "Propeller interference is strongest when tips overlap or nearly touch. Tests show small thrust losses for close spacing and more vibration. Larger gaps mean longer arms, which add weight and flex, so the design is a trade between aerodynamics and structure.",
    terms: [["Tip clearance", "gap between neighboring prop tips"], ["Inflow", "air drawn into the prop from above"], ["Disk loading", "thrust divided by rotor area"]],
    try: "Compare hover throttle on two frame sizes with the same props and weight in a log.",
    related: ["prop-momentum", "truss-arms", "-fcfBUX_8f8"],
  });
  N("scooter-trail", {
    more: "Trail creates a self-aligning moment: the tire's contact patch drags behind the steering axis, pulling the wheel straight. Bicycles typically run around 50–60 mm of trail. More rake or smaller wheels change trail, and suspension compression changes geometry.\n\nZero trail makes steering effort low but removes self-centering, which can feel twitchy at speed.",
    terms: [["Rake", "angle of the steering axis from vertical"], ["Trail", "distance from steering-axis ground point to contact patch"], ["Self-aligning torque", "the tire's tendency to straighten itself"]],
    math: "Trail ≈ (R·sin(rake) − offset) / cos(rake)\nR = wheel radius, offset = fork offset",
    try: "Measure your scooter's rake and fork offset and compute its trail with this formula.",
    related: ["ackermann", "brakes-grip", "FnsCPFEBqek"],
  });
  N("brakes-grip", {
    more: "Under braking, weight transfers to the front, so front tires can deliver more braking force. That's why front brakes are usually larger. ABS keeps tires near peak slip, which gives more grip than locked, sliding tires.\n\nBigger brakes mainly add heat capacity, so performance stays consistent stop after stop.",
    terms: [["Weight transfer", "load shifting forward under braking"], ["Fade", "loss of braking as brakes overheat"], ["Peak slip", "small slip where tire grip is highest"]],
    math: "d = v² / (2·μ·g)\n50 km/h = 13.9 m/s → d ≈ 9.9 m at μ = 1",
    try: "Measure your kart's stopping distance from a known speed and back out the effective μ.",
    related: ["pushing-traction", "tipping-cg", "hy8WZoA7MqQ", "GS7HFhu_vkA"],
  });
  N("ionic-wind", {
    more: "Electrohydrodynamic (EHD) thrust comes from ions transferring momentum to neutral air molecules through collisions. The thrust-to-power ratio rises at lower voltages and longer gaps, but thrust density falls. MIT's 2018 aircraft showed it can fly, though efficiency is still low.\n\nOzone is a byproduct of corona discharge, so run experiments ventilated.",
    terms: [["Corona discharge", "ionization near a sharp, high-voltage electrode"], ["Ion mobility (μ)", "how fast ions drift per unit field"], ["EHD", "electrohydrodynamics: fluid motion driven by electric fields"]],
    math: "T = I·d / μ\nI = 0.5 mA, d = 0.05 m, μ = 2×10⁻⁴ m²/V·s → T ≈ 0.125 N\nT / P = d / (μ·V)",
    try: "Measure thrust on a kitchen scale at two gap distances to see the d dependence.",
    related: ["n-hall-thruster", "Z_ubhyYgu5Y", "WAeTROAfSTs"],
  });
  N("battery-c-rate", {
    more: "Wh per km depends heavily on speed, rider weight, tire pressure and hills. Aerodynamic drag grows with speed squared, so energy per km rises fast above about 25 km/h. Cold cells deliver less capacity and more voltage sag.",
    terms: [["Wh", "watt-hours: energy"], ["Ah", "amp-hours: charge"], ["C-rate", "current relative to capacity"]],
    math: "Energy = V × Ah = 36 × 20 = 720 Wh\nRange ≈ 720 / 14 ≈ 51 km",
    try: "Log Wh used per ride with a cheap watt meter to find your real Wh/km.",
    related: ["pack-layout", "hub-motor", "n-ebike-law"],
  });
  N("can-bus", {
    more: "CAN uses differential signaling on CAN-H and CAN-L. A dominant bit (0) overrides a recessive bit (1), which is how arbitration works: lower IDs win without corrupting messages. FRC's CAN bus runs at 1 Mbps; CAN FD speeds up the data phase.\n\nTermination resistors (120 Ω at each end) prevent reflections. Bus utilization above roughly 70–80% risks delays.",
    terms: [["Arbitration", "deciding who talks when two start at once"], ["Termination", "120 Ω resistors at each end of the bus"], ["CAN FD", "flexible data rate: faster payloads"]],
    try: "Check bus utilization in Phoenix Tuner or REV Hardware Client with the robot enabled.",
    related: ["breakers-wire", "battery-sag", "NB1Upw7IKPk", "n-ventuno-q"],
  });

  N("hall-effect", {
    more: "Hall sensors measure magnetic field strength, which falls off quickly with distance, so the firmware maps sensor readings to key travel using calibration. Temperature and stray magnets can shift readings, which is why good boards recalibrate.\n\nTMR (tunnel magnetoresistance) sensors are a newer alternative with higher sensitivity.",
    terms: [["Actuation point", "travel where a press registers"], ["Rapid trigger", "reset as soon as the key starts rising"], ["Analog input", "continuous travel reading, not just on/off"]],
    try: "If you build a hall-effect board, log raw sensor values while pressing slowly to see the curve.",
    related: ["switch-curves", "input-latency", "HBuAaJVx9ns", "LhMDKg53_os"],
  });
  N("switch-curves", {
    more: "Force curves are measured with a force gauge as the switch is pressed. Key numbers: initial force, actuation force, tactile peak, and bottom-out force. Spring weight (like 45 g or 62 g) changes the whole curve.\n\nSound comes from the stem hitting the housing at bottom-out and top-out, plus how the plate, foam and case resonate.",
    terms: [["Actuation force", "force needed to trigger the switch"], ["Bottom-out", "stem hitting the end of travel"], ["Pre-travel", "distance before actuation"]],
    try: "Compare a linear and a tactile switch by pressing slowly and noting where the bump falls relative to actuation.",
    related: ["hall-effect", "keycaps", "YdwvM1-iAoc", "uV-tnLRgjHg"],
  });
  N("alice-ergo", {
    more: "Ergonomic keyboards fight three postures: ulnar deviation (wrists bent outward), pronation (palms flat down) and extension (wrists bent up). Splitting and angling handles deviation, tenting (raising the middle) handles pronation, and a negative tilt or low profile handles extension.",
    terms: [["Ulnar deviation", "wrist bent toward the pinky side"], ["Tenting", "raising the inner edges of a split board"], ["Column stagger", "keys offset to match finger lengths"]],
    try: "Measure the angle of your forearms when typing relaxed; that's roughly the split angle you want.",
    related: ["kicad-keyboard", "hTo2xCdgCw0", "keyboard-ghosting"],
  });
  N("qmk-tap-hold", {
    more: "Mod-tap decides between tap and hold using timing and the order of key events. Options like PERMISSIVE_HOLD and HOLD_ON_OTHER_KEY_PRESS change the decision when you press another key while holding. Home-row mods often need tuning so fast typing doesn't trigger modifiers.",
    terms: [["Mod-tap (MT)", "tap for a key, hold for a modifier"], ["Layer-tap (LT)", "tap for a key, hold to switch layer"], ["Tapping term", "time cutoff between tap and hold"]],
    try: "Add LT(1, KC_SPC) to your Alice keymap with arrows on layer 1, then use it for a day.",
    related: ["input-latency", "keyboard-ghosting", "kicad-keyboard"],
  });
  N("input-latency", {
    more: "Eager debouncing reports a press on the first edge and ignores bounces for a few ms after, adding almost no delay. Deferred debouncing waits for the signal to settle before reporting, adding the full debounce time. For gaming, eager is usually preferred.",
    terms: [["Debounce", "filtering contact bounce"], ["Polling rate", "how often the host asks for input"], ["Scan rate", "how often firmware reads the matrix"]],
    math: "Average USB wait ≈ half the polling interval\n1 kHz → 0.5 ms; 8 kHz → 0.0625 ms",
    try: "Check your QMK config for DEBOUNCE and DEBOUNCE_TYPE, and try sym_eager_pk.",
    related: ["hall-effect", "frame-budget", "qmk-tap-hold"],
  });
  N("llm-next-token", {
    more: "The model outputs logits, one score per vocabulary token. Softmax turns them into probabilities. Temperature divides logits before softmax: low temperature sharpens the distribution, high temperature flattens it. Top-p sampling keeps only the most likely tokens summing to probability p.",
    terms: [["Token", "a chunk of text the model reads and writes"], ["Logits", "raw scores before softmax"], ["Context window", "how many tokens the model can see at once"]],
    math: "p_i = exp(z_i / T) / Σ exp(z_j / T)",
    try: "Ask Claude the same question twice and notice how wording varies but facts stay the same.",
    related: ["attention", "gpu-vs-cpu", "tops", "1xI_lsZ4sxI"],
  });
  N("attention", {
    more: "Each token is projected into a query, key and value. Attention weights come from the softmax of query–key dot products, scaled by √d to keep values reasonable. Multi-head attention runs several of these in parallel, each learning different relationships, like grammar or reference.\n\nCompute grows with the square of sequence length, which is why long contexts are expensive.",
    terms: [["Query / Key / Value", "what I want / what I offer / what I carry"], ["Softmax", "turns scores into weights that sum to 1"], ["Head", "one independent attention computation"]],
    math: "Attention(Q, K, V) = softmax(QKᵀ / √d) V",
    try: "Watch 3Blue1Brown's attention explanation after this reel; the visuals line up with these terms.",
    related: ["llm-next-token", "vla", "qbsb9DpdZ6s"],
  });
  N("gpu-vs-cpu", {
    more: "GPUs run thousands of threads in groups that execute the same instruction on different data. Tensor cores do small matrix multiply-accumulates in one step. Because AI is mostly matrix math, GPUs win, but feeding data from memory is now the bottleneck, so high-bandwidth memory (HBM) sits next to the chip.",
    terms: [["SIMT", "single instruction, multiple threads"], ["Tensor core", "unit for small matrix multiplies"], ["HBM", "stacked high-bandwidth memory"]],
    math: "Matrix multiply (n×n): ≈ 2n³ operations\nn = 4096 → ≈ 137 billion ops",
    try: "Compare a CPU and GPU benchmark for the same matrix size in Python if you have a GPU available.",
    related: ["tops", "dram-cell", "3aGjOJBppbE", "_gbDFq5h9KI"],
  });
  N("euv", {
    more: "EUV light at 13.5 nm is made by hitting tin droplets with a CO₂ laser: a prepulse flattens the droplet, the main pulse turns it into plasma. Multilayer molybdenum–silicon mirrors reflect about 70% each, and there are many mirrors, so most light is lost.\n\nHigh-NA EUV uses larger optics for finer resolution in next-generation chips.",
    terms: [["Lithography", "printing patterns with light onto photoresist"], ["NA", "numerical aperture: how much light the optics gather"], ["Photoresist", "light-sensitive coating on the wafer"]],
    math: "Resolution ≈ k₁ · λ / NA\nλ = 13.5 nm, NA = 0.33, k₁ ≈ 0.3 → ≈ 12 nm",
    try: "Watch Branch Education's EUV video in the feed, then rewatch this reel to connect the parts.",
    related: ["_gbDFq5h9KI", "bUt19gIN7jM", "V8m9UTl9aqw", "x3d-cache"],
  });
  N("x3d-cache", {
    more: "3D V-Cache uses hybrid bonding: copper pads on two dies are bonded directly, giving dense, fast connections. Early X3D chips put cache on top of the cores, which limited clocks due to heat; later designs moved cache under the cores to improve cooling.",
    terms: [["L3 cache", "large shared cache on the CPU"], ["Cache hit / miss", "data found / not found in cache"], ["Hybrid bonding", "direct copper-to-copper die stacking"]],
    try: "Compare 1% low FPS, not just average FPS, in X3D benchmarks; that's where cache helps most.",
    related: ["dram-cell", "gpu-vs-cpu", "PGd7VKud2h0"],
  });
  N("dram-cell", {
    more: "Each DRAM bit is one transistor and one capacitor. Reading drains the capacitor, so reads are followed by rewrites. Rows are refreshed every 64 ms. HBM stacks DRAM dies with through-silicon vias for very wide, fast connections next to GPUs.",
    terms: [["1T1C", "one transistor, one capacitor per bit"], ["Refresh", "periodically rewriting every row"], ["HBM", "stacked DRAM with a very wide bus"]],
    try: "Look at your laptop's memory spec: DDR5 speed, channels and capacity, and compute its bandwidth.",
    related: ["nand-ssd", "n-ram-crunch", "nIzRMNjTm50", "x3d-cache"],
  });
  N("opencv-ball", {
    more: "HSV thresholding is fast but sensitive to lighting and color temperature. Morphological opening (erode then dilate) removes speckles. minEnclosingCircle gives center and radius; the radius estimates distance if you know the ball size and camera focal length.\n\nFor robustness, combine color with shape checks (circularity) or a small neural detector.",
    terms: [["HSV", "hue, saturation, value color space"], ["Contour", "outline of a connected region"], ["Morphology", "shape-based image cleanup"]],
    math: "Distance ≈ f × D_real / D_pixels\nf = focal length in pixels",
    try: "Log the detected radius at known distances to calibrate your camera's focal length in pixels.",
    related: ["stewart-ik", "gimbal-foc", "n-edge-cam", "tops"],
  });
  N("nand-ssd", {
    more: "NAND stores charge in a charge-trap layer; more bits per cell means more voltage levels squeezed into the same window. SSD controllers use error correction, wear leveling and over-provisioning to manage this. Writes happen in pages, erases in larger blocks, which causes write amplification.",
    terms: [["SLC / TLC / QLC", "1 / 3 / 4 bits per cell"], ["Wear leveling", "spreading writes across all cells"], ["Write amplification", "extra internal writes per host write"]],
    math: "Levels = 2^bits: TLC = 8, QLC = 16",
    try: "Check your SSD's TBW (terabytes written) rating and how much you've used.",
    related: ["dram-cell", "hdd-flying-head", "ZZTC_dXcC2o"],
  });

  N("shooter-interp", {
    more: "Lookup tables work best when data is collected under match conditions: same game pieces, same battery level, same wheel wear. Teams also add shooting-on-the-move by adjusting the aim point for robot velocity and time of flight.",
    terms: [["Interpolation", "estimating between known data points"], ["Time of flight", "how long the ball takes to reach the goal"], ["Shoot on the move", "compensating aim for robot motion"]],
    math: "y = y₀ + (x − x₀)(y₁ − y₀)/(x₁ − x₀)",
    try: "Collect five distance points for your shooter, then test at the midpoints to check the interpolation.",
    related: ["turret-ratio", "cycle-time", "flywheel-energy", "INq7pAmaUuk"],
  });
  N("tipping-cg", {
    more: "The tip condition comes from balancing moments about the leading wheel contact. Teams lower the CG by mounting heavy parts low (battery, motors) and limit acceleration when mechanisms are raised. The same logic applies sideways for turning.",
    terms: [["CG", "center of gravity"], ["Moment", "force times distance"], ["Slew rate limit", "maximum rate a command can change"]],
    math: "a_max = g · d / h\nd = 0.3 m, h = 0.5 m → 5.9 m/s²",
    try: "Use the tipping sim to find the CG height where your normal braking becomes risky.",
    related: ["sim-tipping", "cascade-rig", "trapezoid-profile"],
  });
  N("belt-math", {
    more: "Belt calculators find center distance from belt length and pulley sizes. Small pulleys need enough teeth engaged (usually 6 or more) to avoid skipping under load. Wider belts carry more load.",
    terms: [["Pitch", "distance between belt teeth (e.g., 5 mm HTD)"], ["Center distance", "distance between pulley centers"], ["Tooth engagement", "teeth in contact on the small pulley"]],
    math: "Belt length ≈ 2C + π(D₁ + D₂)/2 + (D₁ − D₂)²/(4C)",
    try: "Pick a pivot ratio and use a belt calculator to find a standard belt length that fits your plates.",
    related: ["chain-vs-belt", "backlash", "gear-stages"],
  });
  N("compliant-wheels", {
    more: "Compliant wheels conform to game pieces, increasing contact area and grip. Too soft and they wear fast; too hard and they slip. Compression amount and roller spacing are tuned by prototyping.",
    terms: [["Durometer", "softness scale (e.g., 35A)"], ["Compression", "how much the piece is squeezed"], ["Surface speed", "speed of the roller surface"]],
    try: "Prototype an intake with two durometers and measure how often pieces are grabbed at an angle.",
    related: ["cycle-time", "NOm8ao1QTQY", "spindexer-jam"],
  });
  N("odometry-drift", {
    more: "Swerve odometry integrates each module's distance and angle with the gyro heading. Errors accumulate from wheel slip, tread wear and gyro drift. Vision updates correct it periodically.",
    terms: [["Odometry", "estimating position from wheel motion"], ["Drift", "slowly growing error"], ["Pose estimator", "fuses odometry and vision"]],
    math: "Distance error ≈ (Δr / r) × distance\n1% radius error over 50 m → 0.5 m",
    try: "Drive a measured 5 m and compare the odometry reading to reality to calibrate wheel radius.",
    related: ["apriltag-pose", "kalman-45", "path-following"],
  });
  N("path-following", {
    more: "Path planners output time-parameterized trajectories with velocity limits. The robot uses feedforward from the path and PID on position error to stay on track. Good tuning means small corrections.",
    terms: [["Trajectory", "path plus timing"], ["Holonomic", "can move in any direction (like swerve)"], ["Feedforward", "planned velocity"]],
    try: "Run a path in sim, then on carpet, and compare position error over time.",
    related: ["trapezoid-profile", "odometry-drift", "command-based"],
  });
  N("breakers-wire", {
    more: "Breakers protect wiring from overheating. Wire gauge must match the breaker rating. Shorter, thicker wire reduces voltage drop.",
    terms: [["AWG", "American Wire Gauge; lower number = thicker"], ["Voltage drop", "voltage lost along wire resistance"], ["Ferrule", "crimped sleeve for stranded wire"]],
    math: "V_drop = I × R_wire\n12 AWG ≈ 5.2 mΩ/m; 40 A over 2 m → ≈ 0.42 V",
    try: "Measure voltage at a motor controller under load vs at the battery.",
    related: ["battery-sag", "can-bus", "pack-layout"],
  });
  N("gear-stages", {
    more: "Each gear stage loses a few percent to friction. Multi-stage reductions multiply ratios. Planetary gearboxes pack high ratios compactly.",
    terms: [["Stage", "one gear reduction"], ["Pinion", "the smaller gear"], ["Efficiency", "output power / input power"]],
    math: "Total ratio = R₁ × R₂ × R₃\nEfficiency ≈ 0.97ⁿ for n spur stages",
    try: "Compute the efficiency of a 3-stage gearbox and compare to a single planetary stage.",
    related: ["planetary", "cycloidal", "motor-curve", "elevator-ratio"],
  });
  N("elevator-ratio", {
    more: "Elevator gearing balances speed and force. Size for roughly a third of stall torque at the required force to keep current and heat reasonable. Springs that cancel weight reduce required torque.",
    terms: [["Drum / sprocket radius", "converts torque to force"], ["Stall torque", "maximum motor torque"], ["Free speed", "speed with no load"]],
    math: "F = m(g + a), τ = F·r\n9 kg × 19.8 m/s² × 0.0254 m ≈ 4.5 N·m",
    try: "Use a motor calculator to compare two ratios for your next elevator.",
    related: ["feedforward", "cascade-rig", "motor-curve", "gear-stages"],
  });
  N("lqr-pendulum", {
    more: "LQR uses a linear state-space model (A, B matrices) and cost weights Q and R. Solving the Riccati equation gives optimal gains K. For swing-up, teams use energy-based control, then switch to LQR near upright.",
    terms: [["State-space", "model with states, inputs and matrices"], ["Q / R", "error cost / effort cost"], ["Riccati equation", "solved to find optimal gains"]],
    math: "u = −Kx\nK = R⁻¹ Bᵀ P (continuous)",
    try: "Model your pendulum in Python, compute K, and simulate a small push recovery.",
    related: ["sim-pendulum-game", "stepper-vs-servo", "eigenvectors", "S_PmvmiMGLg"],
  });
  N("stewart-ik", {
    more: "Parallel robots have closed kinematic chains; each leg connects base to platform. Inverse kinematics is solved per leg. Forward kinematics usually requires numerical solving.",
    terms: [["Parallel manipulator", "multiple legs supporting one platform"], ["Serial manipulator", "joints in a chain"], ["Workspace", "reachable positions"]],
    try: "Write IK for your 3-servo platform: compute each leg angle from desired tilt.",
    related: ["ik-two-link", "gimbal-foc", "opencv-ball"],
  });
})();
