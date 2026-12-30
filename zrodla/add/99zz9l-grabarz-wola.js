/* ================= v121: GRABARZ WOŁA =================
   Grabarz Dołek stoi na odsłoniętym miejscu: odslon121() usuwa drzewa, które zasłaniałyby go w widoku z góry.
   Kto podejdzie bliżej niż 9 pól, usłyszy krzyk, a nad Grabarzem pojawi się tekst. Gdy zadanie już trwa, woła rzadziej. */
function odslon121(){const[x,y]=GB_P;for(let b=-2;b<=6;b++)for(let a=-2;a<=6;a++){const X=x+a,Y=y+b;if(!inb(X,Y)||bazW(X,Y)||Math.abs(a-b)>3)continue;const i=idx(X,Y),p=props[i];if(p&&!p.lore&&(p.type==='tree'||p.type==='rock'))props[i]=null}}
{const _r=rozsun;rozsun=function(){const r=_r.apply(this,arguments);try{odslon121()}catch(e){console.warn('grabarz 121',e)}return r}}
const WOL121={t:0,n:0,
  hej:['HEJ, TY! TRZEBA KOPAĆ CIAŁA!','CHODŹ TU! ZMARLI NIE CHCĄ LEŻEĆ!','ŁAP ZA ŁOPATĘ! CIAŁA TRZEBA ZAKOPAĆ!','KTO NIE LEŻY W ZIEMI, TEN WSTANIE!'],
  op:['EJ, ŚWIEŻY! TU SIĘ KOPIE CIAŁA!','ZDEJMĄ CI OPASKĘ, TO WRACAJ KOPAĆ!'],
  tr:['KOP, KOP! NIE GADAJ!','ZAKOP CIAŁO, ZANIM WSTANIE!','CIAŁO NA WIERZCHU TO KŁOPOT!'],
  ok:['ROBOTA ZROBIONA! CHODŹ PO ZAPŁATĘ!']};
function wolaj121(){const a=gbNpc20();if(!a||!player.alive||state.mode!=='explore'||modalKind||!g2Surf()||mpLayer()!==0||cheb(a,player)>9||!visible[idx(a.x,a.y)]||TIME<WOL121.t||player.ride18)return false;
  const s=gb20().s,k=gbOk20()?'ok':bo19()?'op':s===0?'hej':'tr',L=WOL121[k],t=L[WOL121.n++%L.length],p=iso(a.px,a.py);WOL121.t=TIME+(k==='hej'||k==='ok'?8:22);
  // napis mieści się w widocznej części ekranu (z prawej jest mapka)
  const w=(t.length*8.4+24)/2,pr=CW>900?262:10,x=clamp(p.x,cam.x-(CW/2-10)/zoom+w,Math.max(cam.x-(CW/2-10)/zoom+w,cam.x+(CW/2-pr)/zoom-w));floatAt(x,p.y-78,t,'#ffd27a',1.25,4.2,true);sfx('build');face(a,player);log(`${a.name} krzyczy: „${t}”`,'l-talk');return true}
setInterval(()=>{try{if(player&&Q&&state.mode!=='title')wolaj121()}catch(e){if(!WOL121.e){WOL121.e=1;console.warn('grabarz woła',e)}}},500);
{const _n=newGame,_a=applySave;newGame=function(){WOL121.t=0;return _n.apply(this,arguments)};applySave=function(){WOL121.t=0;return _a.apply(this,arguments)}}

/* Łopata od razu: kto zagada do Grabarza i nie ma saperki, dostaje ją na początku rozmowy. Nie zależy to od opaski, etapu zadania
   ani od tego, kto przyjął zadanie w grze online. Kolejną daje najwcześniej po 5 minutach. */
const LOPD={t:-1e9,p:null,n:false};
function dajLop121(){if(!player||!player.alive||has('saperka')||LOPD.p===player&&performance.now()-LOPD.t<3e5)return false;
  const m=plWolne({id:'saperka',qty:1});LOPD.p=player;LOPD.t=performance.now();addItem(player.inv,'saperka',1);sfx('pick');floatAt(iso(player.px,player.py).x,iso(player.px,player.py).y-86,'+ saperka','#ffd27a',1.2,2.5);
  log(m?'Grabarz Dołek daje ci saperkę. Podejdź do pustego ciała na dworze i kliknij, żeby je zakopać.':'Grabarz Dołek daje ci saperkę, ale plecak jest pełny. Zrób miejsce, inaczej zostanie na ziemi obok ciebie.',m?'l-good':'l-bad');updateHUD();return true}
{const _t=talkTo;talkTo=function(a){if(a&&a.dlg==='grabarz')try{LOPD.n=dajLop121()}catch(e){console.warn('łopata 121',e)}return _t.apply(this,arguments)};
 for(const k of['hej','w1','ok1','w2','ok2','w3','ok3','praca']){const N=DLG.grabarz.nodes[k],t=N.t;N.t=function(){const x=typeof t==='function'?t.apply(this,arguments):t;return LOPD.n?'(Zanim zdążysz się odezwać, wciska ci w ręce saperkę.) Trzymaj, przyda ci się. '+x:x}}
 const _c=closeModal;closeModal=function(){LOPD.n=false;return _c.apply(this,arguments)}}
