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
    ["hip", "g", "Hip thrust", "hipthrust"], ["hip", "d", "Dumbbell hip thrust", "hipthrustdb"], ["hip", "m", "Cable pull-through", "pullthrough", ["Back to the pulley, cable between your legs.", "Push your hips back until your hamstrings stretch.", "Drive your hips forward and squeeze HARD."]], ["hip", "n", "Single-leg glute bridge", "bridge", ["On your back, one foot flat, other leg up.", "Drive through your heel and lift your hips.", "Squeeze for one second. Do both sides."]],
    ["split", "g", "Bulgarian split squat", "split"], ["split", "d", "Dumbbell split squat", "split"], ["split", "n", "Chair split squat", "splitchair"], ["split", "d", "Step-up", "stepup", ["Whole foot on the step.", "Push through that heel and stand all the way up.", "Step down slowly. Finish one side first."]],
    ["press", "g", "Leg press", "legpress", ["Feet shoulder-width, middle of the plate. Bum stays down.", "Lower until your knees are at 90 degrees or just past.", "Push through your HEELS. Stop before your knees lock."]], ["press", "g", "Hack squat", "hack", ["Back flat on the pad, feet a bit forward.", "Sit down slowly.", "Drive up through your whole foot."]], ["press", "m", "Cable goblet squat", "cablesquat"], ["press", "d", "Goblet squat", "goblet"], ["press", "d", "Dumbbell front squat", "frontsquat"], ["press", "n", "Squat, three seconds down", "squat", ["Feet shoulder-width, arms out in front.", "Count THREE seconds down, chest tall.", "Stand up fast. Wear your backpack when it gets easy."]],
    ["rdl", "gd", "Dumbbell Romanian deadlift", "rdl"], ["rdl", "m", "Cable Romanian deadlift", "rdlcable"], ["rdl", "b", "Band Romanian deadlift", "rdlband"], ["rdl", "n", "Backpack Romanian deadlift", "rdlbag"],
    ["curl", "g", "Leg curl", "legcurl"], ["curl", "m", "Leg curl", "lyingcurl"], ["curl", "n", "Towel leg curl", "towelcurl", ["On your back, heels on a towel, smooth floor.", "Hips UP, slide your heels out slowly.", "Pull them back in. Hips stay high."]], ["curl", "n", "One-leg towel curl, harder", "towelcurl1", ["Same set-up, but one foot in the air.", "Slide your heel out slowly, hips UP.", "Pull it back in. Do both sides."]],
    ["ext", "g", "Leg extension", "legext"], ["ext", "m", "Leg extension", "legext"], ["ext", "d", "Dumbbell reverse lunge", "lungedb", H.lunge], ["ext", "n", "Reverse lunge", "lunge", H.lunge],
    ["calf", "g", "Calf raise on the leg press", "calfpress"], ["calf", "d", "Dumbbell calf raise", "calfdb"], ["calf", "mn", "Standing calf raise on a step", "calf"],
    ["kick", "gm", "Cable glute kickback", "kickback"], ["kick", "n", "Single-leg glute bridge", "bridge", ["On your back, one foot flat, other leg up.", "Drive through your heel and lift your hips.", "Squeeze for one second. Do both sides."]],
    ["chest", "g", "Machine chest press", "chestpress"], ["chest", "m", "Seated chest press", "chestpress"], ["chest", "d", "Dumbbell floor press", "floorpress"], ["chest", "n", "Push-up on a table", "pushtable", H.push],
    ["fly", "g", "Pec deck", "pecdeck"], ["fly", "m", "Butterfly", "pecdeck"], ["fly", "n", "Push-up on a chair", "pushchair", H.push],
    ["row", "g", "Upper back row", "rowwide"], ["row", "m", "Seated row, wide bar", "rowwide"], ["row", "d", "Bent-over dumbbell row", "bentrow", H.bend], ["row", "b", "Band row", "bandrow"], ["row", "n", "Backpack row", "bagrow", H.bend],
    ["pull", "g", "Lat pulldown", "pulldown"], ["pull", "m", "Lat pulldown", "pulldown"], ["pull", "b", "Band pulldown", "bandpull"], ["pull", "d", "One-arm dumbbell row", "onearm", H.one], ["pull", "n", "One-arm backpack row", "onearmbag", H.one],
    ["lat", "g", "Close-grip row", "rowclose"], ["lat", "m", "Seated row, close grip", "rowclose"], ["lat", "d", "One-arm dumbbell row", "onearm", H.one], ["lat", "b", "Band row, elbows tucked", "bandrowclose"], ["lat", "n", "Backpack row, elbows tucked", "bagrowclose", ["Hips back, back flat, backpack hanging.", "Pull it to your waist with your elbows TUCKED in.", "Squeeze, then lower slowly."]],
    ["ohp", "g", "Machine shoulder press", "shoulderpress"], ["ohp", "d", "Dumbbell shoulder press", "dbpress"], ["ohp", "m", "Cable upright row", "upright", H.up], ["ohp", "n", "Pike push-up", "pike", H.pike],
    ["side", "gm", "Cable lateral raise", "lateralcable"], ["side", "d", "Dumbbell lateral raise", "lateral"], ["side", "b", "Band lateral raise", "lateralband"], ["side", "n", "Lateral raise with 2L bottles", "lateralbottle"],
    ["rear", "g", "Rear delt fly", "rearfly"], ["rear", "m", "Face pull", "facepull", ["Rope on the top pulley, step back.", "Pull to your FACE, elbows high.", "Squeeze your shoulder blades, then back slowly."]], ["rear", "d", "Dumbbell rear delt fly", "rearflydb"], ["rear", "b", "Band pull-apart", "pullapart"], ["rear", "n", "Rear delt fly with 2L bottles", "rearflybottle"],
    ["bi", "g", "Cable curl", "curlcable"], ["bi", "m", "Cable curl", "curlcable"], ["bi", "d", "Dumbbell curl", "curldb"], ["bi", "d", "Hammer curl", "hammer"], ["bi", "b", "Band curl", "curlband"], ["bi", "n", "Backpack curl", "curlbag"],
    ["tri", "g", "Triceps pushdown", "pushdown"], ["tri", "m", "Triceps pushdown", "pushdown"], ["tri", "d", "Overhead dumbbell extension", "overhead", H.over], ["tri", "b", "Band pushdown", "pushdownband"], ["tri", "n", "Close-hands push-up", "pushclose", ["Hands close together, on your knees if you need to.", "Lower with your elbows TUCKED in.", "Push up and squeeze the back of your arms."]]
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
  function other(slot, eq, man) {
    const fresh = (a, i, l) => a.v !== man && l.findIndex(x => x.v === a.v) === i, mine = choices(slot, eq);
    const own = mine.filter(fresh).slice(0, 4).map(a => ({ name: a.n, man: a.v, how: a.how }));
    const rest = "bdmg".split("").flatMap(e => V.filter(v => v.s === slot && v.e[0] === e && !mine.includes(v) && !own.some(o => o.man === v.v)).map(v => ({ name: v.n, man: v.v, how: v.how, need: WITH[e] })));
    return own.concat(rest.filter((a, i, l) => a.man !== man && l.findIndex(x => x.man === a.man) === i).slice(0, Math.max(0, 3 - own.length)));
  }
  function item(slot, v, eq, sets) { return { slot, name: v.n, man: v.v, how: v.how, feel: S[slot].feel, no: NO[slot], muscle: S[slot].m, sets: sets || S[slot].sets || 3, alts: other(slot, eq, v.v) }; }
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
    return { sex: cfg.sex, name: cfg.name || "", place: PLACE[["g", "m", "d", "b"].find(e => eq.includes(e)) || "n"], gym: eq.includes("g"), days };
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
  const NAMES = [[/lying chest press/, "benchpress"], [/chest press/, "chestpress"], [/floor press/, "floorpress"], [/pulldown/, "pulldown"], [/upper back row/, "rowwide"], [/one.arm.*row/, "onearm"], [/bent-over/, "bentrow"], [/upright/, "upright"], [/row.*sit on the floor/, "rowfloor"], [/row/, "rowclose"], [/dumbbell shoulder press/, "dbpress"], [/shoulder press/, "shoulderpress"], [/overhead/, "overhead"], [/pushdown/, "pushdown"], [/hammer/, "hammer"], [/dumbbell biceps/, "curldb"], [/biceps/, "curlcable"], [/calf.*leg press/, "calfpress"], [/dumbbell.*calf|calf.*dumbbell/, "calfdb"], [/calf/, "calf"], [/leg press/, "legpress"], [/dumbbell romanian/, "rdl"], [/romanian/, "rdlcable"], [/leg extension/, "legext"], [/^lying leg curl/, "lyingcurl"], [/leg curl/, "legcurl"], [/dumbbell rear delt/, "rearflydb"], [/rear delt/, "rearfly"], [/face pull/, "facepull"], [/pec|fly/, "pecdeck"], [/dumbbell lateral/, "lateral"], [/lateral/, "lateralcable"], [/hack/, "hack"], [/hip thrust.*floor/, "bridgedb"], [/dumbbell hip thrust/, "hipthrustdb"], [/hip thrust/, "hipthrust"], [/split squat/, "split"], [/kickback/, "kickback"], [/cable goblet/, "cablesquat"], [/goblet/, "goblet"], [/front squat/, "frontsquat"], [/pull through/, "pullthrough"], [/reverse lunge/, "lungedb"], [/step-up/, "stepup"]];
  function enrich(name, sets, key) {
    const slot = Object.keys(S).find(s => S[s].re.test(name)), low = name.toLowerCase(), hit = NAMES.find(n => n[0].test(low)); if (!slot || !hit) return null;
    const man = hit[1] === "legcurl" && key.startsWith("multi") ? "lyingcurl" : hit[1], eq = key.startsWith("gym") ? "g" : key.startsWith("db") ? "d" : "md", own = V.find(v => v.v === man);
    return { slot, name: name.replace(/\s*\(.*$/, ""), note: (/\(([^)]*)\)/.exec(name) || [])[1] || "", man, how: own && own.s === slot ? own.how : H[slot], feel: S[slot].feel, no: NO[slot], muscle: S[slot].m, sets, alts: other(slot, eq, man) };
  }
  const HITS = { hip: ["Glutes", "Hamstrings"], split: ["Quads", "Glutes"], press: ["Quads", "Glutes"], rdl: ["Hamstrings", "Glutes"], ohp: ["Shoulders", "Triceps"], rear: ["Shoulders", "Back"], chest: ["Chest", "Triceps"], row: ["Back", "Biceps"], pull: ["Back", "Biceps"], lat: ["Back", "Biceps"] };
  Object.keys(S).forEach(k => { S[k].hits = HITS[k] || [S[k].m]; });
  root.KAMLIFE_BUILD = { build, encode, decode, enrich, library: V, slots: S };
})(typeof window === "undefined" ? globalThis : window);
