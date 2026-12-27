"use strict";
(function () {
  const go = () => { if (/^#k-(3o9q18s9|ougqjmwh)$/.test(location.hash) && !/old/.test(location.search)) location.replace("/plan/link/" + location.hash); };
  window.addEventListener("hashchange", go); go();
})();
