/* ================= v120: PROMIENIOWANIE, LUGOL I NAPIĘCIE =================
   A. Skażenie rośnie samo, zależnie od miejsca (strefa20):
        0 Zajezdnia — bezpiecznie, skażenie powoli spada · 1 wnętrze budynku albo podziemia — słabo · 2 na dworze — najmocniej
      PR20 = poziomy trudności: s — ile sekund na dworze zbiera się 40 punktów (tyle zdejmuje jeden Lugol), max — wyżej samo nie urośnie.
      Osłania ubranie (gearRad, najwyżej 70%) i zdolność „jod”. Czas stoi w oknach, w walce turowej i do rozmowy z Bronką.
      Inne źródła (chmury przy zwłokach, popromieńce) dodają przez rad20(punkty).
   B. Codziennie u obu handlarzy przybywa Lugola.
   C. Napięcie: kroki i oddech za plecami, serce, ciemniejące brzegi obrazu. Czasem to tylko wiatr, a czasem nie.
      Wyłącznik: menu gry → Ustawienia → „Napięcie”. */
const PR20={s:{s:960,max:60},n:{s:480,max:90},b:{s:210,max:100}};
const RAD20={ak:0,t:0,str:-1,n:0};
const tr20=()=>{const k=Q&&Q.akT&&Q.akT[aktNr()];return PR20[k]?k:'n'};
const oslona20=()=>(1-Math.min(70,gearRad())/100)*(perkLv('jod')>=2?.55:perk('jod')?.75:1);
/* wnętrze: co najmniej trzy z czterech stron zasłania ściana budynku (skały się nie liczą) */
function wnetrze20(x,y){let n=0;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])for(let k=1;k<=7;k++){const X=x+a*k,Y=y+b*k;if(!inb(X,Y))break;const w=walls[idx(X,Y)];if(w){if(w.t!=='cliff'&&w.t!=='rock')n++;break}}return n>=3}
const strefa20=()=>!g2Surf()||mpLayer()!==0||STW.on?1:wBaz19()?0:wnetrze20(player.x,player.y)?1:2;
const radOk20=()=>!!(player&&player.alive&&Q&&Q.main>0&&!Q.standalone&&!BX.on&&!RK.on&&!(Q.sp&&Q.sp.active)&&!modalKind&&(state.mode==='explore'||state.mode==='combat'&&combat&&combat.rt));
/* dodaje skażenie z zewnątrz; ułamki czekają w RAD20.ak */
function rad20(n,powod){if(!player||!player.alive)return;const T=PR20[tr20()];RAD20.ak+=n;if(RAD20.ak<1)return;const c=Math.floor(RAD20.ak);RAD20.ak-=c;if(player.rad>=T.max)return;const b=player.rad;player.rad=Math.min(T.max,b+c);
  RAD20.n+=c;if(RAD20.n>=3){RAD20.n=0;sfx('geiger')}
  if(b<25&&player.rad>=25)log('Licznik trzeszczy, skóra swędzi. Łyk Lugola by nie zaszkodził.','l-rad');if(b<50&&player.rad>=50)log('Mdłości. Skażenie odbiera ci 1 PA. Wypij Lugola albo wróć do Zajezdni.','l-rad');if(b<80&&player.rad>=80){log('Krwawią ci dziąsła. Każdy krok kosztuje zdrowie. Lugol, teraz!','l-rad');floatText(player,'LUGOL!','#b8e050',1.3);sfx('alert')}
  updateHUD();if(player.rad>=100)die(powod||'Skażenie przepaliło cię od środka.')}
setInterval(()=>{try{if(!player||!Q||state.mode==='title')return;const dt=clamp(TIME-RAD20.t,0,1);RAD20.t=TIME;if(!radOk20())return;const s=strefa20();if(s!==RAD20.str){RAD20.str=s;updateHUD()}
  if(s===0){if(player.rad>0){RAD20.z=(RAD20.z||0)+dt;if(RAD20.z>=6){RAD20.z=0;player.rad--;updateHUD()}}return}
  rad20(dt*40/PR20[tr20()].s*(s===1?.2:isStorm()?1.5:1)*oslona20());
  if(s===2&&player.rad>=8)tip3('rad20',`<b>Na dworze promieniuje.</b> Pasek „Skaż.” rośnie sam: najszybciej pod gołym niebem, wolniej w budynkach. W Zajezdni jest czysto. Skażenie zbija <b>płyn Lugola</b>, a wolniej łapie je ten, kto nosi maskę, kalosze i płaszcz.`)
}catch(e){if(!RAD20.er){RAD20.er=1;console.warn('promieniowanie',e)}}},500);
{const _u=updateHUD;updateHUD=function(){const r=_u.apply(this,arguments);try{if(player&&Q){const s=RAD20.str,e=$('#radt'),z=!radOk20()&&!modalKind||s<0?'':['▼','▲','▲▲▲'][s];e.textContent=player.rad+(z?' '+z:'');e.parentElement.title=['Zajezdnia: czysto, skażenie spada','Wnętrze: słabe promieniowanie','Na dworze: silne promieniowanie'][s]||'';e.parentElement.classList.toggle('zle20',player.rad>=50)}}catch(e){}return r}}

/* ---------- Lugol w sklepach i na start ---------- */
function lugSklep20(n){for(const T of[TRADER,TRADER2]){if(!T)continue;const e=T.find(e=>e.id==='lugol');if(e)e.qty=Math.max(e.qty,n);else T.push({id:'lugol',qty:n})}}
SH_EX.add('lugD');SH_EX.add('lug20');
setInterval(()=>{try{if(!player||!Q||state.mode!=='explore'||Q.standalone||!(Q.main>0))return;const d=Math.floor(Q.time/1440);if(!Q.lug20){Q.lug20=1;Q.lugD=d;addItem(player.inv,'lugol',tr20()==='b'?3:2);lugSklep20(8);log('Bronka wciska ci do kieszeni buteleczki z płynem Lugola. „Na dworze bez tego ani rusz.”','l-good');updateHUD()}
  if(Q.lugD!==d){Q.lugD=d;lugSklep20(8)}}catch(e){}},1500);

/* ---------- C. napięcie ---------- */
const NAP20={on:true,t:60,v:0,s:0,cel:0,n:0};try{NAP20.on=localStorage.getItem('zr-nap')!=='0'}catch(e){}
{const d=document.createElement('div');d.id='nap20';d.setAttribute('aria-hidden','true');$('#view').appendChild(d)}
const dz20=f=>{if(muted)return;const A=audio();if(!A)return;if(A.state==='suspended')A.resume();try{f(A.currentTime+.02)}catch(e){}};
const NAPD20={
  kroki:p=>dz20(t=>{for(let i=0;i<5;i++)vnoise(t+i*.36,.09,260+Math.random()*120,1.3,.1+i*.035,p)}),
  oddech:p=>dz20(t=>{vnoise(t,.75,900,.9,.12,p);vnoise(t+.95,1.1,520,.8,.17,p)}),
  galaz:p=>dz20(t=>{vnoise(t,.05,2100,2,.3,p);vnoise(t+.07,.07,1200,2,.18,p)}),
  zgrzyt:p=>dz20(t=>vtone(t,.9,'sawtooth',170,96,.05,p))};
const NAPT20={kroki:['Kroki. Nie twoje.','Ktoś idzie, kiedy ty idziesz. Staje, kiedy stajesz.'],oddech:['Czujesz oddech na nożu i gardło na karku.','Ktoś oddycha tuż za tobą.'],galaz:['Trzask gałęzi. Tu nie ma drzew.','Coś pękło za twoimi plecami.'],zgrzyt:['Metal szura o metal. Coraz bliżej.','Daleko ktoś ostrzy coś długiego.']};
const napMoze20=()=>radOk20()&&state.mode==='explore'&&NAP20.on&&!bo19()&&strefa20()===2&&!player.ride18&&!(Q.def&&Q.def.active)&&Q.doom!==1&&Q.ufo!==1;
function nap20(k){k=k||pick(Object.keys(NAPD20));const p=Math.random()<.5?-.8:.8;NAPD20[k](p);NAP20.v=1;if(Math.random()<.75)floatText(player,pick(NAPT20[k]),'#c8b8a0',.95);
  // czasem ktoś naprawdę tam jest: przychodzi od tyłu, spoza pola widzenia
  const sz={s:.12,n:.28,b:.42}[tr20()];if(Math.random()<sz&&(!netOn_()||shIsLead()))setTimeout(()=>{try{if(napMoze20()&&typeof ptSpawn==='function'&&!actors.some(a=>a.alive&&!a.gone&&a.faction==='hostile'&&a.aware)){ptSpawn(null,{d:11})}}catch(e){}},1800+Math.random()*2500)}
setInterval(()=>{try{const el=$('#nap20');if(!player||!Q||state.mode==='title'||state.mode==='over'||!NAP20.on||modalKind){el.style.opacity=0;return}
  if(napMoze20()&&(NAP20.t-=.25)<=0){NAP20.t={s:rnd(150,240),n:rnd(95,170),b:rnd(65,125)}[tr20()]*(nightF()>.5?.7:1);nap20()}
  NAP20.v=Math.max(0,NAP20.v-.06);const hp=player.hp/player.maxHp;let bl=9;if(state.mode==='combat')for(const a of actors)if(a.alive&&!a.gone&&a.faction==='hostile'&&a.aware&&!a.down)bl=Math.min(bl,cheb(a,player));
  const g=clamp((.45-hp)*1.8,0,.8),s=state.mode==='combat'&&bl<=2?.3:0;NAP20.cel=Math.max(g,s,NAP20.v*.75);el.style.opacity=NAP20.cel.toFixed(2);
  // serce: im gorzej, tym szybciej
  if(NAP20.cel>.2&&(g>0||NAP20.v>.1)&&radOk20()&&TIME>NAP20.s){NAP20.s=TIME+1.15-NAP20.cel*.55;dz20(t=>{tone(t,.13,'sine',62,40,.22*Math.min(1,NAP20.cel+.3));tone(t+.2,.12,'sine',54,36,.15*Math.min(1,NAP20.cel+.3))})}
}catch(e){if(!NAP20.er){NAP20.er=1;console.warn('napięcie',e)}}},250);
{const _om=openMenu;openMenu=function(){const r=_om.apply(this,arguments);try{const b=modal.querySelector('#mDetHi');if(b&&!modal.querySelector('#mNap1')){b.closest('.modepick').insertAdjacentHTML('afterend',`<div class="modepick" style="margin:4px 0 0"><span class="lab">Napięcie</span><div class="seg"><button class="segb" id="mNap1" aria-pressed="${NAP20.on}">Tak</button><button class="segb" id="mNap0" aria-pressed="${!NAP20.on}">Nie</button></div></div>`);
  const u=v=>{NAP20.on=v;try{localStorage.setItem('zr-nap',v?'1':'0')}catch(e){}sfx('ui');$('#mNap1').setAttribute('aria-pressed',v);$('#mNap0').setAttribute('aria-pressed',!v)};$('#mNap1').onclick=()=>u(true);$('#mNap0').onclick=()=>u(false)}}catch(e){}return r}}
{const _n=newGame;newGame=function(){RAD20.ak=0;RAD20.str=-1;NAP20.t=90;NAP20.v=0;return _n.apply(this,arguments)}}
document.head.insertAdjacentHTML('beforeend',`<style>
#nap20{position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity .45s;z-index:2;background:radial-gradient(ellipse at 50% 50%,transparent 48%,rgba(20,2,0,.55) 82%,rgba(8,0,0,.88) 100%)}
.bar.zle20{box-shadow:0 0 0 1px #b8e050}
</style>`);
