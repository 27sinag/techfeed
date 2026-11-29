/* Pack 10: joint drives and next builds */
(function () {
  const { K, E, seg, clamp, lerp, C } = TF;

  TF.reel({
    id: "planetary", title: "How a planetary gearbox works", topic: "mechanisms", level: 2,
    tags: ["planetary", "gearbox", "MAXPlanetary", "ratio"], hook: "Sun, planets, ring, and one formula",
    deeper: "Planetary gear trains: ratio formulas for each fixed member, load sharing across planets, stacking stages, and FRC planetary gearboxes",
    scenes: [
      { say: "Most FRC motors bolt to a planetary gearbox. It packs a big reduction into a short, round package. Here's how.", draw: K.title({ kicker: "Mechanisms", title: "Planetary gearboxes" }) },
      { say: "A sun gear in the middle, planets around it, and a ring gear with teeth on the inside. Hold the ring still, drive the sun, and the planet carrier turns slowly.", draw: K.art({ head: "Sun, planets, ring", draw: (g, t, p) => {
          const a = t * 1.2, S = 16, R = 48, P = 16, cx = 540, cy = 880, rs = 90, rp = 90, rr = 270;
          g.gear(cx, cy, rr, R, 0, { stroke: C.line, fill: "rgba(0,0,0,0)" }); g.gear(cx, cy, rs, S, a, { stroke: g.acc });
          const car = a * S / (S + R); for (let i = 0; i < 3; i++) { const b = car + (i * Math.PI * 2) / 3; const px = cx + Math.cos(b) * (rs + rp), py = cy + Math.sin(b) * (rs + rp); g.gear(px, py, rp, P, -a * S / P + b, { stroke: "#4FD1FF" }); g.line(cx, cy, px, py, { color: C.warn, w: 6, alpha: 0.7 }); }
        } }) },
      { say: "With the ring fixed, the ratio is one plus ring teeth over sun teeth. A 48 tooth ring and 16 tooth sun gives 4 to 1.", draw: K.formula({ head: "Ring fixed", parts: [["ratio"], ["="], ["1"], ["+"], ["R", "#9FC3EA", "ring teeth"], ["/"], ["S", "#FF8A3D", "sun teeth"]], note: "48 / 16 + 1 = 4 : 1" }) },
      { say: "Three planets share the load, so it's compact and strong. Stack stages for 16, 64, or more.", draw: K.end({ text: "Compact, shared load, stackable" }) },
    ],
  });

  TF.reel({
    id: "cycloidal", title: "Cycloidal drives: big ratio, no backlash", topic: "mechanisms", level: 3,
    tags: ["cycloidal", "robot arm", "reducer", "3D printing"], hook: "A great upgrade for your arm's joints",
    deeper: "Cycloidal reducers: lobe and pin counts, eccentric input, output pins, backlash and shock load, and designing printable ones",
    scenes: [
      { say: "Your arm used belts and steppers. Hobby robot arms are now switching to 3D printed cycloidal drives. Here's the trick.", draw: K.title({ kicker: "Robot arm upgrade", title: "Cycloidal drives" }) },
      { say: "A lobed disc sits on an eccentric shaft, inside a ring of pins. Each input turn, the disc wobbles around and rolls back by just one lobe.", draw: K.art({ head: "Wobble and roll", draw: (g, t, p) => {
          const a = t * 2, N = 11, cx = 540, cy = 880, e = 24; const ex = cx + Math.cos(a) * e, ey = cy + Math.sin(a) * e; const rot = -a / N;
          for (let i = 0; i < N + 1; i++) { const b = (i / (N + 1)) * Math.PI * 2; g.circle(cx + Math.cos(b) * 300, cy + Math.sin(b) * 300, 24, { fill: "#1A2A44", stroke: C.line, w: 4 }); }
          const pts = []; for (let i = 0; i <= 200; i++) { const b = (i / 200) * Math.PI * 2; const r = 262 + 26 * Math.cos(N * b); pts.push([ex + Math.cos(b + rot) * r, ey + Math.sin(b + rot) * r]); }
          g.poly(pts, { stroke: g.acc, w: 6, close: true, fill: "rgba(255,138,61,0.08)" }); g.circle(ex, ey, 40, { stroke: C.ink, w: 4 }); g.line(ex, ey, ex + Math.cos(rot) * 160, ey + Math.sin(rot) * 160, { color: C.ink, w: 5 });
        } }) },
      { say: "With 11 lobes and 12 pins, that's 11 to 1 in one stage. Many teeth share the load at once, so it handles shock and has almost no backlash.", draw: K.formula({ head: "Ratio", parts: [["ratio"], ["="], ["lobes", "#FF8A3D"], ["/"], ["(pins − lobes)", "#9FC3EA"]], note: "11 lobes, 12 pins → 11 : 1" }) },
      { say: "Print it in PA6 CF, run it off a stepper, and your arm gets torque without the belt stretch. A great next iteration.", draw: K.end({ text: "Many teeth engaged, almost zero slop" }) },
    ],
  });

  TF.reel({
    id: "harmonic-drive", title: "Harmonic drives: gears that flex", topic: "mechanisms", level: 3,
    tags: ["strain wave", "harmonic drive", "robot joints"], hook: "100:1 in a pancake, zero backlash",
    deeper: "Strain wave gearing: wave generator, flexspline and circular spline, tooth difference, torsional stiffness and why cobots use them",
    scenes: [
      { say: "Industrial robot wrists and space rovers use a gear that flexes on purpose. It's called a harmonic drive, or strain wave gear.", draw: K.title({ kicker: "Robot joints", title: "Gears that flex" }) },
      { say: "An oval wave generator spins inside a thin flexible gear, bending it into an oval. Its teeth mesh with a rigid ring at two spots.", draw: K.art({ head: "Oval inside a ring", draw: (g, t, p) => {
          const a = t * 1.5, cx = 540, cy = 880; g.circle(cx, cy, 300, { stroke: C.line, w: 8 });
          const pts = []; for (let i = 0; i <= 120; i++) { const b = (i / 120) * Math.PI * 2; const r = 270 + 22 * Math.cos(2 * (b - a)); pts.push([cx + Math.cos(b) * r, cy + Math.sin(b) * r]); }
          g.poly(pts, { stroke: g.acc, w: 6, close: true }); g.circle(cx + Math.cos(a) * 285, cy + Math.sin(a) * 285, 14, { fill: C.warn }); g.circle(cx - Math.cos(a) * 285, cy - Math.sin(a) * 285, 14, { fill: C.warn });
          const ell = []; for (let i = 0; i <= 60; i++) { const b = (i / 60) * Math.PI * 2; ell.push([cx + Math.cos(b) * 230 * Math.cos(a) - Math.sin(b) * 180 * Math.sin(a), cy + Math.cos(b) * 230 * Math.sin(a) + Math.sin(b) * 180 * Math.cos(a)]); } g.poly(ell, { stroke: C.ink, w: 4, close: true });
        } }) },
      { say: "The flexible gear has two fewer teeth than the ring. Each full spin of the oval, it walks back just two teeth. With 200 teeth, that's 100 to 1.", draw: K.formula({ head: "Ratio", parts: [["ratio"], ["="], ["N_flex", "#FF8A3D", "200"], ["/"], ["(N_ring − N_flex)", "#9FC3EA", "2"]], note: "= 100 : 1 in one thin stage" }) },
      { say: "Zero backlash and huge ratios in a flat package. The downsides: cost and some springiness. That's why cobot joints use them, and FRC doesn't.", draw: K.end({ text: "Flex to reduce" }) },
    ],
  });

  TF.reel({
    id: "drag-fusion", title: "ArduPilot can already estimate wind", topic: "drones", level: 3,
    tags: ["ArduPilot", "EKF3", "wind estimation", "drag fusion"], hook: "Built-in tool for your research",
    deeper: "ArduPilot EKF3 multirotor drag fusion: ballistic and momentum drag coefficients, how to tune them from logs, and comparing with an anemometer",
    sources: [{ label: "ArduPilot docs: Windspeed Estimation", url: "https://ardupilot.org/copter/docs/airspeed-estimation.html" }],
    scenes: [
      { say: "Your research estimated wind from drone tilt in post processing. ArduPilot's EKF3 can estimate wind in flight, using the same idea.", draw: K.title({ kicker: "Wind-sensing drone · next step", title: "Wind, estimated live" }) },
      { say: "It's called drag fusion. The filter models body drag as a function of airspeed, and compares predicted drag to what the accelerometers feel.", draw: K.bullets({ head: "Drag fusion", items: [["Ballistic coefficients", "body drag in X and Y"], ["Momentum drag", "props dragging air sideways"], ["EKF3 fuses it", "wind becomes an estimated state"]] }) },
      { say: "You tune those coefficients from a log, just like you calibrated against your Trisonica anemometer. Then wind shows up live in the telemetry.", draw: K.timeline({ head: "How you'd try it", items: [["1", "fly a calm-day log"], ["2", "fit drag coefficients"], ["3", "enable drag fusion"], ["4", "compare to the anemometer"]] }) },
      { say: "That's a direct path from your published method to a real-time instrument. Check the ArduPilot docs linked in the source.", draw: K.end({ text: "From post-processing to real time" }) },
    ],
  });

  TF.reel({
    id: "gimbal-foc", title: "A faster ball balancer: gimbal motors", topic: "robots", level: 2,
    tags: ["SimpleFOC", "gimbal motor", "ball balancer", "BLDC"], hook: "Swap slow servos for direct-drive brushless",
    deeper: "Using gimbal BLDC motors with SimpleFOC for direct-drive balancing robots: current control, encoders, and update rates",
    scenes: [
      { say: "Your ball balancer's servos couldn't react fast enough. There's a classic fix: direct drive gimbal motors with field oriented control.", draw: K.title({ kicker: "Ball balancer v2", title: "Gimbal motors" }) },
      { say: "Hobby servos have an internal gearbox and a slow position loop you can't touch. Gimbal motors are brushless, with no gearbox, so you command torque directly.", draw: K.compare({ head: "Servo vs gimbal BLDC", left: { h: "Hobby servo", items: ["Gearbox backlash", "Internal slow loop", "Position only"] }, right: { h: "Gimbal BLDC + FOC", items: ["Direct drive", "Your loop, kHz", "Torque control"] } }) },
      { say: "The open source SimpleFOC library runs field oriented control on an Arduino class board with a magnetic encoder. People build balancing cubes and platforms with it.", draw: K.bullets({ head: "Parts list", items: [["3 gimbal motors", "low-kV, direct drive"], ["Magnetic encoders", "on each motor"], ["FOC driver + SimpleFOC", "torque mode"], ["Your OpenCV pipeline", "unchanged"]] }) },
      { say: "Your vision and IK are already done. Faster actuators are the last missing piece.", draw: K.end({ text: "Fix the slowest link" }) },
    ],
  });

  TF.reel({
    id: "kicad-keyboard", title: "Design your own keyboard PCB", topic: "keyboards", level: 2,
    tags: ["KiCad", "PCB", "QMK", "RP2040"], hook: "Your Alice, without the hand wiring",
    deeper: "Designing a mechanical keyboard PCB in KiCad: matrix schematic, diodes, RP2040 or Pro Micro, USB-C, footprints, and ordering",
    scenes: [
      { say: "You hand wired your Alice with diodes and a Pro Micro. The natural next build is designing that matrix as a real PCB.", draw: K.title({ kicker: "Keyboard v2", title: "Design the PCB" }) },
      { say: "In KiCad, draw the schematic: each switch with its diode, rows and columns, and a microcontroller. Same matrix you already understand.", draw: K.timeline({ head: "The workflow", items: [["Schematic", "switches + diodes in a matrix"], ["Footprints", "switch sockets, diodes, MCU, USB-C"], ["Layout", "place keys at Alice angles"], ["Route", "rows on one side, columns on the other"], ["Order", "gerbers to a fab"]] }) },
      { say: "Pick an RP2040 instead of a Pro Micro: more pins, so your two missing macro columns fit, and QMK supports it.", draw: K.compare({ head: "Your MCU options", left: { h: "Pro Micro", items: ["18 usable pins", "Ran out last time"] }, right: { h: "RP2040", items: ["~26 GPIO", "USB-C friendly", "QMK supported"] } }) },
      { say: "Boards cost a few dollars each from a fab house. Your Illustrator plates already have the switch positions.", draw: K.end({ text: "Your matrix, in copper" }) },
    ],
  });

  TF.reel({
    id: "cnc-keyboard-case", title: "CNC a keyboard case", topic: "keyboards", level: 2,
    tags: ["CNC", "keyboard case", "CAM", "aluminum"], hook: "Your two hobbies, one project",
    deeper: "Machining a keyboard case: stock choice, pocketing strategy, fixturing thin walls, finishing passes, anodizing and mounting styles",
    scenes: [
      { say: "hipyo tech tried to CNC a keyboard. You write CAM and run a 4 axis mill. You could do it better.", draw: K.title({ kicker: "Keyboards × machining", title: "CNC your case" }) },
      { say: "Start from a solid aluminum block. Rough out the big pocket with an adaptive path, then finish the walls and floor in light passes.", draw: K.bullets({ head: "Toolpath plan", items: [["Face + profile", "square the block"], ["Adaptive rough", "big pocket, fast"], ["Finish walls", "light radial step"], ["Chamfer edges", "small chamfer mill"]] }) },
      { say: "The hard part is fixturing. Once the pocket is cut, the walls get thin and want to chatter. Leave tabs or use a vacuum or soft-jaw fixture.", draw: K.compare({ head: "Thin-wall tricks", left: { h: "Problem", items: ["Walls ring", "Part shifts"] }, right: { h: "Fix", items: ["Finish walls last", "Soft jaws", "Lighter cuts"] } }) },
      { say: "Then anodize it, add a gasket mount, and you've got a board most people pay hundreds of dollars for.", draw: K.end({ text: "Machined, anodized, yours" }) },
    ],
  });

  TF.reel({
    id: "torque-vectoring", title: "Four hub motors, four brains", topic: "vehicles", level: 3,
    tags: ["torque vectoring", "electronic differential", "dune buggy", "Raspberry Pi"], hook: "What your buggy can do that gas cars can't",
    deeper: "Electronic differentials and torque vectoring for 4WD hub-motor vehicles: wheel speed targets from Ackermann geometry, traction control and yaw control",
    scenes: [
      { say: "Your dune buggy has four 5 kilowatt hub motors, each with its own battery, all controlled by a Raspberry Pi. That's a torque vectoring platform.", draw: K.title({ kicker: "Dune buggy", title: "Torque vectoring" }) },
      { say: "In a turn, each wheel travels a different circle. The outer wheels must spin faster. A software differential computes each wheel's target speed from the steering angle.", draw: K.formula({ head: "Wheel speed in a turn", parts: [["vᵢ"], ["="], ["ω", "#FFC24D", "yaw rate"], ["·"], ["Rᵢ", "#4FD1FF", "wheel's turn radius"]], note: "Same turning center as the Ackermann reel." }) },
      { say: "Go further: push more torque to the outside wheels and the buggy rotates into the turn. Cut torque on a spinning wheel and you have traction control.", draw: K.bullets({ head: "What software unlocks", items: [["Electronic differential", "no scrub in turns"], ["Torque vectoring", "sharper turn-in"], ["Traction control", "cut power when a wheel spins"]] }) },
      { say: "Put the fast loops on motor controllers or a microcontroller, and let the Pi plan. And watch those four batteries balance.", draw: K.end({ text: "Steer with torque, not just wheels" }) },
    ],
  });
})();
