window.KAMLIFE_YEAR.fit = p => p;
"use strict";
(function () {
  const NS = "http://www.w3.org/2000/svg", WA = "https://wa.me/27658829664";
  const el = (t, c, x) => { const n = document.createElement(t); if (c) n.className = c; if (x != null) n.textContent = x; return n; };
  const btn = (c, x, go) => { const b = el("button", c, x); b.type = "button"; b.onclick = go; return b; };
  const icon = d => { const s = document.createElementNS(NS, "svg"), p = document.createElementNS(NS, "path"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true"); p.setAttribute("d", d); s.append(p); return s; };
  const pic = (man, big) => { const i = el("img"); i.src = "/plan/gym/" + plan.sex + "/" + man + (big ? "" : "_s") + ".webp"; i.alt = ""; i.width = 720; i.height = 900; if (!big) i.loading = "lazy"; return i; };
  const MUSCLES = ["Glutes", "Quads", "Hamstrings", "Calves", "Back", "Chest", "Shoulders", "Biceps", "Triceps"];
  let root = null, plan = null, day = 0, sheet = null, at = 0, way = null, rest = 0, tick = null, state = null;

  const today = () => new Date().toLocaleDateString("en-CA");
  const mem = () => "kl-t-" + plan.id;
  function load() { let s = null; try { s = JSON.parse(localStorage.getItem(mem())); } catch {} s = s && typeof s === "object" ? s : {}; return { date: today(), last: Number.isInteger(s.last) ? s.last : -1, done: s.date === today() && s.done ? s.done : {}, up: s.date === today() && s.up ? s.up : {} }; }
  function save() { try { localStorage.setItem(mem(), JSON.stringify(state)); } catch {} }
  const got = i => state.done[day + "." + i] || 0;
  const full = i => got(i) >= plan.days[day].items[i].sets;
  const stop = () => { clearInterval(tick); tick = null; rest = 0; };

  function draw() {
    root.textContent = ""; const t = el("div", "t"), d = plan.days[day], n = plan.days.length;
    const hd = el("div", "hd"); hd.append(el("p", "hd-w", window.KL_WEEK || ""), el("h2", "t-x", d.title.replace(/\s*\(.*$/, "")), el("p", "hd-s", d.items.length + " moves, about " + Math.round((d.items.reduce((a, i) => a + i.sets, 0) * 2.4 + 5) / 5) * 5 + " minutes, then your walk.")); t.append(hd);
    const tabs = el("div", "t-days");
    plan.days.forEach((_, i) => { const b = btn("t-x" + (i === day ? " on" : ""), "Day " + (i + 1), () => { day = i; draw(); root.querySelectorAll(".t-days button")[i].focus({ preventScroll: true }); root.querySelector(".t-list").classList.add("t-in"); }); b.setAttribute("aria-pressed", i === day); tabs.append(b); });
    const list = el("div", "t-list"), now = d.items.findIndex((_, i) => !full(i));
    d.items.forEach((it, i) => {
      const big = i === now, b = btn(big ? "t-now" : "t-row" + (full(i) ? " ok" : ""), null, () => open(i)), s = el("span");
      s.append(el("strong", "t-x", it.name), el("small", "", it.reps + (it.note && !big ? ". " + it.note[0].toUpperCase() + it.note.slice(1) : "")));
      b.append(pic(it.man, big), s, big ? el("em", "", got(i) ? "Carry on" : i ? "Next" : "Start") : icon(full(i) ? "M5 13l4 4L19 7" : "M9 5l7 7-7 7")); list.append(b);
    });
    t.append(list, tabs);
    const w = el("section", "t-walk"), over = now < 0; w.append(el("strong", "t-x", over ? "Day " + (day + 1) + " done. Now walk." : "Then walk."), el("p", "", (d.walk || "30 min walk") + ". It counts in your steps."));
    const a = el("a", "", "Send Koketso your ✅"); a.href = WA + "?text=" + encodeURIComponent("✅ Day " + (day + 1) + " done"); a.target = "_blank"; a.rel = "noopener"; w.append(a); t.append(w);
    const wk = el("section", "t-week"); wk.append(el("h3", "t-x", "Every muscle, every week"));
    const S = window.KAMLIFE_BUILD.slots;
    MUSCLES.forEach(m => { const r = el("div"); r.append(el("span", "", m)); plan.days.forEach((x, i) => { const hit = x.items.some(y => S[y.slot].hits.includes(m)), c = el("i", hit ? "on" : "", "Day " + (i + 1)); if (!hit) c.setAttribute("aria-hidden", "true"); r.append(c); }); wk.append(r); });
    t.append(wk);
    const h = el("section", "t-how"); h.append(el("h3", "t-x", "How to train"));
    plan.rules.forEach(r => { const k = r.indexOf(": "), p = el("p"); if (k > 0) p.append(el("strong", "", r.slice(0, k)), document.createTextNode(r[k + 2].toUpperCase() + r.slice(k + 3))); else p.textContent = r; h.append(p); });
    t.append(h); root.append(t); if (window.KL_AFTER) window.KL_AFTER(t, plan, day, draw);
  }

  function coach(s, v, video) {
    const lines = v.how.concat(v.no), box = el("div", "t-cap"), p = el("p", "t-x"), dots = el("div", "t-dots"); let k = -1, last = 0, timer = null;
    lines.forEach(() => dots.append(el("i"))); box.setAttribute("aria-hidden", "true"); box.append(p, dots); s.append(box);
    const say = n => { k = n % lines.length; p.textContent = lines[k]; p.classList.toggle("no", k === lines.length - 1); p.classList.remove("in"); void p.offsetWidth; p.classList.add("in"); [...dots.children].forEach((d, i) => d.classList.toggle("on", i === k)); };
    say(0); box.onclick = () => { say(k + 1); if (video) last = video.currentTime; };
    if (video) video.ontimeupdate = () => { const t = video.currentTime; if (t + 0.5 < last) say(k + 1); last = t; };
    else timer = setInterval(() => { if (!s.isConnected) { clearInterval(timer); return; } say(k + 1); }, 4000);
  }
  const VERB = { rowwide: "Pull", rowclose: "Pull", onearm: "Pull", pulldown: "Pull", chestpress: "Push", shoulderpress: "Push", pushdown: "Push", legcurl: "Curl", curlcable: "Curl", hammer: "Curl", legext: "Straighten", lateralcable: "Lift", rearfly: "Open", pecdeck: "Squeeze in", kickback: "Kick back", hipthrust: "Drive up", calf: "Rise", split: "Drive up", legpress: "Drive", rdl: "Stand tall" };
  const LOWER_FIRST = ["split", "legpress", "rdl"];
  function reps(range, week) {
    const all = String(range).replace(/^\d+ sets? of /, "").match(/\d+/g) || [10, 12], low = +all[0], top = +(all[1] || all[0]), hard = week === 5 ? 3 : week === 0 || week === 6 ? 1 : 2;
    const grind = (n, of) => n > of - hard ? (week === 0 || week === 6 ? 1.4 : [2.6, 2, 1.5][of - n]) : 1;
    const set = (of, heavy) => [1, 2, 0].concat([2, 1, 0].map(k => of - k)).filter((n, i, l) => l.indexOf(n) === i).map(n => ({ n, of, heavy, slow: n ? grind(n, of) * (heavy ? 1.15 : 1) : 1 }));
    const left = week === 0 || week === 6 ? "Stop here, with 2–3 reps still in you." : week === 5 ? "That’s the set. Nothing left, form never broke." : "Stop here, 1–2 reps short of failing.";
    return [{ reps: set(top, false), end: top + " clean reps.", say: left + " All your sets hit " + top + "? Next time you add weight." }, { reps: set(low, true), end: low + " reps, heavier.", say: "Now build it back up to " + top + ". That’s how you grow." }];
  }
  function drive(s, v, man, range, week) {
    const box = el("div", "t-cap t-live"), load = el("div", "t-load"), big = el("p", "t-x"), cue = el("span"), sets = reps(range, week), down = LOWER_FIRST.includes(man); let at = 0, k = 0, last = 0, resting = false, was = "";
    box.setAttribute("aria-hidden", "true"); box.append(load, big, cue); s.append(box);
    const fill = () => { load.textContent = ""; for (let i = 0; i < 3 + at; i++) load.append(el("i", at && i === 3 ? "new" : "")); };
    const put = (a, b) => { if (a + b !== was) { was = a + b; big.textContent = a; cue.textContent = b; } };
    fill();
    const step = () => {
      if (!s.isConnected) return; requestAnimationFrame(step); if (resting || !v.duration || v.paused) return;
      const p = v.currentTime / v.duration, r = sets[at].reps[k], slowmo = s.dataset.slow ? 0.5 : 1;
      if (p < last - 0.5) { last = p; if (++k >= sets[at].reps.length) { resting = true; v.pause(); put(sets[at].end, sets[at].say); k = 0; setTimeout(() => { at = 1 - at; resting = false; fill(); v.play().catch(() => {}); }, 4200); return; } }
      last = p;
      const lifting = down ? p >= 0.76 : p < 0.33, holding = down ? p >= 0.47 && p < 0.76 : p >= 0.33 && p < 0.59;
      const from = down ? 0 : 0.59, to = down ? 0.47 : 1, took = Math.min(2, Math.floor((p - from) / (to - from) * 3));
      v.playbackRate = Math.max(0.2, (lifting ? 1.1 / r.slow : holding ? 1.7 : 0.6) * slowmo);
      put(r.n ? "Rep " + r.n + " of " + r.of : "Same speed, every rep", lifting ? r.slow > 1.3 ? VERB[man] + ". It’s slow, keep going. Same form." : VERB[man] + ". Strong." : holding ? down ? "Bottom. Stay tight." : "Hold it. Squeeze." : "Lower it slowly. " + ["Three", "Two", "One"][took]);
    };
    requestAnimationFrame(step);
  }
  function stage(man, name, move) {
    const s = el("div", "t-stage"); s.append(pic(man, true));
    if (!(window.KAMLIFE_CLIPS || {})[plan.sex]?.includes(man)) { coach(s, move); return s; }
    const v = el("video"), slow = btn("t-slow", "Slow motion", () => { const on = slow.getAttribute("aria-pressed") !== "true"; slow.setAttribute("aria-pressed", on); v.playbackRate = on ? 0.45 : 1; });
    v.muted = v.loop = v.playsInline = v.autoplay = true; v.setAttribute("muted", ""); v.setAttribute("playsinline", ""); v.setAttribute("aria-label", "The " + name + ", shown in the KamLife gym"); v.src = "/plan/gym/" + plan.sex + "/" + man + ".mp4";
    slow.setAttribute("aria-pressed", "false"); slow.hidden = true; v.onplaying = () => { s.classList.add("on"); slow.hidden = false; }; v.onclick = () => { v.paused ? v.play() : v.pause(); };
    const live = plan.week != null && VERB[man]; if (live) slow.onclick = () => { const on = slow.getAttribute("aria-pressed") !== "true"; slow.setAttribute("aria-pressed", on); s.dataset.slow = on ? 1 : ""; };
    s.append(v, slow); if (live) drive(s, v, man, plan.days[day].items[at].reps, plan.week); else coach(s, move, v); const go = v.play(); if (go) go.catch(() => {}); return s;
  }
  function label() { const items = plan.days[day].items; return rest ? "Rest " + rest + "s" : full(at) && at + 1 >= items.length ? "Finish" : "Next"; }
  function bar() {
    const it = plan.days[day].items[at], b = el("div", "t-bar"), row = el("div");
    for (let j = 0; j < it.sets; j++) { const on = j < got(at), x = btn("t-set" + (on ? " on" : ""), on ? "✓" : String(j + 1), () => tickSet(j)); x.setAttribute("aria-label", "Set " + (j + 1) + (on ? ", done" : "")); row.append(x); }
    const key = day + "." + at;
    if (full(at) && !rest && !(state.up || {})[key]) { row.textContent = ""; const pick = v => { state.up = state.up || {}; state.up[key] = v; save(); next(); }; row.append(btn("t-set wide", "Same weight", () => pick("same")), btn("t-next", "Went heavier 💪", () => pick("up"))); b.append(row); return b; }
    const nx = btn("t-next", label(), next); row.append(nx); b.append(row); return b;
  }
  function redraw(j) { const old = sheet.querySelector(".t-bar"), n = bar(); old.replaceWith(n); if (j != null) n.querySelectorAll("button")[j]?.focus({ preventScroll: true }); }
  function tickSet(j) {
    const it = plan.days[day].items[at], k = day + "." + at; state.done[k] = got(at) === j + 1 ? j : j + 1; stop();
    if (plan.days[day].items.every((_, i) => full(i))) state.last = day;
    save();
    if (got(at) === j + 1 && j + 1 < it.sets) { const end = Date.now() + 90000; rest = 90; tick = setInterval(() => { rest = Math.max(0, Math.ceil((end - Date.now()) / 1000)); if (!rest) { stop(); if (navigator.vibrate) navigator.vibrate(200); } const n = sheet && sheet.querySelector(".t-next"); if (n) n.textContent = rest ? "Rest " + rest + "s" : "Go again"; }, 500); }
    redraw(j); if (window.KL_SET) window.KL_SET(sheet, day, at, state);
  }
  function next() { if (rest) { stop(); redraw(plan.days[day].items[at].sets); return; } if (at + 1 < plan.days[day].items.length) { at++; way = null; fill(true); } else history.back(); }
  function fill(move) {
    const it = plan.days[day].items[at], v = way || it; stop(); sheet.textContent = ""; sheet.setAttribute("aria-label", v.name);
    const c = btn("t-close", null, () => history.back()); c.setAttribute("aria-label", "Back to the day"); c.append(icon("M6 6l12 12M18 6L6 18"));
    const b = el("div", "t t-body" + (move ? " t-in" : "")); b.append(el("h2", "t-x", v.name), el("p", "t-sub", it.reps + ". " + it.muscle + "." + (!way && it.note ? " " + it.note[0].toUpperCase() + it.note.slice(1) + "." : "")));
    const ol = el("ol", "t-steps"); v.how.forEach(h => ol.append(el("li", "", h))); b.append(el("h3", "t-x", "How to do it"), ol);
    const f = el("div", "t-feel"); [["Feel it here", it.feel], ["Watch out", it.no]].forEach(([k, x]) => { const p = el("p"); p.append(el("span", "", k), document.createTextNode(x)); f.append(p); }); b.append(f);
    if (window.KL_FEET) window.KL_FEET(b, v.name);
    if (it.alts.length) { b.append(el("h3", "t-x", "Can’t do this one? Do one of these.")); [it].concat(it.alts).filter(x => x.name !== v.name).forEach(x => { const a = btn("t-alt", null, () => { way = x === it ? null : x; fill(true); }), s = el("span", "", x.name); if (x === it || x.need) s.append(el("small", "", x.need || "Back to your main one")); a.append(pic(x.man), s); b.append(a); }); }
    const q = el("a", "t-ask", "Not sure? Ask Koketso on WhatsApp"); q.href = WA + "?text=" + encodeURIComponent("Day " + (day + 1) + ", " + v.name + ": "); q.target = "_blank"; q.rel = "noopener"; b.append(q);
    sheet.append(c, stage(v.man, v.name, { how: v.how, no: it.no }), b, bar()); sheet.scrollTop = 0; c.focus({ preventScroll: true });
  }
  function open(i) {
    at = i; way = null; sheet = el("div", "t-sheet"); sheet.setAttribute("role", "dialog"); sheet.setAttribute("aria-modal", "true"); document.body.append(sheet);
    document.body.style.overflow = "hidden"; history.pushState({ kl: 1 }, ""); fill(true);
  }
  function shut() { if (!sheet) return; stop(); sheet.remove(); sheet = null; document.body.style.overflow = ""; draw(); const b = root.querySelectorAll(".t-list button")[at]; if (b) { b.scrollIntoView({ block: "center" }); b.focus({ preventScroll: true }); } }
  window.addEventListener("popstate", shut);
  document.addEventListener("keydown", e => {
    if (!sheet) return; if (e.key === "Escape") { history.back(); return; } if (e.key !== "Tab") return;
    const f = [...sheet.querySelectorAll("button,a")], a = document.activeElement; if (e.shiftKey && a === f[0]) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && a === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  });
  function show(out, p) {
    root = out; plan = p; state = load(); day = Object.keys(state.done).length ? +Object.keys(state.done).pop().split(".")[0] : (state.last + 1) % p.days.length; if (!p.days[day]) day = 0; draw();
  }
  window.KL_GO = d => { if (root && !sheet) { day = d; draw(); } };
  window.KAMLIFE_TRAIN = { reps, show, next: () => plan ? plan.days[day].title.replace(/ \(.*$/, "").toLowerCase() : "" };
})();
