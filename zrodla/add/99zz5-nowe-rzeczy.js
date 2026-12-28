/* ================= v119: NOWE BRONIE I UBRANIA =================
   Rzeczy: ITEMS poniżej, ikony zapasowe w IK, obrazki w zrodla/ikony (rysunki: narzedzia/ikony/rysunki2.py).
   `vis` to dalej RODZAJ broni (dźwięk, rozrzut, zasięg ciosu). Własny WYGLĄD ma broń wpisana do WYG20:
     2D: P2W (palna) albo MEL20 (biała) i jej długość w P2WM, 3D: GUN20 (palna) albo BIA20 (biała).
   Sklepy: SKLEP20A (Zajezdnia), SKLEP20B (Matka Rzęsa). Stare zapisy dostają towar raz (Q.shop20). */
Object.assign(ITEMS,{
  saperka:{name:'Saperka',type:'weapon',t:1,ap:3,dmg:[3,8],range:1,crit:6,price:40,vis:'axe',desc:'Kopie, rąbie, smaży jajecznicę. Obrona Cywilna wydawała jedną na dwóch, więc zawsze ktoś kopał rękami.'},
  kij:{name:'Kij z gwoździami',type:'weapon',t:1,ap:3,dmg:[4,9],range:1,crit:5,price:35,vis:'pipe',desc:'Bejsbolu nikt tu nie pamięta. Kij pamiętają wszyscy.'},
  tasak:{name:'Tasak rzeźnicki',type:'weapon',t:2,ap:2,dmg:[4,10],range:1,crit:8,price:95,vis:'machete',desc:'Z masarni „Rzeźnia nr 4”. Szybki i ciężki, a krew na nim jest starsza niż ty.'},
  widly:{name:'Widły',type:'weapon',t:2,ap:3,dmg:[6,13],range:1,crit:8,price:110,vis:'axe',desc:'Cztery zęby, cztery argumenty. Klasyka każdego powstania.'},
  lancuch:{name:'Łańcuch z kłódką',type:'weapon',t:2,ap:3,dmg:[5,14],range:1,crit:4,price:95,vis:'pipe',desc:'Pilnował roweru. Rower i tak ukradli.'},
  szabla:{name:'Szabla ułańska',type:'weapon',t:3,ap:3,dmg:[8,16],range:1,crit:12,price:260,vis:'machete',desc:'Wisiała nad telewizorem. Na czołgi się nie nadaje, na Kolumnę owszem.'},
  kluczH:{name:'Klucz do rur „Siódemka”',type:'weapon',t:3,ap:4,dmg:[9,18],range:1,crit:3,price:200,vis:'hammer',desc:'Cztery kilo hydrauliki. Odkręca zawory, zakręca rozmowy.'},
  rewolwer:{name:'Rewolwer „Szeryf”',type:'weapon',t:3,ranged:true,ap:4,dmg:[11,20],range:11,acc:10,ammo:'a9',magSize:6,crit:8,price:330,vis:'pistol',desc:'Rękojeść z kości, lufa jak rura od pieca. Poprzedni właściciel miał gwiazdę z puszki po piwie.'},
  dubelt:{name:'Dubeltówka myśliwska',type:'weapon',t:2,ranged:true,ap:5,dmg:[10,21],range:6,acc:3,ammo:'a12',magSize:2,crit:4,price:230,vis:'shotgun',desc:'Po dziadku z koła łowieckiego. Dwa strzały, potem trzeba umieć biegać.'},
  pepesza:{name:'PM Pepesza',type:'weapon',t:3,ranged:true,ap:5,dmg:[4,8],range:8,acc:-3,ammo:'a9',magSize:35,burst:4,price:400,vis:'smg',desc:'Bęben na trzydzieści pięć naboi i nacięcia na kolbie. Celność nadrabia liczbą.'},
  gajowy:{name:'Karabin „Gajowy”',type:'weapon',t:3,ranged:true,ap:5,dmg:[9,17],range:14,acc:13,ammo:'a762',magSize:10,crit:6,price:340,vis:'rifle',desc:'Samopowtarzalny, ze składanym bagnetem. Lasu już nie ma, gajowi zostali.'},
  luk:{name:'Łuk z nart',type:'weapon',t:1,ranged:true,ap:4,dmg:[6,11],range:10,acc:6,ammo:'belty',magSize:1,crit:8,price:75,vis:'crossbow',desc:'Dwie narty, linka hamulcowa i zero prochu. Strzela bełtami, a bełty często da się dokupić u Bractwa.'},

  kapelusz:{name:'Kapelusz leśnika',type:'armor',slot:'helm',cls:'Nakrycie głowy',dr:0,ac:3,price:40,desc:'Z piórkiem. Ptak, od którego pochodzi, miał ich potem o jedno mniej.'},
  beret:{name:'Moherowy beret',type:'armor',slot:'helm',cls:'Nakrycie głowy',dr:0,ac:3,rad:8,price:60,desc:'Moher zatrzymuje pył, wiatr i cudze zdanie.'},
  kaskMoto:{name:'Kask motocyklowy',type:'armor',slot:'helm',cls:'Hełm',dr:2,ac:3,price:180,desc:'Szybka pęknięta, bursztynowa. Świat przez nią wygląda jak zachód słońca, czyli lepiej.'},
  maskaSpaw:{name:'Maska spawacza',type:'armor',slot:'helm',cls:'Maska',dr:2,ac:2,rad:12,price:190,desc:'Napis „NIE PATRZ” jest po stronie wroga. Zwykle za późno go czyta.'},
  sweter:{name:'Sweter z owczej wełny',type:'armor',cls:'Ubranie',dr:1,ac:4,rad:4,price:40,desc:'Gryzie. Ale psy też gryzą, a sweter przynajmniej grzeje.'},
  opony:{name:'Pancerz z opon',type:'armor',cls:'Kamizelka',dr:3,ac:6,rad:5,price:150,desc:'Cztery pasy bieżnika na skórzanym fartuchu. Zimowe, więc trzymają też w błocie.'},
  kuloodp:{name:'Kamizelka kuloodporna',type:'armor',cls:'Kamizelka',dr:4,ac:10,price:330,desc:'„OCHRONA” dużymi literami. Dwie dziury mówią, że działa. Raczej.'},
  kozuch:{name:'Kożuch barani',type:'armor',slot:'plaszcz',cls:'Płaszcz',dr:1,ac:4,rad:4,price:140,desc:'Pachnie baranem, gdy sucho, i stadem, gdy mokro.'},
  poncho:{name:'Poncho z koca',type:'armor',slot:'plaszcz',cls:'Płaszcz',dr:0,ac:4,price:45,desc:'Koc z ośrodka wczasowego z wyciętą dziurą. Frędzle w cenie.'},
  rekWel:{name:'Wełniane mitenki',type:'armor',slot:'rekawice',cls:'Rękawice',dr:0,ac:3,price:30,desc:'Bez palców, żeby było czym liczyć naboje.'},
  rekStal:{name:'Stalowe rękawice',type:'armor',slot:'rekawice',cls:'Rękawice',dr:2,ac:2,price:220,desc:'Blaszka na blaszce. Uścisk dłoni kończy się u lekarza.'},
  kalosze:{name:'Kalosze',type:'armor',slot:'buty',cls:'Buty',dr:0,ac:2,rad:12,price:45,desc:'Zielone, po kolana. Woda zostaje na zewnątrz, chyba że naleje się górą.'},
  walonki:{name:'Walonki',type:'armor',slot:'buty',cls:'Buty',dr:1,ac:2,price:60,desc:'Zbity filc. Ciche, ciepłe i brzydkie jak obietnica Kolumny.'},
  trepy:{name:'Sandały z opony',type:'armor',slot:'buty',cls:'Buty',dr:0,ac:3,price:25,desc:'Przebieg: osiemdziesiąt tysięcy kilometrów. Bieżnik jeszcze dobry.'},
  butyWoj:{name:'Buty wojskowe',type:'armor',slot:'buty',cls:'Buty',dr:1,ac:5,price:190,desc:'Wysokie, sznurowane, rozchodzone przez trzy armie.'},
  butyKute:{name:'Buty okute',type:'armor',slot:'buty',cls:'Buty',dr:2,ac:2,price:210,desc:'Blacha na nosku i na pięcie. Kopniak jak podpis kowala.'}});

/* ---------- ikony zapasowe (gdyby obrazek się nie wczytał) i rozmiary w plecaku ---------- */
{const I=IK._I,{R,C,E,P,S,H,rep}=IK._S,but=(x,y,f)=>P(`M${x} ${y}h14v28l12 7v9H${x-1}z`,f)+R(x-2,y+42,29,5,'k',2),buty=f=>but(6,6,f)+but(30,12,f),rek=(f,g)=>[4,34].map((x,i)=>P(`M${x+3} ${24+i*6}h20l2 26H${x+1}z`,f)+rep(4,k=>R(x+3+k*5.2,6+i*6+(k%3?0:4),4.6,22,f,2))+R(x+1,48+i*4,24,9,g,2)).join(''),
  tors=(f,g)=>P('M20 9c6 5 18 5 24 0l9 5c5 5 7 20 9 52l-9 1-2-24 1 41c-8 5-32 5-40 0l1-41-2 24-9-1C4 34 6 19 11 14z',f)+(g||'');
I('saperka',1,3,P('M16 3l12 10-1 17-8 8v10h-6V38l-8-8L4 13z','d'),R(13.5,46,5,34,'w',2),R(8,80,16,12,'W',4));I('kij',1,3,P('M8 10c0-8 16-8 16 0l-4 50v30h-8V60z','w'),rep(4,i=>H(`M4 ${12+i*8}h24`,'#d8dcda',1.4)),R(11,62,10,22,'k',2));
I('tasak',1,2,P('M6 5l20-1 1 29-18 1z','m'),R(16,36,10,24,'W',4),C(21,44,1.4,'b'),C(21,53,1.4,'b'));I('widly',1,3,S('M5 4c0 22 2 28 11 28s11-6 11-28','m',2.4),S('M12.5 4v27M20 4v27','m',2.2),R(14,32,5,58,'w',2));
I('lancuch',2,2,S('M8 58l22-20a11 11 0 1 1 6 18c-10 0-14-10-6-20l8-10','m',3),P('M34 22l22 8-8 20-22-8z','b'),S('M38 22c0-16 18-12 14 4','m',3));I('szabla',1,3,P('M9 2c16 20 14 42 7 60h-6C17 36 14 16 9 2z','m'),R(10,64,8,22,'k',3),S('M7 62h12c12 6 6 22-4 26','b',2));
I('kluczH',1,3,R(12,30,9,60,'r',4),P('M6 14C6 4 16 2 27 5v6l-12 1-1 22-6-1z','d'),P('M15 20l13-1v6l-6 2v10h-7z','d'),R(12,28,11,6,'b',1));
I('rewolwer',2,1,R(26,6,33,7,'m',2),R(15,5,14,13,'m',4),P('M12 12L3 27l9 4 9-14z','a'),S('M26 18c2 6-6 6-7 1','m',1.4));I('dubelt',4,1,R(48,7,76,4,'d'),R(48,12,76,4,'d'),R(50,16,36,5,'w',2),R(38,6,13,15,'m',2),P('M38 7L5 14 3 28l11 1 24-8z','W'),S('M42 21c1 6-6 6-6 0','b',1.4));
I('pepesza',3,2,R(52,17,38,9,'d',2),R(28,14,26,13,'d',2),P('M30 24L4 28v15h8l22-9h18v-8z','w'),R(49,27,20,31,'K',7),S('M44 33c1 6-7 6-7 0','d',1.4));I('gajowy',4,1,R(84,9,40,3.4,'d'),R(56,10,36,8,'w',2),R(38,6,24,7,'d',2),P('M42 12L4 16 3 29l11 1 10-8 10 5 10-8z','w'),R(44,19,13,6,'d',1),H('M86 15h36','#dfe4e2',1.4));
I('luk',2,3,S('M9 4c40 14 40 74 0 88','r',5),H('M9 5v86','#d8d0b8',1),R(4,47,50,2,'w'),P('M62 48l-10-4 3 4-3 4z','m'),R(34,40,8,17,'W',3));
I('kapelusz',2,2,E(32,42,28,12,'o'),P('M15 40c-2-18 2-30 10-30 4 2 10 2 14 0 8 0 12 12 10 30-8 5-26 5-34 0z','o'),R(14,35,36,6,'W',2),P('M47 36l11-27c2 8 0 20-7 27z','L'));I('beret',2,2,E(32,27,26,15,'p'),R(16,36,32,10,'p',3),S('M31 12l2-6','p',2),C(18,28,4,'b'));
I('kaskMoto',2,2,P('M7 36C5 15 17 5 33 5s27 13 25 30l-8 22H31l-6-10-16-1z','B'),P('M8 27c12-5 30-4 42 0v12c-8 6-30 6-40 3z','y'),R(31,5,5,16,'L'));I('maskaSpaw',2,2,S('M10 26C8 0 56 0 54 26','W',4),P('M13 14h38l2 24c-1 14-11 22-21 22S12 52 11 38z','d'),R(18,20,28,13,'k',2),R(21,23,22,7,'g',1));
I('sweter',2,3,tors('W',H('M13 37h38','#c0402a',5)+H('M13 32h38M13 42h38','#e8dcc0',1.4)));I('opony',2,3,P('M14 12h36l4 20v50H10V32z','W'),rep(4,i=>P(`M9 ${24+i*13}q23 9 46 0v10q-23 9-46 0z`,'k')));I('kuloodp',2,3,P('M14 12h10l3 6h10l3-6h10l1 14 3 14v38H10V40l3-14z','o'),R(20,32,24,8,'k',1),rep(3,i=>R(13+i*13.3,50,11,17,'O',2)));
I('kozuch',2,3,tors('w',R(28,14,8,72,'L',3)+P('M16 11c6-8 26-8 32 0l-3 14c-6 2-20 2-26 0z','L')+R(8,82,48,8,'L',3)));I('poncho',2,3,P('M32 7c12 0 18 10 22 30l8 38-30 17L2 75l8-38C14 17 20 7 32 7z','r'),H('M9 46q23 16 46 0M5 62q27 18 54 0','#e0c890',3),P('M23 13h18l-9 16z','k'));
I('rekWel',2,2,rek('r','k'));I('rekStal',2,2,rek('m','d'));I('kalosze',2,2,buty('o'));I('walonki',2,2,buty('W'));I('trepy',2,2,[6,34].map((x,i)=>R(x,8+i*6,22,46,'k',10)+S(`M${x+2} ${28+i*6}l9-12 9 12M${x+1} ${44+i*6}h20`,'W',4)).join(''));I('butyWoj',2,2,buty('k'));I('butyKute',2,2,buty('d'));}

/* ---------- wygląd ---------- */
const WYG20={saperka:1,kij:1,tasak:1,widly:1,lancuch:1,szabla:1,kluczH:1,rewolwer:1,dubelt:1,pepesza:1,gajowy:1,luk:1};
const wyg20=id=>Object.prototype.hasOwnProperty.call(WYG20,id)?id:ITEMS[id]&&ITEMS[id].vis||null,ma20=k=>typeof k==='string'&&Object.prototype.hasOwnProperty.call(WYG20,k);
{const _w=weaponVis;weaponVis=function(a){const v=_w.apply(this,arguments);if(!v)return v;const id=a.kind==='player'?a.weapon&&a.weapon.id:a.weaponId;return ma20(id)?id:v}}
for(const k in WYG20)if(ITEMS[k].ranged)RANGED_VIS[k]=P2R[k]=1;
P2H1.rewolwer=1;P2LG.widly=P2LG.saperka=P2LG.kluczH=1;Object.assign(P2WM,{saperka:18,kij:19,tasak:11,widly:23,lancuch:17,szabla:20,kluczH:19});
Object.assign(P2W,{
  rewolwer:{r:[[-2.4,-.6,3,4.8,'#d8c8a0'],[-1.8,-3.2,5,3.6,'#a4a8ac'],[3,-3,8.4,2,'#c0c4c6'],[3,-1.2,6,1,'#8a8e92']],m:11},
  dubelt:{r:[[-10,-1.4,9.2,4,'#6e3c1e'],[-1.2,-2.8,3.8,4,'#c8c2b0'],[2.4,-2.8,16,1.6,'#525860'],[2.4,-1.2,16,1.5,'#383e44'],[3.4,.3,7,1.9,'#6e3c1e']],m:18},
  pepesza:{r:[[-9.6,-1.2,8.8,4.2,'#90582a'],[-1.2,.4,2.4,3,'#2a2c2e'],[-1.6,-2.9,8,3.6,'#363a3e'],[6.2,-2.6,10.4,2.9,'#545a60'],[7.6,-1.7,1.3,1,'#14171a'],[10.2,-1.7,1.3,1,'#14171a'],[12.8,-1.7,1.3,1,'#14171a'],[3,.6,4,7,'#44494e'],[3.6,2.6,1.2,2.6,'#888e94']],m:17},
  gajowy:{r:[[-10.6,-1.8,9.2,4.2,'#a86c32'],[-1.2,0,2.4,3.4,'#8e5826'],[-2,-2.7,9,2.8,'#3a3e44'],[6.6,-2,8,3,'#a86c32'],[14.4,-1.9,7.2,1.3,'#4a4e54'],[16,-.3,6.4,.7,'#dce0e0'],[1.8,.2,4.6,2.6,'#2c2e32']],m:22},
  luk:{r:[],m:13}});
const luk20=(x,y,dx,dy,fl)=>{const c=c2,n=Math.hypot(dx,dy)||.01,s=clamp(n,.42,1),a=Math.atan2(dy,dx);c.save();c.translate(x,y);c.rotate(a);c.scale(s,dx<0?-1:1);const st=p2C('#e8e2d0');c.strokeStyle=st;c.lineWidth=.8;c.beginPath();c.moveTo(4,-11);c.lineTo(fl>0?4.4:1.4,0);c.lineTo(4,11);c.stroke();
  p2Curve([[4,-11.4],[9.4,-8.4],[11.4,0]],1.9,p2C('#b04228'));p2Curve([[4,11.4],[9.4,8.4],[11.4,0]],1.9,p2C('#b04228'));p2Limb([[11.2,-2.2],[11.2,2.2]],2.4,'#6a4426',1.2);if(!(fl>0)){p2Limb([[1,0],[14.6,0]],.9,'#d8b874',.8);p2Poly([[14,-1.8],[17.6,0],[14,1.8]],'#c8ccce',.8)}c.restore();return[x+Math.cos(a)*13*s,y+Math.sin(a)*13*s]};
{const _g=p2Gun;p2Gun=function(k,x,y,dx,dy,fl){return k==='luk'?luk20(x,y,dx,dy,fl):_g.apply(this,arguments)}}
const MEL20={
  saperka(st){st(-5,11.4,2,'#8a6238');p2Poly([[10,-1.4],[11.6,-3.8],[15.6,-3.6],[18.8,0],[15.6,3.6],[11.6,3.8],[10,1.4]],'#8e959a');p2Poly([[15.6,-3.6],[18.8,0],[15.6,3.6],[17,0]],'#e4e8e8',0)},
  kij(st,c){c.strokeStyle='#15100c';c.lineWidth=2;const G=()=>{c.beginPath();for(const u of[11,14,17]){c.moveTo(u,-4.8);c.lineTo(u,4.8)}c.stroke()};G();c.strokeStyle=p2C('#d4d8d8');c.lineWidth=1;G();p2Poly([[2,-1],[10,-1.9],[17.6,-2.7],[19.4,0],[17.6,2.7],[10,1.9],[2,1]],'#a87440');st(-4,3,2.2,'#3a3228')},
  tasak(st){p2Poly([[1.6,1.2],[1.8,-4],[10.6,-4.4],[10.8,1.2]],'#ccd0d0');p2Poly([[1.8,-4],[10.6,-4.4],[10.6,-3.2],[1.8,-2.9]],'#f2f4f2',0);st(-3,1.6,2.1,'#6a4426')},
  widly(st){st(-7,13,1.9,'#8a6238');for(const v of[-3.4,-1.15,1.15,3.4])p2Limb([[13,v],[22,v]],.9,'#b4babc',1);p2Limb([[13,-3.6],[13,3.6]],1.4,'#8a9094',1.1)},
  lancuch(st,c){const w=Math.sin(TIME*5)*1.6,P=[[0,0],[5,1.6+w],[10,1+w*1.4],[14.6,-.4]];p2Curve(P.slice(0,3),2,p2C('#8e9498'));p2Limb([P[2],P[3]],2,'#8e9498',1.1);c.strokeStyle='rgba(20,16,12,.65)';c.lineWidth=.7;c.beginPath();for(let i=1;i<7;i++){const u=i*2;c.moveTo(u-.5,-1.2+w*.5);c.lineTo(u+.5,3+w*.5)}c.stroke();p2Poly([[13.4,-3],[18.4,-3],[18.4,2.6],[13.4,2.6]],'#d8a83a');p2Ell(15.9,.2,.8,1,'#2a2012');st(-2,1,2,'#4a3222')},
  szabla(st){p2Poly([[2,-1],[9,-1.5],[15,-3.6],[20.4,-8],[17,-1.4],[10.4,1.2],[2,1.1]],'#d8dede');p2Poly([[2,-1],[9,-1.5],[15,-3.6],[20.4,-8],[14.6,-2.6],[9,-.7],[2,-.3]],'#f6f8f6',0);st(-3,1.6,2,'#2a1c16');p2Curve([[1.8,-2.2],[2.2,4],[-3.4,2.4]],1.3,p2C('#d8a83a'))},
  kluczH(st){st(-5,14,2.5,'#a83020');p2Poly([[12.4,2.4],[12.6,-3.4],[15,-5.8],[20.4,-5.6],[20.4,-3.4],[16.6,-3],[16.6,-.4],[20,-.2],[20,2.4]],'#8e959a');p2Limb([[11.6,-1.4],[11.6,1.6]],1.6,'#d8a83a',1)}};
{const _m=p2Mel;p2Mel=function(k,x,y,dx,dy){const f=ma20(k)&&MEL20[k];if(!f)return _m.apply(this,arguments);const c=c2,n=Math.hypot(dx,dy)||.01,s=clamp(n,.5,1);c.save();c.translate(x,y);c.rotate(Math.atan2(dy,dx));c.scale(s,dx<0?-1:1);f((x0,x1,w,cl)=>p2Limb([[x0,0],[x1,0]],w,cl,1.3),c);c.restore()}}

/* ---- 3D: kształt z blachy, płaszczyzna YZ, grubość w osi X ---- */
const bla20=(pts,gr)=>{const s=new THREE.Shape();pts.forEach((p,i)=>i?s.lineTo(p[0],p[1]):s.moveTo(p[0],p[1]));const g=new THREE.ExtrudeGeometry(s,{depth:gr*.5,bevelEnabled:true,bevelThickness:gr*.25,bevelSize:Math.min(.008,gr*.45),bevelSegments:1,curveSegments:4});g.translate(0,0,-gr*.25);g.rotateY(-Math.PI/2);return g};
const mat20=()=>({st:matC('#94999a',{metalness:.5,roughness:.36}),dk:matC('#54575a',{metalness:.45,roughness:.45}),cs:matC('#35373a',{metalness:.45,roughness:.4}),dr:gunTex().wood,cz:matC('#262220',{roughness:.85}),mo:matC('#b88a34',{metalness:.55,roughness:.32}),kr:matC('#9a2c1e',{metalness:.25,roughness:.5}),rd:matC('#7a5a48',{metalness:.5,roughness:.75})});
/* broń biała: rękojeść w zerze, ostrze w górę (+Y) */
const BIA20={
  saperka(m,T){m(cyl3(.017,.017,.46,8),T.dr,0,.23,0);m(box(.03,.03,.1),T.dr,0,-.01,0);m(bla20([[-.02,.42],[-.075,.48],[-.075,.6],[0,.7],[.075,.6],[.075,.48],[.02,.42]],.014),T.st);m(cyl3(.022,.02,.12,8),T.dk,0,.44,0);m(box(.024,.16,.014),T.dk,0,.53,0);m(cyl3(.021,.021,.12,8),T.cz,0,.13,0)},
  kij(m,T){m(cyl3(.04,.02,.44,10),T.dr,0,.44,0);m(sph(.04,10),T.dr,0,.66,0);m(cyl3(.02,.019,.24,8),T.cz,0,.1,0);m(sph(.026,8),T.dr,0,-.03,0);m(cyl3(.042,.041,.03,10),T.rd,0,.5,0);for(let i=0;i<9;i++){const a=i*2.4,y=.46+i*.022;const o=m(cyl3(.0035,.0045,.13,5),T.st,Math.cos(a)*.035,y,Math.sin(a)*.035);o.rotation.set(Math.PI/2,0,0);o.rotation.order='YXZ';o.rotation.y=Math.PI/2-a}},
  tasak(m,T){m(box(.026,.15,.036),T.dr,0,.04,0);for(const y of[-.01,.04,.09])m(sph(.006,6),T.mo,.014,y,0);m(bla20([[-.02,.12],[-.02,.36],[.1,.37],[.115,.13]],.012),T.st);m(bla20([[.1,.13],[.1,.37],[.122,.37],[.124,.13]],.005),matC('#c4c8c7',{metalness:.45,roughness:.22}))},
  widly(m,T){m(cyl3(.016,.017,.62,8),T.dr,0,.24,0);m(cyl3(.02,.018,.1,8),T.dk,0,.56,0);m(box(.018,.02,.2),T.st,0,.61,0);for(const z of[-.092,-.031,.031,.092]){m(cyl3(.0065,.008,.24,6),T.st,0,.73,z);m(new THREE.ConeGeometry(.0065,.04,6),T.st,0,.87,z)}},
  lancuch(m,T){m(cyl3(.018,.018,.13,8),T.cz,0,.02,0);for(let i=0;i<9;i++){const o=m(new THREE.TorusGeometry(.017,.0055,6,10),T.st,0,.1+i*.036,Math.sin(i*.7)*.014);o.scale.y=1.5;o.rotation.y=i%2?Math.PI/2:0}m(box(.045,.1,.085),T.mo,0,.48,.01);m(cyl3(.01,.01,.047,8),T.cz,0,.48,.01).rotation.z=Math.PI/2;const s=m(new THREE.TorusGeometry(.028,.008,6,12,Math.PI),T.st,0,.425,.01);s.rotation.set(0,Math.PI/2,Math.PI)},
  szabla(m,T){m(cyl3(.015,.013,.13,8),T.cz,0,.03,0);m(sph(.018,8),T.mo,0,-.045,0);for(let i=0;i<4;i++)m(cyl3(.0165,.0165,.004,8),T.mo,0,-.01+i*.026,0);m(bla20([[-.016,.1],[-.02,.3],[-.045,.5],[-.12,.74],[-.02,.52],[.012,.32],[.018,.1]],.01),T.st);m(box(.03,.012,.09),T.mo,0,.1,.01);const s=m(new THREE.TorusGeometry(.062,.006,6,14,Math.PI),T.mo,0,.035,.02);s.rotation.set(0,-Math.PI/2,-Math.PI/2)},
  kluczH(m,T){m(box(.03,.46,.045),T.kr,0,.2,0);m(box(.034,.05,.05),T.kr,0,-.02,0);m(bla20([[-.035,.4],[-.045,.56],[-.01,.64],[.1,.645],[.1,.6],[.0,.59],[-.002,.4]],.034),T.dk);m(bla20([[-.002,.42],[.0,.5],[.1,.51],[.1,.46],[.045,.44],[.04,.4]],.03),T.dk);m(cyl3(.03,.03,.034,14),T.mo,0,.405,.01);for(let i=0;i<5;i++)m(box(.036,.008,.006),T.st,0,.514,.03+i*.015)}};
/* broń palna: lufa wzdłuż −Z, chwyt przy zerze (jak gunHQ) */
const GUN20={
  rewolwer(m,T,Q,g){const S=Q.st;m(box(.026,.052,.075),S,0,.028,-.015);m(cyl3(.0115,.0125,.18,12),S,0,.046,-.145,Math.PI/2);m(box(.012,.014,.13),S,0,.027,-.12);m(box(.01,.008,.09),S,0,.063,-.03);const b=[];m(cyl3(.0235,.0235,.046,16),S,0,.033,-.032,Math.PI/2);for(let i=0;i<6;i++){const a=i*Math.PI/3+.3;m(cyl3(.0065,.0065,.034,6),T.black,Math.cos(a)*.0225,.033+Math.sin(a)*.0225,-.034,Math.PI/2)}
    m(box(.008,.028,.012),S,0,.062,.03,-.6);m(box(.004,.014,.012),Q.mo,0,.064,-.225);m(cyl3(.007,.007,.004,10),T.black,0,.046,-.236,Math.PI/2);const K=matC('#d8c8a0',{roughness:.42});m(box(.027,.055,.036),K,0,-.012,.018,.32);m(box(.03,.055,.04),K,0,-.056,.034,.4);m(sph(.005,6),Q.mo,.016,-.03,.022);m(new THREE.TorusGeometry(.017,.003,6,12,Math.PI),S,0,-.002,-.022,0,Math.PI/2,Math.PI);m(box(.004,.016,.004),S,0,-.004,-.02,.3);g._tip=.235;g._grip=V3(0,-.045,.018)},
  dubelt(m,T,Q,g){for(const s of[-1,1]){m(cyl3(.0135,.0145,.64,12),Q.cs,s*.0145,.032,-.42,Math.PI/2);m(cyl3(.0095,.0095,.004,12),T.black,s*.0145,.032,-.742,Math.PI/2);m(box(.007,.028,.014),Q.cs,s*.015,.062,.012,-.5)}m(box(.007,.006,.62),Q.st,0,.047,-.42);m(sph(.005,8),Q.mo,0,.054,-.73);m(box(.052,.062,.13),matC('#8c8472',{metalness:.5,roughness:.38}),0,.014,-.04);m(box(.046,.036,.24),T.wood,0,.004,-.23);
    m(box(.036,.046,.13),T.wood,0,-.012,.08,.3);m(box(.038,.075,.12),T.wood,0,-.045,.17,.16);m(box(.04,.1,.12),T.wood,0,-.066,.265,.08);m(box(.042,.112,.014),T.black,0,-.07,.33);m(new THREE.TorusGeometry(.02,.003,6,12,Math.PI),Q.mo,0,-.022,-.005,0,Math.PI/2,Math.PI);m(box(.004,.018,.004),Q.st,0,-.026,0,.3);g._tip=.72;g._grip=V3(0,-.035,.075);g._fore=V3(0,-.006,-.27)},
  pepesza(m,T,Q,g){m(cyl3(.0235,.0235,.3,14),Q.cs,0,.028,-.36,Math.PI/2);for(let i=0;i<5;i++)for(const s of[-1,1])m(box(.006,.012,.034),T.black,s*.0225,.028,-.25-i*.052);m(box(.044,.048,.034),Q.cs,0,.026,-.522,.22);m(cyl3(.009,.009,.006,10),T.black,0,.03,-.545,Math.PI/2);m(box(.046,.058,.27),Q.cs,0,.026,-.075);m(box(.003,.018,.07),T.black,.024,.034,-.1);m(box(.024,.01,.014),Q.st,.034,.034,-.06);m(box(.006,.03,.006),Q.cs,0,.066,-.49);m(box(.02,.022,.014),Q.cs,0,.064,.02);
    m(cyl3(.073,.073,.055,24),Q.cs,0,-.07,-.15,Math.PI/2);m(cyl3(.055,.055,.06,24),Q.dk,0,-.07,-.15,Math.PI/2);m(cyl3(.014,.014,.068,12),Q.st,0,-.07,-.15,Math.PI/2);m(box(.044,.03,.2),T.wood,0,-.012,-.03);m(box(.038,.05,.13),T.wood,0,-.03,.1,.3);m(box(.04,.08,.12),T.wood,0,-.062,.19,.16);m(box(.042,.1,.1),T.wood,0,-.08,.275,.08);m(box(.044,.11,.012),Q.rd,0,-.084,.33);m(new THREE.TorusGeometry(.02,.003,6,12,Math.PI),Q.cs,0,-.026,.01,0,Math.PI/2,Math.PI);g._tip=.52;g._grip=V3(0,-.05,.09);g._fore=V3(0,-.004,-.3)},
  gajowy(m,T,Q,g){m(cyl3(.009,.0105,.34,10),Q.cs,0,.028,-.62,Math.PI/2);m(cyl3(.0085,.0085,.26,8),Q.cs,0,.05,-.45,Math.PI/2);m(box(.042,.04,.38),T.wood,0,.008,-.33);m(box(.034,.022,.2),T.wood,0,.05,-.27);for(let i=0;i<3;i++)m(box(.036,.006,.026),T.black,0,.052,-.22-i*.05);m(box(.044,.044,.23),Q.cs,0,.036,-.05);m(cyl3(.0215,.0215,.2,12),Q.cs,0,.054,-.05,Math.PI/2);m(box(.003,.016,.07),T.black,.022,.05,-.07);m(box(.026,.008,.012),Q.st,.034,.05,-.045);m(box(.03,.046,.11),Q.cs,0,-.03,-.09,.1);
    m(box(.046,.03,.02),Q.cs,0,.014,-.52);m(box(.005,.044,.007),Q.cs,0,.056,-.76);m(new THREE.TorusGeometry(.011,.0025,6,10),Q.cs,0,.076,-.76);m(box(.02,.016,.034),Q.cs,0,.066,-.16);m(cyl3(.004,.006,.24,6),Q.st,0,.004,-.66,-Math.PI/2);m(box(.04,.05,.12),T.wood,0,-.016,.09,.28);m(box(.036,.075,.04),T.wood,0,-.055,.075,.5);m(box(.04,.085,.13),T.wood,0,-.05,.19,.12);m(box(.042,.1,.1),T.wood,0,-.062,.285,.06);m(box(.043,.106,.014),T.black,0,-.066,.34);m(new THREE.TorusGeometry(.02,.003,6,12,Math.PI),Q.cs,0,-.02,.014,0,Math.PI/2,Math.PI);g._tip=.78;g._grip=V3(0,-.045,.07);g._fore=V3(0,-.012,-.33)},
  luk(m,T,Q,g){const C=new THREE.CatmullRomCurve3([V3(0,.32,-.07),V3(0,.25,-.17),V3(0,.12,-.23),V3(0,0,-.24),V3(0,-.12,-.23),V3(0,-.25,-.17),V3(0,-.32,-.07)]),t=m(new THREE.TubeGeometry(C,24,.012,6),Q.kr,0,0,0);t.scale.x=1.7;m(box(.032,.13,.03),T.wood,0,0,-.236);for(const s of[-1,1]){m(cyl3(.0016,.0016,.325,4),matC('#d8d0b8'),0,s*.16,-.035,s*-.215);m(box(.034,.03,.024),Q.cz,0,s*.09,-.232)}
    m(cyl3(.0042,.0042,.52,6),matC('#c8a468'),.012,.012,-.25,Math.PI/2);m(new THREE.ConeGeometry(.012,.04,4),Q.st,.012,.012,-.53,-Math.PI/2);for(const a of[0,2.1,4.2])m(box(.002,.024,.06),matC('#4a6a3a'),.012+Math.sin(a)*.012,.012+Math.cos(a)*.012,-.03,0,0,-a);g._tip=.5;g._grip=V3(0,0,.012);g._fore=V3(0,.03,-.235);g._prz=-.42}};
const W20={k:null},OBR20={saperka:-.95,tasak:-.95,szabla:-.8,kluczH:-.75,widly:-.95,lancuch:-.8};   // o ile obrócić broń białą w dłoni, żeby było widać ostrze
{const _g=gunHQ;gunHQ=function(v){const k=W20.k||v;if(!ma20(k)||!GUN20[k])return _g.apply(this,arguments);const g=new THREE.Group(),m=(geo,mat,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{const o=mesh(geo,mat,x,y,z,g,false);o.rotation.set(rx,ry,rz);return o};GUN20[k](m,gunTex(),mat20(),g);collapseMat(g);return g}
 const _w=weaponModel;weaponModel=function(v){const k=W20.k||v;if(!ma20(k))return _w.apply(this,arguments);const g=new THREE.Group();
   if(BIA20[k]){BIA20[k]((geo,mat,x=0,y=0,z=0)=>mesh(geo,mat,x,y,z,g,false),mat20());collapseMat(g);g._melee=1;return g}
   const q=gunHQ(k),s=.86;q.rotation.y=Math.PI;q.scale.setScalar(s);q.position.copy(q._grip).multiply(V3(1,-s,s));g.add(q);g._tip=(q._tip+q._grip.z)*s;return g};
 const _b=buildVM;buildVM=function(v){if(!ma20(v))return _b.apply(this,arguments);W20.k=v;try{const g=_b.call(this,ITEMS[v].vis);if(g._w&&g._w._prz)g.rotation.z=g._w._prz;if(g._w&&OBR20[v])g._w.rotateY(OBR20[v]);return g}finally{W20.k=null}}}

/* ---------- skąd je wziąć ---------- */
const SKLEP20A=['saperka','kij','tasak','lancuch','kluczH','rewolwer','dubelt','pepesza','beret','sweter','opony','kaskMoto','maskaSpaw','kuloodp','trepy','butyWoj','butyKute','rekStal'],SKLEP20B=['luk','widly','szabla','gajowy','kapelusz','poncho','kozuch','rekWel','kalosze','walonki'];
function sklep20(){for(const[T,L]of[[TRADER,SKLEP20A],[TRADER2,SKLEP20B]]){if(!T)continue;for(const id of L)if(!T.some(e=>e.id===id)){const it=ITEMS[id];T.push(it.type==='weapon'?{id,qty:1,mag:it.magSize?Math.floor(it.magSize/2):0,up:0}:{id,qty:1})}}Q.shop20=1}
{const _r=resetRun;resetRun=function(){const r=_r.apply(this,arguments);try{sklep20()}catch(e){console.warn('sklep20',e)}return r}}
{const _a=applySave;applySave=function(){const r=_a.apply(this,arguments);try{if(Q&&!Q.shop20)sklep20()}catch(e){console.warn('sklep20',e)}return r}}
NEW_W[1].push('saperka','kij','luk');NEW_W[2].push('tasak','widly','lancuch','dubelt');NEW_W[3].push('szabla','kluczH','rewolwer','pepesza','gajowy');
GEAR_TIERS[0].push('kapelusz','beret','poncho','sweter','rekWel','kalosze','trepy');GEAR_TIERS[1].push('walonki','kozuch','opony','kaskMoto');GEAR_TIERS[2].push('butyWoj','butyKute','rekStal','maskaSpaw','kuloodp');
BR0.szabrownik.push('kij','saperka');BR0.kolumnowiec.push('tasak');BR0.wiezien.push('lancuch');BR0.nafciarczyk.push('widly');BR0.taborowiec.push('kij','lancuch');

/* ---------- na co się rozbierają ---------- */
Object.assign(SK18,{saperka:{zelazo:1,drewno:3},kij:{drewno:4,zelazo:1},tasak:{zelazo:3,drewno:4},widly:{zelazo:4,drewno:5},lancuch:{zelazo:4},szabla:{zelazo:10,szmaty:6},kluczH:{zelazo:8,czesci:2},rewolwer:{czesci:20,zelazo:5},dubelt:{czesci:12,zelazo:3,drewno:9},pepesza:{czesci:24,zelazo:5,drewno:6},gajowy:{czesci:20,zelazo:3,drewno:9},luk:{drewno:8,czesci:3},
  kapelusz:{szmaty:16},beret:{szmaty:24},kaskMoto:{czesci:13,szmaty:12},maskaSpaw:{zelazo:6,czesci:4,szmaty:6},sweter:{szmaty:18},opony:{czesci:8,szmaty:24},kuloodp:{czesci:18,zelazo:4,szmaty:20},kozuch:{szmaty:62},poncho:{szmaty:18},rekWel:{szmaty:12},rekStal:{zelazo:7,czesci:4},kalosze:{szmaty:18},walonki:{szmaty:26},trepy:{szmaty:10},butyWoj:{szmaty:44,czesci:8},butyKute:{zelazo:5,szmaty:34}});

/* ---------- zestawy ---------- */
ZES19.kowal.cz.push('maskaSpaw','butyKute');Object.assign(ZES19.kowal.p,{3:{wr:2},4:{dr:2}});
ZES19.zwiad.cz.push('butyWoj');ZES19.zwiad.p[4]={ap:1};
Object.assign(ZES19,{
  mroz:{n:'Zima stulecia',c:'#d8d0c0',cz:['sweter','kozuch','rekWel','walonki'],p:{2:{ac:3},3:{dr:1},4:{dr:1,rad:12}},t:'Babcia mówiła: ubierz się ciepło. Miała rację o wszystkim.'},
  szturm:{n:'Szturmowiec',c:'#c85a4a',cz:['kaskMoto','kuloodp','rekStal'],p:{2:{dr:1},3:{dr:1,ac:4}},t:'Drzwi otwiera się raz. Tym, co akurat przodem.'},
  lesnik:{n:'Gajowy z Moczarów',c:'#8fb06a',cz:['kapelusz','poncho','kalosze'],p:{2:{ac:2,rad:6},3:{cel:6,kr:3}},t:'Las się skończył, dyżur nie.'},
  wulk:{n:'Wulkanizacja',c:'#a8a49a',cz:['opony','trepy'],p:{2:{dr:1,ac:2}},t:'Komplet letni na przodzie, zimowy na plecach.'}});
