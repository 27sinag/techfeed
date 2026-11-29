/* Pack 7: the physics and math under Sina's builds */
(function () {
  const { K, E, seg, clamp, lerp, C } = TF;

  TF.reel({
    id: "ring-vs-disc", title: "Put flywheel mass at the rim", topic: "physics", level: 2,
    tags: ["moment of inertia", "flywheel", "shooter"], hook: "Same mass, twice the stored energy",
    deeper: "Moment of inertia for rings, discs and spoked flywheels, and how to maximize stored energy per gram in an FRC shooter",
    scenes: [
      { say: "Two flywheels, same mass, same size, same speed. One stores twice the energy. The difference is where the mass sits.", draw: K.title({ kicker: "Shooter physics", title: "Mass at the rim" }) },
      { say: "Moment of inertia adds up each bit of mass times its distance from the axle, squared. Mass far out counts way more.", draw: K.formula({ head: "Moment of inertia", parts: [["I"], ["="], ["Σ"], ["m", "#9EE6FF", "each bit"], ["·"], ["r²", "#FF8A3D", "distance²"]] }) },
      { say: "A solid disc is one half m r squared. A thin ring is the full m r squared. Same mass, double the inertia, double the energy.", draw: K.art({ head: "Disc vs ring", draw: (g, t, p) => {
          const a = t * 3; g.circle(300, 860, 180, { fill: "rgba(158,230,255,0.25)", stroke: C.line, w: 4 }); g.line(300, 860, 300 + Math.cos(a) * 180, 860 + Math.sin(a) * 180, { color: C.ink, w: 4 });
          g.circle(780, 860, 180, { stroke: g.acc, w: 34 }); g.line(780, 860, 780 + Math.cos(a) * 180, 860 + Math.sin(a) * 180, { color: C.ink, w: 4 });
          g.text("½ m r²", 300, 1130, { font: "display", size: 64, weight: 800, align: "center" }); g.text("m r²", 780, 1130, { font: "display", size: 64, weight: 800, align: "center", color: g.acc });
        } }) },
      { say: "That's why good shooter flywheels are spoked or pocketed in the middle with a thick rim. Every gram near the axle is mostly wasted weight.", draw: K.end({ text: "Pocket the middle, keep the rim", sub: "Steve Mould's 'which disc spins longer' short shows the same thing." }) },
    ],
  });

  TF.reel({
    id: "flywheel-burst", title: "How fast before a flywheel explodes?", topic: "physics", level: 2,
    tags: ["hoop stress", "flywheel", "safety"], hook: "Rim speed sets the limit, not rpm",
    deeper: "Hoop stress in rotating rings and discs, burst speed by material, and why 3D-printed flywheels need extra margin",
    scenes: [
      { say: "Spin anything fast enough and it flies apart. For a thin rim, the limit depends on rim speed and material, not size.", draw: K.title({ kicker: "Safety", title: "Burst speed" }) },
      { say: "Stress in a spinning ring is density times rim speed squared. Double the speed, four times the stress.", draw: K.formula({ head: "Hoop stress", parts: [["σ"], ["="], ["ρ", "#9EE6FF", "density"], ["·"], ["v²", "#FF6A6A", "rim speed²"]] }) },
      { say: "For 6061 aluminum, that limit is around 320 meters per second at the rim. Your 4 inch wheels at 6000 rpm run about 32. Ten times below.", draw: K.compare({ head: "Your shooter vs the limit", left: { h: "Your wheels", items: ["≈ 32 m/s rim", "≈ 3 MPa stress"] }, right: { h: "6061 limit", items: ["≈ 320 m/s rim", "≈ 276 MPa yield"] }, verdict: "Huge margin. Real failures start at cracks and bolt holes." }) },
      { say: "Printed flywheels are different. Layer lines are weak spots, so give them a big margin and keep them behind a guard.", draw: K.end({ text: "Margin lives at the rim", sub: "Inspect for cracks near holes. That's where real failures begin." }) },
    ],
  });

  TF.reel({
    id: "gyro-turret", title: "Your turret fights the flywheel", topic: "physics", level: 3,
    tags: ["gyroscope", "precession", "turret", "2026 robot"], hook: "Turning a spinning wheel twists the mount",
    deeper: "Gyroscopic torque on turreted shooters: τ = I·ω·Ω, bearing loads, and why it matters for turret and hood design",
    scenes: [
      { say: "Your turret swings a shooter with two heavy flywheels spinning at 6000 rpm. Every turret move makes the flywheels push back sideways. Gyroscopic torque.", draw: K.title({ kicker: "Team 4253 · 2026", title: "Gyroscopic torque" }) },
      { say: "Turn the axis of a spinning wheel, and it twists at right angles to the turn. The size is inertia, times spin speed, times turn rate.", draw: K.formula({ head: "Gyroscopic torque", parts: [["τ"], ["="], ["I", "#9EE6FF", "flywheel"], ["·"], ["ω", "#FF8A3D", "spin"], ["·"], ["Ω", "#47D7A6", "turret rate"]] }) },
      { say: "Plug in about 0.0023 kilogram meters squared, 628 radians per second, and a turret turning 3 radians per second. That's over 4 newton meters twisting the shooter mount.", draw: K.stat({ kicker: "Twist on the mount", value: 4.4, unit: " N·m", dp: 1, label: "from turning the turret while the flywheels spin" }) },
      { say: "It doesn't fight the turret motor. It twists perpendicular, loading the turret bearing and hood pivot. Stiff mounts and a good bearing keep aim steady during fast swings.", draw: K.end({ text: "Spin + swing = sideways twist", sub: "Same effect lets a drone yaw by speeding up two of its props." }) },
    ],
  });

  TF.reel({
    id: "fft-notch", title: "How ArduPilot hears your props", topic: "drones", level: 3,
    tags: ["FFT", "vibration", "notch filter", "ArduPilot"], hook: "Fourier transforms, inside a flight controller",
    deeper: "Fourier transforms of IMU data, motor-noise harmonics, ArduPilot's harmonic notch filter and in-flight FFT",
    scenes: [
      { say: "Your drone's IMU doesn't just feel motion. It feels the props buzzing hundreds of times a second. ArduPilot can find that buzz and cancel it.", draw: K.title({ kicker: "Drone tuning", title: "Hearing the props" }) },
      { say: "Any signal can be built from sine waves. A Fourier transform splits it back into them, showing how strong each frequency is.", draw: K.art({ head: "Time → frequency", draw: (g, t, p) => {
          const m = g.axes(110, 560, 860, 260, { xr: [0, 1], yr: [-2, 2] });
          g.plot((x) => 0.6 * Math.sin(x * 12 + t) + 0.9 * Math.sin(x * 140 + t * 5) + 0.3 * Math.sin(x * 280), m, 0, 1, { color: C.line, w: 3, n: 500 });
          const f = g.axes(110, 940, 860, 300, { xr: [0, 400], yr: [0, 1], xl: "Hz" });
          [[20, 0.55], [180, 0.95], [360, 0.35]].forEach(([hz, a], i) => { const k = E.out(seg(p, 0.3 + i * 0.12, 0.5 + i * 0.12)); g.rect(f.x(hz) - 14, f.y(a * k), 28, f.y(0) - f.y(a * k), { fill: i === 1 ? g.acc : C.line }); });
          if (p > 0.7) g.label("prop noise", f.x(180), f.y(0.95) - 40, { align: "center" });
        } }) },
      { say: "Prop noise shows up as a sharp spike, plus harmonics at double and triple. A notch filter deletes exactly those frequencies and leaves the real motion.", draw: K.bullets({ head: "Harmonic notch", items: [["Track motor speed", "noise frequency follows rpm"], ["Notch the spike", "and its harmonics"], ["Keep the motion", "real flight is low frequency"]] }) },
      { say: "Cleaner gyro data means you can tune the rate controller harder without oscillation. Mount the flight controller soft, and filter the rest.", draw: K.end({ text: "Find the buzz, notch it out" }) },
    ],
  });

  TF.reel({
    id: "resonance-chatter", title: "Resonance and machining chatter", topic: "making", level: 2,
    tags: ["vibration", "chatter", "natural frequency", "CNC"], hook: "Why a cut suddenly screams",
    deeper: "Natural frequency, damping, regenerative chatter in milling, stability lobes, and practical fixes: stickout, rpm, engagement",
    scenes: [
      { say: "A cut is going fine, then it starts screaming and leaves a wavy finish. That's chatter, and it's resonance.", draw: K.title({ kicker: "Machining", title: "Why cuts scream" }) },
      { say: "Every structure has a natural frequency where it loves to vibrate. Stiffer means higher, heavier means lower.", draw: K.formula({ head: "Natural frequency", parts: [["f"], ["="], ["1/2π"], ["·"], ["√(k / m)", "#FF6B4A", "stiffness / mass"]] }) },
      { say: "In milling, each tooth leaves a slightly wavy surface. The next tooth hits those waves, and if the timing lines up, the vibration grows on itself.", draw: K.art({ head: "Regenerative chatter", draw: (g, t, p) => {
          const m = g.axes(110, 640, 860, 420, { xr: [0, 1], yr: [-1.5, 1.5] }); const grow = 0.1 + 1.2 * seg(p, 0.1, 0.9);
          g.plot((x) => Math.sin(x * 40 + t * 6) * grow * x, m, 0, 1, { color: g.acc, w: 5, n: 400 });
          if (p > 0.8) g.label("vibration feeds itself", 540, 1170, { align: "center", color: C.bad });
        } }) },
      { say: "Fixes: shorten tool stickout to raise stiffness, change rpm to break the timing, or take a lighter cut. Sometimes faster is quieter.", draw: K.bullets({ head: "Kill chatter", items: [["Less stickout", "stiffness grows fast as length drops"], ["Change rpm", "up or down 10–20%"], ["Lighter engagement", "or a variable-pitch endmill"]] }) },
    ],
  });

  TF.reel({
    id: "bolt-preload", title: "What torquing a bolt actually does", topic: "mechanisms", level: 2,
    tags: ["bolts", "preload", "torque"], hook: "Torque is just a way to stretch the bolt",
    deeper: "Bolt preload from torque, the nut factor, joint stiffness, why preloaded joints resist fatigue, and threadlocker vs preload",
    scenes: [
      { say: "When you torque a bolt, you're not just tightening it. You're stretching it like a stiff spring, so it clamps the joint.", draw: K.title({ kicker: "Fasteners", title: "Torque is stretch" }) },
      { say: "Preload is roughly torque divided by the nut factor times diameter. For a dry steel bolt, the nut factor is about 0.2.", draw: K.formula({ head: "Preload", parts: [["F"], ["≈"], ["T", "#FF8A3D", "torque"], ["/"], ["(K·d)", "#4FD1FF", "0.2 × diameter"]] }) },
      { say: "An M8 at 25 newton meters clamps with about 15,600 newtons. That's over a ton and a half of squeeze from a hand wrench.", draw: K.stat({ kicker: "M8 at 25 N·m", value: 15600, unit: " N", dp: 0, label: "≈ 3,500 lbf of clamping" }) },
      { say: "Most torque goes into friction, not stretch. Oil the threads and the same torque gives much more preload. So follow the spec for lubed or dry.", draw: K.end({ text: "Preload stops loosening", sub: "A clamped joint never lets the bolt see the full load swing. That's what beats vibration." }) },
    ],
  });

  TF.reel({
    id: "shrink-fit", title: "Heat it, drop it in, it's stuck forever", topic: "making", level: 1,
    tags: ["thermal expansion", "press fit", "bearings"], hook: "Shrink fits, with real numbers",
    deeper: "Interference and shrink fits: thermal expansion coefficients, fit classes for bearings, and press vs shrink assembly",
    scenes: [
      { say: "Machinists install bearings by heating the housing or freezing the shaft. A few hundredths of a millimeter makes a permanent fit.", draw: K.title({ kicker: "Machining", title: "Shrink fits" }) },
      { say: "Metals grow when heated. Aluminum grows about 23 millionths of its size per degree Celsius.", draw: K.formula({ head: "Thermal growth", parts: [["ΔD"], ["="], ["α", "#FF6B4A", "23 µm/m·°C"], ["·"], ["D", "#4FD1FF", "size"], ["·"], ["ΔT", "#FFC24D", "heat"]] }) },
      { say: "Heat a 30 millimeter aluminum bore by 100 degrees and it grows about 0.07 millimeters. Enough to slide a bearing in that wouldn't fit cold.", draw: K.stat({ kicker: "30 mm bore, +100 °C", value: 0.069, unit: " mm", dp: 3, label: "of growth. Bearing drops in, then locks as it cools." }) },
      { say: "Your arm's bearing seats work the same way. Design the bore slightly small, warm the part, press or drop the bearing in.", draw: K.end({ text: "Grow it, drop it, lock it" }) },
    ],
  });

  TF.reel({
    id: "skid-steer", title: "Why your tank-drive kart hated turning", topic: "vehicles", level: 2,
    tags: ["skid steer", "tank drive", "omni wheels", "go-kart"], hook: "Turning a tank means dragging wheels sideways",
    deeper: "Skid steering mechanics: scrub torque, wheelbase-to-track ratio, drop-center drivetrains, omni wheels and why FRC moved to swerve",
    scenes: [
      { say: "Your tank drive go kart turned badly, so you added omni wheels. Here's the physics of why tank drives fight turning.", draw: K.title({ kicker: "Tank-drive go-kart", title: "Why tanks hate turning" }) },
      { say: "A tank turns by spinning one side faster. But wheels can only roll forward, so to rotate, some wheels get dragged sideways across the ground.", draw: K.art({ head: "Sideways scrub", draw: (g, t, p) => {
          const a = t * 0.6; const c = g.ctx; c.save(); c.translate(540, 880); c.rotate(a);
          g.rect(-200, -260, 400, 520, { fill: "rgba(255,194,77,0.08)", stroke: C.line, w: 4, r: 20 });
          [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([x, y]) => { g.rect(x * 200 - 26, y * 180 - 60, 52, 120, { fill: "#1A2A44", stroke: C.ink, w: 4, r: 8 }); g.arrow(x * 200, y * 180, x * 200 + y * 90, y * 180 - x * 0, { color: C.bad, w: 5, head: 16 }); });
          c.restore(); g.label("wheels dragged sideways", 540, 1260, { align: "center", color: C.bad });
        } }) },
      { say: "The longer the wheelbase compared to the track width, the more sideways drag. Long, narrow tanks barely turn at all.", draw: K.bullets({ head: "What helps", items: [["Shorter wheelbase", "less lever for scrub"], ["Drop the center wheels", "so corners lift a bit"], ["Omni wheels at the ends", "rollers slide sideways freely"]] }) },
      { say: "Omni wheels have rollers around the rim, so sideways slipping costs almost nothing. That's exactly why your fix worked.", draw: K.end({ text: "Let the wheels slide sideways", sub: "FRC teams used drop-center 6-wheel tank drives for years before swerve took over." }) },
    ],
  });

  TF.reel({
    id: "prop-momentum", title: "Why bigger props are more efficient", topic: "drones", level: 3,
    tags: ["propeller", "momentum theory", "efficiency", "disk loading"], hook: "Move more air, more slowly",
    deeper: "Actuator disk momentum theory: induced velocity, ideal hover power, disk loading and why helicopters have huge rotors",
    scenes: [
      { say: "Helicopters have giant rotors and drones have small props. One of them is far more efficient at hovering. Momentum theory says why.", draw: K.title({ kicker: "Drone physics", title: "Big props win hover" }) },
      { say: "Thrust comes from pushing air down. You can push a little air fast, or a lot of air slowly. Same thrust either way.", draw: K.compare({ head: "Same thrust", left: { h: "Small prop", items: ["Little air", "Shoved fast", "More power"] }, right: { h: "Big prop", items: ["Lots of air", "Pushed gently", "Less power"] } }) },
      { say: "But the energy left in that air goes as speed squared. Fast air wastes more. So ideal hover power drops as rotor area grows.", draw: K.formula({ head: "Ideal hover power", parts: [["P"], ["="], ["T^1.5", "#7CC8FF", "thrust"], ["/"], ["√(2ρA)", "#FF8A3D", "rotor area"]], note: "Double the prop area → about 29% less power for the same thrust." }) },
      { say: "That's why your 7 inch props were a good choice for long flights, and why racing quads use tiny props: they trade efficiency for snappy response.", draw: K.end({ text: "Move more air, slower" }) },
    ],
  });

  TF.reel({
    id: "eigenvectors", title: "Eigenvectors: the directions that only stretch", topic: "math", level: 3,
    tags: ["linear algebra", "eigenvectors", "vibration modes"], hook: "And why engineers care",
    deeper: "Eigenvalues and eigenvectors with engineering uses: vibration mode shapes, principal stresses, principal axes of inertia, and stability of control systems",
    scenes: [
      { say: "A matrix transforms every vector, usually rotating and stretching it. But a few special directions only get stretched. Those are eigenvectors.", draw: K.title({ kicker: "Math behind engineering", title: "Eigenvectors" }) },
      { say: "Watch: most arrows get knocked off their line. The highlighted ones stay on their own line, just scaled. The scale factor is the eigenvalue.", draw: K.art({ head: "Stays on its line", draw: (g, t, p) => {
          const k = E.inOut(seg(p, 0.1, 0.7)); const A = [[1 + 0.6 * k, 0.5 * k], [0.5 * k, 1 - 0.2 * k]]; const cx = 540, cy = 880, s = 160;
          for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; const v = [Math.cos(a), Math.sin(a)]; const w = [A[0][0] * v[0] + A[0][1] * v[1], A[1][0] * v[0] + A[1][1] * v[1]];
            const eig = i === 2 || i === 10 || i === 6 || i === 14; g.arrow(cx, cy, cx + w[0] * s * 1.6, cy - w[1] * s * 1.6, { color: eig ? g.acc : C.line, w: eig ? 6 : 3, head: 14, alpha: eig ? 1 : 0.6 }); }
        } }) },
      { say: "Engineers use this everywhere. In vibration, eigenvectors are mode shapes, the patterns a structure naturally wobbles in.", draw: K.bullets({ head: "Where they show up", items: [["Vibration", "mode shapes and natural frequencies"], ["Stress", "principal stress directions"], ["Rotation", "principal axes of inertia"], ["Controls", "eigenvalues say if a loop is stable"]] }) },
      { say: "Your LQR controller? It works by moving the closed loop eigenvalues somewhere stable. It's eigenvectors all the way down.", draw: K.end({ text: "Find the directions that only stretch" }) },
    ],
  });

  TF.reel({
    id: "brazil-nut", title: "Why big balls rise when you shake", topic: "physics", level: 2,
    tags: ["granular", "segregation", "spindexer"], hook: "The Brazil nut effect",
    deeper: "Granular segregation: the Brazil nut effect, convection in vibrated granular beds, and what it means for hoppers and indexers",
    scenes: [
      { say: "Shake a can of mixed nuts and the big Brazil nuts end up on top. Granular materials sort themselves. Steve Mould has a great video on it in the Videos tab.", draw: K.title({ kicker: "Granular physics", title: "The Brazil nut effect" }) },
      { say: "Each shake lifts everything a little. Small pieces fall into the gaps under the big one before it can settle back. Over many shakes, the big one ratchets up.", draw: K.art({ head: "Ratcheting up", draw: (g, t, p) => {
          const r = TF.rand(5); const up = 300 * E.lin(seg(p, 0, 1)); g.rect(250, 560, 580, 700, { stroke: C.line, w: 5, r: 10 });
          for (let i = 0; i < 120; i++) { const x = 280 + r() * 520, y = 600 + r() * 640 + Math.sin(t * 20 + i) * 4; g.circle(x, y, 14, { fill: C.dim, alpha: 0.6 }); }
          g.circle(540, 1150 - up, 70, { fill: "#C9A26B", stroke: C.ink, w: 4 });
        } }) },
      { say: "There's also convection: grains rise in the middle and sink along the walls, and big pieces can't fit down the narrow wall stream, so they stay on top.", draw: K.bullets({ head: "Two mechanisms", items: [["Void filling", "small grains slip under big ones"], ["Convection", "up the middle, down the walls"]] }) },
      { say: "For an indexer, shaking helps unjam but also sorts. If game pieces differ in size or condition, agitation can change which one comes out next.", draw: K.end({ text: "Shaking sorts as well as unjams" }) },
    ],
  });

  TF.reel({
    id: "rotation-matrix", title: "How a robot arm composes rotations", topic: "math", level: 3,
    tags: ["rotation matrix", "kinematics", "robot arm", "tool frame"], hook: "Your XYZ tool-frame visualizer, explained",
    deeper: "Rotation matrices and homogeneous transforms for robot arms: Denavit–Hartenberg parameters and computing forward kinematics",
    scenes: [
      { say: "You replaced your arm's gripper with an XYZ tool frame visualizer. That little set of arrows is exactly what forward kinematics computes.", draw: K.title({ kicker: "5-DOF robot arm", title: "Stacking rotations" }) },
      { say: "Each joint rotates everything after it. A rotation is a 3 by 3 matrix, and its columns are where the X, Y and Z arrows end up.", draw: K.art({ head: "Columns are arrows", draw: (g, t, p) => {
          const a = t * 0.8; const o = [540, 880]; const R = (v) => [v[0] * Math.cos(a) - v[1] * Math.sin(a) * 0.5, v[1] * 0.9 + v[0] * Math.sin(a) * 0.4];
          [[1, 0, "#FF6A6A", "X"], [0, -1, "#47D7A6", "Y"], [-0.6, 0.5, "#4FD1FF", "Z"]].forEach(([x, y, col, l]) => { const v = R([x * 250, y * 250]); g.arrow(o[0], o[1], o[0] + v[0], o[1] + v[1], { color: col, w: 8, head: 24 }); g.text(l, o[0] + v[0] * 1.15, o[1] + v[1] * 1.15, { font: "display", size: 48, weight: 800, color: col, align: "center" }); });
        } }) },
      { say: "Chain the joints by multiplying their matrices in order, base to tip. The product tells you exactly how the tool is oriented.", draw: K.formula({ head: "Forward kinematics", parts: [["T_tool"], ["="], ["T₁", "#FF6A6A"], ["T₂", "#FFC24D"], ["T₃", "#47D7A6"], ["T₄", "#4FD1FF"], ["T₅", "#B79CFF"]], note: "Each T holds a rotation and a translation: a 4×4 homogeneous transform." }) },
      { say: "Order matters. Rotate then move is not move then rotate. Matrix multiplication isn't commutative, and neither are robot arms.", draw: K.end({ text: "Order matters", sub: "That's why your visualizer is the best debugging tool for IK." }) },
    ],
  });
})();
