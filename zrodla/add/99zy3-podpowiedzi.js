/* ================= v119: SPOKOJNY POCZĄTEK — PODPOWIEDZI PO JEDNEJ =================
   KR19 = kroki dla nowego gracza. Każdy pokazuje się dopiero, gdy jest potrzebny, i znika od razu, gdy gracz to zrobi.
     id      — zapamiętane w przeglądarce razem z innymi podpowiedziami (T3.tips), więc nie wraca
     kiedy() — czy to już ten moment · zrob() — czy gracz sobie poradził · t() — treść
   Pozostałe podpowiedzi (tip3) czekają w kolejce KOL19: między dwiema jest co najmniej 9 sekund ciszy,
   a w walce pokazują się tylko pilne (PIL19).
   Do rozmowy z Bronką na ekranie jest jeden cel, bez drugiej wskazówki i bez gadania w dzienniku. */
const DOT19=()=>matchMedia('(pointer:coarse)').matches||!!(typeof MOB!=='undefined'&&MOB.touch);
const wBaz19=()=>g2Surf()&&wPl(player,3,15,19,33);
const lup19=()=>corpses.find(c=>c.items&&c.items.length&&c.look!=='player'&&!c.plecak&&!c.rzut&&cheb(c,player)<=4);
const lek19=()=>player.inv.some(e=>{const t=ITEMS[e.id];return t&&t.heal&&t.type==='use'});
const KR19=[
  {id:'k_ruch',kiedy:()=>Q.main===0&&!FP.on,zrob:()=>K19.p&&cheb(player,K19.p)>=3,t:()=>DOT19()?'<b>Dotknij ziemi</b>, żeby tam pójść.':'<b>Kliknij ziemię</b>, żeby tam pójść. Kółko myszy przybliża.'},
  {id:'k_bronka',kiedy:()=>Q.main===0,zrob:()=>Q.main>0||modalKind==='dlg',t:()=>'Idź za znacznikiem <b>◆</b> do Babki Bronki i '+(DOT19()?'dotknij jej':'kliknij ją')+', żeby porozmawiać.'},
  {id:'k_opaska',kiedy:()=>bo19()&&Q.main>0&&!wBaz19(),zrob:()=>false,t:()=>'<b>Biała opaska:</b> na razie atakują cię tylko zwierzęta. Gdy położysz pięć, zaczną się ludzie.'},
  {id:'k_walka',pil:1,kiedy:()=>state.mode==='combat'&&!FP.on&&!!K19.wrog(),zrob:()=>player.kills>K19.k0||state.mode!=='combat',t:()=>(DOT19()?'<b>Dotknij wroga</b>':'<b>Kliknij wroga</b>')+', żeby go zaatakować. Czerwony wykrzyknik nad głową znaczy: zaraz uderzy, odsuń się.'},
  {id:'k_lup',kiedy:()=>state.mode==='explore'&&player.kills>0&&!!lup19(),zrob:()=>modalKind==='loot'||!lup19(),t:()=>'Pokonany wróg coś ma. '+(DOT19()?'<b>Dotknij go</b>':'<b>Kliknij go</b>')+', żeby zabrać rzeczy.'},
  {id:'k_lecz',pil:1,kiedy:()=>player.hp<player.maxHp*.5&&lek19(),zrob:()=>player.hp>=player.maxHp*.6,t:()=>'Mało zdrowia. Naciśnij <b>Lecz</b>'+(DOT19()?'':' albo klawisz <b>H</b>')+'.'},
  {id:'k_awans',kiedy:()=>state.mode==='explore'&&player.level>1&&(player.points>0||player.perkPts>0),zrob:()=>!(player.points>0||player.perkPts>0)||modalKind==='char',t:()=>'Nowy poziom! Otwórz <b>Postać</b> i rozdaj punkty.'}];
const K19={cur:null,t:0,p:null,k0:0,kon:0,odl:[],wrog:()=>actors.find(a=>a.alive&&!a.gone&&a.faction==='hostile'&&a.aware&&cheb(a,player)<=8)},KOL19=[],PIL19=new Set(['aim','ctr','nozem','rabunek','wieza','kolektor','nasluch','opaska19']);
const tipOff19=()=>{T3.tipT=0;const e=$('#tip3');if(e)e.classList.remove('on')};
{const _t=tip3;tip3=function(id,html){if(id==='start'||id==='opaska')return;if(T3.tips.has(id)||!player||state.mode==='title')return;if(PIL19.has(id))return _t.apply(this,arguments);
  T3.tips.add(id);try{localStorage.setItem('zr-tips',JSON.stringify([...T3.tips]))}catch(e){}KOL19.push(html)}}
const zapT19=id=>{T3.tips.add(id);try{localStorage.setItem('zr-tips',JSON.stringify([...T3.tips]))}catch(e){}};
setInterval(()=>{try{if(!player||!Q||state.mode==='title'||state.mode==='over'||Q.standalone||BX.on||KOL.on){if(K19.cur){K19.cur=null;tipOff19()}if(state.mode==='title'){KOL19.length=0;K19.p=null;K19.odl=[]}return}
  if(!K19.p)K19.p={x:player.x,y:player.y};const n=performance.now(),el=$('#tip3');
  if(K19.cur){const c=K19.cur;if(c.zrob()||n-K19.t>16000&&c.id!=='k_bronka'&&c.id!=='k_ruch'||n-K19.t>60000){zapT19(c.id);K19.cur=null;K19.kon=n;tipOff19()}else{if(T3.tipT&&T3.tipT<n+900)T3.tipT=n+900;if(el&&modalKind)el.classList.remove('on');else if(el&&!el.classList.contains('on')&&T3.tipT)el.classList.add('on')}return}
  if(T3.tipT||T3.tipQ.length){K19.kon=n;return}if(modalKind||$('.ach4'))return;
  const s=KR19.find(k=>!T3.tips.has(k.id)&&(k.pil||n-K19.kon>(k.id==='k_ruch'?0:2500))&&k.kiedy());
  if(s){if(s.zrob()){if(s.id==='k_ruch'||s.id==='k_bronka')zapT19(s.id);return}K19.cur=s;K19.t=n;K19.k0=player.kills;T3.tipQ.push(s.t());return}
  if(KOL19.length&&n-K19.kon>9000&&state.mode==='explore')T3.tipQ.push(KOL19.shift())}catch(e){if(!K19.er){K19.er=1;console.warn('podpowiedzi',e)}}},300);

/* ---------- dziennik i druga wskazówka na starcie ---------- */
const OPO19=/^(Stara przepowiednia|Wacek zawiązał|Nowa notatka w archiwum: „Prawo)/;
{const _l=log;log=function(m,c){try{if(Q&&player&&!Q.standalone&&Q.main===0&&typeof m==='string'){if(OPO19.test(m)){if(!K19.odl.some(o=>o[0]===m))K19.odl.push([m,c]);return}
    if(/^[^:„]{3,40}: „/.test(m)&&!/^(Babka Bronka|Stary Wacek)/.test(m)&&state.mode==='explore'&&!modalKind)return}}catch(e){}return _l.apply(this,arguments)}}
setInterval(()=>{try{if(K19.odl.length&&Q&&player&&Q.main>0&&state.mode==='explore'&&!modalKind){const o=K19.odl.shift();if(bo19()||!/opask|Prawo/.test(o[0]))log(o[0],o[1])}}catch(e){}},7000);
{const _n=newGame;newGame=function(){K19.odl=[];K19.p=null;K19.cur=null;KOL19.length=0;return _n.apply(this,arguments)}}
{const _h=hintHUD;hintHUD=function(){const r=_h.apply(this,arguments);try{const e=$('#hint'),b=e&&e.parentElement;if(b&&b.id!=='view'&&Q&&!KOL.on)b.style.visibility=Q.main===0&&!Q.standalone?'hidden':''}catch(e){}return r}}
