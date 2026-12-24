/* ================= 117: NASTĘPCY MIETKA =================
   Gdy zabraknie sklepikarza w Zajezdni (zginął albo odszedł), po około pół minuty przybiega następny. Każdy kolejny ma ceny wyższe o 15%.
   Q.sk = {n: który z kolei stoi za ladą (0 = Mietek), d: 1 gdy obecny nie żyje, q: zadanie z obrożą ALFY (0 brak, 1 przyjęte, 2 oddane), r: numer sklepikarza, który daje ceny Mietka}
   Stan jest wspólny online, a postać sklepikarza każdy gracz stawia u siebie. */
const SKL17=[
  {n:'Rysiek Promocja',l:'baron',hi:'Rysiek Promocja, następca śp. konkurencji. Promocja jest taka, że żyjesz. Ceny wiszą, słuch mam dobry, kredytu nie daję.',po:'Mietek? Szkoda człowieka. Lady nie szkoda, dobra lada. Podniosłem ceny o ryzyko zawodowe.'},
  {n:'Halina Marża',l:'bezdomna',fem:1,hi:'Halina Marża. Biegłam całą drogę, bo wolna lada w Rozpadzie nie stoi długo. Coś dla ciebie?',po:'Rysiek był za miękki. I za wolny. Ja mam pod ladą dubeltówkę i wyższe ceny.'},
  {n:'Zbyszek Rabat',l:'gazowiec',hi:'Zbyszek Rabat. Nazwisko mylące, od razu mówię.',po:'Słyszałem, że to miejsce jest pechowe. Pech kosztuje, więc doliczam.'},
  {n:'Ciotka Faktura',l:'karuzelnik2',fem:1,hi:'Ciotka Faktura, moje dziecko. Wszystko na papierze, nic na gębę.',po:'Czworo przede mną. Prowadzę rejestr. Twoje imię się w nim powtarza.'},
  {n:'Leszek Kaucja',l:'drwal',hi:'Leszek. Kaucja z góry, zwrotu nie ma.',po:'Wylosowałem najkrótszą zapałkę. Dlatego tak drogo.'}];
const skD=()=>{const s=Q.sk;if(s&&typeof s==='object'&&!Array.isArray(s)){s.n=clamp(s.n|0,0,99);s.q=clamp(s.q|0,0,2);s.d=s.d?1:0;return s}return Q.sk={n:0,d:0,q:0,r:0}};
const skK=n=>{const k=SKL17[(n-1)%SKL17.length],w=Math.floor((n-1)/SKL17.length);return Object.assign({},k,{n:k.n+(w?' '+['','Junior','Trzeci','Czwarty'][Math.min(3,w)]:'')})};
const skTu=()=>player&&Q&&actors.find(a=>a.skN&&a.alive&&!a.gone&&a.kind==='npc')||null;
/* narzut: +15% za każdego, kogo tu zabrakło; po oddaniu obroży ten sklepikarz sprzedaje po cenach Mietka */
function skMar(which){if(which==='rzesa'||!Q||!Q.sk)return 1;const s=skD();return!s.n||s.q===2&&s.r===s.n?1:1+.15*s.n}
function skPost(){const m=actors.find(a=>!a.dyn&&a.look==='trader');return m&&m.home?{x:m.home.x,y:m.home.y}:mp(14,21)}
function skStaw(n,bieg){const K=skK(n),P=skPost(),h=freeNear(P.x,P.y,2)||P;let s=h;if(bieg){const g=mp(24,24);s=freeNear(g.x,g.y,4)||h}
  const a=mkActor({kind:'npc',type:K.l,look:K.l,x:s.x,y:s.y,name:K.n,fem:K.fem,dlg:'sklep',faction:'town',maxHp:34+n*4,dyn:true,skN:n});a.home={x:h.x,y:h.y};actors.push(a);
  if(bieg&&s!==h){const p=findPath(a.x,a.y,h.x,h.y,{self:a,max:3000});if(p&&p.length){a.fast=true;moveActor(a,p).then(()=>{a.fast=false;if(cheb(a,h)>0&&a.alive){a.x=a.px=h.x;a.y=a.py=h.y}if(cheb(a,player)<=14)bark(a,'Lada wolna? To już nie.')}).catch(()=>{a.fast=false})}else{a.x=a.px=h.x;a.y=a.py=h.y}}
  return a}
/* świeży towar: podstawy i dwie lepsze sztuki */
function skTowar(){for(const[id,q]of[['apteczka',2],['bandaz',5],['a9',30],['a12',12],['a762',16],['granat',2],['stym',1]]){if(!ITEMS[id])continue;const e=TRADER.find(e=>e.id===id&&!e.r);if(e)e.qty=Math.max(e.qty,q);else TRADER.push({id,qty:q})}
  TRADER.push(genItem(randomGearId(3),rollRar(1.2,1)),genItem(randomGearId(Math.min(4,2+(player.level>6?1:0))),rollRar(1,1)))}
let skT=0,skG=null;
setInterval(()=>{try{if(!player||!player.alive||!Q||state.mode==='title'||state.mode==='over'||!g2Surf())return;const s=skD();if(skG!==WORLD_GEN){skG=WORLD_GEN;skT=0}
  // ktoś inny (albo zapis) jest już o krok dalej: znika stary, staje aktualny
  for(const a of actors)if(a.skN&&a.skN!==s.n&&a.kind==='npc'&&!a.gone){a.gone=true;a.alive=false}
  if(s.n)for(const a of actors)if(a.dlg==='trader'&&!a.dyn&&a.alive&&!a.gone&&!a.journey){a.gone=true;a.alive=false}
  const zyje=s.n?skTu():!mietekGone();if(zyje){skT=0;return}
  if(s.n&&!s.d&&!actors.some(a=>a.skN===s.n)){skStaw(s.n,false);return}
  if(state.mode!=='explore'||combat||modalKind||(Q.def&&Q.def.active)||actors.some(a=>(a.type==='zdrajca'||a.skZ)&&a.alive&&!a.gone)){return}
  if(!skT){skT=TIME+30+Math.random()*15;return}if(TIME<skT)return;skT=0;
  s.n++;s.d=0;skTowar();skStaw(s.n,true);const K=skK(s.n);log(`Do Zajezdni wbiega ${K.n} i od progu przejmuje ladę. Ceny wyższe o ${Math.round((skMar()-1)*100)}%.`,'l-sys');updateHUD();try{saveGame(true)}catch(e){}
}catch(e){if(!T3.sk17){T3.sk17=1;console.warn('sklep',e)}}},500);
{const _k=kill;kill=function(t,att){const n=t&&t.skN,byl=t&&t.alive,r=_k.apply(this,arguments);try{
  if(n&&byl&&!t.alive&&skD().n===n){skD().d=1;if(t.skZ){const c=corpses[corpses.length-1];if(c)c.items.push({id:'sruby',qty:40+rnd(0,30)});repAdd('zajezdnia',-10,`zabity ${t.name}`)}}
  if(t&&t.alfa&&byl&&!t.alive&&skD().q<2&&!has('obroza')){const c=corpses.slice().reverse().find(c=>c.x===t.x&&c.y===t.y);if(c)c.items.push({id:'obroza',qty:1});else addItem(player.inv,'obroza',1)}
}catch(e){console.warn('sklep',e)}return r}}

/* ---------- obroża ALFY ---------- */
Object.assign(ITEMS,{obroza:{name:'Obroża ALFY',type:'quest',desc:'Stalowa, ciężka, z rdzeniem od generatora. Kolce są prawdziwe. Sklepikarz w Zajezdni ma na nią klienta.'}});
const skObr=()=>skD().q===1&&pdQ().boss&&!has('obroza')&&!corpses.some(c=>c.items&&c.items.some(e=>e.id==='obroza')),skGen=()=>({x:86+PDO[0],y:63+PDO[1]});
{const _p=a1Przy;a1Przy=function(){try{if(player&&player.alive&&!modalKind&&state.mode==='explore'&&skObr()&&cheb(player,skGen())<=2)return{id:'skobr',t:'Weź obrożę ALFY',f:()=>{if(!skObr())return;if(!plWolne({id:'obroza',qty:1})){plPelny({id:'obroza',qty:1});return}addItem(player.inv,'obroza',1);sfx('pick');log('Między kablami zgaszonego Generatora leży obroża ALFY. Jeszcze ciepła.','l-good');updateHUD()}}}catch(e){}return _p.apply(this,arguments)}}
{const _q=QPLAN;QPLAN=function(){const L=_q.apply(this,arguments);try{const s=skD();if(s.n&&s.q===1){const a=skTu(),c=corpses.find(c=>c.items&&c.items.some(e=>e.id==='obroza'));L.push({id:'obroza17',name:'Obroża ALFY',prio:6,lvl:9,st:()=>'active',step:()=>has('obroza')?['Zanieś obrożę ALFY sklepikarzowi w Zajezdni.',a?{x:a.x,y:a.y}:skPost()]:c?['Zabierz obrożę ze szczątków ALFY.',{x:c.x,y:c.y}]:pdQ().boss?['Obroża ALFY leży przy zgaszonym Generatorze w Psiej Dziurze.',skGen()]:['Zabij ALFĘ w Psiej Dziurze, za skłotem na zachodzie, i zabierz jej obrożę.',mp(-74,6)]})}}catch(e){}return L}}
function skOddaj(){const s=skD();if(s.q!==1||!has('obroza'))return;removeItem(player.inv,'obroza',1);s.q=2;s.r=s.n;player.sruby+=350;gainXp(250);const e=genItem('maczeta',4);e.nm='Kieł Alfy';addItem(player.inv,e.id,1,0,0,e);sfx('level');log('Oddajesz obrożę: 350 śrub, Kieł Alfy i ceny jak za Mietka, dopóki ten sklepikarz żyje.','l-good');updateHUD();try{saveGame(true)}catch(x){}}
function skNapad(a){closeModal();Object.assign(a,{kind:'enemy',type:'zdrajca',skZ:1,group:'sklep17',faction:'hostile',aware:true,maxHp:32+player.level*5,hp:32+player.level*5,maxAp:7,skill:58,ac:6,dr:2,xp:40,weaponId:'obrzyn',sight:8,dlg:null,wander:false});sfx('alert');log(`${a.name} wyciąga obrzyn spod lady. „Wiedziałem! Zawsze to samo!”`,'l-dmg');startCombat()}
Object.assign(DLG_FAC,{sklep:'zajezdnia'});
DLG.sklep={start:()=>skD().q===1&&has('obroza')?'mam':'hi',nodes:{
  hi:{t:()=>{const n=(dlg.npc&&dlg.npc.skN)||1;return SKL17[(n-1)%SKL17.length].hi},o:[
    {t:'Pokaż towar.',go:'@trade'},
    {t:'Masz jakąś robotę?',cond:()=>skD().q===0,go:'rob'},
    {t:'Gdzie szukać tej obroży?',cond:()=>skD().q===1&&!has('obroza'),go:'gdzie'},
    {t:'Co z poprzednikiem?',go:'poprz'},
    {t:'To jest napad. Oddawaj kasę.',go:'nap'},
    {t:'Na razie nic.'}]},
  poprz:{t:()=>{const n=(dlg.npc&&dlg.npc.skN)||1;return SKL17[(n-1)%SKL17.length].po+(skMar()>1?` (Narzut: ${Math.round((skMar()-1)*100)}%.)`:' Ale dla ciebie ceny jak za Mietka. Umowa to umowa.')},o:[{t:'Pokaż towar.',go:'@trade'},{t:'Rozumiem.',go:'hi'}]},
  rob:{t:'Mam klienta na jedną rzecz. Za skłotem jest Psia Dziura, a na jej dnie siedzi ALFA, mechaniczny pies wielkości poloneza. Nosi obrożę z rdzeniem od generatora. Przynieś mi ją, a sprzedam ci wszystko po cenach Mietka. I dorzucę coś ostrego. Bez dobrej broni nawet nie próbuj.',o:[
    {t:'Przyniosę.',act:()=>{if(skD().q===0){skD().q=1;sfx('pick');log('Nowe zadanie: Obroża ALFY.','l-good');updateHUD();try{saveGame(true)}catch(e){}}},go:'rob2'},
    {t:'Mechaniczny pies? Może później.',go:'hi'}]},
  rob2:{t:'To rozumiem. Na zachód, za skłot, i w dół. Jak usłyszysz wycie, to jeszcze nie ona. Ona najpierw milczy.',o:[{t:'Mam ją przy sobie.',cond:()=>has('obroza'),go:'mam'},{t:'Pokaż jeszcze towar.',go:'@trade'},{t:'Idę.'}]},
  gdzie:{t:'Na zachód przez skłot, aż usłyszysz szczekanie z blachy. Trzy poziomy, ALFA na samym dole. Kraty podnoszą się, kiedy wybijesz psy.',o:[{t:'Dobra.',go:'hi'}]},
  mam:{t:'(Waży obrożę w dłoni i gwiżdże przez zęby.) Ona naprawdę… Jeszcze ciepła. Dobrze. Słowo to słowo: trzysta pięćdziesiąt śrub, ceny jak za Mietka i to ostrze. Zrobione z jej kła, sam nitowałem.',o:[{t:'Umowa.',act:()=>skOddaj(),go:null},{t:'Jeszcze się zastanowię.'}]},
  nap:{t:'(Ręka powoli znika pod ladą.) Przemyśl to. Za mną jest kolejka chętnych, a każdy następny będzie droższy.',o:[{t:'Kasa. Już.',act:a=>skNapad(a)},{t:'Żartowałem.',go:'hi'}]}}};
