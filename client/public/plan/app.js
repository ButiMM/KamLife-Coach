"use strict";
const P = window.KAMLIFE_PROGRAMMES || {};
const state = { where: "", days: "" };
const WHERE = { gym: "At the gym", db: "At home, dumbbells", multi: "At home, multi-gym" };
function fromHash(h) { const m = /^#?(gym|db|multi)-([234])$/.exec(String(h || "")); return m && P[m[1] + "-" + m[2]] ? { where: m[1], days: m[2] } : null; }
let linked = false;
function parse(text) {
  const lines = text.split("\n"); const head = []; const days = []; let cur = null;
  for (const raw of lines) {
    const line = raw.trimEnd();
    if (/^✅ DAY/.test(line)) { cur = { title: line.replace(/^✅\s*/, ""), lines: [] }; days.push(cur); continue; }
    if (/^❌/.test(line)) { cur = null; continue; }
    if (cur) cur.lines.push(line); else head.push(line);
  }
  return { head, days };
}
function el(tag, cls, text) { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
function render() {
  const out = document.getElementById("programme"); out.textContent = "";
  for (const g of document.querySelectorAll("[data-group]")) for (const b of g.querySelectorAll("button")) b.setAttribute("aria-pressed", String(state[g.dataset.group] === b.value));
  const picked = document.getElementById("picked");
  document.getElementById("choose").hidden = linked; document.getElementById("lead").hidden = linked; picked.hidden = !linked;
  if (linked) { picked.textContent = ""; picked.appendChild(el("span", "", WHERE[state.where] + " · " + state.days + " days a week")); const c = el("button", "", "Change"); c.type = "button"; c.dataset.change = ""; picked.appendChild(c); }
  if (!state.where || !state.days) { out.appendChild(el("p", "hint", "Choose both and your programme shows here.")); return; }
  const text = P[state.where + "-" + state.days]; if (!text) return;
  const { head, days } = parse(text);
  const rules = head.filter(l => /^(Sets|Reps|Rest|Cardio|When|Swap|Days)/.test(l));
  const box = el("div", "rules"); for (const r of rules) box.appendChild(el("p", "", r)); out.appendChild(box);
  days.forEach((d, i) => {
    const card = el("section", "day"); card.appendChild(el("h2", "", "Day " + (i + 1) + " · " + d.title.replace(/^DAY \d+\s*[–-]\s*/, "")));
    let item = null;
    for (const l of d.lines) {
      if (!l.trim()) continue;
      if (/^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/.test(l.trim())) { if (item) { const a = el("a", "watch", "▶ Watch how"); a.href = l.trim(); a.rel = "noopener noreferrer"; a.target = "_blank"; item.appendChild(a); } continue; }
      if (/^🚶/.test(l)) { card.appendChild(el("p", "walk", "🚶 30 min walk")); continue; }
      const m = l.match(/^(?:\d️⃣|[0-9]️?⃣)\s*(.*)$/u);
      if (m) {
        const parts = m[1].split("→"); item = el("div", "ex"); item.appendChild(el("strong", "", parts[0].trim()));
        if (parts[1]) item.appendChild(el("span", "sets", parts[1].trim())); card.appendChild(item); continue;
      }
      if (/^→/.test(l) && item) { item.appendChild(el("span", "sets", l.replace(/^→\s*/, ""))); continue; }
    }
    if (!card.querySelector(".walk")) card.appendChild(el("p", "walk", "🚶 30 min walk"));
    out.appendChild(card);
  });
  out.appendChild(el("p", "hint", "Rest or walk on the other days. Send me a ✅ on WhatsApp after every session."));
}
if (typeof document !== "undefined") {
  document.addEventListener("click", e => {
    if (e.target.closest("[data-change]")) { linked = false; render(); return; }
    const b = e.target.closest("[data-group] button"); if (!b) return;
    state[b.parentElement.dataset.group] = b.value;
    if (state.where && state.days) history.replaceState(null, "", "#" + state.where + "-" + state.days);
    render();
  });
  const go = () => { const f = fromHash(location.hash); if (f) { Object.assign(state, f); linked = true; } render(); };
  window.addEventListener("hashchange", go); go();
}
