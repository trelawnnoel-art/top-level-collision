/* POST /api/assess: the photo damage check. Customer photos go to Claude, which rates each damaged spot.
   Environment variables: ANTHROPIC_API_KEY (secret), optional CLAUDE_MODEL, optional AI_DAILY_LIMIT (default 100). */
import { json, originOk, who, limit, env, int, logEvent, PARTS, SEV } from "../lib/util.mjs";
import { ASSESS_PROMPT } from "../lib/prompt.mjs";

const MAX_IMAGES = 4, MAX_B64 = 2_800_000, TYPES = ["image/jpeg", "image/png", "image/webp"];

export default async (req, context) => {
  if (req.method !== "POST") return json({ error: "method_not_allowed" }, 405);
  if (!originOk(req)) return json({ error: "forbidden" }, 403);
  const key = env("ANTHROPIC_API_KEY");
  if (!key) return json({ error: "not_configured" }, 503);
  if (+(req.headers.get("content-length") || 0) > MAX_IMAGES * MAX_B64 + 10_000) return json({ error: "too_large" }, 413);
  if (!(await limit("assess", who(req, context), 5, 600))) return json({ error: "rate_limited" }, 429);
  if (!(await limit("assess-day", "all", int(env("AI_DAILY_LIMIT") || 100, 1, 100000) || 100, 86400))) return json({ error: "rate_limited" }, 429);

  let body; try { body = await req.json(); } catch { return json({ error: "bad_request" }, 400); }
  const imgs = Array.isArray(body?.images) ? body.images.slice(0, MAX_IMAGES) : [];
  if (!imgs.length || imgs.some(i => !i || !TYPES.includes(i.type) || typeof i.data !== "string" || i.data.length > MAX_B64 || !/^[A-Za-z0-9+/=]+$/.test(i.data)))
    return json({ error: "bad_images" }, 400);

  let out;
  try {
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST", signal: AbortSignal.timeout(25000),
      headers: { "x-api-key": key, "anthropic-version": "2023-06-01", "content-type": "application/json" },
      body: JSON.stringify({
        model: env("CLAUDE_MODEL") || "claude-sonnet-5-5", max_tokens: 1500,
        messages: [{ role: "user", content: [...imgs.map(i => ({ type: "image", source: { type: "base64", media_type: i.type, data: i.data } })), { type: "text", text: ASSESS_PROMPT }] }],
      }),
    });
    if (r.status === 429) return json({ error: "rate_limited" }, 429);
    if (!r.ok) return json({ error: "upstream_error" }, 502);
    out = await r.json();
  } catch { return json({ error: "upstream_error" }, 502); }
  const text = (out.content || []).filter(c => c.type === "text").map(c => c.text).join("");
  let res; try { res = JSON.parse(text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1)); } catch { return json({ error: "invalid_json" }, 502); }
  const dm = Array.isArray(res?.damages) ? res.damages : [];
  await logEvent({ t: "photo", ov: SEV.includes(res?.overall) ? res.overall : null, n: dm.length, parts: dm.map(d => d?.part).filter(p => PARTS.includes(p)).slice(0, 8) });
  return json(res);
};
export const config = { path: "/api/assess" };
