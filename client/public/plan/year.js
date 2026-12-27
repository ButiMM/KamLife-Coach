"use strict";
(function () {
  const WEEKS = [
    ["Ease back in", "Stop with 2–3 reps still in you. Find your weights."],
    ["Build", "Stop 1–2 reps short on every set."],
    ["Build", "Stop 1–2 reps short. Top of the range on every set? Add weight."],
    ["Build", "Same again. Small jumps, clean reps."],
    ["Build", "Last building week. Hold your form as it gets heavy."],
    ["Push", "Take the last set of machine and cable moves all the way. Never squats, RDLs or leg press."],
    ["Go light", "Half the sets, same weights. This is where your body catches up. Then back to week 1, a little stronger."]
  ];
  const SIZE = [58, 74, 82, 90, 98, 100, 44], DAY = 864e5;
  const box = typeof document === "undefined" ? null : document.getElementById("year");
  const el = (t, c, x) => { const n = document.createElement(t); if (c) n.className = c; if (x != null) n.textContent = x; return n; };
  const local = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const say = d => d.toLocaleDateString("en-ZA", { day: "numeric", month: "long" });
  function where(start, now) {
    const gone = Math.round((new Date(now.getFullYear(), now.getMonth(), now.getDate()) - local(start)) / DAY);
    return gone < 0 ? { before: true, week: 0, round: 1 } : { before: false, week: Math.floor(gone / 7) % 7, round: Math.floor(gone / 49) + 1 };
  }
  function fit(plan, code, now) {
    const y = (window.KAMLIFE_YEARS || {})[code]; if (!y) return plan;
    const { week } = where(y.start, now || new Date());
    plan.days.forEach(d => d.items.forEach(i => {
      const n = week === 6 ? Math.ceil(i.sets / 2) : week === 0 && y.firstSets ? Math.min(i.sets, y.firstSets) : i.sets;
      if (n !== i.sets) { i.reps = i.reps.replace(/^\d+ sets?/, n + (n === 1 ? " set" : " sets")); i.sets = n; }
    }));
    return plan;
  }
  const checks = start => [1, 2, 3, 4].map(n => { const d = local(start); d.setDate(d.getDate() + n * 84); return d; });
  function render() {
    box.textContent = "";
    const m = /^#k-([a-z0-9]{6,12})$/.exec(location.hash || ""), y = m && (window.KAMLIFE_YEARS || {})[m[1]]; document.body.classList.toggle("has-year", !!y); if (!y) return;
    const now = new Date(), at = where(y.start, now), weeks = WEEKS.map((w, i) => (y.weeks || [])[i] || w), root = el("div", "y");
    root.append(el("h1", "", "Your 2027"), el("p", "y-who", y.who));
    const bar = el("div", "y-bar"), info = el("div", "y-week"); info.setAttribute("aria-live", "polite");
    const show = i => {
      [...bar.children].forEach((b, j) => b.setAttribute("aria-pressed", i === j)); info.textContent = "";
      const lead = i !== at.week ? "Week " + (i + 1) : at.before ? "Week 1 starts " + say(local(y.start)) : "This is week " + (i + 1);
      info.append(el("strong", "", lead + ": " + weeks[i][0].toLowerCase()), el("p", "", weeks[i][1]));
    };
    weeks.forEach((w, i) => { const b = el("button", at.before ? "" : i < at.week ? "past" : i === at.week ? "now" : "", String(i + 1)); b.type = "button"; b.style.setProperty("--h", SIZE[i] + "%"); b.style.setProperty("--i", i); b.setAttribute("aria-label", "Week " + (i + 1) + ", " + w[0]); b.onclick = () => show(i); bar.append(b); });
    root.append(bar, info); show(at.week);
    if (y.note && now <= new Date(+local(y.note.until) + DAY)) root.append(el("p", "y-note", y.note.text));
    const list = el("div", "y-list"), all = y.parts.concat([["Four check-ins this year", [["Photos and your main lifts", checks(y.start).map(say).join(", ") + ". We compare, then we adjust. One hard week doesn’t decide anything."], ["Then the seven weeks repeat", at.before ? "The bar above is one round. Each round starts a little heavier than the last." : "You’re on round " + at.round + ". Each round starts a little heavier than the last."]]]]);
    all.forEach(([t, rows], i) => { const d = el("details"), ul = el("ul"); d.open = i === 0; d.append(el("summary", "", t)); rows.forEach(([a, b]) => { const li = el("li"); li.append(el("b", "", a), document.createTextNode(b)); ul.append(li); }); d.append(ul); list.append(d); });
    root.append(list); box.append(root);
  }
  window.KAMLIFE_YEAR = { where, checks, fit };
  if (box) { window.addEventListener("hashchange", render); render(); }
})();
