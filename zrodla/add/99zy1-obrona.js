/* ================= v119: AKT II I III — MOCNIEJSZA OBRONA, ŁAGODNIEJSZA ŚMIERĆ =================
   Fale fabularne i Siwy Pochód rosną razem z obroną gracza: wróg liczy wieżyczki, zanim uderzy.
   DOD19[n]    — stali dodatkowi wrogowie w fali n (0–3) aktu II: [grupa, typ].
   nadw19()    — ilu wrogów dochodzi za wieżyczki powyżej darmowych pięciu (najwyżej 14).
   Q.obP       — ile razy z rzędu gracz przegrał tę obronę; wygrana zeruje.
   Na trudności „Spokojnie” dochodzi tylko połowa. */
const DOD19=[
  [[0,'piesb'],[1,'kolumnowiec']],
  [[0,'kolumnowiec'],[1,'strzelec'],[2,'piesb']],
  [[0,'piesb'],[1,'kolumnowiec'],[1,'strzelec'],[2,'kolumnowiec']],
  [[1,'piesb'],[1,'kolumnowiec'],[2,'strzelec'],[3,'taran'],[3,'kolumnowiec']]];
const wiez19=()=>actors.filter(a=>a.alive&&!a.gone&&a.kind==='turret').length,lag19=n=>aktT(n)===AKT.s;
// po przegranej obronie wróg też jest słabszy: każda porażka zdejmuje jedną trzecią dodatku
const ulga19=()=>Math.max(0,1-(Q&&Q.obP|0)/3);
function nadw19(n){const k=Math.max(0,wiez19()-5);return Math.round(Math.min(9,k*.4)*(lag19(n)?.5:1)*ulga19())}
{const _c=currentWave;currentWave=function(){const W=_c.apply(this,arguments);try{if(Q.main!==3||!W.groups.length)return W;
  const n=clamp(Q.wave|0,0,3),L=W.groups,A=DOD19[n],g=i=>L[Math.min(i,L.length-1)][1];
  A.forEach(([i,t],k)=>{if((!lag19(2)||k%2===0)&&k<Math.ceil(A.length*ulga19()))g(i).push(t)});
  const T=['kolumnowiec','strzelec','kolumnowiec','piesb','taran'],x=nadw19(2);for(let k=0;k<x;k++)g(k%L.length).push(T[(k+n)%T.length]==='taran'&&n<1?'kolumnowiec':T[(k+n)%T.length]);
  W.scale=(W.scale||1)*(1+.05*n*ulga19());W.nad=x}catch(e){console.warn('fala19',e)}return W}}
{const _w=a3Wave;a3Wave=function(){const W=_w.apply(this,arguments);try{const x=nadw19(3),T=['siwy','purchlak','siwy','skoczek'];for(let k=0;k<x;k++)W.groups[k%W.groups.length][1].push(T[k%4]);if(x>=8)W.groups[W.groups.length-1][1].push('kolos');W.scale=(W.scale||1)*(1+.1*ulga19());W.nad=x}catch(e){}return W}}
// licznik przegranych obron: śmierć gracza albo rozbity oczyszczacz
const przeg19=()=>{if(Q)Q.obP=Math.min(3,(Q.obP|0)+1)};
{const _d=purifierDown;purifierDown=function(){const ma=Q&&Q.def&&Q.def.active,r=_d.apply(this,arguments);if(ma)przeg19();return r}}
{const _w=winWave;winWave=function(){if(Q)Q.obP=0;return _w.apply(this,arguments)}}
{const _d=die;die=function(){if(state.mode!=='over'&&Q&&Q.def&&Q.def.active&&(Q.main===3||Q.a3===4))przeg19();return _d.apply(this,arguments)}}
// dzwon mówi wprost, skąd wziął się dodatkowy tłum
{const _s=startWave;startWave=function(){const x=Q&&Q.main===3?nadw19(2):0,r=_s.apply(this,arguments);if(x>=3&&Q.def&&Q.def.active)log(`Zwiadowcy Kolumny policzyli twoje wieżyczki (${wiez19()}). Komendant dosłał ${x} ludzi więcej.`,'l-dmg');return r}}
{const _s=a3StartDefense;a3StartDefense=function(){const x=nadw19(3),r=_s.apply(this,arguments);if(x>=3&&Q.def&&Q.def.active)log(`Siwi idą tam, gdzie jest głośno. ${wiez19()} wieżyczek słychać aż w Słoneczku: w korowodzie idzie ${x} osób więcej.`,'l-dmg');return r}}

/* ---------- śmierć nie może nakręcać się sama ----------
   Druga i kolejne śmierci w ciągu 8 minut gry zabierają coraz mniej śrub, a talerz po pokonaniu gracza
   odlatuje na trzy minuty. Krowa Matka wraca z ranami, które już dostała. */
const SMR19={t:-1e9,n:0,krowa:0};
{const _r=rise3;rise3=function(drop,stay,sr,K,body){let hp=0;try{SMR19.n=TIME-SMR19.t<480?SMR19.n+1:0;SMR19.t=TIME;if(SMR19.n>0&&sr>0)sr=Math.floor(sr/(1+SMR19.n));
  const m=actors.find(a=>a.type==='krowaMatka'&&a.alive&&!a.gone);if(m)hp=m.hp}catch(e){}
  const bylo=Q&&Q.ufo===1,r=_r.call(this,drop,stay,sr,K,body);
  try{if(bylo&&Q.ufo===1){Q.ufoCisza=TIME+180;Q.ufoX=GX1+120;if(hp>0)Q.krHp=hp;log('Talerz odlatuje. Wróci za jakieś trzy minuty: najwyraźniej nawet kosmici robią przerwę na mleko.','l-sys')}}catch(e){}return r}}
if(typeof SH_EX!=='undefined'){SH_EX.add('ufoCisza');SH_EX.add('krHp')}
{const _u=ufoTick;ufoTick=function(){if(Q&&Q.ufo===1&&Q.ufoCisza){const z=Q.ufoCisza-TIME;if(z>0&&z<200)return;Q.ufoCisza=0;Q.ufoX=Math.min(GX1+12,player.x+38);Q.ufoY=player.y-6;ufoRetarget()}return _u.apply(this,arguments)}}
{const _b=ufoBoss;ufoBoss=function(){const r=_b.apply(this,arguments);try{if(Q.krHp>0){const m=actors.filter(a=>a.type==='krowaMatka'&&a.alive).pop();if(m){m.hp=Math.min(m.maxHp,Math.max(40,Math.round(Q.krHp)));log('Krowa Matka jeszcze pamięta wasze ostatnie spotkanie. Rany się nie zagoiły.','l-good')}Q.krHp=0}}catch(e){}return r}}

/* ---------- Serce Pleśni ----------
   Bryła ma grubość 3×3, więc „stań obok” musi liczyć się od jej brzegu, a nie od środka. Bez tego po śmierci
   Spikera nie dało się podpalić Serca i akt III stawał. */
const serce19=(x,y)=>LUNA.heart&&cheb({x,y},LUNA.heart)<=1&&props[idx(LUNA.heart.x,LUNA.heart.y)]&&props[idx(LUNA.heart.x,LUNA.heart.y)].term==='serce';
{const _i=interactTile;interactTile=function(t,walk){if(!(t&&inb(t.x,t.y)&&g2Surf()&&serce19(t.x,t.y)))return _i.apply(this,arguments);
  const H=LUNA.heart,p=props[idx(H.x,H.y)],uz=()=>{face(player,H);useTerminal(p)};
  if(state.mode==='combat'){log('Nie teraz — trwa walka.','l-sys');return}
  if(cheb(player,H)<=2&&!player.stepping){uz();return}
  let b=null;for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){if(Math.max(Math.abs(i),Math.abs(j))!==2)continue;const x=H.x+i,y=H.y+j;if(!inb(x,y)||!passable(x,y))continue;const d=Math.hypot(x-player.x,y-player.y);if(!b||d<b.d)b={x,y,d}}
  const P=b&&findPath(player.x,player.y,b.x,b.y,{self:player});if(!P){log('Nie da się tam dojść.','l-sys');return}
  player.target=null;pan.x=pan.y=0;moveActor(player,P).then(ok=>{if(ok&&state.mode==='explore'&&cheb(player,H)<=2)uz()})}}
