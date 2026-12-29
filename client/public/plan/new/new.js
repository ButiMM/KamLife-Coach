"use strict";
(function () {
  const $ = document.getElementById("app"), B = window.KAMLIFE_BUILD, KAM = "https://wa.me/27658829664?text=", SITE = "https://www.kamlife.co.za/plan/";
  const el = (t, c, x) => { const n = document.createElement(t); if (c) n.className = c; if (x != null) n.textContent = x; return n; };
  const bt = (c, x, f) => { const b = el("button", c, x); b.type = "button"; b.onclick = f; return b; };
  const wa = (x, href, c) => { const a = el("a", c || "go", x); a.href = href; a.rel = "noopener"; return a; };
  const logo = () => { const a = el("span", "lg", "Kam"); a.append(el("i", "", "Life")); return a; };
  const MULTI = ["lc", "le", "cp", "pd", "pl", "sr", "cb"], GYM = B.GYM, low = s => s[0].toLowerCase() + s.slice(1);
  const HOME = [["db", "Dumbbells"], ["bn", "A bench"], ["multi", "A home multi-gym"], ["bd", "Resistance bands"], ["st", "A step or box"], ["bb", "A barbell"], ["none", "Nothing, only my body"]];
  const MISS = [["none", "Nothing, it has everything"], ["lp", "No leg press"], ["hs", "No hack squat"], ["lc", "No leg curl"], ["le", "No leg extension"], ["cb", "No cables"], ["pd", "No pec deck"], ["sp", "No shoulder press machine"]];
  const FOC = { f: [["g", "Glutes and legs"], ["b", "Back and shoulders"], ["a", "Arms"], ["", "All of it"]], m: [["b", "Back and shoulders"], ["a", "Arms"], ["g", "Legs"], ["", "All of it"]] };
  const CARE = [["none", "Nothing. I’m good"], ["knee", "My knee"], ["back", "My lower back"], ["shoulder", "My shoulder"], ["other", "Another old injury"], ["cond", "Blood pressure, diabetes or another condition"], ["stop", "I’m pregnant, had a baby recently, or have a heart condition or recent surgery"], ["minor", "I’m under 18"]];
  const A = { kit: [], miss: [], care: [] }, forKam = () => location.hash === "#kam"; let at = 0;
  const cfg = () => { const gym = A.at === "gym"; let kit; if (gym) kit = GYM.filter(k => !A.miss.includes(k)); else { kit = A.kit.filter(k => !["none", "multi"].includes(k)); if (A.kit.includes("multi")) kit = [...new Set(kit.concat(MULTI))]; } return { sex: A.sex, days: A.days, focus: A.focus || "", keep: true, gym, kit, name: A.name || "" }; };
  const focus = c => (FOC[c.sex].find(x => x[0] === (c.focus || "")) || ["", "All of it"])[1];
  const careText = () => A.care.filter(x => x !== "none").map(x => CARE.find(c => c[0] === x)[1].replace(/^(My|I’m|Another) /, "")).join(", ");
  function frame(title, why, n) { $.textContent = ""; const t = el("div", "top"); t.append(logo()); if (at) t.append(bt("", "Back", () => { at--; step(); })); $.append(t); const p = el("div", "pr"), i = el("i"); i.style.width = Math.round(n * 100) + "%"; p.append(i); $.append(p, el("h1", "", title)); if (why) $.append(el("p", "why", why)); window.scrollTo(0, 0); }
  const go = () => { at++; step(); };
  const one = (list, key, two) => { const o = el("div", "op" + (two ? " two" : "")); list.forEach(([v, t]) => { const b = bt(A[key] === v ? "on" : "", t, () => { A[key] = v; [...o.children].forEach(x => { x.className = x === b ? "on" : ""; x.setAttribute("aria-pressed", x === b); }); setTimeout(go, 200); }); b.setAttribute("aria-pressed", A[key] === v); o.append(b); }); $.append(o); };
  const many = (list, key) => { const o = el("div", "op"), d = el("div", "dk"), n = bt("go", "Next", go), alone = ["none", "stop", "minor"], paint = () => { [...o.children].forEach((b, i) => { const on = A[key].includes(list[i][0]); b.className = on ? "on" : ""; b.setAttribute("aria-pressed", on); }); n.disabled = !A[key].length; }; list.forEach(([v, t]) => o.append(bt("", t, () => { const had = A[key].includes(v); A[key] = had ? A[key].filter(x => x !== v) : alone.includes(v) ? [v] : A[key].filter(x => !alone.includes(x)).concat(v); paint(); }))); d.append(n); $.append(o, d); paint(); };
  const STEPS = [
    () => { frame("Let’s set up your training.", "One minute. Tap your answers, then send them to me.", .08); const l = el("label", "", "Your first name"), i = el("input"); l.htmlFor = i.id = "nm"; i.autocomplete = "given-name"; i.maxLength = 20; i.value = A.name || ""; i.oninput = () => { A.name = i.value.trim(); n.disabled = !A.name || !A.sex; }; const o = el("div", "op two"), d = el("div", "dk"), n = bt("go", "Next", go); [["f", "Woman"], ["m", "Man"]].forEach(([v, t]) => { const b = bt(A.sex === v ? "on" : "", t, () => { A.sex = v; [...o.children].forEach(x => { x.className = x === b ? "on" : ""; }); n.disabled = !A.name; }); o.append(b); }); n.disabled = !A.name || !A.sex; d.append(n); $.append(l, i, o, d); },
    () => { frame("Where do you train?", "", .25); one([["gym", "At a gym"], ["home", "At home"]], "at"); },
    () => A.at === "gym" ? (frame("Is anything missing at your gym?", "Not sure? Tap the first one. You can swap any move later.", .4), many(MISS, "miss")) : (frame("What do you have at home?", "Tap everything you have.", .4), many(HOME, "kit")),
    () => { frame("How many days can you train?", "Be honest. The days you’ll really do.", .55); one([[2, "2 days"], [3, "3 days"], [4, "4 days"]], "days"); },
    () => { frame("What do you want to change most?", "It gets extra sets. We still train everything.", .7); one(FOC[A.sex], "focus"); },
    () => { frame("Anything I must take care with?", "Tap all that fit.", .85); many(CARE, "care"); },
    last
  ];
  function last() {
    const stop = A.care.includes("stop") || A.care.includes("minor"), c = cfg(), code = B.encode(c), g = A.at === "gym", miss = A.miss.filter(x => x !== "none").map(x => low(MISS.find(m => m[0] === x)[1])).join(", "), kit = A.kit.map(x => low(HOME.find(m => m[0] === x)[1])).join(", ");
    if (stop) { frame("Let’s talk first.", A.care.includes("minor") ? "You’re under 18, so I need to talk to your parent or guardian before we train." : "Your health comes first. Tell me more, and check with your doctor, before you start.", 1); const d = el("div", "dk"); d.append(wa("Message Kam", KAM + encodeURIComponent("Hi Kam, it’s " + A.name + ". I want to talk to you before I start my training."))); $.append(d); return; }
    if (forKam()) { location.hash = "c=" + code.slice(1); return; }
    const msg = ["Hi Kam, here’s my training setup 👌", "", A.name + ", " + (A.sex === "f" ? "woman" : "man"), (g ? "Gym" + (miss ? " (" + miss + ")" : "") : "Home: " + kit) + ", " + A.days + " days", "Focus: " + low(focus(c)), "Take care with: " + (careText() || "nothing"), "", "For you to check: " + SITE + "new/#c=" + code.slice(1)].join("\n");
    frame("That’s it, " + A.name + ".", "Send it to me. I check it, then I send you your training link.", 1);
    const s = el("div", "sum"); [["Training", g ? "At a gym" : "At home"], ["Days", String(A.days)], ["Focus", focus(c)], ["Take care with", careText() || "Nothing"]].forEach(([a, b]) => { const p = el("p"); p.append(el("span", "", a), el("b", "", b)); s.append(p); });
    const d = el("div", "dk"); d.append(wa("Send it to Kam", KAM + encodeURIComponent(msg))); $.append(s, d);
  }
  function step() { if (forKam() && at === 0) A.name = A.name || ""; STEPS[at](); }
  function check(code) {
    let c = B.decode("#" + code); $.textContent = ""; if (!c) { $.append(logo(), el("h1", "", "This link is broken."), el("p", "why", "Ask them to send it again, or set it up yourself.")); const d = el("div", "dk"); d.append(bt("go", "Set it up myself", () => { location.hash = "kam"; location.reload(); })); $.append(d); return; }
    let msg = ""; const start = c;
    const draw = () => {
      const y = window.scrollY, p = B.build(c, new Date(2027, 0, 4)), link = SITE + "t/" + B.encode(c), n = c.name || "your client", wait = Date.now() < Date.parse("2027-01-04T00:00:00+02:00"); $.textContent = "";
      const t = el("div", "top"); t.append(logo()); $.append(t); const h = el("h1", "", (c.name ? c.name + "’s" : "This") + " training."); h.style.marginTop = "26px"; $.append(h, el("p", "why", p.place + ", " + c.days + " days. " + (c.sex === "f" ? "Woman." : "Man.") + " Injuries are in their message. Tap Swap on any move that doesn’t suit them."));
      const seg = (l, list, k) => { $.append(el("p", "lbl", l)); const s = el("div", "seg"); list.forEach(([v, x]) => { const b = bt((c[k] || "") === v ? "on" : "", x, () => { c = { ...c, [k]: v }; msg = ""; draw(); }); s.append(b); }); $.append(s); };
      seg("Days", [[2, "2"], [3, "3"], [4, "4"]], "days"); seg("Extra sets for", FOC[c.sex], "focus"); $.append(el("p", "ste", msg));
      p.days.forEach((d, i) => { $.append(el("h2", "", "Day " + (i + 1) + ". " + d.title.replace(/\s*\(.*$/, ""))); const l = el("div", "ls"); d.items.forEach(m => { const b = bt("", null, () => { const ix = B.library.findIndex(v => v.n === m.name); if (ix < 0) return; const nx = { ...c, no: [...new Set((c.no || []).concat(ix))] }, now = B.build(nx, new Date(2027, 0, 4)).days[i].items.map(q => q.name); if (now.includes(m.name)) msg = "There’s no other version of that one with what they have."; else { c = nx; msg = "Swapped out " + m.name + "."; } draw(); }); b.append(el("span", "", m.name), el("small", "", m.sets + " sets of 10–12, " + m.muscle.toLowerCase()), el("em", "", "Swap")); l.append(b); }); $.append(l); });
      if ((c.no || []).length) { const u = bt("alt", "Undo my swaps", () => { c = { ...c, no: start.no || [] }; msg = ""; draw(); }); u.style.marginTop = "22px"; $.append(u); }
      const see = wa("See it the way they see it", link, "alt"); see.style.marginTop = "12px"; see.target = "_blank"; $.append(see);
      const text = (c.name ? c.name + ", your" : "Your") + " training is ready 👌\n\n" + link + "\n\nPIN it in our chat 📌 Tap it every time you train." + (wait ? " We start MONDAY 🔥" : ""), d = el("div", "dk"); d.append(wa("Send it to " + n, "https://wa.me/?text=" + encodeURIComponent(text))); $.append(d); window.scrollTo(0, y);
    }; draw();
  }
  function open() { const m = /^#c=([\w%.~’'-]+)$/.exec(location.hash); if (m) check(m[1]); else { at = 0; step(); } }
  window.addEventListener("hashchange", open); open();
})();
