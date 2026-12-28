import type { Express, Request, Response } from "express";
import { sql } from "drizzle-orm";
import { db } from "../db";
import { cleanKeep, okCoachToken, okLinkKey } from "../link-keep";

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

  app.get("/api/my/:code/keep", run(async (req, res) => {
    const code = mine(req, res); if (!code) return;
    const r: any = await db.execute(sql`SELECT data, updated_at FROM link_keep WHERE code = ${code}`), x = (r.rows ?? r)[0];
    res.json(x ? { kept: true, data: x.data, at: x.updated_at } : { kept: false });
  }));

  app.post("/api/my/:code/keep", run(async (req, res) => {
    const code = mine(req, res); if (!code) return;
    const k = cleanKeep(req.body); if (!k) return res.status(400).json({ error: "body" });
    // Only her own yes makes a row. After a delete, another phone of hers must not bring it back.
    const data = JSON.stringify(k.data);
    const r: any = k.first
      ? await db.execute(sql`INSERT INTO link_keep (code, data, report) VALUES (${code}, ${data}::jsonb, ${k.report}) ON CONFLICT (code) DO UPDATE SET data = EXCLUDED.data, report = EXCLUDED.report, updated_at = NOW() RETURNING code`)
      : await db.execute(sql`UPDATE link_keep SET data = ${data}::jsonb, report = ${k.report}, updated_at = NOW() WHERE code = ${code} RETURNING code`);
    if (!(r.rows ?? r).length) return res.status(410).json({ error: "gone" });
    res.json({ ok: true });
  }));

  app.delete("/api/my/:code/keep", run(async (req, res) => {
    const code = mine(req, res); if (!code) return;
    await db.execute(sql`DELETE FROM link_keep WHERE code = ${code}`);
    res.json({ ok: true });
  }));

  app.get("/api/coach-keep", run(async (req, res) => {
    res.setHeader("Cache-Control", "no-store");
    if (!okCoachToken(String(req.headers["x-coach-token"] || ""))) return res.status(403).json({ error: "key" });
    const r: any = await db.execute(sql`SELECT code, report, updated_at FROM link_keep ORDER BY updated_at`);
    res.json({ clients: (r.rows ?? r).map((x: any) => ({ code: x.code, r: x.report, at: x.updated_at })) });
  }));
}
