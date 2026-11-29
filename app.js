/* TechFeed app: ranking, playback, signals, Claude features */
(function () {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s);
  const h = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  const BUILD = TF.build || "2026-11-29";
  const NOW = Date.now();
  const inArtifact = () => !!(window.claude && window.claude.use) || /claude|anthropic/i.test(location.hostname);
  const embedOK = () => !inArtifact() && location.protocol !== "file:";
  const REAL = TF.realOnly === true; // hosted site: real videos only
  TF.siteUrl = TF.siteUrl || "https://27sinag.github.io/techfeed/";

  // ---------- icons ----------
  const I = {
    heart: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-7.5-4.6-10-9.3C.4 8.4 2.3 4.5 6 4.5c2.2 0 3.5 1.2 4.3 2.4.4.6 1 .6 1.4 0 .8-1.2 2.1-2.4 4.3-2.4 3.7 0 5.6 3.9 4 7.2C19.5 16.4 12 21 12 21z"/></svg>',
    save: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M6 3.5h12v17l-6-4.2-6 4.2z"/></svg>',
    more: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    less: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14"/><circle cx="12" cy="12" r="9.5" stroke-width="1.6"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l1.8 5.6L19.5 9.5l-5.7 1.9L12 17l-1.8-5.6L4.5 9.5l5.7-1.9zM19 15l.9 2.6 2.6.9-2.6.9L19 22l-.9-2.6-2.6-.9 2.6-.9z"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>',
    soundOn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.8 6a8.5 8.5 0 0 1 0 12"/></svg>',
    soundOff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><path d="M16.5 9.5l5 5M21.5 9.5l-5 5"/></svg>',
    tune: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l12.5-7.5z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.5 4.5h4v15h-4zM13.5 4.5h4v15h-4z"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/><path d="M8.5 8h7M8.5 11.5h5"/></svg>',
    ext: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  };

  // ---------- state ----------
  const PRIOR = { frc: 3.2, mechanisms: 3, controls: 2.6, vehicles: 2.6, motors: 2.3, drones: 2.6, making: 3, cad: 2.2, electronics: 2.2, keyboards: 2.6, computers: 2.3, chips: 1.8, ai: 1.8, software: 1.3, math: 1.8, space: 1.9, news: 2, robots: 2.7, physics: 1.5 };
  const KEY = "techfeed.v1";
  let S = { seen: {}, like: {}, save: {}, more: {}, less: {}, deeper: {}, opened: {}, muted: {}, topicAdj: {}, sound: true, gen: [], visits: 0, lastVisit: 0 };
  try { const raw = localStorage.getItem(KEY); if (raw) S = Object.assign(S, JSON.parse(raw)); } catch (e) {}
  if (S.soundV !== 2) { S.sound = true; S.soundV = 2; }
  const prevVisit = S.lastVisit || 0; S.visits = (S.visits || 0) + 1; S.lastVisit = NOW;
  let saveT = 0;
  function persist() { clearTimeout(saveT); saveT = setTimeout(() => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }, 300); }
  persist();

  // ---------- Claude capabilities (light up when available) ----------
  let db = null, sample = null, dbReady = false;
  (async () => {
    if (!(window.claude && window.claude.use)) return;
    try {
      db = await window.claude.use("db");
      if (db) {
        const to = setTimeout(() => {}, 10000);
        const snap = await db.collection("signals").get(); clearTimeout(to);
        snap.docs.forEach((d) => { const v = d.data() || {}; mergeSignal(d.id, v); });
        const prof = await db.doc("profile/main").get();
        if (prof.exists) { const p = prof.data() || {}; if (p.muted) S.muted = Object.assign({}, p.muted, S.muted); if (p.topicAdj) S.topicAdj = Object.assign({}, p.topicAdj, S.topicAdj); }
        const gen = await db.collection("generated").get();
        gen.docs.forEach((d) => { const v = d.data(); if (v && v.data && !TF.reels.find((r) => r.id === d.id)) { try { const r = TF.fromData(Object.assign({}, v.data, { id: d.id })); r.date = v.at || BUILD; } catch (e) {} } });
        dbReady = true; persist();
        if (gen.size) { buildItems(); }
      }
    } catch (e) { db = null; }
    try { sample = await window.claude.use("sample"); } catch (e) { sample = null; }
  })();
  function mergeSignal(id, v) {
    if (v.like) S.like[id] = 1; if (v.save) S.save[id] = 1; if (v.more) S.more[id] = 1; if (v.less) S.less[id] = 1;
    if (v.deeper) S.deeper[id] = 1; if (v.opened) S.opened[id] = 1;
    const cur = S.seen[id] || {}; S.seen[id] = { n: Math.max(cur.n || 0, v.n || 0), pct: Math.max(cur.pct || 0, v.pct || 0), dwell: Math.max(cur.dwell || 0, v.dwell || 0), last: Math.max(cur.last || 0, v.last || 0) };
  }
  const pending = {}; let flushT = 0;
  function pushSignal(it) {
    if (!it) return; const id = it.id; const s = S.seen[id] || {};
    pending[id] = { kind: it.kind, topic: it.topic, title: it.title, like: !!S.like[id], save: !!S.save[id], more: !!S.more[id], less: !!S.less[id], deeper: !!S.deeper[id], opened: !!S.opened[id], n: s.n || 0, pct: +(s.pct || 0).toFixed(2), dwell: Math.round(s.dwell || 0), last: s.last || 0 };
    clearTimeout(flushT); flushT = setTimeout(flush, 1500);
  }
  async function flush() {
    if (!db) return;
    const ids = Object.keys(pending);
    for (const id of ids) { const v = pending[id]; delete pending[id]; try { await db.doc("signals/" + id.replace(/[^\w-]/g, "_")).set(v); } catch (e) { break; } }
    try { await db.doc("profile/main").set({ muted: S.muted, topicAdj: S.topicAdj, weights: topicWeights(), visits: S.visits, updated: Date.now() }); } catch (e) {}
  }
  window.addEventListener("pagehide", () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} flush(); });

  // ---------- items ----------
  let items = [];
  function buildItems() {
    items = [];
    if (!REAL) TF.reels.forEach((r) => items.push({ id: r.id, kind: r.kind === "news" ? "news" : "reel", topic: r.topic, title: r.title, hook: r.hook || "", date: r.date || BUILD, series: r.series, ep: r.ep, level: r.level || 2, tags: r.tags || [], sources: r.sources || [], reel: r, generated: !!r.generated, companion: !!r.companionOnly, q: r.q || 0.6 }));
    if (!REAL) TF.sims.forEach((s) => items.push({ id: s.id, kind: "sim", topic: s.topic, title: s.title, hook: s.hook || "", date: s.date || BUILD, level: s.level || 2, tags: s.tags || [], sim: s, q: 0.7 }));
    TF.clips.forEach((c) => items.push({ id: "yt-" + c.vid, kind: "clip", topic: c.topic, title: c.title, hook: c.why || "", date: c.date || BUILD, tags: c.tags || [], clip: c, q: c.q || 0.55 }));
  }
  buildItems();

  // ---------- ranking ----------
  function topicWeights() {
    const w = {};
    Object.keys(TF.TOPIC).forEach((t) => (w[t] = (PRIOR[t] || 1.5) + (S.topicAdj[t] || 0)));
    const byId = {}; items.forEach((it) => (byId[it.id] = it));
    const add = (id, v) => { const it = byId[id]; if (it) w[it.topic] = (w[it.topic] || 0) + v; };
    Object.keys(S.like).forEach((id) => add(id, 2.2)); Object.keys(S.save).forEach((id) => add(id, 2.6));
    Object.keys(S.more).forEach((id) => add(id, 3)); Object.keys(S.less).forEach((id) => add(id, -3.5));
    Object.keys(S.deeper).forEach((id) => add(id, 1.5)); Object.keys(S.opened).forEach((id) => add(id, 1.2));
    Object.entries(S.seen).forEach(([id, s]) => { if (s.pct > 0.85) add(id, 0.8); else if ((s.dwell || 0) < 2500 && s.pct < 0.15) add(id, -0.7); else add(id, 0.4 * (s.pct || 0)); });
    return w;
  }
  function kindWeights() {
    const k = { reel: 0, news: 0, clip: 0, sim: 0 }; const byId = {}; items.forEach((it) => (byId[it.id] = it));
    const add = (id, v) => { const it = byId[id]; if (it) k[it.kind] += v; };
    Object.keys(S.like).forEach((id) => add(id, 1)); Object.keys(S.less).forEach((id) => add(id, -1.2));
    Object.entries(S.seen).forEach(([id, s]) => add(id, (s.pct || 0) > 0.85 ? 0.4 : (s.dwell || 0) < 2500 ? -0.3 : 0));
    return k;
  }
  const clamp01 = (x) => Math.max(0.15, Math.min(0.85, x));
  let seed = (NOW / 60000) | 0;
  const rnd = TF.rand(seed);
  const ageDays = (d) => Math.max(0, (NOW - Date.parse(d + (String(d).length <= 10 ? "T12:00:00Z" : ""))) / 86400000);
  function score(it, tw, kw) {
    if (S.muted[it.topic] || S.less[it.id] || it.companion) return -99;
    const s = S.seen[it.id];
    let v = it.q || 0.6;
    v += 1.4 * Math.tanh((tw[it.topic] || 0) / 3);
    v += 0.35 * Math.tanh((kw[it.kind] || 0) / 4);
    const age = ageDays(it.date);
    if (it.kind === "news" || it.kind === "clip") v += age < 2 ? 0.35 : age < 7 ? 0.2 : age < 30 || (it.clip && it.clip.evergreen) ? 0.0 : -0.15;
    if (it.kind === "clip") { if (TF.follows && TF.follows[it.id]) v += 0.25; if (!it.clip.short && !it.clip.end) v -= 0.3; }
    if (TF.personal && TF.personal.has(it.id)) v += 0.45;
    if (it.kind === "news") v -= 0.2;
    if (it.generated) v += 0.25;
    if (!s) v += 0.7; else if (s.pct > 0.85) v -= 1.6; else v -= 0.5 + 0.2 * (s.n || 1);
    if (it.series && it.ep > 1) { const prev = items.find((x) => x.series === it.series && x.ep === it.ep - 1); if (prev && S.seen[prev.id] && S.seen[prev.id].pct > 0.6) v += 0.9; else v -= 0.6; }
    v += rnd() * 0.45; // exploration
    return v;
  }
  function rankForYou() {
    const tw = topicWeights(), kw = kindWeights();
    const pool = items.map((it) => ({ it, s: score(it, tw, kw) })).filter((x) => x.s > -50).sort((a, b) => b.s - a.s);
    // Interleave two lanes (Claude-made vs. real videos) at a share learned from behavior,
    // and avoid the same topic twice in a row.
    const made = pool.filter((x) => x.it.kind !== "clip"), vids = pool.filter((x) => x.it.kind === "clip");
    const kwMade = (kw.reel + kw.news + kw.sim) / 3, kwClip = kw.clip;
    const share = clamp01((embedOK() ? 0.2 : 0.5) + 0.08 * Math.tanh((kwMade - kwClip) / 3));
    const out = []; let nMade = 0;
    const take = (lane) => {
      let pick = 0; const p1 = out[out.length - 1]; const lastMade = [...out].reverse().find((x) => x.kind !== "clip");
      for (let i = 0; i < Math.min(lane.length, 10); i++) { const c = lane[i].it; if ((!p1 || p1.topic !== c.topic) && !(c.kind === "news" && lastMade && lastMade.kind === "news")) { pick = i; break; } }
      return lane.splice(pick, 1)[0].it;
    };
    while (made.length || vids.length) {
      const wantMade = made.length && (!vids.length || nMade <= share * (out.length + 1));
      const it = take(wantMade ? made : vids); if (it.kind !== "clip") nMade++; out.push(it);
    }
    return out;
  }
  // put each video's follow-up explanation right after it
  function withFollows(list) {
    if (REAL) return list;
    const out = [], used = new Set(); const byId = {}; items.forEach((x) => (byId[x.id] = x)); let since = 2;
    list.forEach((it) => {
      if (used.has(it.id)) return; out.push(it); used.add(it.id);
      if (it.kind !== "clip") return;
      since++; if (since < 2 && (it.q || 0) < 0.9) return;
      const f = (TF.follows && TF.follows[it.id]) || [];
      const pick = f.map((id) => byId[id]).find((x) => x && !used.has(x.id) && !(S.seen[x.id] && S.seen[x.id].pct > 0.85) && !S.muted[x.topic]);
      if (pick) { out.push(Object.assign({}, pick, { followOf: it })); used.add(pick.id); since = 0; }
    });
    return out;
  }
  function queueFor(tab) { return withFollows(queueBase(tab)); }
  function queueBase(tab) {
    if (tab === "foryou") return rankForYou();
    if (tab === "frc") {
      const tw = topicWeights(), kw = kindWeights();
      return items.filter((it) => it.topic === "frc" && !S.less[it.id]).map((it) => ({ it, s: score(it, tw, kw) + (/reveal|behind the bumpers|einstein/i.test(it.title) ? 0.35 : 0) })).sort((a, b) => b.s - a.s).map((x) => x.it);
    }
    if (tab === "fresh") return items.filter((it) => (it.kind === "news" || it.kind === "clip") && ageDays(it.date) < 21 && !S.muted[it.topic]).sort((a, b) => Date.parse(b.date) - Date.parse(a.date) || (a.kind === "news" ? -1 : 1));
    if (tab === "learn") {
      const L = items.filter((it) => (it.kind === "reel" || it.kind === "sim") && !it.companion && !S.muted[it.topic]);
      const tw = topicWeights();
      return L.sort((a, b) => (a.series && b.series && a.series === b.series ? a.ep - b.ep : 0) || ((S.seen[a.id] ? 1 : 0) - (S.seen[b.id] ? 1 : 0)) || (tw[b.topic] - tw[a.topic]));
    }
    if (tab === "watch") { const tw = topicWeights(); return items.filter((it) => it.kind === "clip" && !S.muted[it.topic]).sort((a, b) => ((S.seen[a.id] ? 1 : 0) - (S.seen[b.id] ? 1 : 0)) || (tw[b.topic] + (b.q || 0) * 3 - tw[a.topic] - (a.q || 0) * 3)); }
    if (tab === "saved") return items.filter((it) => S.save[it.id] || S.like[it.id]).sort((a, b) => (S.save[b.id] ? 1 : 0) - (S.save[a.id] ? 1 : 0));
    return items;
  }

  // ---------- feed DOM ----------
  const feed = $("#feed");
  let tab = "foryou", queue = [], rendered = 0, slides = [], active = -1, endShown = false;
  const vplayer = h("video"); vplayer.playsInline = true; vplayer.setAttribute("playsinline", ""); vplayer.setAttribute("webkit-playsinline", ""); vplayer.preload = "auto";
  const vpre = h("video"); vpre.preload = "auto"; vpre.muted = true;
  let live = null, sim = null, frameEl = null, activeStart = 0, activeItem = null;
  let muted = !S.sound, gestured = false;

  const badMedia = {};
  function mediaSrc(it) {
    const m = TF.media[it.id]; if (!m || badMedia[it.id]) return null;
    if (m.url) return m.url;
    return (inArtifact() ? "media/" : (TF.localMedia || (/\/app\/[^/]*$/.test(location.pathname) ? "../media/" : "media/"))) + it.id + ".mp4";
  }
  function srcLine(it) {
    if (it.kind === "clip") return it.clip.channel + " · YouTube" + (it.clip.short ? " Short" : it.clip.end ? " · best minute of " + Math.round((it.clip.full || 0) / 60) + " min" : "");
    if (it.kind === "news") return (it.sources[0] ? it.sources[0].label : "News") + " · made by Claude";
    if (it.kind === "sim") return "Interactive · drag and play";
    return "Explainer · made by Claude" + (it.series ? " · " + it.series + " " + it.ep : "");
  }
  function linkFor(it) {
    if (it.kind === "clip") return it.clip.short ? "https://www.youtube.com/shorts/" + it.clip.vid : "https://www.youtube.com/watch?v=" + it.clip.vid + (it.clip.start ? "&t=" + it.clip.start + "s" : "");
    if (it.sources && it.sources[0]) return it.sources[0].url;
    return null;
  }

  function makeSlide(it, idx) {
    const sec = h("section", "slide"); sec.dataset.i = idx;
    const acc = TF.accent(it.topic);
    sec.style.setProperty("--acc", acc);
    sec.appendChild(h("div", "wash"));
    const st = h("div", "stage"); sec.appendChild(st);
    const cv = h("canvas", "poster"); st.appendChild(cv);
    const tz = h("div", "tapzone"); st.appendChild(tz);
    const pz = h("div", "paused"); pz.innerHTML = "<span>" + I.play + "</span>"; st.appendChild(pz);
    const bar = REAL ? h("div", "bar") : null; if (bar) sec.appendChild(bar);
    const host = bar || st;
    // meta
    const meta = h("div", "meta" + (it.kind === "clip" ? " fade" : ""));
    const row = h("div", "row");
    row.appendChild(h("span", "chip", (TF.TOPIC[it.topic] || {}).label || it.topic));
    const kindLbl = { reel: "Explainer", news: "News", clip: it.clip && it.clip.short ? "Short" : "Video", sim: "Interactive" }[it.kind];
    row.appendChild(h("span", "chip ghost", kindLbl));
    if ((it.kind === "news" || it.kind === "clip" || it.generated) && ageDays(it.date) < 2.5) row.appendChild(h("span", "chip new", "New"));
    if (it.series) row.appendChild(h("span", "chip ghost", it.series + " · " + it.ep));
    meta.appendChild(row);
    if (it.followOf) meta.appendChild(h("div", "src", "↑ Explains: " + it.followOf.title));
    if (it.kind === "clip") meta.appendChild(h("h2", null, it.title));
    if (it.hook && it.kind === "clip") meta.appendChild(h("p", null, it.hook));
    const src = h("div", "src"); const lk = linkFor(it);
    src.textContent = srcLine(it);
    if (lk && it.kind === "news") { src.textContent += " · "; const a = h("a", null, "read source"); a.href = lk; a.target = "_blank"; a.rel = "noopener"; src.appendChild(a); }
    meta.appendChild(src);
    if (it.kind === "clip") {
      const a = h("a", "watch"); a.href = lk; a.target = "_blank"; a.rel = "noopener";
      a.innerHTML = I.play; a.appendChild(document.createTextNode(embedOK() ? " Open on YouTube" : " Watch on YouTube"));
      a.addEventListener("click", () => { S.opened[it.id] = 1; persist(); pushSignal(it); });
      if (!embedOK()) {
        meta.appendChild(a);
        const site = h("a", "src", "▶ Play inline on your TechFeed site ↗"); site.href = TF.siteUrl + "#" + it.id; site.target = "_blank"; site.rel = "noopener"; site.style.textDecoration = "underline"; meta.appendChild(site);
      } else { a.className = "chip ghost"; a.textContent = "Open on YouTube ↗"; src.appendChild(document.createTextNode(" · ")); src.appendChild(a); }
    }
    if (it.kind !== "sim") host.appendChild(meta);
    // rail
    const rail = h("div", "rail");
    const mk = (cls, icon, label, key, fn) => { const b = h("button", "rbtn " + cls); b.innerHTML = '<span class="ic">' + icon + "</span>"; b.appendChild(h("span", null, label)); b.setAttribute("aria-label", label); if (key) b.setAttribute("aria-pressed", S[key][it.id] ? "true" : "false"); b.addEventListener("click", (e) => { e.stopPropagation(); fn(b); }); rail.appendChild(b); return b; };
    mk("like", I.heart, "Like", "like", (b) => toggle(it, "like", b));
    mk("save", I.save, "Save", "save", (b) => toggle(it, "save", b));
    mk("less", I.less, "Less", "less", (b) => { toggle(it, "less", b); if (S.less[it.id]) { toast("Got it. Less like this."); setTimeout(() => go(active + 1), 450); } });
    mk("info" + (TF.notes[it.id] ? " has" : ""), I.book, "More", null, () => openInfo(it));
    if (lk) mk("share", I.link, it.kind === "clip" ? "Copy" : "Source", null, () => copyLink(lk));
    host.appendChild(rail);
    const pg = h("div", "prog"); pg.appendChild(h("i")); (bar || st).appendChild(pg);
    // gestures
    let lastTap = 0, tapT = 0;
    tz.addEventListener("click", (e) => {
      gesture();
      const now = Date.now();
      if (now - lastTap < 300) { clearTimeout(tapT); lastTap = 0; if (!S.like[it.id]) toggle(it, "like", $(".rbtn.like", rail)); burst(st, e); return; }
      lastTap = now;
      tapT = setTimeout(() => { if (+sec.dataset.i === active) togglePlay(); }, 260);
    });
    sec._it = it; sec._st = st; sec._cv = cv; sec._prog = pg.firstChild; sec._pz = pz; sec._bar = bar;
    drawPoster(sec);
    return sec;
  }
  function drawPoster(sec) {
    if (!sec._it || !sec._st) return;
    const it = sec._it, cv = sec._cv; const r = sec._st.getBoundingClientRect(); if (!r.width) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = Math.round(r.width * dpr); cv.height = Math.round(r.height * dpr);
    const ctx = cv.getContext("2d"); const sc = cv.width / TF.W; ctx.setTransform(sc, 0, 0, sc, 0, 0);
    try {
      if (it.kind === "clip") TF.drawClipPoster(ctx, it.clip, 0);
      else if (it.kind === "sim") { TF.drawReel(ctx, { topic: it.topic, scenes: [{ dur: 3, say: "", draw: TF.K.title({ kicker: "Interactive", title: it.title, sub: it.hook }) }] }, 2.5, null, { captions: false }); }
      else TF.drawReel(ctx, it.reel, Math.min(2.2, it.reel.scenes[0].dur * 0.7), null, { captions: false });
    } catch (e) {}
  }
  function appendMore(n) {
    const frag = document.createDocumentFragment();
    const end = Math.min(queue.length, rendered + n);
    for (; rendered < end; rendered++) { const s = makeSlide(queue[rendered], rendered); slides.push(s); frag.appendChild(s); io.observe(s); }
    feed.appendChild(frag);
    slides.slice(-n).forEach(drawPoster);
    if (rendered >= queue.length && !endShown) { endShown = true; const s = endSlide(); slides.push(s); feed.appendChild(s); io.observe(s); }
  }
  function endSlide() {
    const sec = h("section", "slide"); sec.dataset.i = slides.length; sec._end = true;
    sec.appendChild(h("div", "wash"));
    const st = h("div", "stage"); sec.appendChild(st);
    const c = h("div", "endcard");
    const unseen = queue.filter((it) => !S.seen[it.id]).length;
    c.appendChild(h("div", "chip", tab === "saved" ? "Saved" : "End of today's drop"));
    c.appendChild(h("h2", null, tab === "saved" ? "That's everything you've kept" : "You're caught up"));
    c.appendChild(h("p", null, tab === "saved" ? "Tap the bookmark on any video to keep it here." : REAL ? "You've seen everything in this tab. New videos arrive when the feed refreshes. Try the FRC tab, or start over." : "New reels and clips land overnight, shaped by what you liked and skipped. Want more right now? Claude can make a few on the spot, in your top topics."));
    const bs = h("div", "btns");
    const gen = h("button", "btn", "Make 3 new reels with Claude");
    gen.addEventListener("click", async () => { gen.disabled = true; gen.textContent = "Claude is writing…"; const n = await generateReels(3, null, gen); gen.disabled = false; gen.textContent = n ? "Made " + n + ". Scroll down" : "Make 3 new reels with Claude"; });
    if (!REAL) bs.appendChild(gen);
    const again = h("button", "btn alt", "Start over from the top"); again.addEventListener("click", () => setTab(tab, true)); bs.appendChild(again);
    c.appendChild(bs);
    if (!sample && !REAL) { const n = h("p", "note", "Live generation works when this page runs on claude.ai. Requests you type under Interests get made in the nightly run."); c.appendChild(n); }
    st.appendChild(c);
    return sec;
  }

  // ---------- activation ----------
  const io = new IntersectionObserver((ents) => {
    ents.forEach((e) => { if (e.isIntersecting && e.intersectionRatio > 0.6) { const i = +e.target.dataset.i; if (i !== active) activate(i); } });
  }, { root: feed, threshold: [0.6] });

  function deactivate() {
    if (active < 0) return;
    const sec = slides[active]; const it = sec && sec._it;
    if (it) {
      const dwell = Date.now() - activeStart; const s = S.seen[it.id] || { n: 0, pct: 0, dwell: 0 };
      s.n = (s.n || 0) + 1; s.dwell = (s.dwell || 0) + dwell; s.last = Date.now();
      s.pct = Math.max(s.pct || 0, curPct());
      S.seen[it.id] = s; persist(); pushSignal(it);
    }
    clearTimeout(endT); document.querySelectorAll(".endprompt").forEach((x) => x.remove());
    if (live) { live.destroy(); live = null; TF.stopSpeech(); if (sec) drawPoster(sec); }
    if (sim) { try { sim.destroy && sim.destroy(); } catch (e) {} if (sim._el) sim._el.remove(); sim = null; }
    clearInterval(ytTick); clearTimeout(ytWatch); try { if (yt) yt.pauseVideo(); } catch (e) {} layerShow(false);
    if (frameEl) { frameEl.remove(); frameEl = null; }
    if (sec && sec._st) { sec._st.classList.remove("embed"); const tz = sec._st.querySelector(".tapzone"); if (tz) tz.style.pointerEvents = ""; }
    vplayer.pause(); if (vplayer.parentNode) vplayer.remove();
    activeItem = null;
  }
  let pctNow = 0;
  function curPct() { return pctNow; }
  function activate(i) {
    deactivate(); active = i; pctNow = 0; activeStart = Date.now();
    const sec = slides[i]; if (!sec) return;
    if (i >= rendered - 3 && rendered < queue.length) appendMore(8);
    if (sec._end) return;
    const it = sec._it; activeItem = it; sec._pz.classList.remove("show"); sec._prog.style.width = "0";
    const src = it.kind === "reel" || it.kind === "news" ? mediaSrc(it) : null;
    if (src) {
      vplayer.style.opacity = "0"; vplayer.onplaying = () => { vplayer.style.opacity = "1"; };
      vplayer.src = src; vplayer.currentTime = 0; vplayer.muted = muted;
      sec._st.insertBefore(vplayer, sec._st.querySelector(".tapzone"));
      vplayer.onended = () => { pctNow = 1; endPrompt(sec, it); };
      vplayer.onerror = () => { if (activeItem !== it) return; badMedia[it.id] = 1; const i = active; active = -1; activate(i); };
      vplayer.ontimeupdate = () => { if (vplayer.duration) { pctNow = vplayer.currentTime / vplayer.duration; sec._prog.style.width = (pctNow * 100).toFixed(1) + "%"; } };
      const p = vplayer.play(); if (p) p.catch(() => { vplayer.muted = true; muted = true; syncSound(); vplayer.play().catch(() => sec._pz.classList.add("show")); });
    } else if (it.kind === "reel" || it.kind === "news") {
      live = new TF.ReelPlayer(sec._cv, it.reel, { voice: () => !muted });
      live.onTime = (T, tot) => { pctNow = T / tot; sec._prog.style.width = (pctNow * 100).toFixed(1) + "%"; };
      live.onEnd = () => { pctNow = 1; endPrompt(sec, it); };
      live.play();
    } else if (it.kind === "clip") {
      if (embedOK()) {
        const c = it.clip; pctNow = 0.05; placeLayer(sec); layerShow(false);
        ensureYT().then((p) => {
          if (activeItem !== it || !p) return;
          try { p.loadVideoById({ videoId: c.vid, startSeconds: c.start || 0, endSeconds: c.end || undefined }); if (muted) p.mute(); else p.unMute(); p.playVideo(); } catch (e) {}
          clearTimeout(ytWatch); ytWatch = setTimeout(() => checkAutoplay(it), 1800);
        });
        clearInterval(ytTick); ytTick = setInterval(() => { try { if (!yt || !yt.getDuration || activeItem !== it) return; const d = (c.end || yt.getDuration()) - (c.start || 0), t = yt.getCurrentTime() - (c.start || 0); if (d > 0) { pctNow = Math.max(0, Math.min(1, t / d)); sec._prog.style.width = (pctNow * 100).toFixed(1) + "%"; } } catch (er) {} }, 300);
      } else {
        // animated poster while active
        const cv = sec._cv, ctx = cv.getContext("2d"); let t0 = performance.now();
        const loop = () => { if (activeItem !== it) return; const sc = cv.width / TF.W; ctx.setTransform(sc, 0, 0, sc, 0, 0); TF.drawClipPoster(ctx, it.clip, (performance.now() - t0) / 1000); requestAnimationFrame(loop); };
        requestAnimationFrame(loop);
      }
    } else if (it.kind === "sim") {
      const el = h("div", "simwrap"); sec._st.insertBefore(el, sec._st.querySelector(".meta"));
      sec._st.querySelector(".tapzone").style.pointerEvents = "none";
      try { sim = it.sim.mount(el, { acc: TF.accent(it.topic), h }) || {}; } catch (e) { sim = {}; console.warn(e); }
      sim._el = el; pctNow = 0.5;
    }
    // preload next video
    const nx = slides[i + 1] && slides[i + 1]._it; const ns = nx && (nx.kind === "reel" || nx.kind === "news") && mediaSrc(nx);
    if (ns && vpre.src !== ns) vpre.src = ns;
    showSoundHint(sec);
  }
  function autoNext() { setTimeout(() => { if (activeItem && (live || vplayer.parentNode)) go(active + 1); }, 600); }
  // ---------- one shared YouTube player, kept under the feed and shown over the active slide ----------
  let yt = null, ytP = null, ytTick = 0, ytWatch = 0, ytPromise = null, soundBlocked = false, unlockPoll = 0;
  const layer = $("#ytLayer");
  function placeLayer(sec) { if (!layer || !sec) return; const a = $("#app").getBoundingClientRect(), r = sec._st.getBoundingClientRect(); Object.assign(layer.style, { left: r.left - a.left + "px", top: r.top - a.top + "px", width: r.width + "px", height: r.height + "px" }); }
  // opacity, not visibility: a visibility:hidden iframe can be throttled and refuse to start
  function layerShow(v) { if (!layer) return; layer.classList.toggle("on", v); const sec = slides[active]; if (sec) sec.classList.toggle("live", v); }
  function ensureYT() {
    if (ytP) return ytP;
    ytP = loadYT().then((YT) => YT && new Promise((res) => {
      yt = new YT.Player("ytInner", { width: "100%", height: "100%", host: "https://www.youtube-nocookie.com",
        playerVars: { playsinline: 1, controls: 1, rel: 0, modestbranding: 1, iv_load_policy: 3, fs: 0, autoplay: 1 },
        events: { onReady: () => res(yt), onStateChange: onYT, onError: onYTErr } });
    }));
    return ytP;
  }
  function onYT(e) {
    if (!activeItem || activeItem.kind !== "clip") return;
    const sec = slides[active];
    if (e.data === 1) { if (sec && aligned(sec)) layerShow(true); if (sec) sec._pz.classList.remove("show"); }
    if (e.data === 0) { pctNow = 1; go(active + 1); }
  }
  function onYTErr() { if (activeItem && activeItem.kind === "clip") { badMedia[activeItem.id] = 1; toast("This one can't play outside YouTube. Skipping."); setTimeout(() => go(active + 1), 800); } }
  function aligned(sec) { const r = sec.getBoundingClientRect(), f = feed.getBoundingClientRect(); return Math.abs(r.top - f.top) < 6; }
  // If the browser refused autoplay with sound, play muted and ask for one tap on the player to unlock sound.
  function checkAutoplay(it) {
    if (activeItem !== it || !yt || muted) return;
    let st = -1, mutedNow = false; try { st = yt.getPlayerState(); mutedNow = yt.isMuted(); } catch (e) {}
    if (st === 1 && !mutedNow) return;
    try { yt.mute(); yt.playVideo(); } catch (e) {}
    soundBlocked = true; layer.classList.add("front"); layerShow(true); showUnlockHint();
    clearInterval(unlockPoll); unlockPoll = setInterval(() => { try { if (!yt.isMuted() && yt.getPlayerState() === 1) soundUnlocked(); } catch (e) {} }, 400);
  }
  function soundUnlocked() { soundBlocked = false; clearInterval(unlockPoll); layer.classList.remove("front"); document.querySelectorAll(".soundhint").forEach((x) => x.remove()); }
  function showUnlockHint() {
    document.querySelectorAll(".soundhint").forEach((x) => x.remove());
    const sec = slides[active]; if (!sec) return;
    const b = h("div", "soundhint"); b.innerHTML = I.soundOn; b.appendChild(document.createTextNode("Tap the video's speaker once. Sound stays on after that."));
    (sec._bar || sec._st).appendChild(b);
  }
  // any tap also tries to unlock (works on desktop browsers)
  // If the browser still refuses sound (phones need the tap inside the player), go back to muted play instead of sitting paused.
  ["click", "touchend", "keydown"].forEach((ev) => document.addEventListener(ev, () => {
    if (!(soundBlocked && yt && !muted)) return;
    try { yt.unMute(); yt.playVideo(); } catch (e) {}
    setTimeout(() => { try { if (soundBlocked && !muted && yt.getPlayerState() !== 1) { yt.mute(); yt.playVideo(); } } catch (e) {} }, 700);
  }, true));
  let scrollT = 0;
  feed.addEventListener("scroll", () => {
    if (layer && layer.classList.contains("on") && !soundBlocked) layerShow(false);
    clearTimeout(scrollT); scrollT = setTimeout(() => { const sec = slides[active]; if (sec && activeItem && activeItem.kind === "clip" && embedOK() && aligned(sec)) { placeLayer(sec); try { if (yt && yt.getPlayerState() === 1) layerShow(true); } catch (e) {} } }, 150);
  }, { passive: true });
  window.addEventListener("resize", () => { const sec = slides[active]; if (sec && activeItem && activeItem.kind === "clip") placeLayer(sec); });
  function loadYT() {
    if (ytPromise) return ytPromise;
    ytPromise = new Promise((res) => {
      if (window.YT && window.YT.Player) return res(window.YT);
      const prev = window.onYouTubeIframeAPIReady; window.onYouTubeIframeAPIReady = () => { if (prev) prev(); res(window.YT); };
      const s0 = document.createElement("script"); s0.src = "https://www.youtube.com/iframe_api"; s0.onerror = () => res(null); document.head.appendChild(s0);
      setTimeout(() => res(window.YT && window.YT.Player ? window.YT : null), 8000);
    });
    return ytPromise;
  }
  function go(i) { const s = slides[i]; if (s) s.scrollIntoView({ behavior: "smooth", block: "start" }); }
  function togglePlay() {
    const sec = slides[active]; if (!sec) return;
    if (vplayer.parentNode) { if (vplayer.paused) { vplayer.play(); sec._pz.classList.remove("show"); } else { vplayer.pause(); sec._pz.classList.add("show"); } }
    else if (live) { live.toggle(); sec._pz.classList.toggle("show", !live.isPlaying()); }
    else if (activeItem && activeItem.kind === "clip" && yt) { try { if (yt.getPlayerState() === 1) { yt.pauseVideo(); sec._pz.classList.add("show"); } else { yt.playVideo(); sec._pz.classList.remove("show"); } } catch (e) {} }
  }

  // ---------- interactions ----------
  function toggle(it, key, btn) {
    if (S[key][it.id]) delete S[key][it.id]; else S[key][it.id] = Date.now();
    if (key === "more" && S.more[it.id]) delete S.less[it.id];
    if (key === "less" && S.less[it.id]) delete S.more[it.id];
    if (btn) btn.setAttribute("aria-pressed", S[key][it.id] ? "true" : "false");
    persist(); pushSignal(it);
  }
  function burst(st, e) {
    const r = st.getBoundingClientRect(); const b = h("div", "burst"); b.innerHTML = I.heart;
    b.style.left = (e.clientX - r.left) + "px"; b.style.top = (e.clientY - r.top) + "px"; st.appendChild(b); setTimeout(() => b.remove(), 800);
  }
  function copyLink(url) {
    try { navigator.clipboard.writeText(url).then(() => toast("Link copied"), () => toast(url)); } catch (e) { toast(url); }
  }
  let toastT = 0;
  function toast(msg) { const old = $(".toast"); if (old) old.remove(); const t = h("div", "toast", msg); document.body.appendChild(t); clearTimeout(toastT); toastT = setTimeout(() => t.remove(), 2200); }

  // sound
  const soundBtn = $("#soundBtn");
  function syncSound() { soundBtn.innerHTML = muted ? I.soundOff : I.soundOn; soundBtn.classList.toggle("on", !muted); soundBtn.setAttribute("aria-label", muted ? "Sound off. Turn sound on" : "Sound on. Turn sound off"); }
  syncSound();
  async function setMuted(m) {
    muted = m; S.sound = !m; persist(); syncSound();
    vplayer.muted = m; try { if (yt) (m ? yt.mute() : yt.unMute()); } catch (e) {}
    if (!m) { await TF.initTTS(); if (vplayer.parentNode && vplayer.paused) vplayer.play().catch(() => {}); if (live) live.restartVoice(); }
    else TF.stopSpeech();
    const hnt = $(".soundhint"); if (hnt) hnt.remove();
  }
  soundBtn.addEventListener("click", () => { gesture(); setMuted(!muted); });
  function gesture() { if (gestured) return; gestured = true; if (S.sound && muted) setMuted(false); }
  function showSoundHint(sec) {
    const old = $(".soundhint"); if (old) old.remove();
    if (!muted || gestured) return; const it = sec._it; if (!it || it.kind === "clip" || it.kind === "sim") return;
    const b = h("button", "soundhint"); b.innerHTML = I.soundOn; b.appendChild(document.createTextNode("Tap for sound"));
    b.addEventListener("click", (e) => { e.stopPropagation(); gestured = true; setMuted(false); });
    sec._st.appendChild(b);
  }

  // keyboard
  document.addEventListener("keydown", (e) => {
    if (e.target.closest && e.target.closest("textarea,input")) return;
    if ($(".sheet")) { if (e.key === "Escape") closeSheet(); return; }
    const k = e.key.toLowerCase();
    if (k === "arrowdown" || k === "j") { e.preventDefault(); go(active + 1); }
    else if (k === "arrowup" || k === "k") { e.preventDefault(); go(active - 1); }
    else if (k === " ") { e.preventDefault(); gesture(); togglePlay(); }
    else if (k === "m") { gesture(); setMuted(!muted); }
    else if (k === "l" && activeItem) toggle(activeItem, "like", $(".rbtn.like", slides[active]._st));
    else if (k === "s" && activeItem) toggle(activeItem, "save", $(".rbtn.save", slides[active]._st));
    else if ((k === "d" || k === "i") && activeItem) openInfo(activeItem);
  });

  // tabs
  document.querySelectorAll(".tab").forEach((b) => b.addEventListener("click", () => setTab(b.dataset.tab)));
  function setTab(t, force) {
    if (t === tab && !force) { go(0); return; }
    deactivate(); tab = t; document.querySelectorAll(".tab").forEach((b) => b.setAttribute("aria-selected", b.dataset.tab === t ? "true" : "false"));
    feed.innerHTML = ""; slides = []; rendered = 0; active = -1; endShown = false;
    queue = queueFor(t);
    // deep link: #<item id> puts that item (and its follow-up) first
    const want = decodeURIComponent((location.hash || "").slice(1));
    if (want && t === "foryou") { const i = queue.findIndex((x) => x.id === want); if (i > 0) { const take = queue[i + 1] && queue[i + 1].followOf ? 2 : 1; queue = queue.splice(i, take).concat(queue); } }
    if (!queue.length) { const e = h("div", "empty", t === "saved" ? "Nothing saved yet. Tap Save or Like on a reel and it lands here." : "Nothing here yet."); feed.appendChild(e); return; }
    feed.scrollTop = 0; appendMore(8);
  }

  // ---------- sheets ----------
  function sheet(title) {
    closeSheet();
    const scrim = h("div", "scrim"); scrim.addEventListener("click", closeSheet);
    const sh = h("div", "sheet"); sh.setAttribute("role", "dialog"); sh.setAttribute("aria-label", title);
    const hd = h("header"); hd.appendChild(h("h3", null, title));
    const x = h("button", "hbtn"); x.innerHTML = I.close; x.setAttribute("aria-label", "Close"); x.addEventListener("click", closeSheet); hd.appendChild(x);
    const body = h("div", "body"); sh.appendChild(hd); sh.appendChild(body);
    document.body.appendChild(scrim); document.body.appendChild(sh);
    if (vplayer.parentNode && !vplayer.paused) { vplayer.pause(); sh._resume = () => vplayer.play().catch(() => {}); }
    else if (live && live.isPlaying()) { live.pause(); sh._resume = () => live.play(); }
    return body;
  }
  function closeSheet() { const sh = $(".sheet"); if (sh) { const r = sh._resume; sh.remove(); $(".scrim") && $(".scrim").remove(); if (r) r(); } if (deeperAbort) { deeperAbort.abort(); deeperAbort = null; } }

  const PROFILE = "The viewer is Sina, a high school engineer: mechanical lead on FRC teams 4253 Raid Zero (2026 turreted shooter with a 250 rpm spindexer, 6000 rpm direct-drive shooter, 280:11 turret) and 8503 Raid One (2025 cascading elevator with a 90° pivot). Writes CAM and runs a 4-axis CNC and a Tormach lathe; uses Onshape and Fusion. Built a 3D-printed wind-sensing drone (ArduPilot, Orange Cube, QGroundControl) at UC Santa Cruz, a 5-DOF robot arm (steppers, DM556 drivers, Arduino), a 36 V hub-motor electric scooter with TIG-welded 6061, go-karts and a 4×5 kW hub-motor dune buggy on a Raspberry Pi, a hand-wired Alice keyboard on QMK, an inverted pendulum (ESP32, absolute encoder), a ball-balancing Stewart-style platform with OpenCV, an ionic thruster and a 3D-printed polar planimeter. Loves new tech, computers, keyboards, robotics and launches.";
  let deeperAbort = null;
  function reelText(it) {
    if (it.reel) return it.reel.scenes.map((s) => s.say).join(" ");
    if (it.clip) return "YouTube video: \"" + it.clip.title + "\" by " + it.clip.channel + ". Why it's in the feed: " + (it.clip.why || "");
    if (it.sim) return "Interactive simulation: " + it.title + ". " + (it.hook || "");
    return it.title;
  }
  async function openDeeper(it) {
    S.deeper[it.id] = Date.now(); persist(); pushSignal(it);
    const body = sheet("Go deeper");
    body.appendChild(h("div", "chip", it.title));
    const ans = h("div", "answer wait", sample ? "Claude is thinking…" : "");
    body.appendChild(ans);
    const chips = h("div", "chips"); body.appendChild(chips);
    const hist = [];
    const ask = async (q) => {
      if (!sample) { ans.className = "answer"; ans.textContent = offlineDeeper(it); return; }
      if (deeperAbort) deeperAbort.abort(); deeperAbort = new AbortController();
      ans.className = "answer wait"; ans.textContent = "Claude is thinking…"; chips.innerHTML = "";
      hist.push({ role: "user", content: q });
      try {
        const res = await sample(hist, { signal: deeperAbort.signal, modelTier: "default", onText: ({ text }) => { ans.className = "answer"; ans.textContent = text; } });
        ans.className = "answer"; ans.textContent = res.text; hist.push({ role: "assistant", content: res.text });
        followups();
      } catch (e) {
        if (e && e.name === "AbortError") return;
        ans.className = "answer"; ans.textContent = e && e.code === "not_granted" ? "Claude answers are turned off for this page. You can allow them from the page's permissions." : e && e.code === "rate_limited" ? "Too many questions at once. Try again in a minute." : "Couldn't reach Claude just now. " + (e && e.message ? e.message : "");
        if (hist.length && hist[hist.length - 1].role === "user") hist.pop();
      }
    };
    const followups = () => {
      chips.innerHTML = "";
      ["Show me the math", "How would I test this on my builds?", "What's the history?", "Quiz me on it", "What should I watch or read next?"].forEach((q) => {
        const b = h("button", null, q); b.addEventListener("click", () => ask(q)); chips.appendChild(b);
      });
    };
    const first = PROFILE + "\n\nThey just watched this in their feed:\n" + reelText(it) + "\n\nTake it one level deeper than the reel, for a sharp high-schooler heading into mechanical engineering. Include one worked number example with units and one concrete way it shows up in their own builds. Plain text, short paragraphs, under 200 words, no markdown headings or bullet symbols.";
    if (sample) ask(first); else { ans.className = "answer"; ans.textContent = offlineDeeper(it); }
  }
  function offlineDeeper(it) {
    return (it.reel && it.reel.deeper ? "Next layer: " + it.reel.deeper + "." : "") + "\n\nLive answers need this page open on claude.ai. Your tap is saved, and the nightly run turns 'deeper' taps into follow-up reels.";
  }

  // ---------- "More on this": prewritten extra info + related items ----------
  let endT = 0;
  function endPrompt(sec, it) {
    if (!TF.notes[it.id]) { autoNext(); return; }
    const box = h("div", "endprompt"); box.appendChild(h("span", null, "Want the longer version?"));
    const a = h("button", "btn", "More on this"), b = h("button", "btn alt", "Next ▸");
    clearTimeout(endT); endT = setTimeout(() => { box.remove(); if (activeItem === it) go(active + 1); }, 5000);
    a.addEventListener("click", (e) => { e.stopPropagation(); clearTimeout(endT); box.remove(); openInfo(it); });
    b.addEventListener("click", (e) => { e.stopPropagation(); clearTimeout(endT); box.remove(); go(active + 1); });
    box.appendChild(a); box.appendChild(b); sec._st.appendChild(box);
  }
  function relatedFor(it, n) {
    const note = TF.notes[it.id] || {}, out = [], seen = new Set([it.id]);
    (note.related || []).forEach((rid) => { const x = items.find((y) => y.id === rid || y.id === "yt-" + rid); if (x && !seen.has(x.id)) { out.push(x); seen.add(x.id); } });
    const tags = new Set((it.tags || []).map((t) => String(t).toLowerCase()));
    const words = ((it.title || "") + " " + (it.hook || "")).toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 4);
    const scored = items.filter((x) => !seen.has(x.id) && !S.muted[x.topic]).map((x) => {
      let sc = x.topic === it.topic ? 2 : 0; const tl = (x.title || "").toLowerCase();
      (x.tags || []).forEach((t) => { if (tags.has(String(t).toLowerCase())) sc += 3; });
      words.forEach((w) => { if (tl.includes(w)) sc += 1.5; });
      if (S.seen[x.id]) sc -= 1.5; if (x.kind !== it.kind) sc += 0.5; sc += (x.q || 0.5);
      return [sc, x];
    }).filter((z) => z[0] > 2.6).sort((a, b) => b[0] - a[0]);
    for (const z of scored) { if (out.length >= n) break; out.push(z[1]); }
    return out.slice(0, n);
  }
  function insertNext(target) {
    closeSheet();
    const pos = active + 1, ex = queue.indexOf(target);
    if (ex >= 0 && ex <= rendered && slides[ex] && ex !== active) { slides[ex].scrollIntoView({ behavior: "smooth", block: "start" }); return; }
    queue.splice(pos, 0, target);
    const sl = makeSlide(target, pos); const ref = slides[pos] || null;
    slides.splice(pos, 0, sl); feed.insertBefore(sl, ref); slides.forEach((x, i) => (x.dataset.i = i)); rendered++;
    io.observe(sl); drawPoster(sl);
    requestAnimationFrame(() => sl.scrollIntoView({ behavior: "smooth", block: "start" }));
  }
  function addSec(body, title) { const d = h("div", "sec"); d.appendChild(h("h4", null, title)); body.appendChild(d); return d; }
  function openInfo(it) {
    S.deeper[it.id] = Date.now(); persist(); pushSignal(it);
    const note = TF.notes[it.id] || {};
    const body = sheet("More on this");
    const top = h("div", "row"); top.style.cssText = "display:flex;gap:6px;flex-wrap:wrap";
    top.appendChild(h("span", "chip", (TF.TOPIC[it.topic] || {}).label || it.topic)); top.appendChild(h("span", "chip ghost", it.title)); body.appendChild(top);
    if (note.more) { const d = addSec(body, it.kind === "clip" ? "Context" : "The longer version"); note.more.split(/\n\n+/).forEach((pp) => d.appendChild(h("p", "more-p", pp))); }
    else if (it.kind === "clip") { const d = addSec(body, "About this video"); d.appendChild(h("p", "more-p", (it.clip.why || "") + " From " + it.clip.channel + (it.clip.views ? " · " + (typeof it.clip.views === "number" ? Math.round(it.clip.views / 1000) + "K views" : it.clip.views) : "") + ".")); }
    if (note.watch) { const d = addSec(body, "Watch for"); d.appendChild(h("p", "more-p", note.watch)); }
    if (note.terms && note.terms.length) { const d = addSec(body, "Key terms"); const dl = h("dl", "terms"); note.terms.forEach(([t, def]) => { dl.appendChild(h("dt", null, t)); dl.appendChild(h("dd", null, def)); }); d.appendChild(dl); }
    if (note.math) { const d = addSec(body, "The math"); d.appendChild(h("div", "mathbox", note.math)); }
    if (note.try) { const d = addSec(body, "Try it"); d.appendChild(h("p", "more-p", note.try)); }
    if (it.reel) { const det = h("details", "script"); det.appendChild(h("summary", null, "Read the narration")); it.reel.scenes.forEach((s0) => s0.say && det.appendChild(h("p", null, s0.say))); body.appendChild(det); }
    const rel = relatedFor(it, 5);
    if (rel.length) { const d = addSec(body, "Related in your feed"); const list = h("div", "rel");
      rel.forEach((x) => { const b = h("button"); b.appendChild(h("span", "k", { reel: "Explainer", news: "News", clip: x.clip && x.clip.short ? "Short" : "Video", sim: "Interactive" }[x.kind])); b.appendChild(h("span", "t", x.title)); b.addEventListener("click", () => insertNext(x)); list.appendChild(b); });
      d.appendChild(list); d.appendChild(h("p", "note", "Tap one and it plays next.")); }
    const links = [].concat(it.sources || [], note.links || []); const lk = linkFor(it); if (it.kind === "clip" && lk) links.unshift({ label: "Watch on YouTube", url: lk });
    if (links.length) { const d = addSec(body, "Sources"); const p0 = h("div", "srcs"); links.forEach((l, i) => { if (!/^https:\/\//.test(l.url)) return; const a = h("a", null, l.label); a.href = l.url; a.target = "_blank"; a.rel = "noopener"; p0.appendChild(a); if (i < links.length - 1) p0.appendChild(document.createTextNode(" · ")); }); d.appendChild(p0); }
    const acts = h("div", "chips");
    const ml = h("button", null, S.more[it.id] ? "✓ More like this" : "More like this"); ml.addEventListener("click", () => { toggle(it, "more"); ml.textContent = S.more[it.id] ? "✓ More like this" : "More like this"; if (S.more[it.id]) toast("More " + ((TF.TOPIC[it.topic] || {}).label || it.topic) + " coming up"); });
    acts.appendChild(ml);
    if (!REAL) { const ask = h("button", null, sample ? "Ask Claude a follow-up" : "Ask Claude (on claude.ai)"); ask.addEventListener("click", () => openDeeper(it)); acts.appendChild(ask); }
    if (!REAL) { const req = h("button", null, REAL ? "More videos like this" : "Make a reel on this"); req.addEventListener("click", async () => { await addRequest("Make a deeper follow-up reel on: " + it.title + (it.kind === "clip" ? " (YouTube: " + it.clip.channel + ")" : "")); toast(db ? "Added to the next refill" : "Saved on this device"); }); acts.appendChild(req); }
    body.appendChild(acts);
  }

  // interests sheet
  $("#tuneBtn").innerHTML = I.tune;
  $("#tuneBtn").addEventListener("click", openTune);
  function openTune() {
    const body = sheet("Your feed");
    const st = h("div", "stats");
    const seenN = Object.keys(S.seen).length, likeN = Object.keys(S.like).length, mins = Math.round(Object.values(S.seen).reduce((a, s) => a + (s.dwell || 0), 0) / 60000);
    [[seenN, "watched"], [likeN, "liked"], [mins, "minutes"]].forEach(([v, l]) => { const d = h("div"); d.appendChild(h("b", null, String(v))); d.appendChild(h("span", null, l)); st.appendChild(d); });
    body.appendChild(st);
    const sec = h("div", "sec"); sec.appendChild(h("h4", null, "What the feed thinks you like"));
    const tw = topicWeights(); const max = Math.max(...Object.values(tw), 1);
    Object.keys(TF.TOPIC).sort((a, b) => tw[b] - tw[a]).forEach((t) => {
      if (!items.some((it) => it.topic === t)) return;
      const r = h("div", "trow" + (S.muted[t] ? " muted" : ""));
      const nm = h("div", "nm"); const sw = h("i"); sw.style.background = TF.accent(t); nm.appendChild(sw); nm.appendChild(document.createTextNode(TF.TOPIC[t].label)); r.appendChild(nm);
      const bar = h("div", "bar"); const b = h("b"); b.style.width = Math.max(4, (Math.max(0, tw[t]) / max) * 100) + "%"; b.style.background = TF.accent(t); bar.appendChild(b); r.appendChild(bar);
      const acts = h("div", "acts");
      const up = h("button", null, "+"); up.setAttribute("aria-label", "More " + TF.TOPIC[t].label);
      up.addEventListener("click", () => { S.topicAdj[t] = (S.topicAdj[t] || 0) + 1.5; delete S.muted[t]; persist(); flushSoon(); openTune(); });
      const off = h("button", null, "⊘"); off.setAttribute("aria-label", "Hide " + TF.TOPIC[t].label); off.setAttribute("aria-pressed", S.muted[t] ? "true" : "false");
      off.addEventListener("click", () => { if (S.muted[t]) delete S.muted[t]; else S.muted[t] = 1; persist(); flushSoon(); openTune(); });
      acts.appendChild(up); acts.appendChild(off); r.appendChild(acts); sec.appendChild(r);
    });
    body.appendChild(sec);
    const req = h("div", "sec"); req.appendChild(h("h4", null, "Ask for a reel"));
    const ta = h("textarea"); ta.id = "reqText"; ta.rows = 3; ta.placeholder = "e.g. How do swerve modules stay in sync? Or: more Titans of CNC style machining clips"; req.appendChild(ta);
    const bs = h("div", "chips"); bs.style.marginTop = "8px";
    const sendB = h("button", null, "Add to tonight's batch");
    sendB.addEventListener("click", async () => { const v = ta.value.trim(); if (!v) return; await addRequest(v); ta.value = ""; toast(db ? "Saved. Claude makes it in the nightly run" : "Saved on this device"); });
    bs.appendChild(sendB);
    const nowB = h("button", null, "Make it now");
    nowB.addEventListener("click", async () => { const v = ta.value.trim(); if (!v) return; nowB.disabled = true; nowB.textContent = "Claude is writing…"; await addRequest(v); const n = await generateReels(1, v, nowB); nowB.disabled = false; nowB.textContent = "Make it now"; if (n) { closeSheet(); toast("Your reel is next"); } });
    bs.appendChild(nowB);
    req.appendChild(bs);
    req.appendChild(h("p", "note", "Every like, skip, save, and 'deeper' tap tunes the ranking right away, and nightly runs read them to decide what to make next."));
    if (!REAL) body.appendChild(req);
    const reset = h("button", "btn alt", "Reset what the feed learned");
    reset.addEventListener("click", () => { S.seen = {}; S.like = {}; S.more = {}; S.less = {}; S.topicAdj = {}; S.muted = {}; S.deeper = {}; S.opened = {}; persist(); closeSheet(); setTab("foryou", true); toast("Feed reset"); });
    body.appendChild(reset);
  }
  function flushSoon() { clearTimeout(flushT); flushT = setTimeout(flush, 800); }
  async function addRequest(text) {
    S.requests = S.requests || []; S.requests.push({ text, at: Date.now() }); persist();
    if (db) { try { await db.collection("requests").add({ text, at: Date.now(), status: "open" }); } catch (e) {} }
  }

  // ---------- live generation with Claude ----------
  const SCHEMA = 'Return JSON only: {"reels":[{"title":str (max 48 chars),"topic":one of ' + JSON.stringify(Object.keys(TF.TOPIC)) + ',"hook":str,"scenes":[scene,...5 to 7]}]}. scene types: {"type":"title","kicker":str,"title":str,"sub":str,"say":str} | {"type":"stat","kicker":str,"value":number,"unit":str,"label":str,"dp":0|1,"say":str} | {"type":"bullets","head":str,"items":[[bold str, detail str] x2-4],"say":str} | {"type":"compare","head":str,"leftTitle":str,"left":[str],"rightTitle":str,"right":[str],"verdict":str,"say":str} | {"type":"formula","head":str,"parts":[{"text":str,"note":str}],"note":str,"say":str} | {"type":"timeline","head":str,"items":[{"when":str,"what":str}],"say":str} | {"type":"code","head":str,"lines":[str],"say":str} | {"type":"end","text":str,"sub":str,"say":str}. "say" is the narration for that scene: 1-3 short spoken sentences, 12-40 words. First scene is a title, last is an end card. Total narration 90-150 words. Accurate numbers with units; no made-up specs.';
  async function generateReels(n, request, btn) {
    if (!sample) { toast("Live generation needs claude.ai. Saved for tonight."); return 0; }
    const tw = topicWeights(); const top = Object.keys(tw).sort((a, b) => tw[b] - tw[a]).slice(0, 6);
    const recent = items.slice(-60).map((it) => it.title).join(" | ");
    const prompt = PROFILE + "\n\nMake " + n + " new short explainer reel" + (n > 1 ? "s" : "") + " for their TechFeed. " + (request ? "Their request: " + request + "\n" : "Pick fresh angles in their strongest topics: " + top.join(", ") + ". Tie at least one to their own builds.\n") + "Avoid repeating these existing titles: " + recent + "\n\n" + SCHEMA;
    try {
      const out = await sample.json(prompt, { modelTier: "default" });
      const list = (out && out.reels) || [];
      let made = 0; const insertAt = Math.max(0, active + 1);
      for (const d of list.slice(0, n)) {
        const id = "gen-" + Date.now().toString(36) + "-" + made;
        let r; try { r = TF.fromData(Object.assign({}, d, { id })); } catch (e) { continue; }
        r.date = new Date().toISOString().slice(0, 10);
        const it = { id, kind: "reel", topic: r.topic, title: r.title, hook: r.hook || "", date: r.date, level: 2, tags: [], sources: [], reel: r, generated: true, q: 0.8 };
        items.push(it); queue.splice(insertAt + made, 0, it); made++;
        if (db) { try { await db.doc("generated/" + id).set({ data: d, at: r.date, request: request || null }); } catch (e) {} }
      }
      if (made) { // re-render from active onward
        const keep = active; deactivate(); feed.innerHTML = ""; slides = []; rendered = 0; endShown = false; active = -1;
        appendMore(Math.max(8, keep + 4)); requestAnimationFrame(() => { const s = slides[keep + 1] || slides[keep]; if (s) s.scrollIntoView({ block: "start" }); });
      }
      return made;
    } catch (e) {
      toast(e && e.code === "not_granted" ? "Claude is turned off for this page" : "Couldn't generate right now");
      return 0;
    }
  }

  // ---------- boot ----------
  TF.fontsReady.then(() => slides.forEach(drawPoster));
  let rz = 0; window.addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(() => slides.forEach(drawPoster), 150); });
  if (REAL) document.getElementById("app").classList.add("real");
  setTab("foryou", true);
  TF.app = { items: () => items, S, queueFor, rankForYou, setTab, generateReels, player: () => yt };
})();
