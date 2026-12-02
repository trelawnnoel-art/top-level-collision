TOP LEVEL COLLISION - website by TREMAX Digital Enterprise

FILES
  index.html    the website
  config.js     SETTINGS (see below)
  app.js        the website's code
  owner/        the PRIVATE owner dashboard (SEO + Google Analytics)
  owner.js      the dashboard's code
  car.json      the 3D car model
  og-image.jpg  the picture that shows when someone texts or posts the link
  _headers      security headers (Netlify reads this automatically)
  vercel.json   the same security headers if you host on Vercel
  robots.txt, sitemap.xml   tell Google what to index
  404.html      the "page not found" page
  functions/api/assess.js   the PHOTO CHECK server function (keeps the AI key secret)

HOW TO OPEN IT
  The 3D car only loads from a web server. Double-clicking index.html won't work.
  VS Code: install "Live Server", right-click index.html, Open with Live Server.
  Public link: drag this whole folder onto https://app.netlify.com/drop

SETTINGS (config.js)
  SITE_URL       the live domain
  GA_ID          Google Analytics 4 ID (starts with G-). Turns on analytics + the consent banner.
  LOOKER_URL     Looker Studio "embed report" link. Shows real numbers in the Owner dashboard.
  FORM_ENDPOINT  Formspree (or similar) form address. Makes the estimate form actually send.
  AI_ENDPOINT    '/api/assess' turns on the photo damage check (set up below first).
  Also paste the Google Search Console code into the google-site-verification tag in index.html.

PHOTO CHECK (customers upload damage photos, AI rates minor / moderate / major + sample price)
  Runs on Claude through a small server function, so the AI key never goes in the website.
  1. Get an API key at console.anthropic.com (pay per use; a photo check costs a few cents).
  2. Host on Cloudflare Pages (the functions/ folder deploys with the site automatically).
  3. Cloudflare Pages > Settings > Variables and secrets, add:
       ANTHROPIC_API_KEY = your key (type: Secret)
       SITE_ORIGIN       = https://toplevelcollision.com
  4. In config.js set AI_ENDPOINT:'/api/assess'.
  5. Protect your bill: Cloudflare > Security > WAF > Rate limiting rule on /api/assess,
     e.g. 5 requests per minute per visitor. Also set a monthly spend limit in the Anthropic console.
  Until it's on, the photo box tells customers to send photos with the estimate form instead.
  Prices shown are the SAMPLE ranges in app.js (PARTS). Replace them with the shop's real numbers.

OWNER DASHBOARD (private, not linked anywhere on the public site)
  Address: https://toplevelcollision.com/owner/
  It's hidden from Google (robots.txt + noindex), but hidden is not locked. LOCK IT at launch:
    Free way: host on Cloudflare Pages, then Cloudflare Zero Trust > Access > add an application
    for toplevelcollision.com/owner/* and allow only your email and the shop owner's email.
    Anyone else gets a login screen; you two get a one-time code by email. Free for up to 50 people.
    (Netlify and Vercel can password-protect it too, but only on paid plans.)
  The SEO checks read the public home page live. Visitor numbers are SAMPLE data until GA_ID and
  LOOKER_URL are set, and the Looker report only shows to Google accounts you share it with.

SECURITY BUILT IN
  - Locked library files (integrity hashes) and a strict Content Security Policy
  - Security headers: HSTS, no framing, no sniffing, strict referrer, camera/mic/location off
  - Estimate form: hidden spam trap, too-fast-to-be-human check, one send per minute,
    photos only (6 max, 10 MB each), length limits, phone check
  - Everything visitors type is shown back as plain text, never as code
  - Email address is only built when someone taps it, so spam bots can't scrape it
  - Analytics only load after the visitor says yes

BEFORE GOING LIVE
  - Replace SAMPLE reviews, rating, prices and payment methods with the shop's real info.
  - Have the shop review the privacy policy page (#privacy).
  - Put the domain, hosting, Google and form accounts in the shop's name with two-factor on.
  - Pages use # links right now, so Google sees one page. For best SEO, publish
    /services, /contact and /3d-damage as separate pages at launch.
  - The 3D car is a studio stand-in (CC BY 4.0, credited in the footer).
