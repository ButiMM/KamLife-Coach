/**
 * WORKOUT VIEWER ROUTE — GET /w/:token
 *
 * Serves the frictionless swipe-through page of today's exercises. The token is a
 * signed reference to the client (see server/workout-viewer.ts); no login, no PII —
 * it only ever renders the client's own prescribed workout, server-rendered from the
 * same source of truth the WhatsApp message uses, so it can never drift from the plan.
 */
import express, { type Express, type Request, type Response } from "express";
import { db } from "../db";
import { users } from "../../shared/schema";
import { eq, sql } from "drizzle-orm";
import { verifyWorkoutToken, buildViewerCards, renderWorkoutViewerHtml, codesFromClientsJs, weekSummary, cleanPhotoRead, askGate, askSystem, cleanKeep, chatText, cleanCfg, cleanAbout, cleanRead, isMadeLink, linkKey, newLinkCode, okCoachToken, okLinkKey, readPrompt, type ChatLine, type LogRow, type AskTurn, isPin, pinSign, okPin, MAX_TRIES } from "../workout-viewer";
import { COACH_K_SYSTEM } from "../coach-prompt";
import { isCrisisMessage, crisisReply } from "../crisis-reply";
import { detectEscalation } from "../safety-detection";
import fs from "fs";
import path from "path";
import OpenAI, { toFile } from "openai";
import { scribeTranscribe } from "../elevenlabs";
import { stripKnownNoSpeechMarkers } from "../understanding/sa-transcript";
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

let cache = { at: 0, codes: new Set<string>() };
function knownCodes(): Set<string> {
  if (Date.now() - cache.at < 60_000) return cache.codes;
  for (const p of [path.resolve(__dirname, "public", "plan", "clients.js"), path.resolve(process.cwd(), "client", "public", "plan", "clients.js")]) {
    try { cache = { at: Date.now(), codes: codesFromClientsJs(fs.readFileSync(p, "utf8")) }; return cache.codes; } catch {}
  }
  return cache.codes;
}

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

async function consented(code: string, kind = "consent") {
  const r: any = await db.execute(sql`SELECT 1 FROM my_logs WHERE code = ${code} AND kind = ${kind} LIMIT 1`);
  return (r.rows ?? r).length > 0;
}

const PHOTO_PROMPT = `You read one photo a South African fitness-coaching client logged. Reply with JSON only:
{"type":"food"|"steps"|"scale"|"other","steps":number|null,"weight":number|null,"food":"what is on the plate, plain SA words","protein":true|false,"veg":true|false,"tip":"one short kind tip, or empty"}
- steps: a phone or watch screenshot with today's step count; give that number.
- scale: a bathroom scale; give the kg shown.
- food: a meal, snack or drink. protein = a palm of meat, chicken, fish, eggs, beans, maas or similar is there. veg = vegetables or salad are there. tip: one line in portions, never calories, never shaming (e.g. "Add an egg or two for protein", "Half the plate veg next time"). Empty when the plate is good.`;

const LOOK = `\n- In "food", name every food and drink you can see, separated by commas, only names (e.g. "pap, beef stew, cabbage, Coke"). Never describe people.`;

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
    if (!["consent", "look", "steps", "weight", "trained"].includes(kind)) return res.status(400).json({ error: "kind" });
    if (!allow(code, kind, 30)) return res.status(429).json({ error: "slow down" });
    if (kind !== "consent" && kind !== "look" && !(await consented(code))) return res.status(403).json({ error: "consent" });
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
    const look = req.query.look === "1"; // food only: name what's on the plate, save nothing
    if (!(await consented(code, look ? "look" : "consent"))) return res.status(403).json({ error: "consent" });
    try {
      const r = await openai.chat.completions.create({
        model: MODEL.visionLight, max_tokens: 200, temperature: 0, response_format: { type: "json_object" },
        messages: [{ role: "system", content: look ? PHOTO_PROMPT + LOOK : PHOTO_PROMPT }, { role: "user", content: [{ type: "image_url", image_url: { url: `data:${req.headers["content-type"]};base64,${req.body.toString("base64")}`, detail: "low" } }] }],
      });
      const read = cleanPhotoRead(JSON.parse(r.choices[0]?.message?.content || "{}"));
      if (look) return res.json(read);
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
        messages: [{ role: "system", content: askSystem(COACH_K_SYSTEM, planFor(code), history.filter(h => !(h.a.trim().endsWith("?") && !h.a.includes("\n")))) }, { role: "user", content: user }, { role: "system", content: ANSWER_NOW }],
      });
      const answer = String(r.choices[0]?.message?.content || "").trim();
      if (!answer) return res.status(502).json({ error: "no answer" });
      await save(code, "ask", null, { q: q || "📸 photo", a: answer, img: !!img });
      res.json({ answer });
    } catch (e: any) { console.error("[MY ask]", e?.message); res.status(502).json({ error: "couldn't answer" }); }
  });
}

const ANSWER_NOW = "Answer her message now, fully, in this one reply. Do not ask her for information first and do not run onboarding. If you don't know her food yet, assume a typical South African woman on a budget and give real items, amounts, rough prices and the shop. One short question at the very end is allowed, never only a question.";

async function asks(code: string, n: number): Promise<AskTurn[]> {
  const r: any = await db.execute(sql`SELECT info FROM my_logs WHERE code = ${code} AND kind = 'ask' ORDER BY created_at DESC LIMIT ${n}`);
  return (r.rows ?? r).map((x: any) => ({ q: String(x.info?.q || ""), a: String(x.info?.a || "") })).reverse();
}

function planFor(code: string): string {
  for (const dir of [path.resolve(__dirname, "public", "plan"), path.resolve(process.cwd(), "client", "public", "plan")]) {
    try {
      const w: any = {};
      for (const f of ["programmes.js", "clients.js", "food.js", "specials.js"]) new Function("window", fs.readFileSync(path.join(dir, f), "utf8"))(w);
      const c = w.KAMLIFE_CLIENTS?.[code], food = w.KAMLIFE_FOOD?.[code];
      const [kit, n, sex] = String(c?.p || "").split("-");
      let key = c?.p || "";
      if (["gym", "db", "multi", "trojan"].includes(kit) && ["2", "4"].includes(n) && c?.dec !== 4 && new Date().getMonth() === 11) key = w.KAMLIFE_PROGRAMMES?.[`${kit}-3-${sex}`] ? `${kit}-3-${sex}` : `${kit}-3`;
      const prog = w.KAMLIFE_PROGRAMMES?.[key] || "";
      const sp = w.KAMLIFE_SPECIALS;
      return [food ? `Food plan: ${JSON.stringify(food)}` : "", sp && (sp.food?.length || sp.kit?.length) ? `Specials we checked for the week of ${sp.week}, the ONLY specials you may name: ${JSON.stringify({ food: sp.food, kit: sp.kit })}` : "", prog ? `Training programme:\n${prog.split("\n").filter((l: string) => !l.trim().startsWith("https://")).join("\n")}` : ""].filter(Boolean).join("\n\n");
    } catch {}
  }
  return "";
}

export function registerLinkKeepRoutes(app: Express): void {
  const mine = (req: Request, res: Response): string | null => {
    const code = String(req.params.code);
    res.setHeader("Cache-Control", "no-store");
    if (/^[a-z0-9]{6,12}$/.test(code) && okLinkKey(code, String(req.headers["x-link-key"] || ""))) return code;
    res.status(403).json({ error: "key" }); return null;
  };
  const run = (f: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response) => {
    f(req, res).catch((e: any) => { console.error("[KEEP]", e?.message); if (!res.headersSent) res.status(500).json({ error: "failed" }); });
  };

  const rows = (r: any): any[] => r.rows ?? r;
  app.get("/api/my/:code/keep", run(async (req, res) => {
    const code = mine(req, res); if (!code) return;
    const x = rows(await db.execute(sql`UPDATE link_keep SET opened_at = COALESCE(opened_at, NOW()) WHERE code = ${code} RETURNING data, cfg, state, about, agreed_at, updated_at`))[0];
    if (!x) return res.json({ kept: false, ...(isMadeLink(code) ? { state: "off" } : {}) });
    if (x.state === "off") return res.json({ kept: false, state: "off" });
    res.json({ kept: !!x.agreed_at, state: x.state, cfg: x.cfg, about: x.about, ...(x.agreed_at ? { data: x.data, at: x.updated_at } : {}) });
  }));

  // A new phone: the last 4 digits once, then it gets its key. Counted before it is checked, so nobody guesses in parallel.
  app.post("/api/my/:code/open", run(async (req, res) => {
    res.setHeader("Cache-Control", "no-store");
    const code = String(req.params.code), pin = req.body?.pin; if (!isMadeLink(code) || !isPin(pin)) return res.status(400).json({ error: "pin" });
    const x = rows(await db.execute(sql`UPDATE link_keep SET tries = tries + 1, wait_until = CASE WHEN (tries + 1) % 5 = 0 THEN NOW() + INTERVAL '1 hour' ELSE NULL END
      WHERE code = ${code} AND pin <> '' AND tries < ${MAX_TRIES} AND (wait_until IS NULL OR wait_until < NOW()) RETURNING pin`))[0];
    if (!x) { const y = rows(await db.execute(sql`SELECT pin, tries FROM link_keep WHERE code = ${code}`))[0]; return !y || !y.pin ? res.status(404).json({ error: "gone" }) : res.status(429).json({ error: y.tries >= MAX_TRIES ? "locked" : "wait" }); }
    if (!okPin(code, pin, x.pin)) return res.status(403).json({ error: "pin" });
    const k = rows(await db.execute(sql`UPDATE link_keep SET tries = 0, wait_until = NULL, phones = phones + CASE WHEN state = 'off' THEN 0 ELSE 1 END, opened_at = COALESCE(opened_at, NOW()) WHERE code = ${code} RETURNING cfg, name, about, state`))[0];
    if (!k) return res.status(404).json({ error: "gone" });
    if (k.state === "off") return res.json({ state: "off" });
    res.json({ key: linkKey(code), cfg: k.cfg, about: k.about });
  }));

  app.post("/api/my/:code/keep", run(async (req, res) => {
    const code = mine(req, res); if (!code) return;
    const k = cleanKeep(req.body); if (!k) return res.status(400).json({ error: "body" });
    // Only their own yes lets anything in. After a delete, another phone of theirs must not bring it back.
    const data = JSON.stringify(k.data);
    const r = k.first && !isMadeLink(code)
      ? await db.execute(sql`INSERT INTO link_keep (code, data, report, agreed_at) VALUES (${code}, ${data}::jsonb, ${k.report}, NOW()) ON CONFLICT (code) DO UPDATE SET data = EXCLUDED.data, report = EXCLUDED.report, agreed_at = COALESCE(link_keep.agreed_at, NOW()), updated_at = NOW() RETURNING code`)
      : await db.execute(sql`UPDATE link_keep SET data = ${data}::jsonb, report = ${k.report}, agreed_at = COALESCE(agreed_at, NOW()), updated_at = NOW() WHERE code = ${code} AND (agreed_at IS NOT NULL OR ${k.first}) RETURNING code`);
    if (!rows(r).length) return res.status(410).json({ error: "gone" });
    res.json({ ok: true });
  }));

  // A link Kam made keeps its name and programme; everything they trained is wiped.
  app.delete("/api/my/:code/keep", run(async (req, res) => {
    const code = mine(req, res); if (!code) return;
    if (isMadeLink(code)) await db.execute(sql`UPDATE link_keep SET data = '{}'::jsonb, report = '', agreed_at = NULL, updated_at = NOW() WHERE code = ${code}`);
    else await db.execute(sql`DELETE FROM link_keep WHERE code = ${code}`);
    res.json({ ok: true });
  }));

  const coach = (req: Request, res: Response): boolean => {
    res.setHeader("Cache-Control", "no-store");
    if (okCoachToken(String(req.headers["x-coach-token"] || ""))) return true;
    res.status(403).json({ error: "key" }); return false;
  };

  app.get("/api/coach-keep", run(async (req, res) => {
    if (!coach(req, res)) return;
    const l = rows(await db.execute(sql`SELECT code, report, name, cfg, state, about, pin, tries, phones, made_at, opened_at, agreed_at, updated_at, data->'x'->'log' AS log, data->'x'->'kg' AS kg FROM link_keep ORDER BY updated_at`));
    res.json({ clients: l.map((x) => ({ code: x.code, r: x.report, at: x.updated_at, ...(x.cfg ? { key: linkKey(x.code), name: x.name, cfg: x.cfg, state: x.state, lock: !!x.pin, stuck: x.tries >= MAX_TRIES, phones: x.phones, about: x.about, made: x.made_at, opened: x.opened_at, agreed: x.agreed_at, log: x.log, kg: x.kg } : {}) })) });
  }));

  // Make a link ("new"), or change, pause or remove one.
  app.post("/api/coach-keep/:code", run(async (req, res) => {
    if (!coach(req, res)) return;
    const made = req.params.code === "new", code = made ? newLinkCode() : String(req.params.code), b = req.body ?? {}, cfg = cleanCfg(b.cfg), about = JSON.stringify(cleanAbout(b.about) ?? {});
    if (made) {
      if (!cfg) return res.status(400).json({ error: "body" });
      if (!isPin(b.pin)) return res.status(400).json({ error: "pin" });
      await db.execute(sql`INSERT INTO link_keep (code, name, cfg, about, pin) VALUES (${code}, ${cfg.name}, ${cfg.cfg}, ${about}::jsonb, ${pinSign(code, b.pin)})`);
      return res.json({ code, key: linkKey(code) });
    }
    if (!isMadeLink(code)) return res.status(400).json({ error: "body" });
    const r = b.remove === true ? await db.execute(sql`DELETE FROM link_keep WHERE code = ${code} RETURNING code`)
      : cfg ? await db.execute(sql`UPDATE link_keep SET cfg = ${cfg.cfg}, name = ${cfg.name}, about = CASE WHEN ${!!b.about} THEN ${about}::jsonb ELSE about END WHERE code = ${code} RETURNING code`)
      : b.state === "on" || b.state === "off" ? await db.execute(sql`UPDATE link_keep SET state = ${b.state} WHERE code = ${code} RETURNING code`)
      : isPin(b.pin) ? await db.execute(sql`UPDATE link_keep SET pin = ${pinSign(code, b.pin)}, tries = 0, wait_until = NULL WHERE code = ${code} RETURNING code`)
      : b.unlock === true ? await db.execute(sql`UPDATE link_keep SET tries = 0, wait_until = NULL WHERE code = ${code} RETURNING code`) : null;
    if (!r) return res.status(400).json({ error: "body" });
    if (!rows(r).length) return res.status(404).json({ error: "gone" });
    res.json({ ok: true, key: linkKey(code) });
  }));

  // "Add from a chat": his phone unpacks the export and sends it here piece by piece. Read, answered, forgotten.
  app.post("/api/coach-chat/voice", express.raw({ type: () => true, limit: "16mb" }), run(async (req, res) => {
    if (!coach(req, res)) return;
    if (!Buffer.isBuffer(req.body) || req.body.length < 200) return res.status(400).json({ error: "audio" });
    if (!allow("coach", "voice", 600)) return res.status(429).json({ error: "slow down" });
    const x = String(req.query.x || "").toLowerCase(), ext = ["opus", "ogg", "m4a", "mp3", "aac", "wav"].includes(x) ? (x === "opus" ? "ogg" : x) : "ogg";
    const ab = req.body.buffer.slice(req.body.byteOffset, req.body.byteOffset + req.body.byteLength) as ArrayBuffer;
    let text = (await scribeTranscribe(ab, ext).catch(() => null))?.text || "";
    if (!text.trim()) text = (await openai.audio.transcriptions.create({ file: await toFile(req.body, `note.${ext}`), model: MODEL.transcribe }))?.text || "";
    res.json({ text: stripKnownNoSpeechMarkers(text).trim().slice(0, 6000) });
  }));

  app.post("/api/coach-chat/photo", express.raw({ type: ["image/jpeg"], limit: "3mb" }), run(async (req, res) => {
    if (!coach(req, res)) return;
    if (!Buffer.isBuffer(req.body) || req.body.length < 1000) return res.status(400).json({ error: "image" });
    if (!allow("coach", "chatphoto", 200)) return res.status(429).json({ error: "slow down" });
    const r = await openai.chat.completions.create({
      model: MODEL.vision, max_tokens: 200, temperature: 0,
      messages: [{ role: "system", content: "Name the gym or home training equipment in this photo, in one plain sentence (for example: \"Two dumbbells marked 5kg, a flat bench, a home multi-gym with a leg curl and a lat pulldown\"). Only what you can clearly see. Never describe people. If there is no training equipment, answer exactly: no equipment." }, { role: "user", content: [{ type: "image_url", image_url: { url: `data:image/jpeg;base64,${req.body.toString("base64")}` } }] }],
    });
    res.json({ text: String(r.choices[0]?.message?.content || "").trim().slice(0, 500) });
  }));

  // Sent as plain text: a year of chat is far bigger than the 100kb the other JSON pages are held to.
  app.post("/api/coach-chat/read", express.text({ type: "text/plain", limit: "3mb" }), run(async (req, res) => {
    if (!coach(req, res)) return;
    let b: any = {}; try { b = JSON.parse(String(req.body)); } catch { return res.status(400).json({ error: "body" }); }
    const l: ChatLine[] = (Array.isArray(b?.lines) ? b.lines : []).slice(0, 20_000).map((x: any, i: number) => ({ n: i + 1, who: String(x?.who || "").slice(0, 40), at: String(x?.at || "").slice(0, 20), text: String(x?.text || "").slice(0, 4000), voice: x?.voice === true }));
    const moves: string[] = (Array.isArray(b?.moves) ? b.moves : []).slice(0, 150).map((x: any) => String(x).slice(0, 60)), client = String(b?.client || "").slice(0, 40);
    if (!l.length || !client) return res.status(400).json({ error: "body" });
    if (!allow("coach", "chatread", 150)) return res.status(429).json({ error: "slow down" });
    const r = await openai.chat.completions.create({
      model: MODEL.strong, max_tokens: 1500, temperature: 0, response_format: { type: "json_object" },
      messages: [{ role: "system", content: readPrompt(client, moves) }, { role: "user", content: chatText(l) }],
    });
    res.json(cleanRead(JSON.parse(r.choices[0]?.message?.content || "{}"), l.length, moves));
  }));
}
