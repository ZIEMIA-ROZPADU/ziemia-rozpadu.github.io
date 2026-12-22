/* ================= 116: SZERSZA MAPA =================
   Świat powstaje w starych współrzędnych („plan”), a rozsun() przenosi go na większą siatkę: każde miejsce przesuwa się w całości,
   a w przerwy wchodzi nowy teren. Zasady przesunięć (XG, YG, mp, stare, geo) są w bazie, przy stałych siatki.
   Nowe miejsca stawia nowe116() już we współrzędnych świata. Postacie dopisujemy zawsze na końcu listy (kolejność pamięta zapis). */

const M116={nowe:null};                                  // 1 = pole, którego nie było na starej mapie
const NAT116=new Set(['dirt','sand','grass','mud','gravel','rubble']);
const DROGA116=new Set(['road_l','asphalt']);

function rozsun(){
  const g0=ground,v0=gvar,w0=walls,p0=props,e0=ELEV,d0=STW.dep,c0=containers,OI=(x,y)=>y*MW+x-WX0;
  const G=new Array(N).fill('dirt'),V=new Uint8Array(N),W=new Array(N).fill(null),P=new Array(N).fill(null),E=new Float32Array(N),D=new Uint8Array(N),NW=new Uint8Array(N);
  const R=mulberry32(11600),pole=(x,y)=>{const i=OI(x,y);return{i,g:g0[i],w:w0[i],p:p0[i],e:e0[i]}};
  // 1. to, co było
  for(let y=0;y<OMH;y++)for(let x=WX0;x<OX1;x++){const q=mp(x,y),i=OI(x,y),j=OI(q.x,q.y);G[j]=g0[i];V[j]=v0[i];W[j]=w0[i];P[j]=p0[i];E[j]=e0[i];if(d0)D[j]=d0[i]}
  // 2. nowy teren
  for(let y=0;y<MH;y++)for(let x=WX0;x<WX1;x++){const q=polePl(x,y);if(!q.n)continue;const j=OI(x,y);NW[j]=1;V[j]=(R()*4)|0;
    const n=fnoise(x/5.2,y/5.2,1161),m=fnoise(x/2.8,y/2.8,1162),n0=n<.3?'dirt':n<.38?'sand':m>.8?'dirt':'grass';
    if(x<0||y>=GYS+36&&(x<GXS||x>=GXS+100)){G[j]=n0;continue}
    // sąsiedzi z dwóch stron przerwy
    let A,B,t=.5;
    {const a=odwr(XG,x,99);if(a[1]){let s=0;for(const[g,d]of XG){if(x<g+s+d){const yl=odwr(YG[bnd(g-1)],Math.min(y,127),97)[0],yr=odwr(YG[bnd(g)],Math.min(y,127),97)[0];A=pole(g-1,yl);B=pole(g,yr);t=(x-g-s+1)/(d+1);break}s+=d}}
      else if(y>=GYS+30){A=pole(a[0],97);B=pole(clamp(x-GXS,0,99),98);t=(y-GYS-29)/7}
      else{const L=YG[bnd(a[0])];let s=0;for(const[g,d]of L){if(y<g+s+d){B=pole(a[0],g);A=g?pole(a[0],g-1):B;t=(y-g-s+1)/(d+1);break}s+=d}}}
    if(!A){G[j]=n0;continue}
    const C=t<.5?A:B,jar=x<=66&&q.y>=59&&y<GYS+30;                      // w wąwozie przerwa powtarza skałę, żeby ścieżka została ścieżką
    if(A.w&&B.w&&A.w.t===B.w.t||jar&&C.w&&C.w.t==='cliff'){const w=C.w||A.w;W[j]={t:w.t,h:w.h,v:(R()*3)|0};G[j]=C.g;E[j]=C.w?C.e:A.e*(1-t)+B.e*t;continue}
    if(jar){G[j]=C.g;E[j]=C.e;continue}
    E[j]=(A.w?0:A.e)*(1-t)+(B.w?0:B.e)*t;
    if(A.p&&B.p&&A.p.type==='pipe'&&B.p.type==='pipe'||A.p&&A.p.type==='pipe'&&A.p.dir==='y'){P[j]=Object.assign({},A.p,{broken:0,seed:(x*73856093^y*19349663)>>>0});G[j]=NAT116.has(A.g)?A.g:'dirt';continue}
    if(A.g===B.g&&!NAT116.has(A.g)&&!['floor','floor_m','concrete','rad','tar'].includes(A.g)||DROGA116.has(A.g)&&DROGA116.has(B.g)||A.g==='planks'&&B.g==='planks'){G[j]=C.g;if(A.g==='water'&&d0)D[j]=d0[C.i];continue}
    if((A.g==='rubble'||A.g==='gravel')&&(B.g==='rubble'||B.g==='gravel')){G[j]=C.g;continue}
    const s=hash2(x,y,1163),K=fnoise(x/3.4,y/3.4,1164)*.5+t*.6+s*.2<.62?A:B,mokro=A.g==='mud'&&B.g==='mud';
    G[j]=mokro?(s<.6?'mud':'grass'):NAT116.has(K.g)&&K.g!=='rubble'&&m<.66?K.g:n0}
  // 3. rzeczy z adresami pól
  const cn={};for(const k in c0){const p=mp(xOf(+k),yOf(+k));cn[OI(p.x,p.y)]=c0[k]}
  const mv=o=>{const p=mp(Math.round(o.x),Math.round(o.y)),dx=p.x-Math.round(o.x),dy=p.y-Math.round(o.y);for(const k of['x','px','sx'])if(typeof o[k]==='number')o[k]+=dx;for(const k of['y','py','sy'])if(typeof o[k]==='number')o[k]+=dy;
    for(const k of['home','camp'])if(o[k]&&typeof o[k].x==='number'){const q=mp(o[k].x,o[k].y);o[k]=Object.assign({},o[k],{x:q.x,y:q.y})}};
  ground=G;gvar=V;walls=W;props=P;ELEV=E;STW.dep=D;containers=cn;explored=new Uint8Array(N);visible=new Uint8Array(N);
  ground.B=[WX0,WX1,MH];gridSet();M116.nowe=NW;
  for(const a of actors)mv(a);for(const c of corpses)mv(c);if(PURI)mv(PURI);
  for(const o of[MARCIN_POD,BC_POS,ARC2_POS,...Object.values(IQP)])if(o&&typeof o.x==='number')Object.assign(o,mp(o.x,o.y));
  for(const L of LORE_AT){if(!L.at)continue;const p=mp(L.at.x,L.at.y),q=L.nx!=null&&!L.flat?mp(L.nx,L.ny):null,s=iso(p.x+(L.cx||0),p.y+(L.cy||0));L.at=p;L.px=s.x;L.py=s.y;if(q){L.nx=q.x;L.ny=q.y}}
  geoSet(1);
  Object.assign(STW.sum,{x:30+STO[0],y:44+STO[1],vx:0,vy:0,tx:0,ty:0,gx:30+STO[0],gy:44+STO[1]});
  zachod116();miejsca116();try{sadzawki116();skaly116()}catch(e){console.error('skały',e)}zarosla116();WORLD_GEN++;SX_BUS=null}

/* ---------- pędzle ---------- */
const n116=(x,y)=>inb(x,y)&&!!M116.nowe[idx(x,y)];
const g116=(x,y,t,all)=>{if(all?inb(x,y):n116(x,y)){const i=idx(x,y);walls[i]=null;props[i]=null;ground[i]=t;STW.dep[i]=0}};
const w116=(x,y,t,h)=>{if(n116(x,y)){const i=idx(x,y);walls[i]={t,h:h||WH,v:(x*7+y*3)%3};props[i]=null;if(t==='cliff')ELEV[i]=2+fnoise(x/4,y/4,1144)*2.6}};
const p116=(x,y,type,o)=>{if(!n116(x,y))return null;const i=idx(x,y);if(walls[i])return null;return props[i]=Object.assign({type,v:(hash2(x,y,1170)*4)|0,seed:(x*73856093^y*19349663)>>>0},PROPDEF[type]||{},o||{})};
const c116=(x,y,name,items)=>{if(p116(x,y,'crate'))containers[idx(x,y)]={name,items}};
const tab116=(x,y,text,tx)=>p116(x,y,'tabl',{text,tx});

/* ---------- zachód: nasyp, przejścia, łąki nad stawem ---------- */
function zachod116(){
  // północ: skarpa nad skłotem i Psią Dziurą
  for(let y=0;y<12;y++)for(let x=WX0;x<0;x++)if(x<=-75||x===-1||y<4+fnoise(x/5,2.5,1165)*5||x<=-72)w116(x,y,'cliff',WH);
  // przejście przy moczarach przesunęło się razem z torami: stare zamykamy, nowe otwieramy
  for(let y=62;y<=66;y++){const i=idx(-1,y);walls[i]={t:'cliff',h:38,v:y%3};props[i]=null;ELEV[i]=1.5+fnoise(y/4,.5,1143)*1.3}
  for(let y=74;y<=78;y++){g116(-1,y,y===74||y===78?'dirt':'gravel',1);ELEV[idx(-1,y)]=0}
  for(let y=75;y<=77;y++)for(const x of[-3,-2]){const i=idx(x,y);if(!walls[i]&&!props[i])ground[i]=(x+y)%3?'gravel':'dirt'}
  for(let y=90;y<108;y++){w116(-1,y,'cliff',Math.round(30+fnoise(y/4,.5,1143)*18));w116(-108,y,'cliff');w116(-107,y,'cliff');for(let x=-106;x<=-83;x++)if(y<92+fnoise(x/4,7.5,1166)*4)w116(x,y,'cliff')}
  // ścieżki ze skłotu nad staw
  const o=y=>Math.round(Math.sin(y*.21)*1.2);for(let y=90;y<108;y++){for(const x of[-3+Math.min(0,o(y)-1),-2+Math.min(0,o(y)-1)])g116(x,y,hash2(x,y,1167)<.62?'gravel':'dirt');for(let x=-42;x<=-39;x++)if(hash2(x,y,1168)<.8)g116(x+o(y),y,hash2(x,y,1167)<.6?'gravel':'dirt')}
  for(let y=88;y<=91;y++)for(let x=-4;x<=-2;x++){const i=idx(x,y);if(walls[i]&&walls[i].t==='cliff'&&x>-4){walls[i]=null;ground[i]='gravel';ELEV[i]=0}}
}

/* ---------- nowe miejsca ---------- */
function miejsca116(){
  const izba=(x0,y0,x1,y1,dx,dy,t,fl)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)if((x===x0||x===x1||y===y0||y===y1)&&!(x===dx&&y===dy))w116(x,y,t,WH);else g116(x,y,fl)};
  const grzadka=(x0,y0,x1,y1)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){g116(x,y,'mud');if((y-y0)%2===0&&hash2(x,y,1171)<.75)p116(x,y,'reeds')}};
  const autobus=(x,y)=>{for(let k=0;k<5;k++)w116(x+k,y,'bus',30)};
  // plac przed bramą: szeroko, z wrakami na poboczu
  p116(24,32,'car',{v:1});p116(29,41,'car',{v:3});p116(26,31,'tires');p116(27,43,'barrel',{kind:'rust'});p116(23,41,'lamp');p116(29,33,'lamp');
  tab116(25,41,'ZAJEZDNIA','„ZAJEZDNIA 17. Przyjmujemy: wodę, części, wiadomości. Nie przyjmujemy: wymówek”. Strzałka na północ dopisana farbą: „tam nie, tam Smolarz”.');
  // zapas przy włazie do Kolektora: mapa jest szersza, więc po drodze zbiera się mniej amunicji
  c116(30,49,'Torba kanalarza',[{id:'a9',qty:16},{id:'bandaz',qty:3},{id:'apteczka',qty:1}]);p116(29,50,'sandbags');
  // między wysypiskiem a Zajezdnią: osmolone pole i ostrzeżenie
  for(let y=13;y<=17;y++)for(let x=1;x<=21;x++)if(hash2(x,y,1172)<.5-(y-13)*.1)g116(x,y,'tar');
  for(const[x,y]of[[4,15],[9,17],[16,15],[19,18]])p116(x,y,'tires');p116(13,16,'tirefire');
  tab116(14,21,'DYM = SMOLARZ','„Dalej wysypisko opon i Smolarz. On nie wychodzi po gości. Goście przychodzą do niego sami, zwykle raz” (zalecany poziom 7).');
  // cmentarz autobusów za Zajezdnią
  autobus(3,49);autobus(11,50);autobus(5,54);autobus(13,55);for(let y=48;y<=58;y++)for(let x=1;x<=19;x++)if(!walls[idx(x,y)]&&hash2(x,y,1173)<.45)g116(x,y,hash2(x,y,1174)<.5?'gravel':'rubble');
  p116(9,49,'tires');p116(10,54,'barrel',{kind:'rust'});p116(4,57,'boxes');c116(9,57,'Skrzynka mechanika',[{id:'czesci',qty:3},{id:'sruby',qty:25},{id:'szmaty',qty:2}]);
  tab116(20,51,'ZŁOM MPK','„Zajezdnia złomowania MPK. Wozy czekają na części od 2061 r. Części czekają na wozy.”');
  // ogródki działkowe na północ od drogi
  izba(33,15,37,18,35,18,'wood','planks');p116(34,16,'bed');p116(36,16,'table');grzadka(32,20,38,23);tab116(40,22,'ROD „KALINA”','„Rodzinne Ogródki Działkowe KALINA. Po Rozpadzie zebrania zarządu odbywają się w piwnicy. Nikt nie wyszedł z ostatniego.”');
  c116(34,17,'Skrzynka działkowca',[{id:'ziola',qty:3},{id:'drewno',qty:2},{id:'woda',qty:1}]);
  izba(47,14,51,17,49,17,'wood','planks');p116(48,15,'boxes');p116(50,15,'table');grzadka(46,19,49,22);grzadka(52,19,55,22);p116(43,20,'fire');p116(43,18,'tent');
  // zagajnik pod masztem
  p116(72,19,'tent');p116(76,20,'tent');p116(74,18,'fire');c116(77,17,'Plecak zwiadowcy',[{id:'a9',qty:10},{id:'bandaz',qty:2},{id:'konserwa',qty:1}]);
  // stare stanowiska między Stacją a schronem
  for(const[x,y]of[[68,53],[69,53],[70,54],[80,53],[81,53],[79,54],[74,58],[75,58]])p116(x,y,'sandbags');p116(66,57,'car',{v:4});p116(83,58,'car',{v:2,burn:1});p116(73,54,'barrel',{kind:'toxic'});p116(77,57,'tires');
  c116(69,55,'Skrzynia obsługi działa',[{id:'a762',qty:8},{id:'proch',qty:2},{id:'granat',qty:1}]);
  tab116(76,51,'POLIGON','„TEREN WOJSKOWY. Ćwiczenia odwołano. Wojsko też.”');
  // hałda między kopalnią a gazownią
  for(let y=54;y<=61;y++)for(let x=105;x<=119;x++){const d=Math.hypot((x-112)/6.4,(y-57.5)/3.2);if(d<1)w116(x,y,'rock',Math.round(20+30*(1-d)));else if(d<1.35)g116(x,y,'gravel')}
  p116(103,56,'cart');p116(103,59,'timber');p116(121,57,'cart');c116(121,60,'Skrzynka z hałdy',[{id:'wegiel',qty:3},{id:'ruda',qty:2},{id:'konserwa',qty:1}]);
  tab116(101,54,'HAŁDA','„Hałda nr 7. Zakaz zjeżdżania na sankach”. Ktoś zostawił obok sanki.');
  // skarpa nad więzieniem
  for(let x=87;x<WX1;x++)for(let y=0;y<4+fnoise(x/5,9.5,1165)*4;y++)if(n116(x,y)&&(x>=93||y<3))w116(x,y,'cliff',WH);
  // polana w lesie na zachód od lunaparku
  const las=[9,152];for(let y=las[1]-5;y<=las[1]+5;y++)for(let x=las[0]-5;x<=las[0]+5;x++)if(Math.hypot(x-las[0],y-las[1])<5.2)g116(x,y,hash2(x,y,1175)<.6?'dirt':'grass');
  p116(8,150,'tent',{v:4});p116(11,151,'fire');p116(6,154,'wagonik');p116(12,154,'boxes');c116(9,155,'Kufer woltyżerki',[{id:'stym',qty:1},{id:'szmaty',qty:4},{id:'sruby',qty:40}]);
  tab116(14,150,'CYRK','„CYRK JEDZIE DALEJ. My zostajemy”. Podpisane kopytem.');
  for(let x=-6;x<=22;x++){const y=164+Math.round(Math.sin(x*.4)*1.3);g116(x,y,'dirt');g116(x,y+1,hash2(x,y,1176)<.6?'gravel':'dirt')}
  // pole namiotowe nad stawem
  p116(-58,98,'tent');p116(-54,100,'tent',{v:2});p116(-61,101,'tent',{v:3});p116(-57,102,'fire');p116(-65,97,'car',{v:0});c116(-52,98,'Lodówka turystyczna',[{id:'konserwa',qty:2},{id:'woda',qty:2},{id:'bimber',qty:1}]);
  tab116(-47,100,'POLE NAMIOTOWE','„Doba 5 zł, od namiotu 3 zł, od koszmaru gratis.”');
}

/* ---------- drzewa, głazy i trzciny na nowym terenie: zawsze pojedynczo, żeby nic nie zamknęło przejścia ---------- */
function zarosla116(){
  const wolne=(x,y)=>{for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++){const X=x+a,Y=y+b;if(!inb(X,Y))continue;const i=idx(X,Y);if(walls[i]||props[i]&&props[i].type!=='reeds'||containers[i])return false}return true};
  const luz=(x,y)=>x>=0&&y>=33&&y<=40||y>=73&&y<=79&&x>=-4||x>=22&&x<=30&&y>=29&&y<=46||x>=68&&x<=75&&y>=126&&y<=136||x<0&&x>=-6&&y>=60&&y<=108||y>=162&&y<=167&&x<=24&&x>=-8;
  for(let y=0;y<MH;y++)for(let x=WX0;x<WX1;x++){const i=idx(x,y);if(!M116.nowe[i]||walls[i]||props[i])continue;const g=ground[i],h=hash2(x,y,1180);
    if(g==='mud'){if(h<.16)p116(x,y,'reeds');continue}if(!NAT116.has(g)||luz(x,y)||!wolne(x,y))continue;
    const d=fnoise(x/6.4,y/6.4,1181),gesto=y>=GYS+36||x<-82||x>=63&&x<=86&&y<=24?.2:0,p=.035+Math.max(0,d-.42)*.5+gesto;
    if(h<p*.72)p116(x,y,'tree');else if(h<p)p116(x,y,'rock');else if(h>.994)p116(x,y,hash2(x,y,1182)<.5?'tires':'barrel',{kind:'rust'})}
  bedsOrient();
}

/* ---------- mieszkańcy nowych miejsc (na końcu listy!) ---------- */
function postacie116(){for(const[t,x,y,g]of[['pies',70,21,'n116a'],['pies',79,21,'n116a'],['chrzaszcz',72,56,'n116b'],['chrzaszcz',78,55,'n116b'],['ryjowa',100,57,'n116c'],['ryjowa',102,61,'n116c'],['chrzaszcz',4,146,'n116d'],['chrzaszcz',14,158,'n116d']]){const s=free114(x,y);if(!s)continue;const a=enemy(t,s.x,s.y,g);a.x116=1}}

{const _bw=buildWorld;buildWorld=function(){geoSet(0);const r=_bw.apply(this,arguments);try{rozsun();postacie116()}catch(e){console.error('szersza mapa',e);geoSet(1)}return r}}
geoSet(1);
{const _as=applySave;applySave=function(D){const old=D&&typeof D==='object'&&D.map!==3,r=_as.apply(this,arguments);if(old)for(const a of actors)if(a.x116&&a.home){a.x=a.px=a.home.x;a.y=a.py=a.home.y;a.hp=a.maxHp;a.alive=true;a.gone=false}return r}}

/* ---------- nazwy okolic ---------- */
const OKO116=[[22,0,30,33,'Pole za wysypiskiem'],[0,14,21,25,'Pole za wysypiskiem'],[22,34,30,39,'Stara droga'],[22,40,30,62,'Plac za bramą'],[0,46,21,60,'Cmentarz autobusów'],[31,13,56,24,'Ogródki „Kalina”'],[57,13,92,24,'Zagajnik pod masztem'],[57,49,92,62,'Stary poligon'],[93,50,125,63,'Hałda nr 7'],[93,0,125,11,'Skarpa nad Siódemką'],[0,134,19,191,'Las za Lunaparkiem · Cyrkowa polana'],[-82,90,-1,107,'Łąki nad stawem'],[-108,90,-83,107,'Rdzawa Puszcza']];
{const _r=region;region=function(x,y){if(!GEOW||!ground||!ground.B)return _r.apply(this,arguments);const X=Math.round(x),Y=Math.round(y);if(inb(X,Y)&&M116.nowe&&M116.nowe[idx(X,Y)])for(const o of OKO116)if(X>=o[0]&&X<=o[2]&&Y>=o[1]&&Y<=o[3])return o[4];
  if(x<0)return _r.apply(this,arguments);const s=stare(x,y);return _r.call(this,s.x,s.y)}}
