/* POST /api/lead: saves an estimate request for the Owner dashboard.
   (Netlify Forms still emails the same request, with photos, to the shop.) */
import { json, noContent, originOk, str, txt, int, one, who, limit, store, newKey, logEvent, PARTS, DMG, SEV } from "../lib/util.mjs";

export default async (req, context) => {
  if (req.method !== "POST") return json({ error: "method_not_allowed" }, 405);
  if (!originOk(req)) return json({ error: "forbidden" }, 403);
  if (+(req.headers.get("content-length") || 0) > 12000) return json({ error: "too_large" }, 413);
  let b; try { b = JSON.parse((await req.text()).slice(0, 12000)); } catch { return json({ error: "bad_request" }, 400); }
  if (b?.website) return noContent(); // spam trap filled in: pretend it worked
  const name = str(b.name, 80), phone = str(b.phone, 25), digits = phone.replace(/\D/g, "");
  if (!name || digits.length < 10 || digits.length > 11) return json({ error: "missing_fields" }, 400);
  if (!(await limit("lead", who(req, context), 6, 3600))) return json({ error: "rate_limited" }, 429);

  const veh = b.veh && typeof b.veh === "object" ? b.veh : {};
  const quote = (Array.isArray(b.quote) ? b.quote : []).slice(0, 17).map(q => ({
    part: one(q?.part, PARTS), dmg: one(q?.dmg, DMG), sev: one(q?.sev, SEV), lo: int(q?.lo, 0, 100000), hi: int(q?.hi, 0, 100000),
  })).filter(q => q.part);
  const lead = {
    at: new Date().toISOString(),
    name, phone,
    vehicle: str(b.vehicle, 80),
    veh: { year: int(veh.year, 1950, 2035), make: str(veh.make, 30), model: str(veh.model, 40), trim: str(veh.trim, 40), vin: str(veh.vin, 17).toUpperCase().replace(/[^A-HJ-NPR-Z0-9]/g, "") },
    service: str(b.service, 40), insurance: str(b.insurance, 60), message: txt(b.message, 1500),
    airbags: one(b.airbags, ["Yes", "No", "Not sure"]) || "",
    damage_check: str(b.damage_check, 300), quote,
    est: { lo: int(b.est?.lo, 0, 200000), hi: int(b.est?.hi, 0, 200000) },
    photos: int(b.photos, 0, 6) || 0,
    src: one(b.src, ["form", "photo", "quote"]) || "form",
    status: "new",
  };
  await store("leads").setJSON(newKey(), lead);
  await logEvent({ t: "lead", mk: lead.veh.make, md: lead.veh.model, y: lead.veh.year, src: lead.src });
  return json({ ok: true }, 201);
};
export const config = { path: "/api/lead" };
