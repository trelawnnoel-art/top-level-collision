TOP LEVEL COLLISION - website by TREMAX Digital Enterprise
Live: https://top-level-collision.netlify.app   (GitHub: trelawnnoel-art/top-level-collision)

FOLDERS
  public/              the website visitors see (index.html, app.js, config.js, car.json, owner/ ...)
  netlify/functions/   small server programs the site calls at /api/...
      plate.mjs          license plate -> VIN -> year, make, model, trim
      lead.mjs           saves each estimate request for the Owner dashboard
      track.mjs          counts lookups and damage picks (no names, phones, plates or VINs)
      owner.mjs          the shop's private data for the dashboard (passcode)
      assess.mjs         photo damage check (Claude)
  netlify/lib/         shared code for those functions
  netlify.toml         Netlify settings (publish public/, functions folder)
  package.json         the one package the functions need (@netlify/blobs = Netlify's built-in storage)

HOW TO WORK ON IT
  VS Code: open top-level.code-workspace, right-click public/index.html > Open with Live Server.
  Live Server shows the pages only. The /api features (plate lookup, saving leads, stats, photo check)
  run on Netlify, so test those on the live link. Push to GitHub and Netlify redeploys in about a minute.
  Don't drag folders onto Netlify by hand: that makes a separate copy that never gets updates.

SETTINGS (public/config.js)
  SITE_URL       the live domain
  GA_ID          Google Analytics 4 ID (starts with G-). Turns on analytics + the consent banner.
  LOOKER_URL     Looker Studio "embed report" link for the Owner dashboard's visitor chart.
  FORM_ENDPOINT  'netlify' = Netlify Forms emails each estimate request (with photos) to the shop.
  AI_ENDPOINT    '/api/assess' = photo damage check.
  DATA_API       '/api' = plate lookup, saved leads and lookup stats. '' turns them off.

NETLIFY SETUP (top-level-collision project)
  A. Email for estimate requests
     1. Forms > Enable form detection (if shown). Deploys > Trigger deploy once.
     2. Project configuration > Notifications > Form submission notifications > Add notification >
        Email notification > form "estimate" > the shop's email.
  B. Secrets: Project configuration > Environment variables > Add a variable (mark each as secret).
     After adding or changing any of these, Deploys > Trigger deploy so the functions pick them up.
       OWNER_PASSCODE     unlocks Leads and lookups in the Owner dashboard. Use a long phrase,
                          e.g. four random words. Give it only to the owner.
       PLATE_API_KEY      plate data service key (see PLATE LOOKUP)
       ANTHROPIC_API_KEY  Claude API key for the photo check (console.anthropic.com)
       HASH_SALT          any random text; makes visitor counting impossible to reverse
     Optional:
       PLATE_DAILY_LIMIT  most paid plate lookups per day (default 60)
       AI_DAILY_LIMIT     most photo checks per day (default 100)
       PLATE_API_URL      only if you switch plate services; use {state} and {plate}
       PLATE_API_AUTH     bearer (default), x-api-key or query
       SITE_ORIGINS       extra allowed site addresses, comma separated, e.g. https://toplevelcollision.com
  C. Until a key is set, that feature says it's "coming soon" and points people to the other options.

PLATE LOOKUP
  Plates aren't in any free public database, so this uses a paid plate-to-VIN service, then the free
  government (NHTSA) decoder for year, make, model and trim. Built for auto.dev by default; any service
  that returns a VIN works via PLATE_API_URL. Costs run from a few cents to about 70 cents a lookup
  depending on the service and plan.
  Bill protection: 6 lookups per visitor per 10 minutes, a daily cap (PLATE_DAILY_LIMIT), and each
  answer is cached for 30 days so the same plate never costs twice. Plates are stored only as
  one-way hashes. Set a monthly spend limit in the service's own account too.

LEADS AND LOOKUP STATS (Owner dashboard)
  Open /owner/ on the live site, scroll to "Leads and lookups", enter OWNER_PASSCODE.
  - Every estimate request: name, phone, car, damage (3D quote or photo check), price range, insurance.
    Set each one to New / Called / Booked / Done, or delete it. Deleted automatically after 2 years.
  - Stats: car lookups (plate, VIN, make & model), top makes, models and years, most damaged parts,
    how bad the damage is, photo checks, 3D quotes sent, calls tapped, per-day chart.
  - Download spreadsheet: a CSV of the leads for Excel, Google Sheets or Power BI.
  Stored in Netlify Blobs (Netlify's built-in storage, part of this project). Nothing else to sign up for.
  The dashboard is hidden from Google, and the data needs the passcode. Wrong guesses lock out for an hour.

PHOTO CHECK
  Customers upload damage photos; Claude rates each spot minor / moderate / major and the site shows a
  sample price. Needs ANTHROPIC_API_KEY (pay per use, a few cents a check). Limits: 5 per visitor per
  10 minutes and AI_DAILY_LIMIT a day. Set a monthly spend limit in the Anthropic console.
  Prices are the SAMPLE ranges in public/app.js (PARTS). Replace them with the shop's real numbers.

SECURITY BUILT IN
  - Locked library files (integrity hashes) and a strict Content Security Policy
  - Security headers (public/_headers): HSTS, no framing, no sniffing, strict referrer, camera/mic/location off
  - Every /api function: only this site can call it, input is checked and size-limited, rate limits per visitor
  - Keys and the owner passcode live only in Netlify's environment variables, never in the site files
  - Estimate form: hidden spam trap, too-fast-to-be-human check, one send per minute, photos only,
    shrunk and stripped of location data on the phone, length limits, phone check
  - Everything visitors type is shown back as plain text, never as code
  - Analytics only load after the visitor says yes

BEFORE GOING LIVE
  - Replace SAMPLE reviews, rating, prices and payment methods with the shop's real info.
  - Have the shop review the privacy policy page (#privacy).
  - Put the domain, hosting, Google and form accounts in the shop's name with two-factor on.
  - The 3D car is a studio stand-in (CC BY 4.0, credited in the footer).
