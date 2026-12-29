/* ================= v115: AKTY, TRUDNOŚĆ, ELITY I PATROLE =================
   A. poziomy: nowa tabela LVL (baza.html), słabi wrogowie dają silnemu graczowi mniej PD, stare zapisy zachowują poziom i postęp
   B. każdy akt ma swoją siłę wrogów i wybór trudności (Q.akT = {1:'n',2:'n',3:'b'}); zmiana w każdej chwili w menu gry
   C. elity: zwykły wróg z jedną albo dwiema cechami, lepszy łup; kto jest elitą, wynika z klucza wroga i Q.el, więc online każdy widzi to samo
   D. patrole: co minutę–dwie poza osadą ktoś cię szuka */
const AKN=['','Woda dla Zajezdni','Żelazna Kolumna','Siwy Pochód'];
const AKB=[null,{hp:1,dm:1,el:.09},{hp:1.12,dm:1.06,el:.11},{hp:1.25,dm:1.12,el:.14}];
const AKT={s:{n:'Easy',hp:.7,dm:.55,el:.4,xp:1,lk:0,d:'Wrogowie mają o 30% mniej życia i biją słabiej. Promieniowanie nie zabija. Dla tych, którzy przyszli po fabułę.'},n:{n:'Normal',hp:1,dm:1,el:1,xp:1,lk:0,d:'Tak gra jest pomyślana. Elity się zdarzają, amunicji i Lugola trzeba pilnować.'},b:{n:'Hard',hp:1.3,dm:1.22,el:2,xp:1.2,lk:1,d:'Wrogowie są twardsi i biją mocniej, elit jest dwa razy więcej. Na dworze potrzebujesz Lugola co 3–4 minuty. Za to +20% doświadczenia i lepszy łup.'}};
const aktNr=()=>!Q?1:Q.a3>=1?3:Q.main>=3?2:1;
let AKSEL='n';try{const s=localStorage.getItem('zr-akt');if(AKT[s])AKSEL=s}catch(e){}
const aktT=(n=aktNr())=>AKT[Q&&Q.akT&&Q.akT[n]]||AKT.n;
const aktSet=(n,k,cicho)=>{if(!AKT[k])return;Q.akT=Object.assign({},Q.akT,{[n]:k});AKSEL=k;try{localStorage.setItem('zr-akt',k)}catch(e){}if(!cicho)log(`Akt ${['','I','II','III'][n]}: trudność „${AKT[k].n}”. Działa na wrogów, których jeszcze nie spotkałeś.`,'l-sys')};
{const _n=newGame;newGame=function(){const r=_n.apply(this,arguments);try{Q.akT={1:AKSEL};Q.el=1+Math.floor(Math.random()*1e6);PT.t=45}catch(e){}return r}}

/* ---------- A. doświadczenie ---------- */
const LVL114=[0,100,250,450,700,1000,1400,1900,2500,3200,4000,5000,6200,7600,9200];
{const _s=serialize;serialize=function(){const d=_s.apply(this,arguments);d.pd=2;return d}}
{const _a=applySave;applySave=function(D){const stary=D&&D.pd!==2,r=_a.apply(this,arguments);try{if(stary&&!SH.applying){const l=player.level,a=LVL114[l-1]||0,b=LVL114[l],f=b?clamp((player.xp-a)/(b-a),0,.98):0;player.xp=Math.round(LVL[l-1]+f*((LVL[l]||LVL[l-1])-LVL[l-1]))}if(!Q.el)Q.el=1+Math.floor(Math.random()*1e6);updateHUD()}catch(e){console.warn('pd',e)}return r}}
const foeLv=t=>{const x=t.xp0||t.xp||0;return x<=15?1:x<=30?2:x<=50?3:x<=75?5:x<=110?7:x<=200?9:12};
{const _k=kill;kill=function(t){const x=t&&t.xp;if(t&&t.kind==='enemy'&&x>0&&player){const d=player.level-foeLv(t);t.xp=Math.max(1,Math.round(x*(d<=2?1:Math.max(.2,1-.2*(d-2)))*aktT().xp))}try{return _k.apply(this,arguments)}finally{if(t&&x!=null)t.xp=x}}}

/* ---------- B. siła wrogów w akcie ---------- */
const akOk=a=>a&&a.kind==='enemy'&&a.faction==='hostile'&&a.alive&&!a.gone&&!a.net&&!a.netMade&&!a.rkBoss&&!a.lava&&String(a.type).slice(0,2)!=='bx';
function akSila(a){if(a.akS||!akOk(a))return;const n=aktNr(),m=AKB[n].hp*aktT(n).hp;a.akS=1;if(m===1)return;const M=Math.max(1,Math.round(a.maxHp*m));a.hp=a.hp>a.maxHp?Math.min(a.hp,M):Math.max(1,Math.round(a.hp*m));a.maxHp=M}
{const _dd=dealDamage;dealDamage=function(tgt,dmg,att,o){if(att===player&&tgt&&tgt.kind==='enemy')akSila(tgt);
  if(tgt===player&&att&&att!==player&&(att.faction==='hostile'||att.kind==='enemy')&&dmg>0&&String(att.type).slice(0,2)!=='bx')dmg=Math.max(1,Math.round(dmg*AKB[aktNr()].dm*aktT().dm*(att.eli?1.2:1)));
  return _dd.call(this,tgt,dmg,att,o)}}

/* nikt nie przychodzi z pustymi rękami */
const BR0={szabrownik:['rura','rura','noz','noz','bagnet','p64'],kolumnowiec:['rura','maczeta','maczeta','p64'],wiezien:['noz','rura'],nafciarczyk:['rura','maczeta'],nafciarz:['mlot'],taborowiec:['rura','maczeta','nagan'],rdzawy:['kbk']};
{const _e=enemy;enemy=function(){const a=_e.apply(this,arguments);if(a&&!a.weaponId&&!a.dmg&&BR0[a.type])a.weaponId=pick(BR0[a.type].filter(k=>ITEMS[k]));return a}}

/* ---------- C. elity ---------- */
const ELI={
  iskra:{n:'Iskrzący',c:'#7fdcff',s:'⚡',t:'co kilka sekund razi prądem wszystko obok siebie. Gdy zaświeci krąg, <b>odejdź</b>.'},
  smola:{n:'Smolisty',c:'#e08a3a',s:'●',t:'zostawia za sobą płonącą smołę. Nie goń go po śladach.'},
  tarcza:{n:'Pancerny',c:'#cfd6d4',s:'⛨',t:'ma tarczę na trzy trafienia. Tarcza <b>odrasta</b>, gdy dasz mu odpocząć.'},
  lekarz:{n:'Sanitariusz',c:'#8fe07a',s:'✚',t:'leczy kolegów. Zacznij od niego.',tylko:1},
  dwoj:{n:'Podwójny',c:'#d08af0',s:'❖',t:'po śmierci rozpada się na dwóch mniejszych.'},
  zlodz:{n:'Kieszonkowiec',c:'#ffd45a',s:'$',t:'kradnie śruby przy każdym trafieniu. Odda z nawiązką, gdy padnie.',tylko:1},
  szal:{n:'Furiat',c:'#ff6a4a',s:'✹',t:'poniżej połowy życia bije dwa razy szybciej.'}};
const EL_K=Object.keys(ELI);
const elNie=a=>!akOk(a)||a.boss||a.miniBoss||a.raid||a.ufoW||a.giant||a.alfa||a.sp||a.dlg||a.noFight||a.eli0||a.scale<.7||a.name!==(ETYPE[a.type]||{}).name;
function elitaTry(a){if(a.elT)return;a.elT=1;if(elNie(a)||!Q.el)return;const n=aktNr(),h=hs(netKey(a)+'e'+Q.el);if((h%1000)/1000>=AKB[n].el*aktT(n).el*(n===1&&player.level<2&&!netOn_()?.35:1))return;
  const zw=!!a.beast,P=EL_K.filter(k=>!zw||!ELI[k].tylko),L=[P[(h>>>10)%P.length]];if(n===3||aktT(n)===AKT.b&&(h>>>20)%2){const q=P[(h>>>14)%P.length];if(q!==L[0])L.push(q)}elita(a,L)}
function elita(a,L){if(a.eli)return a;a.eli=L;a.xp0=a.xp;a.xp=Math.round(a.xp*2.6);a.name0=a.name;a.name=`${ELI[L[0]].n} ${String(a.name).toLowerCase()}`.slice(0,28);a.maxHp=Math.round(a.maxHp*2);a.hp=Math.round(a.hp*2);a.scale=(a.scale||1)*1.14;a.skill=(a.skill||50)+5;a.elSh=L.includes('tarcza')?3:0;return a}
const elHas=(a,k)=>a&&a.eli&&a.eli.includes(k);
{const _dd=dealDamage;dealDamage=function(tgt,dmg,att,o){try{
  if(tgt&&tgt.elSh>0&&att&&att!==tgt&&dmg>0&&!tgt.net){tgt.elSh--;tgt.elShT=TIME;const B=iso(tgt.px,tgt.py);sfx('click');sparks(B.x,B.y-24,8,'#dfe8e6');floatText(tgt,tgt.elSh?`tarcza ${tgt.elSh}/3`:'TARCZA PĘKA',tgt.elSh?'#cfd6d4':'#ffe08a',1);dmg=Math.max(1,Math.round(dmg*.15))}
  if(tgt===player&&elHas(att,'zlodz')&&!(player.iframe>0)&&player.sruby>0){const s=Math.min(player.sruby,rnd(4,11));player.sruby-=s;att.lup=(att.lup||0)+s;floatText(player,`−${s} śrub`,'#ffd45a',1);updateHUD()}
  if(tgt&&tgt.elShT!==undefined)tgt.elShT=TIME}catch(e){}return _dd.call(this,tgt,dmg,att,o)}}
{const _k=kill;kill=function(t,att){const e=t&&t.eli&&t.alive,r=_k.apply(this,arguments);if(e)try{const c=corpses[corpses.length-1];
    if(c&&c.x===t.x&&c.y===t.y){const g=genItem(randomGearId(Math.min(4,Math.max(1,Math.ceil((player.level||1)/3)))),rollRar(1.5+aktT().lk,1));c.items.push(g);if(t.lup)c.items.push({id:'sruby',qty:Math.round(t.lup*1.5)})}
    if(elHas(t,'dwoj')&&!t.netKill&&!t.net)for(const d of[-1,1]){const s=freeNear(t.x+d,t.y,2);if(!s)continue;const q=enemy(t.type,s.x,s.y,t.group,{dyn:true,eli0:1,elT:1,akS:1,aware:true,wander:false,scale:(ETYPE[t.type].scale||1)*.78,name:'Połowa: '+String(t.name0).toLowerCase(),xp:Math.round((t.xp0||20)*.4)});q.maxHp=q.hp=Math.max(4,Math.round(t.maxHp*.28));if(t.weaponId)q.weaponId=t.weaponId;const p=iso(s.x,s.y);puff(p.x,p.y-10,7,'200,140,240')}
    floatText(t,'ELITA!','#ffd45a',1.2)}catch(x){console.warn('elita',x)}return r}}
{const _c=typeof rtFoeCd==='function'?rtFoeCd:null;if(_c)rtFoeCd=function(e){const v=_c.apply(this,arguments);return elHas(e,'szal')&&e.hp<e.maxHp/2?v*.5:v}}
// cechy, które działają w czasie (w trybie turowym: raz na rundę)
let elLast=0;setInterval(()=>{try{if(!player||!Q||state.mode==='title'||state.mode==='over')return;const now=TIME,cb=state.mode==='combat';
  for(const a of actors){if(a.kind!=='enemy'||!a.alive||a.gone)continue;if(!a.elT&&cheb(a,player)<=24)elitaTry(a);if(a.aware&&!a.akS)akSila(a);if(!a.eli)continue;
    if(a.aware&&visible[idx(a.x,a.y)])for(const k of a.eli)tip3('el_'+k,`<b style="color:${ELI[k].c}">${ELI[k].s} Elita: ${ELI[k].n}</b> — ${ELI[k].t}`);
    if(!cb||a.net||!a.aware)continue;const tb=!combat.rt;
    if(elHas(a,'tarcza')&&a.elSh<3&&now-(a.elShT||0)>5){a.elSh=3;a.elShT=now;floatText(a,'tarcza odrosła','#cfd6d4',.9)}
    if(tb){if(a.elR===combat.round)continue;a.elR=combat.round}
    if(elHas(a,'smola')&&(tb||now-(a.elQ||0)>.9)&&(a.elx!==a.x||a.ely!==a.y)){a.elQ=now;if(a.elx!=null)addHazard(a.elx,a.ely,3.2);a.elx=a.x;a.ely=a.y}
    if(elHas(a,'lekarz')&&(tb||now-(a.elL||0)>3.2)){const c=actors.filter(q=>q!==a&&q.kind==='enemy'&&q.faction==='hostile'&&q.alive&&!q.gone&&!q.net&&q.hp<q.maxHp&&cheb(q,a)<=6).sort((x,y)=>x.hp/x.maxHp-y.hp/y.maxHp)[0];if(c){a.elL=now;const h=Math.round(c.maxHp*.2);c.hp=Math.min(c.maxHp,c.hp+h);floatText(c,'+'+h,'#8fe07a',1);a.elB={x:c.px,y:c.py,t:now}}}
    if(elHas(a,'iskra')){if(a.elI){if(now>=a.elI){a.elI=0;a.elZ=now;const s=iso(a.px,a.py);sfx('zap');flashes.push({x:s.x,y:s.y-8,r:120,ring:1,t:0,d:.35,col:'#7fdcff'});if(Math.hypot(player.px-a.px,player.py-a.py)<=2.4)dealDamage(player,rnd(4,7)+Math.floor(player.level/3),a,{energy:1})}}else if((tb||now-(a.elZ||0)>4.5)&&Math.hypot(player.px-a.px,player.py-a.py)<=3.2)a.elI=now+(tb?0:.9)}
  }}catch(e){if(!ELI.err){ELI.err=1;console.warn('elity',e)}}},160);
// krąg pod elitą, znak nad głową
{const _g=drawGibs2d;drawGibs2d=function(c){_g.apply(this,arguments);if(FP.on)return;c.save();for(const a of actors){if(!a.eli||!a.alive||a.gone||!visible[idx(a.x,a.y)])continue;const s=iso(a.px,a.py),C=ELI[a.eli[0]].c,r=17*(a.scale||1);c.globalAlpha=.55+.2*Math.sin(TIME*3+a.seed);c.strokeStyle=C;c.lineWidth=2;c.beginPath();c.ellipse(s.x,s.y,r,r*.5,0,0,7);c.stroke();c.globalAlpha=.16;c.fillStyle=C;c.fill();
    if(a.elI){const p=clamp(1-(a.elI-TIME)/.9,0,1);c.globalAlpha=.8;c.strokeStyle=p>.6?'#ff6a4d':'#7fdcff';c.lineWidth=2.4;c.beginPath();c.ellipse(s.x,s.y,108,54,0,0,7);c.stroke();c.globalAlpha=.18;c.fillStyle='#7fdcff';c.beginPath();c.ellipse(s.x,s.y,108*p,54*p,0,0,7);c.fill()}
    if(a.elB&&TIME-a.elB.t<.5){const t=iso(a.elB.x,a.elB.y);c.globalAlpha=1-(TIME-a.elB.t)*2;c.strokeStyle='#8fe07a';c.lineWidth=2;c.beginPath();c.moveTo(s.x,s.y-26);c.lineTo(t.x,t.y-20);c.stroke()}}c.restore()}}
{const _d=drawActor;drawActor=function(a){const r=_d.apply(this,arguments);if(a.eli&&a.alive&&!FP.on&&visible[idx(a.x,a.y)]){const c=ctx,s=iso(a.px,a.py),y=s.y-top3(a)-(a.tel?30:8);c.save();c.font='700 12px sans-serif';c.textAlign='center';c.lineWidth=3;c.strokeStyle='#120c08';const t=a.eli.map(k=>ELI[k].s).join(' ')+(a.elSh>0?' '+'▮'.repeat(a.elSh):'');c.strokeText(t,s.x,y);c.fillStyle=ELI[a.eli[0]].c;c.fillText(t,s.x,y);c.restore()}return r}}
{const _q=drawQuestMarkerFPS;drawQuestMarkerFPS=function(c,W,H,s){_q.apply(this,arguments);if(!F3.cam)return;c.save();c.textAlign='center';c.lineJoin='round';for(const a of actors){if(!a.eli||!a.alive||a.gone||!visible[idx(a.x,a.y)]||cheb(a,player)>16)continue;const v=new THREE.Vector3(a.px+.5,(typeof hWalk==='function'?hWalk(a.px,a.py):0)+top3(a)/46*1.5+.5,a.py+.5).project(F3.cam);if(v.z>1)continue;const x=(v.x*.5+.5)*W,y=(-v.y*.5+.5)*H,t=`${ELI[a.eli[0]].s} ${a.name}${a.elSh>0?' '+'▮'.repeat(a.elSh):''}`;c.font=`700 ${12*s}px "IBM Plex Mono", monospace`;c.lineWidth=3*s;c.strokeStyle='rgba(8,6,4,.85)';c.strokeText(t,x,y);c.fillStyle=ELI[a.eli[0]].c;c.fillText(t,x,y);if(a.elI){c.fillStyle='#ff6a4d';c.strokeText('ODSUŃ SIĘ!',x,y-16*s);c.fillText('ODSUŃ SIĘ!',x,y-16*s)}}c.restore()}}
{const _l=lootFor;lootFor=function(t){const L=_l.apply(this,arguments);try{if(aktT().lk&&t.kind==='enemy'&&!t.beast&&Math.random()<.09)L.push(genItem(randomGearId(Math.min(4,1+Math.floor((player.level||1)/3))),rollRar(1.2,1)))}catch(e){}return L}}

/* ---------- D. patrole ---------- */
const PT={t:45,g:null,n:0,at:0};
const ptZajezdnia=(x,y)=>wPl({x,y},1,14,21,35);
const PT_A=()=>{const n=aktNr(),l=player.level||1,p=n===3&&stare(player.x,player.y).y>84?[['siwy','siwy','skoczek'],['siwy','purchlak'],['skoczek','skoczek','siwy']]:n>=2?[['kolumnowiec','kolumnowiec','strzelec'],['piesb','piesb','piesb'],['kolumnowiec','strzelec','piesb'],['szabrownik','szabrownik','szabrownik','szabrownik'],['chrzaszcz','chrzaszcz']]:bo19()||l<=1?[['ryjowa','ryjowa'],['ryjowa','ryjowa','ryjowa'],['pies']]:l<=3?[['szabrownik','szabrownik'],['pies','pies'],['ryjowa','ryjowa','ryjowa','ryjowa'],['szabrownik','pies']]:[['szabrownik','szabrownik','szabrownik'],['pies','pies','pies'],['chrzaszcz','ryjowa','ryjowa'],['kolumnowiec','kolumnowiec'],['kolumnowiec','strzelec']];return pick(p)};
function ptSpawn(L,o={}){L=L||PT_A();for(let k=0;k<60;k++){const a=Math.random()*6.283,d=o.d||13+Math.random()*4,x=Math.round(player.x+Math.cos(a)*d),y=Math.round(player.y+Math.sin(a)*d);if(!inb(x,y)||!passable(x,y)||visible[idx(x,y)]||ptZajezdnia(x,y)||zoneAt(x,y)==='st')continue;const p=findPath(x,y,player.x,player.y,{adj:true,max:1600});if(!p||p.length>34)continue;
    const g=(o.g||'patrol')+(++PT.n)+'_'+Math.random().toString(36).slice(2,6),A=[];for(const t of L){const s=A.length?freeNear(x,y,3):{x,y};if(!s)continue;const e=enemy(t,s.x,s.y,g,{dyn:true,wander:false});e.patr=1;e.nk='pt'+g+A.length;A.push(e)}PT.g=g;PT.at=TIME;return A}return null}
setInterval(()=>{try{if(!player||!player.alive||!Q||state.mode==='title'||state.mode==='over'||Q.main<1||Q.standalone||modalKind||t3Layer()||(Q.def&&Q.def.active)||(Q.sp&&Q.sp.active)||Q.doom===1||Q.ufo===1)return;
  const L=PT.g?actors.filter(a=>a.patr&&a.group===PT.g&&a.alive&&!a.gone):[];
  if(L.length){for(const a of L){if(a.net)continue;if(cheb(a,player)>40||TIME-PT.at>150&&!a.aware&&!visible[idx(a.x,a.y)]){a.alive=false;a.gone=true;continue}if(!a.aware&&!a.stepping&&!a.path.length){if(ptZajezdnia(player.x,player.y)&&cheb(a,player)<14)continue;const p=findPath(a.x,a.y,player.x,player.y,{adj:true,self:a,max:1600});if(p&&p.length)moveActor(a,p.slice(0,3))}}return}
  PT.g=null;if(state.mode!=='explore'||ptZajezdnia(player.x,player.y)||STW.z)return;PT.t--;if(PT.t>0)return;PT.t=rnd(65,110);const A=ptSpawn();if(A){if(Math.random()<.5)log(pick(['Gdzieś blisko trzaska gałąź.','Słychać kroki. Nie twoje.','Coś idzie twoim śladem.','W oddali ktoś gwiżdże na kolegów.']),'l-rad')}else PT.t=12}catch(e){if(!PT.err){PT.err=1;console.warn('patrol',e)}}},1000);

/* ---------- wybór trudności: menu startowe, karta nowego aktu, menu gry ---------- */
const aktSeg=(sel,id)=>`<div class="seg" role="group" aria-label="Trudność aktu">${Object.entries(AKT).map(([k,q])=>`<button type="button" class="segb" data-${id}="${k}" aria-pressed="${k===sel}" title="${esc(q.d)}">${q.n}</button>`).join('')}</div>`;
{const m=$('#title .modepick');if(m){m.insertAdjacentHTML('afterend',`<div class="modepick" id="tAkt"><span class="lab">Akt I</span>${aktSeg(AKSEL,'tk')}</div>`);const el=$('#tAkt');el.querySelectorAll('[data-tk]').forEach(b=>b.onclick=()=>{AKSEL=b.dataset.tk;try{localStorage.setItem('zr-akt',AKSEL)}catch(e){}sfx('ui');el.querySelectorAll('[data-tk]').forEach(q=>q.setAttribute('aria-pressed',q===b))})}}
{const _om=openMenu;openMenu=function(){const r=_om.apply(this,arguments);try{const mp=modal.querySelector('.menu .modepick'),n=aktNr();if(mp&&!modal.querySelector('[data-mk]')&&player){const cur=Object.keys(AKT).find(k=>AKT[k]===aktT(n));mp.insertAdjacentHTML('beforebegin',`<div class="modepick" style="margin:4px 0 0"><span class="lab">Trudność · akt ${['','I','II','III'][n]}</span>${aktSeg(cur,'mk')}</div><p class="dim" id="mkD" style="margin:2px 0 4px">${AKT[cur].d}</p>`);modal.querySelectorAll('[data-mk]').forEach(b=>b.onclick=()=>{aktSet(n,b.dataset.mk);sfx('ui');modal.querySelectorAll('[data-mk]').forEach(q=>q.setAttribute('aria-pressed',q===b));$('#mkD').textContent=AKT[b.dataset.mk].d})}}catch(e){}return r}}
const AKO=['','','Kolumna wie już o wodzie. Przyjdzie po nią drogą, falami, z taranem i psami. Masz czas, żeby zbudować obronę, znaleźć kreta i zebrać sojuszników.','Z lunaparku ciągnie zapach waty cukrowej i pleśni. Siwi nie negocjują i nie czują bólu.'];
function aktKarta(n){openModal('akt',`<div class="sheet" role="dialog" aria-label="Akt ${n}"><div class="sbody end"><div class="kick">Akt ${['','I','II','III'][n]}</div><div class="big win" style="color:var(--accent)">${AKN[n]}</div><p class="say">${AKO[n]}</p><p class="dim">Wrogowie w tym akcie są silniejsi niż w poprzednim. Jak chcesz go przejść?</p><div class="aktK">${Object.entries(AKT).map(([k,q])=>`<button class="btn" data-ak="${k}" ${k===AKSEL?'data-focus':''}><b>${q.n}</b><span>${q.d}</span></button>`).join('')}</div><p class="dim">Zmienisz to w każdej chwili w menu gry.</p></div></div>`);
  modal.querySelectorAll('[data-ak]').forEach(b=>b.onclick=()=>{aktSet(n,b.dataset.ak);sfx('level');closeModal();showBigBanner('AKT '+['','I','II','III'][n],AKN[n])})}
setInterval(()=>{try{if(!player||!Q||state.mode==='title'||Q.standalone||Q.skunksRun)return;const n=aktNr();if(n>1&&!(Q.akT&&Q.akT[n])){AKT_CZ(n)}}catch(e){}},900);
let AKTCZ=0;function AKT_CZ(n){if(AKTCZ===n)return;AKTCZ=n;whenFree(()=>{if(aktNr()===n&&!(Q.akT&&Q.akT[n]))aktKarta(n);else AKTCZ=0})}
{const _a=applySave;applySave=function(){AKTCZ=0;const r=_a.apply(this,arguments);try{if(!SH.applying&&!Q.akT){const n=aktNr();Q.akT={};for(let i=1;i<=n;i++)Q.akT[i]='n'}PT.g=null;PT.t=45}catch(e){}return r}}
/* wrogowie pilnują swoich miejsc: po walce wracają do siebie, a bossowie nie gonią nikogo po całej okolicy.
   SMY[typ] = jak daleko od swojego miejsca boss jeszcze walczy. Liczy się najbliższy z graczy, także ten po drugiej stronie sieci:
   gdy nikogo nie ma w pobliżu jego domu, boss wraca do siebie (wcześniej jeden gracz mógł go sprowadzić drugiemu pod bramę). */
const SMY={rdzawy:9,smolarz:13,nafciarz:24,alfa:19},SMYT={rdzawy:'Nie ruszam się z pompowni. Sam tu wrócisz.',smolarz:'Mój dym. Moje opony. Poczekam.',nafciarz:'Paliwa szkoda. Wracam na stację.'};
const smyBlisko=(a,r)=>{if(!a.home)return true;if(player.alive&&cheb(player,a.home)<=r)return true;try{for(const q of remotes())if(cheb({x:Math.round(q.x),y:Math.round(q.y)},a.home)<=r)return true}catch(e){}return false};
{const _g=alertGroup;alertGroup=function(){const r=_g.apply(this,arguments);for(const a of actors)if(SMY[a.type]&&a.aware&&!a.net&&!a.dyn&&!a.raid&&a.home&&player&&!smyBlisko(a,SMY[a.type]+3))a.aware=false;return r}}
/* więcej walk = mniej śrub i żelastwa z każdego przeciwnika, żeby ekonomia się nie rozjechała */
{const _l=lootFor;lootFor=function(t){let L=_l.apply(this,arguments);try{if(t&&!t.boss&&!t.eli&&!t.miniBoss&&!t.nem){for(const e of L)if(e.id==='sruby')e.qty=Math.max(1,Math.round(e.qty*.5));if(t.weaponId&&player&&player.inv.some(e=>e.id===t.weaponId)&&Math.random()<.5)L=L.filter(e=>e.id!==t.weaponId)}}catch(e){}return L}}
{const _d=detectRange;detectRange=function(e){return e.smyT>TIME?0:_d.apply(this,arguments)}}
function doDomu(){if(!player||!g2Surf())return;for(const a of actors){if(a.kind!=='enemy'||!a.alive||a.gone||a.net||a.dyn||a.raid||a.follower||!a.home||a.faction!=='hostile'||a.journey)continue;const d=cheb(a,a.home),L=SMY[a.type];
    if(L&&a.aware&&(a.type==='rdzawy'?d>L&&!smyBlisko(a,L-1):!smyBlisko(a,L))){a.aware=false;a.path=[];a.tel=null;a.smyT=TIME+9;if(SMYT[a.type])bark(a,SMYT[a.type]);log(`${a.name} wraca do siebie i opatruje rany.`,'l-sys');if(player.target===a)player.target=null;continue}
    if(L&&!a.aware&&d<=6&&a.hp<a.maxHp&&!smyBlisko(a,L))a.hp=Math.min(a.maxHp,a.hp+Math.ceil(a.maxHp*.04));
    if(a.aware||d<=(L?1:6)||a.stepping||a.path.length||state.mode==='combat'&&!L)continue;
    if(cheb(a,player)>13&&!visible[idx(a.x,a.y)]&&(a.smyD=(a.smyD||0)+1)>4){a.smyD=0;const s=freeNear(a.home.x,a.home.y,2);if(s&&!visible[idx(s.x,s.y)]){a.x=a.px=s.x;a.y=a.py=s.y;a.hp=Math.max(a.hp,Math.round(a.maxHp*(L?1:.8)))}continue}
    const p=findPath(a.x,a.y,a.home.x,a.home.y,{self:a,adj:true,max:1500});if(p&&p.length)moveActor(a,p)}}
setInterval(()=>{try{if(state.mode==='explore'||state.mode==='combat')doDomu()}catch(e){}},1000);
/* wróg, który od kilkunastu sekund ani cię nie widzi, ani nie umie dojść, odpuszcza: walka nie wisi w nieskończoność */
{const _c=checkCombatEnd;checkCombatEnd=function(){try{if(state.mode==='combat'&&combat&&combat.rt&&!combat.defense&&!combat.special&&!A1.wz&&!A1.rab)for(const f of actors){if(!f.aware||!f.alive||f.gone||f.net||f.faction!=='hostile')continue;const p=f.x+','+f.y;if(f.widP!==p||f.attacking||f.stepping||cheb(f,player)<=2||los(f.x,f.y,player.x,player.y)||!(f.widT<=TIME)){f.widP=p;if(!(f.widT<=TIME)||f.attacking||f.stepping||los(f.x,f.y,player.x,player.y))f.widT=TIME;continue}if(TIME-f.widT>9){f.aware=false;f.path=[];f.widT=TIME}}}catch(e){}return _c.apply(this,arguments)}}
document.head.insertAdjacentHTML('beforeend','<style>.aktK{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:14px 0}.aktK .btn{display:flex;flex-direction:column;align-items:flex-start;gap:6px;text-align:left;padding:12px;height:auto;white-space:normal;text-transform:none;letter-spacing:0;line-height:1.4}.aktK b{font:400 20px/1 var(--f-display);letter-spacing:.04em;color:var(--accent)}.aktK span{font-weight:400;font-size:12.5px;color:var(--fg)}@media(max-width:640px){.aktK{grid-template-columns:1fr}}#tAkt{flex-wrap:nowrap}#tAkt .lab{white-space:nowrap}#tAkt .segb{padding-left:7px;padding-right:7px;font-size:10px;letter-spacing:.02em}</style>');
