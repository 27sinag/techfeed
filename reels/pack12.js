/* Pack 12: robot software and robot learning */
(function () {
  const { K, E, seg, clamp, lerp, C } = TF;

  TF.reel({
    id: "command-based", title: "Command-based robot code", topic: "software", level: 2,
    tags: ["WPILib", "command-based", "subsystems"], hook: "Subsystems own hardware, commands own behavior",
    deeper: "WPILib command-based programming: subsystems, commands, requirements, triggers, command composition and default commands",
    scenes: [
      { say: "Most FRC teams write robot code in WPILib's command based style. One idea makes it click: subsystems own hardware, commands own behavior.", draw: K.title({ kicker: "Robot code", title: "Command-based" }) },
      { say: "A subsystem wraps a mechanism: the shooter, the turret, the spindexer. Only it talks to those motors.", draw: K.bullets({ head: "Subsystems", items: [["Shooter", "flywheels, hood"], ["Turret", "ring gear motor + encoder"], ["Indexer", "spindexer + rollers"]] }) },
      { say: "A command is an action that requires subsystems: aim, spin up, feed. Two commands can't use the same subsystem at once, so mechanisms never get conflicting orders.", draw: K.code({ head: "Compose behavior", lines: ["shootCmd = Commands.parallel(", "    turret.aimAt(target),", "    shooter.spinUp(rpmFor(dist)))", "  .andThen(indexer.feed())", "  .until(indexer::isEmpty);"], hl: [3] }) },
      { say: "Then buttons and auto routines just schedule commands. Your whole match strategy becomes readable code.", draw: K.end({ text: "Hardware in subsystems, logic in commands" }) },
    ],
  });

  TF.reel({
    id: "state-machine", title: "State machines for mechanisms", topic: "software", level: 2,
    tags: ["state machine", "robot code", "intake"], hook: "How to stop your spindexer from guessing",
    deeper: "Finite state machines for FRC mechanisms: states, transitions, sensors as triggers, jam detection and recovery states",
    scenes: [
      { say: "Your spindexer reversed to clear jams. That logic is cleanest as a state machine: a few named states and clear rules for switching.", draw: K.title({ kicker: "Robot code", title: "State machines" }) },
      { say: "Idle, intaking, indexing, jammed, feeding. Each state sets the motors. Sensor events move you between them.", draw: K.art({ head: "Spindexer states", draw: (g, t, p) => {
          const st = [["IDLE", 200, 640], ["INTAKE", 640, 640], ["INDEX", 640, 960], ["JAMMED", 200, 960], ["FEED", 880, 1220]]; const cur = Math.floor(t * 0.8) % 5;
          const lk = (a, b) => g.arrow(st[a][1] + 90, st[a][2] + 40, st[b][1] + 90, st[b][2] + 40, { color: C.dim, w: 3, head: 16 });
          lk(0, 1); lk(1, 2); lk(2, 3); lk(3, 2); lk(2, 4);
          st.forEach(([n, x, y], i) => { g.rect(x, y, 180, 80, { fill: i === cur ? g.acc + "44" : "#16243A", stroke: i === cur ? g.acc : C.line, w: 3, r: 14 }); g.text(n, x + 90, y + 52, { font: "mono", size: 28, align: "center", color: i === cur ? g.acc : C.ink }); });
          g.text("current spike → JAMMED → reverse", 100, 1360, { font: "mono", size: 28, color: C.dim });
        } }) },
      { say: "Jam detection becomes one rule: if motor current spikes while indexing, go to jammed, reverse for half a second, then go back. No tangled if statements.", draw: K.bullets({ head: "Rules of thumb", items: [["One state at a time", "always know what it's doing"], ["Sensors trigger transitions", "current, beam breaks, timers"], ["Log the state", "replays show what went wrong"]] }) },
      { say: "Named states also make driver feedback easy: light the LEDs by state, and the drive team always knows what the robot thinks.", draw: K.end({ text: "Name the states, write the rules" }) },
    ],
  });

  TF.reel({
    id: "log-replay", title: "Debug matches with log replay", topic: "software", level: 2,
    tags: ["AdvantageKit", "logging", "debugging", "6328"], hook: "Rerun a match on your laptop",
    deeper: "Deterministic log replay in FRC with AdvantageKit: input logging, IO layers, replaying with new code, and AdvantageScope visualization",
    scenes: [
      { say: "Something weird happened in quals 23, and you can't reproduce it. Team 6328 built a tool for exactly this: AdvantageKit.", draw: K.title({ kicker: "Robot code", title: "Replay the match" }) },
      { say: "The idea: log every input the code sees, every sensor reading, every joystick value. Code only touches hardware through a thin I/O layer that can be recorded.", draw: K.bullets({ head: "How it works", items: [["Log all inputs", "sensors, joysticks, vision"], ["IO layer", "real hardware or replayed log"], ["Same code", "runs in both"]] }) },
      { say: "Back at the pits, feed the log into the same code on your laptop. It replays the match exactly, and you can add new logging after the fact.", draw: K.compare({ head: "Normal logs vs replay", left: { h: "Normal", items: ["See what you logged", "Missing the one value you need"] }, right: { h: "Replay", items: ["Rerun the code", "Log anything, afterwards"] } }) },
      { say: "Pair it with AdvantageScope to see the robot's pose, mechanisms and graphs in 3D. Matches become debuggable.", draw: K.end({ text: "Log inputs, replay everything" }) },
    ],
  });

  TF.reel({
    id: "git-robot", title: "Git for robot code in 45 seconds", topic: "software", level: 1,
    tags: ["git", "version control", "robot code"], hook: "Never lose the code that worked in quals",
    deeper: "Version control for FRC: commits, branches, tags for event code, pull requests and a simple team workflow",
    scenes: [
      { say: "It worked in quals. Someone changed it before elims. Nobody knows what. Git fixes this.", draw: K.title({ kicker: "Robot code", title: "Git in 45 seconds" }) },
      { say: "A commit is a saved snapshot with a message. Commit small and often, so every change can be undone on its own.", draw: K.code({ head: "The daily loop", lines: ["git add -A", "git commit -m \"Tune turret kP to 0.8\"", "git push", "", "git tag quals-23-works   # mark known-good code"], hl: [4] }) },
      { say: "Branches let you try risky changes without breaking the main code. Tags mark exact versions, like the code that ran in your best match.", draw: K.bullets({ head: "Three habits", items: [["Commit after every fix", "one change, one message"], ["Branch for experiments", "main stays drivable"], ["Tag event code", "go back in seconds"]] }) },
      { say: "Same habits work for CAD exports and CAM files. Your portfolio site is already on GitHub, so you know half of this.", draw: K.end({ text: "Snapshot, branch, tag" }) },
    ],
  });

  TF.reel({
    id: "rl-sim2real", title: "How robots learn in simulation", topic: "robots", level: 2,
    tags: ["reinforcement learning", "sim-to-real", "humanoids"], hook: "Millions of falls, none of them real",
    deeper: "Reinforcement learning for legged robots: reward design, massively parallel simulation, domain randomization and sim-to-real transfer",
    scenes: [
      { say: "Unitree's kung fu and Atlas's whole body moves come from robots that practiced millions of times, in simulation.", draw: K.title({ kicker: "Robot learning", title: "Learning in simulation" }) },
      { say: "Reinforcement learning: try an action, get a reward or penalty, adjust. Thousands of simulated robots practice in parallel on GPUs.", draw: K.art({ head: "Thousands at once", draw: (g, t, p) => {
          for (let i = 0; i < 48; i++) { const x = 140 + (i % 8) * 110, y = 620 + Math.floor(i / 8) * 110; const fell = ((i * 7 + Math.floor(t * 3)) % 9) === 0; g.line(x, y + 40, x + Math.sin(t * 4 + i) * 12 + (fell ? 30 : 0), y - 20 + (fell ? 40 : 0), { color: fell ? C.bad : g.acc, w: 6 }); g.circle(x + Math.sin(t * 4 + i) * 12 + (fell ? 30 : 0), y - 30 + (fell ? 40 : 0), 10, { fill: fell ? C.bad : C.ink }); }
        } }) },
      { say: "The trick for the real world is domain randomization. Vary mass, friction, motor strength and delays in sim, so the policy learns to handle anything, including reality.", draw: K.bullets({ head: "Domain randomization", items: [["Mass + inertia", "± a lot"], ["Friction", "ice to carpet"], ["Motor strength + delay", "real hardware is messy"]] }) },
      { say: "Your inverted pendulum is a classic first RL problem. Same math, tiny scale.", draw: K.end({ text: "Practice in sim, randomize everything" }) },
    ],
  });

  TF.reel({
    id: "imitation", title: "Teaching robots by showing them", topic: "robots", level: 2,
    tags: ["imitation learning", "teleoperation", "robot data"], hook: "Why startups pay to collect robot demonstrations",
    deeper: "Imitation learning and behavior cloning: teleoperation data collection, policy architectures, generalization and why data is the bottleneck",
    sources: [{ label: "The Robot Report: Humyn Labs raises $47M", url: "https://www.therobotreport.com/humyn-labs-raises-47m-to-collect-real-world-data-for-robotics/" }],
    scenes: [
      { say: "This month a startup called Humyn Labs raised 47 million dollars just to collect real world data for robots. Here's why that data is so valuable.", draw: K.title({ kicker: "Robot learning", title: "Learning from demos" }) },
      { say: "Imitation learning: a human controls the robot through a task many times. A neural network learns to map what the cameras see to what the human did.", draw: K.timeline({ head: "Behavior cloning", items: [["Teleoperate", "human drives the robot"], ["Record", "camera images + joint commands"], ["Train", "network learns image → action"], ["Deploy", "robot repeats the skill"]] }) },
      { say: "Language models trained on the whole internet. There's no internet of robot motions, so companies have to create one, demonstration by demonstration.", draw: K.stat({ kicker: "Raised for robot data", value: 47, unit: "M", fmt: (v) => "$" + Math.round(v), label: "Humyn Labs, to collect real-world robot data" }) },
      { say: "Data, not hardware, is now the bottleneck for general purpose robots.", draw: K.end({ text: "Robots need their own internet" }) },
    ],
  });

  TF.reel({
    id: "vla", title: "Vision-language-action models", topic: "ai", level: 3,
    tags: ["VLA", "robot foundation models", "Figure", "Gemini Robotics"], hook: "LLMs that output motor commands",
    deeper: "Vision-language-action models: tokenizing actions, co-training on web and robot data, fast and slow control loops, and current limits",
    scenes: [
      { say: "Figure's humanoids and Google's robot models share an idea: take a vision language model and teach it to output actions instead of words.", draw: K.title({ kicker: "Robot AI", title: "Vision-language-action" }) },
      { say: "Camera images and an instruction go in, like put the red part in the bin. The model outputs a short sequence of arm and hand motions.", draw: K.compare({ head: "Same model, new output", left: { h: "Chatbot", items: ["Text in", "Text out"] }, right: { h: "VLA", items: ["Images + instruction in", "Joint targets out"] } }) },
      { say: "Big models are slow, so robots split the work: the large model plans a few times a second, and a small fast controller turns that into smooth motor commands hundreds of times a second.", draw: K.bullets({ head: "Two speeds", items: [["Slow brain", "VLA plans, a few Hz"], ["Fast reflexes", "controller tracks, hundreds of Hz"], ["Classic loops", "still at the motors"]] }) },
      { say: "Sound familiar? It's the same cascade as your drone: slow outer loops, fast inner loops.", draw: K.end({ text: "Slow brain, fast reflexes" }) },
    ],
  });

  TF.reel({
    id: "ai-firmware", title: "Claude reverse-engineered a multimeter", topic: "ai", level: 2,
    tags: ["Claude Code", "reverse engineering", "firmware", "EEVblog"], hook: "EEVblog's two-part experiment",
    deeper: "AI-assisted firmware reverse engineering: disassembly, identifying peripherals, and how to verify what an AI tells you about binary code",
    scenes: [
      { say: "Dave from EEVblog asked whether AI could reverse engineer his 121GW multimeter's firmware. In part two, titled success, it did.", draw: K.title({ kicker: "AI × electronics", title: "AI reads firmware" }) },
      { say: "Firmware is just machine code. Reverse engineering means turning those bytes back into understandable logic: which function reads the ADC, which drives the display.", draw: K.timeline({ head: "Reverse engineering", items: [["Dump", "raw bytes from flash"], ["Disassemble", "bytes → instructions"], ["Name things", "find peripherals, strings, functions"], ["Explain", "what the code actually does"]] }) },
      { say: "The tedious part, naming thousands of functions and tracing registers, is where an AI agent helps most. A human still checks the claims against the hardware.", draw: K.end({ text: "AI does the tedium, you verify", sub: "Both EEVblog videos are in the Videos tab." }) },
    ],
  });
})();
