"use strict";
window.KLFORM = (function () {
  const ELBOW = [11, 13, 15], KNEE = [23, 25, 27], HIP = [11, 23, 25], RAISE = [23, 11, 13];
  const G = {
    pull: { j: ELBOW, long: 1, min: 45, full: 145, slow: .9, lean: 20, deep: "Pull all the way.", open: "Let your arms go long at the end.", back: "Slower on the way back.", still: "Keep your body still. Only the arms move." },
    press: { j: ELBOW, long: 0, min: 40, full: 145, slow: .9, lean: 14, deep: "Bring it closer before you push.", open: "Push all the way, elbows almost straight.", back: "Slower on the way down.", still: "Keep your back on the pad." },
    curl: { j: ELBOW, long: 1, min: 55, full: 140, slow: .9, lean: 11, deep: "Squeeze it higher.", open: "Arms long at the bottom.", back: "Slower on the way down.", still: "Don’t swing. Lighter if you must." },
    push: { j: ELBOW, long: 0, min: 45, full: 145, slow: .8, lean: 14, deep: "Let it come up a bit more.", open: "Push until your arms are straight.", back: "Slower on the way up.", still: "Stand still. Only the elbows move." },
    raise: { j: RAISE, long: 0, min: 40, full: 72, slow: .9, lean: 11, deep: "All the way down between reps.", open: "Up to shoulder height.", back: "Slower on the way down.", still: "Don’t swing. Lighter if you must." },
    squat: { j: KNEE, long: 1, min: 45, full: 150, slow: 0, down: 1, deep: "Go a bit lower, if it feels good.", open: "Stand all the way up.", back: "Slower on the way down." },
    legs: { j: KNEE, long: 1, min: 40, full: 140, slow: 0, down: 1, deep: "Let your knees come closer.", open: "Push further, but don’t lock your knees.", back: "Slower on the way down." },
    hinge: { j: HIP, long: 1, min: 40, full: 158, slow: 0, down: 1, deep: "Push your hips further back.", open: "Stand tall and squeeze at the top.", back: "Slower on the way down." },
    bridge: { j: HIP, long: 0, min: 30, full: 155, slow: .8, deep: "Hips lower before you go again.", open: "Hips higher. Squeeze at the top.", back: "Slower on the way down." },
    ext: { j: KNEE, long: 0, min: 45, full: 150, slow: .8, deep: "Let your knees bend more.", open: "Kick until your legs are straight.", back: "Slower on the way down." },
    legcurl: { j: KNEE, long: 1, min: 45, full: 145, slow: .8, deep: "Pull your heels further.", open: "Let your legs go long.", back: "Slower on the way back." }
  };
  const WHICH = [[/^(pulldown|pulldownclose|pullup|chinup|assisted|row|onearm|invert|tbar|seatedrow|bandrow|bagrow|bentrow|dbrow|bandpull)/, "pull"], [/^(chestpress|benchpress|pushchair|pushtable|dbpress|inclinepress|incline|shoulderpress|machinepress|dbshoulder|pushup|floorpress|pike|bandpress|smithpress|overhead)/, "press"], [/curl|hammer/, "curl"], [/^(pushdown|pushclose|triceps|kickbacktri|dips|bandpushdown|skull)/, "push"], [/^(lateral|raise|sideraise)/, "raise"], [/^(squat|frontsquat|cablesquat|goblet|hack|split|lunge|stepup|bulgarian|smithsquat|wallsit|sumo|chairsquat|bodysquat)/, "squat"], [/^legpress/, "legs"], [/^(rdl|deadlift|pullthrough|goodmorning|hinge|bandrdl|dbrdl)/, "hinge"], [/^(hipthrust|bridge|glutebridge|floorbridge)/, "bridge"], [/^legext/, "ext"]];
  const kind = man => /^(legcurl|hamcurl|slidercurl|towelcurl)/.test(man) ? "legcurl" : /calf|crunch|plank|fly|pecdeck|abduct|adduct|kickback|face|rear|shrug|deadbug|bird/.test(man) ? "" : (WHICH.find(x => x[0].test(man)) || [])[1] || "";

  function engine(k, aspect) {
    const C = G[k], reps = []; let side = 0, e = null, le = null, dir = 0, hi = null, lo = null, last = null, tHi = 0, tLo = 0, seen = 0, lost = 0, leanLo = 99, leanHi = -99, from = null, t0 = 0, cue = "", B = [];
    const vis = l => { const f = C.j.map(i => l[i].visibility == null ? 1 : l[i].visibility), g = C.j.map(i => l[i + 1].visibility == null ? 1 : l[i + 1].visibility); return [Math.min(...f), Math.min(...g)]; };
    const ang = (l, s) => { const [a, b, c] = C.j.map(i => l[i + s]), ux = (a.x - b.x) * aspect, uy = a.y - b.y, vx = (c.x - b.x) * aspect, vy = c.y - b.y; return Math.acos(Math.max(-1, Math.min(1, (ux * vx + uy * vy) / (Math.hypot(ux, uy) * Math.hypot(vx, vy) || 1)))) * 57.2958; };
    const lean = l => { const x = ((l[11].x + l[12].x) - (l[23].x + l[24].x)) / 2 * aspect, y = ((l[23].y + l[24].y) - (l[11].y + l[12].y)) / 2; return Math.atan2(x, y) * 57.2958; };
    function feed(t, l) {
      if (!l) { lost++; return { ok: lost < 12, a: e, n: reps.length, cue }; } const v = vis(l); if (Math.abs(v[0] - v[1]) > .2) side = v[1] > v[0] ? 1 : 0; if (Math.max(v[0], v[1]) < .45) { lost++; return { ok: lost < 12, a: e, n: reps.length, cue, l }; } lost = 0; seen++;
      const a = ang(l, side), q = lean(l), w = last == null ? 1 : 1 - Math.exp(-(t - last) / 90); e = e == null ? a : e + (a - e) * w; le = le == null ? q : le + (q - le) * w; last = t; if (hi == null) { hi = lo = e; tHi = tLo = t; } leanLo = Math.min(leanLo, le); leanHi = Math.max(leanHi, le); B.push([t, e]); if (B.length > 900) B.splice(0, 300);
      if (e > hi || dir >= 0 && e >= hi) { hi = e; tHi = t; } if (e < lo || dir <= 0 && e <= lo) { lo = e; tLo = t; } const need = C.min * .55;
      if (dir >= 0 && hi - e > need) { turn("hi", hi, tHi); dir = -1; lo = e; tLo = t; } else if (dir <= 0 && e - lo > need) { turn("lo", lo, tLo); dir = 1; hi = e; tHi = t; }
      return { ok: true, a: e, n: reps.length + (open() ? 1 : 0), cue, side, l, dir };
    }
    const HOME = C.long ? 1 : -1, open = () => { const i = P.length - 1, f = P[i], h = P[i - 1]; return f && h && f.w === (C.long ? "lo" : "hi") && dir === HOME && Math.abs(e - f.a) > Math.max(C.min * .9, Math.abs(h.a - f.a) * .8); };
    const span = (x, y) => { const k = B.filter(b => b[0] >= x.t && b[0] <= y.t), d = y.a - x.a, i = k.findIndex(b => (b[1] - x.a) / d > .1), j = k.findIndex(b => (b[1] - x.a) / d > .9); return i < 0 || j < 0 ? (y.t - x.t) / 1000 : Math.max(.05, (k[j][0] - k[i][0]) / 1000); };
    let P = [];
    function turn(w, a, t) {
      P.push({ w, a, t }); const home = C.long ? "hi" : "lo", far = C.long ? "lo" : "hi"; if (w !== home) return; const i = P.length - 1, f = P[i - 1], s = P[i - 2]; if (!f || f.w !== far) return; const range = Math.abs(a - f.a); if (range < C.min) return; const go = s ? span(s, f) : 1, back = span(f, { a, t }), r = { range, top: C.long ? a : f.a, bot: C.long ? f.a : a, go, back, lean: leanHi - leanLo }; leanLo = 99; leanHi = -99; reps.push(r); r.cue = judge(r); cue = r.cue;
    }
    function judge(r) { const best = Math.max(...reps.map(x => x.range)), down = C.down ? r.go : r.back, lim = C.down ? .6 : C.slow * .75; if (down < lim) return "back"; if (C.lean && r.lean > C.lean && reps.length > 1) return "still"; if (r.top < C.full) return "open"; if (r.range < best * .78) return "deep"; return ""; }
    const sum = () => { if (open()) { turn(C.long ? "hi" : "lo", C.long ? hi : lo, C.long ? tHi : tLo); dir = -HOME; } const c = {}; reps.forEach(r => { if (r.cue) c[r.cue] = (c[r.cue] || 0) + 1; }); const w = Object.keys(c).sort((a, b) => c[b] - c[a])[0], m = w && c[w] >= Math.max(2, reps.length * .3) ? w : "", f = x => x.length ? x.reduce((a, b) => a + b, 0) / x.length : 0; return { n: reps.length, clean: reps.filter(r => !r.cue).length, w: m, say: m ? C[m] : "", back: Math.round(f(reps.map(r => C.down ? r.go : r.back)) * 10) / 10, reps }; };
    return { feed, sum, text: c => C[c] || "", C, side: () => side };
  }

  let P = null, load = null;
  function pose(base) {
    if (load) return load; return load = new Promise((ok, bad) => { const s = document.createElement("script"); s.src = base + "pose.js"; s.onerror = () => { load = null; bad(new Error("load")); }; s.onload = async () => { try { P = new window.Pose({ locateFile: f => base + f }); P.setOptions({ modelComplexity: 0, smoothLandmarks: true, minDetectionConfidence: .5, minTrackingConfidence: .5 }); await P.initialize(); ok(P); } catch (e) { load = null; bad(e); } }; document.head.append(s); });
  }
  return { kind, engine, pose, G };
})();
