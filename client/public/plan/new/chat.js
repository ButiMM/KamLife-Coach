"use strict";
window.KLCHAT = function (K) {
  const { $, el, bt, wa, logo, A, B, HOME, HMISS, MISS, FOC, CARE, coach } = K, head = { "x-coach-token": coach() }, AUD = /\.(opus|ogg|m4a|mp3|aac|wav)$/i, PIC = /\.(jpe?g|png|webp)$/i, wait = n => new Promise(ok => setTimeout(ok, n));
  let lines = [], files = {}, client = "", free = false, E = {}, agreed = [], deaf = [], typed = "", skipped = 0, alive = true;
  const page = (h, why) => { $.textContent = ""; const t = el("div", "top"); t.append(logo(), bt("", "Your clients", () => { alive = false; location.href = "/plan/t/#coach"; })); const x = el("h1", "", h); x.style.marginTop = "26px"; $.append(t, x); if (why) $.append(el("p", "why", why)); window.scrollTo(0, 0); };
  const post = async (path, body, type) => { for (let i = 0; ; i++) { try { const r = await fetch("/api/coach-chat/" + path, { method: "POST", headers: { ...head, "content-type": type }, body }); const j = await r.json().catch(() => ({})); if (r.ok) return j; if (r.status === 403) throw { key: true }; throw new Error(j.error || r.status); } catch (e) { if (e.key || i > 1) throw e; await wait(1200 * (i + 1)); } } };

  async function unzip(buf) {
    const d = new DataView(buf), u8 = new Uint8Array(buf), out = {}; let e = buf.byteLength - 22; while (e >= 0 && d.getUint32(e, true) !== 0x06054b50) e--; if (e < 0) throw new Error("zip");
    let p = d.getUint32(e + 16, true); const n = d.getUint16(e + 10, true), td = new TextDecoder();
    for (let i = 0; i < n && d.getUint32(p, true) === 0x02014b50; i++) { const m = d.getUint16(p + 10, true), size = d.getUint32(p + 20, true), nl = d.getUint16(p + 28, true), off = d.getUint32(p + 42, true), name = td.decode(u8.subarray(p + 46, p + 46 + nl)).split("/").pop(); p += 46 + nl + d.getUint16(p + 30, true) + d.getUint16(p + 32, true); if (!name || !(AUD.test(name) || PIC.test(name) || /\.txt$/i.test(name))) { if (/\.(mp4|mov|3gp)$/i.test(name)) skipped++; continue; }
      out[name] = async () => { const s = off + 30 + d.getUint16(off + 26, true) + d.getUint16(off + 28, true), b = new Blob([u8.subarray(s, s + size)]); return m === 0 ? b : new Response(b.stream().pipeThrough(new DecompressionStream("deflate-raw"))).blob(); }; }
    return out;
  }
  function parse(t) {
    const l = [], re = /^\[?(\d{1,4}[/.-]\d{1,2}[/.-]\d{1,4}),? (\d{1,2}[:.]\d{2})(?:[:.]\d{2})?(?: ?([AaPp])\.?[Mm]\.?)?\]?(?: -)? ([^:]{1,60}): (.*)$/;
    t.replace(/[\u200e\u200f\u202a-\u202e\ufeff]/g, "").replace(/[\u202f\u00a0]/g, " ").split(/\r?\n/).forEach(x => { const m = re.exec(x); if (m) l.push({ at: m[1] + " " + m[2] + (m[3] ? m[3].toLowerCase() + "m" : ""), who: m[4].trim(), text: m[5] }); else if (l.length && !/^\[?\d{1,4}[/.-]\d{1,2}[/.-]\d{1,4},? \d/.test(x)) l[l.length - 1].text += "\n" + x; });
    l.forEach(x => { const f = Object.keys(files).find(n => !/\.txt$/i.test(n) && x.text.includes(n)); if (f) { x.file = f; x.text = x.text.replace(/<[^<>]*>/g, "").replace(f, "").replace(/\((?:file attached|lêer aangeheg)\)/i, "").trim(); } });
    return l.filter(x => x.file || x.text && !/^(<Media omitted>|.*end-to-end encrypted.*|This message was deleted\.?|You deleted this message\.?|(image|audio|video|sticker|GIF) omitted)$/i.test(x.text.trim()));
  }

  function said(t) {
    const l = [], re = /^\[(\d{1,2}[/.-]\d{1,2}(?:[/.-]\d{2,4})?|\d{1,2}:\d{2}(?: ?[AaPp][Mm])?), (\d{1,2}:\d{2}(?: ?[AaPp][Mm])?|\d{1,4}[/.-]\d{1,2}[/.-]\d{1,4})\] ([^:]{1,60}): (.*)$/;
    t.replace(/[\u200e\u200f\u202a-\u202e\ufeff]/g, "").replace(/[\u202f\u00a0]/g, " ").split(/\r?\n/).forEach(x => { const m = re.exec(x.trim()); if (m) l.push({ at: m[1] + " " + m[2], who: m[3].trim(), text: m[4], got: 1 }); else if (l.length && l[l.length - 1].got) l[l.length - 1].text += "\n" + x; else x.split(/(?<=[.!?])\s+/).forEach(y => y.trim() && l.push({ at: "", who: "Kam", text: y.trim() })); });
    return l.filter(x => x.text.trim());
  }
  const SAY = [["Name", /^\W*\p{Lu}\p{L}+/u], ["Woman or man", /\b(wom[ae]n|lady|ladies|female|girl|she|her|sisi|m[ae]n|male|guy|he|his|him)\b/i], ["Gym or home", /\b(gym|home|house|planet fitness|virgin active)\b/i], ["What they train with", /trojan|multi|dumb|bench\b|bands?\b|barbell|kettle|\bstep\b|machines?\b|has everything|full gym|nothing|no equipment|\bno (leg|hack|cable|pec|shoulder)/i], ["Days", /\b([2-7]|two|three|four|five|six)\b[^.\n]{0,14}\b(days?|times)\b/i], ["What they want", /glute|bum|\blegs?\b|\barms?\b|shoulders|\bback\b|tummy|stomach|\btone|lean|muscle|stronger|thigh|lose|build|all of it|everything/i], ["Injuries", /injur|knee|pain|sore|lower back|bad (back|shoulder)|condition|pressure|diabet|pregnan|heart|surgery|operation|healthy|all good/i]];
  function start(note) {
    page("Tell me about them.", "Speak or type everything you know, or paste their messages. One client at a time. You check the training before anything goes out.");
    if (note) { const n = el("p", "wt"); n.textContent = note; $.append(n); }
    if (coach()) { const b = el("textarea", "fld"), g = bt("go", "Build the training", () => { lines = parse(b.value); if (!lines.length) lines = said(b.value); if (!lines.length) return b.focus(); free = true; const who = [...new Set(lines.map(x => x.who))].filter(x => x !== "Kam"); if (who.length > 1) return ask(who); client = who[0] || "the client"; listen([]); }); b.rows = 6; b.maxLength = 20000; b.placeholder = "Lerato, a woman. Gym, no hack squat. Three days. She wants glutes. Bad knee."; b.setAttribute("aria-label", "What you know about the client"); b.value = typed; const tk = el("p", "tks"), lit = () => { tk.textContent = ""; SAY.forEach(([t, re]) => { const on = re.test(b.value); tk.append(el("span", on ? "on" : "", (on ? "✓ " : "") + t)); }); }; b.oninput = () => { typed = b.value; lit(); }; lit(); g.style.marginTop = "12px"; $.append(b, tk, g, el("h2", "", "Or give me the whole chat"), el("p", "why", "I read every message and listen to every voice note.")); }
    const s = el("ol", "cst"); ["Open the client’s chat in WhatsApp and tap their name at the top.", "Scroll down, tap Export chat, then Attach media.", "Save it to your phone, then choose it here."].forEach(x => s.append(el("li", "", x))); $.append(s);
    const d = el("div", "dk"), l = el("label", coach() ? "alt" : "go", "Choose the chat"), i = el("input"); i.type = "file"; i.accept = ".zip,.txt,application/zip,text/plain"; i.className = "fil"; i.onchange = () => i.files[0] && take(i.files[0]); l.append(i);
    if (!coach()) { d.append(el("p", "ste", "First open your client list on this phone: send the word links to the KamLife bot and tap your link. Then come back here.")); $.append(d); return; } l.style.marginTop = "18px"; $.append(l);
  }
  async function take(f) { free = false;
    page("Opening the chat.", "Keep this page open.");
    try { if (/\.txt$/i.test(f.name)) files = { [f.name]: async () => f }; else files = await unzip(await f.arrayBuffer()); } catch (e) { return start("I couldn’t open that file. Choose the one WhatsApp made, it ends in .zip."); }
    const t = Object.keys(files).find(n => /\.txt$/i.test(n)); if (!t) return start("There’s no chat in that file. Choose the one WhatsApp made with Export chat."); lines = parse(await (await files[t]()).text()); if (!lines.length) return start("I couldn’t read the messages in that file. Export the chat again and try once more.");
    const who = [...new Set(lines.map(x => x.who))], from = f.name.replace(/\.(zip|txt)$/i, "").replace(/^WhatsApp[ -]*(Chat|klets)?[ -]*(with|met)?[ -]*/i, "").replace(/ ?\(\d+\)$/, "").trim(), hit = who.find(x => x === from); if (hit) { client = hit; return pics(); }
    if (who.length === 1) { client = who[0]; return pics(); }
    ask(who);
  }
  function ask(who) { page("Who is the client?"); const o = el("div", "op"); who.slice(0, 12).forEach(x => o.append(bt("", x, () => { client = x; pics(); }))); $.append(o); }
  async function pics() {
    const l = lines.filter(x => x.file && PIC.test(x.file)).slice(-60); if (!l.length) return listen([]);
    page("Any photos of the gym or equipment?", "Tap only those. The rest stay on your phone."); const g = el("div", "phg"), on = new Set(), d = el("div", "dk"), n = bt("go", "None of these", () => listen([...on])); $.append(g); d.append(n); $.append(d);
    for (const x of l) { if (!alive || !g.isConnected) return; try { const b = bt("", null, () => { on.has(x) ? on.delete(x) : on.add(x); b.className = on.has(x) ? "on" : ""; b.setAttribute("aria-pressed", on.has(x)); n.textContent = on.size ? "Use " + on.size + (on.size === 1 ? " photo" : " photos") : "None of these"; }), i = el("img"); i.alt = "Photo, " + x.at; i.src = await small(x.file, 240); b.append(i); g.append(b); } catch (e) {} }
  }
  const load = u => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = u; });
  async function small(f, max, blob) { const u = await new Promise(async (ok, no) => { try { const r = new FileReader(), b = await files[f](); r.onload = () => ok(r.result); r.onerror = no; r.readAsDataURL(new Blob([b], { type: /png$/i.test(f) ? "image/png" : /webp$/i.test(f) ? "image/webp" : "image/jpeg" })); } catch (e) { no(e); } }), i = await load(u), z = Math.min(1, max / Math.max(i.width, i.height)), c = document.createElement("canvas"); c.width = Math.max(1, i.width * z); c.height = Math.max(1, i.height * z); c.getContext("2d").drawImage(i, 0, 0, c.width, c.height); return blob ? new Promise(ok => c.toBlob(ok, "image/jpeg", .82)) : c.toDataURL("image/jpeg", .7); }
  async function listen(ph) {
    Object.keys(A).forEach(k => delete A[k]); Object.assign(A, { kit: [], miss: [], hmiss: [], care: [] });
    const v = lines.filter(x => x.file && AUD.test(x.file)), all = v.length + ph.length; let n = 0; page(free ? "Reading what you said." : "Reading the chat.", "Keep this page open."); const p = el("div", "pr"), b = el("i"), say = el("p", "why", ""); p.append(b); $.append(p, say);
    const up = () => { b.style.width = Math.round((all ? n / all : 1) * 90) + "%"; say.textContent = n < v.length ? "Listening to voice note " + (n + 1) + " of " + v.length + "." : "Putting the training together."; }; up();
    const jobs = v.map(x => async () => { const f = await files[x.file](), j = await post("voice?x=" + x.file.split(".").pop().toLowerCase(), f, "application/octet-stream"); x.voice = true; x.text = j.text || ""; if (!j.text) deaf.push(x); }).concat(ph.map(x => async () => { const j = await post("photo", await small(x.file, 1100, true), "image/jpeg"); x.text = (x.text ? x.text + " " : "") + "(photo: " + j.text + ")"; }));
    let k = 0, dead = false; await Promise.all([0, 1, 2].map(async () => { while (k < jobs.length && !dead && alive) { const i = k++; try { await jobs[i](); } catch (e) { if (e && e.key) dead = true; else if (i < v.length) deaf.push(v[i]); } n++; up(); } })); if (!alive) return; if (dead) return start("Your client list has expired. Send the word links to the bot, tap the new link, then come back.");
    const send = lines.filter(x => x.text && x.text.trim()); say.textContent = "Putting the training together.";
    try { const j = await post("read", JSON.stringify({ client, lines: send.map(x => ({ who: x.who, at: x.at, text: x.text.replace(/\btrojan\b/gi, "$& (a home multi-gym)"), voice: !!x.voice })), moves: B.library.map(x => x.n) }), "text/plain"); E = {}; Object.entries(j.found || {}).forEach(([q, x]) => { E[q] = send[x.line - 1]; A[q] = x.v; }); agreed = (j.agreed || []).map(x => ({ t: x.text, l: send[x.line - 1] })); }
    catch (e) { page("That didn’t go through.", free ? "What you said is still here. Check your signal and try again." : "The chat is still open here. Check your signal and try again."); const d = el("div", "dk"); d.append(bt("go", "Try again", () => listen([]))); d.append(bt("alt", "Fill it in myself", () => { location.hash = "kam"; location.reload(); })); $.append(d); return; }
    if (!A.name && client !== "the client") A.name = client.split(" ")[0].replace(/[^\p{L}'-]/gu, "").slice(0, 20); A.kit = E.kit ? A.kit : []; A.hmiss = []; A.miss = E.miss ? A.miss : A.at === "gym" ? ["none"] : []; A.care = E.care ? A.care : []; A.no = E.avoid ? B.library.map((q, i) => A.avoid.includes(q.n) ? i : -1).filter(x => x >= 0) : []; result();
  }
  const pick = (l, v) => v.map(x => (l.find(q => q[0] === x) || ["", x])[1]).join(", ");
  function result() {
    page((A.name || "Almost") + ".", "Here’s what I found. Tap anything to change it."); const ask = [], w = el("div", "fnd"), row = (t, v, k, i, q, soft) => { const e = E[k], b = bt(v ? "" : soft ? "" : "mis", null, () => { const was = JSON.stringify([A.name, A.sex, A.at, A.days, A.focus, A.kit, A.hmiss, A.miss, A.care]); K.edit(i, () => { if (JSON.stringify([A.name, A.sex, A.at, A.days, A.focus, A.kit, A.hmiss, A.miss, A.care]) !== was) delete E[k]; result(); }); }); b.append(el("small", "", t), el("b", "", v || (soft || (free ? "You didn’t say" : "Not in the chat")))); if (e && v) b.append(el("span", "", "“" + e.text.trim().replace(/\s+/g, " ").slice(0, 170) + (e.text.length > 170 ? "…" : "") + "” " + e.who + (e.voice ? ", voice note" : "") + (e.at ? ", " + e.at : ""))); w.append(b); if (!v && q && !soft) ask.push(q); };
    if (!A.name) row("First name", "", "name", 0, "");
    row("Woman or man", A.sex ? A.sex === "f" ? "Woman" : "Man" : "", "sex", 0, "");
    row("Trains", A.at ? A.at === "gym" ? "At a gym" : "At home" : "", "at", 1, "Do you train at a gym or at home?");
    if (A.at === "home") row("Has at home", A.kit.length ? pick(HOME, A.kit) + (A.hmiss.length ? ". No " + A.hmiss.map(x => HMISS.find(q => q[0] === x)[1].toLowerCase()).join(", no ") : "") : "", "kit", 2, "What do you have at home? Dumbbells, bands, a bench? Send me a photo."); if (A.at === "gym") row("Missing at the gym", pick(MISS, A.miss), "miss", 2, "");
    row("Days a week", A.days ? A.days + " days" : "", "days", 3, "How many days a week can you REALLY train?");
    row("Wants to change", A.focus != null && A.sex ? (FOC[A.sex].find(x => x[0] === A.focus) || ["", "All of it"])[1] : "", "focus", 4, "", "Not said, so all of it");
    row("Take care with", A.care.length ? pick(CARE, A.care) : "", "care", 5, "Any injuries, conditions or medication I must know about?");
    if (A.steps) row("Steps a day", String(A.steps), "steps", 0, "");
    $.append(w); if (A.no.length) $.append(el("p", "why", "Left out, as you two said: " + [...new Set(A.no.map(x => B.library[x].n))].join(", ") + "."));
    if (agreed.length) { $.append(el("h2", "", "What you two agreed")); const u = el("div", "fnd"); agreed.forEach(x => { const d = el("div"); d.append(el("b", "", x.t), el("span", "", x.l.who + (x.l.voice ? ", voice note" : "") + (x.l.at ? ", " + x.l.at : ""))); u.append(d); }); $.append(u); }
    if (deaf.length || skipped) $.append(el("p", "wt", [deaf.length ? "I couldn’t hear " + deaf.length + (deaf.length === 1 ? " voice note" : " voice notes") + " (" + deaf.slice(0, 4).map(x => x.at).join(", ") + "). Listen to " + (deaf.length === 1 ? "it" : "them") + " yourself." : "", skipped ? "I don’t watch videos. There " + (skipped === 1 ? "is 1" : "are " + skipped) + " in this chat." : ""].filter(Boolean).join(" ")));
    const d = el("div", "dk"), stop = A.care.includes("stop") || A.care.includes("minor"), ready = A.name && A.sex && A.at && A.days && A.care.length && (A.at === "gym" || A.kit.length);
    if (stop) d.append(el("p", "ste", A.care.includes("minor") ? "Under 18. Talk to a parent or guardian first. No link from here." : "Pregnant, a new baby, heart trouble or recent surgery. Talk to them first, and they check with their doctor. No link from here."));
    else { if (ask.length) d.append(wa("Ask " + (A.name || "them") + " what’s missing", "https://wa.me/?text=" + encodeURIComponent((A.name ? A.name + ", " : "") + "I’m building your training 👌 I just need:\n\n" + ask.map((x, i) => (i + 1) + ". " + x).join("\n")), ready ? "alt" : "go")); if (ready) d.append(bt("go", "See the training", () => K.done({ line: A.line || "", steps: A.steps || 0, deal: agreed.map(x => x.t).slice(0, 5) }))); else if (!ask.length) d.append(el("p", "ste", "Tap the orange ones to fill them in.")); }
    $.append(d);
  }
  start();
};
