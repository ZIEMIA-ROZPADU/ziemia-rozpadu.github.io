/* ================= v113: NIC NICZEGO NIE ZASŁANIA =================
   • Notatki, okna otwierane przez samą grę, banery i podpowiedzi czekają na swoją kolej.
   • Okno, które gra chce otworzyć sama: whenFree(funkcja). Notatka: noteQueue([id]). */
const NQ13={q:[],n:0,all:0,win:[]};
const free13=()=>!modalKind&&player&&player.alive&&state.mode!=='title'&&state.mode!=='over';
function whenFree(f){NQ13.win.push(f);next13()}
function noteQueue(ids){for(const id of ids)if(NOTES[id]&&!NQ13.q.includes(id)){NQ13.q.push(id);NQ13.all++}next13()}
function next13(){if(!free13())return;
  if(NQ13.win.length){const f=NQ13.win.shift();try{f()}catch(e){console.warn(e)}return}
  if(!NQ13.q.length)return;const id=NQ13.q.shift();NQ13.n++;openNote(id);
  if(NQ13.all>1){const h=modal.querySelector('header h2');if(h)h.insertAdjacentHTML('afterend',`<span class="hmeta">Kartka <b>${NQ13.n}</b> z ${NQ13.all}</span>`);
    const nx=NQ13.q[0],b=modal.querySelector('.sbody');if(b){b.insertAdjacentHTML('beforeend',`<div class="rowb"><button class="btn primary" id="nNext">${nx?`Następna kartka: ${esc(ITEMS[nx].name)}`:'Zamknij'}</button></div>`);const k=$('#nNext');k.onclick=()=>{sfx('ui');closeModal()};k.focus({preventScroll:true})}}
  if(!NQ13.q.length)NQ13.n=NQ13.all=0}
{const _cm=closeModal;closeModal=function(){const r=_cm.apply(this,arguments);if(NQ13.q.length||NQ13.win.length)setTimeout(next13,40);return r}}
setInterval(()=>{try{if(NQ13.q.length||NQ13.win.length)next13()}catch(e){}},500);
/* duże napisy na środku: jeden po drugim i nigdy pod otwartym oknem */
const BAN13={q:[],t:0};
function banNext(){const n=performance.now();BAN13.q=BAN13.q.filter(b=>n-b.t<30000);if(!BAN13.q.length||n<BAN13.t||modalKind||state.mode==='title')return;const b=BAN13.q.shift();BAN13.t=n+3900;b.f()}
{const _b=showBigBanner;showBigBanner=function(...a){if(/ZA 10 s/.test(String(a[0]))){_b(...a);BAN13.t=performance.now()+3900;return}BAN13.q.push({t:performance.now(),f:()=>_b(...a)});banNext()}}
{const _b=showDoomBanner;showDoomBanner=function(){BAN13.q.push({t:performance.now(),f:()=>_b()});banNext()}}
setInterval(()=>{try{banNext()}catch(e){}},250);
/* dymki: nowy podnosi starsze, zamiast kłaść się na nich */
{const _f=floatAt;floatAt=function(x,y,text,col,sc,dur,plate){if(plate){const w=String(text).length*3.4;for(let y0=y,i=0;i<6;i++){const o=floaters.find(f=>f.bark&&!f._m&&Math.abs(f.x-x)<w+String(f.text).length*3.4+10&&Math.abs(f.y-y0)<21);if(!o)break;o._m=1;y0=o.y=y0-22}for(const f of floaters)delete f._m}return _f.apply(this,arguments)}}
/* nowa gra i wczytanie zaczynają z pustą kolejką */
{const z=()=>{NQ13.q=[];NQ13.win=[];NQ13.n=NQ13.all=0;BAN13.q=[]};const _as=applySave;applySave=function(){z();return _as.apply(this,arguments)};const _ng=newGame;newGame=function(){z();return _ng.apply(this,arguments)}}
