// 3D points to paper
function camera(eye,at,f,cx,cy){const sub=(a,b)=>a.map((v,i)=>v-b[i]),nrm=a=>{const l=Math.hypot(...a);return a.map(v=>v/l)},cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
  const F=nrm(sub(at,eye)),X=nrm(cr(F,[0,0,1])),U=cr(X,F);return p=>{const d=sub(p,eye),z=dot(d,F);return[cx+dot(d,X)/z*f,cy-dot(d,U)/z*f]}}
const place=(x,y,z,r)=>(u,v,w=0)=>[x+u*Math.cos(r)-v*Math.sin(r),y+u*Math.sin(r)+v*Math.cos(r),z+w];
const ring=(f,n=48,a=0,b=TAU)=>Array.from({length:n},(_,i)=>f(a+(b-a)*i/(b-a>=TAU?n:n-1)));

function box(S,P,m,w,d,h,o={}){const c=[[0,0],[w,0],[w,d],[0,d]],b=c.map(p=>P(m(...p,0))),t=c.map(p=>P(m(...p,h)));if(!o.same)S.obj(hull([...b,...t]));
  const E=(a,b)=>S.edge(a,b,o.e);E(t[0],t[1]);E(t[1],t[2]);E(t[2],t[3]);E(t[3],t[0]);E(b[0],b[1]);E(t[0],b[0]);E(t[1],b[1]);
  if(o.left){E(b[3],b[0]);E(t[3],b[3]);S.hatch([t[3],t[0],b[0],b[3]],o.la??1.3,o.g||4,{d:.42})}else{E(b[1],b[2]);E(t[2],b[2]);S.hatch([t[1],t[2],b[2],b[1]],o.la??1.75,o.g||4,{d:.42})}
  if(o.front)S.hatch([t[0],t[1],b[1],b[0]],o.fa??1.5,o.front,{d:.3});return{b,t}}

function desk(only,W=1200,H=800,f=1235,cx0=600,cy0=408,seed=11,lap={}){
  const S=new Sketch(W,H,seed),P=S.P=camera([4,-108,62],[7.5,0,12],f,cx0,cy0),has=k=>!only||only.split(' ').includes(k);
  const shadow=(pts,g=5,d=.3)=>{S.obj();S.hatch(pts.map(p=>P(p)),-.12,g,{d,w:1.6,fade:.12})};
  // table edge
  if(!only){  S.line(curve([[10,352],[300,347],[700,351],[1190,345]]),{w:1.4,d:.5,taper:.1});S.line([[60,354],[1120,350]],{d:.22,k:0});
  // notes point at things
  S.line(curve([[262,132],[300,150],[318,176],[316,212]]),{w:1.6,d:.85,taper:.05});S.line([[305,199],[316,213],[327,198]],{w:1.6,d:.85,taper:.05});
  S.line(curve([[640,150],[668,176],[672,220],[660,274]]),{w:1.6,d:.85,taper:.05});S.line([[651,259],[659,275],[673,263]],{w:1.6,d:.85,taper:.05});}

  // laptop
  if(has('laptop')){  const L=place(lap.x??-43,lap.y??-17,0,lap.r??.13),w=37,d=25;
  shadow([L(-3,-1.5),L(w+1,-2.2),L(w+7,3),L(w+6,d),L(-2,d)]);
  const tilt=.3,sc=(u,v)=>L(u*w,d+Math.sin(tilt)*v*24,1.3+Math.cos(tilt)*v*24),q=(u,v)=>P(sc(u,v));
  const outer=[q(0,0),q(1,0),q(1,1),q(0,1)];S.obj(outer);S.poly(outer,{w:1.8,d:.95});
  const a=.035,b=.055,scr=[q(a,b+.02),q(1-a,b+.02),q(1-a,1-b),q(a,1-b)];S.poly(scr,{over:0,w:1.2,d:.7});
  const V=(u,v)=>q(a+u*(1-2*a),b+.02+v*(1-2*b-.02));
  S.V=V;
  box(S,P,L,w,d,1.3,{e:{w:1.6,d:.9},front:4});
  const K=(u,v)=>P(L(u*w,v*d,1.3)),kb=[K(.06,.42),K(.94,.42),K(.94,.93),K(.06,.93)];S.poly(kb,{over:0,w:1,d:.5});
  for(let i=1;i<5;i++)S.line([K(.06,.42+.102*i),K(.94,.42+.102*i)],{d:.5,w:1.1,taper:.05});
  for(let r=0;r<5;r++)for(let c=1;c<13;c++){if(r===0&&c>4&&c<9)continue;const x=.06+.88*(c+(r%2)*.4)/13.4;S.line([K(x,.42+.102*r),K(x,.42+.102*(r+1))],{d:.45,w:1,taper:.05})}
  S.hatch(kb,.5,7,{d:.17});S.poly([K(.36,.06),K(.64,.06),K(.64,.35),K(.36,.35)],{over:0,w:1.1,d:.55});

  }
  // Raspberry Pi in front, with a cable to the camera
  if(has('pi')){
  const R=place(12.5,-31,0,.2);shadow([R(-1,-1),R(17,-1.4),R(20,1),R(19,11)],4,.36);
  box(S,P,place(12.5,-31,.6,.2),16.5,10.5,.5,{left:1,e:{w:1.7,d:.95}});const T=(u,v)=>P(R(u,v,1.1));
  for(let i=0;i<18;i++){const u=1.2+i*.55;S.line([T(u,9.6),P(R(u,9.6,1.9))],{w:1.8,d:.95,taper:.3})}S.edge(T(.9,9.1),T(11,9.1),{over:0,d:.7});
  for(const[u,v]of[[.7,.7],[.7,9.8],[11.8,.7]])S.loop(ring(t=>T(u+Math.cos(t)*.36,v+Math.sin(t)*.36),14),{w:1.2,d:.85});
  S.line([T(1.2,2.2),T(3.5,2.2),T(4.4,3.2)],{d:.45});S.line([T(1.2,2.9),T(3.2,2.9),T(4.2,4)],{d:.45});S.line([T(8.4,2.3),T(10,2.3),T(10.6,1.4)],{d:.45});
  const chip=(u,v,w,d,h,o)=>box(S,P,place(...R(u,v,1.1),.2),w,d,h,{left:1,...o});
  const ch=chip(4.6,3.2,3.6,3.6,.45,{e:{over:3,w:1.5,d:.9}});S.hatch(ch.t,.7,3,{d:.6});S.hatch(ch.t,-.8,4,{d:.4});
  chip(1.6,5.4,1.8,2,.35,{e:{over:0}});chip(3.4,.1,2,1.1,.5,{e:{over:0},front:3});
  for(const v of[7.2,3.9,.6]){const k=chip(13,v,4.1,2.6,2.6,{e:{over:2,w:1.5,d:.9},front:4});}

  }
  // pencil
  if(!only){const A=[-34,-34,.5],D=[-9,-38.5,.5],m=(t,z,s)=>P([lerp(A[0],D[0],t)-s*.13,lerp(A[1],D[1],t)+s,.6+z]);shadow([[-34,-35,0],[-10,-39.6,0],[-9,-38,0],[-33,-33,0]],3.6,.4);
  const u=t=>m(t,.75,0),l=t=>m(t,-.75,0),c=t=>m(t,.1,0);S.obj([u(0),u(.86),c(1),l(.86),l(0)]);S.edge(u(0),u(.86),{w:1.7,d:.95,over:0});S.edge(l(0),l(.86),{w:1.8,d:1,over:0});S.edge(m(0,.2,0),m(.86,.2,0),{over:0,d:.6});S.edge(u(.86),c(1),{over:0,w:1.5,d:.9});S.edge(l(.86),c(1),{over:0,w:1.5,d:.9});S.line(curve([u(.86),m(.875,.4,0),m(.855,0,0),l(.86)]),{d:.7});S.hatch([m(0,.2,0),m(.86,.2,0),l(.86),l(0)],1.3,3,{d:.55});S.hatch([m(.95,.35,0),c(1),m(.95,-.25,0)],1.3,1.2,{d:1});S.edge(u(0),l(0),{over:0});S.edge(u(.07),l(.07),{over:0});S.edge(u(.1),l(.1),{over:0})}
  return S}

// An open notebook with a page half written
function notebook(){const S=new Sketch(900,560,5),P=camera([0,-60,52],[0,0,0],1010,450,292),B=(u,z=0)=>v=>P([u,v,z]);
  const lift=u=>1.6*Math.sin(Math.min(1,Math.abs(u)/20)*Math.PI*.95)+.25,top=17,bot=-15,row=(v,a,b)=>Array.from({length:25},(_,i)=>{const u=lerp(a,b,i/24);return P([u,v,lift(u)])});
  S.obj();S.hatch([P([-24,bot-2.4,0]),P([26,bot-2.2,0]),P([28,top,0]),P([-23,top+1,0])],-.1,5,{d:.34,fade:.15});
  const cov=[P([-23.4,bot-1,0]),P([23.4,bot-1,0]),P([23.4,top+1,0]),P([-23.4,top+1,0])];S.obj(cov);S.poly(cov,{w:1.8,d:.95});
  for(const s of[-1,1]){const pg=[...row(bot,0,22*s),...row(top,0,22*s).reverse()];S.obj(pg);S.line(row(bot,0,22*s),{w:1.7,d:.9,taper:.04});S.line(row(top,0,22*s),{w:1.4,d:.75,taper:.04});S.edge(P([22*s,bot,lift(22)]),P([22*s,top,lift(22)]),{w:1.6,d:.9,over:3});
    for(let i=1;i<4;i++)S.line(row(bot-.22*i,1*s,22*s),{d:.4,w:1});
    for(let i=0;i<11;i++)S.line(row(top-5-i*2.2,2*s,20.5*s),{d:.22,w:.9,k:1});
    S.hatch([...row(bot,0,4*s),...row(top,0,4*s).reverse()],1.45,4,{d:.4});}
  S.obj();S.edge(P([0,bot,.25]),P([0,top,.25]),{w:1.8,d:.95,over:2});
  // writing: loops that read as words from a distance
  const r=S.r,write=(v,a,b)=>{let u=a;while(u<b-1.5){const n=1.6+r()*3.2,q=[];for(let t=0;t<=n;t+=.13)q.push(P([u+t,v+.35+Math.sin(t*6.3+r()*.7)*(.28+r()*.34),lift(u+t)]));S.line(q,{w:1.4,d:.85,taper:.1,k:1});u+=n+.75}};
  for(let i=0;i<9;i++)write(top-4.9-i*2.2,-20,i===4?-9:-3.2);for(let i=0;i<4;i++)write(top-4.9-i*2.2,2.6,i===3?11:20);
  // a small diagram on the right page
  const C=(u,v,q)=>{const p=ring(t=>P([u+Math.cos(t)*q,v+Math.sin(t)*q,lift(u)]),24);S.loop(p,{w:1.3,d:.85});return p},n1=[[5,-1],[5,-6],[5,-11]],n2=[[11,-3.5],[11,-8.5]],n3=[[17,-6]];
  const L=(a,b,q)=>{const d=Math.hypot(b[0]-a[0],b[1]-a[1]),t=q/d;S.line([P([lerp(a[0],b[0],t),lerp(a[1],b[1],t),1.4]),P([lerp(b[0],a[0],t),lerp(b[1],a[1],t),1.4])],{d:.6})};for(const a of n1)for(const b of n2)L(a,b,1.2);for(const a of n2)L(a,n3[0],1.2);
  n1.forEach(p=>C(...p,1.1));n2.forEach(p=>S.hatch(C(...p,1.1),.8,2.8,{d:.6}));C(...n3[0],1.1);
  return S}
// A hand saw and a try square
function tools(){const S=new Sketch(900,560,9);
  const T=(x,y,a,k=1)=>p=>[x+(p[0]*Math.cos(a)-p[1]*Math.sin(a))*k,y+(p[0]*Math.sin(a)+p[1]*Math.cos(a))*k];
  const sh=(p,dx=12,dy=16,g=5)=>{S.obj();S.hatch(p.map(q=>[q[0]+dx,q[1]+dy]),-.15,g,{d:.36,fade:.2})};
  {const q=T(560,92,.12),bl=[[0,0],[46,0],[46,372],[0,372]].map(q),st=[[-150,-14],[62,-14],[62,38],[-150,38]].map(q);
    const bl2=[[-230,-2],[-150,-2],[-150,30],[-230,30]];sh([[6,30],[46,30],[46,372],[6,372]].map(q));S.obj(bl);S.poly(bl,{w:1.7,d:.95});for(let i=1;i<36;i++)S.line([q([0,34+i*9.3]),q([i%5?9:17,34+i*9.3])],{d:.7,w:1.1,taper:.3});S.hatch([[30,38],[46,38],[46,372],[30,372]].map(q),.3,5,{d:.34});
    sh(st);S.obj(st);S.poly(st,{w:1.8,d:.95});for(let i=0;i<4;i++)S.line(curve([[-146,-4+i*11],[-90,-7+i*11],[-20,0+i*10],[58,-4+i*11]].map(q)),{d:.42,w:1.1});for(const u of[14,34])for(const v of[2,22])S.hatch(ring(t=>q([u+Math.cos(t)*4,v+Math.sin(t)*4]),14),.5,2,{d:.9});S.hatch([[-150,24],[62,24],[62,38],[-150,38]].map(q),.9,4,{d:.42})}
  const q=T(92,250,.2),teeth=[];for(let i=0;i<=62;i++){teeth.push([170+i*8,118]);if(i<62)teeth.push([174+i*8,126])}
  const blade=[[150,-6],[668,58],[668,118],...[...teeth].reverse(),[150,118]].map(q);sh(blade);S.obj(blade);S.edge(q([150,-6]),q([668,58]),{w:1.8,d:.95});S.edge(q([668,58]),q([668,118]),{w:1.7,d:.9});S.line(teeth.map(q),{w:1.5,d:.95,wob:.15,taper:.03});S.line([q([170,108]),q([660,108])],{d:.3});
  S.hatch([[170,60],[668,92],[668,112],[170,112]].map(q),.45,6,{d:.3});S.hatch([[430,30],[520,41],[470,112],[380,112]].map(q),1.5,5,{d:.22});
  const h=curve([[196,-10],[160,-40],[118,-46],[70,-30],[24,-2],[8,26],[30,40],[26,78],[4,112],[14,140],[60,150],[120,146],[176,130],[204,100],[214,50],[196,-10]],8).map(q),hole=curve([[128,8],[96,10],[74,28],[72,66],[84,96],[114,106],[142,92],[150,54],[144,20],[128,8]],8).map(q);sh(h,10,16);
  S.obj([...h,...[...hole].reverse(),h[0]]);S.loop(h.slice(0,-1),{w:1.9,d:.95});S.loop(hole.slice(0,-1),{w:1.7,d:.95});
  for(const g of[[[30,20],[70,-4],[120,-20],[180,-10]],[[24,122],[70,130],[130,126],[190,104]],[[170,-6],[182,40],[176,90],[160,124]],[[40,44],[42,76],[24,110]]])S.line(curve(g.map(q)),{d:.5,w:1.2});
  S.hatch(curve([[14,140],[60,150],[120,146],[176,130],[204,100],[190,98],[150,118],[90,126],[14,124]],6).map(q),.9,3.6,{d:.5});S.hatch(curve([[128,8],[96,10],[74,28],[72,66],[62,66],[62,24],[90,-2],[130,-2]],5).map(q),.6,3,{d:.5});
  for(const[u,v]of[[178,24],[184,72]]){const c=ring(t=>q([u+Math.cos(t)*8,v+Math.sin(t)*8]),20);S.loop(c,{w:1.4,d:.95});S.line([q([u-5,v-4]),q([u+5,v+4])],{w:1.8,d:.95})}
  return S}
function net(){const S=new Sketch(300,200,4),n=[[50,[34,100,166]],[122,[66,134]],[186,[66,134]],[252,[34,100,166]]];
  n.slice(1).forEach(([x,ys],i)=>{for(const y of ys)for(const v of n[i][1])S.line([[n[i][0]+13,v],[x-13,y]],{d:.55,w:1.1})});n.forEach(([x,ys],i)=>ys.forEach(y=>{const c=ring(t=>[x+Math.cos(t)*13,y+Math.sin(t)*13],26);S.loop(c,{w:1.5,d:.9});if(i%3)S.hatch(c,.8,3.4,{d:.6})}));return S}
function frame(w,h){const S=new Sketch(w,h,Math.round(w*7+h)),m=7,p=[[m,m],[w-m,m],[w-m,h-m],[m,h-m]];S.poly(p,{w:1.6,d:.9,over:8});return S}
function under(w,h){const S=new Sketch(w,h,Math.round(w*3+7));S.line([[2,h*.4],[w*.5,h*.32],[w-3,h*.42]],{w:1.8,d:.95,taper:.06});S.line([[w-4,h*.5],[w*.4,h*.62],[w*.12,h*.66]],{w:1.4,d:.7,taper:.12});return S}
function rule(w,h){const S=new Sketch(w,h,Math.round(w));S.line([[0,h/2],[w*.3,h/2+1],[w*.7,h/2-1],[w,h/2]],{w:1.3,d:.6,taper:.04,wob:1.1});return S}
const DRAW={notebook,tools,net,pi:()=>desk('pi',300,200,1173,-2,-120,2),laptop:()=>desk('laptop',300,200,556,313,93,2)};
