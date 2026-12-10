/**
 * WORKOUT VIEWER ROUTE — GET /w/:token
 *
 * Serves the frictionless swipe-through page of today's exercises. The token is a
 * signed reference to the client (see server/workout-viewer.ts); no login, no PII —
 * it only ever renders the client's own prescribed workout, server-rendered from the
 * same source of truth the WhatsApp message uses, so it can never drift from the plan.
 */
import express, { type Express } from "express";
import { db } from "../db";
import { users } from "../../shared/schema";
import { eq, sql } from "drizzle-orm";
import { verifyWorkoutToken, buildViewerCards, renderWorkoutViewerHtml, codesFromClientsJs, betaCodesFromClientsJs, planPrompt, cleanPlan, cleanAbout, healthStop, type About, weekSummary, cleanPhotoRead, askGate, askSystem, type LogRow, type AskTurn } from "../workout-viewer";
import { COACH_K_SYSTEM } from "../coach-prompt";
import { isCrisisMessage, crisisReply } from "../crisis-reply";
import { detectEscalation } from "../safety-detection";
import fs from "fs";
import path from "path";
import OpenAI from "openai";
import { metered } from "../gpt";
import { MODEL } from "../ai-offline";
import { sastDayKey } from "../sast";

export function registerWorkoutViewerRoutes(app: Express): void {
  app.get("/w/:token", async (req: any, res: any) => {
    const userId = verifyWorkoutToken(String(req.params.token || ""));
    if (!userId) return res.status(404).send("<h1>Link expired or invalid</h1>");

    try {
      const rows = await db.select().from(users).where(eq(users.id, userId)).limit(1);
      const user = rows[0];
      if (!user) return res.status(404).send("<h1>Link expired or invalid</h1>");

      const data = buildViewerCards(user);
      if (!data) {
        return res
          .status(200)
          .send("<h1 style='font-family:sans-serif;padding:40px'>No gym exercises today — you're on steps and food. 💪</h1>");
      }

      const firstName = (user.name || "").split(" ")[0] || "";
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      // private: the page is per-client; never let a shared cache serve it to another
      res.setHeader("Cache-Control", "private, max-age=300");
      return res.status(200).send(renderWorkoutViewerHtml(data, firstName));
    } catch (e: any) {
      console.error("[WORKOUT_VIEWER] render failed:", e?.message || e);
      return res.status(500).send("<h1>Something went wrong — open your workout in WhatsApp.</h1>");
    }
  });
}

const openai = metered(new OpenAI({ apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY || process.env.OPENAI_API_KEY || "sk-missing-key" }), "my-kamlife");

let cache = { at: 0, codes: new Set<string>(), beta: new Set<string>() };
function knownCodes(): Set<string> {
  if (Date.now() - cache.at < 60_000) return cache.codes;
  for (const p of [path.resolve(__dirname, "public", "plan", "clients.js"), path.resolve(process.cwd(), "client", "public", "plan", "clients.js")]) {
    try { const src = fs.readFileSync(p, "utf8"); cache = { at: Date.now(), codes: codesFromClientsJs(src), beta: betaCodesFromClientsJs(src) }; return cache.codes; } catch {}
  }
  return cache.codes;
}
const isBeta = (code: string) => knownCodes().has(code) && cache.beta.has(code);

const perDay = new Map<string, number>();
function allow(code: string, kind: string, max: number): boolean {
  const k = `${code}|${kind}|${new Date().toISOString().slice(0, 10)}`;
  const n = (perDay.get(k) || 0) + 1; perDay.set(k, n);
  if (perDay.size > 20_000) perDay.clear();
  return n <= max;
}

const todaySA = () => sastDayKey();

async function save(code: string, kind: string, num: number | null, info: any = null) {
  await db.execute(sql`INSERT INTO my_logs (code, day, kind, num, info) VALUES (${code}, ${todaySA()}::date, ${kind}, ${num}, ${info ? JSON.stringify(info) : null}::jsonb)`);
}

async function consented(code: string) {
  const r: any = await db.execute(sql`SELECT 1 FROM my_logs WHERE code = ${code} AND kind = 'consent' LIMIT 1`);
  return (r.rows ?? r).length > 0;
}

const PHOTO_PROMPT = `You read one photo a South African fitness-coaching client logged. Reply with JSON only:
{"type":"food"|"steps"|"scale"|"other","steps":number|null,"weight":number|null,"food":"what is on the plate, plain SA words","protein":true|false,"veg":true|false,"tip":"one short kind tip, or empty"}
- steps: a phone or watch screenshot with today's step count; give that number.
- scale: a bathroom scale; give the kg shown.
- food: a meal, snack or drink. protein = a palm of meat, chicken, fish, eggs, beans, maas or similar is there. veg = vegetables or salad are there. tip: one line in portions, never calories, never shaming (e.g. "Add an egg or two for protein", "Half the plate veg next time"). Empty when the plate is good.`;

export function registerMyKamlifeRoutes(app: Express) {
  const valid = (code: string) => /^[a-z0-9]{6,12}$/.test(code) && knownCodes().has(code);

  app.get("/api/my/:code", async (req, res) => {
    const code = String(req.params.code);
    if (!valid(code)) return res.status(404).json({ error: "unknown" });
    try {
      const r: any = await db.execute(sql`SELECT to_char(day, 'YYYY-MM-DD') AS day, kind, num, info FROM my_logs WHERE code = ${code} AND (day >= (NOW() AT TIME ZONE 'Africa/Johannesburg')::date - 6 OR kind IN ('consent','weight')) ORDER BY created_at`);
      const rows: LogRow[] = (r.rows ?? r).map((x: any) => ({ day: x.day, kind: x.kind, num: x.num == null ? null : Number(x.num), info: x.info }));
      res.json(weekSummary(rows, todaySA()));
    } catch (e: any) { console.error("[MY]", e?.message); res.status(500).json({ error: "failed" }); }
  });

  app.post("/api/my/:code/log", async (req, res) => {
    const code = String(req.params.code), kind = String(req.body?.kind || "");
    if (!valid(code)) return res.status(404).json({ error: "unknown" });
    if (!["consent", "steps", "weight", "trained"].includes(kind)) return res.status(400).json({ error: "kind" });
    if (!allow(code, kind, 30)) return res.status(429).json({ error: "slow down" });
    if (kind !== "consent" && !(await consented(code))) return res.status(403).json({ error: "consent" });
    const n = Number(req.body?.value);
    if (kind === "steps" && !(n > 0 && n < 100_000)) return res.status(400).json({ error: "steps" });
    if (kind === "weight" && !(n > 25 && n < 300)) return res.status(400).json({ error: "weight" });
    try { await save(code, kind, kind === "steps" ? Math.round(n) : kind === "weight" ? Math.round(n * 10) / 10 : null); res.json({ ok: true }); }
    catch (e: any) { console.error("[MY]", e?.message); res.status(500).json({ error: "failed" }); }
  });

  app.post("/api/my/:code/photo", express.raw({ type: ["image/jpeg", "image/png", "image/webp"], limit: "3mb" }), async (req, res) => {
    const code = String(req.params.code);
    if (!valid(code)) return res.status(404).json({ error: "unknown" });
    if (!Buffer.isBuffer(req.body) || req.body.length < 1000) return res.status(400).json({ error: "image" });
    if (!allow(code, "photo", 15)) return res.status(429).json({ error: "slow down" });
    if (!(await consented(code))) return res.status(403).json({ error: "consent" });
    try {
      const r = await openai.chat.completions.create({
        model: MODEL.visionLight, max_tokens: 200, temperature: 0, response_format: { type: "json_object" },
        messages: [{ role: "system", content: PHOTO_PROMPT }, { role: "user", content: [{ type: "image_url", image_url: { url: `data:${req.headers["content-type"]};base64,${req.body.toString("base64")}`, detail: "low" } }] }],
      });
      const read = cleanPhotoRead(JSON.parse(r.choices[0]?.message?.content || "{}"));
      if (read.type === "steps" && read.steps) await save(code, "steps", read.steps);
      else if (read.type === "scale" && read.weight) await save(code, "weight", read.weight);
      else if (read.type === "food") await save(code, "meal", null, { food: read.food, protein: read.protein, veg: read.veg, tip: read.tip, at: new Date().toISOString() });
      res.json(read);
    } catch (e: any) { console.error("[MY photo]", e?.message); res.status(502).json({ error: "couldn't read" }); }
  });
  app.get("/api/my/:code/asks", async (req, res) => {
    const code = String(req.params.code);
    if (!valid(code)) return res.status(404).json({ error: "unknown" });
    try { res.json({ consent: await consented(code), asks: await asks(code, 20) }); }
    catch (e: any) { console.error("[MY asks]", e?.message); res.status(500).json({ error: "failed" }); }
  });

  app.post("/api/my/:code/ask", express.raw({ type: ["image/jpeg", "image/png", "image/webp"], limit: "3mb" }), async (req, res) => {
    const code = String(req.params.code);
    if (!valid(code)) return res.status(404).json({ error: "unknown" });
    const img = Buffer.isBuffer(req.body) && req.body.length > 1000 ? req.body : null;
    let q = "";
    try { q = img ? decodeURIComponent(String(req.headers["x-q"] || "")) : String(req.body?.text || ""); } catch {}
    q = q.trim().slice(0, 800);
    if (!q && !img) return res.status(400).json({ error: "empty" });
    if (!allow(code, "ask", 40)) return res.status(429).json({ error: "slow down" });
    if (!(await consented(code))) return res.status(403).json({ error: "consent" });
    const gate = askGate(q, isCrisisMessage, detectEscalation, () => crisisReply(""));
    if (gate) { await save(code, "ask", null, { q, a: gate.reply, to: gate.to, img: !!img }).catch(() => {}); return res.json({ answer: gate.reply, to: gate.to }); }
    try {
      const history = await asks(code, 12);
      const user: any = img
        ? [{ type: "text", text: q || "Is this OK?" }, { type: "image_url", image_url: { url: `data:${req.headers["content-type"]};base64,${img.toString("base64")}`, detail: "low" } }]
        : q;
      const r = await openai.chat.completions.create({
        model: img ? MODEL.visionLight : MODEL.compose, max_tokens: 700, temperature: 0.5,
        messages: [{ role: "system", content: askSystem(COACH_K_SYSTEM, await betaPlan(code), history.filter(h => !(h.a.trim().endsWith("?") && !h.a.includes("\n")))) }, { role: "user", content: user }, { role: "system", content: ANSWER_NOW }],
      });
      const answer = String(r.choices[0]?.message?.content || "").trim();
      if (!answer) return res.status(502).json({ error: "no answer" });
      await save(code, "ask", null, { q: q || "📸 photo", a: answer, img: !!img });
      res.json({ answer });
    } catch (e: any) { console.error("[MY ask]", e?.message); res.status(502).json({ error: "couldn't answer" }); }
  });
  registerMyBetaRoutes(app);
}

async function latest(code: string, kind: string): Promise<any | null> {
  const r: any = await db.execute(sql`SELECT info FROM my_logs WHERE code = ${code} AND kind = ${kind} ORDER BY created_at DESC LIMIT 1`);
  return (r.rows ?? r)[0]?.info ?? null;
}

async function buildPlan(code: string, about: About): Promise<any | null> {
  const asked = (await asks(code, 20)).map(t => t.q).filter(q => q && !q.startsWith("📸"));
  for (let i = 0; i < 2; i++) {
    const r = await openai.chat.completions.create({
      model: MODEL.compose, max_tokens: 2600, temperature: 0.6, response_format: { type: "json_object" },
      messages: [{ role: "system", content: planPrompt(about, asked) }, { role: "user", content: "Build her food guide now." }],
    });
    let raw: any = null; try { raw = JSON.parse(r.choices[0]?.message?.content || "{}"); } catch {}
    const plan = cleanPlan(raw);
    if (plan) return plan;
  }
  return null;
}

/** Beta only: her self-built food plan. 404 for every link without the beta flag, so other clients see nothing new. */
function registerMyBetaRoutes(app: Express) {
  app.get("/api/my/:code/beta", async (req, res) => {
    const code = String(req.params.code);
    if (!isBeta(code)) return res.status(404).json({ error: "unknown" });
    try { res.json({ consent: await consented(code), about: await latest(code, "about"), plan: await latest(code, "plan") }); }
    catch (e: any) { console.error("[MY beta]", e?.message); res.status(500).json({ error: "failed" }); }
  });

  app.post("/api/my/:code/build", async (req, res) => {
    const code = String(req.params.code);
    if (!isBeta(code)) return res.status(404).json({ error: "unknown" });
    if (!(await consented(code))) return res.status(403).json({ error: "consent" });
    if (!allow(code, "build", 4)) return res.status(429).json({ error: "slow down" });
    const given = req.body?.about && typeof req.body.about === "object" ? req.body.about : null;
    const about: About | null = given ? cleanAbout(given) : await latest(code, "about");
    if (!about) return res.status(400).json({ error: "answers" });
    try {
      if (given) await save(code, "about", null, about);
      if (healthStop(about)) return res.json({ to: "koketso" });
      const plan = await buildPlan(code, about);
      if (!plan) return res.status(502).json({ error: "couldn't build" });
      await save(code, "plan", null, plan);
      res.json({ plan });
    } catch (e: any) { console.error("[MY build]", e?.message); res.status(502).json({ error: "couldn't build" }); }
  });
}

const ANSWER_NOW = "Answer her message now, fully, in this one reply. Do not ask her for information first and do not run onboarding. If you don't know her food yet, assume a typical South African woman on a budget and give real items, amounts, rough prices and the shop. One short question at the very end is allowed, never only a question.";

async function asks(code: string, n: number): Promise<AskTurn[]> {
  const r: any = await db.execute(sql`SELECT info FROM my_logs WHERE code = ${code} AND kind = 'ask' ORDER BY created_at DESC LIMIT ${n}`);
  return (r.rows ?? r).map((x: any) => ({ q: String(x.info?.q || ""), a: String(x.info?.a || "") })).reverse();
}

async function betaPlan(code: string): Promise<string> {
  const base = planFor(code);
  if (!isBeta(code) || base.includes("Food plan:")) return base;
  const plan = await latest(code, "plan").catch(() => null);
  return [plan ? `Food plan: ${JSON.stringify(plan)}` : "", base].filter(Boolean).join("\n\n");
}

function planFor(code: string): string {
  for (const dir of [path.resolve(__dirname, "public", "plan"), path.resolve(process.cwd(), "client", "public", "plan")]) {
    try {
      const w: any = {};
      for (const f of ["programmes.js", "clients.js", "food.js", "specials.js"]) new Function("window", fs.readFileSync(path.join(dir, f), "utf8"))(w);
      const c = w.KAMLIFE_CLIENTS?.[code], food = w.KAMLIFE_FOOD?.[code];
      const [kit, n, sex] = String(c?.p || "").split("-");
      let key = c?.p || "";
      if (["gym", "db", "multi", "trojan"].includes(kit) && ["2", "4"].includes(n) && new Date().getMonth() === 11) key = w.KAMLIFE_PROGRAMMES?.[`${kit}-3-${sex}`] ? `${kit}-3-${sex}` : `${kit}-3`;
      const prog = w.KAMLIFE_PROGRAMMES?.[key] || "";
      const sp = w.KAMLIFE_SPECIALS;
      return [food ? `Food plan: ${JSON.stringify(food)}` : "", sp && (sp.food?.length || sp.kit?.length) ? `Specials we checked for the week of ${sp.week}, the ONLY specials you may name: ${JSON.stringify({ food: sp.food, kit: sp.kit })}` : "", prog ? `Training programme:\n${prog.split("\n").filter((l: string) => !l.trim().startsWith("https://")).join("\n")}` : ""].filter(Boolean).join("\n\n");
    } catch {}
  }
  return "";
}
