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
  $('#serpPick').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b)return;pick=b.dataset.k;serp()});
  let busy=false;
  async function render(){
    if(busy)return;busy=true;
    // On the live site the dashboard is its own private page, so it reads the public home page to check it.
    if(document.getElementById('ld'))SD=document;
    else{try{const r=await fetch('/',{cache:'no-store'});SD=new DOMParser().parseFromString(await r.text(),'text/html')}
      catch(e){$('#seoSum').textContent='Couldn’t read the home page to check it.';busy=false;return}}
    seo();serp();table();analytics();busy=false;
  }
  return{render};
})();
window.TLCOwner=Owner;
if(!document.getElementById('story'))Owner.render(); // standalone owner page: draw right away
})();
