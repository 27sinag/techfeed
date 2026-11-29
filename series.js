/* Mini-series: ordered episodes. The ranker unlocks the next episode once you've watched the previous one. */
(function () {
  const S = {
    "Controls 101": ["pid-50", "feedforward", "trapezoid-profile", "kalman-45", "apriltag-pose"],
    "Shop Floor": ["feeds-speeds", "climb-vs-conv", "lathe-css", "waterjet-vs-cnc", "al-6061-bend", "tig-aluminum"],
    "Inside the Chip": ["gpu-vs-cpu", "dram-cell", "x3d-cache", "nand-ssd", "euv"],
    "Keyboards 101": ["switch-curves", "hall-effect", "qmk-tap-hold", "input-latency", "alice-ergo"],
    "AI Under the Hood": ["llm-next-token", "attention", "vla"],
    "Joint Drives": ["planetary", "cycloidal", "harmonic-drive"],
    "Robot Code": ["command-based", "state-machine", "log-replay", "git-robot"],
    "Robot Learning": ["rl-sim2real", "imitation"],
    "Space 101": ["orbit-falling", "rocket-equation", "heat-shield"],
    "Drone Flight": ["quad-yaw", "cascade-pid-drone", "prop-momentum", "fft-notch", "dshot"],
  };
  Object.entries(S).forEach(([name, ids]) => ids.forEach((id, i) => { const r = TF.reels.find((x) => x.id === id); if (r) { r.series = name; r.ep = i + 1; } }));
  TF.seriesList = S;
  // reels built around Sina's own projects get a ranking boost
  TF.personal = new Set(["ackermann", "spindexer-jam", "flywheel-energy", "backlash", "keyboard-ghosting", "drone-wind", "ik-two-link", "cascade-rig", "turret-ratio", "collision-load", "al-6061-bend", "pa6cf-print", "truss-arms", "double-shear", "tapered-rollers", "crossed-roller", "planimeter", "hub-motor", "stepper-vs-servo", "esc-emi", "prop-spacing", "scooter-trail", "ionic-wind", "battery-c-rate", "alice-ergo", "qmk-tap-hold", "opencv-ball", "shooter-interp", "lqr-pendulum", "stewart-ik", "gyro-turret", "fft-notch", "skid-steer", "pack-layout", "drag-fusion", "gimbal-foc", "kicad-keyboard", "cnc-keyboard-case", "torque-vectoring", "waterjet-vs-cnc", "lathe-css", "battery-sag", "feedforward", "sim-pendulum-game", "sim-flywheel", "sim-matrix", "sim-ackermann"]);
})();
