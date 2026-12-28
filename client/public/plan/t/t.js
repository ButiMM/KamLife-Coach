"use strict";
(function () {
  const $ = document.getElementById("app"), WA = "https://wa.me/27658829664?text=", DAYN = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const el = (t, c, x) => { const n = document.createElement(t); if (c) n.className = c; if (x != null) n.textContent = x; return n; };
  const bt = (c, x, f) => { const b = el("button", c, x); b.type = "button"; b.onclick = f; return b; };
  const logo = () => { const a = el("span", "lg", "Kam"); a.append(el("i", "", "Life")); return a; };
  const wa = (c, x, m) => { const a = el("a", c, x); a.href = WA + encodeURIComponent(m); a.target = "_blank"; a.rel = "noopener"; return a; };
  const scene = (n, c) => { const d = el("div", "scene " + (c || "")), i = el("img"); i.src = "/plan/plate/s/" + n + ".webp"; i.alt = ""; d.append(i); return d; };
  const NEW = { f: ["rowclose", "legpress", "pulldown", "hipthrust", "split", "legext", "legcurl", "chestpress", "rdl", "rowwide", "lateralcable"], m: [] };
  const BODY = ["bridge", "splitchair", "squat", "towelcurl", "towelcurl1", "pushtable", "pushchair", "pushclose", "lunge", "pike", "calf", "bagrow", "bagrowclose", "onearmbag", "curlbag", "rdlbag", "lateralbottle", "rearflybottle", "bandpull", "bandrow", "bandrowclose", "rdlband", "lateralband", "curlband", "pullapart", "pushdownband"], BIG = ["legpress", "hack", "hipthrust", "calfpress", "legcurl", "legext", "rdl"];
  const MUSCLES = ["Glutes", "Quads", "Hamstrings", "Calves", "Back", "Chest", "Shoulders", "Biceps", "Triceps"];
  const calm = matchMedia("(prefers-reduced-motion:reduce)").matches, num = n => String(n).replace(".", ","), date = () => new Date().toLocaleDateString("en-CA");
  let plan = null, day = 0, at = 0, way = null, S = null, X = null, tick = null, left = 0, short = false, lock = null, live = false, REST = 90, yr = null, code = "";

  const get = k => { try { const v = JSON.parse(localStorage.getItem(k)); return v && typeof v === "object" ? v : {}; } catch (e) { return {}; } }, put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  function load() { const s = get("kl-t-" + plan.id), x = get("kl-x-" + plan.id); S = { date: date(), last: Number.isInteger(s.last) ? s.last : -1, done: s.date === date() && s.done ? s.done : {} }; X = { kg: x.kg || {}, log: Array.isArray(x.log) ? x.log : [], met: !!x.met, t0: x.d0 === date() && x.t0 || 0, d0: date() }; }
  const save = () => { put("kl-t-" + plan.id, S); put("kl-x-" + plan.id, X); };
  const items = () => short ? plan.days[day].items.slice(0, 4) : plan.days[day].items, sets = i => short ? 2 : items()[i].sets, got = i => S.done[day + "." + i] || 0, full = i => got(i) >= sets(i);
  const away = () => { const l = X.log[X.log.length - 1]; return l ? Math.round((new Date(date()) - new Date(l.d)) / 864e5) : 0; };
  const thisWeek = () => { const d = new Date(), m = new Date(d.getFullYear(), d.getMonth(), d.getDate() - (d.getDay() + 6) % 7).toLocaleDateString("en-CA"); return X.log.filter(l => l.d >= m); };
  const title = i => plan.days[i].title.replace(/\s*\(.*$/, ""), when = i => (/\(([^)]*)\)/.exec(plan.days[i].title) || [])[1] || "";
  const topRep = it => +(String(it.reps).replace(/^\d+ sets? of /, "").match(/\d+/g) || [12]).slice(0, 2).pop(), wkday = i => when(i) && when(i) === DAYN[new Date().getDay()] ? when(i) + ". " : "";
  const nowWeek = () => { const Y = window.KAMLIFE_YEAR, w = Y.where(yr.start, new Date()); return { n: w.week, t: (yr.weeks || [])[w.week] || Y.WEEKS[w.week] }; };
  const mins = () => Math.round(items().reduce((n, _, i) => n + sets(i) * 2.2 + 1, 5) / 5) * 5;
  const fresh = m => NEW[plan.sex].includes(m), src = (m, s) => (fresh(m) ? "/plan/t/" : "/plan/gym/") + plan.sex + "/" + m + (s ? "_s" : fresh(m) ? "_a" : "");
  const pic = (m, s) => { const i = el("img"); i.src = src(m, s) + ".webp"; i.alt = ""; if (s) i.loading = "lazy"; return i; };
  const reps = it => short ? it.reps.replace(/^\d+ sets?/, "2 sets") : it.reps;
  const awake = async on => { try { if (on && navigator.wakeLock && !lock) { lock = await navigator.wakeLock.request("screen"); lock.onrelease = () => { lock = null; }; } else if (!on && lock) { await lock.release(); lock = null; } } catch (e) { lock = null; } };
  const halt = () => { clearInterval(tick); tick = null; left = 0; }, top = () => window.scrollTo(0, 0);
  const stepOf = m => BIG.includes(m) ? 5 : 2.5, wipe = () => { $.textContent = ""; };

  function show(i) {
    live = false; halt(); awake(false); wipe(); [home, week, food, ask][i]();
    const n = el("nav"), p = el("i"); p.style.transform = "translateX(" + i * 100 + "%)"; n.append(p);
    ["Train", "Week", "Food", "Help"].forEach((t, j) => { const b = bt(j === i ? "on" : "", t, () => { p.style.transform = "translateX(" + j * 100 + "%)"; [...n.querySelectorAll("button")].forEach((x, q) => { x.className = q === j ? "on" : ""; }); setTimeout(() => show(j), calm ? 0 : 190); }); if (j === i) b.setAttribute("aria-current", "page"); n.append(b); }); $.append(n); top();
  }
  function head(s, a, b, c) { const h = el("div", "hd " + (c || "")); h.append(scene(s), logo(), el("h1", "", a), el("p", "", b)); const sh = el("div", "sh"); $.append(h, sh); return sh; }
  function begin(i, fresh) { X.met = true; if (!X.t0 || fresh) X.t0 = Date.now(); save(); run(i); }

  function home() {
    const l = items(), now = l.findIndex((_, i) => !full(i)), over = now < 0, begun = l.some((_, i) => got(i)), gone = away(), s = head("gym", over ? "Day " + (day + 1) + " is done 👌" : (plan.name ? plan.name + ", " + title(day).toLowerCase() : title(day)) + ".", over ? "Walk 30 minutes, eat well, sleep." : wkday(day) + l.length + " moves, about " + mins() + " minutes.", "tr1");
    if (!X.met) { const n = el("p", "nt"); n.append(el("b", "", "How it works. "), "Tap Start. Watch the move, do your set, tap the button. It counts your rest and takes you to the next move."); s.append(n); }
    else if (gone > 9 && !over) { const n = el("p", "nt"); n.append(el("b", "", "You’ve been away " + gone + " days. "), "No stress, we carry on. Go about 20% lighter today."); s.append(n); }
    if (yr && !over) { const w = nowWeek(), n = el("p", "nt"); n.append(el("b", "", "Week " + (w.n + 1) + ", " + w.t[0].toLowerCase() + ". "), w.t[1]); s.append(n); if (yr.note && date() <= yr.note.until) { const m = el("p", "nt"); m.append(yr.note.text); s.append(m); } }
    s.append(over ? bt("go", "Send it to Kam", done) : bt("go", begun ? "Carry on" : "Start", () => begin(now, !begun)));
    const f = el("div", "how"); f.append(el("h3", "", "Which day?")); const pk = el("div", "pick"); plan.days.forEach((_, i) => { const b = bt((i === day ? "on" : "") + (thisWeek().some(x => x.n === i) ? " ok" : ""), "Day " + (i + 1), () => { day = i; show(0); }); b.setAttribute("aria-pressed", i === day); pk.append(b); }); f.append(pk);
    f.append(el("h3", "", "How are you today?")); const c = el("div", "ch"); c.append(bt(short ? "" : "on", "I’m good", () => { short = false; show(0); }), bt(short ? "on" : "", "I only have 25 minutes", () => { short = true; show(0); }), bt("", "I’m sick", () => note("sick")), bt("", "Something hurts", () => note("pain"))); f.append(c);
    f.append(el("h3", "", "Today’s moves")); const m = el("div", "mv"); l.forEach((it, i) => { const b = bt(full(i) ? "ok" : "", null, () => begin(i)), t = el("div"); t.append(el("b", "", it.name), el("span", "", reps(it))); b.append(pic(it.man, true), t, el("i")); m.append(b); }); f.append(m);
    const w = el("div", "wh me"); w.style.marginTop = "14px"; w.append(el("h3", "", "Then walk"), el("p", "", (plan.days[day].walk || "30 min walk") + ". It counts in your steps.")); f.append(w); s.append(f);
  }

  const NOTES = {
    sick: ["Not today.", ["Fever, a chest cold, a bad stomach or sore all over: rest. Training now only makes it longer.", "Drink water, eat your protein, sleep.", "Felt fine for a full day? Come back to the same day, a bit lighter."], "I’m sick, so I’m resting today."],
    pain: ["Which kind is it?", ["Stiff or sore from the last session is normal. Warm up and train.", "Sharp, sudden, or in a joint: STOP that move and take another version.", "Still there after three days, or getting worse: see a doctor or physio.", "Chest pain, dizzy, or you can’t catch your breath: get medical help NOW."], "Something hurts. It’s my "]
  };
  function note(k) { live = false; wipe(); const [h, l, m] = NOTES[k], w = el("div", "wel"), b = el("div", "bt"); w.append(scene("careful", "full"), logo()); b.style.marginTop = "auto"; b.append(el("h1", "", h)); l.forEach(x => b.append(el("p", "", x))); b.append(wa("go", "Tell Kam", "Hi Kam, " + m), bt("alt", "Back", () => show(0))); w.append(b); $.append(w); top(); }

  function run(i) { at = i; way = null; halt(); live = true; awake(true); try { if (!history.state || !history.state.kl) history.pushState({ kl: 1 }, ""); } catch (e) {} move(); }
  function move() {
    const it = items()[at], v = way || it; wipe(); const o = el("div", "one"), vd = el("div", "vid"), say = el("div", "say"), p = el("p", "", v.how[0]); say.setAttribute("aria-hidden", "true"); say.append(p);
    const b1 = el("div", "bar1"), r1 = el("div"), pg = el("div", "pg"); r1.append(logo(), bt("", "Close", () => { if (history.state && history.state.kl) history.back(); else show(0); })); items().forEach((_, i) => { const x = el("i", full(i) ? "on" : i === at ? "half" : ""); if (i === at && !full(i)) x.style.setProperty("--p", got(i) / sets(i) * 100 + "%"); pg.append(x); }); b1.append(r1, pg);
    const row = el("div", "krow"); row.append(el("p", "kc", reps(it) + ". " + it.muscle + ".")); vd.append(pic(v.man)); let k = 0; const line = n => { if (n === k) return; k = n; p.textContent = v.how[n]; p.className = ""; void p.offsetWidth; p.className = "in"; };
    if (fresh(v.man)) {
      const f = pic(v.man), tag = el("div", "sf"), a = el("span", "on", "Start"), b = el("span", "", "Finish"); f.src = "/plan/t/" + plan.sex + "/" + v.man + "_b.webp"; f.className = "fin"; tag.append(a, b); vd.append(f); row.append(tag); vd.setAttribute("role", "img"); vd.setAttribute("aria-label", v.name + ", start and finish");
      let n = 0, z = 0, stop = false; const flip = () => { if (!vd.isConnected) return clearInterval(z); if (stop || !f.complete || !f.naturalWidth) return; n++; const up = n % 2; vd.classList.toggle("end", !!up); a.className = up ? "" : "on"; b.className = up ? "on" : ""; if (!up) line(n / 2 % v.how.length); }; z = setInterval(flip, 1500); vd.onclick = () => { stop = !stop; if (!stop) flip(); };
    } else if (((window.KAMLIFE_CLIPS || {})[plan.sex] || []).includes(v.man)) { const c = el("video"); c.muted = c.loop = c.playsInline = c.autoplay = true; c.setAttribute("muted", ""); c.setAttribute("playsinline", ""); c.src = src(v.man) + ".mp4"; c.setAttribute("aria-label", v.name + ", start and finish"); c.onplaying = () => vd.classList.add("on"); let turn = 0, last = 0; c.ontimeupdate = () => { const t = c.currentTime / (c.duration || 4); if (t < last - .5) turn = (turn + 1) % v.how.length; last = t; line(turn); }; c.onclick = () => { c.paused ? c.play() : c.pause(); }; vd.append(c); if (calm) c.autoplay = c.loop = false; else { const g = c.play(); if (g) g.catch(() => {}); } }
    else { const z = setInterval(() => { if (!vd.isConnected) return clearInterval(z); line((k + 1) % v.how.length); }, 4000); }
    const bd = el("div", "bd"); bd.append(el("h2", "", v.name), row, say);
    if (at === 0 && !got(0)) { const w = el("p", "nt"); w.append(el("b", "", "Warm up first. "), "Five minutes walking, then one easy set of this."); bd.append(w); }
    if (it.note && !way) bd.append(el("p", "why", it.note[0].toUpperCase() + it.note.slice(1) + "."));
    if (!BODY.includes(v.man)) { const g = el("div", "kg"), c = el("div"), d = stepOf(v.man), cur = () => (X.kg[v.man] || {}).k || 0, set = n => { X.kg[v.man] = { ...(X.kg[v.man] || {}), k: Math.max(0, n) }; save(); weight(c, v, it); }, a = bt("", "–", () => set(cur() - d)), b = bt("", "+", () => set(cur() + d)); a.setAttribute("aria-label", "Less weight"); b.setAttribute("aria-label", "More weight"); g.append(a, c, b); bd.append(g); weight(c, v, it); }
    const f = el("div", "ft2"), a = el("p"), n = el("p", "no"); a.append(el("b", "", "You must feel it here"), it.feel); n.append(el("b", "", "Watch out"), it.no); f.append(a, n); bd.append(f);
    const st = el("details", "tw"), ul = el("ul", "hw"); ul.style.margin = "0 0 16px"; v.how.forEach(x => ul.append(el("li", "", x))); st.append(el("summary", "", "Step by step"), ul); bd.append(st);
    if (it.alts.length) { const al = el("details", "tw"), g = el("div", "mv"); al.append(el("summary", "", "I can’t do this one")); g.style.margin = "0 0 16px"; [it].concat(it.alts).filter(x => x.name !== v.name).forEach(x => { const b = bt("", null, () => { way = x === it ? null : x; move(); }), t = el("div"); t.append(el("b", "", x.name), el("span", "", x === it ? "Back to your main one" : x.need || "Same muscle, same sets")); b.append(pic(x.man, true), t, el("span")); g.append(b); }); al.append(el("p", "", "Machine taken, or you don’t have it? Take one of these."), g); bd.append(al); }
    const q = wa("alt", "Ask Kam about this move", "Hi Kam, " + v.name + ": "); q.style.marginTop = "20px"; bd.append(q); o.append(vd, b1, bd); $.append(o); dock(); top();
  }
  function weight(c, v, it) {
    const w = X.kg[v.man] || {}, d = stepOf(v.man); c.textContent = ""; c.append(el("b", "", w.k ? num(w.k) + " kg" : "Weight"), w.p ? w.ok ? "Last time " + num(w.p) + " kg. All " + topRep(it) + "s clean? Try " + num(w.p + d) + "." : "Last time " + num(w.p) + " kg felt too hard. Stay there, or go lighter." : w.k ? "The last 2 reps must be hard." : "Tap + to save it. Next time I tell you when to go up.");
  }
  function dock() {
    const e = $.querySelector(".dock1"); if (e) e.remove(); const d = el("div", "dock1"), n = got(at), N = sets(at), ds = el("div", "dots"); for (let i = 0; i < N; i++) ds.append(el("i", i < n ? "on" : "")); d.append(ds); const t = upNext();
    if (left) { const b = bt("go rst", null, () => { const f = full(at); halt(); if (f && t >= 0) go(t); else dock(); }); b.append(el("i"), el("span")); d.append(b); }
    else if (n < N) d.append(bt("go", "Set " + (n + 1) + " done", tap));
    else d.append(bt("go", t < 0 ? "Finish" : "Next: " + items()[t].name, () => t < 0 ? done() : go(t)));
    $.append(d); if (left) paint();
  }
  const upNext = () => { const n = items().findIndex((_, i) => i > at && !full(i)); return n >= 0 ? n : items().findIndex((_, i) => !full(i)); };
  function go(t) { at = t; way = null; halt(); move(); }
  function paint() { const b = $.querySelector(".rst"); if (!b) return; b.querySelector("span").textContent = "Rest " + left + "s. Tap to skip"; b.querySelector("i").style.setProperty("--w", 1 - left / REST); }
  function tap() {
    const k = day + "." + at, N = sets(at), m = (way || items()[at]).man; S.done[k] = got(at) + 1; if (navigator.vibrate) navigator.vibrate(30);
    const h = $.querySelector(".pg .half"); if (h) h.style.setProperty("--p", got(at) / N * 100 + "%"); if (full(at) && X.kg[m] && X.kg[m].k) X.kg[m].fin = true;
    const all = items().every((_, i) => full(i)); if (all) finish(); save(); if (all) return dock();
    REST = topRep(items()[at]) < 12 ? 120 : 90; const end = Date.now() + REST * 1000; left = REST; clearInterval(tick); tick = setInterval(() => { left = Math.max(0, Math.ceil((end - Date.now()) / 1000)); if (left) return paint(); const f = full(at), t = upNext(); halt(); if (navigator.vibrate) navigator.vibrate([200, 100, 200]); if (f && t >= 0 && live) go(t); else dock(); }, 500); dock();
  }
  function finish() { S.last = day; const d = date(); if (!X.log.some(l => l.d === d && l.n === day)) X.log.push({ d, n: day, m: X.t0 ? Math.max(1, Math.round((Date.now() - X.t0) / 6e4)) : 0 }); X.log = X.log.slice(-60); }
  function done() {
    live = false; halt(); awake(false); wipe(); const l = X.log.filter(x => x.n === day).pop() || {}, wk = new Set(thisWeek().map(x => x.n)).size, N = plan.days.length, w = el("div", "wel dn"), b = el("div", "bt"), all = plan.days[day].items.flatMap(i => [i].concat(i.alts)), used = all.filter((i, j) => { const q = X.kg[i.man]; return q && q.k && q.fin && all.findIndex(z => z.man === i.man) === j; }); let felt = l.f || "";
    w.append(scene("goal", "full"), logo()); b.style.marginTop = "auto"; b.append(el("h1", "", "Day " + (day + 1) + " done 👌"), el("p", "", wk + " of " + N + " this week. " + (wk >= N ? "That’s your whole week. Rest well." : "Now walk 30 minutes, then eat real protein.")));
    const msg = () => "Hi Kam, day " + (day + 1) + " done 👌\n\n" + title(day) + (short ? ", the short one" : "") + (l.m && l.m < 240 ? ", " + l.m + " min" : "") + "\n" + wk + " of " + N + " this week" + (felt ? "\nIt felt: " + felt : "") + (used.length ? "\n\nMy weights:\n" + used.map(i => i.name + " " + num(X.kg[i.man].k) + "kg").join("\n") : "");
    const mark = () => { used.forEach(i => { const q = X.kg[i.man]; q.p = q.k; q.ok = felt !== "too hard"; }); save(); }, g = wa("go", "Send it to Kam", msg()), c = el("div", "ch"); mark();
    b.append(el("h3", "", "How did it feel?")); ["Easy", "Just right", "Too hard"].forEach(t => { const x = bt(felt === t.toLowerCase() ? "on" : "", t, () => { felt = t.toLowerCase(); l.f = felt; mark(); [...c.children].forEach(z => { z.className = z === x ? "on" : ""; }); g.href = WA + encodeURIComponent(msg()); }); c.append(x); });
    b.append(c, g, bt("alt", "What do I eat now?", () => show(2)), bt("alt", "Back to my training", () => show(0))); w.append(b); $.append(w); top();
  }

  function week() {
    const wk = thisWeek(), nd = new Set(wk.map(x => x.n)).size, N = plan.days.length, s = head("gym", nd + " of " + N + " done.", nd >= N ? "That’s the whole week. Rest, walk, eat." : "Missed a day? Do the next one. Never double up.");
    s.append(el("h2", "", "Your days")); const g = el("div", "wk"); plan.days.forEach((d, i) => { const ok = wk.some(x => x.n === i), b = bt("", null, () => { day = i; show(0); }), t = el("div"); t.append(el("b", "", "Day " + (i + 1) + ", " + title(i).replace(/^[A-Z]/, c => c.toLowerCase())), el("span", "", d.items.length + " moves")); b.append(t, el("em", "", ok ? "Done" : i === (S.last + 1) % N ? "Next" : "")); g.append(b); }); s.append(g);
    s.append(el("h2", "sp", "Every muscle, every week")); const T = window.KAMLIFE_BUILD.slots, m = el("div", "mu"); MUSCLES.forEach(x => { const r = el("div"); r.append(el("span", "", x)); plan.days.forEach((d, i) => { const hit = d.items.some(y => T[y.slot].hits.includes(x)), c = el("i", hit ? "on" : "", "Day " + (i + 1)); if (!hit) c.setAttribute("aria-hidden", "true"); r.append(c); }); m.append(r); }); s.append(m);
    if (yr) { const w = nowWeek(), Y = window.KAMLIFE_YEAR, fold = (a, l) => { const d = el("details", "tw"); d.append(el("summary", "", a)); l.forEach(([x, y, z]) => { const p = el("p"); p.append(el("b", "", x + ": "), y + (z ? " " + z : "")); d.append(p); }); s.append(d); };
      s.append(el("h2", "sp", yr.title), el("p", "why", yr.who)); fold("Your 7 weeks", Y.WEEKS.map((x, i) => { const t = (yr.weeks || [])[i] || x; return ["Week " + (i + 1) + (i === w.n ? ", now" : ""), t[0] + ".", t[1]]; })); fold("What comes first this year", yr.first.map(x => [x[1], x[2]])); fold("Your 2027", yr.road); fold("When life happens", yr.life); }
    s.append(el("h2", "sp", "Your rules")); const b = el("div", "wh"); plan.rules.forEach(r => { const k = r.indexOf(": "), p = el("p"); if (k > 0) p.append(el("b", "", r.slice(0, k) + ": "), r.slice(k + 2)); else p.textContent = r; b.append(p); }); s.append(b);
    const a = wa("go", "Send Kam my week", "Hi Kam, my week 👌\n\nTraining: " + nd + " of " + N + " days" + (wk.length ? "\n" + wk.map(x => "Day " + (x.n + 1) + (x.f ? ", " + x.f : "")).join("\n") : "") + "\nSteps a day, about: \nMy weight now: \nThe hard part: "); a.style.marginTop = "22px"; s.append(a);
  }
  function food() {
    const has = !!get("kl-plate").plan, s = head("kitchen", "Eat for it.", "Training tells your body to build. Food is what it builds with."), c = (a, l) => { const w = el("div", "wh"); w.append(el("h3", "", a)); l.forEach(x => w.append(el("p", "", x))); s.append(w); }, a = el("a", "go", has ? "Open my plates" : "Build my plates"); a.href = "/plan/plate/"; s.append(a); if (!has) s.append(el("p", "sm", "Two minutes. You tap the foods you eat, and you get your week and your shopping list."));
    if (yr) { const Y = window.KAMLIFE_YEAR, f = yr.fuel, K = "kl-kg-" + code, m = get(K), kg = m.kg || f.kg, meat = Y.MEAT[m.meat] ? m.meat : "Chicken", carb = Y.CARB[m.carb] ? m.carb : "Rice", e = Y.eat(f, kg, meat, carb), set = x => { put(K, { ...get(K), ...x }); show(2); }, n = x => Math.round(x / 10) * 10;
      const h = el("h2", "sp", f.goal + "."); s.append(h, el("p", "why", f.say)); const b = el("div", "big3"); b.style.marginTop = "16px"; [[String(n(e.kcal)).replace(/(\d)(\d{3})$/, "$1 $2"), "calories a day"], [e.protein + "g", "protein a day"]].forEach(([a, x]) => { const d = el("div"); d.append(el("b", "", a), x); b.append(d); }); s.append(b);
      const g = el("div", "kg"), v = el("div"); v.append(el("b", "", num(kg) + " kg"), f.ask && !m.kg ? "Is this your weight? Set it, the food follows." : "Your weight. The food follows it."); g.append(bt("", "–", () => set({ kg: Math.max(f.min, kg - .5) })), v, bt("", "+", () => set({ kg: Math.min(f.max, kg + .5) }))); g.children[0].setAttribute("aria-label", "Less"); g.children[2].setAttribute("aria-label", "More"); s.append(g);
      const ch = (l, cur, key) => { const d = el("div", "ch"); d.style.marginTop = "10px"; l.forEach(x => d.append(bt(x === cur ? "on" : "", x, () => set({ [key]: x })))); s.append(d); }; ch(Object.keys(Y.MEAT), meat, "meat"); ch(Object.keys(Y.CARB), carb, "carb");
      const w = el("div", "wh"); e.meals.forEach(x => { const p = el("p"); p.append(el("b", "", x.t + ": "), x.what); w.append(p); }); s.append(w); const q = el("details", "tw"); q.append(el("summary", "", "When to change it")); for (let i = 0; i < f.adjust.length; i += 2) { const p = el("p"); p.append(el("b", "", f.adjust[i] + " "), f.adjust[i + 1]); q.append(p); } q.append(el("p", "", f.keep)); s.append(q, el("p", "sm", "Calories are estimates. " + yr.steps)); }
    c("Before you train", ["A banana, or a slice of bread, about 45 minutes before.", "Early morning and your stomach says no? Water is fine. Eat well after."]); c("After you train", ["Real protein within two hours, one to two palms: eggs, chicken, pilchards, mince or beans.", "Have your starch here too. Pap, rice or potatoes, one fist."]); c("The rest of the day", ["Water next to you all day.", yr ? yr.steps : "10 000 steps. Your 30 minute walk counts.", "Seven hours of sleep. Muscle is built at night, not in the gym."]);
  }
  function ask() {
    const s = head("careful", "Stuck?", "The answer is probably here. If not, ask Kam."), q = (a, ...l) => { const d = el("details", "tw"); d.append(el("summary", "", a)); l.forEach(x => d.append(el("p", "", x))); s.append(d); };
    q("The machine is taken", "Open the move and tap “I can’t do this one”. Take any version, same sets. Never skip the muscle."); q("I missed days", "Do the next day on your list. Don’t do two in one day, and don’t start over."); q("How heavy must I go?", "The last 2 reps must be hard, but still clean. If you could do 5 more, it’s too light.", "All your sets hit 12 with good form? Add a little next time."); q("I’m so sore", "Normal in the first two weeks, and after a break. Walk, drink water, and train the next day on your list.", "Sharp pain is different. Stop that move and tell Kam."); if (plan.sex === "f") { q("My period started", "Train how you feel. Lighter is fine, walking is fine. The scale can go up for a few days, that’s water."); q("I’m pregnant, or just had a baby", "Stop the programme and talk to your doctor or midwife first. Then tell Kam."); }
    q("I’m travelling or can’t get to the gym", "Ask Kam for a home version. You only need your body, or a backpack with books."); q("The scale isn’t moving", "Look at three things: your waist, your clothes and your weights. Then send Kam your week."); q("I feel out of place in the gym", "Everyone started there. Your moves are on your phone, so you always know what’s next. Earphones in, one move at a time.");
    const a = wa("go", "Ask Kam", "Hi Kam, "); a.style.marginTop = "22px"; s.append(a, el("p", "sm", "KamLife is fitness coaching, not medical advice. If you have an injury or a health condition, check with your doctor first."));
  }
  window.addEventListener("popstate", () => { if (live) show(0); });
  document.addEventListener("visibilitychange", () => { if (live && document.visibilityState === "visible") awake(true); });
  function blank() { if (plan) return; wipe(); const w = el("div", "stop"); w.append(scene("gym", "full"), logo(), el("h1", "", "Let’s get you the right link."), el("p", "", "This one doesn’t open your training. Message Kam and he sends you yours."), wa("go", "Message Kam", "Hi Kam, my training link isn’t opening. Can you send me mine?")); $.append(w); }
  window.KAMLIFE_TRAIN = { next: () => "", reps: () => [], show: (_, p) => { plan = p; code = (/^#k-([a-z0-9]{6,12})$/.exec(location.hash) || [])[1] || ""; yr = (window.KAMLIFE_YEARS || {})[code] || null; load(); short = false; const k = Object.keys(S.done).pop(); day = k ? +k.split(".")[0] : (S.last + 1) % p.days.length; if (!p.days[day]) day = 0; show(0); } };
  window.addEventListener("hashchange", () => { plan = null; setTimeout(blank); }); setTimeout(blank);
})();
