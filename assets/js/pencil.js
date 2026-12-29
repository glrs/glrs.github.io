// Pencil: turns lines into graphite. Everything is drawn in black; the dark theme inverts the canvas.
const TAU=Math.PI*2;
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const TOOTH=(()=>{const r=rng(7),n=256,a=new Float32Array(n*n),b=new Float32Array(n*n);
  for(let i=0;i<a.length;i++)a[i]=r();
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){let s=0;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++)s+=a[((y+j)&255)*n+((x+i)&255)]*(i||j?1:2);b[y*n+x]=(s/10-.5)*2.3+.5}
  return b})();
const lerp=(a,b,t)=>a+(b-a)*t;
function inside(p,q){let c=false;for(let i=0,j=q.length-1;i<q.length;j=i++){const a=q[i],b=q[j];if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])c=!c}return c}
function hull(pts){const p=[...pts].sort((a,b)=>a[0]-b[0]||a[1]-b[1]),h=[];const x=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);
  for(const s of[p,[...p].reverse()]){const st=h.length;for(const q of s){while(h.length>=st+2&&x(h[h.length-2],h[h.length-1],q)<=0)h.pop();h.push(q)}h.pop()}return h}
function curve(pts,n=14){ // smooth line through points
  if(pts.length<3)return pts;const o=[];for(let i=0;i<pts.length-1;i++){const a=pts[i-1]||pts[i],b=pts[i],c=pts[i+1],d=pts[i+2]||c;
  for(let k=0;k<n;k++){const t=k/n,t2=t*t,t3=t2*t;o.push([0,1].map(m=>.5*(2*b[m]+(c[m]-a[m])*t+(2*a[m]-5*b[m]+4*c[m]-d[m])*t2+(3*b[m]-a[m]-3*c[m]+d[m])*t3)))}}o.push(pts.at(-1));return o}

class Sketch{
  constructor(w,h,seed=3){this.w=w;this.h=h;this.r=rng(seed);this.items=[];this.cur=null;this.obj()}
  obj(sil){this.cur={sil:sil||null,s:[]};this.items.push(this.cur);return this}   // later objects sit in front of earlier ones
  line(pts,o={}){this.cur.s.push({pts,w:1.5,d:.8,k:1,wob:.7,taper:.12,clip:null,...o});return this}
  // an outline: a firm line, a second lighter pass and a faint construction line that runs past the corners
  edge(a,b,o={}){const L=Math.hypot(b[0]-a[0],b[1]-a[1]),e=(o.over??Math.min(9,L*.07))/L,x=t=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t)];
    if(o.over!==0)this.line([x(-e*1.8),x(1+e*1.8)],{...o,w:.9,d:(o.d??.8)*.32,k:0,free:1});
    this.line([x(-e*.25),x(.5),x(1+e*.25)],o);this.line([x(.03),x(.97)],{...o,d:(o.d??.8)*.5,w:1,off:.9});return this}
  poly(p,o={}){for(let i=0;i<p.length;i++)this.edge(p[i],p[(i+1)%p.length],o);return this}
  loop(p,o={}){const q=[...p,p[0],p[1],p[2]];this.line(q,{taper:.05,...o});this.line(p,{...o,d:(o.d??.8)*.45,w:1,off:1.1});return this}
  hatch(p,ang,gap,o={}){const c=Math.cos(ang),s=Math.sin(ang),R=q=>[q[0]*c+q[1]*s,-q[0]*s+q[1]*c],B=(x,y)=>[x*c-y*s,x*s+y*c],q=p.map(R);
    let lo=Infinity,hi=-Infinity;for(const v of q){lo=Math.min(lo,v[1]);hi=Math.max(hi,v[1])}
    for(let y=lo+gap*this.r();y<hi;y+=gap*(.75+this.r()*.5)){const xs=[];q.forEach((a,i)=>{const b=q[(i+1)%q.length];if((a[1]>y)!==(b[1]>y))xs.push(a[0]+(y-a[1])/(b[1]-a[1])*(b[0]-a[0]))});xs.sort((a,b)=>a-b);
      for(let i=0;i+1<xs.length;i+=2){const l=xs[i+1]-xs[i];if(l<2)continue;const j=()=>(this.r()-.5)*Math.min(5,l*.12),f=o.fade?o.fade*this.r():0;
        this.line([B(xs[i]+j(),y+j()*.2),B(xs[i+1]-l*f+j(),y+j()*.2)],{w:1.3,d:.36,k:2,wob:.5,taper:.35,...o})}}return this}
  // even, if set, presses lighter where few pixels share many strokes, so small drawings don't fill up
  // press(x,y), if set, says how hard the pencil presses at a point; strokes marked full ignore it
  build(){const out=[],r=this.r,box=p=>{let a=1/0,b=1/0,c=-1/0,d=-1/0;for(const[x,y]of p){a=Math.min(a,x);b=Math.min(b,y);c=Math.max(c,x);d=Math.max(d,y)}return[a,b,c,d]},sil=this.items.map(i=>i.sil&&{p:i.sil,b:box(i.sil)});
    this.items.forEach((it,n)=>{const front=sil.slice(n+1).filter(Boolean);
      for(const s of it.s){const P=[],off=s.off?(r()-.5)*2*s.off:0,ph=r()*99,f1=.018+r()*.012;let D=0;
        for(let i=0;i+1<s.pts.length;i++){const a=s.pts[i],b=s.pts[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(!L)continue;const nx=-(b[1]-a[1])/L,ny=(b[0]-a[0])/L;
          for(let t=0;t<L;t+=.8){const u=D+t,wb=(Math.sin(u*f1+ph)+Math.sin(u*f1*2.7+ph*2)*.45)*s.wob+off;P.push([a[0]+(b[0]-a[0])*t/L+nx*wb,a[1]+(b[1]-a[1])*t/L+ny*wb,a[2]==null?1:lerp(a[2],b[2],t/L)])}D+=L}
        const N=P.length,q=[],B=box(P),near=front.filter(({b})=>b[0]<=B[2]&&b[2]>=B[0]&&b[1]<=B[3]&&b[3]>=B[1]);P.forEach((p,i)=>{if(near.some(({p:f,b})=>p[0]>=b[0]&&p[0]<=b[2]&&p[1]>=b[1]&&p[1]<=b[3]&&inside(p,f)))return;if(s.clip&&!inside(p,s.clip))return;
          const t=i/N,e=Math.min(1,Math.min(t,1-t)/s.taper+.22),pr=s.d*e*(.86+.14*Math.sin(i*.05+ph))*p[2]*(this.press&&!s.full?this.press(p[0],p[1]):1);q.push(p[0],p[1],pr)});
        if(q.length)out.push({q,w:s.w,k:s.k})}});
    // rough lines first, then outlines, then shading, all from left to right so it looks like someone is drawing.
    // flow: finish the picture part by part, from left to right
    out.forEach((s,i)=>{s.o=(this.flow?Math.floor(s.q[0]/this.w*this.flow)*1e6:0)+s.k*1e5+Math.floor((s.q[0]/this.w)*6)*1e3+i*.001});out.sort((a,b)=>a.o-b.o);
    let t=0;out.forEach(s=>{s.at=t;t+=s.q.length/3+6});this.total=t;this.list=out;return this}
}
class Sheet{
  constructor(cv,sk){this.cv=cv;this.sk=sk.list?sk:sk.build();this.size()}
  size(){const w=this.cv.clientWidth;if(!w||w===this.cw)return;this.cw=w;const dpr=Math.min(2,devicePixelRatio||1),s=w*dpr/this.sk.w;this.cv.width=Math.round(w*dpr);this.cv.height=Math.round(this.sk.h*s);this.s=s;this.g=this.cv.getContext('2d');this.i=0;this.j=0;const p=this.p||0;this.p=0;this.to(p)}
  to(p){p=Math.min(1,p);if(p<=this.p)return;this.p=p;const T=p*this.sk.total,L=this.sk.list,g=this.g,s=this.s,R=Math.random;
    for(;this.i<L.length;this.i++,this.j=0){const k=L[this.i];if(k.at>T)return;const n=Math.min(k.q.length/3,Math.ceil(T-k.at)),W=Math.max(.8,k.w*Math.sqrt(s)),dots=Math.max(2,Math.round(W*1.6*Math.max(1,s*.8))),soft=this.sk.even?Math.min(1,Math.pow(s/1.3,this.sk.even)):1;
      for(;this.j<n;this.j++){if(s<1&&R()>s*1.2)continue;const x=k.q[this.j*3]*s,y=k.q[this.j*3+1]*s,pr=k.q[this.j*3+2];
        for(let m=0;m<dots;m++){const a=R()*TAU,d=Math.sqrt(R())*W*.75,X=x+Math.cos(a)*d+(R()-.5)*s*.5,Y=y+Math.sin(a)*d+(R()-.5)*s*.5,z=TOOTH[((Y|0)&255)*256+((X|0)&255)],al=(pr*1.45-z*.62);
          if(al>.03){g.globalAlpha=Math.min(.85,al*.8)*soft;g.fillRect(X|0,Y|0,1,1)}}}
      if(this.j<k.q.length/3)return}}
}
