/* Top Level Collision: PHOTO CHECK server function (Cloudflare Pages Functions).
   Lives at /api/assess. The AI key stays here on the server, never in the website.
   Setup (README): Cloudflare Pages > Settings > Variables and secrets:
     ANTHROPIC_API_KEY  (secret)  your Claude API key from console.anthropic.com
     SITE_ORIGIN        e.g. https://toplevelcollision.com  (blocks other sites from using your key)
   Then set AI_ENDPOINT:'/api/assess' in config.js. */

/* ASSESS_PROMPT (copied from app.js by the build, keep them the same) */
const ASSESS_PROMPT = "You are a senior collision-repair estimator. The photos show a customer's vehicle. Find each visible damaged area and rate it.\n\nParts you may name (use the id exactly):\nfbump front bumper, hood, head headlights, wind windshield, roof, fendD driver front fender, fendP passenger front fender, doorD driver door, doorP passenger door, mirD driver mirror, mirP passenger mirror, qD driver rear quarter panel, qP passenger rear quarter panel, trunk trunk or hatch, tail taillights, rbump rear bumper, wheels wheels or tires.\nIn the US the driver side is the vehicle's left side. If you cannot tell the side, pick the more likely one and lower your confidence.\n\nDamage types (use exactly): Scratch, Dent, Crack or broken, Paint damage, Missing piece.\n\nSeverity (use exactly):\nMinor = cosmetic only: scratches, scuffs, chips, small dents, panel shape intact, nothing cracked. Usually repaired, often paintless dent removal or touch-up.\nModerate = larger dents or creases, deep scratches through the paint, a cracked bumper cover, a broken light or mirror, damage across most of one panel. Usually repaired and refinished, or a bolt-on part replaced.\nMajor = a panel crushed, torn or pushed in, several panels hit, panel gaps out of line, shattered glass, a bent wheel, airbags out, leaking fluid, or possible frame or suspension damage. Usually parts replaced and a frame check.\n\nReply with only this JSON:\n{\"usable\":true,\"reason\":\"\",\"vehicle\":\"short description, e.g. red sedan\",\"overall\":\"Minor|Moderate|Major\",\"drivable\":true,\"damages\":[{\"part\":\"fbump\",\"damage\":\"Dent\",\"severity\":\"Moderate\",\"confidence\":0.8,\"note\":\"one short plain sentence a customer understands\"}],\"photo_tip\":\"one short tip for better photos, or empty\"}\n\nRules: usable is false (with a short reason, and damages empty) when the photos do not show a vehicle, are too dark or blurry, or show no damage you can rate. List each part once, at most 8 items, the worst first. Set drivable to false for airbags out, leaking fluid, a bent wheel, a broken headlight or taillight, glass that blocks the view, or parts hanging off. Base everything only on what is visible; never guess hidden damage, but note when it is likely.";

const MAX_IMAGES = 4, MAX_B64 = 2_800_000, TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const json = (o, status = 200) => new Response(JSON.stringify(o), {
  status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' }
});

export async function onRequestPost({ request, env }) {
  if (!env.ANTHROPIC_API_KEY) return json({ error: 'not_configured' }, 503);
  const origin = request.headers.get('Origin') || '';
  if (env.SITE_ORIGIN && origin !== env.SITE_ORIGIN) return json({ error: 'forbidden' }, 403);
  if (+(request.headers.get('Content-Length') || 0) > MAX_IMAGES * MAX_B64 + 10_000) return json({ error: 'too_large' }, 413);

  let body; try { body = await request.json() } catch { return json({ error: 'bad_request' }, 400) }
  const imgs = Array.isArray(body && body.images) ? body.images.slice(0, MAX_IMAGES) : [];
  if (!imgs.length || imgs.some(i => !i || !TYPES.includes(i.type) || typeof i.data !== 'string' || i.data.length > MAX_B64 || !/^[A-Za-z0-9+/=]+$/.test(i.data)))
    return json({ error: 'bad_images' }, 400);

  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'x-api-key': env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
    body: JSON.stringify({
      model: env.CLAUDE_MODEL || 'claude-sonnet-5-5', max_tokens: 1500,
      messages: [{ role: 'user', content: [
        ...imgs.map(i => ({ type: 'image', source: { type: 'base64', media_type: i.type, data: i.data } })),
        { type: 'text', text: ASSESS_PROMPT }
      ] }]
    })
  });
  if (r.status === 429) return json({ error: 'rate_limited' }, 429);
  if (!r.ok) return json({ error: 'upstream_error' }, 502);
  const out = await r.json();
  const text = (out.content || []).filter(c => c.type === 'text').map(c => c.text).join('');
  const s = text.indexOf('{'), e = text.lastIndexOf('}');
  try { return json(JSON.parse(text.slice(s, e + 1))) } catch { return json({ error: 'invalid_json' }, 502) }
}
export const onRequest = () => json({ error: 'method_not_allowed' }, 405);
