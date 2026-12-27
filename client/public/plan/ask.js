"use strict";
(function () {
  const box = document.getElementById("ask"); if (!box) return;
  const C = window.KAMLIFE_CLIENTS || {};
  const WA = "https://wa.me/27658829664";
  const el = (t, c, x) => { const n = document.createElement(t); if (c) n.className = c; if (x != null) n.textContent = x; return n; };
  const code = () => { const m = /^#k-([a-z0-9]{6,12})$/.exec(location.hash || ""); return m && C[m[1]] ? m[1] : null; };
  const api = (p, o) => fetch("/api/my/" + code() + p, o).then(r => r.ok ? r.json() : r.json().then(j => Promise.reject(j), () => Promise.reject({})));
  const CHIPS = ["What can I eat right now?", "What must I buy, and where?", "Food ideas for my week", "I'm buying takeaway, what do I order?", "The machine is taken, what now?", "Missed a session, what now?", "How do I get my steps in?", "Braai or party tonight 🍖"];
  let thread = null, input = null, send = null, busy = false;

  function shrink(file) {
    return new Promise((ok, bad) => { const img = new Image(); img.onload = () => { const s = Math.min(1, 1024 / Math.max(img.width, img.height)); const c = document.createElement("canvas"); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s); c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); c.toBlob(b => b ? ok(b) : bad(), "image/jpeg", 0.82); }; img.onerror = bad; const r = new FileReader(); r.onerror = bad; r.onload = () => { img.src = r.result; }; r.readAsDataURL(file); });
  }
  function bubble(q, a, to) {
    const t = el("div", "a-turn"); t.append(el("p", "a-q", q));
    const ans = el("p", "a-a", a); t.append(ans);
    if (to === "koketso") { const k = el("a", "a-wa", "Message Koketso"); k.href = WA; k.target = "_blank"; k.rel = "noopener"; t.append(k); }
    thread.append(t); return ans;
  }
  async function ask(q, file) {
    if (busy || (!q && !file)) return; busy = true; send.disabled = true;
    const ans = bubble(file ? (q ? "📸 " + q : "📸 Is this OK?") : q, "Thinking…");
    ans.classList.add("a-wait"); ans.scrollIntoView({ behavior: "smooth", block: "center" });
    try {
      const r = file
        ? await api("/ask", { method: "POST", headers: { "content-type": "image/jpeg", "x-q": encodeURIComponent(q || "") }, body: await shrink(file) })
        : await api("/ask", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ text: q }) });
      ans.textContent = r.answer; ans.classList.remove("a-wait");
      if (r.to === "koketso") { const k = el("a", "a-wa", "Message Koketso"); k.href = WA; k.target = "_blank"; k.rel = "noopener"; ans.after(k); }
    } catch (e) {
      ans.classList.remove("a-wait");
      ans.textContent = e && e.error === "slow down" ? "That's a lot of questions for one day 😅 Message Koketso if it can't wait." : "Couldn't answer that one right now. Try again in a minute 👌";
    }
    busy = false; send.disabled = false; input.value = "";
  }
  function consent() {
    box.textContent = "";
    const c = el("section", "a-card"); c.append(el("h2", "", "Ask KamLife"),
      el("p", "a-sub", "Food, shopping, training, steps, eating out. Ask anything, any time, or snap a plate or a menu. Answers come from YOUR food and YOUR programme, as suggestions, not rules."),
      el("p", "a-small", "Your questions are saved so the answers get more personal. Only you and Koketso see them. Food tips are general healthy-eating suggestions, not a diet or medical advice: with a medical condition, pregnancy or medication, follow your doctor or a registered dietitian first. Some answers are drafted with AI."));
    const b = el("button", "a-go", "Let's go 👌");
    b.onclick = () => { b.disabled = true; api("/log", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ kind: "consent" }) }).then(load, () => { b.disabled = false; }); };
    c.append(b); box.append(c);
  }
  function render(list) {
    box.textContent = "";
    const c = el("section", "a-card");
    c.append(el("h2", "", "Ask KamLife"), el("p", "a-sub", "Food, shopping, training, steps, a braai tonight. Ask anything. Answers come from YOUR food and YOUR programme, as suggestions."));
    thread = el("div", "a-thread"); (list || []).slice(-6).forEach(t => bubble(t.q, t.a)); c.append(thread);
    const chips = el("div", "a-chips"); CHIPS.forEach(t => { const b = el("button", "a-chip", t); b.type = "button"; b.onclick = () => ask(t); chips.append(b); }); c.append(chips);
    input = el("textarea", "a-in"); input.rows = 2; input.placeholder = "Type your question, or tap the 🎤 on your keyboard"; input.setAttribute("aria-label", "Your question");
    const row = el("div", "a-row");
    const pic = el("label", "a-pic", "📸"); pic.title = "Send a photo"; const f = el("input"); f.type = "file"; f.accept = "image/*"; f.hidden = true; pic.append(f);
    f.onchange = () => { const file = f.files && f.files[0]; if (file) ask(input.value.trim(), file); f.value = ""; };
    send = el("button", "a-send", "Ask"); send.type = "button"; send.onclick = () => ask(input.value.trim());
    row.append(pic, send); c.append(input, row);
    const k = el("a", "a-koketso", "Rather talk to Koketso? Message him on WhatsApp"); k.href = WA; k.target = "_blank"; k.rel = "noopener"; c.append(k);
    box.append(c);
  }
  function load() { if (!code()) { box.textContent = ""; return; } api("/asks").then(r => r.consent ? render(r.asks) : consent(), () => { box.textContent = ""; }); }
  window.addEventListener("hashchange", load); load();
})();
