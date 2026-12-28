/* ================= v119: GRA WE DWÓCH — ŚMIERĆ WROGÓW, TRAMWAJ KOLEGI, WSPÓLNE STOSY =================
   A. Napastnicy z fal i z talerza dostają własny klucz sieciowy (a.nk). Wcześniej kilku z tego samego pola miało
      jeden klucz i śmierć pierwszego ukrywała resztę. Wieść o śmierci idzie trzy razy, bo sieć potrafi ją zgubić.
   B. Obecność gracza niesie pole tr = [x,y,kąt,wysokość,pochylenie] jadącego wagonu (tramPr19).
   C. Zdarzenie „stos”: cała zawartość rzeczy odłożonych na ziemię w polu (x,y). Pusta lista = ktoś zabrał wszystko. */

/* ---------- A. wrogowie ---------- */
let nk19=0;
{const _e=enemy;enemy=function(){const a=_e.apply(this,arguments);try{if(a&&!a.nk&&(a.raid||a.ufoW)&&!a.boss)a.nk=`${a.type}#${String(MP.myPeer||'').slice(-6)}${(Date.now()%1e6).toString(36)}${(++nk19).toString(36)}`}catch(e){}return a}}
const SMIERC19=[];
{const _k=kill;kill=function(t,att){const r=_k.apply(this,arguments);try{if(t&&t.kind==='enemy'&&!t.netKill&&!t.alive&&netOn_()){const n=performance.now(),k=netKey(t),L=mpLayer();for(const d of[500,1500,4000])SMIERC19.push({k,L,t:n+d,a:t});if(SMIERC19.length>90)SMIERC19.splice(0,SMIERC19.length-90)}}catch(e){}return r}}
// trafienie, po którym odbicie „padło” u mnie: czekam na potwierdzenie prowadzącego
{const _d=dealDamage;dealDamage=function(t,dmg,att){const odb=t&&t.net&&t.alive&&netOn_()&&dmg>0,r=_d.apply(this,arguments);if(odb&&t.alive&&t.hp<=1.5)t.pad19={t:performance.now(),d:Math.round(dmg),n:0,moje:att===player||!!(att&&att.follower)};return r}}
setInterval(()=>{try{if(!player||state.mode==='title')return;const n=performance.now(),on=netOn_();
  for(let i=SMIERC19.length-1;i>=0;i--){const q=SMIERC19[i];if(n<q.t)continue;SMIERC19.splice(i,1);if(on&&!q.a.alive&&q.L===mpLayer())MP.room.emit('dead',{L:q.L,k:q.k}).catch(()=>{})}
  for(const a of actors){const p=a.pad19;if(!p)continue;if(!a.alive||a.gone||a.hp>1.5&&n-p.t>300){delete a.pad19;continue}
    if(a.net&&on){if(n-p.t>700*(p.n+1)&&p.n<3){p.n++;MP.room.emit('hit',{L:mpLayer(),k:netKey(a),d:p.d,to:a.net.o,c:0}).catch(()=>{})}continue}
    // prowadzący zamilkł, a wróg ma u mnie 1 PŻ, bo już go dobiłem: domykam śmierć u siebie
    delete a.pad19;if(a.hp<=1.5&&p.moje){a.hp=0;kill(a,player)}}
}catch(e){if(!NET.e19){NET.e19=1;console.warn('śmierć wspólna',e)}}},200);

/* ---------- B. tramwaj kolegi ---------- */
function tramPr19(){const T=TRW;if(!player.ride18||!T.j||!F3.active)return null;const r=(v,k)=>Math.round(v*k)/k;return[r(T.x,20),r(T.y,20),r(katR(T.a,0),200),r(T.h,50),r(T.p||0,200)]}
const wag19=r=>{const q=r.tr,n=performance.now();if(!q){r.tw=null;return null}const w=r.tw||(r.tw={x:q[0],y:q[1],a:q[2],h:q[3],p:q[4],t:n}),dt=Math.min(.2,(n-w.t)/1000),k=1-Math.exp(-dt*7);w.t=n;
  if(Math.hypot(q[0]-w.x,q[1]-w.y)>12){w.x=q[0];w.y=q[1];w.a=q[2]}else{w.x+=(q[0]-w.x)*k;w.y+=(q[1]-w.y)*k;w.a+=katR(q[2],w.a)*k}w.h+=(q[3]-w.h)*k;w.p+=(q[4]-w.p)*k;return w};
{const _s=f3Sync;f3Sync=function(){const r=_s.apply(this,arguments);try{if(F3.scene&&f3Big())for(const q of MP.peers.values()){const w=q.g&&(q.L||0)===mpLayer()?wag19(q):null;
    if(!w){if(q.wo){if(q.wo.parent)q.wo.parent.remove(q.wo);q.wo=null}continue}
    if(!q.wo||q.wo.parent!==F3.scene){if(q.wo&&q.wo.parent)q.wo.parent.remove(q.wo);q.wo=wagon18({L:WAG.L,drz:WAG.drz,ok:true,kab:1,seed:17,nr:'17',cel:String(q.name||'').toUpperCase().slice(0,12)});F3.scene.add(q.wo);drzwi18(q.wo,0)}
    q.wo.visible=Math.hypot(w.x-FP.x,w.y-FP.y)<60;q.wo.position.set(w.x,w.h,w.y);q.wo.rotation.set(0,-w.a,w.p,'YXZ')}}catch(e){if(!TRW.e19){TRW.e19=1;console.warn('wagon kolegi',e)}}return r}}
{const _d=drawRemote;drawRemote=function(r){const w=r&&!r.d&&(r.L||0)===mpLayer()&&r.tr?wag19(r):null;if(!w)return _d.apply(this,arguments);
  const s=iso(w.x,w.y),c=ctx;c.save();c.translate(s.x,s.y);if(Math.abs(Math.sin(w.a))>.7)c.scale(-1,1);trCar(c,true);c.restore();
  c.font='600 11px "IBM Plex Mono", monospace';c.textAlign='center';c.lineWidth=3;c.strokeStyle='rgba(8,6,4,.92)';const t=r.name+' · linia 17';c.strokeText(t,s.x,s.y-98);c.fillStyle=shade(r.col,.35);c.fillText(t,s.x,s.y-98)}}

/* ---------- C. rzeczy na ziemi ---------- */
const STOS19={ch:new Map(),peers:'',M:0};
const stSig19=c=>c.items.map(e=>[e.id,e.qty||1,e.mag|0,e.up|0,e.r|0,e.nm||''].join(':')).join('|');
const stWyslij19=(x,y,it)=>{const L=[];for(const e of it.slice(0,40)){const o={id:e.id,qty:e.qty||1};for(const k of['mag','up','r'])if(e[k])o[k]=e[k];if(e.nm)o.nm=e.nm;if(e.m)o.m=e.m;L.push(o)}while(L.length&&JSON.stringify(L).length>2300)L.pop();MP.room.emit('stos',{L:mpLayer(),x,y,it:L}).catch(()=>{})};
function stosOdb19(from,d){let c=corpses.find(c=>c.rzut&&c.x===d.x&&c.y===d.y);const k=d.x+','+d.y;
  if(!d.it.length){if(c){c.items=[];corpses.splice(corpses.indexOf(c),1)}STOS19.ch.delete(k)}
  else{const it=d.it.map(e=>{const o={id:e.id,qty:e.qty||1};if(e.mag!=null)o.mag=num(e.mag,0,200,0);if(e.up)o.up=e.up;if(e.r)o.r=e.r;if(typeof e.nm==='string')o.nm=cleanTxt(e.nm,24);if(e.m)o.m=e.m;return o});
    if(!c){c={x:d.x,y:d.y,name:'Odłożone rzeczy',kind:'wreck',rzut:1,items:[],facing:1,born:Date.now()};corpses.push(c)}c.items=it;STOS19.ch.set(k,stSig19(c))}
  if(modalKind==='loot'&&cheb(player,d)<=1){closeModal();log('Ktoś inny właśnie sięgnął do tego stosu.','l-sys')}}
setInterval(()=>{try{if(!player||state.mode==='title'||!netOn_()){STOS19.ch.clear();STOS19.peers='';return}
  const L=mpLayer(),P=remotesAll().map(r=>r.peer).sort().join()+'|'+L;if(P!==STOS19.peers){STOS19.peers=P;STOS19.ch.clear()}
  const jest=new Set();let n=0;for(const c of corpses){if(!c.rzut||!c.items||!c.items.length)continue;const k=c.x+','+c.y,s=stSig19(c);jest.add(k);if(STOS19.ch.get(k)===s||n>=3)continue;STOS19.ch.set(k,s);n++;stWyslij19(c.x,c.y,c.items)}
  for(const k of[...STOS19.ch.keys()])if(!jest.has(k)){STOS19.ch.delete(k);const[x,y]=k.split(',').map(Number);stWyslij19(x,y,[])}
}catch(e){if(!STOS19.er){STOS19.er=1;console.warn('stosy',e)}}},600);
{const _o=p2pOkEv;p2pOkEv=function(ev,d){if(ev==='stos'){try{return JSON.stringify(d).length<2700}catch(e){return false}}return _o.apply(this,arguments)}}
{const na=room=>{try{room.on('stos',m=>{if(MP.room===room&&!m.sameTab&&player&&state.mode!=='title'&&m.data&&(m.data.L|0)===mpLayer())try{stosOdb19(String(m.peer),m.data)}catch(e){console.warn('stos',e)}},()=>{})}catch(e){}};
  const _m=mpAttach;mpAttach=function(room){const r=_m.apply(this,arguments);na(room);return r};if(MP.room)na(MP.room)}
