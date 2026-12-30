/* ================= v121: NOWA ZAJEZDNIA — PLAN I ETAPY =================
   Zajezdnia zajmuje w świecie prostokąt BAZ (x 3..34, y 19..47; brzeg = mur). Wszystko tu jest we współrzędnych świata.
     mur121()     mur z modułów: w.mu={k rodzaj, n długość, i który z kolei, dx 1 = wzdłuż x, s ziarno}; rysuje go 99zz9j-zajezdnia-wyglad.js,
     DZ121        stałe działki pod budowy z OZ: at = rzecz do kliknięcia, r = [x0,y0,x1,y1] obrys ścian, dr = drzwi, pr = sprzęty,
     etap121()    stan bazy z postępu gry; ustaw121() przestawia działki, gdy coś się zmieni,
     PRZ121       kto kiedy przychodzi do Zajezdni (zanim przyjdzie, ma gone=true i cz121=1).
   W hali na torze stoi drezyna Kaśki (lore tram17). Linią 17 drużyna jeździ po mapie: 99zz9m-drezyna.js.
   Bramy: wschodnia (x=34, y 34..38) z drogą i torem, zachodnia (x=3, y 34..37) dla tramwaju do skłotu. Tor przelotowy: y=35.
   Zapis: map=4. Stare zapisy przerabia mig121(). */
const DZ121={
  dom3:{at:[5,44],r:[4,41,8,45],t:'concrete',fl:'floor',dr:[[6,41]],pr:[[7,42,'bed'],[7,44,'bed',{v:1}],[5,42,'boxes']]},
  dom1:{at:[13,44],r:[10,41,14,45],t:'scrap',h:40,mu:'dom',fl:'planks',dr:[[12,41]],pr:[[11,42,'bed'],[11,44,'boxes']]},
  dom2:{at:[17,44],r:[16,41,20,45],t:'wood',fl:'planks',dr:[[18,41]],pr:[[19,42,'bed',{v:2}],[19,44,'boxes']]},
  szkola:{at:[23,42],r:[22,41,26,45],t:'brick',fl:'floor',dr:[[25,41]],pr:[[23,44,'table'],[25,44,'table']]},
  bar:{at:[29,43],r:[28,41,32,45],t:'wood',fl:'planks',dr:[[28,42]],pr:[[31,42,'barrel',{kind:'water'}],[31,44,'boxes']]},
  ambul:{at:[17,31],r:[15,30,19,33],t:'brick',fl:'tiles',dr:[[19,32]],pr:[[16,31,'bed'],[18,31,'bed',{v:1}]]},
  ogrod:{at:[5,31]},kwat:{at:[6,26]},sklad:{at:[9,27]},warsz:{at:[11,27]},girl:{at:[29,31]},wieza:{at:[32,22]}};
const HAL121=[5,21,18,29],DYS121=[23,21,30,26];
for(const k in DZ121)OZ[k].at=DZ121[k].at.slice();
const dzialka121=(x,y)=>{for(const k in DZ121){const D=DZ121[k],r=D.r;if(r?x>=r[0]&&x<=r[2]&&y>=r[1]&&y<=r[3]:[[0,0],...(LORE_BY['oz_'+k].fp||[])].some(([a,b])=>D.at[0]+a===x&&D.at[1]+b===y))return k}return null};

/* ---------- mur ---------- */
const MUR121=[
  // [x, y, wzdłuż x?, moduły: rodzaj+długość]
  [3,19,1,'kon4 bet3 kon3 bla2 bet4 kon4 opo1 bla2 kon4 bet3 kon2'],
  [3,20,0,'bla2 kon4 bet3 opo1 kon3 fil1'],[3,38,0,'fil1 kon3 bla2 bet3'],
  [34,20,0,'bet3 bla2 kon4 opo1 kon3 fil1'],[34,39,0,'fil1 kon3 bla2 bet2'],
  [3,47,1,'bla1 bus7 bet3 bus7 opo1 bla2 bus7 kon4']];
const MUH121={kon:44,bet:36,bla:38,opo:30,fil:58};
function mur121(){let nr=0,wg=-1;for(const[x0,y0,dx,S]of MUR121){let k=0;for(const m of S.split(' ')){const t=m.slice(0,3),n=+m.slice(3);nr++;if(t==='bus')wg++;for(let i=0;i<n;i++,k++){const x=x0+(dx?k:0),y=y0+(dx?0:k),j=idx(x,y);props[j]=null;delete containers[j];
    walls[j]=t==='bus'?{t:'bus',h:30,v:wg%3,mur:1,nr:wg}:{t:t==='bet'?'concrete':t==='opo'?'tirewall':t==='fil'?'brick':'scrap',h:MUH121[t],v:nr%4,mu:{k:t,n,i,dx,s:nr}}}}}}

/* ---------- teren ---------- */
const G121=(x,y,t)=>{ground[idx(x,y)]=t},P121=(x,y,type,o)=>{const i=idx(x,y);return props[i]=Object.assign({type,v:0,seed:(x*73856093^y*19349663)>>>0},PROPDEF[type]||{},o||{})};
const B121=(a,b,c,d,f)=>{for(let y=b;y<=d;y++)for(let x=a;x<=c;x++)f(x,y)};
function pokoj121(r,t,h,fl,dr,mu){B121(r[0],r[1],r[2],r[3],(x,y)=>{const i=idx(x,y),e=x===r[0]||x===r[2]||y===r[1]||y===r[3];props[i]=null;delete containers[i];ground[i]=fl;walls[i]=e?{t,h:h||WH,v:(x*7+y*3)%3}:null;if(e&&mu)walls[i].dom=mu});for(const[x,y]of dr)walls[idx(x,y)]=null}
function lore121(id,x,y){const L=LORE_BY[id];if(!L)return;const F=[[0,0],...(L.fp||[])];
  if(L.at)for(const[a,b]of F){const j=idx(L.at.x+a,L.at.y+b);if(props[j]&&props[j].lore===id)props[j]=null}
  L.at={x,y};const s=iso(x+(L.cx||0),y+(L.cy||0)),m=F.slice().sort((p,q)=>(q[0]+q[1])-(p[0]+p[1]))[0];L.px=s.x;L.py=s.y;L.nx=x+m[0];L.ny=y+m[1];if(!LORE_AT.includes(L))LORE_AT.push(L);
  for(const[a,b]of F){const j=idx(x+a,y+b),g=a===m[0]&&b===m[1];walls[j]=null;props[j]={type:g?'lo_'+id:'loBlok',lore:id,seed:hs(id),block:1,u3:1,tall:g&&L.u>70?1:0}}}
function baza121(){
  const cz=(x,y)=>{const i=idx(x,y);walls[i]=null;props[i]=null;ELEV[i]=0;STW.dep[i]=0};
  // sprzątanie: wnętrze i pas dookoła
  const zost={};for(const k in containers){const x=xOf(+k),y=yOf(+k);if(bazW(x,y)){zost[x+','+y]=containers[k];delete containers[k]}}
  for(const L of LORE_AT.slice()){if(L.at&&L.at.x>=2&&L.at.x<=35&&L.at.y>=18&&L.at.y<=48){for(const[a,b]of[[0,0],...(L.fp||[])])props[idx(L.at.x+a,L.at.y+b)]=null}}
  B121(2,18,35,48,(x,y)=>{cz(x,y);const i=idx(x,y);if(M116.nowe)M116.nowe[i]=0;if(!bazW(x,y)){if(['road_l','asphalt'].includes(ground[i])&&(y<36||y>37))ground[i]='dirt';return}
    const n=fnoise(x/4.6,y/4.6,2301),m=fnoise(x/2.2,y/2.2,2302);ground[i]=n>.63?'grass':n<.3&&m>.5?'gravel':'dirt'});
  // droga i tor
  B121(3,36,35,37,(x,y)=>G121(x,y,x>30?(y===36?'road_l':'asphalt'):'gravel'));B121(3,34,34,35,(x,y)=>G121(x,y,'gravel'));B121(4,38,33,40,(x,y)=>G121(x,y,'gravel'));
  // plac
  B121(20,27,33,33,(x,y)=>G121(x,y,'concrete'));B121(4,30,7,33,(x,y)=>G121(x,y,'grass'));B121(8,32,12,33,(x,y)=>G121(x,y,'mud'));
  mur121();
  // hala tramwajowa: tor do środka
  pokoj121(HAL121,'brick',WH,'floor_m',[[18,23],[18,24],[18,25],[9,29],[14,29]]);
  P121(16,28,'workbench');P121(6,28,'piec');P121(17,22,'locker',{cont:0});P121(6,22,'tires');P121(13,26,'lamp');
  // dyspozytornia Bronki
  pokoj121(DYS121,'brick',WH,'floor',[[26,26]]);P121(24,22,'bed');P121(29,22,'table',{cont:1});P121(24,25,'boxes');
  // plac z ogniskiem
  P121(25,30,'fire');P121(19,28,'crate');P121(31,28,'crate',{sklad:1});P121(29,27,'board');P121(31,27,'terminal',{term:'quiz'});P121(32,33,'bell');
  for(const[x,y]of[[31,32],[19,27],[32,39],[15,39],[9,39],[23,39],[10,31]])P121(x,y,'lamp');
  // woda
  P121(PURI.x,PURI.y,'purifier');for(const[x,y]of[[8,30],[12,30],[8,33]])P121(x,y,'barrel',{kind:'water'});
  // targ
  P121(29,39,'stall',{v:21});P121(28,39,'boxes',{cont:1});P121(27,39,'boxes');
  // przed bramą
  P121(36,33,'sandbags');P121(36,39,'sandbags',{v:1});
  for(const k in zost){const[x,y]=k.split(',').map(Number),p=props[idx(x,y)];if(p&&!walls[idx(x,y)])containers[idx(x,y)]=zost[k]}
  // miejsca z opowieści
  lore121('kubki',28,27);lore121('oztab',24,27);lore121('zltab',26,33);lore121('wiata',28,33);lore121('a1bec',13,32);lore121('tram17',9,24);
  lore121('rakieta',39,27);lore121('a1h0',37,44);lore121('hustawka',42,28);
  // za dekoracjami spoza listy (tablice, wraki) nikt nie zostaje w murze
  for(const a of actors){if(!a.home)continue;if(a.faction==='hostile'&&bazW(a.x,a.y)){const s=freeNear(39,41,5);if(s){a.x=a.px=s.x;a.y=a.py=s.y;a.home={x:s.x,y:s.y}}continue}
    if(bazW(a.x,a.y)&&solid(a.x,a.y)){const s=freeNear(a.x,a.y,4);if(s){a.x=a.px=s.x;a.y=a.py=s.y;a.home={x:s.x,y:s.y}}}}
  ET121.k='';ET121.w=null;etapUstaw121();WORLD_GEN++;SX_BUS=null}
{const _r=rozsun;rozsun=function(){const r=_r.apply(this,arguments);try{baza121();TOR18.pola=null;tory18()}catch(e){console.error('nowa zajezdnia',e)}return r}}

/* ---------- działki i etapy ---------- */
const ET121={k:'',w:null};
const etap121=()=>!Q||!(Q.main>=2)?0:1;
// co stoi na działce: namiot (początek), plac budowy (po wodzie) albo gotowy budynek
const NAM121={dom1:[12,43,0],dom2:[18,43,1],dom3:[6,43,2],szkola:[24,43,3]};
function dzialkaRys121(k,st){const D=DZ121[k],r=D.r;if(r){B121(r[0],r[1],r[2],r[3],(x,y)=>{const i=idx(x,y);walls[i]=null;const p=props[i];if(!(p&&p.lore==='oz_'+k))props[i]=null;delete containers[i];ground[i]=st===2?D.fl:st===1?((x+y)%5?'concrete':'gravel'):fnoise(x/4.6,y/4.6,2301)>.55?'grass':'dirt'});
    if(st===2){B121(r[0],r[1],r[2],r[3],(x,y)=>{if((x===r[0]||x===r[2]||y===r[1]||y===r[3])&&!D.dr.some(q=>q[0]===x&&q[1]===y)){walls[idx(x,y)]={t:D.t,h:D.h||WH,v:(x*7+y*3)%3,dom:k}}});for(const[x,y,t,o]of D.pr)P121(x,y,t,Object.assign({u3:1},o))}
    else if(st===1){P121(r[0]+1,r[1]+1,'crate',{cont:0,bud:k});P121(r[2]-1,r[1]+1,'boxes',{bud:k});P121(r[0]+1,r[3]-1,'barrel',{kind:'rust',bud:k})}
    else if(NAM121[k]){const[x,y,v]=NAM121[k];P121(x,y,'tent',{v})}}
  else if(k==='ogrod'&&st===2)B121(4,30,7,33,(x,y)=>{if(!props[idx(x,y)])ground[idx(x,y)]=x%2?'mud':'grass'})}
function etapUstaw121(){if(!ground||!ground.B||!M116.nowe)return false;const e=etap121(),K=Object.keys(DZ121).map(k=>Q&&ozHas(k)?2:e?1:0).join('');if(ET121.k===K&&ET121.w===walls)return false;const st=ET121.w===walls?ET121.k:'';let i=0,n=0;for(const k in DZ121){const s=+K[i];if(st[i]!==K[i]){dzialkaRys121(k,s);n++;for(const a of[...actors]){if(!a.alive||a.gone||!solid(a.x,a.y)||dzialka121(a.x,a.y)!==k)continue;
        if(a.kind==='turret'||a.kind==='struct'){a.gone=true;a.alive=false;player.sruby+=a.spent||0;if(a.spentCz)addItem(player.inv,'czesci',a.spentCz);log(`${a.name} stoi na działce pod budynek. Kaśka ją rozbiera i oddaje materiały.`,'l-sys');continue}
        const z=freeNear(a.x,a.y,6);if(z){a.x=a.px=z.x;a.y=a.py=z.y;a.path=[];a.stepping=false;if(a.home&&dzialka121(a.home.x,a.home.y)===k)a.home={x:z.x,y:z.y}}}}i++}
  ET121.k=K;ET121.w=walls;if(n){WORLD_GEN++;F3.gen=-1}return n>0}
/* budowa stoi zawsze na swojej działce, także ta ze starego zapisu albo od innego gracza */
{const _p=ozPlace;ozPlace=function(k){const D=DZ121[k],v=Q.roz[k];if(D&&Array.isArray(v)&&(v[1]!==D.at[0]||v[2]!==D.at[1]))Q.roz=Object.assign({},Q.roz,{[k]:[v[0],D.at[0],D.at[1]]});etapUstaw121();return _p.apply(this,arguments)}}
setInterval(()=>{try{if(player&&Q&&g2Surf()&&state.mode!=='title'&&state.mode!=='over'&&mpLayer()===0&&etapUstaw121())computeFOV()}catch(e){if(!ET121.e){ET121.e=1;console.warn('etapy',e)}}},700);
{const _i=interactTile;interactTile=function(t){const p=t&&inb(t.x,t.y)&&props[idx(t.x,t.y)];if(p&&p.bud){approachAnd({x:t.x,y:t.y},()=>{face(player,t);sfx('ui');log(`Plac budowy: ${OZ[p.bud].n}. Budowę zamawia się przy tablicy rozbudowy.`,'l-chat')});return}return _i.apply(this,arguments)}}

/* ---------- kto kiedy przychodzi ---------- */
const pozPrzy121=()=>player&&(player.level||1)>=2||Q.main>=2||!!(Q.a1&&(Q.a1.s>0||Q.a1.old));
const PRZ121=[
  {d:'mech',ok:pozPrzy121,t:'Od strony torów słychać dzwonek. Przez bramę wtacza się wózek techniczny, a na nim ruda dziewczyna z kluczem francuskim. <b>Kaśka Iskra</b> zajmuje halę i rozpala piec.',b:['KAŚKA ISKRA','warsztat w hali znów działa']},
  {n:'Osadnik Gienek',ok:()=>player&&(player.level||1)>=2||Q.main>=2,t:'Za Kaśką przyszedł Gienek. Mówi, że szedł za światłem ogniska.'},
  {d:'onlyballs',ok:()=>player&&(player.level||1)>=3||Q.main>=2||Q.obGot,t:'Na placu pojawił się Onlyballs. Ustawia kręgle.'}];
function pozDj121(){return!!player&&((player.level||1)>=4||Q.main>=2)}                 // DJ-a stawia baza gry (djA)
const prz121=P=>actors.find(a=>a!==player&&a.kind==='npc'&&(P.d?a.dlg===P.d:a.name===P.n));
function przyjdz121(cicho){if(!player||!Q||!actors||!g2Surf()||mpLayer()!==0)return;for(const P of PRZ121){const a=prz121(P);if(!a||!a.alive||a.follower)continue;if(!P.ok()){if(!a.gone){a.gone=true;a.cz121=1}continue}
    if(!a.gone||!(a.cz121||a.home&&bazW(a.home.x,a.home.y)))continue;a.gone=false;a.cz121=0;const h=a.home||{x:a.x,y:a.y};if(cicho||state.mode!=='explore'){a.x=a.px=h.x;a.y=a.py=h.y;continue}
    const s=freeNear(33,36,3);if(s){a.x=a.px=s.x;a.y=a.py=s.y;a.path=[];const w=a.wander;npcWalk(a,h,'stay');a.jWander=w}else{a.x=a.px=h.x;a.y=a.py=h.y}
    log(P.t.replace(/<[^>]+>/g,''),'l-good');if(P.b){sfx('bell');whenFree(()=>showBigBanner(P.b[0],P.b[1],'ufo'))}
    if(P.d==='mech')tip3('kaska121',P.t)}}
setInterval(()=>{try{if(player&&player.alive&&Q&&state.mode==='explore'&&!modalKind)przyjdz121()}catch(e){if(!ET121.p){ET121.p=1;console.warn('przyjście',e)}}},900);
{const _n=newGame;newGame=function(){const r=_n.apply(this,arguments);try{etapUstaw121();przyjdz121(true)}catch(e){console.warn('start 121',e)}return r}}
{const _s=startAct2;startAct2=function(){przyjdz121(true);return _s.apply(this,arguments)}}

/* ---------- stare zapisy: baza sprzed 121 → nowy plan ---------- */
const st120=(x,y)=>x>=3&&x<=19&&y>=27&&y<=45;                 // dawna Zajezdnia w świecie
const mp121=(x,y)=>{if(st120(x,y))return mp(x,y-12);return{x,y}};
function mig121(D){try{const k=SKEY+'-przed121',raw=localStorage.getItem(SKEY);if(raw&&!localStorage.getItem(k)&&JSON.parse(raw).map===3)localStorage.setItem(k,raw)}catch(e){}
  const O=Object.assign({},D),xy=o=>{if(!o||typeof o!=='object'||!Number.isFinite(o.x)||!Number.isFinite(o.y))return o;const X=Math.round(o.x),Y=Math.round(o.y),p=mp121(X,Y);return p.x===X&&p.y===Y?o:Object.assign({},o,{x:p.x,y:p.y},Number.isFinite(o.px)?{px:p.x,py:p.y}:{})};
  const c=i=>{i=+i;if(!Number.isInteger(i)||i<0||i>=N)return i;const p=mp121(xOf(i),yOf(i));return idx(p.x,p.y)},M=o=>{if(!o||typeof o!=='object'||Array.isArray(o))return o;const n={};for(const k in o)n[c(k)]=o[k];return n};
  O.C=M(D.C);{const a=idx(34,16),b=idx(38,16);if(O.C&&O.C[a]){O.C[b]=O.C[a];delete O.C[a]}}
  O.P=xy(D.P);if(O.P===D.P)O.P=Object.assign({},D.P);for(const k of['A','B','K'])if(Array.isArray(D[k]))O[k]=D[k].map(xy);
  if(typeof D.E==='string'&&D.E.length>=idx(19,45)){const e=D.E.split('');let zn=0;for(let y=28;y<45;y++)for(let x=4;x<19;x++)if(e[idx(x,y)]==='1')zn++;if(zn>60)B121(BAZ.x0,BAZ.y0,BAZ.x1,BAZ.y1,(x,y)=>{e[idx(x,y)]='1'});O.E=e.join('')}
  if(D.Q&&typeof D.Q==='object'){const q=O.Q=Object.assign({},D.Q);if(q.roz&&typeof q.roz==='object'){const r=q.roz={...q.roz};for(const k in r)if(DZ121[k]&&Array.isArray(r[k]))r[k]=[r[k][0],...DZ121[k].at]}if(q.jr&&typeof q.jr==='object'){const r=q.jr={...q.jr};for(const k in r)r[k]=xy(r[k])}}
  O.map=4;return O}
function napraw121(st){ // po wczytaniu: nikt i nic nie zostaje w ścianie ani na działce
  for(const a of[...actors]){if(!a.alive||a.gone||!inb(a.x,a.y)||!bazW(a.x,a.y))continue;
    if(a.kind==='npc'&&st&&a.home&&bazW(a.home.x,a.home.y)&&!a.osad&&!a.journey){a.x=a.px=a.home.x;a.y=a.py=a.home.y}
    if(a.kind==='turret'||a.kind==='struct'){if(solid(a.x,a.y)||dzialka121(a.x,a.y)||cheb(a,PURI)<2){a.gone=true;a.alive=false;player.sruby+=a.spent||0;if(a.spentCz)addItem(player.inv,'czesci',a.spentCz)}continue}
    if(solid(a.x,a.y)){const s=freeNear(a.x,a.y,6);if(s){a.x=a.px=s.x;a.y=a.py=s.y;a.path=[]}}
    if(st&&a.faction==='hostile'){const s=freeNear(40,40,5);if(s){a.x=a.px=s.x;a.y=a.py=s.y}}}
  if(solid(player.x,player.y)){const s=freeNear(player.x,player.y,8);if(s){player.x=player.px=s.x;player.y=player.py=s.y;player.path=[]}}}
{const _s=serialize;serialize=function(){const d=_s.apply(this,arguments);d.map=4;return d}}
{const _a=applySave;applySave=function(D){const m=D&&typeof D==='object'?D.map:4,st=m!==4;if(m===3)D=mig121(D);if(m===3||m===4)D=Object.assign({},D,{map:3});const r=_a.call(this,D);
  try{etapUstaw121();if(Q.roz)for(const k in DZ121)if(ozHas(k))ozPlace(k);napraw121(st);for(const P of PRZ121){const a=prz121(P);if(a&&a.gone&&a.alive)a.cz121=1}przyjdz121(true);if(st&&!SH.applying)whenFree(()=>news121());computeFOV();snapCam()}catch(e){console.warn('zapis 121',e)}return r}}
function news121(){if(!Q||Q.n121)return;Q.n121=1;log('Zajezdnia urosła. Środek to plac z ogniskiem, Kaśka ma warsztat w hali tramwajowej, a każdy budynek stoi na swojej działce. Kopia zapisu sprzed zmiany została w przeglądarce.','l-good');showBigBanner('NOWA ZAJEZDNIA','rozejrzyj się: wszystko ma swoje miejsce','ufo')}
try{SH_EX.add('n121')}catch(e){}

/* ---------- nazwy miejsc w bazie ---------- */
const MIE121=[[HAL121,'Zajezdnia · Hala tramwajowa'],[DYS121,'Zajezdnia · Dyspozytornia'],[[4,30,14,33],'Zajezdnia · Wodopój'],[[19,27,33,33],'Zajezdnia · Plac'],[[21,34,34,38],'Zajezdnia · Brama i przystanek'],[[27,38,33,46],'Zajezdnia · Targ'],[[4,38,26,46],'Zajezdnia · Osiedle']];
{const _r=region;region=function(x,y){const X=Math.round(x),Y=Math.round(y);if(GEOW&&ground&&ground.B&&bazW(X,Y)){for(const[r,n]of MIE121)if(X>=r[0]&&X<=r[2]&&Y>=r[1]&&Y<=r[3])return n;return'Zajezdnia'}return _r.apply(this,arguments)}}
/* Kucharz Bolo stoi za ladą, a nie w drzwiach baru */
{const _f=ozFolk;ozFolk=function(){const r=_f.apply(this,arguments);const a=actors.find(a=>a.osad==='bar');if(a&&!a.lada121&&!solid(30,44)){a.lada121=1;a.wander=false;a.x=a.px=30;a.y=a.py=44;a.home={x:30,y:44};a.path=[];a.stepping=false}return r}}
