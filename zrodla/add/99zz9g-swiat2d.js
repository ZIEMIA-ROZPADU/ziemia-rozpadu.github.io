/* ================= v121: BUDYNKI, DRZEWA I PLAC W WIDOKU Z GÓRY =================
   Tylko wygląd w 2D. Kolizje, zasięg wzroku i zapis się nie zmieniają.
   A. Mury (g2Wall): tynk odpadający do cegły, dziury w betonie, gzymsy, wyrwy w koronie. Dane budynków: bud22().
   B. Resztki dachów nad wnętrzami. Pole z dachem jest zasłonięte tylko wtedy, gdy gracz go nie widzi; po wejściu dach znika (BD22.al).
   C. Drzewa: gat22(x,y) → 0 martwe (stary rysunek), 1 brzoza, 2 sosna, 3 liściaste, 4 złamane. Kołyszą się na wietrze. Do tego krzaki i powalone pnie (ozdoby, nie blokują).
   D. Beton: pęknięte płyty, trawa w szczelinach, plamy oleju. Na placu Zajezdni koleiny i kałuże z odbiciami.
   „Detale: Niskie” wyłącza kołysanie, krzaki, ozdoby betonu i odbicia. */
const SPR22=new Map();
function spr22(key,w,h,ax,ay,fn,ink){let o=SPR22.get(key);if(o)return o;const S=Math.min(2.6,SX_S()),c=document.createElement('canvas');c.width=Math.ceil(w*S);c.height=Math.ceil(h*S);const g=c.getContext('2d');g.scale(S,S);g.translate(ax,ay);fn(g,S);
  if(ink){try{sxPaint(c,S)}catch(e){}sxInk({cv:c,w})}o={c,d:null,w,h,ax,ay};SPR22.set(key,o);return o}
const ciem22=o=>{if(!o.d){const c=document.createElement('canvas');c.width=o.c.width;c.height=o.c.height;const g=c.getContext('2d');g.drawImage(o.c,0,0);g.globalCompositeOperation='source-atop';g.fillStyle=`rgba(9,8,9,${G2F})`;g.fillRect(0,0,c.width,c.height);o.d=c}return o.d};
const put22=(c,o,x,y,dim)=>c.drawImage(dim?ciem22(o):o.c,x-o.ax,y-o.ay,o.w,o.h);
const MUR22={brick:1,concrete:1,prison:1},pelny22=w=>!!w&&MUR22[w.t]===1&&w.h>=WH*.9&&w.h<=WH;

/* ---------- dane budynków, liczone raz na świat ---------- */
const BD22={gen:-1,w:null,id:null,dach:null,al:null,n:0,t:0,mur:new Map()};
function bud22(){
  if(BD22.gen===WORLD_GEN&&BD22.w===walls)return BD22;BD22.gen=WORLD_GEN;BD22.w=walls;BD22.mur=new Map();const id=BD22.id=new Uint16Array(N),da=BD22.dach=new Uint8Array(N);BD22.al=new Float32Array(N).fill(1);let n=0;if(!g2Surf()){BD22.n=0;return BD22}
  const we=(x,y)=>{const i=idx(x,y);if(walls[i]||!IMM_IN[ground[i]])return false;let k=0;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])for(let j=1;j<=9;j++){const X=x+a*j,Y=y+b*j;if(!inb(X,Y))break;const w=walls[idx(X,Y)];if(w){if(MUR22[w.t])k++;break}}return k>=3};
  const E=new Uint8Array(N);for(let y=1;y<GY1-1;y++)for(let x=GX0+1;x<GX1-1;x++)if(we(x,y))E[idx(x,y)]=1;
  for(let y=1;y<GY1-1;y++)for(let x=GX0+1;x<GX1-1;x++){const i=idx(x,y);if(!E[i]||id[i])continue;n++;const Z=[[x,y]];id[i]=n;for(let q=0;q<Z.length;q++){const[a,b]=Z[q];for(const[u,v]of[[1,0],[-1,0],[0,1],[0,-1]]){const j=idx(a+u,b+v);if(E[j]&&!id[j]){id[j]=n;Z.push([a+u,b+v])}}}
    if(Z.length<4)continue;for(const[a,b]of Z){const j=idx(a,b),p=props[j];if(containers[j]||p&&(p.u3||p.cont||p.tall||SX_WYS22.has(p.type)))continue;let m=0,t=null;for(let v=-1;v<=1;v++)for(let u=-1;u<=1;u++){const w=walls[idx(a+u,b+v)];if(pelny22(w)){m++;t=w.t}}const f=fnoise(a/2.4,b/2.4,2211);if(f>(m?.47:.68))da[j]=t==='brick'?1:t==='prison'?3:2}}
  // pojedyncze skrawki bez oparcia o mur spadły dawno temu
  for(let y=1;y<GY1-1;y++)for(let x=GX0+1;x<GX1-1;x++){const i=idx(x,y);if(da[i]&&![[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>da[idx(x+a,y+b)]||pelny22(walls[idx(x+a,y+b)])))da[i]=0}
  BD22.n=n;return BD22}
const SX_WYS22=new Set(['tank','mast','tower','gasholder','door','lamp','stall','schodyG','schodyD','schodyW','drabina','wlaz','terminal','fire','swieca','kociol']);
/* mur: b = obniżona korona (0 = cały), k = kolor tynku, q = ile go zostało */
function mur22(w,x,y){const B=bud22(),i=idx(x,y);let m=B.mur.get(i);if(m)return m;let id=0;for(let v=-1;v<=1&&!id;v++)for(let u=-1;u<=1&&!id;u++)if(inb(x+u,y+v))id=B.id[idx(x+u,y+v)];
  const f=a2Flags(x,y),h=id?tileHash(id*7+3,id*13+5):tileHash(x>>3,y>>3),zaj=ptZajezdnia(x,y);m={b:0,W:null,k:h%3,q:id?1+((h>>>4)%3):0,gz:id&&(h>>>7)%3>0?1:0};
  if(!zaj&&!(f&3)&&!(x>GX0&&[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>inb(x+a,y+b)&&props[idx(x+a,y+b)]&&props[idx(x+a,y+b)].type==='door'))&&!g2WallDeco(x,y,w).length){const n=fnoise(x/2.1,y/2.1,2207);if(n<.31){m.b=n<.2?30:36;m.W=Object.assign({},w,{h:m.b});delete m.W._lo;delete m.W._d}}
  B.mur.set(i,m);return m}

/* ---------- A. tynk i ubytki ---------- */
let TY22=null;
function tynk22(t,s,k,q,ok,gz){return spr22(['ty',t[0],s,k.join('-'),q,ok,gz].join(),66,66,33,48,(G)=>{
  if(!TY22)TY22=[sxNo(4,2231),sxNo(11,2232),sxNo(34,2233)];const[A,B,C]=TY22,W=64,H=92,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),I=g.createImageData(W,H),d=I.data,[ti,kl]=k,brick=t==='brick',cie=s?.6:1;
  const P=[[186,170,140],[156,162,142],[182,146,112]][kl],th=[.9,.62,.52,.43][q],ma=(X,Y)=>{const u=(ti*W+X)/(W*4),v=Y/H,z=1-v;let n=A(u,v*.7)*.52+B(u,v)*.33+C(u,v)*.15;n-=z<.24?(.24-z)*.9:0;n-=z>.93?.05:0;return n};
  for(let Y=0;Y<H;Y++)for(let X=0;X<W;X++){const uu=X/2,z=(H-Y)/2,j=(Y*W+X)*4;if(ok&&uu>5.6&&uu<26.4&&z>11&&z<41)continue;const n=ma(X,Y),gr=C(X/W*1.7+.3,Y/H*1.3);
    if(brick){if(n<=th){if(ma(X-2,Y-2)>th&&ma(X,Y-2)>th){d[j]=d[j+1]=d[j+2]=8;d[j+3]=110}continue}const br=n<th+.022?1.16:1,zc=(.84+gr*.26)*br*cie*(z<9?.72+z*.031:1)*(1-.14*Math.max(0,B((ti*W+X)/(W*4),.3)-.55)*2);d[j]=P[0]*zc;d[j+1]=P[1]*zc;d[j+2]=P[2]*zc;d[j+3]=255}
    else{const w0=q>1?.36:.31;if(n>=w0){if(n<w0+.02){d[j]=d[j+1]=d[j+2]=230*cie;d[j+3]=60}continue}const R=Math.floor(z/4.4),fx=((X/2+ti*32+(R&1)*5.5)%11)/11,fz=(z/4.4)%1,fu=fx<.09||fz<.16,zc=(.72+gr*.5)*cie*(ma(X-2,Y-3)>=w0?.55:1);const L=fu?[92,84,74]:[132,70,52];d[j]=L[0]*zc;d[j+1]=L[1]*zc;d[j+2]=L[2]*zc;d[j+3]=255}}
  g.putImageData(I,0,0);G.save();if(s)G.transform(1,-.5,0,1,0,16);else G.transform(1,.5,0,1,-32,0);G.drawImage(c,0,-46,32,46);
  if(gz){const R=mulberry32(ti*31+kl*7+s+gz);let u=0;while(u<32){const l=5+R()*9;if(R()<.8){const L=Math.min(l,32-u);G.fillStyle=s?'#6e6354':'#b0a288';G.fillRect(u,-45,L,3.4);G.fillStyle=s?'#8a7d68':'#d2c4a6';G.fillRect(u,-45,L,.9);G.fillStyle='rgba(12,8,5,.5)';G.fillRect(u,-41.6,L,1.2)}u+=l}}
  G.restore()})}
{const _g=g2Wall;g2Wall=function(w,o,occl){if(!g2Surf()||!pelny22(w)||SX.off||SX.fail)return _g.apply(this,arguments);const m=mur22(w,o.x,o.y);if(m.b)return _g.call(this,m.W,o,occl);const r=_g.apply(this,arguments);
  const f=a2Flags(o.x,o.y);if(!(f&12)||w.t==='prison'&&!m.gz)return r;const i=idx(o.x,o.y),fo=G2.fog?G2.fog[i]:o.vis?0:G2F,al=occl?.3:1;
  for(const s of[0,1]){if(!(f&(s?8:4)))continue;const e=tynk22(w.t,s,[(s?-o.y:o.x)&3,m.k],m.q,f&(s?2:1)?1:0,m.gz);ctx.globalAlpha=al;if(fo<=.02)put22(ctx,e,o.sx,o.sy,false);else{put22(ctx,e,o.sx,o.sy,true);const k=1-fo/G2F;if(k>.03){ctx.globalAlpha=al*Math.min(1,k);put22(ctx,e,o.sx,o.sy,false)}}}
  ctx.globalAlpha=1;return r}}

/* ---------- B. resztki dachów ---------- */
function dach22(t,nb,v){return spr22(['da',t,nb,v].join(),92,70,46,34,(g)=>{const R=mulberry32(t*911+nb*37+v*5+1),K=[[0,-16],[32,0],[0,16],[-32,0]],P=[];
  for(let e=0;e<4;e++){const a=K[e],b=K[(e+1)%4];P.push([a[0]*1.02,a[1]*1.02]);if(nb&(1<<e))continue;for(let k=1;k<6;k++){const q=k/6+(R()-.5)*.08,X=a[0]+(b[0]-a[0])*q,Y=a[1]+(b[1]-a[1])*q,in_=.06+R()*.34;P.push([X*(1-in_),Y*(1-in_)])}}
  const kol=t===1?'#4a3d34':t===2?'#77736a':'#6a665c';
  // belki wystające z oderwanego brzegu
  for(let e=0;e<4;e++){if(nb&(1<<e))continue;const a=K[e],b=K[(e+1)%4],n=t===1?3:4;for(let k=0;k<n;k++){const q=(k+.5)/n,X=(a[0]+(b[0]-a[0])*q),Y=(a[1]+(b[1]-a[1])*q),l=.72+R()*.42;g.lineCap='round';g.strokeStyle='#15100c';g.lineWidth=t===1?4.4:2.2;g.beginPath();g.moveTo(X*.3,Y*.3+3);g.lineTo(X*l,Y*l+3+(t===1?0:R()*4));g.stroke();g.strokeStyle=t===1?'#7a5c3c':'#8a4a2c';g.lineWidth=t===1?2.8:1;g.stroke()}}
  poly(g,P.map(p=>[p[0],p[1]+4.5]),'#15100c','#15100c',1.6);poly(g,P.map(p=>[p[0],p[1]+3.4]),shade(kol,-.22));g.save();poly(g,P,kol);g.clip();
  if(t===1){for(let k=-9;k<10;k++){g.strokeStyle=k%2?'rgba(0,0,0,.26)':'rgba(255,230,195,.10)';g.lineWidth=1.1;g.beginPath();g.moveTo(-34+k*7,-17+k*3.5+R());g.lineTo(34+k*7,17+k*3.5+R());g.stroke()}for(let k=0;k<4;k++){const a=(R()-.5)*44,b=(R()-.5)*18,s=5+R()*8;poly(g,[[a-s,b],[a,b-s*.5],[a+s,b],[a,b+s*.5]],R()<.5?'#5e4a3a':'#39302a')}}
  else{for(let k=0;k<60;k++){g.globalAlpha=.25+R()*.35;g.fillStyle=shade(kol,[-.22,-.1,.1,.18][(R()*4)|0]);g.fillRect((R()-.5)*62,(R()-.5)*32,1+R()*2,1)}g.globalAlpha=1;for(let k=0;k<2;k++){let a=(R()-.5)*30,b=(R()-.5)*14;g.strokeStyle='rgba(16,11,8,.55)';g.lineWidth=.9;g.beginPath();g.moveTo(a,b);for(let j=0;j<5;j++){a+=(R()-.45)*10;b+=(R()-.5)*7;g.lineTo(a,b)}g.stroke()}}
  if(v&1){g.globalAlpha=.5;for(let k=0;k<7;k++)ell(g,(R()-.5)*50,(R()-.5)*22,3+R()*6,1.6+R()*2.6,['#5e6a34','#6e7440','#7a7a48'][(R()*3)|0]);g.globalAlpha=1}
  g.restore();poly(g,P,null,'rgba(21,16,12,.75)',1)})}
/* ---------- C. drzewa ---------- */
function gat22(x,y){const h=tileHash(x*5+7,y*3+1),z=fnoise(x/9,y/9,2221),a=h%100;if(a>=93)return 4;if(z<.44)return a<66?1:a<78?3:0;if(z>.56)return a<62?2:a<72?1:0;return a<34?3:a<44?1:a<52?2:0}
function drz22(t,v){return spr22(['dr',t,v].join(),132,134,66,124,(g)=>{const R=mulberry32(t*1301+v*77+5);g.lineCap='round';g.lineJoin='round';
  const kon=(x0,y0,a,l,w0,w1,kol,wyg)=>{const n=6,P=[[x0,y0]];let x=x0,y=y0;for(let k=1;k<=n;k++){x+=Math.cos(a)*l/n;y+=Math.sin(a)*l/n;a+=wyg/n+(R()-.5)*.12;P.push([x,y])}for(let k=0;k<n;k++){g.strokeStyle=kol;g.lineWidth=w0+(w1-w0)*(k+.5)/n;g.beginPath();g.moveTo(P[k][0],P[k][1]);g.lineTo(P[k+1][0],P[k+1][1]);g.stroke()}return{P,a}};
  const lis=(X,Y,n,rx,ry,K,s0)=>{for(let k=0;k<n;k++){const a=R()*6.283,r=Math.sqrt(R());g.fillStyle=K[(R()*K.length)|0];g.beginPath();g.ellipse(X+Math.cos(a)*r*rx,Y+Math.sin(a)*r*ry,s0*(.7+R()*.7),s0*(.45+R()*.4),R()*3,0,6.283);g.fill()}};
  if(t===1){const M=kon(0,0,-1.57+(R()-.5)*.14,86+R()*16,5.4,1.6,'#c9c2b2',(R()-.5)*.2),K=['#8f8a3e','#a3913f','#77793a','#b09a4a'],G=[];
    for(let k=0;k<9;k++){const q=2+((k/9)*4.4|0),p=M.P[Math.min(6,q)],s=k%2?1:-1,b=kon(p[0],p[1]+R()*8-4,-1.57+s*(.6+R()*.5),18+R()*12-q,1.7,.5,'#a89f90',s*1.5);G.push(b.P[6],b.P[4])}
    for(const p of G)lis(p[0],p[1]+4,9+R()*6,6.5,8.5,K,1.7);lis(M.P[6][0],M.P[6][1]+4,14,7,9,K,1.7);
    for(let k=0;k<13;k++){const p=M.P[(R()*4.6)|0],o=R()*13;g.strokeStyle='#2e2822';g.lineWidth=1.1;const X=p[0]+(R()-.5)*2.4;g.beginPath();g.moveTo(X-1.3,p[1]-o);g.lineTo(X+1.2,p[1]-o+.4);g.stroke()}}
  else if(t===2){const M=kon(0,0,-1.57+(R()-.5)*.1,94+R()*16,6.2,1.8,'#7a5038',(R()-.5)*.12),K=['#3c4a2e','#4a5834','#2f3c28','#5c6238'];
    for(let k=0;k<5;k++){const p=M.P[1+(R()*2|0)],s=R()<.5?1:-1;kon(p[0],p[1]-R()*10,-1.57+s*(1.1+R()*.4),6+R()*7,1.3,.5,'#4e382a',s*.4)}
    for(let k=0;k<8;k++){const q=k/8,p=M.P[3+Math.min(3,(q*3.4)|0)],s=k%2?1:-1,l=(24-q*13)*(.8+R()*.4),b=kon(p[0],p[1]-R()*7,-1.57+s*(1.2+R()*.25),l,1.9,.7,'#5a3e2c',-s*.5);for(const e of[b.P[6],b.P[4],b.P[2]])for(let j=0;j<11;j++){const X=e[0]+(R()-.5)*13,Y=e[1]+(R()-.5)*5-1;g.strokeStyle=K[(R()*4)|0];g.lineWidth=1.25;g.beginPath();g.moveTo(X,Y);g.lineTo(X+(R()-.5)*7,Y-2-R()*3.4);g.stroke()}}
    const e=M.P[6];for(let j=0;j<22;j++){const X=e[0]+(R()-.5)*12,Y=e[1]+(R()-.3)*9;g.strokeStyle=K[(R()*4)|0];g.lineWidth=1.25;g.beginPath();g.moveTo(X,Y);g.lineTo(X+(R()-.5)*6,Y-3-R()*3);g.stroke()}}
  else if(t===3){const E=[],br=(x,y,a,l,w,n)=>{const b=kon(x,y,a,l,w,w*.62,'#4e3a2c',(R()-.5)*.4),p=b.P[6];if(n)for(let i=0;i<(n>1?3:2);i++)br(p[0],p[1],b.a+(i-(n>1?1:.5))*(.62+R()*.3),l*(.66+R()*.16),w*.6,n-1);else E.push(p)};br(0,0,-1.57+(R()-.5)*.2,27+R()*7,8,3);
    const K=['#5e6034','#74703a','#4a5030','#8a7a40','#6a5a30'];for(const p of E)if(R()<.72)lis(p[0],p[1],15,8.5,6.2,K,2.1)}
  else{const h=30+R()*24,M=kon(0,0,-1.57+(R()-.5)*.16,h,8.4,6.6,'#5a4636',(R()-.5)*.12),p=M.P[6];poly(g,[[p[0]-3.6,p[1]+3],[p[0]-3,p[1]-6-R()*5],[p[0]-1,p[1]-1],[p[0]+.8,p[1]-9-R()*6],[p[0]+2,p[1]-2],[p[0]+3.4,p[1]-5],[p[0]+3.7,p[1]+3]],'#b08a5c');const s=R()<.5?1:-1,q=M.P[3];kon(q[0],q[1],-1.57+s*.95,17+R()*8,2.8,.8,'#4e3c2e',-s*.4);
    // złamana korona leży obok
    kon(s*-7,3,s>0?3.0:.14,34+R()*8,5,1.6,'#54402f',.1);for(let k=0;k<4;k++)kon(s*-(16+k*7),2,-1.57-s*(.5+R()*.5),8+R()*7,1.6,.5,'#4a382a',.2)}
  g.fillStyle='#3e3026';for(const[a,b]of[[-4.5,1],[4.6,.8],[0,1.8]]){g.beginPath();g.ellipse(a*.8,b*.6,3.2,1.5,0,0,6.283);g.fill()}},1)}
const wiatr22=(x,y)=>REDUCED||!immHi()?0:(Math.sin(TIME*1.25+x*.9+y*.55)*.6+Math.sin(TIME*2.7+x*.4-y)*.25+.25)*(isStorm()?.075:.017+.02*(IMM.rainK||0));
{const _d=drawProp;drawProp=function(p,sx,sy,x,y,dim){if(!p||p.type!=='tree'||PCTX||SX.off||SX.fail||x==null)return _d.apply(this,arguments);const g=gat22(x,y),e=g?drz22(g,(p.seed>>>0)%4):sxProp(p,x,y);if(!e)return _d.apply(this,arguments);const c=ctx;sxSoft(c,sx,sy+1.5,25,.5);c.save();c.translate(sx,sy);c.transform(1,0,-wiatr22(x,y)*(g===4?.3:1),1,0,0);if(g)put22(c,e,0,0,dim);else sxPut(c,e,0,0,dim);c.restore()}}
{const _h=updateHover;updateHover=function(){const r=_h.apply(this,arguments);try{const T=hover&&hover.tile,t=$('#tip');if(T&&!hover.actor&&!t.hidden&&inb(T.x,T.y)&&g2Surf()){const p=props[idx(T.x,T.y)];if(p&&p.type==='tree'){const g=gat22(T.x,T.y),b=t.querySelector('b');if(b&&/^Martwe drzewo$/.test(b.textContent))b.textContent=['Martwe drzewo','Marna brzoza','Ostatnia sosna','Drzewo, które się nie poddało','Złamane drzewo'][g]}}}catch(e){}return r}}
const krz22=v=>spr22('kr'+v,54,38,27,31,g=>{const R=mulberry32(v*71+9),K=[['#565c30','#6c6c38','#444b2a','#7e7440'],['#6e5a34','#84703e','#58482c','#94824a']][v%2];for(let k=0;k<9;k++){const a=-1.57+(R()-.5)*1.9,l=10+R()*10;g.strokeStyle='#443426';g.lineWidth=1.3;g.beginPath();g.moveTo((R()-.5)*7,0);g.quadraticCurveTo(Math.cos(a)*l*.5,-l*.6,Math.cos(a)*l*1.1,Math.sin(a)*l);g.stroke()}
  for(let k=0;k<(v>3?26:88);k++){const a=R()*6.283,r=Math.sqrt(R());g.fillStyle=K[(R()*4)|0];g.beginPath();g.ellipse(Math.cos(a)*r*16,-10+Math.sin(a)*r*9,2+R()*1.6,1.3+R(),R()*3,0,6.283);g.fill()}},1);
const pien22=v=>spr22('pi'+v,104,50,52,30,g=>{const R=mulberry32(v*53+3),s=v&1?1:-1;g.lineCap='round';const L=(a,b,c,d,w,k)=>{g.strokeStyle=k;g.lineWidth=w;g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke()};L(-38,-3-s*9,34,-3+s*9,9,'#54402f');L(-38,-5.4-s*9,34,-5.4+s*9,2.6,'#7a6248');for(let k=0;k<4;k++){const q=.3+k*.18,X=-38+72*q,Y=-3-s*9+18*s*q;L(X,Y-2,X+6+R()*8,Y-9-R()*9,2,'#4a382a')}ell(g,-39,-3-s*9,4,5,'#a8845a');ell(g,-39,-3-s*9,2,2.6,'#7e5e3e');g.globalAlpha=.8;for(let k=0;k<6;k++)ell(g,-26+R()*50,-6+(R()-.5)*3+s*(R()-.5)*9,3+R()*3,1.5,['#66703a','#7a7a48'][k&1]);g.globalAlpha=1},1);

/* ---------- D. beton i plac ---------- */
const bet22=(k,v)=>spr22('be'+k+v,84,52,42,28,g=>{const R=mulberry32(v*97+k.length*13),kr=(n,l,w)=>{for(let j=0;j<n;j++){let a=(R()-.5)*20,b=(R()-.5)*9,q=R()*6.283;g.strokeStyle='rgba(18,13,10,.72)';g.lineWidth=w;g.beginPath();g.moveTo(a,b);for(let i=0;i<5;i++){q+=(R()-.5)*1.1;a+=Math.cos(q)*l;b+=Math.sin(q)*l*.5;g.lineTo(a,b)}g.stroke()}};
  g.save();g.beginPath();g.moveTo(0,-15.6);g.lineTo(31.4,0);g.lineTo(0,15.6);g.lineTo(-31.4,0);g.closePath();g.clip();
  if(k==='pek'){kr(3,6,1.2);kr(3,4,.7);const P=[],n=7,X=(R()-.5)*18,Y=(R()-.5)*7;for(let i=0;i<n;i++){const a=i/n*6.283,r=.6+R()*.6;P.push([X+Math.cos(a)*11*r,Y+Math.sin(a)*5.2*r])}poly(g,P,'#4a3a2a','rgba(16,11,8,.8)',1.1);poly(g,P.map(p=>[X+(p[0]-X)*.72,Y+(p[1]-Y)*.72+.8]),'#6a5438');for(let i=0;i<7;i++){const a=X+(R()-.5)*26,b=Y+(R()-.5)*12,s=1.4+R()*2.4;poly(g,[[a-s,b],[a,b-s*.7],[a+s,b-.2],[a+.2,b+s*.6]],'#a49c8e','rgba(16,11,8,.6)',.6)}}
  if(k==='olej'){for(let i=0;i<5;i++){const r=5+R()*8;g.globalAlpha=.34;ell(g,(R()-.5)*16,(R()-.5)*7,r,r*.48,'#120e0c')}g.globalAlpha=.16;ell(g,-3,-1.5,7,2.4,'#6a7a9a');ell(g,2,0,5,1.8,'#9a6a8a');g.globalAlpha=1}
  g.restore();
  if(k==='trawa'){for(let j=0;j<5;j++){const q=R(),kr2=R()<.5,X=kr2?-32+q*32:q*32,Y=kr2?q*16:16-q*16;for(let i=0;i<6;i++){const a=X+(R()-.5)*8,b=Y+(R()-.5)*2;g.strokeStyle=['#77793a','#8f8a48','#5c6430','#a3955a'][(R()*4)|0];g.lineWidth=1;g.beginPath();g.moveTo(a,b);g.quadraticCurveTo(a+(R()-.5)*2,b-3.4,a+(R()-.5)*6,b-4-R()*5);g.stroke()}}}});
const PLC22={gen:-1,k:[],kol:null};
function plac22(){if(PLC22.gen===WORLD_GEN)return PLC22;PLC22.gen=WORLD_GEN;PLC22.k=[];PLC22.kol=null;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(let y=0;y<GY1;y++)for(let x=GX0;x<GX1;x++)if(ground[idx(x,y)]==='concrete'&&!walls[idx(x,y)]&&ptZajezdnia(x,y)){x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y)}if(x1<x0)return PLC22;PLC22.b=[x0,y0,x1,y1];
  const wol=(x,y)=>inb(x,y)&&!walls[idx(x,y)]&&!props[idx(x,y)]&&ground[idx(x,y)]==='concrete',L=[];for(let y=y0+1;y<y1;y++)for(let x=x0+1;x<x1;x++)if([-1,0,1].every(v=>[-1,0,1].every(u=>wol(x+u,y+v))))L.push([x,y,tileHash(x*13+5,y*17+3)]);L.sort((a,b)=>a[2]-b[2]);for(const q of L)if(PLC22.k.length<5&&PLC22.k.every(p=>Math.abs(p[0]-q[0])+Math.abs(p[1]-q[1])>=5))PLC22.k.push(q);
  // brama: przerwa w płocie po wschodniej stronie; stamtąd koleiny
  let gy=null;for(let y=y0;y<y1&&gy==null;y++)if(!walls[idx(x1+1,y)]&&!walls[idx(x1+1,y+1)])gy=y+.5;if(gy!=null)PLC22.kol=[[x1+5,gy],[x1-1,gy],[x1-4.5,gy-.5],[x1-6.3,gy-2.4],[x1-6.6,gy-4.2]];else if(ptZajezdnia(33,36))PLC22.kol=[[39,36.5],[33,36.5],[28,37],[23,37.1],[17,36.5]];return PLC22}
function koleiny22(){const K=plac22().kol;if(!K)return;const T=[];for(let i=0;i<K.length-1;i++)for(let j=0;j<8;j++){const q=j/8,a=K[Math.max(0,i-1)],b=K[i],c=K[i+1],d=K[Math.min(K.length-1,i+2)],h=k=>.5*(2*b[k]+(c[k]-a[k])*q+(2*a[k]-5*b[k]+4*c[k]-d[k])*q*q+(3*b[k]-a[k]-3*c[k]+d[k])*q*q*q);T.push([h(0),h(1)])}
  ctx.save();ctx.lineJoin='round';for(const s of[-.34,.34]){const P=T.map((p,i)=>{const n=T[Math.min(T.length-1,i+1)],m=T[Math.max(0,i-1)],dx=n[0]-m[0],dy=n[1]-m[1],l=Math.hypot(dx,dy)||1;return iso(p[0]-dy/l*s,p[1]+dx/l*s)});const rys=(w,k,d)=>{ctx.strokeStyle=k;ctx.lineWidth=w;ctx.setLineDash(d||[]);ctx.beginPath();P.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.stroke()};ctx.lineCap='butt';rys(9,'rgba(40,28,18,.24)');rys(6.4,'rgba(22,15,10,.26)',[2.2,2.6])}ctx.restore()}
/* Kałuża to płytka woda w zagłębieniu bruku, a nie plama na wierzchu: pole głębokości (kilka zlanych plam + szum) daje kolejno
   wilgotny bruk, osad na brzegu i wodę, przez którą widać kostkę. Obrazek liczy się raz dla każdej kałuży. */
const KAO22=new Map(),KW22=76,KH22=42;
function kalO22(v){let o=KAO22.get(v);if(o)return o;const S=2,W=KW22*2*S,H=KH22*2*S,R=k=>tileHash(v%9973+k*31,(v>>>5)%7919+k*17)%1000/1000;
  const n1=(x,y,k)=>{const X=Math.floor(x),Y=Math.floor(y),a=x-X,b=y-Y,h=(i,j)=>tileHash((X+i+90)*13+k*7,(Y+j+90)*29+v%997)%1000/1000,u=a*a*(3-2*a),w=b*b*(3-2*b);return(h(0,0)*(1-u)+h(1,0)*u)*(1-w)+(h(0,1)*(1-u)+h(1,1)*u)*w-.5};
  const m=.78+R(1)*.3,B=[[0,0,30*m,12.5*m]];for(let k=0;k<3;k++){const a=R(k+2)*6.283,z=.55+R(k+6)*.35;B.push([Math.cos(a)*27*m,Math.sin(a)*11*m,(15+R(k+9)*10)*z*1.25,(6.5+R(k+12)*4)*z*1.25])}
  const f=(x,y)=>{let d=0;for(const b of B){const q=((x-b[0])/b[2])**2+((y-b[1])/b[3])**2;d+=Math.exp(-q*1.05)}return d+n1(x/13,y/6.5,1)*.42+n1(x/5,y/2.5,2)*.26+n1(x/2,y/1,3)*.12-.36};
  const cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d'),I=g.createImageData(W,H),D=I.data,st=(a,b,t)=>{t=Math.max(0,Math.min(1,(t-a)/(b-a)));return t*t*(3-2*t)};
  for(let py=0;py<H;py++)for(let px=0;px<W;px++){const x=px/S-KW22,y=py/S-KH22,e=st(1,.8,Math.hypot(x/KW22,y/KH22)),d=f(x,y),mok=st(-.3,.06,d)*.36*e,wo=st(.02,.13,d)*e,gl=st(.1,.75,d),os=Math.max(0,1-Math.abs(d-.015)/.07)*e;
    // woda: przy brzegu prawie przezroczysta i brunatna, w środku ciemniejsza; niebo odbija się miękką smugą
    const nb=gl*(.32+.5*st(-.35,.45,n1(x/26+y/9,y/11,4)+(-x*.004-y*.012))),aw=wo*(.36+.36*gl),r0=38+nb*92,g0=39+nb*102,b0=36+nb*106;
    let a=mok,r=26,gg=19,b=13;const mix=(R0,G0,B0,k)=>{const n=k+a*(1-k);if(n<=0)return;r=(R0*k+r*a*(1-k))/n;gg=(G0*k+gg*a*(1-k))/n;b=(B0*k+b*a*(1-k))/n;a=n};mix(r0,g0,b0,aw);mix(118,96,66,os*(.16+.2*Math.max(0,n1(x/4,y/2,6)+.3)));
    const q=(py*W+px)*4;D[q]=r;D[q+1]=gg;D[q+2]=b;D[q+3]=a*255}
  g.putImageData(I,0,0);g.scale(S,S);g.translate(KW22,KH22);
  // naniesione liście i kamyki przy brzegu
  const P=[];for(let k=0;k<44;k++){const a=k/44*6.283;let t=4;while(t<70&&f(Math.cos(a)*t,Math.sin(a)*t*.45)>.12)t+=1;P.push([Math.cos(a)*t,Math.sin(a)*t*.45,t])}
  for(let k=0;k<9;k++){const e=P[(R(k+20)*44)|0],z=.82+R(k+30)*.3,x=e[0]*z,y=e[1]*z,l=k%3;g.save();g.translate(x,y);g.rotate(R(k+40)*3.1);g.fillStyle=l?['#7a5a2c','#8e7038','#5e4a28'][k%3]:'#8a8274';g.globalAlpha=.85;g.beginPath();g.ellipse(0,0,l?1.9:1.3,l?.8:.9,0,0,6.283);g.fill();g.restore()}
  o={cv,P};KAO22.set(v,o);if(KAO22.size>12)KAO22.delete(KAO22.keys().next().value);return o}
function kaluza22(q,vis){const[x,y,v]=q,s=iso(x,y),nt=nightF(),c=ctx,O=kalO22(v);c.save();c.globalAlpha=vis?1:.5;c.drawImage(O.cv,s.x-KW22,s.y-KH22,KW22*2,KH22*2);c.beginPath();O.P.forEach((p,i)=>i?c.lineTo(s.x+p[0],s.y+p[1]):c.moveTo(s.x+p[0],s.y+p[1]));c.closePath();c.clip();if(nt>.05){c.globalAlpha=(vis?1:.5)*.22*nt;c.fillStyle='#0c1424';c.fillRect(s.x-KW22,s.y-KH22,KW22*2,KH22*2);c.globalAlpha=vis?1:.5}
  if(immHi()&&vis){const A=c.globalAlpha;
    // odbicia: to samo, co stoi za kałużą, tylko do góry nogami
    for(let b=-3;b<=1;b++)for(let a=-3;a<=1;a++){const X=x+a,Y=y+b;if(a+b>0||!inb(X,Y))continue;const p=props[idx(X,Y)];if(!p||!SX_P[p.type]||p.type==='tree')continue;const e=sxProp(p,X,Y);if(!e)continue;const z=iso(X,Y);c.save();c.translate(z.x,z.y+2);c.scale(1,-1);c.globalAlpha=A*.3;sxPut(c,e,0,0,false);c.restore()}
    for(const a of actors){if(!a.alive||a.gone||a.beast||a.giant||a.kind==='turret'||a.kind==='struct'||Math.abs(a.px-x)>2.2||Math.abs(a.py-y)>2.2||a!==player&&!seen(a)||!LOOK[a.look])continue;const z=iso(a.px,a.py);if(z.y>s.y+15)continue;const sv=SX.act;SX.act=a;c.save();c.translate(z.x,z.y);c.scale(1,-1);c.globalAlpha=A*.32;try{drawHuman(c,LOOK[a.look],{x:0,y:0,facing:immFace(a),walk:a.walk,moving:a.stepping,wamp:a.wAmp,scale:a.scale||1,weapon:weaponVis(a),noShadow:true,seed:a.seed})}catch(e){}SX.act=sv;c.restore()}
    c.globalAlpha=A;c.strokeStyle=`rgba(225,235,238,${.13-.07*nt})`;c.lineWidth=.9;for(let k=0;k<4;k++){const f=(TIME*.22+k*.27+(v%10)/10)%1,Y=s.y-11+k*6.4,X=s.x-22+((v>>k)&15)+f*14;c.globalAlpha=A*Math.sin(f*3.14);c.beginPath();c.moveTo(X,Y);c.quadraticCurveTo(X+7,Y-1.5,X+15,Y);c.stroke()}
    if(IMM.rainK>.1){c.strokeStyle='rgba(225,235,240,.5)';for(let k=0;k<5;k++){const f=(TIME*1.5+k*.21)%1,h=tileHash((TIME*1.5+k*.21|0)*7+k,v&255);c.globalAlpha=A*(1-f)*IMM.rainK;c.beginPath();c.ellipse(s.x-28+h%56,s.y-10+(h>>7)%20,1+f*7,.5+f*3,0,0,6.283);c.stroke()}}}
  c.restore()}
function kaluze22(Lx,Rx,Ty,By){for(const q of plac22().k){const s=iso(q[0],q[1]);if(s.x<Lx-50||s.x>Rx+50||s.y<Ty-30||s.y>By||!explored[idx(q[0],q[1])])continue;kaluza22(q,!!visible[idx(q[0],q[1])])}}

{const _id=immDraws;immDraws=function(draws,lights,Lx,Rx,Ty,By){const r=_id.apply(this,arguments);try{if(state.mode==='title'||!g2Surf()||SX.off||SX.fail)return r;const hi=immHi(),B=bud22(),dt=Math.min(.1,Math.max(0,TIME-BD22.t)),kr=1-Math.exp(-dt*9),F=[],C=new Set();BD22.t=TIME;if(hi)for(const c of corpses)C.add(idx(c.x,c.y));const pd=player.px+player.py,pl=player.px-player.py,cm=immClutMap();
  immTiles(Lx,Rx,Ty,By+20,(x,y,i)=>{if(!explored[i])return;const sx=(x-y)*TW/2,sy=(x+y)*TH/2,vis=!!visible[i];
    if(B.dach[i]){const a=B.al[i]+=((vis?0:1)-B.al[i])*kr;if(a>.02){const J=(u,v)=>{const j=idx(x+u,y+v);return B.dach[j]||pelny22(walls[j])},nb=(J(0,-1)?1:0)|(J(1,0)?2:0)|(J(0,1)?4:0)|(J(-1,0)?8:0),e=dach22(B.dach[i],nb,tileHash(x+31,y+7)&3),oc=player.alive&&x+y>pd-.6&&x+y-pd<=6&&Math.abs(x-y-pl)<=3.3;draws.push({d:x+y+.55,k:9,fn:()=>{ctx.globalAlpha=a*(oc?.3:1);put22(ctx,e,sx,sy-WH+1,true);ctx.globalAlpha=1}})}}
    if(!hi||walls[i]||props[i])return;const g=ground[i],h=tileHash(x*7+19,y*11+23);
    if(g==='concrete'){const q=h%100,zj=ptZajezdnia(x,y),k=q<(zj?9:7)?'pek':q<(zj?15:9)?'olej':q<(zj?30:28)?'trawa':null;if(k)F.push([bet22(k,(h>>>9)&3),sx,sy,vis])}
    else if((g==='grass'||g==='dirt')&&!cm.has(i)&&!C.has(i)&&!B.id[i]){const q=(h>>>3)%1000,kz=g==='grass'?46:13;if(q<kz){const e=krz22((h>>>13)%6);draws.push({d:x+y-.25,k:9,fn:()=>{ctx.save();ctx.translate(sx,sy+2);sxSoft(ctx,0,0,17,.4);ctx.transform(1,0,-wiatr22(x,y)*1.6,1,0,0);put22(ctx,e,0,0,!vis);ctx.restore()}})}else if(q<kz+5){const e=pien22((h>>>13)&3);draws.push({d:x+y-.3,k:9,fn:()=>{sxSoft(ctx,sx,sy+1,38,.4);put22(ctx,e,sx,sy,!vis)}})}}});
  draws.push({d:-950,k:9,fn:()=>{for(const q of F)put22(ctx,q[0],q[1],q[2],!q[3]);koleiny22();kaluze22(Lx,Rx,Ty,By)}})}catch(e){immErr('sw22',e)}return r}}
