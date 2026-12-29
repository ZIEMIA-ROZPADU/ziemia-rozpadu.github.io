/* ================= 117: WALKA 3D =================
   Strzelanie i broń biała w widoku z pierwszej osoby.
   • pocisk leci dokładnie tam, gdzie środek ekranu (też na wzniesieniach i przy odrzucie),
   • za zasięgiem broni pocisk leci dalej, tylko słabiej rani: spad17(),
   • rozrzut liczy jedna funkcja rozrzut17(); celownik pokazuje dokładnie to samo,
   • odrzut podnosi celowanie i sam wraca (F3.odr), szybki klik czeka na gotową broń (F3.buf),
   • pola trafień: osobna głowa, wydłużone ciało zwierząt według obrotu modelu,
   • broń biała: BIAL17 (zasięg, łuk, ile celów), seria trzech ciosów, prawy przycisk = mocny cios; stan zamachu w F3.mel. */
const BIAL17={knife:{r:1.6,luk:.62,ile:1,kon:'pch',moc:'pch'},machete:{r:1.8,luk:.42,ile:2,kon:'pch',moc:'gora'},pipe:{r:1.75,luk:.5,ile:2,kon:'gora',moc:'gora'},axe:{r:1.75,luk:.5,ile:2,kon:'gora',moc:'gora'},pick:{r:1.75,luk:.62,ile:1,kon:'gora',moc:'gora'},hammer:{r:1.8,luk:.5,ile:2,kon:'gora',moc:'gora'},fists:{r:1.45,luk:.62,ile:1,kon:'pch',moc:'pch'}};
const ODR17={pistol:.016,rifle:.017,sniper:.045,shotgun:.04,pump:.042,smg:.0085,lmg:.0095,arc:.005,crossbow:.01,heavy:.014};
const okoY17=()=>F3.cam?F3.cam.position.y:EYE+F3.z+(F3.gh||0);
const bronV17=()=>player.weapon?ITEMS[player.weapon.id].vis:'fists';

/* ---------- pola trafień ---------- */
function gdzie17(a){const m=F3.models&&F3.models.get(a.id),y=m?m._yaw||0:0;return[Math.sin(y),Math.cos(y)]}
function walec17(ox,oy,oz,dx,dy,dz,cx,cy,r,y0,y1){const fx=ox-cx,fy=oy-cy,A=dx*dx+dy*dy,C=fx*fx+fy*fy-r*r;if(A<1e-9)return null;const B=2*(fx*dx+fy*dy),q=B*B-4*A*C;if(q<0)return null;
  let t=(-B-Math.sqrt(q))/(2*A);const t2=(-B+Math.sqrt(q))/(2*A);if(t2<.05)return null;if(t<.05)t=.05;let z=oz+dz*t;
  if(z>y1){if(dz>=0)return null;t=(y1-oz)/dz;if(t>t2||t<.05)return null;z=y1}else if(z<y0){if(dz<=0)return null;t=(y0-oz)/dz;if(t>t2||t<.05)return null;z=y0}return{t,z}}
function kula17(ox,oy,oz,dx,dy,dz,cx,cy,cz,r){const fx=ox-cx,fy=oy-cy,fz=oz-cz,b=fx*dx+fy*dy+fz*dz,q=b*b-(fx*fx+fy*fy+fz*fz-r*r);if(q<0)return null;const t=-b-Math.sqrt(q);return t>.05?{t,z:oz+dz*t}:null}
/* zwraca {t,z,head} albo null; luz rośnie lekko z odległością, żeby daleki cel nie wymagał trafienia w piksel */
function trafCel17(a,ox,oy,oz,dx,dy,dz){const b=actorBox(a),g=hWalk(a.px,a.py),d=Math.hypot(a.px-ox,a.py-oy),luz=Math.min(.07,d*.0055)+(F3.mobile?.05:0);
  const W=(cx,cy,r,y0,y1)=>walec17(ox,oy,oz,dx,dy,dz,cx,cy,r+luz,g+y0-luz*.5,g+y1+luz*.5);let k=null,h=null;
  if(a.beast==='dog'||a.beast==='rat'||a.beast==='beetle'){const f=gdzie17(a),s=a.scale||1,l=(a.beast==='dog'?.24:a.beast==='rat'?.13:.15)*s,r=(a.beast==='dog'?.2:a.beast==='rat'?.17:.27)*s;
    for(const q of[-l,0,l]){const w=W(a.px+f[0]*q,a.py+f[1]*q,r,b.y0,b.y1*(a.beast==='dog'?.9:1));if(w&&(!k||w.t<k.t))k=w}
    if(a.beast==='dog')h=kula17(ox,oy,oz,dx,dy,dz,a.px+f[0]*.46*s,a.py+f[1]*.46*s,g+.66*s,.14*s+luz*.6)}
  else if(b.head&&!a.giant&&!a.beast&&b.y1<2){const s=a.scale||1;k=W(a.px,a.py,.23*s,0,.97*s);h=kula17(ox,oy,oz,dx,dy,dz,a.px,a.py,g+1.09*s,.15*s+luz*.5)}
  else{k=W(a.px,a.py,b.r,b.y0,b.y1);if(k&&b.head&&k.z-g>=b.head)k.head=true}
  if(h&&(!k||h.t<k.t+.22))return{t:h.t,z:h.z,head:true};return k}
rayHit=function(ox,oy,oz,dx,dy,dz,maxD){const W=wallDist(ox,oy,oz,dx,dy,dz,maxD);let best=null,bt=W.t;
  for(const a of actors){if(a===player||!a.alive||a.gone||a.down&&!palny20(a))continue;const fx=a.px-ox,fy=a.py-oy,al=fx*dx+fy*dy;if(al<-1||al>bt+1.6)continue;const l=Math.hypot(dx,dy)||1e-6;if(Math.abs(fx*dy-fy*dx)/l>1.3)continue;
    const q=trafCel17(a,ox,oy,oz,dx,dy,dz);if(!q||q.t<=.05||q.t>=bt)continue;bt=q.t;best={a,head:!!q.head}}
  return{actor:best&&best.a,head:best&&best.head,t:bt,wall:!best?W:null}};
{const _f=fpsTarget;fpsTarget=function(D){if(!F3.active)return _f.apply(this,arguments);const cp=Math.cos(F3.pitch),r=rayHit(FP.x,FP.y,okoY17(),Math.cos(FP.a)*cp,Math.sin(FP.a)*cp,Math.sin(F3.pitch),D||20);if(r.actor)return r.actor;return(D||20)>3?null:_f.apply(this,arguments)}}

/* ---------- strzał ---------- */
function rozrzut17(vis){const spd=Math.hypot(F3.vx,F3.vy);let s=SPREAD[vis]||.015;const sr=vis==='shotgun'||vis==='pump';
  if(!sr)s*=spd<.7&&F3.ground?.5:1;s+=Math.max(0,spd-.7)*.0034;if(!F3.ground)s+=.024;if(player.sneak)s*=.7;s+=F3.spread;return s*(1-.65*Math.min(1,F3.zoom*1.1)*(sr?.45:1))}
/* pełna siła do zasięgu broni, potem łagodny spadek do 30% */
const spad17=(t,w)=>{const z=w.ammo==='a12'?w.range*.8:w.range;return t<=z?1:Math.max(.3,1-(t-z)/(z*1.1)*.7)};
const daleko17=w=>w.ammo==='a12'?w.range*2.4:w.energy?w.range+3:Math.min(42,w.range*2.6);
function material17(W){if(!W)return'';if(W.ground){const g=inb(Math.round(W.x),Math.round(W.y))?ground[idx(Math.round(W.x),Math.round(W.y))]:'dirt';return['asphalt','road_l','concrete','floor','tiles','floor_m'].includes(g)?'beton':g==='grass'?'trawa':g==='mud'||g==='water'?'bloto':'ziemia'}
  if(W.prop){const t=W.prop.type;return['crate','boxes','table','bed','board','stall','workbench'].includes(t)?'drewno':['car','barrel','tank','pipe','locker','bars','terminal','piec','purifier','gasholder','pump','valve'].includes(t)?'metal':'beton'}
  const w=W.tx!=null&&walls[idx(W.tx,W.ty)];return!w?'beton':w.t==='wood'?'drewno':w.t==='scrap'||w.t==='bus'?'metal':w.t==='brick'?'cegla':w.t==='tirewall'?'guma':'beton'}
let UDT17=0;
function uderz17(m,x,z,y,dx,dy,s){const k=s||1;
  if(m==='metal'){sparks3(x-dx*.03,z,y-dy*.03,9*k|0,0xffc060,3.6);puff3(x,z,y,0x6a6660,1,.12,.3,.15)}
  else if(m==='drewno'){sparks3(x,z,y,6*k|0,0x8a6238,2.4);puff3(x,z,y,0x9a7a54,1,.2,.5,.15)}
  else if(m==='cegla'){sparks3(x,z,y,5*k|0,0xa0553a,2.2);puff3(x,z,y,0xa06a52,2,.22,.7,.2)}
  else if(m==='trawa'){sparks3(x,z,y,4*k|0,0x5a6a2a,2);puff3(x,z,y,0x7a7050,1,.2,.5,.3)}
  else if(m==='bloto'){sparks3(x,z,y,6*k|0,0x3a3022,2.4)}
  else if(m==='ziemia'){sparks3(x,z,y,5*k|0,0x7a6242,2.6);puff3(x,z,y,0x9a8260,2,.26,.8,.4)}
  else if(m!=='guma'){sparks3(x,z,y,4*k|0,0xffe0a0,2.6);puff3(x,z,y,0xa8a196,2,.22,.7,.2)}
  if(muted||!AC||performance.now()-UDT17<45)return;UDT17=performance.now();const t=AC.currentTime+.012,d=Math.max(.25,1-Math.hypot(x-FP.x,y-FP.y)/22);
  if(m==='metal'){tone(t,.09,'triangle',1500+Math.random()*900,700,.10*d);noise(t,.05,'highpass',3500,.12*d)}else if(m==='drewno')noise(t,.07,'bandpass',520,.3*d,2);else noise(t,.06,'lowpass',m==='ziemia'||m==='trawa'||m==='bloto'?700:1700,.2*d)}

/* łuski */
const LUS17={L:[],g:null};
function luska17(vis){if(F3.mobile&&LUS17.L.length>8)return;if(LUS17.s!==F3.scene){LUS17.s=F3.scene;LUS17.L=[];LUS17.k=0}
  let q;if(LUS17.L.length<16){const sr=vis==='shotgun'||vis==='pump';q=new THREE.Mesh(cyl3(.007,.007,.026,7),matC('#b8903c',{metalness:.85,roughness:.35}));F3.scene.add(q);LUS17.L.push(q)}else q=LUS17.L[LUS17.k=(LUS17.k+1)%16];
  const gr=vis==='shotgun'||vis==='pump';q.scale.setScalar(gr?1.7:1);q.material=gr?matC('#a02c1c',{roughness:.5}):matC('#b8903c',{metalness:.85,roughness:.35});const p=new THREE.Vector3(.17,-.12,-.4);F3.cam.localToWorld(p);q.position.copy(p);q.visible=true;const a=FP.a+Math.PI/2+(Math.random()-.5)*.5,v=1.1+Math.random()*.7;
  q._v=[Math.cos(a)*v+F3.vx*.6,1.5+Math.random()*.7,Math.sin(a)*v+F3.vy*.6];q._r=[Math.random()*20-10,Math.random()*20-10];q._t=0}
function luskiTik17(dt){if(LUS17.s!==F3.scene)return;for(const q of LUS17.L){if(!q.visible)continue;q._t+=dt;if(q._t>5){q.visible=false;continue}if(q._st)q._st=q._t<.05?0:q._st;const g=hWalk(q.position.x,q.position.z)+.01;
  if(q.position.y<=g&&q._v[1]<=0){if(Math.abs(q._v[1])>.8){q._v[1]*=-.32;q._v[0]*=.5;q._v[2]*=.5;q._r[0]*=.5;if(!muted&&AC)tone(AC.currentTime+.01,.03,'triangle',3200+Math.random()*900,null,.02)}else{q.position.y=g;q.rotation.x=Math.PI/2;continue}}
  q._v[1]-=9.8*dt;q.position.x+=q._v[0]*dt;q.position.y=Math.max(g,q.position.y+q._v[1]*dt);q.position.z+=q._v[2]*dt;q.rotation.x+=q._r[0]*dt;q.rotation.z+=q._r[1]*dt}}

/* zachwianie: mocne trafienie przerywa zamiar, ale nie da się tak trzymać wroga bez końca */
function zachwiej17(t,s,mocno){if(!t.alive||t.net||t.giant||t.lava||t.boss&&!mocno)return;if((t.zchT||0)>TIME&&!mocno)return;if(mocno&&(t.zchM||0)>TIME)return;t.zchT=TIME+1.3;if(mocno)t.zchM=TIME+1.1;
  if(!t.charging&&!t.leap){t.tel=null;t.stunT=Math.max(t.stunT||0,t.boss?s*.5:s);t.cd=Math.max(t.cd||0,s+.1)}}
function odrzut17(vis){const k=(ODR17[vis]||.012)*(F3.zoom>.5?.72:1)*(player.sneak?.85:1)*(F3.mobile?.6:1),o=F3.odr||(F3.odr={p:0,y:0,cp:0,cy:0,t:0});o.p+=k*(.85+Math.random()*.3);o.y+=k*(Math.random()-.42)*.5;o.t=0}
function odrzutTik17(dt){const o=F3.odr;if(!o)return;o.t+=dt;if(o.t>.07){const f=Math.exp(-dt*7);o.p*=f;o.y*=f}const q=Math.min(1,dt*26),dp=(o.p-o.cp)*q,dy=(o.y-o.cy)*q;o.cp+=dp;o.cy+=dy;F3.pitch=clamp(F3.pitch+dp,-1.45,1.45);FP.a+=dy}

f3FireOne=function(w,vis,aimed,mult){
  if(!player.alive||!player.weapon||player.weapon.mag<=0)return;
  player.weapon.mag--;player.recoil=.12;const sr=vis==='sniper'||vis==='pump'||vis==='shotgun',cz=w.energy?0x8fd0ff:0xffc070;
  flash3(FP.x+Math.cos(FP.a)*.6,okoY17()-.1,FP.y+Math.sin(FP.a)*.6,cz,sr?2.6:1.7,sr?7:5,.06);F3.kick=Math.min(1,F3.kick+(sr?1:.55));F3.muzzleT=.055;
  sfx(w.energy?'zap':w.burst?'shot':w.ammo==='a12'?'shotgun':w.ammo==='a762'?'rifle':'shot');
  const pel=w.ammo==='a12'?7:1,R=rozrzut17(vis),ox=FP.x,oy=FP.y,oz=okoY17(),isSneak=combat&&combat.sneakT,by=new Map(),marks=[],maxD=daleko17(w);let pHit=0,near=false;
  F3.spread=Math.min(.055,F3.spread+(vis==='smg'||vis==='lmg'||vis==='heavy'?.0075:.013));
  const mz=F3.muzzleWorld();if(!w.energy&&vis!=='crossbow'){puff3(mz.x,mz.y,mz.z,0xb8b0a4,sr?2:1,sr?.16:.1,.45,.35);if(vis!=='shotgun')luska17(vis)}
  // kierunki liczone z widoku kamery: rozrzut jest kołem w środku ekranu
  const ca=Math.cos(FP.a),sa=Math.sin(FP.a),cp=Math.cos(F3.pitch),sp=Math.sin(F3.pitch);
  for(let k=0;k<pel;k++){const q=Math.random()*6.283,u=R*(pel>1?Math.sqrt((k+Math.random())/pel):Math.pow(Math.random(),.7)),e1=Math.cos(q)*u,e2=Math.sin(q)*u;
    let dx=ca*cp-sa*e1-ca*sp*e2,dy=sa*cp+ca*e1-sa*sp*e2,dz=sp+cp*e2;const l=Math.hypot(dx,dy,dz);dx/=l;dy/=l;dz/=l;
    const r=rayHit(ox,oy,oz,dx,dy,dz,maxD),hx=ox+dx*r.t,hy=oy+dy*r.t,hz=oz+dz*r.t,P=new THREE.Vector3(hx,hz,hy);
    if(r.actor){pHit++;marks.push({p:P,hit:1,head:r.head})}else{marks.push({p:P,hit:0});if(!near)near=f3NearMiss(ox,oy,oz,dx,dy,dz,r.t)}
    f3Tracer(mz,P,w.energy?0x8fd0ff:0xffd28a);
    if(r.actor){const t=r.actor;let dm=rnd(w.dmg[0],w.dmg[1])*(mult||1)*spad17(r.t,w);if(pel>1)dm=dm/3.6;if(r.head)dm*=1.8;if(isSneak===t.id)dm*=(perkLv('cien')>=2?3.5:perk('cien')?2.5:2);if(aimed)dm*=1.15;
      const o=by.get(t)||{d:0,n:0,head:false,z:hz,x:hx,y:hy};o.d+=dm;o.n++;o.head=o.head||r.head;by.set(t,o);
      if(t.mech||t.kind==='turret'||t.kind==='struct')uderz17('metal',hx,hz,hy,dx,dy);else{sparks3(hx,hz,hy,8,0x9a1a10,2.4);puff3(hx,hz,hy,0x7a1a12,1,.14,.35,.1)}}
    else if(r.wall&&r.t<maxD-.1){r.wall.x=hx;r.wall.y=hy;if(!r.wall.ground&&r.wall.tx!=null)f3Decal(hx,hz,hy,dx,dy);if(k<4)uderz17(material17(r.wall),hx,hz,hy,dx,dy,pel>1?.6:1)}}
  odrzut17(vis);let tot=0,head=false;for(const t of[...by.keys()])if(nie19(t)){by.delete(t);pHit=0}
  for(const[t,o]of by){let dr=drOf(t);if(w.energy)dr=Math.floor(dr/2);const dm=Math.max(1,Math.round(o.d)-(o.head?0:dr));
    if(state.mode!=='combat'&&t.faction!=='hostile'&&t.faction!=='neutral')continue;
    if(state.mode!=='combat'&&t.faction==='hostile'){alertGroup(t.group,t);startCombat({sneakT:player.sneak&&!t.aware?t.id:null})}
    const mocny=o.head||o.n>=4||dm>=t.maxHp*.28;dealDamage(t,dm,player,{crit:o.head,sneak:isSneak===t.id,energy:w.energy,hz:o.z-hWalk(t.px,t.py),hx:o.x,hy:o.y,shotgun:pel>1});tot+=dm;head=head||o.head;
    if(mocny)zachwiej17(t,o.n>=4?.45:.3);
    F3.hitmark=.22;if(o.head)F3.headmark=.35;sfx(o.head?'head':'hitm');f3DmgText(o.x,o.z+.25,o.y,dm,o.head);if(!t.alive)F3.killmark=.6;if(o.head)f3Headshot(!t.alive,t)}
  if(isSneak&&combat)combat.sneakT=null;
  F3.shots=(F3.shots||0)+1;if(pHit)F3.hits=(F3.hits||0)+1;for(const m of marks.slice(0,pel>1?7:1))F3.marks.push(Object.assign(m,{t:0}));
  if(pHit)F3.fb={t:0,hit:1,head,txt:(head?'GŁOWA':'TRAFIONY')+(pel>1?` ${pHit}/${pel}`:'')+` −${tot}`};else{F3.fb={t:0,hit:0,txt:near?'PUDŁO — o włos!':'PUDŁO'};sfx('miss')}
  updateHUD()};

/* ---------- broń biała ---------- */
f3Fire=function(aimed,moc){
  if(player.cd>0||player.reloadT>0||busy||F3.switchT>0||!player.alive)return false;
  const w=weaponOf(player),vis=player.weapon?ITEMS[player.weapon.id].vis:null;
  if(w.ranged&&player.weapon.mag<=0){startReload();sfx('click');return true}
  const fw=FPSW[vis||'fists']||[rtCd(w)*.6,1],h=player.hasteT>0?.5:1;
  if(!w.ranged){cios17(w,vis||'fists',fw,h,moc);return true}
  player.cd=fw[0]*h;f3FireOne(w,vis,aimed,fw[1]);return true};
function cios17(w,vis,fw,h,moc){const B=BIAL17[vis]||BIAL17.pipe,o=F3.mel||F3.melK,cd=fw[0]*h*(moc?1.75:1);
  const n=moc?0:o&&!o.moc&&TIME-o.kon<.5&&o.vis===vis?(o.n+1)%3:0,rodz=moc?B.moc:n===2?B.kon:n?'lewo':'prawo';
  player.cd=cd*(n===2?1.25:1);const T=Math.min(.62,Math.max(.24,player.cd*.96));
  F3.mel={w,vis,B,n,moc:!!moc,rodz,t:0,T,uder:(moc?.46:.34)*T,zad:false,stop:0,kon:TIME+T,mult:fw[1]*(moc?1.9:n===2?1.35:1)};F3.swing=0;
  sfx('swing');if(moc&&!muted&&AC)noise(AC.currentTime+.05,.2,'bandpass',420,.22,1);
  // doskok: krótki krok do wroga, na którego patrzysz
  const ca=Math.cos(FP.a),sa=Math.sin(FP.a);let best=null,bv=0;for(const a of actors){if(a===player||!a.alive||a.gone||a.down&&!palny20(a)||a.faction!=='hostile')continue;const dx=a.px-FP.x,dy=a.py-FP.y,d=Math.hypot(dx,dy);if(d>B.r+1||d<.1)continue;const f=(dx*ca+dy*sa)/d;if(f<.72)continue;const v=f*2-d*.4;if(!best||v>bv){best=a;bv=v}}
  if(best){const dx=best.px-FP.x,dy=best.py-FP.y,d=Math.hypot(dx,dy);F3.mel.cel=best;if(F3.ground&&d>1.05){const v=Math.min(moc?7:5,(d-.95)*(moc?8.5:7));F3.vx+=dx/d*v;F3.vy+=dy/d*v}}
  player.lunge=.18;if(typeof tip3==='function')tip3('nozem','<b>Broń biała w 3D:</b> trzeci cios z rzędu jest najmocniejszy. Mocny cios: <b>prawy przycisk</b> albo „Celuj” na telefonie. Przerywa atak wroga. Cios w plecy boli bardziej.')}
function trafCios17(o){const B=o.B,w=o.w,ca=Math.cos(FP.a),sa=Math.sin(FP.a),r=B.r+(o.rodz==='pch'?.2:0),luk=o.rodz==='pch'?Math.max(.8,B.luk):o.rodz==='gora'?.74:B.luk,ile=o.rodz==='pch'||o.rodz==='gora'?1:B.ile,L=[];
  for(const a of actors){if(a===player||!a.alive||a.gone||a.down&&!palny20(a)||(a.faction!=='hostile'&&a.faction!=='neutral'))continue;const dx=a.px-FP.x,dy=a.py-FP.y,d=Math.hypot(dx,dy),gr=a.giant?.45:0;if(d>r+gr)continue;const f=d<.35?1:(dx*ca+dy*sa)/d;if(f<luk-gr*.5)continue;
    if(a.faction==='neutral'&&f<.93)continue;const z=okoY17()-.25-hWalk(FP.x,FP.y);if(z>(actorBox(a).y1||1)+.9)continue;const W=wallDist(FP.x,FP.y,okoY17()-.2,dx/(d||1),dy/(d||1),0,Math.max(.1,d-.3));if(W.t<d-.45)continue;L.push({a,d,v:f*1.5-d*.5+(a===o.cel?.4:0)})}
  for(let i=L.length-1;i>=0;i--)if(nie19(L[i].a))L.splice(i,1); // biała opaska: ludzi nie bijemy
  L.sort((p,q)=>q.v-p.v);if(!L.length&&o.t<o.T*.6)return;o.zad=true;F3.shots=(F3.shots||0)+1;
  if(!L.length){const cp=Math.cos(F3.pitch),W=wallDist(FP.x,FP.y,okoY17(),ca*cp,sa*cp,Math.sin(F3.pitch),1.35);if(W.t<1.3){const x=FP.x+ca*cp*W.t,y=FP.y+sa*cp*W.t,z=okoY17()+Math.sin(F3.pitch)*W.t;W.x=x;W.y=y;const m=material17(W);uderz17(m,x,z,y,ca,sa,1.3);if(!W.ground&&W.tx!=null)rysa17(x,z,y,o);o.stop=.06;o.odb=1;F3.kick=Math.min(1,F3.kick+.35);if(m==='metal'&&!muted&&AC)tone(AC.currentTime+.01,.18,'triangle',980,620,.12)}else F3.fb={t:0,hit:0,txt:'PUDŁO'};return}
  F3.hits=(F3.hits||0)+1;let tot=0,kr=false,pl=false;
  L.slice(0,ile).forEach((q,i)=>{const t=q.a;if(state.mode!=='combat'&&t.faction==='hostile'){alertGroup(t.group,t);startCombat({sneakT:player.sneak&&!t.aware?t.id:null})}
    let dm=(rnd(w.dmg[0],w.dmg[1])+meleeBonus())*o.mult*(i?.6:1);const f=gdzie17(t),dl=q.d||1,sn=combat&&combat.sneakT===t.id,zad=!t.beast&&!t.giant&&t.kind!=='turret'&&t.kind!=='struct'&&(f[0]*(t.px-FP.x)+f[1]*(t.py-FP.y))/dl>.45;
    if(sn)dm*=perkLv('cien')>=2?3.5:perk('cien')?2.5:2;else if(zad){dm*=1.5;pl=true}
    const crit=Math.random()*100<critChance(false)+(o.rodz==='pch'?6:0);if(crit)dm*=1.8;dm=Math.max(1,Math.round(dm)-(crit?0:drOf(t)));
    const hz=o.rodz==='pch'?.85:o.rodz==='gora'?1.05:.95,g=hWalk(t.px,t.py),x=t.px-(t.px-FP.x)/dl*.2,y=t.py-(t.py-FP.y)/dl*.2,z=g+Math.min(hz,(actorBox(t).y1||1)*.8);
    dealDamage(t,dm,player,{crit,sneak:sn});if(sn&&combat)combat.sneakT=null;tot+=dm;kr=kr||crit;zachwiej17(t,o.moc?.75:o.n===2?.45:.22,o.moc||o.n===2);
    if(t.mech||t.kind==='turret'||t.kind==='struct')uderz17('metal',x,z,y,ca,sa,1.4);else{const s=o.rodz==='lewo'?-1:o.rodz==='prawo'?1:0;sparks3(x,z,y,o.moc?18:11,0x9a1a10,2.6);sparks3(x-sa*s*-.2,z,y+ca*s*-.2,6,0x7a1008,3.4);puff3(x,z,y,0x7a1a12,1,.18,.4,.1)}
    f3DmgText(x,z+.2,y,dm,false);F3.marks.push({p:new THREE.Vector3(x,z,y),hit:1,head:crit,t:0});if(!t.alive)F3.killmark=.6});
  F3.fb={t:0,hit:1,head:kr,txt:(kr?'KRYTYK':pl?'W PLECY':o.moc?'MOCNY CIOS':'TRAFIONY')+` −${tot}`};F3.hitmark=.22;sfx('hitm');o.stop=o.moc?.1:.055;F3.kick=Math.min(1,F3.kick+(o.moc?.45:.2));F3.shake=Math.max(F3.shake||0,o.moc?.12:.05);
  if(!muted&&AC){const t=AC.currentTime+.01,ostrze=o.vis==='knife'||o.vis==='machete'||o.vis==='axe';noise(t,.1,'lowpass',ostrze?1500:600,.5);if(ostrze)noise(t,.09,'bandpass',2600,.16,1.6);else tone(t,.12,'sine',130,55,.4)}}
function rysa17(x,z,y,o){f3Decal(x,z,y,0,0);const d=F3.decals[F3.decals.length-1];if(d){const s=o.rodz==='lewo'?-.7:o.rodz==='prawo'?.7:0;d.scale.set(o.rodz==='pch'?.5:2.4,.35,1);d.rotateZ(-d.rotation.z+s)}}
/* ruch ręki: klucze [postęp, x, y, z, obrót x, y, z] */
const POZ17={prawo:[[0,0,0,0,0,0,0],[.26,.08,.1,.02,.28,-.45,-.45],[.36,.0,.11,-.12,-.05,.15,.1],[.5,-.22,.04,-.14,-.2,.62,.5],[.66,-.26,-.04,-.05,-.25,.62,.55],[1,0,0,0,0,0,0]],
  lewo:[[0,0,0,0,0,0,0],[.26,-.24,.05,-.04,-.05,.5,.75],[.36,-.12,.08,-.15,-.08,.2,.35],[.5,.08,.06,-.13,-.18,-.4,-.55],[.66,.12,-.02,-.02,-.18,-.42,-.6],[1,0,0,0,0,0,0]],
  pch:[[0,0,0,0,0,0,0],[.3,.03,-.01,.12,.12,.05,.25],[.42,-.12,.09,-.24,-.12,.2,.1],[.54,-.13,.09,-.28,-.12,.22,.1],[.75,-.04,.02,-.05,-.05,.08,.05],[1,0,0,0,0,0,0]],
  gora:[[0,0,0,0,0,0,0],[.32,-.02,.12,.06,.75,.05,-.1],[.44,-.1,.16,-.1,-.05,.15,.1],[.55,-.13,.05,-.18,-.6,.2,.12],[.72,-.12,-.04,-.08,-.65,.18,.1],[1,0,0,0,0,0,0]]};
function poza17(vm,o){const K=POZ17[o.rodz],k=Math.min(1,o.t/o.T)*1,pr=o.moc?Math.pow(k,1.25):k;let i=1;while(i<K.length-1&&pr>K[i][0])i++;const a=K[i-1],b=K[i];let u=Math.max(0,Math.min(1,(pr-a[0])/(b[0]-a[0])));u=u*u*(3-2*u);const q=j=>a[j]+(b[j]-a[j])*u,s=o.odb&&pr>.4?.55:1,m=o.moc?1.15:1;
  vm.position.x+=q(1)*s*m;vm.position.y+=q(2)*s*m;vm.position.z+=q(3)*s*m;vm.rotation.set(q(4)*s*m,q(5)*s,q(6)*s)}
/* smuga za ostrzem */
function smuga17(o){let g=F3.smg17;if(!g||g.parent!==F3.vmScene){const c=canvasTex(128,32,(c,w,h)=>{const r=c.createLinearGradient(0,0,w,0);r.addColorStop(0,'rgba(255,255,255,0)');r.addColorStop(.8,'rgba(255,250,235,.75)');r.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=r;c.fillRect(0,0,w,h);c.globalCompositeOperation='destination-in';const v=c.createLinearGradient(0,0,0,h);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(.35,'#000');v.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=v;c.fillRect(0,0,w,h)},{});
    const G=new THREE.BufferGeometry(),n=14,P=[],U=[],I=[];for(let i=0;i<=n;i++){const a=(i/n-.5)*1.9;for(const r of[.42,.6]){P.push(Math.sin(a)*r,(r-.5)*.25,-Math.cos(a)*r);U.push(i/n,r>.5?0:1)}if(i<n)I.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2)}G.setAttribute('position',new THREE.Float32BufferAttribute(P,3));G.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));G.setIndex(I);
    g=F3.smg17=new THREE.Mesh(G,new THREE.MeshBasicMaterial({map:c,transparent:true,depthWrite:false,depthTest:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending}));F3.vmScene.add(g)}
  const p=o?o.t/o.T:9,on=o&&o.rodz!=='pch'&&o.vis!=='fists'&&p>.3&&p<.62;g.visible=!!on;if(!on)return;const u=(p-.3)/.32,L=o.rodz==='lewo'?-1:1;
  g.position.set(0,o.rodz==='gora'?.05:-.12,-.05);g.scale.set(L,1,1);g.material.opacity=(1-u)*(o.moc?.5:.32);if(o.rodz==='gora')g.rotation.set(-.2-u*.5,0,Math.PI/2*-1);else g.rotation.set(.1,(.5-u)*.9*L,-.32*L)}

/* ---------- co klatkę ---------- */
{const _u=f3Update;f3Update=function(dt){const r=_u.apply(this,arguments);if(!F3.active)return r;try{odrzutTik17(dt);luskiTik17(dt);F3.spread=Math.max(0,F3.spread*Math.exp(-dt*4.2));
    const w=weaponOf(player),bi=!w.ranged,md=FP.mdown&&!modalKind;
    if(bi){F3.zoom=0;if(F3.zoomHeld&&!F3.zh17&&!modalKind)F3.mocB=.3;F3.zh17=F3.zoomHeld}else{F3.zh17=F3.zoomHeld;F3.mocB=0}
    // szybki klik nie ginie: czeka chwilę, aż broń będzie gotowa
    if(md)F3.buf=0;else if(F3.buf>0){F3.buf-=dt;if(!modalKind&&!busy&&!(player.cd>0)){F3.buf=0;f3Fire(F3.zoom>.5)}}
    if(F3.mocB>0){F3.mocB-=dt;if(!modalKind&&!busy&&!(player.cd>0)){if(f3Fire(false,true))F3.mocB=0}}
    const o=F3.mel;if(o){if(o.stop>0)o.stop-=dt;else o.t+=dt;if(!o.zad&&o.t>=o.uder)trafCios17(o);if(o.t>=o.T||o.vis!==bronV17()){F3.mel=null;F3.melK=o}}
  }catch(e){if(!F3.w17e){F3.w17e=1;console.warn('walka 3D',e)}}return r}}
cv.addEventListener('pointerdown',e=>{if(F3.active&&FP.on&&FP.locked&&e.button===0&&!modalKind)F3.buf=.24});
// telefon: krótkie dotknięcie przycisku też się liczy, nawet jeśli zmieściło się między klatkami
document.addEventListener('pointerdown',e=>{try{if(!F3.active||modalKind||!e.target.closest)return;if(e.target.closest('#fFire'))F3.buf=.24;else if(e.target.closest('#fAim')&&!weaponOf(player).ranged){F3.mocB=.3;F3.zh17=true}}catch(_){}},true);
setInterval(()=>{try{if(!F3.active)return;const b=document.querySelector('#fAim em');if(b){const t=weaponOf(player).ranged?'Celuj':'Mocno';if(b.textContent!==t)b.textContent=t}}catch(e){}},500);
