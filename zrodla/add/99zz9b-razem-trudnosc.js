/* ================= v120: RAZEM NA TRUDNOŚCI PIERWSZEGO GRACZA =================
   Prowadzi ten, kto pierwszy był w tym pokoju z włączoną grą (SH.st), a nie ten, kto najdawniej włączył grę.
   Kto wchodzi, przez kilka sekund ma czas „z przyszłości” (WE21.tym), więc nikomu nie zabierze prowadzenia,
   a potem ustawia się za wszystkimi, których zastał. Dzięki temu źle ustawiony zegar w telefonie niczego nie psuje.
   Trudność (Q.akT) ustala tylko prowadzący. Gość widzi ją w menu, ale jej nie zmienia, a karta nowego aktu pokazuje się tylko prowadzącemu.
   Własny świat gościa zachowuje własną trudność. */
const WE21={tym:false,t:0,kod:null,inf:''};
const wejdz21=()=>{WE21.tym=true;WE21.t=0;SH.st=Date.now()+864e5;SH.synced=false;SH.sentFull.clear()};
/* wczytanie zapisu w trakcie wspólnej gry nie odbiera miejsca w kolejce */
const zostaje21=()=>!WE21.tym&&!!SH.st&&!!player&&state.mode!=='title'&&!!MP.room&&MP.ok&&$('#title').hidden;
{const _p=p2pStart;p2pStart=function(code){if(WE21.kod!==code){WE21.kod=code;wejdz21()}return _p.apply(this,arguments)}}
{const _s=p2pStop;p2pStop=function(){const r=_s.apply(this,arguments);if(P2P.userOff)WE21.kod=null;return r}}
{const _n=newGame;newGame=function(){const w=zostaje21(),st=SH.st,r=_n.apply(this,arguments);if(w)SH.st=st;else wejdz21();return r}}
{const _a=applySave;applySave=function(){const z=SH.applying,w=zostaje21(),st=SH.st,r=_a.apply(this,arguments);if(!z){if(w)SH.st=st;else wejdz21()}return r}}
setInterval(()=>{try{if(!WE21.tym||!player||state.mode==='title')return;if(!MP.room||!MP.ok){WE21.t=0;return}const n=performance.now();if(!WE21.t){WE21.t=n;return}if(n-WE21.t<5000)return;
  const L=remotesAll().map(r=>+r.st||0).filter(s=>s&&s<Date.now()+432e5);SH.st=L.length?Math.max(...L)+1:Date.now();WE21.tym=false;syncPresence(true)}catch(e){if(!WE21.er){WE21.er=1;console.warn('kolejność graczy',e)}}},500);
const prow21=()=>{const l=shLeader(),r=MP.peers.get(l);return r&&r.name||'prowadzący'},gosc21=()=>netOn_()&&!shIsLead();
{const _s=aktSet;aktSet=function(n,k){if(gosc21()){log(`Trudność ustala pierwsza osoba w tej grze: ${prow21()}.`,'l-sys');return}return _s.apply(this,arguments)}}
{const _q=shOnQ;shOnQ=function(from,d){if(d&&d.k&&typeof d.k==='object'&&'akT'in d.k&&from!==shLeader()){const k=Object.assign({},d.k);delete k.akT;d=Object.assign({},d,{k})}return _q.call(this,from,d)}}
{const _c=AKT_CZ;AKT_CZ=function(){if(gosc21()||WE21.tym&&netOn_()&&remotesAll().length)return;return _c.apply(this,arguments)}}
{const _k=aktKarta;aktKarta=function(){if(gosc21()){AKTCZ=0;return}return _k.apply(this,arguments)}}
{const _om=openMenu;openMenu=function(){const r=_om.apply(this,arguments);try{if(gosc21()){const k=Object.keys(AKT).find(k=>AKT[k]===aktT());modal.querySelectorAll('[data-mk]').forEach(b=>{b.disabled=true;b.setAttribute('aria-pressed',b.dataset.mk===k)});const d=modal.querySelector('#mkD');if(d)d.textContent=`Gracie razem na „${AKT[k].n}”. Trudność ustala pierwsza osoba w tej grze: ${prow21()}.`}}catch(e){}return r}}
setInterval(()=>{try{if(!player||!Q||state.mode==='title'){WE21.inf='';return}
  if(modalKind==='akt'&&(gosc21()||Q.akT&&Q.akT[aktNr()]))closeModal();
  if(!gosc21()||!SH.synced||WE21.tym){if(!netOn_())WE21.inf='';return}const s=shLeader()+'|'+aktNr()+'|'+aktT().n;if(s===WE21.inf)return;WE21.inf=s;log(`Gracie razem na trudności „${aktT().n}”. Ustala ją pierwsza osoba w tej grze: ${prow21()}.`,'l-good')}catch(e){}},900);
document.head.insertAdjacentHTML('beforeend','<style>[data-mk]:disabled{cursor:default;opacity:.55}[data-mk][aria-pressed=true]:disabled{opacity:1}</style>');
