"use strict";
(function () {
  const box = document.getElementById("today"); if (!box) return;
  const C = window.KAMLIFE_CLIENTS || {}, F = window.KAMLIFE_FOOD || {}, PR = window.KAMLIFE_PROGRAMMES || {};
  const NS = "http://www.w3.org/2000/svg";
  const el = (t, c, x) => { const n = document.createElement(t); if (c) n.className = c; if (x != null) n.textContent = x; return n; };
  const code = () => { const m = /^#k-([a-z0-9]{6,12})$/.exec(location.hash || ""); return m && C[m[1]] ? m[1] : null; };
  let dock = null;
  function plate() {
    const svg = document.createElementNS(NS, "svg"); svg.setAttribute("viewBox", "0 0 140 140"); svg.setAttribute("aria-hidden", "true");
    const ring = document.createElementNS(NS, "circle"); ring.setAttribute("cx", "70"); ring.setAttribute("cy", "70"); ring.setAttribute("r", "66");
    ring.setAttribute("fill", "var(--plate)"); ring.setAttribute("stroke", "var(--rim)"); ring.setAttribute("stroke-width", "4"); svg.append(ring);
    const L = 2 * Math.PI * 44; let at = 0;
    [["var(--veg)", 0.5], ["var(--ember)", 0.25], ["var(--maize)", 0.25]].forEach(([col, part], i) => {
      const s = document.createElementNS(NS, "circle"); s.setAttribute("class", "seg"); s.setAttribute("cx", "70"); s.setAttribute("cy", "70"); s.setAttribute("r", "44");
      s.setAttribute("stroke", col); s.style.setProperty("--len", (L * part - 3).toFixed(1));
      s.setAttribute("transform", `rotate(${-90 + at * 360} 70 70)`); s.style.animationDelay = i * 120 + "ms"; at += part; svg.append(s);
    });
    return svg;
  }
  function render() {
    box.textContent = ""; if (dock) { dock.remove(); dock = null; }
    const c = code(); if (!c) return;
    const f = F[c], key = typeof fromHash === "function" ? fromHash(location.hash) : null, prog = key ? PR[key] || "" : "";
    const days = (prog.match(/✅ DAY/g) || []).length;
    const sec = el("section", "plate-sec");
    sec.append(el("h2", "", new Date().toLocaleDateString("en-ZA", { weekday: "long" }) + " plate"), plate());
    const key2 = el("ul", "plate-key");
    [["var(--veg)", "Half the plate veg"], ["var(--ember)", "A palm of protein"], ["var(--maize)", "A fist of carbs"]].forEach(([col, t]) => { const li = el("li"); const i = el("i"); i.style.background = col; li.append(i, el("span", "", t)); key2.append(li); });
    sec.append(key2);
    sec.append(el("p", "plate-week", days ? `This week: ${days} sessions, any days that suit you, with a 30 min walk after each 🚶` : "Move every day: a 30 min walk counts 🚶"));
    box.append(sec);
    const D = window.KAMLIFE_SPECIALS || {}, deals = document.getElementById("deals");
    if (deals) { deals.textContent = ""; const all = [...(D.food || []), ...(D.kit || [])];
      if (all.length) { const ds = el("section", "f-sec"); ds.append(el("h2", "", "This week's best buys"), el("p", "f-sub", "Specials we checked for you" + (D.week ? ", " + D.week : "") + ". Prices can change, so check before you go."));
        all.forEach(x => { const r = el("div", "deal"); r.append(el("strong", "", x.item), el("small", "", x.shop + (x.why ? " · " + x.why : "")), el("b", "", x.price || "")); ds.append(r); }); deals.append(ds); } }
    dock = el("nav", "dock"); dock.setAttribute("aria-label", "Your page");
    [["🍽️", "Today", "today"], ["💬", "Ask", "ask"], f || C[c].b ? ["🛒", "Food", "f-food"] : null, ["🏋️", "Training", "programme"]].filter(Boolean).forEach(([ic, t, id]) => {
      const a = el("a"); a.href = "#" + id; a.append(el("span", "", ic), document.createTextNode(t)); a.dataset.to = id;
      a.onclick = e => { e.preventDefault(); const n = document.getElementById(id); if (n) n.scrollIntoView({ behavior: "smooth", block: "start" }); };
      dock.append(a);
    });
    document.body.append(dock);
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) dock.querySelectorAll("a").forEach(a => a.classList.toggle("on", a.dataset.to === e.target.id)); }), { rootMargin: "-40% 0px -55% 0px" });
      ["today", "ask", "f-food", "programme"].forEach(id => { const n = document.getElementById(id); if (n) io.observe(n); });
    }
  }
  window.addEventListener("hashchange", () => setTimeout(render)); window.addEventListener("kl:refresh", () => setTimeout(render)); setTimeout(render);
})();
