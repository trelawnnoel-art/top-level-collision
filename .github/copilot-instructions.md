# Top Level Collision website (TREMAX Digital Enterprise)

Static site for an auto body shop in Queens Village, NY. No build step and no framework: plain HTML, CSS and JavaScript.

## Files
- `public/` is the website. `netlify/functions/` are the server programs at /api (plate.mjs, lead.mjs, track.mjs, owner.mjs, assess.mjs), sharing `netlify/lib/util.mjs`. Storage is Netlify Blobs. Secrets come from Netlify environment variables only.
- `index.html`: every page and all CSS. Pages are `<section data-page="...">` and open by hash (#services, #contact, #mycar).
- `config.js`: settings (GA_ID, LOOKER_URL, FORM_ENDPOINT, AI_ENDPOINT) and each page's Google title and description.
- `app.js`: all site code: sound effects (SFX), crash intro (Intro), 3D studio (three.js r147), VIN/plate/make-model lookup, 3D part picking and quote (View, PARTS, VS), photo damage check (Snap), estimate form, routing, analytics, light/dark mode.
- `owner.js` + `owner/index.html`: private owner dashboard (SEO checks + analytics). Never link it from the public site.
- `netlify/lib/prompt.mjs`: the photo check instructions; keep it the same as ASSESS_PROMPT in public/app.js.
- `car.json`: the 3D car (base64 glb). Do not edit or open it.
- `public/_headers`: security headers. The same Content-Security-Policy is in the `<meta>` tag at the top of public/index.html and public/owner/index.html; change them together.

## Rules
- Keep everything a visitor types or the AI returns as text (textContent or escaped), never innerHTML.
- Scripts only from cdn.jsdelivr.net with the integrity hashes already in index.html.
- Colors come from the CSS variables in `:root`; light mode overrides live under `html[data-mode=light]`.
- Server functions: check Origin with originOk, validate every field, rate-limit with limit(), never log names/phones/plates/VINs into events.
- Prices in PARTS are samples until the shop gives real numbers.
- Test on a phone width (390px) and in both light and dark mode.
