"use strict";
(function () {
  const WEEKS = [
    ["Ease back in", "Stop with 2–3 reps still in you. Find your weights."],
    ["Build", "Stop 1–2 reps short on every set."],
    ["Build", "Stop 1–2 reps short. Every set at the top of the range? Add weight."],
    ["Build", "Same again. Small jumps, clean reps."],
    ["Build", "The last building week. Hold your form as it gets heavy."],
    ["Push", "Last set of machine and cable moves goes all the way. Never squats, RDLs or leg press."],
    ["Go light", "Half the sets, same weights. Your body catches up. Then week 1 again, a little stronger."]
  ];
  const DAY = 864e5;
  const FOOD = {
    oats: ["oats", 3.8, 0.13, n => n + "g oats"], milk: ["low fat milk", 0.48, 0.034, n => n + "ml low fat milk"], egg: ["eggs", 72, 6.3, n => n + " eggs"],
    banana: ["banana", 105, 1.3, n => n === 1 ? "1 banana" : n + " bananas"], apple: ["apple", 95, 0.5, n => n === 1 ? "1 apple" : n + " apples"], pear: ["pear", 100, 0.6, n => n === 1 ? "1 pear or orange" : n + " pears"],
    bread: ["brown bread", 95, 3.6, n => n + " slices brown bread"], pb: ["peanut butter", 95, 4, () => "1 tablespoon peanut butter"], whey: ["whey", 120, 24, n => n + " scoop whey"],
    yoghurt: ["plain yoghurt", 0.63, 0.05, n => n + "g plain yoghurt"], tomato: ["tomato", 20, 1, () => "tomato"], avo: ["avocado", 120, 1.5, () => "half a small avocado"]
  };
  const MEAT = { Chicken: [1.65, 0.31, 100], Mince: [2.2, 0.26, 100], Hake: [0.95, 0.2, 120], Pilchards: [1.4, 0.17, 120] };
  const CARB = { Rice: [1.3, 0.027, 160, "cup", "cups"], Pap: [1, 0.02, 200, "cup", "cups"], "Sweet potato": [0.9, 0.02, 150, "medium", "medium"], Potato: [0.87, 0.02, 150, "medium", "medium"] };
  const SIDE = [90, 3];
  const el = (t, c, x) => { const n = document.createElement(t); if (c) n.className = c; if (x != null) n.textContent = x; return n; };
  const local = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const say = d => d.toLocaleDateString("en-ZA", { day: "numeric", month: "long" });
  const num = n => Math.round(n).toLocaleString("en-ZA").replace(/[\s,\u00a0]/g, ",");
  const part = n => { const w = Math.floor(n + 0.001), q = Math.round((n - w) * 4); return (w || !q ? String(w) : "") + ["", "¼", "½", "¾"][q]; };
  function where(start, now) {
    const gone = Math.round((new Date(now.getFullYear(), now.getMonth(), now.getDate()) - local(start)) / DAY);
    return gone < 0 ? { before: true, week: 0, round: 1 } : { before: false, week: Math.floor(gone / 7) % 7, round: Math.floor(gone / 49) + 1 };
  }
  const checks = start => [1, 2, 3, 4].map(n => { const d = local(start); d.setDate(d.getDate() + n * 84); return d; });
  function fit(plan, code, now) {
    const y = (window.KAMLIFE_YEARS || {})[code]; if (!y) return plan;
    const { week } = where(y.start, now || new Date()); plan.week = week;
    plan.days.forEach(d => d.items.forEach(i => {
      const n = week === 6 ? Math.ceil(i.sets / 2) : week === 0 && y.firstSets ? Math.min(i.sets, y.firstSets) : i.sets;
      if (n !== i.sets) { i.reps = i.reps.replace(/^\d+ sets?/, n + (n === 1 ? " set" : " sets")); i.sets = n; }
    }));
    return plan;
  }
  function eat(f, kg, meat, carb) {
    const kcal = Math.round(f.kcal * kg / 50) * 50, protein = Math.round(f.protein * kg / 5) * 5, M = MEAT[meat], C = CARB[carb];
    const set = f.day.filter(d => d[1] !== "main").flatMap(d => d[1]), sum = k => set.reduce((a, [n, q]) => a + FOOD[n][k] * q, 0), mains = f.day.filter(d => d[1] === "main").length;
    const k = (kcal - sum(1)) / mains - SIDE[0], p = (protein - sum(2)) / mains - SIDE[1];
    let c = (k - p * M[0] / M[1]) / (C[0] - C[1] * M[0] / M[1]); c = Math.max(0.5, Math.round(c / C[2] * 4) / 4) * C[2];
    const m = Math.max(30, Math.round((p - c * C[1]) / M[1] / 10) * 10);
    const main = { meat: m, carb: c, kcal: m * M[0] + c * C[0] + SIDE[0], protein: m * M[1] + c * C[1] + SIDE[1] };
    const meals = f.day.map(([t, d]) => d === "main" ? { t, main: true, kcal: main.kcal, protein: main.protein, what: meat + ", " + m + "g cooked. " + carb + ", " + part(c / C[2]) + " " + (c / C[2] > 1 ? C[4] : C[3]) + (C[3] === "cup" ? " cooked" : "") + ". Half a plate of veg or salad." }
      : { t, kcal: d.reduce((a, [n, q]) => a + FOOD[n][1] * q, 0), protein: d.reduce((a, [n, q]) => a + FOOD[n][2] * q, 0), what: d.map(([n, q]) => FOOD[n][3](q)).join(", ") });
    return { kcal, protein, main, meals, palms: part(m / M[2]), cups: part(c / C[2]), unit: c / C[2] > 1 ? C[4] : C[3], total: meals.reduce((a, x) => a + x.kcal, 0), totalProtein: meals.reduce((a, x) => a + x.protein, 0) };
  }
  window.KAMLIFE_YEAR = { where, checks, fit, eat, MEAT, CARB, WEEKS };
  if (typeof document === "undefined" || !document.getElementById("year")) return;

  const spot = id => document.getElementById(id), go = id => spot(id).scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth", block: "start" });
  const shot = (sex, man) => "/plan/gym/" + sex + "/" + man;
  const memory = { get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };
  function film(sex, man) {
    const s = el("div", "y-film"), i = el("img"); i.src = shot(sex, man) + ".webp"; i.alt = ""; i.width = 720; i.height = 900; s.append(i);
    if ((window.KAMLIFE_CLIPS || {})[sex]?.includes(man) && !matchMedia("(prefers-reduced-motion:reduce)").matches) {
      const v = el("video"); v.muted = v.loop = v.playsInline = true; v.setAttribute("muted", ""); v.setAttribute("playsinline", ""); v.preload = "none"; v.setAttribute("aria-hidden", "true"); v.src = shot(sex, man) + ".mp4"; v.onplaying = () => v.classList.add("on"); s.append(v);
      new IntersectionObserver(e => e.forEach(x => { if (x.isIntersecting) { const p = v.play(); if (p) p.catch(() => {}); } else v.pause(); }), { threshold: 0.3 }).observe(s);
    }
    return s;
  }
  function hero(y, sex) {
    const box = spot("year"), h = el("div", "y-hero"), t = el("div", "y"); h.append(film(sex, y.hero));
    const b = el("button", "y-go"); b.type = "button"; b.onclick = () => go("programme"); b.append(el("strong", "", "Train"), el("span", "", ""));
    t.append(el("h1", "t-x", y.title), el("p", "y-who", y.who), b); h.append(t); box.append(h);
    const tell = () => { const n = window.KAMLIFE_TRAIN && window.KAMLIFE_TRAIN.next(); if (n) b.lastChild.textContent = "Next up: " + n.replace(/ [ab]$/, x => x.toUpperCase()); };
    if (document.readyState === "complete") setTimeout(tell); else window.addEventListener("load", tell);
  }
  function week(y, now) {
    const box = spot("year"), at = where(y.start, now), weeks = WEEKS.map((w, i) => (y.weeks || [])[i] || w), s = el("section", "y-week"), head = el("div", "y"), title = el("h2", "t-x"), text = el("p", "y-lead"), bar = el("div", "y-bar"), nums = el("div", "y"), row = el("div", "y-nums");
    head.setAttribute("aria-live", "polite"); head.append(title, text);
    const pics = weeks.map((_, i) => { const p = el("img"); p.alt = ""; p.width = 1080; p.height = 810; p.dataset.src = "/plan/bar/" + (i + 1) + ".webp"; bar.append(p); return p; });
    const show = i => {
      pics.forEach((p, j) => { if (j === i && !p.src) p.src = p.dataset.src; p.classList.toggle("on", j === i); });
      [...row.children].forEach((b, j) => b.setAttribute("aria-pressed", i === j));
      title.textContent = (i === at.week && !at.before ? "This week: " : i === 0 && at.before ? "From " + say(local(y.start)) + ": " : "Week " + (i + 1) + ": ") + weeks[i][0].toLowerCase() + "."; text.textContent = weeks[i][1];
    };
    weeks.forEach((w, i) => { const b = el("button", i === at.week && !at.before ? "now" : "", String(i + 1)); b.type = "button"; b.setAttribute("aria-label", "Week " + (i + 1) + ", " + w[0]); b.onclick = () => show(i); row.append(b); });
    nums.append(row, el("p", "y-small", "Seven weeks is one round. Then you load the bar again, a little heavier." + (at.round > 1 ? " You’re on round " + at.round + "." : "")));
    if (y.note && now <= new Date(+local(y.note.until) + DAY)) nums.append(el("p", "y-note", y.note.text));
    s.append(head, bar, nums); box.append(s); show(at.week);
    new IntersectionObserver((e, o) => e.forEach(x => { if (x.isIntersecting) { pics.forEach(p => { if (!p.src) p.src = p.dataset.src; }); o.disconnect(); } }), { rootMargin: "300px" }).observe(bar);
  }
  function fuel(y, code) {
    const f = y.fuel, box = spot("fuel"), t = el("div", "y"), key = "kl-kg-" + code, had = memory.get(key);
    let kg = had && had.kg >= f.min && had.kg <= f.max ? had.kg : f.kg, known = !!had || !f.ask, meat = had && MEAT[had.meat] ? had.meat : "Chicken", carb = had && CARB[had.carb] ? had.carb : "Rice";
    const keep = () => { known = true; memory.set(key, { kg, meat, carb }); draw(); };
    t.append(el("h2", "t-x", "What to eat."), el("p", "y-lead", f.say));
    const scale = el("div", "y-scale"), out = el("output", "t-x"), hint = el("span", "y-small"), slide = el("input"); slide.type = "range"; slide.min = f.min; slide.max = f.max; slide.step = 0.5; slide.setAttribute("aria-label", "Your weight in kilos"); slide.oninput = () => { kg = +slide.value; keep(); };
    const step = (x, d, l) => { const b = el("button", "", x); b.type = "button"; b.setAttribute("aria-label", l); b.onclick = () => { kg = Math.min(f.max, Math.max(f.min, kg + d)); keep(); }; return b; };
    const line = el("div", "y-kg"); line.append(step("–", -0.5, "Half a kilo less"), out, step("+", 0.5, "Half a kilo more")); scale.append(line, slide, hint); t.append(scale);
    const nums = el("dl", "y-num"); t.append(nums);
    const pick = (all, get, set) => { const r = el("div", "y-pick"); Object.keys(all).forEach(n => { const b = el("button", "", n); b.type = "button"; b.onclick = () => { set(n); keep(); }; b.dataset.n = n; r.append(b); }); r.sync = () => [...r.children].forEach(b => b.setAttribute("aria-pressed", b.dataset.n === get())); return r; };
    const a = pick(MEAT, () => meat, n => { meat = n; }), b = pick(CARB, () => carb, n => { carb = n; });
    t.append(el("h3", "t-x", "Lunch and supper. Cook once."), a, b);
    const plate = el("div", "y-plate"), img = el("img"); img.src = "/plan/bar/plate.webp"; img.alt = ""; img.width = img.height = 900; img.loading = "lazy"; const P = el("p", "p"), Q = el("p", "c"), V = el("p", "v"), K = el("p", "k"); plate.append(img, P, Q, V, K); t.append(plate);
    const day = el("div", "y-day"); t.append(el("h3", "t-x", "Your whole day"), day);
    const adj = el("dl", "y-adj"); for (let i = 0; i < f.adjust.length; i += 2) adj.append(el("dt", "", f.adjust[i]), el("dd", "", f.adjust[i + 1])); t.append(adj);
    t.append(el("p", "y-small", "Keep going with: " + f.keep), el("p", "y-small", "These are estimates and suggestions, not rules. Your Monday scale tells us if they’re right, and your coach adjusts."));
    box.append(t);
    const two = (n, x, s) => { n.textContent = ""; n.append(el("strong", "", x), el("span", "", s)); };
    function draw() {
      const e = eat(f, kg, meat, carb), end = checks(y.start)[0]; slide.value = kg; slide.style.setProperty("--at", (kg - f.min) / (f.max - f.min) * 100 + "%"); out.textContent = kg + " kg";
      hint.textContent = known ? "Slide it when Monday’s scale changes. It stays on this phone." : "Slide to your weight first. It stays on this phone."; scale.classList.toggle("ask", !known);
      nums.textContent = ""; [["Goal from your coach", f.goal], ["Calories a day", num(e.kcal - 100) + " to " + num(e.kcal + 100)], ["Protein a day", e.protein + "g"], [f.gain ? "Aim for " + say(end) : "On the scale", f.gain ? "Around " + (Math.round((kg + f.gain * 84 / 30.4) * 2) / 2) + " kg" : "Within a kilo of " + kg]].forEach(([k, v]) => { const d = el("div"); d.append(el("dt", "", k), el("dd", "t-x", v)); nums.append(d); });
      a.sync(); b.sync(); two(P, meat, e.main.meat + "g"); two(Q, carb, e.cups + " " + e.unit); two(V, "Veg or salad", "as much as you like"); two(K, num(Math.round(e.main.kcal / 10) * 10), "calories");
      day.textContent = ""; e.meals.forEach(m => { const r = el("div"); r.append(el("strong", "", m.t), el("p", "", m.main ? m.what : m.what[0].toUpperCase() + m.what.slice(1) + "."), el("span", "", num(Math.round(m.kcal / 10) * 10) + " cal, " + Math.round(m.protein) + "g protein")); day.append(r); });
      const sum = el("div", "sum"); sum.append(el("strong", "", "The day"), el("span", "", "about " + num(Math.round(e.total / 50) * 50) + " cal, " + Math.round(e.totalProtein) + "g protein")); day.append(sum);
    }
    draw();
  }
  function road(y, sex) {
    const box = spot("road"), t = el("div", "y"), ends = checks(y.start); t.append(el("h2", "t-x", "Your 2027."));
    const roll = el("div", "y-roll"); roll.tabIndex = 0; roll.setAttribute("aria-label", "What comes first"); y.first.forEach(([man, a, b]) => { const c = film(sex, man), d = el("div"); d.append(el("strong", "t-x", a), el("p", "", b)); c.append(d); roll.append(c); });
    const way = el("div", "y"), ol = el("ol", "y-road"); y.road.forEach(([when, big, small], i) => { const li = el("li"); li.append(el("span", "", when), el("strong", "t-x", big), el("p", "", small), el("em", "", "Photos and main lifts: " + say(ends[i]))); ol.append(li); });
    const list = el("div", "y-life"); y.life.forEach(([a, b]) => { const d = el("details"); d.append(el("summary", "", a), el("p", "", b)); list.append(d); });
    way.append(ol, el("p", "y-lead", y.steps + " Sleep 7 hours or more."), el("h3", "t-x", "When it doesn’t go to plan"), list); box.append(t, roll, way);
  }
  function render() {
    ["year", "fuel", "road"].forEach(i => { spot(i).textContent = ""; });
    const m = /^#k-([a-z0-9]{6,12})$/.exec(location.hash || ""), y = m && (window.KAMLIFE_YEARS || {})[m[1]]; document.body.classList.toggle("has-year", !!y); if (!y) return;
    const sex = /-f$/.test(((window.KAMLIFE_CLIENTS || {})[m[1]] || {}).p) ? "f" : "m", now = new Date();
    hero(y, sex); week(y, now); fuel(y, m[1]); road(y, sex);
  }
  window.addEventListener("hashchange", render); render();
})();
