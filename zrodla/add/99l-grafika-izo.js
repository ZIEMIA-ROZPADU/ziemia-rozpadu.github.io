/* ================= v99: GRAFIKA WIDOKU Z GÓRY =================
   • miękka mgła odkrywania zamiast kanciastych pól, jaśniejsze tereny poza wzrokiem
   • wielkoskalowe przebarwienia terenu, wędrujące cienie chmur, postrzępione plamy smoły
   • skały i urwiska rysowane jako jedna bryła: warstwy, mech, osypisko
   • korony murów z gruzem i roślinami, na murach anteny, drut, plakaty, rury, bluszcz, żarówki
   • świat nie urywa się w czerni: za krawędzią mapy teren ciągnie się dalej, a nad nim stoi martwe miasto */
const G2={fog:null,exp:null,mask:null,mctx:null,mid:null,t:0,mac:null,macG:null,cloud:null,cl:new Map(),wt:new WeakMap(),dc:new Map(),sky:null,out:[]};
const g2Surf=()=>{try{return mpLayer()===0&&immOut()}catch(e){return false}};
const G2F=.5;
/* ---- mgła odkrywania (z marginesem poza mapą) ---- */
const G2B=12,G2W=MW+2*G2B,G2H=MH+2*G2B;
function g2Fog(){
  if(!G2.mask){G2.mask=document.createElement('canvas');G2.mask.width=G2W;G2.mask.height=G2H;G2.mctx=G2.mask.getContext('2d');G2.mid=G2.mctx.createImageData(G2W,G2H);const d=G2.mid.data;for(let i=0;i<d.length;i+=4){d[i]=9;d[i+1]=8;d[i+2]=9;d[i+3]=255}}
  const fresh=G2.exp!==explored||!G2.fog;if(fresh){G2.exp=explored;G2.fog=new Float32Array(N).fill(1);G2.last=null;for(let i=3;i<G2.mid.data.length;i+=4)G2.mid.data[i]=255}
  const dt=Math.min(.1,Math.max(0,TIME-G2.t)),k=fresh?1:1-Math.exp(-dt*7),F=G2.fog,d=G2.mid.data,cA=G2.clA||0,C=G2.clD,ox=2000-(TIME*.35)%1000,oy=2000-(TIME*.2)%1000;G2.t=TIME;
  // liczone jest tylko to, co na ekranie (z zapasem); pole wchodzące w ekran od razu ma swoją docelową wartość
  const V=G2.view,vx0=Math.max(GX0,Math.floor((V[0]/(TW/2)+V[2]/(TH/2))/2)-3),vx1=Math.min(GX1-1,Math.ceil((V[1]/(TW/2)+V[3]/(TH/2))/2)+3),vy0=Math.max(0,Math.floor((V[2]/(TH/2)-V[1]/(TW/2))/2)-3),vy1=Math.min(GY1-1,Math.ceil((V[3]/(TH/2)-V[0]/(TW/2))/2)+3),L=G2.last||[1,0,1,0];
  for(let y=vy0;y<=vy1;y++)for(let x=vx0;x<=vx1;x++){const i=idx(x,y),t=!explored[i]?1:visible[i]?0:G2F;let f=F[i];if(f!==t){if(x<L[0]||x>L[1]||y<L[2]||y>L[3])f=t;else{f+=(t-f)*k;if(Math.abs(f-t)<.01)f=t}F[i]=f}
    let v=f;if(cA&&f<1){const X=(x+ox)*2.4,Y=(y+oy)*2.4,x0=X|0,y0=Y|0,a=X-x0,b=Y-y0,q=C[(y0&127)*128+(x0&127)]*(1-a)*(1-b)+C[(y0&127)*128+(x0+1&127)]*a*(1-b)+C[(y0+1&127)*128+(x0&127)]*(1-a)*b+C[(y0+1&127)*128+(x0+1&127)]*a*b;v=1-(1-f)*(1-q*cA)}d[((y+G2B)*G2W+x-WX0+G2B)*4+3]=v*255}
  G2.last=[vx0,vx1,vy0,vy1];
  // obrzeże świata: na powierzchni teren rozpływa się w mgle, we wnętrzach jest czarno
  {const rim=g2Surf()&&state.mode!=='title',bx0=Math.max(GX0-G2B,vx0-2),bx1=Math.min(GX1-1+G2B,vx1+2+G2B),by0=vy0-2-G2B,by1=Math.min(GY1-1+G2B,vy1+2+G2B);if(vx0<=GX0+2||vy0<=2||vx1>=GX1-3||vy1>=GY1-3)for(let y=Math.max(-G2B,by0);y<=by1;y++)for(let x=Math.max(GX0-G2B,bx0-G2B);x<=bx1;x++){const q=Math.max(GX0-x,-y,x-GX1+1,y-GY1+1);if(q<=0)continue;const o=((y+G2B)*G2W+x-WX0+G2B)*4+3;if(o<0||o>=d.length||x-WX0+G2B>=G2W||x-WX0+G2B<0)continue;d[o]=rim?255*(1-(1-F[idx(clamp(x,GX0,GX1-1),clamp(y,0,GY1-1))])*Math.pow(Math.max(0,1-q/G2B),1.25)):255}}
  G2.mctx.putImageData(G2.mid,0,0);
  ctx.save();ctx.transform(TW/2,TH/2,-TW/2,TH/2,0,0);ctx.imageSmoothingEnabled=true;ctx.drawImage(G2.mask,WX0-.5-G2B,-.5-G2B,G2W,G2H);ctx.restore()}
/* ---- wielkoskalowe przebarwienia ---- */
function g2Macro(){
  if(G2.mac&&G2.macG===ground&&G2.macW===WORLD_GEN)return G2.mac;G2.macG=ground;G2.macW=WORLD_GEN;const S=2,c=document.createElement('canvas');const W0=GX1-GX0;c.width=W0*S;c.height=GY1*S;const g=c.getContext('2d'),im=g.createImageData(W0*S,GY1*S),d=im.data;
  for(let y=0;y<GY1*S;y++)for(let x=0;x<W0*S;x++){const i=(y*W0*S+x)*4,tx=x/S+GX0,ty=y/S,fx=Math.floor(tx),t=ground[idx(fx,ty|0)];
    if(t==='water'){let e=0;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=fx+a,Y=(ty|0)+b;if(inb(X,Y)&&ground[idx(X,Y)]==='water')e++}d[i]=6;d[i+1]=22;d[i+2]=30;d[i+3]=e===4?120:26;continue}
    const n=fnoise(tx/7.5,ty/7.5,811)*.65+fnoise(tx/2.6,ty/2.6,812)*.35,m=IMM_IN[t]?.35:1;
    if(n<.5){d[i]=26;d[i+1]=16;d[i+2]=12;d[i+3]=(.5-n)*2*92*m}else{d[i]=255;d[i+1]=214;d[i+2]=150;d[i+3]=(n-.5)*2*44*m}}
  g.putImageData(im,0,0);return G2.mac=c}
// cienie chmur liczone w tej samej małej mapie co mgła — prawie nic nie kosztują
function g2Clouds(){G2.clA=0;const S=immSun();if(!S||!immHi())return;G2.clA=Math.min(1,S.al*2.6);
  if(!G2.cloud){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),R=mulberry32(5);for(let k=0;k<34;k++){const x=R()*128,y=R()*128,r=12+R()*22;for(const ox of[-128,0,128])for(const oy of[-128,0,128]){const q=g.createRadialGradient(x+ox,y+oy,0,x+ox,y+oy,r);q.addColorStop(0,'rgba(10,14,30,.2)');q.addColorStop(1,'rgba(10,14,30,0)');g.fillStyle=q;g.fillRect(x+ox-r,y+oy-r,r*2,r*2)}}G2.cloud=c;const I=g.getImageData(0,0,128,128).data;G2.clD=new Float32Array(16384);for(let i=0;i<16384;i++)G2.clD[i]=I[i*4+3]/255}
}
/* ---- smoła i skażenie też mają postrzępione brzegi; łaty jasne, ciemność robi mgła ---- */
Object.assign(NAT_PRI,{tar:7,rad:6.5,plesn:6.2});
{const _di=detInit;detInit=function(){if(DET.ready)return;_di.apply(this,arguments);for(const t of['tar','rad','plesn'])if(GPAL[t]){DET.fr[t]=[];for(let v=0;v<5;v++)DET.fr[t].push(makeFringe(t,v))}for(const t in DET.fr)DET.frD[t]=DET.fr[t];for(const k in DET.dec)DET.decD[k]=DET.dec[k]}}
{const _p=immPudInit;immPudInit=function(){_p.apply(this,arguments);IMM.pudD=IMM.pud}}
{const _dd=detDraw2D;detDraw2D=function(Lx,Rx,Ty,By){_dd.apply(this,arguments);try{
  ctx.save();ctx.transform(TW/2,TH/2,-TW/2,TH/2,0,0);ctx.imageSmoothingEnabled=true;ctx.drawImage(g2Macro(),GX0-.5,-.5,GX1-GX0,GY1);ctx.restore();
  G2.clA=0;if(g2Surf())g2Clouds();if(typeof loreFlat==='function')loreFlat(Lx,Rx,Ty,By);G2.view=[Lx,Rx,Ty,By];g2Fog();g2Skyline(Lx,Rx,Ty,By)}catch(e){immErr('g2',e)}}}

/* ---- za krawędzią mapy ---- */
function g2SkyInit(){const mk=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w*2;c.height=h*2;const g=c.getContext('2d');g.scale(2,2);fn(g,w,h);
    g.globalCompositeOperation='source-atop';const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'rgba(58,44,34,.34)');q.addColorStop(1,'rgba(18,14,11,.86)');g.fillStyle=q;g.fillRect(0,0,w,h);return{c,w,h}};
  const blok=(s,fl,hole)=>mk(130,60+fl*15,(g,w,h)=>{const R=mulberry32(s),X=w/2,Y=h-26,H=fl*15;poly(g,[[X-56,Y-4],[X,Y+24],[X,Y+24-H],[X-56,Y-4-H]],'#5a4c40');poly(g,[[X,Y+24],[X+34,Y+7],[X+34,Y+7-H],[X,Y+24-H]],'#3a3029');poly(g,[[X-56,Y-4-H],[X,Y+24-H],[X+34,Y+7-H],[X-22,Y-21-H]],'#6b5b4c');
      for(let f=0;f<fl;f++)for(let k=0;k<6;k++){if(R()<.08)continue;const x=X-52+k*9,y=Y-1+k*4.5-H+f*15+5;poly(g,[[x,y],[x+5.4,y+2.7],[x+5.4,y+9.7],[x,y+7]],R()<.03?'#c98a3a':R()<.3?'#17120f':'#2a221d')}
      for(let f=0;f<fl;f++)for(let k=0;k<3;k++){const x=X+4+k*10,y=Y+20-k*5-H+f*15+6;poly(g,[[x,y],[x+5,y-2.5],[x+5,y+4],[x,y+6.5]],'#17120f')}
      for(let f=1;f<fl;f++){g.strokeStyle='rgba(20,14,10,.4)';g.lineWidth=.8;g.beginPath();g.moveTo(X-56,Y-4-H+f*15);g.lineTo(X,Y+24-H+f*15);g.lineTo(X+34,Y+7-H+f*15);g.stroke()}
      if(hole){g.globalCompositeOperation='destination-out';const p=[[X+40,-10]];let x=X-30;p.push([x,-10]);for(let k=0;k<7;k++){p.push([x,20+R()*H*.35]);x+=11}p.push([X+40,H*.3]);poly(g,p,'#000');g.globalCompositeOperation='source-over'}});
  const chim=mk(50,210,(g,w,h)=>{poly(g,[[16,h-12],[34,h-12],[30,14],[20,14]],'#5e4a3e');poly(g,[[27,h-12],[34,h-12],[30,14],[26,14]],'#3a2d26');for(const y of[24,46,68]){poly(g,[[19.6,y],[30.6,y],[31,y+11],[19.2,y+11]],'#7a3a2a')}ell(g,25,14,5,2,'#1a1310')});
  const pyl=mk(90,170,(g,w,h)=>{g.strokeStyle='#4a4038';g.lineWidth=1.8;const L=(a,b,c,d)=>{g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke()};L(28,h-10,42,10);L(62,h-10,48,10);for(let k=0;k<9;k++){const y=h-10-k*17,q=k/9.5;L(28+14*q,y,62-14*(q+.1),y-17);L(62-14*q,y,28+14*(q+.1),y-17)}for(const y of[28,48,68]){L(14,y,76,y);L(14,y,45,y-9);L(76,y,45,y-9);g.fillStyle='#4a4038';g.fillRect(13,y,2,7);g.fillRect(75,y,2,7)}});
  const las=s=>mk(150,70,(g,w,h)=>{const R=mulberry32(s);for(let k=0;k<17;k++){const x=8+R()*134,y=h-6-R()*16,H=22+R()*30;g.strokeStyle='#2b221b';g.lineWidth=1.6;g.beginPath();g.moveTo(x,y);g.lineTo(x+(R()-.5)*4,y-H);g.stroke();if(R()<.65)for(let j=0;j<5;j++)poly(g,[[x-9+j*1.5,y-H*.25-j*H*.15],[x+9-j*1.5,y-H*.25-j*H*.15],[x,y-H*.25-j*H*.15-H*.24]],['#3a3a26','#33331f','#42402a'][(R()*3)|0]);else{g.lineWidth=.9;for(let j=0;j<5;j++){g.beginPath();g.moveTo(x,y-H*(.4+j*.12));g.lineTo(x+(R()-.5)*18,y-H*(.55+j*.12));g.stroke()}}}});
  const kos=mk(110,170,(g,w,h)=>{const Y=h-20;poly(g,[[30,Y],[58,Y+13],[58,Y-46],[30,Y-60]],'#5e5044');poly(g,[[58,Y+13],[94,Y-5],[94,Y-50],[58,Y-46]],'#3c322a');poly(g,[[36,Y-50],[52,Y-43],[52,Y-100],[36,Y-108]],'#66574a');poly(g,[[52,Y-43],[62,Y-48],[62,Y-104],[52,Y-100]],'#41372e');poly(g,[[34,Y-107],[52,Y-98],[64,Y-104],[49,Y-140]],'#3a2a24');g.strokeStyle='#2a201a';g.lineWidth=1.6;g.beginPath();g.moveTo(49,Y-140);g.lineTo(49,Y-150);g.moveTo(45,Y-146);g.lineTo(53,Y-147);g.stroke();ell(g,44,Y-80,3.4,4.6,'#c8bca4');poly(g,[[41,Y-26],[49,Y-22],[49,Y+2],[41,Y-2]],'#17110e')});
  return[blok(11,9),blok(12,11,1),chim,las(3),pyl,blok(13,6,1),las(8),kos,las(14)]}
function g2Beyond(Lx,Rx,Ty,By){immTiles(Lx,Rx,Ty,By,(x,y,i)=>{if(explored[i]||!GC[ground[i]])return;for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++)if(inb(x+a,y+b)&&explored[idx(x+a,y+b)]){ctx.drawImage(sxTile(ground[i],x,y,gvar[i]),(x-y)*TW/2-TW/2-1,(x+y)*TH/2-TH/2-1,TW+2,TH+2);return}});
  if(!g2Surf()||state.mode==='title')return;if(!G2.sky)G2.sky=g2SkyInit();const F=G2.fog,B=12,put=(x,y)=>{const i=idx(clamp(x,GX0,GX1-1),clamp(y,0,GY1-1));return explored[i]?1-(F?Math.min(1,F[i]):0)*.7:0};
  const s0=Math.floor(Ty/(TH/2))-1,s1=Math.ceil(By/(TH/2))+1,d0=Math.floor(Lx/(TW/2))-1,d1=Math.ceil(Rx/(TW/2))+1;
  if((s0+d0)/2>=GX0&&(s0-d1)/2>=0&&(s1+d1)/2<GX1&&(s1-d0)/2<GY1)return;
  const E=[];for(let s=s0;s<=s1;s++)for(let d=d0;d<=d1;d++){if((s+d)&1)continue;const x=(s+d)>>1,y=(s-d)>>1;if(x>=GX0&&y>=0&&x<GX1&&y<GY1)continue;const q=Math.max(GX0-x,-y,x-GX1+1,y-GY1+1);if(q>=B)continue;if(!put(x,y))continue;
    const h=tileHash(x+300,y+300);ctx.drawImage(sxTile('dirt',x+800,y+800,h&3),d*TW/2-TW/2-1,s*TH/2-TH/2-1,TW+2,TH+2);if(!DET.ready)continue;const n=fnoise(x/4+50,y/4+50,77);E.push(n>.58?'grass':n<.36?'sand':'',d*TW/2,s*TH/2,h)}
  for(let k=0;k<E.length;k+=4){const t=E[k],X=E[k+1],Y=E[k+2],h=E[k+3];if(t)for(let j=0;j<4;j++)ctx.drawImage(DET.fr[t][(h>>>(j*3))%5],X-40+j*9+((h>>>j)&7),Y-24+((h>>>(j*4))&15),62,36);if(h%5===0)ctx.drawImage(DET.dec[t==='grass'?'tuft':'stones'][h>>>4&3],X-12,Y-13,24,20)}
}
function g2Skyline(Lx,Rx,Ty,By){if(!g2Surf()||state.mode==='title')return;if(!G2.sky)G2.sky=g2SkyInit();const F=G2.fog,put=(x,y)=>{const i=idx(clamp(x,GX0,GX1-1),clamp(y,0,GY1-1));return explored[i]?1-F[i]*.75:0};
  const L=[];for(let k=-1;k<(GX1-GX0)/5;k++){const h=tileHash(k+41,7);L.push([GX0+k*5+(h%4),-3-((h>>>5)%5),h])}for(let k=-1;k<GY1/5;k++){const h=tileHash(k+97,13);L.push([GX0-3-((h>>>5)%5),k*5+(h%4),h])}L.sort((a,b)=>a[0]+a[1]-b[0]-b[1]);
  for(const[x,y,h]of L){const e=iso(x,y),S=G2.sky[(h>>>9)%G2.sky.length];if(e.x+S.w<Lx||e.x-S.w>Rx||e.y<Ty||e.y-S.h>By)continue;const a=put(x,y);if(a<=0)continue;ctx.globalAlpha=a*(1-Math.max(GX0-x,-y)/14);ctx.drawImage(S.c,e.x-S.w/2,e.y-S.h+10,S.w,S.h)}ctx.globalAlpha=1}

/* ---- urwiska ---- */
function g2CliffImg(w,x,y,dark){
  const is=(a,b)=>inb(a,b)?!!(walls[idx(a,b)]&&walls[idx(a,b)].t===w.t&&(w.nh==null||walls[idx(a,b)].nh==null||walls[idx(a,b)].nh>=w.nh-8)):true,h0=w.t==='rock'?WH-6:Math.min(58,w.h),h=w.nh!=null?clamp(Math.round(w.nh/16)*16,32,112):clamp(Math.round((h0+(fnoise(x/4.2,y/4.2,641)-.5)*22)/5)*5,24,62);
  const fl=(is(x,y+1)?0:1)|(is(x+1,y)?0:2)|(is(x-1,y)?0:4)|(is(x,y-1)?0:8),v=tileHash(x+9,y+3)&3,moss=w.t==='rock'?0:clamp(Math.floor(fnoise(x/5,y/5,642)*4),0,3),tn=clamp(Math.floor(fnoise(x/6,y/6,643)*4),0,3),key=[w.t[0],h,fl,v,moss,tn,dark?1:0].join();let c=G2.cl.get(key);if(c)return c;
  if(dark){const b=g2CliffImg(w,x,y,false);c=document.createElement('canvas');c.width=b.width;c.height=b.height;const g=c.getContext('2d');g.drawImage(b,0,0);g.globalCompositeOperation='source-atop';g.fillStyle=`rgba(9,8,9,${G2F})`;g.fillRect(0,0,c.width,c.height);c._h=h;G2.cl.set(key,c);return c}
  const S=2;c=document.createElement('canvas');c.width=(TW+10)*S;c.height=(TH+h+18)*S;c._h=h;const g=c.getContext('2d');g.scale(S,S);const cx=TW/2+5,cy=h+10+TH/2,R=mulberry32(v*77+h*3+moss*11+5),rk=w.t==='rock';
  const base=rk?['#5d564e','#59524a','#625a51','#554e47'][tn]:['#7d6e5a','#74664f','#857661','#6d6150'][tn],L=[cx-TW/2,cy],B=[cx,cy+TH/2],Rt=[cx+TW/2,cy],T=[cx,cy-TH/2];
  const face=(a,b,col,open)=>{g.save();poly(g,[[a[0]-.4,a[1]+.4],[b[0]+.4,b[1]+.4],[b[0]+.4,b[1]-h],[a[0]-.4,a[1]-h]],col);g.clip();const P=(t,z)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-z];
    for(let z=3;z<h;z+=4+R()*5){const k=R();g.fillStyle=k<.5?shade(col,-.13):shade(col,.1);g.globalAlpha=.5;const th=1.5+R()*3;g.beginPath();for(let q=0;q<=6;q++){const p=P(q/6,z+(R()-.5)*2.4);q?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])}for(let q=6;q>=0;q--){const p=P(q/6,z+th+(R()-.5)*1.6);g.lineTo(p[0],p[1])}g.fill()}g.globalAlpha=1;
    for(let k=0;k<3;k++){let p=P(R(),h*(.5+R()*.5));g.strokeStyle='rgba(18,12,8,.6)';g.lineWidth=.6+R()*.9;g.beginPath();g.moveTo(p[0],p[1]);for(let j=0;j<5;j++){p=[p[0]+(R()-.5)*5,p[1]+3+R()*5];g.lineTo(p[0],p[1])}g.stroke()}
    for(let k=0;k<5;k++){const p=P(R(),R()*h),s=2+R()*4;poly(g,[[p[0]-s,p[1]],[p[0]-s*.3,p[1]-s*.9],[p[0]+s*.8,p[1]-s*.5],[p[0]+s*.6,p[1]+s*.5]],shade(col,R()<.5?.09:-.1))}
    const q=g.createLinearGradient(0,a[1]-h,0,Math.max(a[1],b[1])+4);q.addColorStop(0,'rgba(255,226,180,.12)');q.addColorStop(.35,'rgba(0,0,0,0)');q.addColorStop(1,'rgba(8,5,3,.55)');g.fillStyle=q;g.fillRect(0,0,TW+10,TH+h+18);g.restore()};
  if(fl&1)face(L,B,shade(base,-.12));if(fl&2)face(B,Rt,shade(base,-.4));
  const up=p=>[p[0],p[1]-h],top=[up([T[0],T[1]-.7]),up([Rt[0]+.8,Rt[1]]),up([B[0],B[1]+.7]),up([L[0]-.8,L[1]])];g.save();poly(g,top,base);g.clip();
  for(let k=0;k<7;k++){g.globalAlpha=.22;ell(g,cx+(R()-.5)*TW,cy-h+(R()-.5)*TH,7+R()*12,3+R()*5,R()<.5?shade(base,-.18):shade(base,.12))}g.globalAlpha=1;
  for(let k=0;k<70;k++){g.globalAlpha=.3+R()*.4;g.fillStyle=shade(base,[-.2,-.1,.1,.18][(R()*4)|0]);g.fillRect(cx+(R()-.5)*TW,cy-h+(R()-.5)*TH,1+R()*1.6,1)}g.globalAlpha=1;
  for(let k=0;k<2;k++){let X=cx+(R()-.5)*30,Y=cy-h+(R()-.5)*14;g.strokeStyle='rgba(24,16,10,.45)';g.lineWidth=.8;g.beginPath();g.moveTo(X,Y);for(let j=0;j<4;j++){X+=(R()-.4)*9;Y+=(R()-.5)*6;g.lineTo(X,Y)}g.stroke()}
  if(moss)for(let k=0;k<moss*4;k++){g.globalAlpha=.42;ell(g,cx+(R()-.5)*TW*.95,cy-h+(R()-.5)*TH*.95,4+R()*8,2+R()*3.4,['#6a7038','#5a6230','#7a7a42'][(R()*3)|0])}g.globalAlpha=1;g.restore();
  const rim=(a,b,col,lw)=>{g.strokeStyle=col;g.lineWidth=lw;g.beginPath();const n=6;for(let k=0;k<=n;k++){const X=a[0]+(b[0]-a[0])*k/n,Y=a[1]+(b[1]-a[1])*k/n+(k&&k<n?(R()-.5)*1.8:0);k?g.lineTo(X,Y):g.moveTo(X,Y)}g.stroke()};
  if(fl&1)rim(up(L),up(B),shade(base,.24),1.6);if(fl&2)rim(up(B),up(Rt),shade(base,.12),1.4);if(fl&4)rim(up(T),up(L),'rgba(20,14,10,.4)',1);if(fl&8)rim(up(T),up(Rt),'rgba(20,14,10,.4)',1);
  if(moss>1)for(let k=0;k<moss*4;k++){const e=(fl&1)&&R()<.5,t=R(),X=e?up(L)[0]+t*TW/2:cx+(R()-.5)*TW*.7,Y=e?up(L)[1]+t*TH/2:cy-h+(R()-.5)*TH*.6;g.strokeStyle=['#7a8440','#93904c','#5e6e30'][(R()*3)|0];g.lineWidth=.9;for(let j=0;j<4;j++){g.beginPath();g.moveTo(X+j,Y);g.lineTo(X+j+(R()-.5)*4,Y-3-R()*4);g.stroke()}}
  if(!rk&&(fl&3)&&v<2)for(let k=0;k<5;k++){const t=R(),l=(fl&1)&&(!(fl&2)||R()<.5),X=l?L[0]+t*TW/2:B[0]+t*TW/2,Y=(l?L[1]+t*TH/2:B[1]-t*TH/2)+1,s=1.4+R()*3;poly(g,[[X-s,Y],[X-s*.4,Y-s*1.1],[X+s*.6,Y-s],[X+s,Y+.3]],shade(base,-.08-R()*.2))}
  G2.cl.set(key,c);return c}

/* ---- korony murów ---- */
{const _w=wallImg;wallImg=function(w,dark,x,y){if(!w||x==null||!['brick','concrete','prison','bus','wood','scrap','tirewall'].includes(w.t))return _w.apply(this,arguments);
  const base=_w.call(this,w,false,x,y);if(!base)return base;const v=tileHash(x+5,y+11)%6,cr=w.t==='brick'||w.t==='concrete'||w.t==='prison',nb=cr?((x>GX0&&walls[idx(x-1,y)]?1:0)|(x<GX1-1&&walls[idx(x+1,y)]?2:0)|(y>0&&walls[idx(x,y-1)]?4:0)|(y<GY1-1&&walls[idx(x,y+1)]?8:0)):0,k=(cr?v:0)+(dark?10:0)+nb*20;let A=G2.wt.get(base);if(!A)G2.wt.set(base,A={});if(A[k])return A[k];
  const c=document.createElement('canvas');c.width=base.width;c.height=base.height;const g=c.getContext('2d');g.drawImage(base,0,0);g.save();g.scale(2,2);const h=Math.min(w.h,WH),X=TW/2+1,Y=WH+2+TH/2-h,R=mulberry32(v*31+h),C=WALLC[w.t];
  if(cr){const e=.36,u0=nb&1?-.52:-e,u1=nb&2?.52:e,w0=nb&4?-.52:-e,w1=nb&8?.52:e,I=(u,z)=>[X+(u-z)*TW/2,Y+(u+z)*TH/2];g.save();diamond(g,X,Y,TW/2,TH/2);g.clip();const q4=[I(u0,w0),I(u1,w0),I(u1,w1),I(u0,w1)];poly(g,q4,shade(C.T,-.24));g.save();poly(g,q4);g.clip();
      if(!(nb&4))poly(g,[I(u0,w0),I(u1,w0),I(u1,w0+.13),I(u0,w0+.13)],'rgba(10,7,5,.42)');if(!(nb&1))poly(g,[I(u0,w0),I(u0,w1),I(u0+.13,w1),I(u0+.13,w0)],'rgba(10,7,5,.42)');
      for(let j=0;j<46;j++){g.globalAlpha=.35+R()*.5;g.fillStyle=shade(C.T,[-.35,-.15,0,.12][(R()*4)|0]);g.fillRect(X+(R()-.5)*44,Y+(R()-.5)*22,1+R()*2,1+R())}g.globalAlpha=1;
      if(v===2||v===5||h<WH*.9)for(let j=0;j<6;j++){const a=X+(R()-.5)*30,b=Y+(R()-.5)*12,s=1.6+R()*2.8;ell(g,a,b+s*.5,s*1.1,s*.45,'rgba(0,0,0,.3)');poly(g,[[a-s,b],[a-s*.3,b-s*.9],[a+s*.8,b-s*.6],[a+s*.9,b+s*.4],[a-s*.3,b+s*.5]],shade(C.T,(R()-.5)*.3))}
      if(v===3){ell(g,X+4,Y+1,11,4,'rgba(40,50,58,.75)');ell(g,X+2,Y,6,1.6,'rgba(170,186,196,.35)')}g.restore();g.restore();
      if(v===1||v===4)for(let j=0;j<12;j++){const a=X-12+R()*24,b=Y-2+R()*6;g.strokeStyle=['#7a8440','#93904c','#5e6e30','#a8905a'][(R()*4)|0];g.lineWidth=.9;g.beginPath();g.moveTo(a,b);g.quadraticCurveTo(a+(R()-.5)*3,b-4,a+(R()-.5)*6,b-5-R()*5);g.stroke()}
      g.strokeStyle='rgba(255,236,205,.22)';g.lineWidth=.8;g.beginPath();if(!(nb&8)){g.moveTo(X-TW/2,Y);g.lineTo(X,Y+TH/2)}if(!(nb&2)){g.moveTo(X,Y+TH/2);g.lineTo(X+TW/2,Y)}g.stroke()}
  g.globalCompositeOperation='source-atop';const q=g.createLinearGradient(0,Y+TH/2,0,WH+TH+2);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,'rgba(8,5,3,.42)');g.fillStyle=q;g.fillRect(0,Y+TH/2-14,TW+2,h+20);g.restore();
  if(dark){g.globalCompositeOperation='source-atop';g.fillStyle=`rgba(9,8,9,${G2F})`;g.fillRect(0,0,c.width,c.height)}return A[k]=c}}
function g2Wall(w,o,occl){const i=idx(o.x,o.y),f=G2.fog?G2.fog[i]:o.vis?0:G2F,al=occl?.3:1,cl=w.t==='cliff'||w.t==='rock',one=dk=>{
    if(cl){const c=g2CliffImg(w,o.x,o.y,dk);ctx.drawImage(c,o.sx-TW/2-5,o.sy-c._h-10-TH/2,TW+10,TH+c._h+18);return}
    if(w.h>WH){const lo=w._lo||(w._lo=Object.assign({},w,{h:WH})),im=wallImg(lo,dk,o.x,o.y);for(let z=0;z<w.h-WH;z+=WH-8)ctx.drawImage(im,o.sx-TW/2-1,o.sy-WH-2-TH/2-z,TW+2,TH+WH+4);ctx.drawImage(im,o.sx-TW/2-1,o.sy-WH-2-TH/2-(w.h-WH),TW+2,TH+WH+4);return}
    ctx.drawImage(wallImg(w,dk,o.x,o.y),o.sx-TW/2-1,o.sy-WH-2-TH/2,TW+2,TH+WH+4)};
  ctx.globalAlpha=al;if(f<=.02)one(false);else{one(true);const k=1-f/G2F;if(k>.03){ctx.globalAlpha=al*Math.min(1,k);one(false)}}ctx.globalAlpha=1}

/* ---- rzeczy na murach ---- */
const G2_TXT=['WĘZEŁ 17 ŻYJE','04:12','KSZ MYŚLI ZA CIEBIE','ODDAJ WODĘ','KROWA PATRZY','32 DUSZE','RZĘSA LECZY','GDZIE KAPISZON?','CIEPŁO JEST WSPÓLNE','7 KUL','SIWY ŚPI','NIE KŁAM AUTOMATOM','TU BYŁ SZTAB','MARCIN, WRÓĆ'];
const G2_TOP={ant:(g,R)=>{g.strokeStyle='#4a4642';g.lineWidth=1.3;g.beginPath();g.moveTo(0,0);g.lineTo(1,-34);g.stroke();g.lineWidth=.9;for(let k=0;k<5;k++){const y=-32+k*3.4,w=9-k*1.2;g.beginPath();g.moveTo(-w,y-w*.4);g.lineTo(w,y+w*.4);g.stroke()}g.beginPath();g.moveTo(1,-20);g.lineTo(-12,1);g.stroke()},
  dish:(g,R)=>{g.strokeStyle='#3e3a36';g.lineWidth=1.6;g.beginPath();g.moveTo(0,0);g.lineTo(0,-10);g.stroke();g.save();g.translate(0,-15);g.rotate(-.5);ell(g,0,0,9,11,'#8f887a');ell(g,-1.4,0,7.2,9.4,'#b9b1a0');ell(g,-2,1,4,6,'#a39b89');g.strokeStyle='#3e3a36';g.lineWidth=1;g.beginPath();g.moveTo(-2,8);g.lineTo(-10,-1);g.lineTo(-2,-8);g.stroke();ell(g,-10,-1,1.6,1.6,'#4a4642');g.restore()},
  barb:(g,R)=>{g.strokeStyle='#6d6a64';g.lineWidth=.9;for(const s of[-1,1]){const n=4;for(let k=0;k<n;k++){const t=(k+.5)/n,x=s<0?-32+t*32:t*32,y=s<0?t*16:16-t*16;g.beginPath();g.ellipse(x,y-5,4.6,5.4,.4*s,0,Math.PI*2);g.stroke();g.beginPath();g.moveTo(x-5,y-8);g.lineTo(x-3,y-10);g.moveTo(x+4,y-3);g.lineTo(x+6,y-5);g.stroke()}}},
  tarp:(g,R)=>{const c=['#4a6a78','#6a6a3a','#7a4a34'][(R()*3)|0];poly(g,[[-26,1],[0,-12],[24,1],[2,13]],shade(c,.06));poly(g,[[-26,1],[2,13],[1,26],[-10,15],[-24,14]],c);poly(g,[[2,13],[24,1],[23,10],[12,12],[1,26]],shade(c,-.3));g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=.7;g.beginPath();g.moveTo(-14,-4);g.lineTo(8,9);g.moveTo(2,-10);g.lineTo(-10,7);g.stroke()},
  sap:(g,R)=>{g.lineCap='round';const b=(x,y,l,a,w,d)=>{const X=x+Math.cos(a)*l,Y=y+Math.sin(a)*l;g.strokeStyle='#4a3626';g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke();if(d)for(let k=0;k<2;k++)b(X,Y,l*.7,a+(k?1:-1)*(.3+R()*.4),w*.65,d-1);else for(let k=0;k<4;k++)ell(g,X+(R()-.5)*7,Y+(R()-.5)*5,2.2,1.5,['#6d7a3a','#5a682e','#8a8c48'][(R()*3)|0])};b(0,1,10,-1.5,2,2)},
  pipe:(g,R)=>{cyl(g,0,1,4,2,16,'#6a5a4c','#2a221c');cyl(g,0,-15,5.4,2.7,3,'#7a6a5a','#17120e')},
  bags:(g,R)=>{for(let r=0;r<2;r++)for(let k=0;k<4-r;k++){const x=-18+k*9+r*4,y=9+k*-1+(-18+k*9)*.02-r*5;ell(g,x,y-k*0,6,3.4,r?'#a0906a':'#8c7c58');ell(g,x-1,y-1,4,1.3,'rgba(255,240,205,.18)')}},
  flag:(g,R)=>{g.strokeStyle='#4a3e32';g.lineWidth=1.5;g.beginPath();g.moveTo(0,1);g.lineTo(0,-36);g.stroke();const c=['#8a3428','#8a7a3a','#3e5a4a'][(R()*3)|0];poly(g,[[0,-36],[18,-32],[14,-27],[19,-22],[0,-24]],c);poly(g,[[0,-30],[8,-29],[8,-24],[0,-24]],shade(c,-.18))}};
const G2_FACE={post:(g,R,h)=>{const n=1+((R()*2)|0);for(let k=0;k<n;k++){const x=5+k*12+R()*2,y=-h*.72+R()*4;g.save();g.translate(x,y);g.rotate((R()-.5)*.12);g.fillStyle=['#c9bb98','#b8a57c','#a8b0a0'][(R()*3)|0];g.fillRect(0,0,10,14);const s=(R()*4)|0;if(s===0){ell(g,5,5,3,3,'#8a2a1c');g.fillStyle='#2a2018';g.fillRect(1.5,10,7,1.2)}else if(s===1){g.fillStyle='#2a3a4a';g.fillRect(1,1,8,6);g.fillStyle='#c9bb98';g.fillRect(3,3,4,2)}else if(s===2){poly(g,[[5,1.5],[8.6,8],[1.4,8]],'#b8862a')}else{ell(g,5,5,2.4,3,'#5a4a3a')}g.fillStyle='rgba(30,22,16,.6)';for(let j=0;j<2;j++)g.fillRect(1.5,9.5+j*1.8,5+R()*2,.7);poly(g,[[10,14],[6,14],[10,10]],'rgba(20,14,10,.4)');g.restore()}},
  graf:(g,R,h,v)=>{const t=G2_TXT[v%G2_TXT.length],W=t.split(' '),L=[];let s='';for(const w of W){if((s+' '+w).trim().length>9){if(s)L.push(s);s=w}else s=(s+' '+w).trim()}L.push(s);g.fillStyle=['rgba(170,44,28,.86)','rgba(226,216,190,.75)','rgba(40,70,60,.85)'][(R()*3)|0];g.font='bold 6.6px "Comic Sans MS","Segoe Print",cursive,sans-serif';g.textAlign='center';L.forEach((q,k)=>{g.fillText(q,16+(R()-.5),-h*.5+(k-(L.length-1)/2)*7.4+2,29)});for(let k=0;k<3;k++)g.fillRect(6+R()*20,-h*.5+L.length*3.4,.8,3+R()*6)},
  drain:(g,R,h)=>{const x=5+R()*22;g.fillStyle='#5a4e42';g.fillRect(x,-h+1,3.2,h-3);g.fillStyle='rgba(255,230,195,.25)';g.fillRect(x,-h+1,1,h-3);g.fillStyle='#3a322a';for(const y of[.25,.6,.9])g.fillRect(x-.8,-h*y,4.8,1.6);g.fillStyle='rgba(60,34,16,.5)';g.fillRect(x-1,-6,5,5)},
  ac:(g,R,h)=>{const x=8+R()*8,y=-h*.68;g.fillStyle='#8f897c';g.fillRect(x,y,13,9);g.fillStyle='#b0a998';g.fillRect(x,y,13,1.6);ell(g,x+5,y+5.2,3.2,3.2,'#2e2a26');g.strokeStyle='#6a645a';g.lineWidth=.6;for(let k=0;k<3;k++){g.beginPath();g.moveTo(x+5,y+5.2);g.lineTo(x+5+Math.cos(k*2.1)*3,y+5.2+Math.sin(k*2.1)*3);g.stroke()}g.fillStyle='rgba(90,48,22,.5)';g.fillRect(x+2,y+9,1.4,8);g.fillRect(x+9,y+9,1,12)},
  ivy:(g,R,h)=>{for(let k=0;k<8;k++){let x=1+R()*30,y=-h;const l=h*(.25+R()*.6);g.strokeStyle='#3e4826';g.lineWidth=.8;g.beginPath();g.moveTo(x,y);const P=[];for(let j=0;j<6;j++){x+=(R()-.5)*3;y+=l/6;g.lineTo(x,y);P.push([x,y])}g.stroke();for(const p of P)for(let j=0;j<2;j++)ell(g,p[0]+(R()-.5)*4,p[1]+(R()-.5)*3,1.9,1.4,['#5e6e30','#74803c','#4c5c2a'][(R()*3)|0])}},
  bulb:(g,R,h)=>{g.strokeStyle='#1e1a17';g.lineWidth=.9;g.beginPath();g.moveTo(0,-h*.94);g.quadraticCurveTo(10,-h*.8,16,-h*.84);g.quadraticCurveTo(24,-h*.82,32,-h*.96);g.stroke();g.fillStyle='#3a342e';g.fillRect(14.6,-h*.84,2.8,3);ell(g,16,-h*.84+5,2.2,2.6,'#ffdf9a')},
  crack:(g,R,h)=>{g.fillStyle='#17110e';let x=8+R()*14,y=-h*.85;const P=[[x,y]];for(let k=0;k<6;k++){x+=(R()-.5)*8;y+=h*.12;P.push([x,y])}for(let k=5;k>=0;k--)P.push([P[k][0]+1+R()*3.6*(k>1&&k<5?1.6:.6),P[k][1]]);poly(g,P,'#17110e');g.strokeStyle='rgba(255,235,205,.2)';g.lineWidth=.6;g.beginPath();P.slice(0,7).forEach((p,k)=>k?g.lineTo(p[0]-.6,p[1]):g.moveTo(p[0]-.6,p[1]));g.stroke()}};
function g2Sprite(k,v,side,h,dark){const key=[k,v,side,h,dark?1:0].join();let o=G2.dc.get(key);if(o)return o;const c=document.createElement('canvas'),S=2,W=80,H=120;c.width=W*S;c.height=H*S;const g=c.getContext('2d');g.scale(S,S);const R=mulberry32(hs(k)+v*37);
  if(side===2){g.translate(40,60);G2_TOP[k](g,R)}else{if(side===0)g.transform(1,.5,0,1,8,84);else g.transform(1,-.5,0,1,40,100);G2_FACE[k](g,R,h,v);if(side===1){g.globalCompositeOperation='source-atop';g.fillStyle='rgba(12,8,5,.3)';g.fillRect(-10,-110,60,130)}}
  try{if(k!=='bulb'&&k!=='graf')sxPaint(c,S)}catch(e){}
  if(dark){g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-atop';g.fillStyle=`rgba(9,8,9,${G2F})`;g.fillRect(0,0,c.width,c.height)}
  G2.dc.set(key,c);return c}
function g2WallDeco(x,y,w){// stałe dla pola: [ [rodzaj,wariant,strona], … ]
  if(w._d&&w._dg===WORLD_GEN)return w._d;w._dg=WORLD_GEN;const D=w._d=[],h=tileHash(x*7+1,y*11+5),T=w.t,o=(a,b)=>inb(a,b)&&!walls[idx(a,b)],full=w.h>=WH*.86;if(['cliff','rock','tirewall','bus'].includes(T))return D;
  const f=['brick','concrete','prison','wood','scrap'].includes(T)?a2Flags(x,y):0,r=k=>((h>>>k)&31);
  for(const s of[0,1]){if(!o(s?x+1:x,s?y:y+1)||(f&(s?2:1))||!full&&T!=='scrap'&&T!=='wood')continue;const q=r(s*7);if(q>=11)continue;
    const L=T==='brick'?['graf','post','ivy','drain','crack','graf','bulb','post','ivy','ac','drain']:T==='concrete'?['graf','crack','drain','ac','ivy','graf','post','bulb','crack','ivy','post']:T==='prison'?['drain','crack','ac','bulb','post','crack','drain','graf','bulb','ac','crack']:T==='wood'?['bulb','ivy','post','ivy','graf','bulb','ivy','post','ivy','ivy','bulb']:['graf','bulb','post','graf','ivy','bulb','graf','post','graf','ivy','bulb'];D.push([L[q],(h>>>(12+s*3))&15,s])}
  const q=r(17);if(full&&q<9){const L=T==='prison'?['barb','barb','barb','barb','ant','barb','dish','barb','barb']:T==='concrete'?['barb','ant','dish','sap','tarp','barb','pipe','bags','sap']:T==='brick'?['ant','sap','pipe','tarp','dish','sap','pipe','ant','sap']:T==='scrap'?['flag','tarp','bags','ant','','','','','']:['flag','tarp','ant','','','','','',''];if(L[q])D.push([L[q],(h>>>22)&3,2])}
  return D}
{const _id=immDraws;immDraws=function(draws,lights,Lx,Rx,Ty,By){const r=_id.apply(this,arguments);try{if(!immHi()||!g2Surf()||state.mode==='title')return r;const nt=nightF(),pd=player.px+player.py,pl=player.px-player.py;
  immTiles(Lx,Rx,Ty,By,(x,y,i)=>{const w=walls[i];if(!w||!explored[i])return;const D=g2WallDeco(x,y,w);if(!D.length)return;const sx=(x-y)*TW/2,sy=(x+y)*TH/2,vis=visible[i],h=Math.min(w.h,WH),oc=player.alive&&x+y>pd+.5&&x+y-pd<=6&&Math.abs(x-y-pl)<=3.3;
    for(const[k,v,s]of D)if(k==='bulb'&&nt>.2)lights.push({x:sx+(s?16:-16),y:sy-h*.6+8,r:110,c:'255,205,130',i:.8*nt});if(oc)return;
    draws.push({d:x+y+.004,k:9,fn:()=>{for(const[k,v,s]of D){const c=g2Sprite(k,v,s,h,!vis);if(s===2)ctx.drawImage(c,sx-40,sy-h-60,80,120);else if(s===0)ctx.drawImage(c,sx-40,sy-84,80,120);else ctx.drawImage(c,sx-40,sy-84,80,120);
      if(k==='pipe'&&vis&&Math.random()<.02)smoke.push({x:sx,y:sy-h-18,vx:3,vy:-10,r:2,gr:9,t:0,life:2.6,a:.2,col:'120,112,104'})}}})})}catch(e){immErr('g2d',e)}return r}}
/* ---- barwy: ciepłe światło z lewej, chłodne cienie z prawej ---- */
{const _s=immScreen;immScreen=function(){try{if(state.mode!=='title'&&!doomOn()&&g2Surf()&&immHi()){const n=nightF();if(n<.7){if(!G2.gr||G2.grW!==CW||G2.grH!==CH){G2.grW=CW;G2.grH=CH;const g=ctx.createLinearGradient(0,0,CW,CH);g.addColorStop(0,'rgba(255,196,120,.30)');g.addColorStop(.5,'rgba(255,236,210,.10)');g.addColorStop(1,'rgba(60,96,150,.26)');G2.gr=g}ctx.save();ctx.globalAlpha=1-n;ctx.globalCompositeOperation='soft-light';ctx.fillStyle=G2.gr;ctx.fillRect(0,0,CW,CH);ctx.restore()}}}catch(e){immErr('g2s',e)}return _s.apply(this,arguments)}}
