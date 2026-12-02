/* Shared helpers for the Top Level Collision server functions. */
import { getStore } from "@netlify/blobs";
import { createHash, timingSafeEqual, randomBytes } from "node:crypto";

/* ---------- storage: Netlify Blobs (an in-memory stand-in when TLC_TEST is set, for tests) ---------- */
const mem = new Map();
function memStore(name) {
  const k = key => name + "\u0000" + key;
  return {
    async setJSON(key, v) { mem.set(k(key), JSON.stringify(v)); },
    async get(key, o) { const v = mem.get(k(key)); return v == null ? null : (o && o.type === "json" ? JSON.parse(v) : v); },
    async delete(key) { mem.delete(k(key)); },
    async list(o = {}) { const p = name + "\u0000" + (o.prefix || ""); return { blobs: [...mem.keys()].filter(x => x.startsWith(p)).map(x => ({ key: x.slice(name.length + 1), etag: "" })), directories: [] }; },
  };
}
export const store = name => process.env.TLC_TEST ? memStore(name) : getStore({ name, consistency: "strong" });
export const env = k => (globalThis.Netlify?.env?.get?.(k) ?? process.env[k] ?? "");

/* ---------- responses ---------- */
export const json = (o, status = 200, extra = {}) => new Response(JSON.stringify(o), {
  status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", ...extra },
});
export const noContent = () => new Response(null, { status: 204, headers: { "Cache-Control": "no-store" } });

/* Only this website may call these functions from a browser. */
export function originOk(req) {
  const o = req.headers.get("origin");
  if (!o) return true; // same-origin GETs and server-to-server calls send no Origin
  const own = new URL(req.url).origin;
  const extra = env("SITE_ORIGINS").split(",").map(s => s.trim()).filter(Boolean);
  return o === own || extra.includes(o);
}

/* ---------- text cleanup ---------- */
export const str = (v, n) => String(v ?? "").replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s+/g, " ").trim().slice(0, n);
export const txt = (v, n) => String(v ?? "").replace(/\r\n?/g, "\n").replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, " ").trim().slice(0, n);
export const int = (v, lo, hi) => { const n = Math.round(Number(v)); return Number.isFinite(n) && n >= lo && n <= hi ? n : null; };
export const one = (v, list) => (list.includes(v) ? v : null);

/* ---------- visitors are counted by a one-way hash of their address, never the address itself ---------- */
export function who(req, context) {
  const ip = context?.ip || req.headers.get("x-nf-client-connection-ip") || req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  return createHash("sha256").update(ip + "|" + (env("HASH_SALT") || "tlc")).digest("hex").slice(0, 20);
}

/* Fixed-window counter. Returns true while under the limit. Close enough for spam and bill protection. */
export async function limit(bucket, id, max, windowSec) {
  const s = store("ratelimit"), w = Math.floor(Date.now() / 1000 / windowSec), key = `${bucket}/${id}/${w}`;
  const n = (await s.get(key, { type: "json" })) || 0;
  if (n >= max) return false;
  await s.setJSON(key, n + 1);
  return true;
}

export const today = () => new Date().toISOString().slice(0, 10);
export const newKey = () => `${new Date().toISOString()}-${randomBytes(4).toString("hex")}`;

export function sameSecret(given, expected) {
  if (!given || !expected) return false;
  const a = createHash("sha256").update(String(given)).digest(), b = createHash("sha256").update(String(expected)).digest();
  return timingSafeEqual(a, b);
}

/* ---------- vehicle data ---------- */
export const PARTS = ["fbump", "hood", "head", "wind", "roof", "fendD", "fendP", "doorD", "doorP", "mirD", "mirP", "qD", "qP", "trunk", "tail", "rbump", "wheels", "dash", "screen", "steer", "airbag", "seatD", "seatP", "belts", "floor"];
export const PART_NAMES = { fbump: "Front bumper", hood: "Hood", head: "Headlights", wind: "Windshield", roof: "Roof", fendD: "Driver front fender", fendP: "Passenger front fender", doorD: "Driver door", doorP: "Passenger door", mirD: "Driver mirror", mirP: "Passenger mirror", qD: "Driver rear quarter panel", qP: "Passenger rear quarter panel", trunk: "Trunk", tail: "Taillights", rbump: "Rear bumper", wheels: "Wheels and tires", dash: "Dashboard", screen: "Infotainment screen", steer: "Steering wheel", airbag: "Airbags", seatD: "Driver seat", seatP: "Passenger seat", belts: "Seat belts", floor: "Carpet and floor" };
export const DMG = ["Scratch", "Dent", "Crack or broken", "Paint damage", "Missing piece", "Scratch or scuff", "Cracked or broken", "Stained or burned", "Torn or cut", "Not working", "Deployed", "Warning light on", "Won’t retract or latch", "Water damage"];
export const SEV = ["Minor", "Moderate", "Major"];
const title = s => (s ? String(s).toLowerCase().replace(/\b\w/g, c => c.toUpperCase()) : "");

/* Free US government VIN decoder (NHTSA vPIC). */
export async function decodeVin(vin) {
  try {
    const r = await fetch(`https://vpic.nhtsa.dot.gov/api/vehicles/DecodeVinValues/${encodeURIComponent(vin)}?format=json`, { signal: AbortSignal.timeout(6000) });
    if (!r.ok) return null;
    const x = (await r.json())?.Results?.[0];
    if (!x || !x.Make) return null;
    return { year: int(x.ModelYear, 1950, 2035), make: title(x.Make), model: str(x.Model, 40), trim: str(x.Trim, 40), body: str((x.BodyClass || "").split("/")[0], 30) };
  } catch { return null; }
}

/* Store one anonymous lookup/usage event for the owner's stats. */
export async function logEvent(e) {
  try { await store("events").setJSON(`${today()}/${Date.now()}-${randomBytes(3).toString("hex")}`, { ...e, at: Date.now() }); } catch {}
}
