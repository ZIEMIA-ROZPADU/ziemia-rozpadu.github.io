/* ================= v119: DALSZA ROZBUDOWA ZAJEZDNI =================
   A. Dwie nowe budowy przy tablicy: „Twoja kwatera” (łóżko) i „Twój warsztat”. Dopisane do OZ z 99s-osada.js.
   B. Ulepszenia (ULE19): drugi poziom ogrodu, składu, wieży i kwatery oraz większy SCHOWEK. Poziom siedzi w Q.roz[co][0],
      a skrzynia w Q.roz.schow=[poziom,0,0]. Wspólne online, tak jak budowy.
   C. Materiały ze SCHOWKA: w warsztacie i przy rozbudowie liczy się plecak razem ze skrzynią (tylko materiały).
      Najpierw schodzi to, co w plecaku. Działa w Zajezdni: mat19(). */

/* ---------- A. nowe budowy ---------- */
Object.assign(OZ,{
  kwat:{n:'Twoja kwatera',at:[14,24],c:{sruby:70,drewno:6,szmaty:4},l:1,e:'Własne łóżko. Śpisz do rana, budzisz się zdrowy i przez 10 minut dostajesz +10% doświadczenia.',t:'Koc pachnie dymem, a sprężyny grają w B-dur. Ale jest twoje.'},
  warsz:{n:'Twój warsztat',at:[12,24],c:{sruby:130,czesci:5,zelazo:2},l:2,e:'Ulepszanie broni tańsze o 20% śrub, a z każdej rozebranej broni i pancerza zostaje 1 część więcej.',t:'Imadło po dziadku Zdzicha. Trzyma lepiej niż niejedna przyjaźń.'}});
const OZN19=['kwat','warsz'];
OZD.kwat={cy:.5,u:46,fp:[[0,1]],sh:['b',.4,.8,.5],draw(c,R){loSh(c,34,16);
  for(const[x,y]of[[-.4,-.9],[.4,-.9],[-.4,.9],[.4,.9]]){loLn(c,'#15100c',4.4,...ozP(x,y,0),...ozP(x,y,y<0?44:36));loLn(c,'#8a6238',2.4,...ozP(x,y,0),...ozP(x,y,y<0?44:36))}
  box3(c,0,0,.3,.72,3,8,{t:'#6a4a2a',l:'#7a5630',r:'#523820'},'#15100c');box3(c,0,.02,.27,.68,11,5,{t:'#4f6a5a',l:'#3f584a',r:'#33483c'},'#15100c');
  box3(c,0,-.52,.24,.15,16,4,{t:'#efe6d0',l:'#d8ccb0',r:'#b8ac92'},'#15100c');poly(c,[ozP(-.27,.1,16.3),ozP(.27,.1,16.3),ozP(.27,.3,16.3),ozP(-.27,.3,16.3)],'#c8472e');
  const r=[ozP(-.5,-1,46),ozP(.5,-1,46),ozP(.5,1,37),ozP(-.5,1,37)];poly(c,r,'#7d7a58','#15100c',1.6);for(let k=1;k<5;k++){const t=k/5,A=[r[0][0]+(r[3][0]-r[0][0])*t,r[0][1]+(r[3][1]-r[0][1])*t],B=[r[1][0]+(r[2][0]-r[1][0])*t,r[1][1]+(r[2][1]-r[1][1])*t];loLn(c,'rgba(0,0,0,.18)',1,...A,...B)}
  poly(c,[ozP(-.1,.2,42),ozP(.22,.2,42),ozP(.22,.55,40.4),ozP(-.1,.55,40.4)],'#a08a4a','rgba(0,0,0,.4)',.8);const q=ozP(.5,.95,0);box3(c,q[0]-2,q[1]-2,.12,.12,0,10,{t:'#a87c48',l:'#8a6238',r:'#624424'},'#15100c');cyl(c,q[0]-2,q[1]-12,2.6,1.3,5,'#c8993e','#e8c96a')},li:[14,-14,70,'255,200,120',.5]};
OZD.warsz={cx:.5,u:58,fp:[[1,0]],sh:['b',.8,.34,.8],draw(c,R){loSh(c,46,18);
  for(const x of[-.86,.86]){loLn(c,'#15100c',4.4,...ozP(x,-.3,0),...ozP(x,-.3,52));loLn(c,'#7a5a38',2.4,...ozP(x,-.3,0),...ozP(x,-.3,52))}
  const a=ozP(-.84,-.3,50);loT(c,a[0],a[1],0,c=>{c.fillStyle='#15100c';c.fillRect(-1,-1,56,27);c.fillStyle='#8a6a42';c.fillRect(0,0,54,25);c.fillStyle='rgba(0,0,0,.16)';for(let k=0;k<5;k++)c.fillRect(0,k*5+4,54,1);
    c.strokeStyle='#d0ccc0';c.lineWidth=1.8;const L=(x,y,X,Y)=>{c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()};L(7,5,7,18);c.fillStyle='#9a9488';c.fillRect(3.5,4,7,3.4);L(16,4,16,19);c.beginPath();c.arc(16,5,2.6,0,7);c.stroke();L(24,5,30,19);L(30,5,24,19);c.fillStyle='#c8472e';c.fillRect(37,4,3,9);L(38.5,13,38.5,20);c.fillStyle='#3a342c';c.fillRect(45,5,3,14)});
  box3(c,0,.02,.84,.3,14,4,{t:'#b08a52',l:'#8a6638',r:'#644826'},'#15100c');for(const x of[-.74,.74])box3(c,...ozP(x,.02,0),.08,.24,0,14,{t:'#6a4a2a',l:'#6a4a2a',r:'#4c341c'},'#15100c');
  const v=ozP(-.5,.1,18);box3(c,v[0],v[1],.1,.12,0,7,{t:'#6a7a84',l:'#55646e',r:'#3e4a52'},'#15100c');loLn(c,'#c0bcb0',1.8,v[0]-7,v[1]-1,v[0]+5,v[1]+4);
  const g=ozP(.16,.02,18);loLn(c,'#15100c',4,g[0]-10,g[1]-5,g[0]+9,g[1]+4);loLn(c,'#7a8288',2.2,g[0]-10,g[1]-5,g[0]+9,g[1]+4);const b=ozP(.62,.04,18);box3(c,b[0],b[1],.13,.13,0,9,{t:'#c8472e',l:'#b03a24',r:'#8a2c1a'},'#15100c')}};
{const oz3=(n,f)=>{OZD[n].b3=()=>{const g=new THREE.Group();try{f(g)}catch(e){console.warn('3d '+n,e)}return g}};
oz3('kwat',g=>{for(const x of[-.4,.4])for(const z of[-.9,.9])m3b(g,.07,z<0?1.7:1.4,.07,'#8a6238',x,z<0?.85:.7,z);m3b(g,.62,.26,1.46,'#7a5630',0,.2,0);m3b(g,.56,.16,1.38,'#4f6a5a',0,.4,.02,{roughness:1});m3b(g,.46,.12,.3,'#efe6d0',0,.52,-.52,{roughness:1});m3b(g,.57,.02,.36,'#c8472e',0,.49,.3,{roughness:1});
  const r=m3b(g,1.02,.03,2.04,'#7d7a58',0,1.56,0,{roughness:1});r.rotation.x=.15;m3b(g,.24,.34,.24,'#8a6238',.5,.17,.95);mesh(cyl3(.05,.06,.16,10),matC('#c8993e',{metalness:.5}),.5,.42,.95,g)});
oz3('warsz',g=>{for(const x of[-.86,.86])m3b(g,.07,1.8,.07,'#7a5a38',x,.9,-.3);m3b(g,1.7,.8,.04,'#8a6a42',0,1.35,-.3);m3b(g,1.7,.1,.6,'#b08a52',0,.78,.02);for(const x of[-.74,.74])m3b(g,.12,.74,.46,'#6a4a2a',x,.37,.02);
  const st={metalness:.7,roughness:.4};m3b(g,.2,.2,.2,'#55646e',-.5,.93,.1,st);const q=mesh(cyl3(.018,.018,.5,8),matC('#c0bcb0',st),-.5,.95,.24,g);q.rotation.z=Math.PI/2;m3b(g,.6,.05,.07,'#7a8288',.16,.86,.04,st);m3b(g,.26,.26,.26,'#c8472e',.62,.96,.04);
  for(let k=0;k<5;k++)m3b(g,.04,.34,.03,['#d0ccc0','#c8472e','#9a9488'][k%3],-.6+k*.3,1.4,-.26,st)})}
for(const k of OZN19){OZ[k].fp=OZD[k].fp;geo(OZ[k].at);const D=OZD[k],L=Object.assign({fp:OZ[k].fp,n:OZ[k].n,t:OZ[k].t+' '+OZ[k].e},D);L.id='oz_'+k;LORE_BY[L.id]=L;PROPDEF['lo_'+L.id]={block:1,tall:0};SHP['lo_'+L.id]=L.sh;if(!OZK.includes(k))OZK.push(k)}
OZ_L.push(['settler2','Majster Zdzich','warsz',['Imadło jest po dziadku. Ja też jestem po dziadku.','Mierzę dwa razy, tnę raz, klnę trzy.','Śruba ma się bać klucza. Nie odwrotnie.']]);

/* ---------- B. ulepszenia ---------- */
const ULE19={
  schow:{n:'Większy SCHOWEK',b:null,L:[{c:{sruby:90,drewno:8,zelazo:2},e:'Twoja skrzynia mieści 300 pól zamiast 200.'},{c:{sruby:220,drewno:12,zelazo:5,czesci:4},e:'Twoja skrzynia mieści 400 pól.'}]},
  kwat:{n:'Lepsze łóżko',b:'kwat',L:[{c:{sruby:120,szmaty:10,drewno:6},e:'Po śnie jesteś wypoczęty przez 20 minut, a w pierwszej walce masz +5 PA.'}]},
  ogrod:{n:'Druga wanna z pomidorami',b:'ogrod',L:[{c:{sruby:80,drewno:5,woda:2},e:'Codziennie 6 warzyw zamiast 3 i jeden bandaż z ziół.'}]},
  sklad:{n:'Regały w składzie',b:'sklad',L:[{c:{sruby:140,zelazo:3,drewno:6},e:'Codziennie dodatkowo 2 części, 10 naboi 9 mm i sztaba żelaza.'}]},
  wieza:{n:'Lepszy karabin na wieży',b:'wieza',L:[{c:{sruby:200,czesci:8,zelazo:2},e:'Wacek strzela prawie dwa razy szybciej.'}]}};
const lv19=k=>k==='schow'?(Q&&Q.roz&&Q.roz.schow?Q.roz.schow[0]|0:0):ozHas(k)?Math.max(1,Q.roz[k][0]|0):0;
const ule19=k=>{const U=ULE19[k],l=U.b?lv19(k)-1:lv19(k);return l<0?null:U.L[l]||null};
function ulep19(k){const N=ule19(k);if(!N||Q.main<2||!pay3(N.c))return false;const v=k==='schow'?[lv19(k)+1,0,0]:[lv19(k)+1,Q.roz[k][1],Q.roz[k][2]];Q.roz=Object.assign({},Q.roz||{},{[k]:v});rozm19();
  sfx('build');setTimeout(()=>sfx('level'),500);log(`Gotowe: ${ULE19[k].n}. ${N.e}`,'l-good');gainXp(30+Math.round(N.c.sruby/4));repAdd('zajezdnia',2,'ulepszenie');updateHUD();saveGame(true);return true}
function rozm19(){const r=20+10*clamp(lv19('schow'),0,2);if(SKR19.rows!==r)SKR19.rows=r}
setInterval(()=>{try{if(player&&Q&&state.mode!=='title')rozm19()}catch(e){}},700);
{const _a=applySave;applySave=function(){const r=_a.apply(this,arguments);try{rozm19()}catch(e){}return r}}
{const _o=openSkr;openSkr=function(){rozm19();return _o.apply(this,arguments)}}
{const _u=ozUse;ozUse=function(k){
  if(k==='kwat')return spij19();
  if(k==='warsz'){openWorkbench('moj');return}
  const o=k==='ogrod'&&ozCrop(),r=_u.apply(this,arguments);if(o&&!ozCrop()&&lv19('ogrod')>=2){addItem(player.inv,'warzywa',3);addItem(player.inv,'bandaz',1);log('Z drugiej wanny: jeszcze trzy warzywa i bandaż z babki lancetowatej. Babka Bronka udaje, że to o niej.','l-good');updateHUD()}return r}}
{const _d=ozDay;ozDay=function(){const a=Q&&Q.rozD,r=_d.apply(this,arguments);try{if(a!=null&&Q.rozD>a&&lv19('sklad')>=2){const n=Math.min(3,Q.rozD-a);addItem(player.inv,'czesci',2*n);addItem(player.inv,'a9',10*n);addItem(player.inv,'zelazo',n);log(`Z regałów w składzie: ${2*n} części, ${10*n} naboi 9 mm i żelazo ×${n}.`,'l-good')}}catch(e){}return r}}
{const _t=ozTower;ozTower=function(){const r=_t.apply(this,arguments);if(ozShot>.95&&lv19('wieza')>=2)ozShot=.95;return r}}

/* ---------- łóżko ---------- */
function spij19(){if(state.mode!=='explore'||Q.def&&Q.def.active||actors.some(a=>a.alive&&!a.gone&&a.faction==='hostile'&&a.aware&&cheb(a,player)<14)){log('Nie teraz. Ktoś kręci się za blisko.','l-sys');return}
  if(player.sen19!=null&&Q.time-player.sen19<480&&Q.time>=player.sen19){log(`Nie chce ci się spać. Wróć za ${Math.ceil((480-(Q.time-player.sen19))/60)} godz.`,'l-sys');return}
  const on=netOn_(),h=Q.time%1440,rano=Math.max(0,((h<390?390:1830)-h));
  openModal('sen19',sheet('Twoja kwatera',`<p class="say">Łóżko, koc i świeczka. Z placu słychać oczyszczacz i Wacka, który udaje, że nie śpi na warcie.</p><p>${on?'Grasz z kimś, więc zegar się nie przesunie: to będzie krótka drzemka.':`Obudzisz się o 6:30, za ${Math.max(1,Math.round(rano/60))} godz. gry.`} Pełne zdrowie, mniej skażenia i +10% doświadczenia przez ${lv19('kwat')>=2?20:10} minut.</p><div class="rowb"><button class="btn primary" id="snT" data-focus>Śpij</button><button class="btn" id="snN">Jeszcze nie</button></div>`));
  $('#snN').onclick=()=>closeModal();$('#snT').onclick=()=>{closeModal();if(!netOn_()&&rano>0)advanceTime(rano);player.sen19=Q.time;player.hp=player.maxHp;player.rad=Math.max(0,(player.rad||0)-25);player.wysp19=TIME+(lv19('kwat')>=2?1200:600);if(lv19('kwat')>=2)player.wyPA=1;sfx('heal');showBigBanner(netOn_()?'DRZEMKA':'DOBRY RANEK','jesteś wypoczęty');log('Budzisz się wypoczęty. Pełne zdrowie i +10% doświadczenia na dobry początek.','l-good');updateHUD();try{updateClock();saveGame(true)}catch(e){}}}
{const _g=gainXp;gainXp=function(n){return _g.call(this,player&&player.wysp19>TIME&&n>0?Math.max(1,Math.round(n*1.1)):n)}}
{const _s=startCombat;startCombat=function(){const b=state.mode==='combat',r=_s.apply(this,arguments);if(!b&&state.mode==='combat'&&player.wyPA){player.wyPA=0;player.ap+=5;floatText(player,'WYPOCZĘTY +5 PA','#88b46b',1);updateHUD()}return r}}
/* pola gracza: sen i wypoczęcie w zapisie (czas gry i ile sekund zostało) */
{const _d=dop119;dop119=function(d){d=_d.apply(this,arguments);try{if(d&&d.P&&player)d.P.sen=[player.sen19==null?-1:Math.round(player.sen19),Math.max(0,Math.round((player.wysp19||0)-TIME)),player.wyPA?1:0]}catch(e){}return d}}
{const _a=applySave;applySave=function(D){const r=_a.apply(this,arguments);try{const s=D&&D.P&&D.P.sen,ok=Array.isArray(s)&&s.length===3&&s.every(Number.isFinite);player.sen19=ok&&s[0]>=0?s[0]:null;player.wysp19=ok?TIME+clamp(s[1],0,1200):0;player.wyPA=ok&&s[2]===1?1:0}catch(e){}return r}}

/* ---------- warsztat ---------- */
{const _u=upgradeCost;upgradeCost=function(){const c=_u.apply(this,arguments);if(c&&ozHas('warsz'))c.sruby=Math.ceil(c.sruby*.8);return c}}
{const _r=roz18;roz18=function(e){const R=_r.apply(this,arguments);if(R&&ozHas('warsz')&&['weapon','armor'].includes(ITEMS[e.id].type)){const c=R.mat.find(m=>m[0]==='czesci');if(c)c[1]++;else R.mat.push(['czesci',1])}return R}}

/* ---------- C. materiały ze SCHOWKA ---------- */
const MAT19={g:0,okna:new Set(['bench','osada3'])};
const mat19=()=>!!(player&&player.skr&&player.skr.length&&(MAT19.g>0||MAT19.okna.has(modalKind))&&state.mode==='explore'&&wBaz19()),matI19=id=>{if(!MAT19.set){MAT19.set=new Set();for(const r of RECIPES)for(const k in r.need)MAT19.set.add(k);for(const k in OZ)for(const q in OZ[k].c)MAT19.set.add(q);for(const k in ULE19)for(const l of ULE19[k].L)for(const q in l.c)MAT19.set.add(q)}return ITEMS[id]&&(ITEMS[id].type==='mat'||MAT19.set.has(id))};
{const _c=countItem;countItem=function(inv,id){const n=_c.apply(this,arguments);return inv===(player&&player.inv)&&matI19(id)&&mat19()?n+_c(player.skr,id):n}
 const _r=removeItem;removeItem=function(inv,id,q=1){if(inv!==(player&&player.inv)||!matI19(id)||!mat19())return _r.apply(this,arguments);const w=_c(inv,id),z=Math.min(w,q);if(z>0)_r(inv,id,z);if(q>z){_r(player.skr,id,q-z);SKR19.zm=1}}}
for(const f of['openWorkbench','ozOpen']){const _f=eval(f),w=function(){MAT19.g++;try{return _f.apply(this,arguments)}finally{MAT19.g--}};if(f==='openWorkbench')openWorkbench=w;else ozOpen=w}
const ileMat19=()=>player.skr?player.skr.filter(e=>matI19(e.id)).reduce((s,e)=>s+(e.qty||1),0):0;
{const _w=openWorkbench;openWorkbench=function(src){const r=_w.apply(this,arguments);try{if(modalKind==='bench'){const t=modal.querySelector('.trade'),n=mat19()?ileMat19():0;if(src==='moj'){const h=modal.querySelector('h2');if(h)h.textContent='Twój warsztat'}
  if(t&&n)t.insertAdjacentHTML('beforebegin',`<p class="pluw" id="matSch" style="margin:10px 0">Materiały ze SCHOWKA też się liczą (${n} szt.). Nie musisz ich nosić.</p>`)}}catch(e){}return r}}
/* okno rozbudowy: dział „Ulepszenia” i przycisk do wszystkich budów */
{const _o=ozOpen;ozOpen=function(){const r=_o.apply(this,arguments);try{if(modalKind!=='osada3'||Q.main<2||modal.querySelector('#ule19'))return r;MAT19.g++;let h='';try{for(const k in ULE19){const U=ULE19[k],N=ule19(k);if(U.b&&!ozHas(U.b))continue;const ok=N&&!need3(N.c).some(q=>!q.ok);
    h+=`<div class="trow" style="align-items:flex-start"><span class="nm" style="flex:1"><b style="color:${N?'#f0e2c8':'#a8d08a'}">${N?'':'✓ '}${esc(U.n)}</b><span class="sub" style="white-space:normal">${esc(N?N.e:U.L[U.L.length-1].e)}</span>${N?`<span style="display:block;margin-top:3px">${chips3(N.c)}</span>`:''}</span>${N?`<button class="btn sm${ok?' primary':''}" data-ule="${k}" ${ok?'':'disabled'}>Ulepsz</button>`:''}</div>`}}finally{MAT19.g--}
  const b=modal.querySelector('.sbody')||modal.querySelector('.sheet');const f=[...b.querySelectorAll('h3,h4,.kick')].find(e=>/^(Później|Zbudowane)/i.test(e.textContent.trim())),html=`<div id="ule19"><h3 style="margin-top:14px">Ulepszenia</h3>${h}${mat19()&&ileMat19()?'<p class="dim" style="margin:8px 0 0">Materiały ze SCHOWKA też się liczą.</p>':''}</div>`;
  if(f)f.insertAdjacentHTML('beforebegin',html);else b.insertAdjacentHTML('beforeend',html);modal.querySelectorAll('[data-ule]').forEach(q=>q.onclick=()=>{if(ulep19(q.dataset.ule))ozOpen()})}catch(e){console.warn('ulepszenia',e)}return r}}
