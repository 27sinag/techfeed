/* Extra info for packs 10–12 and news */
(function () {
  const N = TF.note;

  N("planetary", {
    more: "Any one of the three members (sun, carrier, ring) can be held fixed, giving different ratios. FRC planetary gearboxes fix the ring and drive the sun, taking output from the carrier. Stacking stages multiplies ratios; each stage loses a few percent to friction.",
    terms: [["Sun", "central gear"], ["Carrier", "holds the planet gears; usually the output"], ["Ring", "internal gear around the planets"]],
    math: "Ring fixed: ratio = 1 + R/S\nTeeth must satisfy R = S + 2P",
    try: "Count the teeth in a MAXPlanetary or VersaPlanetary stage and check the formula.",
    related: ["gear-stages", "cycloidal", "harmonic-drive", "motor-curve"],
  });
  N("cycloidal", {
    more: "Cycloidal drives use an eccentric input to wobble a lobed disc inside a ring of pins. The disc rotates backward slowly; output pins through holes in the disc pick up that rotation. Two discs 180° apart balance the wobble. Many lobes share load, giving shock tolerance and low backlash.",
    terms: [["Eccentric", "offset cam on the input shaft"], ["Lobes", "bumps on the cycloidal disc"], ["Output pins", "transfer disc rotation to the output"]],
    math: "Ratio = lobes / (pins − lobes)\n11 lobes, 12 pins → 11:1",
    try: "Generate a cycloidal disc profile with an online tool and print a test reducer in PA6-CF.",
    related: ["harmonic-drive", "planetary", "ik-two-link", "backlash"],
  });
  N("harmonic-drive", {
    more: "Strain wave gearing uses an elliptical wave generator to flex a thin flexspline into a rigid circular spline. With two fewer teeth on the flexspline, each input rotation moves it back by two teeth, giving high ratios in one compact stage with near-zero backlash. Torsional springiness and cost are the trade-offs.",
    terms: [["Wave generator", "elliptical input that flexes the spline"], ["Flexspline", "thin flexible gear"], ["Circular spline", "rigid internal gear"]],
    math: "Ratio = N_flex / (N_circ − N_flex)\n200 / 2 = 100:1",
    try: "Look up a small strain wave gear's torsional stiffness to see how springy it is.",
    related: ["cycloidal", "crossed-roller", "PKKI5O1vfj4"],
  });
  N("drag-fusion", {
    more: "ArduPilot's EKF3 can estimate wind on multirotors using body and propeller drag models. You tune ballistic coefficients for X and Y body drag and a momentum drag coefficient from flight logs, then the EKF estimates wind in real time. The docs page linked here walks through calculating both coefficients.",
    terms: [["Ballistic coefficient", "mass divided by drag area factor"], ["Momentum drag", "drag from props accelerating air sideways"], ["EKF3", "ArduPilot's third-generation estimator"]],
    try: "Follow the ArduPilot windspeed estimation guide on a calm-day log, then compare to your anemometer.",
    related: ["drone-wind", "kalman-45", "J5xUnREwFhw"],
    links: [{ label: "ArduPilot: Windspeed Estimation", url: "https://ardupilot.org/copter/docs/airspeed-estimation.html" }],
  });
  N("gimbal-foc", {
    more: "Gimbal motors have many poles and high-resistance windings, so they make torque at low speed without much current. With FOC and an encoder, you can command torque directly at kHz rates, much faster than hobby servos.",
    terms: [["Gimbal motor", "low-speed, high-pole-count BLDC"], ["SimpleFOC", "open-source FOC library"], ["Torque mode", "commanding current, not position"]],
    try: "Get one gimbal motor spinning with SimpleFOC in velocity mode before building the platform.",
    related: ["stewart-ik", "opencv-ball", "bldc-commutation", "stepper-vs-servo"],
  });
  N("kicad-keyboard", {
    more: "A keyboard PCB is a matrix schematic plus switch footprints placed at your layout's angles. Tools like KLE (keyboard-layout-editor) export layouts, and plugins can place footprints automatically. RP2040 boards run QMK with plenty of pins.",
    terms: [["Footprint", "PCB pads for a component"], ["Gerbers", "manufacturing files"], ["Hotswap socket", "lets switches plug in without soldering"]],
    try: "Recreate your Alice layout in KLE and export it to start a KiCad project.",
    related: ["keyboard-ghosting", "pcb-made", "alice-ergo", "cnc-keyboard-case"],
  });
  N("cnc-keyboard-case", {
    more: "Keyboard cases are typically machined from aluminum blocks: face, profile, rough pocket, finish walls and floor, then chamfer. Thin walls chatter, so finish them last with light passes and good workholding.",
    terms: [["Workholding", "how the part is held during machining"], ["Soft jaws", "custom-machined vise jaws"], ["Gasket mount", "plate floated on gaskets for softer feel"]],
    try: "CAM a scaled-down case in Fusion and simulate the toolpaths to estimate cycle time.",
    related: ["AvHMaHGcUKk", "feeds-speeds", "anodizing", "kicad-keyboard"],
  });
  N("torque-vectoring", {
    more: "Electronic differentials calculate each wheel's speed from yaw rate and turn radius, preventing scrub. Torque vectoring intentionally biases torque to create yaw. Traction control reduces torque when a wheel spins faster than expected.",
    terms: [["Yaw rate", "how fast the vehicle rotates"], ["Electronic differential", "software wheel speed control"], ["Traction control", "limiting wheel spin"]],
    math: "vᵢ = ω × Rᵢ\nRᵢ from Ackermann geometry",
    try: "Log each wheel's speed in a turn and compare to the computed targets.",
    related: ["ackermann", "skid-steer", "hub-motor"],
  });

  N("cycle-time", { more: "Cycle analysis breaks scoring into steps and finds the biggest time sink. Improving the slowest step gives the most gain.", math: "Cycles = teleop time / cycle time\n135 / 10.5 ≈ 12.9", try: "Time your team's cycles from match video and find the biggest slice.", related: ["shooter-interp", "compliant-wheels", "turret-ratio"] });
  N("pushing-traction", { more: "Pushing force is limited by traction: friction coefficient times normal force. Current limits prevent wasting energy spinning wheels.", math: "F = μ N\n57 kg robot, μ = 1.1 → ≈ 615 N", try: "Pull your robot with a luggage scale to measure traction.", related: ["brakes-grip", "swerve-kin", "battery-sag"] });
  N("swerve-history", { more: "COTS swerve modules and brushless motors made swerve accessible. Software libraries simplified kinematics and odometry.", try: "Compare module designs from SDS, WCP and REV.", related: ["swerve-kin", "brushless-era", "sim-swerve"] });
  N("master-sketch", { more: "Top-down CAD uses a master sketch to define key geometry. Parts derive from it, so changes propagate.", try: "Make a master sketch for an elevator and derive two parts from it.", related: ["fits", "tGaAeZEUFbc", "KOqewwjRTqM"] });
  N("fits", { more: "ISO fits use letter codes for hole and shaft tolerances. H7/p6 is a light press fit. Measure and test-fit.", terms: [["H7", "hole tolerance class"], ["g6 / k6 / p6", "shaft classes: clearance / transition / interference"]], try: "Machine a test bore and check the fit with a bearing.", related: ["shrink-fit", "anodizing", "tapered-rollers"] });
  N("fatigue", { more: "Fatigue cracks grow over cycles at stress concentrations. Steel has an endurance limit; aluminum doesn't. Inspect high-cycle parts.", terms: [["S-N curve", "stress vs cycles to failure"], ["Endurance limit", "stress below which steel lasts indefinitely"]], try: "Inspect high-stress brackets with a magnifier between events.", related: ["stress-concentration", "bolt-preload", "flywheel-burst"] });
  N("stress-concentration", { more: "Holes and sharp corners concentrate stress. Fillets reduce peaks. FEA shows hot spots.", math: "σ_max = Kt × σ_nominal\nHole in a wide plate: Kt ≈ 3", try: "Run FEA on a plate with sharp vs filleted pockets.", related: ["fatigue", "collision-load", "truss-arms"] });
  N("rivets", { more: "Blind rivets install from one side and are strong in shear. They're common in FRC box tube construction.", terms: [["Grip range", "material thickness a rivet fits"], ["Mandrel", "pin pulled to set the rivet"]], try: "Check rivet grip range against your tube wall plus gusset thickness.", related: ["double-shear", "bolt-preload", "chain-vs-belt"] });
  N("chain-vs-belt", { more: "Chain handles high loads but stretches; belts are quiet and precise but fixed lengths. Both need tensioning.", try: "Compare #25 and #35 chain working loads for your next pivot.", related: ["belt-math", "backlash", "gear-stages"] });
  N("polycarb-loctite", { more: "Anaerobic threadlockers can cause stress cracking in polycarbonate. Use nylon-insert nuts or keep threadlocker away from plastic.", try: "Watch REV's test in the Videos tab.", related: ["Jl2c7DTncZU", "bolt-preload", "rivets"] });
  N("brushless-era", { more: "Brushless motors use electronic commutation, enabling higher power density and integrated controllers.", try: "Compare a CIM and a Kraken's power and weight.", related: ["bldc-commutation", "motor-curve", "swerve-history"] });

  N("command-based", { more: "Subsystems own hardware; commands define behavior. Requirements prevent conflicts.", terms: [["Subsystem", "a mechanism wrapper"], ["Command", "an action using subsystems"], ["Trigger", "condition that schedules commands"]], try: "Convert one mechanism's code to command-based.", related: ["state-machine", "log-replay", "git-robot"] });
  N("state-machine", { more: "Finite state machines define states and transitions, making behavior predictable. Log states for debugging.", try: "Write a state machine for your intake with a jam state.", related: ["command-based", "spindexer-jam", "log-replay"] });
  N("log-replay", { more: "AdvantageKit logs inputs and replays them through code. AdvantageScope visualizes logs.", try: "Add AdvantageKit to a test project and replay a simple log.", related: ["command-based", "state-machine", "git-robot"] });
  N("git-robot", { more: "Git snapshots code with commits; branches isolate experiments; tags mark known-good versions.", try: "Tag your next working event code.", related: ["command-based", "log-replay"] });
  N("rl-sim2real", { more: "RL trains policies in simulation with rewards. Domain randomization helps transfer to real robots.", terms: [["Policy", "maps observations to actions"], ["Reward", "signal for good behavior"], ["Domain randomization", "varying sim parameters"]], try: "Try a cart-pole RL tutorial with Gymnasium.", related: ["imitation", "vla", "PKKI5O1vfj4", "NL65Awuv8gU"] });
  N("imitation", { more: "Imitation learning trains on human demonstrations. Data collection is the bottleneck for general robots.", try: "Look at open robot datasets like Open X-Embodiment.", related: ["rl-sim2real", "vla", "n-softbank-rai"] });
  N("vla", { more: "Vision-language-action models output robot actions from images and instructions. Fast controllers execute them.", try: "Read about Gemini Robotics or Figure's Helix architecture.", related: ["attention", "imitation", "AoFwpf43wK0", "UlBFeDhGzx0"] });
  N("ai-firmware", { more: "Reverse engineering turns binaries into understandable code. AI helps automate tedious steps; humans verify.", try: "Watch both EEVblog videos in order.", related: ["BEKRoZj6otc", "2tUC0DuPjaM", "llm-next-token"] });

  // news: background only
  N("n-starmind", { more: "Large constellations raise space debris concerns. Kessler syndrome describes cascading collisions. Orbital data centers face challenges with cooling and radiation.", related: ["orbit-falling", "n-starship-catch"] });
  N("n-softbank-rai", { more: "Marc Raibert founded Boston Dynamics. Research labs like this often recruit interns and grad students.", related: ["rl-sim2real", "NL65Awuv8gU"] });
  N("n-jensen", { more: "NVIDIA's robotics tools include Jetson boards and Isaac Sim. Leadership changes can affect roadmaps.", related: ["gpu-vs-cpu", "3aGjOJBppbE"] });
  N("n-hera", { more: "DART hit Dimorphos in 2022. Hera measures the crater and mass to understand momentum transfer.", related: ["3K8Or2XZWCw", "rocket-equation"] });
  N("n-mars-fleet", { more: "Mars orbiters relay rover data. Aging hardware and limited fuel threaten missions.", related: ["orbit-falling", "can-bus"] });
  N("n-bt7", { more: "Bluetooth versions add features that require support on both ends.", related: ["usb-pd", "wifi-sensing"] });
  N("n-vl53lb", { more: "Time-of-flight sensors measure distance by timing light. They're used in robotics and phones.", related: ["cascade-rig", "encoders"] });
  N("n-piccola", { more: "PCB milling needs flatness; auto-leveling probes and adjusts depth.", related: ["pcb-made", "feeds-speeds"] });
  N("n-flipper-one", { more: "Many devices pair an application processor with a microcontroller for real-time tasks.", related: ["n-ventuno-q", "torque-vectoring"] });
  N("n-gd32h7", { more: "EtherCAT synchronizes industrial devices with low latency.", related: ["can-bus", "ik-two-link"] });
  N("n-tesla-ai5", { more: "Chip supply depends on fab capacity at leading-edge nodes.", related: ["euv", "gpu-vs-cpu"] });
  N("n-ebike-law", { more: "Battery safety relies on cell quality, BMS protection and matched chargers.", related: ["pack-layout", "battery-c-rate"] });
  N("n-nio-swap", { more: "Battery swapping trades charging time for infrastructure.", related: ["pack-layout"] });
  N("n-byd-whale", { more: "Fast charging requires high power and thermal management. Range claims depend on test cycles.", related: ["battery-c-rate"] });
  N("n-volvo-phev", { more: "Plug-in hybrids with larger batteries cover more trips on electric power alone.", related: ["n-toyota-erev"] });
  N("n-dji", { more: "Open flight stacks like ArduPilot provide long-term support and flexibility.", related: ["drag-fusion", "6TdOrsv4iWo"] });
  N("n-ram-crunch", { more: "AI demand for HBM affects DRAM supply for consumer devices.", related: ["dram-cell", "l8qxFcaLSM4"] });
  N("n-mining-rig-ai", { more: "Pipeline parallelism splits layers across GPUs; only activations move between them.", related: ["gpu-vs-cpu", "tops"] });
  N("n-asm-os", { more: "Bare-metal programs skip OS overhead but lose services like drivers and scheduling.", related: ["n-mining-rig-ai"] });
  N("n-optical", { more: "Optical computing can perform matrix multiplies with light, but conversion overhead is a challenge.", related: ["gpu-vs-cpu", "attention"] });
  N("n-ladybird", { more: "Browser engines render web pages; competition helps standards.", related: ["n-openai-apple"] });
  N("n-openai-apple", { more: "Hardware supply chains are concentrated among a few manufacturers.", related: ["n-iphone-duo"] });
  N("n-iphones-2027", { more: "Spreading launches through the year changes product cycles.", related: ["n-iphone-duo", "ESABTN4VtrA"] });
  N("n-toyota-erev", { more: "EREVs use an engine only as a generator; wheels are driven electrically.", related: ["n-volvo-phev", "hub-motor"] });
  N("n-ford-gt41", { more: "Endurance racing tests reliability and efficiency over long durations.", related: ["fatigue", "brakes-grip"] });
  N("n-hall-thruster", { more: "Hall thrusters use magnetic fields to trap electrons and accelerate ions for very efficient propulsion.", related: ["ionic-wind", "rocket-equation"] });
  N("n-ai-physics", { more: "AI tools are speeding up symbolic and numerical work in physics.", related: ["llm-next-token", "hwWlEuI359w"] });
  N("n-bpi-m2c", { more: "eMMC storage is more reliable than SD cards in vibration and power loss.", related: ["tops", "n-ventuno-q"] });
  N("n-edge-cam", { more: "NPUs accelerate neural network inference on edge devices.", related: ["opencv-ball", "tops"] });
  N("n-starship-catch", { more: "Catching the ship enables full reuse. Thermal protection and landing precision are key challenges.", related: ["heat-shield", "rocket-equation", "SOJPPrXQ_F8", "v8yRgjUn-BQ"] });
  N("n-voyager-lightday", { more: "Voyager uses radioisotope power and deep space network antennas to communicate.", related: ["orbit-falling", "gzYBSy_2bxU"] });
  N("n-biocore", { more: "Kickoff reveals the game manual and field. Teams spend the first days on strategy and prototyping.", related: ["cycle-time", "master-sketch", "Ksc0ZJl8NqQ"] });
  N("n-vulcan-fail", { more: "Launch failures trigger investigations that can ground vehicles and delay payloads.", related: ["rocket-equation", "6CCBl4ZGF3g"] });
  N("n-iphone-duo", { more: "Foldable phones combine ultra-thin glass and complex hinges.", related: ["fold-hinge", "ESABTN4VtrA", "i3ZlSlnGWng"] });
  N("n-macbook-oled", { more: "Tandem OLED improves brightness and lifetime by splitting load across layers.", related: ["oled-burnin", "2reQut8WNGc"] });
  N("n-genie4", { more: "World models learn physics from video, useful for simulation and training.", related: ["rl-sim2real", "sFfPkUJd_Jk"] });
  N("n-ventuno-q", { more: "Combining a Linux SoC with a microcontroller supports both AI and real-time control.", related: ["n-flipper-one", "J0OgzyKM7bE", "9fK8VFkE3Ao"] });
  N("n-toolchangers", { more: "Tool changers reduce purge waste and enable multi-material prints.", related: ["pa6cf-print", "_JglpJQn95Q", "V3X8Xe5W04g"] });
  N("n-atlas-rl", { more: "Modern robots combine learned policies with classic control loops.", related: ["rl-sim2real", "NL65Awuv8gU", "PKKI5O1vfj4"] });
})();
