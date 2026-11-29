/* Pack 2: FRC mechanisms and controls */
(function () {
  const { K, E, seg, clamp, lerp, C } = TF;
  const D2R = Math.PI / 180;

  // ===== Swerve kinematics =====
  function swerveFrame(g, t, p, V, w, phase) {
    const cx = 540, cy = 860, s = 200; const c = g.ctx;
    g.rect(cx - s, cy - s, 2 * s, 2 * s, { fill: "rgba(159,195,234,0.06)", stroke: C.line, w: 4, r: 24 });
    g.arrow(cx, cy + 60, cx, cy - 60, { color: C.dim, w: 3, head: 18 });
    const mods = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
    mods.forEach(([mx, my]) => {
      const x = cx + mx * (s - 40), y = cy + my * (s - 40), rx = mx, ry = my;
      const tv = [V[0], V[1]], rv = [ry * w, -rx * w];
      const sum = [tv[0] * (phase > 2 ? 1 : 0) + rv[0] * (phase > 2 ? 1 : 0), tv[1] * (phase > 2 ? 1 : 0) + rv[1] * (phase > 2 ? 1 : 0)];
      const ang = phase > 2 ? Math.atan2(sum[1], sum[0]) + Math.PI / 2 : phase > 1 ? Math.atan2(rv[1], rv[0]) + Math.PI / 2 : 0;
      c.save(); c.translate(x, y); c.rotate(ang); g.rect(-22, -40, 44, 80, { fill: "#1A2A44", stroke: C.ink, w: 4, r: 8 }); c.restore();
      const L = 150;
      if (phase >= 1) g.arrow(x, y, x + tv[0] * L, y + tv[1] * L, { color: "#4FD1FF", w: 5, head: 18, alpha: phase > 2 ? 0.35 : 1 });
      if (phase >= 2) g.arrow(x, y, x + rv[0] * L, y + rv[1] * L, { color: "#FFC24D", w: 5, head: 18, alpha: phase > 2 ? 0.35 : 1 });
      if (phase >= 3) g.arrow(x, y, x + sum[0] * L, y + sum[1] * L, { color: g.acc, w: 8, head: 24, glow: 12 });
    });
  }
  TF.reel({
    id: "swerve-kin", title: "Swerve: every module is a vector sum", topic: "frc", level: 2,
    tags: ["swerve", "kinematics", "drivetrain"], hook: "How swerve modules pick their angle and speed",
    deeper: "Swerve drive inverse kinematics: module states from chassis speeds, desaturation, field-relative driving, and cosine compensation",
    scenes: [
      { say: "Every swerve module answers one question, fifty times a second: which way should I point, and how fast should I spin?", draw: K.title({ kicker: "Drivetrains", title: "Swerve is just vector addition" }) },
      { say: "Start with the translation you want. Every module gets the same arrow.", draw: K.art({ head: "1 · Translate", draw: (g, t, p) => swerveFrame(g, t, p, [0.3, -0.8], 0, 1) }) },
      { say: "Now add rotation. Each module gets an arrow tangent to the robot's center, pointing around the spin.", draw: K.art({ head: "2 · Rotate", draw: (g, t, p) => swerveFrame(g, t, p, [0.3, -0.8], 0.6, 2) }) },
      { say: "Add the two arrows. The sum's direction is the module angle, and its length is the wheel speed. Every corner ends up different.", draw: K.art({ head: "3 · Add them", draw: (g, t, p) => swerveFrame(g, t, p, [0.3, -0.8], 0.6, 3) }) },
      { say: "One catch: if any sum is faster than the motor can go, scale all four down together. That keeps the robot moving the way you asked.", draw: K.formula({ head: "Module velocity", parts: [["vᵢ"], ["="], ["v", "#4FD1FF", "translation"], ["+"], ["ω × rᵢ", "#FFC24D", "rotation"]], note: "WPILib does this in SwerveDriveKinematics, then desaturateWheelSpeeds()." }) },
    ],
  });

  // ===== Feedforward =====
  TF.reel({
    id: "feedforward", title: "Feedforward: kS, kV, kA, kG", topic: "controls", level: 2,
    tags: ["feedforward", "elevator", "arm", "WPILib"], hook: "The four numbers that do most of the control work",
    deeper: "Characterizing an FRC elevator or arm with SysId: kS, kV, kA, kG, and how constant-force springs change kG",
    scenes: [
      { say: "Feedback reacts to error. Feedforward predicts the voltage before any error happens. On a good mechanism it does most of the work.", draw: K.title({ kicker: "Controls", title: "Feedforward does the heavy lifting" }) },
      { say: "Four terms. Static friction, a voltage per unit of speed, a voltage per unit of acceleration, and gravity.", draw: K.formula({ head: "Elevator feedforward", parts: [["V"], ["="], ["kS", "#FF6A6A", "friction"], ["+"], ["kV·v", "#4FD1FF", "speed"], ["+"], ["kA·a", "#FFC24D", "accel"], ["+"], ["kG", "#47D7A6", "gravity"]] }) },
      { say: "kG is the voltage that just holds the carriage still. For an arm, it changes with angle, so it becomes kG times cosine theta.", draw: K.compare({ head: "Gravity term", left: { h: "Elevator", items: ["Constant kG", "Same at every height"] }, right: { h: "Arm", items: ["kG · cos θ", "Max when horizontal", "Zero straight up"] } }) },
      { say: "Your 2025 elevator had constant force springs balancing the second stage. Neutral buoyancy. That pushes kG toward zero, so up and down feel the same to the motor.", draw: K.art({ head: "Neutral buoyancy", draw: (g, t, p) => {
          const y = 900 + Math.sin(t * 1.4) * 150;
          g.rect(360, 520, 30, 760, { fill: C.faint }); g.rect(690, 520, 30, 760, { fill: C.faint });
          g.rect(400, y - 60, 280, 120, { fill: "#1A2A44", stroke: g.acc, w: 4, r: 10 });
          g.arrow(540, y + 60, 540, y + 200, { color: C.bad, w: 6 }); g.text("weight", 560, y + 190, { font: "mono", size: 28, color: C.bad });
          g.line(540, 540, 540, y - 60, { color: "#47D7A6", w: 5 }); g.arrow(470, y - 60, 470, y - 200, { color: "#47D7A6", w: 6 }); g.text("spring", 300, y - 170, { font: "mono", size: 28, color: "#47D7A6" });
          g.label("kG ≈ 0", 540, 1360, { align: "center" });
        } }) },
      { say: "Get these from SysId: it runs the mechanism through ramps and steps, then fits the four numbers. Then P only has to clean up what's left.", draw: K.end({ text: "Measure it with SysId, then tune P", sub: "Feedforward handles the physics. Feedback handles the surprises." }) },
    ],
  });

  // ===== Motion profile =====
  TF.reel({
    id: "trapezoid-profile", title: "Motion profiles: plan the move first", topic: "controls", level: 2,
    tags: ["motion profile", "trapezoid", "elevator"], hook: "Why mechanisms shouldn't chase a step setpoint",
    deeper: "Trapezoidal and exponential motion profiles in WPILib: choosing max velocity and acceleration from motor limits",
    scenes: [
      { say: "If you tell an elevator to jump straight to the top, PID slams full power, then slams the brakes. Profiles fix that.", draw: K.title({ kicker: "Controls", title: "Don't chase a step" }) },
      { say: "A trapezoid profile ramps speed up at a set acceleration, cruises, then ramps down. The velocity plot looks like a trapezoid.", draw: K.chart({ head: "Velocity", xr: [0, 2], yr: [0, 1.2], xl: "time (s)", yl: "speed", series: [{ pts: [[0, 0], [0.5, 1], [1.5, 1], [2, 0]], color: "#4FD1FF", label: "trapezoid" }] }) },
      { say: "Integrate that, and position follows a smooth S curve instead of a jump.", draw: K.chart({ head: "Position", xr: [0, 2], yr: [0, 1.6], xl: "time (s)", yl: "height", series: [{ pts: [[0, 0], [0, 1.5], [2, 1.5]], color: "#4A5D78", label: "step" }, { pts: Array.from({ length: 41 }, (_, i) => { const t = i / 20; const x = t < 0.5 ? t * t : t < 1.5 ? 0.25 + (t - 0.5) : 1.25 + (0.5 - (2 - t) * (2 - t)); return [t, x]; }), color: "#4FD1FF", label: "profiled" }] }) },
      { say: "Pick max acceleration from what the motor can deliver without browning out, and max speed a bit under free speed. Then feed each profile step to your controller.", draw: K.bullets({ head: "Choosing limits", items: [["Max velocity", "about 80% of free speed, leaves headroom"], ["Max acceleration", "stall torque minus gravity, with current limits"], ["Every 20 ms", "controller tracks the next profile point"]] }) },
      { say: "Your elevator hit five feet in under half a second. A profile is how you do that without shaking the robot apart.", draw: K.stat({ kicker: "Your 2025 elevator", value: 5, unit: " ft", dp: 0, label: "in under 0.5 s. That's a hard ramp, so profile it." }) },
    ],
  });

  // ===== Kalman =====
  const kf = (() => {
    const r = TF.rand(42); const pts = []; let x = 0, v = 0.9; let est = 0, P = 1; const Q = 0.002, R = 0.08;
    for (let i = 0; i <= 60; i++) {
      const t = i / 20; x = 0.2 + v * t + 0.25 * Math.sin(t * 2);
      const z = x + (r() - 0.5) * 0.7;
      // predict with constant velocity model
      if (i) { est += 0.9 / 20 + 0.25 * (Math.sin(t * 2) - Math.sin((t - 0.05) * 2)); P += Q; }
      const Kg = P / (P + R); est += Kg * (z - est); P *= 1 - Kg;
      pts.push([t, x, z, est]);
    }
    return pts;
  })();
  TF.reel({
    id: "kalman-45", title: "Kalman filter in 45 seconds", topic: "controls", level: 3,
    tags: ["Kalman", "estimation", "EKF", "ArduPilot"], hook: "Blend a guess with a noisy measurement, optimally",
    deeper: "Kalman filter derivation intuition: covariance, Kalman gain, process vs measurement noise, and how ArduPilot's EKF3 fuses IMU, GPS and baro",
    scenes: [
      { say: "Your drone's flight controller never trusts a single sensor. It runs a Kalman filter. Here's the whole idea.", draw: K.title({ kicker: "Estimation", title: "Kalman filter in 45 seconds" }) },
      { say: "Two sources of truth. A prediction from physics, which drifts. And a measurement, which is noisy.", draw: K.art({ head: "Noisy measurements", draw: (g, t, p) => {
          const m = g.axes(110, 560, 880, 640, { xr: [0, 3], yr: [0, 3.4], xl: "time", yl: "position" });
          const n = Math.floor(kf.length * E.lin(seg(p, 0, 0.8)));
          kf.slice(0, n).forEach((q) => g.circle(m.x(q[0]), m.y(q[2]), 7, { fill: "#FFC24D", alpha: 0.85 }));
          g.plot((x) => 0.2 + 0.9 * x + 0.25 * Math.sin(x * 2), m, 0, 3, { color: C.faint, w: 3, dash: [8, 8] });
        } }) },
      { say: "The filter blends them. The Kalman gain decides how much to trust the new measurement, based on how uncertain each one is.", draw: K.formula({ head: "The update", parts: [["x̂"], ["="], ["x̂ₚ", "#4FD1FF", "prediction"], ["+"], ["K", "#CFE3FF", "gain"], ["(z − x̂ₚ)", "#FFC24D", "surprise"]], note: "K = P / (P + R): big when the prediction is unsure, small when the sensor is noisy." }) },
      { say: "The result tracks the truth better than either source alone. Smooth like the model, anchored like the sensor.", draw: K.art({ head: "Fused estimate", draw: (g, t, p) => {
          const m = g.axes(110, 560, 880, 640, { xr: [0, 3], yr: [0, 3.4], xl: "time", yl: "position" });
          kf.forEach((q) => g.circle(m.x(q[0]), m.y(q[2]), 6, { fill: "#FFC24D", alpha: 0.35 }));
          const n = Math.max(2, Math.floor(kf.length * E.lin(seg(p, 0.05, 0.85))));
          g.poly(kf.slice(0, n).map((q) => [m.x(q[0]), m.y(q[3])]), { stroke: g.acc, w: 7, glow: 14 });
          if (p > 0.85) g.label("estimate", m.x(3) - 10, m.y(kf[60][3]) - 50, { align: "right" });
        } }) },
      { say: "ArduPilot's EKF3 does this with dozens of states at once: attitude, velocity, position, even wind. Your wind data came through it.", draw: K.end({ text: "Trust each sensor by its noise", sub: "Extended Kalman filters linearize around the current estimate so the same trick works for rotations." }) },
    ],
  });

  // ===== Cascade rigging =====
  TF.reel({
    id: "cascade-rig", title: "Cascade vs continuous elevators", topic: "mechanisms", level: 2,
    tags: ["elevator", "rigging", "2025 robot"], hook: "Why one sensor was enough on your cascade",
    deeper: "Elevator rigging in FRC: cascade vs continuous, stage speeds, cable tension, and where to put the sensor",
    scenes: [
      { say: "Your 2025 elevator was a cascade, and that choice is why one laser sensor could track every stage.", draw: K.title({ kicker: "Team 8503 · 2025", title: "Cascade vs continuous" }) },
      { say: "In a cascade, each stage is rigged to the one below it. Stage one moves one x. Stage two moves two x, relative to the ground.", draw: K.art({ head: "Cascade", draw: (g, t, p) => {
          const s = 0.5 - 0.5 * Math.cos(t * 1.6); const base = 1280;
          g.rect(380, base - 700, 320, 700, { stroke: C.faint, w: 6 });
          g.rect(410, base - 700 - 260 * s, 260, 700, { stroke: C.line, w: 5 });
          g.rect(440, base - 700 - 520 * s, 200, 700, { stroke: g.acc, w: 5 });
          g.label("1×", 760, base - 380 - 260 * s, { color: C.line }); g.label("2×", 760, base - 640 - 520 * s, {});
        } }) },
      { say: "In a continuous elevator, one rope runs through all the stages. Stages move in whatever order friction allows, so positions aren't locked together.", draw: K.compare({ head: "Rigging", left: { h: "Cascade", items: ["Stages move in fixed ratio", "Faster top stage", "More cable tension"] }, right: { h: "Continuous", items: ["One rope through all", "Order depends on friction", "Carriage moves first"] } }) },
      { say: "Because cascade stages are locked in ratio, measure stage one and you know the rest. Your design used a single laser sensor for exactly that.", draw: K.formula({ head: "One sensor, every stage", parts: [["hₙ"], ["="], ["n", "#FF8A3D", "stage number"], ["·"], ["h₁", "#4FD1FF", "measured"]], note: "Stage 2 at twice stage 1's travel, relative to the frame." }) },
      { say: "The trade off: the top stage moves at double speed, so the motor sees double the load. Gear for it.", draw: K.end({ text: "Speed doubles, force doubles", sub: "Your constant-force springs helped here by carrying the second stage's weight." }) },
    ],
  });

  // ===== Battery sag =====
  TF.reel({
    id: "battery-sag", title: "Why your robot browns out", topic: "frc", level: 2,
    tags: ["battery", "brownout", "electrical", "Chief Delphi"], hook: "This week's Chief Delphi thread, explained",
    deeper: "FRC battery internal resistance, voltage sag under load, brownout behavior, current limiting and how to test batteries",
    sources: [{ label: "Chief Delphi thread", url: "https://www.chiefdelphi.com/t/significant-battery-voltage-drop-under-load-drops-to-6v/526502" }],
    scenes: [
      { say: "A team on Chief Delphi this week: battery reads 13 volts, then drops to 6 when the robot moves. Here's what's going on.", draw: K.title({ kicker: "Chief Delphi this week", title: "13 volts to 6 under load" }) },
      { say: "A battery acts like a perfect voltage source with a small resistor inside. Current through that resistance steals voltage.", draw: K.formula({ head: "Voltage sag", parts: [["V"], ["="], ["V₀", "#4FD1FF", "open circuit"], ["−"], ["I", "#FFC24D", "current"], ["·"], ["R", "#FF6A6A", "resistance"]] }) },
      { say: "Twenty milliohms sounds tiny. At 300 amps, that's six volts gone. A full drivetrain launch can pull that.", draw: K.chart({ head: "Battery voltage vs current", xr: [0, 400], yr: [4, 13.5], xl: "amps", yl: "volts", series: [{ pts: [[0, 12.9], [400, 12.9 - 400 * 0.012]], color: "#47D7A6", label: "12 mΩ" }, { pts: [[0, 12.9], [400, 12.9 - 400 * 0.022]], color: "#FF6A6A", label: "22 mΩ" }, { pts: [[0, 6.8], [400, 6.8]], color: "#FFC24D", label: "brownout" }] }) },
      { say: "The resistance isn't only the battery. Loose terminals, bad crimps, a tired main breaker, and thin wire all add up.", draw: K.bullets({ head: "Hunt the milliohms", items: [["Battery", "test internal resistance with a battery beak"], ["Terminals + lugs", "tight bolts, proper crimps"], ["Main breaker", "they wear out"], ["Wire gauge", "6 AWG main runs"]] }) },
      { say: "Then cap the draw. Supply current limits on the drive motors keep the robot above brownout, and you barely lose acceleration.", draw: K.end({ text: "Find the resistance, then limit current", sub: "The roboRIO starts shedding outputs around 6.8 V. Stay above it." }) },
    ],
  });

  // ===== Turret gearing =====
  TF.reel({
    id: "turret-ratio", title: "Your 280:11 turret, by the numbers", topic: "frc", level: 2,
    tags: ["turret", "gearing", "2026 robot", "encoder"], hook: "Big ring, tiny pinion, fine aim",
    deeper: "Turret design in FRC: ring gear ratios, encoder resolution, backlash, cable wrap and soft limits",
    scenes: [
      { say: "Your 2026 turret used a 280 tooth ring driven by an 11 tooth pinion. Here's what that ratio buys you.", draw: K.title({ kicker: "Team 4253 · 2026", title: "280 : 11", art: (g, t) => { g.gear(700, 1180, 170, 70, t * 0.03, { stroke: g.acc, depth: 10 }); g.gear(480, 1180, 40, 11, -t * 0.03 * 280 / 11, {}); } }) },
      { say: "280 divided by 11 is about 25 and a half. The pinion spins 25 and a half times for one trip around.", draw: K.stat({ kicker: "Reduction", value: 25.45, unit: " : 1", dp: 2, label: "280 ÷ 11 at the ring gear stage" }) },
      { say: "Flip it around. One pinion turn moves the turret about 14 degrees. With a 2048 count encoder, that's under a hundredth of a degree per count.", draw: K.formula({ head: "Aim resolution", parts: [["360°"], ["/"], ["25.45"], ["/"], ["2048", "#4FD1FF", "counts"], ["≈"], ["0.007°", "#FF8A3D", "per count"]], note: "Way finer than any shooter needs. Backlash, not encoder counts, limits real accuracy." }) },
      { say: "A big ring also spreads the load over many teeth and gives you room for wiring through the middle. Just add a hard stop or cable wrap, because 360 degrees means cables twist.", draw: K.bullets({ head: "Big-ring benefits", items: [["Torque", "high reduction in one stage"], ["Stiffness", "load spread over the ring"], ["Pass-through", "route wires and balls through the center"], ["Watch out", "cable wrap and soft limits"]] }) },
    ],
  });

  // ===== Collision FEA =====
  TF.reel({
    id: "collision-load", title: "The collision load you simulated", topic: "cad", level: 2,
    tags: ["FEA", "Onshape", "impulse", "2026 robot"], hook: "How you picked a force for your drivetrain sim",
    deeper: "Estimating impact loads for FRC drivetrain FEA: impulse-momentum, contact time, safety factors, and validating simulation results",
    scenes: [
      { say: "To lighten your 2026 drivetrain, you simulated a crash: two max weight robots, max speed, a tenth of a second impact. Here's that math.", draw: K.title({ kicker: "Onshape simulation", title: "Sizing a crash load" }) },
      { say: "Impulse equals change in momentum. A 68 kilogram robot at 5 meters per second has 340 kilogram meters per second of momentum.", draw: K.formula({ head: "Impulse–momentum", parts: [["F·Δt"], ["="], ["m", "#5BE0C6", "68 kg"], ["·"], ["Δv", "#FFC24D", "5 m/s"]] }) },
      { say: "Stop it in a tenth of a second and the average force is about 3400 newtons. That's roughly 760 pounds of force.", draw: K.stat({ kicker: "Average impact force", value: 3400, unit: " N", dp: 0, label: "≈ 760 lbf, if it stops in 0.1 s" }) },
      { say: "Contact time is the big uncertainty. Bumpers stretch it out. Halve the time and the force doubles. That's what bumpers are for.", draw: K.chart({ head: "Force vs stopping time", xr: [0.02, 0.2], yr: [0, 18000], xl: "seconds", yl: "newtons", series: [{ pts: Array.from({ length: 40 }, (_, i) => { const t = 0.02 + i * 0.0045; return [t, 340 / t]; }), color: "#5BE0C6", label: "F = 340 / Δt" }] }) },
      { say: "Then the FEA shows where stress concentrates, so you remove material only where the part is loafing. Strength per pound, under a weight limit.", draw: K.end({ text: "Cut metal where stress is low", sub: "Add a safety factor of 1.5 to 2 for fatigue and surprises." }) },
    ],
  });

  // ===== Motor curves =====
  TF.reel({
    id: "motor-curve", title: "Reading a motor curve", topic: "motors", level: 2,
    tags: ["Kraken X60", "BLDC", "torque", "gearing"], hook: "Torque, speed, power, and where to gear",
    deeper: "DC motor curves for FRC: stall torque, free speed, peak power at half speed, current limits, and choosing a gear ratio",
    sources: [{ label: "Chief Delphi: Kraken X60 advice", url: "https://www.chiefdelphi.com/t/kraken-x60-advice/526483" }],
    scenes: [
      { say: "Teams on Chief Delphi are swapping to Kraken X60s this offseason. Before you gear one, learn to read its curve.", draw: K.title({ kicker: "Motors", title: "Reading a motor curve" }) },
      { say: "Torque is highest at stall and falls in a straight line to zero at free speed. A Kraken is about 6000 rpm free.", draw: K.chart({ head: "Torque vs speed", xr: [0, 6000], yr: [0, 8], xl: "rpm", yl: "N·m", series: [{ pts: [[0, 7], [6000, 0]], color: "#FFD166", label: "torque" }] }) },
      { say: "Power is torque times speed, so it peaks at half free speed. But current, and heat, are highest near stall.", draw: K.chart({ head: "Power vs speed", xr: [0, 6000], yr: [0, 1.2], xl: "rpm", yl: "power", series: [{ pts: Array.from({ length: 31 }, (_, i) => { const w = i / 30; return [w * 6000, 4 * w * (1 - w)]; }), color: "#FF8A3D", label: "peak at 50%" }, { pts: [[0, 1.15], [6000, 0.05]], color: "#FF6A6A", label: "current" }] }) },
      { say: "So gear your mechanism to spend its time between about 40 and 80 percent of free speed. Too low and you cook the motor. Too high and you have no torque.", draw: K.bullets({ head: "Gearing rules", items: [["Run at 40–80% free speed", "good power, safe current"], ["Never sit at stall", "that's max heat"], ["Set current limits", "protects motor and battery"]] }) },
    ],
  });

  // ===== AprilTags =====
  TF.reel({
    id: "apriltag-pose", title: "How AprilTags give your robot its position", topic: "frc", level: 3,
    tags: ["vision", "AprilTag", "Limelight", "pose estimation"], hook: "Four corners in, a 3D pose out",
    deeper: "AprilTag pose estimation: decoding, PnP from four corners, pose ambiguity, multi-tag solving and fusing vision with odometry",
    scenes: [
      { say: "Your Limelight sees a black and white square and somehow knows where the robot is on the field. Here's how.", draw: K.title({ kicker: "Vision", title: "Four corners, one pose" }) },
      { say: "First it finds the tag and reads its ID from the bit pattern. The field map says exactly where tag 7 lives.", draw: K.art({ head: "Decode", draw: (g, t, p) => {
          const r = TF.rand(7); const x0 = 340, y0 = 600, s = 400, n = 6, c = s / n;
          g.rect(x0, y0, s, s, { fill: "#0A0F18", stroke: C.ink, w: 6 });
          for (let i = 1; i < n - 1; i++) for (let j = 1; j < n - 1; j++) if (r() > 0.5) g.rect(x0 + i * c, y0 + j * c, c, c, { fill: C.ink, alpha: E.out(seg(p, 0.1 + (i * 4 + j) * 0.02, 0.3 + (i * 4 + j) * 0.02)) });
          if (p > 0.6) g.label("ID 7 → field position known", 540, 1120, { align: "center" });
        } }) },
      { say: "Then the four corners. Where they land in the image, compared to the tag's true size, pins down the camera's position and angle. That's called solving PnP.", draw: K.art({ head: "Perspective-n-Point", draw: (g, t, p) => {
          const k = 0.5 + 0.5 * Math.sin(t * 1.2);
          const q = [[340 + 40 * k, 620], [740 - 20 * k, 650 + 20 * k], [740 - 20 * k, 1010 - 20 * k], [340 + 40 * k, 1040]];
          g.poly(q, { fill: "rgba(159,195,234,0.08)", stroke: C.ink, w: 5, close: true });
          q.forEach(([x, y]) => g.dot(x, y, 12));
          g.circle(540, 1280, 30, { stroke: g.acc, w: 5 }); q.forEach(([x, y]) => g.line(540, 1280, x, y, { color: g.acc, w: 2, alpha: 0.5, dash: [8, 8] }));
        } }) },
      { say: "One tag far away can flip between two answers. Seeing two or more tags at once removes the ambiguity, which is why multi tag mode is so much better.", draw: K.compare({ head: "One tag vs many", left: { h: "Single tag", items: ["Ambiguous at distance", "Noisy rotation"] }, right: { h: "Multi-tag", items: ["One consistent pose", "Much less jitter"] } }) },
      { say: "Finally, fuse it with wheel odometry in a pose estimator. Odometry is smooth but drifts. Vision is jumpy but absolute. Sound familiar? It's a Kalman filter.", draw: K.end({ text: "Odometry + vision = a Kalman filter", sub: "WPILib's SwerveDrivePoseEstimator weighs each by its standard deviation." }) },
    ],
  });

  // ===== Offseason software roundup (news-ish) =====
  TF.reel({
    id: "frc-2027-software", kind: "news", title: "FRC software is moving to 2027", topic: "frc", level: 1, date: "2026-11-28",
    tags: ["WPILib", "SystemCore", "offseason"], hook: "WPILib 2027 ports, new dashboards, a new sim",
    sources: [{ label: "Chief Delphi", url: "https://www.chiefdelphi.com/t/error-with-interpolate-function-in-wpilib-2027/526494" }],
    scenes: [
      { say: "Chief Delphi this week is full of teams porting code to WPILib 2027 and the new SystemCore controller.", draw: K.headline({ tag: "FRC", src: "Chief Delphi", date: "NOV 28", title: "The offseason software scramble" }) },
      { say: "Teams are moving their 2026 code into 2027 projects, and some interpolation code that calculated shooter RPM broke along the way.", draw: K.bullets({ head: "On the forums", items: [["WPILib 2027 ports", "API changes trip up old shooter math"], ["Touchboard 2.5", "driver dashboard with 2027 support"], ["PitBeacon 2027", "customizable pit display"], ["BRX Sim beta", "a student-built FRC simulator"]] }) },
      { say: "If you write any code this offseason, port early. Finding the breaking changes in December beats finding them in week one.", draw: K.end({ text: "Port in December, not week one" }) },
    ],
  });
})();
