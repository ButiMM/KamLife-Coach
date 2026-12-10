/**
 * FRICTIONLESS WORKOUT VIEWER — one link on today's workout opens a swipeable,
 * full-screen page of the exercises: swipe left/right through each move, watch the
 * demo, see the "no machine?" alternative. No wall of text, no message-per-exercise
 * (2026-07-09: the model was hallucinating a DIFFERENT workout when asked to "show
 * the exercises", and dumping broken markdown link soup). This page is server-rendered
 * from getCurrentDayExercises() — the SAME source of truth buildDayWorkout uses — so it
 * can only ever show the exact workout that was prescribed. The model never touches it.
 *
 * Media per card: a real looping GIF once uploaded (getExerciseGifUrl), otherwise a
 * clean "Watch the move" button to the demo video. Swapping video → GIF is a data
 * change (upload + register slug), never a rebuild.
 */
import crypto from "crypto";
import { getCurrentDayExercises, getYoutubeLinkForExercise } from "./programme";
import { getExerciseGifUrl } from "./exercise-media";

export type ViewerCard = {
  name: string;
  sets: string;
  gifUrl: string | null;
  videoUrl: string | null;
  alt: string; // the "no machine / can't do it" alternative, one line
};

// ── Signed token so a viewer link identifies the client without exposing the raw
// user id or requiring a login. Only ever gates workout GIFs/videos (no PII), but a
// signature stops anyone enumerating other clients' plans by guessing ids. Reuses the
// dashboard secret so there is no new secret to provision.
function tokenSecret(): string {
  return process.env.COACH_DASHBOARD_KEY || "";
}

export function signWorkoutToken(userId: string): string | null {
  const secret = tokenSecret();
  if (!secret || !userId) return null;
  const sig = crypto.createHmac("sha256", secret).update(userId).digest("hex").slice(0, 24);
  return `${Buffer.from(userId).toString("base64url")}.${sig}`;
}

export function verifyWorkoutToken(token: string): string | null {
  const secret = tokenSecret();
  if (!secret || !token || !token.includes(".")) return null;
  const [b64, sig] = token.split(".");
  let userId: string;
  try { userId = Buffer.from(b64, "base64url").toString("utf8"); } catch { return null; }
  if (!userId) return null;
  const expected = crypto.createHmac("sha256", secret).update(userId).digest("hex").slice(0, 24);
  // constant-time compare — both hex strings of equal length
  if (sig.length !== expected.length) return null;
  if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
  return userId;
}

export function buildWorkoutViewerUrl(userId: string): string | null {
  const token = signWorkoutToken(userId);
  if (!token) return null;
  const base = (process.env.APP_URL || "").replace(/\/$/, "");
  if (!base) return null;
  return `${base}/w/${token}`;
}

/**
 * Pure: turn the user's real current-day exercises into viewer cards (name, sets, the
 * demo media, the alternative). Returns null for walk-only clients (no exercises to
 * show). No DB, no network — unit-tested so the card shape never silently drifts.
 */
export function buildViewerCards(user: any): { label: string; week: number; cards: ViewerCard[] } | null {
  const day = getCurrentDayExercises(user);
  if (!day || day.exercises.length === 0) return null;
  const cards: ViewerCard[] = day.exercises.map((ex) => ({
    name: ex.name,
    sets: ex.setsDisplay,
    gifUrl: getExerciseGifUrl(ex.name),
    videoUrl: getYoutubeLinkForExercise(ex.name) || null,
    alt: (ex.modification || "").trim(),
  }));
  return { label: day.label, week: user.programmeWeek || 1, cards };
}

function esc(s: string): string {
  return String(s || "").replace(/[&<>"']/g, (c) => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c] as string
  ));
}

/**
 * Self-contained clean swipe page. One full-screen card per exercise, horizontal
 * scroll-snap so it slides. Deliberately minimal text — name, sets, one media action,
 * a small alternative line. No branding clutter, no paragraphs to read.
 */
export function renderWorkoutViewerHtml(
  data: { label: string; week: number; cards: ViewerCard[] },
  firstName: string,
): string {
  const { label, week, cards } = data;
  const cardsHtml = cards.map((c, i) => {
    const media = c.gifUrl
      ? `<img class="gif" src="${esc(c.gifUrl)}" alt="${esc(c.name)} demo" loading="lazy">`
      : c.videoUrl
        ? `<a class="watch" href="${esc(c.videoUrl)}" target="_blank" rel="noopener">▶ Watch the move</a>`
        : `<div class="nomedia">Demo coming soon</div>`;
    const alt = c.alt ? `<div class="alt">No machine? ${esc(c.alt)}</div>` : "";
    return `<section class="card">
      <div class="num">${i + 1} / ${cards.length}</div>
      <h1>${esc(c.name)}</h1>
      <div class="sets">${esc(c.sets)}</div>
      <div class="media">${media}</div>
      ${alt}
    </section>`;
  }).join("");
  const dots = cards.map((_, i) => `<span class="dot${i === 0 ? " on" : ""}" data-i="${i}"></span>`).join("");

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex">
<title>${esc(firstName ? firstName + "'s" : "Your")} workout</title>
<style>
  :root { color-scheme: dark; }
  * { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }
  body { background:#0c0d10; color:#fff; font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif; overflow:hidden; }
  header { position:fixed; top:0; left:0; right:0; z-index:5; padding:14px 18px calc(14px + env(safe-area-inset-top)); text-align:center; font-size:13px; letter-spacing:.04em; text-transform:uppercase; color:#9aa0aa; background:linear-gradient(#0c0d10ee,#0c0d1000); }
  .rail { display:flex; height:100vh; height:100dvh; overflow-x:auto; scroll-snap-type:x mandatory; scrollbar-width:none; }
  .rail::-webkit-scrollbar { display:none; }
  .card { min-width:100vw; height:100dvh; scroll-snap-align:center; display:flex; flex-direction:column; align-items:center; justify-content:center; padding:64px 24px 96px; text-align:center; gap:16px; }
  .num { font-size:13px; color:#6b7280; letter-spacing:.1em; }
  h1 { font-size:30px; line-height:1.15; font-weight:700; max-width:16ch; }
  .sets { font-size:19px; color:#22c55e; font-weight:600; }
  .media { margin:8px 0; width:100%; max-width:420px; display:flex; align-items:center; justify-content:center; }
  .gif { width:100%; border-radius:18px; }
  .watch { display:inline-block; padding:16px 30px; border-radius:999px; background:#22c55e; color:#04140a; font-weight:700; font-size:18px; text-decoration:none; }
  .nomedia { color:#6b7280; font-size:15px; padding:28px; }
  .alt { font-size:14px; color:#9aa0aa; max-width:26ch; }
  footer { position:fixed; bottom:0; left:0; right:0; z-index:5; display:flex; flex-direction:column; align-items:center; gap:10px; padding:16px 0 calc(20px + env(safe-area-inset-bottom)); background:linear-gradient(#0c0d1000,#0c0d10ee); }
  .dots { display:flex; gap:7px; }
  .dot { width:7px; height:7px; border-radius:50%; background:#3a3d44; transition:background .2s,transform .2s; }
  .dot.on { background:#22c55e; transform:scale(1.35); }
  .hint { font-size:12px; color:#6b7280; }
</style>
</head>
<body>
<header>Week ${week} · ${esc(label)}</header>
<div class="rail" id="rail">${cardsHtml}</div>
<footer>
  <div class="dots" id="dots">${dots}</div>
  <div class="hint">swipe →</div>
</footer>
<script>
  var rail = document.getElementById('rail');
  var dots = [].slice.call(document.querySelectorAll('.dot'));
  var hint = document.querySelector('.hint');
  rail.addEventListener('scroll', function () {
    var i = Math.round(rail.scrollLeft / rail.clientWidth);
    dots.forEach(function (d, j) { d.classList.toggle('on', j === i); });
    if (hint) hint.style.opacity = i === 0 ? '1' : '0';
  }, { passive: true });
  dots.forEach(function (d) {
    d.addEventListener('click', function () {
      rail.scrollTo({ left: (+d.dataset.i) * rail.clientWidth, behavior: 'smooth' });
    });
  });
</script>
</body>
</html>`;
}

// ── A manual client's own link (#k-<code>): which codes exist, how her week is summed up, how a photo read is checked ──
export function codesFromClientsJs(src: string): Set<string> {
  const out = new Set<string>();
  for (const m of src.matchAll(/"?([a-z0-9]{6,12})"?\s*:\s*\{/g)) out.add(m[1]);
  return out;
}

export type LogRow = { day: string; kind: string; num: number | null; info: any };

export function weekSummary(rows: LogRow[], today: string) {
  const days: string[] = [];
  const t = Date.parse(today + "T00:00:00Z");
  for (let i = 6; i >= 0; i--) days.push(new Date(t - i * 86_400_000).toISOString().slice(0, 10));
  const consent = rows.some(r => r.kind === "consent");
  const byDay = days.map(day => {
    const r = rows.filter(x => x.day === day);
    const steps = r.filter(x => x.kind === "steps").map(x => Number(x.num)).filter(n => n > 0);
    const weights = r.filter(x => x.kind === "weight").map(x => Number(x.num)).filter(n => n > 0);
    return {
      day,
      steps: steps.length ? Math.max(...steps) : null,
      weight: weights.length ? weights[weights.length - 1] : null,
      trained: r.some(x => x.kind === "trained"),
      meals: r.filter(x => x.kind === "meal").map(x => x.info),
    };
  });
  const stepDays = byDay.filter(d => d.steps != null);
  const avgSteps = stepDays.length ? Math.round(stepDays.reduce((s, d) => s + (d.steps as number), 0) / stepDays.length) : null;
  const weights = rows.filter(r => r.kind === "weight" && Number(r.num) > 0).map(r => ({ day: r.day, kg: Number(r.num) }));
  const meals = byDay.flatMap(d => d.meals);
  const noProtein = meals.filter(m => m && m.protein === false).length;
  const noVeg = meals.filter(m => m && m.veg === false).length;
  const tips: string[] = [];
  if (meals.length >= 3 && noProtein / meals.length >= 0.4) tips.push(`${noProtein} of your ${meals.length} meals had no protein. Add eggs, chicken, tuna, beef, beans or maas.`);
  if (meals.length >= 3 && noVeg / meals.length >= 0.5) tips.push(`${noVeg} of your ${meals.length} meals had no veg. Half the plate veg: spinach, cabbage, chakalaka, salad.`);
  return { consent, days: byDay, avgSteps, sessions: byDay.filter(d => d.trained).length, weights: weights.slice(-6), meals: meals.length, tips };
}

export function cleanPhotoRead(x: any) {
  const type = ["food", "steps", "scale"].includes(x?.type) ? x.type : "other";
  const steps = Number(x?.steps), weight = Number(x?.weight);
  return {
    type,
    steps: type === "steps" && steps > 0 && steps < 100_000 ? Math.round(steps) : null,
    weight: type === "scale" && weight > 25 && weight < 300 ? Math.round(weight * 10) / 10 : null,
    food: type === "food" ? String(x?.food || "").slice(0, 160) : "",
    protein: type === "food" ? x?.protein === true : null,
    veg: type === "food" ? x?.veg === true : null,
    tip: type === "food" ? String(x?.tip || "").slice(0, 160) : "",
  };
}

export type AskTurn = { q: string; a: string };

export function askGate(text: string, isCrisis: (m: string) => boolean, escalate: (m: string) => { should: boolean; reason: string }, crisis: () => string): { reply: string; to: "crisis" | "koketso" } | null {
  const m = String(text || "").toLowerCase();
  if (!m.trim()) return null;
  if (isCrisis(m)) return { reply: crisis(), to: "crisis" };
  const e = escalate(m);
  if (e.should && !/billing|cancel/i.test(e.reason)) return { reply: "This one's for Koketso himself 🙏 Message him on WhatsApp and he'll sort it out with you.", to: "koketso" };
  return null;
}

export function askSystem(base: string, plan: string, history: AskTurn[]): string {
  const told = history.length ? history.map(h => `She asked: ${h.q.slice(0, 300)}\nWe answered: ${h.a.slice(0, 300)}`).join("\n\n") : "Nothing yet.";
  return `${base}

ON HER KAMLIFE PAGE (this overrides anything above where they differ):
- She is a paying KamLife client asking on her private KamLife page. Her coach is Koketso; you answer for KamLife. Never claim to be Koketso.
- Answer her question first, directly, then stop. Short lines a person reads on a phone. Plain text, no markdown headers, no tables. Lists only when she asks for a plan, ideas or a shopping list.
- Everything you give is a SUGGESTION built from the food she eats. Say it the way a coach would ("try", "you could", "if you like it better, swap it for…"). Never rules, never shame.
- She can ask ANYTHING about her journey, not only food: what to buy and where, cheap swaps, specials, her training (machine taken, swap an exercise, missed a session, sore, how heavy), steps and walking, water, sleep, drinks and alcohol, braais, parties, December holidays, travel, eating out, cravings, a bad week. Answer every one of them as her coach would.
- Shopping: say what to buy, the size, roughly what it costs, and which shop is usually cheapest for it (Shoprite, Checkers, Pick n Pay, Boxer, Spar, Woolies, Makro). Prices are rough and change, so say "about". Never invent a current special: tell her where to see this week's specials (Checkers Sixty60 and Xtra Savings, Pick n Pay Smart Shopper, Shoprite Xtra Savings) and what to look out for on them.
- Training: use HER programme below. A machine taken or missing: give another version of the same move. Missed a session: tell her exactly which day to do next this week. Never change her programme itself; that's Koketso's call.
- Build from HER food first: what she told us below and her plan. Only bring in a new food when she asks or her own food can't do the job, and then cheap, normal South African food from Shoprite, Checkers, Pick n Pay, Spar or Woolies.
- Portions by hand (palm of protein, fist of carbs, half the plate veg, a thumb of fat), not calorie counting.
- Takeaways: name what to order at the real South African chain she names (KFC, Nando's, Steers, Chicken Licken, Debonairs, Spur, Wimpy, McDonald's…), and what to skip.
- A photo: say plainly what you see, what's good about it, and the ONE change that helps most.
- Never call KamLife or yourself a dietitian, nutritionist, diet or nutrition coach, and never call it a diet, meal plan or eating plan: these are "food ideas" and general healthy-eating suggestions. Never diagnose, prescribe, or tailor food to treat a condition (diabetes, blood pressure, PCOS, kidney disease, pregnancy, weight-loss medication): send those to Koketso and her doctor or a registered dietitian.
- "Food ideas for my week" (or "Build my plan") and she hasn't told us her food yet: ask, in one message, what she eats on a normal day, what she cooks, which takeaways she buys, where she shops, what time she eats dinner and what she won't eat. Once she has told us, give her week: breakfasts, lunches, 5 dinners from her own cooking, snacks, and a shopping list.
- Pain, injury, pregnancy, medication, a health condition, or anything about not eating: tell her kindly that this one is for Koketso and to message him on WhatsApp. Don't advise.
- NEVER answer with only a question. When we don't know her food yet, give a full, useful answer for a typical South African woman on a budget (real items, sizes, rough prices, which shop), then ask at most one question at the end so the next answer is more hers.
- At most one question at the end, only when her answer would change the advice.

HER PLAN AND PROGRAMME ON THIS PAGE:
${plan || "No plan yet."}

WHAT SHE HAS TOLD US BEFORE (oldest first):
${told}`;
}

// ── Beta (founder, 10 Dec): only links flagged "b": 1 in clients.js get the self-building food plan, the daily target,
// menu and label snaps and the coach view. Every other link stays exactly as it is.
export function betaCodesFromClientsJs(src: string): Set<string> {
  const out = new Set<string>();
  for (const m of src.matchAll(/"?([a-z0-9]{6,12})"?\s*:\s*\{[^}]*"b"\s*:\s*1\b/g)) out.add(m[1]);
  return out;
}

export type About = Record<string, string | string[] | number | null | undefined>;
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const str = (x: any, n = 160) => String(x ?? "").replace(/\s+/g, " ").trim().slice(0, n);
const pairs = (x: any, n: number) => (Array.isArray(x) ? x : []).map((p: any) => Array.isArray(p) ? [str(p[0], 80), str(p[1])] : [str(p?.a ?? p?.name ?? p), str(p?.b ?? p?.why ?? "")]).filter((p: string[]) => p[0]).slice(0, n);
const list = (x: any, n: number, len = 160) => (Array.isArray(x) ? x : []).map((s: any) => str(s, len)).filter(Boolean).slice(0, n);
const answer = (a: About, k: string) => { const v = a?.[k]; return (Array.isArray(v) ? v.join(", ") : String(v ?? "")).slice(0, 400); };

/** Her answers from the build flow, kept to known keys and short values. */
export function cleanAbout(x: any): About {
  const out: About = {};
  for (const k of ["eat", "cook", "takeaway", "shop", "dinner", "wont", "health", "sex", "goal", "age", "weight", "height", "days"]) {
    const v = x?.[k];
    if (Array.isArray(v)) out[k] = v.map(s => str(s, 60)).filter(Boolean).slice(0, 20);
    else if (typeof v === "number" && isFinite(v)) out[k] = v;
    else if (v != null && v !== "") out[k] = str(v, 400);
  }
  return out;
}

/** The health answers that stop the self-built plan and the target: Koketso handles these himself. */
export function healthStop(a: About): boolean {
  const h = Array.isArray(a?.health) ? a.health : [];
  return h.some(x => x && x !== "none");
}

export function planPrompt(a: About, asked: string[]): string {
  const prompt = `You build a KamLife food guide for a South African coaching client, from HER own food. Reply with JSON only, exactly this shape:
{"lead":"one line","heard":["4 to 6 lines, each something she told us, in her words, said back to her as 'You ...'"],
"big3":[["short headline","one line why"],["",""],["",""]],
"plate":["A palm of protein 🍗","A fist of carbs 🍚","Half the plate veg 🥦","one more plate line that fits her"],
"dinners":[{"name":"a dinner she already cooks, made better","time":"e.g. 25 min","why":"one line","how":["4 short steps"],"tip":"one line"}] (exactly 5),
"week":[["Monday","dinner"],["Tuesday",""],["Wednesday",""],["Thursday",""],["Friday",""],["Saturday",""],["Sunday",""]],
"lunch":"one line","breakfast":[["what","one line"]] (2 or 3),"swaps":[["what she has now","the better swap"]] (4 to 6),
"snacks":{"yes":"good snacks","care":"careful with","later":"weekends only"},"move":["2 or 3 lines"],
"shop":[["Protein",["items"]],["Veg",[]],["Carbs",[]],["Dairy & fruit",[]],["Extras",[]]]}

Koketso's rules:
- Build from HER food first: the foods she eats, the meals she cooks, her takeaways and her shop. New foods only where hers can't do the job, and then cheap, normal South African food.
- The plate: a palm of protein, a fist of carbs, half the plate veg, cooking spray instead of oil. Portions by hand, never calories.
- Dinner earlier where she eats late. Her takeaway stays, once a week on a night she picks, with what to order at that chain. Sugary drinks out: water or a zero drink.
- Never include anything she won't eat.
- 5 dinners from her own cooking, made better, each with 4 short steps and a tip. The week uses those dinners, a cook day and her one takeaway night.
- Lunch: leftovers or something easy from her food. Shopping list grouped as above, things she can find at her shop.
- move: a 30 min walk after every training session, and a short walk after dinner. No step numbers.
- Everything is a suggestion. Plain, warm, short lines a person reads on a phone. Use "you". Never say diet, meal plan, eating plan, dietitian, nutritionist or nutrition coach, and never treat a health condition.

What she told us:
Normal day: ${answer(a, "eat")}
She cooks: ${answer(a, "cook")}
Takeaways: ${answer(a, "takeaway")}
She shops at: ${answer(a, "shop")}
Dinner time: ${answer(a, "dinner")}
She won't eat: ${answer(a, "wont") || "nothing named"}
${asked.length ? `\nWhat she has asked us since (use it):\n${asked.map(q => "- " + q.slice(0, 200)).join("\n")}` : ""}`;
  return prompt;
}

/** The model's plan, cleaned into the exact shape my.js renders, so a bad answer can never break her page. */
export function cleanPlan(x: any): any | null {
  if (!x || typeof x !== "object") return null;
  const dinners = (Array.isArray(x.dinners) ? x.dinners : []).map((d: any) => ({ name: str(d?.name, 60), time: str(d?.time, 40), why: str(d?.why), how: list(d?.how, 6), tip: str(d?.tip) })).filter((d: any) => d.name && d.how.length).slice(0, 5);
  const week = DAYS.map((d, i) => { const w = Array.isArray(x.week) ? x.week.find((r: any) => Array.isArray(r) && str(r[0]).toLowerCase() === d.toLowerCase()) || x.week[i] : null; return [d, str(Array.isArray(w) ? w[1] : w, 120)]; });
  const shop = (Array.isArray(x.shop) ? x.shop : []).map((g: any) => [str(g?.[0], 30), list(g?.[1], 14, 50)]).filter((g: any) => g[0] && g[1].length).slice(0, 6);
  const plan = {
    lead: str(x.lead) || "Everything here comes from what YOU told us you eat and cook 👌",
    note: "These are SUGGESTIONS, not rules. Swap anything for food you like better, just keep the plate: protein, a little carbs, lots of veg. Not sure about something? Ask below, or message Koketso.",
    heard: list(x.heard, 6), big3: pairs(x.big3, 3), plate: list(x.plate, 5, 40), dinners, week,
    lunch: str(x.lunch), breakfast: pairs(x.breakfast, 3), swaps: pairs(x.swaps, 6),
    snacks: { yes: str(x.snacks?.yes), care: str(x.snacks?.care), later: str(x.snacks?.later) },
    move: list(x.move, 3), shop,
  };
  if (dinners.length < 5 || plan.big3.length < 3 || !shop.length || !plan.heard.length || week.some(w => !w[1])) return null;
  return JSON.parse(JSON.stringify(plan).replace(/\b(?:meal|eating) plans?\b/gi, "food ideas").replace(/\bdiet(?:s|itians?)?\b(?! ?(?:coke|sprite|fanta|cream soda|drink))|\bnutrition(?:ist)?s?(?: coach)?\b/gi, "food"));
}
