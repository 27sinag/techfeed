/* News pack 1: week of Nov 23–29, 2026. Facts only from the linked source blurbs. */
(function () {
  const { K, E, seg, C } = TF;
  const MON = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
  const lab = (d) => MON[+d.slice(5, 7) - 1] + " " + +d.slice(8, 10);
  function N(o) {
    const scenes = o.s.map((x, i) => (i === 0 && typeof x[1] !== "function" ? { say: x[0], draw: K.headline({ tag: o.tag || "NEWS", src: o.src, date: lab(o.date), title: x[1] || o.title, art: o.art }) } : { say: x[0], draw: x[1] }));
    return TF.reel({ id: o.id, kind: "news", title: o.title, topic: o.topic, date: o.date, sources: [{ label: o.src, url: o.url }], tags: o.tags || [], hook: o.hook || "", q: o.q || 0.7, scenes, deeper: o.deeper });
  }
  // ambient art helpers
  const dots = (n, seed) => (g, t) => { const r = TF.rand(seed); for (let i = 0; i < n; i++) { const a = r() * 6.283 + t * (0.05 + r() * 0.1), rr = 120 + r() * 300; g.circle(540 + Math.cos(a) * rr * 1.5, 1180 + Math.sin(a) * rr * 0.35, 3 + r() * 3, { fill: i % 9 ? C.line : g.acc, alpha: 0.6 }); } g.circle(540, 1180, 70, { stroke: C.line, w: 3, alpha: 0.6 }); };

  N({ id: "n-starmind", topic: "space", tag: "SPACE", title: "FCC OKs SpaceX's million-satellite plan", src: "Ars Technica / Tom's Hardware", date: "2026-11-26",
    url: "https://arstechnica.com/space/2026/11/the-fcc-has-authorized-spacex-to-deploy-1-million-satellites/", hook: "Orbital data centers just got a permit", art: dots(90, 7),
    s: [["The FCC just authorized SpaceX to deploy up to one million satellites. The project is called Starmind: data centers in orbit."],
        ["That would be roughly fifty times more satellites than are in orbit today.", K.stat({ kicker: "Constellation size", value: 50, unit: "×", dp: 0, label: "today's satellite count, if fully built" })],
        ["The rules: launch the first one by 2033 and finish by 2040. SpaceX is aiming for 2027.", K.timeline({ head: "The deadlines", items: [["2027", "SpaceX's target first launch"], ["2033", "FCC deadline for the first satellite"], ["2040", "Constellation must be complete"]] })],
        ["Critics worry about Kessler syndrome, where collisions make debris that causes more collisions. The AI compute race is literally leaving the planet.", K.end({ kicker: "Why it matters", text: "AI compute is heading to orbit", sub: "The big open question is debris: more objects means more collision risk for everything up there." })]] });

  N({ id: "n-softbank-rai", topic: "robots", tag: "ROBOTICS", title: "SoftBank buys Marc Raibert's robotics institute", src: "The Robot Report", date: "2026-11-25",
    url: "https://www.therobotreport.com/softbank-acquires-marc-raiberts-robotics-and-ai-institute/", hook: "The Boston Dynamics founder's lab changes hands",
    s: [["SoftBank has completed its purchase of the Robotics and AI Institute, the research lab founded by Boston Dynamics creator Marc Raibert."],
        ["It was owned by Hyundai Motor Group. Now it's SoftBank's, and it's hiring for 24 open roles in Massachusetts and Switzerland.", K.bullets({ head: "The deal", items: [["Seller: Hyundai Motor Group", "which also owns Boston Dynamics"], ["Buyer: SoftBank", "growing its robotics portfolio"], ["24 open jobs", "Massachusetts and Switzerland"]] })],
        ["Raibert's lab is known for dynamic, athletic robots. Worth watching for internships, and for where legged robotics research heads next.", K.end({ kicker: "Why it matters", text: "Legged-robot research, new owner", sub: "Labs like this hire students. Keep it on your list for summer research." })]] });

  N({ id: "n-jensen", topic: "chips", tag: "INDUSTRY", title: "NVIDIA reinstates Jensen Huang", src: "The Robot Report", date: "2026-11-24",
    url: "https://www.therobotreport.com/nvidia-reinstates-jensen-huang-after-11-day-absence/", hook: "11 days out, then back",
    s: [["NVIDIA's board has reinstated Jensen Huang as CEO after an 11 day absence."],
        ["The board reversed course after talks with Huang and senior US government officials, with pressure from the White House, investors and tech executives.", K.stat({ kicker: "Time away", value: 11, unit: " days", dp: 0, label: "before the board reversed its decision" })],
        ["Robotics watched closely. Huang has been one of physical AI's loudest champions, and NVIDIA's Jetson and Isaac tools sit inside a lot of robots.", K.end({ kicker: "Why it matters", text: "Robotics' biggest booster is back", sub: "Jetson boards and Isaac Sim power many research robots and some FRC vision setups." })]] });

  N({ id: "n-hera", topic: "space", tag: "SPACE", title: "Hera finds DART's mess", src: "Ars Technica", date: "2026-11-26",
    url: "https://arstechnica.com/space/2026/11/europes-hera-mission-returns-to-the-chaotic-scene-of-a-cosmic-smashup/", hook: "Europe's spacecraft visits the asteroid NASA hit in 2022",
    art: (g, t) => { g.circle(560, 1160, 110, { fill: "#2A3A55", stroke: C.line, w: 3 }); for (let i = 0; i < 26; i++) { const a = i * 0.9 + t * 0.2, r = 140 + (i * 23) % 120; g.circle(560 + Math.cos(a) * r, 1160 + Math.sin(a) * r * 0.6, 4 + (i % 4), { fill: C.dim, alpha: 0.7 }); } },
    s: [["Europe's Hera spacecraft has reached the asteroid that NASA's DART probe slammed into in 2022. What it found is chaos."],
        ["One scientist put it simply: DART made a really, really large mess. They just didn't know what kind.", K.bullets({ head: "What Hera is checking", items: [["The crater", "how big, how deep"], ["The debris", "how much material got knocked loose"], ["The orbit change", "how well the push actually worked"]] })],
        ["That's the point. To deflect a dangerous asteroid someday, you need to know exactly how much momentum an impact transfers, and loose rubble changes the answer.", K.end({ kicker: "The physics", text: "Ejecta adds momentum", sub: "Debris flying off adds thrust, like a rocket exhaust. More mess can mean a bigger push." })]] });

  N({ id: "n-mars-fleet", topic: "space", tag: "SPACE", title: "Half of NASA's Mars fleet is offline", src: "Ars Technica", date: "2026-11-25",
    url: "https://arstechnica.com/space/2026/11/half-of-nasas-aging-mars-fleet-knocked-offline-by-technical-issues/", hook: "Aging hardware, far from any repair shop",
    s: [["Half of NASA's aging Mars fleet has been knocked offline by technical problems."],
        ["Perseverance is having trouble transmitting to Earth, and the Odyssey orbiter is burning through what's left of its fuel.", K.compare({ head: "Who's hurting", left: { h: "Perseverance", items: ["Rover", "Trouble sending data home"] }, right: { h: "Odyssey", items: ["Orbiter since 2001", "Fuel running low"] }, verdict: "Orbiters relay rover data. Lose relays, and rovers go quiet." })],
        ["It's the hidden risk of a fleet: the orbiters are also the rovers' phone line. Every one that goes dark makes the rest harder to hear.", K.end({ text: "Relays are single points of failure", sub: "Same lesson as one CAN bus on a robot: a shared link takes everyone down with it." })]] });

  N({ id: "n-bt7", topic: "electronics", tag: "WIRELESS", title: "Bluetooth 7.0 is official", src: "CNX Software", date: "2026-11-18",
    url: "https://www.cnx-software.com/2026/11/18/bluetooth-7-0-specification-ratified-with-hdt-high-data-throughput-support/", hook: "Up to 7.5 Mbps with the new HDT mode",
    s: [["The Bluetooth SIG ratified Bluetooth 7.0 on November 3rd."],
        ["The headline feature is an optional High Data Throughput mode, up to 7.5 megabits per second.", K.stat({ kicker: "HDT top speed", value: 7.5, unit: " Mbps", dp: 1, label: "optional High Data Throughput mode" })],
        ["Optional matters: devices only get it if both ends support it. Expect it first in earbuds and phones, then controllers and keyboards.", K.end({ text: "Optional means wait for both ends", sub: "A wireless keyboard only benefits once its dongle or host speaks HDT too." })]] });

  N({ id: "n-vl53lb", topic: "electronics", tag: "SENSORS", title: "ST's tiniest laser distance sensor", src: "CNX Software", date: "2026-11-24",
    url: "https://www.cnx-software.com/2026/11/24/st-vl53lb-is-the-smallest-flightsense-tof-ranging-sensor-at-just-4-0-x-1-8-x-1-0-mm/", hook: "Time-of-flight ranging in 4 × 1.8 × 1 mm",
    s: [["STMicroelectronics just launched the VL53LB, its smallest time of flight distance sensor yet."],
        ["It measures four by 1.8 by one millimeter. Same family as the VL53L0X and L1X that hobbyists already use.", K.art({ head: "4.0 × 1.8 × 1.0 mm", draw: (g, t, p) => { const k = E.out(seg(p, 0.1, 0.5)); g.rect(330, 700, 420 * k, 189 * k, { fill: g.acc + "33", stroke: g.acc, w: 5, r: 10 }); g.dim(330, 940, 750, 940, "4.0 mm", { color: C.ink, alpha: k }); g.rect(330, 1020, 40, 40, { fill: C.dim }); g.text("1 mm", 390, 1052, { font: "mono", size: 30, color: C.dim }); } })],
        ["Time of flight sends a light pulse and times the bounce. Your 2025 elevator used one laser sensor on stage one to know where every stage was.", K.formula({ head: "Time of flight", parts: [["d"], ["="], ["c", "#34D3B4", "speed of light"], ["·"], ["t", "#FFC24D", "round trip"], ["/ 2"]], note: "1 ns of round trip ≈ 15 cm. These chips time picoseconds." })]] });

  N({ id: "n-piccola", topic: "making", tag: "MAKER", title: "Piccola: an open-source desktop CNC", src: "CNX Software", date: "2026-11-23",
    url: "https://www.cnx-software.com/2026/11/23/piccola-cnc-open-source-desktop-milling-machine-with-pcb-auto-leveling-and-integrated-cam/", hook: "PCBs, plastics and soft metals on your desk",
    s: [["A German company just launched Piccola, an open source desktop CNC mill. It's crowdfunding now."],
        ["It's built for PCB prototyping, plus wood, plastics and soft metals like aluminum, brass and copper. It auto-levels boards and has CAM built in.", K.bullets({ head: "What it does", items: [["PCB milling", "with auto-leveling for warped boards"], ["Soft metals", "aluminum, brass, copper"], ["Integrated CAM", "no separate toolpath software"], ["Open hardware", "designs you can modify"]] })],
        ["Auto leveling is the clever bit. It probes the board in a grid, then bends the toolpath to follow the warp, so traces cut to an even depth.", K.end({ kicker: "The trick", text: "Probe a grid, warp the toolpath", sub: "PCB copper is about 35 µm thick. A board warped by a tenth of a millimeter ruins traces without it." })]] });

  N({ id: "n-flipper-one", topic: "computers", tag: "GADGETS", title: "Flipper One: a pocket Linux multitool", src: "CNX Software", date: "2026-11-18",
    url: "https://www.cnx-software.com/2026/11/18/flipper-one-a-rockchip-rk3576-powered-portable-arm-linux-computer-and-networking-multi-tool/", hook: "Rockchip RK3576 plus an RP2350",
    s: [["Flipper Devices launched the Flipper One, a portable Arm Linux computer and networking multitool."],
        ["It runs a Rockchip RK3576 octa core chip, and adds a Raspberry Pi RP2350 microcontroller for real time hardware work.", K.compare({ head: "Two brains", left: { h: "RK3576", items: ["8 Arm cores", "Runs Linux", "Networking + edge AI"] }, right: { h: "RP2350", items: ["Microcontroller", "Precise timing", "Talks to hardware"] }, verdict: "Same split as a robot: Linux plans, the microcontroller acts." })],
        ["It's the pattern you'll see everywhere: an application processor for the heavy stuff, a microcontroller for timing-critical I/O. Your dune buggy's Pi could use the same split.", K.end({ text: "Big core plans. Small core acts." })]] });

  N({ id: "n-gd32h7", topic: "electronics", tag: "CHIPS", title: "750 MHz MCUs built for robot joints", src: "CNX Software", date: "2026-11-17",
    url: "https://www.cnx-software.com/2026/11/17/750-mhz-gigadevice-gd32h7-cortex-m7-mcu-family-gets-up-to-9-5mb-flash-ethercat-for-industrial-applications/", hook: "GigaDevice's GD32H7 adds EtherCAT",
    s: [["GigaDevice added new chips to its GD32H7 family: Cortex M7 microcontrollers running up to 750 megahertz."],
        ["One part, the GD32H77R, is aimed at robotic joint control. The family also gets up to 9.5 megabytes of flash and EtherCAT for industrial networks.", K.stat({ kicker: "Clock speed", value: 750, unit: " MHz", dp: 0, label: "Cortex-M7, up to 9.5 MB flash, EtherCAT" })],
        ["EtherCAT is how industrial arms keep every joint in sync, with cycle times under a millisecond. Compare that to your 5 DOF arm on one Arduino Uno.", K.compare({ head: "Your arm vs industry", left: { h: "Your arm", items: ["Arduino Uno", "16 MHz", "Step/dir pulses"] }, right: { h: "Industrial", items: ["One MCU per joint", "Hundreds of MHz", "EtherCAT bus"] }, verdict: "Next upgrade: a smart driver per joint on a shared bus." })]] });

  N({ id: "n-tesla-ai5", topic: "chips", tag: "CHIPS", title: "Why Tesla's AI5 chip goes to Optimus first", src: "Electrek", date: "2026-11-27",
    url: "https://electrek.co/2026/11/27/tesla-ai5-optimus-real-reason-tsmc-3nm/", hook: "A supply story, per Taiwan's chip chain",
    s: [["Elon Musk says Tesla's next chip, AI5, will go into the Optimus robot before cars."],
        ["A new supply chain report suggests a practical reason: Tesla won't have enough AI5 chips for its cars until 2028.", K.compare({ head: "Two explanations", left: { h: "Official", items: ["Cars don't need AI5 yet"] }, right: { h: "Supply chain", items: ["Not enough chips for cars until 2028"] } })],
        ["Robots ship in tiny numbers compared to cars, so they can launch on a scarce chip. Volume decides who gets silicon first.", K.end({ text: "Low volume gets scarce chips first", sub: "Leading-edge wafers are the bottleneck of the whole AI boom." })]] });

  N({ id: "n-ebike-law", topic: "motors", tag: "BATTERIES", title: "E-bike battery rules go federal", src: "Electrek", date: "2026-11-27",
    url: "https://electrek.co/2026/11/27/congress-just-passed-a-major-e-bike-safety-law-heres-what-it-actually-means/", hook: "Voluntary safety standards become mandatory",
    s: [["Congress passed a major e-bike safety law. Battery standards that were mostly voluntary in the US are becoming federal requirements."],
        ["The target is lithium battery fires, which mostly come from cheap cells, bad packs and bad chargers.", K.bullets({ head: "What causes fires", items: [["Cell damage", "drops, punctures, water"], ["No real BMS", "nothing stops overcharge"], ["Mismatched chargers", "wrong voltage or no cutoff"]] })],
        ["Your scooter's 36 volt, 20 amp hour pack holds about 720 watt hours. Treat it with a real BMS, a matched charger, and a fuse.", K.stat({ kicker: "Your scooter pack", value: 720, unit: " Wh", dp: 0, label: "36 V × 20 Ah. Fuse it, protect it, charge it right." })]] });

  N({ id: "n-nio-swap", topic: "vehicles", tag: "EV", title: "NIO's 10,000-station battery swap plan", src: "Electrek", date: "2026-11-25",
    url: "https://electrek.co/2026/11/25/nio-10000-battery-swap-stations-52-billion-batteries-2030/", hook: "Swap the pack instead of waiting to charge",
    s: [["NIO says it will run more than 10 thousand battery swap stations by 2030."],
        ["It also plans to manage about 52 billion dollars of battery packs. That's more than double the swap network it runs in China today.", K.stat({ kicker: "Packs under management by 2030", value: 52, unit: "B", fmt: (v) => "$" + Math.round(v), label: "about RMB 350 billion of batteries" })],
        ["Swapping turns the battery into a shared part, like FRC teams cycling batteries between matches. Fresh pack in, tired pack to the charger.", K.end({ text: "Battery as a shared part", sub: "Exactly how your pit crew treats FRC batteries between matches." })]] });

  N({ id: "n-byd-whale", topic: "vehicles", tag: "EV", title: "BYD's 559-mile electric minivan", src: "Electrek / The Verge", date: "2026-11-27",
    url: "https://electrek.co/2026/11/27/byd-whale-flagship-electric-minivan-debuts-559-miles-range/", hook: "900 km of claimed range, five-minute charging",
    s: [["BYD just showed its flagship electric minivan, the Whale. It's purple."],
        ["BYD claims over 559 miles, or 900 kilometers, on a charge, and charging in as little as five minutes.", K.stat({ kicker: "Claimed range", value: 900, unit: " km", dp: 0, label: "559 miles. Chinese test cycles run optimistic." })],
        ["Five minute charging needs megawatt-class power. Charge rate in C is current divided by capacity, and very high C means very hot cells.", K.formula({ head: "Charge rate", parts: [["C-rate"], ["="], ["I", "#FFC24D", "current"], ["/"], ["Q", "#FFC24D", "capacity"]], note: "Full in 5 min means about 12C. Your scooter charger is probably under 0.5C." })]] });

  N({ id: "n-volvo-phev", topic: "vehicles", tag: "EV", title: "Volvo plug-in hybrids hit ~80 miles electric", src: "Electrek / Ars Technica", date: "2026-11-27",
    url: "https://electrek.co/2026/11/27/review-2028-volvos-xc60-90-phevs-get-80-miles-of-ev-range-changing-the-game/", hook: "2028 XC60 and XC90 double their EV range",
    s: [["Volvo's 2028 XC60 and XC90 plug in hybrids roughly double their electric only range, to about 73 to 78 miles."],
        ["Most daily driving is short. With about 75 miles of battery, most trips never start the engine at all.", K.stat({ kicker: "EV-only range", value: 78, unit: " mi", dp: 0, label: "up from roughly half that" })],
        ["Bigger batteries are turning hybrids into EVs with a backup engine.", K.end({ text: "Hybrids are becoming EVs with a spare engine" })]] });

  N({ id: "n-dji", topic: "drones", tag: "DRONES", title: "DJI ends repairs for 11 products", src: "DroneDJ / Notebookcheck", date: "2026-11-25",
    url: "https://dronedj.com/2026/11/25/dji-service-end-repair-suspension/", hook: "Plus the FCC fight over the US drone ban",
    s: [["Starting December 1st, DJI stops servicing 11 older products, including drones, cameras, controllers and FPV gear."],
        ["Meanwhile the FCC is pushing to shut down DJI's lawsuit over the US drone ban, and a pocket sized RC Mini controller just showed up in FCC filings.", K.bullets({ head: "DJI this month", items: [["Dec 1", "repairs end for 11 products"], ["FCC vs DJI", "agency moves to dismiss the lawsuit"], ["RC Mini", "new pocket controller spotted at the FCC"]] })],
        ["This is why your research drone ran ArduPilot on an Orange Cube. Open hardware doesn't get discontinued out from under you.", K.end({ text: "Open stacks outlive products", sub: "ArduPilot, QGroundControl and Pixhawk-class boards keep working no matter whose policy changes." })]] });

  N({ id: "n-ram-crunch", topic: "computers", tag: "HARDWARE", title: "AI ate the memory supply", src: "Notebookcheck", date: "2026-11-29",
    url: "https://www.notebookcheck.net/AI-boom-crushes-smartphone-shipments-by-a-record-21-and-the-worst-is-yet-to-come.1462279.0.html", hook: "Phone shipments fall a record 21%",
    s: [["Global smartphone shipments just fell by a record 21 percent. The cause is memory."],
        ["AI data centers are buying up DRAM, so there's less for phones and PCs. Analysts think 2027 could shrink further.", K.stat({ kicker: "Smartphone shipments", value: -21.2, from: 0, unit: "%", dp: 1, label: "record drop, driven by AI memory demand" })],
        ["If you're pricing a PC build, this is why RAM costs more than it did a year ago. Gamers Nexus has been covering it as the DRAM cartel story.", K.end({ text: "Data centers outbid you for RAM", sub: "Fewer fabs make DRAM than make logic chips. When AI buys, everyone else waits." })]] });

  N({ id: "n-mining-rig-ai", topic: "ai", tag: "AI HARDWARE", title: "A mining rig runs a 120B model", src: "Tom's Hardware", date: "2026-11-29",
    url: "https://www.tomshardware.com/tech-industry/artificial-intelligence/caveman-repurposes-old-mining-rig-for-local-ai-pools-72gb-vram-across-mismatched-gpus-pcie-x1-slot-hits-just-10-percent-load-while-running-a-120b-model", hook: "Why a PCIe x1 link was barely busy",
    s: [["Someone turned an old crypto mining rig into a local AI box, pooling 72 gigabytes of VRAM across mismatched GPUs to run a 120 billion parameter model."],
        ["The surprise: each card sat on a tiny PCIe by 1 link, and the link was only about 10 percent busy.", K.stat({ kicker: "PCIe x1 link load", value: 10, unit: "%", dp: 0, label: "while running a 120B model across several cards" })],
        ["Here's why. Split the model by layers, and each GPU keeps its own weights. Only the small activation vector passes between cards, not the giant weights.", K.art({ head: "Pipeline split", draw: (g, t, p) => { for (let i = 0; i < 4; i++) { const x = 120 + i * 230; g.rect(x, 700, 180, 300, { fill: "#1A2A44", stroke: i === Math.floor(t * 1.5) % 4 ? g.acc : C.line, w: 4, r: 14 }); g.text("GPU " + (i + 1), x + 90, 860, { font: "mono", size: 30, align: "center" }); g.text("layers " + (i * 20 + 1) + "–" + (i + 1) * 20, x + 90, 910, { font: "mono", size: 22, align: "center", color: C.dim }); if (i < 3) g.arrow(x + 185, 850, x + 225, 850, { color: g.acc, w: 4, head: 14 }); } g.label("only activations cross the link", 540, 1120, { align: "center" }); } })],
        ["Bandwidth matters for training. For running a model, memory capacity is king.", K.end({ text: "Inference wants capacity, not bandwidth" })]] });

  N({ id: "n-asm-os", topic: "software", tag: "SOFTWARE", title: "A 24 KB OS that boots in 74 ms", src: "Tom's Hardware", date: "2026-11-29",
    url: "https://www.tomshardware.com/tech-industry/artificial-intelligence/ai-enthusiast-deletes-linux-to-run-qwen3-on-a-24kb-pure-x86-64-assembly-os-28-000-times-smaller-than-model-system-boots-in-74-milliseconds-runs-llms-up-to-54-percent-faster", hook: "Bare-metal assembly just to run an LLM",
    s: [["A developer deleted Linux and wrote a 24 kilobyte operating system in pure x86 assembly, just to run language models."],
        ["It boots in 74 milliseconds, and the developer reports models running up to 54 percent faster.", K.compare({ head: "Linux vs 24 KB", left: { h: "Typical Linux", items: ["Gigabytes installed", "Seconds to boot", "Scheduler, drivers, services"] }, right: { h: "Bare metal", items: ["24 KB", "74 ms boot", "One job only"] } })],
        ["Same idea as firmware on your keyboard's Pro Micro: no OS at all, one loop, total control. It's a stunt, but it shows how much overhead a general OS carries.", K.end({ text: "No OS, no overhead, no safety net" })]] });

  N({ id: "n-optical", topic: "chips", tag: "COMPUTING", title: "AI gives optical computing another shot", src: "IEEE Spectrum", date: "2026-11-18",
    url: "https://spectrum.ieee.org/optical-computing-ai", hook: "Computing with light, 70 years in the making",
    s: [["Computing with light has been a research idea for over 70 years. AI is finally turning it into an industry."],
        ["Why AI? Neural networks are mostly matrix multiplies, and light does those almost for free. Beams interfering add and multiply as they pass through.", K.formula({ head: "What AI needs", parts: [["y"], ["="], ["W", "#FF7AC8", "weights"], ["·"], ["x", "#4FD1FF", "input"]], note: "Optics can do W·x as light passes through, using little energy." })],
        ["The hard part is everything around it: converting signals in and out of light, and precision. Watch this space.", K.end({ text: "Light multiplies, electrons decide" })]] });

  N({ id: "n-ladybird", topic: "software", tag: "SOFTWARE", title: "Ladybird browser ships its first alpha", src: "Ars Technica", date: "2026-11-26",
    url: "https://arstechnica.com/gadgets/2026/11/ladybirds-new-alpha-shows-theres-life-beyond-chromium/", hook: "A new browser engine that isn't Chromium",
    s: [["Ladybird, a browser with its own engine written from scratch, released its first downloadable alpha for Linux and Mac. Ars says it's surprisingly capable."],
        ["Almost every browser today runs Chromium or WebKit underneath. A brand new engine is rare.", K.bullets({ head: "Engines today", items: [["Chromium", "Chrome, Edge, Brave, Opera"], ["WebKit", "Safari"], ["Gecko", "Firefox"], ["Ladybird", "new and independent"]] })],
        ["More engines means web standards stay standards, not whatever one company ships.", K.end({ text: "Competition keeps the web honest" })]] });

  N({ id: "n-openai-apple", topic: "ai", tag: "INDUSTRY", title: "OpenAI countersues Apple", src: "9to5Mac", date: "2026-11-27",
    url: "https://9to5mac.com/2026/11/27/openai-countersues-apple-alleging-trade-secret-theft-and-supplier-threats/", hook: "The device war goes to court",
    s: [["OpenAI has countersued Apple, accusing it of stealing trade secrets and threatening suppliers working on OpenAI's upcoming devices."],
        ["This started with Apple suing OpenAI in July. Now both sides are fighting over hardware, not just software.", K.timeline({ head: "The fight", items: [["July", "Apple sues OpenAI"], ["Nov 27", "OpenAI countersues"], ["Next", "OpenAI's own devices"]] })],
        ["Suppliers are the pressure point. A handful of factories build almost every premium gadget, and both companies need them.", K.end({ text: "Whoever controls suppliers controls hardware" })]] });

  N({ id: "n-iphones-2027", topic: "computers", tag: "APPLE", title: "Three more iPhones coming early 2027", src: "9to5Mac", date: "2026-11-27",
    url: "https://9to5mac.com/2026/11/27/three-new-iphones-will-launch-early-next-year-heres-whats-coming/", hook: "After iPhone 18 Pro and iPhone Duo",
    s: [["Apple just launched the iPhone 18 Pro and the folding iPhone Duo. Reports say three more iPhones arrive in early 2027."],
        ["Apple is splitting launches across the year instead of one big September event.", K.timeline({ head: "Apple's phone calendar", items: [["Fall 2026", "iPhone 18 Pro and iPhone Duo"], ["Early 2027", "Three more models"]] })],
        ["Check the Videos tab for MKBHD's iPhone Duo review and the Duo vs Samsung Fold shorts.", K.end({ text: "Fewer big launches, more small ones" })]] });

  N({ id: "n-toyota-erev", topic: "vehicles", tag: "EV", title: "Toyota's first range-extended EV", src: "Electrek", date: "2026-11-27",
    url: "https://electrek.co/2026/11/27/toyota-confirms-highlander-9x-first-erev-top-tier-tech/", hook: "Highlander 9X, early 2027",
    s: [["Toyota confirmed the Highlander 9X as its first extended range electric vehicle, on sale in early 2027 with tech from Huawei and CATL."],
        ["An EREV is driven only by electric motors. The gas engine never turns the wheels. It's just a generator that refills the battery.", K.compare({ head: "Hybrid vs EREV", left: { h: "Hybrid", items: ["Engine can drive wheels", "Small battery"] }, right: { h: "EREV", items: ["Motors always drive", "Engine = generator", "Big battery"] } })],
        ["It's a series hybrid, like a diesel electric locomotive, or your dune buggy with a generator bolted on.", K.end({ text: "The engine only makes electricity" })]] });

  N({ id: "n-ford-gt41", topic: "vehicles", tag: "MOTORSPORT", title: "Ford's GT41 targets Le Mans", src: "Ars Technica", date: "2026-11-27",
    url: "https://arstechnica.com/cars/2026/11/ford-unveils-the-gt41-as-it-hopes-to-win-le-mans-again/", hook: "Ford enters the WEC in 2027",
    s: [["Ford unveiled the GT41, a new prototype for the World Endurance Championship in 2027. The goal is Le Mans."],
        ["The name nods to the GT40 that won Le Mans four years straight starting in 1966.", K.timeline({ head: "Ford at Le Mans", items: [["1966–69", "GT40 wins four in a row"], ["2016", "Ford GT wins its class"], ["2027", "GT41 enters the WEC"]] })],
        ["Endurance racing is reliability engineering. Twenty four hours at the limit is where you learn what really wears out.", K.end({ text: "24 hours finds every weak bolt", sub: "Same lesson as your scooter's pivot bolts, just at 300 km/h." })]] });

  N({ id: "n-hall-thruster", topic: "space", tag: "PROPULSION", title: "A tiny Hall thruster heads to orbit", src: "SpaceNews", date: "2026-11-18",
    url: "https://spacenews.com/cosmo-bee-to-flight-test-honeybee-hall-thruster-with-d-orbit-in-2027/", hook: "10 millinewtons, and why that's plenty in space",
    s: [["South Korean startup Cosmo Bee will flight test its Honeybee Hall thruster in orbit with D Orbit in 2027. Thrust: about 10 millinewtons."],
        ["That's roughly the weight of a single small paperclip. But in space, it pushes forever with almost no fuel.", K.stat({ kicker: "Thrust", value: 10, unit: " mN", dp: 0, label: "about the weight of a 1 g paperclip" })],
        ["Your ionic thruster pushed ions through air, and the ions dragged air along. A Hall thruster has no air, so it fires the ions themselves out the back at tens of kilometers per second.", K.compare({ head: "Your ionocraft vs Hall", left: { h: "Ionic wind", items: ["Works in air", "Ions drag air molecules", "Corona at high voltage"] }, right: { h: "Hall thruster", items: ["Works in vacuum", "Ions are the exhaust", "Magnetic field traps electrons"] } })]] });

  N({ id: "n-ai-physics", topic: "ai", tag: "AI", title: "AI is doing physicists' homework", src: "Ars Technica", date: "2026-11-26",
    url: "https://arstechnica.com/ai/2026/11/ai-can-do-the-calculations-physicists-are-figuring-out-what-comes-next/", hook: "Day-long calculations, done fast",
    s: [["Frontier AI models are now solving problems that used to take top theoretical physicists a full day."],
        ["The shift: calculation gets cheap, so the human job moves toward picking the right question and checking the answer.", K.compare({ head: "What changes", left: { h: "Before", items: ["Days of algebra", "Errors hide in steps"] }, right: { h: "Now", items: ["Minutes of algebra", "Humans choose and verify"] } })],
        ["Same thing is happening in engineering. When CAD, sim and code get fast, judgment is the scarce skill.", K.end({ text: "Judgment becomes the scarce skill" })]] });

  N({ id: "n-bpi-m2c", topic: "electronics", tag: "BOARDS", title: "A Pi alternative with 5G and an NPU", src: "CNX Software / Notebookcheck", date: "2026-11-27",
    url: "https://www.notebookcheck.net/New-Raspberry-Pi-alternative-launches-with-eMMC-storage-an-NPU-and-Wi-Fi.1462317.0.html", hook: "Banana Pi BPI-M2C",
    s: [["The Banana Pi BPI M2C is a new single board computer pitched as a Raspberry Pi alternative."],
        ["It brings onboard eMMC storage, Wi Fi, 5G cellular, and an 8 TOPS neural processor.", K.bullets({ head: "On board", items: [["8 TOPS NPU", "runs vision models locally"], ["5G cellular", "works away from Wi-Fi"], ["eMMC", "more reliable than an SD card"]] })],
        ["eMMC is the sleeper feature. SD cards corrupt when power cuts out, which is exactly what happens on a vehicle like your dune buggy.", K.end({ text: "Vehicles kill SD cards", sub: "Brownouts mid-write corrupt them. Soldered eMMC survives far better." })]] });

  N({ id: "n-edge-cam", topic: "robots", tag: "VISION", title: "A Pi CM5 + Hailo-8 vision camera", src: "CNX Software", date: "2026-11-25",
    url: "https://www.cnx-software.com/2026/11/25/compact-tendryl-edge-ai-camera-packs-raspberry-pi-cm5-hailo-8-npu-12mp-sensor-speaker-and-microphone/", hook: "Edge AI in a fanless box",
    s: [["A new edge AI camera packs a Raspberry Pi Compute Module 5, a Hailo 8 AI accelerator and a 12 megapixel Pi camera into one fanless box."],
        ["Your ball balancing robot tracked an orange ball with OpenCV color thresholds on a Pi 4. An NPU lets you run a real neural detector instead, at full frame rate.", K.compare({ head: "Tracking the ball", left: { h: "Your Pi 4", items: ["HSV color mask", "Fast, fragile to light"] }, right: { h: "Pi 5 + NPU", items: ["Neural detector", "Robust, still real time"] } })],
        ["Your build's real limit was the servos, though. Faster vision only helps if the actuators can keep up.", K.end({ text: "The slowest link sets the loop", sub: "Camera, compute and servo latency all add up. Fix the biggest first." })]] });
})();
