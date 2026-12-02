/* /api/owner: the shop's private data for the Owner dashboard.
   GET  ?days=90            leads + lookup stats (JSON)
   GET  ?days=90&format=csv leads as a spreadsheet file
   POST {key, status}       mark a lead new / called / booked / done
   DELETE ?key=...          delete one lead
   Every request needs the header  Authorization: Bearer <OWNER_PASSCODE>.
   Leads older than 2 years are deleted automatically (matches the privacy page). */
import { json, originOk, str, int, one, who, limit, store, env, sameSecret, PART_NAMES } from "../lib/util.mjs";

const STATUS = ["new", "called", "booked", "done", "spam"];
const KEEP_MS = 730 * 864e5;

async function readAll(s, keys) {
  const out = [];
  for (let i = 0; i < keys.length; i += 25) {
    const part = await Promise.all(keys.slice(i, i + 25).map(async k => ({ key: k, v: await s.get(k, { type: "json" }) })));
    out.push(...part.filter(x => x.v));
  }
  return out;
}
const top = (m, n) => Object.entries(m).filter(([k]) => k && k !== "undefined" && k !== "null").sort((a, b) => b[1] - a[1]).slice(0, n);
const csvCell = v => { let s = String(v ?? ""); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };

export default async (req, context) => {
  if (!originOk(req)) return json({ error: "forbidden" }, 403);
  const pass = env("OWNER_PASSCODE");
  if (!pass) return json({ error: "not_configured" }, 503);
  const id = who(req, context);
  const given = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  if (!sameSecret(given, pass)) {
    if (!(await limit("owner-fail", id, 8, 3600))) return json({ error: "locked" }, 429);
    return json({ error: "wrong_passcode" }, 401);
  }
  const leads = store("leads"), u = new URL(req.url);

  if (req.method === "DELETE") {
    const k = str(u.searchParams.get("key"), 60);
    if (!/^\d{4}-\d\d-\d\dT[\d:.]+Z-[0-9a-f]{8}$/.test(k)) return json({ error: "bad_key" }, 400);
    await leads.delete(k); return json({ ok: true });
  }
  if (req.method === "POST") {
    let b; try { b = await req.json(); } catch { return json({ error: "bad_request" }, 400); }
    const k = str(b?.key, 60), st = one(b?.status, STATUS);
    if (!st || !/^\d{4}-\d\d-\d\dT[\d:.]+Z-[0-9a-f]{8}$/.test(k)) return json({ error: "bad_request" }, 400);
    const cur = await leads.get(k, { type: "json" }); if (!cur) return json({ error: "not_found" }, 404);
    await leads.setJSON(k, { ...cur, status: st }); return json({ ok: true });
  }
  if (req.method !== "GET") return json({ error: "method_not_allowed" }, 405);

  const days = int(u.searchParams.get("days"), 1, 730) || 90, from = new Date(Date.now() - days * 864e5).toISOString().slice(0, 10);

  /* leads (and clean out ones past the 2-year limit) */
  const lk = (await leads.list()).blobs.map(b => b.key).sort().reverse();
  const old = lk.filter(k => Date.now() - Date.parse(k.slice(0, 24)) > KEEP_MS);
  await Promise.all(old.map(k => leads.delete(k)));
  const L = (await readAll(leads, lk.filter(k => k.slice(0, 10) >= from && !old.includes(k)).slice(0, 500))).map(x => ({ key: x.key, ...x.v }));

  if (u.searchParams.get("format") === "csv") {
    const cols = ["Date", "Status", "Name", "Phone", "Vehicle", "Year", "Make", "Model", "Trim", "VIN", "Service", "Insurance", "Airbags went off", "Damage (photo check)", "3D quote parts", "Estimate low", "Estimate high", "Photos", "Came from", "Message"];
    const rows = L.map(l => [l.at.slice(0, 16).replace("T", " "), l.status, l.name, l.phone, l.vehicle, l.veh?.year, l.veh?.make, l.veh?.model, l.veh?.trim, l.veh?.vin, l.service, l.insurance, l.airbags, l.damage_check,
      (l.quote || []).map(q => `${PART_NAMES[q.part] || q.part}: ${(q.dmg || "").toLowerCase()} ${(q.sev || "").toLowerCase()}`.trim()).join("; "), l.est?.lo, l.est?.hi, l.photos, l.src, l.message]);
    const body = "﻿" + [cols, ...rows].map(r => r.map(csvCell).join(",")).join("\r\n");
    return new Response(body, { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="top-level-collision-leads-${new Date().toISOString().slice(0, 10)}.csv"`, "Cache-Control": "no-store" } });
  }

  /* lookup stats */
  const ev = store("events");
  const ek = (await ev.list()).blobs.map(b => b.key).filter(k => k.slice(0, 10) >= from).sort().reverse().slice(0, 4000);
  const E = (await readAll(ev, ek)).map(x => x.v);
  const count = {}, bags = {}, makes = {}, models = {}, years = {}, parts = {}, sev = {}, photo = {}, daily = {};
  for (const l of L) if (l.airbags) bags[l.airbags] = (bags[l.airbags] || 0) + 1;
  for (const e of E) {
    count[e.t] = (count[e.t] || 0) + 1;
    const d = new Date(e.at || 0).toISOString().slice(0, 10);
    daily[d] = daily[d] || { lookups: 0, leads: 0 };
    if (["vin", "plate", "ymm"].includes(e.t)) {
      daily[d].lookups++;
      if (e.mk) makes[e.mk] = (makes[e.mk] || 0) + 1;
      if (e.mk && e.md) models[`${e.mk} ${e.md}`] = (models[`${e.mk} ${e.md}`] || 0) + 1;
      if (e.y) years[e.y] = (years[e.y] || 0) + 1;
    }
    if (e.t === "lead") daily[d].leads++;
    if (e.t === "part" && e.part) { parts[e.part] = (parts[e.part] || 0) + 1; if (e.sev) sev[e.sev] = (sev[e.sev] || 0) + 1; }
    if (e.t === "photo") { if (e.ov) photo[e.ov] = (photo[e.ov] || 0) + 1; (e.parts || []).forEach(p => (parts[p] = (parts[p] || 0) + 1)); }
  }
  return json({
    days, from, leads: L,
    stats: {
      count, makes: top(makes, 10), models: top(models, 10),
      years: Object.entries(years).sort((a, b) => a[0] - b[0]),
      parts: top(parts, 25), sev, photo, bags,
      daily: Object.entries(daily).sort((a, b) => (a[0] < b[0] ? -1 : 1)),
      events: E.length, capped: ek.length >= 4000,
    },
  });
};
export const config = { path: "/api/owner", method: ["GET", "POST", "DELETE"] };
