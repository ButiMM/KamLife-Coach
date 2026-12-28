/**
 * Keeps a client's training link safe (founder, 28 Dec): training, food, steps and weight, so a new
 * phone gets them back and the coach sees the week without her sending anything.
 * The link codes are public (they sit in clients.js), so a code alone opens nothing here: every read
 * or write needs the private key in her link, or the coach's own signed link.
 */
import crypto from "crypto";

const secret = () => process.env.COACH_DASHBOARD_KEY || "";
const sign = (what: string) => crypto.createHmac("sha256", secret()).update(what).digest("hex").slice(0, 32);
const same = (a: string, b: string) => a.length === b.length && crypto.timingSafeEqual(Buffer.from(a), Buffer.from(b));

export const linkKey = (code: string): string | null => (secret() ? sign("link-keep:" + code) : null);
export const okLinkKey = (code: string, key: string): boolean => { const k = linkKey(code); return !!k && same(k, key); };

const COACH_DAYS = 60;
export function coachToken(now = Date.now()): string | null {
  if (!secret()) return null;
  const exp = String(now + COACH_DAYS * 86_400_000);
  return `${exp}.${sign("coach-keep:" + exp)}`;
}
export function okCoachToken(token: string, now = Date.now()): boolean {
  const [exp, sig] = String(token || "").split(".");
  return !!secret() && !!sig && /^\d{13}$/.test(exp) && Number(exp) > now && same(sign("coach-keep:" + exp), sig);
}

export const TEST_LINKS = ["3o9q18s9", "ougqjmwh"];
const BASE = "https://www.kamlife.co.za/plan/t/";
export function linksReply(): string {
  const t = coachToken();
  if (!t) return "The links aren't set up on the server yet.";
  return `*Your clients:*\n${BASE}#coach.${t}\n\nOnly for you, don't forward it. It works for ${COACH_DAYS} days, then send *links* again.\n\n*Private links:*\n${TEST_LINKS.map((c, i) => `${i ? "The other tester" : "You"}: ${BASE}#k-${c}.${linkKey(c)}`).join("\n\n")}`;
}

/** Only the shapes the page sends, never more than 90 KB. */
export function cleanKeep(b: any): { data: any; report: string; first: boolean } | null {
  const obj = (x: any) => !!x && typeof x === "object" && !Array.isArray(x);
  if (!obj(b) || b.agree !== true || !obj(b.d) || !obj(b.x)) return null;
  const data = { v: 1, d: b.d, x: b.x }, report = typeof b.r === "string" && /^[\w-]{0,9000}$/.test(b.r) ? b.r : "";
  return JSON.stringify(data).length > 90_000 ? null : { data, report, first: b.first === true };
}
