/* Top Level Collision site script. Settings are at the top. */
{
/* ============================================================
   SETTINGS: fill these in at launch
   ============================================================ */
const {CONFIG,PAGE_META}=window.TLC; // settings live in config.js
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
if(!document.documentElement.lang)document.documentElement.lang='en';
const R=matchMedia('(prefers-reduced-motion: reduce)').matches;
const SMALL=matchMedia('(max-width: 760px)').matches||matchMedia('(pointer: coarse)').matches;
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const money=n=>'$'+(Math.round(n/10)*10).toLocaleString('en-US');
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('on'),3200)}

/* ---------- content ---------- */
const I={crash:'<path d="M3 15l2-5h10l3 4h3v3H3z"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>',body:'<path d="M14 7a4 4 0 0 0 5 5l-9 9-3-3 9-9a4 4 0 0 1-2-2z"/>',paint:'<path d="M4 4h12v6H4zM16 7h3v5h-8v3"/><rect x="9" y="15" width="4" height="6" rx="1"/>',frame:'<path d="M3 8h18M3 16h18M7 4v16M17 4v16"/>',bump:'<path d="M3 12q9-8 18 0v4H3z"/>',dent:'<circle cx="12" cy="12" r="8"/><path d="M8 12q4 4 8 0"/>',tow:'<path d="M2 17V9h11l3-3h4v11z"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3"/>',shield:'<path d="M12 3 4 7v5c0 5 3.5 8 8 9 4.5-1 8-4 8-9V7z"/><path d="m9 12 2 2 4-4"/>',card:'<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18"/>',cash:'<rect x="3" y="7" width="18" height="10" rx="2"/><circle cx="12" cy="12" r="2.5"/>',z:'<path d="M6 6h12L6 18h12"/>',phone:'<rect x="7" y="3" width="10" height="18" rx="2"/>',fin:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'};
const svg=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[k]}</svg>`;
const SVC=[['Collision repair','crash','Frame straightening to dent removal, back to factory specs after an accident.'],['Auto body repair','body','Minor dings to full panel replacement with quality materials.'],['Paint matching','paint','Computer color matching and premium paint for an invisible repair.'],['Frame & structural','frame','Precision measuring and straightening with strict alignment checks.'],['Bumper repair','bump','Repair or replace with OEM or quality aftermarket parts.'],['Paintless dent removal','dent','Small dents out without repainting, keeping the original finish.'],['24-hour towing','tow','Day or night, one call gets your car picked up.'],['Rental assistance','key','We help set up a rental so you’re never without a car.']];
const REV=[['Andre P.','Local Guide · 14 reviews','3 weeks ago','They handled everything with my insurance and the car came back looking better than before the accident.','#b23a48'],['Shanice M.','6 reviews','1 month ago','Called at 2am after a fender bender and they towed me in. Honest price and fast turnaround.','#3a6fb2'],['Kevin L.','Local Guide · 31 reviews','2 months ago','Paint match is perfect. You can’t tell which door was redone.','#3d8a5f'],['Maria G.','2 reviews','3 months ago','They sent me photos the whole time. Professional from start to finish.','#8a5a3d'],['Devon R.','9 reviews','4 months ago','Rental was set up the same day. Easiest body shop experience I’ve had in Queens.','#6b4fa0'],['Tasha W.','Local Guide · 22 reviews','5 months ago','Rear bumper and trunk after getting hit on the Belt. Done in four days and they dealt with the other driver’s insurance for me.','#a0743a']];
const GL=`<svg class="glogo" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.5 12.3c0-.8-.1-1.5-.2-2.3H12v4.3h5.9a5 5 0 0 1-2.2 3.3v2.7h3.5c2.1-1.9 3.3-4.7 3.3-8z"/><path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.5-2.7c-1 .7-2.3 1.1-3.8 1.1-2.9 0-5.4-2-6.3-4.6H2.1v2.8A11 11 0 0 0 12 23z"/><path fill="#FBBC05" d="M5.7 14.1a6.6 6.6 0 0 1 0-4.2V7.1H2.1a11 11 0 0 0 0 9.8z"/><path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.7l3.2-3.2A11 11 0 0 0 2.1 7.1l3.6 2.8C6.6 7.4 9.1 5.4 12 5.4z"/></svg>`;
const PAY=[['Insurance direct','All major insurers. You pay your deductible.','shield'],['Credit and debit','Visa, Mastercard, Amex, Discover','card'],['Cash','Paid at pickup','cash'],['Zelle','Bank transfer','z'],['Apple Pay and Google Pay','Tap to pay in the shop','phone'],['Financing','Split bigger repairs into payments','fin']];
$('#svcs').innerHTML=SVC.map(([t,k,d])=>`<div class="svc">${svg(k)}<h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('');
$('#e-svc').innerHTML=SVC.map(s=>`<option>${esc(s[0])}</option>`).join('')+'<option>Not sure</option>';
$('#revs').innerHTML=REV.map(([n,m,w,t,c])=>`<article class="rev"><div class="rv-who"><span class="rv-av" style="background:${c}">${esc(n[0])}</span><div><b>${esc(n)}</b><small>${esc(m)}</small></div>${GL}</div><div class="rv-top"><span class="stars">★★★★★</span><small>${esc(w)}</small></div><p>${esc(t)}</p></article>`).join('');
$('#dist').innerHTML=[[5,88],[4,8],[3,2],[2,1],[1,1]].map(([k,v])=>`<div><span>${k}</span><i><b style="width:${v}%"></b></i><span>${v}%</span></div>`).join('');
$('#pays').innerHTML=PAY.map(([t,d,k])=>`<div class="pay">${svg(k)}<div><b>${esc(t)}</b><span>${esc(d)}</span></div></div>`).join('');

/* ---------- analytics: Google Analytics 4, only after the visitor says yes ---------- */
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
let gaOn=false;
function loadGA(){
  if(gaOn||!CONFIG.GA_ID)return;gaOn=true;
  window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};
  gtag('js',new Date());gtag('config',CONFIG.GA_ID,{send_page_view:false,anonymize_ip:true});
  const sc=document.createElement('script');sc.async=true;sc.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(CONFIG.GA_ID);document.head.appendChild(sc);
  track('page_view',{page_title:document.title,page_location:location.href});
}
function track(name,params){if(gaOn&&window.gtag)gtag('event',name,params||{})}
/* the shop's own stats: car type and damage picks only, never names, phones, plates or VINs */
function logData(ev){if(!CONFIG.DATA_API)return;try{const b=new Blob([JSON.stringify(ev)],{type:'application/json'});if(!(navigator.sendBeacon&&navigator.sendBeacon(CONFIG.DATA_API+'/track',b)))fetch(CONFIG.DATA_API+'/track',{method:'POST',body:b,keepalive:true}).catch(()=>{})}catch(e){}}
if(CONFIG.GA_ID){const c=store.get('tlcConsent');if(c==='yes')loadGA();else if(c!=='no')$('#consent').hidden=false}
$('#cYes').addEventListener('click',()=>{store.set('tlcConsent','yes');$('#consent').hidden=true;loadGA()});
$('#cNo').addEventListener('click',()=>{store.set('tlcConsent','no');$('#consent').hidden=true});
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="tel:"]');if(a){track('click_call',{link_text:a.textContent.trim().slice(0,40)});logData({t:'call'})}
  const d=e.target.closest('a[href*="google.com/maps"]');if(d){track('click_directions');logData({t:'directions'})}});

/* "Is my insurance accepted?" (the shop takes every insurer) */
$('#insQ').addEventListener('submit',e=>{e.preventDefault();const v=$('#insIn').value.trim().slice(0,40),o=$('#insA');
  o.textContent=v?`Yes, we work with ${v}. Bring your claim number, or call 929-405-1111 and we’ll start the claim with you.`:'Yes. We work with every insurance company. Type yours to check.';o.hidden=false;track('insurance_check',{})});

/* phone: dock each story card just above the bottom of the screen, so the car stays in view above it */
/* how far down the screen a story card sits on a phone: above the thumb bar, never under the header */
/* uses the studio's height (100svh), which stays put while the phone's address bar slides in and out */
const dockTop=c=>{const bar=$('.mbar'),bh=bar&&getComputedStyle(bar).display!=='none'?bar.offsetHeight:0,vh=($('#stick')||{}).clientHeight||innerHeight;return Math.max(76,vh-c.offsetHeight-14-bh)};
{const dock=()=>{const ph=innerWidth<=760;$$('#story .card').forEach(c=>{if(ph){const v=dockTop(c)+'px';if(c.style.getPropertyValue('--dock')!==v)c.style.setProperty('--dock',v)}else c.style.removeProperty('--dock')})};
  addEventListener('resize',dock);addEventListener('load',dock);if(document.fonts)document.fonts.ready.then(dock);dock();}

/* light / dark switch */
{const mb=$('#modeBtn'),tc=$('meta[name=theme-color]');
  const set=m=>{if(m==='light')document.documentElement.dataset.mode='light';else delete document.documentElement.dataset.mode;
    mb.setAttribute('aria-label',m==='light'?'Switch to dark mode':'Switch to light mode');const mt=$('#modeTxt');if(mt)mt.textContent=m==='light'?'Dark mode':'Light mode';if(tc)tc.content=m==='light'?'#f3f1ed':'#0b0b0c';dispatchEvent(new Event('tlcmode'))};
  set(document.documentElement.dataset.mode||'dark');
  $('#modeBtn2').addEventListener('click',()=>mb.click());
  mb.addEventListener('click',()=>{const m=document.documentElement.dataset.mode==='light'?'dark':'light';set(m);store.set('tlcMode',m);track('theme_switch',{mode:m})});}

/* pages: each menu item opens its own page */
const PAGES=[...new Set($$('[data-page]').flatMap(e=>e.dataset.page.split(' ')))];

function setMeta(h){const m=PAGE_META[h],url=CONFIG.SITE_URL+(h==='home'?'':'#'+h);
  document.title=m.t;$('#mdesc').content=m.d;$('#ogt').content=m.t;$('#ogd').content=m.d;$('#ogu').content=url;$('#canon').href=url;$('#mrobots').content=m.noindex?'noindex, nofollow':'index, follow'}
function route(){
  let h=location.hash.slice(1);const sec=['reviews','insurance'].includes(h)?h:null,toReviews=h==='reviews';if(sec||!PAGES.includes(h))h='home';
  if(typeof Intro!=='undefined'&&Intro.on&&h!=='home')Intro.skip();
  $$('[data-page]').forEach(el=>el.hidden=!el.dataset.page.split(' ').includes(h));
  $$('[data-nav]').forEach(a=>a.dataset.nav===(sec||h)?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  closeMenu();setMeta(h);track('page_view',{page_title:document.title,page_location:location.href});if(h==='owner')window.TLCOwner?.render();
  if(sec)requestAnimationFrame(()=>requestAnimationFrame(()=>{const y=$('#'+sec).getBoundingClientRect().top+scrollY-70;scrollTo({top:y,behavior:'instant'})}));else scrollTo({top:0,behavior:'instant'});
  dispatchEvent(new Event('resize'));
}
const menu=$('#menu'),mb=$('#menuBtn');
function closeMenu(){menu.hidden=true;mb.setAttribute('aria-expanded','false')}
mb.addEventListener('click',e=>{e.stopPropagation();const open=menu.hidden;menu.hidden=!open;mb.setAttribute('aria-expanded',String(open));if(open)menu.querySelector('[aria-current]')?.focus()});
document.addEventListener('click',e=>{if(!menu.hidden&&!e.target.closest('#menu'))closeMenu()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){closeMenu();mb.focus()}});
menu.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu()});
addEventListener('hashchange',route);
$('#mailme').addEventListener('click',e=>{const a=e.currentTarget;if(a.dataset.on)return;e.preventDefault();const m=a.dataset.u+'@'+a.dataset.d;a.textContent=m;a.href='mailto:'+m;a.dataset.on='1'});
const rv=$('#revs');$('#rn').addEventListener('click',()=>rv.scrollBy({left:rv.clientWidth*.8,behavior:'smooth'}));$('#rp').addEventListener('click',()=>rv.scrollBy({left:-rv.clientWidth*.8,behavior:'smooth'}));
rv.addEventListener('keydown',e=>{if(e.key==='ArrowRight')$('#rn').click();if(e.key==='ArrowLeft')$('#rp').click()});
/* estimate form: validation, spam traps, upload limits, one send per minute */
const MAXF=6,MAXB=10*1024*1024,OKTYPES=['image/jpeg','image/png','image/webp','image/heic','image/heif'];const formT0=Date.now();
function photoCheck(){const f=[...$('#e-photos').files],pe=$('#e-perr');let msg='';
  if(f.length>MAXF)msg=`Please choose up to ${MAXF} photos.`;else if(f.some(x=>x.type&&!OKTYPES.includes(x.type)))msg='Photos only, please: JPG, PNG, WebP or HEIC.';else if(f.some(x=>x.size>MAXB))msg='Each photo needs to be under 10 MB.';
  pe.textContent=msg;pe.hidden=!msg;$('#e-pl').textContent=f.length&&!msg?`${f.length} photo${f.length>1?'s':''} added`:'Add photos of the damage (up to 6, 10 MB each)';return!msg}
$('#e-photos').addEventListener('change',photoCheck);
$('#est').addEventListener('submit',async e=>{
  e.preventDefault();const f=e.currentTarget,err=$('#e-err'),ok=$('#ok'),btn=$('#e-send');err.hidden=true;ok.classList.remove('on');
  $('#e-name').value=$('#e-name').value.trim();const ph=$('#e-phone'),pd=ph.value.replace(/\D/g,'');
  ph.setCustomValidity(pd.length>=10&&pd.length<=11&&!/[^0-9()+\-.\s]/.test(ph.value)?'':'bad');
  const bad=[...f.querySelectorAll('input:not([type=file]):not([type=hidden]):not(#e-web),textarea')].find(i=>!i.checkValidity());
  if(bad){err.textContent=bad.id==='e-phone'?'Please enter a 10-digit phone number we can call, like 929-405-1111.':bad.name==='airbags'?'Please tell us if any airbags went off.':`Please fill in your ${bad.name}.`;err.hidden=false;if(bad.name==='airbags')$('#eBag').classList.add('bad');bad.focus();return}
  if(!photoCheck())return;
  const done=m=>{ok.textContent=m;ok.classList.add('on')};
  if($('#e-web').value||Date.now()-formT0<3000){done('Thanks! We’ll be in touch shortly.');return} /* bots fill hidden fields or submit instantly: pretend it worked, send nothing */
  const last=+store.get('tlcSent')||0;if(Date.now()-last<60000){done('We already have your request. We’ll call you shortly, or call us at 929-405-1111.');return}
  if(!CONFIG.FORM_ENDPOINT){done('Got it. This is a preview, so nothing was sent. On the live site this goes straight to the shop.');track('generate_lead',{method:'estimate_form',preview:true});return}
  btn.disabled=true;btn.textContent='Sending…';
  try{
    /* photos are shrunk on the phone first (faster to send, no location data, fits the form service's size limit) */
    const fd=new FormData(f),pics=[...$('#e-photos').files].slice(0,MAXF);fd.delete('photos');for(let i=1;i<=6;i++)fd.delete('photo'+i);
    for(let i=0;i<pics.length;i++){let b=pics[i];try{b=await Snap.prep(pics[i])}catch(_){if(b.size>3.5*1024*1024)continue}fd.append('photo'+(i+1),b,`damage-${i+1}.jpg`)}
    const netlify=CONFIG.FORM_ENDPOINT==='netlify';
    const r=await fetch(netlify?'/':CONFIG.FORM_ENDPOINT,{method:'POST',body:fd,headers:netlify?{}:{Accept:'application/json'}});if(!r.ok)throw 0;
    if(CONFIG.DATA_API){const v=VS.veh.sample?{}:VS.veh,qt=quoteLines();
      fetch(CONFIG.DATA_API+'/lead',{method:'POST',headers:{'Content-Type':'application/json'},keepalive:true,body:JSON.stringify({
        name:fd.get('name'),phone:fd.get('phone'),vehicle:fd.get('vehicle'),service:fd.get('service'),insurance:fd.get('insurance'),message:fd.get('message'),website:fd.get('website'),
        airbags:fd.get('airbags'),damage_check:fd.get('damage_check'),veh:{year:v.year,make:v.make,model:v.model,trim:v.trim,vin:v.vin},quote:qt,
        est:{lo:qt.reduce((s,q)=>s+q.lo,0),hi:qt.reduce((s,q)=>s+q.hi,0)},photos:pics.length,src:VS.leadSrc||'form'})}).catch(()=>{})}
    store.set('tlcSent',String(Date.now()));track('generate_lead',{method:'estimate_form'});f.reset();photoCheck();done('Sent. We’ll call you within one business day, usually much sooner.')}
  catch(_){err.textContent='That didn’t go through. Please try again, or call us at 929-405-1111.';err.hidden=false}
  finally{btn.disabled=false;btn.textContent='Request my estimate'}
});

/* ============================================================
   INTRO: the car crashes into the name, the name gets repaired
   ============================================================ */
/* ============================================================
   SOUND: every effect is made live with the Web Audio API (no sound files to download).
   Browsers only allow sound after a tap, so it starts muted with a "Sound" button in the intro.
   ============================================================ */
const SFX=(()=>{
  let ac=null,out=null,noiseBuf=null,want=false;const last={};
  try{want=localStorage.getItem('tlcSound')==='1'}catch(e){}
  function ctx(){
    if(ac)return ac;const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;
    ac=new C();const comp=ac.createDynamicsCompressor();comp.threshold.value=-14;comp.ratio.value=6;
    out=ac.createGain();out.gain.value=.8;out.connect(comp);comp.connect(ac.destination);
    noiseBuf=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
    return ac;
  }
  const live=()=>want&&ac&&ac.state==='running';
  const gap=(k,ms)=>{const n=performance.now();if(last[k]&&n-last[k]<ms)return false;last[k]=n;return true};
  function env(g,t,a,peak,dec,end=.0001){g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(end,t+a+dec)}
  function noise(t,dur,{type='bandpass',f=1000,q=1,f2=null,peak=.5,a=.005,pan=0}={}){
    const s=ac.createBufferSource();s.buffer=noiseBuf;s.loop=true;const fl=ac.createBiquadFilter();fl.type=type;fl.frequency.setValueAtTime(f,t);fl.Q.value=q;
    if(f2)fl.frequency.exponentialRampToValueAtTime(f2,t+dur);const g=ac.createGain();env(g,t,a,peak,dur);
    const p=ac.createStereoPanner?ac.createStereoPanner():null;s.connect(fl);fl.connect(g);if(p){p.pan.value=pan;g.connect(p);p.connect(out)}else g.connect(out);
    s.start(t,Math.random());s.stop(t+a+dur+.05);
  }
  function tone(t,dur,{f=200,f2=null,type='sine',peak=.4,a=.005,pan=0}={}){
    const o=ac.createOscillator();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur);
    const g=ac.createGain();env(g,t,a,peak,dur);const p=ac.createStereoPanner?ac.createStereoPanner():null;o.connect(g);
    if(p){p.pan.value=pan;g.connect(p);p.connect(out)}else g.connect(out);o.start(t);o.stop(t+a+dur+.05);
  }
  const P=x=>Math.max(-1,Math.min(1,(x/innerWidth)*2-1)); /* left/right from screen position */
  const fx={
    rev(){ /* engine pulling in + tire chirp */
      const t=ac.currentTime,o=ac.createOscillator(),o2=ac.createOscillator(),g=ac.createGain(),lp=ac.createBiquadFilter();
      o.type='sawtooth';o2.type='square';o.frequency.setValueAtTime(55,t);o.frequency.exponentialRampToValueAtTime(150,t+1.1);o2.frequency.setValueAtTime(56.5,t);o2.frequency.exponentialRampToValueAtTime(152,t+1.1);
      lp.type='lowpass';lp.frequency.setValueAtTime(380,t);lp.frequency.exponentialRampToValueAtTime(1400,t+1.1);lp.Q.value=4;
      g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.22,t+.25);g.gain.setValueAtTime(.22,t+.9);g.gain.exponentialRampToValueAtTime(.0001,t+1.6);
      o.connect(lp);o2.connect(lp);lp.connect(g);g.connect(out);o.start(t);o2.start(t);o.stop(t+1.7);o2.stop(t+1.7);
      noise(t+.35,.55,{f:2600,f2:1800,q:9,peak:.16,a:.06,pan:.5});
    },
    ping(x){if(!gap('ping',70))return;const t=ac.currentTime,f=700+Math.random()*700;tone(t,.25,{f,type:'triangle',peak:.12,pan:P(x)});noise(t,.06,{f:4000,q:2,peak:.12,pan:P(x)})},
    crash(x){ /* boom + crunch + glass */
      const t=ac.currentTime,p=P(x);
      tone(t,.6,{f:110,f2:38,type:'sine',peak:.95,a:.002});
      noise(t,.08,{type:'lowpass',f:6000,peak:.9,a:.001,pan:p});
      noise(t+.01,.55,{f:900,f2:300,q:1.2,peak:.6,a:.004,pan:p});
      for(let i=0;i<7;i++)tone(t+.02+Math.random()*.09,.18,{f:180+Math.random()*420,f2:90,type:'square',peak:.08,pan:p});
      for(let i=0;i<22;i++){const d=.05+Math.random()*.85;tone(t+d,.12+Math.random()*.25,{f:2400+Math.random()*4200,type:'sine',peak:.05+Math.random()*.06,a:.001,pan:Math.max(-1,Math.min(1,p+(Math.random()-.5)))});noise(t+d,.03,{type:'highpass',f:6000,peak:.05,a:.001})}
    },
    clink(x){if(!gap('clink',90))return;const t=ac.currentTime;tone(t,.12,{f:1500+Math.random()*1500,type:'triangle',peak:.06,pan:P(x)})},
    wrench(){ /* air ratchet before the repair */
      const t=ac.currentTime;for(let i=0;i<16;i++)noise(t+i*.028,.018,{f:1800,q:3,peak:.22,a:.002,pan:-.2});tone(t,.5,{f:420,f2:380,type:'sawtooth',peak:.03});
    },
    weld(x){if(!gap('weld',85))return;const t=ac.currentTime;noise(t,.16+Math.random()*.1,{type:'highpass',f:3200,q:.7,peak:.09,a:.003,pan:P(x)});tone(t,.1,{f:120,type:'square',peak:.025,pan:P(x)})},
    tick(x){if(!gap('tick',55))return;const t=ac.currentTime;tone(t,.09,{f:2200,type:'triangle',peak:.07,pan:P(x)});tone(t+.012,.14,{f:3300,type:'sine',peak:.04,pan:P(x)})},
    shine(){const t=ac.currentTime;[[659.3,0],[987.8,.11],[1318.5,.22]].forEach(([f,d])=>{tone(t+d,1.6,{f,type:'sine',peak:.14,a:.01});tone(t+d,1.2,{f:f*2,type:'sine',peak:.03,a:.01})})},
    whoosh(){const t=ac.currentTime;noise(t,.6,{f:400,f2:2400,q:.8,peak:.16,a:.25})}
  };
  function play(name,...args){if(!live())return;try{fx[name](...args)}catch(e){}}
  async function enable(on){
    want=on;try{localStorage.setItem('tlcSound',on?'1':'0')}catch(e){}
    if(on){const c=ctx();if(c&&c.state!=='running'){try{await c.resume()}catch(e){}}}
    paint();
  }
  function paint(){const b=$('#isound');if(!b)return;const on=live();b.setAttribute('aria-pressed',on);b.querySelector('span').textContent=on?'Sound on':'Sound';}
  /* if they chose sound before, start it on their first tap anywhere */
  const kick=()=>{if(want){ctx();ac&&ac.resume().then(paint).catch(()=>{})}};
  ['pointerdown','keydown'].forEach(t=>addEventListener(t,kick,{once:true,capture:true}));
  return{play,enable,paint,get on(){return live()},get want(){return want}};
})();

const Intro=(()=>{
  const ov=$('#intro'),ti=$('#ititle'),sub=$('#isub'),prog=$('#iprog'),cv=$('#sparks'),cx=cv.getContext('2d');
  let L=[],P=[],on=false,raf=0,last=0,tCrash=0,phase='idle',groundY=0,onDone=null,timers=[];
  /* split the title into letters */
  ti.querySelectorAll('.ln').forEach(ln=>{const t=ln.textContent;ln.textContent='';[...t].forEach(ch=>{const s=document.createElement('span');s.className='ltr'+(ch===' '?' sp':'');s.textContent=ch===' '?'\u00a0':ch;ln.appendChild(s)})});
  const els=[...ti.querySelectorAll('.ltr:not(.sp)')];
  function layout(){
    const ty=SMALL?.27:.42;ti.style.transform='none';ti.style.top='0px';
    const h=ti.offsetHeight,top=Math.max(86,innerHeight*ty-h/2);ti.style.top=top+'px';
    prog.style.top=(top+h+26)+'px';sub.style.top=(top+h+18)+'px';
    const d=Math.min(devicePixelRatio||1,2);cv.width=innerWidth*d;cv.height=innerHeight*d;cx.setTransform(d,0,0,d,0,0);
    groundY=innerHeight*(SMALL?.62:.86);
    L.forEach(l=>{const t=l.el.style.transform;l.el.style.transform='none';const r=l.el.getBoundingClientRect();l.hx=r.left+r.width/2;l.hy=r.top+r.height/2;l.h=r.height;l.el.style.transform=t});
  }
  function reset(){
    timers.forEach(clearTimeout);timers=[];P=[];
    L=els.map((el,i)=>({el,i,x:0,y:-50,r:0,sk:0,s:1.25,o:0,vx:0,vy:0,vr:0,st:'in',t0:performance.now()+i*42,hit:false,hurt:false}));
    els.forEach(e=>{e.classList.remove('hurt');e.style.opacity=0});
    /* snap everything back with no transitions, so a replay never slides the title in from the logo */
    ti.style.transition=ov.style.transition='none';
    ti.classList.remove('shine');sub.classList.remove('on');ov.classList.remove('out');ov.style.display='';ti.style.opacity='';ti.style.transform='none';
    prog.style.display='';layout();void ti.offsetWidth;ti.style.transition=ov.style.transition='';
    /* first visit: the title's font may still be downloading. Its stand-in font is a different size, so the letters
       would jump when it swaps and the car would hit where they used to be. Keep them hidden until the real font is in
       (8 s at most; the much bigger car download nearly always takes longer anyway), measure, then drop them in. A replay has the font already and starts straight away. */
    const f=getComputedStyle(els[0]||ti),spec=f.fontWeight+' '+f.fontSize+' '+f.fontFamily;
    let need=false;try{need=!!document.fonts&&(document.fonts.status==='loading'||!document.fonts.check(spec))}catch(e){}
    if(need){L.forEach(l=>l.st='hold');const myL=L;
      Promise.race([document.fonts.load(spec).catch(()=>{}),new Promise(r=>setTimeout(r,8000))]).then(()=>{
        if(!on||L!==myL)return;layout();const t=performance.now();L.forEach(l=>{if(l.st==='hold'){l.st='in';l.t0=t+l.i*42}})})}
  }
  /* resolves once every letter has landed, so the drive never starts over a half-built title */
  const lettersIn=()=>new Promise(res=>{const chk=()=>{if(!on||L.every(l=>l.st!=='hold'&&l.st!=='in'))res();else requestAnimationFrame(chk)};chk()});
  const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
  function spark(x,y,n,spd,kind){for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,v=spd*(.3+Math.random());P.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-(kind==='weld'?60:180),life:1,dec:kind==='weld'?1.6+Math.random()*1.4:.7+Math.random()*.9,kind:kind||'spark',w:1+Math.random()*1.6,c:kind==='debris'?(Math.random()<.6?'#5e0a12':'#c9c9c9'):null,rot:Math.random()*6,vr:(Math.random()-.5)*14})}}
  function knock(l,vx,vy,strong){
    if(l.hit)return;l.hit=true;l.hurt=true;l.el.classList.add('hurt');l.st='fly';
    l.vx=vx+(Math.random()-.5)*260;l.vy=vy-(strong?520+Math.random()*520:260+Math.random()*260);l.vr=(Math.random()-.5)*(strong?900:500);
    spark(l.hx+l.x,l.hy+l.y,strong?26:12,strong?520:320);if(!strong)SFX.play('ping',l.hx+l.x);
  }
  function dent(l){if(l.hit||l.hurt)return;l.hurt=true;l.el.classList.add('hurt');l.st='dent';l.sk=(Math.random()-.5)*28;l.r=(Math.random()-.5)*14;l.y=Math.random()*14;l.s=.9+Math.random()*.06}
  function hit(rect,vel){ /* called every frame while the car is moving */
    if(!on||phase!=='drive'||!rect)return;
    L.forEach(l=>{const x=l.hx+l.x,y=l.hy+l.y;if(!l.hit&&x>rect.x0&&x<rect.x1&&y>rect.y0-l.h*.2&&y<rect.y1)knock(l,vel.x*.55,vel.y*.3,false)});
  }
  function crash(rect,vel){
    if(!on||phase!=='drive')return;phase='crashed';tCrash=performance.now();
    const fx=rect?rect.fx:innerWidth*.62,fy=rect?rect.fy:innerHeight*.45,vx=vel?vel.x:-900;
    const fl=$('#flash');fl.style.setProperty('--fx',fx+'px');fl.style.setProperty('--fy',fy+'px');fl.classList.remove('go');void fl.offsetWidth;fl.classList.add('go');
    const st=$('#stick');st.classList.remove('shake');void st.offsetWidth;st.classList.add('shake');
    spark(fx,fy,90,900);spark(fx,fy,40,520,'debris');SFX.play('crash',fx);
    const R1=Math.max(innerWidth*.2,180),R2=Math.max(innerWidth*.45,320);
    L.forEach(l=>{const x=l.hx+l.x,y=l.hy+l.y,d=Math.hypot(x-fx,y-fy),inR=rect&&x>rect.x0-40&&x<rect.x1+40&&y>rect.y0-l.h&&y<rect.y1+l.h*.5;
      if(inR||d<R1){const dir=Math.sign(x-fx)||1;knock(l,dir*(300+Math.random()*500)+vx*.35,0,true)}
      else if(d<R2)dent(l)});
    timers.push(setTimeout(()=>SFX.play('wrench'),1050));timers.push(setTimeout(repair,1450));
  }
  function repair(){
    phase='repair';const t=performance.now();let j=0;
    L.filter(l=>l.hurt).sort((a,b)=>a.hx-b.hx).forEach(l=>{l.st='fix';l.f0={x:l.x,y:l.y,r:l.r,sk:l.sk,s:l.s};l.t0=t+(j++)*95;l.dur=720});
    timers.push(setTimeout(()=>{ti.classList.add('shine');prog.style.display='none';sub.classList.add('on');SFX.play('shine')},j*95+900));
    timers.push(setTimeout(finish,j*95+2600));
  }
  function finish(){
    if(!on)return;phase='out';
    const lg=$('#hname').getBoundingClientRect(),tr=ti.getBoundingClientRect();
    const s=Math.min(.4,lg.height*1.6/tr.height);
    ti.style.transform=`translate(${lg.left+lg.width/2-(tr.left+tr.width/2)}px,${lg.top+lg.height/2-(tr.top+tr.height/2)}px) scale(${s})`;ti.style.opacity=0;
    sub.classList.remove('on');ov.classList.add('out');SFX.play('whoosh');document.body.classList.add('ready');timers.push(setTimeout(end,800));
  }
  function end(){
    if(!on)return;on=false;phase='idle';cancelAnimationFrame(raf);ov.style.display='none';
    document.documentElement.classList.remove('lock','intro');document.body.classList.add('ready');
    try{sessionStorage.setItem('tlcIntro','1')}catch(e){}
    if(onDone)onDone();
  }
  function loop(now){
    const dt=Math.min(.05,(now-last)/1000||0);last=now;
    cx.clearRect(0,0,innerWidth,innerHeight);
    L.forEach(l=>{
      if(l.st==='in'){const k=Math.max(0,Math.min(1,(now-l.t0)/380)),e=1-Math.pow(1-k,3);l.y=-50*(1-e);l.s=1.25-.25*e;l.o=e;if(k>=1){l.st='rest'}}
      else if(l.st==='fly'){l.vy+=2000*dt;l.x+=l.vx*dt;l.y+=l.vy*dt;l.r+=l.vr*dt;
        if(l.hy+l.y>groundY){l.y=groundY-l.hy;if(Math.abs(l.vy)>120){spark(l.hx+l.x,groundY,4,180);if(Math.abs(l.vy)>380)SFX.play('clink',l.hx+l.x)}l.vy*=-.32;l.vx*=.7;l.vr*=.55}}
      else if(l.st==='fix'){const k=Math.max(0,Math.min(1,(now-l.t0)/l.dur));if(k>0){const e=ease(k),f=l.f0;
          l.x=f.x*(1-e);l.y=f.y*(1-e)-Math.sin(Math.PI*e)*Math.min(140,Math.abs(f.y)*.4+40);l.r=f.r*(1-e);l.sk=f.sk*(1-e);l.s=f.s+(1-f.s)*e;
          if(k<1&&Math.random()<.55){spark(l.hx+l.x,l.hy+l.y+l.h*.3,3,240,'weld');SFX.play('weld',l.hx+l.x)}
          if(k>=1){SFX.play('tick',l.hx);l.st='rest';l.hit=false;l.hurt=false;l.el.classList.remove('hurt');spark(l.hx,l.hy+l.h*.35,14,300,'weld')}}}
      l.el.style.opacity=l.o;
      l.el.style.transform=`translate(${l.x.toFixed(1)}px,${l.y.toFixed(1)}px) rotate(${l.r.toFixed(1)}deg) skewX(${l.sk.toFixed(1)}deg) scale(${l.s.toFixed(3)})`;
    });
    cx.globalCompositeOperation='lighter';
    P=P.filter(p=>p.life>0);
    P.forEach(p=>{p.life-=p.dec*dt;p.vy+=(p.kind==='debris'?1500:900)*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;
      if(p.y>groundY&&p.vy>0){p.y=groundY;p.vy*=-.3;p.vx*=.6}
      if(p.kind==='debris'){cx.globalCompositeOperation='source-over';p.rot+=p.vr*dt;cx.save();cx.translate(p.x,p.y);cx.rotate(p.rot);cx.globalAlpha=Math.max(0,p.life);cx.fillStyle=p.c;cx.fillRect(-p.w*2,-p.w,p.w*4,p.w*2);cx.restore();cx.globalCompositeOperation='lighter';return}
      const a=Math.max(0,p.life);cx.strokeStyle=p.kind==='weld'?`rgba(170,210,255,${a})`:`rgba(255,${150+Math.floor(90*a)},${60+Math.floor(80*a)},${a})`;
      cx.lineWidth=p.w;cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(p.x-p.vx*.025,p.y-p.vy*.025);cx.stroke()});
    cx.globalCompositeOperation='source-over';cx.globalAlpha=1;
    raf=requestAnimationFrame(loop);
  }
  function start(done){
    onDone=done;on=true;phase='wait';document.documentElement.classList.add('lock','intro');document.body.classList.remove('ready');
    scrollTo({top:0,left:0,behavior:'instant'});reset();cancelAnimationFrame(raf);last=performance.now();raf=requestAnimationFrame(loop);
    timers.push(setTimeout(()=>{if(on&&phase==='wait')skip()},30000));
  }
  function ready(){ /* letters are in and the car is loaded: go */
    if(!on||phase!=='wait')return false;phase='drive';SFX.play('rev');prog.style.display='none';timers.push(setTimeout(()=>{if(on&&phase==='drive')crash(null,null)},4000));timers.push(setTimeout(()=>{if(on)skip()},14000));return true;
  }
  function skip(){if(!on)return;timers.forEach(clearTimeout);timers=[];L.forEach(l=>{l.st='rest';l.x=l.y=l.r=l.sk=0;l.s=1;l.o=1;l.hit=l.hurt=false;l.el.classList.remove('hurt')});ti.classList.add('shine');phase='out';finish()}
  $('#iskip').addEventListener('click',()=>skip());
  $('#isound').addEventListener('click',()=>SFX.enable(!SFX.on));SFX.paint();
  addEventListener('resize',()=>{if(on)layout()});
  /* first visit: the title shows in a stand-in font until the real one downloads, and the letters move when it swaps,
     so measure again once it's in (otherwise the car hits letters where they used to be) */
  if(document.fonts){document.fonts.ready.then(()=>{if(on)layout()});document.fonts.addEventListener&&document.fonts.addEventListener('loadingdone',()=>{if(on)layout()})}
  return{start,ready,lettersIn,hit,crash,skip,get on(){return on},get phase(){return phase},progress(p){prog.querySelector('b').style.setProperty('--p',p+'%')}};
})();

/* ============================================================
   3D: shared studio
   ============================================================ */
const isLight=()=>document.documentElement.dataset.mode==='light';
function studioEnv(renderer,light=isLight()){
  /* the car reflects the room it sits in: a dark studio, or a bright white cyclorama in light mode */
  const s=new THREE.Scene(),M=v=>new THREE.MeshBasicMaterial({color:new THREE.Color().setScalar(v),side:THREE.DoubleSide});
  const room=new THREE.Mesh(new THREE.BoxGeometry(34,16,34),new THREE.MeshBasicMaterial({color:light?0x3a3936:0x0b0b0c,side:THREE.BackSide}));room.position.y=7;s.add(room);
  const floorEnv=new THREE.Mesh(new THREE.PlaneGeometry(34,34),M(light?.16:.035));floorEnv.rotation.x=-Math.PI/2;floorEnv.position.y=-.9;s.add(floorEnv);
  const top=new THREE.Mesh(new THREE.PlaneGeometry(10,4),M(7));top.rotation.x=Math.PI/2;top.position.set(0,14.5,0);s.add(top);
  [[-1],[1]].forEach(([k])=>{
    const a=new THREE.Mesh(new THREE.PlaneGeometry(16,.7),M(5.5));a.position.set(0,5.2,k*12);a.lookAt(0,2,0);s.add(a);
    const b=new THREE.Mesh(new THREE.PlaneGeometry(.7,13),M(4));b.rotation.y=Math.PI/2;b.position.set(k*13,4.6,0);b.lookAt(0,2,0);s.add(b);
    const c=new THREE.Mesh(new THREE.PlaneGeometry(6,6),M(1.2));c.position.set(k*10,6,k*-9);c.lookAt(0,1,0);s.add(c);
  });
  const pm=new THREE.PMREMGenerator(renderer);const t=pm.fromScene(s,.03).texture;pm.dispose();return t;
}
function radialTex(stops){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),r=g.createRadialGradient(128,128,4,128,128,128);stops.forEach(([o,col])=>r.addColorStop(o,col));g.fillStyle=r;g.fillRect(0,0,256,256);return new THREE.CanvasTexture(c)}
function tunePaint(m){if(!m)return;m.metalness=.55;m.roughness=.32;if('clearcoat' in m){m.clearcoat=1;m.clearcoatRoughness=.035}m.envMapIntensity=1.25}
function makeRenderer(canvas){
  const r=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'});
  r.outputEncoding=THREE.sRGBEncoding;r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.0;r.physicallyCorrectLights=true;
  r.shadowMap.enabled=true;r.shadowMap.type=SMALL?THREE.PCFShadowMap:THREE.PCFSoftShadowMap;return r; /* phones: cheaper shadow filter */
}
const ReflectShader={
  uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uRadius:{value:6},uStrength:{value:.32}},
  vertexShader:`uniform mat4 textureMatrix;varying vec4 vUv;varying vec2 vP;void main(){vUv=textureMatrix*vec4(position,1.0);vP=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,
  fragmentShader:`uniform vec3 color;uniform sampler2D tDiffuse;uniform float uRadius;uniform float uStrength;varying vec4 vUv;varying vec2 vP;
  void main(){float r=length(vP)/uRadius;float fade=1.0-smoothstep(0.08,1.0,r);vec2 uv=vUv.xy/vUv.w;float b=0.002+0.010*r;
  vec3 c=texture2D(tDiffuse,uv).rgb*0.28;c+=texture2D(tDiffuse,uv+vec2(b,0.0)).rgb*0.12;c+=texture2D(tDiffuse,uv-vec2(b,0.0)).rgb*0.12;c+=texture2D(tDiffuse,uv+vec2(0.0,b)).rgb*0.12;c+=texture2D(tDiffuse,uv-vec2(0.0,b)).rgb*0.12;
  c+=texture2D(tDiffuse,uv+vec2(b,b)*1.6).rgb*0.06;c+=texture2D(tDiffuse,uv-vec2(b,b)*1.6).rgb*0.06;c+=texture2D(tDiffuse,uv+vec2(b,-b)*1.6).rgb*0.06;c+=texture2D(tDiffuse,uv+vec2(-b,b)*1.6).rgb*0.06;
  gl_FragColor=vec4(c,fade*uStrength);
  #include <tonemapping_fragment>
  #include <encodings_fragment>
  }`
};
function addFloor(scene,len,renderer,withReflect){
  const g=new THREE.Group();
  if(withReflect&&THREE.Reflector){
    const W=renderer.domElement.clientWidth||1200,H=renderer.domElement.clientHeight||800;
    const rf=new THREE.Reflector(new THREE.PlaneGeometry(len*4.4,len*4.4),{clipBias:.003,textureWidth:Math.round(W*.6),textureHeight:Math.round(H*.6),color:0x7f7f7f,shader:ReflectShader});
    rf.material.transparent=true;rf.material.uniforms.uRadius.value=len*1.9;rf.rotation.x=-Math.PI/2;rf.position.y=.001;rf.renderOrder=-2;g.add(rf);g.userData.rf=rf;
  }
  const sh=new THREE.Mesh(new THREE.PlaneGeometry(len*3,len*3),new THREE.ShadowMaterial({opacity:.5}));sh.rotation.x=-Math.PI/2;sh.position.y=.003;sh.receiveShadow=true;sh.renderOrder=-1;g.add(sh);
  const ao=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:radialTex([[0,'rgba(0,0,0,.9)'],[.5,'rgba(0,0,0,.45)'],[1,'rgba(0,0,0,0)']]),transparent:true,depthWrite:false}));
  ao.rotation.x=-Math.PI/2;ao.position.y=.004;g.add(ao);g.userData.ao=ao;
  scene.add(g);return g;
}
function addLights(scene,len){
  const key=new THREE.DirectionalLight(0xffffff,2.2);key.position.set(len*.3,len*2.4,len*.5);key.castShadow=true;
  const sc=key.shadow.camera,e=len*1.4;sc.left=-e;sc.right=e;sc.top=e;sc.bottom=-e;sc.near=.1;sc.far=len*6;key.shadow.mapSize.set(SMALL?1024:2048,SMALL?1024:2048);key.shadow.bias=-.0004;key.shadow.radius=6;
  scene.add(key);scene.add(key.target);
  const rim=new THREE.DirectionalLight(0xdfe8ff,.9);rim.position.set(-len,len*.8,-len);scene.add(rim);
  return key;
}

/* ============================================================
   HERO: scroll story
   ============================================================ */
const cv=$('#scene'),load=$('#load'),rail=$$('.rail i');
const fail=m=>{load.innerHTML=esc(m);load.style.opacity=1};
let renderer=null;
try{if(typeof THREE!=='undefined')renderer=makeRenderer(cv)}catch(e){}
let GLTF=null;
const viewerWaiters=[];
let introMode=false;
try{introMode=!R&&sessionStorage.getItem('tlcIntro')!=='1'}catch(e){introMode=!R}
if(!['','#','#home'].includes(location.hash))introMode=false;
function introDone(){driveMode='done'}
if(introMode)Intro.start(introDone);else document.body.classList.add('ready');

let driveMode=introMode?'intro':'soft',driveStart=null,crashed=false;
if(typeof THREE==='undefined'||!renderer||typeof THREE.GLTFLoader!=='function'){fail('3D view isn’t available on this device.');if(Intro.on){setTimeout(()=>{Intro.ready();Intro.crash(null,null)},900)}}
else{
renderer.setPixelRatio(Math.min(devicePixelRatio||1,SMALL?1.5:2));
const scene=new THREE.Scene();scene.environment=studioEnv(renderer);
addEventListener('tlcmode',()=>{const old=scene.environment;scene.environment=studioEnv(renderer);old&&old.dispose()});
const cam=new THREE.PerspectiveCamera(28,1,.1,200);
const ring=new THREE.Mesh(new THREE.TorusGeometry(1,.012,8,96),new THREE.MeshBasicMaterial({color:0xff2a40,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));scene.add(ring);
let lot=[],mainWheels=[],tLoad=0,lastDrive=0,car=null,ctr=new THREE.Vector3(),fwd=new THREE.Vector3(1,0,0),side=new THREE.Vector3(0,0,1),len=4.4,parts=[],paint=null,head=null,tail=null,floor=null,rest=null,key=null;
const paintTo=new THREE.Color('#cf4a00');
const gl=new THREE.GLTFLoader();gl.setMeshoptDecoder(MeshoptDecoder);
const onLoad=g=>{
  GLTF=g;
  const an=renderer.capabilities.getMaxAnisotropy();
  g.scene.traverse(o=>{const m=o.isMesh&&o.material;if(!m)return;['map','normalMap','roughnessMap','metalnessMap','aoMap','clearcoatNormalMap'].forEach(k=>{if(m[k]){m[k].anisotropy=an;m[k].needsUpdate=true}})});
  car=g.scene.clone(true);
  car.traverse(o=>{
    if(o.name==='License Plate'||o.name==='InteriorSteeringEmblem')o.visible=false;
    if(o.isMesh){o.castShadow=true;const m=o.material;if(!m)return;
      if(m.name==='Paint 1 Carmine'){paint=m;m.color.set('#cf4a00');tunePaint(m)}
      if(m.name==='Paint 2 Carmine')tunePaint(m);
      if(m.name==='Headlight')head=m;if(m.name==='Brakelight')tail=m;}
  });
  const box=new THREE.Box3().setFromObject(car),sz=box.getSize(new THREE.Vector3());
  const s=4.4/Math.max(sz.x,sz.z);car.scale.multiplyScalar(s);
  box.setFromObject(car);const c=box.getCenter(new THREE.Vector3());car.position.sub(new THREE.Vector3(c.x,box.min.y,c.z));
  /* supercar stance: the body sits lower over the wheels, the wheels sit a touch wider,
     blacked-out rims and bright calipers. Only moves whole parts, so nothing gets stretched. */
  car.updateMatrixWorld(true);
  {const bx=new THREE.Box3().setFromObject(car),sz=bx.getSize(new THREE.Vector3()),mid=bx.getCenter(new THREE.Vector3());
    const sv=sz.x>=sz.z?new THREE.Vector3(0,0,1):new THREE.Vector3(1,0,0),drop=sz.y*.04,wide=Math.min(sz.x,sz.z)*.02,whl=[];
    car.traverse(o=>{if(/^Wheel(Front|Rear)[LR]$/.test(o.name))whl.push(o)});
    const pos=whl.map(o=>o.getWorldPosition(new THREE.Vector3()));
    car.position.y-=drop;car.updateMatrixWorld(true);
    whl.forEach((o,i)=>{const sg=Math.sign(pos[i].clone().sub(mid).dot(sv))||1;
      o.position.copy(o.parent.worldToLocal(pos[i].clone().add(sv.clone().multiplyScalar(wide*sg)))) });
    car.traverse(o=>{if(!o.isMesh||!o.material)return;const n=o.material.name;
      if(n==='Rim1'||n==='Rim2'){o.material=o.material.clone();o.material.color.set(n==='Rim1'?'#0d0e10':'#1a1b1e');o.material.metalness=.85;o.material.roughness=.28}
      if(n==='Brake'){o.material=o.material.clone();o.material.color.set('#e5a100');o.material.roughness=.4}});
    car.updateMatrixWorld(true);}
  scene.add(car);car.userData.x0=car.position.x;car.userData.z0=car.position.z;car.updateMatrixWorld(true);
  rest=new THREE.Box3().setFromObject(car);const s2=rest.getSize(new THREE.Vector3());ctr.set(0,s2.y*.42,0);
  const lenX=s2.x>=s2.z;fwd.set(lenX?1:0,0,lenX?0:1);side.set(lenX?0:1,0,lenX?1:0);len=Math.max(s2.x,s2.z);
  let hn=null;car.traverse(o=>{if(o.name==='BodyHeadlights')hn=o});
  if(hn){const hp=new THREE.Box3().setFromObject(hn).getCenter(new THREE.Vector3());if(hp.dot(fwd)<0)fwd.negate()}
  floor=addFloor(scene,len,renderer,!SMALL);floor.userData.ao.scale.set(lenX?len*1.35:len*.62,lenX?len*.62:len*1.35,1);
  key=addLights(scene,len);
  ring.rotation.set(0,lenX?Math.PI/2:0,0);ring.scale.setScalar(s2.y*1.05);
  const up=new THREE.Vector3(0,1,0);
  const rule={BodyHood:()=>fwd.clone().multiplyScalar(.5).add(up.clone().multiplyScalar(.9)),BodyRoofPanel:()=>up.clone().multiplyScalar(1.1),BodyRearPanelsColor1:()=>fwd.clone().multiplyScalar(-.9).add(up.clone().multiplyScalar(.35))};
  car.traverse(o=>{
    const n=o.name;let d=null;const sideOf=p=>Math.sign(p.dot(side))||1;const cp=()=>new THREE.Box3().setFromObject(o).getCenter(new THREE.Vector3());
    if(rule[n])d=rule[n]();
    else if(/^BodyDoor[LR]Color1$/.test(n))d=side.clone().multiplyScalar(sideOf(cp())*1.1).add(up.clone().multiplyScalar(.25));
    else if(/^Wheel(Front|Rear)[LR]$/.test(n))d=side.clone().multiplyScalar(sideOf(cp())*.75);
    if(d){const bw=o.getWorldPosition(new THREE.Vector3()),a=o.parent.worldToLocal(bw.clone()),b=o.parent.worldToLocal(bw.clone().add(d));parts.push({o,base:o.position.clone(),d:b.sub(a)})}
  });
  const widthW=Math.min(s2.x,s2.z);
  [['#e4e2dc',1],['#24272b',-1]].forEach(([col,sd])=>{
    const c=car.clone(true);c.traverse(o=>{if(o.isMesh&&o.material===paint){o.material=paint.clone();o.material.color.set(col)}});
    const home=side.clone().multiplyScalar(sd*widthW*1.4).addScaledVector(fwd,-len*.18);
    const ao=floor.userData.ao.clone();ao.visible=false;scene.add(ao);c.visible=false;scene.add(c);lot.push({c,ao,home,w:wheelsOf(c),last:0});
  });
  /* warm-up: build every shader and upload every texture now, while the title is still on screen,
     so the first frame of the drive doesn't stall (on phones that stall used to skip the drive and jump to the crash) */
  if(Intro.on||vis)try{renderer.compile(scene,cam);scene.traverse(o=>{const ms=o.material?(Array.isArray(o.material)?o.material:[o.material]):[];ms.forEach(m=>{for(const k in m){const t=m[k];if(t&&t.isTexture)renderer.initTexture(t)}})});
    /* plus one practice draw of the parked car, clipped to a single pixel so nobody sees it: this also builds the
       shadow pass and everything else that only happens on a real draw (the frame loop resets car.visible) */
    size();cam.position.copy(ctr).add(new THREE.Vector3(len*1.6,len*.5,len*1.6));cam.lookAt(ctr);car.visible=true;
    renderer.setScissorTest(true);renderer.setScissor(0,0,1,1);renderer.render(scene,cam);renderer.setScissorTest(false)}catch(e){renderer.setScissorTest(false)}
  mainWheels=wheelsOf(car);tLoad=performance.now();
  load.classList.add('done');size();
  /* the drive starts once the title's letters have all landed in their real font, so nothing shifts under the car */
  if(Intro.on)setTimeout(()=>Intro.lettersIn().then(()=>requestAnimationFrame(()=>{size();if(Intro.ready())driveStart=performance.now()})),Math.max(0,1100-(performance.now()-bootT)));
  viewerWaiters.splice(0).forEach(f=>f());
};
const bootT=performance.now();
const bad=()=>{fail('The 3D model couldn’t load. Open the page from a web server or the published link.');if(Intro.on&&Intro.ready())setTimeout(()=>Intro.crash(null,null),300)};
const xhr=new XMLHttpRequest();xhr.open('GET','car.json');xhr.responseType='json';
xhr.onprogress=x=>{const p=Math.min(100,Math.round(x.loaded/(x.total||2900000)*100));load.querySelector('b').style.setProperty('--p',p+'%');Intro.progress(p)};
xhr.onload=()=>{try{const r=typeof xhr.response==='string'?JSON.parse(xhr.response):xhr.response,bin=atob(r.glb),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);gl.parse(u.buffer,'',onLoad,bad)}catch(e){bad()}};
xhr.onerror=bad;xhr.send();

const K=[{a:.75,e:.14,d:2.45,x:0,s:0,l:0,lot:0},{a:1.3,e:.36,d:3.1,x:1,s:0,l:0,lot:0},{a:2.35,e:.38,d:3.5,x:1.2,s:1,l:0,lot:0},{a:.4,e:.16,d:2.2,x:0,s:0,l:0,lot:0},{a:-.32,e:.035,d:2.05,x:0,s:0,l:1,lot:0},{a:.32,e:.15,d:5.6,x:0,s:0,l:1,lot:1}];
function wheelsOf(c){const w=[];c.traverse(o=>{if(/^Wheel(Front|Rear)[LR]$/.test(o.name))w.push(o)});return w}
const roll=(ws,dist)=>{const r=len*.075;ws.forEach(o=>o.rotateOnWorldAxis(side,-dist/r))};
const sm=t=>t*t*(3-2*t),lr=(a,b,t)=>a+(b-a)*t;
let W=0,H=0,vis=true,t0=performance.now(),cur={...K[0]};
/* only rebuild the canvas when its size really changes (phones fire resize on every address-bar slide) */
function size(){const w=cv.clientWidth,h=cv.clientHeight;if(w!==W||h!==H){W=w;H=h;renderer.setSize(W,H,false)}cam.aspect=W/H;
  /* phone: centre the car in the open space between the header and the docked hero card */
  const wide=W>760,hc=$('#story .card.hero'),hdr=$('header').getBoundingClientRect().bottom;
  const oy=wide?0:hc?Math.min(H*.34,Math.max(H*.12,H/2-(hdr+dockTop(hc))/2)):H*.2;
  cam.setViewOffset(W,H,wide?-W*.17:0,oy,W,H);cam.updateProjectionMatrix()}
function prog(){const st=$('#story'),r=st.getBoundingClientRect(),h=innerHeight;return Math.min(K.length-1,Math.max(0,(h*.5-r.top)/h-.5))}
const v=new THREE.Vector3(),pv=new THREE.Vector3();let lastRect=null;
function carRect(off){ /* the car's box on screen, for the crash */
  const b=rest,cr=cv.getBoundingClientRect();let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
  for(let i=0;i<8;i++){pv.set(i&1?b.max.x:b.min.x,i&2?b.max.y:b.min.y,i&4?b.max.z:b.min.z).add(off).project(cam);const sx=cr.left+(pv.x+1)/2*cr.width,sy=cr.top+(1-pv.y)/2*cr.height;x0=Math.min(x0,sx);x1=Math.max(x1,sx);y0=Math.min(y0,sy);y1=Math.max(y1,sy)}
  pv.copy(ctr).addScaledVector(fwd,len*.5).add(off).project(cam);
  return{x0,y0,x1,y1,fx:cr.left+(pv.x+1)/2*cr.width,fy:cr.top+(1-pv.y)/2*cr.height};
}
let lastP=-1,lastR=0,lastF=0,driveClock=0,lastDS=null;
function frame(now){
  if(car){
    const p=prog();
    /* phones: while the page sits still, the slow idle sway draws at 30 fps instead of 60, which saves battery and heat */
    if(SMALL&&p===lastP&&!Intro.on&&now-tLoad>2600&&now-lastR<30){if(vis)requestAnimationFrame(frame);return}
    lastP=p;lastR=now;
    const fdt=Math.min(50,now-(lastF||now));lastF=now; /* frame step, capped so one slow frame can't skip the drive */
    const i=Math.min(K.length-2,Math.floor(p)),f=sm(Math.min(1,p-i)),A=K[i],B=K[i+1];
    for(const k in A)cur[k]=lr(A[k],B[k],f);
    rail.forEach((r,j)=>r.classList.toggle('on',Math.round(p)===j));
    const spin=R||Intro.on?0:Math.max(0,1-p)*Math.sin((now-t0)/5200)*.35;
    const asp=W/H,az=cur.a+spin,el=cur.e,dist=cur.d*len*(asp<1.15?Math.min(2.1,1.05/asp):1);
    v.copy(fwd).multiplyScalar(Math.cos(az)).addScaledVector(side,Math.sin(az)).multiplyScalar(Math.cos(el)*dist);v.y=Math.sin(el)*dist;
    cam.position.copy(ctr).add(v);cam.lookAt(ctr);
    const ex=sm(Math.min(1,cur.x))*Math.max(1,cur.x)*len*.22;
    parts.forEach(q=>q.o.position.copy(q.base).addScaledVector(q.d,ex));
    ring.material.opacity=cur.s*.9;ring.position.copy(ctr).addScaledVector(fwd,Math.sin((now-t0)/900)*len*.48);
    if(paint)paint.color.lerp(paintTo,.08);
    /* the drive: a crash for the intro, a gentle roll-in otherwise */
    let dr=0;
    if(driveMode==='soft'){const k=R?1:Math.min(1,(now-tLoad)/2200);dr=Math.pow(1-k,3)*len*2.6}
    else if(driveMode==='intro'){
      if(driveStart===null)dr=len*3.6;
      else{if(driveStart!==lastDS){lastDS=driveStart;driveClock=0}else driveClock+=fdt;
        const t=driveClock/1000,D=1.15;
        if(t<D){dr=len*3.6*(1-Math.pow(t/D,1.7))}
        else{const z=t-D;dr=-len*.05*Math.exp(-z*5)*Math.sin(z*17);
          if(!crashed){crashed=true;cam.updateMatrixWorld();const off=pv.set(0,0,0).clone();Intro.crash(carRect(off),lastRect?lastRect.vel:{x:-900,y:0})}}}
    }
    car.visible=!(driveMode==='intro'&&driveStart===null);
    const off=new THREE.Vector3(-fwd.x*dr,0,-fwd.z*dr);
    car.position.x=car.userData.x0+off.x;car.position.z=car.userData.z0+off.z;
    floor.userData.ao.position.set(off.x,.004,off.z);
    if(dr!==lastDrive){roll(mainWheels,lastDrive-dr);lastDrive=dr}
    if(driveMode==='intro'&&driveStart!==null&&!crashed){cam.updateMatrixWorld();const rc=carRect(off);rc.vel=lastRect?{x:(rc.fx-lastRect.fx)*60,y:(rc.fy-lastRect.fy)*60}:{x:0,y:0};Intro.hit(rc,rc.vel);lastRect=rc}
    lot.forEach((q,j)=>{const t=Math.max(0,Math.min(1,cur.lot*1.25-j*.25)),e=1-Math.pow(1-t,3),o2=(1-e)*len*3.2;
      q.c.visible=q.ao.visible=t>0;q.c.position.set(car.userData.x0+q.home.x-fwd.x*o2,car.position.y,car.userData.z0+q.home.z-fwd.z*o2);q.ao.position.set(q.home.x-fwd.x*o2,.004,q.home.z-fwd.z*o2);
      if(o2!==q.last){roll(q.w,q.last-o2);q.last=o2}});
    if(head){head.emissive.setRGB(1,.96,.9);head.emissiveIntensity=cur.l*12}
    if(tail){tail.emissive.setRGB(1,.05,.05);tail.emissiveIntensity=cur.l*3}
    renderer.render(scene,cam);
  }
  if(vis)requestAnimationFrame(frame);
}
addEventListener('resize',size);addEventListener('load',size);if(document.fonts)document.fonts.ready.then(size);
new IntersectionObserver(es=>{const w=vis;vis=es[0].isIntersecting;if(vis&&!w){size();requestAnimationFrame(frame)}}).observe(cv);
size();requestAnimationFrame(frame);
$$('#sw button').forEach(b=>b.addEventListener('click',()=>{$$('#sw button').forEach(x=>x.setAttribute('aria-pressed',x===b));paintTo.set(b.dataset.c);$('#swl').textContent=b.getAttribute('aria-label')}));
$('#replay').addEventListener('click',()=>{
  if(R||!car||Intro.on)return;
  const go=()=>{scrollTo({top:0,left:0,behavior:'instant'});driveMode='intro';driveStart=null;crashed=false;lastRect=null;
    Intro.start(introDone);size();
    setTimeout(()=>{if(Intro.ready())driveStart=performance.now()},1100)};
  if(!['','#','#home'].includes(location.hash)){history.pushState(null,'','#home');route();requestAnimationFrame(()=>requestAnimationFrame(go))}else go();
});
}

/* ============================================================
   YOUR CAR: VIN / plate lookup + clickable parts
   ============================================================ */
const WMI={'1HG':'Honda','2HG':'Honda','5FN':'Honda','5J6':'Honda','19X':'Honda','JHM':'Honda','7FA':'Honda','JH4':'Acura','19U':'Acura','5J8':'Acura',
 'JTD':'Toyota','JTE':'Toyota','JTM':'Toyota','JTN':'Toyota','JTK':'Toyota','4T1':'Toyota','4T3':'Toyota','5TD':'Toyota','5TF':'Toyota','2T1':'Toyota','2T3':'Toyota','JTH':'Lexus','2T2':'Lexus','58A':'Lexus','JTJ':'Lexus',
 '1N4':'Nissan','1N6':'Nissan','5N1':'Nissan','3N1':'Nissan','JN1':'Nissan','JN8':'Nissan','3N6':'Nissan','JNK':'Infiniti','5N3':'Infiniti',
 '1FA':'Ford','1FT':'Ford','1FM':'Ford','2FM':'Ford','3FA':'Ford','1FD':'Ford','3FM':'Ford','1LN':'Lincoln','5LM':'Lincoln',
 '1G1':'Chevrolet','2G1':'Chevrolet','3G1':'Chevrolet','1GC':'Chevrolet','1GN':'Chevrolet','3GN':'Chevrolet','KL7':'Chevrolet','1GT':'GMC','3GT':'GMC','1GK':'GMC','1G6':'Cadillac','1GY':'Cadillac',
 '1C4':'Jeep / Chrysler / Dodge','1C6':'Ram','3C6':'Ram','2C3':'Chrysler / Dodge','2C4':'Chrysler','1C3':'Chrysler','1J4':'Jeep','1J8':'Jeep','3C4':'Chrysler / Jeep','ZACN':'Jeep','1D7':'Dodge','3D7':'Ram',
 'WBA':'BMW','WBS':'BMW','5UX':'BMW','5YM':'BMW','WBY':'BMW','WDD':'Mercedes-Benz','WDB':'Mercedes-Benz','W1K':'Mercedes-Benz','W1N':'Mercedes-Benz','4JG':'Mercedes-Benz','55S':'Mercedes-Benz','WDC':'Mercedes-Benz',
 'WAU':'Audi','WA1':'Audi','WVW':'Volkswagen','WVG':'Volkswagen','3VW':'Volkswagen','1VW':'Volkswagen','WP0':'Porsche','WP1':'Porsche',
 'KMH':'Hyundai','5NP':'Hyundai','5NM':'Hyundai','KM8':'Hyundai','KNA':'Kia','KND':'Kia','5XX':'Kia','5XY':'Kia','KMT':'Genesis',
 'JF1':'Subaru','JF2':'Subaru','4S3':'Subaru','4S4':'Subaru','JM1':'Mazda','JM3':'Mazda','3MZ':'Mazda','3MV':'Mazda','5YJ':'Tesla','7SA':'Tesla','LRW':'Tesla',
 'SAL':'Land Rover','SAJ':'Jaguar','YV1':'Volvo','YV4':'Volvo','7JR':'Volvo','JA3':'Mitsubishi','JA4':'Mitsubishi','ML3':'Mitsubishi','ZFA':'Fiat','ZAR':'Alfa Romeo','ZFF':'Ferrari','ZHW':'Lamborghini','SCF':'Aston Martin','SCA':'Rolls-Royce','SCB':'Bentley','WMW':'MINI'};
const CTRY={1:'USA',4:'USA',5:'USA',2:'Canada',3:'Mexico',J:'Japan',K:'South Korea',W:'Germany',S:'United Kingdom',Y:'Sweden',Z:'Italy',L:'China',V:'France or Spain',7:'USA'};
const SAMPLES=[{vin:'1G1YB2D49M5104218',make:'Chevrolet',model:'Corvette Stingray',year:2021,body:'Mid-engine coupe'}];
function vinCheck(v){const T={A:1,B:2,C:3,D:4,E:5,F:6,G:7,H:8,J:1,K:2,L:3,M:4,N:5,P:7,R:9,S:2,T:3,U:4,V:5,W:6,X:7,Y:8,Z:9},Wt=[8,7,6,5,4,3,2,10,0,9,8,7,6,5,4,3,2];
  let s=0;for(let i=0;i<17;i++){const c=v[i];s+=(/\d/.test(c)?+c:T[c])*Wt[i]}const r=s%11;return(r===10?'X':String(r))===v[8]}
function decodeVin(raw){
  const v=raw.toUpperCase().replace(/[^A-Z0-9]/g,'');
  if(v.length!==17)return{err:`A VIN has 17 characters. That one has ${v.length}.`};
  if(/[IOQ]/.test(v))return{err:'VINs never use the letters I, O or Q. Check for a 1 or a 0 instead.'};
  const YC='ABCDEFGHJKLMNPRSTVWXY123456789',yi=YC.indexOf(v[9]);let year=yi<0?null:1980+yi;
  if(year&&yi<21&&/[A-Z]/.test(v[6]))year+=30;const ny=new Date().getFullYear()+1;if(year&&year>ny)year-=30;
  const make=WMI[v.slice(0,3)]||WMI[v.slice(0,4)]||null;
  return{vin:v,year,make,country:CTRY[v[0]]||null,valid:vinCheck(v)};
}
async function nhtsa(vin){ /* live database on the published site; the preview sandbox blocks it and we fall back */
  try{const ac=new AbortController();setTimeout(()=>ac.abort(),3500);
    const r=await fetch(`https://vpic.nhtsa.dot.gov/api/vehicles/DecodeVinValues/${encodeURIComponent(vin)}?format=json`,{signal:ac.signal});
    const j=await r.json(),x=j.Results&&j.Results[0];if(!x||!x.Make)return null;
    const t=s=>s?s.toLowerCase().replace(/\b\w/g,c=>c.toUpperCase()):'';
    return{make:t(x.Make),model:x.Model||'',year:+x.ModelYear||null,body:(x.BodyClass||'').split('/')[0].trim(),trim:x.Trim||''};
  }catch(e){return null}
}

/* parts, with sample price ranges: [repair low, repair high, replace low, replace high] */
const PARTS=[
 {id:'fbump',name:'Front bumper',zone:[.80,1.06,0,.42,-1.06,1.06],dir:'f',pr:[350,900,900,2200]},
 {id:'hood',name:'Hood',mesh:/^BodyHood/,dir:'hood',pr:[300,800,900,2400]},
 {id:'head',name:'Headlights',mesh:/^BodyHeadlights/,dir:'fu',pr:[120,300,300,1500]},
 {id:'wind',name:'Windshield',mesh:/^BodyWindshield/,dir:'wind',pr:[60,150,300,1200],glass:1},
 {id:'roof',name:'Roof',mesh:/^BodyRoofPanel/,dir:'up',pr:[400,1500,2000,4500]},
 {id:'fendD',short:'Fender',name:'Driver fender',zone:[.33,.80,.12,.62,.5,1.06],dir:'L',pr:[300,850,800,2000]},
 {id:'fendP',short:'Fender',name:'Passenger fender',zone:[.33,.80,.12,.62,-1.06,-.5],dir:'R',pr:[300,850,800,2000]},
 {id:'doorD',name:'Driver door',mesh:/^BodyDoor[LR](?!Mirror)/,side:1,dir:'L',pr:[350,1000,1200,3000]},
 {id:'doorP',name:'Passenger door',mesh:/^BodyDoor[LR](?!Mirror)/,side:-1,dir:'R',pr:[350,1000,1200,3000]},
 {id:'mirD',short:'Mirror',name:'Driver mirror',mesh:/^BodyDoor[LR]Mirror/,side:1,dir:'L',pr:[120,300,250,900]},
 {id:'mirP',short:'Mirror',name:'Passenger mirror',mesh:/^BodyDoor[LR]Mirror/,side:-1,dir:'R',pr:[120,300,250,900]},
 {id:'qD',short:'Rear quarter',name:'Driver rear quarter panel',zone:[-.80,-.28,.12,.62,.5,1.06],dir:'L',pr:[450,1300,1800,4000]},
 {id:'qP',short:'Rear quarter',name:'Passenger rear quarter panel',zone:[-.80,-.28,.12,.62,-1.06,-.5],dir:'R',pr:[450,1300,1800,4000]},
 {id:'trunk',short:'Trunk',name:'Trunk / hatch',zone:[-1.06,-.55,.42,1.02,-.72,.72],mesh:/^BodyRearwindow/,dir:'trunk',pr:[350,1000,1000,2800]},
 {id:'tail',name:'Taillights',mesh:/^Body(Taillights|TurnsignalsRear)/,dir:'bu',pr:[100,250,200,900]},
 {id:'rbump',name:'Rear bumper',zone:[-1.06,-.80,0,.42,-1.06,1.06],dir:'b',pr:[350,900,900,2200]},
 {id:'wheels',short:'Wheel',name:'Wheels & tires',mesh:/^Wheel(Front|Rear)[LR]/,multi:1,dir:'wheel',pr:[120,250,250,1000],per:'per wheel'},
 /* inside the car: shown when the viewer is switched to Inside */
 {id:'dash',inside:1,short:'Dashboard',name:'Dashboard',mesh:/^InteriorDashSides/,dmgs:'scratch,crack,stain,miss',pr:[150,500,800,2500]},
 {id:'screen',inside:1,short:'Screen',name:'Infotainment screen',mesh:/^InteriorDashMid/,dmgs:'crack,dead,scratch',pr:[150,400,500,1800]},
 {id:'steer',inside:1,short:'Steering wheel',name:'Steering wheel',mesh:/^InteriorSteering(Handle|Base|Cylinder)/,dmgs:'scratch,tear,crack,dead',pr:[100,300,300,900]},
 {id:'airbag',inside:1,short:'Airbags',name:'Airbags',mesh:/^InteriorSteering(Dash|Column)/,at:'steer',nopick:1,dmgs:'deployed,light',pr:[400,900,1200,3500],per:'driver and passenger fronts'},
 {id:'seatD',inside:1,short:'Seat',name:'Driver seat',mesh:/^InteriorSeats/,half:1,dmgs:'tear,stain,crack,dead',pr:[120,400,500,1800]},
 {id:'seatP',inside:1,short:'Seat',name:'Passenger seat',mesh:/^InteriorSeats/,half:-1,dmgs:'tear,stain,crack,dead',pr:[120,400,500,1800]},
 {id:'belts',inside:1,short:'Seat belts',name:'Seat belts',mesh:/^InteriorPillar/,nopick:1,dmgs:'locked,tear,dead',pr:[100,250,200,700]},
 {id:'floor',inside:1,short:'Carpet',name:'Carpet & floor',mesh:/^InteriorFloor/,dmgs:'stain,tear,water',pr:[100,350,300,1200]}
];
/* damage types: outside parts use the first five; inside parts pick from the rest */
const IDMG={scratch:'Scratch or scuff',crack:'Cracked or broken',stain:'Stained or burned',tear:'Torn or cut',miss:'Missing piece',dead:'Not working',deployed:'Deployed',light:'Warning light on',locked:'Won’t retract or latch',water:'Water damage'};
const dmgsFor=p=>p&&p.dmgs?p.dmgs.split(',').map(k=>IDMG[k]):DMG;
const DMG=['Scratch','Dent','Crack or broken','Paint damage','Missing piece'],SEV=['Minor','Moderate','Major'];
const ALLDMG=()=>[...new Set([...DMG,...Object.values(IDMG)])];
const PAINTS=[['Black','#0b0c0e','#15161a'],['White','#e6e4df','#efede8'],['Silver','#a9adb2','#c4c7cb'],['Gray','#3f4349','#5a5f66'],['Red','#6a0812','#a8101d'],['Blue','#0f2c63','#1d4690'],['Green','#16352a','#24503f'],['Beige','#a99877','#c7b692']];
const VS={veh:{...SAMPLES[0],sample:true},sel:null,dmg:'Dent',sev:'Moderate',quote:{}};

/* the 3D quote as data, for the saved lead */
function quoteLines(){return Object.keys(VS.quote).map(id=>{const p=PARTS.find(x=>x.id===id),q=VS.quote[id],[lo,hi]=estimate(p,q.dmg,q.sev);return{part:id,dmg:q.dmg,sev:q.sev,lo,hi}})}
function estimate(p,dmg,sev){
  const[a,b,c,d]=p.pr;let lo,hi;
  if(sev==='Minor'){lo=a;hi=a+(b-a)*.45;if(dmg==='Scratch'){lo*=.6;hi*=.7}}
  else if(sev==='Moderate'){lo=a+(b-a)*.4;hi=b}
  else{lo=c;hi=d}
  if(dmg==='Missing piece'||dmg==='Deployed'||dmg==='Water damage'&&sev!=='Minor'){lo=Math.max(lo,c);hi=Math.max(hi,d)}
  return[lo,hi];
}
function tipFor(p,dmg,sev){
  if(p.id==='airbag')return dmg==='Deployed'?'When airbags go off, the crash sensors, seat belts and often the dash need replacing too. Insurance usually covers the whole safety system. Please don’t drive with the airbag light on.':'An airbag light means the safety system found a fault, so the airbags may not go off in a crash. We scan it and fix the cause.';
  if(p.id==='belts')return'Seat belts that locked in a crash are usually replaced, even if they look fine. It’s a safety part.';
  if(p.id==='screen')return dmg==='Not working'?'A dark screen is sometimes a loose connection or a fuse, not a new screen. We check that first.':'Screens often control your backup camera and settings. We set everything back up after a replacement.';
  if((p.id==='seatD'||p.id==='seatP')&&dmg==='Torn or cut'&&sev!=='Major')return'Small tears in leather or cloth can usually be repaired by an upholstery specialist instead of replacing the seat.';
  if(p.id==='floor'&&dmg==='Water damage')return'Water under the carpet can cause mold and electrical problems. The carpet and padding usually come out to dry or be replaced.';
  if(p.inside&&sev==='Major')return'Major interior damage usually means replacing the part. We match the color and material to your car.';
  if(p.inside)return'';
  if(dmg==='Dent'&&sev==='Minor'&&!p.glass&&p.id!=='wheels'&&p.id!=='head'&&p.id!=='tail')return'Small dents often come out with paintless dent removal, which usually costs less and keeps your factory paint.';
  if(p.id==='wind'&&sev==='Minor')return'A small chip can usually be filled instead of replacing the whole windshield. Many insurers cover chip repair at no cost.';
  if(sev==='Major')return'Major damage usually means replacing the part. We’ll check for hidden damage underneath, like brackets, sensors or frame.';
  if(p.id==='fbump'||p.id==='rbump')return'Bumpers often hide parking sensors and cameras. We recalibrate them after the repair.';
  return'';
}
function carLabel(){const v=VS.veh;return[v.year,v.make,v.model,v.ymm?v.trim:''].filter(Boolean).join(' ')||'Your car'}
function renderVehicle(){
  const v=VS.veh,n=carLabel();$('#vname').textContent=n;$('#vbName').textContent=n;
  const m=[];if(v.sample)m.push('<span>Sample car</span>');if(v.body)m.push(`<span>${esc(v.body)}</span>`);if(v.trim)m.push(`<span>${esc(v.trim)}</span>`);
  if(v.country)m.push(`<span>Built in ${esc(v.country)}</span>`);if(v.vin&&!v.sample)m.push(v.valid?'<span class="ok">VIN checks out</span>':'<span>VIN check digit looks off, double-check it</span>');
  if(v.noModel)m.push('<span>Model and trim fill in from the national VIN database on the live site</span>');
  if(v.ymm)m.push('<span>Picked by make and model</span>');if(!v.sample)m.push('<span>The 3D view uses our studio car. The panels and labels match yours.</span>');
  $('#vmeta').innerHTML=m.join('');
  $('#vbSub').textContent=v.sample?'Sample · studio 3D model':(v.trim?v.trim+' · ':'')+(v.vin?'VIN …'+v.vin.slice(-6)+' · ':'')+'shown on our studio 3D model';
}
function renderSheet(){
  const p=PARTS.find(x=>x.id===VS.sel);$('#sheetEmpty').hidden=!!p;$('#sheetBody').hidden=!p;if(!p)return;
  const q=VS.quote[p.id];if(q){VS.dmg=q.dmg;VS.sev=q.sev}
  $('#pName').textContent=p.name;
  if(!dmgsFor(p).includes(VS.dmg))VS.dmg=dmgsFor(p)[0];
  $('#dmg').innerHTML=dmgsFor(p).map(d=>`<button type="button" aria-pressed="${d===VS.dmg}" data-d="${esc(d)}">${esc(d)}</button>`).join('');
  $('#sev').innerHTML=SEV.map(d=>`<button type="button" aria-pressed="${d===VS.sev}" data-s="${esc(d)}">${esc(d)}</button>`).join('');
  const[lo,hi]=estimate(p,VS.dmg,VS.sev);$('#pRange').textContent=money(lo)+'–'+money(hi);
  $('#pNote').textContent=(VS.sev==='Major'||['Missing piece','Deployed'].includes(VS.dmg)?'Typical replacement cost':'Typical repair cost')+(p.per?', '+p.per:'')+' (sample range)';
  const t=tipFor(p,VS.dmg,VS.sev);$('#pTip').hidden=!t;$('#pTip').textContent=t;
  $('#addQ').textContent=q?'Update my quote':'Add to my quote';$('#rmQ').hidden=!q;
}
/* where the parts come from: shown with every quote */
function partsInfo(){const d=document.createElement('details');d.className='psrc';
  const src=(CONFIG.PARTS_SOURCES||[]).filter(Boolean);
  d.innerHTML=`<summary>Where the parts come from</summary>
    <p>The price covers parts, paint and labor. A shop can use three kinds of parts:</p>
    <ul><li><b>New from the carmaker (OEM)</b><span>Same part your car came with. Exact fit, costs the most.</span></li>
    <li><b>Certified aftermarket</b><span>Made by another company to match. Look for a quality certification like CAPA. Usually costs less.</span></li>
    <li><b>Recycled original</b><span>A used OEM part from the same model. Factory fit for less, common for doors, mirrors and lights.</span></li></ul>
    <p>On insurance claims, your policy decides which kinds it pays for. Ask us what yours covers.</p>
    <p class="srcs"></p>`;
  d.querySelector('.srcs').textContent=src.length?'We order from: '+src.join(' · '):'We order from local dealers and trusted parts suppliers, and tell you which kind each part is before we start.';
  return d}
function renderQuote(){
  const ids=Object.keys(VS.quote);let lo=0,hi=0;
  $('#qList').innerHTML=ids.length?ids.map(id=>{const p=PARTS.find(x=>x.id===id),q=VS.quote[id],[a,b]=estimate(p,q.dmg,q.sev);lo+=a;hi+=b;
    return`<div class="qrow"><div>${esc(p.name)}<small>${esc(q.dmg)} · ${esc(q.sev.toLowerCase())}</small></div><div style="display:flex;gap:6px;align-items:flex-start"><b>${money(a)}–${money(b)}</b><button class="qx" data-rm="${id}" aria-label="Remove ${esc(p.name)}">×</button></div></div>`}).join(''):'<p class="empty">Nothing added yet. Tap a damaged part to start.</p>';
  $('#qTot').hidden=$('#qActs').hidden=$('#qBag').hidden=!ids.length;if(ids.length&&!$('#quote .psrc'))$('#qActs').after(partsInfo());const ps=$('#quote .psrc');if(ps)ps.hidden=!ids.length;$('#qSum').textContent=money(lo)+'–'+money(hi);
  $$('.hs').forEach(h=>h.classList.toggle('added',!!VS.quote[h.dataset.id]));
  $$('#pchips button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.id===VS.sel));
}
$('#paints').innerHTML=PAINTS.map(([n,c,s],i)=>`<button type="button" style="--c:${s}" data-c="${c}" aria-label="${n}" title="${n}" aria-pressed="${i===4}"></button>`).join('');
$('#pchips').innerHTML=PARTS.filter(p=>!p.inside).map(p=>`<button type="button" data-id="${p.id}" aria-pressed="false">${esc(p.name)}</button>`).join('')+'<span class="pdiv">Inside</span>'+PARTS.filter(p=>p.inside).map(p=>`<button type="button" class="pin" data-id="${p.id}" aria-pressed="false">${esc(p.name)}</button>`).join('');
$('#dmg').addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(!b)return;VS.dmg=b.dataset.d;if(VS.quote[VS.sel])VS.quote[VS.sel].dmg=VS.dmg;renderSheet();renderQuote()});
$('#sev').addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(!b)return;VS.sev=b.dataset.s;if(VS.quote[VS.sel])VS.quote[VS.sel].sev=VS.sev;renderSheet();renderQuote()});
$('#addQ').addEventListener('click',()=>{if(!VS.sel)return;track('add_to_quote',{part:VS.sel,severity:VS.sev});logData({t:'part',part:VS.sel,dmg:VS.dmg,sev:VS.sev});const had=!!VS.quote[VS.sel];VS.quote[VS.sel]={dmg:VS.dmg,sev:VS.sev};renderSheet();renderQuote();toast(had?'Quote updated':PARTS.find(p=>p.id===VS.sel).name+' added to your quote')});
$('#rmQ').addEventListener('click',()=>{delete VS.quote[VS.sel];renderSheet();renderQuote()});
$('#qList').addEventListener('click',e=>{const b=e.target.closest('[data-rm]');if(!b)return;delete VS.quote[b.dataset.rm];renderSheet();renderQuote()});
$('#qClear').addEventListener('click',()=>{VS.quote={};renderSheet();renderQuote();View.beforeAfter(false)});
$('#qBA').addEventListener('click',()=>{View.beforeAfter(true);$('#viewer').scrollIntoView({behavior:R?'auto':'smooth',block:'center'})});
/* "Did any airbags go off?" must be answered before a quote or estimate request goes to the shop */
function setBags(v){VS.airbags=v;$$('input[name=qbag],input[name=airbags]').forEach(i=>i.checked=i.value===v);
  $$('.bagq').forEach(f=>{f.classList.remove('bad');f.querySelector('.bagw').hidden=v!=='Yes'});$('#qBagErr').hidden=true;
  if(v==='Yes'&&!VS.quote.airbag){VS.quote.airbag={dmg:'Deployed',sev:'Major'};renderQuote()}
  if(v==='No'&&VS.quote.airbag&&VS.quote.airbag.dmg==='Deployed'){delete VS.quote.airbag;renderQuote()}}
$$('input[name=qbag],input[name=airbags]').forEach(i=>i.addEventListener('change',()=>setBags(i.value)));
$('#qSend').addEventListener('click',()=>{
  if(!VS.airbags){$('#qBag').classList.add('bad');$('#qBagErr').hidden=false;$('#qBag').scrollIntoView({behavior:R?'auto':'smooth',block:'center'});return}
  const lines=Object.keys(VS.quote).map(id=>{const p=PARTS.find(x=>x.id===id),q=VS.quote[id];return`- ${p.name}: ${q.dmg.toLowerCase()}, ${q.sev.toLowerCase()}`});
  $('#e-car').value=VS.veh.sample?'':carLabel()+(VS.veh.vin?` (VIN ${VS.veh.vin})`:'');$('#e-svc').value='Collision repair';
  $('#e-msg').value='Airbags went off: '+VS.airbags+'\nDamage I marked in 3D:\n'+lines.join('\n')+'\nBallpark from the site: '+$('#qSum').textContent;
  track('send_quote',{parts:lines.length});const qt=quoteLines();logData({t:'quote',n:qt.length,lo:qt.reduce((s,q)=>s+q.lo,0),hi:qt.reduce((s,q)=>s+q.hi,0)});VS.leadSrc='quote';location.hash='#contact';toast('Your damage list is in the estimate form. Add your name and phone.');
});
$$('#lookup .seg button').forEach(b=>b.addEventListener('click',()=>{$$('#lookup .seg button').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#fVin').hidden=b.dataset.lk!=='vin';$('#fPlate').hidden=b.dataset.lk!=='plate';$('#fYmm').hidden=b.dataset.lk!=='ymm'}));
/* ---------- find your car by year, make, model and trim (no VIN needed) ----------
   Body: S sedan, U SUV, T pickup, C coupe, V minivan, H hatchback, W wagon.
   Trim names change from year to year; customers pick the closest. On the live site the model
   list also comes from the national NHTSA database, so any model can be found. */
const CARS={
 Acura:{TLX:'S|Base,Technology,A-Spec,Advance,Type S',MDX:'U|Base,Technology,A-Spec,Advance,Type S',RDX:'U|Base,Technology,A-Spec,Advance',Integra:'H|Base,A-Spec,Type S'},
 Audi:{A4:'S|Premium,Premium Plus,Prestige',A6:'S|Premium,Premium Plus,Prestige',Q5:'U|Premium,Premium Plus,Prestige',Q7:'U|Premium,Premium Plus,Prestige'},
 BMW:{'3 Series':'S|330i,330i xDrive,M340i','5 Series':'S|530i,530i xDrive,540i',X3:'U|sDrive30i,xDrive30i,M40i',X5:'U|sDrive40i,xDrive40i,M50i'},
 Buick:{Enclave:'U|Essence,Premium,Avenir','Encore GX':'U|Preferred,Select,Essence',Envision:'U|Preferred,Essence,Avenir'},
 Cadillac:{Escalade:'U|Luxury,Premium Luxury,Sport,Platinum',XT5:'U|Luxury,Premium Luxury,Sport',CT5:'S|Luxury,Premium Luxury,Sport'},
 Chevrolet:{Malibu:'S|LS,RS,LT,Premier',Equinox:'U|LS,LT,RS,Premier','Silverado 1500':'T|WT,Custom,LT,RST,LTZ,High Country',Tahoe:'U|LS,LT,RST,Z71,Premier,High Country',Traverse:'U|LS,LT,RS,Premier',Camaro:'C|LS,LT,SS,ZL1','Corvette Stingray':'C|1LT,2LT,3LT',Trax:'U|LS,LT,RS,Activ'},
 Chrysler:{Pacifica:'V|Touring,Touring L,Limited,Pinnacle','300':'S|Touring,Touring L,300S,300C'},
 Dodge:{Charger:'S|SXT,GT,R/T,Scat Pack,SRT Hellcat',Challenger:'C|SXT,GT,R/T,Scat Pack,SRT Hellcat',Durango:'U|SXT,GT,R/T,Citadel,SRT'},
 Ford:{'F-150':'T|XL,XLT,Lariat,King Ranch,Platinum,Raptor',Escape:'U|S,SE,SEL,Titanium',Explorer:'U|Base,XLT,Limited,ST,Platinum',Mustang:'C|EcoBoost,GT,Mach 1',Edge:'U|SE,SEL,ST,Titanium',Fusion:'S|S,SE,SEL,Titanium',Bronco:'U|Base,Big Bend,Black Diamond,Outer Banks,Badlands,Wildtrak'},
 Genesis:{G70:'S|2.0T,3.3T',G80:'S|2.5T,3.5T',G90:'S|3.3T,3.5T,5.0',GV70:'U|2.5T,3.5T',GV80:'U|2.5T,3.5T'},
 GMC:{'Sierra 1500':'T|Pro,SLE,Elevation,SLT,AT4,Denali',Yukon:'U|SLE,SLT,AT4,Denali',Acadia:'U|SLE,SLT,AT4,Denali',Terrain:'U|SLE,SLT,AT4,Denali'},
 Honda:{Civic:'S|LX,Sport,EX,EX-L,Touring,Si,Type R',Accord:'S|LX,Sport,EX,EX-L,Touring','CR-V':'U|LX,EX,EX-L,Touring',Pilot:'U|LX,EX-L,Touring,Elite','HR-V':'U|LX,Sport,EX-L',Odyssey:'V|LX,EX,EX-L,Touring,Elite'},
 Hyundai:{Elantra:'S|SE,SEL,Limited,N Line',Sonata:'S|SE,SEL,Limited,N Line',Tucson:'U|SE,SEL,Limited,N Line','Santa Fe':'U|SE,SEL,Limited,Calligraphy',Palisade:'U|SE,SEL,Limited,Calligraphy',Kona:'U|SE,SEL,Limited,N Line'},
 Infiniti:{Q50:'S|Pure,Luxe,Sensory,Red Sport 400',QX60:'U|Pure,Luxe,Sensory,Autograph',QX50:'U|Pure,Luxe,Sensory,Autograph'},
 Jeep:{'Grand Cherokee':'U|Laredo,Limited,Overland,Summit,Trailhawk',Wrangler:'U|Sport,Sport S,Sahara,Rubicon',Cherokee:'U|Latitude,Limited,Trailhawk',Compass:'U|Sport,Latitude,Limited,Trailhawk'},
 Kia:{Forte:'S|LX,LXS,GT-Line,GT',K5:'S|LX,LXS,GT-Line,EX,GT',Sportage:'U|LX,EX,SX,X-Line',Sorento:'U|LX,S,EX,SX',Telluride:'U|LX,S,EX,SX',Soul:'H|LX,S,GT-Line,EX'},
 'Land Rover':{'Range Rover Sport':'U|SE,HSE,Autobiography',Defender:'U|S,SE,X-Dynamic,X'},
 Lexus:{RX:'U|RX 350,RX 350 F Sport,RX 450h',ES:'S|ES 250,ES 350,ES 300h',NX:'U|NX 250,NX 350,NX 350h',IS:'S|IS 300,IS 350 F Sport'},
 Lincoln:{Navigator:'U|Standard,Reserve,Black Label',Aviator:'U|Standard,Reserve,Black Label',Corsair:'U|Standard,Reserve'},
 Mazda:{'CX-5':'U|Sport,Touring,Carbon Edition,Grand Touring,Signature',Mazda3:'S|Base,Select,Preferred,Premium','CX-30':'U|Base,Select,Preferred,Premium','CX-50':'U|Select,Preferred,Premium'},
 'Mercedes-Benz':{'C-Class':'S|C 300,C 300 4MATIC,AMG C 43','E-Class':'S|E 350,E 450,AMG E 53',GLC:'U|GLC 300,GLC 300 4MATIC,AMG GLC 43',GLE:'U|GLE 350,GLE 450,AMG GLE 53'},
 Mitsubishi:{Outlander:'U|ES,SE,SEL','Outlander Sport':'U|ES,SE,SEL',Mirage:'H|ES,SE'},
 Nissan:{Altima:'S|S,SV,SR,SL,Platinum',Rogue:'U|S,SV,SL,Platinum',Sentra:'S|S,SV,SR',Pathfinder:'U|S,SV,SL,Platinum',Maxima:'S|SV,SR,Platinum',Murano:'U|S,SV,SL,Platinum'},
 Porsche:{Cayenne:'U|Base,S,GTS,Turbo',Macan:'U|Base,S,GTS','911':'C|Carrera,Carrera S,Turbo S'},
 Ram:{'1500':'T|Tradesman,Big Horn,Laramie,Rebel,Limited,TRX'},
 Subaru:{Outback:'W|Base,Premium,Limited,Touring,Onyx XT',Forester:'U|Base,Premium,Sport,Limited,Touring',Crosstrek:'U|Base,Premium,Sport,Limited',Impreza:'H|Base,Premium,Sport'},
 Tesla:{'Model 3':'S|Standard Range,Long Range,Performance','Model Y':'U|Long Range,Performance','Model S':'S|Long Range,Plaid','Model X':'U|Long Range,Plaid'},
 Toyota:{Camry:'S|LE,SE,XLE,XSE,TRD',Corolla:'S|L,LE,SE,XLE,XSE',RAV4:'U|LE,XLE,XLE Premium,Adventure,TRD Off-Road,Limited',Highlander:'U|L,LE,XLE,Limited,Platinum',Tacoma:'T|SR,SR5,TRD Sport,TRD Off-Road,Limited',Sienna:'V|LE,XLE,XSE,Limited,Platinum',Prius:'H|L Eco,LE,XLE,Limited','4Runner':'U|SR5,TRD Off-Road,Limited,TRD Pro'},
 Volkswagen:{Jetta:'S|S,SE,Sport,SEL',Tiguan:'U|S,SE,SE R-Line,SEL R-Line',Atlas:'U|SE,SEL,SEL Premium',Passat:'S|S,SE,SEL'},
 Volvo:{XC60:'U|Momentum,R-Design,Inscription,Core,Plus,Ultimate',XC90:'U|Momentum,R-Design,Inscription,Core,Plus,Ultimate',S60:'S|Momentum,R-Design,Inscription,Core,Plus,Ultimate'}
};
const BODY={S:'Sedan',U:'SUV',T:'Pickup truck',C:'Coupe',V:'Minivan',H:'Hatchback',W:'Wagon'};
const NOTRIM='Not sure';
const ymm={live:{}};
function opts(sel,list,ph){sel.innerHTML=`<option value="">${esc(ph)}</option>`+list.map(x=>`<option>${esc(x)}</option>`).join('');sel.disabled=!list.length}
async function liveModels(make,year){ /* national database on the live site; the preview sandbox blocks it, so we use our list */
  const k=make+year;if(ymm.live[k])return ymm.live[k];
  try{const ac=new AbortController();setTimeout(()=>ac.abort(),3500);
    const r=await fetch(`https://vpic.nhtsa.dot.gov/api/vehicles/GetModelsForMakeYear/make/${encodeURIComponent(make)}/modelyear/${year}?format=json`,{signal:ac.signal});
    const j=await r.json();const m=[...new Set((j.Results||[]).map(x=>String(x.Model_Name||'').trim()).filter(Boolean))].sort((a,b)=>a.localeCompare(b));
    return ymm.live[k]=m.length?m:null}catch(e){return null}
}
{
  const ny=new Date().getFullYear()+1,Y=$('#y-year'),Mk=$('#y-make'),Md=$('#y-model'),Tr=$('#y-trim'),O=$('#y-other');
  opts(Y,Array.from({length:ny-1995+1},(_,i)=>String(ny-i)),'Year');
  opts(Mk,Object.keys(CARS).sort(),'Make');opts(Md,[],'Model');opts(Tr,[],'Trim');Mk.disabled=Md.disabled=Tr.disabled=true;
  const fillModels=async()=>{
    opts(Md,[],'Model');opts(Tr,[],'Trim');O.parentElement.hidden=true;if(!Y.value||!Mk.value)return;
    Md.innerHTML='<option value="">Loading models…</option>';
    const ours=Object.keys(CARS[Mk.value]||{}),live=await liveModels(Mk.value,Y.value);
    const list=live?[...new Set([...live,...ours.filter(m=>live.some(l=>l.toLowerCase()===m.toLowerCase()))])]:ours;
    opts(Md,[...list,'Other model'],'Model');
  };
  Y.addEventListener('change',()=>{Mk.disabled=!Y.value;fillModels()});
  Mk.addEventListener('change',fillModels);
  Md.addEventListener('change',()=>{
    O.parentElement.hidden=Md.value!=='Other model';if(!O.parentElement.hidden)O.focus();
    const key=Object.keys(CARS[Mk.value]||{}).find(m=>m.toLowerCase()===Md.value.toLowerCase());
    const trims=key?CARS[Mk.value][key].split('|')[1].split(','):[];
    opts(Tr,Md.value?[...trims,NOTRIM]:[],'Trim');
  });
  $('#fYmm').addEventListener('submit',e=>{
    e.preventDefault();const err=$('#yErr');
    const model=Md.value==='Other model'?O.value.trim().slice(0,40):Md.value;
    if(!Y.value||!Mk.value||!model){err.textContent=!Y.value?'Pick the year first.':!Mk.value?'Pick the make.':'Pick or type the model.';err.hidden=false;return}
    err.hidden=true;const key=Object.keys(CARS[Mk.value]||{}).find(m=>m.toLowerCase()===model.toLowerCase());
    const veh={year:+Y.value,make:Mk.value,model,trim:Tr.value&&Tr.value!==NOTRIM?Tr.value:'',body:key?BODY[CARS[Mk.value][key][0]]:'',ymm:true};
    View.scan(true,'Building your '+veh.year+' '+veh.make+' '+veh.model+'…');
    setTimeout(()=>{VS.veh=veh;renderVehicle();View.scan(false);View.reveal()},R?0:900);track('ymm_lookup',{make:veh.make,model:veh.model});
    logData({t:'ymm',y:veh.year,mk:veh.make,md:veh.model,tr:veh.trim,body:veh.body});
  });
  $('#noVin').addEventListener('click',()=>$('#lookup .seg [data-lk="ymm"]').click());
}

$('#vin').addEventListener('input',e=>{const p=e.target.selectionStart;e.target.value=e.target.value.toUpperCase().replace(/[^A-Z0-9]/g,'');try{e.target.setSelectionRange(p,p)}catch(_){};$('#vinErr').hidden=true});
let si=0;$('#sample').addEventListener('click',()=>{si=(si+1)%SAMPLES.length;$('#vin').value=SAMPLES[si].vin;$('#fVin').requestSubmit()});
$('#fVin').addEventListener('submit',async e=>{
  e.preventDefault();const d=decodeVin($('#vin').value);
  if(d.err){$('#vinErr').textContent=d.err;$('#vinErr').hidden=false;return}
  View.scan(true);
  const sm=SAMPLES.find(s=>s.vin===d.vin),live=sm?null:await nhtsa(d.vin);
  const veh={vin:d.vin,year:(live&&live.year)||d.year,make:(live&&live.make)||d.make||'Unknown make',model:(live&&live.model)||(sm&&sm.model)||'',body:(live&&live.body)||(sm&&sm.body)||'',trim:live&&live.trim,country:d.country,valid:d.valid,sample:!!sm,noModel:!live&&!sm};
  setTimeout(()=>{VS.veh=veh;renderVehicle();View.scan(false);View.reveal()},R?0:900);track('vin_lookup',{sample:!!sm,make:veh.make});
  if(!sm&&live)logData({t:'vin',y:veh.year,mk:veh.make,md:veh.model,tr:veh.trim,body:veh.body});
});
$('#fPlate').addEventListener('submit',async e=>{
  e.preventDefault();const pl=$('#plate').value.toUpperCase().replace(/[^A-Z0-9]/g,''),st=$('#pstate').value,err=$('#plErr'),btn=e.currentTarget.querySelector('button');
  const fail=(m,toYmm)=>{err.textContent=m;err.hidden=false;View.scan(false);if(toYmm)setTimeout(()=>$('#lookup .seg [data-lk="ymm"]').click(),1600)};
  if(pl.length<2||pl.length>8){fail('Enter the letters and numbers on your plate.');return}
  err.hidden=true;
  if(!CONFIG.DATA_API){fail('Plate lookup is switched on at the live site. Here, use your VIN or pick your make and model.',true);return}
  View.scan(true,'Looking up '+st+' '+pl+'…');btn.disabled=true;
  try{
    const r=await fetch(`${CONFIG.DATA_API}/plate?state=${encodeURIComponent(st)}&plate=${encodeURIComponent(pl)}`,{headers:{Accept:'application/json'}});
    if(r.status===404){fail('We couldn’t find that plate. Check the letters and state, or use your VIN or make and model.');return}
    if(r.status===503){fail('Plate lookup is coming soon. Use your VIN, or pick your make and model.',true);return}
    if(r.status===429){fail('Lots of plate lookups right now. Use your VIN or make and model instead.',true);return}
    if(!r.ok)throw 0;
    const v=await r.json();
    const veh={vin:v.vin,year:v.year,make:v.make||'Your car',model:v.model||'',trim:v.trim||'',body:v.body||'',plate:st+' '+pl,valid:true,sample:false,noModel:!v.model};
    setTimeout(()=>{VS.veh=veh;renderVehicle();View.scan(false);View.reveal()},R?0:600);track('plate_lookup',{make:veh.make});
  }catch(_){fail('Plate lookup didn’t go through. Try again, or use your VIN or make and model.')}
  finally{btn.disabled=false}
});

/* ============================================================
   PHOTO CHECK: customer photos -> AI rates each damaged spot minor / moderate / major -> sample quote
   Preview: runs on Claude through the page. Live site: runs through /api/assess (see README),
   so the AI key never touches the browser.
   ============================================================ */
/* ASSESS_PROMPT_START */
const ASSESS_PROMPT=`You are a senior collision-repair estimator. The photos show a customer's vehicle. Find each visible damaged area and rate it.

Parts you may name (use the id exactly):
fbump front bumper, hood, head headlights, wind windshield, roof, fendD driver front fender, fendP passenger front fender, doorD driver door, doorP passenger door, mirD driver mirror, mirP passenger mirror, qD driver rear quarter panel, qP passenger rear quarter panel, trunk trunk or hatch, tail taillights, rbump rear bumper, wheels wheels or tires.
Inside the car: dash dashboard, screen infotainment screen, steer steering wheel, airbag airbags, seatD driver seat, seatP passenger seat, belts seat belts, floor carpet and floor.
In the US the driver side is the vehicle's left side. If you cannot tell the side, pick the more likely one and lower your confidence.

Damage types (use exactly): Scratch, Dent, Crack or broken, Paint damage, Missing piece. Inside the car use: Scratch or scuff, Cracked or broken, Stained or burned, Torn or cut, Not working, Deployed (airbags), Water damage.

Severity (use exactly):
Minor = cosmetic only: scratches, scuffs, chips, small dents, panel shape intact, nothing cracked. Usually repaired, often paintless dent removal or touch-up.
Moderate = larger dents or creases, deep scratches through the paint, a cracked bumper cover, a broken light or mirror, damage across most of one panel. Usually repaired and refinished, or a bolt-on part replaced.
Major = a panel crushed, torn or pushed in, several panels hit, panel gaps out of line, shattered glass, a bent wheel, airbags out, leaking fluid, or possible frame or suspension damage. Usually parts replaced and a frame check.

Reply with only this JSON:
{"usable":true,"reason":"","vehicle":"short description, e.g. red sedan","overall":"Minor|Moderate|Major","drivable":true,"damages":[{"part":"fbump","damage":"Dent","severity":"Moderate","confidence":0.8,"note":"one short plain sentence a customer understands","photo":1,"box":[0.42,0.55,0.2,0.15]}],"photo_tip":"one short tip for better photos, or empty"}

Rules: usable is false (with a short reason, and damages empty) when the photos do not show a vehicle, are too dark or blurry, or show no damage you can rate. List each part once, at most 8 items, the worst first. For each, photo is the number of the photo (1 = first) that shows it best, and box is [left, top, width, height] of the damaged area in that photo as fractions from 0 to 1; leave box out if you cannot place it. Set drivable to false for airbags out, leaking fluid, a bent wheel, a broken headlight or taillight, glass that blocks the view, or parts hanging off. Base everything only on what is visible; never guess hidden damage, but note when it is likely.`;
/* ASSESS_PROMPT_END */
const Snap=(()=>{
  const MAX=4,files=[],SEVN={Minor:1,Moderate:2,Major:3};
  let engine=null,last=null,busy=null;
  const sampleP=(window.claude&&claude.use)?claude.use('sample').catch(()=>null):Promise.resolve(null);
  async function prep(f){ /* shrink to ~1.5k px and re-save as JPEG: strips GPS/location data and keeps uploads small */
    let bmp;try{bmp=await createImageBitmap(f,{imageOrientation:'from-image'})}catch(e){throw new Error('read')}
    const s=Math.min(1,1568/Math.max(bmp.width,bmp.height)),c=document.createElement('canvas');
    c.width=Math.round(bmp.width*s);c.height=Math.round(bmp.height*s);c.getContext('2d').drawImage(bmp,0,0,c.width,c.height);bmp.close&&bmp.close();
    return await new Promise(r=>c.toBlob(r,'image/jpeg',.86));
  }
  function thumbs(){
    $('#snThumbs').innerHTML='';files.forEach((f,i)=>{const d=document.createElement('div');d.className='th';const im=new Image();im.alt='Damage photo '+(i+1);im.src=f.url;
      const x=document.createElement('button');x.type='button';x.className='qx';x.setAttribute('aria-label','Remove photo '+(i+1));x.textContent='×';x.onclick=()=>{URL.revokeObjectURL(f.url);files.splice(i,1);thumbs()};d.append(im,x);$('#snThumbs').append(d)});
    for(let i=files.length;i<MAX;i++){const d=document.createElement('label');d.className='th add';d.htmlFor='snIn';d.innerHTML='<span>+</span>';$('#snThumbs').append(d)}
    $('#snGo').disabled=!files.length;$('#snCount').textContent=files.length?`${files.length} of ${MAX} photos`:'Up to 4 photos';
  }
  async function add(list){
    const err=$('#snErr');err.hidden=true;let bad=0;
    for(const f of [...list]){if(files.length>=MAX){err.textContent=`Up to ${MAX} photos. Remove one to add another.`;err.hidden=false;break}
      if(!/^image\//.test(f.type)||f.size>20*1024*1024){bad++;continue}
      try{const b=await prep(f);files.push({blob:b,orig:f,url:URL.createObjectURL(b)})}catch(e){bad++}}
    if(bad){err.textContent=bad>1?`${bad} photos couldn't be read. Use JPG or PNG (on iPhone, a screenshot of the photo works).`:'That photo couldn’t be read. Use JPG or PNG (on iPhone, a screenshot of the photo works).';err.hidden=false}
    thumbs();
  }
  const b64=b=>new Promise(r=>{const fr=new FileReader();fr.onload=()=>r(String(fr.result).split(',')[1]);fr.readAsDataURL(b)});
  async function run(blobs,signal){
    if(CONFIG.AI_ENDPOINT){
      const r=await fetch(CONFIG.AI_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},signal,body:JSON.stringify({images:await Promise.all(blobs.map(async b=>({type:'image/jpeg',data:await b64(b)})))})});
      if(r.status===429)throw{code:'rate_limited'};if(r.status===503)throw{code:'off'};if(!r.ok)throw{code:'upstream_error'};return await r.json();
    }
    const s=await sampleP;if(!s)throw{code:'off'};
    return await s.json(ASSESS_PROMPT,{images:blobs,signal});
  }
  /* where the AI says the damage is: keep it only if it's a sensible box inside a real photo */
  function spot(d){const ph=Math.round(+d.photo),b=Array.isArray(d.box)?d.box.map(Number):null;
    if(!(ph>=1&&ph<=files.length)||!b||b.length!==4||b.some(v=>!isFinite(v)))return{};
    let[x,y,w,h]=b;if(x<-.02||y<-.02||w<=.01||h<=.01||x+w>1.05||y+h>1.05)return{};x=Math.max(0,x);y=Math.max(0,y);w=Math.min(1-x,w);h=Math.min(1-y,h);
    return{photo:ph,box:[x,y,w,h]}}
  function clean(j){ /* never trust the AI's shape: keep only known parts, types and levels */
    if(!j||typeof j!=='object')return null;const out={usable:!!j.usable,reason:String(j.reason||'').slice(0,200),vehicle:String(j.vehicle||'').slice(0,60),
      drivable:j.drivable!==false,photo_tip:String(j.photo_tip||'').slice(0,200),damages:[]};const seen=new Set();
    for(const d of Array.isArray(j.damages)?j.damages:[]){const p=PARTS.find(x=>x.id===d.part);if(!p||seen.has(p.id))continue;seen.add(p.id);
      out.damages.push({part:p.id,damage:ALLDMG().includes(d.damage)?d.damage:(p.inside?dmgsFor(p)[0]:'Dent'),severity:SEVN[d.severity]?d.severity:'Moderate',
        confidence:Math.max(0,Math.min(1,+d.confidence||.5)),note:String(d.note||'').slice(0,180),...spot(d)});if(out.damages.length>=8)break}
    out.damages.sort((a,b)=>SEVN[b.severity]-SEVN[a.severity]);
    out.overall=SEVN[j.overall]?j.overall:(out.damages[0]||{}).severity||'Minor';
    if(out.damages.length&&SEVN[out.overall]<SEVN[out.damages[0].severity])out.overall=out.damages[0].severity;
    if(!out.damages.length)out.usable=false;return out;
  }
  const sure=c=>c>=.75?'Clear in the photo':c>=.5?'Likely':'Hard to tell from the photo';
  const el=(t,c,txt)=>{const e=document.createElement(t);if(c)e.className=c;if(txt!=null)e.textContent=txt;return e};
  function render(r){
    const box=$('#snRes');box.hidden=false;box.innerHTML='';last=r;
    if(!r.usable){box.append(el('h3','',"We couldn't rate these photos")); box.append(el('p','',r.reason||'Try clearer photos of the damage.'));
      box.append(el('p','fine','Tip: '+(r.photo_tip||'Shoot in daylight, one wide shot and one close-up of each damaged spot.')));return}
    const head=el('div','snhead'),lvl=SEVN[r.overall];
    const m=el('div','sevm');m.setAttribute('aria-hidden','true');for(let i=1;i<=3;i++)m.append(el('i',i<=lvl?'on l'+lvl:''));
    const ht=el('div');ht.append(el('span','eyebrow','Overall'),el('h3','',r.overall+' damage'),el('p','',(r.vehicle?r.vehicle.charAt(0).toUpperCase()+r.vehicle.slice(1)+' · ':'')+r.damages.length+' spot'+(r.damages.length>1?'s':'')+' found'));
    head.append(ht,m);box.append(head);
    if(!r.drivable){const w=el('div','warn');w.append(el('b','','It may not be safe to drive. '),document.createTextNode('We tow 24 hours: '));const a=el('a','','929-405-1111');a.href='tel:+19294051111';w.append(a);box.append(w)}
    const marked=r.damages.map((d,i)=>({...d,n:i+1})).filter(d=>d.box);
    if(marked.length){const fig=el('div','snfigs');
      [...new Set(marked.map(d=>d.photo))].forEach(ph=>{const f=el('figure','snfig'),wrap=el('div','snimg'),im=new Image();im.src=files[ph-1].url;im.alt='Your photo '+ph+' with the damage marked';wrap.append(im);
        marked.filter(d=>d.photo===ph).forEach(d=>{const b=el('span','snbox s'+SEVN[d.severity]);const[x,y,w,h]=d.box;b.style.cssText=`left:${x*100}%;top:${y*100}%;width:${w*100}%;height:${h*100}%`;b.append(el('i','',String(d.n)));wrap.append(b)});
        f.append(wrap,el('figcaption','','Photo '+ph+' · marked by AI, boxes are approximate'));fig.append(f)});
      box.append(fig)}
    let lo=0,hi=0;const ul=el('div','snlist');
    r.damages.forEach((d,di)=>{const p=PARTS.find(x=>x.id===d.part),[a,b]=estimate(p,d.damage,d.severity);lo+=a;hi+=b;
      const row=el('div','snrow'),l=el('div'),rt=el('div','snr');
      const t=el('div','snt');if(d.box)t.append(el('span','snnum s'+SEVN[d.severity],String(di+1)));t.append(el('b','',p.name),el('span','chip s'+SEVN[d.severity],d.severity));
      l.append(t,el('small','',d.damage+' · '+sure(d.confidence)));if(d.note)l.append(el('p','',d.note));
      const show=el('button','lk','Show in 3D');show.type='button';show.onclick=()=>{View.pick(d.part);if(!VS.quote[d.part]){VS.dmg=d.damage;VS.sev=d.severity;renderSheet()}$('#viewer').scrollIntoView({behavior:R?'auto':'smooth',block:'center'})};
      rt.append(el('b','',money(a)+'–'+money(b)),show);row.append(l,rt);ul.append(row)});
    box.append(ul);
    const tot=el('div','sntot');tot.append(el('span','','Sample estimate'),el('b','',money(lo)+'–'+money(hi)));box.append(tot);box.append(partsInfo());
    const acts=el('div','snacts');const add=el('button','btn','Add all to my 3D quote');add.type='button';
    add.onclick=()=>{r.damages.forEach(d=>VS.quote[d.part]={dmg:d.damage,sev:d.severity});VS.sel=r.damages[0].part;renderSheet();renderQuote();View.pick(r.damages[0].part);
      track('photo_check_add',{parts:r.damages.length});toast('Added to your quote. Adjust anything on the 3D car.');$('#viewer').scrollIntoView({behavior:R?'auto':'smooth',block:'center'})};
    const send=el('button','btn red','Send photos to the shop');send.type='button';send.onclick=()=>sendToShop(r);
    const ba=el('button','btn out','See it repaired in 3D');ba.type='button';ba.onclick=()=>{r.damages.forEach(d=>VS.quote[d.part]={dmg:d.damage,sev:d.severity});renderQuote();View.beforeAfter(true);$('#viewer').scrollIntoView({behavior:R?'auto':'smooth',block:'center'})};
    acts.append(send,add,ba);box.append(acts);
    box.append(el('p','fine','A ballpark from photos only, made by AI. Damage often hides behind bumpers and panels, so your real price comes after the shop looks at the car.'+(r.photo_tip?' Tip: '+r.photo_tip:'')));
  }
  function sendToShop(r){
    try{const dt=new DataTransfer();files.slice(0,6).forEach((f,i)=>dt.items.add(new File([f.blob],`damage-${i+1}.jpg`,{type:'image/jpeg'})));$('#e-photos').files=dt.files;photoCheck()}catch(e){}
    $('#e-car').value=carLabel()==='Your car'||VS.veh.sample?(r.vehicle||''):carLabel();$('#e-svc').value='Collision repair';
    $('#e-msg').value='Photo check rated it: '+r.overall+' damage\n'+r.damages.map(d=>`- ${PARTS.find(p=>p.id===d.part).name}: ${d.damage.toLowerCase()}, ${d.severity.toLowerCase()}`).join('\n')+'\nSample estimate from the site: '+$('#snRes .sntot b').textContent;
    VS.leadSrc='photo';const dm=$('#e-dmg');if(dm)dm.value=r.overall+' damage: '+r.damages.map(d=>PARTS.find(p=>p.id===d.part).name+' ('+d.severity.toLowerCase()+')').join(', ');track('photo_check_send',{});location.hash='#contact';toast('Your photos and damage list are in the estimate form. Add your name and phone.');
  }
  function init(){
    thumbs();
    $('#snIn').addEventListener('change',e=>{add(e.target.files);e.target.value=''});
    const z=$('#snDrop');['dragover','dragenter'].forEach(t=>z.addEventListener(t,e=>{e.preventDefault();z.classList.add('over')}));
    ['dragleave','drop'].forEach(t=>z.addEventListener(t,()=>z.classList.remove('over')));z.addEventListener('drop',e=>{e.preventDefault();add(e.dataTransfer.files)});
    $('#snStop').addEventListener('click',()=>busy&&busy.abort());
    $('#snGo').addEventListener('click',async()=>{
      if(!files.length||busy)return;const err=$('#snErr'),go=$('#snGo');err.hidden=true;busy=new AbortController();
      go.disabled=true;$('#snWork').hidden=false;$('#snRes').hidden=true;track('photo_check',{photos:files.length});
      try{const r=clean(await run(files.map(f=>f.blob),busy.signal));if(!r)throw{code:'invalid_json'};render(r)}
      catch(e){const c=e&&e.code;if(c!=='cancelled'){err.textContent=c==='off'||c==='not_granted'||c==='sampling_disabled'||c==='images_unavailable'?'Photo check isn’t switched on here yet. Tap “Send photos to the shop” in the estimate form instead, and they’ll call you with a price.':c==='rate_limited'?'Lots of photo checks right now. Try again in a minute.':'Something went wrong reading the photos. Try again, or send them to the shop in the estimate form.';err.hidden=false}}
      finally{busy=null;go.disabled=!files.length;$('#snWork').hidden=true}
    });
  }
  return{init,prep};
})();
Snap.init();

renderVehicle();renderSheet();renderQuote();
route();

const View=(()=>{
  if(typeof THREE==='undefined'){$('#vload').textContent='3D view isn’t available on this device.';return{scan(){},reveal(){},beforeAfter(){toast('The 3D view isn’t available on this device.')},pick(id){VS.sel=id;renderSheet();renderQuote()}}}
  const box=$('#viewer'),can=$('#vcan'),hsl=$('#hsl');let r2=null,sc,cam,car,meshes=[],imeshes=[],inside=false,paintMats=[],C=new THREE.Vector3(),F=new THREE.Vector3(),Lf=new THREE.Vector3(),UP=new THREE.Vector3(0,1,0),len=4.4,hgt=1.2,wid=1.9;
  let hovT=0,az=.9,el=.2,dist=0,tw=null,drag=null,idle=true,visible=false,hover=null,dirty=true,ready=false,scanT=0;
  const HL={uMin:{value:[]},uMax:{value:[]},uOn:{value:new Array(8).fill(0)},uT:{value:0}};
  for(let i=0;i<8;i++){HL.uMin.value.push(new THREE.Vector3(1e5,1e5,1e5));HL.uMax.value.push(new THREE.Vector3(-1e5,-1e5,-1e5))}
  /* before & after: dents and scuffs drawn inside each damaged part, fading out as uFix goes 0 -> 1 */
  const DM={dMin:{value:[]},dMax:{value:[]},dAmt:{value:new Array(8).fill(0)},dTyp:{value:new Array(8).fill(0)},uFix:{value:1},uDent:{value:0}};
  for(let i=0;i<8;i++){DM.dMin.value.push(new THREE.Vector3(1e5,1e5,1e5));DM.dMax.value.push(new THREE.Vector3(-1e5,-1e5,-1e5))}
  const patch=function(sh){Object.assign(sh.uniforms,HL,DM);sh.uniforms.uMask=this.userData.mask||(this.userData.mask={value:1});
    sh.vertexShader='varying vec3 vHW;\nuniform vec3 dMin[8];uniform vec3 dMax[8];uniform float dAmt[8];uniform float dTyp[8];uniform float uFix;uniform float uDent;\n'+sh.vertexShader
      .replace('#include <begin_vertex>',`#include <begin_vertex>
        vec3 wP0=(modelMatrix*vec4(transformed,1.0)).xyz;float dd=0.0;
        for(int i=0;i<8;i++){vec3 a=step(dMin[i],wP0)*step(wP0,dMax[i]);dd=max(dd,a.x*a.y*a.z*dAmt[i]*dTyp[i]);}
        float rip=smoothstep(-0.2,1.0,sin(wP0.x*9.0+0.4)*sin(wP0.y*11.0+1.3)*sin(wP0.z*8.0+0.7));
        transformed-=objectNormal*dd*rip*(1.0-uFix)*uDent;`)
      .replace('#include <project_vertex>','#include <project_vertex>\nvHW=(modelMatrix*vec4(transformed,1.0)).xyz;');
    sh.fragmentShader='varying vec3 vHW;\nuniform vec3 uMin[8];uniform vec3 uMax[8];uniform float uOn[8];uniform float uT;uniform float uMask;uniform vec3 dMin[8];uniform vec3 dMax[8];uniform float dAmt[8];uniform float uFix;\n'+sh.fragmentShader.replace('#include <dithering_fragment>',`#include <dithering_fragment>
      float hz=0.0;for(int i=0;i<8;i++){vec3 a=step(uMin[i],vHW)*step(vHW,uMax[i]);hz=max(hz,a.x*a.y*a.z*uOn[i]);}hz*=uMask;
      float pul=0.6+0.4*sin(uT*4.0);float scan=0.7+0.3*step(0.55,fract(vHW.y*26.0-uT*1.2));vec3 hc=vec3(0.22,0.62,1.0);
      gl_FragColor.rgb=mix(gl_FragColor.rgb,hc*(0.75+0.5*pul)*scan+gl_FragColor.rgb*0.2,clamp(hz*(0.45+0.3*pul),0.0,1.0));
      float dz=0.0;for(int i=0;i<8;i++){vec3 b=step(dMin[i],vHW)*step(vHW,dMax[i]);dz=max(dz,b.x*b.y*b.z*dAmt[i]);}
      float scr=step(0.94,fract(sin(dot(floor(vHW.xz*140.0+vHW.y*60.0),vec2(12.9898,78.233)))*43758.5453));
      vec3 hurt=gl_FragColor.rgb*0.62+vec3(0.30,0.29,0.27)*scr;
      gl_FragColor.rgb=mix(gl_FragColor.rgb,hurt,dz*0.6*(1.0-uFix));
      gl_FragColor.rgb+=hc*dz*sin(3.14159*uFix)*0.35;`)};
  const chain=o=>{let x=o;while(x&&x!==car){if(/^(Body|Wheel|Interior|Engine|Axles|License)/.test(x.name))return x.name;x=x.parent}return''};
  const sideOf=p=>Math.sign(p.clone().sub(C).dot(Lf))||1;
  function zoneBox(z){const[u0,u1,v0,v1,w0,w1]=z,b=new THREE.Box3(),p=new THREE.Vector3();
    for(const u of[u0,u1])for(const v of[v0,v1])for(const w of[w0,w1]){p.copy(C).addScaledVector(F,u*len/2).addScaledVector(UP,v*hgt).addScaledVector(Lf,w*wid/2);b.expandByPoint(p)}return b}
  function setup(){
    r2=makeRenderer(can);r2.setPixelRatio(Math.min(devicePixelRatio||1,SMALL?1.5:2));
    sc=new THREE.Scene();sc.environment=studioEnv(r2);addEventListener('tlcmode',()=>{const old=sc.environment;sc.environment=studioEnv(r2);old&&old.dispose();dirty=true});cam=new THREE.PerspectiveCamera(30,1,.1,200);
    car=GLTF.scene.clone(true);
    car.traverse(o=>{if(o.name==='License Plate'||o.name==='InteriorSteeringEmblem')o.visible=false;
      if(o.isMesh&&o.material){o.castShadow=true;const m=o.material.clone();const n=chain(o);
        if(m.name==='Paint 1 Carmine'){m.color.set('#6a0812');tunePaint(m);paintMats.push(m)}else if(m.name==='Paint 2 Carmine')tunePaint(m);
        if(!/^(Interior|Engine|Axles)/.test(n)){m.onBeforeCompile=patch;m.customProgramCacheKey=()=>'hl';meshes.push(o);o.userData.op={t:m.transparent,o:m.opacity,d:m.depthWrite}}
        else if(/^Interior/.test(n)){m.onBeforeCompile=patch;m.customProgramCacheKey=()=>'hl';m.userData.mask={value:0};o.userData.cn=n;imeshes.push(o)}
        o.material=m}});
    const b=new THREE.Box3().setFromObject(car),s=b.getSize(new THREE.Vector3()),k=4.4/Math.max(s.x,s.z);car.scale.multiplyScalar(k);
    b.setFromObject(car);const c=b.getCenter(new THREE.Vector3());car.position.sub(new THREE.Vector3(c.x,b.min.y,c.z));sc.add(car);car.updateMatrixWorld(true);DM.uDent.value=4.4*.0045/k;
    const bb=new THREE.Box3().setFromObject(car),sz=bb.getSize(new THREE.Vector3());const lenX=sz.x>=sz.z;
    F.set(lenX?1:0,0,lenX?0:1);len=Math.max(sz.x,sz.z);wid=Math.min(sz.x,sz.z);hgt=sz.y;C.set(0,0,0);
    let hn=null;car.traverse(o=>{if(o.name==='BodyHeadlights')hn=o});if(hn&&new THREE.Box3().setFromObject(hn).getCenter(new THREE.Vector3()).dot(F)<0)F.negate();
    Lf.copy(UP).cross(F).normalize();
    const fl=addFloor(sc,len,r2,!SMALL);fl.userData.ao.scale.set(lenX?len*1.35:len*.62,lenX?len*.62:len*1.35,1);addLights(sc,len);
    /* boxes and label anchors for every part */
    const rc=new THREE.Raycaster();
    PARTS.forEach(p=>{p.boxes=[];
      if(p.inside){let bx=null;car.traverse(o=>{if(o.isMesh&&p.mesh.test(chain(o))){const b=new THREE.Box3().setFromObject(o);bx=bx?bx.union(b):b}});
        if(!bx){p.anchors=[];return}
        if(p.half){const ax=Math.abs(Lf.x)>Math.abs(Lf.z)?'x':'z',mid=C[ax],s=Lf[ax]*p.half>0?1:-1;if(s>0)bx.min[ax]=Math.max(bx.min[ax],mid);else bx.max[ax]=Math.min(bx.max[ax],mid)}
        p.boxes=[bx.expandByScalar(len*.004)];const ce=bx.getCenter(new THREE.Vector3());ce.y=bx.max.y;p.anchors=[{p:ce,d:UP.clone()}];return}
      if(p.mesh){const groups={};car.traverse(o=>{if(!o.isMesh)return;const n=chain(o);if(!p.mesh.test(n))return;const bx=new THREE.Box3().setFromObject(o),ce=bx.getCenter(new THREE.Vector3());
          if(p.side&&sideOf(ce)!==p.side)return;const key=p.multi?n.match(p.mesh)[0]:'one';(groups[key]=groups[key]||new THREE.Box3()).union(bx)});
        Object.values(groups).forEach(g=>p.boxes.push(g.expandByScalar(len*.006)))}
      if(p.zone&&!(p.mesh&&p.boxes.length))p.boxes.push(zoneBox(p.zone));
      else if(p.zone)p.boxes=[zoneBox(p.zone)];
      p.anchors=p.boxes.map(bx=>{const ce=bx.getCenter(new THREE.Vector3());let d;
        switch(p.dir){case'f':d=F.clone();break;case'b':d=F.clone().negate();break;case'L':d=Lf.clone();break;case'R':d=Lf.clone().negate();break;case'up':d=UP.clone();break;
          case'hood':d=UP.clone().addScaledVector(F,.35);break;case'wind':d=UP.clone().addScaledVector(F,.8);break;case'trunk':d=UP.clone().addScaledVector(F,-.7);break;
          case'fu':d=F.clone().addScaledVector(UP,.25);break;case'bu':d=F.clone().negate().addScaledVector(UP,.25);break;
          case'wheel':d=Lf.clone().multiplyScalar(sideOf(ce));break;default:d=UP.clone()}
        d.normalize();rc.set(ce.clone().addScaledVector(d,len*2),d.clone().negate());
        const hit=rc.intersectObjects(meshes,false).find(h=>bx.clone().expandByScalar(len*.04).containsPoint(h.point));
        return{p:hit?hit.point.clone().addScaledVector(d,len*.01):ce,d}});
    });
    PARTS.filter(p=>p.at).forEach(p=>{const t=PARTS.find(x=>x.id===p.at);if(t&&t.anchors&&t.anchors[0]){const q=t.anchors[0].p.clone();q.addScaledVector(F,len*.05);p.anchors=[{p:q,d:UP.clone()}];if(!p.boxes.length)p.boxes=t.boxes}});
    hsl.innerHTML=PARTS.filter(p=>p.anchors&&p.anchors.length).map(p=>`<button class="hs hid" data-id="${p.id}" aria-label="${esc(p.name)}"><i></i><span>${esc(p.short||p.name)}</span></button>`).join('');
    $('#vload').remove();ready=true;size2();idle=true;loop();reveal();
    warmGhost();
  }
  function size2(){if(!r2)return;const w=box.clientWidth,h=box.clientHeight;if(w!==size2.w||h!==size2.h){size2.w=w;size2.h=h;r2.setSize(w,h,false)}cam.aspect=w/h;cam.updateProjectionMatrix();dist=len*(cam.aspect<1.4?1.95:2.25)*Math.max(1,1.15/cam.aspect)*(inside?.82:1);dirty=true}
  /* Inside: the body turns see-through so the cabin shows, and the camera looks down into it */
  /* Inside, the body panels swap to two shared "ghost" materials (paint and glass) instead of turning every panel's
     own material see-through. Changing see-through-ness forces a new shader per material, and building dozens of
     those on the first tap froze phones for seconds; the two ghosts are tiny and built while the car loads. */
  const ghost={p:new THREE.MeshStandardMaterial({color:0xdfe3ea,metalness:.2,roughness:.25,transparent:true,opacity:.07,depthWrite:false}),
    g:new THREE.MeshStandardMaterial({color:0xdfe3ea,metalness:0,roughness:.05,transparent:true,opacity:.035,depthWrite:false})};
  function flip(o,on){if(!o.userData.op)return;if(on){if(!o.userData.real)o.userData.real=o.material;o.material=/Glass|Window/i.test(o.userData.real.name)?ghost.g:ghost.p}else if(o.userData.real)o.material=o.userData.real}
  function warmGhost(){try{const ws=new THREE.Scene(),g=new THREE.BoxGeometry();addLights(ws,len);ws.environment=sc.environment;
    [ghost.p,ghost.g].forEach(m=>{const p=new THREE.Mesh(g,m);p.castShadow=p.receiveShadow=true;ws.add(p)});r2.compile(ws,cam);g.dispose()}catch(e){}}
  function setMode(on,fly=true){if(on===inside||!ready)return;inside=on;
    meshes.forEach(o=>flip(o,on));
    $$('#vmode button').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.m==='in')===on));box.classList.toggle('inside',on);
    size2();if(fly)tw={a0:az,a1:az,e0:el,e1:on?1.08:.2,t0:performance.now(),dur:R?1:700};hover=null;setHL();idle=false}
  function setHL(){for(let i=0;i<8;i++)HL.uOn.value[i]=0;let k=0;
    const put=(id,s)=>{const p=PARTS.find(x=>x.id===id);if(!p)return;p.boxes.forEach(b=>{if(k<8){HL.uMin.value[k].copy(b.min);HL.uMax.value[k].copy(b.max);HL.uOn.value[k]=s;k++}})};
    if(VS.sel)put(VS.sel,1);if(hover&&hover!==VS.sel)put(hover,.45);
    const lit=[VS.sel,hover].map(id=>PARTS.find(x=>x.id===id)).filter(p=>p&&p.inside).map(p=>PARTS.find(x=>x.id===p.at)||p);
    imeshes.forEach(o=>{const mk=o.material.userData.mask;if(mk)mk.value=lit.some(p=>p.mesh.test(o.userData.cn))?1:0});
    dirty=true}
  function pickAt(cx,cy){
    const r=can.getBoundingClientRect(),m=new THREE.Vector2((cx-r.left)/r.width*2-1,-(cy-r.top)/r.height*2+1),rc=new THREE.Raycaster();rc.setFromCamera(m,cam);
    if(inside){const hi=rc.intersectObjects(imeshes,false)[0];if(!hi)return null;const ni=chain(hi.object),pi=hi.point;
      for(const p of PARTS){if(!p.inside||p.nopick||!p.mesh.test(ni))continue;if(p.half&&sideOf(pi)!==p.half)continue;return p.id}return null}
    const h=rc.intersectObjects(meshes,false)[0];if(!h)return null;const n=chain(h.object),pt=h.point;
    for(const p of PARTS){if(p.mesh&&p.mesh.test(n)){if(p.side&&sideOf(pt)!==p.side)continue;return p.id}}
    let best=null,bv=1e9;PARTS.forEach(p=>{if(!p.zone)return;p.boxes.forEach(b=>{if(b.containsPoint(pt)){const s=b.getSize(new THREE.Vector3()),vol=s.x*s.y*s.z;if(vol<bv){bv=vol;best=p.id}}})});
    return best;
  }
  function select(id,fly){const sp=PARTS.find(x=>x.id===id);if(sp)setMode(!!sp.inside,false);VS.sel=id;if(id&&!VS.quote[id]){VS.dmg=sp&&sp.inside?dmgsFor(sp)[0]:'Dent';VS.sev='Moderate'}setHL();renderSheet();renderQuote();
    $$('.hs').forEach(h=>h.classList.toggle('on',h.dataset.id===id));
    if(id&&fly!==false){const p=PARTS.find(x=>x.id===id);let best=p.anchors[0];const cdir=camDir();p.anchors.forEach(a=>{if(a.d.dot(cdir)>best.d.dot(cdir))best=a});
      const d=best.d,top=d.y>.6,ta=top?az:Math.atan2(d.dot(Lf),d.dot(F))+.32,te=sp&&sp.inside?1.08:top?.85:(d.y>.15?.35:.18);
      let da=ta-az;da=Math.atan2(Math.sin(da),Math.cos(da));tw={a0:az,a1:az+da,e0:el,e1:te,t0:performance.now(),dur:R?1:900}}
    idle=false;if(id&&innerWidth<=980)$('#sheet').scrollIntoView({behavior:R?'auto':'smooth',block:'start'});
  }
  function camDir(){return cam.position.clone().sub(C).normalize()}
  function placeCam(){const ce=C.clone().setY(hgt*(inside?.3:.42));const p=F.clone().multiplyScalar(Math.cos(az)).addScaledVector(Lf,Math.sin(az)).multiplyScalar(Math.cos(el)*dist);p.y=Math.sin(el)*dist;cam.position.copy(ce).add(p);cam.lookAt(ce)}
  const pv=new THREE.Vector3();
  function labels(){
    const w=box.clientWidth,h=box.clientHeight,cd=camDir(),list=[];
    $$('.hs').forEach(el=>{const p=PARTS.find(x=>x.id===el.dataset.id);let best=null,bd=-2;p.anchors.forEach(a=>{const d=a.d.dot(cd);if(d>bd){bd=d;best=a}});
      const show=(p.inside?inside&&bd>-.2:!inside&&bd>.12)&&scanT<=0;el.classList.toggle('hid',!show);if(!show)return;
      pv.copy(best.p).project(cam);const x=(pv.x+1)/2*w,y=(1-pv.y)/2*h;el.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
      if(!el._w)el._w=el.offsetWidth||90;list.push({el,x,y,w:el._w,s:(el.dataset.id===VS.sel?9:0)+bd})});
    /* keep labels from piling up: the most head-on part keeps its text, the rest show just a dot */
    list.sort((a,b)=>b.s-a.s);const placed=[];
    list.forEach(o=>{const hit=placed.some(q=>o.x<q.x+q.w+6&&o.x+o.w+6>q.x&&Math.abs(o.y-q.y)<26);o.el.classList.toggle('dot',hit);if(!hit)placed.push(o)});
  }
  let last=0;
  function loop(now=performance.now()){
    if(!visible||!ready)return;
    const dt=Math.min(.05,(now-last)/1000||0);last=now;
    if(tw){const k=Math.min(1,(now-tw.t0)/tw.dur),e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;az=tw.a0+(tw.a1-tw.a0)*e;el=tw.e0+(tw.e1-tw.e0)*e;if(k>=1)tw=null}
    else if(idle&&!drag&&!R)az+=dt*.18;
    if(scanT>0)scanT=Math.max(0,scanT-dt);
    HL.uT.value=now/1000;placeCam();labels();r2.render(sc,cam);
    requestAnimationFrame(loop);
  }
  /* drag to turn, tap to pick */
  can.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,a:az,e:el,t:performance.now(),moved:false,id:e.pointerId};tw=null;idle=false});
  addEventListener('pointermove',e=>{
    if(drag&&e.pointerId===drag.id){const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.abs(dx)>6||Math.abs(dy)>6){drag.moved=true;can.classList.add('drag')}
      if(drag.moved){az=drag.a-dx*.008;if(e.pointerType!=='touch')el=Math.max(.04,Math.min(inside?1.4:1.15,drag.e+dy*.006))}return}
    if(e.target===can&&e.pointerType==='mouse'&&ready&&performance.now()-hovT>90){hovT=performance.now();const id=pickAt(e.clientX,e.clientY);if(id!==hover){hover=id;can.classList.toggle('pt',!!id);setHL()}}
  });
  addEventListener('pointerup',e=>{if(!drag||e.pointerId!==drag.id)return;const d=drag;drag=null;can.classList.remove('drag');
    if(!d.moved&&performance.now()-d.t<600&&ready){const id=pickAt(e.clientX,e.clientY);select(id,!!id)}});
  addEventListener('pointercancel',()=>{drag=null;can.classList.remove('drag')});
  can.addEventListener('pointerleave',()=>{if(hover){hover=null;can.classList.remove('pt');setHL()}});
  hsl.addEventListener('click',e=>{const b=e.target.closest('.hs');if(b)select(b.dataset.id)});
  $('#pchips').addEventListener('click',e=>{const b=e.target.closest('[data-id]');if(b&&ready)select(b.dataset.id)});
  $('#vmode').addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(b&&ready){select(null,false);setMode(b.dataset.m==='in')}});
  $('#paints').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(!b)return;$$('#paints button').forEach(x=>x.setAttribute('aria-pressed',x===b));paintMats.forEach(m=>m.color.set(b.dataset.c))});
  /* Before & after on the 3D car: an illustration of the marked damage, then the repair */
  let baOn=false,baAnim=null;
  function baBoxes(){for(let i=0;i<8;i++){DM.dAmt.value[i]=0;DM.dTyp.value[i]=0}let k=0;
    Object.keys(VS.quote).forEach(id=>{const p=PARTS.find(x=>x.id===id),q=VS.quote[id];if(!p||p.inside||!p.boxes)return;
      const amt={Minor:.45,Moderate:.75,Major:1}[q.sev]||.7,typ=['Dent','Crack or broken','Missing piece'].includes(q.dmg)&&id!=='wheels'&&!p.glass?1:0;
      p.boxes.forEach(b=>{if(k<8){DM.dMin.value[k].copy(b.min);DM.dMax.value[k].copy(b.max);DM.dAmt.value[k]=amt;DM.dTyp.value[k]=typ;k++}})});return k}
  function setFix(v){DM.uFix.value=v;$('#vbaR').value=Math.round(v*100);$('#vbaT').textContent=v<.5?'Before':'After';dirty=true}
  function beforeAfter(show){if(!ready)return;if(!show){baOn=false;cancelAnimationFrame(baAnim);DM.uFix.value=1;baBoxes();for(let i=0;i<8;i++)DM.dAmt.value[i]=0;$('#vba').hidden=true;box.classList.remove('ba');return}
    if(!baBoxes()){toast('Add an outside part to your quote first, then see it repaired.');return}
    baOn=true;setMode(false,false);select(null,false);$('#vba').hidden=false;box.classList.add('ba');setFix(0);
    tw={a0:az,a1:az+(R?0:.6),e0:el,e1:.28,t0:performance.now(),dur:R?1:1000};idle=false;setTimeout(()=>baOn&&play(),R?0:1600)}
  function play(){cancelAnimationFrame(baAnim);const t0=performance.now(),f0=DM.uFix.value>.98?0:DM.uFix.value,dur=R?1:2600;
    const step=now=>{const k=Math.min(1,(now-t0)/dur),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;setFix(f0+(1-f0)*e);if(k<1&&baOn)baAnim=requestAnimationFrame(step)};baAnim=requestAnimationFrame(step)}
  $('#vbaR').addEventListener('input',e=>{cancelAnimationFrame(baAnim);setFix(e.target.value/100)});
  $('#vbaPlay').addEventListener('click',()=>{setFix(0);setTimeout(play,R?0:500)});
  $('#vbaX').addEventListener('click',()=>beforeAfter(false));
  function scan(on,msg){const s=$('#vscan');s.textContent=msg||'Reading your VIN…';s.classList.toggle('on',on)}
  function reveal(){if(!ready)return;scanT=R?0:.9;select(null,false);tw={a0:az,a1:az+(R?0:Math.PI*1.25),e0:el,e1:.2,t0:performance.now(),dur:R?1:1600}}
  new IntersectionObserver(es=>{const was=visible;visible=es[0].isIntersecting;
    if(visible&&!r2){const go=()=>{try{setup()}catch(err){$('#vload')&&($('#vload').textContent='3D view isn’t available on this device.')}};if(GLTF)go();else viewerWaiters.push(go)}else if(visible&&!was&&ready){size2();last=performance.now();loop()}},{rootMargin:'200px'}).observe(box);
  addEventListener('resize',size2);
  return{scan,reveal,beforeAfter(s){beforeAfter(s)},pick(id){if(!ready||!PARTS.find(p=>p.id===id).anchors){VS.sel=id;renderSheet();renderQuote();return}select(id)}};
})();
}
