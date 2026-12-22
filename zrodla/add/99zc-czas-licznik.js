/* ================= v115: CZAS GRY I LICZNIK WEJŚĆ =================
   Czas gry: osobno dla każdej postaci (jedzie w zapisie jako `cz`, w sekundach) i łącznie dla tej przeglądarki (`zr-czas`).
   Liczy się tylko prawdziwa gra: nie w menu startowym, nie w ukrytej karcie i nie po 5 minutach bez ruchu.
   Licznik: dwie liczby w darmowej usłudze Abacus. Gra wysyła samo „plus jeden”, bez imienia i bez identyfikatora.
   Dodaje tylko gra otwarta ze swojej strony; plik offline i kopie jedynie odczytują liczby. */
const CZ={s:0,od:0,all:0,t:0,in:Date.now(),w:0};
try{CZ.all=num(+localStorage.getItem('zr-czas'),0,1e9,0)}catch(e){}
function czas15(s,kr){s=Math.floor(s||0);if(s<60)return kr?'< 1 min':'poniżej minuty';const m=Math.floor(s/60),h=Math.floor(m/60);if(kr&&h)return h<1000?`${h}h ${String(m%60).padStart(2,'0')}m`:`${h}h`;return h?h<1000?`${h} h ${String(m%60).padStart(2,'0')} min`:`${h} h`:`${m} min`}
function czasAll(){try{localStorage.setItem('zr-czas',String(Math.round(CZ.all)))}catch(e){}CZ.w=0}
for(const k of['pointerdown','pointermove','mousemove','keydown','wheel','touchstart','touchmove'])addEventListener(k,()=>{CZ.in=Date.now()},{capture:true,passive:true});
document.addEventListener('visibilitychange',()=>{CZ.t=0;if(document.hidden)czasAll();else CZ.in=Date.now()});addEventListener('pagehide',czasAll);
function czTick(now){const gra=player&&player.alive&&!document.hidden&&state.mode!=='title'&&state.mode!=='over'&&now-CZ.in<3e5,d=CZ.t?(now-CZ.t)/1000:0;CZ.t=gra?now:0;
  if(gra&&d>0){const q=Math.min(d,5);CZ.s+=q;CZ.all+=q;CZ.w+=q;if(CZ.w>=15)czasAll()}
  const el=document.getElementById('czMenu');if(el)el.textContent=czas15(CZ.s);const a=document.getElementById('czAll');if(a)a.textContent=czas15(CZ.all)}
setInterval(()=>{try{czTick(Date.now())}catch(e){}},1000);
{const _s=serialize;serialize=function(){const d=_s.apply(this,arguments);d.cz=Math.round(CZ.s);if(CZ.od)d.czo=1;return d}}
{const _a=applySave;applySave=function(D){const c=D&&D.cz,o=D&&D.czo,r=_a.apply(this,arguments);if(!SH.applying){CZ.s=num(+c,0,1e9,0);CZ.od=c===undefined||o?1:0;CZ.in=Date.now();gracz15()}return r}}
{const _n=newGame;newGame=function(){CZ.s=0;CZ.od=0;CZ.in=Date.now();const r=_n.apply(this,arguments);gracz15();return r}}
{const _om=openMenu;openMenu=function(){const r=_om.apply(this,arguments);try{const m=modal.querySelector('.menu');if(m&&!modal.querySelector('#czMenu'))m.insertAdjacentHTML('afterbegin',`<p class="cz15">Czas gry: <b id="czMenu">${czas15(CZ.s)}</b>${CZ.od?' <span>(liczony od wersji 115)</span>':''}<br>Łącznie w tej przeglądarce: <b id="czAll">${czas15(CZ.all)}</b></p>`)}catch(e){}return r}}

/* ---------- licznik ---------- */
const LI={u:'https://abacus.jasoncameron.dev/',ns:'ziemia-rozpadu',v:{},on:false};
try{LI.on=!window.claude&&!window.__NO_SITE4;LI.my=LI.on&&location.protocol==='https:'&&location.host===new URL(SITE4.url).host}catch(e){LI.my=false}
async function li15(co,k){if(!LI.on)return null;const c=new AbortController(),t=setTimeout(()=>c.abort(),8000);
  try{const r=await fetch(LI.u+co+'/'+LI.ns+'/'+k,{cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:c.signal});if(!r.ok)return null;const n=(await r.json()).value;if(!Number.isSafeInteger(n)||n<0)return null;LI.v[k]=n;liShow();return n}catch(e){return null}finally{clearTimeout(t)}}
function liShow(){const el=document.getElementById('tLicz');if(!el)return;const o=[],f=n=>n.toLocaleString('pl-PL');if(LI.v.wejscia)o.push('Wejścia do gry: <b>'+f(LI.v.wejscia)+'</b>');if(LI.v.gracze)o.push('Gracze: <b>'+f(LI.v.gracze)+'</b>');el.innerHTML=o.join(' · ');el.hidden=!o.length}
/* wejście: odświeżenie strony w ciągu 30 minut to wciąż to samo wejście */
async function wejscie15(){let hit=false;if(LI.my)try{const t=+localStorage.getItem('zr-wejscie')||0;if(!(Date.now()-t<18e5)){localStorage.setItem('zr-wejscie',String(Date.now()));hit=true}}catch(e){}
  await li15(hit?'hit':'get','wejscia');if(LI.v.gracze===undefined)await li15('get','gracze')}
/* gracz: przeglądarka, w której ktoś pierwszy raz zaczął albo wczytał grę */
let graczB=false;async function gracz15(){if(!LI.my||graczB)return;graczB=true;try{if(localStorage.getItem('zr-gracz'))return;localStorage.setItem('zr-gracz','1')}catch(e){return}if(await li15('hit','gracze')===null){graczB=false;try{localStorage.removeItem('zr-gracz')}catch(e){}}}
{const v=document.getElementById('tVer');if(v)v.insertAdjacentHTML('afterend','<div class="t-ver" id="tLicz" hidden title="Licznik jest anonimowy. Gracz to przeglądarka, w której zaczęto grę."></div>')}
setTimeout(wejscie15,1500);
document.head.insertAdjacentHTML('beforeend','<style>#tLicz[hidden]{display:none}#tLicz b{color:var(--accent);font-weight:600}.cz15{margin:0 0 10px;padding:8px 10px;border-left:3px solid var(--accent);background:rgba(234,162,58,.07);line-height:1.6}.cz15 b{color:#ffd98a}.cz15 span{color:var(--dim)}</style>');
