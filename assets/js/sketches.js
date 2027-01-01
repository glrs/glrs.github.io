// The big sketches on the front page, 1100 x 660. Which ones are shown, in which order, is set in _data/sketches.yml.
const heroShadow=(S,P,pts,g=5,d=.3)=>{S.obj();S.hatch(pts.map(p=>P(p)),-.12,g,{d,w:1.6,fade:.14})};
const arrow=(S,p)=>{const c=curve(p),e=c.at(-1),b=c.at(-9),a=Math.atan2(e[1]-b[1],e[0]-b[0]);S.obj();S.line(c,{w:1.6,d:.85,taper:.05,k:4});S.line([a+2.6,a-2.6].map(t=>[e[0]+Math.cos(t)*17,e[1]+Math.sin(t)*17]).toSpliced(1,0,e),{w:1.6,d:.85,taper:.05,k:4})};
// Strokes of a traced picture as lines in another sketch
const traced=(S,sk,map,keep,o)=>{for(const s of sk.list){let run=[],pr=0;const end=()=>{if(run.length>2)S.line(run,{w:s.w*o.w,d:Math.min(1,pr/run.length*o.d),wob:.12,taper:.04,k:o.k});run=[];pr=0};
  for(let i=0;i<s.q.length;i+=3){const p=[s.q[i]/sk.w,s.q[i+1]/sk.h];if(keep(p)){run.push(map(p));pr+=s.q[i+2]}else end()}end()}};

// Giggle jumps out of the laptop, after the Gigglestone
function heroGiggle(img){
  const S=desk('laptop',1100,660,1500,470,392,11,{x:-25,y:-14,r:.1,blank:1}),V=S.V,sk=roughPicture(img,1000,625,1);
  const body=[[.585,.29],[.61,.22],[.65,.16],[.70,.11],[.77,.09],[.83,.12],[.86,.165],[.895,.155],[.90,.2],[.925,.24],[.905,.275],[.91,.35],[.885,.41],[.985,.385],[.985,.44],[.95,.49],[.915,.545],[.86,.53],[.86,.6],[.815,.625],[.86,.7],[.86,.78],[.82,.8],[.79,.75],[.74,.735],[.66,.705],[.635,.71],[.595,.765],[.555,.755],[.51,.64],[.53,.58],[.6,.575],[.62,.52],[.58,.51],[.54,.495],[.515,.43],[.53,.36],[.575,.33],[.6,.385],[.625,.38],[.61,.34]];
  const orb=ring(t=>[.541+Math.cos(t)*.05,.26+Math.sin(t)*.088],30),any=p=>inside(p,body)||inside(p,orb);
  traced(S,sk,p=>V(p[0],1-p[1]),p=>!any(p)&&p[0]>.012&&p[0]<.988&&p[1]>.015&&p[1]<.985&&!(p[0]>.47&&p[1]<.79),{w:.8,d:.8,k:1});
  // mirrored, so that Giggle leaps away from the screen
  const M=p=>[1000-(p[0]-.48)*1040,22+p[1]*650];
  S.obj();for(const[a,b,c]of[[[352,300],[392,268],[436,250]],[[362,352],[400,326],[446,312]],[[392,404],[424,386],[460,378]]])S.line(curve([a,b,c]),{w:1.5,d:.7,taper:.3,k:3});
  S.obj(body.map(M));traced(S,sk,M,p=>inside(p,body),{w:1.25,d:1.08,k:3});S.obj(orb.map(M));traced(S,sk,M,p=>inside(p,orb),{w:1.1,d:1,k:3});
  arrow(S,[[232,72],[254,76],[266,96],[266,144]]);return S}

// A handwritten number goes in, ten answers come out
const DIGIT=[[[[.5,.08],[.24,.22],[.2,.6],[.42,.92],[.7,.78],[.76,.38],[.5,.08]]],[[[.36,.26],[.54,.08],[.52,.92]]],[[[.24,.26],[.46,.08],[.72,.24],[.56,.54],[.22,.9],[.78,.88]]],[[[.24,.16],[.5,.07],[.71,.22],[.62,.39],[.42,.46]],[[.42,.46],[.66,.52],[.75,.7],[.56,.91],[.22,.84]]],[[[.56,.08],[.2,.62],[.8,.6]],[[.62,.4],[.58,.94]]],[[[.72,.1],[.34,.1],[.28,.44],[.6,.42],[.72,.7],[.48,.92],[.22,.82]]],[[[.62,.08],[.32,.4],[.26,.76],[.5,.93],[.7,.72],[.5,.54],[.3,.68]]],[[[.22,.12],[.76,.1],[.42,.92]]],[[[.66,.2],[.42,.08],[.32,.28],[.68,.64],[.5,.92],[.28,.72],[.68,.32],[.66,.2]]],[[[.7,.28],[.44,.1],[.28,.34],[.5,.5],[.7,.28],[.66,.6],[.54,.93]]]];
function heroDigits(){
  const S=new Sketch(1100,660,6),is=3,r=S.r;S.flow=9;
  const a=-.07,T=(u,v)=>{const x=u*330,y=v*380;return[62+x*Math.cos(a)-y*Math.sin(a),176+x*Math.sin(a)+y*Math.cos(a)]},pg=[T(0,0),T(1,0),T(1,.86),T(.86,1),T(0,1)];
  S.hatch([T(.04,1),T(.88,1),T(1.0,.88),T(1,.04),T(1.05,.06),T(1.06,.93),T(.92,1.05),T(.06,1.05)],-.6,4.5,{d:.4,fade:.2});
  S.obj(pg);S.poly(pg,{w:1.8,d:.95});S.line(curve([T(.86,1),T(.875,.9),T(.89,.865),T(1,.86)]),{w:1.5,d:.85});S.hatch([T(.86,1),T(.885,.87),T(1,.86)],.4,3.2,{d:.5});
  for(const st of DIGIT[is])for(let i=0;i<9;i++)S.line(curve(st).map(p=>T(.1+p[0]*.78+(r()-.5)*.0,.1+p[1]*.74)).map(p=>[p[0]+Math.cos(i*2.4)*i*.95,p[1]+Math.sin(i*2.4)*i*.95]),{w:3,d:.82,taper:.04,wob:1.1,k:2});
  // the pencil that wrote it
  {const e=T(.1+.22*.78,.1+.84*.74),g=.72,q=(l,s)=>[e[0]-l*Math.cos(g)*.62+s*Math.sin(g)-6,e[1]+l*Math.sin(g)*.8+s*Math.cos(g)+3];const L=232,b=[q(0,0),q(40,-11),q(L,-11),q(L,11),q(40,11)];S.obj(b);for(const[m,n]of[[b[0],b[1]],[b[1],b[2]],[b[2],b[3]],[b[3],b[4]],[b[4],b[0]]])S.edge(m,n,{over:0,w:1.7,d:.95,k:3});S.edge(q(42,-3),q(L,-3),{over:0,d:.6,k:3});S.edge(q(L-20,-11),q(L-20,11),{over:0,d:.8,k:3});S.line(curve([q(40,-11),q(46,-6),q(41,0),q(46,6),q(40,11)]),{d:.7,k:3});S.hatch([q(42,-2),q(L,-2),q(L,11),q(42,11)],.2,3.2,{d:.5,k:3});S.hatch([q(0,0),q(13,-3.4),q(13,3.4)],.9,1.4,{d:1,k:3})}
  const col=(x,n,y0,y1)=>Array.from({length:n},(_,i)=>[x,lerp(y0,y1,n>1?i/(n-1):.5)]),A=col(520,7,130,570),B=col(690,6,160,540),D=col(872,10,62,626),hotA=[1,3,4],hotB=[1,4],rad=[17,17,20];
  const wire=(p,q,ra,rb,hot)=>{const d=Math.hypot(q[0]-p[0],q[1]-p[1]),f=t=>[lerp(p[0],q[0],t),lerp(p[1],q[1],t)],ln=[f((ra+3)/d),f(1-(rb+3)/d)];S.line(ln,hot?{w:1.7,d:.95,k:2,taper:.05}:{w:1,d:.34,k:1,taper:.1});if(hot)S.line(ln,{w:1.2,d:.6,off:1.4,k:2})};
  S.obj();A.forEach((p,i)=>{const s=[T(1,.2+i*.09)[0]+16,T(1,.2+i*.09)[1]];wire(s,p,0,17,hotA.includes(i))});
  A.forEach((p,i)=>B.forEach((q,j)=>wire(p,q,17,17,hotA.includes(i)&&hotB.includes(j))));B.forEach((p,i)=>D.forEach((q,j)=>wire(p,q,17,20,hotB.includes(i)&&j===is)));
  const node=(p,R,hot)=>{const c=ring(t=>[p[0]+Math.cos(t)*R,p[1]+Math.sin(t)*R],30);S.loop(c,{w:1.6,d:.92});if(hot){S.hatch(c,.8,2.6,{d:.8});S.hatch(c,-.7,3.4,{d:.6})}else S.hatch(c.slice(2,15),.8,4.5,{d:.3})};
  A.forEach((p,i)=>node(p,17,hotA.includes(i)));B.forEach((p,i)=>node(p,17,hotB.includes(i)));D.forEach((p,i)=>{node(p,20,i===is);const s=i===is?66:38,x=p[0]+(i===is?38:36),y=p[1]-s/2;for(const st of DIGIT[i])for(let k=0;k<(i===is?5:2);k++)S.line(curve(st).map(q=>[x+q[0]*s*.86+Math.cos(k*2.4)*k*.7,y+q[1]*s+Math.sin(k*2.4)*k*.7]),{w:i===is?2.2:1.5,d:i===is?.95:.7,taper:.05,wob:.5})});
  S.loop(ring(t=>[D[is][0]+68+Math.cos(t)*52,D[is][1]+Math.sin(t)*43],40),{w:1.8,d:.9,wob:2,k:4});
  arrow(S,[[358,72],[380,76],[392,92],[390,134]]);return S}

// A Raspberry Pi that listens and answers: microphone, board, speaker
function heroVoice(){
  const S=desk('pi',1100,660,1750,290,72,11),P=S.P,wave=(x,y,r,a,b,n)=>{S.obj();for(let i=0;i<n;i++)S.line(Array.from({length:22},(_,j)=>{const t=lerp(a,b,j/21),R=r+i*24;return[x+Math.cos(t)*R,y+Math.sin(t)*R]}),{w:1.9,d:.9-i*.14,taper:.18,k:3})};
  S.obj();S.line([[20,332],[500,328],[1080,333]],{d:.24,k:0});
  // speaker
  heroShadow(S,P,[[34,-31,0],[45,-31,0],[50,-26,0],[46,-20,0],[36,-20,0]],5,.34);
  {const w=9.5,h=15,m=place(34,-29,0,-.06),Q=(u,v)=>P(m(u,0,v));box(S,P,m,w,8,h,{left:1,front:9,e:{w:1.9,d:.95}});
   for(const[v,r]of[[5,3.5],[11.4,1.9]]){const c=(k,o=0)=>ring(t=>Q(4.75+Math.cos(t)*k+o,v+Math.sin(t)*k),44);S.obj(c(r));S.loop(c(r),{w:1.9,d:.95});S.loop(c(r*.82),{w:1.2,d:.65});S.hatch(c(r*.8),.8,4,{d:.5});S.hatch(c(r*.8),-.7,6,{d:.3});S.obj(c(r*.34));S.loop(c(r*.34),{w:1.5,d:.9});S.hatch(c(r*.34),.3,2.6,{d:.7})}}
  // microphone on its foot
  heroShadow(S,P,[[-1,-28,0],[7,-29,0],[11,-26,0],[7,-22,0],[0,-22,0]],5,.34);
  {const cx=3.4,cy=-26,C=(r,z)=>ring(t=>P([cx+Math.cos(t)*r,cy+Math.sin(t)*r,z]),48),b=C(3.7,0),t=C(3.7,.9);S.obj(hull([...b,...t]));S.loop(t,{w:1.8,d:.95});S.line(b.slice(24),{w:1.8,d:.95});S.hatch(hull([...b.slice(24),...t.slice(24)]),1.5,4,{d:.5});
   const a=P([cx,cy,.9]),e=P([cx,cy,8.4]);S.obj([[a[0]-5,a[1]],[a[0]+5,a[1]],[e[0]+5,e[1]],[e[0]-5,e[1]]]);for(const k of[-5,5])S.edge([a[0]+k,a[1]],[e[0]+k,e[1]],{over:0,w:1.7,d:.9});S.hatch([[a[0],a[1]],[a[0]+5,a[1]],[e[0]+5,e[1]],[e[0],e[1]]],.4,3,{d:.6});
   const x=e[0],y=e[1]-62,cap=(rx,ry,top)=>[...Array.from({length:24},(_,i)=>{const t=Math.PI+Math.PI*i/23;return[x+Math.cos(t)*rx,y-top+Math.sin(t)*ry]}),...Array.from({length:24},(_,i)=>{const t=Math.PI*i/23;return[x+Math.cos(t)*rx,y+top+Math.sin(t)*ry]})],B=cap(38,38,30);
   S.obj(B);S.loop(B,{w:1.9,d:.95});S.hatch(B,.75,8,{d:.55});S.hatch(B,-.75,8,{d:.55});S.hatch(B.filter(p=>p[0]>x),1.57,5,{d:.4});const g=[[x-39,y+12],[x+39,y+12],[x+39,y+26],[x-39,y+26]];S.obj(g);S.poly(g,{over:0,w:1.7,d:.95});S.hatch(g,.6,4,{d:.4});
   const cab=curve([P([cx+3.4,cy-1,.4]),P([8.5,-31,.2]),P([10.5,-34,.2]),P([13.4,-31.4,.8])],20);S.obj();S.line(cab,{w:1.8,d:.9,taper:.03});S.line(cab.map(p=>[p[0]+3,p[1]+4]),{w:1.5,d:.7,taper:.03});
   wave(x,y,70,Math.PI*.8,Math.PI*1.2,3)}
  {const c=P([44.6,-28,7]);wave(c[0]-8,c[1],34,-.55,.55,3)}
  arrow(S,[[430,112],[468,116],[492,140],[498,206]]);return S}
// A notebook on the laptop, running on a computer somewhere else
function heroNotebook(){
  const S=desk('laptop',1100,660,1500,470,392,11,{x:-25,y:-14,r:.1,blank:1}),P=S.P,V=S.V,q=(a,b,c,d)=>[V(a,b),V(c,b),V(c,d),V(a,d)];
  // the page: a cell of code, a chart, one more cell
  const cell=(y,rows)=>{const h=.075*rows.length+.035,b=q(.1,y,.95,y-h);S.poly(b,{over:0,w:1.1,d:.6});S.hatch(b,.7,8,{d:.16});S.line([V(.03,y-.045),V(.075,y-.045)],{w:1.7,d:.8,taper:.2});rows.forEach((r,i)=>{let x=.13;for(const w of r){S.line([V(x,y-.05-i*.075),V(x+w,y-.05-i*.075)],{w:2,d:.85,taper:.15,wob:1.1});x+=w+.03}})};
  cell(.96,[[.08,.17,.06,.12],[.05,.22,.1]]);
  S.edge(V(.16,.7),V(.16,.27),{over:4,w:1.5,d:.9});S.edge(V(.16,.27),V(.9,.27),{over:4,w:1.5,d:.9});for(let i=1;i<6;i++)S.line([V(.16+i*.13,.27),V(.16+i*.13,.25)],{w:1.2,d:.7});for(let i=1;i<4;i++)S.line([V(.145,.27+i*.12),V(.16,.27+i*.12)],{w:1.2,d:.7});
  const f=(g,o)=>S.line(Array.from({length:30},(_,i)=>V(.17+.7*i/29,.27+.42*g(i/29))),o);f(t=>.95*Math.exp(-t*4.2)+.05,{w:2,d:.95,taper:.04});f(t=>.85*Math.exp(-t*3.1)+.09,{w:1.2,d:.55,taper:.04});f(t=>.88-.7*Math.exp(-t*6),{w:2,d:.95,taper:.04});
  cell(.19,[[.1,.07,.2]]);
  // the computer that does the work
  heroShadow(S,P,[[33,-18,0],[50,-18,0],[62,-8,0],[56,6,0],[36,6,0]],5,.34);
  {const w=13,h=31,m=place(33,-16,0,-.08),Q=(u,v)=>P(m(u,0,v));box(S,P,m,w,20,h,{left:1,front:9,e:{w:1.9,d:.95}});
   const slot=(a,b,c,d)=>{const p=[Q(a,b),Q(c,b),Q(c,d),Q(a,d)];S.poly(p,{over:0,w:1.4,d:.85});return p};slot(1.3,29,11.7,25.4);S.line([Q(2,27),Q(11,27)],{w:1.4,d:.8});slot(1.3,24,11.7,20.4);S.line([Q(2,22),Q(11,22)],{w:1.4,d:.8});
   S.loop(ring(t=>Q(6.5+Math.cos(t)*1.2,16.8+Math.sin(t)*1.2),24),{w:1.8,d:.95});S.line([Q(6.5,17.1),Q(6.5,18.3)],{w:1.8,d:.95});for(const u of[9.4,10.8]){const c=ring(t=>Q(u+Math.cos(t)*.4,16.8+Math.sin(t)*.4),12);S.loop(c,{w:1.3,d:.9});S.hatch(c,.7,1.8,{d:.9})}
   for(let i=0;i<8;i++)S.line([Q(2,3+i*1.25),Q(11,3+i*1.25)],{w:1.7,d:.8,taper:.05})}
  // the line between them
  S.obj();{const c=curve([[506,300],[560,236],[640,206],[730,214],[790,250]],26);for(let i=0;i+7<c.length;i+=12)S.line(c.slice(i,i+8),{w:2,d:.95,taper:.12,k:3});const h=(p,a)=>{for(const s of[2.55,-2.55])S.line([p,[p[0]+Math.cos(a+s)*20,p[1]+Math.sin(a+s)*20]],{w:1.9,d:.95,taper:.1,k:3})};h(c[0],Math.PI*.71);h(c.at(-1),.6)}
  arrow(S,[[712,96],[736,102],[742,124],[726,176]]);return S}
// Sproutreel as stop motion: photos of a growing plant land on a stack, then stop stacking and simply play as a video.
class StopMotion{
  static live=true; // it moves, so it draws on the page itself instead of handing over strokes
  constructor(cv){Object.assign(this,{cv,w:1100,h:660,pw:660,ph:496,len:8900,p:0});
    // when each photo lands: slowly at first, then faster and straighter
    this.land=[1250,1950,2550,3060,3490,3850,4150,4400,4610,4780,4930,5070];this.start=5330;this.step=105;this.frames=30;
    const r=rng(12);this.pose=this.land.map((_,i)=>{const k=i===this.land.length-1?0:Math.max(.45,Math.pow(1-i/(this.land.length-1),.8));return i?[(r()-.5)*90*k,r()*22*k,(r()-.5)*.13*k]:[-26,12,-.055]});this.size()}
  growth(i){return i/(this.land.length+this.frames)}               // photos and video frames share one steady growth
  canvas(w,h){const c=document.createElement('canvas');c.width=Math.round(w*this.s);c.height=Math.round(h*this.s);return c}
  size(){const w=this.cv.clientWidth;if(!w||w===this.cw)return;this.cw=w;this.as=0;const d=Math.min(2,devicePixelRatio||1);this.s=w*d/this.w;this.cv.width=Math.round(w*d);this.cv.height=Math.round(this.h*this.s);this.g=this.cv.getContext('2d');
    this.pile=this.canvas(this.w,this.h);this.potC=null;this.n=-1;this.f=-1;this.top=null;this.sheet=null;const p=this.p;this.p=-1;this.to(p)}
  ink(sk,w,h){const c=this.canvas(w,h),q=Object.create(Sheet.prototype);Object.assign(q,{sk:sk.build(),s:this.s,g:c.getContext('2d'),i:0,j:0,p:0,cv:c});return q}
  pot(){if(this.potC)return this.potC;const S=new Sketch(660,496,3),E=(y,rx,ry,a=0,b=TAU)=>ring(t=>[330+Math.cos(t)*rx,y+Math.sin(t)*ry],40,a,b);
    S.line([[34,416],[250,413],[626,417]],{d:.3,k:0});S.hatch([[270,436],[420,430],[540,440],[470,458],[300,458]],-.1,4.5,{d:.36,fade:.2});
    const lip=E(338,82,17),low=E(364,82,17,0,Math.PI),neck=E(366,70,14,0,Math.PI),base=E(444,50,10,0,Math.PI),body=[...neck,...[...base].reverse()],rim=[...E(338,82,17,0,Math.PI),...[...low].reverse()];
    S.loop(lip,{w:1.7,d:.95});S.hatch(E(341,73,12),.15,3,{d:.6});S.hatch(E(341,73,12),-.6,4,{d:.45});
    S.obj(body);S.line(base,{w:1.8,d:.95,taper:.03});S.edge(neck[0],base[0],{w:1.7,d:.95,over:0});S.edge(neck.at(-1),base.at(-1),{w:1.7,d:.95,over:0});S.hatch(body,1.45,5,{d:.34});S.hatch([...neck.slice(0,20),...base.slice(0,20).reverse()],1.35,3.6,{d:.5});
    S.obj(rim);S.line(E(338,82,17,0,Math.PI),{w:1.6,d:.9,taper:.02});S.line(low,{w:1.8,d:.95,taper:.03});S.edge([412,338],[412,364],{w:1.7,d:.95,over:0});S.edge([248,338],[248,364],{w:1.7,d:.95,over:0});S.hatch([...E(338,82,17,0,1.5),...E(364,82,17,0,1.5).reverse()],1.5,3.6,{d:.46});
    const q=this.ink(S,660,496);q.to(1);return this.potC=q.cv}
  plant(g,frame){const S=new Sketch(660,496,5);S.poly([[5,5],[655,5],[655,491],[5,491]],{w:1.8,d:.95,over:0});if(frame)S.poly([[24,24],[636,24],[636,472],[24,472]],{w:1.1,d:.55,over:0});
    const H=258*Math.pow(g,.85),X=y=>330+Math.sin(y/258*2.6)*9+Math.sin(g*7)*y*.012,st=t=>[X(t*H),340-t*H];
    if(g<.03){S.line(curve([[318,339],[326,333],[336,333],[343,339]]),{w:1.5,d:.85})}
    else{const w=2+g*3.4,A=[],B=[];for(let i=0;i<=24;i++){const t=i/24,p=st(t);A.push([p[0]-w*(1-t*.55),p[1]]);B.push([p[0]+w*(1-t*.55),p[1]])}
      const leaf=(p,s,L,a,wd)=>{const T=[p[0]+Math.cos(a)*L*s,p[1]-Math.sin(a)*L],dx=T[0]-p[0],dy=T[1]-p[1],nx=-dy/L,ny=dx/L,side=k=>Array.from({length:19},(_,j)=>{const q=j/18,f=Math.sin(Math.pow(q,.74)*Math.PI)*wd*L*k-Math.sin(q*Math.PI)*L*.12*s;return[p[0]+dx*q+nx*f,p[1]+dy*q+ny*f]}),U=side(1),D=side(-1),M=side(0);
        S.obj([...U,...[...D].reverse()]);S.line(U,{w:1.6,d:.95,taper:.05});S.line(D,{w:1.6,d:.95,taper:.05});S.line(M,{w:1.1,d:.7});S.hatch([...(s>0?D:U),...[...M].reverse()],Math.atan2(dy,dx)+.9,3.4,{d:.45});
        if(L>46)for(let j=2;j<15;j+=2)for(const E of[U,D])S.line([M[j],[lerp(M[j+2][0],E[j+2][0],.85),lerp(M[j+2][1],E[j+2][1],.85)]],{d:.42,w:1})};
      S.obj([...A,...[...B].reverse()]);S.line(A,{w:1.5,d:.95,taper:.02});S.line(B,{w:1.5,d:.95,taper:.02});if(w>3.4)S.hatch([...A,...[...B].reverse()],.4,3,{d:.5});
      // each pair of leaves opens in its turn, then keeps growing
      [[.03,44,78,1],[.06,50,84,-1],[.2,92,112,-1],[.26,108,108,1],[.4,146,96,1],[.46,162,98,-1],[.6,192,76,-1],[.66,208,72,1],[.8,232,44,1]].forEach(([b,y,max,d],i)=>{const a=(g-b)/.4;if(a<=0)return;const e=1-Math.pow(1-Math.min(1,a),2);leaf(st(Math.min(1,y/H)),d,10+max*e,1.25-e*(1.02-i*.075),.25)});
      const p=st(1),c=12+26*Math.min(1,g*1.5);leaf(p,-1,c,1.35,.22);leaf(p,1,c*.9,1.15,.22)}
    return S}
  put(g,c,x,y,a,k=1){ // paper hides what lies under it
    const s=this.s;g.save();g.translate((this.w/2+x)*s,(352+y)*s);g.rotate(a);g.scale(k,k);g.translate(-c.width/2,-c.height/2);g.globalCompositeOperation='destination-out';g.fillRect(3*s,3*s,c.width-6*s,c.height-6*s);g.globalCompositeOperation='source-over';g.drawImage(c,0,0);g.restore()}
  photo(i,frame=1){const q=this.ink(this.plant(this.growth(i),frame),660,496);q.to(1);q.g.globalAlpha=1;q.g.drawImage(this.pot(),0,0);return q.cv}
  to(p){p=Math.min(1,p);if(p<=this.p)return;this.p=p;this.show(p);if(p*this.len>1000){if(this.as!==this.s){this.as=this.s;const S=new Sketch(this.w,this.h,2);arrow(S,innerWidth<1000?[[414,34],[444,36],[462,48],[466,76]]:[[8,372],[60,384],[112,372],[160,330]]);const q=this.ink(S,this.w,this.h);q.to(1);this.arrowC=q.cv}this.g.drawImage(this.arrowC,0,0)}}
  show(p){const t=p*this.len,g=this.g,W=this.cv.width,H=this.cv.height,L=this.land,s=this.s;g.globalAlpha=1;
    if(t<L[0]&&this.n<1){ // the first photo is drawn by hand
      if(!this.sheet){const S=this.plant(0,1);this.sheet=this.ink(S,660,496)}this.sheet.to(t/L[0]*2);g.clearRect(0,0,W,H);this.sheet.g.globalAlpha=1;const c=this.canvas(660,496),x=c.getContext('2d');x.save();x.beginPath();x.rect(0,0,c.width*Math.max(0,t/L[0]*1.6-.5),c.height);x.clip();x.drawImage(this.pot(),0,0);x.restore();x.drawImage(this.sheet.cv,0,0);this.put(g,c,...this.pose[0]);return}
    let n=L.findLastIndex(v=>v<=t);
    if(t<this.start){while(this.n<n){if(this.top)this.put(this.pile.getContext('2d'),this.top,...this.pose[this.n]);else if(this.n<0&&n>=0)this.put(this.pile.getContext('2d'),this.photo(0),...this.pose[0]);this.n=this.n<0?0:this.n+1;this.top=this.n?this.photo(this.n):null}
      g.clearRect(0,0,W,H);g.drawImage(this.pile,0,0);if(this.top){const k=Math.min(1,(t-L[n])/170),e=1-Math.pow(1-k,3),[x,y,a]=this.pose[n];g.globalAlpha=1;this.put(g,this.top,x+(1-e)*30,y-(1-e)*46,a+(1-e)*.05,1+(1-e)*.07)}return}
    // the stack is gone: only the plant moves
    const f=Math.min(this.frames,Math.floor((t-this.start)/this.step)),done=f/this.frames;
    if(this.n<0){for(let i=0;i<L.length;i++)this.put(this.pile.getContext('2d'),this.photo(i),...this.pose[i]);this.n=L.length-1}
    if(f!==this.f){this.f=f;this.top=this.photo(L.length+f,0)}
    g.clearRect(0,0,W,H);const fade=1-(t-this.start)/650;if(fade>0){g.globalAlpha=fade;g.drawImage(this.pile,0,0)}g.globalAlpha=1;this.put(g,this.top,0,0,0);
    if(!this.bar){const S=new Sketch(660,60,4);S.line([[74,30],[330,29],[626,30]],{w:1.4,d:.5,taper:.02});S.poly([[30,18],[52,30],[30,42]],{over:0,w:1.8,d:.95});S.hatch([[30,18],[52,30],[30,42]],.8,2.6,{d:.7});this.bar=S.build();const F=new Sketch(660,60,9);F.line([[74,30],[330,29],[626,30]],{w:4,d:1,taper:.01,k:1});F.line([[74,31],[330,30],[626,31]],{w:3,d:.9,taper:.01});this.full=F.build()}
    if(this.bs!==s){this.bs=s;const a=this.ink({build:()=>this.bar},660,60),b=this.ink({build:()=>this.full},660,60);a.to(1);b.to(1);this.barC=a.cv;this.fullC=b.cv}
    const bx=(this.w-660)/2*s,by=604*s,x=(74+552*done)*s;g.globalAlpha=Math.min(1,(t-this.start)/400);g.drawImage(this.barC,bx,by);g.drawImage(this.fullC,0,0,x,60*s,bx,by,x,60*s);g.globalAlpha=1;g.beginPath();g.arc(bx+x,by+30*s,7*s,0,TAU);g.fill()}
}
const HERO={giggle:heroGiggle,digits:heroDigits,voice:heroVoice,note:heroNotebook,stop:StopMotion};
