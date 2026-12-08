"use strict";
(function () {
  const box = document.getElementById("my"); if (!box) return;
  const code = () => { const m = /^#k-([a-z0-9]{6,12})$/.exec(location.hash || ""); return m ? m[1] : null; };
  const el = (t, c, x) => { const n = document.createElement(t); if (c) n.className = c; if (x != null) n.textContent = x; return n; };
  const fmt = n => n == null ? "—" : Number(n).toLocaleString("en-ZA");
  const api = (p, o) => fetch("/api/my/" + code() + p, o).then(r => r.ok ? r.json() : r.json().then(j => Promise.reject(j), () => Promise.reject({})));
  const post = (kind, value) => api("/log", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ kind, value }) });
  let status = null;
  function say(t) { if (status) status.textContent = t; }
  function shrink(file) {
    return new Promise((ok, bad) => { const img = new Image(); img.onload = () => { const s = Math.min(1, 1024 / Math.max(img.width, img.height)); const c = document.createElement("canvas"); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s); c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); c.toBlob(b => b ? ok(b) : bad(), "image/jpeg", 0.82); URL.revokeObjectURL(img.src); }; img.onerror = bad; img.src = URL.createObjectURL(file); });
  }
  function consent() {
    box.textContent = "";
    const c = el("section", "my-card"); c.append(el("h2", "", "Your KamLife page"), el("p", "", "Log your steps, plates and weigh-ins here. They build your week, your food tips and your plan. Only you and Koketso see them."));
    const b = el("button", "my-go", "I agree, let's go 👌"); b.onclick = () => post("consent").then(load, () => alert("Try again in a minute"));
    c.append(b); box.append(c);
  }
  function render(w) {
    box.textContent = "";
    const log = el("section", "my-card"); log.append(el("h2", "", "Log today"));
    const photo = el("label", "my-go", "📸 Plate, steps screenshot or scale"); const f = el("input"); f.type = "file"; f.accept = "image/*"; f.hidden = true; photo.append(f);
    f.onchange = async () => { const file = f.files && f.files[0]; if (!file) return; say("Reading your photo…");
      try { const blob = await shrink(file); const r = await api("/photo", { method: "POST", headers: { "content-type": "image/jpeg" }, body: blob });
        say(r.type === "food" ? "✅ Saved: " + r.food + (r.tip ? ". Tip: " + r.tip : "") : r.type === "steps" && r.steps ? "✅ " + fmt(r.steps) + " steps saved" : r.type === "scale" && r.weight ? "✅ " + r.weight + " kg saved" : "Couldn't read that one. Try again or type the number 👌");
        load(true); } catch { say("Couldn't read that one. Try again or type the number 👌"); } f.value = ""; };
    const row = (label, kind, ph) => { const r = el("div", "my-row"); const i = el("input"); i.inputMode = "decimal"; i.placeholder = ph; i.setAttribute("aria-label", label); const b = el("button", "my-btn", "Save");
      b.onclick = () => { const v = parseFloat(String(i.value).replace(/[\s,]/g, "")); if (!v) return; post(kind, v).then(() => { say("✅ " + label + " saved"); i.value = ""; load(true); }, () => say("Check the number and try again")); }; r.append(i, b); return r; };
    const t = el("button", "my-btn wide", w.days[6].trained ? "Trained today ✅" : "I trained today 💪"); t.disabled = w.days[6].trained; t.onclick = () => post("trained").then(() => { say("✅ Session saved 🔥"); load(true); });
    status = el("p", "my-status"); log.append(photo, row("Steps", "steps", "Today's steps, e.g. 8400"), row("Weight", "weight", "Weigh-in, e.g. 82.4"), t, status); box.append(log);
    const wk = el("section", "my-card"); wk.append(el("h2", "", "My week"));
    const g = el("div", "my-stats"); const stat = (n, l) => { const d = el("div", "my-stat"); d.append(el("b", "", n), el("span", "", l)); g.append(d); };
    stat(fmt(w.avgSteps), "average steps"); stat(String(w.sessions), "sessions"); const wl = w.weights; stat(wl.length ? wl[wl.length - 1].kg + " kg" : "—", wl.length > 1 ? "from " + wl[0].kg + " kg" : "weight"); wk.append(g);
    const bars = el("div", "my-bars"); const max = Math.max(1, ...w.days.map(d => d.steps || 0));
    w.days.forEach(d => { const b = el("div", "my-bar"); const fill = el("i"); fill.style.height = Math.round(((d.steps || 0) / max) * 100) + "%"; b.append(fill, el("small", "", new Date(d.day + "T12:00:00").toLocaleDateString("en-ZA", { weekday: "short" }).slice(0, 2))); bars.append(b); });
    wk.append(bars); box.append(wk);
    const food = el("section", "my-card"); food.append(el("h2", "", "My food"));
    w.tips.forEach(x => food.append(el("p", "my-tip", "👉 " + x)));
    const meals = w.days.slice().reverse().flatMap(d => d.meals.map(m => ({ d: d.day, m }))).slice(0, 12);
    if (!meals.length) food.append(el("p", "my-muted", "Snap your plates and they show here, with tips from what you actually eat."));
    meals.forEach(({ m }) => { const p = el("p", "my-meal"); p.append(el("span", "", m.food || "Meal"), el("small", "", [m.protein ? "protein ✅" : "no protein", m.veg ? "veg ✅" : "no veg"].join(" · "))); food.append(p); });
    box.append(food);
  }
  function load(keepStatus) { if (!code()) { box.textContent = ""; return; } const s = status && status.textContent;
    api("").then(w => { w.consent ? render(w) : consent(); if (keepStatus && status && s) status.textContent = s; }, () => { box.textContent = ""; }); }
  window.addEventListener("hashchange", () => load()); load();
})();
