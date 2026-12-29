/* ================= v119: ZESTAWY UBRAŃ I PASEK SZYBKIEGO UŻYCIA =================
   A. ZES19 — zestawy. Część zestawu to zwykły pancerz z gry (jedna rzecz = jeden zestaw), premie rosną z liczbą części:
      p:{ile części:{pole:wartość}}. Pola: dr pancerz · ac obrona · rad odporność na skażenie (%) · ap punkty akcji ·
      kr krytyk (%) · cel celność (%) · wr obrażenia wręcz. Sumę liczy zes19(pole).
   B. Pasek: player.pasek = [id,id,id,id] i player.pasOff (rzeczy zdjęte z paska ręcznie). Klawisze 1–4 z góry, 5–8 w 3D
      (1–4 zmienia tam broń). Puste gniazdo samo bierze pierwszy lek albo granat z plecaka. */

/* ---------- A. zestawy ---------- */
const ZES19={
  wed:{n:'Wędrowiec',c:'#c8a86a',cz:['uszatka','prochowiec','kurtka','trampki'],p:{2:{ac:3},3:{ac:2,ap:1},4:{kr:8}},t:'Lekko, cicho i z pełnymi kieszeniami.'},
  bryg:{n:'Brygada remontowa',c:'#e8b83a',cz:['kaskBud','kamizelka','rekRob','glany'],p:{2:{dr:1},3:{wr:3},4:{dr:2}},t:'BHP przede wszystkim. Potem kilof.'},
  oc:{n:'Obrona Cywilna',c:'#8fa86a',cz:['helmOC','pancerzOC','butyOC','plaszczGum'],p:{2:{rad:10},3:{dr:2},4:{ap:1,ac:5}},t:'Komplet z magazynu. Z instrukcją, której nikt nie czytał.'},
  zwiad:{n:'Zwiadowca',c:'#7fb8c8',cz:['maskaGaz','peleryna','rekTakt'],p:{2:{cel:6},3:{kr:7,ac:3}},t:'Widzi pierwszy, strzela raz.'},
  kowal:{n:'Kuźnia',c:'#c8743a',cz:['pancerzKuty','rekSkor'],p:{2:{dr:1,wr:2}},t:'Kto to wykuł, ten wie, gdzie uderzyć.'}};
const ZEP19={dr:['pancerz','','+'],ac:['obrona','','+'],rad:['odporność na skażenie','%','+'],ap:['PA','','+'],kr:['szansa na krytyk','%','+'],cel:['celność','%','+'],wr:['obrażenia wręcz','','+']};
const zesOd19=id=>{for(const k in ZES19)if(ZES19[k].cz.includes(id))return k;return null},zesN19=k=>ZES19[k].cz.filter(wearing).length;
const zesOp19=o=>Object.entries(o).map(([k,v])=>`+${v}${ZEP19[k][1]} ${ZEP19[k][0]}`).join(', ');
const ZC19={s:'?',v:{},n:{}};
function zes19(p){if(!player||!player.gear&&!player.armor)return 0;const s=wornList().map(e=>e.id).join();if(s!==ZC19.s){ZC19.s=s;ZC19.v={};for(const k in ZES19){const n=zesN19(k);for(const i in ZES19[k].p)if(n>=+i)for(const q in ZES19[k].p[i])ZC19.v[q]=(ZC19.v[q]||0)+ZES19[k].p[i][q]}}return ZC19.v[p]||0}
{const _f=drOf;drOf=function(a){return _f.apply(this,arguments)+(a===player?zes19('dr'):0)}}
{const _f=defense;defense=function(a){return _f.apply(this,arguments)+(a===player?zes19('ac'):0)}}
{const _f=apMax;apMax=function(a){return _f.apply(this,arguments)+(a===player?zes19('ap'):0)}}
{const _f=critChance;critChance=function(){return _f.apply(this,arguments)+zes19('kr')}}
{const _f=gearRad;gearRad=function(){return Math.min(90,_f.apply(this,arguments)+zes19('rad'))}}
{const _f=hitChance;hitChance=function(a){const c=_f.apply(this,arguments);return a===player&&zes19('cel')?Math.min(97,c+zes19('cel')):c}}
const zesBox19=id=>{const k=zesOd19(id);if(!k)return'';const Z=ZES19[k],n=zesN19(k);
  return`<div class="zes19" style="--zc:${Z.c}"><h3>Zestaw: ${Z.n} <span>${n}/${Z.cz.length}</span></h3><div class="zcz">${Z.cz.map(i=>`<span class="${wearing(i)?'ma':''}" title="${esc(ITEMS[i].name)}">${ikImg(i,26)}<i>${esc(ITEMS[i].name)}</i></span>`).join('')}</div>${Object.entries(Z.p).map(([i,o])=>`<p class="${n>=+i?'ma':''}">${i} części: ${zesOp19(o)}</p>`).join('')}</div>`};
{const _d=plDet;plDet=function(e){const h=_d.apply(this,arguments);if(!e||!ITEMS[e.id])return h;const z=ITEMS[e.id].type==='armor'?zesBox19(e.id):'';return z?h+z:h}}
{const _o=openInv;openInv=function(){const r=_o.apply(this,arguments);try{const s=modal.querySelector('.pdstats'),L=Object.keys(ZES19).map(k=>[k,zesN19(k)]).filter(q=>q[1]>=2);if(s&&L.length&&!modal.querySelector('.zesL'))s.insertAdjacentHTML('afterend',`<p class="zesL">${L.map(([k,n])=>`<b style="color:${ZES19[k].c}">${ZES19[k].n}</b> ${n}/${ZES19[k].cz.length}`).join(' · ')}</p>`)}catch(e){}return r}}
setInterval(()=>{try{if(!player||state.mode==='title')return;for(const k in ZES19){const n=zesN19(k),b=ZC19.n[k];if(b!=null&&ZC19.g===player&&n>b&&ZES19[k].p[n]){log(`Zestaw „${ZES19[k].n}”: ${n} z ${ZES19[k].cz.length} części. ${zesOp19(ZES19[k].p[n]).replace(/^./,c=>c.toUpperCase())}.`,'l-good');sfx('level');floatText(player,ZES19[k].n.toUpperCase()+` ${n}/${ZES19[k].cz.length}`,ZES19[k].c,1.1);updateHUD()}ZC19.n[k]=n}ZC19.g=player}catch(e){}},500);

/* ---------- B. pasek szybkiego użycia ---------- */
const PAS19={sig:'',el:null};
const pasMoze19=id=>{const t=ITEMS[id];return!!t&&(t.type==='use'||t.type==='throw')};
const pasek19=()=>{if(!player)return[null,null,null,null];if(!Array.isArray(player.pasek)||player.pasek.length!==4)player.pasek=[null,null,null,null];if(!Array.isArray(player.pasOff))player.pasOff=[];return player.pasek};
const PAS_KOL19=['apteczka','bandaz','granat','lugol','stym','molotow','ziola','warzywa','termos','woda'];
function pasUzup19(){const P=pasek19();for(let i=0;i<4;i++){if(P[i]&&(countItem(player.inv,P[i])>0||!P.slice(0,4).includes(null)&&false))continue;if(P[i]&&PAS19.tr&&PAS19.tr[i]>TIME)continue;
  // skończyło się: gniazdo czeka chwilę na uzupełnienie, potem bierze coś innego
  if(P[i]){if(!PAS19.tr)PAS19.tr=[];if(!PAS19.tr[i]){PAS19.tr[i]=TIME+45;continue}PAS19.tr[i]=0;}
  const k=PAS_KOL19.find(id=>!P.includes(id)&&!player.pasOff.includes(id)&&player.inv.some(e=>e.id===id));if(k)P[i]=k}
  for(let i=0;i<4;i++)if(P[i]&&PAS19.tr&&countItem(player.inv,P[i])>0)PAS19.tr[i]=0}
function pasDaj19(id){const P=pasek19(),i=P.indexOf(id);if(i>=0){P[i]=null;if(!player.pasOff.includes(id))player.pasOff.push(id);log(`${ITEMS[id].name}: zdjęte z paska.`,'l-sys')}
  else{player.pasOff=player.pasOff.filter(q=>q!==id);let k=P.indexOf(null);if(k<0)k=P.findIndex(q=>!player.inv.some(e=>e.id===q));if(k<0)k=3;P[k]=id;log(`${ITEMS[id].name} jest na pasku, gniazdo ${k+1}.`,'l-sys')}sfx('ui');PAS19.sig=''}
function pasUzyj19(i){const id=pasek19()[i];if(!id||modalKind||!player.alive||state.mode==='over'||state.mode==='title')return;const e=player.inv.find(e=>e.id===id);if(!e){sfx('click');log(`Nie masz już: ${ITEMS[id].name}.`,'l-sys');return}
  audio();if(ITEMS[id].type==='throw'){if(aimMode){aimMode=null;return}if(FP.on)fpsThrow(e);else beginThrow(e)}else useItem(e);PAS19.sig='';updateHUD()}
function pasRys19(){let el=PAS19.el;if(!el){el=PAS19.el=document.createElement('div');el.id='pasek19';el.setAttribute('role','group');el.setAttribute('aria-label','Szybkie użycie');$('#view').appendChild(el);
    el.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-q]');e.stopPropagation();if(b){e.preventDefault();pasUzyj19(+b.dataset.q)}});el.addEventListener('keydown',e=>{const b=e.target.closest('[data-q]');if(b&&(e.key==='Enter'||e.key===' ')){e.preventDefault();e.stopPropagation();pasUzyj19(+b.dataset.q)}})}
  const tel=document.body.classList.contains('cmp')||matchMedia('(pointer:coarse)').matches,ok=player&&state.mode!=='title'&&state.mode!=='over'&&!modalKind&&!BX.on&&!build.on&&Q&&(Q.main>0||state.mode==='combat')&&(!tel||state.mode==='combat'||player.hp<player.maxHp*.65);
  if(player&&state.mode!=='title')pasUzup19();const P=player?pasek19():[],L=ok?P.map((id,i)=>id?[i,id,countItem(player.inv,id)]:null).filter(Boolean):[],d3=FP.on&&F3.active,s=L.map(q=>q.join(':')).join()+'|'+d3+tel;if(s===PAS19.sig)return;PAS19.sig=s;el.hidden=!L.length;el.className=d3?'d3':'';
  el.innerHTML=L.map(([i,id,n])=>`<button type="button" data-q="${i}" class="${n?'':'brak'}" title="${esc(ITEMS[id].name)}" aria-label="${esc(ITEMS[id].name)}, sztuk: ${n}"><img src="${ikUrl(id)}" alt="" draggable="false">${tel?'':`<kbd>${i+(d3?5:1)}</kbd>`}<b>${n}</b></button>`).join('')}
setInterval(()=>{try{pasRys19()}catch(e){if(!PAS19.er){PAS19.er=1;console.warn('pasek',e)}}},200);
window.addEventListener('keydown',e=>{if(e.repeat||e.ctrlKey||e.altKey||e.metaKey||!/^[1-8]$/.test(e.key)||modalKind||!player||!$('#title').hidden||/^(INPUT|TEXTAREA)$/.test((e.target&&e.target.tagName)||'')||BX.on)return;const n=+e.key,d3=FP.on&&F3.active;if(d3&&n<5)return;e.preventDefault();e.stopImmediatePropagation();pasUzyj19((n-1)%4)},true);
{const _p=plActs;plActs=function(e){const a=_p.apply(this,arguments);return e&&pasMoze19(e.id)?a+`<button class="btn" data-pas19="${e.id}">${pasek19().includes(e.id)?'Zdejmij z paska':'Na pasek'}</button>`:a}}
modal.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-pas19]');if(!b)return;e.stopPropagation();e.preventDefault();pasDaj19(b.dataset.pas19);b.textContent=pasek19().includes(b.dataset.pas19)?'Zdejmij z paska':'Na pasek'},true);
// telefon: gdy pasek ma lek i granat, okrągłe przyciski z tym samym są zbędne
{const _m=mobSync;mobSync=function(){const r=_m.apply(this,arguments);try{const el=PAS19.el;if(player&&el&&!el.hidden&&state.mode==='combat'){const P=pasek19().filter(id=>id&&countItem(player.inv,id)>0),h=$('#maHeal'),g=$('#maGren');if(h&&P.some(id=>ITEMS[id].heal))h.hidden=true;if(g&&P.includes('granat'))g.hidden=true}}catch(e){}return r}}
/* zapis paska */
{const _d=dop119;dop119=function(d){d=_d.apply(this,arguments);try{if(d&&d.P&&player)d.P.pas=[pasek19().slice(),player.pasOff.slice(0,30)]}catch(e){}return d}}
{const _a=applySave;applySave=function(D){const r=_a.apply(this,arguments);try{const p=D&&D.P&&D.P.pas,ok=Array.isArray(p)&&Array.isArray(p[0])&&p[0].length===4,cz=id=>typeof id==='string'&&own12(ITEMS,id)&&pasMoze19(id);player.pasek=ok?p[0].map(id=>cz(id)?id:null):[null,null,null,null];player.pasOff=ok&&Array.isArray(p[1])?p[1].filter(cz).slice(0,30):[];PAS19.tr=[];PAS19.sig=''}catch(e){}return r}}
document.head.insertAdjacentHTML('beforeend',`<style>
#pasek19{position:absolute;left:max(50%,500px);bottom:12px;transform:translateX(-50%);display:flex;gap:6px;z-index:6}#pasek19[hidden]{display:none}
#pasek19.d3{bottom:46px}body.cmp #pasek19.d3{bottom:12px}body.cmp #pasek19{left:50%}body.prt.cmp #pasek19{left:10px;transform:none;bottom:104px}body.prt.cmp #pasek19.d3{bottom:auto;top:128px}
#pasek19 button{position:relative;width:50px;height:50px;padding:4px;background:rgba(20,14,10,.82);border:1px solid #5a4636;border-radius:4px;color:#ecdfc6;cursor:pointer;touch-action:manipulation}
#pasek19 button:hover,#pasek19 button:focus-visible{border-color:#e8a33a}#pasek19 button:active{transform:translateY(1px)}#pasek19 .brak{opacity:.45}
#pasek19 img{width:100%;height:100%;object-fit:contain;pointer-events:none}#pasek19 b{position:absolute;right:4px;bottom:1px;font:600 12px "IBM Plex Mono",monospace;text-shadow:0 0 3px #000,0 1px 2px #000}
#pasek19 kbd{position:absolute;left:4px;top:1px;font:600 10px "IBM Plex Mono",monospace;color:#c8a878;background:none;border:0;padding:0}
.zes19{border:1px solid color-mix(in srgb,var(--zc) 55%,transparent);border-radius:4px;padding:8px 10px;margin:10px 0 0}.zes19 h3{margin:0 0 6px;color:var(--zc)}.zes19 h3 span{color:#ecdfc6}
.zes19 .zcz{display:grid;gap:3px;margin:0 0 6px}.zes19 .zcz span{display:flex;align-items:center;gap:7px;opacity:.5;font-size:13px}.zes19 .zcz i{font-style:normal}.zes19 .zcz .ma{opacity:1}.zes19 p{margin:2px 0;font-size:13px;color:#9a8a74}.zes19 p.ma{color:#a8d08a}
.zesL{margin:8px 0 0;font-size:13px;text-align:center;color:#cbbb9c}
</style>`);
