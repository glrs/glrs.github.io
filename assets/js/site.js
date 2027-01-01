// What moves on the pages: drawings that draw themselves, pictures that turn real, the sketches on the front page and the drawing pads.
(()=>{
const root=document.documentElement,still=matchMedia('(prefers-reduced-motion:reduce)').matches,night=matchMedia('(prefers-color-scheme:dark)');
// Theme: the visitor's own choice first, then the device's. The page head sets it before anything is drawn.
const ink=()=>{root.dataset.ink=(root.dataset.theme?root.dataset.theme==='dark':night.matches)?'white':'black';pics.forEach(o=>o.key&&paint(o));draws.forEach(d=>{if(d.s&&!d.pic&&DRAW[d.c.dataset.draw].length){d.s=new Sheet(d.c,DRAW[d.c.dataset.draw](root.dataset.ink==='white'));d.s.to(d.p)}})};
night.addEventListener('change',ink);
document.getElementById('theme').onclick=()=>{root.dataset.theme=root.dataset.ink==='white'?'light':'dark';try{localStorage.setItem('theme',root.dataset.theme)}catch{}ink()};
// Paper grain over the big handwriting
{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),d=g.createImageData(256,256);for(let i=0;i<65536;i++)d.data[i*4+3]=255*Math.max(.12,Math.min(1,1.62-TOOTH[i]*1.25));g.putImageData(d,0,0);root.style.setProperty('--grain',`url(${c.toDataURL()})`)}

// Small pencil marks: frames, underlines and rules, sized to whatever they belong to
const marks=()=>{for(const[q,f]of[['.f',frame],['.u',under],['.r',rule]])for(const c of document.querySelectorAll('canvas'+q)){const w=c.clientWidth,h=c.clientHeight;if(!w||!h||c.key===w+'x'+h)continue;c.key=w+'x'+h;new Sheet(c,f(w,h)).to(1)}};

// Drawings sketch themselves: scrolling pulls them along, and they finish by themselves if you stop to look
const draws=[...document.querySelectorAll('canvas[data-draw]')].map(c=>({c,p:0,t:0}));
// Pictures: a pencil drawing that turns into the real thing while it is pointed at, focused, or (on a touch screen) in the middle of the screen
// data-src is the picture, data-pencil how it is drawn: 'full' (shaded, the usual), 'light' (a few open strokes) or 'bare' (outlines only)
const noHover=matchMedia('(hover:none)').matches;
const pics=[...document.querySelectorAll('.pc')].map(el=>{const img=Object.assign(new Image(),{src:el.dataset.src}),line=el.dataset.line?Object.assign(new Image(),{src:el.dataset.line}):img,col=el.querySelector('.col'),o={el,img,line,col,to:0,wipe:'wipe'in el.dataset,on:el.closest('.pic,.th')},key=el.closest('a')||o.on;
  draws.push({c:el.querySelector('canvas'),p:0,t:0,pic:o});img.onload=line.onload=()=>wake();
  if(!noHover){o.on.addEventListener('pointerenter',()=>reveal(o,1));o.on.addEventListener('pointerleave',()=>o.keep||reveal(o,0))}
  key.addEventListener('focusin',()=>key.matches(':focus-visible')&&reveal(o,1));key.addEventListener('focusout',()=>o.keep||reveal(o,0));return o});
function reveal(o,to){if(o.to===to)return;o.to=to;paint(o);o.el.classList.toggle('real',!!to)}
function rub(g,W,H,t){
    const n=7,b=(W+H)/n,P=[];for(let i=0;i<=n+1;i++){const a=i*b-b*.5;P.push(i%2?[a,-b*.2]:[a-H-b*.2,H+b*.2],i%2?[a-H-b*.2,H+b*.2]:[a,-b*.2])}
    let L=0;for(let i=1;i<P.length;i++)L+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);const e=t*(2-t);
    g.lineJoin='round';g.strokeStyle='#000';const R=rng(4);
    for(const[lw,al]of[[.74,1],[.96,.55]]){g.lineWidth=b*lw;g.globalAlpha=al;g.setLineDash([L*e,L*2]);g.beginPath();P.forEach((p,i)=>g[i?'lineTo':'moveTo'](...p));g.stroke()}
    g.globalAlpha=.8;g.lineWidth=b*.05;for(let k=0;k<7;k++){const x=(R()-.5)*b*1.15,y=(R()-.5)*b*.5;g.setLineDash([L*Math.max(0,e-R()*.02),L*2]);g.beginPath();P.forEach((p,i)=>g[i?'lineTo':'moveTo'](p[0]+x,p[1]+y));g.stroke()}
    g.setLineDash([]);g.globalAlpha=1}
// The colour picture is painted once and waits on top; the browser then sweeps it in and out with a soft edge (see .col in the styles)
function paint(o){const c=o.col,w=c.clientWidth,h=c.clientHeight;if(!w||!o.img.naturalWidth)return;const s=Math.min(2,devicePixelRatio||1),W=Math.round(w*s),H=Math.round(h*s),key=[W,H,o.wipe&&root.dataset.ink].join();if(o.key===key)return;o.key=key;c.width=W;c.height=H;const g=c.getContext('2d');
  if(o.wipe){g.fillStyle=getComputedStyle(root).getPropertyValue('--bg');g.fillRect(0,0,W,H)}
  else{const i=o.img,z=Math.max(W/i.naturalWidth,H/i.naturalHeight),a=i.naturalWidth*z,b=i.naturalHeight*z;g.imageSmoothingQuality='high';g.drawImage(i,(W-a)/2,(H-b)/2,a,b)}}
// Touch screens: the finished drawing nearest the middle comes to life, one at a time
function middle(){if(!noHover)return;let best=null,bd=innerHeight*.24;for(const d of draws){if(!d.pic||!d.c.clientWidth||d.p<1)continue;const r=d.c.getBoundingClientRect(),q=Math.abs((r.top+r.bottom)/2-innerHeight*.46);if(q<bd){bd=q;best=d.pic}}for(const o of pics)if(!o.keep)reveal(o,o===best?1:0)}
addEventListener('scroll',middle,{passive:true});
let last=0,busy=false;
function tick(now){busy=false;const dt=Math.min(50,now-last||16);last=now;let more=false;
  for(const d of draws){if(!d.c.clientWidth||d.p>=1)continue;const r=d.c.getBoundingClientRect(),H=innerHeight;if(r.top>H*.92||r.bottom<0)continue;
    if(!d.s){if(d.pic){if(!d.pic.img.naturalWidth||!d.pic.line.naturalWidth)continue;const w=d.c.clientWidth,q=d.c.clientHeight/w,st=d.pic.el.dataset.pencil||'full';const W=w>400?Math.round(Math.min(1100,Math.max(820,w*1.5))):Math.round(Math.max(290,w*1.5)),h=Math.round(W*q);d.s=new Sheet(d.c,st==='full'?drawPicture(d.pic.img,W>500?820:W,Math.round((W>500?820:W)*q)):roughPicture(d.pic.line,W,h,st==='bare'?0:1))}else d.s=new Sheet(d.c,DRAW[d.c.dataset.draw](root.dataset.ink==='white'))}
    d.t+=dt;const scroll=(H*.92-r.top)/(H*.62+r.height*.35),goal=still?1:Math.min(1,Math.max(scroll*.9,d.t/(d.pic?r.width>400?4600:2600:r.width>400?4200:1500)));
    d.p=still?1:Math.min(goal,d.p+dt/(d.pic?2400:900));d.s.to(d.p);if(d.p<1)more=true;else if(d.pic){paint(d.pic);middle()}}
  if(more)wake()}
function wake(){if(!busy){busy=true;requestAnimationFrame(tick)}}
addEventListener('scroll',wake,{passive:true});

// The big sketches take turns: one is drawn, stays a while, and is rubbed out for the next.
// They wait while pointed at, focused or out of sight, and stop for good once a visitor picks one or presses pause.
const box=document.querySelector('.desk');
if(box){const HOLD=5000,DRAWN=3400,RUB=850,show=box.querySelector('.show'),cv=show.querySelector('canvas'),note=show.querySelector('.note'),hold=box.querySelector('.hold'),btns=[...box.querySelectorAll('[data-hero]')],made={},traces=btns.map(b=>b.dataset.traces&&Object.assign(new Image(),{src:b.dataset.traces}));
  let at=0,next=0,mode='draw',t=0,sheet=null,seen=false,off=still||btns.length<2,over=false,run=false,prev=0;
  const label=()=>{hold.classList.toggle('off',off);hold.setAttribute('aria-label',off?'Let the sketches take turns':'Pause the sketches')};
  const begin=()=>{const b=btns[at],d=b.dataset;btns.forEach(x=>x.setAttribute('aria-pressed',x===b));show.href=d.href;show.setAttribute('aria-label',`${b.textContent}: ${d.note}. ${d.alt}`);note.textContent=d.note;d.at.split(' ').forEach((v,i)=>note.style.setProperty('--'+'xyXY'[i],v+'%'));note.style.opacity=0;sheet=null;t=0;mode='draw'};
  const frame=now=>{run=false;if(!seen||!cv.clientWidth||document.hidden)return;const dt=Math.min(50,Math.max(0,now-prev));prev=now;
    if(mode==='draw'){if(!sheet){const k=btns[at].dataset.hero,img=traces[at];if(img&&!img.naturalWidth&&!img.complete)return go();if(img&&!img.naturalWidth){at=next=(at+1)%btns.length;begin();return go()}cv.getContext('2d').clearRect(0,0,cv.width,cv.height);sheet=HERO[k].live?new HERO[k](cv):new Sheet(cv,made[k]||(made[k]=HERO[k](img).build()))}
      t+=dt;const p=still?1:Math.min(1,t/(sheet.len||DRAWN));sheet.to(p);if(t>1000||still)note.style.opacity=1;if(p>=1){mode='hold';t=0}}
    else if(mode==='hold'){if(next!==at){mode='rub';t=0;note.style.opacity=0}else if(off)return;else if(!over&&!box.querySelector(':focus-visible')&&(t+=dt)>HOLD){next=(at+1)%btns.length}}
    else{t+=dt;const g=cv.getContext('2d');if(still||t>=RUB){at=next;begin()}else{g.globalCompositeOperation='destination-out';rub(g,cv.width,cv.height,t/RUB);g.globalCompositeOperation='source-over'}}
    go()};
  const go=()=>{if(!run){run=true;requestAnimationFrame(frame)}};
  btns.forEach((b,i)=>b.onclick=()=>{off=true;label();if(i===next&&i===at)return;next=i;if(mode!=='rub'){mode='rub';t=0;note.style.opacity=0}go()});
  hold.onclick=()=>{off=!off;t=mode==='hold'?HOLD*.7:t;label();go()};
  show.addEventListener('pointerenter',e=>over=e.pointerType==='mouse');show.addEventListener('pointerleave',()=>over=false);
  const heroWatch=new IntersectionObserver(e=>{seen=e.at(-1).isIntersecting;prev=performance.now();go()},{threshold:.15});heroWatch.observe(show);document.addEventListener('visibilitychange',go);
  const heroSize=new ResizeObserver(()=>{if(mode!=='rub')sheet?.size();go()});heroSize.observe(cv);hold.hidden=btns.length<2;label();begin()}

// The drawing pads: the visitor's own pencil, read by the model in digits.js as they draw
if(document.querySelector('.bars')){const c=document.createElement('canvas');c.width=600;c.height=44;const g=c.getContext('2d');for(let i=-3;i<100;i++){for(let t=0;t<48;t+=.5){const x=i*6.4+t*.32+(Math.sin(i*7)*1.5),y=46-t;for(let k=0;k<5;k++){const X=x+Math.random()*2.6,Y=y+Math.random()*2,al=1-TOOTH[((Y|0)&255)*256+((X|0)&255)]*.8;if(al>0){g.globalAlpha=al*.7;g.fillRect(X|0,Y|0,1,1)}}}}root.style.setProperty('--hatch',`url(${c.toDataURL()}) 0 0/300px 22px`)}
const pads=[...document.querySelectorAll('.box')].map(box=>{const pad=box.querySelector('.pad'),ask=box.querySelector('.ask'),area=box.closest('[data-app]'),say=area.querySelector('.say'),bars=area.querySelectorAll('.bars i'),seen=area.querySelector('.seen canvas'),pic=pics.find(o=>box.contains(o.el));let g,s=1,at=null,strokes=[],due=false;
  const fit=()=>{const w=pad.clientWidth;if(!w||pad.fw===w)return;let old;if(pad.fw&&strokes.length){old=document.createElement('canvas');old.width=pad.width;old.height=pad.height;old.getContext('2d').drawImage(pad,0,0)}pad.fw=w;s=Math.min(2,devicePixelRatio||1);pad.width=w*s;pad.height=pad.clientHeight*s;g=pad.getContext('2d');if(old)g.drawImage(old,0,0,pad.width,pad.height)};
  const xy=e=>{const r=pad.getBoundingClientRect();return[(e.clientX-r.left)*s,(e.clientY-r.top)*s]};
  const mark=(a,b)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),W=5.5*s;for(let t=0;t<=L;t+=1.2){const x=lerp(a[0],b[0],L?t/L:0),y=lerp(a[1],b[1],L?t/L:0);for(let i=0;i<26*s;i++){const q=Math.random()*TAU,d=Math.sqrt(Math.random())*W,X=x+Math.cos(q)*d,Y=y+Math.sin(q)*d,al=1.1-TOOTH[((Y|0)&255)*256+((X|0)&255)]*.95;if(al>.05){g.globalAlpha=Math.min(.6,al*.5);g.fillRect(X|0,Y|0,s,s)}}}};
  const guess=()=>{due=false;if(!strokes.length){say.textContent=say.dataset.t;bars.forEach(b=>b.style.width=0);seen?.getContext('2d').clearRect(0,0,28,28);return}
    const x=MNIST.see(strokes.map(l=>l.map(p=>[p[0]/s,p[1]/s]))),p=MNIST.run(x),n=p.indexOf(Math.max(...p));say.textContent=p[n]>.6?`I think it's a ${n}.`:`Hard to say. Maybe a ${n}?`;bars.forEach((b,i)=>b.style.width=p[i]*100+'%');
    if(seen){const q=seen.getContext('2d'),d=q.createImageData(28,28);x.forEach((v,i)=>d.data[i*4+3]=v*255);q.putImageData(d,0,0)}};
  const soon=()=>{if(!due){due=true;setTimeout(guess,120)}};
  pad.addEventListener('pointerdown',e=>{fit();if(pic){pic.keep=true;reveal(pic,1)}ask.hidden=true;try{pad.setPointerCapture(e.pointerId)}catch{}at=xy(e);strokes.push([at]);mark(at,at);soon();e.preventDefault()});
  pad.addEventListener('pointermove',e=>{if(!at)return;const c=e.getCoalescedEvents?.();for(const v of c?.length?c:[e]){const n=xy(v);mark(at,n);at=n;strokes.at(-1).push(n)}soon()});
  for(const k of['pointerup','pointercancel'])pad.addEventListener(k,()=>at=null);
  area.querySelector('.rub').onclick=()=>{fit();g.clearRect(0,0,pad.width,pad.height);strokes=[];ask.hidden=false;guess()};say.dataset.t=say.textContent;return fit});
const fitPads=()=>pads.forEach(f=>f());

// Games: the file loads only when someone presses play. On a phone it opens by itself, where it can fill the screen.
for(const box of document.querySelectorAll('.game')){const cover=box.querySelector('.cover'),stage=box.querySelector('.stage'),start=box.querySelector('.go[data-start]'),stop=box.querySelector('[data-stop]'),phone=matchMedia('(pointer:coarse)').matches&&Math.min(screen.width,screen.height)<600;
  const play=on=>{stage.hidden=stop.hidden=!on;cover.hidden=start.hidden=on;stage.replaceChildren();if(on){const f=Object.assign(document.createElement('iframe'),{title:box.dataset.title,allow:'fullscreen; autoplay',src:cover.href});f.onload=()=>f.focus();stage.append(Object.assign(document.createElement('span'),{className:'hand',textContent:'Opening the game'}),f);stage.scrollIntoView({block:'center',behavior:still?'auto':'smooth'})}marks();if(!on)start.focus({preventScroll:true})};
  for(const a of[cover,start])a.addEventListener('click',e=>{if(phone||e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();play(true)});stop.onclick=()=>play(false);
  const now=()=>{if(location.hash!=='#play')return;history.replaceState(null,'',location.pathname);if(phone)location.href=cover.href;else play(true)};addEventListener('hashchange',now);now()}

const sizeWatch=new ResizeObserver(()=>{if(innerWidth<200)return;marks();fitPads();pics.forEach(o=>o.key&&paint(o));draws.forEach(d=>d.s?.size());wake()});sizeWatch.observe(document.body);
document.fonts?.ready.then(marks);marks();fitPads();wake();
})();
