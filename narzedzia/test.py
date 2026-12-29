"""Uruchamia złożoną grę w przeglądarce. Błąd skryptu albo brak startu zatrzymuje publikację."""
import functools, http.server, os, sys, threading
from playwright.sync_api import sync_playwright
D = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), '_site')
T = os.path.join(os.path.dirname(D), 'vendor/three.min.js')      # test nie zależy od CDN
PORTFELE = ['bc1qrq4qhmk9ypg2dd0hctyp5lzjltn6u8d2jdeh3v', '0x9a48Cb3c0F57c7AC5c82A695Ff7729c2a46c822e']  # zmienia je tylko autor gry
NOWSZA = '{"wersja":"999","strona":"https://ziemia-rozpadu.github.io/","gra":"https://ziemia-rozpadu.github.io/gra/","forum":null,"zmiany":["Próbna zmiana numer jeden, dość długa, żeby zajęła dwie linijki tekstu."]}'
def licznik(r):
    # test nie nabija prawdziwego licznika; z adresu innego niż strona gry gra ma tylko czytać
    if '/hit/' in r.request.url: err.append('licznik: dodanie wejścia spoza strony gry')
    r.fulfill(body='{"value":1234}', content_type='application/json', headers={'Access-Control-Allow-Origin': '*'})
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=D)); threading.Thread(target=srv.serve_forever, daemon=True).start()
U = f'http://127.0.0.1:{srv.server_port}/'; err = []
MAPA = r'''(()=>{const o=[],at=d=>{const a=actors.find(a=>a.dlg===d);return a||{x:NaN,y:NaN}},zy=at('zyga'),wo=at('stWojt');
  // dawna mapa jest tylko rozsunięta: każdy mur z planu (poza skałami, te mają naturalne kształty) stoi dokładnie tam, gdzie wskazuje mp()
  let h=5381;for(let y=0;y<128;y++)for(let x=0;x<94;x++){if(y>14&&y<33&&x<5)continue;const z=mp(x,y),w=walls[idx(z.x,z.y)];h=(h*33^(w&&!skala(w)?w.h+w.t.length:0))>>>0}if(h!==1133890878)o.push('zmienił się układ miejsc z planu '+h);
  for(let y=0;y<156;y++)for(let x=-108;x<100;x++){const z=mp(x,y),s=stare(z.x,z.y);if(s.x!==x||s.y!==y||s.n){o.push('mp i stare nie pasują do siebie: '+x+','+y);y=999;break}}
  // wszędzie da się dojść pieszo
  const droga=(n,a,b,c,d)=>{if(!findPath(a,b,c,d,{adj:true,max:99999}))o.push('nie ma dojścia: '+n)};
  droga('skłot',2,38,zy.x,zy.y);droga('Psia Dziura',2,38,-90,18);droga('stawy',2,76,wo.x,wo.y);droga('las',2,126,54,176);droga('leśniczówka',-9,134,-96,141);droga('Promień',106,37,123,33);
  for(const a of actors)if(a.x116&&!findPath(12,37,a.x,a.y,{adj:true,max:99999,occ:()=>false}))o.push('nowe miejsca: nie ma dojścia do '+a.type+' '+a.x+','+a.y);
  for(const L of LORE_AT)if(L.fp&&!L.flat)for(const[a,b]of L.fp){const p=props[idx(L.at.x+a,L.at.y+b)];if(!p||p.lore!==L.id)o.push('rozcięty obiekt '+L.id)}
  if(!passable(123,33)||!props[idx(123,32)]||!props[idx(123,32)].wrota)o.push('brak wrót Promienia');
  for(const k of['tr8','tr9'])if(!LORE_BY[k].at)o.push('brak przystanku '+k);
  // stare zapisy (siatka 100×128 i 208×156) po wczytaniu mają wszystko na swoich miejscach
  const D=serialize(),k0=Object.keys(D.C).find(k=>{const s=stare(xOf(+k),yOf(+k));return xOf(+k)>=0&&s.y<128&&!s.n}),s0=stare(xOf(+k0),yOf(+k0)),p30=mp(30,25),e30=mp(30,26),S=JSON.parse(JSON.stringify(D));delete S.map;delete S.cz;S.C={[s0.y*100+s0.x]:{items:[{id:'konserwa',qty:9}]}};S.D=[];S.E='0'.repeat(2630)+'1'+'0'.repeat(10169);S.P.x=30;S.P.y=25;S.Q.skl={v:1,boss:1,gang:1,zyga:2};S.A=S.A.slice(0,60);
  const S2=JSON.parse(JSON.stringify(S));S2.map=2;S2.C={[s0.y*208+s0.x+108]:{items:[{id:'konserwa',qty:7}]}};S2.E='0'.repeat(26*208+138)+'1'+'0'.repeat(208*156-26*208-139);S2.P.x=-50;S2.P.y=100;S2.Q.roz={dom1:[1,5,31]};
  applySave(S2);if(player.x!==-50||player.y!==130)o.push('zapis 115: pozycja '+player.x+','+player.y);if((containers[k0].items[0]||{}).qty!==7)o.push('zapis 115: skrzynie');if(!explored[idx(e30.x,e30.y)])o.push('zapis 115: odkryty teren');if(Q.roz.dom1[2]!==43)o.push('zapis 115: osada');
  applySave(S);if(player.x!==p30.x||player.y!==p30.y)o.push('zapis: pozycja');if((containers[k0].items[0]||{}).qty!==9)o.push('zapis: skrzynie');if(!explored[idx(e30.x,e30.y)])o.push('zapis: odkryty teren');if(actors.some(a=>a.group==='nafta'&&a.alive))o.push('zapis: Nafciarz wrócił');
  // czas gry jedzie w zapisie; stary zapis zaczyna od zera
  if(CZ.s!==0||!CZ.od)o.push('czas gry: stary zapis');CZ.s=3725;const Z=serialize();CZ.s=0;applySave(Z);if(CZ.s!==3725||czas15(CZ.s)!=='1 h 02 min')o.push('czas gry: zapis');
  return o})()'''
AKT1 = r'''(()=>{const o=[],bez=Object.keys(ITEMS).filter(k=>!ITEMS[k].noLoot&&!IK[k]&&k!=='sruby');if(bez.length)o.push('brak ikon: '+bez.join(' '));
  {const bo=Object.keys(ITEMS).filter(k=>!(ITEMS[k].noLoot&&ITEMS[k].type==='weapon')&&!obr18(k));if(bo.length)o.push('brak obrazków w zrodla/ikony: '+bo.join(' '));
   for(const k in IKO){if(!ITEMS[k]){o.push('obrazek bez przedmiotu: '+k);continue}const b=atob(IKO[k].slice(0,64)),B=i=>b.charCodeAt(i),w=1+B(24)+(B(25)<<8)+(B(26)<<16),h=1+B(27)+(B(28)<<8)+(B(29)<<16),s=ikSize(k);if(b.slice(0,4)!=='RIFF'||b.slice(8,16)!=='WEBPVP8X')o.push('obrazek '+k+': to nie jest WebP z przezroczystością');else if(w*s[1]!==h*s[0])o.push('obrazek '+k+': '+w+'×'+h+' nie pasuje do '+s.join('×')+' kratek')}}
  const bron=Object.keys(ETYPE).filter(k=>!ETYPE[k].dmg&&!ETYPE[k].weaponId&&!BR0[k]);if(bron.length)o.push('wrogowie bez broni: '+bron.join(' '));
  closeModal();newGame&&0;Q.main=0;acceptMain();if(!Q.a1||Q.a1.s!==1)o.push('akt I nie rusza po rozmowie z Bronką');Q.a1.s=2;
  for(const id of['a1h0','a1h1','a1h2','a1wl','a1pA','a1v0','a1v1','a1v2','a1roz','a1kw','a1bec',...A1K.map((q,k)=>'a1k'+k)]){const p=a1At(id);if(!p)o.push('brak miejsca '+id);else if(!findPath(12,37,p.x,p.y,{adj:true,max:99999,occ:()=>false}))o.push('nie da się dojść: '+id)}
  // plan kolektora: 60 losowych podziemi, z każdego klapą da się dojść do celu albo ułożyć nowy plan
  let ok=0;for(let n=0;n<60;n++){Q.a1k=null;kolNowy();for(let s=0;s<30&&kolK().c>0;s++){const K=kolK();let b=null;for(const r of K.r)for(let k=0;k<4;k++){if(!(r[3]&(1<<k)))continue;const x=r[0]+KKD[k][0],y=r[1]+KKD[k][1];if(x<0||y<0||x>=KN||y>=KN)o.push('klapa poza planem');if(kolAt(x,y))continue;const roz=K.r.some(q=>q[2]==='roz');if(kolWCel(x,y)&&!roz)continue;const d=Math.abs(x-KCEL[0])+Math.abs(y-KCEL[1]);if(!b||d<b.d)b={d,x,y,w:(k+2)%4}}
      if(!b)break;if(kolWCel(b.x,b.y)){ok++;break}const L=kolLosuj(b.x,b.y,b.w,K.r.length),t=!K.r.some(q=>q[2]==='roz')&&L.includes('roz')?'roz':L.slice().sort((p,q)=>'kor zak zaL skr roz zal gni'.indexOf(q)<0?-1:1)[0];if(L.length!==3)o.push('mniej niż 3 pokoje do wyboru');K.r.push([b.x,b.y,t,kolDrzwi(t,b.x,b.y,b.w),1,1]);K.c--;if(t==='roz')K.c+=4}}
  if(ok<25)o.push('kolektor: za rzadko da się dojść do celu ('+ok+'/60)');
  // zapis w podziemiach i przy racjach wody
  Q.a1k=null;const P=a1At('a1wl'),s=freeNear(P.x,P.y,1);player.x=player.px=s.x;player.y=player.py=s.y;state.mode='explore';kolWejdz();if(!KOL.on)o.push('nie da się wejść do kolektora');
  Q.a1.w=[0,2,2];Q.a1.g=['','n','n'];Q.a1.dz=2;Q.a1.rc=[3,1,2,2,1,3,0,2,2,0];const D=JSON.parse(JSON.stringify(serialize()));applySave(D);if(KOL.on)o.push('zapis: gracz utknął w kolektorze');if(!Q.a1||Q.a1.dz!==2||!Q.a1k)o.push('zapis: akt I przepadł');if(cheb(player,P)>3)o.push('zapis: zła pozycja po kolektorze');
  if(quest12('a1k',{r:[['<img>',1,'start',1,1,1]],c:1,n:1,b:[]})||!quest12('a1k',Q.a1k)||!quest12('a1',Q.a1))o.push('kontrola planu z sieci');
  // akt I dochodzi do końca i zmienia akt II
  // pomoc przed nocnym rabunkiem: stary zapis z racjami wody i nowy sposób
  if(rcWarta()!==2||!rcPrad())o.push('stare racje wody nie dają pomocy w nocy');Q.a1.rc=null;delete Q.a1.rc;if(rcWarta()||rcPrad())o.push('pomoc w nocy bez powodu');
  const wrak=a1At('a1aku');if(!wrak||!findPath(12,37,wrak.x,wrak.y,{adj:true,max:9000}))o.push('nie ma dojścia do wraku z akumulatorem');
  Q.a1.s=2;a1Use('a1aku');if(!rcPo(4))o.push('akumulatora nie da się zabrać');Q.a1.po=7;if(rcWarta()!==2||!rcPrad()||!a1Dobre('a1',Q.a1))o.push('pomoc w nocy nie działa');
  for(const k in P2B)for(const n of P2B[k].pop||[])if(!POP17[n])o.push('nieznany popis '+n);
  Q.a1.kw=1;Q.a1.op=1;Q.a1.s=3;Q.a1.be=3;Q.a1.fi=90;addItem(player.inv,'filtr',1);dlg={npc:actors.find(a=>a.dlg==='elder'),D:DLG.elder};showNode('filtr');chooseOpt(0);if(Q.main!==2||Q.a1.s!==9||PURI.maxHp!==182)o.push('koniec aktu I: '+[Q.main,Q.a1.s,PURI.maxHp]);closeModal();
  return o})()'''
PLECAK = r'''(()=>{const o=[],kaf=()=>modal.querySelector('.sheet').getBoundingClientRect(),ile=PL.cols*PL.rows;closeModal();state.mode='explore';
  // dno: do plecaka wchodzi tyle, ile ma pól, a nic nie ginie
  player.inv=player.inv.filter(plWorn);let n=0;for(let i=0;i<60;i++){const L=[{id:'kosa',qty:1}];const z=player.inv.length;takeLoot(L,0);if(player.inv.length>z)n++;else if(!L.length)o.push('plecak: rzecz zniknęła')}
  if(!n||n>13||plZajete()>ile||plUkladaj().nad.length)o.push('plecak: limit '+[n,plZajete()]);
  const c={x:-999,y:0,name:'t',kind:'human',items:[{id:'kosa',qty:1,r:2},{id:'sruby',qty:5},{id:'klucz',qty:1}]};lootAll(c);if(c.items.length!==1||!has('klucz'))o.push('plecak: łup przy pełnym');
  addItem(player.inv,'kbk',1);addItem(player.inv,'mlot',1);openInv();if(modal.querySelectorAll('.nad .plit').length<1)o.push('plecak: nagroda bez miejsca nie jest widoczna');
  // okno nie zmienia miejsca ani rozmiaru, kiedy pokazuje opis
  for(const w of[()=>openInv(),()=>{player.sruby=9999;openTrade('mietek')},()=>showLoot('t',[genItem('kbk',4),{id:'bandaz',qty:1}])]){PL.sel=null;w();const a=kaf();for(const k of modal.querySelectorAll('.plit')){k.dispatchEvent(new PointerEvent('pointerenter',{pointerType:'mouse'}));const q=kaf();if(Math.abs(q.top-a.top)>.5||Math.abs(q.height-a.height)>.5){o.push('okno skacze: '+modalKind);break}}}
  openTrade('mietek');for(const s of['b','s']){const L=[...modal.querySelectorAll(`[data-${s}]`)];if(!L.length||L.some(b=>!(+b.querySelector('.plc').lastChild.textContent>0)))o.push('sklep: brak ceny '+s)}
  closeModal();return o})()'''
SKRZYNIA = r'''(()=>{const o=[],kopia=JSON.parse(JSON.stringify(serialize()));closeModal();state.mode='explore';const a=SKR19.at;
  if(!a||props[idx(a.x,a.y)].type!=='skrT')return['skrzynia: nie ma jej w Zajezdni'];if(!findPath(12,37,a.x,a.y,{adj:true,max:9000,occ:()=>false}))o.push('skrzynia: nie da się dojść');
  // każda rzecz wraca taka sama: rzadkość, cechy, ulepszenie, naboje
  player.inv=[];player.weapon=player.armor=null;player.gear={};player.skr=[];const p=genItem('kbk',4);Object.assign(p,{up:2,mag:3});player.inv.push(p);const w0=JSON.stringify(Object.assign({},p,{g:0}));addItem(player.inv,'a9',31);addItem(player.inv,'klucz',1);addItem(player.inv,'kurtka',1);equip(player.inv.find(e=>e.id==='kurtka'));
  if(!skrDaj(p)||player.inv.includes(p)||player.weapon===p)o.push('skrzynia: broń nie weszła');if(skrDaj(player.inv.find(e=>e.id==='klucz'))||skrDaj(player.armor))o.push('skrzynia: przyjęła rzecz z zadania albo założoną');
  const n=player.inv.find(e=>e.id==='a9');skrDaj(n,15);skrDaj(n,1);if(n.qty!==15||skr19().find(e=>e.id==='a9').qty!==16)o.push('skrzynia: dzielenie stosu');
  const D=JSON.parse(JSON.stringify(serialize()));D.P.skr.push({id:'<img>',qty:1},{id:'klucz',qty:1},null);applySave(D);const q=skr19().find(e=>e.id==='kbk');if(skr19().length!==2||!q||JSON.stringify(Object.assign({},q,{g:0}))!==w0)o.push('skrzynia: zapis zmienił rzeczy '+JSON.stringify(skr19()));
  if(D.Q.skr||Object.values(containers).some(c=>c.items===skr19()))o.push('skrzynia: widzą ją inni gracze');
  // pełny plecak i pełna skrzynia: nic nie ginie
  for(let i=0;i<40;i++)player.inv.push({id:'kosa',qty:1,mag:0,up:0});for(let i=0;i<40;i++)player.inv.push({id:'noz',qty:1,mag:0,up:0});plUkladaj();const szt=()=>[...player.inv,...skr19()].reduce((s,e)=>s+(e.qty||1),0),N=szt();if(skrBierz(q))o.push('skrzynia: broń weszła do pełnego plecaka');for(const e of player.inv.slice())skrDaj(e,0,true);if(szt()!==N||skrPola()>200||skrUloz(skr19()).nad.length)o.push('skrzynia: rzeczy zginęły albo się nie mieszczą '+[player.inv.length,skr19().length,N,skrPola()]);
  openSkr();if(modal.querySelectorAll('[data-s]').length!==skr19().length)o.push('skrzynia: okno nie pokazuje wszystkiego');closeModal();
  delete kopia.P.skr;applySave(kopia);if(skr19().length)o.push('skrzynia: stary zapis nie zaczyna od pustej');return o})()'''
NOWE119 = r'''(()=>{const o=[],kopia=JSON.parse(JSON.stringify(serialize()));closeModal();state.mode='explore';WYD19.ev=null;WYD19.t=1e9;
  // Serce Pleśni: da się podejść i podpalić także po śmierci Spikera; żadna skrzynia na powierzchni nie jest zamurowana
  {const H=LUNA.heart;let n=0;for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++)if(Math.max(Math.abs(i),Math.abs(j))===2&&passable(H.x+i,H.y+j)&&findPath(12,37,H.x+i,H.y+j,{max:40000,occ:()=>false}))n++;if(!n)o.push('do Serca Pleśni nie da się dojść');
    const a3=Q.a3,h=Q.a3h,I=player.inv.slice(),X=[player.x,player.y];Q.a3=3;delete Q.a3h;for(const a of actors)if(a.type==='spiker'){a.gone=true;a.alive=false}addItem(player.inv,'kanister',1);const s=[[-2,0],[2,0],[0,-2],[0,2]].map(([i,j])=>[H.x+i,H.y+j]).find(q=>passable(...q,player));if(s){player.x=player.px=s[0];player.y=player.py=s[1];interactTile({x:H.x,y:H.y},true)}if(Q.a3h!=='burn')o.push('Serce Pleśni nie daje się podpalić');state.mode='explore';combat=null;Q.a3=a3;Q.a3h=h;player.inv=I;[player.x,player.y]=X;player.px=player.x;player.py=player.y}
  {const m=props.findIndex((p,i)=>p&&p.type==='crate'&&containers[i]&&containers[i].name==='Skrzynia młynarza');if(m<0||!findPath(12,37,xOf(m),yOf(m),{adj:true,max:60000,occ:()=>false}))o.push('skrzynia młynarza jest zamurowana')}
  // fale rosną z liczbą wieżyczek, a po porażkach maleją
  {const w=[Q.main,Q.wave,Q.obP];Q.main=3;Q.wave=3;Q.obP=0;const a=waveCount(currentWave()),T=[];for(let i=0;i<20;i++){const t={kind:'turret',alive:true,x:0,y:0};T.push(t);actors.push(t)}const b=waveCount(currentWave());Q.obP=3;const c=waveCount(currentWave());actors=actors.filter(a=>!T.includes(a));if(!(b>a&&c<a))o.push('fale aktu II: '+[a,b,c]);[Q.main,Q.wave,Q.obP]=w}
  // zestawy: każda część istnieje, jest pancerzem i należy tylko do jednego zestawu; premia działa i znika
  {const L=Object.values(ZES19).flatMap(z=>z.cz);if(new Set(L).size!==L.length||L.some(i=>!ITEMS[i]||ITEMS[i].type!=='armor'))o.push('zestawy: złe części');const slot=i=>ITEMS[i].slot||'tors';for(const k in ZES19){const z=ZES19[k].cz.map(slot);if(new Set(z).size!==z.length)o.push('zestaw '+k+': dwie rzeczy w to samo miejsce')}
    player.inv=[];player.weapon=player.armor=null;player.gear={};const a0=apMax(player);for(const i of ZES19.oc.cz){addItem(player.inv,i,1);equip(player.inv.find(e=>e.id===i))}if(apMax(player)!==a0+1||zesN19('oc')!==4)o.push('zestaw: brak premii '+[a0,apMax(player)]);equip(player.inv.find(e=>e.id==='helmOC'));if(apMax(player)!==a0)o.push('zestaw: premia nie znika')}
  // pasek: sam się zapełnia, używa rzeczy i trzyma się w zapisie
  {player.pasek=null;player.pasOff=[];addItem(player.inv,'bandaz',3);addItem(player.inv,'granat',1);pasUzup19();player.hp=3;const i=player.pasek.indexOf('bandaz');pasUzyj19(i);if(i<0||player.hp<=3||countItem(player.inv,'bandaz')!==2)o.push('pasek: bandaż');pasDaj19('granat');pasUzup19();if(player.pasek.includes('granat'))o.push('pasek: zdjęta rzecz wraca sama');const D=JSON.parse(JSON.stringify(serialize()));D.P.pas[0][3]='<img>';applySave(D);if(!player.pasek.includes('bandaz')||player.pasek[3]!==null||!player.pasOff.includes('granat'))o.push('pasek: zapis')}
  // Zajezdnia: ulepszenia, większy SCHOWEK i materiały ze skrzyni
  {Q.main=4;Q.roz={};state.mode='explore';closeModal();const s=freeNear(12,37,3);player.x=player.px=s.x;player.y=player.py=s.y;player.inv=[];player.sruby=5000;player.skr=[{id:'drewno',qty:200},{id:'zelazo',qty:60},{id:'czesci',qty:60},{id:'szmaty',qty:60},{id:'woda',qty:9}];
    if(countItem(player.inv,'drewno'))o.push('SCHOWEK liczy się poza warsztatem');ozOpen();if(countItem(player.inv,'drewno')!==200)o.push('SCHOWEK nie liczy się przy rozbudowie');for(const k of['kwat','warsz','ogrod']){ozOpen();ozBuild(k);if(!ozHas(k))o.push('nie da się zbudować: '+k)}ozOpen();if(!ulep19('schow')||!ulep19('schow')||SKR19.rows!==40||ulep19('schow'))o.push('SCHOWEK: ulepszenia '+SKR19.rows);closeModal();if(player.inv.some(e=>e.id==='drewno')||player.skr.find(e=>e.id==='drewno').qty>=200)o.push('materiały zeszły nie stąd');
    for(let i=0;i<350;i++)player.skr.push({id:'noz',qty:1,mag:0,up:0});const n=player.skr.length;applySave(JSON.parse(JSON.stringify(serialize())));if(skr19().length!==n||SKR19.rows!==40)o.push('SCHOWEK po ulepszeniu gubi rzeczy '+[n,skr19().length])
    player.hp=1;player.sen19=null;ozUse('kwat');const b=$('#snT');if(!b)o.push('łóżko nie działa');else{b.click();if(player.hp!==player.maxHp||Math.round(Q.time%1440)!==390)o.push('sen: '+[player.hp,Q.time%1440])}closeModal()}
  // wydarzenia: każde da się zacząć, nie trafia do zapisu i kończy się czysto
  {Q.op=5;Q.def=null;state.mode='explore';const s=freeNear(45,44,3);player.x=player.px=s.x;player.y=player.py=s.y;computeFOV();for(const k of['zrzut','karawana','kupiec']){let ok=0;for(let i=0;i<6&&!ok;i++)ok=wydStart19(k);if(!ok){o.push('wydarzenie nie ma miejsca: '+k);continue}if(k==='kupiec'&&(WYD19.ev.of.length!==3||WYD19.ev.of.some(e=>!(cena19(e)>0))))o.push('kupiec: towar');if(JSON.stringify(serialize().K).includes('"wyd"'))o.push('wydarzenie w zapisie');wydTik19();const E=WYD19.ev;for(const a of[...E.S,...E.A]){a.gone=true;a.alive=false}E.zab=1;wydKoniec19();if(WYD19.ev||corpses.some(c=>c.wyd))o.push('wydarzenie zostawia ślady: '+k)}WYD19.t=1e9}
  // jakość 3D: ustawienie zapamiętuje się i ma cztery stopnie; pad bez podłączenia nic nie robi
  {openMenu();if(modal.querySelectorAll('[id^=j3]').length!==4||!$('#mPad'))o.push('menu: brak jakości 3D albo pada');closeModal();jkUst19('0');if(jk19()!==0||localStorage.getItem('zr-3d')!=='0')o.push('jakość 3D');jkUst19('a');padTik19();if(PAD19.id!=null)o.push('pad znikąd')}
  // stosy online: oczyszczanie danych z sieci
  {const r={peer:'t9',g:1,L:0,x:player.x,y:player.y,name:'T'};MP.peers.set('t9',r);const d=ev12('stos',{L:0,x:player.x,y:player.y,it:[{id:'kbk',qty:1,up:99},{id:'<b>',qty:1},{id:'granat',qty:2}]},'t9');if(!d||d.it.length!==2||d.it[0].up>5)o.push('stos z sieci: '+JSON.stringify(d));if(ev12('stos',{L:0,x:'a',y:1,it:[]},'t9'))o.push('stos z sieci: złe pole');MP.peers.delete('t9')}
  // nowe rzeczy: każda broń z WYG20 ma wygląd w 2D i 3D, sklepy dostają towar także w starym zapisie, każdą można założyć
  {for(const k in WYG20){const w=ITEMS[k];if(!w||w.type!=='weapon'){o.push('WYG20: '+k);continue}if(w.ranged?!(P2W[k]&&GUN20[k]&&ITEMS[w.ammo]):!(MEL20[k]&&P2WM[k]&&BIA20[k]))o.push('broń bez wyglądu: '+k);try{if(!weaponModel(k).children.length||!buildVM(k)._w)o.push('broń bez modelu 3D: '+k)}catch(e){o.push('model 3D '+k+': '+e.message)}
      player.inv=[];player.weapon=null;addItem(player.inv,k,1,3);equip(player.inv[0]);if(weaponVis(player)!==k)o.push('zły wygląd broni w ręku: '+k)}
    player.weapon=null;for(const id of[...SKLEP20A,...SKLEP20B]){if(!ITEMS[id]||!(ITEMS[id].price>0)){o.push('sklep: '+id);continue}if(ITEMS[id].type==='armor'){player.inv=[];addItem(player.inv,id,1);equip(player.inv[0]);if(!wearing(id))o.push('nie da się założyć: '+id)}}
    const D=JSON.parse(JSON.stringify(serialize()));delete D.Q.shop20;for(const T of['TRADER','TRADER2'])if(D[T])D[T]=D[T].filter(e=>!SKLEP20A.includes(e.id)&&!SKLEP20B.includes(e.id));applySave(D);if(!TRADER.some(e=>e.id==='pepesza')||!TRADER2.some(e=>e.id==='luk'))o.push('stary zapis nie dostał nowego towaru');
    if(pres12({g:1,n:'a',x:5,y:5,hp:5,mh:9,lv:1,c:0,d:0,w:'pepesza'}).w!=='pepesza')o.push('nowa broń nie przechodzi przez sieć')}
  // ubrania na postaci: każda rzecz do noszenia ma wygląd, zmiana zmienia rysunek, a rysowanie nie zgłasza błędów
  {const TB20={helm:HE20,kamizelka:TO20,plaszcz:PL20,rekawice:RE20,buty:BU20};for(const id in ITEMS){const w=ITEMS[id];if(w.type==='armor'&&!w.noLoot&&w.price&&!own12(TB20[armorSlot(id)],id))o.push('rzeczy nie widać na postaci: '+id)}
    const cv=document.createElement('canvas');cv.width=cv.height=120;const c=cv.getContext('2d'),rys=(k,y)=>{c.clearRect(0,0,120,120);p2Human(c,LOOK.player,{x:60,y:110,yaw:y,facing:1,scale:2,walk:1,wamp:1,moving:true,noShadow:true,seed:1},k,null);return cv.toDataURL()};
    player.gear={};player.armor=player.weapon=null;player.inv=[];U20.me.ids=null;U20.e=0;for(const y of[.6,2.2,3.9,5.4]){U20.me.ids=null;const a=rys({},y);for(const s in TB20)for(const id in TB20[s]){const e={id,qty:1};if(s==='kamizelka')player.armor=e;else player.gear[s]=e;U20.me.ids=null;try{if(rys({},y)===a&&!(id==='kapuza'))o.push('ubranie bez zmiany rysunku: '+id+' '+y)}catch(x){o.push('rysowanie '+id+': '+x.message)}if(s==='kamizelka')player.armor=null;else delete player.gear[s]}}
    if(U20.e)o.push('ubiór: błąd');player.gear={helm:{id:'beret',qty:1}};U20.me.ids=null;const g={g:1,n:'a',x:5,y:5,hp:5,mh:9,lv:1,c:0,d:0,ub:u20Pr()};if(pres12(g).ub!=='beret,,,,'||pres12(Object.assign({},g,{ub:'<b>,,,,'})).ub||pres12(Object.assign({},g,{ub:'glany,,,,'})).ub)o.push('ubiór przez sieć')}
  WYD19.t=300;applySave(kopia);return o})()'''
NOWE120 = r'''(async()=>{const o=[],kopia=JSON.parse(JSON.stringify(serialize())),spij=ms=>new Promise(r=>setTimeout(r,ms));closeModal();state.mode='explore';WYD19.ev=null;WYD19.t=1e9;NAP20.t=1e9;PT.t=1e9;Q.def=null;Q.main=Math.max(1,Q.main);Q.op=5;Q.doom=0;for(const a of actors)if(a.kind==='enemy'&&a.faction==='hostile'){a.gone=true;a.alive=false}
  const st=(x,y)=>{const s=freeNear(x,y,4);player.x=player.px=s.x;player.y=player.py=s.y;player.path=[];player.stepping=false;player.hp=player.maxHp;computeFOV()},P0=[41,42],cialo=(dx,dy,q)=>{const s=freeNear(player.x+dx,player.y+dy,2),c=Object.assign({x:s.x,y:s.y,name:'Próbny',kind:'human',look:'raider',facing:1,items:[],born:Date.now()},q);corpses.push(c);return c},czysto=()=>{for(const a of actors)if(a.kind==='enemy'){a.gone=true;a.alive=false}corpses=[];hazards.length=0;if(state.mode==='combat')endCombat();closeModal()};
  // promieniowanie: na Hard Lugol starcza na 3–4 minuty, w budynku słabiej, w Zajezdni spada
  {if(AKT.s.n!=='Easy'||AKT.n.n!=='Normal'||AKT.b.n!=='Hard')o.push('nazwy trudności');const m=40/ITEMS.lugol.rad*-1*PR20.b.s/60;if(m<3||m>4)o.push('Lugol na Hard starcza na '+m+' min');st(...P0);if(strefa20()!==2)o.push('dwór to nie dwór');st(12,37);if(strefa20()!==0)o.push('Zajezdnia promieniuje');
    let w=0;for(let i=0;i<N;i++){const x=xOf(i),y=yOf(i);if(!walls[i]&&wnetrze20(x,y))w++}if(w<150||w>N*.2)o.push('wykrywanie wnętrz: '+w);const T=Q.akT;Q.akT={1:'s',2:'s',3:'s'};player.rad=59;rad20(30);if(player.rad!==60)o.push('Easy: skażenie ponad limit '+player.rad);Q.akT={1:'b',2:'b',3:'b'};player.rad=20;rad20(10);if(player.rad!==30)o.push('Hard: skażenie nie rośnie');Q.akT=T;player.rad=0;RAD20.ak=0}
  // gnicie: muchy, chmura, powstanie; rzeczy zostają na ziemi; w Zajezdni i ciała z fabuły nie gniją
  {czysto();st(...P0);const m=GNM20[tr20()],c=cialo(4,0,{items:[{id:'list',qty:1},{id:'apteczka',qty:1}]}),f=cialo(6,0,{born:undefined}),z={x:12,y:37,name:'z',kind:'human',look:'raider',items:[],born:1,g20:1e4};corpses.push(z);c.g20=GN20.muchy*m+1;if(etap20(c)!==1)o.push('gnicie: brak much');c.g20=GN20.chmura*m+1;if(etap20(c)!==2)o.push('gnicie: brak chmury');CIA20.sz=1e9;c.g20=GN20.wstan*m+1;tak20(.1);
    const a=zywe20('popr20')[0];if(!a||corpses.includes(c))o.push('ciało nie wstało');if(!corpses.some(k=>k.rzut&&k.items.some(e=>e.id==='list')))o.push('rzecz z zadania przepadła');if(!corpses.includes(f)||!corpses.includes(z)||f.g20||zywe20('popr20').length>1)o.push('wstało nie to ciało');
    // tylko ogień
    if(a){player.weapon=null;for(let i=0;i<6;i++)dealDamage(a,30,player);if(!a.alive||!a.down)o.push('popromieniec zginął od zwykłej broni');a.lez=TIME-1;tak20(.1);if(a.down||a.hp<10)o.push('popromieniec nie wstał');const k=player.kills;for(let i=0;i<12&&a.alive;i++)dealDamage(a,9,player,{ogien:1});if(a.alive||player.kills!==k+1)o.push('ogień nie zabija popromieńca');
      if(!corpses.some(c=>c.popr))o.push('brak popiołu')}}
  // zakopywanie
  {czysto();st(...P0);const c=cialo(1,0,{});player.inv=player.inv.filter(e=>e.id!=='saperka');zakop20(c);if(player.kop20)o.push('kopie bez saperki');addItem(player.inv,'saperka',1);const n=gb20().n;player.x=player.px=c.x;if(!passable(c.x,c.y+1))void 0;zakop20(c);for(let i=0;i<80&&player.kop20;i++)await spij(200);if(corpses.includes(c)||!corpses.some(k=>k.grob)||gb20().n!==n+1)o.push('zakopywanie nie działa');const D=JSON.parse(JSON.stringify(serialize()));if(!D.K.some(k=>k.grob))o.push('mogiła nie trafia do zapisu')}
  // ścierwojad zjada i rośnie
  {czysto();st(...P0);const c=cialo(5,0,{g20:200,items:[{id:'sruby',qty:5}]}),s=freeNear(c.x,c.y,1),a=wrog20('scierw',s.x,s.y,{wander:false});a.cel=c;const z=a.scale;for(let i=0;i<20&&corpses.includes(c);i++)tak20(1);if(corpses.includes(c)||!(a.scale>z))o.push('ścierwojad nie je');if(!corpses.some(k=>k.rzut))o.push('ścierwojad zjadł rzeczy')}
  // golem: trzy popromieńce się łączą, czwarty w niego wchodzi, ogień rani mocniej; stan wraca z zapisu
  {czysto();st(...P0);for(let i=0;i<3;i++){const s=freeNear(player.x+7+i%2,player.y+i,2);wrog20('popr20',s.x,s.y,{wander:false})}CIA20.sz=1e9;tak20(.1);const g=zywe20('golem20')[0];if(!g||zywe20('popr20').length)o.push('golem nie powstał');else{const s=freeNear(g.x,g.y,1);wrog20('popr20',s.x,s.y,{wander:false});const h=g.maxHp;tak20(.1);if(g.maxHp<=h||zywe20('popr20').length)o.push('golem nie rośnie');akSila(g);let p=g.hp;dealDamage(g,20,null);const a=p-g.hp;p=g.hp;dealDamage(g,20,null,{ogien:1});if(!(p-g.hp>a*3))o.push('golem: ogień '+[a,p-g.hp]);
      await spij(900);if(!CIA20.L.some(q=>q[2]))o.push('golem nie czeka na zapis');const D=JSON.parse(JSON.stringify(serialize()));applySave(D);if(!zywe20('golem20').length)o.push('golem nie wraca z zapisu')}}
  // Mołotow i pochodnia
  {czysto();st(...P0);player.inv=[];player.weapon=null;addItem(player.inv,'molotow',1);const s=freeNear(player.x+3,player.y,1),a=wrog20('popr20',s.x,s.y,{wander:false,maxHp:12});a.hp=12;visible[idx(s.x,s.y)]=explored[idx(s.x,s.y)]=1;aimMode={type:'throw',e:player.inv[0]};await throwGrenade(s);await spij(300);if(has('molotow')||!hazards.length)o.push('Mołotow nie działa '+throwCheck(s));for(let i=0;i<30&&a.alive;i++){HZ20=1;dealDamage(a,4,null,{quiet:true});HZ20=0}if(a.alive)o.push('płonąca ziemia nie zabija');
    czysto();addItem(player.inv,'pochodnia',1);equip(player.inv.find(e=>e.id==='pochodnia'));if(!ogien20(player,{})||ogien20(player,{expl:1}))o.push('pochodnia nie parzy');addItem(player.inv,'miotacz',1,24);equip(player.inv.find(e=>e.id==='miotacz'));if(!ogien20(player,{}))o.push('miotacz nie parzy')}
  // ogień rysuje się bez błędów (błąd w rysowaniu łapie „pageerror”), a po nim zostaje ślad
  {czysto();st(...P0);const z=[state.mode,FP.on];player.inv=[];addItem(player.inv,'pochodnia',1);equip(player.inv[0]);addHazard(player.x+1,player.y,60);strumien21(player.x,player.y,player.x+3,player.y);wybuch21(player.x+2,player.y,1);if(!OG21.p.length)o.push('ogień: brak cząstek');for(let i=0;i<60&&!ZG21.size;i++)await spij(250);if(klatki21().length!==48)o.push('ogień: klatki');hazards.length=0;for(let i=0;i<60&&!OG21.s.length;i++)await spij(250);if(!OG21.s.length)o.push('ogień: brak śladu')}
  // szafka: zamiana, komplety, zapis, śmieci w zapisie
  {czysto();if(!SZF20.at||cheb(SZF20.at,SKR19.at)>5)o.push('brak szafki');else{let n=0;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if(passable(SKR19.at.x+a,SKR19.at.y+b))n++;if(!n)o.push('szafka zastawiła SCHOWEK')}
    player.inv=[];player.weapon=player.armor=null;player.gear={};player.szf=[];player.kmp=null;for(const i of['kurtka','kamizelka','beret','noz','maczeta'])addItem(player.inv,i,1);const w=i=>player.inv.find(e=>e.id===i);equip(w('kurtka'));equip(w('beret'));equip(w('noz'));kmpZapisz20(0);szDaj20(w('kamizelka'));szDaj20(w('maczeta'));if(szf20().length!==2)o.push('szafka: odkładanie');
    szZaloz20(szf20().find(e=>e.id==='kamizelka'));if(!wearing('kamizelka')||!szf20().some(e=>e.id==='kurtka')||player.inv.some(e=>e.id==='kurtka'))o.push('szafka: zamiana');szZaloz20(szf20().find(e=>e.id==='maczeta'));if(kmpZaloz20(0)!==0||!wearing('kurtka')||player.weapon.id!=='noz'||!wearing('beret'))o.push('szafka: komplet');
    if(szDaj20({id:'apteczka',qty:1}))o.push('szafka bierze leki');const D=JSON.parse(JSON.stringify(serialize()));D.P.szf.push({id:'<b>',qty:1},{id:'apteczka',qty:1},{id:'noz',qty:9});const n=player.szf.length;applySave(D);if(player.szf.length!==n+1||!player.kmp[0])o.push('szafka: zapis '+[n,player.szf.length]);openSzafka();if(modalKind!=='szf20'||!modal.querySelector('[data-za]'))o.push('okno szafki');closeModal()}
  // półprodukty i przepisy
  {for(const r of RECIPES)if(!ITEMS[r.id]||Object.keys(r.need).some(k=>!ITEMS[k]))o.push('przepis: '+r.id);for(const k of[...POL20,'tluszcz','rdzen','jodyna'])if(!RECIPES.some(r=>r.need[k])&&k!=='benzyna')o.push('nieużywany półprodukt: '+k);if(!TRADER.some(e=>e.id==='molotow'))o.push('sklep bez Mołotowa');const D=JSON.parse(JSON.stringify(serialize()));delete D.Q.shop120;D.T=D.T.filter(e=>e.id!=='molotow');applySave(D);if(!TRADER.some(e=>e.id==='molotow'))o.push('stary zapis bez towaru')}
  // handel i łup: drożej, mniej za sprzedaż, a nic nie da się sprzedać drożej, niż kosztuje; rzeczy z zadań wypadają zawsze
  {if(!(buyPrice('apteczka','mietek')>buyPrice('apteczka','mietek')/1.4)||GOSP20.kup!==1.5||cenaKup20('lugol')!==1)o.push('ceny');for(const k in ITEMS)if(ITEMS[k].price>3&&sellPrice(k)>=buyPrice(k,'mietek'))o.push('zysk z handlu: '+k);let n=0;for(let i=0;i<60;i++)if(lootFor({type:'ryjowa',kind:'enemy',beast:'rat'}).some(e=>e.id==='ogon'))n++;if(n!==60)o.push('ogony nie wypadają zawsze')}
  // Grabarz od początku do końca
  {czysto();await spij(1300);const G=gbNpc20();if(!G||!actors.some(a=>a.dlg==='dudek20'))o.push('brak Grabarza albo Dudka');else{st(G.x+1,G.y);Q.gb=null;gb20();const naj=(id,i)=>{const n=DLG.grabarz.nodes[id].o[i];n.act()};if(DLG.grabarz.start()!=='hej')o.push('Grabarz: start');naj('zad',0);if(!has('saperka')||gb20().s!==1)o.push('Grabarz: etap 1');for(let i=0;i<5;i++)gbLicz20('n');if(DLG.grabarz.start()!=='ok1')o.push('Grabarz: 5 ciał');naj('ok1',0);gbLicz20('p');if(DLG.grabarz.start()!=='ok2')o.push('Grabarz: etap 2');naj('ok2',0);gbLicz20('p');if(DLG.grabarz.start()!=='w3')o.push('Grabarz: etap 3');gbLicz20('g');naj('ok3',0);if(!has('miotacz')||gb20().s!==4)o.push('Grabarz: nagroda');const s=player.sruby;gbLicz20('n');gbLicz20('n');naj('praca',0);if(player.sruby!==s+20)o.push('Grabarz: zapłata '+(player.sruby-s));
      if(!quest12('gb',gb20())||quest12('gb',{s:9})||quest12('gb',[1]))o.push('gb z sieci');for(const D of[DLG.grabarz,DLG.dudek20])for(const k in D.nodes)for(const q of D.nodes[k].o)if(typeof q.go==='string'&&!D.nodes[q.go])o.push('rozmowa bez celu: '+q.go);talkTo(G);if(modalKind!=='dlg')o.push('Grabarz milczy');closeModal();
      for(const q of QPLAN())if(q.id==='grabarz20'&&q.st()!=='done')o.push('Grabarz: dziennik')}}
  // trudność online: gość jej nie zmienia, prowadzący tak; wejście do nowego pokoju ustawia na końcu kolejki
  {const M=[MP.room,MP.ok,SH.st,WE21.tym,Q.akT],nic=()=>Promise.resolve();MP.room={emit:nic,presence:nic,on(){}};MP.ok=true;WE21.tym=false;SH.st=Date.now();MP.peers.set('t7',{peer:'t7',g:1,L:0,x:9,y:9,px:9,py:9,name:'Pierwszy',st:SH.st-9e6});Q.akT={1:'b',2:'b',3:'b'};const a=aktNr();aktSet(a,'s');if(Q.akT[a]!=='b')o.push('gość zmienia trudność');shOnQ('t6',{k:{akT:{1:'s'}}});if(Q.akT[a]!=='b')o.push('trudność od kogoś, kto nie prowadzi');openMenu();if([...modal.querySelectorAll('[data-mk]')].some(b=>!b.disabled))o.push('menu gościa: trudność niezablokowana');closeModal();
    MP.peers.get('t7').st=SH.st+9e6;aktSet(a,'n');if(Q.akT[a]!=='n')o.push('prowadzący nie zmienia trudności');wejdz21();if(shIsLead())o.push('nowy w pokoju od razu prowadzi');MP.peers.delete('t7');[MP.room,MP.ok,SH.st,WE21.tym,Q.akT]=M}
  // stary zapis: ciała sprzed tej wersji nie wstają wszystkie naraz; zdarzenia z sieci są sprawdzane
  {const D=JSON.parse(JSON.stringify(serialize()));delete D.v20;D.K=[{x:41,y:42,name:'Stary',kind:'human',look:'raider',facing:1,items:[],born:1}];applySave(D);if(cialo20(corpses[0]))o.push('stare ciało gnije');const r={peer:'t8',g:1,L:0,x:41,y:42,name:'T'};MP.peers.set('t8',r);if(!ev12('cialo',{L:0,x:41,y:42,op:1},'t8')||ev12('cialo',{L:0,x:41,y:42,op:7},'t8')||ev12('cialo',{L:0,x:150,y:42,op:1},'t8'))o.push('zdarzenie „cialo”');MP.peers.delete('t8')}
  czysto();WYD19.t=300;NAP20.t=90;PT.t=45;applySave(kopia);return o})()'''
WERS117 = r'''(()=>{const o=[];closeModal();state.mode='explore';
  // zdjęcia powierzchni doszły do gry
  for(const k in SR17)if(!(window.__TEX&&window.__TEX[k])&&!(IM17[k]&&IM17[k].c))o.push('brak zdjęcia '+k);
  // walka 3D: strzał w tułów trafia, nad głową nie, a siła spada dopiero za zasięgiem
  const e=enemy('szabrownik',player.x,player.y,'test'),a=actors[actors.length-1];const z=hWalk(a.px,a.py),w=(h,dx)=>trafCel17(a,a.px-5,a.py+(dx||0),z+h,1,0,0);
  if(!w(.6)||w(.6).head||!w(1.09)||!w(1.09).head||w(1.6)||w(.6,.6))o.push('pola trafień człowieka');a.gone=true;a.alive=false;
  if(spad17(5,ITEMS.kbk)!==1||spad17(30,ITEMS.kbk)>.5)o.push('siła strzału z daleka');
  for(const id in ITEMS){const q=ITEMS[id];if(q.type==='weapon'&&q.vis&&!q.ranged&&!BIAL17[q.vis])o.push('broń biała bez opisu ciosu: '+id)}
  for(const k in BIAL17)for(const r of['kon','moc'])if(!POZ17[BIAL17[k][r]])o.push('brak ruchu ciosu '+k);
  // start na wolnym polu, a każde wyjście z podziemi obok swojego wejścia
  {const p=makePlayer('Test',{sila:5,zrecznosc:5,hart:5});if(!passable(p.x,p.y,player))o.push('start w zajętym polu '+[p.x,p.y])}
  {const wl=t=>{const i=props.findIndex(p=>p&&p.type===t);return{x:xOf(i),y:yOf(i)}},gdzie=(n,t,wej,wyj)=>{const w=wl(t);closeModal();state.mode='explore';wej();const srodek=player.x+','+player.y;state.mode='explore';wyj();if(cheb(player,w)>4||!passable(player.x,player.y,player))o.push('wyjście '+n+': '+[player.x,player.y]+' zamiast obok '+[w.x,w.y])};
    gdzie('z piwnic Nory','wlaz',()=>dunEnter(),()=>dunExit());gdzie('z ośrodka Promień','drogaRK',()=>rkEnter(),()=>rkExit());gdzie('z bunkra','wlazBC',()=>bxEnter(),()=>bxExit('out'))}
  // następca sklepikarza ma ceny o 15% wyższe
  const c=buyPrice('kbk','mietek');Q.sk={n:1,d:0,q:0,r:0};const c2=buyPrice('kbk','sklep');if(!(c2>c*1.1&&c2<c*1.2))o.push('ceny następcy: '+[c,c2]);delete Q.sk;if(!DLG.sklep||!ITEMS.obroza)o.push('brak następcy albo obroży');
  // plecak 118: powiększanie, zapis, rozbieranie bez zarobku z niczego, nadmiar i wyrzucone rzeczy na ziemi
  {const I=player.inv,W=[player.weapon,player.armor,player.gear,player.sruby,player.plv,player.x,player.y],C=corpses.slice(),md=state.mode;state.mode='explore';closeModal();player.weapon=player.armor=null;player.gear={};player.inv=[];ST18.n.clear();
    player.plv=0;if(PL.rows!==8)o.push('plecak: zły start');player.sruby=5000;let k=0;while(powieksz18())k++;if(k!==4||PL.rows!==14||player.sruby!==5000-2200)o.push('plecak: ulepszenia '+k+' '+PL.rows+' '+player.sruby);if(serialize().P.plv!==4)o.push('plecak: poziom nie zapisuje się');
    player.plv=0;for(const id in ITEMS){const R=roz18({id,qty:99,mag:0}),it=ITEMS[id];if(!R)continue;if(!R.mat.length)o.push('rozbieranie: nic z '+id);const w=R.mat.reduce((s,[k,n])=>s+ITEMS[k].price*n,0);if(R.mat.some(([k])=>!ITEMS[k]))o.push('rozbieranie: nieznany składnik '+id);for(const f of[.3,.6,1])if(w*f+R.sr>it.price*R.szt*f+.01)o.push('rozbieranie: '+id+' daje więcej, niż jest warte ('+Math.round(w*f+R.sr)+'/'+it.price*R.szt*f+')')}
    for(const r of RECIPES){const R=roz18({id:r.id,qty:99});if(R&&ITEMS[r.id].type!=='mat'){const n=r.qty/R.szt,m=Object.fromEntries(R.mat);let mn=0;for(const k in r.need)if((m[k]||0)*n>r.need[k])o.push('rozbieranie: '+r.id+' oddaje za dużo '+k);if(R.mat.every(([k,q])=>q*n===r.need[k])&&R.mat.length===Object.keys(r.need).length)o.push('rozbieranie: darmowe wytwarzanie '+r.id)}}
    addItem(player.inv,'kbk',1,5);const e=player.inv[0],sr=player.sruby;if(!rozbierz18(e)||has('kbk')||countItem(player.inv,'czesci')!==12||countItem(player.inv,'a762')!==5||player.sruby<=sr)o.push('rozbieranie: karabinek');player.inv=[];
    addItem(player.inv,'maczeta',1);equip(player.inv[0]);openInv();if(modal.querySelectorAll('.plgrid .plit').length)o.push('plecak: założona broń dalej w kratce');if(rozMozna(player.weapon))o.push('rozbieranie: broń z ręki');closeModal();
    for(let i=0;i<40;i++)addItem(player.inv,i<10?'kurtka':'noz',1,0,0,{r:1});ST18.n.clear();player.inv=player.inv.filter(e=>e===player.weapon||(plUkladaj(),e.g));const n0=player.inv.length;addItem(player.inv,'rkm',1,10);const t=nadmiar18(),st=corpses.find(c=>c.rzut&&c.x===player.x&&c.y===player.y);if(t!==1||has('rkm')||!st||st.items[0].id!=='rkm'||player.inv.length!==n0)o.push('plecak: nadmiar nie leży na ziemi '+t);
    if(st){lootAll(st);if(st.items.length!==1)o.push('plecak: stos sam wraca')}addItem(player.inv,'filtr',1);if(nadmiar18()||!has('filtr'))o.push('plecak: rzecz z zadania wypadła');
    player.inv=I;[player.weapon,player.armor,player.gear,player.sruby,player.plv,player.x,player.y]=W;corpses=C;ST18.n.clear();state.mode=md;closeModal();updateHUD()}
  // prawo pięciu: z białą opaską ludzie nie atakują i nie da się ich bić, zwierzęta tak; po pięciu opaska spada
  {const op=Q.op,px=[player.x,player.y,player.px,player.py],xp=[player.xp,player.level,player.points,player.maxHp,player.hp,player.kills,player.perkPts],qn=JSON.stringify(Q),D=[],nowy=(t,g)=>{const s=freeNear(player.x+2,player.y,3),e=enemy(t,s.x,s.y,g,{dyn:true,wander:false});D.push(e);return e},koniec=()=>{if(state.mode==='combat')endCombat();state.mode='explore'};
    const inni=actors.filter(a=>a.kind==='enemy'&&a.alive&&!a.gone&&a.faction==='hostile');for(const a of inni)a.gone=true;const s0=freeNear(30,37,3);player.x=player.px=s0.x;player.y=player.py=s0.y;computeFOV();OP19.do=0;Q.op=0;const dr0=detectRange;detectRange=()=>9; // po wczytaniu zapisu gra przez chwilę nikogo nie wykrywa
    const cz=nowy('szabrownik','t19a');checkDetection();if(state.mode==='combat'||cz.aware)o.push('opaska: człowiek atakuje świeżaka');dealDamage(cz,3,player,{});if(cz.hp!==cz.maxHp)o.push('opaska: gracz bije człowieka');alertGroup('t19a',cz);startCombat({sneakT:null});if(state.mode==='combat')o.push('opaska: walka bez wroga');koniec();
    const zw=nowy('pies','t19b');checkDetection();if(state.mode!=='combat'||!zw.aware)o.push('opaska: zwierzę nie atakuje');dealDamage(zw,1,player,{});if(zw.hp>=zw.maxHp)o.push('opaska: nie można bić zwierząt');
    for(let i=0;i<5;i++){const e=i?nowy('ryjowa','t19c'+i):zw;kill(e,player);if(i===3&&Q.op!==4)o.push('opaska: zły licznik '+Q.op)}if(Q.op!==5)o.push('opaska: nie spadła po pięciu '+Q.op);cz.aware=false;koniec();OP19.do=0;checkDetection();if(state.mode!=='combat'||!cz.aware)o.push('opaska: po pięciu człowiek dalej nie walczy');koniec();
    Q.op=2;const c2=nowy('kolumnowiec','t19d');c2.aware=true;startCombat();if(Q.op!==5||state.mode!=='combat')o.push('opaska: zasadzka fabularna nie działa');koniec();
    for(const e of D){e.alive=false;e.gone=true}actors=actors.filter(a=>!D.includes(a));for(const a of inni)a.gone=false;corpses.length=0;Object.assign(Q,JSON.parse(qn));Q.op=op;[player.x,player.y,player.px,player.py]=px;[player.xp,player.level,player.points,player.maxHp,player.hp,player.kills,player.perkPts]=xp;OP19.do=OP19.t=0;detectRange=dr0;closeModal();computeFOV();if(!DLG.guard.nodes.opaska19||!NOTES.n_prawo||!Q.notes.includes('n_prawo'))o.push('opaska: brak wyjaśnienia w grze')}
  // teren 3D: kanion naprawdę w dole, bez uskoków na chodzonych polach, tory drożne, łagodne i połączone
  {T18.k=null;const T=ter18();let dno=9,gora=-9,us='',um=0;for(let y=1;y<GY1-1;y++)for(let x=GX0+1;x<GX1-1;x++){const i=idx(x,y);if(isCliff(x,y)||walls[i])continue;dno=Math.min(dno,T[i]);gora=Math.max(gora,T[i]);for(const j of[idx(x+1,y),idx(x,y+1)]){if(walls[j])continue;const d=Math.abs(T[j]-T[i]);if(d>um&&Math.hypot(x-LYS.x,y-LYS.y)>LYS.R+3){um=d;us=x+','+y}}}
    if(dno>-10)o.push('kanion za płytki: '+dno);if(gora<4)o.push('za niskie wzgórza: '+gora);if(!(um<1.35))o.push('uskok terenu '+um.toFixed(2)+' przy '+us);
    for(const l of linie18()){if(l.stare)continue;const S=probki18(l.P,.5);let po=null;for(const q of S){const x=Math.round(q[0]),y=Math.round(q[1]),i=idx(x,y);if(walls[i]||(props[i]&&solid(x,y)))o.push('tor zablokowany '+x+','+y);const h=hWalk(q[0],q[1]);if(po!=null&&Math.abs(h-po)>.22)o.push('tor za stromy '+x+','+y+' '+(h-po).toFixed(2));po=h}}
    for(let a=0;a<TRS.length;a++)for(let b=0;b<TRS.length;b++){if(a===b)continue;const L=trasa18(a,b),p=TOR18.P[b];if(!L){o.push('brak torów '+a+'-'+b);continue}const l=L[L.length-1],k=pkt18(l,l.d+5);if(Math.hypot(k[0]-p[1],k[1]-p[2])>.3)o.push('tramwaj staje obok przystanku '+a+'-'+b)}
    for(let k=0;k<TRS.length;k++){const L=LORE_BY[TRS[k].id],A=L.at||L,p=TOR18.P[k];if(cheb({x:A.x,y:A.y},{x:p[1],y:p[2]})>9)o.push('przystanek daleko od torów '+TRS[k].id)}}
  return o})()'''
def mapa(b):
    tst = os.path.join(D, 'gra', '_test.html'); html = open(os.path.join(D, 'gra', 'index.html'), encoding='utf8').read()
    open(tst, 'w', encoding='utf8').write(html.replace('function boot(data){', 'window.__E=s=>eval(s);function boot(data){', 1))
    try:
        c = b.new_context(bypass_csp=True, viewport={'width': 1000, 'height': 700}); c.add_init_script("localStorage.setItem('zr-net2','off')"); g = c.new_page()
        g.route('**/three.min.js', lambda r: r.fulfill(path=T, content_type='text/javascript', headers={'Access-Control-Allow-Origin': '*'}))
        g.route('**/wersja.json*', lambda r: r.abort()); g.route('**://abacus.jasoncameron.dev/**', licznik); g.set_default_timeout(120000); g.goto(U + 'gra/_test.html', wait_until='domcontentloaded', timeout=120000); g.wait_for_function('typeof window.__E==="function"'); g.wait_for_timeout(4000)
        g.click('#tNowa'); g.fill('#nameIn', 'Test'); g.click('#tStart'); g.wait_for_function('document.querySelector("#title").hidden'); g.wait_for_timeout(2500)
        err.extend('mapa: ' + q for q in g.evaluate('s=>__E(s)', MAPA)); err.extend('akt I: ' + q for q in g.evaluate('s=>__E(s)', AKT1)); err.extend(g.evaluate('s=>__E(s)', PLECAK)); err.extend(g.evaluate('s=>__E(s)', SKRZYNIA)); err.extend('119: ' + q for q in g.evaluate('s=>__E(s)', NOWE119)); err.extend('120: ' + q for q in g.evaluate('s=>__E(s)', NOWE120)); err.extend('117: ' + q for q in g.evaluate('s=>__E(s)', WERS117)); c.close()
    finally: os.remove(tst)
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
    for vp in ({'width': 1280, 'height': 800}, {'width': 844, 'height': 390}, {'width': 390, 'height': 844}):
        g = b.new_context(viewport=vp).new_page(); g.route('**/three.min.js', lambda r: r.fulfill(path=T, content_type='text/javascript', headers={'Access-Control-Allow-Origin': '*'})); g.on('pageerror', lambda e: err.append(str(e)[:400])); g.on('console', lambda m: err.append('ochrona strony: ' + m.text[:300]) if 'Content Security Policy' in m.text and 'wss://' not in m.text else None)
        # udajemy, że wyszła nowsza wersja: karteczka o niej nie może zasłonić przycisków (a test nie zależy od żywej strony)
        g.route('**/wersja.json*', lambda r: r.fulfill(body=NOWSZA, content_type='application/json', headers={'Access-Control-Allow-Origin': '*'}))
        g.route('**://abacus.jasoncameron.dev/**', licznik)
        g.goto(U + 'gra/'); g.wait_for_selector('#tNowa'); g.wait_for_timeout(5000)
        g.click('#tDon'); a = g.eval_on_selector_all('.don5 textarea', 'e=>e.map(t=>t.value)'); g.click('#modal [data-close]')
        if a != PORTFELE: err.append('zmienione adresy do wpłat')
        g.click('#tNowa'); g.fill('#nameIn', 'Test'); g.click('#tStart'); g.click('#ask12 [data-i="1"]'); g.wait_for_timeout(6000)
        if '1234' not in g.evaluate("document.querySelector('#tLicz').textContent.replace(/\\s/g,'')"): err.append('brak licznika wejść')
        if not g.query_selector('#nowa4'): err.append('brak karteczki o nowej wersji')
        if not g.evaluate("document.querySelector('#title').hidden"): err.append(f'gra nie wystartowała {vp}')
        if vp['width'] < 500:     # telefon w pionie: gra na całym ekranie, na wierzchu plecak i „więcej”
            m = g.evaluate("(()=>{const r=document.querySelector('#view').getBoundingClientRect(),w=s=>{const e=document.querySelector(s);return !!e&&e.offsetParent!==null};return [Math.round(r.width),Math.round(r.height),w('#mInv'),w('#mMore'),w('#hud')]})()")
            if m != [390, 844, True, True, False]: err.append(f'telefon w pionie: {m}')
        g.context.close()
    mapa(b)                                                     # dopiero po zamknięciu poprzednich gier: maszyna testowa jest wolna
    g = b.new_page(); g.on('pageerror', lambda e: err.append('strona: ' + str(e)[:400])); g.goto(U)
    if not g.query_selector('a[href="gra/"]'): err.append('strona: brak przycisku gry')
    # czy prawdziwy licznik odpowiada przez ochronę strony (osobny klucz próbny; brak odpowiedzi nie zatrzymuje publikacji)
    g = b.new_page(); g.route('**/wersja.json*', lambda r: r.abort()); g.goto(U + 'gra/', wait_until='domcontentloaded')
    print('Licznik Abacus:', g.evaluate("fetch('https://abacus.jasoncameron.dev/hit/ziemia-rozpadu-test/proba',{signal:AbortSignal.timeout(15000)}).then(async r=>r.status+' '+await r.text()).catch(e=>'brak odpowiedzi: '+e)"))
    b.close()
print('Błędy:\n' + '\n'.join(err) if err else 'Gra i strona działają.'); sys.exit(bool(err))
