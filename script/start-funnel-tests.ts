import { createRequire } from "node:module";
/**
 * The /start page counter stores only whitelisted values. Anything else (free text, an answer,
 * a health-derived outcome, an oversized body) is dropped, so no personal data can reach the table.
 */
process.env.KAMLIFE_DB_STUB = "1";
process.env.OPENAI_API_KEY ??= "sk-stub";
const { parseFunnelEvent, spotsOpenFromEnv } = await import("../server/routes/admin-metrics");

let failed = 0;
function check(name: string, ok: boolean) { if (!ok) { failed++; console.log(`FAIL ${name}`); } else console.log(`ok   ${name}`); }

// The founder closes the intake from Railway (KAMLIFE_SPOTS=full) without a code change; only "full" closes it.
check("KAMLIFE_SPOTS=full closes the intake; unset, open or a typo keeps it open",
  spotsOpenFromEnv("full") === false && spotsOpenFromEnv(" FULL ") === false && spotsOpenFromEnv(undefined) === true && spotsOpenFromEnv("open") === true && spotsOpenFromEnv("fulll") === true);

check("the page's beacon (a JSON string) is counted",
  JSON.stringify(parseFunnelEvent('{"step":"landing","outcome":"","src":"TT"}')) === JSON.stringify({ step: "landing", outcome: "", src: "TT" }));
check("a fit outcome is counted", parseFunnelEvent({ step: "outcome", outcome: "FIT_OPEN", src: "IG" })?.outcome === "FIT_OPEN");
check("a health-derived outcome is never stored", parseFunnelEvent({ step: "outcome", outcome: "MEDICAL", src: "IG" }) === null);
check("an unknown step is dropped", parseFunnelEvent({ step: "Lerato 0821234567", outcome: "", src: "IG" }) === null);
check("an unknown source is dropped", parseFunnelEvent({ step: "landing", outcome: "", src: "someone's name" }) === null);
check("a shared-link visit (#share) is counted", parseFunnelEvent({ step: "landing", outcome: "", src: "SHARE" })?.src === "SHARE");
check("junk is dropped", parseFunnelEvent("not json") === null && parseFunnelEvent(null) === null);
check("an oversized body is dropped", parseFunnelEvent(JSON.stringify({ step: "landing", pad: "x".repeat(400) })) === null);

// The pages must not contradict each other on billing or brand line.
const { existsSync, readFileSync, readdirSync } = await import("node:fs");
const startJs = readFileSync("client/public/start/app.js", "utf8");
const payHtml = readFileSync("client/public/pay/index.html", "utf8");
// 29 Dec (founder): "their bodies are cut out". Two complete before-and-afters at the top, six more in one wall, nobody hidden behind a swipe.
check("the start page opens on two whole clients and shows six more at once below, none cut in half", (() => { const names = (a: string) => [...startJs.slice(startJs.indexOf(a), startJs.indexOf("\n", startJs.indexOf(a))).matchAll(/[[,]"(r\d\.\w+)"/g)].map(m => m[1]); const top = names("const HERO = "), more = names("const RESULTS = "); return top.length === 2 && more.length === 6 && new Set([...top, ...more]).size === 8 && [...top, ...more].every(n => existsSync("client/public/start/results/" + n)) && !/class="door"|object-fit:cover[^}]*object-position:50% 9%/.test(startJs + readFileSync("client/public/start/index.html", "utf8")); })());
check("the start page no longer says billing is on the 1st", !startJs.includes("before the 1st"));
// 27 Dec (founder): 330 of 396 visitors left before the first tap, so the first question now sits on the first screen, on real clients and not mannequins.
{
  const hero = startJs.slice(startJs.indexOf('<section class="hero v-hero"'), startJs.indexOf("</section>", startJs.indexOf('<section class="hero v-hero"')));
  check("the first screen starts with one tap, Woman or Man, under Start here; every other start button opens question 1", /<b>Start here, on WhatsApp<\/b>/.test(hero) && hero.includes("${whoBtns()}") && !hero.includes("/body/") && /for\(const id of \["begin1","begin2","begin3","begin4"\]\)\{const b=document\.getElementById\(id\);if\(b\)b\.onclick=\(\)=>visit\("who"\);\}/.test(startJs) && (startJs.match(/startBtn\("begin\d","Start here"/g) || []).length === 4);
}
check("nobody reaches WhatsApp without saying who they are (22 Nov: 16 of 140 test paths arrived without name or place)", startJs.includes('link.addEventListener("click",e=>{if(!youReady()){e.preventDefault();return;}') && startJs.includes("youHtml(a)+"));
check("the payment link shares and loads from kamlife.co.za only, so it never looks like a scam (27 Dec)", !payHtml.includes("railway.app") && payHtml.includes('property="og:url" content="https://www.kamlife.co.za/pay"') && !payHtml.includes("fonts.googleapis"));
check("the pay page says what happens after paying, and that another bank can take a day or two", ["What happens next", "I send you your programme.", "You send me your first meal.", "a working day or two"].every(x => payHtml.includes(x)));
// 28 Dec (founder): he asked a client for proof of payment and she sent back his own page saying "No need to send proof".
check("the pay page asks for proof of payment, right after the bank details, and never says it isn't needed", (() => {
  const js = readFileSync("client/public/pay/app.js", "utf8"), msg = js.match(/PROOF_MESSAGE = "([^"]+)"/)?.[1] ?? "";
  const href = payHtml.match(/id="proofLink"[^>]*href="([^"]+)"/)?.[1] ?? "";
  return !/no need to send proof|optional\. i see it/i.test(payHtml) && />Send proof of payment</.test(payHtml.replace("<small>", "<")) && /proof of payment/.test(msg)
    && new URL(href.replace(/&amp;/g, "&")).searchParams.get("text") === msg && payHtml.indexOf('id="proofLink"') > payHtml.indexOf('id="bankDetails"') && payHtml.indexOf('id="proofLink"') < payHtml.indexOf("What happens next");
})());
check("the pay page carries the same brand line as the start page", payHtml.includes("Real people. Real life. Real progress.") && !payHtml.includes("Accountability"));

// kamlife.co.za opens on the /start page, not the Coach K app.
const { isKamlifeDomain } = await import("../server/static");
check("www.kamlife.co.za and kamlife.co.za go to /start", isKamlifeDomain("www.kamlife.co.za") && isKamlifeDomain("KamLife.co.za:443"));
check("the Railway address keeps its own root", !isKamlifeDomain("kamlife-coach-production.up.railway.app") && !isKamlifeDomain(undefined));
{
  // The root serves the page itself (no redirect), so the address and share links stay kamlife.co.za.
  const { kamlifeDomainRoot } = await import("../server/static");
  const req: any = { method: "GET", path: "/", url: "/", headers: { host: "www.kamlife.co.za" } };
  let redirected = false, nexted = false;
  kamlifeDomainRoot(req, { redirect: () => { redirected = true; } } as any, () => { nexted = true; });
  const startHtml = readFileSync("client/public/start/index.html", "utf8");
  check("kamlife.co.za/ serves the start page with no redirect", !redirected && nexted && req.url === "/start/index.html");
  check("share previews and canonical point at kamlife.co.za", startHtml.includes('rel="canonical" href="https://www.kamlife.co.za/"') && !startHtml.includes("up.railway.app") && /src="\/start\/app\.js(\?v=\d+)?"/.test(startHtml));
}

{
  // Instagram encodes the bio link's # as %23; that path must land on the start page with its tag.
  const { kamlifeDomainRoot } = await import("../server/static");
  let to = "";
  kamlifeDomainRoot({ method: "GET", path: "/start/%23ig", url: "/start/%23ig", headers: { host: "www.kamlife.co.za" } } as any, { redirect: (_c: number, u: string) => { to = u; } } as any, () => {});
  check("the start page and the client link show the KamLife logo as their icon", ["start","plan"].every((d) => readFileSync(`client/public/${d}/index.html`, "utf8").includes('<link rel="icon" type="image/png" href="/favicon.png">')));
  {
    // 18 Dec (founder): the first screen carried a huge "R250" and "6am" that read as prices and opening times,
    // and the rebuild had cut the client reviews to two. All six show; the hero says who's coached, not the price.
    const hero = startJs.slice(startJs.indexOf('<section class="hero v-hero"'), startJs.indexOf("</section>", startJs.indexOf('<section class="hero v-hero"')));
    check("the first screen says who coaches, where, and that it is for people who train, shows no price or hours, and the page shows all six client reviews", hero.includes("I coach you personally on WhatsApp") && hero.includes("already train") && !hero.includes("6am") && !hero.includes("R${PRICE}") && startJs.includes("+testimonialsHtml(CLIENT_QUOTES)") && (startJs.match(/consent:true/g) || []).length >= 6 && startJs.includes("Meet your coach.") && startJs.includes("Lose it."));
  }
  {
    // 27 Dec: two links open the new page (workout, body, food, year, ask). Everyone else stays on theirs, and every picture it asks for must exist.
    const L = "client/public/plan/link/", sent = (hash: string, search = "") => { let to = ""; const w: any = { addEventListener() {} }; new Function("window", "location", readFileSync("client/public/plan/go.js", "utf8"))(w, { hash, search, replace: (u: string) => { to = u; } }); return to; };
    const js = readFileSync(L + "link.js", "utf8"), foods = [...js.matchAll(/\/plan\/link\/food\/([a-z0-9_]+)\.webp/g)].map((x) => x[1]);
    check("only the two links asked for open the joined page, with their code kept, and its pictures are there", sent("#k-3o9q18s9") === "/plan/link/#k-3o9q18s9" && sent("#k-ougqjmwh") === "/plan/link/#k-ougqjmwh" && sent("#k-3twc91j9") === "" && sent("") === "" && sent("#k-3o9q18s9", "?old") === ""
      && ["m_00", "f_00", "km_00", "kf_00", "s_m0", "s_f8", "x_m0", "x_f5"].every((f) => existsSync(L + "body/" + f + ".webp")) && foods.every((f) => existsSync(L + "food/" + f + ".webp")) && !/Preview|In this preview/.test(js));
  }
  {
    // 28 Dec: the food builder. Whatever a client ticks, her week holds only foods she eats and is not allergic to, and every picture is there.
    const P = "client/public/plan/plate/", stub: any = new Proxy(function () {}, { get: (_t, k) => (k === Symbol.toPrimitive ? () => "" : k === "matches" ? true : stub), set: () => true, apply: () => stub, construct: () => stub }), w: any = { scrollTo() {} };
    new Function("window", "document", "matchMedia", "localStorage", "setTimeout", "location", "setInterval", "clearInterval", readFileSync(P + "plate.js", "utf8"))(w, stub, () => ({ matches: true }), { getItem: () => null, setItem() {} }, () => 0, { hash: "" }, () => 0, () => 0);
    const K = w.KLPLATE, eat = Object.keys(K.F).filter((k) => !["livers", "pilchards"].includes(k)), me = { goal: "both", sex: "f", age: 33, cm: 164, kg: 88, move: "mix", gym: 3, when: "late", al: ["egg", "milk"], health: [], other: "", ta: [], times: 0, cook: "batch", money: 1, people: 1, shop: "Spar", eat };
    // 28 Dec: a client on under R1 500 a month was given about R1 200 of food for one week. The week must follow her money.
    const poor = { ...me, al: [], ta: ["KFC"], times: 3, eat: Object.keys(K.F) }; K.set({ ...poor, money: 0 }); const lean = K.build({ ...poor, money: 0 }); K.set({ ...poor, money: 4 }); const rich = K.build({ ...poor, money: 4 });
    check("the food builder keeps the week near the client's food money", lean.cost <= (1500 / 4.33) * 1.2 && lean.cost < rich.cost * 0.6);
    check("every food says which one to buy, and the list covers cooking oil (28 Dec: a client had to ask which yoghurt and which oil)", Object.keys(K.F).every((k) => (K.TIP[k] || "").length > 8) && readFileSync(P + "plate.js", "utf8").includes('["oil", "Cooking oil"'));
    check("nobody's week gets more than one takeaway, however many they buy now", [lean, rich].every((p: any) => p.days.flatMap((d: any) => Object.values(d)).filter((m: any) => m && m.ta).length === 1));
    const used = K.build(me).days.flatMap((d: any) => Object.values(d).flatMap((m: any) => (m && m.o ? Object.keys(m.o) : [])));
    check("the food builder only plates foods the client ticked and is not allergic to, and every food has its picture", used.length > 50 && used.every((k: string) => eat.includes(k) && !K.F[k].al.includes("egg") && !K.F[k].al.includes("milk")) && Object.values(K.F).every((f: any) => existsSync(P + "f/" + f.pic + ".webp")));
  }
  {
    // 29 Dec: one 3D trainer for every move. Each move it lists has its start, finish and small picture, woman and man.
    const T = "client/public/plan/t/", list = JSON.parse(/const GYM = (\[.*?\]);/s.exec(readFileSync(T + "t.js", "utf8"))![1]);
    check("a phone without 3D gets the short picture, so the lesson is not under the buttons", /"two1"/.test(readFileSync("client/public/plan/t/t.js", "utf8")) && /\.vid\.two1\{/.test(readFileSync("client/public/plan/t/t.css", "utf8")));
    const tj0 = readFileSync("client/public/plan/t/t.js", "utf8"); check("a client moved from 4 days to 3 still opens: old day numbers never point past the plan", /const title = i => plan\.days\[i % plan\.days\.length\]/.test(tj0)); check("every day is open to tap, and the next one they haven't done this week is recommended (founder, 31 Dec)", /if \(!wk\.has\(\(S\.last \+ j\) % N\)\) return/.test(tj0) && /pickDay\(i\)/.test(tj0) && !/disabled/.test(tj0.slice(tj0.indexOf("function path(over)"), tj0.indexOf("function quiet()"))) && /Send Kam my day/.test(tj0));
    check("someone who trains at home opens their link on a home, not a gym", /n = "home"/.test(readFileSync("client/public/plan/t/t.js", "utf8")) && existsSync("client/public/plan/plate/s/home.webp"));
    check("every training move has its start and finish picture, woman and man", list.length >= 66 && ["f", "m"].every((x) => list.every((n: string) => ["_a.webp", "_b.webp", "_s.webp"].every((e) => existsSync(T + x + "/" + n + e) || existsSync(T + "h/" + x + "/" + n + e)))));
  }
  {
    // 28 Dec: Kam's report. A day nobody reported is "not reported", never a missed day, and the advice never holds a food the client is allergic to.
    const w: any = { KLHOST: 1, scrollTo() {} }, st: any = new Proxy(function () {}, { get: (_t, k) => (k === Symbol.toPrimitive ? () => "" : k === "matches" ? true : st), set: () => true, apply: () => st }), run = (f: string) => new Function("window", "document", "matchMedia", "localStorage", "setTimeout", "location", "setInterval", "clearInterval", readFileSync("client/public/plan/" + f, "utf8"))(w, st, () => ({ matches: true }), { getItem: () => null, setItem() {} }, () => 0, { hash: "" }, () => 0, () => 0);
    run("plate/plate.js"); run("t/day.js"); const Y = w.KLDAY, base = { v: 1, n: "", g: "both", x: "f", w: 6, d: "2026-12-22", tg: 8000, N: 4, f: "ggg-ggg", t: "0000000", tk: 0, q: "", s: 9000, sp: 0, sn: 5, l: 7, m: "-------", k: [], ta: 0, sw: 0, sl: { breakfast: [4, 0, 0] }, h: "", u: [], e: "know", al: ["egg", "milk"], gw: "" };
    Y.kit({}); const quiet = Y.think({ ...base }), slot = Y.think({ ...base, t: "1010101", tk: 1 }), say = Y.text(base, quiet);
    check("Kam's report says training is not reported instead of missed, and never suggests an allergen", say.includes("*Training:* not reported") && !/of 4/.test(quiet.go) && /breakfast/i.test(slot.nx) && !/egg|amasi|yoghurt/i.test(slot.nx + slot.you + slot.msg));
    // 28 Dec: what she kept comes back on a new phone, and the public link code alone never opens it.
    const wk: any = {}; new Function("window", "localStorage", readFileSync("client/public/plan/t/keep.js", "utf8"))(wk, { getItem: () => null });
    const back = wk.KLKEEP.merge({ d: { name: "", kg: [{ d: "2026-12-28", k: 82 }], days: { "2026-12-28": { m: { supper: { f: ["rice"] } } } } }, x: { kg: {}, log: [] } }, { d: { name: "A", kg: [{ d: "2026-12-20", k: 84 }], days: { "2026-12-28": { steps: 8000, m: { lunch: { f: ["eggs"] } } } } }, x: { kg: { hack: { k: 60 } }, log: [{ d: "2026-12-21", n: 0 }] } });
    const was = process.env.COACH_DASHBOARD_KEY; process.env.COACH_DASHBOARD_KEY = "test"; const keep = await import("../server/workout-viewer"), k1 = keep.linkKey("3o9q18s9")!, tok = keep.coachToken()!;
    check("a kept link comes back whole on a new phone, and only her own key or the coach's opens it", back.d.name === "A" && back.d.kg.length === 2 && back.d.days["2026-12-28"].steps === 8000 && !!back.d.days["2026-12-28"].m.lunch && !!back.d.days["2026-12-28"].m.supper && back.x.kg.hack.k === 60 && back.x.log.length === 1
      && keep.okLinkKey("3o9q18s9", k1) && !keep.okLinkKey("ougqjmwh", k1) && !keep.okLinkKey("3o9q18s9", "") && keep.okCoachToken(tok) && !keep.okCoachToken(tok, Date.now() + 61 * 864e5) && !keep.okCoachToken(k1) && keep.cleanKeep({ d: {}, x: {} }) === null);
    const made = keep.newLinkCode(), cc = keep.cleanCfg("p-f3okgiynav-Lerato");
    // 29 Dec: a client's chat becomes her setup. An answer the chat doesn't say is never filled in.
    const cr = await import("../server/workout-viewer"), got = cr.cleanRead({ name: { v: "Naledi", line: 1 }, days: { v: 5, line: 2 }, at: { v: "home", line: 99 }, kit: { v: ["db", "rocket"], line: 2 }, care: { v: "knee", line: 1 }, agreed: [{ text: "Starts Monday", line: 0 }] }, 3, []);
    check("the chat reader keeps only answers it can point to in the chat", got.found.name.v === "Naledi" && got.found.days.v === 4 && !got.found.at && got.found.kit.v.join() === "db" && !got.found.care && got.agreed.length === 0
      && cr.chatText(Array.from({ length: 5000 }, (_, i) => ({ n: i + 1, who: "A", at: "1/1", text: "x".repeat(60) }))).length < 86_000);
    check("a link Kam makes has its own code and key, and only a real programme fits in it", keep.isMadeLink(made) && !keep.isMadeLink("3o9q18s9") && keep.okLinkKey(made, keep.linkKey(made)!) && cc?.name === "Lerato" && !keep.cleanCfg("p-f3okgiynav-<b>x</b> y") && !keep.cleanCfg("javascript:1"));
    // 1 Jan: a forwarded link opened for anyone, and a copied address could not be switched off.
    const host = (search: string, hash: string, box: Record<string, string>) => { const w: any = {}, loc: any = { search, hash, pathname: "/plan/t/" }; new Function("window", "location", "history", "localStorage", "navigator", readFileSync("client/public/plan/t/host.js", "utf8"))(Object.assign(w, { addEventListener() {} }), loc, { state: null, replaceState: (_s: any, _t: string, u: string) => { loc.hash = (/#.*/.exec(u) || [""])[0]; } }, { getItem: (k: string) => box[k] ?? null, setItem: (k: string, v: string) => { box[k] = v; }, removeItem: (k: string) => { delete box[k]; } }, {}); return { k: w.KLWHO, loc }; };
    const box: Record<string, string> = {}, shut = host("?m=" + made, "", box), lockedAt = shut.k.lock(); shut.k.open({ key: "k".repeat(32), cfg: "p-f3okgiynav-Lerato", about: {} }); const mineNow = host("?m=" + made, "", box), copied = host("", "#p-f3okgiynav", {});
    check("a link opens only with the last 4 digits, holds no name, and a copied address opens nothing", lockedAt === made && mineNow.k.lock() === "" && mineNow.k.id() === made && mineNow.k.name() === "Lerato" && mineNow.loc.hash === "#p-f3okgiynav" && copied.k.id() === "" && /!KLWHO\.id\(\) && !seen\(\)/.test(readFileSync("client/public/plan/t/t.js", "utf8"))
      && keep.okPin(made, "4567", keep.pinSign(made, "4567")) && !keep.okPin(made, "4568", keep.pinSign(made, "4567")) && !keep.okPin(made, "4567", "") && !keep.isPin("45a7") && !keep.isPin(4567));
    if (was === undefined) delete process.env.COACH_DASHBOARD_KEY; else process.env.COACH_DASHBOARD_KEY = was;
    // 28 Dec: he typed foods the link didn't have, and "eating out" had no way to say what you're having.
    const w2: any = { KLHOST: 1, scrollTo() {} }; new Function("window", readFileSync("client/public/plan/t/more.js", "utf8"))(w2); w.KLMORE = w2.KLMORE; run("plate/plate.js"); run("t/day.js"); const D2 = w.KLDAY, F2 = w.KLPLATE.F;
    check("the link finds the foods and takeaways people really type", ["polony", "magwinya", "inkukhu", "tin fish", "kfc", "gatsby", "coke", "noodles", "rusks", "spatlo", "chiken"].every((q) => D2.find(q, 3).length > 0) && D2.read("2 eggs, toast and avo").f.length === 3 && D2.read("kfc").ta === "KFC" && Object.keys(F2).length > 600 && Object.values(F2).every((f: any) => !f.pic || existsSync("client/public/plan/plate/f/" + f.pic + ".webp")));
    // 28 Dec: a client sends her whole week in one go, and the camera counts her reps.
    run("t/say.js"); run("t/form.js"); const wk2 = w.KLSAY.parse("Tuesday oats with banana, lunch was KFC, 8 500 steps, trained. Wednesday eggs and toast for breakfast, slept 6 hours", new Date(2026, 11, 28, 18)), pasted = w.KLSAY.parse("[2026/12/26, 07:33:12] X: oats\n[2026/12/26, 19:45:00] X: steak and salad", new Date(2026, 11, 28, 18)).days["2026-12-26"], tu = wk2.days["2026-12-22"], we = wk2.days["2026-12-23"];
    check("a whole week in one message, or a pasted chat, lands on the right days and meals", tu.m.lunch.ta === "KFC" && tu.steps === 8500 && tu.tr === 1 && we.sleep === 6 && we.m.breakfast.f.length > 0 && !!pasted.m.breakfast && !!pasted.m.supper);
    const reps = (sec: number) => { const e = w.KLFORM.engine("curl", 1); let t = 0; const put = (a: number) => { const l: any[] = Array.from({ length: 33 }, () => ({ x: 0.5, y: 0.5, visibility: 0.9 })); l[11] = l[12] = { x: 0.5, y: 0.2, visibility: 0.9 }; l[13] = l[14] = { x: 0.7, y: 0.2, visibility: 0.9 }; const g = Math.PI - a / 57.2958; l[15] = l[16] = { x: 0.7 + 0.2 * Math.cos(g), y: 0.2 + 0.2 * Math.sin(g), visibility: 0.9 }; e.feed(t, l); t += 66; }; for (let q = 0; q < 10; q++) put(168); for (let n = 0; n < 8; n++) { for (let k = 0; k < 15; k++) put(168 - 100 * (0.5 - 0.5 * Math.cos(Math.PI * k / 15))); for (let k = 0; k < sec * 15; k++) put(68 + 100 * (0.5 - 0.5 * Math.cos(Math.PI * k / (sec * 15)))); } return e.sum(); };
    const slow = reps(2.4), fast = reps(0.5);
    check("the camera counts the reps and says when they come back too fast", slow.n === 8 && slow.clean === 8 && fast.n === 8 && fast.w === "back");
  }
  {
    // 29 Dec (founder): every client gets a training link without him typing. Every gym programme must open and show its own picture for every move, and only training is open on it.
    const w: any = {}; new Function("window", "globalThis", readFileSync("client/public/plan/build.js", "utf8"))(w, w); const B = w.KAMLIFE_BUILD, tj = readFileSync("client/public/plan/t/t.js", "utf8"), nj = readFileSync("client/public/plan/new/new.js", "utf8"), have: string[] = JSON.parse((/const GYM = (\[.*?\]);/s.exec(tj) || [])[1]);
    // "No gym today" gives the same day at home, so the home plan of every link must be drawn too.
    const missing = ["g", "n", "d", "b", "m", "db", "mdb"].flatMap(eq => ["f", "m"].flatMap(sx => [2, 3, 4].flatMap(d => ["", "g", "b", "a"].flatMap(fo => { const c = B.decode(B.encode({ sex: sx, days: d, eq, focus: fo, keep: true, name: "Lerato" })); return c && c.name === "Lerato" && c.days === d ? B.build(c, new Date(2027, 0, 4)).days.flatMap((x: any) => x.items.flatMap((i: any) => [i.man].concat(i.alts.map((a: any) => a.man)))).filter((m: string) => !have.includes(m)) : ["broken " + eq + sx + d + fo]; }))));
    if (missing.length) console.log("not drawn yet:", [...new Set(missing)].join(", "));
    check("every training link, whatever the client has at home, has the 3D trainer for every move and swap", missing.length === 0);
    {
    // 29 Dec: a client with a bad knee had lunges swapped out, and "No gym today" still gave her lunges.
    const w: any = {}; new Function("window", "globalThis", readFileSync("client/public/plan/build.js", "utf8"))(w, w); const B = w.KAMLIFE_BUILD, no = ["Reverse lunge", "Chair split squat"].map(n => B.library.findIndex((v: any) => v.n === n)), c = B.decode(B.encode({ sex: "f", days: 3, eq: "g", keep: true, no }));
    check("a move Kam takes out stays out of the home day too", !B.build({ sex: "f", days: 3, eq: "n", keep: true, no: c.no }, new Date(2027, 0, 4)).days.some((d: any) => d.items.some((i: any) => /Reverse lunge|Chair split/.test(i.name))) && readFileSync("client/public/plan/t/t.js", "utf8").includes("no: c.no || []"));
    // 30 Dec (founder): a link only held days, focus and injuries, so "abs" and a fifth day he asked for were lost. A programme written move by move must come out exactly as written.
    const at = (k: string) => B.library.findIndex((v: any) => v.v === k), l = [["Upper body", "chestpress rowwide"], ["Lower body", "legcurl kickback"], ["Upper body", "pulldown lateralcable"], ["Lower body", "hipthrust legpress"]].map(([t, x]) => ({ t, x: x.split(" ").map((k, i) => (i ? [at(k), 4] : [at(k), 3, "6–10"])) })), c4 = { sex: "f", days: 4, gym: true, kit: B.GYM, no: [] };
    const q = B.exact(c4, l), h = { days: B.home({}, q.days) }, named = B.exact(c4, l.map(d => ({ ...d, t: "Glutes and hamstrings" })));
    check("a client's own changes keep every day, move, set and rep she was given", JSON.stringify(B.written(q)) === JSON.stringify(l) && h.days.length === 4 && h.days.every((d: any) => d.items.length));
    // 30 Dec (founder): "everything is based on upper, lower and full body". A focus is something we say, it never becomes its own day.
    check("every day of every programme is upper, lower or full body, whatever anybody calls it", JSON.stringify(named.days.map((d: any) => d.title)) === JSON.stringify(["Upper body", "Lower body", "Upper body", "Lower body"]));
    const w2: any = {}; new Function("window", readFileSync("client/public/plan/programmes.js", "utf8"))(w2); const dumb = (k: string) => w2.KAMLIFE_PROGRAMMES[k].split(/✅ DAY \d – /).slice(1).map((d: string) => d.split("\n").filter(x => /^\d️⃣/u.test(x)).length);
    check("dumbbell clients get the approved KamLife dumbbell programmes", [["db-3-f", "f", 3], ["db-3", "m", 3], ["db-4", "m", 4]].every(([k, sex, days]: any) => { const p = B.build({ sex, days, focus: "", gym: false, kit: ["db", "bn", "st"], no: [], keep: true }, new Date(2027, 0, 4)); return JSON.stringify(p.days.map((d: any) => d.items.length)) === JSON.stringify(dumb(k)) && p.days.every((d: any) => d.items.every((i: any) => !/towel|push-up|bridge/i.test(i.name))); }));
    // 30 Dec: a bad knee was swapped onto a barbell squat, because the list of moves that work a joint did not know the newer moves.
    const nj = readFileSync("client/public/plan/new/new.js", "utf8"), works = (k: string) => new RegExp(k + ': \\["[^"]+", "([^"]+)"').exec(nj)![1].split(" ");
    const joint: any = { k: /squat|lunge|step-up|^leg press|leg extension/i, b: /romanian|bent-over|barbell row|hip thrust|barbell squat/i, s: /shoulder press|overhead|upright|push-up|bench press|chest press|floor press|lateral raise|front raise|pullover|\bfly\b(?<!rear delt fly)|butterfly|pec deck/i }, unknown = Object.keys(joint).flatMap(k => B.library.filter((v: any) => joint[k].test(v.n) && !/rear delt/i.test(v.n) && !works(k).includes(v.v)).map((v: any) => k + ": " + v.n));
    if (unknown.length) console.log("not marked:", unknown.join(", "));
    check("every move that works a bad knee, back or shoulder is marked for Kam, and never offered as the swap", unknown.length === 0);
    // 30 Dec (founder): a client at a gym was offered backpacks and towels. His own rules, held against every gym, missing machine and home kit.
    const home = /backpack|towel|bottle|chair|table|push-up|pike|bridge|band /i, need: any = { hipthrust: "bb", legpress: "lp", calfpress: "lp", hack: "hs", legcurl: "lc", lyingcurl: "lc", legext: "le", chestpress: "cp", benchpress: "cp", pecdeck: "pd", rearfly: "pd", shoulderpress: "sp", kickback: "cb", cablefly: "cb", rowfloor: "cb", lateralcable: "cb", curlcable: "cb", pushdown: "cb", pullthrough: "cb", rdlcable: "cb", cablesquat: "cb", upright: "cb", facepull: "cb" }, leg = ["hip", "split", "press", "rdl", "curl", "ext", "calf", "kick"], wrong = new Set<string>();
    const gone = ["hs", "lc", "le", "cb", "pd", "sp", "lp"], jan = new Date(2027, 0, 4);
    for (const sex of ["f", "m"]) for (const days of [2, 3, 4]) for (const focus of ["", "g", "b", "a"]) for (let m = 0; m < 128; m++) {
      const kit = B.GYM.filter((k: string) => !gone.some((x, i) => x === k && (m >> i) & 1)), p = B.build({ sex, days, focus, gym: true, kit, no: [], keep: true }, jan), hits: any = {}; let squats = 0;
      p.days.forEach((d: any, di: number) => {
        const L = d.items.filter((i: any) => leg.includes(i.slot)).length, U = d.items.length - L, men = d.items.map((i: any) => i.man), sl = d.items.map((i: any) => i.slot), any = (...x: string[]) => x.some(q => sl.includes(q));
        if (/Lower/.test(d.title) && (U || L !== 5)) wrong.add("a lower day is 5 leg moves"); if (/Upper/.test(d.title) && L) wrong.add("no legs on an upper day"); if (/Full/.test(d.title) && (d.items.length !== 7 || L < 3 || U < 3)) wrong.add("a full-body day is 7 moves, 3 up and 3 down");
        if (sex === "f" && /Full/.test(d.title) && !(any("row", "pull", "lat") && any("side", "ohp", "rear") && any("bi", "tri"))) wrong.add("women train back, shoulders and arms every full-body day"); if (new Set(men).size !== men.length) wrong.add("the same move twice");
        d.items.forEach((i: any) => { if (/squat|^leg press/i.test(i.name)) squats++; B.slots[i.slot].hits.forEach((h: string) => (hits[h] = hits[h] || new Set()).add(di)); if (i.alts.length < (i.slot === "calf" ? 1 : 2)) wrong.add("only " + i.alts.length + " other options for " + i.name); [i, ...i.alts].forEach((x: any) => { if (home.test(x.name)) wrong.add("home move at the gym: " + x.name); if (need[x.man] && !kit.includes(need[x.man])) wrong.add("a machine they don't have: " + x.name); }); i.alts.forEach((x: any) => { if (men.includes(x.man)) wrong.add("the alternative is already in the day"); }); });
      });
      if (squats > 2) wrong.add("more than two squat moves a week"); ["Glutes", "Quads", "Hamstrings", "Calves", "Back", "Chest", "Shoulders", "Biceps", "Triceps"].forEach(h => { if (!hits[h] || hits[h].size < 2) wrong.add(h + " not twice a week"); });
      if (!m) B.home({}, p.days).forEach((d: any) => { if (d.items.length < 5 || d.items.some((i: any) => [i, ...i.alts].some((x: any) => /backpack|bottle/i.test(x.name)))) wrong.add("a gym client's day at home is only their body"); });
    }
    for (const kit of [["db"], ["db", "bn", "st"], ["bd"], ["db", "bd"], ["lc", "le", "cp", "pd", "pl", "sr", "cb"]]) for (const sex of ["f", "m"]) for (const days of [2, 3, 4]) B.build({ sex, days, focus: "", gym: false, kit, no: [], keep: true }, jan).days.forEach((d: any) => d.items.forEach((i: any) => [i, ...i.alts].forEach((x: any) => { if (/backpack|bottle/i.test(x.name)) wrong.add("a backpack for someone who owns weights"); })));
    if (wrong.size) console.log([...wrong].join("\n"));
    check("3,072 gym programmes follow how Kam coaches, and a gym client is never given a home move", wrong.size === 0);
    // 30 Dec: his own link opened "At home, no equipment", because an old tap was still saved on his phone. Home exists only when Kam switches it on for that client.
    check("a gym client's link can't open at home, whatever is saved on the phone", tj.includes("canHome = () => about().home === true &&") && tj.includes("athome = canHome() && ("));
    const pics = (JSON.parse((/const GYM = (\[.*?\]);/s.exec(tj) || [])[1]) as string[]).filter(m => { const g = new Function("return " + /const GEAR = (\{.*?\})/s.exec(tj)![1])(), mach = JSON.parse(/MACH = (\[.*?\])/s.exec(tj)![1]); const has = (f: string) => existsSync("client/public/plan/t/" + f + ".webp"); return g[m] || mach.includes(m) ? !has("g/" + (g[m] || m)) : ["f", "m"].some(s => !has(s + "/" + m + "_s") && !has("h/" + s + "/" + m + "_s")); }); check("every move has its own picture in the row they tap when a machine is taken", pics.length === 0, pics.join(", "));
    const { execFileSync } = await import("node:child_process"); let stamped = true; try { execFileSync("node", ["client/plan3d/stamp.cjs", "--check"]); } catch { stamped = false; }
    check("every file of the link carries its own version, so nobody trains on an old one (run node client/plan3d/stamp.cjs)", stamped);
  }
  check("a set-up training link opens training only, and pregnancy, heart trouble or under 18 goes to Kam first", tj.includes("if (only()) i = 1;") && nj.includes('A.care.includes("stop") || A.care.includes("minor")') && /pregnant.*heart condition.*recent surgery/.test(nj) && /under 18/.test(nj));
  }
  check("a client's programme link shows no shop specials (18 Dec: generic deals don't fit every client's food)", !readFileSync("client/public/plan/today.js", "utf8").includes("best buys") && !readFileSync("client/public/plan/index.html", "utf8").includes("specials.js"));
  check("the Instagram bio link www.kamlife.co.za/start/%23ig opens the start page tagged ig", to === "/start/#ig");
}

check("no page says 'first 100 clients' or 'founding rate'", !/first 100 clients|founding rate/i.test(startJs + payHtml));
// The page watch summary is counts only and finds where people drop off.
const { summarizeFunnel } = await import("../server/routes/admin-metrics");
const sum = summarizeFunnel([
  { day: "2026-11-12", step: "landing", outcome: "", src: "IG", n: 100 },
  { day: "2026-11-12", step: "q1", outcome: "", src: "IG", n: 60 },
  { day: "2026-11-12", step: "q2", outcome: "", src: "IG", n: 20 },
  { day: "2026-11-12", step: "q3", outcome: "", src: "IG", n: 18 },
  { day: "2026-11-12", step: "q4", outcome: "", src: "IG", n: 17 },
  { day: "2026-11-12", step: "q5", outcome: "", src: "IG", n: 16 },
  { day: "2026-11-12", step: "q6", outcome: "", src: "IG", n: 15 },
  { day: "2026-11-12", step: "q7", outcome: "", src: "IG", n: 14 },
  { day: "2026-11-12", step: "name", outcome: "", src: "IG", n: 12 },
  { day: "2026-11-12", step: "outcome", outcome: "FIT_OPEN", src: "IG", n: 10 },
  { day: "2026-11-12", step: "contact", outcome: "FIT_OPEN", src: "IG", n: 8 },
  { day: "2026-11-11", step: "landing", outcome: "", src: "TT", n: 40 },
], "2026-11-12");
check("page watch counts today's visits and WhatsApp clicks", sum.todaySoFar.visits === 100 && sum.todaySoFar.whatsappClicks === 8 && sum.yesterday.visits === 40);
check("page watch names the biggest drop-off", sum.todaySoFar.biggestDrop?.from === "q1" && sum.todaySoFar.biggestDrop?.to === "q2");


// Every answer that decides the result, in every combination: a result, never a dead end, and the health stops always hold.
{
  const cut = startJs.indexOf("const COUNTED_OUTCOMES=");
  (globalThis as any).window ??= globalThis;
  new Function(readFileSync("client/public/plan/build.js", "utf8"))();
  const page = new Function("location", startJs.slice(0, cut).replace('"use strict";', "") + ";return {Q,STEPS,routeAnswers,renderOutcome,messageFor};")({ hash: "", origin: "https://www.kamlife.co.za" });
  const Q = page.Q; let n = 0; const bad = new Set<string>();
  for (const sex of ["f", "m"]) for (const [now] of Q.now) for (const [can] of Q.can) for (const [kit] of Q.kit) for (const [med] of Q.med) for (const [commit] of Q.commit) for (const [start] of Q.start) for (const open of [true, false]) {
    n++;
    const a = { sex, goal: "shape", focus: ["stomach", "glutes"], now, can, kit, need: ["food", "time"], eat: "cook", move: "sit", med, commit, start, name: "Lerato", age: "25-34", place: "Soweto" };
    const r = page.routeAnswers(a, open), html = page.renderOutcome(r, a), msg = page.messageFor(a, r);
    if (!html || /undefined|NaN/.test(html + msg)) bad.add("broken text");
    if (["refer", "unsure"].includes(med) !== (r.outcome === "MEDICAL") || (med === "minor") !== (r.outcome === "GUARDIAN")) bad.add(`health stop: ${med}`);
    if (["refer", "unsure", "minor"].includes(med)) { if (html.includes("wa.me") || html.includes('id="whatsappLink"')) bad.add(`${med} reaches the coach`); }
    else if (!html.includes('id="whatsappLink"') && !html.includes('id="followChannel"')) bad.add("dead end");
    if (med !== "none" && html.includes('class="sess"')) bad.add("a session shown to someone with a health answer");
    if (r.outcome === "FIT_FULL" && !msg.includes("PRIORITY LIST")) bad.add("full intake lost");
    for (const f of html.matchAll(/src="(\/plan\/gym\/[^"]+\.webp)"/g)) if (!existsSync("client/public" + f[1])) bad.add(`missing ${f[1]}`);
  }
  check(`every answer combination gets the right result, picture and message (${n})${bad.size ? `: ${[...bad].join(", ")}` : ""}`, n === 20160 && !bad.size);
  for (const med of ["refer", "unsure", "minor"]) check(`"${med}" stops straight after the health question, before coaching or price`, ["MEDICAL", "GUARDIAN"].includes(page.routeAnswers({ med }, true).outcome));
  check("the health question still names pregnancy, heart, surgery, eating disorders and under 18", /pregnant.*heart condition.*recent surgery.*eating disorder/.test(Q.med.find((o: any) => o[0] === "refer")[1]) && /under 18/.test(Q.med.find((o: any) => o[0] === "minor")[1]));
  check("the page speaks to South Africans about the food they eat (27 Dec, founder)", ["the South African food you already eat.", "Keep your pap.", "Work lunchbox", "Pap and beans", "A kota"].every(x => startJs.includes(x)) && Q.eat[0][1].startsWith("Pap"));
  check("picking Woman after Man drops the chest answer, from the first screen too (PR 852 review)", (startJs.match(/setSex\(b\.dataset\.sex\)/g) || []).length === 2 && !/answers\.sex=b\.dataset/.test(startJs));
  const plates = [...startJs.slice(startJs.indexOf("const plates="), startJs.indexOf("const talk=")).matchAll(/\["([a-z]+)",/g)].map(x => x[1]);
  check("the website shows only real people and real plates: no made-up gym, model or 3D figure (29 Dec, founder)", !/start\/body|plan\/gym|plan\/t\/|plan\/plate\/s|start\/room/.test(startJs + readFileSync("client/public/start/index.html", "utf8")) && plates.length === 8 && plates.every(x => existsSync(`client/public/start/plates/${x}.webp`)));
  const who = { sex: "f", goal: "shape", focus: ["glutes"], now: "3-4", can: "4", kit: "gym", need: ["weekends"], eat: "cook", move: "sit", med: "glp", commit: "ready", start: "looking", name: "Lerato M", age: "25-34", place: "Accra" };
  const r = page.routeAnswers(who, true), m = page.messageFor(who, r);
  check("the WhatsApp message opens with who she is, says what she wants, how she trains and eats, and carries her programme code",
    m.startsWith("Hi Coach 👋🏾 I'm Lerato (woman, 25-34), based in Accra. I did the KamLife check.") && ["Focus: Glutes", "At a gym, 3–4 days now", "Weekends, braais and eating out", "Home-cooked, meat and veg", "just looking", "Price: seen it"].every(x => m.includes(x)) && /p-f4g/.test(m));
  check("someone who hasn't trained in a while is told we start light, next to her first session", page.renderOutcome({ outcome: "FIT_OPEN", grade: "C" }, { ...who, med: "none", now: "0" }).includes("We start LIGHT") && !page.renderOutcome({ outcome: "FIT_OPEN", grade: "A" }, { ...who, med: "none" }).includes("We start LIGHT"));
  check("someone on weight-loss medicine from her doctor reaches the coach with her doctor kept in charge", r.outcome === "FIT_OPEN" && page.renderOutcome(r, who).includes("Keep your doctor in the loop") && /MED/.test(m));
  check("someone not training yet, and someone who only wants a programme, both reach the coach", page.routeAnswers({ ...who, med: "none", now: "0" }, true).outcome === "FIT_OPEN" && page.routeAnswers({ ...who, med: "none", commit: "trainonly" }, true).outcome === "FIT_OPEN" && page.routeAnswers({ ...who, med: "none", commit: "no" }, true).outcome === "NOT_READY");
}
check("a non-fit reason (budget) is counted", parseFunnelEvent({ step: "outcome", outcome: "BUDGET", src: "TT" })?.outcome === "BUDGET");
check("a Channel tap is counted", parseFunnelEvent({ step: "channel", outcome: "BUDGET", src: "TT" })?.step === "channel");


// 23 Dec (founder): no other people's videos. Every exercise and every alternative is shown by our own 3D mannequin, for women and men.
{
  const w: any = {};
  for (const f of ["programmes", "build"]) new Function("window", readFileSync(`client/public/plan/${f}.js`, "utf8"))(w);
  const app = new Function("window", readFileSync("client/public/plan/app.js", "utf8") + "\nreturn { fromProgramme };")(w);
  const missing = new Set<string>();
  const need = (man: string, who: string) => { if (!["", "h/"].some(h => ["f", "m"].every(s => existsSync(`client/public/plan/t/${h}${s}/${man}_a.webp`))) && !["f", "m"].every(s => existsSync(`client/public/plan/gym/${s}/${man}.webp`))) missing.add(`${who}: ${man}`); };
  for (const v of w.KAMLIFE_BUILD.library) need(v.v, v.n);
  for (const k of Object.keys(w.KAMLIFE_PROGRAMMES)) for (const d of app.fromProgramme(k).days) for (const i of d.items) { need(i.man, i.name); for (const a of i.alts) need(a.man, a.name); }
  const served = ["programmes.js", "build.js", "app.js", "train.js", "index.html"].map(f => readFileSync("client/public/plan/" + f, "utf8")).join("");
  check(`every exercise is shown in the KamLife gym for women and men, and no page links to YouTube${missing.size ? ` (missing: ${[...missing].slice(0, 4).join("; ")})` : ""}`, missing.size === 0 && !/youtu|ytimg/i.test(served));
}

// 31 Dec: 0029 was saved as an empty file, so every new link would have failed on the live site while all checks were green.
check("no database change is an empty file, and the links' one is there", readdirSync("migrations").filter(f => f.endsWith(".sql")).every(f => readFileSync("migrations/" + f, "utf8").trim().length > 10) && /ADD COLUMN IF NOT EXISTS about JSONB/.test(readFileSync("migrations/0029_link_about.sql", "utf8")));

// 31 Dec: "Start with these 3" gave two back rows. The three must be three different muscles, in every programme.
{
  const w: any = {}; new Function("window", readFileSync("client/public/plan/build.js", "utf8"))(w); const B = w.KAMLIFE_BUILD, src = /const first3 = (l => \{.*?\n?.*?return l\.filter\(x => out\.includes\(x\)\); \});/.exec(readFileSync("client/public/plan/t/t.js", "utf8")), first3 = new Function("return " + (src ? src[1] : "null"))(), two = new Set<string>();
  for (const eq of ["g", "m", "md", "d", "b", ""]) for (const sex of ["f", "m"]) for (const days of [2, 3, 4]) for (const focus of ["", "g", "b", "a"]) for (const d of B.build({ sex, days, eq, focus, keep: true }).days) { const t = first3(d.items); if (t.length !== 3 || new Set(t.map((i: any) => i.muscle)).size < Math.min(3, new Set(d.items.map((i: any) => i.muscle)).size)) two.add(eq + sex + days + " " + t.map((i: any) => i.name)); }
  check(`the three to start with are three different muscles${two.size ? ` (${[...two].slice(0, 3).join("; ")})` : ""}`, two.size === 0);
}

// 31 Dec: the first line must say how to stand or what to hold. A bent-over fly that says "chest proud", or a band with nobody standing on it, teaches the wrong move.
{
  const w: any = {}; new Function("window", readFileSync("client/public/plan/build.js", "utf8"))(w); const L = w.KAMLIFE_BUILD.library, at = (v: string) => L.filter((x: any) => x.v === v).map((x: any) => x.how.join(" ")), need: Record<string, RegExp> = { rearflydb: /Hips back/, rearflybottle: /Hips back/, rearfly: /facing the pad/, floorpress: /On your back/, hammer: /Thumbs UP/, frontsquat: /on your shoulders/, legcurl: /under the seat/, bandpull: /CLOSED door/, pushdownband: /CLOSED door/, bandrow: /around your feet/, curlband: /Stand on the band/, rdlband: /Stand on the band/, lateralband: /Stand on the band/, split: /swap/, splitchair: /swap/, lateralcable: /swap/, kickback: /swap/, lunge: /both legs/ };
  const bad = Object.keys(need).filter(v => !at(v).length || at(v).some((t: string) => !need[v].test(t))); check(`every set-up is said in words${bad.length ? ` (${bad.join(", ")})` : ""}`, bad.length === 0);
}

// 31 Dec: start weight and goal. The server keeps two sensible numbers or nothing, and the phone still has the weight after it is closed.
{
  const { cleanAbout } = await import("../server/workout-viewer"), kg = (k: unknown) => (cleanAbout({ line: "", kg: k }) as any)?.kg, t = readFileSync("client/public/plan/t/t.js", "utf8");
  check("start weight and goal are kept, nonsense is not", JSON.stringify(kg([84, 72.04])) === "[84,72]" && !kg([84]) && !kg([8, 72]) && !kg(["<b>", 72]) && !kg(undefined));
  check("their own weight is still there when they open the link again", /wt: Array\.isArray\(x\.wt\)/.test(t) && /wt: x\.wt \|\| \[\]/.test(t) && /x\.wt = by\(/.test(readFileSync("client/public/plan/t/keep.js", "utf8")));
}
// 31 Dec: "the music must not turn off". Nothing may open the speaker until they ask for sound.
{
  const k = readFileSync("client/public/plan/t/k3/k3.js", "utf8"), t = readFileSync("client/public/plan/t/t.js", "utf8");
  check("the training page is silent, so their music keeps playing", (k.match(/webkitAudioContext/g) || []).length === 1 && /if\(!Kh\)\{ki&&ki\.suspend\(\);return\}try/.test(k) && !/[,\s]Kh=!0/.test(k) && /sound = X\.sound === true/.test(t) && !/<audio|new Audio|"video"\).*autoplay/.test(t));
}
// 31 Dec: the row of other machines looked like a list to do. They stay behind one button, and every move says why.
{
  const t = readFileSync("client/public/plan/t/t.js", "utf8"), w: any = {}; new Function("window", readFileSync("client/public/plan/build.js", "utf8"))(w);
  const why = /const WHY = (\{.*?\});/.exec(t), W = why ? new Function("return " + why[1])() : {}, miss = [...new Set(w.KAMLIFE_BUILD.library.map((v: any) => v.s))].filter((s: any) => !W[s]);
  check(`every move says why${miss.length ? ` (${miss.join(", ")})` : ""}`, miss.length === 0); check("the swaps are closed until they tap", /let open = false/.test(t) && /g\.hidden = !open/.test(t));
}

// 31 Dec: the chat makes every client's link until 100 clients. It never guesses, it stops for pregnancy and under 18, and what comes out is what was said.
{
  const { make, B } = createRequire(import.meta.url)("./make-link.cjs"), base = { name: "Lerato", sex: "f", days: 4, where: "gym", history: "on and off", careful: [], goal: "Stronger glutes", weight: [84, 72], height: 160 }, good = make({ ...base, missing: ["hack squat"], change: [{ day: 1, out: "Leg curl", in: "Lying leg curl" }, { day: 2, move: "Lat pulldown", sets: 4 }] });
  const [code, about] = String(good.link).split("#c=")[1].split("~"), days = B.exact(B.decode("#" + code), JSON.parse(Buffer.from(about, "base64url").toString()).plan).days;
  const held = (c: object) => JSON.parse(Buffer.from(String(make({ ...base, ...c }).link).split("~")[1], "base64url").toString());
  check("training history and real lifts from the chat reach the link, and nobody new or injured is pushed", !!make({ ...base, history: undefined }).ask && held({ history: "training now", push: true, lifts: { "Hip thrust": 60 } }).lifts.hipthrust === 60 && held({ history: "new" }).level === 0 && !!make({ ...base, push: true }).ask && !!make({ ...base, history: "training now", push: true, careful: ["knee"] }).ask);
  check("the chat's link holds what Kam said", days[0].items.some((m: any) => m.name === "Lying leg curl") && days[1].items.some((m: any) => m.name === "Lat pulldown" && m.sets === 4) && days.every((d: any) => d.items.every((m: any) => m.man !== "hack")));
  check("the chat asks instead of guessing, and stops when it must", !!make({ ...base, days: undefined }).ask && !!make({ ...base, goal: undefined }).ask && !!make({ ...base, weight: undefined }).ask && !!make({ ...base, weight: [84, 40] }).ask && !make({ ...base, weight: null }).ask && !!make({ ...base, missing: ["the blue machine"] }).ask && !!make({ ...base, careful: undefined }).ask && !!make({ ...base, careful: ["pregnant"] }).stop && !!make({ ...base, age: 16 }).stop && !!make({ ...base, where: "home", has: ["bands"], change: [{ day: 1, add: "Leg press" }] }).ask);
}

// 30 Dec (founder): "There are chairs in gyms and houses in gyms." A gym client only gets gym moves, a home client only home moves, and every picture of a move is drawn in that room.
{
  const w: any = {}, wrong = new Set<string>(); new Function("window", readFileSync("client/public/plan/build.js", "utf8"))(w); const B = w.KAMLIFE_BUILD, all: string[] = B.KIT.map((k: string[]) => k[0]);
  const kits = [[], ...all.map(k => [k]), ...all.flatMap((a, i) => all.slice(i + 1).map(b => [a, b])), ...all.map(k => all.filter(x => x !== k)), ["lc", "le", "cp", "pd", "pl", "sr", "cb"], ["lc", "le", "cp", "pd", "pl", "sr", "cb", "db"], ["db", "bn", "st"]];
  for (const gym of [true, false]) for (const kit of kits) for (const sex of ["f", "m"]) for (const days of [2, 3, 4]) for (const d of B.build({ sex, days, kit, gym, focus: "", keep: true }).days) for (const i of d.items) for (const m of [i.man, ...i.alts.map((a: any) => a.man)]) {
    if (gym && /bag|bottle|chair|towel|band|table|pullapart|^push|^pike$/.test(m) && !/^pushdown$/.test(m)) wrong.add("gym gets " + m); if (!gym && /^(legpress|hack|calfpress|shoulderpress|cablefly)$/.test(m)) wrong.add("home gets " + m);
    if (["_a", "_b", "_s"].some(x => !existsSync(`client/public/plan/t/${gym ? "" : "h/"}${sex}/${m}${x}.webp`)) || !existsSync(`client/public/plan/t/${gym ? "mg" : "mh"}/${sex}/${m}.webp`)) wrong.add("no " + (gym ? "gym" : "home") + " picture of " + m); }
  check(`gym clients get gym moves in a gym, home clients get home moves in a home${wrong.size ? ` (${[...wrong].slice(0, 6).join("; ")})` : ""}`, wrong.size === 0);
}

// 26 Dec: a woman on 4 dumbbell days, 2 gym days or an ordinary home gym was shown the men's programme and the man's figure.
{
  const w: any = { KAMLIFE_CLIENTS: { w0m3n444: { p: "db-4-f" } } };
  for (const f of ["programmes", "build"]) new Function("window", readFileSync(`client/public/plan/${f}.js`, "utf8"))(w);
  const app = new Function("window", readFileSync("client/public/plan/app.js", "utf8") + "\nreturn { fromHash, fromProgramme, fromBuild };")(w);
  const jan = new Date(2027, 0, 5), dec = new Date(2026, 11, 5), wrong: string[] = [];
  for (const kit of ["gym", "db", "multi", "none"]) for (const n of [2, 3, 4]) for (const sx of ["", "-f"]) {
    const key = app.fromHash(`#${kit}-${n}${sx}`, jan), plan = key && (w.KAMLIFE_PROGRAMMES[key] ? app.fromProgramme(key) : app.fromBuild(key, jan));
    if (!plan || plan.id !== `${kit}-${n}${sx}` || plan.sex !== (sx ? "f" : "m") || plan.days.length !== n || plan.days.some((d: any) => d.items.length < 5)) wrong.push(`${kit}-${n}${sx}`);
  }
  check(`every kind of client has a full programme with the right figure${wrong.length ? ` (wrong: ${wrong.join(", ")})` : ""}`, wrong.length === 0 && app.fromHash("#k-w0m3n444", dec) === "db-3-f" && app.fromHash("#k-w0m3n444", jan) === "db-4-f");
}

// 6 Dec: clients had to tap through the plan page every time, and could switch to any programme. Now only Koketso's link opens a programme, and the page has nothing to switch with.
{
  const w: any = {};
  new Function("window", readFileSync("client/public/plan/programmes.js", "utf8"))(w);
  const fromHash = new Function("window", readFileSync("client/public/plan/app.js", "utf8") + "\nreturn fromHash;")(w);
  const unlinked = Object.keys(w.KAMLIFE_PROGRAMMES).filter(k => fromHash("#" + k) !== k);
  check(`every programme opens from its own link${unlinked.length ? ` (not: ${unlinked.join(", ")})` : ""}`, unlinked.length === 0 && fromHash("#nonsense") === null && fromHash("") === null);
  check("a client can't switch programmes on the plan page", !/data-group|data-change|<button/.test(readFileSync("client/public/plan/index.html", "utf8") + readFileSync("client/public/plan/app.js", "utf8")));
}

// 6 Dec: clients stalled when their gym lacked a machine. Every programme tells them any version of the move counts.
{
  const w: any = {};
  new Function("window", readFileSync("client/public/plan/programmes.js", "utf8"))(w);
  const noSwap = Object.entries(w.KAMLIFE_PROGRAMMES as Record<string, string>).filter(([, t]) => !/^Swap: .*ANY version of the same move/m.test(t)).map(([k]) => k);
  check(`every programme says any version of the same move counts${noSwap.length ? ` (missing: ${noSwap.join(", ")})` : ""}`, noSwap.length === 0);
  const noLoad = Object.entries(w.KAMLIFE_PROGRAMMES as Record<string, string>).filter(([, t]) => !/^Effort: .*clean form/m.test(t) || !/^Heavier: .*12 with good form.*weight/m.test(t)).map(([k]) => k);
  check(`every programme says how to go heavier without losing form${noLoad.length ? ` (missing: ${noLoad.join(", ")})` : ""}`, noLoad.length === 0 && /Effort\|Heavier/.test(readFileSync("client/public/plan/app.js", "utf8")));
  check("the plan page shows the swap rule", /Swap\|/.test(readFileSync("client/public/plan/app.js", "utf8")));
}

// 6 Dec (founder): the women's gym 3-day trains back, shoulders and arms every session, chest twice (a press and a fly),
// calves never on the seated calf machine, and both leg curls and leg extensions.
{
  const w: any = {};
  new Function("window", readFileSync("client/public/plan/programmes.js", "utf8"))(w);
  const t: string = w.KAMLIFE_PROGRAMMES["gym-3-f"] || "";
  const days = t.split("✅ DAY").slice(1).map(d => d.split("\n").filter(l => /^\d️⃣/u.test(l)).join(" | "));
  const each = days.length === 3 && days.every(d => /Row|Pulldown/.test(d) && /Lateral|Shoulder Press|Rear Delt/.test(d) && /Biceps|Triceps/.test(d));
  check("women's gym 3-day: back, shoulders and arms every session; chest press and fly; leg curl and extension; no seated calf machine",
    each && /Chest Press/.test(t) && /Pec Deck/.test(t) && /Leg Curl/.test(t) && /Leg Extension/.test(t) && !/Seated Calf/.test(t) && !/6–10/.test(t));
}

// 6 Dec: clients stalled when their gym lacked a machine. Every programme tells them any version of the move counts.
{
  const w: any = {};
  new Function("window", readFileSync("client/public/plan/programmes.js", "utf8"))(w);
  const noSwap = Object.entries(w.KAMLIFE_PROGRAMMES as Record<string, string>).filter(([, t]) => !/^Swap: .*ANY version of the same move/m.test(t)).map(([k]) => k);
  check(`every programme says any version of the same move counts${noSwap.length ? ` (missing: ${noSwap.join(", ")})` : ""}`, noSwap.length === 0);
  check("the plan page shows the swap rule", /Swap\|/.test(readFileSync("client/public/plan/app.js", "utf8")));
}

// 6 Dec (founder): gym cardio is a 30 min incline walk on the treadmill after every session, shown on every gym day.
{
  const w: any = {};
  new Function("window", readFileSync("client/public/plan/programmes.js", "utf8"))(w);
  const gym = Object.entries(w.KAMLIFE_PROGRAMMES as Record<string, string>).filter(([k]) => k.startsWith("gym-"));
  const bad = gym.filter(([, t]) => !/^Cardio: 30 min incline walk on the treadmill/m.test(t) || t.split("✅ DAY").slice(1).some(d => !d.includes("🚶 30 min incline walk on the treadmill"))).map(([k]) => k);
  check(`every gym day ends with a 30 min incline treadmill walk${bad.length ? ` (not: ${bad.join(", ")})` : ""}`, gym.length > 0 && bad.length === 0 && !/"🚶 30 min walk"\)/.test(readFileSync("client/public/plan/app.js", "utf8")));
}

// 7 Dec (founder): December is 3 days for everyone. Women at home with dumbbells get their own 3-day: back, shoulders and arms every session.
{
  const w: any = {};
  new Function("window", readFileSync("client/public/plan/programmes.js", "utf8"))(w);
  const t: string = w.KAMLIFE_PROGRAMMES["db-3-f"] || "";
  const days = t.split("✅ DAY").slice(1).map(d => d.split("\n").filter(l => /^\d️⃣/u.test(l)).join(" | "));
  check("December home dumbbell 3-day: 7 exercises, back, shoulders and arms every session",
    days.length === 3 && days.every(d => d.split(" | ").length === 7 && /Row/.test(d) && /Lateral|Shoulder Press|Rear Delt/.test(d) && /Curl|Triceps/.test(d)));
}

// 8 Dec (founder): every client gets her own link. It opens the programme he set for her, switches to 3 days in December
// and back in January by itself, and only changes for her when he changes her programme.
{
  const w: any = { KAMLIFE_CLIENTS: { t3st4me: { p: "gym-4" }, w0m3n9: { p: "db-4" } } };
  for (const f of ["programmes", "build"]) new Function("window", readFileSync(`client/public/plan/${f}.js`, "utf8"))(w);
  const fromHash = new Function("window", readFileSync("client/public/plan/app.js", "utf8") + "\nreturn fromHash;")(w);
  const dec = new Date("2026-12-10T10:00:00"), jan = new Date("2027-01-12T10:00:00");
  const ok = fromHash("#k-t3st4me", dec) === "gym-3" && fromHash("#k-t3st4me", jan) === "gym-4" && fromHash("#k-w0m3n9", dec) === "db-3" && fromHash("#k-nobody1", dec) === null
    && /clients\.js/.test(readFileSync("client/public/plan/index.html", "utf8")) && !/[0-9]{9,}|[A-Z][a-z]+ [A-Z][a-z]+/.test(readFileSync("client/public/plan/clients.js", "utf8").replace(/^\/\/.*$/m, ""));
  check("a client's own link opens her programme, 3 days in December, back in January, no names in the file", ok);
}

// 8 Dec (founder): a client logs steps, plates and weigh-ins on her own link, and it builds her week and food tips.
{
  const core = await import("../server/workout-viewer");
  const codes = core.codesFromClientsJs('window.KAMLIFE_CLIENTS = {\n "ab12cd34": { "p": "gym-3-f" }\n};');
  const rows = [
    { day: "2026-12-08", kind: "consent", num: null, info: null },
    { day: "2026-12-07", kind: "steps", num: 8000, info: null }, { day: "2026-12-08", kind: "steps", num: 10000, info: null },
    { day: "2026-12-08", kind: "trained", num: null, info: null }, { day: "2026-12-06", kind: "weight", num: 82.4, info: null },
    ...[1, 2, 3].map(i => ({ day: "2026-12-0" + (5 + i), kind: "meal", num: null, info: { food: "pap", protein: false, veg: false } })),
  ];
  const w = core.weekSummary(rows as any, "2026-12-08");
  const read = core.cleanPhotoRead({ type: "steps", steps: "12345.6" });
  check("her link sums up her week and gives food tips from her real plates",
    codes.has("ab12cd34") && w.consent && w.avgSteps === 9000 && w.sessions === 1 && w.weights[0].kg === 82.4 && w.tips.length === 2 && read.steps === 12346
    && core.cleanPhotoRead({ type: "scale", weight: 900 }).weight === null && /my\.js/.test(readFileSync("client/public/plan/index.html", "utf8")));
}

// 8 Dec (founder): a client asked for a plan from the food she already eats. Her own link shows her food plan above her training,
// and the plan file carries no names or numbers.
{
  const food = readFileSync("client/public/plan/food.js", "utf8"), w: any = {};
  new Function("window", food)(w); new Function("window", readFileSync("client/public/plan/clients.js", "utf8"))(w);
  const plans = Object.entries(w.KAMLIFE_FOOD || {}) as [string, any][];
  check("a client's own link shows her food plan from the food she eats, with no names in the file",
    plans.length > 0 && plans.every(([c, f]) => w.KAMLIFE_CLIENTS[c] && f.dinners.length >= 5 && f.shop.length > 0 && f.week.length === 7 && /SUGGESTIONS/.test(f.note || "") && (f.heard || []).length > 0)
    && /food\.js/.test(readFileSync("client/public/plan/index.html", "utf8")) && !/[0-9]{9,}|Claudia/i.test(food) && !/\/log"|\/photo"/.test(readFileSync("client/public/plan/my.js", "utf8")));
}

// 9 Dec (founder): clients ask him all day what to eat. Her own link has an Ask box that answers from her food, as suggestions,
// and anything about pain, pregnancy, medication or a crisis goes to Koketso or the helplines, never the AI.
{
  const core = await import("../server/workout-viewer");
  const { isCrisisMessage, crisisReply } = await import("../server/crisis-reply");
  const { detectEscalation } = await import("../server/safety-detection");
  const gate = (m: string) => core.askGate(m, isCrisisMessage, detectEscalation, () => crisisReply(""));
  const sys = core.askSystem("BASE", '{"dinners":["Mince & pasta"]}', [{ q: "I cook pilchards a lot", a: "Nice" }]);
  check("her Ask box answers from her own food as suggestions, and sends pregnancy and crisis to a human",
    gate("what can I eat at KFC?") === null && gate("I'm pregnant, what should I eat?")?.to === "koketso" && gate("I want to kill myself")?.to === "crisis"
    && /SUGGESTION/.test(sys) && /Never invent a current special/.test(sys) && /NEVER answer with only a question/.test(sys) && /never call it a diet, meal plan/.test(sys) && /registered dietitian/.test(readFileSync("client/public/plan/ask.js", "utf8")) && /Answer her message now/.test(readFileSync("server/routes/workout-viewer.ts", "utf8")) && /HER programme/.test(sys) && /Mince & pasta/.test(sys) && /pilchards/.test(sys) && /ask\.js/.test(readFileSync("client/public/plan/index.html", "utf8")) && /today\.js/.test(readFileSync("client/public/plan/index.html", "utf8")) && !/Instrument Serif/.test(readFileSync("client/public/plan/index.html", "utf8")));
}

// 10 Dec (founder): a client on a Trojan Power 1.0 home multi-gym gets her own programme. December is 3 days,
// January her 4-day upper/lower, with women's rules (back, shoulders and arms every full-body day; hip thrust once).
{
  const w: any = { KAMLIFE_CLIENTS: { tr0jan01: { p: "trojan-4-f" } } };
  new Function("window", readFileSync("client/public/plan/programmes.js", "utf8"))(w);
  const fromHash = new Function("window", readFileSync("client/public/plan/app.js", "utf8") + "\nreturn fromHash;")(w);
  const t3: string = w.KAMLIFE_PROGRAMMES["trojan-3-f"] || "", t4: string = w.KAMLIFE_PROGRAMMES["trojan-4-f"] || "";
  const d3 = t3.split("✅ DAY").slice(1);
  check("a Trojan multi-gym client gets 3 days in December and her 4-day in January, women's rules",
    fromHash("#k-tr0jan01", new Date("2026-12-10T10:00:00")) === "trojan-3-f" && fromHash("#k-tr0jan01", new Date("2027-01-12T10:00:00")) === "trojan-4-f"
    && d3.length === 3 && d3.every(d => /Pulldown|Row/.test(d) && /Lateral|Face Pull/.test(d) && /Curl \(Trojan, short|Pushdown/.test(d))
    && (t3.match(/Hip Thrust/g) || []).length === 1 && t4.split("✅ DAY").length === 5 && !/seated calf/i.test(t3 + t4) && /10,000 steps MINIMUM/.test(t3) && /10,000 steps MINIMUM/.test(t4));
}

// 10 Dec (founder): women's gym 4-day upper/lower. Lower days are 5 leg moves only, upper days are upper body only,
// a client he puts on it straight away keeps it in December, and Trojan clients walk on an incline on their treadmill.
{
  const w: any = { KAMLIFE_CLIENTS: { up4now01: { p: "gym-4-f", dec: 4 } } };
  new Function("window", readFileSync("client/public/plan/programmes.js", "utf8"))(w);
  const fromHash = new Function("window", readFileSync("client/public/plan/app.js", "utf8") + "\nreturn fromHash;")(w);
  const t: string = w.KAMLIFE_PROGRAMMES["gym-4-f"] || "";
  const moves = t.split("✅ DAY").slice(1).map(d => d.split("\n").filter(l => l.includes("→")).length === 0 ? [] : d.split("\n").filter((l, i, a) => a[i + 1]?.startsWith("→")));
  const titles = t.split("✅ DAY").slice(1).map(d => d.split("\n")[0]);
  const upperWords = ["Curl (Cable", "Biceps", "Triceps", "Lateral", "Shoulder", "Pulldown", "Chest", "Pec", "Row"];
  const lowerOk = titles.every((h, i) => !h.includes("LOWER") || (moves[i].length === 5 && moves[i].every(m => !upperWords.some(u => m.includes(u)))));
  const upperOk = titles.every((h, i) => !h.includes("UPPER") || moves[i].every(m => !["Leg", "Squat", "Hip", "Calf", "Romanian"].some(u => m.includes(u))));
  const trojan = (w.KAMLIFE_PROGRAMMES["trojan-3-f"] || "") + (w.KAMLIFE_PROGRAMMES["trojan-4-f"] || "");
  check("women's gym 4-day: lower days 5 lower-only moves, upper days upper only, kept in December; Trojan walk is on an incline",
    titles.length === 4 && lowerOk && upperOk && fromHash("#k-up4now01", new Date("2026-12-18T10:00:00")) === "gym-4-f"
    && trojan.includes("INCLINE walk on your Trojan treadmill") && !trojan.includes("walking pad"));
}
// 10 Dec: a client Koketso starts on her 4-day straight away (dec: 4) gets Ask answers from that 4-day in December, not the holiday 3-day.
check("her Ask box reads the same programme her link shows when she keeps her 4-day in December",
  readFileSync("server/routes/workout-viewer.ts", "utf8").includes("c?.dec !== 4 && new Date().getMonth() === 11"));

// 27 Dec (founder): clients start the year on their own link: what comes first, which week they're on, and their own programme.
{
  const w: any = {};
  for (const f of ["programmes", "clients", "years", "build", "year"]) new Function("window", readFileSync(`client/public/plan/${f}.js`, "utf8"))(w);
  const app = new Function("window", readFileSync("client/public/plan/app.js", "utf8") + "\nreturn { fromHash, fromProgramme };")(w);
  const { where, checks } = w.KAMLIFE_YEAR, S = "2026-12-28", at = (y: number, m: number, d: number) => where(S, new Date(y, m, d, 9));
  const weeks = at(2026, 11, 27).before && at(2026, 11, 28).week === 0 && at(2027, 0, 3).week === 0 && at(2027, 0, 4).week === 1 && at(2027, 1, 14).week === 6 && at(2027, 1, 15).week === 0 && at(2027, 1, 15).round === 2;
  const bad = Object.entries(w.KAMLIFE_YEARS as Record<string, any>).filter(([c, y]) => {
    const key = app.fromHash("#k-" + c, new Date(2026, 11, 28)), plan = key && w.KAMLIFE_PROGRAMMES[key] && app.fromProgramme(key);
    return !plan || key !== w.KAMLIFE_CLIENTS[c].p || new Date(y.start + "T12:00:00").getDay() !== 1 || y.road.length !== 4 || y.first.length !== 3
      || plan.days.some((d: any) => d.items.some((x: any) => /incline/i.test(x.name) !== /incline/.test(x.man) || /single-arm|one-arm/i.test(x.name) !== /onearm/.test(x.man)))
      || plan.days.map((d: any) => d.items.length).join() !== "7,5,7,5" || plan.days.some((d: any, i: number) => i % 2 && d.items.some((x: any) => /Chest|Back|Shoulders|Biceps|Triceps/.test(x.muscle)));
  }).map(([c]) => c);
  const sets = (now: Date) => w.KAMLIFE_YEAR.fit(app.fromProgramme("gym-4-back-f"), "ougqjmwh", now).days[0].items[0];
  const eased = sets(new Date(2026, 11, 28)).sets === 2 && sets(new Date(2027, 0, 4)).sets === 3 && sets(new Date(2027, 1, 10)).reps === "2 sets of 10–12";
  const off: string[] = [];
  for (const [c, y] of Object.entries(w.KAMLIFE_YEARS as Record<string, any>)) for (const m of Object.keys(w.KAMLIFE_YEAR.MEAT)) for (const k of Object.keys(w.KAMLIFE_YEAR.CARB)) for (let kg = y.fuel.min; kg <= y.fuel.max; kg += 0.5) {
    const e = w.KAMLIFE_YEAR.eat(y.fuel, kg, m, k); if (Math.abs(e.total - e.kcal) > 100 || Math.abs(e.totalProtein - e.protein) > 9) off.push(`${c} ${kg}kg ${m} ${k}: ${Math.round(e.total)}/${e.kcal}, ${Math.round(e.totalProtein)}/${e.protein}`);
  }
  new Function("window", "document", "history", "localStorage", readFileSync("client/public/plan/train.js", "utf8"))(Object.assign(w, { addEventListener() {} }), { addEventListener() {} }, {}, {});
  const R = w.KAMLIFE_TRAIN.reps, build = R("3 sets of 6–10", 2), ease = R("2 sets of 10–12", 0);
  check("the exercise clip shows a real set: last reps slower, then heavier for fewer reps", build[0].reps.at(-1).n === 10 && build[0].reps.at(-1).slow > build[0].reps.at(-2).slow && build[0].reps[0].slow === 1 && build[1].reps.at(-1).n === 6 && build[1].reps.at(-1).heavy && ease[0].reps.at(-1).slow < build[0].reps.at(-1).slow);
  check(`the meals on a client's link add up to the calories and protein shown${off.length ? ` (${off.length} off, e.g. ${off.slice(0, 4).join("; ")})` : ""}`, off.length === 0);
  check(`a client's link opens the year on the right week, with the full programme${bad.length ? ` (wrong: ${bad.join(", ")})` : ""}`,
    weeks && eased && bad.length === 0 && checks(S)[0].getMonth() === 2 && checks(S)[0].getDate() === 22 && !/[0-9]{9,}|diagnos|medicat/i.test(readFileSync("client/public/plan/years.js", "utf8")));
}

// 28 Nov: the site promised "90 days to make it stick" and said "EFT only" while the pay page takes cards.
// No page may promise a timeline of results, and none may say payment is EFT only.
{
  const pages = ["client/public/start/app.js", "client/public/start/index.html", "client/public/pay/index.html", "client/public/plan/index.html"].map(f => readFileSync(f, "utf8")).join("\n");
  check("no page promises results in a set time or says payment is EFT only",
    !/days to make it stick|Give it 90 days|about 12 weeks|at least 3 months|for the whole 90 days|EFT only|only ever by EFT/i.test(pages));
}

// 23 Dec (founder): a programme builds itself from what she has. Every combination keeps his training rules, and her link opens it.
{
  const w: any = {};
  for (const f of ["programmes", "build"]) new Function("window", readFileSync(`client/public/plan/${f}.js`, "utf8"))(w);
  const app = new Function("window", readFileSync("client/public/plan/app.js", "utf8") + "\nreturn { fromBuild, fromProgramme };")(w);
  const B = w.KAMLIFE_BUILD, jan = new Date("2027-01-12T10:00:00"), dec = new Date("2026-12-24T10:00:00"), bad = new Set<string>();
  const MUSCLES = ["Glutes", "Quads", "Hamstrings", "Calves", "Back", "Chest", "Shoulders", "Biceps", "Triceps"];
  for (const sex of ["f", "m"]) for (const days of [2, 3, 4]) for (const eq of ["g", "d", "m", "b", "", "md", "db", "mdb", "gd"]) for (const focus of ["", "g", "b", "a"]) {
    const link = B.encode({ sex, days, eq, focus, name: "Thandi" }), p = app.fromBuild(link, jan), id = `${sex}${days}${eq || "none"}${focus}`;
    if (!p || p.days.length !== days || p.name !== "Thandi") { bad.add(id + " link"); continue; }
    if (app.fromBuild(link, dec).days.length !== Math.min(days, 3)) bad.add(id + " December");
    for (const m of MUSCLES) if (p.days.filter((d: any) => d.items.some((i: any) => B.slots[i.slot].hits.includes(m))).length < 2) bad.add(`${id} ${m}`);
    if (p.days.flatMap((d: any) => d.items).filter((i: any) => ["split", "press"].includes(i.slot)).length > (/^[fm]3d/.test(id) ? 3 : 2)) bad.add(id + " squats"); // his approved 3-day dumbbell programme has three
    for (const d of p.days) {
      if (new Set(d.items.map((i: any) => i.name)).size !== d.items.length) bad.add(id + " repeat");
      if (/^Lower/.test(d.title) && (d.items.length !== 5 || d.items.some((i: any) => /Back|Chest|Shoulders|Biceps|Triceps/.test(i.muscle)))) bad.add(id + " lower");
      if (/^Upper/.test(d.title) && d.items.some((i: any) => /Glutes|Quads|Hamstrings|Calves/.test(i.muscle))) bad.add(id + " upper");
      for (const i of d.items) if (!i.man || i.how.length !== 3 || !i.alts.length || /seated calf/i.test(i.name)) bad.add(`${id} ${i.name}`);
      if (eq.includes("g") !== /incline walk on the treadmill/.test(d.walk)) bad.add(id + " walk");
    }
  }
  const lost = Object.keys(w.KAMLIFE_PROGRAMMES).filter(k => { const n = w.KAMLIFE_PROGRAMMES[k].split("\n").filter((l: string) => /^\d️⃣/u.test(l)).length, p = app.fromProgramme(k); return p.days.flatMap((d: any) => d.items).filter((i: any) => i.man && i.reps && i.how).length !== n; });
  check(`a programme builds itself for any kit, by his rules, and every approved one shows in full${bad.size || lost.length ? ` (${[...bad, ...lost].slice(0, 4).join("; ")})` : ""}`,
    bad.size === 0 && lost.length === 0 && app.fromBuild("#t-f3osgzz", jan) === null && !/Seated Calf/.test(Object.values(w.KAMLIFE_PROGRAMMES).join("")));
}

// 23 Dec: many clients are on cheap phones, so the mannequin drops its own detail when it can't keep up.

// 23 Dec (founder): the programme is built from the exact machines she has. Whatever mix she has, she is only given moves she can do.
{ // a gym always has dumbbells: they step in when a gym client would otherwise be given a home move
  const w: any = {}; new Function("window", readFileSync("client/public/plan/build.js", "utf8"))(w);
  const B = w.KAMLIFE_BUILD, ids = B.KIT.map((k: any) => k[0]), jan = new Date("2027-01-12T10:00:00"), bad = new Set<string>(); let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const machine: Record<string, string> = { legpress: "lp", calfpress: "lp", hack: "hs", legcurl: "lc", lyingcurl: "lc", legext: "le", chestpress: "cp", shoulderpress: "sp", pecdeck: "pd", rearfly: "pd", pulldown: "pl", rowwide: "sr", rowclose: "sr", hipthrust: "bb", kickback: "cb", pushdown: "cb", curlcable: "cb", facepull: "cb", goblet: "db", rdl: "db", curldb: "db", lateral: "db", bandrow: "bd", curlband: "bd" };
  for (let n = 0; n < 3000; n++) {
    const kit = ids.filter(() => rnd() < 0.5), no = [0, 1, 2].map(() => Math.floor(rnd() * B.library.length)).filter((ix, i) => i < rnd() * 4 && !B.library[ix].e.includes("n")); // a no-equipment move is the last version there is: Kam taking that one out takes the move out
    const cfg = { sex: rnd() < 0.5 ? "f" : "m", days: 2 + Math.floor(rnd() * 3), focus: "", keep: true, gym: rnd() < 0.5, kit, no, name: "Thandi" }, back = B.decode(B.encode(cfg));
    if (!back || back.kit.join() !== kit.join() || back.no.join() !== no.join() || back.gym !== cfg.gym || back.name !== "Thandi") { bad.add("link " + B.encode(cfg)); continue; }
    const p = B.build(back, jan);
    for (const d of p.days) for (const i of d.items) if (machine[i.man] && !kit.includes(machine[i.man]) && !(p.gym && machine[i.man] === "db")) bad.add(`${i.name} without it`);
    const hits = p.days.map((d: any) => new Set(d.items.flatMap((i: any) => B.slots[i.slot].hits)));
    for (const m of ["Glutes", "Quads", "Hamstrings", "Calves", "Back", "Chest", "Shoulders", "Biceps", "Triceps"]) if (hits.filter((h: any) => h.has(m)).length < 2) bad.add(m);
  }
  check(`any mix of machines gives a full programme she can actually do${bad.size ? ` (${[...bad].slice(0, 4).join("; ")})` : ""}`, bad.size === 0);
}

// 28 Nov: the "men" programme trained legs one day a week and the "women" one trained upper body one day a week.
// Every programme (2, 3 or 4 days, any setup) must train every major muscle on at least 2 days a week.
{
  const w: any = {};
  new Function("window", readFileSync("client/public/plan/programmes.js", "utf8"))(w);
  const M: [RegExp, string[]][] = [[/Chest Press|Floor Press/, ["chest", "triceps"]], [/Rear Delt/, ["shoulders", "back"]], [/Pec|(?<!Delt )Fly/, ["chest"]], [/Upright Row/, ["shoulders"]],
    [/Pulldown|(?<!Upright )Row/, ["back", "biceps"]], [/Shoulder Press/, ["shoulders", "triceps"]], [/Lateral/, ["shoulders"]], [/Triceps/, ["triceps"]],
    [/Biceps/, ["biceps"]], [/Leg Press|Hack|Goblet|Bulgarian|Lunge/, ["quads", "glutes"]], [/Leg Extension/, ["quads"]],
    [/Romanian|Hip Thrust|Pull Through/, ["hamstrings", "glutes"]], [/Leg Curl/, ["hamstrings"]], [/Calf/, ["calves"]]];
  const NEED = ["chest", "back", "shoulders", "triceps", "biceps", "quads", "hamstrings", "glutes", "calves"];
  const short: string[] = [];
  const P = w.KAMLIFE_PROGRAMMES as Record<string, string>;
  for (const setup of ["gym", "multi", "db"]) for (const days of [2, 3, 4]) {
    const text = P[`${setup}-${days}`];
    if (!text) { // built from our own library
      new Function("window", readFileSync("client/public/plan/build.js", "utf8"))(w);
      const B = w.KAMLIFE_BUILD, week = B.build({ sex: "m", days, eq: ({ gym: "g", multi: "m", db: "d" } as any)[setup], keep: true }, new Date(2027, 0, 5)).days;
      for (const m of NEED) { const on = week.filter((d: any) => d.items.some((i: any) => B.slots[i.slot].hits.some((h: string) => h.toLowerCase() === m))).length; if (on < 2) short.push(`${setup}-${days}: ${m} on ${on} day(s)`); }
      continue;
    }
    const dayBlocks = text.split("✅ DAY").slice(1);
    if (dayBlocks.length !== days) short.push(`${setup}-${days} has ${dayBlocks.length} days`);
    const n: Record<string, number> = Object.fromEntries(NEED.map(m => [m, 0]));
    for (const d of dayBlocks) {
      const hit = new Set<string>();
      for (const ex of d.split("\n").filter(l => /^\d️⃣/u.test(l))) for (const [re, ms] of M) if (re.test(ex)) ms.forEach(m => hit.add(m));
      hit.forEach(m => n[m]++);
    }
    for (const m of NEED) if (n[m] < 2) short.push(`${setup}-${days}: ${m} on ${n[m]} day(s)`);
  }
  check(`every programme trains every muscle at least twice a week${short.length ? ` (${short.slice(0, 4).join("; ")})` : ""}`, short.length === 0);
}

// Safety: a change to the pay page's bank account name, or a new phone number on the pay or start page, must fail CI before it ships.
{
  const payJs = readFileSync("client/public/pay/app.js", "utf8");
  check("the pay page account name is KamLife (Pty) Ltd", /const ACCOUNT_NAME = "KamLife \(Pty\) Ltd";/.test(payJs));
    // 23 Nov: a client in Ghana could only find EFT on the pay page. Card payment links (Paystack) now sit on it.
  // 8 Dec (founder): local clients pay by EFT only; the card option is for clients outside South Africa.
  check("the pay page offers card only to clients outside South Africa", (()=>{const h=readFileSync("client/public/pay/index.html","utf8");return /<h2 id="cardPayTitle">Paying from outside South Africa\?<\/h2>/.test(h)&&!/from South Africa or outside it/.test(h)&&!/EFT from your own banking app, or by card/.test(h);})());
  // 28 Dec (founder): South Africans were still shown the card box. Now a phone in South Africa sees EFT only, and a phone abroad sees card.
  check("a phone in South Africa never sees card payment, a phone abroad does, and ?card / ?eft override", (() => {
    const at = payJs.indexOf("function payByCard"); if (at < 0) return false;
    const card = new Function(payJs.slice(at, payJs.indexOf("function showPay")) + "return payByCard;")() as (z: string, s: string) => boolean;
    return !card("Africa/Johannesburg", "") && !card("", "") && !card("UTC", "") && card("Africa/Accra", "") && card("Europe/London", "") && card("Africa/Johannesburg", "?card") && !card("Europe/London", "?eft") && /<section class="card-pay" id="cardPay" hidden/.test(payHtml);
  })());
  check("the pay page offers card payment (R250 month and R700 90 days) for clients who can't do an SA EFT", (()=>{const h=readFileSync("client/public/pay/index.html","utf8");return h.includes('href="https://paystack.shop/pay/kamlife-coaching"')&&h.includes('href="https://paystack.shop/pay/kamlife-90-days"');})());
  check("the pay reference fits a bank app (cell number, not name and number)", /Payment reference: <strong>your cell number<\/strong>/.test(readFileSync("client/public/pay/index.html", "utf8")));
  check("the pay page account number and branch are the company's", /const ACCOUNT_NUMBER = "63222881525";/.test(payJs) && /const BRANCH_CODE = "250655";/.test(payJs) && /const BANK = "FNB \/ RMB";/.test(payJs));
  const pages = startJs + payJs + payHtml + readFileSync("client/public/start/index.html", "utf8");
  const numbers = pages.match(/(?:\+?27|0)[\s-]?\d{2}[\s-]?\d{3}[\s-]?\d{4}/g) ?? [];
  const other = numbers.filter(n => n.replace(/\D/g, "").replace(/^0/, "27") !== "27658829664");
  check(`the only phone number on the pay and start pages is 065 882 9664${other.length ? ` (found: ${other.join(", ")})` : ""}`, numbers.length > 0 && other.length === 0);
}

// Security (2 Dec): anyone can view-source the website, so builder notes live in docs/website-notes.md, never in client/public.
{
  const walk = (d: string): string[] => readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(`${d}/${e.name}`) : [`${d}/${e.name}`]);
  const served = walk("client/public").filter(f => /\.(js|html|css)$/.test(f) && !f.includes("/plan/t/pose/")); // pose/ is Google's MediaPipe, unchanged
  const noted = served.filter(f => { const s = readFileSync(f, "utf8"); return /^\s*\/\//m.test(s) || /\/\*[\s\S]*?\*\//.test(s) || /<!--/.test(s); });
  check(`no builder comments in the served website files${noted.length ? ` (found in: ${noted.join(", ")})` : ""}`, served.length > 0 && noted.length === 0);
}

// 23 Dec: the deadline text ended on 1 January but both pages went on offering new clients R250.
{
  const priceOn = (iso: string) => new Function("Date", startJs.slice(startJs.indexOf("const JAN ="), startJs.indexOf("let spotsOpen")) + "return PRICE+' '+PRICE90;")({ now: () => Date.parse(iso), parse: Date.parse });
  const payJs = readFileSync("client/public/pay/app.js", "utf8");
  const dayOn = (iso: string) => new Function(startJs.match(/const startDay = .*;/)![0] + "return startDay")()(Date.parse(iso));
  check("new clients see R700 for 90 days or R250 a month until 31 January, then R900 or R350; clients from 2026 keep R250", priceOn("2027-01-31T23:59:00+02:00") === "250 R700" && priceOn("2027-02-01T00:01:00+02:00") === "350 R900" && /if\(!JAN\)\{[\s\S]*"R350"[\s\S]*R900 for your first 90 days[\s\S]*You keep R250 a month/.test(payJs) && /id="monthPrice">R250</.test(payHtml) && !/pay R350/.test(payHtml) && payHtml.includes("You still pay R250 a month.") && !/R450|R1,200/.test(startJs + payJs + payHtml));
  check("the 90-Day Progression says Monday 4 January, then always the next Monday", dayOn("2027-01-01T09:00:00+02:00") === "4 January" && dayOn("2027-01-04T20:00:00+02:00") === "4 January" && dayOn("2027-01-05T00:30:00+02:00") === "11 January" && dayOn("2027-01-31T12:00:00+02:00") === "1 February");
}

// 31 Dec: everybody's link was made one at a time. One page now holds up to ten clients, and one tap makes them all.
{
  const { make, together } = createRequire(import.meta.url)("./make-link.cjs"), one = (name: string, phone?: string) => make({ name, sex: "f", days: 3, where: "gym", history: "new", careful: [], goal: "", weight: null, phone });
  const l = Array.from({ length: 12 }, (_, i) => one("Client" + "abcdefghijkl"[i], i ? undefined : "082 123 4567")), pages: string[] = together(l), page = readFileSync("client/public/plan/new/new.js", "utf8"), shape = new RegExp(/b = \/(\^#b=.*?\$)\//.exec(page)![1]);
  const back = pages.flatMap(u => u.slice(u.indexOf("#b=") + 3).split("."));
  check("clients made together come back as pages of ten, each one the same as their own link", pages.length === 2 && pages.every(u => shape.test(u.slice(u.indexOf("#")))) && back.length === 12 && back.every((b, i) => b.split(":")[0] === l[i].link.split("#c=")[1]) && back[0].endsWith(":27821234567"));
  check("a phone number that is not right is asked about, not sent to a stranger", !!one("Lerato", "0821").ask);
}

// 27 Dec: three moves were listed as moving clips before their files were there, so those moves would have stayed still.
{
  const list = JSON.parse(readFileSync("client/public/plan/gym/clips.js", "utf8").replace(/^[^{]*/, "").replace(/;?\s*$/, "")) as Record<string, string[]>;
  const gone = Object.entries(list).flatMap(([sex, ids]) => ids.map(id => `${sex}/${id}.mp4`)).filter(f => !existsSync(`client/public/plan/gym/${f}`));
  check(`every move listed as a moving clip has its file${gone.length ? ` (missing: ${gone.join(", ")})` : ""}`, list.f.length > 0 && gone.length === 0);
}

console.log(failed ? `\n${failed} failed` : "\nstart-funnel-tests: all passed");
process.exit(failed ? 1 : 0);
