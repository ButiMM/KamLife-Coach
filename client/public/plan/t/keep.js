"use strict";
window.KLKEEP = (function () {
  const ls = k => { try { return localStorage.getItem(k) || ""; } catch (e) { return ""; } }, key = code => ls("kl-key-" + code) || (window.KLKEY || {})[code] || "", coach = () => ls("kl-coach") || (window.KLKEY || {}).coach || "";
  const call = (p, o) => { const c = new AbortController(), t = setTimeout(() => c.abort(), 15000); return fetch(p, { ...o, signal: c.signal, cache: "no-store" }).then(async r => { const j = await r.json().catch(() => ({})); if (!r.ok) throw { error: j.error || r.status }; return j; }).finally(() => clearTimeout(t)); };
  const obj = x => !!x && typeof x === "object" && !Array.isArray(x), by = (l, f) => { const m = new Map(); l.forEach(x => m.set(f(x), x)); return [...m.values()]; };
  function merge(a, b) {
    const A = obj(a) ? a : {}, B = obj(b) ? b : {}, d = { ...(B.d || {}) }, l = A.d || {}; Object.keys(l).forEach(k => { const v = l[k]; if (v != null && v !== "" && !(Array.isArray(v) && !v.length)) d[k] = v; });
    const days = {}, da = l.days || {}, dbb = (B.d || {}).days || {}; new Set([...Object.keys(dbb), ...Object.keys(da)]).forEach(k => { const x = dbb[k] || {}, y = da[k] || {}; days[k] = { ...x, ...y }; if (x.m || y.m) days[k].m = { ...(x.m || {}), ...(y.m || {}) }; }); d.days = days;
    d.kg = by([...((B.d || {}).kg || []), ...(l.kg || [])], x => x.d).sort((x, y) => x.d < y.d ? -1 : 1).slice(-60); d.start = [l.start, (B.d || {}).start].filter(Boolean).sort()[0];
    const xa = A.x || {}, xb = B.x || {}, x = { ...xb, ...xa, kg: { ...(xb.kg || {}), ...(xa.kg || {}) }, form: { ...(xb.form || {}), ...(xa.form || {}) }, way: { ...(xb.way || {}), ...(xa.way || {}) } }; x.log = by([...(xb.log || []), ...(xa.log || [])], q => q.d + "." + q.n).sort((p, q) => p.d < q.d ? -1 : 1).slice(-60); x.wt = by([...(xb.wt || []), ...(xa.wt || [])], q => q.d).sort((p, q) => p.d < q.d ? -1 : 1).slice(-60); x.met = !!(xa.met || xb.met); return { d, x };
  }
  let t = 0, code = "", make = null, state = "", tell = () => {}, gone = () => {}; const say = s => { state = s; tell(s); };
  const head = () => ({ "content-type": "application/json", "x-link-key": key(code) }), url = () => "/api/my/" + code + "/keep";
  async function push(first) { clearTimeout(t); t = 0; const b = make && make(); if (!b || !key(code)) return; try { await call(url(), { method: "POST", headers: head(), body: JSON.stringify({ agree: true, first: first === true, ...b }) }); say("ok"); } catch (e) { const w = e && ["key", "gone"].includes(e.error) ? e.error : "off"; say(w); if (w === "gone") gone(); if (w === "off" && !first) t = setTimeout(push, 60000); } }
  return { key, coach, merge, init: (c, f, g) => { code = c; make = f; gone = g; }, on: f => { tell = f; }, state: () => state, has: () => !!key(code), touch: () => { if (!make || !key(code) || !make()) return; clearTimeout(t); t = setTimeout(push, 2500); }, flush: () => t ? push() : null, push,
    open: (c, pin) => call("/api/my/" + c + "/open", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ pin }) }),
    pull: () => call(url(), { headers: head() }), wipe: () => { clearTimeout(t); t = 0; return call(url(), { method: "DELETE", headers: head() }); }, all: () => call("/api/coach-keep", { headers: { "x-coach-token": coach() } }), set: (c, b) => call("/api/coach-keep/" + c, { method: "POST", headers: { "content-type": "application/json", "x-coach-token": coach() }, body: JSON.stringify(b) }) };
})();
