/* ===== 99zx: twoja skrzynia w Zajezdni (od v119) =====
   Skrzynia (rzecz na mapie typu 'skrT') stoi w hali tramwajowej, zaraz za wejściem od placu. Każdy gracz ma w niej swoje rzeczy, także online.
   Zawartość: player.skr (lista jak player.inv), w zapisie D.P.skr. Nie wchodzi do Q ani do containers, więc nikt inny jej nie widzi i nie zabierze.
   Śmierć, rabunek i nowy dzień jej nie ruszają. Rozmiar: SKR19.cols × SKR19.rows. Przedmiot przenosi się cały (ten sam obiekt), żeby niczego nie zgubić.
   Nie przyjmuje rzeczy z zadań i notatek: one i tak nie zajmują miejsca w plecaku. */
const SKR19={cols:10,rows:20,xy:[[17,27],[17,28],[14,28],[13,28],[20,30],[20,31]],at:null,zm:0,sel:null};
Object.assign(PROPDEF,{skrT:{block:1,u3:1}});
const skr19=()=>player?(player.skr||(player.skr=[])):[];
/* miejsce na mapie: pierwsze wolne z listy; wieżyczka ze starego zapisu przesuwa skrzynię, a nie odwrotnie */
function skrPostaw(){if(SKR19.at){const i=idx(SKR19.at.x,SKR19.at.y);if(props[i]&&props[i].type==='skrT')props[i]=null;SKR19.at=null}
  for(const[x,y]of SKR19.xy){const i=idx(x,y);if(walls[i]||props[i]||containers[i]||actors.some(a=>a.x===x&&a.y===y&&!a.gone&&(isStruct(a)||a.kind==='npc')))continue;
    props[i]=Object.assign({type:'skrT',seed:(x*73856093^y*19349663)>>>0,v:0},PROPDEF.skrT);SKR19.at={x,y};
    for(const a of actors)if(a.x===x&&a.y===y&&a.alive&&!a.gone){const s=freeNear(x,y,3);if(s){a.x=a.px=s.x;a.y=a.py=s.y;a.path=[]}}return}}
{const _b=buildWorld;buildWorld=function(){SKR19.at=null;const r=_b.apply(this,arguments);try{skrPostaw()}catch(e){console.warn('skrzynia',e)}return r}}
/* zapis: tylko znane przedmioty, najwyżej tyle, ile jest pól */
const czysc19=L=>{try{return(Array.isArray(L)?clean12(L.slice(0,400),0,40):[]).map(item12).filter(e=>e&&!['quest','note','money'].includes(ITEMS[e.id].type)).map(e=>{e.qty=e.qty||1;return e})}catch(e){return[]}};
function dop119(d){try{if(d&&d.P&&player){d.P.skr=skr19();if(typeof plv18==='function')d.P.plv=plv18()}}catch(e){}return d}
{const _s=serialize;serialize=function(){return dop119(_s.apply(this,arguments))}}
{const _a=applySave;applySave=function(D){const L=czysc19(D&&D.P&&D.P.skr),r=_a.apply(this,arguments);if(player)player.skr=L;SKR19.sel=null;SKR19.zm=0;try{const a=SKR19.at;if(!a||actors.some(q=>q.x===a.x&&q.y===a.y&&!q.gone&&(q===player||isStruct(q))))skrPostaw()}catch(e){console.warn('skrzynia',e)}return r}}

/* ---------- przekładanie ---------- */
const skrLuzem=e=>ITEMS[e.id].type!=='weapon'&&!e.r&&!e.m&&!e.nm&&!e.up,skrMozna=e=>!!ITEMS[e.id]&&!plWorn(e)&&!['quest','note','money'].includes(ITEMS[e.id].type);
const skrUloz=(L,set)=>plUloz(L,SKR19.cols,e=>e.g,set||plSet,SKR19.rows,SKR19.rows);
const skrStos=(L,e)=>skrLuzem(e)&&L.find(q=>q!==e&&q.id===e.id&&skrLuzem(q));
function skrWolne(e){const S=skr19();if(skrStos(S,e))return true;const M=new Map(S.map(q=>[q,q.g])),n={id:e.id};if(!plUloz([...S,n],SKR19.cols,q=>M.get(q),(q,g)=>M.set(q,g),SKR19.rows,SKR19.rows).nad.length)return true;
  const Z=skrOdNowa([...S,n]);if(!Z)return false;for(const q of S)plSet(q,Z.get(q));return true}
function skrOdNowa(L){for(const s of[plWgTypu,plWgPola]){const M=new Map();if(!plUloz(L.slice().sort(s),SKR19.cols,()=>null,(e,g)=>M.set(e,g),SKR19.rows,SKR19.rows).nad.length)return M}return null}
/* n sztuk rzeczy e z listy A do listy B; cała rzecz idzie jako ten sam obiekt */
function skrRuch(A,B,e,n){const s=skrStos(B,e);if(n<(e.qty||1)){e.qty-=n;if(s){s.qty+=n;return s}const q=Object.assign({},e,{qty:n});delete q.g;B.push(q);return q}
  A.splice(A.indexOf(e),1);delete e.g;if(s){s.qty+=e.qty||1;return s}B.push(e);return e}
function skrDaj(e,n,cicho){const I=player.inv;if(state.mode!=='explore'||!I.includes(e)||!skrMozna(e))return false;n=clamp(n||e.qty||1,1,e.qty||1);if(!skrWolne(e)){if(!cicho){sfx('click');log('Skrzynia jest pełna.','l-sys')}return false}
  const q=skrRuch(I,skr19(),e,n);skrUloz(skr19());if(PL.sel===e&&!I.includes(e))PL.sel=null;SKR19.zm=1;SKR19.sel=q;if(!cicho){sfx('land');log(`Odkładasz do skrzyni: ${dispName(q)}${n>1?' ×'+n:''}.`,'l-sys')}return true}
function skrBierz(e,n){const S=skr19();if(state.mode!=='explore'||!S.includes(e))return false;n=clamp(n||e.qty||1,1,e.qty||1);if(!plWolne(e)){PL.pt=0;plPelny(e);return false}
  const q=skrRuch(S,player.inv,e,n);plUkladaj();SKR19.zm=1;SKR19.sel=q;sfx('pick');log(`Bierzesz ze skrzyni: ${dispName(q)}${n>1?' ×'+n:''}.`,'l-good');return true}
const skrPola=()=>skr19().reduce((s,e)=>s+plPole(e),0);

/* ---------- okno ---------- */
function openSkr(uwaga){if(!player||!player.alive||state.mode!=='explore')return;const S=skr19(),inv=player.inv;
  for(const e of inv.slice())if(ITEMS[e.id]&&ITEMS[e.id].type==='armor'&&e.qty>1&&isWorn(e)){inv.push({id:e.id,qty:e.qty-1});e.qty=1}
  const nad=skrUloz(S).nad;plUkladaj();const B=inv.filter(skrMozna),keep=modalKind==='skr'?[...modal.querySelectorAll('.plscr')].map(q=>q.scrollTop):[],mat=B.filter(e=>ITEMS[e.id].type==='mat');
  const poza=B.filter(e=>!e.g),rowsP=PL.rows,kr=(L,s,rows,sort)=>`<div class="plscr"><div class="plgrid" style="--r:${rows};--c:10">${L.filter(e=>e.g).map(e=>plTile(e,e.g,{cls:SKR19.sel===e?'sel':'',data:`data-${s}="${L.indexOf(e)}"`})).join('')}</div></div>`;
  const luz=(L,s,P,t)=>P.length?`<div class="plrz nad"><h3>${t}</h3><div class="plrow">${P.map(e=>plTile(e,null,{data:`data-${s}="${L.indexOf(e)}"`})).join('')}</div></div>`:'';
  openModal('skr',sheet('Twoja skrzynia',`<div class="pltr skr"><div class="col"><div class="plhd"><h3>W skrzyni <span class="plile">${skrPola()}/${SKR19.cols*SKR19.rows}</span></h3><button class="btn sm" data-ul ${S.length?'':'disabled'}>Ułóż</button></div>${kr(S,'s',SKR19.rows)}${luz(S,'s',nad,'Poza kratką')}</div>
    <div class="col"><div class="plhd"><h3>W plecaku <span class="plile">${plZajete()}/${PL.cols*PL.rows}</span></h3><button class="btn sm" data-mat ${mat.length?'':'disabled'}>Odłóż materiały</button></div>${kr(B,'p',rowsP)}${luz(B,'p',poza,'Nie mieści się')}</div>
    <div class="plside"><div class="idet"></div></div></div><p class="pluw${uwaga?' zle':''}">${uwaga||'Dwuklik przekłada od razu. Tych rzeczy nikt ci nie zabierze, nawet po śmierci.'}</p>`));
  modal.querySelector('.sheet').classList.add('wide');modal.querySelectorAll('.plscr').forEach((q,i)=>{q.scrollTop=keep[i]||0});const det=modal.querySelector('.idet');
  const idz=(s,e,n)=>{const ok=s==='p'?skrDaj(e,n):skrBierz(e,n);updateHUD();openSkr(ok?'':s==='p'?'Skrzynia jest pełna. Ta rzecz się nie zmieści.':'Plecak pełny. Ta rzecz się nie zmieści.')};
  const show=(s,e)=>{if(!e||!(s==='p'?inv:S).includes(e)){det.innerHTML='<p class="dim plpust">Wybierz rzecz ze skrzyni albo z plecaka.</p>';return}const n=e.qty||1,bm=s==='s'&&!plWolne(e,1),cz=s==='p'?'Odłóż':'Weź',pol=Math.floor(n/2);det.scrollTop=0;
    det.innerHTML=plDet(e,`<button class="btn primary" data-go="${n}" ${bm?'disabled':''}>${cz}${n>1?` wszystko (${n})`:''}</button>${n>1?`<button class="btn" data-go="${pol}" ${bm?'disabled':''}>${cz} ${pol}</button>`:''}`,bm?'<p class="pd">Nie zmieści się w plecaku.</p>':'');det.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>idz(s,e,+b.dataset.go))};
  let wyb=SKR19.sel&&(S.includes(SKR19.sel)?['s',SKR19.sel]:inv.includes(SKR19.sel)?['p',SKR19.sel]:null);show(...(wyb||['s',null]));
  for(const[s,L]of[['s',S.slice()],['p',B]])modal.querySelectorAll(`[data-${s}]`).forEach(b=>{const e=L[+b.dataset[s]];
    b.addEventListener('pointerenter',ev=>{if(ev.pointerType==='mouse')show(s,e)});b.addEventListener('pointerleave',ev=>{if(ev.pointerType==='mouse'&&wyb)show(...wyb)});b.addEventListener('focus',()=>{if(b.matches(':focus-visible'))show(s,e)});
    b.onclick=()=>{wyb=[s,e];SKR19.sel=e;sfx('ui');modal.querySelectorAll('.plit.sel').forEach(q=>q.classList.remove('sel'));b.classList.add('sel');show(s,e);plOdslon(det)};b.ondblclick=()=>idz(s,e);b.addEventListener('contextmenu',ev=>{ev.preventDefault();if(ev.pointerType!=='touch')idz(s,e)})});
  modal.querySelector('[data-ul]').onclick=()=>{const Z=skrOdNowa(S);if(Z)for(const e of S)plSet(e,Z.get(e));SKR19.zm=1;sfx('build');openSkr()};
  modal.querySelector('[data-mat]').onclick=()=>{let n=0;for(const e of mat)if(skrDaj(e,0,true))n++;SKR19.sel=null;if(n){sfx('land');log(`Odkładasz materiały do skrzyni (${n}).`,'l-sys')}updateHUD();openSkr(n<mat.length?'Skrzynia jest pełna. Część materiałów została w plecaku.':'')};}
/* po zamknięciu okna gra zapisuje się sama, jeśli coś przełożyłeś */
{const _c=closeModal;closeModal=function(){const b=modalKind==='skr',r=_c.apply(this,arguments);if(b&&SKR19.zm){SKR19.zm=0;SKR19.sel=null;try{if(state.mode==='explore')saveGame(true)}catch(e){}}return r}}
{const _i=interactTile;interactTile=function(t,walk){const p=t&&inb(t.x,t.y)&&props[idx(t.x,t.y)];if(p&&p.type==='skrT'){approachAnd({x:t.x,y:t.y},()=>{SKR19.sel=null;sfx('reload');openSkr()});return}return _i.apply(this,arguments)}}
{const _h=updateHover;updateHover=function(){const r=_h.apply(this,arguments);try{if(!KOL.on&&hover&&hover.tile&&!hover.actor&&inb(hover.tile.x,hover.tile.y)){const i=idx(hover.tile.x,hover.tile.y),p=props[i],t=$('#tip');if(p&&p.type==='skrT'&&explored[i]&&t){const n=skr19().length;t.innerHTML=`<b>Twoja skrzynia</b><br><span class="dim">${n?`rzeczy w środku: ${n}`:'pusta'} · bezpieczne miejsce</span>`;t.hidden=false;t.style.left=Math.min(CW-190,mouse.x+16)+'px';t.style.top=Math.min(CH-60,mouse.y+16)+'px'}}}catch(e){}return r}}
setInterval(()=>{try{const a=SKR19.at;if(a&&player&&state.mode==='explore'&&!modalKind&&!Q.standalone&&mpLayer()===0&&Q.main>0&&props[idx(a.x,a.y)]&&props[idx(a.x,a.y)].type==='skrT'&&cheb(player,a)<=4)tip3('skrzynia19','<b>Skrzynia z napisem SCHOWEK jest twoja.</b> Stoi przy ścianie domu Bronki. Zostaw w niej to, czego nie chcesz nosić. Nikt tego nie ruszy, nawet jeśli zginiesz.')}catch(e){}},900);

/* ---------- wygląd: 2D i 3D ---------- */
function skrRys(c,x,y){const on=modalKind==='skr',ob='rgba(14,10,6,.85)';ell(c,x,y+3,25,11,'rgba(0,0,0,.36)');
  const b=box3(c,x,y,.4,.27,2,15,{t:'#4a5232',l:'#5c653c',r:'#3e4629'},ob),L=(P,Z,k,w)=>{c.strokeStyle=k;c.lineWidth=w;c.beginPath();c.moveTo(P[0],P[1]);c.lineTo(Z[0],Z[1]);c.stroke()};
  // okucia i nóżki
  for(const d of[-.3,.3]){L(b.p(d,.27,2),b.p(d,.27,17),'#2b2f22',3.4);L(b.p(d,.27,2),b.p(d,.27,17),'#7d7a68',1.5)}L(b.p(.4,.27,2),b.p(.4,.27,17),'#7d7a68',1.4);L(b.p(-.4,.27,3),b.p(.4,.27,3),'#2b2f22',1.6);
  // rdza i odpryski, zawsze w tych samych miejscach
  for(const[d,z,r]of[[-.18,5,2],[.12,13,1.5],[.36,7,1.6],[-.36,12,1.4]]){const q=b.p(d,.27,z);ell(c,q[0],q[1],r*1.3,r*.8,'rgba(134,66,28,.75)')}for(const[d,z]of[[-.12,8],[.12,5]]){const q=b.p(.4,d,z);ell(c,q[0],q[1],1.8,1.1,'rgba(120,58,24,.7)')}
  if(on){const i=box3(c,x,y,.35,.22,16,1,{t:'#14100b',l:'#14100b',r:'#14100b'},null);void i;const A=b.p(-.4,-.27,17),B=b.p(.4,-.27,17);poly(c,[A,B,[B[0],B[1]-19],[A[0],A[1]-19]],'#525b36',ob,1);poly(c,[[A[0]+3,A[1]-1],[B[0]-3,B[1]-1],[B[0]-3,B[1]-15],[A[0]+3,A[1]-15]],'#353b24')}
  else{const t=box3(c,x,y,.42,.29,17,5,{t:'#6c7647',l:'#626b40',r:'#454d2e'},ob);for(const d of[-.3,.3]){L(t.p(d,.29,17),t.p(d,.29,22),'#7d7a68',1.8);L(t.p(d,.29,22),t.p(d,-.29,22),'#7d7a68',1.5)}const q=t.p(0,.29,17);c.fillStyle='#1c1710';c.fillRect(q[0]-3.4,q[1]-3,6.8,8);c.fillStyle='#c8993e';c.fillRect(q[0]-2.4,q[1]-1,4.8,5.2);c.fillStyle='#2a1c0a';c.fillRect(q[0]-.6,q[1]+.6,1.2,2.2)}
  // napis malowany szablonem na długim boku
  const o=b.p(-.26,.27,11.5),e=ISO(1,0);c.save();c.transform(e[0]/32,e[1]/32,0,1,o[0],o[1]);c.font="700 4.6px 'Saira Stencil One',monospace";c.fillStyle='rgba(226,214,176,.92)';c.textBaseline='middle';c.fillText('SCHOWEK',-1.4,3.2);c.restore()}
{const _d=drawProp;drawProp=function(p,sx,sy,x,y,dim){if(!p||p.type!=='skrT')return _d.apply(this,arguments);const c=PCTX||ctx;c.save();if(dim)c.globalAlpha=.55;try{skrRys(c,sx,sy)}catch(e){}c.restore()}}
SHP.skrT=['b',.42,.29,.5];SZT18.add('skrT');
{const _b=buildProp;buildProp=function(p){if(!p||p.type!=='skrT')return _b.apply(this,arguments);const g=new THREE.Group();try{const ol={roughness:.72,metalness:.35},st={roughness:.45,metalness:.75};
  m3b(g,.86,.36,.54,'#5c653c',0,.24,0,ol);m3b(g,.9,.13,.58,'#6c7647',0,.485,0,ol);m3b(g,.92,.02,.6,'#2b2f22',0,.42,0,ol);
  for(const x of[-.3,.3]){m3b(g,.06,.56,.6,'#7d7a68',x,.28,0,st);m3b(g,.07,.02,.61,'#7d7a68',x,.558,0,st)}for(const x of[-.36,.36])for(const z of[-.2,.2])m3b(g,.09,.07,.09,'#2b2f22',x,.035,z,st);
  for(const s of[-1,1]){m3b(g,.09,.12,.03,'#c8993e',0,.41,s*.3,st);const u=mesh(new THREE.TorusGeometry(.07,.012,6,14),matC('#8f8c7c',st),s*.445,.3,0,g);u.rotation.y=Math.PI/2}
  const k=document.createElement('canvas');k.width=256;k.height=64;const c=k.getContext('2d');c.font="46px 'Saira Stencil One',monospace";c.textAlign='center';c.textBaseline='middle';c.fillStyle='#e2d6b0';c.fillText('SCHOWEK',128,34);const t=new THREE.CanvasTexture(k);t.encoding=THREE.sRGBEncoding;const mt=new THREE.MeshStandardMaterial({map:t,transparent:true,roughness:1,polygonOffset:true,polygonOffsetFactor:-2});mt.userData.zw=1;
  for(const s of[-1,1]){const n=new THREE.Mesh(new THREE.PlaneGeometry(.42,.105),mt);n.position.set(0,.2,s*.274);if(s<0)n.rotation.y=Math.PI;g.add(n)}}catch(e){console.warn('skrzynia 3d',e)}return g}}
document.head.insertAdjacentHTML('beforeend',`<style>
.pltr.skr .plhd{min-height:34px}.pltr.skr .plhd .btn{min-height:32px}.pltr.skr .col{min-width:0}
</style>`);
