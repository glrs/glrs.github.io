// The drawing beside the About text: me with a backpack, on a worn trail into a mixed forest
function walk(){
  const S=new Sketch(800,900,29),r=S.r,j=k=>(r()-.5)*k,pick=(a,b)=>a+r()*(b-a);
  // leaves and needles: loose curls, denser low and to the right. It hides what is behind it
  const clump=(x,y,a,b,d=.6,n=1,len=9)=>{S.obj(ring(t=>[x+Math.cos(t)*a*(.8+.12*Math.sin(t*5+x)),y+Math.sin(t)*b*(.8+.12*Math.cos(t*4+y))],22));
    for(let i=0,N=Math.round(a*b/15*n);i<N;i++){const t=r()*TAU,q=Math.sqrt(r()),u=Math.cos(t)*q,v=Math.sin(t)*q,px=x+u*a,py=y+v*b,l=len*pick(.6,1.4),k=t+pick(-1,1),dk=d*(.86+.4*(u*.6+v*.8));
      S.line(curve([[px,py],[px+Math.cos(k)*l*.6,py+Math.sin(k)*l*.35-l*.2],[px+Math.cos(k)*l,py+Math.sin(k)*l*.5+l*.15]],4),{w:1.25,d:dk,taper:.3,wob:.4,k:2})}};
  // a trunk along a bent line, wide at the foot
  const trunk=(p,w0,w1,d,mark)=>{const c=curve(p,10),n=c.length-1,L=[],R=[];c.forEach((q,i)=>{const w=lerp(w0,w1,Math.pow(i/n,.7))/2*(i<3?1.35-i*.1:1);L.push([q[0]-w,q[1]]);R.push([q[0]+w,q[1]])});const sil=[...L,...[...R].reverse()];S.obj(sil);
    S.line(L,{w:1.4,d:d*.85,taper:.03,wob:1.1});S.line(R,{w:1.6,d,taper:.03,wob:1.1});
    if(mark==='bark'){S.hatch([...c.map((q,i)=>[lerp(q[0],R[i][0],.1),q[1]]),...[...R].reverse()],1.35,4,{d:d*.55});for(let i=2;i<n;i+=2)if(r()<.75){const x=lerp(L[i][0],R[i][0],pick(.1,.7));S.line([[x,c[i][1]],[x+j(3),c[i][1]-pick(8,18)]],{w:1.2,d:d*.6,taper:.3})}}
    else{S.hatch([...c.map((q,i)=>[lerp(q[0],R[i][0],.45),q[1]]),...[...R].reverse()],1.3,4,{d:d*.38});for(let i=1;i<n;i++)if(r()<.62){const a=r()<.5,x=a?L[i][0]:R[i][0],w=(R[i][0]-L[i][0])*pick(.25,.6)*(a?1:-1);for(const o of[0,1.6])S.line([[x,c[i][1]+o],[x+w,c[i][1]+o+j(2)]],{w:1.7,d:d*1.05,taper:.25,wob:.2})}}
    return c};
  const twig=(x,y,a,l,d,n=2)=>{const e=[x+Math.cos(a)*l,y+Math.sin(a)*l];S.line(curve([[x,y],[lerp(x,e[0],.5)+j(l*.16),lerp(y,e[1],.5)+l*.06],e],6),{w:1+l/60,d,taper:.25,k:1});if(n)for(const s of[.45,.75]){const q=[lerp(x,e[0],s),lerp(y,e[1],s)];twig(...q,a+(r()<.5?1:-1)*pick(.4,.8),l*pick(.3,.5),d*.85,n-1)}return e};
  const pine=(x,y,h,w,d,lean=0)=>{const c=trunk([[x,y],[x+lean*.3+j(4),y-h*.35],[x+lean*.7+j(6),y-h*.7],[x+lean,y-h*.96]],w,w*.36,d,'bark'),at=t=>c[Math.round(t*(c.length-1))];S.obj();
    for(let i=0;i<5;i++){const q=at(pick(.3,.62)),s=r()<.5?-1:1;twig(q[0]+s*w*.3,q[1],s>0?pick(-.35,.3):Math.PI+pick(-.3,.35),pick(.05,.11)*h,d*.75,1)}
    for(let i=0;i<8;i++){const t=.6+i*.05,q=at(Math.min(1,t)),s=i%2?-1:1,l=h*pick(.08,.15)*(1.25-t*.75);S.obj();const e=twig(q[0],q[1],s>0?pick(-.5,-.05):Math.PI+pick(.05,.5),l,d*.8,0);clump(e[0],e[1]-4,l*.85,l*.46,d,1.1,9)}const q=at(1);clump(q[0],q[1]+4,h*.075,h*.05,d*.85,1.1,8)};
  const birch=(x,y,h,w,d,lean=0,leaf=1)=>{const c=trunk([[x,y],[x+lean*.15+j(6),y-h*.3],[x+lean*.55+j(8),y-h*.62],[x+lean,y-h*.92]],w,w*.28,d,'birch'),at=t=>c[Math.round(t*(c.length-1))];
    for(let i=0;i<9;i++){const t=.42+i*.065,q=at(Math.min(1,t)),s=i%2?1:-1,a=-Math.PI/2+s*pick(.5,1.05),l=h*pick(.12,.2)*(1.3-t*.7);S.obj();const e=twig(q[0],q[1],a,l,d*.75,1);if(leaf)clump(e[0]+s*4,e[1]+4,l*.72,l*.55,d*.8,.75,7)}if(leaf)clump(at(1)[0],at(1)[1],h*.07,h*.06,d*.62,.62,6)};
  const spruce=(x,y,h,d)=>{const n=Math.round(h/15),W=h*.2,sil=[[x,y-h]];for(const s of[1,-1])for(let i=0;i<=8;i++){const t=(s>0?i:8-i)/8;sil.push([x+s*W*t*.85,y-h+h*.94*t])}S.obj(sil);S.line([[x,y-h],[x+j(4),y]],{w:1.3,d:d*.6});
    for(let i=1;i<=n;i++)for(const s of[-1,1]){const t=i/n,w=W*Math.pow(t,.8)*pick(.62,1.15),v=y-h+h*.93*t+j(7);for(let k=0;k<w/2.4;k++){const u=r()*w,l=pick(6,15)*(.5+t*.6);S.line(curve([[x+s*u,v+u*.3+j(7)],[x+s*(u+l*.6),v+u*.3+l*.3],[x+s*(u+l),v+u*.3+l*.75]],4),{w:1.25,d:d*(s>0?1:.7)*pick(.6,1),taper:.3,wob:.4,k:2})}}};
  // low plants
  const grass=(x,y,h,d=.6)=>{for(let i=0;i<5;i++){const a=(i-2)*.24+j(.2);S.line(curve([[x+i*2-4,y],[x+i*2-4+a*h*.5,y-h*.6],[x+i*2-4+a*h*1.6,y-h*pick(.75,1.1)]],4),{w:1.15,d,taper:.3,wob:.2})}};
  const fern=(x,y,h,d=.6)=>{for(const a of[-2.5,-2,-1.45,-1,-.55]){const l=h*pick(.8,1.1),c=curve([[x,y],[x+Math.cos(a)*l*.55,y+Math.sin(a)*l*.75],[x+Math.cos(a)*l*1.05,y+Math.sin(a)*l*.72]],7);S.line(c,{w:1.2,d});for(let i=2;i<c.length-1;i+=2){const m=(1-i/c.length)*h*.34+2;for(const s of[-1,1])S.line([c[i],[c[i][0]+Math.cos(a+s*1.1)*m,c[i][1]+Math.sin(a+s*1.1)*m]],{w:1,d:d*.7,taper:.35,wob:.1})}}};
  const shrub=(x,y,w,d=.6)=>{for(let i=0;i<w/4;i++){const u=j(w),h=pick(6,17)*(1-Math.abs(u)/w);S.line([[x+u*.8,y+j(4)],[x+u,y-h]],{w:1,d:d*.7});for(let k=0;k<3;k++){const px=x+u+j(9),py=y-h*pick(.4,1.15);S.line(curve([[px,py],[px+2.5,py-2.5],[px+5,py]],3),{w:1.4,d,taper:.3,wob:.1})}}};
  const moss=(x,y,w,h,d=.5,n=1)=>{for(let i=0;i<w*h/38*n;i++){const px=x+j(w*2)*pick(.5,1),py=y+j(h*2);S.line([[px-pick(1,4),py+1],[px,py-pick(1,3)],[px+pick(1,4),py+1]],{w:1.2,d:d*pick(.5,1.1),taper:.3,wob:.2})}};
  const mound=(p,d=.5)=>{const c=curve(p);S.line(c,{w:1.3,d,taper:.2,wob:1.6});for(let i=4;i<c.length-4;i+=3)if(r()<.7)S.line(curve([[c[i][0],c[i][1]+3],[c[i][0]+pick(3,8),c[i][1]+pick(8,14)],[c[i][0]+pick(8,20),c[i][1]+pick(14,24)]],4),{w:1.1,d:d*.6,taper:.35})};
  const stone=(x,y,w,h,d=.85,s=0)=>{const q=[[-1,.12],[-.9,-.32],[-.62,-.74],[-.2,-.98],[.12,-.86],[.46,-.92],[.78,-.5],[1.02,-.12],[.94,.3],[.3,.42],[-.7,.38]].map(([a,b],i)=>[x+a*w+Math.sin(i*2.9+s*1.7)*w*.09,y+b*h+Math.cos(i*2.3+s*2.1)*h*.12]),p=[];q.forEach((a,i)=>{const b=q[(i+1)%q.length];for(const t of[.16,.5,.84])p.push([lerp(a[0],b[0],t),lerp(a[1],b[1],t)])});S.obj(p);S.loop(p,{w:1.6,d,wob:1});
    const f=[[x+w*.15,y-h*.7],[x+w*.35,y-h*.1],[x+w*.1,y+h*.4],[x+w*.9,y+h*.3],[x+w,y-h*.05],[x+w*.7,y-h*.6]];S.hatch(f,1.05,4,{d:d*.6});S.line(curve([[x+w*.15,y-h*.8],[x+w*.32,y-h*.2],[x+w*.14,y+h*.3]]),{w:1.2,d:d*.6});S.hatch([[x-w*.7,y+h*.1],[x+w*.2,y+h*.12],[x+w*.1,y+h*.4],[x-w*.75,y+h*.34]],.1,4,{d:d*.4});
    for(let i=0;i<w*1.1;i++){const t=pick(-.8,.55),top=-(1-t*t*.75);const px=x+t*w,py=y+top*h*pick(.35,.96);S.line([[px-2,py+1],[px,py-2],[px+2.5,py+1]],{w:1.2,d:d*pick(.4,.8),taper:.3,wob:.2})}S.obj();S.hatch([[x-w*.7,y+h*.38],[x+w*1.15,y+h*.3],[x+w*1.35,y+h*.46],[x-w*.5,y+h*.56]],-.05,3.6,{d:.45,fade:.3})};

  // far inside the forest: pale trunks and leaves, thinning out to the left
  S.obj();for(let i=0;i<34;i++){const t=Math.pow(r(),.75),x=lerp(300,752,t),y=492+j(18),h=pick(110,300)*(.55+t*.6),w=pick(2,5);for(const s of[0,w])S.line([[x+s,y],[x+s+j(5),y-h*.5],[x+s+j(9),y-h]],{w:1,d:pick(.22,.4),k:0,wob:1})}
  for(let i=0;i<20;i++){const t=r();clump(lerp(330,740,t),lerp(400,250,t)+j(120),pick(24,46),pick(14,28),.3,.7,8)}
  for(const[x,y,h]of[[60,488,46],[96,486,62],[128,490,40],[286,486,70],[318,490,96]]){S.obj();S.line([[x,y],[x+j(4),y-h*.8]],{w:1.1,d:.36});clump(x,y-h*.78,h*.3,h*.34,.34,.8,7)}
  S.obj();S.line(curve([[24,494],[110,486],[210,492],[320,484],[430,496],[560,488],[746,498]]),{w:1.1,d:.34,k:0,wob:1.6});
  moss(400,506,330,7,.4,.8);

  // the forest, from the back to the front
  birch(372,520,300,8,.55,14);pine(452,520,390,11,.58,-10);spruce(702,540,230,.55);birch(520,528,360,10,.62,-22);
  pine(586,548,470,17,.72,12);spruce(424,548,150,.6);shrub(470,556,52,.5);
  birch(662,582,480,15,.8,-34);shrub(610,590,60,.55);fern(566,592,30,.55);
  pine(684,640,606,29,.92,-10);
  // a thin crooked one, almost bare
  {const c=trunk([[486,600],[494,520],[470,440],[490,350],[468,262]],10,3,.8,'bark');S.obj();for(const[i,s]of[[9,1],[14,-1],[19,1],[24,-1],[29,1],[34,-1],[38,1]])if(c[i])twig(...c[i],-Math.PI/2+s*pick(.55,1),pick(38,72),.72,2)}

  // uneven ground
  S.obj();mound([[540,612],[600,598],[668,612],[752,604]],.5);mound([[20,560],[90,540],[170,552],[226,566]],.42);mound([[12,650],[70,628],[132,642],[176,668]],.5);mound([[560,700],[630,676],[700,690],[754,684]],.55);mound([[470,800],[560,768],[660,782],[748,770]],.55);mound([[10,770],[60,750],[112,764]],.5);
  moss(620,640,120,16,.55);moss(640,728,105,22,.6);moss(90,600,75,18,.45,.8);moss(70,700,58,24,.5,.8);moss(630,828,118,28,.6,.9);moss(60,820,48,30,.5,.8);
  stone(520,636,34,24,.75,1);stone(656,692,62,46,.92,4);stone(592,718,40,27,.9,2);stone(706,756,36,26,.9,5);stone(92,654,30,18,.7,3);stone(536,826,52,33,.95,6);stone(462,776,17,10,.8,2);stone(610,858,22,13,.85,1);
  shrub(722,644,40,.6);fern(606,662,38,.7);shrub(566,772,60,.7);fern(676,816,56,.85);fern(36,646,36,.6);shrub(130,700,40,.55);shrub(40,866,50,.7);fern(706,884,52,.85);grass(646,868,24,.7);
  // the trail: worn ground between the plants, no clean edges, bending right into the trees
  const TL=[[60,892],[118,806],[196,730],[292,668],[392,620],[470,590],[530,568]],TR=[[430,892],[432,824],[428,762],[446,708],[492,660],[536,618],[560,578]];S.obj();{const bare=[...curve(TL,10),...curve(TR,10).reverse()];for(let i=0;i<1500;i++){const y=548+342*Math.pow(r(),.8),z=(y-500)/390,x=pick(16,744),e=Math.min(1,(Math.min(x,760-x)+10)/90),hill=.6+.4*Math.sin(x*.021+y*.034)*Math.cos(x*.011-y*.027);if(inside([x,y],bare)||r()>e*hill*(x>330?1:.62))continue;const l=3+7*z;if(r()<.45)S.line([[x,y],[x+j(4),y-l*1.2]],{w:1.1,d:.3+z*.3,taper:.3,wob:.2});else S.line(curve([[x-l,y+1],[x,y-l*.35],[x+l,y+1]],4),{w:1.2,d:.28+z*.3,taper:.35,wob:.3})}}
  for(const[p,s]of[[TL,-1],[TR,1]]){const c=curve(p,12);for(let i=0;i<c.length-6;i+=4){const z=Math.max(.2,(c[i][1]-540)/350);if(r()<.6)S.line(c.slice(i,i+3+Math.floor(r()*4)).map(q=>[q[0]+j(3)*z,q[1]+j(2)*z]),{w:1.3,d:.5+z*.25,taper:.3,wob:1.4});
    if(r()<.75)grass(c[i][0]+s*pick(2,20)*z,c[i][1]+j(8),6+18*z,.4+z*.35);if(r()<.4)moss(c[i][0]+s*16*z,c[i][1],12*z+4,5*z+2,.55)}}
  for(let i=0;i<46;i++){const t=Math.pow(r(),.8)*5.6,k=Math.floor(t),f=t-k,a=[0,1].map(m=>lerp(TL[k][m],TL[k+1][m],f)),b=[0,1].map(m=>lerp(TR[k][m],TR[k+1][m],f)),u=pick(.12,.88),x=lerp(a[0],b[0],u),y=lerp(a[1],b[1],u),z=Math.max(.2,(y-540)/350),l=pick(8,40)*z;S.line(curve([[x-l,y+j(4)*z],[x,y+j(6)*z],[x+l,y-l*.12]]),{w:1.2,d:.3+z*.14,taper:.4,wob:1.2})}
  for(const p of[[[438,846],[372,838],[312,852],[236,846]],[[446,716],[400,712],[356,722]],[[372,838],[350,862],[300,878]]]){const c=curve(p,9);S.line(c,{w:1.7,d:.75,taper:.2,wob:1.4});S.line(c.map(q=>[q[0]+2,q[1]+5]),{w:1.3,d:.5,taper:.2,wob:1.4});S.hatch([...c.map(q=>[q[0],q[1]+5]),...[...c].reverse().map(q=>[q[0]+4,q[1]+10])],.1,3,{d:.4})}
  for(let i=0;i<13;i++){const x=pick(150,410),y=pick(790,884),q=pick(3,6);S.line(curve([[x-q,y],[x,y-q*.6],[x+q,y],[x,y+q*.5],[x-q,y]],4),{w:1.1,d:.5,wob:.2})}

  // me, 100 units tall, feet at 0
  const X=236,Y=782,K=3.35,P=([u,v])=>[X+u*K,Y-v*K],C=(p,n=8)=>curve([...p,p[0]].map(P),n).slice(0,-1),part=(p,o={})=>{const c=C(p);S.obj(c);S.line([...c,c[0]],{w:1.7,d:.95,taper:.03,...o});return c},ln=(p,o={})=>S.line(curve(p.map(P),8),{w:1.4,d:.75,taper:.1,...o}),sh=(p,a,g,d)=>S.hatch(p.map?C(p):p,a,g,{d});
  S.obj();S.hatch([[-20,1],[-2,-1],[20,2.5],[52,5],[60,2],[24,-2.6],[-12,-4]].map(P),.06,3.8,{d:.5,fade:.25});
  // front leg, stepping up onto higher ground
  part([[10.6,4.2],[10.4,17],[19,17.6],[19.4,10.4],[24.6,7.4],[25.6,4.8],[18,3.4],[11,3.2]]);sh([[10.6,3.4],[10.4,17],[19,17.6],[19.4,10.4],[25,6],[25.4,4.6]],1,3,.62);ln([[10.6,5.2],[18,5.2],[25.4,6.4]],{d:.9});ln([[10.6,14.4],[15,13.4],[19,14.6]],{d:.7});for(const v of[8.6,11])ln([[14.6,v],[19,v+1]],{d:.7,w:1.2});
  {const q=[[-1,54],[2.4,42],[9.4,33],[10,24],[9.6,15.8],[19.8,16.4],[20,26],[20.2,35.4],[16.4,45],[12.4,56]];part(q);sh(q,1.15,3.6,.5);sh([[12,54],[14,36],[14.6,16],[19.8,16.4],[20,26],[20.2,35.4],[16.4,45]],1.35,3,.55);ln([[10,33.4],[14.6,31.8],[19.6,33.6]]);ln([[10.2,29.6],[14,29]],{d:.5});ln([[9.8,18.6],[14.6,17.8],[19.8,19]],{d:.6})}
  // back leg, heel up
  part([[-15.8,8.6],[-13.4,17],[-5.6,15.4],[-3.8,8.4],[1,3],[-.6,.2],[-5.4,.8],[-11,4.8]]);sh([[-15.8,8.6],[-13.4,17],[-5.6,15.4],[-3.8,8.4],[1,3],[-.6,.2],[-5.4,.8],[-11,4.8]],.8,2.8,.7);ln([[-14.6,8.4],[-9.6,5.8],[-4.6,3],[.4,2.4]],{d:.95});ln([[-13.6,14],[-9.4,12.2],[-5.2,12.6]],{d:.7});
  {const q=[[-11.4,56],[-12.4,44],[-11.6,33],[-14,23],[-14.6,15.4],[-4.6,13.4],[-2.6,23],[-.6,33],[2.4,42],[6,52]];part(q);sh(q,1.3,3.6,.46);sh([[-3,52],[-5.6,33],[-9,15],[-4.6,13.4],[-2.6,23],[-.6,33],[2.4,42],[6,52]],1.4,3,.5);ln([[-11.4,32.4],[-6.4,30.6],[-1.4,32]]);ln([[-14.4,18.4],[-9.4,16.6],[-4.2,17]],{d:.6})}
  // dark top, broad shoulders
  {const q=[[-8,84],[0,87.4],[7,87],[12.6,83.4],[14.4,74],[11.4,64],[12.6,53.4],[2,51],[-10,53],[-11,66]];part(q);sh(q,1.25,3.2,.55);sh([[4,86],[12.6,83.4],[14.4,74],[11.4,64],[12.6,53.4],[6,52]],1.05,3.2,.5);ln([[-10,55.4],[2,53.4],[12.4,55.6]],{d:.7})}
  // neck and head: from behind, turned a little to the right, short dark hair and a trimmed beard
  {const n=[[1,84.6],[1.6,91],[8.4,90.4],[9.2,85]];part(n);sh([[1,84.6],[1.6,91],[5,91],[5,85]],1.3,2.6,.55);part([[-.6,85],[.4,87.6],[5,86.6],[10,87.6],[10.6,85],[5,83.6]]);
   part([[1,94],[1.8,89.8],[5.6,87.8],[9,87],[11.2,88.6],[11.8,91],[12.9,92.6],[11.9,94.6],[11.6,97.4],[8,99.6],[3.6,99]]);
   const b=[[7.4,92.8],[7.8,88.6],[9.2,86.6],[11.4,88],[12,90.6],[10.4,90.8],[9,92]];sh(b,1.2,1.9,.9);sh(b,.4,2.6,.6);ln([[7.8,88],[9.4,86.6],[11.4,88.2],[11.9,90.6]],{w:1.6,d:.9});
   const h=C([[.6,95.6],[.8,91.6],[2.4,89.6],[5.4,89.8],[6.4,92],[6.8,95],[8.4,96.4],[11.4,96.6],[11.9,98.4],[9.6,101],[5.6,101.8],[2.2,100.2]]);S.obj(h);S.line([...h,h[0]],{w:1.6,d:.92,wob:1.1});S.hatch(h,1.25,2.6,{d:.78});S.hatch(h,1.9,3.4,{d:.62});S.hatch(h.filter(q=>q[1]<P([0,95])[1]),.7,3.4,{d:.55});
   const e=C([[5.6,93.8],[6.8,95.6],[8.2,94.6],[7.8,91.8],[6.4,90.8]],6);S.obj(e);S.loop(e,{w:1.3,d:.95});ln([[6.4,93.8],[7.4,93.2],[7,92]],{d:.7,w:1})}
  // the arm, relaxed
  part([[12.6,54],[12,50],[13.2,46.4],[15.8,45.2],[17.4,48],[17.2,54]]);ln([[14.6,49],[14.8,46]],{d:.6});ln([[16.2,49.4],[16.2,46.6]],{d:.6});
  {const q=[[8.8,85],[13.2,84],[16,77],[17,68],[17.8,60],[17.6,52.6],[12,52.2],[10.8,61],[10,69],[8,77]];part(q);sh(q,1.3,3.1,.55);sh([[13,82],[16,77],[17,68],[17.8,60],[17.6,52.6],[14.8,52.4],[14,66]],1.15,2.8,.55);ln([[17.2,67],[14,66],[11,68]],{d:.8});ln([[17.6,64.4],[15,63.6]],{d:.6});ln([[12,54.4],[15,53.8],[17.6,54.6]],{d:.8})}
  // backpack, hanging off the back, with a jacket strapped to it
  part([[-19,80],[-24,76],[-28.4,66],[-29,60],[-24,57.6],[-17,59]]);sh([[-19,80],[-24,76],[-28.4,66],[-29,60],[-24,57.6],[-17,59]],.9,3,.75);ln([[-21,76],[-25,68],[-26,60]],{d:.85});ln([[-20,72],[-22,64],[-21,59]],{d:.7});
  ln([[2,64.6],[7,63.4],[12.2,64.4]],{w:2.4,d:.9});ln([[2,61.8],[7,60.8],[11.8,61.8]],{w:2,d:.8});
  {const b=[[-17,90],[-20,80],[-20.4,68],[-18.6,59.4],[-9,57],[1.6,59],[3.4,70],[3,82],[1.4,90],[-7,92]];part(b,{w:1.9});sh([[-1,90],[0,74],[-1.6,58.6],[1.6,59],[3.4,70],[3,82],[1.4,90]],1.3,2.8,.6);sh(b,.9,7,.26);
   part([[-19.4,68],[-18.4,59.4],[-9,57],[1.8,59],[2.8,66.4],[-7,64.4]]);sh([[-19,63],[-18.4,59.4],[-9,57],[1.8,59],[2.4,63],[-8,60.8]],.15,2.8,.55);
   const l=[[-18.6,87],[-17,94.6],[-9.6,97.4],[-1,96],[3,91.4],[3.2,86],[-7,84.4]];part(l,{w:1.9});sh([[-18.6,87],[-7,84.4],[3.2,86],[3,89.6],[-7,87.8],[-18,90]],.15,2.6,.55);ln([[-8.6,97.2],[-7.8,99.6],[-4.8,99.4],[-4.2,96.8]],{w:1.8,d:.9});
   S.obj();ln([[-15.6,85.6],[-16.4,76],[-15.6,65]],{w:1.8,d:.85});ln([[-14.4,85.4],[-15.2,76],[-14.4,64.8]],{w:1.1,d:.6});ln([[2.6,82],[-5,77.4],[-1,72.6],[3,74.4]],{w:1.8,d:.9});ln([[2.8,69.6],[-3.6,66.8]],{w:1.6,d:.8});S.hatch([[-6,78.6],[-3.8,78.6],[-3.8,76.2],[-6,76.2]].map(P),.6,2,{d:.95});S.hatch([[-16.8,76.8],[-14.2,76.8],[-14.2,74.2],[-16.8,74.2]].map(P),.6,2,{d:.95})}
  S.obj();ln([[2.6,87.6],[6.4,86.6],[10,82],[11.4,76]],{w:2.2,d:.95});ln([[3,85.4],[6,84.4],[8.8,80.4],[10,75.6]],{w:1.5,d:.8});
  S.obj();for(const[x,y,h]of[[178,790,16],[316,772,15],[150,800,20],[60,892,30],[474,884,28],[508,890,22]])grass(x,y,h,.7);
  return S}
DRAW.walk=walk;
