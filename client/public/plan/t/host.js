window.KLHOST = 1;
(function () {
  if (typeof location === "undefined") return; const h = location.hash, k = /^#k-([a-z0-9]{6,12})\.([\w-]{20,40})$/.exec(h), c = /^#coach\.(\d{13}\.[\w-]{20,40})$/.exec(h); if (!k && !c) return;
  try { if (k) localStorage.setItem("kl-key-" + k[1], k[2]); else localStorage.setItem("kl-coach", c[1]); } catch (e) { window.KLKEY = k ? { [k[1]]: k[2] } : { coach: c[1] }; }
  history.replaceState(null, "", location.pathname + location.search + (k ? "#k-" + k[1] : "#coach"));
})();
(function () {
  if (typeof location === "undefined") return; const get = k => { try { return localStorage.getItem(k) || ""; } catch (e) { return MEM[k] || ""; } }, put = (k, v) => { MEM[k] = v; try { localStorage.setItem(k, v); } catch (e) {} }, MEM = {};
  const M = (/[?&]m=([a-z0-9]{10})(?:&|$)/.exec(location.search || "") || [])[1] || "", bare = c => "#" + String(c).replace(/^#/, "").split("-").slice(0, 2).join("-"), nm = c => { try { return decodeURIComponent(String(c).replace(/^#/, "").split("-").slice(2).join("-")); } catch (e) { return ""; } };
  const swap = h => history.replaceState(history.state, "", location.pathname + location.search + h), read = () => { const m = /^(#p-[^.]+)\.([a-z0-9]{10})\.([\w-]{20,40})$/.exec(location.hash); if (!m) return; put("kl-key-" + m[2], m[3]); window.KLKEY = { ...window.KLKEY, [m[2]]: m[3] }; const h = get("kl-cfg-" + m[2]) || m[1]; put("kl-who-" + h, m[2]); swap(h); };
  if (M) { if (get("kl-key-" + M) && get("kl-cfg-" + M)) swap(get("kl-cfg-" + M)); else if (location.hash) swap(""); } else read(); window.addEventListener("hashchange", () => { if (!M) read(); });
  window.KLWHO = { lock: () => M && !(get("kl-key-" + M) && get("kl-cfg-" + M)) ? M : "", name: () => M ? get("kl-name-" + M) : "", mine: () => M, open: j => { put("kl-key-" + M, j.key); put("kl-cfg-" + M, bare(j.cfg)); put("kl-name-" + M, nm(j.cfg)); put("kl-about-" + M, JSON.stringify(j.about || {})); }, forget: () => { ["kl-key-", "kl-cfg-", "kl-about-"].forEach(k => { delete MEM[k + M]; try { localStorage.removeItem(k + M); } catch (e) {} }); },
    id: () => M ? (get("kl-key-" + M) ? M : "") : get("kl-who-" + location.hash), now: cfg => { if (M) { const h = bare(cfg); put("kl-name-" + M, nm(cfg)); if (!/^#p-/.test(h) || h === location.hash) return false; put("kl-cfg-" + M, h); swap(h); return true; } const id = get("kl-who-" + location.hash), h = "#" + cfg; if (!id || !/^#p-/.test(h) || h === location.hash) return false; put("kl-cfg-" + id, h); put("kl-who-" + h, id); swap(h); return true; } };
  if ("serviceWorker" in navigator && (M || /^#[pk]-/.test(location.hash))) navigator.serviceWorker.register("/plan/t/sw.js").catch(() => {});
})();
