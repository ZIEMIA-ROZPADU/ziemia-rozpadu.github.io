/* ================= v120: CIAŁA, KTÓRE NIE LEŻĄ SPOKOJNIE =================
   Każde zwłoki na powierzchni (poza Zajezdnią) gniją. Czas siedzi w c.g20 (sekundy gry), progi w GN20 × mnożnik trudności:
     muchy → chmura rozpadu (dodaje skażenie, woła ścierwojady) → człowiek wstaje jako popromieniec, zwierzę się rozsypuje.
   Zakopać: doZak20(c) → zak20(c), potrzebna saperka i puste zwłoki. Ogień też załatwia sprawę.
   scierw — szczur ścierwojad: idzie do ciała i je zjada, po każdym jest większy.
   popr20 — popromieniec: tylko ogień go zabija (ogien20). Inne ciosy kładą go na LEZ20 sekund.
   golem20 — trzy popromieńce blisko siebie łączą się w golema; kolejne w niego wchodzą.
   Nie gniją: ciała z fabuły (bez pola born), bossowie, maszyny, wydarzenia i stosy rzeczy, ciała ze starych zapisów (c.k20).
   Online ciałem zajmuje się najbliższy gracz (moj20), reszta dostaje zdarzenie „cialo” (op 1 zakopane, 2 zniknęło). */
const GN20={muchy:60,chmura:150,wstan:300},LEZ20=9,GNM20={s:1.6,n:1,b:.75},POM20={s:5,n:8,b:11},SCM20={s:3,n:5,b:7};
Object.assign(ETYPE,{
  scierw:{name:'Szczur ścierwojad',beast:'rat',maxHp:18,maxAp:8,skill:58,ac:8,dr:0,dmg:[3,6],bite:3,xp:22,sight:6,sruby:[0,0],scale:1.3},
  popr20:{name:'Popromieniec',look:'popr20',maxHp:36,maxAp:6,skill:58,ac:2,dr:0,dmg:[4,9],bite:3,xp:48,sight:8,sruby:[0,0],glow:1},
  golem20:{name:'Golem popromienny',look:'golem20',maxHp:170,maxAp:9,skill:66,ac:4,dr:3,dmg:[10,18],bite:4,xp:240,sight:12,sruby:[0,0],glow:1,boss:true,scale:1.55}});
LOOK.popr20={skin:'#9cb060',shirt:'#4e4a3c',coat:'#3e4030',pants:'#34322a',hair:'#5a5a40',hat:'none',mold:'#a8d040',boil:'#d0f070'};
LOOK.golem20={skin:'#6a7e42',shirt:'#4a5630',coat:'#2e3226',pants:'#2a2a20',hair:'#3a3a28',hat:'none',mold:'#a8e040',boil:'#d8ff70'};
P2B.popr20={zomb:1,bald:1,stoop:.16};P2B.golem20={zomb:1,bald:1,belly:2.8,bulk:1.62,stoop:.2,chod:'ciezki'};
Object.assign(RIG_PRESET,{popr20:Object.assign({},RIG_PRESET.utopiec,{face:'mutant'}),golem20:Object.assign({},RIG_PRESET.utopiec,{face:'mutant',belly:1.6,outer:'none',top:'hoodie'})});for(const k of['popr20','golem20'])try{A3F.add(k);PROC_LOOKS.add(k)}catch(e){}
/* popromieniec nosi to, w czym zginął */
function poprLook20(l){if(!LOOK[l]||l==='player'||/^(pr20_|popr20|golem20)/.test(l)||(P2B[l]||{}).robo)return'popr20';const k='pr20_'+l;if(!LOOK[k]){LOOK[k]=Object.assign({},LOOK[l],{skin:'#9cb060',mold:'#a8d040',boil:'#d0f070'});P2B[k]=Object.assign({},P2B[l]||{},{zomb:1,idle:null,stoop:.16});RIG_PRESET[k]=RIG_PRESET[l]?Object.assign({},RIG_PRESET[l],{face:'mutant'}):RIG_PRESET.popr20;try{A3F.add(k);PROC_LOOKS.add(k)}catch(e){}}return k}

/* ---------- ogień ---------- */
let HZ20=0;
const bronOg20=a=>{try{if(!a||!(a.kind==='player'||a.kind==='enemy'||a.kind==='npc'||a.kind==='turret'))return false;return!!weaponOf(a).fire}catch(e){return false}};
const ogien20=(att,o)=>!!(HZ20||o&&o.ogien||att&&!(o&&o.expl)&&bronOg20(att));
const palny20=a=>!!(a&&a.popr&&player&&weaponOf(player).fire);
const znacz20=a=>{if(a&&(a.type==='popr20'||a.type==='golem20'))a.popr=1;return a};
{const _e=enemy;enemy=function(){return znacz20(_e.apply(this,arguments))}}
{const _h=hazardTick;hazardTick=function(){HZ20=1;try{return _h.apply(this,arguments)}finally{HZ20=0}}}
function padnij20(a){a.down=true;a.lez=TIME+LEZ20*(tr20()==='b'?.7:tr20()==='s'?1.5:1);a.aware=false;a.path=[];a.windup=null;a.tel=null;a.attacking=false;sfx('land');floatText(a,'jeszcze wstanie…','#b8e050',1);if(player.target===a&&!palny20(a))player.target=null;
  if(cheb(a,player)<=12){log(`${a.name} pada, ale palce dalej się ruszają. Dobije go tylko ogień.`,'l-rad');tip3('popr20','<b>Popromieńca zabija tylko ogień:</b> koktajl Mołotowa, pochodnia albo miotacz ognia. Każda inna broń kładzie go na kilka sekund. Wytwórz Mołotowa albo pochodnię w warsztacie.')}}
{const _d=dealDamage;dealDamage=function(t,dmg,att,o){
  if(t===player&&att&&att.popr&&dmg>0&&player.alive&&!(player.iframe>0)){const r=_d.apply(this,arguments);if(player.alive)rad20((att.type==='golem20'?9:5)*oslona20(),'Zarażenie od popromieńca dokończyło dzieła.');return r}
  if(!t||!t.popr||!t.alive)return _d.apply(this,arguments);
  const f=ogien20(att,o);o=Object.assign({},o,f?{ogien:1}:null);
  if(t.type==='golem20'){dmg=Math.max(1,Math.round(dmg*(f?1.7:.45)));if(!f&&att===player)tip3('golem20','<b>Golem popromienny</b> prawie nie czuje kul. Ogień rani go prawie cztery razy mocniej. Gdy podnosi ręce i świeci podłoga, odskocz.');return _d.call(this,t,dmg,att,o)}
  if(t.down){if(!f){if(att===player&&(t.lgT||0)<TIME){t.lgT=TIME+4;floatText(t,'tylko ogień!','#ff9a4a',1)}return}t.down=false;const r=_d.call(this,t,Math.max(dmg,Math.ceil(t.maxHp*.5)),att,o);if(t.alive&&!t.net){t.down=true;t.hp=Math.max(1,t.hp)}return r}
  if(f){t.pali=TIME+3;return _d.call(this,t,Math.round(dmg*1.5),att,o)}
  if(!t.net&&t.hp-dmg<=0){const d=Math.max(0,t.hp-1);if(d>0)_d.call(this,t,d,att,Object.assign(o,{crit:false}));else sfx('hit');if(t.alive){t.hp=1;padnij20(t)}return}
  return _d.call(this,t,dmg,att,o)}}
{const _c=cis19;cis19=function(e){return!!(e&&e.down&&e.popr)||_c.apply(this,arguments)}}
{const _a=enemyAct;enemyAct=async function(e){if(e&&e.down&&e.popr)return;return _a.apply(this,arguments)}}
{const _l=lootFor;lootFor=function(t){const L=_l.apply(this,arguments);if(t.type==='scierw'){if(Math.random()<.45+.25*(t.naj||0))L.push({id:'tluszcz',qty:1+(t.naj||0)})}if(t.type==='popr20'&&Math.random()<.5)L.push({id:Math.random()<.6?'tluszcz':'jodyna',qty:1});if(t.type==='golem20')L.push({id:'rdzen',qty:1},{id:'tluszcz',qty:3},{id:'lugol',qty:2},{id:'sruby',qty:rnd(60,110)});
  if(t.kind==='enemy'&&!t.beast&&!t.popr&&!t.raid){const r=Math.random();if(r<.09)L.push({id:'tkanina',qty:1});else if(r<.15)L.push({id:'lont',qty:1});else if(r<.2)L.push({id:'mechanizm',qty:1});else if(r<.27)L.push({id:'jodyna',qty:1});else if(r<.31)L.push({id:'filtrW',qty:1});if(Math.random()<.1)L.push({id:'lugol',qty:1})}return L}}
{const _k=kill;kill=function(t,att){const n=corpses.length,r=_k.apply(this,arguments);try{if(t&&!t.alive&&corpses.length>n){const c=corpses[corpses.length-1];if(c.x===t.x&&c.y===t.y){if(t.boss)c.boss20=1;if(t.popr){c.popr=1;c.g20=0;c.look=t.look;if(t.type==='golem20')c.gol=1}}}
  if(t&&!t.alive&&t.popr&&typeof gbLicz20==='function'&&!t.netKill)gbLicz20(t.type==='golem20'?'g':'p')}catch(e){}return r}}

/* ---------- koktajl Mołotowa ---------- */
{const _t=throwGrenade;throwGrenade=async function(t){const e=aimMode&&aimMode.e;if(!e||e.id!=='molotow')return _t.apply(this,arguments);
  const why=throwCheck(t);if(why){log(why+'.','l-sys');sfx('click');return}aimMode=null;if(!player.inv.includes(e))return;const ex=state.mode==='explore';
  if(state.mode==='combat'&&!combat.rt){if(player.ap<grenadeAp())return;player.ap-=grenadeAp()}if(isRt())player.cd=Math.max(player.cd||0,1);
  busy=true;removeEntry(player.inv,e,1);face(player,t);player.lunge=.18;sfx('swing');updateHUD();const A=iso(player.px,player.py),B=iso(t.x,t.y);
  await new Promise(res=>projs.push({x1:A.x,y1:A.y-30,x2:B.x,y2:B.y,tx1:player.px,ty1:player.py,tz1:1,tx2:t.x,ty2:t.y,t:0,d:.5,res}));
  explodeFx(t.x,t.y,.8);dz20(q=>{vnoise(q,.12,4200,1,.4,0,'highpass');vnoise(q+.05,.9,700,.7,.3,0)});for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)addHazard(t.x+i,t.y+j,i&&j?6:9);
  let wr=false,n=0;for(const a of actors.filter(a=>a.alive&&!a.gone&&a.kind!=='npc'&&cheb(a,t)<=1)){if(a.faction==='hostile'||a.faction==='neutral')wr=true;n++;dealDamage(a,Math.max(1,rnd(...ITEMS.molotow.dmg)-Math.floor(drOf(a)/2)),player,{expl:1,ogien:1});if(!player.alive)break}
  log(`Butelka pęka i wszystko staje w ogniu${n?` — trafionych: ${n}`:''}.`,'l-hit');busy=false;if(!player.alive)return;
  if(ex&&wr&&actors.some(a=>a.alive&&a.faction==='hostile'&&a.aware))startCombat();else if(state.mode==='combat'){if(!checkCombatEnd())endTurnSoon()}updateHUD();updateHover(true)}}
/* miotacz: język ognia i podpalona ziemia pod celem */
{const _a=attack;attack=function(att,tgt){try{if(att===player&&player.weapon&&player.weapon.id==='miotacz'&&player.weapon.mag>0&&tgt){jezyk20(player.px,player.py,tgt.px,tgt.py);if(Math.random()<.5)addHazard(Math.round(tgt.px),Math.round(tgt.py),3)}}catch(e){}return _a.apply(this,arguments)}}
function jezyk20(x0,y0,x1,y1){const d=Math.hypot(x1-x0,y1-y0)||1,L=Math.max(2.5,d);for(let i=2;i<14;i++){const k=i/14,X=x0+(x1-x0)/d*L*k,Y=y0+(y1-y0)/d*L*k,s=iso(X,Y);if(F3.active)puff3(X+(Math.random()-.5)*.3*k,.85-.2*k+hWalk(X,Y),Y+(Math.random()-.5)*.3*k,i%3?0xff7a20:0xffd060,1,.16+.42*k,.35+.25*k,.6);else smoke.push({x:s.x+(Math.random()-.5)*16*k,y:s.y-22+8*k,vx:0,vy:-14,r:3+9*k,gr:14,t:-k*.12,life:.4+.2*k,a:.8,col:i%3?'255,120,30':'255,215,110'})}
  dz20(q=>vnoise(q,.5,520,.6,.3,0));if(!F3.active){const s=iso(x1,y1);addFlash(s.x,s.y-16,150,'#ff8a30',.5)}}
{let m0=null;const _f=f3Render;f3Render=function(){try{const w=player&&player.weapon;if(w&&w.id==='miotacz'){if(m0!=null&&w.mag<m0&&m0-w.mag<9&&F3.active)jezyk20(FP.x,FP.y,FP.x+Math.cos(FP.a)*4,FP.y+Math.sin(FP.a)*4);m0=w.mag}else m0=null}catch(e){}return _f.apply(this,arguments)}}

/* ---------- które ciało i czyje ---------- */
const cialo20=c=>!!(c&&c.born&&!c.k20&&(c.kind==='human'||c.kind==='beast')&&!c.raid&&!c.lava&&!c.rzut&&!c.plecak&&!c.torba&&!c.wyd&&!c.grob&&c.look!=='player'&&!['drone','ghost','imp'].includes(c.beast)&&!(P2B[c.look]||{}).robo&&!ptZajezdnia(c.x,c.y));
const doZak20=c=>!!(c&&c.items&&!c.items.length&&c.born&&(c.kind==='human'||c.kind==='beast')&&!c.rzut&&!c.plecak&&!c.torba&&!c.wyd&&!c.grob&&!c.lava&&c.look!=='player'&&!['drone','ghost'].includes(c.beast)&&g2Surf()&&mpLayer()===0);
const wst20=c=>c.kind==='human'&&!c.beast&&!c.popr&&!c.boss20;
const moj20=p=>{if(!netOn_())return true;const d=cheb(player,p),me=String(MP.myPeer||'~');for(const r of remotes()){if(r.d)continue;const q=Math.max(Math.abs(r.x-p.x),Math.abs(r.y-p.y));if(q<d||q===d&&String(r.peer)<me)return false}return true};
const CIA20={t:0,sz:12,ch:0,L:[],odl:0};
const gnOk20=()=>!!(player&&player.alive&&Q&&Q.main>=1&&!Q.standalone&&!bo19()&&!modalKind&&g2Surf()&&mpLayer()===0&&!STW.on&&(state.mode==='explore'||state.mode==='combat')&&!(Q.def&&Q.def.active)&&!(Q.sp&&Q.sp.active)&&Q.doom!==1&&Q.ufo!==1);
const etap20=c=>{if(c.g20==null||!cialo20(c)||c.popr)return 0;const m=GNM20[tr20()];return c.g20>=GN20.chmura*m?2:c.g20>=GN20.muchy*m?1:0};
const zywe20=t=>actors.filter(a=>a.type===t&&a.alive&&!a.gone);
/* rzeczy zostają na ziemi, więc nic z zadań nie ginie */
function zdejmij20(c,op){const i=corpses.indexOf(c);if(i<0)return;corpses.splice(i,1);for(const e of c.items||[])stos18(e,c);c.items=[];if(op&&netOn_())try{MP.room.emit('cialo',{L:mpLayer(),x:c.x,y:c.y,op}).catch(()=>{})}catch(e){}}
let nk20=0;
function wrog20(t,x,y,o){const a=enemy(t,x,y,t+(++nk20),Object.assign({dyn:true,wander:true},o));a.nk=`${t}#${String(MP.myPeer||'').slice(-6)}${(Date.now()%1e7).toString(36)}${nk20.toString(36)}`;return a}
function wstaje20(c){let p={x:c.x,y:c.y};if(actorAt(c.x,c.y)){p=freeNear(c.x,c.y,2);if(!p)return}const im=c.name;zdejmij20(c,2);const l=player.level||1,a=wrog20('popr20',p.x,p.y,{look:poprLook20(c.look),facing:c.facing,maxHp:32+l*5});a.hp=a.maxHp;a.byl=im;
  const s=iso(p.x,p.y);puff(s.x,s.y-8,12,'130,160,60');if(F3.active)puff3(p.x,.4+hWalk(p.x,p.y),p.y,0x8aa040,8,.4,1.4,.5);if(cheb(a,player)<=16){sfx('death');dz20(q=>vocal(q,{f0:70,f1:46,dur:1.1,vowel:'o',vowel2:'a',vol:.32,rough:.8,growl:.9}));log(`Zwłoki się ruszają. ${im} wstaje, ale to już nie jest ${im}.`,'l-dmg');floatText(a,'WSTAJE','#b8e050',1.3);
    tip3('gnicie20b','<b>Niezakopane ciało wstało jako popromieniec.</b> Zabije go tylko ogień. Następnym razem zakop zwłoki saperką albo je spal, zanim pojawi się zielona chmura.')}
  return a}
/* ---------- zakopywanie ---------- */
function zakop20(c){if(!doZak20(c)||state.mode!=='explore'||player.kop20)return;if(!has('saperka')){tip3('saperka20','Żeby zakopać ciało, potrzebujesz <b>saperki</b>. Sprzedaje ją sklepikarz w Zajezdni, wykujesz ją w warsztacie, a grabarz za bramą da ci swoją.');bark(player,'Gołymi rękami tego nie zakopię.');return}
  const x=player.x,y=player.y,k={c,t0:TIME,n:0};player.kop20=k;face(player,c);const id=setInterval(()=>{try{
    if(player.kop20!==k||!player.alive||state.mode!=='explore'||modalKind||player.x!==x||player.y!==y||!corpses.includes(c)){clearInterval(id);if(player.kop20===k)player.kop20=null;return}
    if(++k.n<6){player.lunge=.18;sfx('step');dz20(q=>vnoise(q,.13,700,1.2,.25,0));const s=iso(c.x,c.y);puff(s.x,s.y-2,4,'96,74,50');return}
    clearInterval(id);player.kop20=null;const im=c.name,b=c.kind==='beast';zdejmij20(c,1);grob20(c.x,c.y,b);sfx('land');gainXp(b?3:6);if(typeof gbLicz20==='function')gbLicz20('n');log(b?`Zakopane: ${im}.`:`Zakopane: ${im}. ${pick(['Niech mu ziemia lekką będzie.','Śpij, i nie wstawaj.','Ten już nie wstanie.','Chwila ciszy. Wystarczy.'])}`,'l-good');updateHUD()}catch(e){clearInterval(id);player.kop20=null}},380)}
function grob20(x,y,b){if(corpses.some(c=>c.grob&&c.x===x&&c.y===y))return;corpses.push({x,y,name:'Mogiła',kind:'wreck',grob:b?2:1,items:[],facing:1,born:Date.now()});const G=corpses.filter(c=>c.grob);if(G.length>40)corpses.splice(corpses.indexOf(G[0]),1)}
{const _i=interactTile;interactTile=function(t,walk){const cs=t&&corpses.filter(c=>c.x===t.x&&c.y===t.y);if(cs&&cs.length&&state.mode==='explore'){
  if(cs.every(c=>c.grob)){if(walk&&!solid(t.x,t.y)){walkTo(t.x,t.y);return}return}
  const c=cs.find(doZak20);if(c&&!cs.some(c=>c.items&&c.items.length)&&!(props[idx(t.x,t.y)]||{}).cont){approachAnd({x:t.x,y:t.y},()=>zakop20(c));return}}return _i.apply(this,arguments)}}
{const _h=updateHover;updateHover=function(){const r=_h.apply(this,arguments);try{const T=hover&&hover.tile,t=$('#tip');if(T&&!hover.actor&&!t.hidden&&g2Surf()){const c=corpses.find(c=>c.x===T.x&&c.y===T.y&&(c.grob||doZak20(c)||etap20(c)));if(c&&visible[idx(T.x,T.y)]){if(c.grob)t.innerHTML='<b>Mogiła</b><br><span class="dim">spokój</span>';else{const e=etap20(c);t.insertAdjacentHTML('beforeend',`${e?`<br><span class="t-dmg">${e>1?'chmura rozpadu, zaraz wstanie':'gnije'}</span>`:''}${doZak20(c)?`<br><span class="dim">${has('saperka')?'kliknij, by zakopać':'zakopiesz je saperką'}</span>`:''}`)}}}}catch(e){}return r}}

/* ---------- główny takt ---------- */
const idz20=(a,x,y,adj)=>{if(a.stepping||a.path&&a.path.length||a.down||a.aware)return;const p=findPath(a.x,a.y,x,y,{self:a,adj:!!adj,max:1500});if(p&&p.length)moveActor(a,p.slice(0,5));return p};
function gdzie20(x,y,a,b){for(let k=0;k<40;k++){const r=Math.random()*6.283,d=a+Math.random()*(b-a),X=Math.round(x+Math.cos(r)*d),Y=Math.round(y+Math.sin(r)*d);if(!inb(X,Y)||!passable(X,Y)||visible[idx(X,Y)]||ptZajezdnia(X,Y)||zoneAt(X,Y)==='st')continue;const p=findPath(X,Y,x,y,{adj:true,max:900});if(p&&p.length<26)return{x:X,y:Y}}return null}
function tak20(dt){const T=tr20(),m=GNM20[T],pop=zywe20('popr20'),sc=zywe20('scierw');
  // ciała
  for(const c of corpses.slice()){if(c.popr){c.g20=(c.g20||0)+dt;if(c.g20>70&&!c.items.length)zdejmij20(c);continue}if(!cialo20(c))continue;
    if(hazards.some(h=>h.until>TIME&&h.x===c.x&&h.y===c.y)){c.og20=(c.og20||0)+dt;if(c.og20>2.4){const s=iso(c.x,c.y);puff(s.x,s.y-4,10,'60,56,52');zdejmij20(c,2);if(cheb(c,player)<=12)log(`Ogień załatwił sprawę. Z ciała (${c.name}) został popiół.`,'l-good')}continue}
    if(c.je20>TIME)continue;const e0=etap20(c);c.g20=(c.g20||0)+dt;const e=etap20(c),d=cheb(c,player);
    if(e>e0&&d<=14){if(e===1)tip3('gnicie20','<b>Zwłoki gniją.</b> Najpierw muchy, potem zielona chmura i szczury ścierwojady, a na końcu człowiek <b>wstaje</b>. Zabierz rzeczy i kliknij ciało jeszcze raz, żeby je zakopać saperką.');else log(`Nad ciałem (${c.name}) wisi chmura rozpadu. Lepiej tam nie stać.`,'l-rad')}
    if(e===2&&d<=1)rad20(.55*dt*oslona20());
    if(c.g20>GN20.wstan*m&&moj20(c)){if(!wst20(c)){if(!c.items.length)zdejmij20(c,2);continue}if(d<=40&&pop.length<POM20[T]&&!(state.mode==='combat'&&combat&&!combat.rt)){const a=wstaje20(c);if(a)pop.push(a)}}}
  // ścierwojady: przychodzą do zapachu
  CIA20.sz-=dt;if(CIA20.sz<=0){CIA20.sz={s:26,n:17,b:12}[T];const c=corpses.filter(c=>etap20(c)>0&&cheb(c,player)<=26&&!sc.some(a=>a.cel===c)&&moj20(c)).sort((a,b)=>b.g20-a.g20)[0];
    if(c&&sc.length<SCM20[T]){const n=etap20(c)>1?2:1;for(let i=0;i<n;i++){const p=gdzie20(c.x,c.y,7,13);if(p){const a=wrog20('scierw',p.x,p.y,{wander:false});a.cel=c}}}}
  for(const a of sc){if(a.net||a.aware)continue;let c=a.cel;if(!c||!corpses.includes(c)){c=a.cel=corpses.filter(c=>cialo20(c)&&(c.g20||0)>20&&cheb(c,a)<=20).sort((p,q)=>cheb(p,a)-cheb(q,a))[0]||null;if(!c){a.wander=true;continue}}
    if(cheb(a,c)<=1){a.path=[];face(a,c);daj16(a,'je',1.3);c.je20=TIME+1.5;c.zj20=(c.zj20||0)+dt;if(Math.random()<dt*.9&&visible[idx(a.x,a.y)]){const s=iso(c.x,c.y);blood(s.x,s.y-3,3);dz20(q=>vnoise(q,.08,1100,2,.1*Math.max(.2,1-cheb(a,player)/14),0))}
      if(c.zj20>13){const g=(a.naj||0)+1;a.naj=g;zdejmij20(c,2);a.cel=null;if(g<=3){a.scale=1.3+.24*g;a.maxHp+=13;a.hp+=13;a.dmg=[a.dmg[0]+2,a.dmg[1]+2];a.xp+=12;floatText(a,'rośnie!','#ff9a7a',1)}}}
    else idz20(a,c.x,c.y,true)}
  // popromieńce: wyziewy, wstawanie, szukanie się nawzajem
  for(const a of pop){const d=cheb(a,player);if(a.net){a.down=a.hp<=1;continue}if(a.down&&TIME>a.lez){a.down=false;a.hp=Math.round(a.maxHp*.75);a.cd=.8;if(d<=14){floatText(a,'wstaje!','#b8e050',1);sfx('death')}if(state.mode==='explore')checkDetection()}
    if(!a.down&&d<=2)rad20(.8*dt*oslona20());if(a.pali>TIME){a.po20=(a.po20||0)+dt;if(a.po20>.7){a.po20=0;dealDamage(a,rnd(3,6),null,{quiet:true,ogien:1})}}
    if(!a.alive||a.down||a.aware)continue;const g=zywe20('golem20').filter(g=>cheb(g,a)<=18)[0],b=g||pop.filter(b=>b!==a&&b.alive&&!b.down&&cheb(b,a)<=18).sort((p,q)=>cheb(p,a)-cheb(q,a))[0];if(b&&cheb(a,b)>1)idz20(a,b.x,b.y,true)}
  // ogień poza walką też pali
  if(state.mode==='explore'&&hazards.length){CIA20.hz=(CIA20.hz||0)+dt;if(CIA20.hz>.6){CIA20.hz=0;HZ20=1;try{for(const a of actors)if((a.popr||a.type==='scierw')&&a.alive&&!a.gone&&!a.net&&hazards.some(h=>h.until>TIME&&h.x===a.x&&h.y===a.y))dealDamage(a,rnd(3,7),null,{quiet:true})}finally{HZ20=0}}for(let i=hazards.length-1;i>=0;i--)if(hazards[i].until<TIME)hazards.splice(i,1)}
  // golem
  const Z=pop.filter(a=>a.alive&&!a.gone&&!a.net&&!a.down),G=zywe20('golem20');
  for(const g of G){if(g.net)continue;for(const a of Z)if(a.alive&&!a.gone&&cheb(a,g)<=1&&(g.n20||3)<9)wchlon20(g,a);if(cheb(g,player)<=3)rad20(1.3*dt*oslona20());
    if(g.aware&&state.mode==='combat'&&combat&&(!combat.def19)){g.sl20=(g.sl20==null?3:g.sl20)-dt;if(g.sl20<=0&&cheb(g,player)<=4&&!g.stepping){g.sl20=6.5;const r=1.6+(g.n20||3)*.18;g.lunge=.3;floatText(g,'UNOSI RĘCE','#d8ff70',1.1);mk15(a1Kolo(g.x,g.y,r),1.15,[13+(g.n20||3),22+(g.n20||3)*2],g,{col:'#a8e040',pow:'Golem'});g.stunT=Math.max(g.stunT||0,.9);sfx('alert')}}}
  if(Z.length>=3&&!G.length)for(const a of Z){const N=Z.filter(b=>cheb(a,b)<=3);if(N.length>=3){golem20(a.x,a.y,N);break}}}
function golem20(x,y,N){for(const b of N){b.alive=false;b.gone=true;if(netOn_())try{MP.room.emit('dead',{L:mpLayer(),k:netKey(b)}).catch(()=>{})}catch(e){}}const l=player.level||1,g=wrog20('golem20',x,y,{wander:false,maxHp:90+N.length*28+l*11,aware:N.some(b=>b.aware)});g.hp=g.maxHp;g.n20=N.length;g.scale=1.42+.05*N.length;
  const s=iso(x,y);for(let i=0;i<3;i++)puff(s.x,s.y-10-i*14,12,'130,170,60');shake=Math.max(shake,8);sfx('boom');dz20(q=>vocal(q,{f0:52,f1:34,dur:1.8,vowel:'u',vowel2:'a',vol:.5,rough:.9,growl:1}));if(cheb(g,player)<=24)log(`Popromieńce wchodzą jeden w drugiego. Z ${N.length} ciał robi się GOLEM POPROMIENNY.`,'l-dmg');if(g.aware&&state.mode==='explore')startCombat();return g}
function wchlon20(g,a){a.alive=false;a.gone=true;if(netOn_())try{MP.room.emit('dead',{L:mpLayer(),k:netKey(a)}).catch(()=>{})}catch(e){}g.n20=(g.n20||3)+1;g.maxHp+=34;g.hp=Math.min(g.maxHp,g.hp+52);g.scale=Math.min(1.95,g.scale+.07);g.dmg=[g.dmg[0]+1,g.dmg[1]+2];const s=iso(g.px,g.py);puff(s.x,s.y-20,12,'130,170,60');sfx('land');if(cheb(g,player)<=20){floatText(g,'ROŚNIE','#d8ff70',1.2);log('Golem wchłania kolejnego popromieńca i rośnie.','l-dmg')}}
setInterval(()=>{try{const dt=clamp(TIME-CIA20.t,0,1);CIA20.t=TIME;if(gnOk20()&&dt>0)tak20(dt);if(player&&state.mode!=='title'&&g2Surf()&&mpLayer()===0&&!STW.on)CIA20.L=actors.filter(a=>a.popr&&a.alive&&!a.gone&&!a.net).slice(0,14).map(a=>[a.x,a.y,a.type==='golem20'?1:0,Math.round(a.hp),a.maxHp,a.n20||0,a.look])}catch(e){if(!CIA20.er){CIA20.er=1;console.warn('ciała',e)}}},400);

/* ---------- zapis ---------- */
{const _s=serialize;serialize=function(){const d=_s.apply(this,arguments);d.v20=1;d.po=CIA20.L.slice();return d}}
{const _a=applySave;applySave=function(D){const st=D&&D.v20!==1;CIA20.L=[];const r=_a.apply(this,arguments);try{if(st)for(const c of corpses)c.k20=1;for(const a of actors)if(a.kop20)a.kop20=null;for(const c of corpses){delete c.je20;if(c.g20!=null)c.g20=num(c.g20,0,1e5,0)}
  if(Array.isArray(D.po)&&g2Surf())for(const q of D.po.slice(0,14)){if(!Array.isArray(q))continue;const x=num(q[0],WX0,WX1-1,0),y=num(q[1],0,MH-1,0),p=passable(x,y)?{x,y}:freeNear(x,y,3);if(!p||ptZajezdnia(p.x,p.y))continue;const l=String(q[6]||''),a=wrog20(q[2]?'golem20':'popr20',p.x,p.y,{maxHp:num(q[4],1,2000,40),wander:!q[2]});a.hp=num(q[3],1,a.maxHp,a.maxHp);if(q[2]){a.n20=num(q[5],3,9,3);a.scale=Math.min(1.95,1.42+.05*a.n20)}else if(/^pr20_\w{1,24}$/.test(l)&&own12(LOOK,l.slice(5)))a.look=poprLook20(l.slice(5))}
  if(Array.isArray(corpses))for(const c of corpses)if(/^pr20_/.test(c.look||''))c.look=poprLook20(c.look.slice(5))}catch(e){console.warn('ciała',e)}return r}}
{const _n=newGame;newGame=function(){CIA20.L=[];CIA20.sz=12;return _n.apply(this,arguments)}}
/* ---------- online ---------- */
LIM12.cialo=[3,14];
{const _o=p2pOkEv;p2pOkEv=function(ev,d){if(ev==='cialo'){try{return JSON.stringify(d).length<120}catch(e){return false}}return _o.apply(this,arguments)}}
{const _e=ev12;ev12=function(ev,raw,from){if(ev!=='cialo')return _e.apply(this,arguments);if(N12.block.has(from)||!raw||typeof raw!=='object')return null;const r=MP.peers.get(from);if(!r||!r.g||(r.L||0)!==mpLayer()||!rate12(from,ev))return null;const d={L:raw.L|0,x:raw.x|0,y:raw.y|0,op:raw.op|0};return(d.op===1||d.op===2)&&inb(d.x,d.y)&&Math.max(Math.abs(d.x-r.x),Math.abs(d.y-r.y))<=45?d:null}}
function cialoOdb20(d){const c=corpses.find(c=>c.x===d.x&&c.y===d.y&&(c.kind==='human'||c.kind==='beast')&&c.look!=='player'&&!c.plecak);if(c){corpses.splice(corpses.indexOf(c),1);if(modalKind==='loot'&&cheb(player,d)<=1)closeModal()}if(d.op===1)grob20(d.x,d.y,!!(c&&c.kind==='beast'))}
{const na=room=>{try{room.on('cialo',m=>{if(MP.room===room&&!m.sameTab&&player&&state.mode!=='title'&&m.data&&(m.data.L|0)===mpLayer())try{const d=m.data;if((d.op===1||d.op===2)&&inb(d.x,d.y))cialoOdb20(d)}catch(e){console.warn('ciało',e)}},()=>{})}catch(e){}};const _m=mpAttach;mpAttach=function(room){const r=_m.apply(this,arguments);na(room);return r};if(MP.room)na(MP.room)}

/* ---------- wygląd 2D ---------- */
function mogila20(c,x,y,b){sxSoft(c,x,y+1,20,.5);ell(c,x,y,17,7.5,'#15100c');ell(c,x,y-1.4,15.6,6.6,'#4e3c28');ell(c,x-1.6,y-3.4,11.6,4.4,'#66502f');for(const[a,d]of[[-9,1],[7,2],[2,-4],[-3,2],[10,-2]])ell(c,x+a,y+d-1,1.6,1,'#8a7350');
  if(b===1){const L=(k,w,...p)=>{c.strokeStyle=k;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(p[2],p[3]);c.stroke()};L('#15100c',5,x-9,y-5,x-9,y-27);L('#15100c',5,x-15.4,y-19,x-2.8,y-20.4);L('#8a6a40',2.8,x-9,y-5,x-9,y-27);L('#7a5a34',2.8,x-15.4,y-19,x-2.8,y-20.4)}}
{const _d=drawCorpse;drawCorpse=function(k,ox,oy){if(!k)return;const s=ox!=null?{x:ox,y:oy}:iso(k.x,k.y),c=PCTX||ctx;if(k.grob){mogila20(c,s.x,s.y,k.grob);return}
  if(k.popr&&!k._alive){const R=mulberry32(k.x*31+k.y*17);sxSoft(c,s.x,s.y,k.gol?34:22,.7);const n=k.gol?16:8;for(let i=0;i<n;i++)ell(c,s.x+(R()-.5)*(k.gol?46:28),s.y+(R()-.5)*(k.gol?18:10),3+R()*4,1.6+R()*2,['#1c1916','#322c26','#4a443a'][i%3]);if((k.g20||0)<7){c.save();c.globalAlpha=clamp(1-(k.g20||0)/7,0,1);for(let i=0;i<3;i++)sxFlame(c,s.x+(i-1)*8,s.y-2,.55,i*2);c.restore()}return}
  const r=_d.apply(this,arguments);if(k._alive)return r;const e=etap20(k);if(!e)return r;const w=k.kind==='beast'?11:19;c.save();
  c.globalCompositeOperation='multiply';c.globalAlpha=e>1?.5:.28;ell(c,s.x,s.y-3,w,w*.42,'#7a9a4a');c.restore();
  // muchy
  c.fillStyle='#0c0a08';for(let i=0;i<(e>1?9:5);i++){const q=TIME*(2.6+i*.37)+i*1.9;c.fillRect(s.x+Math.sin(q)*w*(.5+.4*Math.sin(i))+Math.sin(q*3.1)*2,s.y-9-Math.abs(Math.cos(q*.8+i))*13,1.5,1.5)}
  if(e>1){const a=.16+.05*Math.sin(TIME*1.7+k.x);for(let i=0;i<4;i++){const q=TIME*.35+i*1.7,X=s.x+Math.sin(q)*13,Y=s.y-11-i*5+Math.cos(q*1.3)*3,g=c.createRadialGradient(X,Y,1,X,Y,19);g.addColorStop(0,`rgba(150,190,60,${a})`);g.addColorStop(1,'rgba(150,190,60,0)');c.fillStyle=g;c.fillRect(X-19,Y-19,38,38)}}return r}}
function chmury20(){if(!player||!Q||state.mode==='title'||modalKind)return;const D3=F3.active;for(const a of actors){if(!a.popr||!a.alive||a.gone||cheb(a,player)>15)continue;const g=a.type==='golem20';if(D3){if(Math.random()<(g?.8:.4))puff3(a.px+(Math.random()-.5)*.6,(a.down?.2:.7)+hWalk(a.px,a.py),a.py+(Math.random()-.5)*.6,0x8aa040,1,g?.7:.42,1.8,.35)}else if(visible[idx(a.x,a.y)]&&Math.random()<(g?1:.55)){const s=iso(a.px,a.py);smoke.push({x:s.x+(Math.random()-.5)*22*(a.scale||1),y:s.y-(a.down?6:26)*(a.scale||1),vx:(Math.random()-.5)*8,vy:-7,r:7,gr:g?13:9,t:0,life:1.9,a:.24,col:'140,175,60'})}
    if(a.pali>TIME){const s=iso(a.px,a.py);if(D3)puff3(a.px,.7+hWalk(a.px,a.py),a.py,0xff8a30,1,.4,.5,1);else smoke.push({x:s.x+(Math.random()-.5)*14,y:s.y-14-Math.random()*20,vx:0,vy:-26,r:4,gr:6,t:0,life:.5,a:.75,col:'255,130,40'})}}
  if(D3)for(const c of corpses)if(etap20(c)>1&&cheb(c,player)<=13&&Math.random()<.4)puff3(c.x+(Math.random()-.5),.25+hWalk(c.x,c.y),c.y+(Math.random()-.5),0x8aa040,1,.5,2.2,.25)}
setInterval(()=>{try{chmury20()}catch(e){}},190);
{const _d=drawActor;drawActor=function(a){if(!a)return;if(a.popr&&a.down&&a.alive&&!FP.on){drawCorpse({x:a.px,y:a.py,kind:'human',look:a.look,facing:a.facing,severed:a.severed,_alive:1,_key:a});const s=iso(a.px,a.py),q=clamp((a.lez-TIME)/LEZ20,0,1),c=ctx;c.strokeStyle='rgba(10,12,4,.8)';c.lineWidth=4;c.beginPath();c.arc(s.x,s.y-22,6,0,7);c.stroke();c.strokeStyle='#b8e050';c.lineWidth=2;c.beginPath();c.arc(s.x,s.y-22,6,-1.57,-1.57+6.283*(1-q));c.stroke();return}
  if(a.type==='scierw'){const K=P2Q.rat,z=[K.col,K.bel];K.col='#6a2e2a';K.bel='#a85a4a';try{return _d.apply(this,arguments)}finally{K.col=z[0];K.bel=z[1]}}
  const r=_d.apply(this,arguments);if(a.type==='golem20'&&a.alive&&!FP.on&&visible[idx(a.x,a.y)])golemRys20(a);return r}}
/* dodatkowe ręce i głowy tych, z których powstał */
function golemRys20(a){const c=ctx,s=iso(a.px,a.py),S=a.scale||1,n=Math.min(6,a.n20||3),T=TIME+a.seed;c.save();c.translate(s.x,s.y);c.scale(S,S);c.lineCap='round';
  for(let i=0;i<n;i++){const sd=i%2?1:-1,y=-22-i*4.2,q=Math.sin(T*2.3+i*1.4),x0=sd*7,x1=sd*(15+q*2.4),y1=y-5+q*4,x2=x1+sd*(3+q),y2=y1-6-q*2;for(const[k,w]of[['#15180c',4.6],[i%3?'#7e9450':'#93a860',2.8]]){c.strokeStyle=k;c.lineWidth=w;c.beginPath();c.moveTo(x0,y);c.lineTo(x1,y1);c.lineTo(x2,y2);c.stroke()}ell(c,x2,y2,1.9,1.9,'#a8bc70')}
  for(let i=0;i<Math.min(3,n-1);i++){const x=[-7,8,1][i],y=[-40,-37,-29][i]+Math.sin(T*1.7+i)*.8;ell(c,x,y,4.7,4.9,'#15180c');ell(c,x,y,3.9,4.1,'#879c58');const e=.6+.4*Math.sin(T*4+i);for(const d of[-1.3,1.3])ell(c,x+d,y-.4,.9,.9,`rgba(230,255,120,${e})`);ell(c,x,y+2,1.3,1,'#1a1c0c')}
  c.globalCompositeOperation='lighter';c.strokeStyle=`rgba(170,255,70,${.5+.25*Math.sin(T*5)})`;c.lineWidth=1.3;c.beginPath();c.moveTo(-4,-33);c.lineTo(0,-28);c.lineTo(-3,-22);c.lineTo(2,-16);c.moveTo(0,-28);c.lineTo(5,-24);c.stroke();c.restore()}
/* ---------- wygląd 3D ---------- */
{const _r=ratModel;ratModel=function(a){const g=_r.apply(this,arguments);if(a&&a.type==='scierw')g.traverse(o=>{if(o.isMesh&&o.material&&o.material.color){o.material=o.material.clone();o.material.color.multiply(new THREE.Color('#b05a4c'))}});return g}}
{const _a=actorModel;actorModel=function(a){const g=_a.apply(this,arguments);try{if(a&&a.type==='golem20'){g.scale.x*=1.28;g.scale.z*=1.28;const sk=matC('#5f7238',{roughness:1,metalness:0}),oc=new THREE.MeshBasicMaterial({color:0xd8ff70}),n=Math.min(6,a.n20||3),W=new THREE.Group();for(let i=0;i<n;i++){const s=i%2?1:-1,q=mesh(cyl3(.03,.045,.34,7),sk,s*.27,.62+i*.05,(i%3-1)*.08,W);q.rotation.z=-s*(1.1-i*.08);const h=mesh(sph(.045,8),sk,s*.42,.72+i*.055,(i%3-1)*.08,W);h.castShadow=true}
  for(let i=0;i<Math.min(3,n-1);i++){const x=[-.17,.18,0][i],y=[1.02,.98,.72][i],z=[.05,.07,.2][i];mesh(sph(.085,10),sk,x,y,z,W);for(const d of[-.03,.03])mesh(sph(.014,6),oc,x+d,y+.01,z+.078,W)}g.add(W)}}catch(e){console.warn('golem 3d',e)}return g}}
{const _c=corpseModel;corpseModel=function(k){if(k&&k.grob){const g=new THREE.Group();const m=mesh(sph(.42,14),matC('#5a4630',{roughness:1}),0,-.02,0,g);m.scale.set(1,.34,.62);if(k.grob===1){m3b(g,.05,.62,.05,'#7a5a34',-.4,.3,0);m3b(g,.05,.05,.34,'#7a5a34',-.4,.44,0)}return g}
  if(k&&k.popr){const g=new THREE.Group(),R=mulberry32(k.x*31+k.y);for(let i=0;i<(k.gol?16:8);i++){const m=mesh(new THREE.DodecahedronGeometry(.05+R()*.08,0),matC(['#1c1916','#322c26','#4a443a'][i%3],{roughness:1}),(R()-.5)*(k.gol?1.2:.7),.04,(R()-.5)*(k.gol?1:.6),g);m.rotation.set(R()*3,R()*3,0)}return g}return _c.apply(this,arguments)}}
