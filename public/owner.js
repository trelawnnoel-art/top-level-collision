/* Top Level Collision: private OWNER DASHBOARD (SEO checks + Google Analytics).
   Needs config.js loaded first. */
(()=>{
const {CONFIG,PAGE_META}=window.TLC;
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const Owner=(()=>{
  let SD=document;
  const PUB=['home','mycar','services','payment','contact'];let pick='home',ro=null;
  const inr=(n,a,b)=>n>=a&&n<=b,dig=x=>String(x||'').replace(/\D/g,'').slice(-10),cut=(t,n)=>t.length>n?t.slice(0,n-1).trimEnd()+'…':t;
  function audits(){const S=q=>SD.querySelector(q);
    let ld=null;try{ld=JSON.parse(S('#ld').textContent)}catch(e){}
    const tel=dig((S('a[href^="tel:"]')||{getAttribute:()=>''}).getAttribute('href'));
    const tB=PUB.filter(k=>!inr(PAGE_META[k].t.length,30,60)),dB=PUB.filter(k=>!inr(PAGE_META[k].d.length,70,160));
    const hB=PUB.filter(k=>SD.querySelectorAll(`[data-page~="${k}"] h1`).length!==1);
    const undesc=[...SD.querySelectorAll('img')].filter(i=>!i.alt).length+[...SD.querySelectorAll('canvas:not(#sparks)')].filter(c=>!c.getAttribute('aria-label')).length;
    const names=a=>a.map(k=>PAGE_META[k].name).join(', ');
    return[
      [!tB.length,'Page titles are the right length',tB.length?'Fix: '+names(tB):'All 5 public pages are 30–60 characters'],
      [!dB.length,'Page descriptions are the right length',dB.length?'Fix: '+names(dB):'All 5 public pages are 70–160 characters'],
      [!hB.length,'One main heading on every page',hB.length?'Fix: '+names(hB):'Each page has exactly one H1'],
      [!!(ld&&/AutoBodyShop/.test(ld['@type'])&&ld.address&&ld.telephone),'Business details marked up for Google','Name, address, phone and services tagged as an auto body shop'],
      [!!ld&&dig(ld.telephone)===tel,'Phone number matches everywhere','The site and its Google markup both use 929-405-1111. Make sure the Business Profile does too'],
      [!!(S('meta[property="og:image"]')&&S('#ogt').content),'Link preview for texts and social','Title, description and image set for shared links'],
      [S('#canon').href.startsWith('https://'),'Main web address set',S('#canon').href],
      [location.protocol==='https:','Secure connection (HTTPS)',location.protocol==='https:'?'The page loads over HTTPS':'Turn on HTTPS at your host'],
      [!!S('meta[name=viewport]'),'Built for phones','Mobile layout set and tested at 390px wide'],
      [!undesc,'Images and 3D scenes described',undesc?undesc+' without a description':'Every image and 3D view has a text description'],
      [!!S('link[rel=icon]'),'Browser tab icon','Favicon set'],
      [false,'Each page has its own web address','Pages use # links today, so Google sees one page. At launch, publish /services, /contact and /3d-damage as separate pages'],
      [false,'Real Google reviews connected','The 4.8 rating and reviews shown are samples'],
      [!!CONFIG.GA_ID,'Google Analytics connected',CONFIG.GA_ID?'Tracking '+CONFIG.GA_ID:'Add the GA4 measurement ID in config.js'],
      [!!S('#gsv').content,'Google Search Console verified',S('#gsv').content?'Verification code in place':'Paste the code from Search Console into the google-site-verification tag']
    ];
  }
  function seo(){
    const a=audits(),pass=a.filter(x=>x[0]).length,score=Math.round(pass/a.length*100);
    $('#seoChecks').innerHTML=a.sort((x,y)=>x[0]-y[0]).map(([ok,t,d])=>`<li class="${ok?'ok':'no'}"><i aria-hidden="true">${ok?'✓':'!'}</i><span>${esc(t)}<small>${esc(d)}</small></span><span class="sr" style="position:absolute;left:-9999px">${ok?'Passes':'Needs work'}</span></li>`).join('');
    $('#seoScore').textContent=score;$('#seoSum').textContent=`${pass} of ${a.length} checks pass. ${a.length-pass} to fix before launch.`;
    const arc=$('#seoArc');arc.style.stroke=score>=80?'#3fbf7f':score>=60?'#f5b301':'#ff7a86';requestAnimationFrame(()=>arc.style.strokeDashoffset=326.7*(1-score/100));
  }
  function serp(){
    $('#serpPick').innerHTML=PUB.map(k=>`<button type="button" aria-pressed="${k===pick}" data-k="${k}">${esc(PAGE_META[k].name)}</button>`).join('');
    const m=PAGE_META[pick],host=CONFIG.SITE_URL.replace(/^https?:\/\//,'').replace(/\/$/,'');
    $('#serp').innerHTML=`<div class="u"><i>TL</i><span>Top Level Collision<br>${esc(host)}${pick==='home'?'':' › '+esc(pick)}</span></div><p class="t">${esc(cut(m.t,60))}</p><p class="d">${esc(cut(m.d,158))}</p>`;
  }
  function table(){
    const chip=(n,a,b)=>`<span class="len ${inr(n,a,b)?'ok':'no'}">${n}</span>`;
    $('#ptab').innerHTML=[...PUB,'privacy'].map(k=>{const m=PAGE_META[k];return`<tr><td class="n">${esc(m.name)}</td><td>${esc(m.t)}${chip(m.t.length,30,60)}</td><td>${esc(m.d)}${chip(m.d.length,70,160)}</td></tr>`}).join('');
  }
  function sampleData(){let x=7;const r=()=>(x=x*16807%2147483647)/2147483647;const out=[],today=new Date();
    for(let i=28;i>=1;i--){const d=new Date(today);d.setDate(today.getDate()-i);const wd=d.getDay();const v=Math.round(58+(28-i)*.9+(wd===1?26:wd===0?-14:wd===6?-6:0)+r()*22);out.push({d,v})}return out}
  function analytics(){
    $('#psi').href='https://pagespeed.web.dev/analysis?url='+encodeURIComponent(CONFIG.SITE_URL);
    const body=$('#anaBody'),pill=$('#anaPill');
    if(CONFIG.LOOKER_URL){pill.textContent='Live';pill.className='pill live';$('#anaSub').textContent='From Google Analytics, through Looker Studio';
      body.innerHTML=`<iframe class="embed" src="${esc(CONFIG.LOOKER_URL)}" title="Google Analytics report" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" sandbox="allow-scripts allow-same-origin allow-popups"></iframe>`;return}
    const D=sampleData(),tot=D.reduce((a,b)=>a+b.v,0),f=n=>n.toLocaleString('en-US');
    const K=[['Visitors',tot,'+18%'],['Estimate requests',Math.round(tot*.017),'+4'],['Calls from the site',Math.round(tot*.024),'+9'],['VIN lookups',Math.round(tot*.052),'+31']];
    body.innerHTML=`<div class="kpis">${K.map(([l,v,c])=>`<div class="kpi"><small>${l}</small><b>${f(v)}</b><span>${c} vs previous 28 days</span></div>`).join('')}</div>
      <div class="agrid"><div><h3>Visitors per day</h3><div class="fig" id="vfig"><svg aria-label="Line chart of daily visitors over the last 28 days" role="img"></svg><div class="tip" id="vtip"></div></div></div>
      <div><h3>Most visited pages</h3><div class="bars">${[['Home',46],['Your car in 3D',21],['Contact',15],['Services',12],['Payment',6]].map(([n,v])=>`<div class="bar"><div><span>${n}</span><i><b style="width:${v}%"></b></i></div><em>${v}%</em></div>`).join('')}</div>
      <h3 style="margin-top:18px">Where visitors come from</h3><div class="bars">${[['Google Search',48],['Google Maps',27],['Typed the address',14],['Social media',7],['Other sites',4]].map(([n,v])=>`<div class="bar"><div><span>${n}</span><i><b style="width:${v}%"></b></i></div><em>${v}%</em></div>`).join('')}</div></div></div>
      <div class="connect"><b>Show real numbers here</b><ol><li>Create a Google Analytics 4 property for the site and paste its ID (starts with G-) into GA_ID in config.js.</li><li>In Looker Studio, build a report from that property, choose File › Embed report, and paste the link into LOOKER_URL.</li><li>Share the report with the owner’s Google account only. The numbers stay private: only people you share it with can see them here.</li></ol></div>`;
    const fig=$('#vfig'),sv=fig.querySelector('svg'),tip=$('#vtip');
    const draw=()=>{const W=fig.clientWidth,H=fig.clientHeight,L=34,Rr=8,T=10,B=24,max=Math.ceil(Math.max(...D.map(d=>d.v))/50)*50;
      const X=i=>L+(W-L-Rr)*i/(D.length-1),Y=v=>T+(H-T-B)*(1-v/max),md=d=>d.toLocaleDateString('en-US',{month:'short',day:'numeric'});
      const pts=D.map((d,i)=>`${X(i).toFixed(1)},${Y(d.v).toFixed(1)}`).join(' ');let g='';
      for(let v=0;v<=max;v+=50)g+=`<line x1="${L}" x2="${W-Rr}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)" stroke-width="1"/><text x="${L-8}" y="${Y(v)+4}" text-anchor="end" fill="var(--muted)" font-size="12">${v}</text>`;
      [0,13,27].forEach(i=>g+=`<text x="${X(i)}" y="${H-6}" text-anchor="${i?i===27?'end':'middle':'start'}" fill="var(--muted)" font-size="12">${md(D[i].d)}</text>`);
      sv.innerHTML=g+`<polygon points="${L},${Y(0)} ${pts} ${W-Rr},${Y(0)}" fill="rgba(91,156,245,.14)"/><polyline points="${pts}" fill="none" stroke="#5b9cf5" stroke-width="2" stroke-linejoin="round"/><line id="vx" y1="${T}" y2="${H-B}" stroke="var(--muted)" stroke-width="1" opacity="0"/><circle id="vd" r="4.5" fill="#5b9cf5" stroke="var(--panel)" stroke-width="2" opacity="0"/>`;
      sv.onpointermove=e=>{const r=sv.getBoundingClientRect(),i=Math.max(0,Math.min(D.length-1,Math.round((e.clientX-r.left-L)/(W-L-Rr)*(D.length-1))));const x=X(i),y=Y(D[i].v);
        const vx=sv.querySelector('#vx'),vd=sv.querySelector('#vd');vx.setAttribute('x1',x);vx.setAttribute('x2',x);vx.setAttribute('opacity',.6);vd.setAttribute('cx',x);vd.setAttribute('cy',y);vd.setAttribute('opacity',1);
        tip.textContent=`${md(D[i].d)} · ${D[i].v} visitors`;tip.style.left=x+'px';tip.style.top=y+'px';tip.style.opacity=1};
      sv.onpointerleave=()=>{tip.style.opacity=0;sv.querySelector('#vx')?.setAttribute('opacity',0);sv.querySelector('#vd')?.setAttribute('opacity',0)}};
    if(ro)ro.disconnect();ro=new ResizeObserver(draw);ro.observe(fig);
  }
  /* ---------- the shop's own data: saved leads and lookup stats (live site only, behind a passcode) ---------- */
  const PN={fbump:'Front bumper',hood:'Hood',head:'Headlights',wind:'Windshield',roof:'Roof',fendD:'Driver front fender',fendP:'Passenger front fender',doorD:'Driver door',doorP:'Passenger door',mirD:'Driver mirror',mirP:'Passenger mirror',qD:'Driver rear quarter',qP:'Passenger rear quarter',trunk:'Trunk',tail:'Taillights',rbump:'Rear bumper',wheels:'Wheels and tires',dash:'Dashboard',screen:'Infotainment screen',steer:'Steering wheel',airbag:'Airbags',seatD:'Driver seat',seatP:'Passenger seat',belts:'Seat belts',floor:'Carpet and floor'};
  const ST=[['new','New'],['called','Called'],['booked','Booked'],['done','Done'],['spam','Spam']];
  let SDdays=30,SDkey=null;try{SDkey=sessionStorage.getItem('tlcOwnerKey')}catch(e){}
  function shopCss(){if($('#sdCss'))return;const s=document.createElement('style');s.id='sdCss';s.textContent=`
    .sdlock{display:flex;gap:10px;flex-wrap:wrap;align-items:flex-end;margin-top:12px}.sdlock label{flex:1 1 220px;display:grid;gap:6px;font-size:14px;font-weight:600}
    .sdlock input{font:inherit;font-size:16px;padding:11px 14px;border-radius:12px;border:1px solid var(--line);background:var(--panel2);color:var(--ink)}
    .sdbar{display:flex;gap:10px;flex-wrap:wrap;align-items:center;justify-content:space-between;margin:14px 0 6px}
    .sdbar .chips{margin:0}.sdbar .act{display:flex;gap:8px;flex-wrap:wrap}
    .sdkpis{grid-template-columns:repeat(auto-fit,minmax(130px,1fr))}
    .sdgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:22px;margin-top:18px}
    .sdgrid h3,.sdleads h3{font-size:15px;margin:0 0 10px}
    .sdleads{margin-top:20px}.sdleads table{min-width:820px}.sdleads td{vertical-align:top;font-size:14px}.sdleads td small{display:block;color:var(--muted);font-size:13px;margin-top:2px}
    .sdleads select{font:inherit;font-size:14px;padding:6px 8px;border-radius:9px;border:1px solid var(--line);background:var(--panel2);color:var(--ink)}
    .sdleads .x{border:0;background:none;color:var(--muted);cursor:pointer;font-size:13px;padding:6px;text-decoration:underline}
    .sdleads tr.st-new td:first-child{box-shadow:inset 3px 0 0 var(--red)}
    .sdday{display:flex;align-items:flex-end;gap:3px;height:120px;border-bottom:1px solid var(--line);padding-top:6px}
    .sdday div{flex:1;height:100%;max-width:28px;display:flex;flex-direction:column;justify-content:flex-end;gap:2px;min-width:0}
    .sdday i{display:block;background:#5b9cf5;border-radius:3px 3px 0 0}.sdday b{display:block;background:var(--red);border-radius:3px 3px 0 0}
    .sdkey{display:flex;gap:16px;font-size:13px;color:var(--muted);margin-top:8px}.sdkey span::before{content:"";display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:6px;vertical-align:-1px;background:#5b9cf5}.sdkey span+span::before{background:var(--red)}
    .sdempty{color:var(--muted);font-size:15px;padding:14px 0}.bagy{color:var(--red)}`;document.head.append(s)}
  function shopCard(){let c=$('#shopData');if(c)return c;c=document.createElement('div');c.className='pc';c.id='shopData';const ana=document.querySelector('.pc.ana');if(ana)ana.after(c);else $('#owner .wrap').append(c);return c}
  const bars=(rows,lab)=>{const mx=Math.max(1,...rows.map(r=>r[1]));return rows.length?`<div class="bars">${rows.map(([n,v])=>`<div class="bar"><div><span>${esc(lab?lab(n):n)}</span><i><b style="width:${Math.round(v/mx*100)}%"></b></i></div><em>${(+v).toLocaleString('en-US')}</em></div>`).join('')}</div>`:'<p class="sdempty">Nothing yet.</p>'};
  async function api(q,o={}){const r=await fetch(CONFIG.DATA_API+'/owner'+q,{...o,headers:{...(o.headers||{}),Authorization:'Bearer '+SDkey},cache:'no-store'});
    if(r.status===401||r.status===429){SDkey=null;try{sessionStorage.removeItem('tlcOwnerKey')}catch(e){};throw{code:r.status===429?'locked':'wrong'}}
    if(r.status===503)throw{code:'setup'};if(!r.ok)throw{code:'err'};return r}
  function lockView(msg){const c=shopCard();
    c.innerHTML=`<div class="anahead"><div><h2 class="disp">Leads and lookups</h2><p class="sub">Every estimate request and what people look up, saved on your site.</p></div><span class="pill">Private</span></div>
      <form class="sdlock" id="sdForm"><label>Owner passcode<input id="sdPass" type="password" autocomplete="current-password" maxlength="200"></label><button class="btn red" type="submit">Unlock</button></form>
      <p class="err" id="sdErr" ${msg?'':'hidden'}></p><p class="fine">The passcode is set in Netlify (OWNER_PASSCODE). It stays in this browser tab only until you close it.</p>`;
    if(msg)$('#sdErr').textContent=msg;
    $('#sdForm').addEventListener('submit',e=>{e.preventDefault();SDkey=$('#sdPass').value;try{sessionStorage.setItem('tlcOwnerKey',SDkey)}catch(_){}shopData()})}
  async function shopData(){shopCss();const c=shopCard();
    if(!CONFIG.DATA_API){c.innerHTML=`<div class="anahead"><div><h2 class="disp">Leads and lookups</h2><p class="sub">Turns on at the live site</p></div><span class="pill">Off here</span></div>
      <p class="sdempty">On the live site this shows every estimate request (name, phone, car, damage, price range) with a call status, plus the makes, models, years and damaged parts people look up most. You can download it all as a spreadsheet.</p>`;return}
    if(!SDkey){lockView();return}
    c.innerHTML='<p class="sdempty">Loading your data…</p>';
    let d;try{d=await(await api('?days='+SDdays)).json()}catch(e){lockView(e.code==='wrong'?'That passcode didn’t work.':e.code==='locked'?'Too many wrong tries. Wait an hour and try again.':e.code==='setup'?'Set OWNER_PASSCODE in Netlify first (see README).':'Couldn’t load the data. Try again.');return}
    const k=d.stats.count,f=n=>(n||0).toLocaleString('en-US'),lk=(k.vin||0)+(k.plate||0)+(k.ymm||0);
    const K=[['Estimate requests',k.lead],['Car lookups',lk],['Plate lookups',k.plate],['VIN lookups',k.vin],['Photo checks',k.photo],['3D quotes sent',k.quote],['Calls tapped',k.call]];
    const days=d.stats.daily.slice(-Math.min(SDdays,60)),dm=Math.max(1,...days.map(x=>x[1].lookups+x[1].leads));
    const sev=['Minor','Moderate','Major'].map(s=>[s,(d.stats.sev[s]||0)+(d.stats.photo[s]||0)]).filter(x=>x[1]);
    c.innerHTML=`<div class="anahead"><div><h2 class="disp">Leads and lookups</h2><p class="sub">Last ${SDdays} days · saved on your site</p></div><span class="pill live">Live</span></div>
      <div class="sdbar"><div class="chips">${[7,30,90,365].map(n=>`<button type="button" data-d="${n}" aria-pressed="${n===SDdays}">${n===365?'1 year':n+' days'}</button>`).join('')}</div>
        <div class="act"><button class="btn out" type="button" id="sdCsv">Download spreadsheet</button><button class="btn out" type="button" id="sdLock">Lock</button></div></div>
      <div class="kpis sdkpis">${K.map(([l,v])=>`<div class="kpi"><small>${l}</small><b>${f(v)}</b></div>`).join('')}</div>
      <div class="sdleads"><h3>Estimate requests</h3>${d.leads.length?`<div class="scroll"><table class="ptab"><thead><tr><th>When</th><th>Customer</th><th>Car</th><th>Damage</th><th>Estimate</th><th>Status</th><th></th></tr></thead><tbody>${d.leads.map(l=>{
          const car=[l.veh?.year,l.veh?.make,l.veh?.model,l.veh?.trim].filter(Boolean).join(' ')||l.vehicle||'—';
          const dmg=l.damage_check||(l.quote||[]).map(q=>`${PN[q.part]||q.part} (${(q.sev||'').toLowerCase()})`).join(', ')||'—';
          const when=new Date(l.at).toLocaleString('en-US',{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'});
          const tel=String(l.phone||'').replace(/[^\d+]/g,'');
          return`<tr class="st-${esc(l.status)}"><td>${esc(when)}<small>${esc(l.src==='photo'?'Photo check':l.src==='quote'?'3D quote':'Form')}${l.photos?` · ${l.photos} photo${l.photos>1?'s':''}`:''}</small></td>
            <td><b>${esc(l.name)}</b><small><a href="tel:${esc(tel)}">${esc(l.phone)}</a>${l.insurance?' · '+esc(l.insurance):''}</small></td>
            <td>${esc(car)}${l.service?`<small>${esc(l.service)}</small>`:''}</td><td>${l.airbags==='Yes'?'<b class="bagy">Airbags went off</b><br>':l.airbags?`<small>Airbags: ${esc(l.airbags)}</small>`:''}${esc(dmg)}${l.message?`<small>${esc(l.message.slice(0,140))}${l.message.length>140?'…':''}</small>`:''}</td>
            <td>${l.est?.hi?`$${f(l.est.lo)}–$${f(l.est.hi)}`:'—'}</td>
            <td><select data-k="${esc(l.key)}" aria-label="Status for ${esc(l.name)}">${ST.map(([v,n])=>`<option value="${v}"${v===l.status?' selected':''}>${n}</option>`).join('')}</select></td>
            <td><button class="x" type="button" data-del="${esc(l.key)}">Delete</button></td></tr>`}).join('')}</tbody></table></div>`:'<p class="sdempty">No estimate requests in this period yet.</p>'}</div>
      <div class="sdgrid">
        <div><h3>Lookups and leads per day</h3>${days.length?`<div class="sdday" role="img" aria-label="Daily car lookups and estimate requests">${days.map(([dt,v])=>`<div title="${esc(dt)}: ${v.lookups} lookups, ${v.leads} leads"><i style="height:${v.lookups/dm*100}%"></i><b style="height:${v.leads/dm*100}%"></b></div>`).join('')}</div><div class="sdkey"><span>Car lookups</span><span>Estimate requests</span></div>`:'<p class="sdempty">Nothing yet.</p>'}</div>
        <div><h3>Top makes</h3>${bars(d.stats.makes)}</div>
        <div><h3>Top models</h3>${bars(d.stats.models)}</div>
        <div><h3>Model years</h3>${bars(d.stats.years.slice(-12).reverse())}</div>
        <div><h3>Most damaged parts</h3>${bars(d.stats.parts,n=>PN[n]||n)}</div>
        <div><h3>How bad the damage is</h3>${bars(sev)}</div>
        <div><h3>Did airbags go off?</h3>${bars(Object.entries(d.stats.bags||{}).sort((a,b)=>b[1]-a[1]))}</div>
      </div>
      ${d.stats.capped?'<p class="fine">Showing the newest 4,000 events. Pick a shorter period to see it all.</p>':''}
      <p class="fine">No names, phone numbers, plates or VINs go into the lookup stats. Estimate requests are deleted automatically after two years.</p>`;
    c.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{SDdays=+b.dataset.d;shopData()});
    $('#sdLock').onclick=()=>{SDkey=null;try{sessionStorage.removeItem('tlcOwnerKey')}catch(e){};lockView()};
    $('#sdCsv').onclick=async()=>{try{const r=await api('?format=csv&days='+SDdays),b=await r.blob(),u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=`top-level-collision-leads-${new Date().toLocaleDateString('en-CA')}.csv`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)}catch(e){lockView('Please unlock again.')}};
    c.querySelectorAll('select[data-k]').forEach(s=>s.onchange=async()=>{s.disabled=true;try{await api('',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({key:s.dataset.k,status:s.value})});s.closest('tr').className='st-'+s.value}catch(e){}s.disabled=false});
    c.querySelectorAll('[data-del]').forEach(b=>{let armed=false;b.onclick=async()=>{if(!armed){armed=true;b.textContent='Tap again to delete';setTimeout(()=>{armed=false;b.textContent='Delete'},4000);return}
      try{await api('?key='+encodeURIComponent(b.dataset.del),{method:'DELETE'});b.closest('tr').remove()}catch(e){}}});
  }
  $('#serpPick').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b)return;pick=b.dataset.k;serp()});
  let busy=false;
  async function render(){
    if(busy)return;busy=true;
    // On the live site the dashboard is its own private page, so it reads the public home page to check it.
    if(document.getElementById('ld'))SD=document;
    else{try{const r=await fetch('/',{cache:'no-store'});SD=new DOMParser().parseFromString(await r.text(),'text/html')}
      catch(e){$('#seoSum').textContent='Couldn’t read the home page to check it.';busy=false;return}}
    seo();serp();table();analytics();shopData();busy=false;
  }
  return{render};
})();
window.TLCOwner=Owner;
if(!document.getElementById('story'))Owner.render(); // standalone owner page: draw right away
})();
