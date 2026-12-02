/* GET /api/plate?state=NY&plate=ABC1234
   License plate + state -> VIN (paid plate data service) -> year, make, model, trim (free NHTSA decoder).
   Environment variables (Netlify > Project configuration > Environment variables):
     PLATE_API_KEY      your plate data service key (secret)
     PLATE_API_URL      optional; default auto.dev. Use {state} and {plate} where they go.
     PLATE_API_AUTH     optional: bearer (default), x-api-key, or query
     PLATE_DAILY_LIMIT  optional; most paid lookups per day (default 60) so the bill can't run away */
import { json, originOk, str, who, limit, store, env, decodeVin, logEvent, today, int } from "../lib/util.mjs";
import { createHash } from "node:crypto";

const STATES = "AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY".split(" ");
const VIN_RE = /^[A-HJ-NPR-Z0-9]{17}$/;

/* Different services shape their answers differently, so search the whole reply for the pieces we need. */
function find(o, test, depth = 0) {
  if (o == null || depth > 6) return null;
  if (typeof o !== "object") return test(null, o) ? o : null;
  for (const [k, v] of Object.entries(o)) {
    if (v != null && typeof v !== "object" && test(k.toLowerCase(), v)) return v;
  }
  for (const v of Object.values(o)) { const f = typeof v === "object" ? find(v, test, depth + 1) : null; if (f != null) return f; }
  return null;
}

export default async (req, context) => {
  if (req.method !== "GET") return json({ error: "method_not_allowed" }, 405);
  if (!originOk(req)) return json({ error: "forbidden" }, 403);
  const u = new URL(req.url);
  const state = str(u.searchParams.get("state"), 2).toUpperCase();
  const plate = str(u.searchParams.get("plate"), 12).toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (!STATES.includes(state) || plate.length < 2 || plate.length > 8) return json({ error: "bad_input" }, 400);

  const key = env("PLATE_API_KEY");
  if (!key) return json({ error: "not_configured" }, 503);

  const id = who(req, context);
  if (!(await limit("plate", id, 6, 600))) return json({ error: "rate_limited" }, 429);

  /* Answers are cached by a one-way hash, so the same plate never costs twice and plates aren't stored readable. */
  const h = createHash("sha256").update(state + ":" + plate).digest("hex").slice(0, 32);
  const cache = store("plate-cache");
  const hit = await cache.get(h, { type: "json" });
  if (hit && Date.now() - hit.at < 30 * 864e5) { await logEvent({ t: "plate", y: hit.v.year, mk: hit.v.make, md: hit.v.model, tr: hit.v.trim, body: hit.v.body }); return json(hit.v); }

  const cap = int(env("PLATE_DAILY_LIMIT") || 60, 1, 100000) || 60;
  if (!(await limit("plate-day", "all", cap, 86400))) return json({ error: "daily_limit" }, 429);

  const tmpl = env("PLATE_API_URL") || "https://api.auto.dev/plate/{state}/{plate}";
  let url = tmpl.replace("{state}", encodeURIComponent(state)).replace("{plate}", encodeURIComponent(plate));
  const auth = (env("PLATE_API_AUTH") || "bearer").toLowerCase(), headers = { Accept: "application/json" };
  if (auth === "query") url += (url.includes("?") ? "&" : "?") + "apiKey=" + encodeURIComponent(key);
  else if (auth === "x-api-key") headers["X-API-Key"] = key;
  else headers.Authorization = "Bearer " + key;

  let data;
  try {
    const r = await fetch(url, { headers, signal: AbortSignal.timeout(8000) });
    if (r.status === 404) return json({ error: "not_found" }, 404);
    if (!r.ok) return json({ error: "upstream_error" }, 502);
    data = await r.json();
  } catch { return json({ error: "upstream_error" }, 502); }

  const vin = find(data, (k, v) => typeof v === "string" && VIN_RE.test(v.toUpperCase()));
  if (!vin) return json({ error: "not_found" }, 404);
  const pick = names => find(data, (k, v) => k && names.includes(k) && (typeof v === "string" || typeof v === "number"));
  const dec = (await decodeVin(vin.toUpperCase())) || {};
  const v = {
    vin: vin.toUpperCase(),
    year: dec.year || int(pick(["year", "modelyear", "model_year"]), 1950, 2035),
    make: dec.make || str(pick(["make", "brand"]), 30),
    model: dec.model || str(pick(["model"]), 40),
    trim: dec.trim || str(pick(["trim", "series"]), 40),
    body: dec.body || str(pick(["body", "bodyclass", "body_style", "style"]), 30),
    at: today(),
  };
  await cache.setJSON(h, { v, at: Date.now() });
  await logEvent({ t: "plate", y: v.year, mk: v.make, md: v.model, tr: v.trim, body: v.body });
  return json(v);
};
export const config = { path: "/api/plate" };
