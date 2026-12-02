/* Top Level Collision: SETTINGS. Fill these in at launch.
   Used by the website (app.js) and the private owner dashboard (owner.js). */
window.TLC=(()=>{
const CONFIG={
  SITE_URL:'https://toplevelcollision.com/', // the live domain
  GA_ID:'',          // Google Analytics 4 measurement ID, e.g. 'G-AB12CD34EF'
  LOOKER_URL:'',     // Looker Studio "embed report" link for the owner dashboard
  FORM_ENDPOINT:'netlify',   // 'netlify' = Netlify Forms emails each request to the shop (set the email in Netlify > Forms > notifications). Or a Formspree address.
  AI_ENDPOINT:'/api/assess',   // photo damage check (turns on once ANTHROPIC_API_KEY is set in Netlify)
  DATA_API:'/api',        // plate lookup, saved leads and lookup stats (Netlify functions). '' turns them off.
  PARTS_SOURCES:[]      // where the shop really buys parts, shown in quotes. e.g. ['Honda and Toyota dealers in Queens (OEM)','LKQ (recycled and certified aftermarket)']
};

/* Each page's Google title (t) and description (d). */
const PAGE_META={
  home:{name:'Home',t:'Collision Repair in Queens Village, NY | Top Level Collision',d:'Collision repair, paint matching and frame work at 206-12 Jamaica Ave, Queens Village, NY. 24-hour towing, insurance claims handled and rentals arranged.'},
  mycar:{name:'Your car in 3D',t:'Check Your Car’s Damage in 3D | Top Level Collision',d:'Enter your VIN, tap each damaged panel on a 3D car and get a ballpark repair price in seconds. Then send the list to our Queens Village shop.'},
  services:{name:'Services',t:'Auto Body, Paint & Frame Repair | Top Level Collision',d:'Collision and auto body repair, computer paint matching, frame straightening, bumpers, paintless dent removal, 24-hour towing and rentals in Queens.'},
  payment:{name:'Payment',t:'Payment & Insurance Options | Top Level Collision',d:'We bill your insurance directly so you pay only your deductible. We also take cards, cash, Zelle, Apple Pay and Google Pay, with financing available.'},
  contact:{name:'Contact',t:'Free Estimate & 24hr Towing, Queens | Top Level Collision',d:'Get a free collision repair estimate with photos of the damage, or call 929-405-1111 for 24-hour towing. 206-12 Jamaica Ave, Queens Village, NY.'},
  privacy:{name:'Privacy',t:'Privacy Policy | Top Level Collision',d:'How Top Level Collision collects, uses and protects the details you send with an estimate request, and how analytics are used on this site.'},
  owner:{name:'Owner dashboard',t:'Site Dashboard | Top Level Collision',d:'SEO health and visitor numbers for the Top Level Collision website.',noindex:true}
};
return{CONFIG,PAGE_META};
})();

/* Light or dark: remembers the visitor's choice. Dark is the default look. */
(()=>{let m=null;try{m=localStorage.getItem('tlcMode')}catch(e){}
  if(m==='light')document.documentElement.dataset.mode='light';})();
