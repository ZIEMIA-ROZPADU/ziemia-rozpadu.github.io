/* ================= v115: PLECAK W KRATKĘ, ŁUP I HANDEL Z IKONAMI =================
   Rzeczy leżą na siatce i zajmują tyle pól, ile mają w rysunku (IK). Miejsce zapisuje się przy przedmiocie (e.g=[x,y]).
   Założone rzeczy znikają z siatki i wiszą w gniazdach wokół postaci. Rzeczy z zadań leżą osobno i nie zajmują miejsca.
   Plecak ma dno: 10 kolumn, liczba rzędów (PL.rows) zależy od ulepszeń z 99zu-plecak2.js. Co się nie mieści, tego nie podniesiesz ani nie kupisz (plWolne). Nagrody i stare zapisy nigdy nie przepadają:
   nadmiar (e.g=null) leży pod kratką, dopóki nie zrobisz miejsca.
   Mysz: najedź = opis i porównanie, przeciągnij, dwuklik albo prawy przycisk = załóż / użyj. Dotyk: stuknij, potem przycisk. */
const PL={pom:new WeakMap(),sel:null,cols:10,drag:null,hov:null,box:{}};
const plWorn=e=>e===player.weapon||isWorn(e)||(ITEMS[e.id].type==='gadget'&&pdCur('gadget')===e);
const plQty=e=>{const it=ITEMS[e.id];return it.ranged?`${e.mag||0}/${wstat(e).magSize}`:e.qty>1?String(e.qty):''};
const PL_ORD={weapon:0,armor:1,throw:2,use:3,ammo:4,gadget:5,quest:6,mat:7,junk:8,note:9};
/* kładzie rzeczy na siatce: najpierw te, które mają swoje miejsce, reszta w pierwsze wolne */
function plUloz(L,cols,get,set,min,max){const occ=[],lim=max||400,free=(x,y,w,h)=>{if(x<0||y<0||x+w>cols||y+h>lim)return false;for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(occ[j*cols+i])return false;return true},
  put=(e,x,y,w,h)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)occ[j*cols+i]=e;set(e,[x,y])};
  const rest=[],nad=[];for(const e of L){const g=get(e),[w,h]=ikSize(e.id);if(Array.isArray(g)&&Number.isInteger(g[0])&&Number.isInteger(g[1])&&free(g[0],g[1],w,h))put(e,g[0],g[1],w,h);else rest.push(e)}
  for(const e of rest){const[w,h]=ikSize(e.id);let ok=0;for(let y=0;!ok&&y+h<=lim;y++)for(let x=0;x+w<=cols;x++)if(free(x,y,w,h)){put(e,x,y,w,h);ok=1;break}if(!ok){set(e,null);nad.push(e)}}
  let rows=min;for(const e of L){const g=get(e);if(g)rows=Math.max(rows,g[1]+ikSize(e.id)[1])}return{rows,occ,nad}}
const plZad=e=>ITEMS[e.id]&&ITEMS[e.id].type==='quest',plBag=()=>player.inv.filter(e=>ITEMS[e.id]&&!plWorn(e)&&!plZad(e));
const plPole=e=>{const s=ikSize(e.id);return s[0]*s[1]},plSet=(e,g)=>{if(g)e.g=g;else delete e.g},plZajete=()=>plBag().reduce((s,e)=>s+(e.g?plPole(e):0),0);
const plUkladaj=()=>plUloz(plBag(),PL.cols,e=>e.g,plSet,PL.rows,PL.rows);
const plWgTypu=(x,y)=>PL_ORD[ITEMS[x.id].type]-PL_ORD[ITEMS[y.id].type]||ikSize(y.id)[1]-ikSize(x.id)[1]||plPole(y)-plPole(x)||x.id.localeCompare(y.id)||(y.r||0)-(x.r||0),plWgPola=(x,y)=>ikSize(y.id)[1]-ikSize(x.id)[1]||plPole(y)-plPole(x)||plWgTypu(x,y);
/* układ od zera: najpierw według rodzaju, a gdy coś zostaje na zewnątrz, według rozmiaru (ciaśniej) */
function plNaNowo(L){let naj=null;for(const s of[plWgTypu,plWgPola]){const M=new Map(),{nad}=plUloz(L.slice().sort(s),PL.cols,()=>null,(e,g)=>M.set(e,g),PL.rows,PL.rows);if(!naj||nad.length<naj.nad.length)naj={M,nad};if(!nad.length)break}return naj}
/* czy rzecz się zmieści? śruby, notatki, rzeczy z zadań i to, co dokłada się do stosu, zawsze. próba: samo pytanie, bez przekładania */
function plWolne(e,proba){const it=ITEMS[e.id];if(!it||it.type==='money'||e.id==='sruby'||it.type==='note'||it.type==='quest')return true;const L=plBag();
  if(it.type!=='weapon'&&!e.r&&!e.m&&!e.nm&&L.some(q=>q.id===e.id&&!q.r&&!q.m&&!q.nm))return true;
  const M=new Map(L.map(q=>[q,q.g])),n={id:e.id},{nad}=plUloz([...L,n],PL.cols,q=>M.get(q),(q,g)=>M.set(q,g),PL.rows,PL.rows);
  if(!nad.includes(n)&&M.get(n)){if(!proba)for(const q of L)plSet(q,M.get(q));return true}
  const Z=plNaNowo([...L,n]);if(Z.nad.length)return false;if(!proba){for(const q of L)plSet(q,Z.M.get(q));log('Przekładasz rzeczy w plecaku, żeby zrobić miejsce.','l-sys')}return true}
function plPelny(e){if((PL.pt||0)>performance.now())return;PL.pt=performance.now()+1500;sfx('click');floatText(player,'PLECAK PEŁNY','#ff9a6a',1);log(`Plecak pełny. Zostaje: ${dispName(e)}. Zrób miejsce: wyrzuć, rozbierz, użyj albo sprzedaj.`,'l-dmg')}
/* zbieranie w biegu: zwykła broń i pancerz, które już masz, zostają na ziemi (klik w ciało pokaże je w oknie łupu) */
function plZbierz(e,c){const it=ITEMS[e.id];if((it.type==='weapon'||it.type==='armor')&&!e.r&&!e.m&&!e.nm&&!e.up&&player.inv.some(q=>q.id===e.id)){if(!c.zostN){c.zostN=1;log(`Zostawiasz: ${dispName(e)}. Taki sam już masz. Kliknij ciało, jeśli chcesz go wziąć.`,'l-sys')}return false}
  if((PL.pom.get(e)||0)>TIME)return false;if(plWolne(e))return true;PL.pom.set(e,TIME+4);if(!c.plN){c.plN=1;PL.pt=0;plPelny(e)}return false}
function plSort(){const L=plBag(),Z=plNaNowo(L);for(const e of L)plSet(e,Z.M.get(e))}
const plTile=(e,g,o={})=>{const[w,h]=ikSize(e.id),col=e.r?RARITY[e.r].c:ITEMS[e.id].unique?'#f0b54a':ITEMS[e.id].type==='quest'?'#d8c060':'',q=o.q!=null?o.q:plQty(e);
  return`<button type="button" class="plit${o.cls?' '+o.cls:''}" ${o.data||''} style="${g?`left:calc(var(--k)*${g[0]});top:calc(var(--k)*${g[1]});`:''}width:calc(var(--k)*${w});height:calc(var(--k)*${h});${col?`--rc:${col}`:''}" aria-label="${esc(dispName(e))}${q?', '+q:''}${o.cena!=null?', cena '+o.cena+' śrub':''}"><img src="${ikUrl(e.id)}" alt="" draggable="false">${e.up?`<i>${MK[e.up].slice(3)}</i>`:''}${q?`<b>${q}</b>`:''}${o.cena!=null?`<em class="plc">${o.cena}</em>`:''}</button>`};
/* porównanie z tym, co masz na sobie */
function plDiff(e){const it=ITEMS[e.id],o=[];let c=null;const add=(n,a,b,f,rev)=>{const d=Math.round((a-b)*10)/10;if(!d)return;const ok=rev?d<0:d>0;o.push(`<div><span>${n}</span><span class="${ok?'pu':'pd'}">${ok?'▲':'▼'} ${d>0?'+':'−'}${f?f(Math.abs(d)):Math.abs(d)}</span></div>`)};
  if(it.type==='weapon'){c=player.weapon;if(c===e)return'';const A=wstat(e),B=c?wstat(c):ITEMS.piesci,av=w=>(w.dmg[0]+w.dmg[1])/2*(w.burst||1);add('Obrażenia (średnio)',av(A),av(B));add('Koszt ataku',A.ap,B.ap,v=>v+' PA',1);add('Zasięg',A.range,B.range);add('Celność',A.acc||0,B.acc||0,v=>v+'%');add('Krytyk',A.crit||0,B.crit||0,v=>v+'%')}
  else if(it.type==='armor'){const s=armorSlot(e.id);c=s==='kamizelka'?player.armor:player.gear&&player.gear[s];if(c===e)return'';const A=armorStat(e),B=c?armorStat(c):{};add('Pancerz',A.dr||0,B.dr||0);add('Obrona',A.ac||0,B.ac||0);add('Odporność na skażenie',A.rad||0,B.rad||0,v=>v+'%')}
  else return'';
  return`<div class="plcmp"><h3>W porównaniu z: ${c?rarName(c):it.type==='weapon'?'pięści':'nic'}</h3>${o.length?`<div class="kv">${o.join('')}</div>`:'<p class="dim">Bez różnicy w liczbach.</p>'}</div>`}
function plDet(e,acts,extra){if(!e)return'<p class="dim plpust">Najedź na przedmiot albo go stuknij, żeby zobaczyć opis.</p>';const it=ITEMS[e.id],[w,h]=ikSize(e.id);
  return`<div class="pldh"><span class="plimg" style="${e.r?`--rc:${RARITY[e.r].c}`:''}"><img src="${ikUrl(e.id)}" alt="" style="${w>=h*1.5?'width:100%':'height:100%'}"></span><div class="nm">${rarName(e)}</div></div>${acts?`<div class="acts">${acts}</div>`:''}${extra||''}${modalKind==='inv'||acts&&acts.includes('data-act')?rozBox(e):''}${plDiff(e)}${itemInfo(e.id,e)}${e.qty>1?`<div class="kv"><div><span>Masz</span><span>${e.qty} szt.</span></div></div>`:''}`}
function plActs(e){const it=ITEMS[e.id],c=state.mode==='combat';let a='';
  if(it.type==='weapon')a=`<button class="btn primary" data-act="eq">${player.weapon===e?'Schowaj':'Weź do ręki'}${c?' · 1 PA':''}</button>`;
  if(it.type==='armor')a=`<button class="btn primary" data-act="eq">${isWorn(e)?'Zdejmij':'Załóż'}</button>`;
  if(it.type==='use')a=`<button class="btn primary" data-act="use">Użyj${c&&!it.stim?' · 2 PA':''}</button>`;
  if(it.type==='gadget')a='<button class="btn primary" data-act="psy">Użyj · klawisz T</button>';
  if(it.type==='throw')a=`<button class="btn primary" data-act="throw">Rzuć${c?` · ${grenadeAp()} PA`:''}</button>`;
  const q=!c&&rozMozna(e);if(q)a+=`<button class="btn" data-act="roz" ${q.brak?'disabled':''}>Rozbierz${q.R.szt>1?` ${q.R.szt} szt.`:''}</button>`;if(it.type!=='quest'&&it.type!=='gadget')a+='<button class="btn" data-act="drop">Wyrzuć</button>';return a}
function plDrop(e){if(!e||!player.inv.includes(e))return;if(state.mode!=='explore'){log('W walce nie czas na porządki.','l-sys');return}
  const n=e.qty||1,q=Object.assign({},e);delete q.g;let c=corpses.find(c=>c.rzut&&c.x===player.x&&c.y===player.y);if(!c){c={x:player.x,y:player.y,name:'Odłożone rzeczy',kind:'wreck',rzut:1,items:[],facing:1,born:Date.now()};corpses.push(c)}
  c.items.push(q);removeEntry(player.inv,e,n);if(PL.sel===e)PL.sel=null;sfx('land');log(`Odkładasz na ziemię: ${dispName(q)}${n>1&&ITEMS[q.id].type!=='weapon'?' ×'+n:''}. Rzeczy zostają tutaj.`,'l-sys');updateHUD()}
const plZdejmij=e=>{if(!plWorn(e)||ITEMS[e.id].type==='gadget'||plWolne(Object.assign({r:1},e)))return true;PL.pt=0;plPelny(e);bark(player,'Nie mam gdzie tego włożyć.');return false};
function plUse(e){if(!e)return;const t=ITEMS[e.id].type;if((t==='weapon'||t==='armor')&&!plZdejmij(e))return;if(t==='weapon'||t==='armor')equip(e);else if(t==='use')useItem(e);else if(t==='throw'){beginThrow(e);return}else if(t==='gadget'){closeModal();psyFire();return}else return;if(modalKind==='inv')openInv()}
const PL_SIL={helm:'helmOC',plaszcz:'prochowiec',kamizelka:'kamizelka',buty:'glany',weapon:'kbk',rekawice:'rekSkor',gadget:'psychozator'};
pdSlot=function(k){const e=pdCur(k),col=e?pdRarCol(e):null,q=e?plQty(e):'';
  return`<button type="button" class="pdslot s-${k}${e?' full':''}${e&&PL.sel===e?' sel':''}" data-slot="${k}" style="${col?`--rc:${col}`:''}" aria-label="${PD_SLOTS[k]}: ${e?esc(dispName(e)):'puste'}"><span class="pdl">${PD_SLOTS[k]}</span><img src="${ikUrl(e?e.id:PL_SIL[k])}" alt="" draggable="false">${e&&e.up?`<i>${MK[e.up].slice(3)}</i>`:''}${q?`<b>${q}</b>`:''}</button>`};
openInv=function(){
  const inv=player.inv;for(const e of inv.slice())if(ITEMS[e.id]&&ITEMS[e.id].type==='armor'&&e.qty>1&&isWorn(e)){inv.push({id:e.id,qty:e.qty-1});e.qty=1}
  if(PL.sel&&!inv.includes(PL.sel))PL.sel=null;
  const {nad}=plUkladaj(),krat=plBag().filter(e=>e.g),zad=inv.filter(e=>plZad(e)&&!plWorn(e)),bag=[...krat,...nad,...zad],zaj=plZajete(),kaf=(e,g)=>plTile(e,g,{cls:PL.sel===e?'sel':'',data:`data-i="${bag.indexOf(e)}"`});
  // dla dodatków, które pytają o zaznaczoną grupę (czołówka)
  const G=invGroups();const gi=PL.sel?G.findIndex(g=>g.list.includes(PL.sel)):-1;invSel=gi;invSelKey=gi>=0?G[gi].key:null;if(gi>=0)G[gi].rep=PL.sel;
  const old=modal.querySelector('.plscr'),keep=modalKind==='inv'&&old?old.scrollTop:0,w=weaponOf(player);
  const stats=`<div class="pdstats"><div><span>PŻ</span><b>${player.hp}/${player.maxHp}</b></div><div><span>Pancerz</span><b>${drOf(player)}</b></div><div><span>Obrażenia</span><b>${w.dmg?w.dmg[0]+'–'+w.dmg[1]:'—'}${w.burst?' ×'+w.burst:''}</b></div><div><span>Obrona</span><b>${defense(player)}</b></div><div><span>Skażenie</span><b>${Math.round(player.rad||0)}</b></div><div><span>Odp. na skaż.</span><b>${gearRad()}%</b></div></div>`;
  openModal('inv',sheet('Ekwipunek',`<div class="pdwrap pl">
    <div class="pdchar"><h3>${esc(player.name)} <span class="dim">· poziom ${player.level}</span></h3>
      <div class="pdbody"><div class="pdcol">${['helm','kamizelka','buty'].map(k=>pdSlot(k)).join('')}</div>
        <div class="pdfig"><canvas id="pdCv" width="200" height="300"></canvas></div>
        <div class="pdcol">${['plaszcz','rekawice','gadget'].map(k=>pdSlot(k)).join('')}</div></div>${pdSlot('weapon')}${stats}</div>
    <div class="plbag"><div class="plhd"><h3>Plecak <span class="plile${zaj>=PL.cols*PL.rows-6?' pelno':''}">${zaj}/${PL.cols*PL.rows}</span></h3><button class="btn sm" data-sort>Ułóż</button></div><div class="plscr"><div class="plgrid" style="--r:${PL.rows}">${krat.map(e=>kaf(e,e.g)).join('')}</div></div>
      ${nad.length?`<div class="plrz nad"><h3>Nie mieści się (${nad.length}). Wyrzuć albo sprzedaj</h3><div class="plrow">${nad.map(e=>kaf(e,null)).join('')}</div></div>`:''}<div class="plrz"><h3>Rzeczy z zadań${zad.length?` (${zad.length})`:''}</h3><div class="plrow">${zad.map(e=>kaf(e,null)).join('')||'<span class="dim">Nie zajmują miejsca w plecaku.</span>'}</div></div>${plwHTML(0)}</div>
    <div class="plside"><div class="idet pddet">${plDet(PL.sel,PL.sel&&plActs(PL.sel))}</div></div></div>`,`<span class="hmeta">${ikImg('sruby',20)} <b>${player.sruby}</b></span>`));
  modal.querySelector('.sheet').classList.add('wide');const scr=modal.querySelector('.plscr'),grid=modal.querySelector('.plgrid'),det=modal.querySelector('.pddet');if(keep)scr.scrollTop=keep;
  try{pdFigure($('#pdCv'))}catch(err){}
  const cell=()=>grid.clientWidth/PL.cols,ofEl=el=>el.dataset.slot?pdCur(el.dataset.slot):bag[+el.dataset.i];
  const bind=e=>{det.querySelectorAll('[data-act]').forEach(b=>b.onclick=()=>{const k=b.dataset.act;if(!e||!player.inv.includes(e))return;if(k==='drop'){plDrop(e);openInv()}else if(k==='roz'){if(rozCenne(e)&&!b._y){b._y=1;b.textContent='Na pewno rozebrać?';b.classList.add('primary');sfx('click');return}if(rozbierz18(e))openInv()}else plUse(e)})};bind(PL.sel);
  const show=e=>{if(!e&&!PL.sel)return;PL.hov=e;det.scrollTop=0;det.innerHTML=plDet(e||PL.sel,(e||PL.sel)&&plActs(e||PL.sel));bind(e||PL.sel)};
  modal.querySelector('[data-sort]').onclick=()=>{sfx('build');plSort();openInv()};
  const drop=(e,ev)=>{const R=grid.getBoundingClientRect(),c=cell(),[iw,ih]=ikSize(e.id),el=document.elementFromPoint(ev.clientX,ev.clientY),sl=el&&el.closest&&el.closest('.pdslot');
    if(sl){if(pdFits(sl.dataset.slot,e)){if(!plWorn(e))equip(e);sfx('reload')}else{sfx('click');bark(player,'To tu nie pasuje.')}return}
    if(ev.clientX<R.left||ev.clientX>R.right||ev.clientY<R.top-10||ev.clientY>R.bottom+60){return}
    if(plWorn(e)){if(ITEMS[e.id].type==='gadget'||!plZdejmij(e))return;equip(e);if(plWorn(e))return}
    const x=clamp(Math.round((ev.clientX-R.left)/c-iw/2),0,PL.cols-iw),y=clamp(Math.round((ev.clientY-R.top)/c-ih/2),0,PL.rows-ih);
    if(plZad(e))return;plMove(e,x,y);sfx('pick')};
  const all=[...modal.querySelectorAll('.plit,.pdslot.full')];
  all.forEach(el=>{const e=ofEl(el);if(!e)return;
    el.addEventListener('pointerenter',ev=>{if(ev.pointerType==='mouse'&&!PL.drag)show(e)});el.addEventListener('pointerleave',ev=>{if(ev.pointerType==='mouse'&&!PL.drag)show(null)});
    el.addEventListener('focus',()=>{if(el.matches(':focus-visible'))show(e)});
    el.addEventListener('contextmenu',ev=>{ev.preventDefault();if(ev.pointerType!=='touch')plUse(e)});
    el.addEventListener('dblclick',()=>plUse(e));
    el.addEventListener('pointerdown',ev=>{if(ev.pointerType!=='mouse'||ev.button)return;PL.drag={e,el,x:ev.clientX,y:ev.clientY,on:false};
      const mv=m=>{const d=PL.drag;if(!d)return;if(!d.on&&Math.hypot(m.clientX-d.x,m.clientY-d.y)>5){d.on=true;el.classList.add('drag');const[w,h]=ikSize(e.id),c=cell();d.gh=document.createElement('img');d.gh.className='plghost';d.gh.src=ikUrl(e.id);d.gh.style.width=w*c+'px';d.gh.style.height=h*c+'px';document.body.appendChild(d.gh);modal.querySelectorAll('.pdslot').forEach(s=>s.classList.toggle('fit',pdFits(s.dataset.slot,e)))}
          if(d.on){d.gh.style.left=m.clientX+'px';d.gh.style.top=m.clientY+'px'}},
        up=u=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);const d=PL.drag;PL.drag=null;if(!d||!d.on)return;d.gh.remove();d.moved=1;PL.sup=performance.now();if(u.type==='pointerup')drop(e,u);if(modalKind==='inv')openInv()};
      addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up)});
    el.addEventListener('click',ev=>{if(performance.now()-(PL.sup||0)<250)return;ev.stopPropagation();if(PL.sel===e&&ev.pointerType!=='mouse'){return}PL.sel=e;sfx('ui');modal.querySelectorAll('.plit.sel,.pdslot.sel').forEach(q=>q.classList.remove('sel'));el.classList.add('sel');openInvSel(e,det,bind)})});
  // puste gniazdo albo puste pole przy zaznaczonej rzeczy: załóż / przełóż
  modal.querySelectorAll('.pdslot:not(.full)').forEach(s=>s.onclick=()=>{if(PL.sel&&pdFits(s.dataset.slot,PL.sel)&&!plWorn(PL.sel))plUse(PL.sel)});
  grid.addEventListener('click',ev=>{if(ev.target!==grid||!PL.sel||plWorn(PL.sel)||performance.now()-(PL.sup||0)<250)return;if(plZad(PL.sel))return;const R=grid.getBoundingClientRect(),c=cell(),[iw,ih]=ikSize(PL.sel.id);plMove(PL.sel,clamp(Math.floor((ev.clientX-R.left)/c),0,PL.cols-iw),clamp(Math.floor((ev.clientY-R.top)/c),0,PL.rows-ih));sfx('pick');openInv()});
};
/* zaznaczenie bez przebudowy okna; czołówka dokleja swoje przyciski tylko przy pełnym otwarciu */
function openInvSel(e,det,bind){if(e.id==='czolowka'){openInv();return}det.innerHTML=plDet(e,plActs(e));bind(e);plOdslon(det)}
/* wąski ekran: opis leży na dole okna, więc przewijamy tak, żeby stuknięta rzecz była nad nim */
function plOdslon(det){if(innerWidth>980||innerHeight<=520&&innerWidth>640)return;const b=modal.querySelector('.sbody'),s=modal.querySelector('.plit.sel');if(innerWidth>640){det.scrollIntoView({block:'nearest'});return}if(!b||!s)return;const d=s.getBoundingClientRect().bottom+8-det.getBoundingClientRect().top;if(d>0)b.scrollTop+=d}
/* przełożenie: rzeczy, które tam leżały, szukają nowego miejsca (najpierw tam, skąd zabierasz) */
function plMove(e,x,y){const[w,h]=ikSize(e.id),B=plBag(),L=B.filter(q=>q!==e),old=e.g,was=new Map(B.map(q=>[q,q.g]));const hit=L.filter(q=>{if(!q.g)return false;const[a,b]=ikSize(q.id);return q.g[0]<x+w&&q.g[0]+a>x&&q.g[1]<y+h&&q.g[1]+b>y});e.g=[x,y];for(const q of hit)delete q.g;if(hit.length===1&&old)hit[0].g=old.slice();
  plUloz([e,...L.filter(q=>!hit.includes(q)&&q.g),...hit,...L.filter(q=>!hit.includes(q)&&!q.g)],PL.cols,q=>q.g,plSet,PL.rows,PL.rows);
  if(!e.g||hit.some(q=>!q.g)){for(const[q,g]of was)plSet(q,g);sfx('click');bark(player,'Tu się nie zmieści.')}}

/* ---------- łup: kratka, klik bierze ---------- */
showLoot=function(title,items,uwaga){
  const cols=innerWidth<520?8:10,pos=new Map(),{rows}=plUloz(items,cols,e=>pos.get(e),(e,g)=>pos.set(e,g),4);plUkladaj();const zaj=plZajete();
  openModal('loot',sheet(title,items.length?`<div class="plloot"><div class="plscr"><div class="plgrid" style="--r:${rows};--c:${cols}">${items.map((e,i)=>plTile(e,pos.get(e),{cls:plWolne(e,1)?'':'nie',data:`data-t="${i}"`})).join('')}</div></div><div class="plside"><div class="idet">${plDet(null)}</div></div></div><p class="pluw${uwaga?' zle':''}">${uwaga||'Klik bierze jedną rzecz.'} Plecak: ${zaj}/${PL.cols*PL.rows}</p><div class="rowb"><button class="btn primary" data-all data-focus>${items.length>1?'Weź wszystko':'Weź'}</button><button class="btn" data-plec>Otwórz plecak</button></div>`:'<p class="dim">Nic tu nie ma.</p>'));
  const det=modal.querySelector('.idet'),zostaje=n=>n?`Plecak pełny. ${n===1?'Zostaje 1 rzecz':(n%10>1&&n%10<5&&(n%100<12||n%100>14)?'Zostają ':'Zostaje ')+n+' rzeczy'}.`:'';
  modal.querySelectorAll('[data-t]').forEach(b=>{const i=+b.dataset.t,e=items[i],show=()=>{det.scrollTop=0;det.innerHTML=plDet(e,'',plWolne(e,1)?'':'<p class="pd">Nie zmieści się w plecaku.</p>')};b.addEventListener('pointerenter',show);b.addEventListener('focus',show);
    b.onclick=()=>{const j=items.indexOf(e);if(j<0)return;const note=ITEMS[e.id].type==='note'?e.id:null;if(!plWolne(e,1)){sfx('click');showLoot(title,items,'Plecak pełny. Ta rzecz się nie zmieści.');return}takeLoot(items,j);if(note)openNote(note,()=>showLoot(title,items));else if(items.length)showLoot(title,items);else closeModal()}});
  const pl=modal.querySelector('[data-plec]');if(pl)pl.onclick=()=>{sfx('ui');openInv()};
  const all=modal.querySelector('[data-all]');if(all)all.onclick=()=>{const notes=[];for(let i=0;i<items.length;){const e=items[i],n=items.length;takeLoot(items,i);if(items.length<n){if(ITEMS[e.id].type==='note')notes.push(e.id)}else i++}if(items.length&&!notes.length){showLoot(title,items,zostaje(items.length));return}closeModal();noteQueue(notes)};
};

/* ---------- handel: dwie kratki, dwuklik albo przycisk ---------- */
{const _tr=openTrade;openTrade=function(which){which=which||'mietek';
  try{if(repV(which==='rzesa'?'rzesa':'zajezdnia')<=-40&&(which==='rzesa'||!skTu()))return _tr.apply(this,arguments)}catch(e){}
  const STOCK=which==='rzesa'?TRADER2:TRADER,title=which==='rzesa'?'Matka Rzęsa — wymiana':skTu()?skTu().name+' — handel':mietekGone()?'Hela — lada po Mietku':'Mietek Złomiarz — handel';
  const pack=id=>ITEMS[id].type==='ammo'?6:1,num1=e=>Math.min(pack(e.id),e.qty||1),bP=e=>Math.ceil(buyPrice(e.id,which)*num1(e)*rarMult(e)),sP=e=>sellPrice(e.id)*num1(e)*(1+(e.up||0)*.5)*rarMult(e)*repSellMult(which)|0;
  const cols=innerWidth<520?8:9,mk=(gr,price)=>{const pos=new Map(),L=shopSort(gr,price).map(g=>g.e),{rows}=plUloz(L,cols,e=>pos.get(e),(e,g)=>pos.set(e,g),8);return{gr,pos,L,rows}};
  const A=mk(shopGroup(STOCK.filter(e=>ITEMS[e.id])),g=>bP(g.e)/num1(g.e)),B=mk(shopGroup(player.inv.filter(e=>ITEMS[e.id]&&ITEMS[e.id].price&&!plWorn(e)),plWorn),g=>sP(g.e)/num1(g.e));
  const n=(X,e)=>{const g=X.gr.find(g=>g.e===e);return g?g.n:1};
  const gridH=(X,s)=>`<div class="plscr"><div class="plgrid" style="--r:${X.rows};--c:${cols}">${X.L.map((e,i)=>plTile(e,X.pos.get(e),{q:n(X,e)>1?n(X,e):'',cena:(k=>(k>1?`<u>${k} za </u>`:'')+(s==='b'?bP(e):sP(e)))(num1(e)),cls:'zc '+(s==='b'&&player.sruby<bP(e)?'drogo':s==='b'?'kup':'spr')+(s==='s'&&plWorn(e)?' uzyw':''),data:`data-${s}="${i}"`})).join('')}</div></div>`;
  plUkladaj();const keep=modalKind==='trade'?[...modal.querySelectorAll('.plscr')].map(q=>q.scrollTop):[];
  openModal('trade',sheet(title,`<div class="shsort"><span class="dim">Sortuj:</span>${[['val','Wartość'],['rar','Rzadkość'],['cat','Kategorie'],['nm','Nazwa']].map(([k,t])=>`<button class="btn sm${SHOP_SORT.k===k?' primary':''}" data-sort="${k}">${t}</button>`).join('')}</div>
    <div class="pltr"><div class="col"><h3>Kupujesz <span class="dim">· cena na przedmiocie</span></h3>${gridH(A,'b')||''}</div><div class="col"><h3>Sprzedajesz <span class="dim">· tyle dostaniesz</span></h3>${gridH(B,'s')}</div><div class="plside"><div class="idet"></div></div></div>
    <p class="dim" style="margin:10px 0 0;font-size:12px">Dwuklik kupuje albo sprzedaje od razu. Cena w śrubach za sztukę, amunicja po 6. Plecak: ${plZajete()}/${PL.cols*PL.rows}. Ceny zależą od GADKI i reputacji (${repShort(which==='rzesa'?'rzesa':'zajezdnia')}).</p>`,`<span class="hmeta">${ikImg('sruby',20)} <b>${player.sruby}</b></span>`));
  modal.querySelector('.sheet').classList.add('wide');modal.querySelectorAll('.plscr').forEach((q,i)=>{q.scrollTop=keep[i]||0});const det=modal.querySelector('.idet');
  const buy=e=>{const k=num1(e),pr=bP(e);if(player.sruby<pr){sfx('click');log('Za mało śrub.','l-sys');return}if(!plWolne(e)){PL.pt=0;plPelny(e);PL.tr=['b',e];openTrade(which);return}player.sruby-=pr;addItem(player.inv,e.id,k,e.mag,e.up,e);e.qty-=k;if(!(e.qty>0))STOCK.splice(STOCK.indexOf(e),1);sfx('pick');log(`Kupujesz: ${dispName(e)}${k>1?' ×'+k:''} za ${pr} śrub.`,'l-good');PL.tr=['b',e];updateHUD();openTrade(which)};
  const sell=e=>{if(!player.inv.includes(e))return;const k=num1(e),pr=sP(e);player.sruby+=pr;const t=STOCK.find(x=>x.id===e.id&&ITEMS[e.id].type!=='weapon'&&!x.r&&!x.m&&!x.nm&&!e.r&&!e.m&&!e.nm);if(t)t.qty+=k;else STOCK.push(Object.assign({id:e.id,qty:k,mag:e.mag||0,up:e.up||0},itemExtra(e)));removeEntry(player.inv,e,k);sfx('pick');log(`Sprzedajesz: ${dispName(e)}${k>1?' ×'+k:''} za ${pr} śrub.`,'l-good');PL.tr=['s',e];updateHUD();openTrade(which)};
  const show=(s,e)=>{const p=s==='b'?bP(e):sP(e),k=num1(e),bm=s==='b'&&!plWolne(e,1);det.scrollTop=0;det.innerHTML=plDet(e,`<button class="btn primary" data-go ${s==='b'&&(player.sruby<p||bm)?'disabled':''}>${s==='b'?'Kup':'Sprzedaj'}${k>1?` ${k} szt.`:''} · ${p} śr.</button>`,s==='s'&&plWorn(e)?'<p class="dim">Masz to teraz na sobie.</p>':bm?'<p class="pd">Nie zmieści się w plecaku.</p>':s==='b'&&player.sruby<p?`<p class="pd">Brakuje ci ${p-player.sruby} śrub.</p>`:'');det.querySelector('[data-go]').onclick=()=>s==='b'?buy(e):sell(e)};
  const pr=PL.tr;PL.tr=null;if(pr&&(pr[0]==='b'?A:B).L.includes(pr[1])){PL.trs=pr;show(...pr)}else{PL.trs=null;det.innerHTML=plDet(null)}
  for(const[s,X]of[['b',A],['s',B]])modal.querySelectorAll(`[data-${s}]`).forEach(b=>{const e=X.L[+b.dataset[s]];b.addEventListener('pointerenter',ev=>{if(ev.pointerType==='mouse')show(s,e)});b.addEventListener('pointerleave',ev=>{if(ev.pointerType==='mouse'&&PL.trs)show(...PL.trs)});b.onclick=()=>{PL.trs=[s,e];modal.querySelectorAll('.plit.sel').forEach(q=>q.classList.remove('sel'));b.classList.add('sel');show(s,e)};b.ondblclick=()=>s==='b'?buy(e):sell(e)});
  modal.querySelectorAll('[data-sort]').forEach(b=>b.onclick=()=>{SHOP_SORT.k=b.dataset.sort;try{localStorage.setItem('zr-shop-sort',SHOP_SORT.k)}catch(e){}sfx('ui');openTrade(which)})}}

/* ---------- ikony w pozostałych oknach i na pasku broni ---------- */
{const _wb=openWorkbench;openWorkbench=function(){const r=_wb.apply(this,arguments);try{const put=(b,id)=>{const nm=b.closest('.trow').querySelector('.nm');if(nm&&!nm.previousElementSibling)nm.insertAdjacentHTML('beforebegin',ikImg(id,36))};
  const ws=player.inv.filter(e=>ITEMS[e.id].type==='weapon'),c=modal.querySelectorAll('.trade .col');if(c[0])[...c[0].querySelectorAll('.trow .nm')].forEach((n,i)=>{if(ws[i])n.insertAdjacentHTML('beforebegin',ikImg(ws[i].id,40))});modal.querySelectorAll('[data-c]').forEach(b=>put(b,RECIPES[+b.dataset.c].id))}catch(e){}return r}}
{const _oj=openJournal;openJournal=function(){const r=_oj.apply(this,arguments);try{modal.querySelectorAll('.irow[data-n]').forEach(b=>{b.style.alignItems='center';b.style.justifyContent='flex-start';b.insertAdjacentHTML('afterbegin',ikImg(b.dataset.n,28));const q=b.querySelector('.iq');if(q)q.style.marginLeft='auto'})}catch(e){}return r}}
{const w=$('#wname');if(w){w.insertAdjacentHTML('beforebegin','<img id="wIk" class="ik" alt="">');let last='';const _u=updateHUD;updateHUD=function(){const r=_u.apply(this,arguments);try{const id=player&&player.weapon?player.weapon.id:'piesci';if(id!==last){last=id;$('#wIk').src=ikUrl(id)}}catch(e){}return r}}}
document.head.insertAdjacentHTML('beforeend',`<style>
#modal .pdwrap.pl{grid-template-columns:300px minmax(0,1fr) minmax(230px,280px);gap:18px}
/* okna z kratką stoją w miejscu: opis przedmiotu przewija się w swojej ramce i nie zmienia rozmiaru okna */
#modal:has(.pl,.pltr,.plloot){position:fixed;inset:0;z-index:80}
.plside{position:relative;min-width:0;min-height:300px;align-self:stretch}.plside>.idet{position:absolute;inset:0;overflow-y:auto;overscroll-behavior:contain;scrollbar-gutter:stable;scrollbar-width:thin;scrollbar-color:#6b5238 transparent;padding-right:4px}
.plhd .plile{margin-left:6px;color:#c8b890;letter-spacing:.02em}.plhd .plile.pelno{color:#ff9a6a}
.plrz{margin-top:10px}.plrz h3{margin:0 0 5px!important;font:600 10.5px/1 var(--f-mono)!important}.plrow{display:flex;gap:5px;height:42px;align-items:center;overflow-x:auto;overflow-y:hidden;scrollbar-width:thin;scrollbar-color:#6b5238 transparent}.plrow .plit{position:relative;flex:none;width:36px!important;height:36px!important}.plrow .dim{font-size:12px}
.plrz.nad h3{color:#ff9a6a!important}.plrz.nad .plrow{background:rgba(160,50,30,.16);box-shadow:inset 0 0 0 1px rgba(224,85,58,.5);padding:0 4px}
.pluw{margin:10px 0 0;font-size:12.5px;color:var(--dim)}.pluw.zle{color:#ff9a6a}.plit.nie img{filter:grayscale(.7) brightness(.65)}.plit.nie{--rc:#a03020}
.plc{position:absolute;left:1px;right:1px;bottom:1px;padding:2px 1px;font:700 11px/1 var(--f-mono);font-style:normal;text-align:center;white-space:nowrap;background:rgba(8,5,3,.84);color:#ffd98a;pointer-events:none;overflow:hidden}.plc u{text-decoration:none;font-weight:500;font-size:9px;opacity:.85}.plit.spr .plc{color:#a8e08a}.plit.drogo .plc{color:#ff8a6a}
@container (max-width:310px){.plc{font-size:9px}.plc u{display:none}}.plit.zc{padding-bottom:14px}.plit.zc b{right:2px;top:2px;bottom:auto}.plit.zc.uzyw::after{bottom:16px}
.plgrid{--c:10;--k:calc(100cqw/var(--c));position:relative;width:100%;height:calc(var(--k)*var(--r));background-color:#0f0b08;background-image:linear-gradient(rgba(150,112,70,.2) 1px,transparent 1px),linear-gradient(90deg,rgba(150,112,70,.2) 1px,transparent 1px);background-size:var(--k) var(--k);box-shadow:inset 0 0 0 1px rgba(150,112,70,.35),inset 0 0 40px rgba(0,0,0,.6)}
.plscr{container-type:inline-size;max-height:min(62vh,520px);overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#6b5238 transparent;border:1px solid var(--line-2)}
.plhd{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}.plhd h3{margin:0;font:600 11px/1 var(--f-mono);letter-spacing:.13em;text-transform:uppercase;color:var(--dim)}
.plit{position:absolute;padding:3px;border:0;margin:0;background:linear-gradient(160deg,color-mix(in srgb,var(--rc,#8a7a5a) 26%,rgba(28,21,15,.92)),rgba(16,12,9,.92));box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--rc,#7a6446) 75%,transparent);cursor:grab;color:var(--fg);touch-action:pan-y;display:grid;place-items:center}
.plit img,.pdslot img{width:100%;height:100%;object-fit:contain;min-width:0;min-height:0;filter:drop-shadow(0 2px 2px rgba(0,0,0,.6));pointer-events:none}
.plit:hover,.plit:focus-visible{background:linear-gradient(160deg,color-mix(in srgb,var(--rc,#c8a060) 46%,rgba(40,30,20,.95)),rgba(24,18,12,.95));z-index:2}
.plit.sel,.pdslot.sel{outline:2px solid var(--accent);outline-offset:-1px;z-index:3}.plit.drag{opacity:.25}
.plit b,.pdslot b{position:absolute;right:3px;bottom:2px;font:600 11px/1 var(--f-mono);color:#fff;text-shadow:0 0 3px #000,0 1px 2px #000,0 0 5px #000}
.plit i,.pdslot i{position:absolute;left:2px;top:2px;font:700 9px/1 var(--f-mono);font-style:normal;color:#1b1209;background:var(--accent);padding:1px 3px;border-radius:2px}
.plit.drogo img{filter:grayscale(.8) brightness(.7)}.plit.drogo{--rc:#a03020}.plit.uzyw::after{content:"na sobie";position:absolute;left:2px;bottom:2px;font:600 8.5px/1 var(--f-mono);color:#1b1209;background:var(--accent);padding:1px 3px}
.plghost{position:fixed;z-index:999;transform:translate(-50%,-50%);pointer-events:none;object-fit:contain;filter:drop-shadow(0 8px 10px rgba(0,0,0,.7))}
.pl .pdbody{grid-template-columns:78px minmax(0,1fr) 78px!important}.pl .pdslot{box-sizing:border-box;min-width:0}.pl .pdbody .pdfig canvas{width:124px;height:186px}.pl .pdbody .pdfig{min-height:190px}
.pl .pdslot{min-height:0;height:78px;padding:14px 5px 5px;display:grid;place-items:center;color:var(--fg);width:100%}.pl .pdslot.s-weapon{height:74px;margin-top:8px;padding:12px 10px 6px}.pl .pdslot:not(.full) img{opacity:.13;filter:grayscale(1)}
.pl .pdcol{gap:8px}.pl .pdslot b{right:5px;bottom:4px}.pl .pdslot i{left:auto;right:3px;top:3px}
.pldh{display:flex;gap:12px;align-items:center;margin-bottom:8px}.pldh .nm{margin:0!important;font-size:20px!important;min-width:0}.plimg{width:72px;height:72px;flex:none;display:grid;place-items:center;padding:5px;background:radial-gradient(closest-side,color-mix(in srgb,var(--rc,#8a7a5a) 38%,transparent),transparent),#130e0a;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--rc,#7a6446) 70%,transparent)}.plimg img{max-width:100%;max-height:100%;object-fit:contain}
.plcmp{margin:10px 0 0;padding:8px 10px;background:rgba(0,0,0,.25);border-left:2px solid var(--line-2)}.plcmp h3{margin:0 0 6px!important;letter-spacing:.06em!important;text-transform:none!important}.plcmp .kv{margin:0}.plcmp p{margin:0!important}.pu{color:#8fcb72!important}.pd{color:#e8735a!important}.pl .idet .acts,.pltr .idet .acts{margin:0 0 10px}.pl .idet .kv,.pltr .idet .kv,.plloot .idet .kv{grid-template-columns:1fr;gap:0;font-size:12.5px}.pl .idet .kv>div,.pltr .idet .kv>div,.plloot .idet .kv>div{padding:3px 0}.pl .idet p,.pltr .idet p,.plloot .idet p{font-size:12.5px;line-height:1.45;margin:8px 0}
.plloot{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:16px}.pltr .plscr{height:min(56vh,460px);max-height:none}.plloot .plscr{align-self:start}
.pltr{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr) minmax(210px,260px);gap:16px}.shsort{display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin:0 0 10px}
.trow .ik{margin:-3px 0}#weap .wl{position:relative}#wIk{position:absolute;right:0;top:-5px;height:24px;width:92px;object-position:right center}
@media (max-width:980px){#modal .pdwrap.pl{grid-template-columns:270px minmax(0,1fr)}#modal .pdwrap.pl .plside{grid-column:1/-1;min-height:190px}.pltr{grid-template-columns:1fr 1fr}.pltr .plside{grid-column:1/-1;min-height:190px}.pltr .plscr{height:min(44vh,400px)}.pl .plside .idet,.pltr .plside .idet{border-left:0;padding:10px 4px 0 0;border-top:1px solid var(--line)}}
@media (max-width:640px){#modal .pdwrap.pl{grid-template-columns:1fr;gap:12px}.pl .plscr{max-height:none}.pltr,.plloot{grid-template-columns:1fr}.pltr .plscr,.plloot .plscr{height:auto;max-height:30vh}#modal .plside{position:sticky;bottom:-16px;min-height:0!important;z-index:5;margin:0 -4px;grid-column:auto!important}#modal .plside:has(.plpust){display:none}.plside>.idet{position:static;background:#1b1410;border-left:0!important;border-top:1px solid var(--accent)!important;padding:10px 4px 16px!important;max-height:32vh}.plimg{width:52px;height:52px}
.pl .pdbody .pdfig canvas{width:96px;height:144px}.pl .pdbody .pdfig{min-height:150px}.pl .pdslot{height:58px}.pl .pdslot.s-weapon{height:58px}}
@media (max-height:520px) and (min-width:641px){#modal .pdwrap.pl{grid-template-columns:216px minmax(0,1fr) 204px;gap:12px}.pltr{grid-template-columns:minmax(0,1fr) minmax(0,1fr) 196px;gap:12px}.pltr .plscr{height:calc(100dvh - 176px);min-height:150px}.plscr{max-height:none}#modal .plside{grid-column:auto!important;min-height:0!important}#modal .plside>.idet{position:sticky;top:0;inset:auto;max-height:calc(100dvh - 92px);border-top:0;border-left:1px solid var(--line);padding:0 4px 0 12px}.plimg{width:48px;height:48px}.pldh .nm{font-size:16px!important}
.pl .pdbody{grid-template-columns:54px minmax(0,1fr) 54px!important}.pl .pdbody .pdfig canvas{width:66px;height:99px}.pl .pdbody .pdfig{min-height:104px}.pl .pdslot{height:54px;padding:12px 3px 3px}.pl .pdslot .pdl{font-size:7px;letter-spacing:.02em}.pl .pdslot.s-weapon{height:52px}}
@media (max-width:640px),(max-height:520px){#modal:has(.pl,.pltr,.plloot){padding:6px}#modal:has(.pl,.pltr,.plloot) .sheet{max-height:calc(100dvh - 12px)}}
</style>`);
