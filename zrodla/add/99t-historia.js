/* ================= v104: SKUTKI WYBORÓW · TWOJA HISTORIA · ZLECENIA DNIA · OSIĄGNIĘCIA · NOWA WERSJA I FORUM ================= */
const iq4=k=>{const v=Q&&Q.iq&&Q.iq[k];return typeof v==='string'?v:''};
const fem4=()=>!!(player&&player.fem);

/* ---------- 1. Kto stanie przy tobie, kiedy przyjdzie Doom ---------- */
const D4={n:0,done:new Set(),fire:0,q:[]};
const AL4=[
 {k:'wacek',w:1,n:'Wacek i Kruk',how:'Rozwiąż sprawę „Suchej beczki” tak, żeby Wacek nie stracił twarzy.',eff:'strzelają z tobą w dwóch pierwszych falach',c:()=>['zgoda','kryj'].includes(iq4('w')),bad:()=>iq4('w')==='rap'?'Wacek zostaje na bramie. Pamięta, kto na niego doniósł.':'',
  say:()=>iq4('w')==='zgoda'?'Wacek i Kruk strzelają z jednego dachu. Ojciec i syn, pierwszy raz od roku.':'Z bramy pada strzał. Wacek spłaca dług za „cieknący szpunt”.',run(){D4.fire=1}},
 {k:'rzesa',w:2,n:'Bractwo Rzęsy',how:'Zakręć zawór smoły i zawrzyj sojusz z Matką Rzęsą.',eff:'dwóch kuszników walczy u twojego boku',c:()=>Q.rzesa===2,bad:()=>Q.rzesa===-1?'Trzciny stoją nieruchomo. Bractwo patrzy, jak płoniesz.':'',
  say:()=>'Z dymu wychodzą dwie postacie w zielonych płaszczach. „Matka kazała oddać, co winna.”',run(){help4('trzcinowy',['Kusznik Trzcina','Kusznik Sitowie'],['rzesa','rzesa'],['kusza','kusza'])}},
 {k:'tram',w:3,n:'Siedemnastka',how:'Napraw wszystkie osiem przystanków i oddaj Kaśce taśmę.',eff:'tramwaj wjeżdża w trzecią falę',c:()=>!!Q.tramFin,bad:()=>'',
  say:()=>'Dzwonek. Siedemnastka wyjeżdża z dymu na pełnym gazie. Za kierownicą Kaśka: „USUŃCIE SIĘ Z TORU JAZDY!”',run(){tram4()}},
 {k:'osada',w:4,n:'Ludzie z Zajezdni',how:'Rozbuduj Zajezdnię do poziomu „Osiedle”.',eff:'przynoszą apteczki i naboje',c:()=>ozLv()>=1,bad:()=>'',
  say:()=>`${ozPop()} osób nie uciekło do piwnicy. Podają sobie z rąk do rąk skrzynkę, aż trafia do ciebie.`,run(){const L=ozLv(),w=player.weapon&&ITEMS[player.weapon.id],g=[[`apteczka`,1+L]];if(w&&w.ranged&&w.ammo&&ITEMS[w.ammo])g.push([w.ammo,20+10*L]);for(const[i,q]of g)addItem(player.inv,i,q);log(`Od ludzi z Zajezdni: ${g.map(([i,q])=>`${ITEMS[i].name} ×${q}`).join(', ')}.`,'l-good')}},
 {k:'trupa',w:5,n:'Trupa Słoneczka',how:'Doprowadź do końca sprawę lunaparku (akt III).',eff:'Siłacz Ziutek i Kuglarka Mira stają do walki',c:()=>Q.a3===5||Q.a3===6,bad:()=>'',
  say:()=>'„Panie i panowie, wielki finał!” Siłacz Ziutek i Kuglarka Mira wbiegają na środek areny.',run(){help4('karuzelnikT',['Siłacz Ziutek','Kuglarka Mira'],['karuzelnik','karuzelnik2'],['mlot','kusza'],[0,1])}},
 {k:'ropien',w:6,n:'Kapitan Ropień',how:'Uwolnij Kapitana Ropnia i dowieź go do Zajezdni.',eff:'leczy cię tuż przed Żarem',c:()=>!!(Q.rop&&Q.rop.done),bad:()=>'',
  say:()=>'Radio: „Tu Ropień. Lecę nisko, bo wysoko mi zimno.” Obok ciebie spada paczka z Lugolem.',run(){player.rad=0;player.hp=Math.min(player.maxHp,player.hp+Math.round(player.maxHp*.5));sfx('heal');floatText(player,'+ zdrowie','#9ad070',1.2);updateHUD()}},
 {k:'prof',w:7,n:'Profesor Wapień',how:'Wyciągnij Profesora z Siódemki.',eff:'Żar zastyga dużo szybciej',c:()=>Q.prof===2,bad:()=>'',
  say:()=>'Profesor krzyczy przez megafon: „ZIMNA WODA W SZCZELINY! TERAZ!” Skorupa Żara zaczyna trzeszczeć.',run(){if(!lead4())return;const z=actors.find(a=>a.lava&&a.alive);if(z)z.hardT=Math.min(z.hardT||9,3)}},
 {k:'matka',w:7,n:'MATKA z Węzła 17',how:'Przeprogramuj MATKĘ, zamiast ją wyłączać albo się z nią układać.',eff:'pompy drenują Żara, zanim wstanie',c:()=>Q.mt==='prog',bad:()=>Q.mt==='soj'?'Megafon odczytuje listę mieszkańców. Twojego imienia na niej nie ma. Pozostałe są.':'',
  say:()=>'„TU WĘZEŁ 17. POMPY: MAKSIMUM. CZŁOWIEKU, TRZYMAJ SIĘ.” Żar traci część siły, zanim zrobi pierwszy krok.',run(){if(!lead4())return;const z=actors.find(a=>a.lava&&a.alive);if(z){const s=iso(z.px,z.py);z.hp=Math.max(1,Math.round(z.hp*.85));puff(s.x,s.y-50,16,'200,220,230')}}}];
const lead4=()=>{try{return shIsLead()}catch(e){return true}};
function help4(type,names,looks,weps,fem){const T=ETYPE[type];names.forEach((nm,i)=>{if(actors.some(a=>a.h4&&a.name===nm&&a.alive&&!a.gone))return;const s=freeNear(player.x+(i?2:-2),player.y+1,5);if(!s)return;const hp=Math.round(T.maxHp*1.8);
  actors.push(mkActor({kind:'enemy',type,x:s.x,y:s.y,name:nm,look:looks[i],fem:fem&&fem[i]?1:0,faction:'ally',helper:true,h4:1,dyn:true,maxHp:hp,hp,maxAp:T.maxAp,skill:T.skill+6,ac:T.ac+2,dr:T.dr+1,weaponId:weps[i],xp:0,sight:14,wander:false}));const p=iso(s.x,s.y);puff(p.x,p.y-8,10,'150,170,130')})}
const src4=n=>({name:n,kind:'turret',type:'km',faction:'ally',x:player.x,y:player.y,px:player.px,py:player.py,lvl:1,alive:true});
function tram4(){let y=player.y;for(const dy of[2,-2,3,-3,1,-1,0]){let f=1;for(let q=-6;q<=8&&f;q++){const X=player.x+q,Y=player.y+dy;if(!inb(X,Y)||walls[idx(X,Y)])f=0}if(f){y=player.y+dy;break}}
  D4.tr={x:player.x-11,y,t:TIME,hit:new Set()};sfx('bell');setTimeout(()=>sfx('bell'),260);setTimeout(()=>sfx('bell'),520);shake=10}
{const _id=immDraws;immDraws=function(draws,lights){const r=_id.apply(this,arguments);try{const T=D4.tr;if(T){const t=TIME-T.t;if(t>3.4||t<0)D4.tr=null;else{const x=T.x+t*8.5,s=iso(x,T.y),a=t<.35?t/.35:t>3?(3.4-t)/.4:1;draws.push({d:x+T.y+1.2,k:9,fn:()=>{ctx.save();ctx.globalAlpha=Math.max(0,a);ctx.translate(s.x,s.y);trCar(ctx,true);ctx.restore()}});lights.push({x:s.x+50,y:s.y+10,r:190,c:'255,226,160',i:.9})}}}catch(e){}return r}}
function doom4(dt){
  if(!Q||Q.doom!==1||!player||!player.alive){if(D4.n&&(!Q||Q.doom!==1)){D4.n=0;D4.done.clear();D4.fire=0;D4.q=[]}return}
  const W=Q.doomPhase==='boss'?7:Q.doomWave>=DOOM_WAVES.length&&Q.doomPhase==='break'?6:Q.doomPhase==='wave'?Q.doomWave:0;
  if(W&&W!==D4.n){D4.n=W;let d=1.6;for(const A of AL4)if(A.w===W&&!D4.done.has(A.k)){D4.done.add(A.k);const ok=A.c(),bad=ok?'':A.bad();if(ok||bad){D4.q.push({A,ok,bad,t:d});d+=2.4}}}
  for(const e of D4.q)e.t-=dt;const e=D4.q[0];if(e&&e.t<=0){D4.q.shift();if(e.ok){showBigBanner(e.A.n.toUpperCase(),e.A.eff,'al4');log(e.A.say(),'l-good');sfx('level');e.A.run();if(!(Q.przysz||[]).includes(e.A.k))Q.przysz=[...(Q.przysz||[]),e.A.k]}else log(e.bad,'l-dmg')}
  if(D4.fire&&D4.n<=2&&Q.doomPhase==='wave'&&lead4()){D4.ft=(D4.ft||0)-dt;if(D4.ft<=0){D4.ft=2.1;const L=actors.filter(a=>a.doomW&&a.alive&&!a.gone);if(L.length){const t=pick(L),s=iso(t.px,t.py),hit=Math.random()<.8;sfx('rifle');tracers.push({x1:s.x-420,y1:s.y-330,x2:s.x+(hit?0:18),y2:s.y+hitY(t),t:0,d:.16,c:'255,214,140'});if(hit)dealDamage(t,rnd(7,12),src4('Wacek'),{quiet:true})}}}
  const T=D4.tr;if(T&&lead4()){const x=T.x+(TIME-T.t)*8.5;for(const a of actors){if(!a.doomW||!a.alive||a.gone||a.lava||T.hit.has(a)||Math.abs(a.px-x)>2.4||Math.abs(a.py-T.y)>5)continue;T.hit.add(a);const s=iso(a.px,a.py);sparks(s.x,s.y-20,8,'#ffe08a');shake=8;sfx('boom');dealDamage(a,Math.max(8,Math.round(a.maxHp*.55)),src4('Siedemnastka'),{quiet:true})}}
}
{const _dt=doomTick;doomTick=function(dt){const r=_dt.apply(this,arguments);try{doom4(dt)}catch(e){if(!D4.err){D4.err=1;console.warn('doom4',e)}}return r}}
{const _dw=doomWin;doomWin=function(){const r=_dw.apply(this,arguments);for(const a of actors)if(a.h4){a.gone=true;a.alive=false}D4.end=TIME+3.5;return r}}

/* ---------- 2. Twoja historia ---------- */
function hist4(){const L=[],P=(r,t,g)=>L.push({r,t,g:g||0});
  if(Q.main>=2)P('Woda','Filtr wrócił do oczyszczacza i Zajezdnia znów pije.',1);else P('Woda','Oczyszczacz wciąż stoi. Bronka liczy beczki.');
  const w=iq4('w');if(w)P('Sucha beczka',{rap:'Bronka zna prawdę o Wacku. Wacek dostał mniejszy przydział, a jego syn został przy ognisku.',kryj:'Wacek nosił wodę synowi. Prawdę zna on i ty, a w księdze jest „cieknący szpunt”.',zgoda:'Kruk wrócił na bramę do ojca. Bronka oddała mu wodę z własnego przydziału.'}[w]||'Sprawa zamknięta.',{rap:0,kryj:1,zgoda:2}[w]);
  if(Q.moleOut)P('Kret w Zajezdni',{exiled:'Mietek odszedł o świcie, żywy. Nikt go nie żegnał.',blackmail:'Mietek płaci ci za milczenie. Kolumna wciąż wie, ilu was jest.',dead:'Mietek nie żyje. Zabrał do grobu nazwiska i cennik.',bronka:'Bronka przeczytała list i osądziła Mietka sama.'}[Q.moleOut]||'Zdrajca znaleziony.',{exiled:1,blackmail:-2,dead:0,bronka:0}[Q.moleOut]);
  const k=iq4('k');if(k)P('Kreda w ampułkach',{jawnie:'Fredek przyznał się przy całym barze i oddał Zajezdni 200 śrub.',szantaz:'Kwit Fredka leży u ciebie. Śruby też.',jozek:'Józek dowiedział się, za co prawie umarł. Fredka w dolinie już nie ma.'}[k]||'',{jawnie:2,szantaz:-2,jozek:0}[k]);
  const l=iq4('l');if(l)P('Listy do Heli',{prawda:'Hela wie, że listy spawała Kaśka.',klamstwo:'Hela myśli, że pisał Onlyballs. Kaśka przestała pisać.',sama:'Kaśka poszła do Heli sama, z bukietem z miedzianego drutu.'}[l]||'',{prawda:1,klamstwo:-1,sama:2}[l]);
  if(Q.prof===2)P('Profesor','Profesor Wapień wyszedł z Siódemki i znowu uczy.',1);
  if(Q.rzesa===2)P('Bractwo Rzęsy','Woda na moczarach jest czysta, a Bractwo trzyma twoją stronę.',2);else if(Q.rzesa===-1)P('Bractwo Rzęsy','Moczary są wrogie. Bagno pamięta.',-2);
  const t=iq4('t');if(t)P('Trzcinowy przeciek',{prawda:'Ziutek zdjął z butelek stare mapy. Kładki znów są tajemnicą.',pulapka:'Zwiad Kolumny poszedł za fałszywą mapą prosto w bagno.',zdrada:'Prawdziwa mapa moczarów kosztowała Kolumnę 180 śrub. Bractwo zapłaciło więcej.'}[t]||'',{prawda:1,pulapka:1,zdrada:-3}[t]);
  if(Q.main>=4)P('Żelazna Kolumna','Konwój rozbił się o bramę Zajezdni.',1);
  if(Q.a3===6)P('Lunapark','Megafony ogłosiły koniec sezonu. Siwi zasnęli bez jednego strzału.',2);else if(Q.a3===5)P('Lunapark','Siwy Pochód doszedł do bramy i tam się skończył.',1);
  if(mtEnd())P('MATKA',{wyl:'Głos, który liczył ludzi przez trzydzieści lat, zamilkł.',prog:'MATKA pilnuje pomp, a nie ludzi.',soj:'Zajezdni nie ma już w spisie. Inni w nim zostali.'}[Q.mt],{wyl:1,prog:2,soj:-3}[Q.mt]);
  if(Q.tramFin)P('Linia 17','Wszystkie osiem przystanków działa. Kaśka usłyszała głos ojca.',2);else if(trN()>0)P('Linia 17',`Siedemnastka jeździ. Naprawione przystanki: ${trN()} z ${TRS.length}.`);
  if(ozN())P('Zajezdnia',`${OZ_LV[ozLv()][1]}: ${ozPop()} mieszkańców, nowe budowle: ${ozN()}.`,1);
  if(Q.rop&&Q.rop.done)P('Kapitan Ropień','Ropień jest wolny i znowu marudzi przez radio.',1);
  if((Q.rjRuns|0)>0&&rjSt()>=5)P('Rajd I','Wielkie Pływanie skończone, a ludek dopłynął.');if(Q.bxDone)P('Rajd II','Bunkier Ciepłego wyczyszczony do ostatniego poziomu.');
  if(Q.doom===2){const c=(Q.przysz||[]).map(k=>AL4.find(a=>a.k===k)).filter(Boolean).map(a=>a.n);P('Doom',c.length?`Żar padł. Przy tobie stali: ${c.join(', ')}.`:'Żar padł. Nikt nie przyszedł pomóc i nikt nie był potrzebny.',c.length?1:0)}
  if(Q.deaths)P('Śmierć',`Pustkowie wygrało ${Q.deaths} ${Q.deaths===1?'raz':'razy'}. Bronka za każdym razem miała bandaż.`);
  return L}
function title4(L){const s=L.reduce((a,q)=>a+q.g,0),b=L.filter(q=>q.g<0).length;if(b>=3||s<=-3)return'Kupiec cudzych kłopotów';if(ozN()>=OZK.length)return'Budowniczy Miasta';if(s>=12)return'Serce Zajezdni';if((Q.deaths||0)>=6)return'Ten, kto zawsze wraca';if(s>=7)return'Dobry duch pustkowia';if(player.kills>=300)return'Postrach pustkowia';if(b)return'Wolny strzelec';if(s>=3)return'Swój człowiek';return'Nowa twarz przy bramie'}
const nums4=()=>[['Poziom',player.level],['Pokonani',player.kills],['Dzień',clockStr().d],['Notatki',`${Q.notes.length}/${Object.keys(NOTES).length}`],['Osiągnięcia',`${achN()}/${ACH.length}`],['Śmierci',Q.deaths||0]];
function al4HTML(){if(Q.doom===2)return'';return`<div class="planH">KTO STANIE PRZY TOBIE, KIEDY PRZYJDZIE DOOM</div>${AL4.map(A=>{const ok=A.c(),bad=!ok&&A.bad();return`<div class="trow" style="align-items:flex-start"><span style="width:18px;color:${ok?'#a8d08a':bad?'#ef8a70':'#8a7862'}">${ok?'✓':bad?'✕':'·'}</span><span class="nm" style="flex:1"><b style="color:${ok?'#a8d08a':'inherit'}">${A.n}</b><span class="sub" style="white-space:normal">${ok?A.eff:bad?'Nie przyjdzie.':A.how}</span></span></div>`}).join('')}`}
function hist4HTML(){const L=hist4();return`<div style="display:flex;justify-content:space-between;gap:10px;align-items:baseline;flex-wrap:wrap"><b style="font-size:19px;color:var(--accent)">${title4(L)}</b><span class="rowb" style="margin:0"><button class="btn" id="h4K">Karta do pokazania</button><button class="btn" id="h4A">Osiągnięcia ${achN()}/${ACH.length}</button></span></div>${zl4HTML()}<div class="planH">TWOJE WYBORY</div>${L.map(q=>`<div class="trow" style="align-items:flex-start"><span style="flex:0 0 136px;color:${q.g>0?'#a8d08a':q.g<0?'#ef8a70':'#cbb894'}">${q.r}</span><span style="flex:1">${q.t}</span></div>`).join('')}${al4HTML()}`}
function showHist4(){const L=hist4();openModal('hist4',`<div class="sheet"><div class="sbody end"><div class="kick">Doom odwołany · oto twoja historia</div><div class="big win">${title4(L)}</div>${L.map(q=>`<p class="say" style="margin:0 0 7px"><b style="color:${q.g>0?'#a8d08a':q.g<0?'#ef8a70':'#cbb894'}">${q.r}.</b> ${q.t}</p>`).join('')}<div class="kv">${nums4().map(([a,b])=>`<div><span>${a}</span><span>${b}</span></div>`).join('')}</div><div class="rowb"><button class="btn primary" id="h4G" data-focus>Graj dalej</button><button class="btn" id="h4K">Karta do pokazania</button></div></div></div>`);$('#h4G').onclick=()=>closeModal();$('#h4K').onclick=()=>card4()}
function card4(){const L=hist4(),W=1080,H=1350,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d'),F=(s,b)=>{c.font=`${b?'700 ':''}${s}px "IBM Plex Mono",ui-monospace,monospace`},T=(s)=>{c.font=`${s}px "Saira Stencil One",Impact,sans-serif`};
  const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#2b1a10');g.addColorStop(.5,'#17100b');g.addColorStop(1,'#0d0906');c.fillStyle=g;c.fillRect(0,0,W,H);
  c.save();c.beginPath();c.rect(0,0,W,20);c.rect(0,H-20,W,20);c.clip();for(let x=-60;x<W+60;x+=44){c.fillStyle='#d29a2c';for(const y of[0,H-20]){c.beginPath();c.moveTo(x,y+20);c.lineTo(x+20,y);c.lineTo(x+42,y);c.lineTo(x+22,y+20);c.fill()}}c.restore();
  c.textBaseline='alphabetic';c.fillStyle='#eaa23a';T(40);c.fillText('ZIEMIA ROZPADU',64,94);c.fillStyle='#f4e8d0';T(78);let s=78;while(c.measureText(player.name).width>W-128&&s>30){s-=4;T(s)}c.fillText(player.name,64,186);c.fillStyle='#d8b98a';F(32,1);c.fillText(title4(L),64,236);
  nums4().forEach(([a,b],i)=>{const x=64+(i%3)*324,y=300+Math.floor(i/3)*84;c.fillStyle='rgba(234,162,58,.09)';c.fillRect(x,y-32,304,70);c.fillStyle='#a08a6c';F(20);c.fillText(a,x+14,y-6);c.fillStyle='#f4e8d0';F(28,1);c.fillText(String(b),x+14,y+26)});
  let y=500;const wrap=(t,x,mw)=>{const o=[];let l='';for(const q of t.split(' ')){if(c.measureText(l+q).width>mw&&l){o.push(l.trim());l=''}l+=q+' '}if(l.trim())o.push(l.trim());return o};const M=L.filter(q=>q.r!=='Śmierć').sort((a,b)=>(b.r==='Doom')-(a.r==='Doom')||Math.abs(b.g)-Math.abs(a.g));
  for(const q of M){F(26);const R=wrap(q.t,0,W-160);if(y+44+R.length*34>H-120)break;c.fillStyle=q.g>0?'#a8d08a':q.g<0?'#ef8a70':'#d8b98a';c.fillRect(64,y-22,6,26+R.length*34);F(24,1);c.fillText(q.r,90,y);c.fillStyle='#e8dcc4';F(26);R.forEach((r,i)=>c.fillText(r,90,y+34+i*34));y+=58+R.length*34}
  c.fillStyle='#8a7862';F(22);c.fillText(`wersja ${VER4}${SITE4.ok?' · '+SITE4.url.replace(/^https:\/\//,'').replace(/\/$/,''):''}`,64,H-52);
  const u=cv.toDataURL('image/png'),txt=`${player.name} — ${title4(L)} (Ziemia Rozpadu ${VER4})\n${nums4().map(q=>q.join(': ')).join(' · ')}\n\n${L.map(q=>`• ${q.r}: ${q.t}`).join('\n')}`;
  openModal('hist4',sheet('Karta do pokazania',`<img src="${u}" alt="Karta historii: ${esc(player.name)}, ${title4(L)}" style="display:block;margin:0 auto 10px;max-width:100%;max-height:52vh;border:1px solid var(--line-2)"><p class="dim">Na telefonie przytrzymaj obrazek, żeby go zapisać. Tekst możesz wkleić na forum.</p><div class="rowb"><button class="btn primary" id="h4T">Kopiuj tekst</button>${window.claude?'':`<a class="btn" href="${u}" download="ziemia-rozpadu-historia.png">Zapisz obrazek</a>`}${SITE4.forum?`<a class="btn" href="${SITE4.forum}" target="_blank" rel="noopener">Otwórz forum</a>`:''}</div>`));
  $('#h4T').onclick=async()=>{const b=$('#h4T');let ok=0;try{await navigator.clipboard.writeText(txt);ok=1}catch(e){try{const a=document.createElement('textarea');a.value=txt;modal.appendChild(a);a.select();ok=document.execCommand('copy');a.remove()}catch(e){}}b.textContent=ok?'Skopiowane':'Przeglądarka nie pozwala kopiować'}}
{const _oj=openJournal;openJournal=function(){const r=_oj.apply(this,arguments);const k=$('#h4K'),a=$('#h4A');if(k)k.onclick=()=>card4();if(a)a.onclick=()=>achOpen();return r}}
setInterval(()=>{try{if(D4.end&&TIME>D4.end&&Q&&Q.doom===2&&state.mode==='explore'&&player.alive&&!modalKind){D4.end=0;showHist4()}}catch(e){}},700);

/* ---------- 3. Zlecenia dnia ---------- */
const ZL={
  zab:{t:n=>`Pokonaj ${n} wrogów`,n:[8,14],ev:'kill'},
  bes:{t:n=>`Upoluj ${n} bestii: szczury, psy, chrząszcze`,n:[5,9],ev:'beast'},
  lud:{t:n=>`Pokonaj ${n} uzbrojonych ludzi`,n:[4,7],ev:'czlek'},
  uni:{t:n=>`Zrób ${n} idealne uniki`,n:[2,4],ev:'unik'},
  lup:{t:n=>`Przeszukaj ${n} ciał albo szczątków`,n:[5,9],ev:'lup'},
  sza:{t:n=>`Przynieś na tablicę: szmaty ×${n}`,n:[4,7],it:'szmaty'},
  kon:{t:n=>`Przynieś na tablicę: konserwy ×${n}`,n:[2,3],it:'konserwa'},
  dre:{t:n=>`Przynieś na tablicę: drewno ×${n}`,n:[4,8],it:'drewno'},
  czs:{t:n=>`Przynieś na tablicę: części ×${n}`,n:[2,4],it:'czesci'},
  kro:{t:n=>`Przejdź ${n} pól`,n:[250,420],ev:'krok'},
  tra:{t:n=>`Przejedź się Siedemnastką`,n:[1,1],ev:'tram',c:()=>trN()>=2}};
const day4=()=>{const d=new Date();return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
SH_EX.add('zl');
const LS4={g(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}},s(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
function zl4(){const d=day4();if(!Q.zl||Q.zl.d!==d){const R=mulberry32(hs('zl'+d)),G=[['zab','bes','lud'],['uni','lup','kro','tra'],['sza','kon','dre','czs']];Q.zl={d,st:stats.steps,all:0,o:G.map(g=>{const p=g.filter(k=>!ZL[k].c||ZL[k].c()),k=p[Math.floor(R()*p.length)],[a,b]=ZL[k].n;return[k,a+Math.floor(R()*(b-a+1)),0,0]})}}return Q.zl}
const zlRw=()=>({s:25+player.level*5,x:40+player.level*12}),zlOn=()=>!!(Q&&player&&!Q.standalone&&Q.main>=1&&state.mode!=='title');
function zlP(o){const D=ZL[o[0]];return D.it?Math.min(o[1],countItem(player.inv,D.it)):o[0]==='kro'?Math.min(o[1],Math.max(0,stats.steps-(Q.zl.st||0))):Math.min(o[1],o[2])}
function zlEv(ev,n=1){if(!zlOn())return;const Z=zl4();for(const o of Z.o){const D=ZL[o[0]];if(o[3]||D.ev!==ev)continue;const b=zlP(o);o[2]+=n;if(b<o[1]&&zlP(o)>=o[1])zlRdy(o)}}
function zlRdy(o){log(`Zlecenie gotowe: ${ZL[o[0]].t(o[1])}. Odbierz zapłatę przy tablicy zleceń w Zajezdni.`,'l-good');sfx('pick')}
function zlTake(i){const Z=zl4(),o=Z.o[i];if(!o||o[3]||zlP(o)<o[1])return;const D=ZL[o[0]],r=zlRw();if(D.it)removeItem(player.inv,D.it,o[1]);o[3]=1;player.sruby+=r.s;sfx('level');log(`Zlecenie wykonane: +${r.s} śrub.`,'l-good');gainXp(r.x);ACN.zlec=(ACN.zlec|0)+1;
  if(Z.o.every(q=>q[3])&&!Z.all){Z.all=1;const S=LS4.g('zr-zl',{d:'',s:0}),y=new Date(Date.now()-864e5),yd=`${y.getFullYear()}-${String(y.getMonth()+1).padStart(2,'0')}-${String(y.getDate()).padStart(2,'0')}`;if(S.d!==Z.d){S.s=S.d===yd?S.s+1:1;S.d=Z.d;LS4.s('zr-zl',S)}const k=Math.min(7,S.s);addItem(player.inv,'apteczka',1+Math.floor(k/3));addItem(player.inv,'stym',1);player.sruby+=15*k;ACN.seria=Math.max(ACN.seria|0,S.s);log(`Komplet na dziś! Dzień z rzędu: ${S.s}. Dorzucają ${1+Math.floor(k/3)} apt., stymulant i ${15*k} śrub. Jutro nowe zlecenia.`,'l-good');showBigBanner('KOMPLET ZLECEŃ',`dzień z rzędu: ${S.s}`,'al4')}
  achSave();updateHUD();saveGame(true);zlOpen()}
function zl4HTML(btn){if(!zlOn())return'';const Z=zl4(),r=zlRw();return`<div class="planH">ZLECENIA NA DZIŚ · ${r.s} ŚRUB I ${r.x} PD ZA KAŻDE</div>${Z.o.map((o,i)=>{const p=zlP(o),ok=p>=o[1];return`<div class="trow"><span class="nm" style="flex:1"><b style="color:${o[3]?'#8a7862':ok?'#a8d08a':'inherit'}">${o[3]?'✓ ':''}${ZL[o[0]].t(o[1])}</b><span class="sub">${o[3]?'odebrane':`${p} / ${o[1]}`}</span></span>${btn&&!o[3]?`<button class="btn${ok?' primary':''}" data-z="${i}" ${ok?'':'disabled'}>${ZL[o[0]].it?'Oddaj':'Odbierz'}</button>`:''}</div>`}).join('')}${btn?'':`<p class="dim" style="margin:6px 0 0">${Z.all?'Komplet na dziś. Jutro trzy nowe.':'Zapłata czeka przy tablicy zleceń w Zajezdni.'}</p>`}`}
function zlOpen(){if(!zlOn()){openModal('hist4',sheet('Tablica zleceń','<p class="say">Trzy puste gwoździe i kartka: „Najpierw pogadaj z Bronką”.</p>'));return}const S=LS4.g('zr-zl',{d:'',s:0}),Z=zl4();openModal('hist4',sheet('Tablica zleceń',`<p class="say">Codziennie trzy nowe kartki, podobne u wszystkich graczy.</p>${zl4HTML(true)}<p style="margin:12px 0 0">Za komplet: apteczka, stymulant i premia, która rośnie do siódmego dnia z rzędu. ${S.s&&Z.all?`Twoja seria: <b>${S.s}</b>.`:''}</p>`));modal.querySelectorAll('[data-z]').forEach(b=>b.onclick=()=>zlTake(+b.dataset.z))}
L0('zltab',{x:12,y:23,u:52,sh:['b',.4,.06,1],n:'Tablica zleceń',t:'Trzy gwoździe, trzy kartki. Codziennie inne.',draw(c,R){loSh(c,20,8);for(const x of[-.36,.36]){loLn(c,'#15100c',4.6,...ozP(x,0,0),...ozP(x,0,40));loLn(c,'#6e5236',2.6,...ozP(x,0,0),...ozP(x,0,40))}const a=ozP(-.44,.02,42);
  loT(c,a[0],a[1],0,c=>{c.fillStyle='#15100c';c.fillRect(-1,-1,30,25);c.fillStyle='#8a6238';c.fillRect(0,0,28,23);c.fillStyle='rgba(0,0,0,.2)';for(let y=5;y<23;y+=6)c.fillRect(0,y,28,1);[[2,3,'#f4e8d0'],[10.5,5,'#f1d88a'],[19,2.6,'#e8dcc4']].forEach(([x,y,k],i)=>{c.save();c.translate(x+3.5,y);c.rotate((i-1)*.07);c.fillStyle='#15100c';c.fillRect(-4,-.5,8,13);c.fillStyle=k;c.fillRect(-3.4,0,6.8,12);c.fillStyle='rgba(60,40,24,.6)';for(let q=3;q<10;q+=2)c.fillRect(-2.4,q,4.6,.7);c.restore();ell(c,x+3.5,y+.6,1.1,1.1,'#c8331f')});loTx(c,'ZLECENIA',14,21.4,4.6,'#ffe6b0')})},
  anim(c){if(!zlOn()||!Q.zl)return;const Z=Q.zl;if(Z.d!==day4()||Z.o.some(o=>!o[3]&&zlP(o)>=o[1])){const y=-62+Math.sin(TIME*3)*2.5;ell(c,0,y,7,7,'#15100c');ell(c,0,y,5.6,5.6,'#eaa23a');c.fillStyle='#1b1209';c.fillRect(-1,y-3.6,2,4.6);c.fillRect(-1,y+1.8,2,1.8)}}});
LORE_BY.zltab.b3=()=>{const g=new THREE.Group();for(const x of[-.36,.36])m3b(g,.07,1.55,.07,'#6e5236',x,.78,0);m3b(g,.88,.7,.05,'#8a6238',0,1.2,0);[[-.27,'#f4e8d0'],[0,'#f1d88a'],[.27,'#e8dcc4']].forEach(([x,k],i)=>{const q=m3b(g,.2,.34,.06,k,x,1.24,0);q.rotation.z=(1-i)*.07;mesh(sph(.02,6),matC('#c8331f'),x,1.38,.04,g)});return g};
{const _it=interactTile;interactTile=function(t){if(inb(t.x,t.y)&&g2Surf()){const p=props[idx(t.x,t.y)];if(p&&p.lore==='zltab'){approachAnd({x:t.x,y:t.y},()=>{face(player,t);sfx('ui');zlOpen()});return}}return _it.apply(this,arguments)}}
setInterval(()=>{try{if(!zlOn()||state.mode==='over')return;const t=LORE_BY.zltab;if(t.at&&g2Surf()){const p=props[idx(t.at.x,t.at.y)];if(p)p.u3=1}const Z=zl4(),o=Z.o.find(o=>o[0]==='kro');if(o&&!o[3]&&!Z.kr&&zlP(o)>=o[1]){Z.kr=1;zlRdy(o)}if(Q.main>=1&&state.mode==='explore'&&!modalKind&&ozIn())tip3('zlec','Na <b>tablicy zleceń</b> w Zajezdni codziennie wiszą trzy małe roboty za śruby i doświadczenie.')}catch(e){if(!ZL_E.v){ZL_E.v=1;console.warn('zlecenia',e)}}},1200);
const ZL_E={v:0};
{const _k=kill;kill=function(t,att){const was=t&&t.alive,r=_k.apply(this,arguments);try{if(was&&!t.alive&&t.kind==='enemy'&&t.faction!=='ally'&&(!att||att===player||att.follower||att.helper||att.kind==='turret')){ACN.kill=(ACN.kill|0)+1;zlEv('kill');if(t.beast&&!t.mech)zlEv('beast');else if(!t.beast)zlEv('czlek')}}catch(e){}return r}}
{const _p=pd3;pd3=function(){const b=player.pdT,r=_p.apply(this,arguments);try{if(player.pdT!==b){ACN.unik=(ACN.unik|0)+1;zlEv('unik')}}catch(e){}return r}}
{const _l=lootAll;lootAll=function(c){const had=!!(c&&c.items&&c.items.length),r=_l.apply(this,arguments);try{if(had&&!c.plecak&&(!c.items.length||c.zostN||c.plN)&&!c.zl4){c.zl4=1;zlEv('lup')}}catch(e){}return r}}
{const _t=trArrive;trArrive=function(){const r=_t.apply(this,arguments);try{zlEv('tram')}catch(e){}return r}}

/* ---------- 4. Osiągnięcia (wspólne dla wszystkich zapisów w tej przeglądarce) ---------- */
const ACS=LS4.g('zr-ach',{a:{},n:{}});ACS.a=ACS.a||{};ACS.n=ACS.n||{};const ACN=ACS.n;let acSig='';
const ACH=[
 ['woda','Pierwsza szklanka','Napraw oczyszczacz w Zajezdni.',()=>Q.main>=2],
 ['kolumna','Brama stoi','Odeprzyj Żelazną Kolumnę.',()=>Q.main>=4],
 ['doom','Piekło odwołane','Pokonaj Żara.',()=>Q.doom===2],
 ['razem','Nie sam','Niech w Doomie stanie przy tobie co najmniej pięciu sojuszników.',()=>(Q.przysz||[]).length>=5],
 ['ufo','Muuu','Odeprzyj inwazję krów z kosmosu.',()=>Q.ufo>=2],
 ['cisza','Koniec sezonu','Zakończ sprawę lunaparku bez bitwy.',()=>Q.a3===6],
 ['pochod','Parada odwołana','Zatrzymaj Siwy Pochód pod bramą.',()=>Q.a3===5],
 ['matka','Koniec spisu','Doprowadź do końca sprawę Węzła 17.',()=>mtEnd()],
 ['prof','Dzwonek na lekcję','Wyciągnij Profesora z Siódemki.',()=>Q.prof===2],
 ['kret','Bez jednego strzału','Pozwól Mietkowi odejść żywym.',()=>Q.moleOut==='exiled'],
 ['zgoda','Brama otwarta','Pogódź Wacka z synem.',()=>iq4('w')==='zgoda'],
 ['hela','Bukiet z drutu','Namów Kaśkę, żeby sama powiedziała Heli.',()=>iq4('l')==='sama'],
 ['rzesa','Swój na moczarach','Zawrzyj sojusz z Bractwem Rzęsy.',()=>Q.rzesa===2],
 ['ropien','Pacjent wypisany','Uwolnij Kapitana Ropnia.',()=>!!(Q.rop&&Q.rop.done)],
 ['tram','Proszę wsiadać','Uruchom Siedemnastkę.',()=>trHas(0)],
 ['linia','Ostatni kurs','Napraw całą linię 17 i oddaj taśmę.',()=>!!Q.tramFin],
 ['dom','Drzwi z kluczem','Zbuduj pierwszą budowlę w Zajezdni.',()=>ozN()>=1],
 ['miasto','Miasto Zajezdnia','Rozbuduj Zajezdnię do miasta.',()=>ozLv()>=3],
 ['rajd1','Dopłynął','Ukończ Rajd I.',()=>(Q.rjRuns|0)>0&&rjSt()>=5],
 ['rajd2','Dyżurny ciepłowni','Ukończ Rajd II.',()=>!!Q.bxDone],
 ['unik1','O włos','Zrób 10 idealnych uników.',()=>(ACN.unik|0)>=10,()=>[ACN.unik|0,10]],
 ['unik2','Nie do trafienia','Zrób 100 idealnych uników.',()=>(ACN.unik|0)>=100,()=>[ACN.unik|0,100]],
 ['kill','Porządki na pustkowiu','Pokonaj 500 wrogów.',()=>(ACN.kill|0)>=500,()=>[ACN.kill|0,500]],
 ['zlec','Złota rączka','Wykonaj 10 zleceń z tablicy.',()=>(ACN.zlec|0)>=10,()=>[ACN.zlec|0,10]],
 ['seria','Etat','Zrób komplet zleceń siedem dni z rzędu.',()=>(ACN.seria|0)>=7,()=>[ACN.seria|0,7]],
 ['notki','Archiwista','Znajdź 20 notatek.',()=>Q.notes.length>=20,()=>[Q.notes.length,20]],
 ['lvl','Weteran','Osiągnij 10. poziom.',()=>player.level>=10,()=>[player.level,10]],
 ['wstan','Trzy godziny później','Zgiń i wstań.',()=>(Q.deaths||0)>=1&&player.alive],
 ['online','We dwoje raźniej','Zagraj z kimś online.',()=>netOn_()]];
const achN=()=>ACH.filter(a=>ACS.a[a[0]]).length;
function achSave(){const s=JSON.stringify(ACS);if(s!==acSig){acSig=s;LS4.s('zr-ach',ACS)}}
const AT4=[];setInterval(()=>{if(!AT4.length||modalKind||state.mode==='title'||$('.ach4')||T3.tipT)return;sfx('level');toast4(...AT4.shift())},400);
const achToast=(t,s)=>AT4.push([t,s]);
function toast4(t,s){const b=document.createElement('div');b.className='ach4';b.setAttribute('role','status');b.innerHTML=`<i>★</i><span><b>${t}</b>${s}</span>`;$('#view').appendChild(b);setTimeout(()=>b.classList.add('out'),4300);setTimeout(()=>b.remove(),4900)}
setInterval(()=>{try{if(!player||!Q||state.mode==='title'||Q.standalone)return;const nw=[];for(const a of ACH){if(ACS.a[a[0]])continue;let ok=0;try{ok=a[3]()}catch(e){}if(ok){ACS.a[a[0]]=Date.now();nw.push(a)}}
  if(nw.length>3){achToast(`Osiągnięcia: ${nw.length}`,'Zaliczone za to, co już masz za sobą. Lista jest w dzienniku.')}else for(const a of nw)achToast(a[1],a[2]);achSave()}catch(e){}},2000);
function achOpen(){const T=state.mode==='title';openModal('hist4',sheet(`Osiągnięcia ${achN()}/${ACH.length}`,`<div class="achG">${ACH.map(a=>{const h=ACS.a[a[0]];let p='';if(!h&&a[4]&&!T)try{const q=a[4]();p=` <em>${Math.min(q[0],q[1])}/${q[1]}</em>`}catch(e){}return`<div class="${h?'on':''}"><i>${h?'★':'☆'}</i><span><b>${a[1]}</b>${a[2]}${p}</span></div>`}).join('')}</div>`));modal.style.zIndex=T?'60':''}
{const _cm=closeModal;closeModal=function(){try{modal.style.zIndex=''}catch(e){}return _cm.apply(this,arguments)}}

/* ---------- 5. Strona gry, forum i nowa wersja ---------- */
const VER4='@@VER@@',SITE4={ok:0,url:'@@SITE@@',forum:'',nv:0};
async function site4(){if(window.claude||window.__NO_SITE4)return;const on=/\.github\.io$/.test(location.hostname);try{const r=await fetch((on?'../wersja.json':SITE4.url+'wersja.json')+'?t='+Date.now(),{cache:'no-store'});if(!r.ok)return;const j=await r.json();SITE4.ok=1;if(/^https:\/\//.test(j.strona||''))SITE4.url=j.strona;if(/^https:\/\/github\.com\//.test(j.forum||''))SITE4.forum=j.forum;
  const f=$('#tForum');if(f&&SITE4.forum){f.href=SITE4.forum;f.hidden=false}
  if(+j.wersja>+VER4&&SITE4.nv!==+j.wersja){SITE4.nv=+j.wersja;SITE4.txt=Array.isArray(j.zmiany)?j.zmiany.slice(0,3).map(q=>String(q).slice(0,140)):[];new4(on)}}catch(e){}}
function new4(on){let b=$('#nowa4');if(b)b.remove();b=document.createElement('div');b.id='nowa4';b.setAttribute('role','status');b.innerHTML=`<b>Jest wersja ${SITE4.nv}</b>${SITE4.txt.length?`<span>${SITE4.txt.map(esc).join(' · ')}</span>`:''}<div><button class="btn primary" id="n4a">${on?'Zapisz i odśwież':'Zobacz stronę gry'}</button><button class="btn" id="n4b">Później</button></div>`;const T=$('#title'),G=T&&!T.hidden&&T.querySelector('.t-grid');if(G){b.classList.add('wmenu');G.parentNode.insertBefore(b,G)}else document.body.appendChild(b);   // w menu stoi nad kartami, żeby nie zasłaniać przycisków
  $('#n4b').onclick=()=>b.remove();
  $('#n4a').onclick=()=>{if(!on){window.open(SITE4.url,'_blank','noopener');return}if(state.mode==='combat'||state.mode==='over'){$('#n4a').textContent='Najpierw dokończ walkę';return}if(state.mode==='explore')saveGame(true);location.replace(location.pathname+'?v='+SITE4.nv)}}
setTimeout(site4,2500);setInterval(site4,20*6e4);
{const B=$('.t-btns');if(B)B.insertAdjacentHTML('beforeend','<button class="btn" id="tAch">Osiągnięcia</button><a class="btn" id="tForum" target="_blank" rel="noopener" hidden>Forum</a>');const a=$('#tAch');if(a)a.onclick=()=>{sfx('ui');achOpen()}}
document.head.insertAdjacentHTML('beforeend',`<style>
.ach4{position:absolute;left:50%;top:96px;transform:translateX(-50%);z-index:24;display:flex;gap:10px;align-items:center;max-width:min(420px,88vw);padding:9px 14px 9px 10px;background:#1b1209;border:1px solid #eaa23a;color:#e8dcc4;font:13px/1.35 var(--f-mono);pointer-events:none;animation:ach4 .35s ease-out;transition:opacity .5s}
.ach4.out{opacity:0}.ach4 i{font:normal 26px/1 sans-serif;color:#eaa23a}.ach4 b{display:block;color:#ffd98a}@keyframes ach4{from{opacity:0;margin-top:-14px}}
.achG{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:6px}.achG>div{display:flex;gap:9px;padding:8px 9px;border:1px solid var(--line);color:#9c8b74;font-size:12.5px;line-height:1.35}.achG i{font:normal 18px/1 sans-serif;color:#6a5a46}.achG b{display:block;color:#c8b698}.achG em{font-style:normal;color:#eaa23a}.achG .on{border-color:rgba(234,162,58,.6);background:rgba(234,162,58,.07);color:#d8c8ac}.achG .on i{color:#eaa23a}.achG .on b{color:#ffd98a}
#nowa4{position:fixed;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:70;width:min(440px,92vw);box-sizing:border-box;padding:12px 14px;background:#1b1209;border:1px solid #eaa23a;color:#e8dcc4;font:13px/1.4 var(--f-mono)}#nowa4.wmenu{position:static;transform:none;width:auto;max-width:none;margin:0 0 14px}#nowa4 b{display:block;color:#ffd98a;font-size:15px}#nowa4 span{display:block;margin:4px 0}#nowa4 div{display:flex;gap:8px;margin-top:9px}
a.btn{text-decoration:none;display:inline-flex;align-items:center}a.btn[hidden]{display:none}.doomBanner.al4{top:15%}.doomBanner.al4 b{color:#bfe39a;font-size:clamp(24px,4.6vw,46px)!important}@media (max-height:480px){.ach4{top:58px}}@media (prefers-reduced-motion:reduce){.ach4{animation:none}}</style>`);
