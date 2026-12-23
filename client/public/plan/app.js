"use strict";
const P = window.KAMLIFE_PROGRAMMES || {};
const C = window.KAMLIFE_CLIENTS || {};
function forDate(key, now) {
  const m = /^(gym|db|multi|trojan)-([234])(?:-([mf]))?$/.exec(key || ""); if (!m) return null;
  if (now.getMonth() !== 11 || m[2] === "3") return key;
  const three = m[3] && P[m[1] + "-3-" + m[3]] ? m[1] + "-3-" + m[3] : m[1] + "-3";
  return P[three] ? three : key;
}
function fromHash(h, now) {
  const s = String(h || ""), k = /^#?k-([a-z0-9]{6,12})$/.exec(s);
  if (k) { const c = C[k[1]]; const key = c && (c.dec === 4 ? c.p : forDate(c.p, now || new Date())); return key && P[key] ? key : null; }
  const m = /^#?((?:gym|db|multi|trojan)-[234](?:-[mf])?)$/.exec(s); return m && P[m[1]] ? m[1] : null;
}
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
function dayName(t) { const s = t.replace(/^DAY \d+\s*[–-]\s*/, "").replace(/FULL BODY|UPPER|LOWER/g, w => w[0] + w.slice(1).toLowerCase()); return s; }
function render(key) {
  const out = document.getElementById("programme"); out.textContent = "";
  const picked = document.getElementById("picked"), lead = document.getElementById("lead");
  if (!key) {
    picked.hidden = true;
    lead.textContent = location.hash ? "This link has changed. Message Koketso on WhatsApp for your new one 👌" : "Your programme link comes from Koketso on WhatsApp 👌";
    return;
  }
  const text = P[key];
  const { head, days } = parse(text);
  const what = head.find(l => /^\d days:/.test(l)); picked.hidden = !what; picked.textContent = what ? what.replace(/^(\d) days: /, "$1 days · ") : "";
  lead.textContent = /^#k-/.test(location.hash) ? "Your food, your training, and answers any time. Keep it pinned in our chat 📌" : "Pin this link in our chat. Tap any exercise picture for its video.";
  const rules = head.filter(l => /^(Goal|Focus|Kit|Sets|Reps|Rest|Cardio|Effort|Heavier|Heaviest|When|Swap|Days)/.test(l));
  const box = el("div", "rules"); box.appendChild(el("h2", "", "How to train")); for (const r of rules) { const at = r.indexOf(": "), p = el("p"); if (at > 0) p.append(el("strong", "", r.slice(0, at)), el("span", "", r[at + 2].toUpperCase() + r.slice(at + 3))); else p.textContent = r; box.appendChild(p); } out.appendChild(box);
  days.forEach((d, i) => {
    const card = el("section", "day"); card.appendChild(el("h2", "", "Day " + (i + 1) + ": " + dayName(d.title)));
    let item = null;
    for (const l of d.lines) {
      if (!l.trim()) continue;
      if (/^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/.test(l.trim())) { if (item) { const a = el("a", "watch"); a.href = l.trim(); a.rel = "noopener noreferrer"; a.target = "_blank"; a.setAttribute("aria-label", "Watch how"); const img = el("img"); img.src = "https://i.ytimg.com/vi/" + l.trim().slice(-11) + "/mqdefault.jpg"; img.alt = ""; img.loading = "lazy"; img.width = 120; img.height = 68; a.append(img, el("span", "", "▶")); item.appendChild(a); } continue; }
      if (/^🚶/.test(l)) { card.appendChild(el("p", "walk", l.trim())); continue; }
      const m = l.match(/^(?:\d️⃣|[0-9]️?⃣)\s*(.*)$/u);
      if (m) {
        const parts = m[1].split("→"); item = el("div", "ex"); item.appendChild(el("strong", "", parts[0].trim()));
        if (parts[1]) item.appendChild(el("span", "sets", parts[1].trim())); card.appendChild(item); continue;
      }
      if (/^→/.test(l) && item) { item.appendChild(el("span", "sets", l.replace(/^→\s*/, ""))); continue; }
    }
    out.appendChild(card);
  });
  out.appendChild(el("p", "hint", "Rest or walk on the other days. Send me a ✅ on WhatsApp after every session."));
}
if (typeof document !== "undefined") {
  const go = () => render(fromHash(location.hash));
  window.addEventListener("hashchange", go); go();
}
