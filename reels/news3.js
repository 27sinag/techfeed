/* News pack 3: Nov 27–29, 2026. Facts only from the linked source blurbs. */
(function () {
  const { K, E, seg, C } = TF;
  const MON = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
  const lab = (d) => MON[+d.slice(5, 7) - 1] + " " + +d.slice(8, 10);
  function N(o) {
    const scenes = o.s.map((x, i) => (i === 0 && typeof x[1] !== "function" ? { say: x[0], draw: K.headline({ tag: o.tag || "NEWS", src: o.src, date: lab(o.date), title: x[1] || o.title, art: o.art }) } : { say: x[0], draw: x[1] }));
    return TF.reel({ id: o.id, kind: "news", title: o.title, topic: o.topic, date: o.date, sources: [{ label: o.src, url: o.url }], tags: o.tags || [], hook: o.hook || "", q: o.q || 0.7, scenes });
  }

  N({ id: "n-ram-relief", topic: "computers", tag: "HARDWARE", title: "RAM prices may ease by 2028", src: "Tom's Hardware", date: "2026-11-29",
    url: "https://www.tomshardware.com/pc-components/dram/memory-shortage-could-ease-years-earlier-than-ram-makers-claim-trendforce-says-ram-pricing-will-stabilize-in-2027-and-drop-in-2028", hook: "TrendForce's forecast for PC builders",
    s: [["Some good news for PC builders. Market research firm TrendForce says RAM prices should stabilize in 2027 and start dropping in 2028."],
        ["That's years earlier than some memory makers have suggested. The shortage came from AI data centers buying up DRAM.", K.timeline({ head: "TrendForce's outlook", items: [["2026", "AI demand squeezes supply"], ["2027", "prices stabilize"], ["2028", "prices start to drop"]] })],
        ["If you're planning a build, the forecast says waiting helps, but not soon. Buy what you need now, and upgrade RAM later, since it's the easiest part to swap.", K.end({ text: "Buy enough now, upgrade later" })]] });

  N({ id: "n-ohalo", topic: "space", tag: "SPACE", title: "NASA's new space farm heads to the ISS", src: "Engadget", date: "2026-11-29",
    url: "https://www.engadget.com/2330042/nasa-is-sending-a-first-of-its-kind-space-crop-growing-system-to-the-iss/", hook: "Ohalo III, a crop production rig",
    s: [["NASA is sending a first of its kind crop production system called Ohalo III to the International Space Station for testing."],
        ["Growing food in orbit is an engineering problem: water doesn't drip, air doesn't rise when it's warm, and roots don't know which way is down.", K.bullets({ head: "Why it's hard", items: [["No convection", "warm air doesn't rise, so fans move it"], ["Water floats", "it clings to roots and surfaces"], ["No 'down'", "roots and shoots need cues"]] })],
        ["Long missions to the Moon and Mars need food that grows on board. This test is a step toward that.", K.end({ text: "Farming without gravity" })]] });

  N({ id: "n-ev1", topic: "vehicles", tag: "EV HISTORY", title: "Someone restored a GM EV1", src: "Hackaday", date: "2026-11-28",
    url: "https://hackaday.com/2026/11/28/who-resurrected-the-electric-car/", hook: "The 1990s EV that almost vanished",
    s: [["Hackaday covered a restored GM EV1, the 1990s electric car that's become a legend."],
        ["GM leased the EV1 in the late 1990s, then took most of them back and crushed them. Only a handful survive, which makes a working one rare.", K.timeline({ head: "The EV1", items: [["1996", "GM leases the EV1"], ["Early 2000s", "most cars recalled and crushed"], ["2026", "a restored one runs again"]] })],
        ["It was a touchstone for aerodynamics and efficiency long before Tesla. Restoring one means rebuilding power electronics that no one makes anymore.", K.end({ text: "The EV before EVs", sub: "Old power electronics are the hard part of any EV restoration." })]] });

  N({ id: "n-cargo-ship", topic: "vehicles", tag: "EV", title: "A cargo ship with a 23.5 MWh battery", src: "Electrek", date: "2026-11-27",
    url: "https://electrek.co/2026/11/27/worlds-largest-electric-bulk-cargo-shop-packs-massive-23-5-mwh-battery/", hook: "The world's largest electric bulk carrier",
    s: [["The new BRF Froan is the world's largest electric bulk cargo ship, with a 23.5 megawatt hour battery."],
        ["That's roughly the energy of three hundred typical electric car packs, or about 33 thousand of your scooter packs.", K.stat({ kicker: "Battery size", value: 23.5, unit: " MWh", dp: 1, label: "≈ 300 car packs, or ≈ 33,000 of your 720 Wh scooter packs" })],
        ["Ships run fixed routes with long docking stops, which makes them good candidates for big batteries and fast charging in port.", K.end({ text: "Predictable routes, giant packs" })]] });

  N({ id: "n-prevost", topic: "vehicles", tag: "EV", title: "Prevost's first electric coach bus", src: "Electrek", date: "2026-11-27",
    url: "https://electrek.co/2026/11/27/prevost-h3-45-electric-coach-540-kwh-mcs/", hook: "540 kWh, 600 hp, megawatt charging",
    s: [["Prevost, owned by Volvo Group, unveiled the H3-45 Electric, its first battery electric motorcoach."],
        ["It carries a 540 kilowatt hour battery, two motors making 450 kilowatts, about 600 horsepower, and supports both CCS1 and the new megawatt charging standard.", K.bullets({ head: "The specs", items: [["540 kWh", "Volvo battery"], ["450 kW", "≈ 600 hp from two motors"], ["CCS1 + MCS", "MCS is the megawatt charging standard"]] })],
        ["Megawatt charging is the key for heavy vehicles: at one megawatt, half an hour adds about 500 kilowatt hours.", K.formula({ head: "Charge energy", parts: [["E"], ["="], ["P", "#FFC24D", "1 MW"], ["×"], ["t", "#4FD1FF", "0.5 h"], ["="], ["500 kWh", "#FF8A3D"]], note: "Real sessions taper near full, so a little less in practice." })]] });

  N({ id: "n-volvo-a40", topic: "vehicles", tag: "EV", title: "40-ton electric haul trucks go to work", src: "Electrek", date: "2026-11-27",
    url: "https://electrek.co/2026/11/27/volvo-a40-electric-articulated-haul-trucks-get-to-work-in-the-uk/", hook: "Volvo's A40 Electric reaches UK customers",
    s: [["Volvo's A40 Electric, the first all electric 40 ton class articulated haul truck in series production, has reached its first customers in the UK."],
        ["Articulated haulers pivot in the middle to steer. With electric drive, each axle can get its own motor, and braking downhill recovers energy.", K.bullets({ head: "Why electric fits", items: [["Regen downhill", "loaded trucks descend a lot"], ["Instant torque", "climbing out of pits"], ["Short routes", "return to charge often"]] })],
        ["Same ideas as your dune buggy's four hub motors, scaled up to 40 tons.", K.end({ text: "Your buggy, at 40 tons" })]] });

  N({ id: "n-cybertruck-end", topic: "vehicles", tag: "EV", title: "Cybertruck ends, used prices rise", src: "Electrek", date: "2026-11-27",
    url: "https://electrek.co/2026/11/27/used-cybertruck-prices-jump-after-tesla-kills-it/", hook: "Up 10–15% in a month",
    s: [["Tesla announced it would end Cybertruck production. In the month since, used Cybertruck prices rose 10 to 15 percent, according to listing data."],
        ["One New Jersey dealer is asking over 150 thousand dollars for a used one. Scarcity moves prices fast.", K.stat({ kicker: "Used price change", value: 15, unit: "%", dp: 0, label: "10–15% in a month, per CarGurus and Visor listing data" })],
        ["The Cybertruck's stainless steel body made it unusual to manufacture: hard to stamp, so the design used flat panels and folds.", K.end({ text: "A truck shaped by its material" })]] });

  N({ id: "n-ehair", topic: "electronics", tag: "WEARABLES", title: "Hair dye that reads brain signals", src: "Tom's Hardware", date: "2026-11-29",
    url: "https://www.tomshardware.com/peripherals/wearable-tech/hair-dye-that-turns-your-head-into-a-brain-computer-interface-ehair-coats-strands-in-conductive-polymers-to-amplify-eeg-signals-without-surgery", hook: "eHAIR coats hair in conductive polymers",
    s: [["Researchers are working on eHAIR, a coating that turns hair from a barrier into a conductive interface for reading brain signals."],
        ["EEG measures tiny voltages on the scalp, millionths of a volt. Hair normally blocks electrodes. Coating strands with conductive polymers could help carry the signal out.", K.stat({ kicker: "EEG signal size", value: 50, unit: " µV", dp: 0, label: "typical scale: microvolts, so noise matters" })],
        ["Same challenge as your drone's compass: tiny signals, lots of noise. Good shielding and filtering decide everything.", K.end({ text: "Tiny signals, big noise" })]] });

  N({ id: "n-deepfake-pin", topic: "electronics", tag: "GADGETS", title: "A light-code pin to fight deepfakes", src: "Tom's Hardware", date: "2026-11-29",
    url: "https://www.tomshardware.com/peripherals/wearable-tech/usd120-wearable-led-pin-acts-as-a-watermark-for-humans-to-fight-deepfakes-esp32-s3-powered-protector-flashes-secret-time-synced-light-codes-every-second", hook: "An ESP32-S3 pin that flashes secret codes",
    s: [["A 120 dollar pin called the Protector aims to be a watermark for humans in video."],
        ["It's an ESP32 S3 with an LED matrix that flashes secret, time synced light codes every second. Real footage contains the right codes. Fakes would have to reproduce them.", K.bullets({ head: "How it works", items: [["ESP32-S3", "a microcontroller you could program"], ["LED matrix", "shows a changing code"], ["Time-synced", "codes depend on the exact second"]] })],
        ["It's a hardware version of two factor codes. You could prototype one with parts from your electronics drawer.", K.end({ text: "Two-factor codes, for video" })]] });

  N({ id: "n-pcb-ai", topic: "chips", tag: "MANUFACTURING", title: "AI servers are breaking PCB limits", src: "Tom's Hardware", date: "2026-11-28",
    url: "https://www.tomshardware.com/tech-industry/manufacturing/chinas-ai-hardware-push-is-moving-beyond-gpus-to-the-pcbs-underneath-them-beijing-races-to-corner-the-market-on-copper-foil-and-micro-drill-bits-as-board-complexity-explodes", hook: "78-layer boards wear out drill bits",
    s: [["The AI hardware bottleneck is spreading from GPUs to the circuit boards under them."],
        ["Boards for AI servers are heading toward 78 layers with denser materials, and the tiny drill bits wear out about ten times faster than normal.", K.compare({ head: "Your keyboard vs an AI server", left: { h: "Keyboard PCB", items: ["2 layers", "Big drill holes"] }, right: { h: "AI server board", items: ["Up to ~78 layers", "Micro-drills wear 10× faster"] } })],
        ["China is racing to secure copper foil and micro drill supply. Every link in the chain, even drill bits, becomes strategic.", K.end({ text: "Even drill bits are a bottleneck" })]] });

  N({ id: "n-cyberboard", topic: "keyboards", tag: "KEYBOARDS", title: "A Cybertruck-style AI keyboard", src: "Notebookcheck", date: "2026-11-29",
    url: "https://www.notebookcheck.net/Cyberboard-AI-A-keyboard-inspired-by-Tesla-s-Cybertruck-with-voice-input-and-AI-features.1462235.0.html", hook: "Speakers, mics, 200 LEDs",
    s: [["Cyberboard AI is a keyboard inspired by the Cybertruck, with stereo speakers, microphones, voice input and 200 LEDs."],
        ["The pitch is a desk control hub. The question for keyboard nerds: does all that hardware leave room for a good typing feel?", K.compare({ head: "Features vs feel", left: { h: "What it adds", items: ["Speakers + mics", "Voice + AI", "200 LEDs"] }, right: { h: "What matters to type", items: ["Switches", "Plate + mounting", "Case acoustics"] } })],
        ["Your Alice proves the core is simple: a matrix, a controller and good switches. Everything else is extras.", K.end({ text: "Typing feel comes first" })]] });

  N({ id: "n-cd-chips", topic: "making", tag: "CHIEF DELPHI", title: "Clearing aluminum chips on a CNC router", src: "Chief Delphi", date: "2026-11-28",
    url: "https://www.chiefdelphi.com/t/cnc-aluminum-can-you-use-a-shop-vac-for-chip-clearing/526487", hook: "Can a shop vac handle aluminum?",
    s: [["A team buying an AltMill 4 by 4 CNC router asked Chief Delphi how to clear aluminum chips. Their dust collector works for wood and polycarbonate."],
        ["Aluminum chips are heavy compared to sawdust. If they aren't cleared, the tool recuts them, which ruins finish and can weld chips to the cutter.", K.bullets({ head: "Why chips matter", items: [["Recutting", "dulls tools, ruins finish"], ["Built-up edge", "aluminum sticks to the cutter"], ["Heat", "chips carry heat away when cleared"]] })],
        ["Common fixes: air blast or mist to blow chips clear, single or two flute cutters with big chip room, and adaptive paths that give chips a way out.", K.end({ text: "Get chips out of the cut", sub: "Same reason Titans of CNC grinds single-flute tools for aluminum." })]] });
})();
