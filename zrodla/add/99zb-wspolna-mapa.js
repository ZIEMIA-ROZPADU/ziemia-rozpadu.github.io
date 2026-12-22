/* ================= 114: JEDNA WSPÓLNA MAPA =================
   Skłot, Psia Dziura i stawy nie są już osobnymi warstwami za drogowskazem. Leżą na tej samej mapie co Zajezdnia:
     • na zachód od Zajezdni, za nasypem wiaduktu: skłot (x −74..−4, y 0..76), a za nim Psia Dziura (x −105..−83),
     • na południe od skłotu: Wielki Staw i osada Ludków (x −81..−2, y 82..155),
     • dookoła: Rdzawa Puszcza (x −108..−82, od y 78) i las za lunaparkiem (y 128..155).
   Dawna mapa ma te same współrzędne co zawsze. Plany skłotu i stawów budują się w swoich współrzędnych (skBuild, stBuild),
   a tu są przenoszone na miejsce. Osobno zostają wnętrza: piwnice, „Promień” i bunkier. */

/* ---------- nowe teksty na mapie: zwykła tablica z napisem (p.text) i opisem (p.tx) ---------- */
Object.assign(PROPDEF,{tabl:{block:1}});
const TAB114=[
  {x:-73,y:8,text:'ZŁE PSY',tx:'„UWAGA, ZŁE PSY.” Słowo „złe” ktoś dopisał trzy razy, za każdym razem większymi literami. Dalej jest Psia Dziura: mechaniczne dingo. Bez dobrej broni nie wchodź (zalecany poziom 9).'},
  {x:-46,y:28,text:'PALIWEX',tx:'„PALIWEX, 100 m. Teren Nafciarza. Kto wejdzie bez kanistra, ten wyjdzie w kanistrze” (zalecany poziom 5).'},
  {x:-4,y:80,text:'≈ LUDKI',tx:'Tablica na wysokości kolan: „OSADA LUDKÓW. Wielkoludy proszone o patrzenie pod nogi”.'},
  {x:-39,y:80,text:'STAWY',tx:'„Wielki Staw. Kąpiel na własną odpowiedzialność. Sum nie jest ratownikiem.”'},
  {x:3,y:129,text:'LAS',tx:'„Las Państwowy nr 4. Zakaz palenia ognisk, grzybów i mutantów.”'}];

/* ---------- przeniesienie planu warstwy na wspólną mapę ---------- */
function put114(L,x0,y0,x1,y1,dx,dy){
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const a=y*MW+x-WX0,X=x+dx,Y=y+dy;if(!inb(X,Y)||X>=0)continue;const b=idx(X,Y);
    ground[b]=L.ground[a];gvar[b]=L.gvar[a];walls[b]=L.walls[a];props[b]=L.props[a];ELEV[b]=L.ELEV[a];if(L.dep)STW.dep[b]=L.dep[a];if(L.containers[a])containers[b]=L.containers[a]}
}
function actors114(L,dx,dy,pick){const o=[];for(const a of L.actors){const[ex,ey]=pick?pick(a):[dx,dy];for(const k of['x','px','sx'])if(a[k]!=null)a[k]+=ex;for(const k of['y','py','sy'])if(a[k]!=null)a[k]+=ey;for(const k of['home','camp'])if(a[k])a[k]={x:a[k].x+ex,y:a[k].y+ey};o.push(a)}return o}

function build114(){
  // plany budujemy „od zera”: co już pokonane, ustala potem sync114 (kolejność postaci musi być stała, bo tak je pamięta zapis)
  const q0=Q;let SK,ST_;try{Q={skl:{v:0,boss:0,gang:0,zyga:0},pd:{d1:0,d2:0,boss:0,seen:0},tabQ:0,fik:0};SK=skBuild();ST_=stBuild()}finally{Q=q0}
  ground.B=[WX0,OX1,OMH];gridSet();STW.dep=new Uint8Array(N);
  const R=mulberry32(11400),sf=(x,y)=>x>=0&&y<SH0;                       // sf = pole dawnej mapy
  const W=(x,y,t,h)=>{if(inb(x,y)&&!sf(x,y)){const i=idx(x,y);walls[i]={t,h:h||WH,v:(R()*3)|0};props[i]=null}};
  const G=(x,y,t)=>{if(inb(x,y)&&!sf(x,y)){const i=idx(x,y);walls[i]=null;props[i]=null;ground[i]=t}};
  const P=(x,y,type,o)=>{if(!inb(x,y)||sf(x,y))return null;const i=idx(x,y);return props[i]=Object.assign({type,v:(R()*4)|0,seed:(x*73856093^y*19349663)>>>0},PROPDEF[type]||{},o||{})};
  // 1. tło: łąki i ściółka
  for(let y=0;y<OMH;y++)for(let x=WX0;x<OX1;x++){if(sf(x,y))continue;const i=idx(x,y),n=fnoise(x/5.2,y/5.2,1141),m=fnoise(x/2.8,y/2.8,1142);ground[i]=n<.3?'dirt':n<.38?'sand':m>.8?'dirt':'grass';gvar[i]=(R()*4)|0;walls[i]=null;props[i]=null}
  // 2. skłot, Psia Dziura, skarpy między nimi
  for(let y=0;y<=77;y++){W(-108,y,'cliff');W(-107,y,'cliff');for(let x=-82;x<=-75;x++)W(x,y,'cliff')}
  put114(SK,1,2,72,79,SKO[0],SKO[1]);put114(SK,74,2,98,79,PDO[0],PDO[1]);
  G(71+SKO[0],6+SKO[1],'dirt');                                           // stara tablica do Psiej Dziury stała po drugiej stronie
  // 3. nasyp wiaduktu wzdłuż Zajezdni, z przejazdem na drodze i przejściem przy moczarach
  for(let y=0;y<=77;y++){if((y>=22&&y<=27)||(y>=50&&y<=54))continue;W(-1,y,'cliff',Math.round(30+fnoise(y/4,.5,1143)*18))}
  // 4. drogi
  const road=(x,y)=>{if(sf(x,y)){const i=idx(x,y);if(!walls[i]&&!props[i]&&['dirt','sand','grass','gravel','rubble'].includes(ground[i]))ground[i]='asphalt'}else G(x,y,R()<.1?'rubble':'asphalt')};
  [[-3,27,30],[-2,25,29],[-1,23,27],[0,23,26],[1,24,26],[2,24,25]].forEach(([x,a,b])=>{for(let y=a;y<=b;y++)road(x,y)});
  const path=(x,y)=>{const g=R()<.62?'gravel':'dirt';if(sf(x,y)){const i=idx(x,y);if(!walls[i]&&!props[i]&&ground[i]!=='water')ground[i]=g}else G(x,y,g)};
  for(let y=51;y<=53;y++)for(let x=-3;x<=1;x++)path(x,y);
  for(let y=53;y<=104;y++){const o=y>78?Math.round(Math.sin(y*.21)*1.2-1):0;path(-3+o,y);path(-2+o,y)}
  for(let x=-10;x<=-3;x++){path(x,104);path(x,105)}
  // ścieżka przez skłot do Psiej Dziury i zejście nad staw
  for(let x=2;x<=27;x++)for(const y of[8,9]){const X=x+SKO[0],Y=y+SKO[1];if(!walls[idx(X,Y)]&&R()<.8)path(X,Y)}
  for(let x=-83;x<=-74;x++)for(const y of[6,7]){G(x,y,'gravel')}
  // 5. stawy
  put114(ST_,2,4,81,77,STO[0],STO[1]);
  for(let y=78;y<=104;y++){const o=Math.round(Math.sin(y*.21)*1.2-1);path(-3+o,y);path(-2+o,y)}for(let x=-9;x<=-3;x++){path(x,104);path(x,105)}
  for(let y=76;y<=84;y++)for(let x=-42;x<=-39;x++){if(y===77||R()<.85)path(x,y);else G(x,y,'grass')}
  // strumień z Suchych Łąk wpada do stawu
  {let a=0,b=-1;for(let y=86;y<=98;y++)if(ground[idx(0,y)]==='water'){if(b<0)a=y;b=y}
    if(b>=0)for(let x=-1;x>-45;x--){const c=Math.round(Math.sin(x*.23)*1.4-Math.sin(0)),y0=a+c,y1=b+c;let hit=0;for(let y=y0;y<=y1;y++){const i=idx(x,y);if(ground[i]==='water'&&STW.dep[i])hit++}if(hit>y1-y0)break;
      for(let y=y0;y<=y1;y++){const i=idx(x,y);if(!STW.dep[i]){G(x,y,'water');STW.dep[i]=1;ELEV[i]=-.28}}for(const y of[y0-1,y1+1]){const i=idx(x,y);if(ground[i]!=='water'&&!walls[i]&&R()<.6)ground[i]=R()<.5?'mud':'sand'}}}
  // 6. Rdzawa Puszcza na zachodzie i las za lunaparkiem
  const las=(x,y)=>(x<-82&&y>77)||(y>=SH0&&x>=-1);
  const HUT=[-99,108,-93,113],HAR={x:34,y:142},clr=(x,y)=>(x>=HUT[0]-2&&x<=HUT[2]+3&&y>=HUT[1]-2&&y<=HUT[3]+3)||Math.hypot(x-HAR.x,y-HAR.y)<6.5||Math.hypot(x+92,y-140)<4||Math.hypot(x-78,y-140)<4;
  for(let y=78;y<OMH;y++)for(let x=WX0;x<OX1;x++){if(sf(x,y)||!las(x,y))continue;const i=idx(x,y),d=fnoise(x/6.4,y/6.4,1145),h=hash2(x,y,1146);if(d>.62&&h>.4)ground[i]='grass';else if(d>.4&&h>.86)ground[i]='mud';if(clr(x,y))continue;
    if(h<.06+Math.max(0,d-.3)*.42)P(x,y,'tree');else if(h>.985)P(x,y,'rock');else if(h>.972)P(x,y,'grzyb',{v:(h*977|0)%4})}
  const cont=(x,y,name,items)=>{P(x,y,'crate');containers[idx(x,y)]={name,items}};
  {const[x0,y0,x1,y1]=HUT;for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)if(x===x0||x===x1||y===y0||y===y1)W(x,y,'wood',WH);else G(x,y,'planks');G(x1,y0+3,'planks');P(x0+1,y0+1,'bed');P(x0+3,y0+1,'table');P(x0+1,y1-1,'boxes');cont(x0+3,y1-1,'Szafka leśniczego',[{id:'ziola',qty:3},{id:'belty',qty:10},{id:'n_lesnik',qty:1}]);P(x1+2,y0+4,'fire');P(x1+2,y1+1,'tires')}
  for(const[x,y]of[[-3,0],[3,0],[0,-3],[-2,3]])P(HAR.x+x,HAR.y+y,'tent');P(HAR.x,HAR.y,'fire');cont(HAR.x+2,HAR.y+3,'Skrzynia zastępu',[{id:'bandaz',qty:3},{id:'konserwa',qty:3},{id:'szmaty',qty:3}]);
  P(-92,140,'car');cont(-90,141,'Bagażnik z grzybami',[{id:'konserwa',qty:2},{id:'lugol',qty:1},{id:'sruby',qty:35}]);
  P(78,140,'car');cont(80,141,'Torba kłusownika',[{id:'belty',qty:12},{id:'stym',qty:1},{id:'czesci',qty:2}]);
  for(const T of TAB114)if(!sf(T.x,T.y)){G(T.x,T.y,ground[idx(T.x,T.y)]);P(T.x,T.y,'tabl',{text:T.text,tx:T.tx})}
  // 7. postacie: najpierw stałe, na końcu te, których zapis nie pamięta (Fikoł)
  const inPd=a=>a.x>=75,add=[...actors114(SK,0,0,a=>inPd(a)?PDO:SKO),...actors114(ST_,STO[0],STO[1])];
  for(const[t,x,y,g]of[['ryjowa',-96,92,'las1'],['ryjowa',-94,94,'las1'],['chrzaszcz',-101,126,'las2'],['chrzaszcz',-98,129,'las2'],['ryjowa',18,137,'las3'],['ryjowa',20,139,'las3'],['ryjowa',17,140,'las3'],['chrzaszcz',58,146,'las4'],['chrzaszcz',60,143,'las4']]){const s=free114(x,y);if(!s)continue;const n=actors.length,a=enemy(t,s.x,s.y,g);actors.splice(n,1);add.push(a)}
  for(const a of add.filter(a=>!a.dyn))actors.push(a);for(const a of add.filter(a=>a.dyn))actors.push(a);
  for(const a of add)if(a.alive&&(walls[idx(a.x,a.y)]||(props[idx(a.x,a.y)]||{}).block)){const s=free114(a.x,a.y);if(s){a.x=a.px=s.x;a.y=a.py=s.y}}
  // wysokość skarp dla trybu 3D (bez niej nasyp byłby płaski, choć nie do przejścia)
  for(let y=0;y<OMH;y++)for(let x=WX0;x<0;x++){const i=idx(x,y);if(walls[i]&&walls[i].t==='cliff')ELEV[i]=x===-1?1.5+fnoise(y/4,.5,1143)*1.3:y===77?1.5+fnoise(x/4,2.5,1143)*1.2:2+fnoise(x/4,y/4,1144)*2.6}
  promien114();
}
const free114=(x,y)=>{for(let r=0;r<6;r++)for(let b=-r;b<=r;b++)for(let a=-r;a<=r;a++){const X=x+a,Y=y+b;if(!inb(X,Y))continue;const i=idx(X,Y);if(!walls[i]&&!(props[i]&&props[i].block)&&ground[i]!=='water')return{x:X,y:Y}}return null};
Object.assign(ITEMS,{n_lesnik:{name:'Zeszyt leśniczego',type:'note'}});
NOTES.n_lesnik={date:'jesień 2088',from:'Leśniczówka w Rdzawej Puszczy',text:[
  'Drzewa rdzewieją od środka. Pukam i dzwonią.',
  'Ludki ze stawu proszą, żeby nie wycinać nad brzegiem. Sum lubi cień. Ja też.',
  'Za skarpą coś szczeka po nocach. Nie jak pies. Jak blacha, która udaje psa.',
  'Połamałem drogowskazy. Ludzie i tak chodzili za strzałkami zamiast za drogą.']};

/* ---------- „Promień”: budynek na końcu drogi, wejście przez wrota ---------- */
const RK_DOOR=geo({x:97,y:20});
function promien114(){
  for(let y=15;y<=20;y++)for(let x=95;x<=99;x++){const i=idx(x,y);if(containers[i])continue;walls[i]={t:'concrete',h:WH,v:(x*7+y*3)%3};props[i]=null}
  const d=idx(RK_DOOR.x,RK_DOOR.y);walls[d]=null;ground[d]='concrete';props[d]=Object.assign({type:'drogaRK',seed:77,wrota:1,tall:1},PROPDEF.drogaRK);
  for(let y=21;y<=23;y++)for(const x of[96,97,98]){const i=idx(x,y);if(!props[i]&&!walls[i])ground[i]='concrete'}}
{const _d=drawRkProp;drawRkProp=function(c,p,sx,sy){if(!p.wrota)return _d.apply(this,arguments);
  const q=(x,y,z)=>{const o=ISO(x,y);return[sx+o[0],sy+o[1]-z]};
  // ściana z wrotami od południa: rama, dwa skrzydła, pasy i znak
  poly(c,[q(-.5,.5,0),q(.5,.5,0),q(.5,.5,WH),q(-.5,.5,WH)],'#5e5952','rgba(20,16,12,.7)',1);poly(c,[q(.5,.5,0),q(.5,-.5,0),q(.5,-.5,WH),q(.5,.5,WH)],'#3f3b36');poly(c,[q(-.5,-.5,WH),q(.5,-.5,WH),q(.5,.5,WH),q(-.5,.5,WH)],'#7a746a');
  poly(c,[q(-.4,.51,1),q(.4,.51,1),q(.4,.51,36),q(-.4,.51,36)],'#38424a','#15181a',1);loLn(c,'#15181a',1.4,...q(0,.51,1),...q(0,.51,36));
  for(let k=0;k<4;k++)poly(c,[q(-.4+k*.2,.52,30),q(-.3+k*.2,.52,30),q(-.24+k*.2,.52,36),q(-.34+k*.2,.52,36)],'#e0b030');
  const on=.55+.45*Math.sin(TIME*2.2);const l=q(0,.52,41);ell(c,l[0],l[1],3,3,`rgba(255,${120+80*on|0},60,1)`);ell(c,l[0],l[1],8,6,`rgba(255,170,60,${.25*on})`);
  for(const x of[-.12,.12]){const h=q(x,.53,16);ell(c,h[0],h[1],1.4,1.8,'#c8c4b8')}
  c.save();c.translate(...q(0,.52,24));c.transform(1,.5,0,1,0,0);loTx(c,'☢',0,2,9,'#e8d84a');c.restore();return true}}
{const _p=rkProp3;rkProp3=function(p){if(!p||!p.wrota)return _p.apply(this,arguments);const g=new THREE.Group(),st=matC('#3a464e',{roughness:.5,metalness:.55}),co=matC('#6c6860',{roughness:.95});
  mesh(box(1,WALL3,.8),co,0,WALL3/2,-.1,g);mesh(box(1.06,.07,1.06),matC('#4a4540',{roughness:.9}),0,WALL3+.03,0,g);for(const s of[-1,1]){mesh(box(.4,1.42,.06),st,s*.205,.72,.33,g);mesh(cyl3(.018,.018,.3,8),matC('#b8b4a8',{metalness:.8,roughness:.3}),s*.05,.7,.38,g)}
  const h=f3Once('pasy114',()=>new THREE.MeshStandardMaterial({map:canvasTex(128,24,c=>{c.fillStyle='#d0a62a';c.fillRect(0,0,128,24);c.fillStyle='#1a1a18';for(let k=-1;k<8;k++){c.beginPath();c.moveTo(k*20,24);c.lineTo(k*20+10,24);c.lineTo(k*20+24,0);c.lineTo(k*20+14,0);c.fill()}}),roughness:.6}));mesh(box(.86,.12,.02),h,0,1.5,.34,g);
  const s=f3Once('znak114',()=>new THREE.MeshStandardMaterial({map:canvasTex(256,64,c=>{c.fillStyle='#f0d84a';c.fillRect(0,0,256,64);c.fillStyle='#1a1a1a';c.font='bold 34px monospace';c.textAlign='center';c.fillText('☢ PROMIEŃ',128,44)}),roughness:.7}));mesh(box(.95,.24,.03),s,0,1.72,.44,g);
  mesh(sph(.05,8),new THREE.MeshBasicMaterial({color:0xffa040}),0,1.9,.44,g);return g}}
{const _u=rkUse;rkUse=function(p){if(p&&p.type==='drogaRK'&&!p.wrota){sfx('ui');log('Drogowskaz: OŚRODEK „PROMIEŃ”. Betonowy gmach stoi tuż obok, na północ od drogi. Wchodzi się przez stalowe wrota.','l-chat');return}return _u.apply(this,arguments)}}

/* ---------- tablice z napisem ---------- */
{const _dp=drawProp;drawProp=function(p,sx,sy,x,y,dim){if(!p||p.type!=='tabl')return _dp.apply(this,arguments);const c=PCTX||ctx;c.save();if(dim)c.globalAlpha=.58;
  ell(c,sx,sy+1,15,5,'rgba(0,0,0,.3)');for(const o of[-13,13]){c.fillStyle='#3a2a1c';c.fillRect(sx+o-1.4,sy-30+o*.5,2.8,30)}
  c.translate(sx,sy-32);c.transform(1,.5,0,1,0,0);c.fillStyle='#6b5840';c.fillRect(-23,-9,46,17);c.strokeStyle='#2e2216';c.lineWidth=1.2;c.strokeRect(-23,-9,46,17);c.fillStyle='rgba(0,0,0,.18)';c.fillRect(-23,-1,46,1);
  c.fillStyle='#efe0ba';c.font='bold 8.5px "Arial Narrow",Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';const w=c.measureText(p.text||'').width;if(w>42)c.scale(42/w,1);c.fillText(p.text||'',0,.4);c.restore()}}
{const _bp=buildProp;buildProp=function(p){if(!p||p.type!=='tabl')return _bp.apply(this,arguments);const g=new THREE.Group(),w=matC('#3a2a1c',{roughness:1});for(const s of[-.36,.36])mesh(cyl3(.03,.035,1.02,6),w,s,.51,0,g);
  const m=new THREE.MeshStandardMaterial({map:canvasTex(256,96,c=>{c.fillStyle='#6b5840';c.fillRect(0,0,256,96);c.strokeStyle='#2e2216';c.lineWidth=8;c.strokeRect(4,4,248,88);c.fillStyle='#efe0ba';c.font='bold 46px "Arial Narrow",Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(p.text||'',128,50,230)}),roughness:.95});
  mesh(box(.95,.36,.04),m,0,1.18,0,g);g.rotation.y=Math.PI/4;return g}}
{const _h=updateHover;updateHover=function(){const r=_h.apply(this,arguments);try{if(!hover||!hover.tile||hover.actor||!inb(hover.tile.x,hover.tile.y))return r;const p=props[idx(hover.tile.x,hover.tile.y)];if(!p)return r;const h=p.type==='tabl'?`<b>${esc(p.text)}</b><br><span class="dim" style="display:inline-block;max-width:260px;white-space:normal">${esc(p.tx)}</span>`:p.wrota?'<b>Ośrodek „PROMIEŃ”</b><br><span class="dim">stalowe wrota — wejście do reaktora</span>':null;if(!h)return r;
  const t=$('#tip');if(t){t.innerHTML=h;t.hidden=false;const w=t.offsetWidth,q=t.offsetHeight;let x=mouse.x+16,y=mouse.y+16;if(x+w>CW-6)x=mouse.x-w-12;if(y+q>CH-6)y=mouse.y-q-12;t.style.left=Math.max(4,x)+'px';t.style.top=Math.max(4,y)+'px'}}catch(e){}return r}}
{const _it=interactTile;interactTile=function(t){const p=inb(t.x,t.y)&&props[idx(t.x,t.y)];if(p&&p.type==='tabl'){approachAnd({x:t.x,y:t.y},()=>{face(player,t);sfx('ui');log(p.tx,'l-chat')});return}return _it.apply(this,arguments)}}

/* ---------- budowa świata ---------- */
{const _bw=buildWorld;buildWorld=function(){const r=_bw.apply(this,arguments);try{build114()}catch(e){console.error('wspólna mapa',e)}try{lore114()}catch(e){console.warn('przystanki 114',e)}SX_BUS=null;return r}}
// co pokonane w zadaniach, tego nie ma na mapie (stare zapisy, dołączenie do innego gracza)
function sync114(){if(!Q||!ground||!ground.B)return;const S=skQ(),P=pdQ(),T=Q.tabQ||0,off=a=>{if(a.alive||!a.gone){a.gone=true;a.alive=false}};
  for(const a of actors){if(a===player||a.dyn&&!a.fik)continue;
    if(a.group==='nafta'){if(a.type==='nafciarz'?S.boss:S.gang)off(a)}
    else if(a.group==='pd1'){if(P.d1)off(a)}else if(a.group==='pd2'){if(P.d2)off(a)}else if(a.group==='pd3'){if(P.boss)off(a)}
    else if(a.group==='tabor'){if(T>=2)off(a);else if(T===1&&a.alive&&a.faction!=='hostile'){a.faction='hostile';a.anger=9}}
    else if(a.fik&&!a.follower&&(Q.fik===2||Q.fik===4))off(a)}
  let ch=0;for(const p of props)if(p){if(p.type==='krata'&&(p.gate==='pd1'&&P.d1||p.gate==='pd2'&&P.d2)&&!p.open){p.open=1;p.block=0;ch=1}if(p.type==='psiGen'&&P.boss&&!p.broken){p.broken=1;ch=1}}
  if(ch)F3.gen=-1}
{const _as=applySave;applySave=function(D){const old=D&&typeof D==='object'&&D.map!==3,o114=old&&D.map!==2;if(old)D=mig114(D);const r=_as.call(this,D);try{sync114();
  for(const a of[player,...actors])if(a&&a.alive&&!a.gone&&inb(a.x,a.y)&&(walls[idx(a.x,a.y)]||(a===player&&solid(a.x,a.y)))){const s=free114(a.x,a.y);if(s){a.x=a.px=s.x;a.y=a.py=s.y;a.path=[]}}
  computeFOV();snapCam();if(o114)whenFree(()=>news114());if(old)whenFree(()=>news116())}catch(e){console.warn('zapis 114',e)}return r}}
{const _ap=shAfterQ;shAfterQ=function(){const r=_ap.apply(this,arguments);try{sync114()}catch(e){}return r}}

/* ---------- stare zapisy: przenumerowanie pól z siatki 100×128 ---------- */
{const _s=serialize;serialize=function(){const d=_s.apply(this,arguments);d.map=3;return d}}
function mig114(D){ // zapisy sprzed 114 (siatka 100×128) i sprzed 116 (208×156) → dzisiejsza, szersza mapa
  const m2=D.map===2,w=m2?208:SW,h=m2?156:SH0,x0=m2?-108:0;
  try{const k=SKEY+(m2?'-przed116':'-przed114'),raw=localStorage.getItem(SKEY);if(raw&&!localStorage.getItem(k)&&JSON.parse(raw).map===D.map)localStorage.setItem(k,raw)}catch(e){}
  const O=Object.assign({},D),old=w*h,c=i=>{i=+i;if(!Number.isInteger(i)||i<0||i>=old)return-1;const p=mp(i%w+x0,(i/w)|0);return p.y*MW+p.x-WX0};
  const L=a=>Array.isArray(a)?a.map(c).filter(i=>i>=0):a,M=o=>{if(!o||typeof o!=='object'||Array.isArray(o))return o;const n={};for(const k in o){const i=c(k);if(i>=0)n[i]=o[k]}return n};
  const xy=o=>{if(!o||typeof o!=='object'||!Number.isFinite(o.x)||!Number.isFinite(o.y))return o;const p=mp(Math.round(o.x),Math.round(o.y)),dx=p.x-Math.round(o.x),dy=p.y-Math.round(o.y),n=Object.assign({},o,{x:o.x+dx,y:o.y+dy});if(Number.isFinite(o.px))n.px=o.px+dx;if(Number.isFinite(o.py))n.py=o.py+dy;return n};
  O.C=M(D.C);O.D=L(D.D);O.P=xy(D.P);for(const k of['A','B','K'])if(Array.isArray(D[k]))O[k]=D[k].map(xy);
  if(typeof D.E==='string'){const e=new Uint8Array(N);for(let i=0;i<old&&i<D.E.length;i++)if(D.E.charCodeAt(i)===49)e[c(i)]=1;
    // nowy teren jest odkryty, jeśli odkryte było miejsce, które rozsunął
    for(let y=0;y<MH;y++)for(let x=WX0;x<WX1;x++){const p=polePl(x,y);if(!p.n)continue;const a=(p.y)*w+p.x-x0;if(p.x>=x0&&p.x<x0+w&&p.y<h&&D.E.charCodeAt(a)===49)e[y*MW+x-WX0]=1}
    O.E=Array.from(e).join('')}
  if(D.Q&&typeof D.Q==='object'){const q=O.Q=Object.assign({},D.Q);for(const k of['pipes','lava','a3meg'])if(q[k])q[k]=L(q[k]);if(q.cut)q.cut=M(q.cut);
    if(q.roz&&typeof q.roz==='object'){const r=q.roz={...q.roz};for(const k in r)if(Array.isArray(r[k])){const p=mp(+r[k][1]||0,+r[k][2]||0);r[k]=[r[k][0],p.x,p.y]}}
    if(q.jr&&typeof q.jr==='object'){const r=q.jr={...q.jr};for(const k in r)r[k]=xy(r[k])}
    for(const[a,b]of[['ufoX','ufoY'],['ufoTX','ufoTY']])if(Number.isFinite(q[a])&&Number.isFinite(q[b])&&q[a]>=x0&&q[a]<w+x0){const p=mp(Math.round(q[a]),clamp(Math.round(q[b]),0,h-1));q[a]=p.x;q[b]=p.y}}
  O.map=3;return O}
function news114(){if(!Q||Q.n114)return;Q.n114=1;log('Świat się połączył: skłot, Psia Dziura i stawy leżą teraz na tej samej mapie. Na zachód od Zajezdni droga prowadzi pod wiadukt, za Bractwem Rzęsy ścieżka schodzi nad stawy. Kopia zapisu sprzed zmiany została w przeglądarce.','l-good');showBigBanner('JEDNA MAPA','skłot i stawy są teraz w zasięgu spaceru','')}
function news116(){if(!Q||Q.n116)return;Q.n116=1;log('Mapa się rozsunęła: za bramą Zajezdni jest teraz sporo miejsca, a budynki stoją dalej od siebie. Między nimi przybyło nowych okolic. Kopia zapisu sprzed zmiany została w przeglądarce.','l-good')}
try{SH_EX.add('n114');SH_EX.add('n116')}catch(e){}

/* ---------- nazwy okolic ---------- */
{const _rg=region;region=function(x,y){if(!ground||!ground.B||(x>=0&&y<SH0))return _rg.apply(this,arguments);
  if(y>=SH0&&x>=-1)return Math.hypot(x-34,y-142)<7?'Las za Lunaparkiem · Obóz zastępu':'Las za Lunaparkiem';
  const z=zoneAt(x,y);if(z==='las')return x>=-100&&x<=-91&&y>=136&&y<=145?'Rdzawa Puszcza · Leśniczówka':'Rdzawa Puszcza';
  if(z==='st'){const X=x-STO[0],Y=y-STO[1],w=inb(x,y)&&ground[idx(x,y)]==='water';if(X>=67&&Y>=20&&Y<=60&&!w)return'Stawy · Osada Ludków';if(Math.hypot(x-ST_ISL.x,y-ST_ISL.y)<=4)return'Stawy · Wyspa z latarnią';if(w)return x>-24?'Stawy · Strumień':x<ST_C.x-12?'Stawy · Trzcinowa zatoka':'Stawy · Wielki Staw';return'Stawy · Brzeg'}
  if(z==='pd'){const Y=y-PDO[1];return x>-83?'Psia Dziura · Wąwóz':Y<=23?'Psia Dziura · Psiarnia':Y<=45?'Psia Dziura · Montownia':'Psia Dziura · Generator'}
  const X=x-SKO[0],Y=y-SKO[1],H=ROP_HOUSE;if(X>=73)return y>45?'Ścieżka nad stawy':'Pod wiaduktem';if(X>=H.x0-1&&X<=H.x1+1&&Y>=H.y0-1&&Y<=H.y1+1)return'Skłot · Opuszczony budynek';if(X>=55&&Y>=49&&Y<=62)return'Skłot · Tabor Rdzawych Kół';if(Y>=63)return'Skłot · Nieużytki';
  if(X<=27&&Y>=12&&Y<=44)return'Skłot · Stacja PALIWEX';if(X>=34&&Y>=38)return'Skłot · Skatepark';if(Y<=24&&X>=31)return'Skłot · Bloki pod Wiaduktem';return'Skłot pod Wiaduktem'}}

/* ---------- pierwsze wejście w okolicę ---------- */
let ZN114='';
setInterval(()=>{try{if(!player||!Q||state.mode!=='explore'||!ground||!ground.B||Q.standalone)return;const z=zoneAt(player.x,player.y);document.body.classList.toggle('stin',z==='st');if(z===ZN114)return;ZN114=z;updateHUD();
  if(z==='skl'&&player.x<-3&&!skQ().v){skQ().v=1;sfx('reload');log('Za nasypem wiaduktu: skłot. Dymy z beczek, materace w oknach, a dalej na zachodzie — stacja PALIWEX. Czuć ropę.','l-sys')}
  if(z==='skl'&&player.x>=-3)ZN114='brzeg';
  if(z==='st'&&!Q.rjV){Q.rjV=1;sfx('reload');log('Za moczarami Rzęsy otwiera się Wielki Staw. Na wschodnim brzegu dymią kominki maleńkich chatek na palach — to osada Ludków. Na środku wody, na wyspie, stoi zgaszona latarnia.','l-sys');log('RAJD I · WIELKIE PŁYWANIE — misja dla drużyny (najlepiej 2–4 graczy online). Pogadaj z Wójtem Szuwarkiem.','l-good')}
}catch(e){}},500);
/* nad stawem i w skłocie nie zaczyna się DOOM ani inwazja (tak było, gdy stały osobno) — jeśli już trwają, trwają wszędzie */
{const _d=doomTick;doomTick=function(){if((SKL.z||STW.z)&&!doomOn())return;return _d.apply(this,arguments)}}
{const _u=ufoTick;ufoTick=function(){if((SKL.z||STW.z)&&Q&&!(Q.ufo===1||Q.ufo===3))return;return _u.apply(this,arguments)}}

/* ---------- linia 17: nowe przystanki stają dopiero na gotowej mapie ---------- */
function lore114(){lorePlace([LORE_BY.tr8,LORE_BY.tr9])}
