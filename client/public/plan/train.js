"use strict";
(function () {
  const NS = "http://www.w3.org/2000/svg", WA = "https://wa.me/27658829664";
  const el = (t, c, x) => { const n = document.createElement(t); if (c) n.className = c; if (x != null) n.textContent = x; return n; };
  const btn = (c, x, go) => { const b = el("button", c, x); b.type = "button"; b.onclick = go; return b; };
  const icon = d => { const s = document.createElementNS(NS, "svg"), p = document.createElementNS(NS, "path"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true"); p.setAttribute("d", d); s.append(p); return s; };
  const pic = (man, big) => { const i = el("img"); i.src = "/plan/man/" + plan.sex + "/" + man + ".webp"; i.alt = ""; i.width = i.height = 560; if (!big) i.loading = "lazy"; return i; };
  const MUSCLES = ["Glutes", "Quads", "Hamstrings", "Calves", "Back", "Chest", "Shoulders", "Biceps", "Triceps"];
  let root = null, plan = null, day = 0, sheet = null, at = 0, way = null, rest = 0, tick = null, state = null, going = false;

  const today = () => new Date().toLocaleDateString("en-CA");
  const mem = () => "kl-t-" + plan.id;
  function load() { let s = null; try { s = JSON.parse(localStorage.getItem(mem())); } catch {} s = s && typeof s === "object" ? s : {}; return { date: today(), last: Number.isInteger(s.last) ? s.last : -1, done: s.date === today() && s.done ? s.done : {} }; }
  function save() { try { localStorage.setItem(mem(), JSON.stringify(state)); } catch {} }
  const got = i => state.done[day + "." + i] || 0;
  const full = i => got(i) >= plan.days[day].items[i].sets;
  const stop = () => { clearInterval(tick); tick = null; rest = 0; };

  function draw() {
    root.textContent = ""; const t = el("div", "t"), d = plan.days[day], n = plan.days.length;
    const h2 = el("h2", "t-x"); if (plan.name) { const nm = el("span", "", plan.name + (/s$/i.test(plan.name) ? "’" : "’s")); nm.style.fontSize = Math.min(1, 9.5 / nm.textContent.length) + "em"; h2.append(nm, document.createTextNode("training")); } else h2.textContent = "Your training"; t.append(h2);
    t.append(el("p", "t-sub", plan.place + ", " + n + " days a week. Tap a move to see how."));
    const tabs = el("div", "t-days");
    plan.days.forEach((_, i) => { const b = btn("t-x" + (i === day ? " on" : ""), "Day " + (i + 1), () => { day = i; draw(); root.querySelectorAll(".t-days button")[i].focus({ preventScroll: true }); root.querySelector(".t-list").classList.add("t-in"); }); b.setAttribute("aria-pressed", i === day); tabs.append(b); });
    t.append(tabs, el("p", "t-focus", d.title + ". " + d.items.length + " moves" + (day === (state.last + 1) % n ? ", this one is next." : ".")));
    const list = el("div", "t-list"), now = d.items.findIndex((_, i) => !full(i));
    d.items.forEach((it, i) => {
      const big = i === now, b = btn(big ? "t-now" : "t-row" + (full(i) ? " ok" : ""), null, () => open(i)), s = el("span");
      s.append(el("strong", "t-x", it.name), el("small", "", it.reps + (it.note && !big ? ". " + it.note[0].toUpperCase() + it.note.slice(1) : "")));
      b.append(pic(it.man, big), s, big ? el("em", "", got(i) ? "Carry on" : i ? "Next" : "Start") : icon(full(i) ? "M5 13l4 4L19 7" : "M9 5l7 7-7 7")); list.append(b);
    });
    t.append(list);
    const w = el("section", "t-walk"), over = now < 0; w.append(el("strong", "t-x", over ? "Day " + (day + 1) + " done. Now walk." : "Then walk."), el("p", "", (d.walk || "30 min walk") + ". It counts in your steps."));
    const a = el("a", "", "Send Koketso your ✅"); a.href = WA + "?text=" + encodeURIComponent("✅ Day " + (day + 1) + " done"); a.target = "_blank"; a.rel = "noopener"; w.append(a); t.append(w);
    const wk = el("section", "t-week"); wk.append(el("h3", "t-x", "Every muscle, every week"));
    const S = window.KAMLIFE_BUILD.slots;
    MUSCLES.forEach(m => { const r = el("div"); r.append(el("span", "", m)); plan.days.forEach((x, i) => { const hit = x.items.some(y => S[y.slot].hits.includes(m)), c = el("i", hit ? "on" : "", "Day " + (i + 1)); if (!hit) c.setAttribute("aria-hidden", "true"); r.append(c); }); wk.append(r); });
    t.append(wk);
    const h = el("section", "t-how"); h.append(el("h3", "t-x", "How to train"));
    plan.rules.forEach(r => { const k = r.indexOf(": "), p = el("p"); if (k > 0) p.append(el("strong", "", r.slice(0, k)), document.createTextNode(r[k + 2].toUpperCase() + r.slice(k + 3))); else p.textContent = r; h.append(p); });
    t.append(h); root.append(t);
  }

  let engine = null, live = null, turn = 0;
  const need = () => engine || (engine = new Promise((ok, bad) => { const s = el("script"); s.src = "/plan/man/man.js"; s.onload = () => ok(window.KAMLIFE_MAN); s.onerror = () => { engine = null; s.remove(); bad(); }; document.head.append(s); }));
  const quiet = () => { turn++; if (live) { live.dispose(); live = null; } };
  function stage(man, name) {
    quiet(); const mine = turn, s = el("div", "t-stage"), box = el("div", "t-man"), slow = btn("t-slow", "Slow motion", () => { const on = slow.getAttribute("aria-pressed") !== "true"; slow.setAttribute("aria-pressed", on); live.slow(on); });
    box.setAttribute("role", "img"); box.setAttribute("aria-label", "The " + name + ", shown by our 3D coach"); slow.hidden = true; slow.setAttribute("aria-pressed", "false"); s.append(pic(man, true), box, slow);
    need().then(K => mine === turn && K.mount(box, man, plan.sex)).then(m => { if (!m) return; if (mine !== turn) { m.dispose(); return; } live = m; slow.hidden = false; s.classList.add("on"); s.append(el("p", "t-hint", "Drag to turn")); }, () => {});
    return s;
  }
  function label() { const items = plan.days[day].items; return rest ? "Rest " + rest + "s" : full(at) && at + 1 >= items.length ? "Finish" : "Next"; }
  function bar() {
    const it = plan.days[day].items[at], b = el("div", "t-bar"), row = el("div");
    for (let j = 0; j < it.sets; j++) { const on = j < got(at), x = btn("t-set" + (on ? " on" : ""), on ? "✓" : String(j + 1), () => tickSet(j)); x.setAttribute("aria-label", "Set " + (j + 1) + (on ? ", done" : "")); row.append(x); }
    const nx = btn("t-next", label(), next); row.append(nx); b.append(row); return b;
  }
  function redraw(j) { const old = sheet.querySelector(".t-bar"), n = bar(); old.replaceWith(n); if (j != null) n.querySelectorAll("button")[j].focus({ preventScroll: true }); }
  function tickSet(j) {
    const it = plan.days[day].items[at], k = day + "." + at; state.done[k] = got(at) === j + 1 ? j : j + 1; stop();
    if (plan.days[day].items.every((_, i) => full(i))) state.last = day;
    save();
    if (got(at) === j + 1 && j + 1 < it.sets) { const end = Date.now() + 90000; rest = 90; tick = setInterval(() => { rest = Math.max(0, Math.ceil((end - Date.now()) / 1000)); if (!rest) { stop(); if (navigator.vibrate) navigator.vibrate(200); } const n = sheet && sheet.querySelector(".t-next"); if (n) n.textContent = rest ? "Rest " + rest + "s" : "Go again"; }, 500); }
    redraw(j);
  }
  function next() { if (rest) { stop(); redraw(plan.days[day].items[at].sets); return; } if (at + 1 < plan.days[day].items.length) { at++; way = null; fill(true); } else history.back(); }
  function fill(move) {
    const it = plan.days[day].items[at], v = way || it; stop(); sheet.textContent = ""; sheet.setAttribute("aria-label", v.name);
    const c = btn("t-close", null, () => history.back()); c.setAttribute("aria-label", "Back to the day"); c.append(icon("M15 5l-7 7 7 7"));
    const b = el("div", "t t-body" + (move ? " t-in" : "")); b.append(el("h2", "t-x", v.name), el("p", "t-sub", it.reps + ". " + it.muscle + "." + (!way && it.note ? " " + it.note[0].toUpperCase() + it.note.slice(1) + "." : "")));
    const ol = el("ol", "t-steps"); v.how.forEach(h => ol.append(el("li", "", h))); b.append(el("h3", "t-x", "How to do it"), ol);
    const f = el("div", "t-feel"); [["Feel it here", it.feel], ["Watch out", it.no]].forEach(([k, x]) => { const p = el("p"); p.append(el("span", "", k), document.createTextNode(x)); f.append(p); }); b.append(f);
    if (it.alts.length) { b.append(el("h3", "t-x", "Can’t do this one? Do one of these.")); [it].concat(it.alts).filter(x => x.name !== v.name).forEach(x => { const a = btn("t-alt", null, () => { way = x === it ? null : x; fill(true); }), s = el("span", "", x.name); if (x === it || x.need) s.append(el("small", "", x.need || "Back to your main one")); a.append(pic(x.man), s); b.append(a); }); }
    sheet.append(c, stage(v.man, v.name), b, bar()); sheet.scrollTop = 0; c.focus({ preventScroll: true });
  }
  function open(i) {
    at = i; way = null; sheet = el("div", "t-sheet"); sheet.setAttribute("role", "dialog"); sheet.setAttribute("aria-modal", "true"); document.body.append(sheet);
    document.body.style.overflow = "hidden"; history.pushState({ kl: 1 }, ""); fill(true);
  }
  function shut() { if (!sheet) return; stop(); quiet(); sheet.remove(); sheet = null; document.body.style.overflow = ""; draw(); const b = root.querySelectorAll(".t-list button")[at]; if (b) { b.scrollIntoView({ block: "center" }); b.focus({ preventScroll: true }); } }
  window.addEventListener("popstate", shut);
  document.addEventListener("keydown", e => {
    if (!sheet) return; if (e.key === "Escape") { history.back(); return; } if (e.key !== "Tab") return;
    const f = [...sheet.querySelectorAll("button,a")], a = document.activeElement; if (e.shiftKey && a === f[0]) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && a === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  });
  function show(out, p) {
    root = out; plan = p; state = load(); day = Object.keys(state.done).length ? +Object.keys(state.done).pop().split(".")[0] : (state.last + 1) % p.days.length; if (!p.days[day]) day = 0; draw();
    if (!going) { going = true; setTimeout(() => need().catch(() => {}), 2500); }
  }
  window.KAMLIFE_TRAIN = { show };
})();
