"use strict";
(function () {
  const C = window.KAMLIFE_CLIENTS || {}, F = window.KAMLIFE_FOOD || (window.KAMLIFE_FOOD = {});
  const WA = "https://wa.me/27658829664", NS = "http://www.w3.org/2000/svg";
  const fromFile = new Set(Object.keys(F));
  const el = (t, c, x) => { const n = document.createElement(t); if (c) n.className = c; if (x != null) n.textContent = x; return n; };
  const code = () => { const m = /^#k-([a-z0-9]{6,12})$/.exec(location.hash || ""); return m && C[m[1]] && C[m[1]].b ? m[1] : null; };
  const api = (p, o) => fetch("/api/my/" + code() + p, o).then(r => r.ok ? r.json() : r.json().then(j => Promise.reject(j), () => Promise.reject({})));
  const post = (p, body) => api(p, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body || {}) });
  const calm = () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  let S = { consent: false, about: null, plan: null }, sheet = null;

  const QS = [
    { k: "eat", q: "What do you eat on a normal day?", sub: "Breakfast, lunch, supper, snacks, drinks. Tap what fits, then add the rest in your own words.", multi: ["Pap", "Rice", "Bread", "Oats or Weetbix", "Cereal", "Eggs", "Chicken", "Mince", "Wors or polony", "Pilchards or tuna", "Samp and beans", "Potatoes", "Veg or salad", "Fruit", "Yoghurt or maas", "Tea with sugar", "Cooldrink or juice"], ph: "Like: tea and 2 slices of bread, pap and chicken at night" },
    { k: "cook", q: "What do you cook at home?", sub: "The meals you make again and again.", multi: ["Chicken stew", "Mince with rice or pasta", "Pap and wors", "Pilchards", "Curry", "Spaghetti", "Samp and beans", "Stir-fry", "Braai", "Mogodu", "I hardly cook"], ph: "Anything else you cook" },
    { k: "takeaway", q: "Which takeaways do you buy?", sub: "No judging. We'll work with them.", multi: ["KFC", "Nando's", "Chicken Licken", "Steers", "McDonald's", "Debonairs", "Romans", "Spur", "Wimpy", "Kota", "Shisanyama", "Hardly ever"], ph: "What you usually order" },
    { k: "shop", q: "Where do you shop?", sub: "Your shopping list will fit your shop.", multi: ["Shoprite", "Checkers", "Pick n Pay", "Boxer", "Spar", "Woolworths", "Makro", "Usave", "Spaza shop"] },
    { k: "dinner", q: "What time do you eat dinner?", sub: "On most nights.", one: ["Before 7pm", "7 to 8pm", "8 to 9pm", "After 9pm", "It changes"] },
    { k: "wont", q: "Anything you won't eat?", sub: "We'll leave it out completely.", multi: ["Pork", "Red meat", "Fish", "Eggs", "Dairy", "I eat halaal", "I'm vegetarian", "I eat everything"], ph: "Anything else to leave out" },
    { k: "health", q: "Anything Koketso should know first?", sub: "To keep you safe. Only you and Koketso see this.", multi: ["Pregnant or breastfeeding", "A health condition, like diabetes or high blood pressure", "On medication", "I've had an eating disorder", "None of these"], none: "None of these" },
  ];
  const ans = {};

  function ring(cls) {
    const svg = document.createElementNS(NS, "svg"); svg.setAttribute("viewBox", "0 0 140 140"); svg.setAttribute("class", cls); svg.setAttribute("aria-hidden", "true");
    const L = 2 * Math.PI * 52; let at = 0;
    [["var(--veg)", .5], ["var(--ember)", .25], ["var(--maize)", .25]].forEach(([col, part], i) => {
      const s = document.createElementNS(NS, "circle"); ["cx", "cy"].forEach(a => s.setAttribute(a, "70")); s.setAttribute("r", "52"); s.setAttribute("stroke", col); s.setAttribute("class", "kb-seg");
      s.style.setProperty("--len", (L * part - 4).toFixed(1)); s.style.animationDelay = i * 140 + "ms"; s.setAttribute("transform", `rotate(${-90 + at * 360} 70 70)`); at += part; svg.append(s);
    });
    return svg;
  }
  function close() { if (sheet) { sheet.remove(); sheet = null; document.documentElement.classList.remove("kb-lock"); } }
  function open() {
    close(); sheet = el("div", "kb-sheet"); sheet.setAttribute("role", "dialog"); sheet.setAttribute("aria-modal", "true"); sheet.setAttribute("aria-label", "Build my food plan");
    document.body.append(sheet); document.documentElement.classList.add("kb-lock");
  }
  function frame(step, back) {
    sheet.textContent = "";
    const top = el("div", "kb-top"); const b = el("button", "kb-back", back ? "‹ Back" : "Close"); b.type = "button"; b.onclick = back || close; top.append(b);
    if (step != null) { const bar = el("div", "kb-bar"); bar.setAttribute("aria-label", `Question ${step + 1} of ${QS.length}`); QS.forEach((_, i) => bar.append(el("i", i <= step ? "on" : ""))); top.append(bar); }
    const body = el("div", "kb-body"); const foot = el("div", "kb-foot"); sheet.append(top, body, foot); return { body, foot };
  }
  function intro() {
    open(); const { body, foot } = frame(null);
    body.append(ring("kb-ring"), el("h2", "kb-q", "Your food plan, from your own food"), el("p", "kb-sub", `${QS.length} quick questions about what you already eat, cook and buy. Your plan comes back in about a minute.`));
    if (!S.consent) body.append(el("p", "kb-small", "Your answers are saved so your plan and answers fit you. Only you and Koketso see them. These are general healthy-eating suggestions, not medical advice."));
    const go = el("button", "kb-go", "Start"); go.type = "button";
    go.onclick = () => { go.disabled = true; (S.consent ? Promise.resolve() : post("/log", { kind: "consent" }).then(() => { S.consent = true; })).then(() => ask(0, 1), () => { go.disabled = false; }); };
    foot.append(go); go.focus();
  }
  function ask(i, dir) {
    const Q = QS[i]; const { body, foot } = frame(i, () => i ? ask(i - 1, -1) : intro());
    body.classList.add(dir < 0 ? "kb-in-back" : "kb-in");
    const a = ans[Q.k] || (ans[Q.k] = { picks: [], text: "" });
    const h = el("h2", "kb-q", Q.q); h.id = "kb-q"; body.append(h, el("p", "kb-sub", Q.sub));
    const chips = el("div", "kb-chips"); chips.setAttribute("role", "group"); chips.setAttribute("aria-labelledby", "kb-q");
    const next = el("button", "kb-go", i === QS.length - 1 ? "Build my plan" : "Next"); next.type = "button";
    const ready = () => { next.disabled = !(a.picks.length || a.text.trim()); };
    (Q.multi || Q.one).forEach(t => {
      const c = el("button", "kb-chip", t); c.type = "button"; c.setAttribute("aria-pressed", a.picks.includes(t) ? "true" : "false");
      c.onclick = () => {
        const on = !a.picks.includes(t);
        if (Q.one) a.picks = on ? [t] : [];
        else if (Q.none && t === Q.none) a.picks = on ? [t] : [];
        else a.picks = on ? [...a.picks.filter(x => x !== Q.none), t] : a.picks.filter(x => x !== t);
        chips.querySelectorAll(".kb-chip").forEach(x => x.setAttribute("aria-pressed", a.picks.includes(x.textContent) ? "true" : "false")); ready();
        if (Q.one && on) setTimeout(() => next.click(), calm() ? 0 : 220);
      };
      chips.append(c);
    });
    body.append(chips);
    if (Q.ph) {
      const t = el("textarea", "kb-text"); t.rows = 2; t.placeholder = Q.ph; t.value = a.text; t.setAttribute("aria-label", Q.ph); t.oninput = () => { a.text = t.value.slice(0, 300); ready(); };
      body.append(t, el("p", "kb-mic", "🎤 Rather say it? Tap the mic on your keyboard."));
    }
    next.onclick = () => i < QS.length - 1 ? ask(i + 1, 1) : build(collect());
    foot.append(next); ready();
  }
  function collect() {
    const out = {};
    QS.forEach(Q => { const a = ans[Q.k] || { picks: [], text: "" };
      out[Q.k] = Q.k === "health" ? a.picks.map(p => p === Q.none ? "none" : p) : [a.picks.join(", "), a.text.trim()].filter(Boolean).join(". "); });
    return out;
  }
  function building(words) {
    if (!sheet) open(); const { body } = frame(null); body.classList.add("kb-mid");
    const line = el("p", "kb-using", ""); line.setAttribute("aria-live", "polite");
    body.append(ring("kb-ring kb-ring-big"), el("h2", "kb-q", "Building your plan from your food"), line);
    const list = words.length ? words : ["your food"]; let n = 0;
    const tick = () => { line.textContent = "Using " + list[n % list.length].toLowerCase() + "…"; n++; };
    tick(); return calm() ? 0 : setInterval(tick, 1300);
  }
  function build(about) {
    const words = about ? Object.values(ans).flatMap(a => a.picks).filter(w => !/^(None|I |Hardly|It )/.test(w)) : [];
    const t = building(words);
    post("/build", about ? { about } : {}).then(r => {
      clearInterval(t);
      if (r.to === "koketso") return koketso();
      S.plan = r.plan; if (about) S.about = about; F[code()] = r.plan; close();
      window.dispatchEvent(new Event("kl:refresh"));
      const n = document.getElementById("f-food"); if (n) n.scrollIntoView({ behavior: calm() ? "auto" : "smooth", block: "start" });
    }, e => {
      clearInterval(t); const { body, foot } = frame(null);
      body.append(el("h2", "kb-q", e && e.error === "slow down" ? "That's enough building for today" : "Couldn't build it just now"),
        el("p", "kb-sub", e && e.error === "slow down" ? "Your answers are saved. Try again tomorrow, or message Koketso." : "Your answers are saved. Tap Try again in a minute."));
      const again = el("button", "kb-go", "Try again"); again.type = "button"; again.onclick = () => build(null); if (!(e && e.error === "slow down")) foot.append(again);
    });
  }
  function koketso() {
    const { body, foot } = frame(null);
    body.append(el("h2", "kb-q", "This one's for Koketso"), el("p", "kb-sub", "Thanks for telling us. With what you shared, Koketso works out your food with you himself, so it's safe for you. Message him and he'll sort it out."));
    const k = el("a", "kb-go kb-wa", "Message Koketso"); k.href = WA; k.target = "_blank"; k.rel = "noopener"; foot.append(k);
  }
  function paint() {
    const c = code(); if (!c) return;
    const box = document.getElementById("my"); if (!box || fromFile.has(c)) return;
    if (!S.plan) {
      const inv = el("section", "kb-invite"); inv.id = "f-food";
      inv.append(ring("kb-ring"), el("h2", "", "Your food plan builds itself"), el("p", "", "Tell us what you already eat, cook and buy. We turn it into your dinners, your week and your shopping list."));
      const go = el("button", "kb-go", "Build my food plan"); go.type = "button"; go.onclick = intro; inv.append(go, el("small", "", `${QS.length} quick questions, about 2 minutes`));
      box.append(inv); return;
    }
    const tr = document.getElementById("f-train"), redo = el("section", "kb-redo");
    redo.append(el("h2", "", "Keep it fresh"), el("p", "", "Refresh builds your plan again from your answers and everything you've asked below."));
    const row = el("div", "kb-row"), r1 = el("button", "kb-go", "Refresh my plan"), r2 = el("button", "kb-ghost", "Change my answers");
    r1.type = r2.type = "button"; r1.onclick = () => build(null); r2.onclick = intro; row.append(r1, r2); redo.append(row);
    box.insertBefore(redo, tr || null);
  }
  function load() {
    close(); const c = code(); if (!c) return;
    document.body.classList.add("kl-beta");
    if (!document.getElementById("kb-css")) { const l = el("link"); l.id = "kb-css"; l.rel = "stylesheet"; l.href = "/plan/beta.css"; document.head.append(l); }
    api("/beta").then(r => {
      S = { consent: !!r.consent, about: r.about, plan: r.plan };
      if (r.about) QS.forEach(Q => { const v = r.about[Q.k]; if (v == null) return; const all = Q.multi || Q.one, parts = Array.isArray(v) ? v.map(x => x === "none" ? Q.none : x) : String(v).split(/[.,] /);
        ans[Q.k] = { picks: parts.filter(p => all.includes(p)), text: parts.filter(p => !all.includes(p)).join(", ") }; });
      if (S.plan && !fromFile.has(c)) { F[c] = S.plan; window.dispatchEvent(new Event("kl:refresh")); } else paint();
    }, () => {});
  }
  window.addEventListener("kl:refresh", () => setTimeout(paint));
  window.addEventListener("hashchange", load); load();
})();
