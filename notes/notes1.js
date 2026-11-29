/* Extra info for packs 1–3 */
(function () {
  const N = TF.note;

  N("ackermann", {
    more: "Pure Ackermann only holds at low speed, where tires roll without slip angle. At speed, tires generate cornering force by slipping slightly, and many race cars run less Ackermann (or even reverse) because the loaded outer tire does most of the work.\n\nReal linkages also only approximate the ideal curve: the trapezoid gets it exactly right at one steering angle and close elsewhere. Designers plot the error across the steering range and pick arm length and angle to keep it small where the vehicle spends most of its time.",
    terms: [["Ackermann %", "how close a linkage gets to ideal inner/outer angles (100% = ideal)"], ["Tie rod", "the link joining the two steering arms"], ["Kingpin", "the axis each front wheel steers around"]],
    math: "cot δo − cot δi = w / L\nw = 0.6 m, L = 1.2 m → w/L = 0.5\nInner 35° → cot = 1.428 → cot δo = 1.928 → δo ≈ 27.4°",
    try: "In Onshape, sketch your buggy's wheelbase and track, aim the steering arms at the rear-axle center, then sweep the steering and measure the inner and outer angles at full lock.",
    related: ["torque-vectoring", "sim-ackermann", "skid-steer", "scooter-trail"],
  });
  N("spindexer-jam", {
    more: "Granular jamming has a rough rule from bulk-solids engineering: outlets narrower than about five to six particle diameters can form stable arches. A single-file indexer is far below that, so it depends on motion to keep arches from forming.\n\nThroughput is set by the slowest stage. A spindexer at 250 rpm with N pockets can deliver up to N × 250 / 60 balls per second if every pocket fills, so fill rate and the exit roller's speed matter as much as drum speed.",
    terms: [["Arching (bridging)", "particles locking into a stable arch over an opening"], ["Force chain", "a line of contacts carrying load through a granular pile"], ["Agitation", "motion that keeps contacts shifting so arches can't form"]],
    math: "Balls per second ≈ pockets × rpm / 60 × fill fraction\n6 pockets × 250 / 60 × 0.8 ≈ 20 balls/s capacity",
    try: "Put a phone camera above the drum and film a jam in slow motion. Count which balls form the arch and where they touch the walls.",
    related: ["brazil-nut", "Z-2pTzSZtLU", "state-machine", "cycle-time"],
  });
  N("flywheel-energy", {
    more: "Stored energy goes as speed squared, so a small rpm drop gives back a lot of energy. That's why heavy wheels hold consistency: each shot takes a small slice of the stored energy, and the motor refills it between shots.\n\nThe trade-off is spin-up time. Time to reach speed scales with inertia divided by available motor torque, so heavy wheels need more motor or more time. Teams often spin up while driving to the shooting spot.",
    terms: [["Moment of inertia (I)", "rotational mass; for a solid disc ½·m·r²"], ["Angular speed (ω)", "rad/s; rpm × 2π / 60"], ["Recovery time", "how long the motor takes to refill lost speed"]],
    math: "I (2 discs) = 2 × ½ × 0.907 kg × (0.0508 m)² ≈ 0.00234 kg·m²\nω = 6000 × 2π / 60 ≈ 628 rad/s\nE = ½ I ω² ≈ 461 J\nShot ≈ ½ × 0.227 × 12² ≈ 16 J → 3.5% of E → ≈ 1.8% rpm drop",
    try: "Log flywheel rpm at 50 Hz during a six-ball burst and compare the real drop per shot to this estimate.",
    related: ["ring-vs-disc", "flywheel-burst", "sim-flywheel", "INq7pAmaUuk"],
  });
  N("backlash", {
    more: "Backlash matters most when the load direction reverses, which is exactly what happens on a pivot that passes over vertical or gets bumped by defense. If gravity always pushes one way, the teeth stay loaded on one side and backlash hides.\n\nA useful trick is to put the encoder on the output, after the gears. Then the controller sees the real arm angle, and backlash shows up as something feedback can fight, instead of a hidden error.",
    terms: [["Backlash", "free play between meshing teeth when direction reverses"], ["Preload", "a constant force that keeps teeth in contact on one side"], ["Output-side encoder", "measures the final shaft, after all slop"]],
    math: "Tip error ≈ L × θ (radians)\n1.5 m × (1° × π/180) ≈ 26 mm ≈ 1 inch",
    try: "Lock the motor, wiggle the arm tip by hand, and measure the motion with calipers. Divide by arm length to get backlash in degrees.",
    related: ["belt-math", "chain-vs-belt", "gear-stages", "ks-YMKs5T-E"],
  });
  N("keyboard-ghosting", {
    more: "There are two related problems. Ghosting is a key that reads as pressed when it isn't. Masking (or blocking) is when the firmware ignores real presses because it can't tell them apart from ghosts. Diodes fix both, which gives full n-key rollover.\n\nDiode direction is a firmware setting because the scan has to drive the side the diodes allow current to flow from. QMK's DIODE_DIRECTION tells it whether to drive columns and read rows, or the opposite.",
    terms: [["Matrix", "keys wired at row/column crossings to save pins"], ["NKRO", "n-key rollover: any number of keys at once, all reported"], ["1N4148", "the tiny signal diode used on most keyboards"]],
    math: "Pins = rows + cols, keys ≤ rows × cols\n5 + 13 = 18 pins → 65 keys",
    try: "On your Alice, hold three corner keys of a rectangle without diodes in a test matrix and watch which fourth key the firmware reports.",
    related: ["sim-matrix", "kicad-keyboard", "2ZKOv0lt9vg", "qmk-tap-hold"],
  });
  N("drone-wind", {
    more: "The tilt method assumes the drone is holding position in steady wind, so all horizontal force is drag. Gusts, climbs and turns break that assumption, which is why logs are filtered to steady hover segments.\n\nThe drag coefficient times area isn't constant either: it changes with tilt angle and with the propellers' own momentum drag. ArduPilot's built-in wind estimator models both effects, which is a natural next step for your research.",
    terms: [["Cd·A", "drag coefficient times reference area, tuned from data"], ["ERA5", "a global weather reanalysis dataset used as a reference"], ["Log wind profile", "how wind speed grows with height above ground"]],
    math: "v = √( 2·m·g·tan θ / (ρ·Cd·A) )\nm = 1.5 kg, θ = 2.2°, ρ = 1.225, Cd·A = 0.03 m²\n→ v ≈ 5.5 m/s",
    try: "Plot your logged tilt against the anemometer's wind speed squared. A straight line through the origin means the drag model fits.",
    related: ["drag-fusion", "kalman-45", "J5xUnREwFhw", "prop-momentum"],
  });
  N("ik-two-link", {
    more: "Closed-form IK like this only exists for simple arms. Arms with offsets or redundant joints are solved numerically: guess angles, compute where the tool ends up, and nudge the angles to shrink the error, using the Jacobian.\n\nAlso watch reachability: if the target is farther than L1 + L2, cos θ2 goes past 1 and there's no solution. Clamp it, or your code returns NaN and the arm does something weird.",
    terms: [["Forward kinematics", "joint angles → tool position"], ["Inverse kinematics", "tool position → joint angles"], ["Jacobian", "how small joint changes move the tool"]],
    math: "cos θ2 = (x² + y² − L1² − L2²) / (2·L1·L2)\nθ1 = atan2(y, x) − atan2(L2·sin θ2, L1 + L2·cos θ2)",
    try: "Write the two-line solver in Python, then draw the arm with matplotlib for a grid of targets to see both elbow solutions and the unreachable zone.",
    related: ["rotation-matrix", "stewart-ik", "cycloidal", "tapered-rollers"],
  });
  N("pid-50", {
    more: "Derivative on a noisy sensor amplifies the noise, so real controllers filter D or compute it from measured velocity. Integral can also wind up: if the arm is blocked, I keeps growing and then overshoots hard when released. Clamping I or resetting it fixes that.\n\nOn FRC motor controllers, PID often runs inside the controller at 1 kHz, much faster than the 50 Hz robot loop, which makes tuning noticeably easier.",
    terms: [["Steady-state error", "the leftover error P alone can't remove"], ["Integral windup", "I growing huge while the output is saturated"], ["Overshoot", "passing the target before settling"]],
    math: "u = kP·e + kI·∫e dt + kD·de/dt (+ feedforward)",
    try: "Use the PID arm sim: start with P only, add I until the sag disappears, then add D until the overshoot stops.",
    related: ["sim-pid-arm", "feedforward", "trapezoid-profile", "lqr-pendulum"],
  });
  N("swerve-kin", {
    more: "Field-relative driving rotates the joystick command by the gyro angle before the kinematics, so pushing forward always means downfield no matter which way the robot faces.\n\nModules also take the shortest turn: if the new angle is more than 90° away, they flip the wheel direction instead of rotating 180°. And cosine compensation slows a wheel while its module is still turning toward the target, so it doesn't drive in the wrong direction.",
    terms: [["Module state", "a wheel's speed and steering angle"], ["Desaturate", "scale all wheel speeds so none exceeds the max"], ["Field-relative", "commands measured in field coordinates"]],
    math: "vᵢ = v + ω × rᵢ\nFor r = (x, y): ω × r = (−ω·y, ω·x)",
    try: "In the swerve sim, spin while translating and watch the front and back modules point different ways.",
    related: ["sim-swerve", "swerve-history", "odometry-drift", "pushing-traction"],
  });
  N("feedforward", {
    more: "kS covers static friction: the voltage needed to start moving at all. kV is the voltage per unit speed due to back-EMF. kA is the voltage per unit acceleration. kG holds against gravity. SysId fits these by running quasistatic ramps and dynamic steps.\n\nArms need kG·cos θ because gravity's torque changes with angle. With constant-force springs balancing the load, kG approaches zero and the elevator behaves the same going up and down.",
    terms: [["Back-EMF", "voltage a spinning motor generates, proportional to speed"], ["SysId", "WPILib's tool for measuring feedforward gains"], ["Quasistatic test", "a slow ramp so acceleration is near zero"]],
    math: "V = kS·sgn(v) + kV·v + kA·a + kG\nArm: V = kS·sgn(ω) + kV·ω + kA·α + kG·cos θ",
    try: "Run SysId on any mechanism, then compare tracking with only P versus feedforward plus P.",
    related: ["pid-50", "trapezoid-profile", "elevator-ratio", "cascade-rig"],
  });
  N("trapezoid-profile", {
    more: "If the move is too short to reach cruise speed, the trapezoid becomes a triangle: accelerate then immediately decelerate. Smoother S-curve profiles also limit jerk, the rate of change of acceleration, which reduces shaking.\n\nThe profile gives position, velocity and acceleration at every timestep, which is exactly what feedforward needs. Profile plus feedforward plus a little P is the standard FRC mechanism recipe.",
    terms: [["Cruise", "the constant-speed middle of the profile"], ["Jerk", "rate of change of acceleration"], ["Setpoint", "the profile's target for this timestep"]],
    math: "Time to max speed: t = v_max / a_max\nDistance while accelerating: d = v_max² / (2·a_max)",
    try: "Graph a TrapezoidProfile's position and velocity for your elevator's real limits in AdvantageScope.",
    related: ["feedforward", "path-following", "tipping-cg", "elevator-ratio"],
  });
  N("kalman-45", {
    more: "The Kalman filter keeps two things: the estimate and its uncertainty (P). Each step, prediction adds uncertainty (Q), and measurement removes some (based on R). The gain K = P / (P + R) automatically weighs whichever source is currently more trustworthy.\n\nFor rotations and nonlinear sensors, the Extended Kalman Filter linearizes around the current estimate. ArduPilot's EKF3 fuses IMU, GPS, barometer, compass and optionally airspeed or drag models.",
    terms: [["Q (process noise)", "how much you distrust the model"], ["R (measurement noise)", "how much you distrust the sensor"], ["EKF", "Extended Kalman filter, for nonlinear systems"]],
    math: "Predict: x̂ = f(x̂), P = P + Q\nUpdate: K = P / (P + R)\nx̂ = x̂ + K (z − x̂), P = (1 − K) P",
    try: "Open the Kalman sim and slide sensor noise up. Watch the gain shrink and the estimate lean on the model.",
    related: ["sim-kalman", "apriltag-pose", "odometry-drift", "drag-fusion"],
  });
  N("cascade-rig", {
    more: "In a cascade, each stage is pulled up by the stage below and pulled down by a separate cable, so stages are always in fixed ratio. Continuous rigging uses one cable through all stages; the carriage usually moves first, then stages follow, depending on friction.\n\nCascade's top stage moves fastest, which is great for speed but means the motor sees the summed force. Spring counterbalancing (your neutral buoyancy) takes much of that load off.",
    terms: [["Cascade", "stages rigged to each other, fixed speed ratio"], ["Continuous", "one cable through all stages"], ["Counterbalance", "springs carrying the stage weight"]],
    math: "Stage n height = n × stage-1 height\nMotor force ≈ Σ (stage weight × its speed ratio)",
    try: "Make a cardboard two-stage cascade with string to feel why the top stage moves at double speed.",
    related: ["feedforward", "elevator-ratio", "tipping-cg", "n-vl53lb"],
  });
  N("battery-sag", {
    more: "FRC batteries are 12 V sealed lead-acid with roughly 11–20 mΩ of internal resistance when healthy. Every connection adds a little more. At hundreds of amps, those milliohms become volts.\n\nSupply current limits cap what each motor pulls from the battery; stator limits cap motor torque and heat. Limiting drivetrain supply current is the most effective brownout fix, because the drivetrain is the biggest draw.",
    terms: [["Internal resistance", "the battery's built-in resistance, rises with age"], ["Brownout", "controller cutting outputs when voltage drops too low"], ["Supply vs stator limit", "battery-side current vs motor-side current"]],
    math: "V = V₀ − I·R\n12.9 V − 300 A × 0.020 Ω = 6.9 V",
    try: "Log battery voltage and total current in a practice match, then plot V against I. The slope is your total resistance.",
    related: ["breakers-wire", "motor-curve", "can-bus", "pack-layout"],
  });
  N("turret-ratio", {
    more: "Turret aiming error comes mostly from backlash, encoder placement and vision latency, not resolution. An absolute encoder on the turret itself lets it know its angle at power-on and avoids slop between motor and turret.\n\nA 360° turret needs cable management: a service loop, slip ring, or a soft limit just short of a full turn so cables don't wrap.",
    terms: [["Soft limit", "software stop before a physical limit"], ["Slip ring", "rotating electrical connector"], ["Latency compensation", "aiming where the target will be when the shot lands"]],
    math: "Ratio = 280 / 11 ≈ 25.45\nDegrees per motor turn = 360 / 25.45 ≈ 14.1°\nPer count (2048 CPR) ≈ 0.0069°",
    try: "Measure turret backlash in degrees and compare it to the encoder's resolution. The bigger one sets your real accuracy.",
    related: ["gyro-turret", "shooter-interp", "cycle-time", "backlash"],
  });
  N("collision-load", {
    more: "Impulse-momentum gives average force; peak force can be several times higher if the impact spikes. That's why a safety factor of 1.5–2 or more is applied before cutting material away.\n\nFEA results depend heavily on how parts are constrained. Over-constraining (fixing faces that really flex) makes parts look stronger than they are, so mimic real bolted joints as closely as you can.",
    terms: [["Impulse", "force × time; equals change in momentum"], ["Safety factor", "strength divided by expected load"], ["Boundary conditions", "how an FEA model is held and loaded"]],
    math: "F_avg = m·Δv / Δt = 68 × 5 / 0.1 ≈ 3,400 N\nHalve Δt → double F",
    try: "Re-run your Onshape sim with Δt = 0.05 s and see which pockets go red.",
    related: ["stress-concentration", "fatigue", "truss-arms", "rivets"],
  });
  N("motor-curve", {
    more: "For a DC or brushless motor, torque falls roughly linearly from stall to free speed, current follows torque, and power peaks at half free speed. Efficiency peaks closer to free speed. Heat goes with current squared, so stalling cooks motors.\n\nFOC on Krakens raises torque per amp, effectively shifting the curve. Always check the vendor's published curve for the mode you'll run.",
    terms: [["Stall torque", "torque at zero speed, maximum current"], ["Free speed", "speed with no load"], ["Kt / Kv", "torque per amp, speed per volt"]],
    math: "τ(ω) = τ_stall · (1 − ω/ω_free)\nP(ω) = τ·ω, max at ω = ω_free / 2",
    try: "Use a motor calculator (like ReCalc) to compare two gear ratios for your next mechanism.",
    related: ["gear-stages", "elevator-ratio", "brushless-era", "KfjIqPHkA_4"],
  });
  N("apriltag-pose", {
    more: "AprilTag detection finds black-white square borders, decodes the bit pattern into an ID, and uses the four corners for a Perspective-n-Point solve with the known tag size. Accuracy drops with distance and steep viewing angles.\n\nPose estimators fuse vision with odometry using standard deviations: trust vision less when tags are far away or only one is visible.",
    terms: [["PnP", "solving camera pose from known 3D points and their 2D image positions"], ["Pose ambiguity", "two possible solutions for a small, distant tag"], ["Std devs", "how much the estimator trusts each source"]],
    math: "Error grows roughly with distance²\nTypical: trust ∝ 1 / (distance² × (1 / #tags))",
    try: "Log vision poses while driving a known straight line, and plot jitter vs distance to the tag.",
    related: ["kalman-45", "odometry-drift", "opencv-ball", "n-edge-cam"],
  });

  N("al-6061-bend", {
    more: "Temper letters tell the story: O is annealed (soft), H is strain-hardened (5052-H32), and T6 is solution heat-treated and artificially aged. 6061 can be bent tighter in the O or T4 temper, then aged to T6 afterward.\n\nWelded 6061 frames often use 4043 filler, and the heat-affected zone loses much of the T6 strength. Placing welds at low-stress spots, or re-heat-treating the whole part, recovers performance.",
    terms: [["Temper", "the strength condition code after the alloy number"], ["HAZ", "heat-affected zone next to a weld"], ["Minimum bend radius", "smallest radius before cracking"]],
    math: "Outer strain ε ≈ t / (2R + t)\nt = 6.35 mm, R = 6.35 mm → ε ≈ 33%",
    try: "Bend scrap strips of 5052 and 6061 around the same radius in a vise and compare the outside surfaces.",
    related: ["tig-aluminum", "fold-hinge", "double-shear", "rW_tgmNIh9Y"],
  });
  N("tig-aluminum", {
    more: "AC balance and frequency are the two big dials on modern inverter TIG machines. Pure tungsten balls up on AC; many welders now use lanthanated or ceriated tungsten for aluminum. Cleanliness matters more than anything: oil and oxide cause porosity.\n\nAluminum also conducts heat away fast, so welds start cold and get hot. Foot-pedal control lets you back off as the part heats.",
    terms: [["EN / EP", "electrode negative (penetration) / electrode positive (cleaning)"], ["Porosity", "gas bubbles trapped in the weld"], ["4043 / 5356", "common aluminum filler alloys"]],
    try: "Practice running beads on clean scrap with different AC balance settings and compare the cleaning zone width.",
    related: ["al-6061-bend", "anodizing", "4HwfqlHihNc"],
  });
  N("feeds-speeds", {
    more: "Chip thinning: when radial engagement is below half the tool diameter, actual chip thickness is less than the programmed chip load. Adaptive (high-efficiency) toolpaths use small stepovers with deep axial cuts and compensate by raising feed.\n\nSmall mills are usually limited by spindle power and rigidity, not by tool speed. Listen to the cut and check chip color: aluminum chips should be shiny and well-formed.",
    terms: [["SFM", "surface feet per minute at the cutting edge"], ["Chip load", "material thickness each tooth removes"], ["Radial engagement", "how much of the tool's side is cutting"]],
    math: "RPM = 3.82 × SFM / D\nFeed = RPM × flutes × chip load\nThinned chip: hex = cl × √(1 − (1 − 2·ae/D)²)",
    try: "Compare two adaptive toolpaths in Fusion: same MRR, different stepovers, and look at the predicted cycle time.",
    related: ["climb-vs-conv", "resonance-chatter", "7Vulr7k24a0", "qntAdstLGPA"],
  });
  N("climb-vs-conv", {
    more: "On a rigid CNC with ballscrews, climb milling is the default for finish and tool life. Conventional milling still has uses: cutting through hard scale on castings, where starting under the skin protects the edge, and on manual machines with backlash.",
    terms: [["Climb milling", "tooth enters thick, exits thin"], ["Conventional milling", "tooth enters thin, exits thick"], ["Ballscrew", "low-backlash screw drive on CNC axes"]],
    try: "Cut two short walls in scrap, one each way, and compare the surface finish.",
    related: ["feeds-speeds", "resonance-chatter", "B8ohDNBsR_o"],
  });
  N("lathe-css", {
    more: "G96 sets surface speed, and G97 switches back to constant RPM for threading and drilling, where you want a fixed spindle speed. On a facing pass, programming to slightly past center makes sure the nub is removed.\n\nAlways set a maximum spindle speed when using CSS, especially with long or unbalanced parts in the chuck.",
    terms: [["G96 / G97", "constant surface speed / constant RPM"], ["Spindle clamp", "maximum RPM limit"], ["Facing", "cutting across the end of the part"]],
    math: "RPM = 3.82 × SFM / D\n500 SFM, D = 2 in → 955 RPM; D = 0.25 in → 7,640 RPM",
    try: "In your next lathe CAM, check what max RPM the post outputs for the facing op.",
    related: ["feeds-speeds", "60aO6rCTHUE", "AJLC_6aj8co"],
  });
  N("waterjet-vs-cnc", {
    more: "Abrasive waterjets leave a slight taper and a textured edge. Cutting slower reduces taper; some machines tilt the head to compensate. No heat means no warping or hardened edges, which is a big plus over plasma or laser for thick aluminum.\n\nA common FRC workflow: waterjet or router the plates, then use a mill or drill press to finish bearing bores to size.",
    terms: [["Kerf", "width of material removed by the cut"], ["Taper", "edge not perfectly square to the face"], ["Garnet", "the abrasive mixed into the water stream"]],
    try: "Measure a waterjetted bore at the top and bottom face with a caliper to see the taper.",
    related: ["fits", "feeds-speeds", "anodizing", "1ivM6ftRk1A"],
  });
  N("pa6cf-print", {
    more: "Carbon fiber in nylon adds stiffness and dimensional stability but makes parts less tough and abrasive on nozzles. Nylon absorbs water, which makes it tougher but softer, so dry printing plus conditioned use is normal.\n\nFor gears, orient prints so teeth are built across layers along the load path, and add generous root fillets.",
    terms: [["Hygroscopic", "absorbs moisture from the air"], ["Anisotropy", "strength depends on direction"], ["Herringbone", "two opposed helical halves; cancels axial thrust"]],
    try: "Print two test bars, one flat and one standing, and break them in a vise to feel the difference.",
    related: ["Xm02onmF6Mo", "BlMv7DIES70", "KBkqJZ9JPc8", "injection-molding"],
  });
  N("truss-arms", {
    more: "Second moment of area I grows with the cube of section height for a rectangle, so a taller, thinner arm is far stiffer than a short thick one of the same weight. Trusses take that further by removing material from the middle.\n\nFor 3D prints, layer orientation matters as much as geometry: rails should be printed along their length.",
    terms: [["Neutral axis", "line in a bending beam with zero stress"], ["Second moment of area (I)", "a section's resistance to bending"], ["Shear web", "material connecting top and bottom flanges"]],
    math: "σ = M·y / I\nRectangle: I = b·h³ / 12 (double h → 8× I)",
    try: "Model your arm as a cantilever in Onshape FEA with a 2 kg tip load and compare a solid arm to a truss arm of equal mass.",
    related: ["stress-concentration", "prop-spacing", "collision-load"],
  });
  N("double-shear", {
    more: "In double shear, the bolt is loaded across two planes, which doubles its shear capacity and, more importantly, removes the bending lever arm. Spacers or bushings that fill the gap let the clamped stack carry load by friction and bearing.\n\nFor suspension pivots, a bronze or plastic bushing (or a bearing) gives the motion, while the bolt only clamps.",
    terms: [["Single shear", "bolt loaded across one plane"], ["Double shear", "bolt supported on both sides of the load"], ["Bushing", "sleeve the pivot rotates in"]],
    math: "Bending stress on a pin: σ = 32·M / (π·d³)\nShear: τ = F / (n·π·d² / 4), n = shear planes",
    try: "Sketch your scooter pivot with the spacers and mark which parts carry load in bearing, shear and bending.",
    related: ["bolt-preload", "rivets", "fatigue"],
  });
  N("tapered-rollers", {
    more: "Tapered roller bearings are designed in pairs: their contact lines meet at a point on the axis, so the bearing takes combined loads. Back-to-back (O) arrangements spread those points apart, increasing moment stiffness; face-to-face (X) brings them together.\n\nPreload is set by tightening a nut against the inner races until a small rotating torque is reached.",
    terms: [["Cone / cup", "the inner and outer races of a tapered bearing"], ["O / X arrangement", "back-to-back / face-to-face"], ["Preload", "intentional axial squeeze to remove clearance"]],
    try: "Look up the NSK 30206 datasheet and find its radial and axial load ratings.",
    related: ["crossed-roller", "ball-bearing-made", "fits", "ik-two-link"],
  });
  N("crossed-roller", {
    more: "Crossed roller bearings put rollers in a V-groove at alternating 90° angles, so one thin bearing resists radial, axial and moment loads. That's why rotary tables and robot bases use them.\n\nPrecision classes (like P5) limit runout and dimensional variation in microns. Mounting surfaces must be equally flat and stiff, or the bearing's precision is wasted.",
    terms: [["Runout", "wobble as the bearing turns"], ["Moment load", "a tipping load from force at a distance"], ["P5", "a precision class tighter than normal (P0)"]],
    try: "Mount your bearing and measure base runout with a dial indicator while slowly rotating.",
    related: ["tapered-rollers", "ball-bearing-made", "harmonic-drive"],
  });
  N("planimeter", {
    more: "The polar planimeter's wheel axis is parallel to the tracer arm, so it only rolls for motion perpendicular to the arm. Integrating that motion around a closed curve gives the area, because the contributions of the pole arm's motion cancel over a full loop.\n\nAmsler invented the polar planimeter in 1854; it was used for measuring areas on maps and indicator diagrams in engines.",
    terms: [["Green's theorem", "relates a boundary integral to an area integral"], ["Pole", "the fixed pivot point"], ["Tracer arm", "the arm whose tip follows the curve"]],
    math: "A = ∮ x dy = ½ ∮ (x dy − y dx)\nPlanimeter: A = L × s (arm length × wheel roll)",
    try: "Trace a rectangle of known size and compute your instrument's calibration factor.",
    related: ["eigenvectors", "rotation-matrix", "LuVUnd0C07U"],
  });
  N("frc-2027-software", {
    more: "SystemCore is the control system FRC is moving to for the 2027 season, with WPILib 2027 as its software. Porting early gives time to find API changes before build season starts on January 9.",
    try: "Create a WPILib 2027 project and copy one subsystem over to see what breaks.",
    related: ["command-based", "log-replay", "git-robot", "n-biocore"],
  });
})();
