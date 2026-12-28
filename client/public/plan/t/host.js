window.KLHOST = 1;
(function () {
  if (typeof location === "undefined") return; const h = location.hash, k = /^#k-([a-z0-9]{6,12})\.([\w-]{20,40})$/.exec(h), c = /^#coach\.(\d{13}\.[\w-]{20,40})$/.exec(h); if (!k && !c) return;
  try { if (k) localStorage.setItem("kl-key-" + k[1], k[2]); else localStorage.setItem("kl-coach", c[1]); } catch (e) { window.KLKEY = k ? { [k[1]]: k[2] } : { coach: c[1] }; }
  history.replaceState(null, "", location.pathname + location.search + (k ? "#k-" + k[1] : "#coach"));
})();
