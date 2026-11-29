/* Pack 6: FRC deep cuts and next-build ideas */
(function () {
  const { K, E, seg, clamp, lerp, C } = TF;
  const D2R = Math.PI / 180;

  TF.reel({
    id: "shooter-interp", title: "Shoot from anywhere: lookup tables", topic: "frc", level: 2,
    tags: ["shooter", "interpolation", "WPILib", "2026 robot"], hook: "How a hood and flywheel pick settings for any distance",
    deeper: "Shooter lookup tables in FRC: InterpolatingDoubleTreeMap, collecting data points, shooting on the move, and physics-based alternatives",
    sources: [{ label: "Chief Delphi: interpolate in WPILib 2027", url: "https://www.chiefdelphi.com/t/error-with-interpolate-function-in-wpilib-2027/526494" }],
    scenes: [
      { say: "Your 2026 shooter could score from anywhere on the field. The usual trick behind that isn't physics equations. It's a lookup table.", draw: K.title({ kicker: "Team 4253 · 2026", title: "Shoot from anywhere" }) },
      { say: "Park at a few distances, tune flywheel speed and hood angle until shots go in, and write the pairs down.", draw: K.art({ head: "Measured points", draw: (g, t, p) => {
          const m = g.axes(120, 600, 860, 560, { xr: [1, 6], yr: [2500, 5000], xl: "distance (m)", yl: "rpm" });
          const pts = [[1.5, 2900], [2.5, 3300], [3.5, 3700], [4.5, 4150], [5.5, 4700]];
          pts.forEach(([x, y], i) => g.circle(m.x(x), m.y(y), 14, { fill: g.acc, alpha: E.out(seg(p, i * 0.12, i * 0.12 + 0.15)) }));
        } }) },
      { say: "For any distance in between, draw a straight line between the two nearest points. That's linear interpolation, and WPILib's InterpolatingDoubleTreeMap does it in one call.", draw: K.art({ head: "Interpolate between", draw: (g, t, p) => {
          const m = g.axes(120, 600, 860, 560, { xr: [1, 6], yr: [2500, 5000], xl: "distance (m)", yl: "rpm" });
          const pts = [[1.5, 2900], [2.5, 3300], [3.5, 3700], [4.5, 4150], [5.5, 4700]];
          g.poly(pts.map(([x, y]) => [m.x(x), m.y(y)]), { stroke: g.acc, w: 4, alpha: 0.6 }); pts.forEach(([x, y]) => g.circle(m.x(x), m.y(y), 12, { fill: g.acc }));
          const d = 1.5 + ((t * 0.5) % 4), i = Math.min(3, Math.floor(d - 1.5)); const a = pts[i], b = pts[i + 1], y = a[1] + ((d - a[0]) / (b[0] - a[0])) * (b[1] - a[1]);
          g.circle(m.x(d), m.y(y), 18, { stroke: C.ink, w: 5 }); g.label(d.toFixed(1) + " m → " + Math.round(y) + " rpm", m.x(d), m.y(y) - 60, { align: "center", color: C.ink });
        } }) },
      { say: "Your robot measures distance with vision, looks up both rpm and hood angle, and fires. More data points near the edges of your range make it more accurate.", draw: K.code({ head: "Robot code", lines: ["var rpm = new InterpolatingDoubleTreeMap();", "rpm.put(1.5, 2900.0); rpm.put(2.5, 3300.0);", "rpm.put(3.5, 3700.0); rpm.put(4.5, 4150.0);", "", "double d = vision.getDistanceMeters();", "shooter.setRPM(rpm.get(d));", "hood.setAngle(hood.get(d));"], hl: [5, 6] }) },
      { say: "Teams porting to WPILib 2027 this week hit API changes right here, so check your interpolation code early.", draw: K.end({ text: "Measure, store, interpolate", sub: "Physics models are elegant. Tables tuned on the real field win matches." }) },
    ],
  });

  TF.reel({
    id: "tipping-cg", title: "When does a robot tip over?", topic: "frc", level: 2,
    tags: ["center of mass", "tipping", "elevator", "acceleration"], hook: "Acceleration vs center of gravity height",
    deeper: "Robot tipping analysis: CG height, wheelbase, acceleration limits, and software that limits acceleration based on elevator height",
    sources: [{ label: "Chief Delphi: Center of Mass", url: "https://www.chiefdelphi.com/t/center-of-mass/526452" }],
    scenes: [
      { say: "Raise an elevator, stop hard, and the robot tips. Here's the exact condition, in one line of physics.", draw: K.title({ kicker: "Robot design", title: "When robots tip" }) },
      { say: "Braking pushes the center of mass forward with a force of m times a. Gravity pulls it down with m times g. They pivot around the front wheels.", draw: K.art({ head: "Two forces, one pivot", draw: (g, t, p) => {
          const tilt = Math.max(0, Math.sin(t * 1.5)) * 0.12; const c = g.ctx; c.save(); c.translate(760, 1150); c.rotate(tilt);
          g.rect(-420, -80, 420, 80, { fill: "#1A2A44", stroke: C.line, w: 4, r: 10 }); g.rect(-260, -560, 50, 480, { fill: "rgba(255,138,61,0.25)", stroke: g.acc, w: 3 });
          const cg = [-210, -300]; g.circle(cg[0], cg[1], 22, { fill: C.ink });
          g.arrow(cg[0], cg[1], cg[0] + 160, cg[1], { color: C.bad, w: 6 }); g.arrow(cg[0], cg[1], cg[0], cg[1] + 200, { color: "#4FD1FF", w: 6 });
          c.restore(); g.circle(760, 1150, 14, { fill: C.warn }); g.label("pivot", 820, 1200, { color: C.warn });
        } }) },
      { say: "It tips when the forward moment beats the restoring one. So the max deceleration is g, times the distance to the wheels, divided by the height of the center of mass.", draw: K.formula({ head: "Tip limit", parts: [["a_max"], ["="], ["g"], ["·"], ["d", "#47D7A6", "CG to wheel"], ["/"], ["h", "#FF6A6A", "CG height"]], note: "d = 0.3 m, h = 0.5 m → 5.9 m/s². Raise the CG to 0.8 m → 3.7 m/s²." }) },
      { say: "So smart teams cap drivetrain acceleration based on elevator height. Arm up, drive gentle. Arm down, full send.", draw: K.end({ text: "Limit acceleration by elevator height", sub: "A SlewRateLimiter whose limit is a function of the elevator's position." }) },
    ],
  });

  TF.reel({
    id: "belt-math", title: "Belt drives: the numbers that matter", topic: "mechanisms", level: 2,
    tags: ["belts", "HTD", "pulleys", "pivot"], hook: "Your suggested fix for the elevator pivot, done right",
    deeper: "Timing belt design for FRC: HTD 5mm vs GT2, center distance calculators, tooth engagement, tensioning, and belt width vs load",
    scenes: [
      { say: "You said next time you'd drive the elevator pivot with belts instead of gears. Here's what to get right.", draw: K.title({ kicker: "Mechanism design", title: "Belt drive basics" }) },
      { say: "Ratio is just tooth count, like gears. A 12 tooth pulley driving a 60 tooth pulley is 5 to 1.", draw: K.art({ head: "Ratio = teeth ratio", draw: (g, t, p) => {
          const a = t * 2; g.gear(300, 880, 70, 12, a, {}); g.gear(720, 880, 240, 60, -a * 12 / 60 * -1, { stroke: g.acc });
          g.line(300, 810, 720, 640, { color: C.ink, w: 8 }); g.line(300, 950, 720, 1120, { color: C.ink, w: 8 });
          g.label("12T", 300, 1060, { color: C.ink, align: "center" }); g.label("60T  →  5 : 1", 720, 1210, { align: "center" });
        } }) },
      { say: "Belts come in fixed lengths, so center distance isn't free. Use a belt calculator, then design the plates around the exact center distance it gives.", draw: K.bullets({ head: "Rules of thumb", items: [["Fixed belt lengths", "pick the belt, then the center distance"], ["6+ teeth engaged", "on the small pulley, or it skips"], ["Width = load", "HTD 5 mm: 9 mm or 15 mm wide"], ["Plan a tensioner", "your arm's bearing idlers worked"]] }) },
      { say: "The win over gears: teeth are always loaded on one side by tension, so there's almost no backlash, and wear just stretches the belt, which a tensioner takes up.", draw: K.end({ text: "Tension kills backlash" }) },
    ],
  });

  TF.reel({
    id: "compliant-wheels", title: "Why intakes use squishy wheels", topic: "mechanisms", level: 1,
    tags: ["intake", "compliant wheels", "durometer"], hook: "Compliance grabs game pieces you didn't line up perfectly",
    deeper: "Designing FRC intakes: compliant wheel durometers, compression, roller spacing, surface speed and over-the-bumper geometry",
    scenes: [
      { say: "Almost every great FRC intake uses squishy compliant wheels. Here's why rigid rollers lose.", draw: K.title({ kicker: "Intakes", title: "Squish wins" }) },
      { say: "A rigid roller touches a ball at one point. A compliant wheel wraps around it, so the contact patch, and the grip, is much bigger.", draw: K.compare({ head: "Contact", left: { h: "Rigid", items: ["One small contact point", "Slips on misalignment"] }, right: { h: "Compliant", items: ["Wraps the piece", "Forgives bad angles"] } }) },
      { say: "Durometer is the softness rating. Lower numbers squish more. Teams usually pick something in the 30A to 45A range and compress the piece a bit.", draw: K.stat({ kicker: "Typical compression", value: 0.5, unit: " in", dp: 1, label: "of squeeze on a ball, a starting point to test" }) },
      { say: "Also: run the intake surface faster than your drivetrain, so it grabs pieces even while you're driving into them. Touch it, own it.", draw: K.end({ text: "Intake faster than you drive", sub: "Surface speed of about 1.5 to 2 times drive speed is a common target." }) },
    ],
  });

  TF.reel({
    id: "odometry-drift", title: "Odometry: knowing where you are, blind", topic: "controls", level: 2,
    tags: ["odometry", "swerve", "gyro", "localization"], hook: "Why every robot slowly gets lost",
    deeper: "Swerve odometry: integrating module states, gyro fusion, wheel slip, tread wear, and correcting drift with vision",
    scenes: [
      { say: "In autonomous, your robot knows where it is without looking. That's odometry, and it's always slowly wrong.", draw: K.title({ kicker: "Controls", title: "Dead reckoning" }) },
      { say: "Every 20 milliseconds, add up how far each wheel moved, rotate by the gyro heading, and add it to the last position.", draw: K.art({ head: "Add up small steps", draw: (g, t, p) => {
          const n = Math.floor(60 * seg(p, 0, 0.9)); let x = 200, y = 1150, h = -Math.PI / 2; const tp = [[x, y]], op = [[x, y]]; let ox = x, oy = y, oh = h;
          for (let i = 0; i < n; i++) { h += 0.04; x += Math.cos(h) * 14; y += Math.sin(h) * 14; tp.push([x, y]); oh += 0.042; ox += Math.cos(oh) * 14.3; oy += Math.sin(oh) * 14.3; op.push([ox, oy]); }
          g.poly(tp, { stroke: C.line, w: 5 }); g.poly(op, { stroke: g.acc, w: 5, dash: [12, 8] });
          if (p > 0.8) { g.label("true path", 420, 600, { color: C.line }); g.label("odometry", 760, 700, {}); }
        } }) },
      { say: "Small errors add up: wheels slip, tread wears so the wheel radius shrinks, and the gyro drifts. After a full match the estimate can be off by a lot.", draw: K.bullets({ head: "Where drift comes from", items: [["Wheel slip", "hard acceleration and collisions"], ["Tread wear", "radius changes, distance scales wrong"], ["Gyro drift", "heading error bends the path"]] }) },
      { say: "Fix: correct it with something absolute, like AprilTags. Odometry for smoothness, vision to snap back to the truth.", draw: K.end({ text: "Integrate, then correct", sub: "Measure your wheel radius every event. Tread wear is real." }) },
    ],
  });

  TF.reel({
    id: "path-following", title: "How auto paths actually get followed", topic: "controls", level: 2,
    tags: ["PathPlanner", "Choreo", "trajectory", "autonomous"], hook: "Feedforward from the path, feedback on the error",
    deeper: "Holonomic trajectory following: time-parameterized paths, feedforward chassis speeds, PID on pose error, and tuning",
    scenes: [
      { say: "PathPlanner and Choreo draw the path. But how does the robot actually stay on it? Two layers.", draw: K.title({ kicker: "Autonomous", title: "Following a path" }) },
      { say: "Layer one: the path is time stamped. At every moment it says where to be and how fast to move. The robot just plays that speed. That's feedforward.", draw: K.art({ head: "Play the speeds", draw: (g, t, p) => {
          const P = (u) => [180 + u * 720, 1100 - Math.sin(u * Math.PI) * 420]; const pts = []; for (let i = 0; i <= 40; i++) pts.push(P(i / 40));
          g.poly(pts, { stroke: C.line, w: 5, dash: [10, 8] }); const u = (t * 0.25) % 1, q = P(u), q2 = P(Math.min(1, u + 0.02));
          g.rect(q[0] - 40, q[1] - 40, 80, 80, { fill: "rgba(79,209,255,0.25)", stroke: g.acc, w: 4, r: 10 }); g.arrow(q[0], q[1], q[0] + (q2[0] - q[0]) * 6, q[1] + (q2[1] - q[1]) * 6, { color: g.acc, w: 5 });
        } }) },
      { say: "Layer two: the robot compares where it is to where the path says, and PID pushes it back. Small error, small correction.", draw: K.formula({ head: "Holonomic controller", parts: [["v"], ["="], ["v_path", "#4FD1FF", "feedforward"], ["+"], ["kP·(x_path − x)", "#FFC24D", "correction"]] }) },
      { say: "If you tune well, P stays small, because the feedforward does the work. Same lesson as your elevator: predict first, correct second.", draw: K.end({ text: "Predict first, correct second" }) },
    ],
  });

  TF.reel({
    id: "breakers-wire", title: "Breakers and wire gauge on an FRC bot", topic: "frc", level: 1,
    tags: ["electrical", "breakers", "AWG", "Limelight"], hook: "Why a 40 A breaker gets 12 AWG",
    deeper: "FRC power distribution: breaker sizing, wire gauge vs current, voltage drop, and powering coprocessors and cameras",
    sources: [{ label: "Chief Delphi: Limelight 4 power", url: "https://www.chiefdelphi.com/t/limelight-4-power-supply-with-pdp-1-0/526468" }],
    scenes: [
      { say: "A team on Chief Delphi asked how to power a Limelight 4 from an old PDP. The answer comes down to one rule: the breaker protects the wire.", draw: K.title({ kicker: "FRC electrical", title: "The breaker protects the wire" }) },
      { say: "A breaker trips before the wire gets hot enough to melt insulation. Thicker wire, lower gauge number, can carry more.", draw: K.compare({ head: "Typical pairings", left: { h: "40 A", items: ["12 AWG or thicker", "Drive and big motors"] }, right: { h: "5–20 A", items: ["18–22 AWG OK", "Sensors, cameras, small loads"] } }) },
      { say: "Small devices like cameras want small breakers on thin wire, so a fault trips fast instead of cooking the camera.", draw: K.bullets({ head: "Rules", items: [["Never upsize the breaker", "without upsizing the wire"], ["Short runs", "less voltage drop"], ["Ferrules on stranded wire", "clean, tight terminals"]] }) },
      { say: "And thicker, shorter wire also means less voltage drop, which keeps you farther from brownout. Wiring is a performance upgrade.", draw: K.end({ text: "Wire gauge is a performance spec" }) },
    ],
  });

  TF.reel({
    id: "gear-stages", title: "Why gearboxes have stages", topic: "mechanisms", level: 1,
    tags: ["gearbox", "gear ratio", "go-kart"], hook: "You can't do 25:1 in one step",
    deeper: "Multi-stage gear reduction design: minimum pinion teeth, stage ratios, efficiency losses, and planetary vs spur stages",
    scenes: [
      { say: "Your tank drive go kart used a custom 5 to 1 gearbox. Your turret was over 25 to 1. Why do big reductions need multiple stages?", draw: K.title({ kicker: "Mechanisms", title: "Why gearboxes stack" }) },
      { say: "Pinions can't get much smaller than about 10 or 12 teeth before teeth get weak. So one stage tops out around 5 to 7 to 1 before the big gear gets huge.", draw: K.stat({ kicker: "Practical single stage", value: 7, unit: " : 1", dp: 0, label: "before the output gear gets enormous" }) },
      { say: "Stack stages and the ratios multiply. Three times four is twelve. Three stages of five is 125.", draw: K.formula({ head: "Stages multiply", parts: [["R"], ["="], ["R₁", "#FF8A3D"], ["×"], ["R₂", "#4FD1FF"], ["×"], ["R₃", "#47D7A6"]], note: "Each spur stage costs about 2–5% efficiency." }) },
      { say: "Your turret did it in one big stage only because the output is the whole turret ring. That's the exception that proves the rule.", draw: K.end({ text: "Multiply small ratios" }) },
    ],
  });

  TF.reel({
    id: "elevator-ratio", title: "Gearing an elevator", topic: "mechanisms", level: 2,
    tags: ["elevator", "gear ratio", "motor sizing"], hook: "From motor torque to lift force",
    deeper: "Elevator gearing: drum or sprocket radius, required force including acceleration, motor stall torque, current and speed trade-offs",
    scenes: [
      { say: "How do you pick an elevator gear ratio? Start from force, work back to the motor.", draw: K.title({ kicker: "Mechanism design", title: "Gearing an elevator" }) },
      { say: "Force needed is weight plus mass times acceleration. A 9 kilogram carriage accelerating at 10 meters per second squared needs about 180 newtons.", draw: K.formula({ head: "Force", parts: [["F"], ["="], ["m", "#FF8A3D", "9 kg"], ["·"], ["(g + a)", "#4FD1FF", "9.8 + 10"]], note: "≈ 178 N. Springs that cancel weight cut this in half." }) },
      { say: "Torque at the drum is force times radius. On a 1 inch radius pulley, that's about 4.5 newton meters at the output.", draw: K.formula({ head: "Output torque", parts: [["τ"], ["="], ["F", "#FF8A3D", "178 N"], ["·"], ["r", "#4FD1FF", "0.0254 m"]], note: "≈ 4.5 N·m" }) },
      { say: "Pick the ratio so the motor makes that torque at only about a third of its stall torque. That leaves speed on the table and keeps current sane.", draw: K.end({ text: "Size for a third of stall", sub: "Then check top speed: free speed ÷ ratio × circumference." }) },
    ],
  });

  TF.reel({
    id: "lqr-pendulum", title: "Your pendulum's next upgrade: LQR", topic: "controls", level: 3,
    tags: ["LQR", "inverted pendulum", "state space"], hook: "Optimal gains for balancing",
    deeper: "Linear quadratic regulator for a cart-pole: state-space model, Q and R weighting, solving the Riccati equation, and swing-up plus balance",
    scenes: [
      { say: "When you rebuild the inverted pendulum with a stronger motor, try LQR instead of hand tuned PID. It's built for exactly this.", draw: K.title({ kicker: "Inverted pendulum", title: "Try LQR" }) },
      { say: "A balancing pendulum has four states: cart position, cart speed, angle and angular speed. PID only looks at one error at a time.", draw: K.bullets({ head: "Four states", items: [["x", "cart position"], ["ẋ", "cart velocity"], ["θ", "pendulum angle"], ["θ̇", "angular velocity"]] }) },
      { say: "LQR finds the best gains for all four at once. You choose how much you care about each error versus how much motor effort you'll spend.", draw: K.formula({ head: "Minimize", parts: [["J"], ["="], ["∫"], ["xᵀQx", "#4FD1FF", "error cost"], ["+"], ["uᵀRu", "#FFC24D", "effort cost"]], note: "Big Q: fight error hard. Big R: go easy on the motor." }) },
      { say: "Out comes one gain per state, and the control is just their weighted sum. In Python, it's a single call to solve the Riccati equation.", draw: K.code({ head: "Python", lines: ["import numpy as np, scipy.linalg as la", "P = la.solve_continuous_are(A, B, Q, R)", "K = np.linalg.inv(R) @ B.T @ P", "", "u = -K @ state   # every loop"], hl: [4] }) },
    ],
  });

  TF.reel({
    id: "stewart-ik", title: "Why your ball balancer had easy IK", topic: "robots", level: 2,
    tags: ["parallel robot", "ball balancer", "inverse kinematics"], hook: "Parallel robots flip the hard and easy parts",
    deeper: "Serial vs parallel manipulators: closed-form inverse kinematics, forward kinematics difficulty, stiffness, and workspace",
    scenes: [
      { say: "Your 5 DOF arm made inverse kinematics hard. Your ball balancing platform made it easy. That's not luck. It's serial versus parallel.", draw: K.title({ kicker: "Ball balancer vs arm", title: "Serial vs parallel" }) },
      { say: "A serial arm stacks joints in a chain. Errors and weight add up down the chain, and IK means solving everything together.", draw: K.compare({ head: "Two robot families", left: { h: "Serial arm", items: ["Joints in a chain", "Big workspace", "Hard IK, easy FK"] }, right: { h: "Parallel platform", items: ["Legs side by side", "Stiff, fast, small", "Easy IK, hard FK"] } }) },
      { say: "On a parallel platform, pick the tilt you want, and each leg's angle comes from its own small triangle. Every leg is solved independently.", draw: K.art({ head: "Each leg on its own", draw: (g, t, p) => {
          const tilt = Math.sin(t * 1.3) * 0.18; const cx = 540, cy = 760;
          const ends = [-1, 0, 1].map((k) => [cx + k * 280, cy + Math.sin(tilt) * k * 280]);
          g.line(ends[0][0], ends[0][1], ends[2][0], ends[2][1], { color: g.acc, w: 16 }); g.circle(cx, cy - 50 + tilt * 120, 40, { fill: "#FF8A3D" });
          ends.forEach(([x, y], i) => { const bx = x, by = 1180; const mx = bx - 120, my = (by + y) / 2 + 40; g.line(bx, by, mx, my, { color: C.line, w: 10 }); g.line(mx, my, x, y, { color: C.ink, w: 6 }); g.rect(bx - 40, by, 80, 50, { fill: "#1A2A44", stroke: C.line, w: 3 }); });
        } }) },
      { say: "The trade off flips for forward kinematics, but you rarely need that. Next version: faster servos, and the IK is already done.", draw: K.end({ text: "Parallel: easy IK, fast and stiff", sub: "Flight simulators and fine-positioning stages use the same idea." }) },
    ],
  });
})();
