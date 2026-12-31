// The chat uses this to turn what Kam says about clients into check links. Run it from the repo folder:
//   node script/make-link.cjs clients.json
// It never guesses: a word it does not know, or an answer that is missing, comes back as a question and no link is made.
// [{ "name": "Lerato", "sex": "f", "days": 3, "where": "gym", "missing": ["hack squat"], "focus": "glutes", "goal": "Stronger glutes and a waist you see", "careful": ["knee"], "steps": 8000,
//    "leave": ["Reverse lunge"], "change": [{ "day": 1, "out": "Leg curl", "in": "Lying leg curl" }, { "day": 2, "move": "Lat pulldown", "sets": 4, "reps": "6–10" }, { "day": 1, "add": "Crunch", "sets": 2 }],
//    "line": "Three days. Glutes first.", "deal": ["Saturday can move to Sunday"], "start": "2027-01-04" }]   // goal "" = he does not want one. focusWords = his own words for the focus
// At home: "where": "home", "has": ["multi-gym", "dumbbells", "bench", "bands", "step", "barbell"] or "has": []. "missing" also works for a home multi-gym.
const fs = require("fs"), path = require("path"), at = f => fs.readFileSync(path.join(__dirname, "../client/public/plan", f), "utf8");
(0, eval)(at("build.js")); const B = globalThis.KAMLIFE_BUILD, NOW = new Date(2027, 0, 4), MULTI = ["lc", "le", "cp", "pd", "pl", "sr", "cb"];
const WATCH = new Function("return " + /WATCH = (\{.*?\});/.exec(at("new/new.js"))[1])();
const KIT = { "leg press": "lp", "hack squat": "hs", "hack": "hs", "leg curl": "lc", "leg extension": "le", "chest press": "cp", "shoulder press": "sp", "pec deck": "pd", "butterfly": "pd", "lat pulldown": "pl", "pulldown": "pl", "seated row": "sr", "row": "sr", "cables": "cb", "cable": "cb", "barbell": "bb", "smith": "bb", "bench": "bn", "dumbbells": "db", "dumbbell": "db", "kettlebell": "db", "bands": "bd", "band": "bd", "step": "st", "box": "st" };
const FOCUS = { "": "", all: "", everything: "", glutes: "g", legs: "g", hamstrings: "g", back: "b", shoulders: "b", arms: "a" }, CARE = { knee: "k", back: "b", "lower back": "b", shoulder: "s", other: "o", condition: "c", "blood pressure": "c", diabetes: "c" };
const STOP = /pregnan|had a baby|gave birth|c-section|caesar|heart|surgery|operation|minor|under 18/i, low = x => String(x || "").trim().toLowerCase();
const named = n => B.library.map((v, i) => low(v.n) === low(n) ? i : -1).filter(i => i >= 0);

function make(c) {
  const ask = [], who = c.name || "Someone", word = (l, map, what) => [].concat(l || []).map(x => { const k = map[low(x)]; if (k === undefined) ask.push(`I don’t know "${x}" (${what})`); return k; }).filter(x => x !== undefined);
  if (STOP.test([].concat(c.careful || [], c.stop || []).join(" ")) || (c.age && c.age < 18)) return { who, stop: "Talk to them first. No link until their doctor, or their parent, says yes." };
  if (!/^[\p{L}' -]{1,20}$/u.test(c.name || "")) ask.push("First name?"); if (!["f", "m"].includes(c.sex)) ask.push("Woman or man?"); if (!["gym", "home"].includes(c.where)) ask.push("Gym or home?"); if (![2, 3, 4].includes(c.days)) ask.push("2, 3 or 4 days a week?");
  if (c.where === "home" && !Array.isArray(c.has)) ask.push("What do they have at home?"); if (!Array.isArray(c.careful)) ask.push("Any injuries?"); if (typeof c.goal !== "string") ask.push("What are you two going for in the next 3 months?");
  const gym = c.where === "gym", miss = word(c.missing, KIT, "missing machine"), has = [].concat(c.has || []), multi = has.some(x => /multi|trojan/i.test(x)), own = word(has.filter(x => !/multi|trojan/i.test(x)), KIT, "equipment");
  const kit = (gym ? B.GYM.slice() : [...new Set([...(multi ? MULTI : []), ...own])]).filter(k => !miss.includes(k)), focus = word(c.focus || "", FOCUS, "focus")[0] || "", flags = [...new Set(word(c.careful, CARE, "injury"))].join("");
  const no = [].concat(c.leave || []).flatMap(n => { const l = named(n); if (!l.length) ask.push(`No move is called "${n}"`); return l; });
  const text = [c.line || "", c.goal || "", c.focusWords || "", ...(c.deal || [])]; if ((c.goal || "").length > 90) ask.push("The goal is too long (90 letters)"); if (c.start && !/^20\d\d-\d\d-\d\d$/.test(c.start)) ask.push("Which date does week 1 start?"); if (text.some(t => /\d{6,}|https?:|@/.test(t))) ask.push("Take the number, link or address out of the line"); if ((c.line || "").length > 110) ask.push("The front page line is too long (110 letters)");
  if (ask.length) return { who, ask };
  const cfg = { sex: c.sex, days: c.days, focus, gym, kit, keep: true, no, name: c.name }, plan = B.written(B.build(cfg, NOW)), said = [];
  for (const e of c.change || []) { const d = plan[e.day - 1], ids = n => named(n).filter(i => B.fits(B.library[i].s, { ...cfg, no: [] }).includes(B.library[i])); if (!d) { ask.push(`There is no day ${e.day}`); continue; }
    const find = n => d.x.findIndex(m => low(B.library[m[0]].n) === low(n)), put = e.in || e.add, i = e.out || e.move ? find(e.out || e.move) : -1; if ((e.out || e.move) && i < 0) { ask.push(`Day ${e.day} has no "${e.out || e.move}"`); continue; }
    if (put && !ids(put).length) { ask.push(named(put).length ? `They can’t do "${put}" with what they have` : `No move is called "${put}"`); continue; } if (put && find(put) >= 0) { ask.push(`Day ${e.day} already has "${put}"`); continue; }
    if (e.in) d.x[i][0] = ids(e.in)[0]; else if (e.add) d.x.push([ids(e.add)[0], e.sets || 3]); else if (e.out) d.x.splice(i, 1);
    const m = e.add ? d.x[d.x.length - 1] : d.x[i]; if (m && !(e.out && !e.in)) { if (e.sets) m[1] = e.sets; if (e.reps) m[2] = String(e.reps).replace("-", "–"); } said.push(`day ${e.day}: ` + (e.add ? "added " + e.add : e.in ? e.out + " is now " + e.in : e.move ? e.move + (e.sets ? ", " + e.sets + " sets" : "") + (e.reps ? " of " + e.reps : "") : e.out + " is out")); }
  if (ask.length) return { who, ask };
  const about = { line: c.line || "", steps: c.steps || 0, deal: c.deal || [], goal: c.goal || "", ...(c.focusWords ? { focus: c.focusWords } : {}), ...(c.start ? { start: c.start } : {}), ...(said.length ? { plan } : {}) }, code = B.encode(cfg), p = said.length ? B.exact(cfg, plan) : B.build(cfg, NOW), back = B.decode(code), wrong = [];
  if (JSON.stringify([back.sex, back.days, back.focus, back.gym, back.kit, back.no, back.name]) !== JSON.stringify([cfg.sex, cfg.days, focus, gym, B.KIT.map(k => k[0]).filter(k => kit.includes(k)), no, c.name.trim()])) wrong.push("the link does not hold the same answers");
  if (p.days.length !== c.days || p.days.some(d => d.items.length < 4)) wrong.push("a day is too short"); if (p.days.some(d => d.items.some(m => no.includes(m.id)))) wrong.push("a move they left out is in it"); if (wrong.length) return { who, ask: wrong.map(w => "Stopped: " + w) };
  const joint = [...new Set(p.days.flatMap(d => d.items.filter(m => [...flags].some(f => WATCH[f] && WATCH[f][1].split(" ").includes(m.man))).map(m => m.name)))];
  return { who, plan: p.days.map((d, i) => `Day ${i + 1}, ${d.title.toLowerCase()}: ` + d.items.map(m => `${m.name} ${m.sets}×${m.range || "10–12"}`).join(", ")), goal: c.goal, changed: said, joint, link: "https://www.kamlife.co.za/plan/new/#c=" + code.slice(1) + (flags ? "!" + flags : "") + "~" + Buffer.from(JSON.stringify(about)).toString("base64url") };
}
module.exports = { make, named, B };
if (require.main === module) { const l = JSON.parse(fs.readFileSync(process.argv[2], "utf8")); for (const r of [].concat(l).map(make)) { console.log("\n" + r.who); if (r.stop) console.log("  STOP: " + r.stop); (r.ask || []).forEach(a => console.log("  ASK: " + a)); if (r.goal) console.log("  3 months: " + r.goal); (r.plan || []).forEach(d => console.log("  " + d)); if (r.changed && r.changed.length) console.log("  Changed: " + r.changed.join("; ")); if (r.joint && r.joint.length) console.log("  Look at, works the sore joint: " + r.joint.join(", ")); if (r.link) console.log("  " + r.link); } }
