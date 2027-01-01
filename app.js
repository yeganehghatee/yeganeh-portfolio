'use strict';
const copy = {
  "name": "Yeganeh Ghatee",
  "navJourney": "Journey",
  "navWork": "Work",
  "navContact": "Contact",
  "role": "Campaign & Event Manager",
  "headline": "Every detour<br>shaped my story.",
  "intro": "A journey through ideas, unexpected turns, and the work that brought them together.",
  "directWork": "See my campaigns",
  "journeyTitle": "The Journey",
  "hint": "Hover, tap, or select a stop to explore.",
  "workEyebrow": "Selected work",
  "workTitle": "Ideas into action.",
  "workIntro": "A closer look at campaigns, collaborations, and measurable outcomes.",
  "eventValue": "900",
  "eventLabel": "people in one room",
  "upTo": "up to",
  "partnerValue": "60%",
  "partnerLabel": "event costs covered",
  "barTitle": "Campaign landing page visits",
  "growthValue": "5×",
  "growthBefore": "Before",
  "growthAfter": "After",
  "attendanceRate": "82%",
  "attendanceLabel": "Attendance rate",
  "leadRate": "~22%",
  "leadLabel": "Lead conversion",
  "endLine": "The next chapter is yet to be written.",
  "email": "Email",
  "caseStudy": "Case study",
  "play": "Play",
  "pause": "Pause",
  "replay": "Replay",
  "previous": "Previous chapter",
  "next": "Next chapter",
  "details": "Read case study"
};
const stages = [
  {
    "icon": 0,
    "pose": 2,
    "label": "Golestan University",
    "title": "Golestan University",
    "date": "2015–2019",
    "body": "<p>Bachelor’s degree in Computer Engineering.</p><p class=\"highlight\">First place among 47 teams — Iran Internet of Things League</p><p>Agriculture Early Warning System (AEWS)</p>",
    "logos": [
      "golestan"
    ]
  },
  {
    "icon": 2,
    "pose": 4,
    "label": "MAHZAR",
    "title": "MAHZAR",
    "date": "One year",
    "body": "<p class=\"highlight\">Co-Founder</p><p>Co-founded a flower shop and gained hands-on experience in brand building, social media marketing, and customer engagement.</p>"
  },
  {
    "icon": 4,
    "pose": 5,
    "label": "TOSAN TECHNO",
    "title": "TOSAN TECHNO",
    "date": "2023",
    "body": "<p>Product Management Intern.</p><p class=\"highlight\">Ranked among the top 10 in a product management competition with 200 participants and earned an internship at TOSAN TECHNO.</p><ul><li>Product management bootcamp</li><li>Research and analysis of point-of-sale software</li></ul>",
    "logos": [
      "tosan"
    ]
  },
  {
    "icon": 5,
    "pose": 6,
    "label": "System Group",
    "title": "System Group",
    "date": "December 2023 – May 2024",
    "body": "<p>Software implementation specialist.</p><ul><li>Financial software implementation at IMIDRO</li><li>Data analysis and cleansing</li><li>User training and collaboration with finance teams</li></ul>",
    "logos": [
      "systemgroup"
    ]
  },
  {
    "icon": 6,
    "pose": 6,
    "label": "Gheyas & Abra",
    "title": "Gheyas & Abra",
    "date": "October 2024 – Present",
    "body": "<p>Digital Marketing Specialist → <strong>Campaign & Event Manager</strong></p><p class=\"highlight\">900 event attendees · Up to 60% of event costs covered through collaborations.</p><a class=\"chapter-link\" href=\"#work\">Explore my campaigns</a>",
    "logos": [
      "gheyas",
      "abra"
    ]
  },
  {
    "icon": 7,
    "pose": 7,
    "label": "What’s next?",
    "title": "What’s next?",
    "date": "",
    "body": "<p class=\"quote\">The next chapter is yet to be written.</p><a class=\"chapter-link\" href=\"#contact\">Let’s connect</a>"
  }
];
const works = [
  {
    "type": "360° campaign",
    "title": "Accountants’ Week",
    "lead": "An integrated, 360° campaign connecting the accounting community, partners, and event audiences.",
    "metrics": [
      [
        "900",
        "Attendees"
      ],
      [
        "82%",
        "Registration-to-attendance rate"
      ],
      [
        "~22%",
        "Attendee-to-lead conversion"
      ],
      [
        "Up to 60%",
        "Event costs covered by sponsors and partners"
      ]
    ],
    "sections": [
      [
        "Strategy",
        "Designed and executed an integrated 360° campaign, defining audience segments, media mix, budgets and key performance indicators (KPIs)."
      ],
      [
        "Co-branded campaigns",
        "Designed and ran co-branded campaigns with Keysun and HiHesab to reach shared audiences."
      ],
      [
        "Execution",
        "Hosted a 900-person Accountants’ Week celebration in collaboration with Mashhad’s finance association. Coordinated content, design, sales teams and regional partners throughout campaign execution."
      ],
      [
        "Results",
        "Achieved an 82% registration-to-attendance rate and approximately 22% attendee-to-lead conversion. Secured sponsorships and regional partner contributions covering up to 60% of event costs."
      ]
    ]
  },
  {
    "type": "Campaign",
    "title": "Organizational Antifragility",
    "lead": "The Art of Growing Through Crisis — a regional campaign to empower partners and expand Gheyas’s market reach.",
    "metrics": [
      [
        "3",
        "Provinces"
      ]
    ],
    "sections": [
      [
        "Strategy",
        "Designed and executed Organizational Antifragility – The Art of Growing Through Crisis across three provinces. Redefined the target audience from accountants and finance managers to CEOs and business owners."
      ],
      [
        "Execution",
        "Developed the campaign to empower regional partners and expand Gheyas’s market reach. Managed concurrent campaigns, media planning and stakeholder coordination."
      ]
    ]
  },
  {
    "type": "Event series",
    "title": "Accounting Industry Trends",
    "lead": "An ongoing campaign driven by regulatory requirements to engage the accounting community and unveil Gheyas’s new brand identity.",
    "metrics": [
      [
        "500",
        "University of Tehran attendees"
      ],
      [
        "350",
        "Sharif University attendees"
      ],
      [
        "300–500",
        "Concurrent online viewers"
      ],
      [
        "~300",
        "Audience questions"
      ],
      [
        "1,100–1,500",
        "Registrations per event campaign"
      ]
    ],
    "sections": [
      [
        "Gheyas AI launch",
        "Unveiled Gheyas AI at a 500-person accountants’ meeting at the University of Tehran, Faculty of Management."
      ],
      [
        "Accounting Standard 43",
        "Organized a 350-person seminar on Accounting Standard 43 and AI in Accounting at Sharif University of Technology."
      ],
      [
        "Electronic sealing of statutory ledgers",
        "Live-streamed an expert panel with IICA at VCast Studio, attracting 300–500 concurrent viewers and approximately 300 audience questions."
      ],
      [
        "Audience acquisition",
        "Generated 1,100–1,500 registrations per event campaign through targeted advertising and collaboration with finance associations."
      ]
    ]
  },
  {
    "type": "Digital marketing",
    "title": "Data into Decisions",
    "lead": "Turning user behavior and media performance into measurable digital campaign improvements.",
    "metrics": [
      [
        "5x",
        "Campaign landing page visits"
      ],
      [
        "81.4%",
        "Organic clicks from blog and educational content"
      ],
      [
        "3.1×",
        "Homepage traffic growth"
      ],
      [
        "16.8B",
        "Tomans in negotiated media value"
      ]
    ],
    "sections": [
      [
        "Analytical insight",
        "Identified that blog and educational content generated 81.4% of organic search clicks. Analyzed bounce and exit rates in Matomo and proposed Google Tag Manager (GTM)-based on-site advertising to increase brand awareness and drive product page visits."
      ],
      [
        "Optimization",
        "Reallocated media budgets based on channel performance, cost per click (CPC) and conversion rates in Matomo and CRM. Conducted A/B tests across SMS, banners, landing pages and retargeting ads, achieving a 5x increase in campaign landing page visits."
      ],
      [
        "Traffic growth",
        "Homepage traffic reached 3.1× the previous quarter’s level."
      ],
      [
        "Media negotiations",
        "Negotiated and secured one-year advertising placements valued at 16.8 billion tomans across Varzesh3’s homepage, news pages and live scores section through a software-for-media barter agreement."
      ],
      [
        "Lead tracking",
        "Proposed integrating the event management platform with the Customer Relationship Management (CRM) system to automate lead source tracking and streamline lead handoff to sales."
      ]
    ]
  },
  {
    "type": "Product & app marketing",
    "title": "Abra",
    "lead": "Using customer insights and targeted digital channels to improve app adoption and conversion.",
    "metrics": [
      [
        "+20%",
        "Relative free-to-paid conversion growth"
      ]
    ],
    "sections": [
      [
        "Audience segmentation",
        "Refined user segments using direct feedback and AppMetrica and Firebase data."
      ],
      [
        "Launch & acquisition",
        "Executed an internal app launch campaign and ran keyword-based search ads on Cafe Bazaar and Myket. Ran targeted SMS and push notification campaigns."
      ],
      [
        "Results",
        "Increased the free-to-paid conversion rate by approximately 20% relative to its previous level."
      ]
    ]
  }
];
const LAST_STAGE=stages.length-1;
const track=document.getElementById('track'), scroller=document.getElementById('trackScroll'), stageButtons=document.getElementById('stations'), avatar=document.getElementById('avatar'), chapter=document.getElementById('chapter'), canvas=document.getElementById('route'), ctx=canvas.getContext('2d'), particles=document.getElementById('particles');
let active=0, position=-.42, points=[], target=0, playing=!matchMedia('(prefers-reduced-motion: reduce)').matches, moving=false, frame=0, pauseTimer=0, animationId=0, currentCase=null, dimensions={w:0,h:0}, displayProgress=-.42;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const labels=['#74007a','#a53faa','#da70dc','#f16913','#fd8d3c'];
function tr(k){return copy[k]}
function sprite(el,n){el.style.backgroundPosition=(n%4/3*100)+'% '+(n>3?100:0)+'%'}
function makeStations(){
  stageButtons.innerHTML='';
  stages.forEach((s,i)=>{const b=document.createElement('button');b.className='station';b.dataset.index=i;b.setAttribute('aria-current',active===i?'step':'false');b.setAttribute('aria-label',s.label);b.innerHTML='<span class="node-dot"></span><span class="station-art" aria-hidden="true"></span><span class="station-name"></span>';const art=b.querySelector('.station-art');if(s.logos){art.classList.add('brand-art');if(s.logos.length>1)art.classList.add('dual-brand');for(const name of s.logos){const img=document.createElement('img');img.src='assets/logo-'+name+'.png';img.alt='';img.draggable=false;art.appendChild(img)}}else sprite(art,s.icon);b.querySelector('.station-name').textContent=s.label;
  b.addEventListener('mouseenter',()=>{if(matchMedia('(hover:hover)').matches)select(i,true)});
  b.addEventListener('focus',()=>select(i,true));b.addEventListener('click',()=>select(i,true));stageButtons.appendChild(b)});
  layout();
}
function pathPoint(p){
  if(!points.length)return{x:0,y:0};
  if(p<0)return{x:points[0].x+p*110,y:points[0].y+Math.sin(p*Math.PI)*16};
  if(p>stages.length-1){let a=points[stages.length-1];return{x:a.x+(p-stages.length+1)*85,y:a.y}}
  let i=Math.min(Math.floor(p),points.length-2),t=p-i,a=points[i],b=points[i+1];
  return {x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t+Math.sin(t*Math.PI)*(i%2===0?14:-12)};
}
function layout(){
 const w=track.clientWidth,h=track.clientHeight, dpr=Math.min(devicePixelRatio||1,2);dimensions={w,h};canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
 const y=h-136,offsets=[0,-8,3,-9,5,-3];const left=74,right=w-74;
 points=stages.map((_,i)=>({x:left+(right-left)*i/(stages.length-1),y:y+offsets[i]}));
 [...stageButtons.children].forEach((b,i)=>{b.style.left=points[i].x+'px';b.style.top=points[i].y+'px'});
 drawRoute();place();
}
function roughStroke(start,end,main){
 if(end<=start)return;
 ctx.lineCap='round';ctx.lineJoin='round';
 for(let pass=0;pass<(main?3:1);pass++){
  ctx.beginPath();for(let p=start;p<=end+.001;p+=.018){let q=pathPoint(p);let noise=main?.65*Math.sin(p*71+pass*3)+pass*.43:0;if(p===start)ctx.moveTo(q.x,q.y+noise);else ctx.lineTo(q.x,q.y+noise)}
  let q=pathPoint(end);ctx.lineTo(q.x,q.y);ctx.strokeStyle=main?['#74007a','#a53faa','#da70dc'][pass]:'#e6d3e7';ctx.globalAlpha=main?[.9,.45,.3][pass]:.85;ctx.lineWidth=main?[2.5,1.4,.8][pass]:1.7;ctx.setLineDash(main?[]:[4,7]);ctx.stroke()
 }
 ctx.globalAlpha=1;ctx.setLineDash([]);
}
function drawRoute(){
 ctx.clearRect(0,0,dimensions.w,dimensions.h);
 roughStroke(-.5,LAST_STAGE+.35,false);roughStroke(-.5,Math.max(-.5,displayProgress),true);
 // an unfinished little dotted line beyond the final station
 if(displayProgress>=LAST_STAGE){roughStroke(LAST_STAGE,LAST_STAGE+.33,false)}
}
function place(){
 const p=pathPoint(position);avatar.style.left=p.x+'px';avatar.style.top=(p.y-2)+'px';if(moving)sprite(avatar,position<0?5:frame);else sprite(avatar,stages[active].pose);const trophy=document.getElementById('trophy');trophy.style.display=active===0&&!moving&&position>=0?'block':'none';trophy.style.left=(points[0].x+38)+'px';trophy.style.top=(points[0].y-80)+'px'
}
function revealChapter(i){
 active=i;[...stageButtons.children].forEach((b,j)=>b.setAttribute('aria-current',j===i?'step':'false'));chapter.classList.remove('chapter');void chapter.offsetWidth;chapter.classList.add('chapter');const s=stages[i];chapter.innerHTML='<div><h3>'+s.title+'</h3>'+(s.date?'<p class="date">'+s.date+'</p>':'')+'</div><div class="body">'+s.body+'</div>';document.getElementById('prev').disabled=i===0&&!moving;document.getElementById('next').disabled=i===LAST_STAGE&&!moving;
}
function scrollToStation(i){
 if(scroller.scrollWidth<=scroller.clientWidth+2)return;
 const wanted=points[i].x-scroller.clientWidth/2;scroller.scrollTo({left:Math.max(0,Math.min(wanted,scroller.scrollWidth-scroller.clientWidth)),behavior:reduced?'auto':'smooth'})
}
function confetti(){
 if(reduced)return;particles.innerHTML='';let p=pathPoint(0);for(let n=0;n<25;n++){let span=document.createElement('span');span.className='particle';span.style.left=(p.x+(Math.random()-.5)*60)+'px';span.style.top=(p.y-145+Math.random()*22)+'px';span.style.background=labels[n%labels.length];span.style.setProperty('--dx',((Math.random()-.5)*180)+'px');span.style.setProperty('--dy',(40+Math.random()*90)+'px');span.style.setProperty('--rot',(Math.random()*600-300)+'deg');span.style.animationDelay=(n%4*40)+'ms';particles.append(span)}setTimeout(()=>particles.innerHTML='',1700)
}
function controlUI(){document.getElementById('playIcon').textContent=playing?'Ⅱ':'▷';document.getElementById('playText').textContent=tr(playing?'pause':'play');document.getElementById('play').setAttribute('aria-label',tr(playing?'pause':'play'))}
function schedule(){
 clearTimeout(pauseTimer);if(!playing)return;
 if(active===LAST_STAGE){playing=false;controlUI();return}
 pauseTimer=setTimeout(()=>select(active+1,false),active===0?2200:2400)
}
function select(i,manual){
 if(i<0||i>LAST_STAGE)return;
 clearTimeout(pauseTimer);if(manual){playing=false;controlUI()}
 if(i===target && moving)return;
 cancelAnimationFrame(animationId);target=i;const from=position;moving=true;revealChapter(i);scrollToStation(i);
 const finish=()=>{position=i;displayProgress=i;moving=false;place();drawRoute();revealChapter(i);if(i===0)confetti();schedule()};
 if(reduced||Math.abs(i-from)<.015){finish();return}
 const start=performance.now();const duration=Math.min(1800,Math.max(570,Math.abs(i-from)*800));const dir=i>=from?1:-1;
 function tick(now){const raw=Math.min(1,(now-start)/duration),ease=raw<.5?2*raw*raw:1-Math.pow(-2*raw+2,2)/2;position=from+(i-from)*ease;displayProgress=position;frame=Math.floor((now-start)/160)%2;place();if(dir===-1)avatar.style.transform='translate(-50%,-95%) scaleX(-1)';else avatar.style.transform='translate(-50%,-95%) scale('+(from<0?.55+raw*.45:1)+')';let p=pathPoint(position);avatar.style.top=(p.y-2-Math.sin(raw*Math.PI)*13)+'px';drawRoute();if(raw<1)animationId=requestAnimationFrame(tick);else{avatar.style.transform='translate(-50%,-95%)';finish()}}
 animationId=requestAnimationFrame(tick)
}
document.getElementById('play').addEventListener('click',()=>{playing=!playing;controlUI();if(!playing){clearTimeout(pauseTimer);return}if(active===LAST_STAGE){position=-.42;displayProgress=-.42;select(0,false)}else if(!moving)schedule()});
document.getElementById('prev').addEventListener('click',()=>select(Math.max(0,active-1),true));
document.getElementById('next').addEventListener('click',()=>select(Math.min(LAST_STAGE,active+1),true));
document.getElementById('replay').addEventListener('click',()=>{playing=!reduced;position=-.42;displayProgress=-.42;controlUI();select(0,false)});
function makeWork(){
 const host=document.getElementById('workList');host.innerHTML='';works.forEach((w,i)=>{const d=w,b=document.createElement('button');b.className='work-row';b.innerHTML='<span class="work-type"></span><span class="work-title"></span><span class="work-action"></span>';b.children[0].textContent=d.type;b.children[1].textContent=d.title;b.children[2].textContent=tr('details');b.addEventListener('click',()=>openCase(i));host.append(b)})
}
const dialog=document.getElementById('caseDialog');
function openCase(i){currentCase=i;renderCase(i);if(!dialog.open)dialog.showModal()}
function renderCase(i){
  const d=works[i];document.getElementById('caseTitle').textContent=d.title;document.getElementById('caseLead').textContent=d.lead;
  const host=document.getElementById('caseDetails');host.innerHTML='';
  if(d.metrics?.length){
    const summary=document.createElement('div');summary.className='case-metrics';summary.setAttribute('aria-label','Key results');
    d.metrics.forEach(([value,label])=>{
      const metric=document.createElement('div');metric.className='case-metric';
      const n=document.createElement('strong'),caption=document.createElement('span');n.textContent=value;caption.textContent=label;
      metric.append(n,caption);summary.append(metric);
    });host.append(summary);
  }
  d.sections.forEach(([t,p])=>{const s=document.createElement('section');s.className='case-section';const h=document.createElement('h3'),v=document.createElement('p');h.textContent=t;v.textContent=p;s.append(h,v);host.append(s)})
}
document.getElementById('closeCase').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});dialog.addEventListener('close',()=>{currentCase=null});
function initialize(){
 document.querySelectorAll('[data-copy]').forEach(el=>{const k=el.dataset.copy;if(k==='headline')el.innerHTML=tr(k);else el.textContent=tr(k)});
 document.getElementById('prev').setAttribute('aria-label',tr('previous'));document.getElementById('next').setAttribute('aria-label',tr('next'));document.getElementById('replay').setAttribute('aria-label',tr('replay'));
 controlUI();makeStations();revealChapter(active);makeWork();drawSketches();scrollToStation(active);
}
function drawSketches(){
 document.querySelectorAll('canvas[data-draw]').forEach(c=>{const box=c.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);c.width=box.width*dpr;c.height=box.height*dpr;const x=c.getContext('2d');x.setTransform(dpr*box.width/200,0,0,dpr*box.height/100,0,0);x.lineWidth=2.4;x.lineCap='round';x.lineJoin='round';x.strokeStyle='#a53faa';
  function trace(fn, color='#a53faa'){x.strokeStyle=color;x.globalAlpha=.9;x.beginPath();fn(x);x.stroke();x.lineWidth=1;x.globalAlpha=.45;x.beginPath();x.save();x.translate(.7,-.6);fn(x);x.restore();x.stroke();x.lineWidth=2.4;x.globalAlpha=1}
  if(c.dataset.draw==='chairs'){for(let i=0;i<5;i++){const t=15+i*36;trace(g=>{g.moveTo(t,68);g.lineTo(t,38);g.quadraticCurveTo(t+1,18,t+18,19);g.quadraticCurveTo(t+33,18,t+33,38);g.lineTo(t+32,68);g.moveTo(t-2,52);g.lineTo(t+35,52);g.lineTo(t+35,65);g.lineTo(t-2,65);g.closePath();g.moveTo(t+2,65);g.lineTo(t+2,82);g.moveTo(t+31,65);g.lineTo(t+31,82)},i===2?'#f16913':'#a53faa')}}
  else {trace(g=>{g.moveTo(2,57);g.quadraticCurveTo(25,48,49,36);g.lineTo(70,42);g.quadraticCurveTo(83,45,78,50);g.lineTo(55,50);g.quadraticCurveTo(42,50,42,57);g.lineTo(67,61);g.lineTo(68,66);g.quadraticCurveTo(37,73,6,82)});trace(g=>{g.moveTo(198,57);g.quadraticCurveTo(175,48,151,36);g.lineTo(130,42);g.quadraticCurveTo(117,45,122,50);g.lineTo(145,50);g.quadraticCurveTo(158,50,158,57);g.lineTo(133,61);g.lineTo(132,66);g.quadraticCurveTo(163,73,194,82)})}
 })
}
window.addEventListener('resize',()=>{layout();drawSketches()});
initialize();if(playing){setTimeout(()=>select(0,false),300)}else{position=0;displayProgress=0;layout()}
