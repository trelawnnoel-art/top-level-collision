/* POST /api/track: one anonymous usage event for the owner's lookup stats.
   No names, phone numbers, plates or VINs: only car type and damage picks. */
import { json, noContent, originOk, str, int, one, who, limit, logEvent, PARTS, DMG, SEV } from "../lib/util.mjs";

const TYPES = ["vin", "ymm", "part", "photo", "quote", "call", "directions"];

export default async (req, context) => {
  if (req.method !== "POST") return json({ error: "method_not_allowed" }, 405);
  if (!originOk(req)) return json({ error: "forbidden" }, 403);
  if (+(req.headers.get("content-length") || 0) > 2000) return json({ error: "too_large" }, 413);
  let b; try { b = JSON.parse((await req.text()).slice(0, 2000)); } catch { return json({ error: "bad_request" }, 400); }
  const t = one(b?.t, TYPES);
  if (!t) return json({ error: "bad_type" }, 400);
  if (!(await limit("track", who(req, context), 80, 600))) return noContent(); // quietly drop floods
  const e = { t };
  if (t === "vin" || t === "ymm") Object.assign(e, { y: int(b.y, 1950, 2035), mk: str(b.mk, 30), md: str(b.md, 40), tr: str(b.tr, 40), body: str(b.body, 30) });
  if (t === "part") { const part = one(b.part, PARTS); if (!part) return json({ error: "bad_part" }, 400); Object.assign(e, { part, dmg: one(b.dmg, DMG), sev: one(b.sev, SEV) }); }
  if (t === "photo") Object.assign(e, { ov: one(b.ov, SEV), n: int(b.n, 0, 8), parts: Array.isArray(b.parts) ? b.parts.filter(p => PARTS.includes(p)).slice(0, 8) : [] });
  if (t === "quote") Object.assign(e, { n: int(b.n, 0, 17), lo: int(b.lo, 0, 200000), hi: int(b.hi, 0, 200000) });
  await logEvent(e);
  return noContent();
};
export const config = { path: "/api/track" };
