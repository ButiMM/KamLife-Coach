"use strict";
window.KLDESK = function (K) {
  const KP = window.KLKEEP, Y = window.KLDAY, B = window.KAMLIFE_BUILD, { el, bt, scene, logo } = K, root = K.root(), DAY = 864e5, SITE = "https://www.kamlife.co.za/plan/";
  const mid = d => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime(), ago = t => Math.max(0, Math.round((mid(new Date()) - mid(new Date(t))) / DAY)), day = d => new Date(d + "T12:00:00"), say = n => n < 1 ? "today" : n === 1 ? "yesterday" : n + " days ago", num = n => String(n).replace(".", ",");
  const wa = (c, x, m) => { const a = el("a", c, x); a.href = "https://wa.me/?text=" + encodeURIComponent(m); a.target = "_blank"; a.rel = "noopener"; return a; };
  const page = (h, sub, back) => { K.wipe(); root.className = "ro"; const hd = el("div", "hd sm1"), s = el("div", "sh rep"), p = el("p", "", sub); if (back) { const x = el("div", "hr"); x.append(logo(), bt("", "Back", back)); hd.append(scene("goal"), x); } else hd.append(scene("goal"), logo()); hd.append(el("h1", "", h), p); root.append(hd, s); K.top(); return [s, p]; };
  function read(c) {
    const cfg = B.decode("#" + c.cfg) || {}, n = c.name || "No name yet", l = Array.isArray(c.log) ? c.log.filter(x => x && x.d) : [], m = new Date(), mon = mid(m) - (m.getDay() + 6) % 7 * DAY, wk = new Set(l.filter(x => day(x.d).getTime() >= mon).map(x => x.d)).size, last = l.length ? ago(day(l[l.length - 1].d)) : -1, N = cfg.days || 3, she = cfg.sex === "m" ? "his" : "her";
    let s, q = 0, msg; const hi = c.name ? c.name + ", " : "", cap = t => hi ? t[0].toLowerCase() + t.slice(1) : t;
    if (c.state === "off") { s = "Paused. The link is closed."; q = -1; msg = ""; }
    else if (!c.opened) { const w = ago(c.made); s = "Link not opened yet. Made " + say(w) + "."; q = w >= 2 ? 1 : 0; msg = hi + cap("Your training link is waiting 👌 Open it, PIN it, and tell me which day is your FIRST session."); }
    else if (!c.agreed) { s = "Opened " + say(ago(c.opened)) + ". Keeps it on " + she + " phone, so ask."; msg = hi + cap("Which days did you train this week?"); }
    else if (!l.length) { const w = ago(c.opened); s = "Opened, but hasn’t trained yet."; q = w >= 3 ? 1 : 0; msg = hi + cap("You opened it, now we START. Which day is your first session?"); }
    else { s = "Trained " + say(last) + ". " + wk + " of " + N + " this week."; q = last >= 5 ? 1 : 0; msg = hi + cap(q ? "I can’t adjust what I can’t see. ONE session this week, even the 25-minute one. Which day?" : wk >= N ? "That’s your whole week 🔥 Next week, same days, a bit HEAVIER." : wk ? wk + (wk === 1 ? " session" : " sessions") + " done 👌 Which day is the next one?" : "New week. Which day is your FIRST session?"); if (q) s = "Quiet for " + last + " days. " + l.length + (l.length === 1 ? " session" : " sessions") + " so far."; }
    return { c, cfg, n, l, s, q, msg, last };
  }
  function draw() {
    const [s, sub] = page("Your clients.", "Loading…"); KP.all().then(j => {
      const l = j.clients.filter(c => c.cfg).map(read).sort((a, b) => b.q - a.q || b.last - a.last), old = j.clients.filter(c => !c.cfg), quiet = l.filter(x => x.q > 0).length, all = l.length + old.length; sub.textContent = all ? all + (all === 1 ? " person. " : " people. ") + (quiet ? quiet + (quiet === 1 ? " needs" : " need") + " a message." : "Nobody went quiet.") : "No clients here yet.";
      const add = el("a", "go", "Add from a chat"), ask = wa("alt", "Send someone the questions", "Let’s set up your training 👌 One minute, tap your answers and send them to me:\n\n" + SITE + "new/"), ac = el("div", "acts"); add.href = "/plan/new/#chat"; ac.style.marginBottom = "22px"; ac.append(add, ask); s.append(ac);
      const row = (n, a, q, f) => { const b = bt("ml cl" + (q > 0 ? " qt" : ""), null, f), t = el("div", "dt"); t.append(el("b", "", n), el("span", "", a)); b.append(t); s.append(b); };
      l.forEach(x => row(x.n, x.s, x.q, () => one(x)));
      old.forEach(c => { let r = null; try { r = Y.dec(c.r); } catch (e) {} row(r && r.n || "No name yet", "Last active " + say(ago(c.at)) + ".", 0, () => { if (r) Y.kam(c.r, draw); }); });
    }, e => { const k = e && e.error === "key"; sub.textContent = k ? "This link has expired. Send the word links to the bot for a new one." : "I couldn’t load it. Check your signal."; if (!k) s.append(bt("go", "Try again", draw)); });
  }
  function one(x) {
    const [s] = page(x.n + ".", x.s, draw), c = x.c, a = el("div", "acts"), link = SITE + "t/#" + c.cfg + "." + c.code + "." + c.key; let d = null; try { d = B.build(x.cfg, new Date()); } catch (e) {}
    if (x.msg) { const k = el("section", "kam"), b = el("div", "acts"); k.append(el("b", "mh", "Your message, ready:"), el("p", "msgb", x.msg)); b.append(wa("go", "Send this", x.msg)); k.append(b); s.append(k); }
    if (x.l.length) { s.append(el("h2", "", "Training")); const w = el("div", "wup"); x.l.slice(-8).reverse().forEach(q => { const r = el("div"), t = el("div"), of = d && d.days[q.n] ? d.days[q.n].items.length : 0; t.append(el("b", "", "Day " + (q.n + 1) + (d && d.days[q.n] ? ", " + d.days[q.n].title.replace(/\s*\(.*$/, "").toLowerCase() : "")), el("span", "", [day(q.d).toLocaleDateString("en-ZA", { weekday: "long", day: "numeric", month: "long" }), q.h ? "at home" : "", q.s ? "the short one" : "", q.w ? "walked " + q.w + " min" : "", q.f ? "felt " + q.f : ""].filter(Boolean).join(", "))); r.append(t, el("em", "", q.p ? q.p + (of && !q.h && !q.s ? " of " + of : "") + (q.p === 1 ? " move" : " moves") : "Full")); w.append(r); }); s.append(w); }
    const kg = c.kg && typeof c.kg === "object" ? Object.entries(c.kg).filter(q => q[1] && q[1].k) : []; if (kg.length) { s.append(el("h2", "sp", "Weights")); const w = el("div", "wup"); kg.forEach(([m, q]) => { const v = B.library.find(z => z.v === m), r = el("div"), t = el("div"); t.append(el("b", "", v ? v.n : m), el("span", "", q.a && q.a !== q.k ? "Started at " + num(q.a) + "kg" : "First weight")); r.append(t, el("em", "", num(q.k) + "kg")); w.append(r); }); s.append(w); }
    s.append(el("h2", "sp", "The link")); const err = el("p", "sm", ""), run = (b, body) => { b.disabled = true; KP.set(c.code, body).then(draw, () => { b.disabled = false; err.textContent = "That didn’t go through. Check your signal and tap again."; }); }, ed = el("a", "alt", "Change the programme"); ed.href = SITE.replace("https://www.kamlife.co.za", "") + "new/#e=" + c.code + "." + c.cfg;
    let sure = false; const off = bt("alt", c.state === "off" ? "Open the link again" : "Pause the link", () => run(off, { state: c.state === "off" ? "on" : "off" })), del = bt("alt", "Remove " + x.n, () => { if (!sure) { sure = true; del.textContent = "Tap again. Their training is deleted for good"; return; } run(del, { remove: true }); });
    a.append(wa("alt", "Send the link again", (c.name ? c.name + ", your" : "Your") + " training link 👌\n\n" + link + "\n\nPIN it in our chat 📌"), ed, off, del, err); s.append(a);
  }
  draw();
};
