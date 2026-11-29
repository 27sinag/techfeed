/* Extra info for packs 7–9 */
(function () {
  const N = TF.note;

  N("ring-vs-disc", {
    more: "For the same mass and outer radius, a thin ring has twice the inertia of a solid disc. Real flywheels sit between those: a thick rim joined to the hub by spokes or a web. In FRC, teams also stack multiple wheels or add steel or brass rims.",
    terms: [["Moment of inertia", "resistance to angular acceleration"], ["Rim", "outer ring where most inertia lives"], ["Radius of gyration", "radius where all mass could sit for the same I"]],
    math: "Disc: I = ½ m r²\nRing: I = m r²\nThick ring: I = ½ m (r₁² + r₂²)",
    try: "Compute I for your brass flywheels with the thick-ring formula using their real inner and outer radii.",
    related: ["flywheel-energy", "flywheel-burst", "zRYDe4JAmeA"],
  });
  N("flywheel-burst", {
    more: "For a thin rotating ring, hoop stress equals density times rim speed squared, so the burst speed depends on the material's strength-to-density ratio, not the size. Solid discs have slightly different stress distributions, peaking at the center. Real failures usually start at holes, keyways or defects.",
    terms: [["Hoop stress", "circumferential stress in a ring"], ["Specific strength", "strength divided by density"], ["Burst speed", "speed where stress reaches failure"]],
    math: "σ = ρ v²\n6061: v_max = √(276 MPa / 2700) ≈ 320 m/s",
    try: "Compute rim speed for your shooter wheels and compare to the 6061 limit.",
    related: ["ring-vs-disc", "fatigue", "stress-concentration"],
  });
  N("gyro-turret", {
    more: "Gyroscopic torque appears whenever a spinning body's axis rotates. The torque acts perpendicular to both the spin axis and the rotation axis, so it loads bearings and mounts rather than directly resisting the turret motor.",
    terms: [["Precession", "rotation of a spinning body's axis"], ["Angular momentum (L)", "I × ω"], ["Gyroscopic torque", "τ = L × Ω"]],
    math: "τ = I ω Ω\n0.00234 × 628 × 3 ≈ 4.4 N·m",
    try: "Spin a bike wheel and turn its axle by hand to feel the twist.",
    related: ["turret-ratio", "flywheel-energy", "quad-yaw"],
  });
  N("fft-notch", {
    more: "An FFT converts a block of samples into frequency content. Motor noise appears at the prop's blade-pass frequency and its harmonics, which follow RPM. A harmonic notch tracks RPM (from ESC telemetry or throttle) and removes those frequencies before the rate controller sees them.",
    terms: [["FFT", "Fast Fourier Transform"], ["Harmonic", "integer multiple of a base frequency"], ["Notch filter", "removes a narrow band of frequencies"]],
    math: "Blade-pass frequency = (RPM / 60) × number of blades",
    try: "Enable ArduPilot's batch sampler, fly, and look at the FFT of gyro data in the log viewer.",
    related: ["dshot", "resonance-chatter", "cascade-pid-drone", "esc-emi"],
  });
  N("resonance-chatter", {
    more: "Regenerative chatter happens when vibrations leave a wavy surface that the next tooth cuts, feeding back into more vibration. Stability lobe diagrams show which spindle speeds are stable for a given depth of cut.",
    terms: [["Natural frequency", "frequency a structure vibrates at freely"], ["Chatter", "self-excited vibration during cutting"], ["Stickout", "how far the tool extends from the holder"]],
    math: "f = (1 / 2π) √(k / m)\nTool stiffness ∝ 1 / L³ → halve stickout ≈ 8× stiffer",
    try: "Next time a cut chatters, change spindle speed by 10–15% and listen.",
    related: ["feeds-speeds", "climb-vs-conv", "fft-notch"],
  });
  N("bolt-preload", {
    more: "Most torque is lost to friction in the threads and under the head; only about 10–15% stretches the bolt. Lubrication changes friction a lot, so torque specs depend on whether threads are dry or oiled. Preloaded joints resist loosening and fatigue because the bolt sees only a small part of external load changes.",
    terms: [["Preload", "tension in a tightened bolt"], ["Nut factor (K)", "relates torque to preload"], ["Joint stiffness", "how much clamped parts resist compression"]],
    math: "F ≈ T / (K·d)\n25 N·m / (0.2 × 0.008 m) ≈ 15.6 kN",
    try: "Look up the proof load of an M8 class 8.8 bolt and compare to the preload above.",
    related: ["double-shear", "fatigue", "rivets", "Jl2c7DTncZU"],
  });
  N("shrink-fit", {
    more: "Interference fits rely on elastic stress in the hub and shaft to hold parts together. Heating the outer part or cooling the inner part temporarily removes the interference for assembly. Too much interference can crack parts or distort bearing races.",
    terms: [["Interference fit", "shaft larger than hole"], ["Thermal expansion coefficient (α)", "growth per degree"], ["Press fit", "assembled by force"]],
    math: "ΔD = α D ΔT\nAl: 23e-6 × 30 mm × 100 °C ≈ 0.069 mm",
    try: "Measure a bore before and after warming it with a heat gun.",
    related: ["fits", "tapered-rollers", "anodizing"],
  });
  N("skid-steer", {
    more: "Skid steering turns by making the sides move at different speeds. Wheels must slide sideways during a turn, and the resistance depends on wheelbase, track width and tire grip. Drop-center or omni wheels reduce that resistance.",
    terms: [["Skid steer", "turning by side-to-side speed difference"], ["Scrub", "sideways sliding of tires"], ["Drop center", "middle wheels slightly lower than corners"]],
    try: "Compare turning current draw on your kart with and without the omni wheels.",
    related: ["swerve-history", "pushing-traction", "ackermann"],
  });
  N("prop-momentum", {
    more: "Momentum theory treats the rotor as an actuator disk accelerating air. Ideal power for a given thrust decreases with larger disk area. Real props have extra losses (profile drag, tip losses), measured by figure of merit.",
    terms: [["Disk loading", "thrust per rotor area"], ["Induced velocity", "speed the rotor gives the air"], ["Figure of merit", "ideal power / actual power"]],
    math: "P_ideal = T^(3/2) / √(2 ρ A)\nDouble A → P × 0.707",
    try: "Compare your 7 in props' disk area to a 5 in racing quad's.",
    related: ["prop-spacing", "quad-yaw", "-fcfBUX_8f8", "SrcK8Urw7FE"],
  });
  N("eigenvectors", {
    more: "For a matrix A, an eigenvector v satisfies A v = λ v. In vibration, eigenvectors of the stiffness and mass matrices are mode shapes; eigenvalues give natural frequencies. In control, closed-loop eigenvalues determine stability: negative real parts mean stable.",
    terms: [["Eigenvalue (λ)", "the scale factor"], ["Eigenvector", "direction that only scales"], ["Mode shape", "pattern of vibration at a natural frequency"]],
    math: "A v = λ v\ndet(A − λI) = 0",
    try: "Compute eigenvalues of a 2×2 matrix by hand, then check with numpy.linalg.eig.",
    related: ["lqr-pendulum", "rotation-matrix", "resonance-chatter"],
  });
  N("brazil-nut", {
    more: "The Brazil nut effect depends on shaking strength, particle size ratio, density and container shape. In some conditions the reverse happens and big particles sink. Granular segregation matters in food processing, mining and pharmaceuticals.",
    terms: [["Segregation", "mixed particles separating by size or density"], ["Granular convection", "circulation in shaken grains"], ["Void filling", "small particles filling gaps"]],
    try: "Shake a jar of rice with a ping pong ball buried at the bottom and time how long it takes to surface.",
    related: ["spindexer-jam", "Z-2pTzSZtLU"],
  });
  N("rotation-matrix", {
    more: "Homogeneous transforms combine rotation and translation in one 4×4 matrix, so you can chain joints by multiplying matrices. Denavit–Hartenberg parameters are a standard way to describe each joint's transform with four numbers.",
    terms: [["Rotation matrix", "3×3 matrix describing orientation"], ["Homogeneous transform", "4×4 matrix with rotation and translation"], ["DH parameters", "a, α, d, θ per joint"]],
    math: "T_total = T₁ T₂ … Tₙ\nR_z(θ) = [[cos θ, −sin θ, 0], [sin θ, cos θ, 0], [0, 0, 1]]",
    try: "Write a function that builds T for one joint, chain five of them, and plot your tool frame.",
    related: ["ik-two-link", "eigenvectors", "stewart-ik"],
  });

  N("anodizing", {
    more: "Type II anodizing grows a thin, porous oxide that takes dye. Type III (hard anodizing) grows a thicker, harder layer for wear resistance. The coating grows partly into the metal and partly outward, so critical dimensions need allowance or masking.",
    terms: [["Type II / III", "decorative / hard anodizing"], ["Sealing", "closing pores after dyeing"], ["Masking", "covering areas that must stay bare"]],
    try: "Measure a bearing bore before and after anodizing on your next sponsor run.",
    related: ["fits", "shrink-fit", "waterjet-vs-cnc"],
  });
  N("injection-molding", {
    more: "Injection molding needs uniform walls (to avoid sink and warp), draft angles (to release from the mold), and careful gate placement. Molds are machined from steel or aluminum; changes are expensive, so designs are verified with 3D prints first.",
    terms: [["Draft", "slight taper so parts release"], ["Sink mark", "dent from thick sections cooling unevenly"], ["Gate", "where plastic enters the mold"]],
    try: "Look at a molded part around you and find its parting line, ejector marks and draft.",
    related: ["VNjxXm2dC2A", "FAcvRhl0Z9E", "pa6cf-print"],
  });
  N("pcb-made", {
    more: "PCB fabs build multilayer boards by laminating copper and fiberglass layers, drilling holes, plating them with copper, then etching outer layers. Assembly uses solder paste stencils, pick-and-place machines and reflow ovens.",
    terms: [["Via", "plated hole connecting layers"], ["Solder mask", "protective coating (usually green)"], ["Reflow", "melting solder paste in an oven"]],
    try: "Open KiCad and lay out a 3×3 key matrix with diodes as a first PCB.",
    related: ["kicad-keyboard", "keyboard-ghosting", "wa6i-k0qRuI"],
  });
  N("keycaps", {
    more: "Doubleshot caps mold the legend from a second plastic, so it never wears. Dye-sublimation diffuses ink into PBT for durable legends. ABS develops shine over time; PBT stays textured longer.",
    terms: [["Doubleshot", "two-plastic molded legends"], ["Dye-sub", "ink diffused into the plastic"], ["Profile", "keycap height and shape family"]],
    try: "Check your most used keycap under light to see shine.",
    related: ["switch-curves", "cnc-keyboard-case", "kicad-keyboard"],
  });
  N("pack-layout", {
    more: "Packs are built from cells in series (S) for voltage and parallel (P) for capacity. A BMS protects against overcharge, overdischarge and overcurrent, and balances cell groups. Spot welding nickel strip is standard; soldering cells can damage them.",
    terms: [["10S4P", "10 series groups of 4 parallel cells"], ["BMS", "battery management system"], ["Balancing", "equalizing cell group voltages"]],
    math: "Voltage = S × 3.6 V nominal\nCapacity = P × cell Ah",
    try: "Look up your scooter pack's BMS and its cutoff voltages.",
    related: ["battery-c-rate", "n-ebike-law", "A7vkrnLDdfo", "j9-aJrMwyrY"],
  });
  N("ball-bearing-made", {
    more: "Bearing steel (like 52100) is hardened and ground. Balls are graded by sphericity and size variation. Raceways are superfinished to reduce friction and noise. Precision classes define allowed runout.",
    terms: [["52100 steel", "common bearing steel"], ["Grade (G3, G10)", "ball precision class"], ["Superfinishing", "final polishing of raceways"]],
    try: "Spin a cheap bearing and a precision one side by side and compare smoothness.",
    related: ["crossed-roller", "tapered-rollers", "VUPxowV0fsk"],
  });
  N("rocket-equation", {
    more: "The rocket equation shows that delta-v depends on exhaust velocity and mass ratio logarithmically. Staging improves performance by dropping empty mass. Reusability saves cost but adds mass for landing systems.",
    terms: [["Δv", "change in velocity a rocket can achieve"], ["Isp", "specific impulse (efficiency)"], ["Mass ratio", "initial mass / final mass"]],
    math: "Δv = vₑ ln(m₀ / m_f)\nvₑ = Isp × g₀",
    try: "Compute the mass ratio needed for 9.4 km/s with vₑ = 3.5 km/s.",
    related: ["orbit-falling", "heat-shield", "n-starship-catch", "UIe8e_LCN64"],
  });
  N("orbit-falling", {
    more: "In orbit, gravity provides the centripetal force. Speed sets orbit height: faster means higher. Astronauts feel weightless because they fall at the same rate as their spacecraft.",
    terms: [["Orbital velocity", "speed for a circular orbit"], ["Free fall", "only gravity acting"], ["Period", "time for one orbit"]],
    math: "v = √(GM / r)\nLEO ≈ 7.7 km/s",
    try: "Compute the orbital period at 400 km altitude.",
    related: ["rocket-equation", "heat-shield", "n-voyager-lightday"],
  });
  N("quad-yaw", {
    more: "Yaw comes from reaction torque of spinning props. Speeding up one rotation direction pair creates net torque and yaw. Roll and pitch come from thrust differences. Motor mixing combines desired roll, pitch, yaw and thrust into four motor commands.",
    terms: [["Motor mixing", "mapping axis commands to motors"], ["Reaction torque", "torque from accelerating air"], ["Yaw authority", "how fast a drone can yaw"]],
    try: "In a log, plot motor outputs during a yaw spin and see the pairs separate.",
    related: ["cascade-pid-drone", "prop-momentum", "gyro-turret"],
  });
  N("cascade-pid-drone", {
    more: "Cascaded loops let each inner loop handle fast dynamics. ArduPilot tunes the rate loop first (often with AutoTune), then angle, velocity and position loops.",
    terms: [["Rate loop", "controls angular velocity"], ["Angle loop", "controls tilt angle"], ["AutoTune", "ArduPilot's automatic tuning mode"]],
    try: "Run AutoTune on your drone in calm conditions and compare before/after logs.",
    related: ["pid-50", "quad-yaw", "fft-notch", "kalman-45"],
  });
  N("dshot", {
    more: "DShot sends digital throttle values with a checksum, avoiding analog timing noise. Bidirectional DShot returns RPM telemetry, enabling RPM-based notch filters.",
    terms: [["DShot600", "600 kbit/s digital ESC protocol"], ["Bidirectional DShot", "ESC sends RPM back"], ["eRPM", "electrical RPM, divide by pole pairs"]],
    math: "Frame = 16 bits: 11 throttle + 1 telemetry + 4 CRC",
    try: "Check if your ESCs support bidirectional DShot and enable it in ArduPilot.",
    related: ["fft-notch", "esc-emi", "CFZuXUEn2UA"],
  });
  N("heat-shield", {
    more: "Reentry heating comes mainly from compressing air in a shock wave. Ablative shields char and erode; reusable tiles insulate. Shape matters: blunt bodies push the shock away from the surface, reducing heating.",
    terms: [["Shock layer", "hot compressed air in front of the vehicle"], ["Ablation", "material burning away to carry heat"], ["TPS", "thermal protection system"]],
    try: "Compare Apollo's blunt heat shield shape to Starship's belly flop orientation.",
    related: ["rocket-equation", "n-starship-catch", "egqmVONb5EQ"],
  });

  N("frame-gen", {
    more: "Frame generation uses motion vectors and optical flow to create new frames between real ones. It increases smoothness but not responsiveness, because input is only processed on real frames. Latency reduction features (like Reflex) help.",
    terms: [["Motion vectors", "per-pixel movement data from the game"], ["Optical flow", "estimating motion between frames"], ["Base FPS", "frames actually rendered"]],
    try: "Compare input feel at 60 FPS native vs 120 FPS with frame generation from a 60 base.",
    related: ["frame-budget", "gpu-vs-cpu", "GBxwJxQbYl4"],
  });
  N("frame-budget", {
    more: "Frame time is 1000 / FPS ms. The slowest of CPU or GPU sets frame rate. Open-world games often hit CPU limits from simulation and draw calls.",
    terms: [["Frame time", "milliseconds per frame"], ["CPU-bound", "CPU limits performance"], ["Draw calls", "requests to the GPU to draw objects"]],
    math: "30 FPS → 33.3 ms\n60 FPS → 16.7 ms",
    try: "Use a frame time overlay in a game and see which part is the bottleneck.",
    related: ["frame-gen", "input-latency", "mr8bMFCGzrQ"],
  });
  N("usb-pd", {
    more: "USB PD negotiates voltage and current using messages on the CC line. Fixed PDOs offer set voltages; PPS allows fine voltage steps for fast charging. EPR extends to 48 V for 240 W with e-marked cables.",
    terms: [["PDO", "power data object: an offered voltage/current"], ["PPS", "programmable power supply mode"], ["E-marker", "chip in cables that reports capability"]],
    try: "Use a USB-C power meter to see what voltage your laptop negotiates.",
    related: ["n-ventuno-q", "rBmcemHrqB4", "acaAW3p5Tqw"],
  });
  N("tops", {
    more: "TOPS counts operations (usually INT8 multiply-adds) per second at peak. Real performance depends on memory bandwidth, model support and data movement. Benchmarks on your actual model matter more.",
    terms: [["INT8", "8-bit integer precision"], ["NPU", "neural processing unit"], ["Throughput", "inferences per second"]],
    try: "Run a small detector on a Pi with and without an accelerator and compare FPS.",
    related: ["gpu-vs-cpu", "n-bpi-m2c", "n-edge-cam", "n-ventuno-q"],
  });
  N("oled-burnin", {
    more: "OLED subpixels age with use; blue ages fastest. Static UI causes uneven aging. Manufacturers use pixel shifting, compensation and tandem stacks to reduce burn-in.",
    terms: [["Burn-in", "permanent uneven brightness"], ["Tandem OLED", "two stacked emitting layers"], ["Pixel shift", "small image moves to spread wear"]],
    try: "Look for faint taskbar ghosts on older OLED phones or TVs on a gray screen.",
    related: ["n-macbook-oled", "eink-rlcd", "2reQut8WNGc"],
  });
  N("eink-rlcd", {
    more: "E-ink is bistable: images stay without power. It's slow to refresh. Reflective LCDs refresh fast but need power to hold an image. Both work well in sunlight.",
    terms: [["Bistable", "holds state without power"], ["Ghosting", "faint previous image on e-ink"], ["RLCD", "reflective liquid crystal display"]],
    try: "Use a small e-ink module for a pit display that updates per match.",
    related: ["Z0td7i52DO8", "Ds0qNMiMrrQ", "oled-burnin"],
  });
  N("wifi-sensing", {
    more: "Wi-Fi sensing analyzes channel state information (CSI) to detect changes caused by movement. Standards work (like IEEE 802.11bf) aims to formalize sensing. Privacy concerns arise because it works through walls.",
    terms: [["CSI", "channel state information"], ["Multipath", "signals arriving by multiple paths"], ["802.11bf", "Wi-Fi sensing standard work"]],
    try: "Read about ESP32 CSI projects that detect motion in a room.",
    related: ["n-bt7", "ai1gIWacf0I"],
  });
  N("leap-seconds", {
    more: "UTC adds leap seconds to stay close to Earth's rotation time (UT1). Computers often smear the leap second over a day to avoid a 61-second minute. Plans aim to stop leap seconds by 2035.",
    terms: [["UTC", "Coordinated Universal Time"], ["TAI", "International Atomic Time, no leaps"], ["Leap smear", "spreading an extra second over hours"]],
    try: "Use time.monotonic() in Python for measuring durations in your code.",
    related: ["vFMU2m-TZ3s", "fWXB5u4lXk0", "ZnuObPlC2DQ"],
  });
  N("periscope-zoom", {
    more: "Periscope cameras fold the light path with a prism so long focal lengths fit in thin phones. Sensor size limits image quality at long zoom. OIS stabilizes the image.",
    terms: [["Focal length", "lens-to-sensor distance for focus at infinity"], ["Prism", "bends light 90°"], ["OIS", "optical image stabilization"]],
    try: "Compare photos at 1× and 5× zoom in low light to see the trade-offs.",
    related: ["fold-hinge", "n-iphone-duo"],
  });
  N("fold-hinge", {
    more: "Foldables use ultra-thin glass and polymer layers designed to keep strain low. Hinges control the bend radius and protect the screen. Durability tests fold screens hundreds of thousands of times.",
    terms: [["UTG", "ultra-thin glass"], ["Bend radius", "radius of the fold"], ["Neutral plane", "layer with no strain during bending"]],
    math: "Strain ≈ t / 2R\n30 µm glass at 1.5 mm radius ≈ 1%",
    try: "Compare foldable phones' crease visibility in reviews.",
    related: ["n-iphone-duo", "al-6061-bend", "ESABTN4VtrA"],
  });
  N("hdd-flying-head", {
    more: "HDD heads fly on an air bearing nanometers above the platter. Helium-filled drives reduce turbulence and allow more platters. Actuators use voice coils for fast, precise movement.",
    terms: [["Air bearing", "thin pressurized gas layer"], ["Fly height", "gap between head and platter"], ["Voice coil motor", "actuator moving the head arm"]],
    try: "Look up your hard drive's RPM and number of platters.",
    related: ["ZZTC_dXcC2o", "nand-ssd", "k4AEZ35VklM"],
  });
})();
