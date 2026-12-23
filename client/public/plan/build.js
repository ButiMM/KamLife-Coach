"use strict";
(function (root) {
  const S = {
    hip: { m: "Glutes", feel: "Your glutes, at the top.", re: /hip thrust|glute bridge|pull through/i },
    split: { m: "Quads and glutes", feel: "Your front leg does the work.", re: /split squat|step-up/i },
    press: { m: "Quads and glutes", feel: "The front of your thighs and your glutes.", re: /leg press$|leg press \(|goblet|hack squat|front squat|bodyweight squat/i },
    rdl: { m: "Hamstrings", feel: "A big stretch at the back of your thighs.", re: /romanian/i },
    curl: { m: "Hamstrings", feel: "The back of your thighs.", re: /leg curl/i },
    ext: { m: "Quads", feel: "The front of your thighs.", re: /leg extension|lunge/i },
    calf: { m: "Calves", feel: "Your calves, all the way up.", sets: 4, re: /calf/i },
    kick: { m: "Glutes", feel: "One glute at a time.", re: /kickback/i },
    ohp: { m: "Shoulders", feel: "The front and side of your shoulders.", re: /shoulder press|upright row|pike/i },
    side: { m: "Shoulders", feel: "The side of your shoulders.", re: /lateral raise/i },
    rear: { m: "Shoulders", feel: "The back of your shoulders.", re: /rear delt|face pull|pull-apart/i },
    chest: { m: "Chest", feel: "Your chest pushing.", re: /chest press|floor press|incline push/i },
    fly: { m: "Chest", feel: "A stretch, then a squeeze across your chest.", re: /pec|fly/i },
    row: { m: "Back", feel: "Between your shoulder blades.", re: /upper back row|bent-over|wide-grip/i },
    pull: { m: "Back", feel: "The sides of your back pulling down.", re: /pulldown/i },
    lat: { m: "Back", feel: "The sides of your back.", re: /row/i },
    bi: { m: "Biceps", feel: "The front of your arms.", re: /biceps|hammer|curl/i },
    tri: { m: "Triceps", feel: "The back of your arms.", re: /triceps|pushdown/i }
  };
  const H = {
    hip: ["Upper back supported, feet flat, shins straight up at the top.", "Drive through your heels and lift your hips.", "Squeeze HARD for one second, then lower slowly."],
    split: ["Back foot up, front foot a big step forward.", "Drop straight down until your front thigh is flat.", "Push through your front heel to stand."],
    press: ["Hold the weight at your chest, feet shoulder-width.", "Sit down between your knees, chest TALL.", "Push the floor away and stand up."],
    rdl: ["Weight against your thighs, soft knees.", "Push your hips BACK and slide the weight down your legs.", "Stop when your hamstrings are tight. Stand tall and squeeze."],
    curl: ["Pad just above your heels.", "Pull your heels to your bum.", "Hold one second, then let it back SLOWLY."],
    ext: ["Knees in line with the machine’s hinge.", "Straighten your legs fully.", "Hold one second, then lower slowly."],
    lunge: ["Stand tall, step one foot back.", "Drop your back knee towards the floor.", "Push through your front heel to come up."],
    calf: ["Balls of your feet on the edge, heels low.", "Go up as HIGH as you can.", "Hold one second, then sink into the stretch."],
    kick: ["Cuff on your ankle, lean forward slightly.", "Push your heel back and up.", "Squeeze, then bring it back under control."],
    chest: ["Hands at chest height, shoulders back.", "Push until your arms are almost straight.", "Come back slowly until you feel the stretch."],
    push: ["Hands a bit wider than your shoulders, body straight.", "Lower your chest until it almost touches.", "Push away and keep your tummy tight."],
    fly: ["Soft elbows, chest tall.", "Bring your hands together like a hug.", "Open slowly until you feel the stretch."],
    row: ["Chest tall, wide grip.", "Pull to your chest with your elbows OUT.", "Squeeze your shoulder blades, then stretch forward."],
    bend: ["Hips back, back flat, weight hanging.", "Pull your elbows up and back.", "Squeeze your shoulder blades, then lower slowly."],
    lat: ["Chest tall, close grip.", "Pull to your waist with your elbows TUCKED in.", "Stretch all the way forward."],
    one: ["One hand on a chair, back flat.", "Pull the weight to your hip, not your chest.", "Lower until your arm is long. Do both sides."],
    pull: ["Grip just wider than your shoulders.", "Pull to your upper chest, elbows down.", "Let it up slowly until your arms are long."],
    ohp: ["Weights at ear height, tummy tight.", "Push straight up.", "Lower slowly back to your ears."],
    pike: ["Hands on the floor, hips HIGH, like an upside-down V.", "Lower the top of your head towards the floor.", "Push back up."],
    up: ["Stand tall, hands close together.", "Pull your elbows up to shoulder height.", "Lower slowly."],
    side: ["Stand tall, soft elbows.", "Lift out to the side, up to shoulder height.", "Lower slowly. Don’t swing."],
    rear: ["Soft elbows, chest proud.", "Open your arms wide.", "Come back slowly."],
    bi: ["Elbows pinned to your sides.", "Curl all the way up.", "Lower for a slow count of two."],
    tri: ["Elbows pinned to your sides.", "Push down until your arms are straight.", "Come up slowly to 90 degrees."],
    over: ["Weight behind your head, elbows pointing forward.", "Straighten your arms up.", "Lower slowly until you feel the stretch."]
  };
  const NO = { hip: "Don’t arch your lower back to get higher.", split: "Don’t push off your back foot.", press: "Don’t let your knees cave in.", rdl: "Don’t turn it into a squat. Your knees hardly move.", curl: "Don’t let the weight drop back.", ext: "Don’t swing the weight.", calf: "Don’t bounce.", kick: "Don’t arch your back to kick higher.", chest: "Don’t let your shoulders roll forward.", fly: "Don’t turn it into a press.", row: "Don’t lean back to pull.", pull: "Don’t pull behind your neck.", lat: "Don’t shrug your shoulders.", ohp: "Don’t arch your back.", side: "Too heavy if you have to swing.", rear: "Don’t pull with your neck.", bi: "Don’t swing your body.", tri: "Don’t let your elbows drift." };
  const V = [
    ["hip", "g", "Hip thrust", "LM8XHLYJoYs"], ["hip", "d", "Dumbbell hip thrust", "29OfN4ztW_g"], ["hip", "m", "Cable pull-through", "fbF4_pn_0xc", ["Back to the pulley, cable between your legs.", "Push your hips back until your hamstrings stretch.", "Drive your hips forward and squeeze HARD."]], ["hip", "n", "Single-leg glute bridge", "kZwLhgwfkwc", ["On your back, one foot flat, other leg up.", "Drive through your heel and lift your hips.", "Squeeze for one second. Do both sides."]],
    ["split", "g", "Bulgarian split squat", "Ozv-OPuVw6A"], ["split", "d", "Dumbbell split squat", "Ozv-OPuVw6A"], ["split", "n", "Chair split squat", "bsAEibPzKuo"], ["split", "d", "Step-up", "DxUNi119Qzs", ["Whole foot on the step.", "Push through that heel and stand all the way up.", "Step down slowly. Finish one side first."]],
    ["press", "g", "Leg press", "IZxyjW7MPJQ", ["Feet shoulder-width, middle of the plate. Bum stays down.", "Lower until your knees are at 90 degrees or just past.", "Push through your HEELS. Stop before your knees lock."]], ["press", "g", "Hack squat", "u_1a0nWG7vQ", ["Back flat on the pad, feet a bit forward.", "Sit down slowly.", "Drive up through your whole foot."]], ["press", "m", "Cable goblet squat", "f6eI0JI9AYA"], ["press", "d", "Goblet squat", "2LnkzQ7paAc"], ["press", "d", "Dumbbell front squat", "Q1Ypb8ZNzI4"], ["press", "n", "Squat, three seconds down", "LLyhvvdcLB8", ["Feet shoulder-width, arms out in front.", "Count THREE seconds down, chest tall.", "Stand up fast. Wear your backpack when it gets easy."]],
    ["rdl", "gd", "Dumbbell Romanian deadlift", "hQgFixeXdZo"], ["rdl", "m", "Cable Romanian deadlift", "QMU7vzfuBYk"], ["rdl", "b", "Band Romanian deadlift", "CA7_orMSiFY"], ["rdl", "n", "Backpack Romanian deadlift", "NL-Nxc3MSPQ"],
    ["curl", "g", "Leg curl", "IOufFLwNOTU"], ["curl", "m", "Leg curl", "_3MMTVqwTOk"], ["curl", "n", "Towel leg curl", "TtCGepVWDQc", ["On your back, heels on a towel, smooth floor.", "Hips UP, slide your heels out slowly.", "Pull them back in. Hips stay high."]], ["curl", "n", "One-leg towel curl, harder", "zH40nmPFC4k", ["Same set-up, but one foot in the air.", "Slide your heel out slowly, hips UP.", "Pull it back in. Do both sides."]],
    ["ext", "g", "Leg extension", "YyvSfVjQeL0"], ["ext", "m", "Leg extension", "JJlXDsOdyiU"], ["ext", "d", "Dumbbell reverse lunge", "Q2k3kYbtOcI", H.lunge], ["ext", "n", "Reverse lunge", "Q2k3kYbtOcI", H.lunge],
    ["calf", "g", "Calf raise on the leg press", "dhRz1Ns60Zg"], ["calf", "d", "Dumbbell calf raise", "wwy3BSUjlW4"], ["calf", "mn", "Standing calf raise on a step", "H6WptvjXkgw"],
    ["kick", "gm", "Cable glute kickback", "SqO-VUEak2M"], ["kick", "n", "Single-leg glute bridge", "Zb3ILLdI6fk", ["On your back, one foot flat, other leg up.", "Drive through your heel and lift your hips.", "Squeeze for one second. Do both sides."]],
    ["chest", "g", "Machine chest press", "n1Dyy3De1Rc"], ["chest", "m", "Seated chest press", "CIykDiF4sfg"], ["chest", "d", "Dumbbell floor press", "T0Y3OBF1bNI"], ["chest", "n", "Push-up on a table", "0AcEEQ65Sgo", H.push],
    ["fly", "g", "Pec deck", "-DZXcuPi4vk"], ["fly", "m", "Butterfly", "Vb64G7nUjxQ"], ["fly", "n", "Push-up on a chair", "FdnRsD_bSQY", H.push],
    ["row", "g", "Upper back row", "sjJ0z4R3w0M"], ["row", "m", "Seated row, wide bar", "MWnL9v0PskE"], ["row", "d", "Bent-over dumbbell row", "6gvmcqr226U", H.bend], ["row", "b", "Band row", "aafaCFMvDKk"], ["row", "n", "Backpack row", "i1insIGkHUc", H.bend],
    ["pull", "g", "Lat pulldown", "CAwf7n6Luuc"], ["pull", "m", "Lat pulldown", "mzKxngFLY2o"], ["pull", "b", "Band pulldown", "8oRWrUxU-6I"], ["pull", "d", "One-arm dumbbell row", "ZRSGpBUVcNw", H.one], ["pull", "n", "One-arm backpack row", "puaKVJOY8eg", H.one],
    ["lat", "g", "Close-grip row", "GZbfZ033f74"], ["lat", "m", "Seated row, close grip", "lJoozxC0Rns"], ["lat", "d", "One-arm dumbbell row", "ZRSGpBUVcNw", H.one], ["lat", "b", "Band row, elbows tucked", "Y8fCU2P0e6g"], ["lat", "n", "Backpack row, elbows tucked", "7J2o1OqNf5c", ["Hips back, back flat, backpack hanging.", "Pull it to your waist with your elbows TUCKED in.", "Squeeze, then lower slowly."]],
    ["ohp", "g", "Machine shoulder press", "Anu8s_nkNpM"], ["ohp", "d", "Dumbbell shoulder press", "B-aVuyhvLHU"], ["ohp", "m", "Cable upright row", "7__XDvmRqMM", H.up], ["ohp", "n", "Pike push-up", "x7_I5SUAd00", H.pike],
    ["side", "gm", "Cable lateral raise", "qghfvzcoS2I"], ["side", "d", "Dumbbell lateral raise", "kDqklk1ZESo"], ["side", "b", "Band lateral raise", "r3fiILGyq7w"], ["side", "n", "Lateral raise with 2L bottles", "kDqklk1ZESo"],
    ["rear", "g", "Rear delt fly", "er15V96hG5U"], ["rear", "m", "Face pull", "0Po47vvj9g4", ["Rope on the top pulley, step back.", "Pull to your FACE, elbows high.", "Squeeze your shoulder blades, then back slowly."]], ["rear", "d", "Dumbbell rear delt fly", "nlkF7_2O_Lw"], ["rear", "b", "Band pull-apart", "LoBBo1dtY6I"], ["rear", "n", "Rear delt fly with 2L bottles", "nlkF7_2O_Lw"],
    ["bi", "g", "Cable curl", "C68nhss07U8"], ["bi", "m", "Cable curl", "QnaQfXr_BXY"], ["bi", "d", "Dumbbell curl", "av7-8igSXTs"], ["bi", "d", "Hammer curl", "B4RznoFvTl4"], ["bi", "b", "Band curl", "CQEbHj-fJNw"], ["bi", "n", "Backpack curl", "I3FXctMVCbc"],
    ["tri", "g", "Triceps pushdown", "2-LAMcpzODU"], ["tri", "m", "Triceps pushdown", "7vLGGDmvhzk"], ["tri", "d", "Overhead dumbbell extension", "a9oPnZReIRE", H.over], ["tri", "b", "Band pushdown", "Qenwe2_7IHE"], ["tri", "n", "Close-hands push-up", "0LZF3OY87uU", ["Hands close together, on your knees if you need to.", "Lower with your elbows TUCKED in.", "Push up and squeeze the back of your arms."]]
  ].map(([s, e, n, v, how]) => ({ s, e, n, v, how: how || H[s] }));
  const FULL = "Full body", UP = "Upper body", LOW = "Lower body";
  const T = {
    f3: [[FULL, "hip split curl chest row side bi"], [FULL, "rdl ext calf pull ohp tri bi"], [FULL, "press kick curl calf fly lat rear tri"]],
    m3: [[FULL, "chest pull press curl side tri calf"], [FULL, "ohp row rdl ext fly bi calf"], [FULL, "lat split hip curl side bi tri"]],
    f4: [[LOW, "hip split curl ext calf"], [UP, "pull chest row side tri bi"], [LOW, "press rdl curl ext calf"], [UP, "lat fly pull ohp bi tri"]],
    m4: [[UP, "chest pull row ohp tri bi"], [LOW, "press rdl ext curl calf"], [UP, "fly lat pull side bi tri"], [LOW, "split hip curl ext calf"]],
    f2: [[FULL, "hip press curl chest pull side bi tri calf"], [FULL, "rdl ext kick fly row ohp bi tri calf"]],
    m2: [[FULL, "chest pull press curl side bi tri calf"], [FULL, "ohp row fly rdl ext bi tri calf"]]
  };
  const FOCUS = { g: ["hip", "kick", "split", "press", "rdl"], b: ["row", "pull", "lat", "side", "ohp", "rear"], a: ["bi", "tri"] };
  const ORDER = { g: "gd", h: "mdb" };
  const PLACE = { g: "At the gym", m: "Home multi-gym", d: "Home dumbbells", b: "Home bands", n: "Home, no equipment" };
  const sum = s => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 1296; return h.toString(36).padStart(2, "0"); };
  function choices(slot, eq) {
    const order = (eq.includes("g") ? ORDER.g : ORDER.h).split("").filter(e => eq.includes(e) || (e === "d" && eq.includes("g"))).concat("n");
    if (slot === "rdl" && eq.includes("d")) order.unshift("d");
    const out = [];
    order.forEach(e => V.forEach(v => { if (v.s === slot && v.e.includes(e) && !out.includes(v)) out.push(v); }));
    return out;
  }
  const WITH = { b: "If you have bands", d: "If you have dumbbells", m: "On a multi-gym", g: "At a gym" };
  function other(slot, eq, video) {
    const fresh = (a, i, l) => a.v !== video && l.findIndex(x => x.v === a.v) === i, mine = choices(slot, eq);
    const own = mine.filter(fresh).slice(0, 4).map(a => ({ name: a.n, video: a.v, how: a.how }));
    const rest = "bdmg".split("").flatMap(e => V.filter(v => v.s === slot && v.e[0] === e && !mine.includes(v) && !own.some(o => o.video === v.v)).map(v => ({ name: v.n, video: v.v, how: v.how, need: WITH[e] })));
    return own.concat(rest.filter((a, i, l) => a.video !== video && l.findIndex(x => x.video === a.video) === i).slice(0, Math.max(0, 3 - own.length)));
  }
  function item(slot, v, eq, sets) { return { slot, name: v.n, video: v.v, how: v.how, feel: S[slot].feel, no: NO[slot], muscle: S[slot].m, sets: sets || S[slot].sets || 3, alts: other(slot, eq, v.v) }; }
  function build(cfg, now) {
    const eq = cfg.eq || "", month = (now || new Date()).getMonth();
    const n = cfg.days === 4 && month === 11 && !cfg.keep ? 3 : cfg.days;
    const week = {};
    const days = T[cfg.sex + n].map(([title, slots]) => {
      const seen = new Set();
      return { title, items: slots.split(" ").map(s => {
        const c = choices(s, eq), free = c.filter(v => !seen.has(v.n));
        const same = free.filter(v => v.e === free[0].e && !/harder/.test(v.n)), v = same[(week[s] || 0) % same.length] || c[0];
        week[s] = (week[s] || 0) + 1; seen.add(v.n);
        return item(s, v, eq, (FOCUS[cfg.focus] || []).includes(s) ? 4 : 0);
      }) };
    });
    return { name: cfg.name || "", place: PLACE[["g", "m", "d", "b"].find(e => eq.includes(e)) || "n"], gym: eq.includes("g"), days };
  }
  function encode(cfg) {
    const b = cfg.sex + cfg.days + (cfg.focus || "o") + (cfg.keep ? "k" : "s") + (["g", "m", "d", "b"].filter(e => (cfg.eq || "").includes(e)).join("") || "n");
    const name = String(cfg.name || "").replace(/[^\p{L}' -]/gu, "").trim().slice(0, 20);
    return "#t-" + b + sum(b) + (name ? "-" + encodeURIComponent(name) : "");
  }
  function decode(hash) {
    const m = /^#t-(([fm])([234])([gbao])([ks])([gmdbn]{1,4}))([0-9a-z]{2})(?:-(.{1,80}))?$/.exec(hash || "");
    if (!m || sum(m[1]) !== m[7]) return null;
    let name = ""; try { name = decodeURIComponent(m[8] || "").replace(/[^\p{L}' -]/gu, "").slice(0, 20); } catch { name = ""; }
    return { sex: m[2], days: +m[3], focus: m[4] === "o" ? "" : m[4], keep: m[5] === "k", eq: m[6].replace("n", ""), name };
  }
  function enrich(name, video, sets, key) {
    const slot = Object.keys(S).find(s => S[s].re.test(name)); if (!slot) return null;
    const eq = key.startsWith("gym") ? "g" : key.startsWith("db") ? "d" : "md", clean = name.replace(/\s*\(.*$/, "");
    const own = V.find(v => v.v === video && v.s === slot);
    return { slot, name: clean, note: (/\(([^)]*)\)/.exec(name) || [])[1] || "", video, how: own ? own.how : /lunge/i.test(name) ? H.lunge : H[slot], feel: S[slot].feel, no: NO[slot], muscle: S[slot].m, sets, alts: other(slot, eq, video) };
  }
  const HITS = { hip: ["Glutes", "Hamstrings"], split: ["Quads", "Glutes"], press: ["Quads", "Glutes"], rdl: ["Hamstrings", "Glutes"], ohp: ["Shoulders", "Triceps"], rear: ["Shoulders", "Back"], chest: ["Chest", "Triceps"], row: ["Back", "Biceps"], pull: ["Back", "Biceps"], lat: ["Back", "Biceps"] };
  Object.keys(S).forEach(k => { S[k].hits = HITS[k] || [S[k].m]; });
  root.KAMLIFE_BUILD = { build, encode, decode, enrich, library: V, slots: S };
})(typeof window === "undefined" ? globalThis : window);
