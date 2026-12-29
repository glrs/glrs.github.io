// Turns any picture into a pencil drawing: finds its outlines, then shades the dark parts with hatching.
// The result is a list of strokes, so a Sheet can draw it bit by bit like the other drawings.
function drawPicture(img,W,H,faint=9,seed=5){ // faint: how weak an edge may be and still become a line
  const r=rng(seed),n=W*H,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d',{willReadFrequently:true});g.fillStyle='#fff';g.fillRect(0,0,W,H);
  const z=Math.max(W/img.naturalWidth,H/img.naturalHeight),iw=img.naturalWidth*z,ih=img.naturalHeight*z;g.imageSmoothingQuality='high';g.drawImage(img,(W-iw)/2,(H-ih)/2,iw,ih);
  const px=g.getImageData(0,0,W,H).data,at=(x,y)=>Math.min(H-1,Math.max(0,y))*W+Math.min(W-1,Math.max(0,x));
  const blur=a=>{for(let k=0;k<2;k++){const b=new Float32Array(n);for(let y=0;y<H;y++)for(let x=0;x<W;x++)b[y*W+x]=(a[at(x-1,y)]+2*a[at(x,y)]+a[at(x+1,y)])/4;a=new Float32Array(n);for(let y=0;y<H;y++)for(let x=0;x<W;x++)a[y*W+x]=(b[at(x,y-1)]+2*b[at(x,y)]+b[at(x,y+1)])/4}return a};
  const ch=[0,1,2].map(k=>{const a=new Float32Array(n);for(let i=0;i<n;i++)a[i]=px[i*4+k]/255;return blur(a)});
  // outlines: how fast the colour changes, thinned to one pixel
  const m=new Float32Array(n),dx=new Float32Array(n),dy=new Float32Array(n);
  for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x;for(const a of ch){const u=a[i+1-W]+2*a[i+1]+a[i+1+W]-a[i-1-W]-2*a[i-1]-a[i-1+W],v=a[i+W-1]+2*a[i+W]+a[i+W+1]-a[i-W-1]-2*a[i-W]-a[i-W+1],q=Math.hypot(u,v);if(q>m[i]){m[i]=q;dx[i]=u;dy[i]=v}}}
  const thin=new Float32Array(n),all=[];
  for(let y=2;y<H-2;y++)for(let x=2;x<W-2;x++){const i=y*W+x,q=m[i];if(q<.06)continue;const a=(Math.round(Math.atan2(dy[i],dx[i])/(Math.PI/4))+8)%4,s=[1,W+1,W,W-1][a];if(q>=m[i+s]&&q>m[i-s]){thin[i]=q;all.push(q)}}
  all.sort((a,b)=>a-b);const top=all[Math.floor(all.length*.93)]||1,hi=Math.min(faint,Math.max(.16,all[Math.floor(all.length*.62)]||0)),lo=hi*.42,seen=new Uint8Array(n),out=[];
  const walk=(i,px,py)=>{const p=[];for(;;){let best=-1,sc=-9;for(let v=-1;v<2;v++)for(let u=-1;u<2;u++){if(!u&&!v)continue;const j=i+v*W+u;if(seen[j]||thin[j]<lo)continue;const L=Math.hypot(u,v),q=(u*px+v*py)/L;if(q>sc){sc=q;best=j}}
    if(best<0||(px||py)&&sc<-.2)return p;const u=best%W-i%W,v=(best/W|0)-(i/W|0);px=px*.6+u*.4;py=py*.6+v*.4;seen[best]=1;p.push(best);i=best}};
  const seeds=[];for(let i=0;i<n;i++)if(thin[i]>hi)seeds.push(i);seeds.sort((a,b)=>thin[b]-thin[a]);
  for(const s of seeds){if(seen[s])continue;seen[s]=1;const a=walk(s,0,0);let bx=0,by=0;if(a.length){const e=a[Math.min(3,a.length-1)];bx=s%W-e%W;by=(s/W|0)-(e/W|0);const L=Math.hypot(bx,by)||1;bx/=L;by/=L}
    const P=[...a.reverse(),s,...(bx||by?walk(s,bx,by):[])];if(P.length<7)continue;
    const N=P.length,xs=P.map(i=>i%W),ys=P.map(i=>i/W|0),sm=(v,i)=>{let t=0,k=0;for(let d=-2;d<3;d++){const j=i+d;if(j>=0&&j<N){t+=v[j];k++}}return t/k};
    for(let pass=0;pass<(N>26?2:1);pass++){const q=[],ph=r()*99,o=pass?1.1*(r()-.5)*2:0;
      for(let i=0;i<N;i++)for(let t=0;t<1;t+=.6){const j=Math.min(N-1,i+1),w=Math.sin(i*.06+ph)*.35+o,f=Math.min(1,Math.min(i,N-1-i)/5+.35);q.push(lerp(sm(xs,i),sm(xs,j),t)+w,lerp(sm(ys,i),sm(ys,j),t)+w,(pass?.34:.5+.42*Math.min(1,thin[P[i]]/top))*f)}
      out.push({q,w:pass?.9:1.25,k:1})}}
  // shading: up to three layers of hatching, each one only where it is dark enough
  const lum=blur(blur(ch[0].map((v,i)=>.3*v+.59*ch[1][i]+.11*ch[2][i]))),so=[...lum].filter((_,i)=>i%7==0).sort((a,b)=>a-b),d0=so[so.length*.02|0],d1=Math.max(d0+.25,so[so.length*.97|0]);
  for(const[ang,gap,th,k]of[[-.95,4,.3,2],[-.72,3.5,.54,3],[.55,3.6,.74,4]]){const cs=Math.cos(ang),sn=Math.sin(ang),R=Math.hypot(W,H)/2;
    for(let o=-R;o<R;o+=gap*(.75+r()*.5)){let q=null,left=0;const end=()=>{if(q&&q.length>15){const N=q.length/3;for(let i=0;i<N;i++)q[i*3+2]*=Math.min(1,Math.min(i,N-1-i)/7+.2);out.push({q,w:1.15,k})}q=null},ph=r()*99;
      for(let t=-R;t<R;t+=.8){const w=Math.sin(t*.03+ph)*.7,x=W/2+t*cs-(o+w)*sn,y=H/2+t*sn+(o+w)*cs,ix=x|0,iy=y|0;if(ix<0||iy<0||ix>=W||iy>=H){end();continue}
        const dark=1-(lum[iy*W+ix]-d0)/(d1-d0);if(dark<th+(q?-.03:.03)||left--<0){end();if(dark>=th)left=24+r()*70;else left=0;if(dark<th)continue}
        (q||=[]).push(x,y,15e-2+.36*Math.min(1,(dark-th)/(1-th)))}end()}}
  out.forEach((s,i)=>{s.o=s.k*1e5+Math.floor(s.q[0]/W*7)*1e3+(s.k>1?i*.001:-s.q.length*.01)});out.sort((a,b)=>a.o-b.o);
  let t=0;out.forEach(s=>{s.at=t;t+=s.q.length/3+4});return{w:W,h:H,list:out,total:t}}

// The rough pencil. Each outline in a picture becomes one loose graphite stroke, and only the darkest parts get a few open hatching strokes.
// fill: 0 = outlines only, 1 = light shading. Returns strokes for a Sheet, so the picture is drawn line by line.
function roughPicture(img,W,H,fill=1,seed=5){
  const r=rng(seed),n=W*H,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d',{willReadFrequently:true});g.fillStyle='#fff';g.fillRect(0,0,W,H);
  const z=Math.max(W/img.naturalWidth,H/img.naturalHeight),iw=img.naturalWidth*z,ih=img.naturalHeight*z;g.imageSmoothingQuality='high';g.drawImage(img,(W-iw)/2,(H-ih)/2,iw,ih);
  const px=g.getImageData(0,0,W,H).data,L=new Float32Array(n),k=W>500?Math.max(1,W/900):.72;for(let i=0;i<n;i++)L[i]=(.3*px[i*4]+.59*px[i*4+1]+.11*px[i*4+2])/255;
  const blur=(a,s)=>{const R=Math.ceil(s*2.5),K=[];let t=0;for(let i=-R;i<=R;i++){const v=Math.exp(-i*i/2/s/s);K.push(v);t+=v}const b=new Float32Array(n),d=new Float32Array(n);
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){let v=0;for(let i=-R;i<=R;i++){const u=x+i;v+=K[i+R]*a[y*W+(u<0?0:u>=W?W-1:u)]}b[y*W+x]=v/t}
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){let v=0;for(let i=-R;i<=R;i++){const u=y+i;v+=K[i+R]*b[(u<0?0:u>=H?H-1:u)*W+x]}d[y*W+x]=v/t}return d};
  // drawn lines are places darker than their surroundings; thin each one down to its middle
  const A=blur(L,1.25*k),B=blur(L,2.7*k),m=new Uint8Array(n),ink=new Float32Array(n);
  for(let y=2;y<H-2;y++)for(let x=2;x<W-2;x++){const i=y*W+x;ink[i]=B[i]-A[i];m[i]=ink[i]>(W>500?.027:.013)?1:0}
  for(let go=true,t=0;go&&t<14;t++){go=false;for(const s of[0,1]){const kill=[];for(let y=2;y<H-2;y++)for(let x=2;x<W-2;x++){const i=y*W+x;if(!m[i])continue;
    const a=m[i-W],b=m[i-W+1],c=m[i+1],d=m[i+W+1],e=m[i+W],f=m[i+W-1],h=m[i-1],j=m[i-W-1],N=a+b+c+d+e+f+h+j;if(N<2||N>6)continue;
    if((!a&&b)+(!b&&c)+(!c&&d)+(!d&&e)+(!e&&f)+(!f&&h)+(!h&&j)+(!j&&a)!==1)continue;if(s?a*c*h||a*e*h:a*c*e||c*e*h)continue;kill.push(i)}
    for(const i of kill)m[i]=0;if(kill.length)go=true}}
  // follow the middles, straight on where lines cross
  const seen=new Uint8Array(n),out=[],nb=[1,-1,W,-W,W+1,W-1,-W+1,-W-1];
  const walk=(i,ux,uy)=>{const p=[];for(;;){let b=-1,s=-9;for(const o of nb){const j=i+o;if(!m[j]||seen[j])continue;const u=j%W-i%W,v=(j/W|0)-(i/W|0),q=(u*ux+v*uy)/Math.hypot(u,v);if(q>s){s=q;b=j}}if(b<0||(ux||uy)&&s<-.1)return p;ux=ux*.7+(b%W-i%W)*.3;uy=uy*.7+((b/W|0)-(i/W|0))*.3;seen[b]=1;p.push(b);i=b}};
  const starts=[];for(let i=0;i<n;i++)if(m[i])starts.push(i);const deg=i=>nb.reduce((t,o)=>t+m[i+o],0);starts.sort((a,b)=>(deg(a)===1?0:1)-(deg(b)===1?0:1));
  for(const s of starts){if(seen[s])continue;seen[s]=1;const a=walk(s,0,0),P=[s,...a];if(!a.length)continue;const e=a[Math.min(4,a.length-1)];P.unshift(...walk(s,s%W-e%W,(s/W|0)-(e/W|0)).reverse());
    const N=P.length;let q0=0;for(const i of P)q0+=ink[i];q0/=N;if(N<(W>500?16:9)||N*q0<.55*k)continue;
    const avg=(f,i)=>{let t=0,c=0;for(let d=-3;d<4;d++){const j=i+d;if(j>=0&&j<N){t+=f(P[j]);c++}}return t/c},X=i=>avg(j=>j%W,i),Y=i=>avg(j=>j/W|0,i),pr=(W>500?.42:.58)+(W>500?.5:.36)*Math.min(1,q0/.11);
    for(let pass=0;pass<(N>70&&q0>.05?2:1);pass++){const q=[],ph=r()*99,o=pass?(r()-.5)*2.4:0,a0=pass?N*.12*r()|0:0,a1=pass?N-(N*.3*r()|0):N;
      for(let i=a0;i<a1-1;i++)for(let t=0;t<1;t+=.55){const w=(Math.sin(i*.055+ph)+.4*Math.sin(i*.15+ph*2))*.55*k+o,f=Math.min(1,Math.min(i-a0,a1-1-i)/8+.3);q.push(lerp(X(i),X(i+1),t)+w,lerp(Y(i),Y(i+1),t)+w*.8,(pass?.3:pr)*f*(.88+.12*Math.sin(i*.07+ph)))}
      if(q.length>9)out.push({q,w:(pass?.85:1.3)*(W>500?k:1.15),k:1})}}
  // hatching: small very dark spots (eyes) get close strokes, large dark areas only a few open ones
  const dk=blur(L,1.5*k),sh=blur(L,5*k),layers=[[-.95,1.7*k,i=>dk[i]<.3&&dk[i]<sh[i]-.12,.6,2]];if(fill)layers.push([-.95,6.2*k,i=>sh[i]<.47,.36*fill,3]);
  for(const[ang,gap,dark,p,kk]of layers){const cs=Math.cos(ang),sn=Math.sin(ang),R=Math.hypot(W,H)/2;
    for(let o=-R;o<R;o+=gap*(.7+r()*.6)){let q=null;const ph=r()*99,end=()=>{const N=q?q.length/3:0;if(N>(kk>2?9:3)){const cut=kk>2?Math.ceil(N*(.62+.38*r())):N;q.length=cut*3;for(let i=0;i<cut;i++)q[i*3+2]*=Math.min(1,Math.min(i,(cut-1-i)*.5)/6+.25);out.push({q,w:1.15,k:kk})}q=null};
      for(let t=-R;t<R;t+=.8){const w=Math.sin(t*.03+ph)*.9,x=W/2+t*cs-(o+w)*sn,y=H/2+t*sn+(o+w)*cs,ix=x|0,iy=y|0;if(ix<3||iy<3||ix>=W-3||iy>=H-3||!dark(iy*W+ix)){end();continue}(q||=[]).push(x,y,p)}end()}}
  out.forEach((s,i)=>{s.o=s.k*1e5+Math.floor(s.q[0]/W*7)*1e3+i*.001});out.sort((a,b)=>a.o-b.o);let t=0;out.forEach(s=>{s.at=t;t+=s.q.length/3+4});return{w:W,h:H,list:out,total:t}}
