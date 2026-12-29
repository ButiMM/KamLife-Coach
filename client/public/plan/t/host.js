window.KLHOST = 1;
(function () {
  if (typeof location === "undefined") return; const h = location.hash, k = /^#k-([a-z0-9]{6,12})\.([\w-]{20,40})$/.exec(h), c = /^#coach\.(\d{13}\.[\w-]{20,40})$/.exec(h); if (!k && !c) return;
  try { if (k) localStorage.setItem("kl-key-" + k[1], k[2]); else localStorage.setItem("kl-coach", c[1]); } catch (e) { window.KLKEY = k ? { [k[1]]: k[2] } : { coach: c[1] }; }
  history.replaceState(null, "", location.pathname + location.search + (k ? "#k-" + k[1] : "#coach"));
})();
(function () {
  if (typeof location === "undefined") return; const get = k => { try { return localStorage.getItem(k) || ""; } catch (e) { return MEM[k] || ""; } }, put = (k, v) => { MEM[k] = v; try { localStorage.setItem(k, v); } catch (e) {} }, MEM = {};
  const swap = h => history.replaceState(history.state, "", location.pathname + location.search + h), read = () => { const m = /^(#p-[^.]+)\.([a-z0-9]{10})\.([\w-]{20,40})$/.exec(location.hash); if (!m) return; put("kl-key-" + m[2], m[3]); window.KLKEY = { ...window.KLKEY, [m[2]]: m[3] }; const h = get("kl-cfg-" + m[2]) || m[1]; put("kl-who-" + h, m[2]); swap(h); };
  read(); window.addEventListener("hashchange", read);
  window.KLWHO = { id: () => get("kl-who-" + location.hash), now: cfg => { const id = get("kl-who-" + location.hash), h = "#" + cfg; if (!id || !/^#p-/.test(h) || h === location.hash) return false; put("kl-cfg-" + id, h); put("kl-who-" + h, id); swap(h); return true; } };
  if ("serviceWorker" in navigator && /^#[pk]-/.test(location.hash)) navigator.serviceWorker.register("/plan/t/sw.js").catch(() => {});
})();
