"use strict";
const P = window.KAMLIFE_PROGRAMMES || {};
const C = window.KAMLIFE_CLIENTS || {};
const KITS = { gym: "g", db: "d", multi: "m", none: "" };
const builds = key => { const m = /^(gym|db|multi|none)-([234])(-f)?$/.exec(key || ""); return m && !P[key] && window.KAMLIFE_BUILD ? { sex: m[3] ? "f" : "m", days: +m[2], eq: KITS[m[1]], keep: true } : null; };
const opens = key => !!key && !!(P[key] || builds(key));
function forDate(key, now) {
  const m = /^(gym|db|multi|trojan|none)-([234])(?:-[a-z]{4,12})?(?:-([mf]))?$/.exec(key || ""); if (!m) return null;
  if (now.getMonth() !== 11 || m[2] === "3") return key;
  const three = m[3] && opens(m[1] + "-3-" + m[3]) ? m[1] + "-3-" + m[3] : m[1] + "-3";
  return opens(three) ? three : key;
}
function fromHash(h, now) {
  const s = String(h || ""), k = /^#?k-([a-z0-9]{6,12})$/.exec(s);
  if (k) { const c = C[k[1]]; const key = c && (c.dec === 4 ? c.p : forDate(c.p, now || new Date())); return opens(key) ? key : null; }
  const m = /^#?((?:gym|db|multi|trojan|none)-[234](?:-[a-z]{4,12})?(?:-[mf])?)$/.exec(s); return m && opens(m[1]) ? m[1] : null;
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
function dayName(t) { return t.replace(/^DAY \d+\s*[–-]\s*/, "").replace(/FULL BODY|UPPER|LOWER/g, w => w[0] + w.slice(1).toLowerCase()).replace(/^(Upper|Lower)\b(?! body)/, "$1 body"); }
function fromProgramme(key) {
  const { head, days } = parse(P[key]), B = window.KAMLIFE_BUILD;
  return {
    id: key, sex: /-f$/.test(key) ? "f" : "m", name: "", place: { gym: "At the gym", db: "Home dumbbells", multi: "Home multi-gym", trojan: "Home multi-gym" }[key.split("-")[0]],
    rules: head.filter(l => /^(Goal|Focus|Kit|Sets|Reps|Rest|Cardio|Effort|Heavier|Heaviest|When|Swap|Days)/.test(l)),
    days: days.map(d => {
      const items = []; let walk = "";
      d.lines.forEach((l, i) => {
        if (/^🚶/.test(l)) walk = l.replace(/^🚶\s*/, "").trim();
        const m = l.match(/^(?:\d️⃣|[0-9]️?⃣)\s*(.*)$/u); if (!m) return;
        const parts = m[1].split("→"), next = d.lines.slice(i + 1, i + 4);
        const sets = (parts[1] || (next.find(x => /^→/.test(x)) || "").replace(/^→/, "")).trim();
        const it = B.enrich(parts[0].trim(), +(/^\d/.exec(sets) || [3])[0], key);
        if (it) { it.reps = sets.replace(" x ", " of "); items.push(it); }
      });
      const used = items.map(x => x.man); items.forEach(x => { x.alts = x.alts.filter(a => !used.includes(a.man)).slice(0, 3); });
      return { title: dayName(d.title), items, walk };
    })
  };
}
function fromBuild(hash, now) {
  const B = window.KAMLIFE_BUILD, cfg = B && (builds(hash) || B.decode(hash)); if (!cfg) return null;
  let mine = null; try { const id = window.KLWHO ? KLWHO.id() : "", k = id ? "kl-about-" + id : "kl-see-" + hash; mine = (JSON.parse(localStorage.getItem(k)) || {}).plan; } catch (e) {}
  const p = B.isPlan(mine) ? B.exact(cfg, mine) : B.build(cfg, now || new Date()), walk = p.gym ? "30 min incline walk on the treadmill" : "30 min walk, outside or on your treadmill";
  return { id: builds(hash) ? hash : hash.replace(/^#/, "").split("-").slice(0, 2).join("-"), sex: p.sex, name: p.name, place: p.place,
    rules: ["Effort: The last 2 reps must be HARD, but clean form on every rep.", "Heavier: All sets hit 12 with good form? Add weight next session.", "Rest: 90 seconds between sets.", "Swap: Machine taken, or you don't have it? Do ANY version of the same move. Same sets, never skip it 👌", "Cardio: " + walk[0].toUpperCase() + walk.slice(1) + " after every session. It counts in your steps."],
    days: p.days.map(d => ({ title: d.title, walk, items: d.items.map(i => ({ ...i, reps: i.sets + " sets of " + (i.range || "10–12") + (/split|lunge|one-arm|single-leg|kickback|step-up|cable lateral/i.test(i.name) ? " each side" : "") })) })) };
}
function render(now) {
  const out = document.getElementById("programme"), lead = document.getElementById("lead"), picked = document.getElementById("picked"); out.textContent = ""; picked.hidden = true;
  const key = fromHash(location.hash, now), plan = P[key] ? fromProgramme(key) : fromBuild(key || location.hash, now), own = /^#k-/.test(location.hash);
  document.body.classList.toggle("only-train", !!plan && !own);
  if (!plan) { lead.textContent = location.hash ? "This link has changed. Message Koketso on WhatsApp for your new one 👌" : "Your programme link comes from Koketso on WhatsApp 👌"; return; }
  lead.textContent = "Your food, your training, and answers any time. Keep it pinned in our chat 📌";
  window.KAMLIFE_TRAIN.show(out, own && window.KAMLIFE_YEAR ? window.KAMLIFE_YEAR.fit(plan, location.hash.slice(3), now) : plan);
}
if (typeof document !== "undefined") {
  const go = () => render();
  window.addEventListener("hashchange", go); go();
}
