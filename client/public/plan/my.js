"use strict";
(function () {
  const box = document.getElementById("my"); if (!box) return;
  const F = window.KAMLIFE_FOOD || {};
  const el = (t, c, x) => { const n = document.createElement(t); if (c) n.className = c; if (x != null) n.textContent = x; return n; };
  const code = () => { const m = /^#k-([a-z0-9]{6,12})$/.exec(location.hash || ""); return m ? m[1] : null; };
  const store = { get(k) { try { return JSON.parse(localStorage.getItem(k) || "[]"); } catch { return []; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };
  function section(title, sub) { const s = el("section", "f-sec"); s.append(el("h2", "", title)); if (sub) s.append(el("p", "f-sub", sub)); return s; }
  function render() {
    box.textContent = "";
    const c = code(), f = c && F[c], h1 = document.querySelector("h1");
    if (!f) { if (h1) h1.textContent = c && (window.KAMLIFE_CLIENTS || {})[c] ? "Your plan" : "Your programme"; return; }
    if (h1) h1.textContent = "Your plan";
    const jump = el("p", "f-jump"); const a1 = el("a", "", "Food"); a1.href = "#f-food"; const a2 = el("a", "", "Training"); a2.href = "#f-train";
    [a1, a2].forEach(a => a.onclick = e => { e.preventDefault(); document.getElementById(a.getAttribute("href").slice(1)).scrollIntoView({ behavior: "smooth" }); });
    jump.append(a1, a2); box.append(jump);
    const intro = el("p", "f-lead", f.lead); intro.id = "f-food"; box.append(intro);
    if (f.note) box.append(el("p", "f-note", f.note));
    if (f.heard) { const hs = section("What you told me"); const ul0 = el("ul", "f-heard"); f.heard.forEach(h => ul0.append(el("li", "", h))); hs.append(ul0); box.append(hs); }

    const big = section("The 3 things that change everything"); const ol = el("ol", "f-big");
    f.big3.forEach(([t, d]) => { const li = el("li"); li.append(el("strong", "", t), el("span", "", d)); ol.append(li); }); big.append(ol);
    const plate = el("p", "f-plate"); f.plate.forEach(p => plate.append(el("span", "", p))); big.append(plate); box.append(big);

    const din = section("Your dinners, made better", "Your own meals with small upgrades. Tap one to see how.");
    f.dinners.forEach((d, i) => { const det = el("details", "f-dish"); if (i === 0) det.open = true; const sum = el("summary");
      sum.append(el("strong", "", d.name), el("small", "", d.time)); det.append(sum, el("p", "f-why", d.why));
      const ol2 = el("ol", "f-how"); d.how.forEach(x => ol2.append(el("li", "", x))); det.append(ol2, el("p", "f-tip", "💡 " + d.tip)); din.append(det); });
    box.append(din);

    const wk = section("Your week", "Lunch: " + f.lunch); const dl = el("dl", "f-week");
    const today = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][new Date().getDay()];
    f.week.forEach(([d, m]) => { const row = el("div", d === today ? "f-today" : ""); row.append(el("dt", "", d === today ? d + " · today" : d), el("dd", "", m)); dl.append(row); });
    wk.append(dl); box.append(wk);

    const sw = section("Your food, made better", "Same food you like. Small changes.");
    f.swaps.forEach(([a, b]) => { const r = el("p", "f-swap"); r.append(el("s", "", a), el("span", "", b)); sw.append(r); }); box.append(sw);

    const bf = section("Breakfast");
    f.breakfast.forEach(([a, b]) => { const r = el("p", "f-item"); r.append(el("strong", "", a), el("span", "", b)); bf.append(r); });
    const sn = el("div", "f-snacks"); sn.append(el("p", "f-yes", "✅ " + f.snacks.yes), el("p", "f-care", "⚠️ " + f.snacks.care), el("p", "f-later", "🕒 " + f.snacks.later));
    bf.append(el("h3", "", "Snacks"), sn); box.append(bf);

    const mv = section("Moving"); const ul = el("ul", "f-move"); f.move.forEach(m => ul.append(el("li", "", m))); mv.append(ul); box.append(mv);

    const key = "kl-shop-" + c; let got = store.get(key);
    const sh = section("Shopping list", "Tick as you go. Shoprite, Checkers or Pick n Pay all have everything.");
    f.shop.forEach(([g, items]) => { sh.append(el("h3", "", g)); const list = el("div", "f-shop");
      items.forEach(it => { const lab = el("label"); const cb = el("input"); cb.type = "checkbox"; cb.checked = got.includes(it);
        cb.onchange = () => { got = cb.checked ? [...new Set([...got, it])] : got.filter(x => x !== it); store.set(key, got); };
        lab.append(cb, el("span", "", it)); list.append(lab); }); sh.append(list); });
    const text = "🛒 My KamLife shopping list\n\n" + f.shop.map(([g, items]) => g + ": " + items.join(", ")).join("\n");
    const wa = el("a", "f-send", "Send the list to my WhatsApp"); wa.href = "https://wa.me/?text=" + encodeURIComponent(text); wa.target = "_blank"; wa.rel = "noopener";
    sh.append(wa); box.append(sh);

    const tr = el("h2", "f-train", "Your training"); tr.id = "f-train"; box.append(tr);
  }
  window.addEventListener("hashchange", render); window.addEventListener("kl:refresh", render); render();
})();
