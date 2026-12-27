/* ================= 118: WIĘKSZY PLECAK, ROZBIERANIE RZECZY, NADMIAR NA ZIEMI =================
   Powiększanie: PW18 (rzędy, cena w śrubach). Poziom w player.plv, zapis w D.P.plv. Szyje Kaśka w warsztacie (openWorkbench).
   PL.rows zależy od poziomu, więc liczba pól nigdzie nie jest wpisana na stałe.
   Rozbieranie: roz18(przedmiot) → {mat:[[id,ile]],sr:śruby,szt:ile sztuk naraz} albo null. Skład wpisany w SK18, reszta liczy się z ceny (skl18).
   Suma tego, co z rzeczy wychodzi, jest zawsze mniej warta niż sama rzecz (pilnuje tego test).
   Nadmiar: co dostaniesz (addItem) i nie zmieści się w plecaku, po chwili leży na ziemi tam, gdzie to dostałeś (stos18).
   Stos z ziemi (corpse.rzut) nie wraca sam do plecaka, trzeba w niego kliknąć. */
const PW18=[{r:8,n:'Stary chlebak',d:'Tyle, ile miałeś na plecach od początku.'},
  {r:9,sr:120,n:'Kieszenie z plandeki',d:'Dwie boczne kieszenie z plandeki od Stara. Pachną ropą.'},
  {r:10,sr:280,n:'Stelaż z rurek',d:'Rurki od leżaka. Ciężar siada na biodrach, a nie na szyi.'},
  {r:12,sr:600,n:'Komin i klapa',d:'Dosztukowany worek z drugiego plecaka. Kiedyś należał do listonosza.'},
  {r:14,sr:1200,n:'Plecak wyprawowy OC',d:'Wojskowy krój, trzy warstwy brezentu. Zmieści się w nim pół Zajezdni.'}];
const plv18=()=>player?clamp(player.plv|0,0,PW18.length-1):0;
Object.defineProperty(PL,'rows',{get:()=>PW18[plv18()].r});
const pola18=k=>PW18[k].r*PL.cols;
{const _s=serialize;serialize=function(){const d=_s.apply(this,arguments);try{if(d&&d.P)d.P.plv=plv18()}catch(e){}return d}}
{const _a=applySave;applySave=function(D){const k=D&&D.P?clamp(num(+D.P.plv,0,PW18.length-1,0)|0,0,PW18.length-1):0;const r=_a.apply(this,arguments);if(player)player.plv=k;return r}}
function powieksz18(){const k=plv18(),n=PW18[k+1];if(!n)return false;if(player.sruby<n.sr){sfx('click');log(`Za mało śrub. ${n.n}: ${n.sr} śrub.`,'l-sys');return false}
  player.sruby-=n.sr;player.plv=k+1;sfx('build');log(`Kaśka przeszywa twój plecak: ${n.n}. Masz teraz ${pola18(k+1)} pól zamiast ${pola18(k)}.`,'l-good');floatText(player,'WIĘKSZY PLECAK','#ffe08a',1.2);updateHUD();try{saveGame(true)}catch(e){}return true}
const plwHTML=szyje=>{const k=plv18(),c=PW18[k],n=PW18[k+1];return`<div class="plw"><div class="plwb" aria-hidden="true">${PW18.map((q,i)=>`<i class="${i<=k?'on':i===k+1?'nx':''}" style="height:${8+i*4}px"></i>`).join('')}</div><div><b>${c.n} · ${pola18(k)} pól</b><span>${n?`Następny: ${n.n}, ${pola18(k+1)} pól. ${n.d}`:c.d+' Większego już nikt nie uszyje.'}</span></div>${n?szyje?`<button class="btn sm${player.sruby>=n.sr?' primary':''}" data-plw ${player.sruby>=n.sr?'':'disabled'}>Powiększ · ${n.sr} śr.</button>`:`<span class="plwc">${ikImg('sruby',18)} ${n.sr} · szyje Kaśka</span>`:''}</div>`};
{const _w=openWorkbench;openWorkbench=function(src){const r=_w.apply(this,arguments);try{const t=modal.querySelector('.trade');if(t&&modalKind==='bench'){t.insertAdjacentHTML('beforebegin',`<h3 class="plwh">Plecak</h3>${plwHTML(1)}`);const b=modal.querySelector('[data-plw]');if(b)b.onclick=()=>{if(powieksz18())openWorkbench(src)}}}catch(e){console.warn('plecak',e)}return r}}
{const M=DLG.mech.nodes;M.hi.o.splice(1,0,{t:'Uszyjesz mi większy plecak?',cond:()=>plv18()<PW18.length-1,go:'plecak18'});
 M.plecak18={t:()=>`Pokaż to. (Podnosi plecak jednym palcem.) Kto ci to szył, kret? Mam plandekę od Stara, rurki od leżaka i maszynę, co przebije nawet blachę. Śruby poproszę z góry, bo nici się same nie kupią. ${PW18[plv18()+1]?`Za ${PW18[plv18()+1].sr} śrub dostaniesz ${pola18(plv18()+1)} pól.`:''} A jak ci dalej ciasno, to rozbierz to żelastwo, którego nie używasz. Części zawsze się przydadzą.`,o:[{t:'Pokaż warsztat.',go:'@bench'},{t:'Zastanowię się.'}]}}

/* ---------- rozbieranie ---------- */
const SK18={ // z czego to jest zrobione
  noz:{zelazo:1},rura:{zelazo:1},maczeta:{zelazo:3,szmaty:2},mlot:{zelazo:6,drewno:3},lom:{zelazo:1},bagnet:{zelazo:4,szmaty:2},kosa:{zelazo:8,drewno:5},siekiera:{drewno:1,zelazo:1},kilof:{drewno:1,zelazo:1},pila:{czesci:26,zelazo:8},
  p64:{czesci:6,zelazo:1},tt:{czesci:9,zelazo:2},nagan:{czesci:10,zelazo:3},kapiszonP:{czesci:22,zelazo:6},obrzyn:{czesci:5,drewno:3,zelazo:2},pompka:{czesci:13,zelazo:4,drewno:4},saiga:{czesci:32,zelazo:8,drewno:3},
  rak:{czesci:18,zelazo:5},glauberyt:{czesci:21,zelazo:6},kbk:{czesci:12,zelazo:3,drewno:6},mosin:{czesci:8,zelazo:3,drewno:9},sokol:{czesci:24,zelazo:7,drewno:6},rkm:{czesci:40,zelazo:12},kulomiot:{czesci:110,zelazo:50},
  kusza:{drewno:8,zelazo:3,czesci:5},kuszaP:{czesci:14,zelazo:4,drewno:8},harpun:{czesci:12,zelazo:6},gwozdziarka:{czesci:12,zelazo:1},wulkan:{czesci:34,zelazo:10,wegiel:6},lukownik:{czesci:26,ogniwo:12},laserOD:{czesci:110,ogniwo:60},pozytron:{czesci:110,ogniwo:60},fajerwerk:{czesci:28,zelazo:4,proch:12},
  granat:{proch:1,czesci:1},kurtka:{szmaty:18},kamizelka:{zelazo:2,szmaty:1},pancerzKuty:{zelazo:4,szmaty:2},pancerzOC:{zelazo:8,czesci:18,szmaty:10},uszatka:{szmaty:10},kaskBud:{czesci:5,szmaty:4},maskaGaz:{czesci:9,szmaty:10,wegiel:6},helmOC:{zelazo:5,czesci:12,szmaty:8},
  peleryna:{szmaty:14},prochowiec:{szmaty:40,czesci:3},plaszczGum:{szmaty:55,czesci:12},rekRob:{szmaty:8},rekSkor:{szmaty:32,czesci:2},rekTakt:{szmaty:35,czesci:14},trampki:{szmaty:8},glany:{szmaty:30,czesci:4},butyOC:{szmaty:25,czesci:14,zelazo:2},czapka17:{szmaty:60,czesci:6},
  marcin:{czesci:70,zelazo:24,ogniwo:25},psiPancerz:{czesci:50,zelazo:42},skoraBytu:{chityna:60,szmaty:60},pletwy:{szmaty:70,chityna:16},czolowka:{czesci:14,ogniwo:8,szmaty:6},
  bandaz:{szmaty:1},apteczka:{szmaty:8},zagluszacz:{czesci:9,ogniwo:5},miniReaktor:{czesci:4,ogniwo:3},termos:{czesci:6,szmaty:4},obejma:{zelazo:1},a9:{szt:12,proch:1},a12:{szt:6,proch:1},a762:{szt:8,proch:1}};
const wart18=M=>Object.entries(M).reduce((s,[k,v])=>s+(k==='szt'?0:ITEMS[k].price*v),0);
function skl18(id){if(SK18[id])return SK18[id];const it=ITEMS[id];if(!it||!it.price||it.noLoot||!['weapon','armor'].includes(it.type))return null; // nowe rzeczy: skład z ceny
  const p=it.price*.55,M=it.type==='weapon'?{czesci:Math.floor(p*.65/6),zelazo:Math.floor(p*.35/12)}:{szmaty:Math.floor(p*.2),czesci:Math.floor(p*.5/6),zelazo:Math.floor(p*.3/12)};for(const k in M)if(!(M[k]>0))delete M[k];return Object.keys(M).length?M:{szmaty:1}}
function roz18(e){const it=e&&ITEMS[e.id];if(!it||it.type==='quest'||it.type==='gadget'||it.type==='note'||it.type==='money')return null;const S=skl18(e.id);if(!S)return null;const szt=S.szt||1;
  const M={};for(const k in S)if(k!=='szt')M[k]=S[k];let u=0;for(let k=0;k<(e.up||0);k++){const c=upgradeCost({id:e.id,up:k});if(c)u+=c.czesci}if(u)M.czesci=(M.czesci||0)+Math.floor(u*.4);
  if(it.ranged&&it.ammo&&ITEMS[it.ammo]&&e.mag>0)M[it.ammo]=(M[it.ammo]||0)+e.mag;
  const sr=szt>1||it.type==='mat'?0:Math.max(0,Math.floor(Math.max(0,it.price-wart18(S))*.2+it.price*(rarMult(e)-1)*.12));
  return{mat:Object.entries(M).filter(q=>q[1]>0),sr,szt}}
const srOdm=n=>n===1?'śruba':n%10>1&&n%10<5&&(n%100<12||n%100>14)?'śruby':'śrub';
const rozOpis=R=>[...R.mat.map(([k,n])=>`${ITEMS[k].name} ×${n}`),...(R.sr?[`${R.sr} ${srOdm(R.sr)}`]:[])].join(', ');
const rozMozna=e=>{const R=!plWorn(e)&&roz18(e);return R?{R,brak:(e.qty||1)<R.szt}:null};
const rozCenne=e=>!!(ITEMS[e.id].unique||e.r>=2||e.nm||e.up);
function rozBox(e){const q=player&&player.inv.includes(e)?rozMozna(e):null;if(!q)return'';const{R}=q;return`<div class="rozb"><h3>Po rozebraniu${R.szt>1?` ${R.szt} szt.`:''}</h3><div>${R.mat.map(([k,n])=>`<span title="${esc(ITEMS[k].name)}">${ikImg(k,22)}<b>${n}</b> ${esc(ITEMS[k].name)}</span>`).join('')}${R.sr?`<span>${ikImg('sruby',22)}<b>${R.sr}</b> ${srOdm(R.sr)}</span>`:''}</div></div>`}
function rozbierz18(e){if(!e||!player.inv.includes(e))return false;if(state.mode!=='explore'){log('W walce nie czas na rozbieranie.','l-sys');return false}const q=rozMozna(e);if(!q)return false;if(q.brak){log(`Trzeba co najmniej ${q.R.szt} szt., żeby coś z tego wyszło.`,'l-sys');return false}
  const nm=dispName(e),{R}=q;removeEntry(player.inv,e,R.szt);for(const[k,n]of R.mat)addItem(player.inv,k,n);player.sruby+=R.sr;sfx('build');log(`Rozbierasz: ${nm}${R.szt>1?' ×'+R.szt:''}. Zostaje z tego: ${rozOpis(R)}.`,'l-good');if(PL.sel===e&&!player.inv.includes(e))PL.sel=null;updateHUD();return true}

/* ---------- co się nie mieści, zostaje na ziemi ---------- */
const ST18={n:new Map(),t:0};
{const _a=addItem;addItem=function(inv,id,qty){if(!player||inv!==player.inv)return _a.apply(this,arguments);const n=inv.length,r=_a.apply(this,arguments);for(let i=n;i<inv.length;i++)ST18.n.set(inv[i],{x:player.x,y:player.y});return r}}
function stos18(e,P){const q=Object.assign({},e);delete q.g;let c=corpses.find(c=>c.rzut&&c.x===P.x&&c.y===P.y);if(!c){c={x:P.x,y:P.y,name:'Odłożone rzeczy',kind:'wreck',rzut:1,items:[],facing:1,born:Date.now()};corpses.push(c)}
  const s=ITEMS[e.id].type!=='weapon'&&!e.r&&!e.m&&!e.nm&&c.items.find(z=>z.id===e.id&&!z.r&&!z.m&&!z.nm);if(s)s.qty+=e.qty||1;else c.items.push(q);return c}
function nadmiar18(){if(!ST18.n.size)return 0;const L=[...ST18.n];ST18.n.clear();const zost=[];if(!plUkladaj().nad.length)return 0;
  for(const[e,P]of L){if(!player.inv.includes(e)||plWorn(e)||plZad(e)||e.g||!ITEMS[e.id])continue;const i=player.inv.indexOf(e);player.inv.splice(i,1);const ok=plWolne(Object.assign({r:1},e));player.inv.push(e);if(ok&&!plUkladaj().nad.includes(e))continue;
    stos18(e,P);const n=e.qty||1;player.inv.splice(player.inv.indexOf(e),1);if(PL.sel===e)PL.sel=null;zost.push(dispName(e)+(n>1?' ×'+n:''))}
  if(zost.length){sfx('land');floatText(player,'PLECAK PEŁNY','#ff9a6a',1.1);log(`Nie mieści się w plecaku i leży na ziemi obok ciebie: ${zost.join(', ')}.`,'l-dmg');tip3('stos18','<b>Rzeczy leżą na ziemi</b> i poczekają. Zrób miejsce i kliknij stos. Niepotrzebne rzeczy możesz rozebrać na części, a Kaśka uszyje większy plecak.');updateHUD()}return zost.length}
setInterval(()=>{try{if(!player||!player.alive||state.mode!=='explore'||modalKind||busy)return;if(corpses.some(c=>c.rzut&&!c.items.length))corpses=corpses.filter(c=>!c.rzut||c.items.length);if(!t3Layer())nadmiar18()}catch(e){console.warn('nadmiar',e)}},350);
{const _z=()=>ST18.n.clear(),_n=newGame,_a=applySave;newGame=function(){_z();return _n.apply(this,arguments)};applySave=function(){_z();const r=_a.apply(this,arguments);_z();return r}}
/* stos leży, dopóki sam w niego nie klikniesz; plecak po śmierci oddaje tyle, ile się zmieści */
{const _l=lootAll;lootAll=function(c){if(c&&c.rzut)return;if(c&&c.plecak&&c.items){const zos=[];let n=0;
    const pr=c.items.slice().sort((a,b)=>plPole(b)-plPole(a));if(c.plN&&(PL.pom.get(c)||0)>TIME)return;const L=[];for(const e of pr){if(!ITEMS[e.id])continue;if(e.id!=='sruby'&&!plWolne(e)){zos.push(e);continue}if(e.id==='sruby')player.sruby+=e.qty;else addItem(player.inv,e.id,e.qty,e.mag,e.up,e);n++;plUkladaj()}
    if(zos.length){c.items=zos;PL.pom.set(c,TIME+4);if(n||!c.plN){c.plN=1;sfx('pick');log(`Odzyskujesz część rzeczy z plecaka. Nie mieści się ${zos.length}: ${zos.slice(0,4).map(dispName).join(', ')}${zos.length>4?'…':''}. Zostają na miejscu.`,'l-dmg');updateHUD()}return}
    c.items=[];const i=corpses.indexOf(c);if(i>=0)corpses.splice(i,1);sfx('level');const s=iso(c.x,c.y);floatAt(s.x,s.y-30,'PLECAK ODZYSKANY','#8fd0ff',1.2);log('Odzyskujesz plecak i wszystko, co w nim było.','l-good');updateHUD();return}return _l.apply(this,arguments)}}
/* drewno i ruda: przy pełnym plecaku drzewo i żyła zostają */
{const pel=id=>{if(plWolne({id,qty:1},1))return false;PL.pt=0;plPelny({id,qty:1});return true};
 const _c=chopTree;chopTree=function(t){const p=props[idx(t.x,t.y)];if(p&&p.type==='tree'&&hasTool('axe')&&pel('drewno'))return;return _c.apply(this,arguments)};
 const _m=mineOre;mineOre=function(t){const p=props[idx(t.x,t.y)];if(p&&p.type==='ore'&&p.left&&hasTool('pick')&&pel(p.kind))return;return _m.apply(this,arguments)}}
/* wygląd stosu: 2D – szmata z rzeczami, 3D – tobołek */
const IM18=new Map(),im18=id=>{let m=IM18.get(id);if(!m){m=new Image();m.src=ikUrl(id);IM18.set(id,m)}return m.complete&&m.naturalWidth?m:null};
{const _d=drawCorpse;drawCorpse=function(k,ox,oy){if(!k.rzut)return _d.apply(this,arguments);if(!k.items.length)return;const c=PCTX||ctx,s=ox!=null?{x:ox,y:oy}:iso(k.x,k.y);c.save();c.translate(s.x,s.y);ell(c,0,1,19,9,'rgba(0,0,0,.4)');
  c.beginPath();c.moveTo(-18,0);c.quadraticCurveTo(-13,-8,-3,-9);c.quadraticCurveTo(9,-10,18,-2);c.quadraticCurveTo(14,7,2,8);c.quadraticCurveTo(-12,8,-18,0);c.fillStyle='#6e5a40';c.fill();c.lineWidth=1.6;c.strokeStyle='#20160e';c.stroke();c.beginPath();c.moveTo(-10,-4);c.lineTo(3,6);c.moveTo(4,-8);c.lineTo(12,3);c.lineWidth=1;c.strokeStyle='rgba(30,20,12,.5)';c.stroke();
  const L=k.items.slice(0,3),X=L.length===1?[0]:L.length===2?[-7,7]:[-9,1,10];L.forEach((e,i)=>{const m=im18(e.id);if(!m)return;const[w,h]=ikSize(e.id),q=Math.min(20/Math.max(w,h),9);c.save();c.translate(X[i],i===1&&L.length>2?-9:-6);c.rotate((i-1)*.25);c.drawImage(m,-w*q/2,-h*q/2,w*q,h*q);c.restore()});c.restore()}}
{const _m=corpseModel;corpseModel=function(k){if(!k||!k.rzut)return _m.apply(this,arguments);const g=new THREE.Group(),t=matC('#6e5a40',{roughness:1}),b=mesh(new THREE.SphereGeometry(.24,14,10),t,0,.13,0,g);b.scale.set(1.15,.62,1);mesh(cyl3(.05,.08,.1,10),t,0,.3,0,g);mesh(cyl3(.055,.055,.03,10),matC('#3a2a1a',{roughness:1}),0,.27,0,g);const d=mesh(box(.42,.02,.36),matC('#58462f',{roughness:1}),.03,.012,.02,g);d.rotation.y=.4;return g}}
document.head.insertAdjacentHTML('beforeend',`<style>
.plw{display:flex;gap:10px;align-items:center;margin:0 0 10px;padding:7px 10px;border:1px solid var(--line-2);background:rgba(20,15,10,.6)}.plw>div:nth-child(2){flex:1;min-width:0}.plw b{display:block;font-size:13px;color:#e8d8b0}.plw span{font-size:12px;color:var(--dim);line-height:1.35}.plw .plwc{flex:none;display:inline-flex;align-items:center;gap:4px;color:#ffd98a;white-space:nowrap}
.plwb{display:flex;gap:3px;align-items:flex-end;flex:none}.plwb i{display:block;width:6px;background:#3a2c1e;box-shadow:inset 0 0 0 1px rgba(150,112,70,.5)}.plwb i.on{background:var(--accent)}.plwb i.nx{background:rgba(234,162,58,.28)}
.plwh{margin:0 0 6px}.plbag .plw{margin:10px 0 0;padding:5px 8px}.plbag .plw b{font-size:12px}.plbag .plw span{font-size:11px}
.rozb{margin:8px 0;padding:7px 9px;background:rgba(90,120,60,.12);box-shadow:inset 0 0 0 1px rgba(140,180,100,.28)}.rozb h3{margin:0 0 5px!important;font:600 10.5px/1 var(--f-mono)!important}.rozb div{display:flex;flex-wrap:wrap;gap:4px 10px}.rozb span{display:inline-flex;align-items:center;gap:4px;font-size:12px}.rozb b{color:#cfe8a8}
.pldh .plimg{overflow:hidden}.pldh .plimg img{width:100%!important;height:100%!important;min-width:0;min-height:0;object-fit:contain}
@media (max-width:640px){.plw{flex-wrap:wrap}}
</style>`);
