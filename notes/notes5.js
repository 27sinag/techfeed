/* Extra info for pack 13 and news pack 3 */
(function () {
  const N = TF.note;

  N("magnus", {
    more: "The Magnus force acts perpendicular to both the ball's velocity and its spin axis. Backspin points it upward, giving lift that flattens the arc and extends range. The lift coefficient rises with spin ratio (surface speed over ball speed) and then levels off.\n\nTwo-wheel shooters create spin by running the wheels at different surface speeds; a hood with one wheel creates spin because one side of the ball rolls on the hood.",
    terms: [["Spin ratio", "surface speed of spin divided by ball speed"], ["Magnus force", "sideways force on a spinning ball"], ["Hooded shooter", "one wheel plus a fixed curved hood"]],
    math: "F_L = ½ ρ v² A C_L(S)\nS = r ω / v",
    try: "Shoot with the top and bottom wheels at the same speed, then with a 20% difference, and compare arcs on video.",
    related: ["INq7pAmaUuk", "shooter-interp", "flywheel-energy", "SCXx9jgLQh0"],
  });
  N("mems-gyro", {
    more: "MEMS gyros measure angular rate. Integrating rate gives heading, so any constant bias error turns into steadily growing heading drift. Good IMUs calibrate bias at startup and compensate for temperature. Fusing with a magnetometer or vision limits long-term drift.",
    terms: [["Angular rate", "degrees per second of rotation"], ["Bias drift", "slow change in the zero-rate reading"], ["Proof mass", "the tiny vibrating mass inside the sensor"]],
    math: "Heading error = bias × time\n0.01 °/s × 150 s = 1.5° over a match",
    try: "Leave your robot still for two minutes and log the gyro heading to measure its drift.",
    related: ["BUZjVdzA4Jg", "odometry-drift", "kalman-45", "JVPbMYC2JIQ"],
  });
  N("wire-edm", {
    more: "Wire EDM removes metal by sparks between a moving wire electrode and the workpiece in deionized water. The water acts as an insulator until a spark jumps, then flushes debris away. Because there's no cutting force, it can cut hardened steel and delicate shapes, leaving a thin recast layer at the surface.",
    terms: [["Dielectric", "insulating fluid (deionized water)"], ["Recast layer", "thin re-solidified surface after EDM"], ["Kerf", "slot width the wire leaves"]],
    try: "Look at an EDM-cut part's surface: it's a fine matte texture from millions of tiny craters.",
    related: ["1ivM6ftRk1A", "five-axis", "feeds-speeds"],
  });
  N("five-axis", {
    more: "3+2 machining tilts the part to a fixed angle and then cuts with three axes; simultaneous 5-axis moves all five at once for smooth surfaces like blades. Tilting the tool allows shorter tools and better access, but requires careful CAM and collision checking.",
    terms: [["3+2", "fixed tilt, then 3-axis cutting"], ["Simultaneous 5-axis", "all axes moving together"], ["Trunnion", "a tilting rotary table"]],
    try: "In Fusion, try a 3+2 setup on a part with an angled face and compare tool lengths.",
    related: ["jYNgeb0Mn48", "rTlqwJs72dE", "resonance-chatter"],
  });
  N("thread-mill", {
    more: "Thread milling uses helical interpolation: the tool circles the hole while descending one pitch per revolution. One tool can cut many diameters of the same pitch, and adjusting the radius tunes the fit. Taps are faster but can break and jam in the part.",
    terms: [["Pitch", "distance between thread crests"], ["Helical interpolation", "circular motion combined with axial feed"], ["Class of fit", "how tight a thread is (e.g., 2B)"]],
    try: "Generate a thread milling toolpath in Fusion for a 3/8-16 hole and look at the helix.",
    related: ["agXk1WoUlT0", "x8jBEWj4KuU", "lathe-css"],
  });
  N("dampers", {
    more: "The spring sets ride height and natural frequency; the damper controls how fast motion dies out. Damping ratio ζ near 0.2–0.4 feels soft; higher values feel controlled but harsh. Motion ratio (wheel travel vs shock travel) changes the effective spring rate at the wheel by its square.",
    terms: [["Damping ratio (ζ)", "how quickly oscillations decay"], ["Rebound", "shock extending"], ["Motion ratio", "shock travel / wheel travel"]],
    math: "ζ = c / (2√(k m))\nWheel rate = spring rate × (motion ratio)²",
    try: "Measure your buggy's shock and wheel travel to compute its motion ratio.",
    related: ["hub-motor", "scooter-trail", "brakes-grip"],
  });
  N("thermal-resistance", {
    more: "Thermal resistances add in series like electrical resistors. Data sheets list junction-to-case values; coolers list case-to-ambient. Motors have winding-to-case and case-to-air resistances, which is why stalled motors overheat quickly.",
    terms: [["R_th", "thermal resistance, °C/W"], ["Junction", "the hottest point inside a chip"], ["Thermal paste", "fills gaps between surfaces"]],
    math: "ΔT = P × (R₁ + R₂ + R₃)\n150 W × 0.3 °C/W = 45 °C rise",
    try: "Log a motor's temperature during a long stall test and estimate its thermal resistance.",
    related: ["x-VfmexNHpE", "battery-sag", "motor-curve"],
  });
  N("regen-braking", {
    more: "When the motor spins faster than the voltage the controller applies, current flows back to the battery and the motor makes braking torque. Controllers limit regen current to protect the battery. Regen fades at low speed because back-EMF drops.",
    terms: [["Back-EMF", "voltage generated by spinning"], ["Regen current limit", "max current into the battery"], ["Blended braking", "regen plus friction brakes"]],
    try: "Check if your scooter controller supports regen and what current it allows.",
    related: ["hub-motor", "n-volvo-a40", "battery-c-rate", "brakes-grip"],
  });
  N("prop-twist", {
    more: "Prop pitch is the distance the prop would advance per revolution in a solid medium. To keep similar angles of attack along the blade, the blade angle decreases with radius. Higher pitch props move more air but need more torque.",
    terms: [["Pitch", "forward travel per revolution"], ["Angle of attack", "blade angle relative to oncoming air"], ["Twist", "change in blade angle along the span"]],
    math: "β(r) = atan(pitch / (2π r))\n4 in pitch at r = 3 in → ≈ 12°",
    try: "Measure blade angles at the root and tip of a spare prop with a protractor app.",
    related: ["prop-momentum", "prop-spacing", "quad-yaw"],
  });

  N("n-ram-relief", { more: "Memory prices respond to demand from AI data centers and to factory capacity. Forecasts can change as new fabs come online.", related: ["dram-cell", "n-ram-crunch"] });
  N("n-ohalo", { more: "In microgravity, fans replace convection, and plants rely on light and engineered water delivery.", related: ["orbit-falling", "thermal-resistance"] });
  N("n-ev1", { more: "Early EVs focused on aerodynamics and efficiency because batteries were limited.", related: ["battery-c-rate", "pack-layout"] });
  N("n-cargo-ship", { more: "Large batteries make sense on fixed routes with predictable charging stops.", related: ["pack-layout", "battery-c-rate"] });
  N("n-prevost", { more: "Megawatt charging is designed for heavy vehicles that need very high power.", related: ["usb-pd", "battery-c-rate"] });
  N("n-volvo-a40", { more: "Electric drives suit haul trucks: high torque and energy recovery on descents.", related: ["regen-braking", "torque-vectoring"] });
  N("n-cybertruck-end", { more: "Discontinued products can see used price increases due to limited supply.", related: ["al-6061-bend"] });
  N("n-ehair", { more: "EEG signals are tiny, so electrode contact and noise rejection are critical.", related: ["esc-emi", "mems-gyro"] });
  N("n-deepfake-pin", { more: "Time-based codes are hard to fake without knowing the secret.", related: ["leap-seconds"] });
  N("n-pcb-ai", { more: "High-layer PCBs need precise drilling and stable materials. Supply chains are strained by AI demand.", related: ["pcb-made", "n-ram-crunch"] });
  N("n-cyberboard", { more: "Keyboard feel depends mostly on switches, plate, mounting and case.", related: ["switch-curves", "keyboard-ghosting"] });
  N("n-cd-chips", { more: "Clearing chips prevents recutting and heat buildup. Air blast or mist helps with aluminum.", related: ["feeds-speeds", "0P9YdPQozrU", "climb-vs-conv"] });
})();
