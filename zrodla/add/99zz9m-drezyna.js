/* ================= v121: DREZYNA — PRZEJAZD PO PRAWDZIWEJ MAPIE =================
   Szybka podróż między przystankami linii 17: zamiast filmiku drużyna wsiada na drezynę i jedzie po torach (trasa18) przez mapę.
   Działa tak samo w widoku z góry i w 3D. Kamera jedzie z graczem, po drodze odkrywa się teren, a wrogowie nie zaczepiają (player.ride18).
   DR22.j = {a,b przystanki, T odcinki, i,s miejsce na trasie, x,y,k położenie i kąt, v prędkość, fol towarzysze}.
   Koniec: trArrive() stawia wszystkich przy przystanku, liczy czas i zapisuje grę. „Pomiń” kończy od razu. */
const DR22={j:null,ob:null};
function jedz22(a,b){if(DR22.j||state.mode!=='explore')return true;const T=trasa18(a,b);if(!T||!T.length)return false;const sum=T.reduce((q,l)=>q+l.d,0),d3=FP.on&&F3.active;
  DR22.j={a,b,T,i:0,s:0,v:0,VM:d3?clamp(sum/15,7,13):clamp(sum/9,8,20),sum,prz:0,g:0,t:0,faza:0,fol:followers().filter(f=>!f.wait),x:0,y:0,k:0};
  player.ride18=1;player.path=[];player.stepping=false;player.target=null;poz22(DR22.j);if(d3)FP.a=DR22.j.k;
  sfx('bell');log(`„Następny przystanek: ${TRS[b].n}. ${pick(TR_SAY)}”`,'l-chat');pasek22(true);ustaw22();computeFOV();return true}
function poz22(J){const l=J.T[J.i],p=pkt18(l,J.s+5),q=pkt18(l,J.s+5.6);J.x=p[0];J.y=p[1];if(Math.hypot(q[0]-p[0],q[1]-p[1])>.01)J.k=Math.atan2(q[1]-p[1],q[0]-p[0])}
// gracz z przodu, towarzysze za nim
function ustaw22(){const J=DR22.j,c=Math.cos(J.k),s=Math.sin(J.k),na=(a,o,w)=>{a.px=J.x+c*o-s*w;a.py=J.y+s*o+c*w;a.path=[];a.stepping=false};
  na(player,FP.on&&F3.active?.98:J.fol.length?.42:0,0);const X=Math.round(player.px),Y=Math.round(player.py);if(X!==player.x||Y!==player.y){player.x=X;player.y=Y;computeFOV()}
  J.fol.forEach((f,i)=>{na(f,-.45-.1*i,i?-.26:J.fol.length>1?.26:0);f.x=Math.round(f.px);f.y=Math.round(f.py)});
  if(FP.on&&F3.active){FP.x=player.px;FP.y=player.py;F3.gh=hWalk(FP.x,FP.y)+.46;F3.vx=F3.vy=0;FP.lastTile=-1}}
function krok22(dt){const J=DR22.j;if(!J)return;if(!player.alive||state.mode==='over'||state.mode==='title'){DR22.j=null;player.ride18=0;pasek22(false);return}
  const l=J.T[J.i];J.t+=dt;player.iframe=Math.max(player.iframe||0,.4);if(J.t<.5){ustaw22();return}
  const ham=Math.sqrt(2*5*Math.max(0,l.d-J.s))+.2,k0=J.k;J.v+=clamp(Math.min(J.VM,ham)-J.v,-12*dt,5*dt);J.v=Math.max(.4,Math.min(J.v,ham));J.s+=J.v*dt;J.prz+=J.v*dt;J.faza+=dt*(3+J.v*.45);
  if(J.s>=l.d-.05){if(J.i+1<J.T.length){J.i++;J.s=0;J.v=0;sfx('bell')}else{koniec22();return}}
  poz22(J);if(FP.on&&F3.active&&J.t>.6)FP.a+=katR(J.k,k0);ustaw22();
  J.g+=J.v*dt;if(J.g>2.6){J.g=0;if(!muted&&AC){const t=AC.currentTime+.01;for(const o of[0,.09]){noise(t+o,.05,'lowpass',300,.22);tone(t+o,.05,'sine',100,55,.13)}}}
  const m=$('#dr22 em');if(m)m.textContent=Math.max(0,Math.round((J.sum-J.prz)*1.43))+' m'}
function koniec22(){const J=DR22.j;if(!J)return;DR22.j=null;player.ride18=0;pasek22(false);const X=Math.round(J.x),Y=Math.round(J.y);if(FP.on)FP.lastTile=-1;player.x=X;player.y=Y;trArrive(J.a,J.b);TRV.t=-99;player.path=[];for(const a of actors)if(a.faction==='hostile'&&!a.net&&cheb(a,player)>6)a.aware=false}
function pasek22(on){let e=$('#dr22');if(!on){if(e)e.remove();return}if(e)e.remove();e=document.createElement('div');e.id='dr22';e.innerHTML=`<span>Linia 17 → <b>${esc(TRS[DR22.j.b].s)}</b> <em></em></span><button class="btn sm" type="button">Pomiń jazdę</button>`;e.querySelector('button').onclick=()=>koniec22();$('#view').appendChild(e)}
document.head.insertAdjacentHTML('beforeend',`<style>#dr22{position:absolute;left:50%;bottom:18%;transform:translateX(-50%);z-index:30;display:flex;gap:12px;align-items:center;max-width:94%;padding:7px 8px 7px 14px;background:rgba(14,9,6,.9);border:1px solid var(--accent);color:#eee2c8;font-size:14px;white-space:nowrap}#dr22 em{font-style:normal;opacity:.75;display:inline-block;min-width:4.2em;text-align:right}</style>`);
{const _r=trRide;trRide=function(a,b){try{if(jedz22(a,b))return}catch(e){console.warn('drezyna',e);DR22.j=null;player.ride18=0;pasek22(false)}trArrive(a,b);TRV.t=-99}}
{const _u=updateFollowers;updateFollowers=function(dt){if(DR22.j)return;return _u.apply(this,arguments)}}
/* krok jazdy raz na klatkę, w obu widokach */
let DT22=0;function tik22(){const n=performance.now(),dt=Math.min(.05,(n-DT22)/1000);if(dt<.004)return;DT22=n;if(DR22.j&&!modalKind)try{krok22(dt)}catch(e){console.warn('drezyna',e);koniec22()}}
{const _r=render;render=function(){tik22();return _r.apply(this,arguments)}}
/* w tle przeglądarka nie rysuje klatek, więc jazda kończy się sama */
setInterval(()=>{if(DR22.j&&document.hidden)koniec22()},1500);
/* pasażer nie chodzi, nie klika mapy i nikt go nie zaczepia */
for(const f of['walkTo','interactTile']){const _f=eval(f),w=function(){if(DR22.j)return;return _f.apply(this,arguments)};if(f==='walkTo')walkTo=w;else interactTile=w}
{const _s=startCombat;startCombat=function(){if(DR22.j){for(const a of actors)if(a.faction==='hostile')a.aware=false;return}return _s.apply(this,arguments)}}
{const _u=fpsUse;fpsUse=function(){if(DR22.j){koniec22();return}return _u.apply(this,arguments)}}
{const _u=f3Update;f3Update=function(){const r=_u.apply(this,arguments);tik22();if(DR22.j)ustaw22();return r}}
{const _s=saveBlocked;saveBlocked=function(){return DR22.j?'Zapis po dojechaniu na przystanek.':_s.apply(this,arguments)}}
{const _a=applySave,_n=newGame,z=()=>{DR22.j=null;pasek22(false);if(player)player.ride18=0};applySave=function(){z();return _a.apply(this,arguments)};newGame=function(){z();return _n.apply(this,arguments)}}

/* ---------- model: platforma na czterech kołach z wahaczem ---------- */
function drez22(faza){const g=new THREE.Group(),st=matC('#4a4e4c',{metalness:.6,roughness:.5}),dn=matC('#7a5c3c',{roughness:1}),dc=matC('#5c432b',{roughness:1}),zo=matC('#c8961e',{roughness:.6}),m=(w,h,d,q,x,y,z)=>mesh(box(w,h,d),q,x,y,z,g);
  for(let k=0;k<7;k++)m(.34,.06,1.06,k%2?dn:dc,-1.05+k*.35,.42,0);for(const z of[-.36,.36])m(2.5,.12,.08,st,0,.33,z);for(const x of[-.78,.78]){for(const z of[-.36,.36]){const w=mesh(cyl3(.21,.21,.07,18),st,x,.21,z,g);w.rotation.x=Math.PI/2}const o=mesh(cyl3(.035,.035,.8,8),st,x,.21,0,g);o.rotation.x=Math.PI/2}
  for(const x of[-1.24,1.24]){m(.05,.34,.05,zo,x,.6,-.46);m(.05,.34,.05,zo,x,.6,.46);m(.05,.05,.98,zo,x,.78,0)}
  m(.5,.34,.34,matC('#6a4a2c',{roughness:1}),-.82,.62,-.3);mesh(cyl3(.12,.12,.26,14),matC('#7a2a1c',{metalness:.4}),.98,.58,.3,g);
  for(const z of[-.1,.1]){const a=m(.05,.6,.05,st,0,.74,z);a.rotation.x=z>0?-.12:.12}const W=new THREE.Group();W.position.set(0,1.04,0);g.add(W);mesh(box(1.5,.06,.06),zo,0,0,0,W);for(const x of[-.72,.72]){const q=mesh(cyl3(.022,.022,.6,8),dc,x,.02,0,W);q.rotation.x=Math.PI/2}W.rotation.z=.26*faza;g.userData.w=W;
  const l=mesh(sph(.09,10),new THREE.MeshStandardMaterial({color:0xffe0a0,emissive:0xffb050,emissiveIntensity:1.3}),1.28,.58,0,g);l.scale.x=.6;return g}
const drezSpr22=(k,f)=>sxGet(['dr22',k,f].join(),()=>{const G=new THREE.Group(),g=drez22(f?1:-1);g.rotation.y=-k*Math.PI/12;G.add(g);return G},null,sxInk);
{const _i=immDraws;immDraws=function(draws,lights){const r=_i.apply(this,arguments);try{const J=DR22.j;if(!J||FP.on)return r;const s=iso(J.x,J.y),k=((Math.round(J.k/(Math.PI/12))%24)+24)%24,e=drezSpr22(k,Math.sin(J.faza)>0?1:0)||drezSpr22(k,0)||drezSpr22(0,0);
  draws.push({d:J.x+J.y-1.35,k:9,fn:()=>{sxSoft(ctx,s.x,s.y+3,58,.5);if(e)sxPut(ctx,e,s.x,s.y,false);else box3(ctx,s.x,s.y,1.2,.5,4,10,{t:'#7a5c3c',l:'#5c432b',r:'#46331f'},'#15100c')}});
  const n=nightF();if(n>.1){const q=iso(J.x+Math.cos(J.k)*2.4,J.y+Math.sin(J.k)*2.4);lights.push({x:q.x,y:q.y-8,r:190,c:'255,226,170',i:.85*n})}}catch(e){immErr('dr22',e)}return r}}
{const _d=drawActor;drawActor=function(a){const J=DR22.j;if(!J||FP.on||a!==player&&!J.fol.includes(a))return _d.apply(this,arguments);ctx.save();ctx.translate(0,-15-Math.abs(Math.sin(J.faza*2))*.8);try{return _d.apply(this,arguments)}finally{ctx.restore()}}}
{const _s=f3Sync;f3Sync=function(){const r=_s.apply(this,arguments);try{const J=DR22.j;let o=DR22.ob;if(!J||!F3.scene||!F3.active){if(o)o.visible=false;return r}if(!o||o.parent!==F3.scene){if(o&&o.parent)o.parent.remove(o);o=DR22.ob=drez22(0);F3.scene.add(o)}
  o.visible=true;const c=Math.cos(J.k),s=Math.sin(J.k),A=hWalk(J.x-c,J.y-s),B=hWalk(J.x+c,J.y+s);o.position.set(J.x,(A+B)/2+.04,J.y);o.rotation.set(0,-J.k,Math.atan2(B-A,2),'YXZ');o.userData.w.rotation.z=.26*Math.sin(J.faza)}catch(e){if(!DR22.e){DR22.e=1;console.warn('drezyna 3D',e)}}return r}}
