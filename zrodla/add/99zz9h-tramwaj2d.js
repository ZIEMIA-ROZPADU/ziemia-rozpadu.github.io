/* ================= v121: TRAMWAJ I LATARNIE W SKALI Z 3D =================
   Siedemnastka w widoku z góry to ten sam wagon co w 3D (wagon18, 9,4 × 1,74 pola) i stoi na torach przy peronie Q.tramK (peron18).
   Nie blokuje przejścia: gdy ktoś jest w środku albo za nim, wagon robi się przezroczysty (WG22.al). Kliknięcie wagonu = jazda.
   Rysuje się w pasach, po jednym na pole długości, żeby postacie przed nim i za nim miały dobrą kolejność.
   Latarnie na dworze są w 3D wyższe niż w dawnym 2D: LAT22 = ile razy. */
const WG22={al:1,t:0},LAT22=1.5;
const wagSpr22=(ok,oy,jazda)=>sxGet(['wg22',ok?1:0,oy,jazda?1:0].join(),()=>{const pl=T18.flat;T18.flat=1;try{return sxGuard(()=>{const g=wagon18({L:WAG.L,drz:WAG.drz,ok,kab:1,seed:17,nr:'17',cel:ok?'LINIA 17':'ZJAZD'}),G=new THREE.Group();drzwi18(g,jazda?0:.9);g.rotation.y=oy?-Math.PI/2:0;G.add(g);return G})}finally{T18.flat=pl}},null,e=>{const g=e.cv.getContext('2d');g.save();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-atop';g.fillStyle='rgba(58,46,34,.2)';g.fillRect(0,0,e.cv.width,e.cv.height);g.restore();sxInk(e)});
const wagTu22=()=>{if(!Q||!g2Surf()||mpLayer()!==0||STW.on||state.mode==='title')return null;const k=clamp(Q.tramK|0,0,TOR18.P.length-1),[o,x,y]=TOR18.P[k];return{k,x,y,oy:o==='x'?0:1,ok:trHas(0)}};
// (x,y) → [wzdłuż, w bok] wagonu
const wagLok22=(w,x,y)=>w.oy?[y-w.y,x-w.x]:[x-w.x,y-w.y],wagNa22=(x,y)=>{const w=wagTu22();if(!w)return null;const[a,b]=wagLok22(w,x,y);return Math.abs(a)<WAG.L/2+.2&&Math.abs(b)<1?w:null};
{const _t=trCar;trCar=function(c,ok,x){if(c!==ctx||FP.on)return _t.apply(this,arguments);const e=wagSpr22(ok,0,1);if(!e)return _t.apply(this,arguments);sxSoft(c,0,2,170,.42);sxPut(c,e,0,0,false)}}
function wagCien22(w){const S=IMM.sun,h=WAG.L/2,b=WAG.W/2,K=[[-h,-b],[h,-b],[h,b],[-h,b]].map(([p,q])=>w.oy?[q,p]:[p,q]),P=K.slice();if(S&&immHi()){const m=Math.min(2,4.2/(Math.hypot(S.ux,S.uy)||1));for(const[u,v]of K)P.push([u+S.ux*m,v+S.uy*m])}const s=iso(w.x,w.y);ctx.save();ctx.globalAlpha=S?S.al+.12:.34;poly(ctx,immHull(P).map(([u,v])=>[s.x+(u-v)*TW/2,s.y+(u+v)*TH/2]),'#0e1222');ctx.restore()}
{const _id=immDraws;immDraws=function(draws,lights,Lx,Rx,Ty,By){const r=_id.apply(this,arguments);try{
  // światło podniesionych latarni wędruje razem z kloszem
  for(const L of lights)if(L.r===190&&L.c==='255,214,150'){const sx=L.x-10,sy=L.y+50,x=Math.round((sx/(TW/2)+sy/(TH/2))/2),y=Math.round((sy/(TH/2)-sx/(TW/2))/2);if(inb(x,y)&&latWys22(x,y)){L.x-=10;L.y=sy-50*LAT22}}
  const w=wagTu22(),jd=TIME-TRV.t>=0&&TIME-TRV.t<4.2;if(!w||jd)return r;const s=iso(w.x,w.y);if(s.x<Lx-200||s.x>Rx+200||s.y<Ty-140||s.y>By+140)return r;const i0=idx(Math.round(w.x),Math.round(w.y));let zn=false,wi=false;for(let k=-4;k<=4;k++){const i=idx(w.oy?w.x:w.x+k,w.oy?w.y+k:w.y);if(explored[i])zn=true;if(visible[i])wi=true}if(!zn)return r;
  const e=wagSpr22(w.ok,w.oy,0);if(!e)return r;
  // kto jest w środku albo za wagonem
  let za=false;const pod=a=>{const[p,q]=wagLok22(w,a.px,a.py);return Math.abs(p)<WAG.L/2+1.6&&q>-3.1&&q<.8};if(player.alive&&pod(player))za=true;else for(const a of actors)if(a!==player&&a.alive&&!a.gone&&(a.faction==='hostile'||a.dlg)&&visible[idx(a.x,a.y)]&&pod(a)){za=true;break}
  const dt=Math.min(.1,Math.max(0,TIME-WG22.t));WG22.t=TIME;WG22.al+=((za?.34:1)-WG22.al)*(1-Math.exp(-dt*8));const al=WG22.al,S=e.cv.width/e.w;
  draws.push({d:-940,k:9,fn:()=>wagCien22(w)});
  for(let k=-4;k<=4;k++){const u0=w.oy?(WAG.W/2-k-.5)*TW/2:(k-.5-WAG.W/2)*TW/2,u1=u0+TW/2;let a=u0,b=u1;if(k===-4){if(w.oy)b=1e9;else a=-1e9}if(k===4){if(w.oy)a=-1e9;else b=1e9}a=Math.max(a,e.l);b=Math.min(b,e.l+e.w);if(b<=a)continue;
    draws.push({d:w.x+w.y+k+WAG.W/2-.02,k:9,fn:()=>{ctx.globalAlpha=al;ctx.drawImage(wi?e.cv:sxDark(e),(a-e.l)*S,0,(b-a)*S,e.cv.height,s.x+a,s.y+e.t,b-a+.35,e.h);ctx.globalAlpha=1}})}
  if(w.ok){const n=nightF();lights.push({x:s.x,y:s.y-34,r:210,c:'255,214,140',i:.3+.5*n});const q=w.oy?iso(w.x,w.y+WAG.L/2+.8):iso(w.x+WAG.L/2+.8,w.y);if(n>.15)lights.push({x:q.x,y:q.y-10,r:170,c:'255,236,190',i:.85*n})}
}catch(e){immErr('wg22',e)}return r}}
/* ---------- klikanie wagonu ---------- */
{const _i=interactTile;interactTile=function(t,walk){const w=t&&state.mode==='explore'&&!FP.on&&inb(t.x,t.y)&&!props[idx(t.x,t.y)]&&!corpses.some(c=>c.x===t.x&&c.y===t.y)?wagNa22(t.x,t.y):null;if(!w)return _i.apply(this,arguments);
  const go=()=>{sfx('bell');if(trHas(0)&&trHas(w.k))trBoard(w.k);else trOpen(w.k)};if(wagNa22(player.x,player.y)||cheb(player,t)<=2)go();else approachAnd({x:t.x,y:t.y},go)}}
{const _h=updateHover;updateHover=function(){const r=_h.apply(this,arguments);try{const T=hover&&hover.tile;if(T&&!hover.actor&&!FP.on&&state.mode==='explore'&&inb(T.x,T.y)&&!props[idx(T.x,T.y)]&&explored[idx(T.x,T.y)]&&wagNa22(T.x,T.y)){const t=$('#tip'),w=wagNa22(T.x,T.y);t.innerHTML=`<b>Siedemnastka</b><br><span class="dim">${w.ok&&trHas(w.k)?'kliknij, by wybrać przystanek':'nie ruszy bez bezpieczników, zajrzyj do skrzynki'}</span>`;t.hidden=false;t.style.left=Math.min(CW-220,mouse.x+16)+'px';t.style.top=Math.min(CH-60,mouse.y+16)+'px'}}catch(e){}return r}}
/* w 2D wagon zostaje tam, dokąd dojechał */
{const _a=trArrive;trArrive=function(a,b){const r=_a.apply(this,arguments);if(b!=null&&TOR18.P[b])Q.tramK=b;return r}}
/* na pętli, tak jak w 3D, stoi wózek techniczny z podkładami */
LORE_BY.tram17.draw=function(c){loSh(c,62,22);for(const[a,b]of[[-.95,.36],[.95,.36]]){const o=ISO(a,b);ell(c,o[0],o[1]-4,6,6.6,'#120f0d');ell(c,o[0],o[1]-4,2.6,3,'#8a857a')}box3(c,0,0,1.36,.4,8,5,{t:'#8a6a48',l:'#6e5236',r:'#4e3a26'},'#15100c');
  for(let k=0;k<3;k++){const o=ISO(-.75,0);box3(c,o[0],o[1]-13-k*6,.5-k*.08,.28,0,6,{t:'#7a6248',l:'#5e4832',r:'#42321f'},'#15100c')}
  for(const b of[-.22,0,.2]){const p=ISO(-.1,b),q=ISO(1.2,b);loLn(c,'#15100c',4.4,p[0],p[1]-16,q[0],q[1]-16);loLn(c,'#8a8d8c',2.4,p[0],p[1]-17,q[0],q[1]-17)}
  for(const a of[-1.32,1.32]){const p=ISO(a,-.36),q=ISO(a,.36);for(const o of[p,q]){loLn(c,'#15100c',4,o[0],o[1]-12,o[0],o[1]-38);loLn(c,'#d8a32a',2.2,o[0],o[1]-12,o[0],o[1]-38)}loLn(c,'#15100c',4,p[0],p[1]-38,q[0],q[1]-38);loLn(c,'#d8a32a',2.2,p[0],p[1]-38,q[0],q[1]-38)}};
LORE_BY.tram17.sh=['b',1.4,.4,.7];LORE_BY.tram17.u=56;
/* ---------- latarnie ---------- */
const latWys22=(x,y)=>g2Surf()&&!IMM_IN[ground[idx(x,y)]];
{const _d=drawProp;drawProp=function(p,sx,sy,x,y,dim){if(!p||p.type!=='lamp'||PCTX||FP.on||x==null||!latWys22(x,y))return _d.apply(this,arguments);const c=ctx;c.save();c.translate(sx,sy);c.scale(1.12,LAT22);c.translate(-sx,-sy);try{return _d.apply(this,arguments)}finally{c.restore()}}}
