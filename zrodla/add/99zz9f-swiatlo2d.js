/* ================= v121: ŚWIATŁO I CZYTELNOŚĆ W WIDOKU Z GÓRY =================
   • barwa dnia (DZ22): wzmocnienie kanałów r,g,b zależne od godziny: chłodny świt, jasne południe, pomarańczowy zachód
   • latarnie nocą świecą także wtedy, gdy gracz ich akurat nie widzi, i kładą plamę światła na ziemi; w Zajezdni i na przystankach palą się okna
   • obrys postaci: jasny u gracza, czerwonawy u wrogów, mocniejszy cień pod nogami gracza (obrys22 owija p2Human i p2Quad)
   • czytelny cel na ciemnym tle, pasek szybkiego użycia nad napisem walki
   Wszystko tylko w 2D. Efekty poza barwą dnia i obrysem gracza wyłącza ustawienie „Detale: Niskie”. */
/* godzina → wzmocnienie [r,g,b] (1 = bez zmian) i rozjaśnienie średnich tonów (0–1), które nie przepala bieli */
const DZ22=[[0,1.02,1.06,1.14,0],[4.3,1.02,1.06,1.14,0],[5.6,.84,1.03,1.3,.16],[7,1.02,1.08,1.2,.28],[9,1.2,1.18,1.1,.34],[12.5,1.28,1.25,1.16,.4],[15.5,1.26,1.19,1.04,.36],[17.5,1.27,1.1,.88,.34],[18.8,1.2,1.02,.88,.28],[20,1.12,1.02,1.02,.16],[21.3,1.02,1.06,1.14,0],[24,1.02,1.06,1.14,0]];
function dzien22(){const h=(Q.time%1440)/60;let i=0;while(i<DZ22.length-2&&DZ22[i+1][0]<=h)i++;const A=DZ22[i],B=DZ22[i+1],k=clamp((h-A[0])/(B[0]-A[0]),0,1),w=isStorm()?.35:1-.45*(IMM.rainK||0);return[1,2,3,4].map(j=>j>3?(A[4]+(B[4]-A[4])*k)*w:1+(A[j]+(B[j]-A[j])*k-1)*w)}
{const _s=immScreen;immScreen=function(){try{if(Q&&typeof Q.time==='number'&&state.mode!=='title'&&!doomOn()&&g2Surf()&&!FP.on){const g=dzien22(),sr=g.pop();ctx.save();
  if(sr>.01&&immHi()){ctx.globalCompositeOperation='soft-light';ctx.fillStyle=`rgba(255,250,238,${sr.toFixed(3)})`;ctx.fillRect(0,0,CW,CH)}
  // rozjaśnienie: dst/(1-c); przyciemnienie: mnożenie. Trzy prostokąty na klatkę
  const j=g.map(v=>v>1?Math.round(255*(1-1/v)):0),p=g.map(v=>v<1?Math.round(255*v):255);
  if(j.some(v=>v)){ctx.globalCompositeOperation='color-dodge';ctx.fillStyle=`rgb(${j})`;ctx.fillRect(0,0,CW,CH)}
  if(p.some(v=>v<255)){ctx.globalCompositeOperation='multiply';ctx.fillStyle=`rgb(${p})`;ctx.fillRect(0,0,CW,CH)}ctx.restore()}}catch(e){immErr('dz22',e)}return _s.apply(this,arguments)}}
{const _s=immSun;immSun=function(){const S=_s.apply(this,arguments);if(S)S.al=Math.min(.5,S.al*1.2);return S}}

/* ---------- latarnie i okna ---------- */
const mig22=(X,Y)=>{const h=((X*7.13+Y*3.31)|0)&255;if(h<44){const f=Math.sin(TIME*23+h)*Math.sin(TIME*7.3+h*.7);return f>.55?.2:.82+.18*Math.sin(TIME*41+h)}return.94+.06*Math.sin(TIME*3+h)};      // to samo miganie co w bazie
let PL22=null;
function plama22(x,y,r,a){if(!PL22){PL22=document.createElement('canvas');PL22.width=PL22.height=128;const g=PL22.getContext('2d'),q=g.createRadialGradient(64,64,2,64,64,64);q.addColorStop(0,'rgba(255,206,130,1)');q.addColorStop(.35,'rgba(255,180,96,.5)');q.addColorStop(1,'rgba(255,150,60,0)');g.fillStyle=q;g.fillRect(0,0,128,128)}ctx.globalAlpha=clamp(a,0,1);ctx.drawImage(PL22,x-r,y-r*.5,r*2,r)}
const oknoSw22=(x,y,s)=>(tileHash(x*3+s,y*5+11)%10)<7;
{const _id=immDraws;immDraws=function(draws,lights,Lx,Rx,Ty,By){const r=_id.apply(this,arguments);try{const nt=nightF(),bu=isStorm();if(state.mode==='title'||!immHi()||nt<=.15&&!bu)return r;const moc=Math.max(nt,bu?.5:0),P=[],O=[];
  immTiles(Lx,Rx,Ty,By+60,(x,y,i)=>{if(!explored[i])return;const p=props[i],w=walls[i];if(p&&p.type==='lamp'){const sx=(x-y)*TW/2,sy=(x+y)*TH/2,m=mig22(sx+10,sy-50);if(!visible[i])lights.push({x:sx,y:sy-46*(latWys22(x,y)?LAT22:1),r:180,c:'255,214,149',i:.86*m});P.push([sx,sy+2,124,.5*m*moc]);return}
    if(!w||w.h<WH*.9||!['brick','concrete','wood'].includes(w.t)||!g2Surf()||!ptZajezdnia(x,y))return;const f=a2Flags(x,y)&3;if(!f)return;const sx=(x-y)*TW/2,sy=(x+y)*TH/2;
    for(const s of[0,1])if(f&(s?2:1)&&oknoSw22(x,y,s)){const q=s?1:-1,m=.9+.1*Math.sin(TIME*2.3+x*3+y);lights.push({x:sx+q*22,y:sy-6,r:105,c:'255,190,110',i:.7*m*moc});P.push([sx+q*30,sy+16,60,.42*m*moc]);O.push([x,y,sx,sy,s,m])}});
  if(P.length)draws.push({d:-900,k:9,fn:()=>{ctx.save();ctx.globalCompositeOperation='lighter';for(const q of P)plama22(...q);ctx.restore()}});
  for(const[x,y,sx,sy,s,m]of O)draws.push({d:x+y+.002,k:9,fn:()=>{const pd=player.px+player.py;if(player.alive&&x+y>pd+.5&&x+y-pd<=6&&Math.abs(x-y-(player.px-player.py))<=3.3)return;const F=(t,z)=>s?[sx+t*TW/2,sy+TH/2-t*TH/2-z]:[sx-TW/2+t*TW/2,sy+t*TH/2-z];ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.62*m*moc;poly(ctx,[F(.29,18),F(.71,18),F(.71,35),F(.29,35)],'#d8883a');ctx.restore()}})}catch(e){immErr('lam22',e)}return r}}

/* ---------- obrys postaci ---------- */
const OB22={a:null,b:null,on:0};
function obrys22(fn,c,o,a,rys){const S=o.scale||1,T=c.getTransform();if(T.b||T.c||T.a<=0||T.d<=0||OB22.on)return false;const k=T.a,ox=T.a*o.x+T.e,oy=T.d*o.y+T.f,W=Math.ceil(92*S*k)*2,H=Math.ceil(150*S*k),X=Math.floor(ox-W/2),Y=Math.floor(oy-112*S*k);if(W>1500||H>1300||X>cv.width||Y>cv.height||X+W<0||Y+H<0)return false;
  if(!OB22.a){OB22.a=document.createElement('canvas');OB22.b=document.createElement('canvas')}const A=OB22.a,B=OB22.b;for(const q of[A,B])if(q.width<W||q.height<H){q.width=Math.max(q.width,W);q.height=Math.max(q.height,H)}
  const g=A.getContext('2d'),h=B.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.clearRect(0,0,W,H);
  const al=c.globalAlpha;OB22.on=1;try{g.save();g.setTransform(T.a,0,0,T.d,T.e-X,T.f-Y);fn(g);g.restore()}finally{OB22.on=0}
  h.globalCompositeOperation='copy';h.drawImage(A,0,0,W,H,0,0,W,H);h.globalCompositeOperation='source-in';h.fillStyle=rys.k;h.fillRect(0,0,W,H);
  c.save();c.setTransform(1,0,0,1,0,0);const d=Math.max(1,rys.g*k);c.globalAlpha=al*rys.a;for(let i=0;i<8;i++)c.drawImage(B,0,0,W,H,X+Math.cos(i*Math.PI/4)*d,Y+Math.sin(i*Math.PI/4)*d,W,H);c.globalAlpha=al;c.drawImage(A,0,0,W,H,X,Y,W,H);c.restore();return true}
const jaki22=a=>{if(!a||FP.on||BX.on||state.mode==='title')return null;if(a===player)return{k:'#ffe2ae',a:.17,g:.8};return a.kind==='enemy'&&a.faction==='hostile'&&a.alive&&immHi()?{k:'#ff7a52',a:.17,g:.8}:null};
const cienN22=(c,o,m)=>{const S=o.scale||1;sxSoft(c,o.x,o.y+.6*S,13*S,m);c.save();c.translate(o.x,o.y);c.scale(S,S);c.globalAlpha*=.34;c.transform(1,.34,-.2,.36,9,2.4);sxSoft(c,3,0,19,1);c.restore()};
{const _h=p2Human;p2Human=function(c,L,o,key,a){const r=c===ctx&&!o.dead&&!o.big&&!o.still?jaki22(a):null;if(!r)return _h.apply(this,arguments);let w;if(!o.noShadow)cienN22(c,o,a===player?.9:.68);if(!obrys22(g=>{w=_h.call(this,g,L,Object.assign({},o,{noShadow:true}),key,a)},c,o,a,r))return _h.apply(this,arguments);return w}}
{const _q=p2Quad;p2Quad=function(c,o,K,key,a){const r=c===ctx&&!o.dead?jaki22(a):null;if(!r)return _q.apply(this,arguments);let w;if(!obrys22(g=>{w=_q.call(this,g,o,K,key,a)},c,o,a,r))return _q.apply(this,arguments);return w}}

/* ---------- napisy na mapie ---------- */
document.head.insertAdjacentHTML('beforeend',`<style>
body:not(.cmp) #topl .obj{width:fit-content;margin-top:5px;padding:6px 11px 6px 9px;background:linear-gradient(90deg,rgba(14,9,6,.84),rgba(14,9,6,.72) 80%,rgba(14,9,6,.5));border-left:2px solid var(--accent);color:#eee2c8;line-height:1.42}
body:not(.cmp) #topl .obj.hint{margin-top:2px;border-left-color:#7a6242;color:#d6caae}body:not(.cmp) #topl .obj:has(span:empty){display:none}
body:not(.cmp) #view:has(#banner:not([hidden])) #pasek19{bottom:52px}
</style>`);
