/* ================= 117: PRAWO PIĘCIU (BIAŁA OPASKA) =================
   Początek gry: atakują tylko zwierzęta. Nowy nosi białą opaskę: ludzie go nie ruszają i on nie rusza ludzi.
   Po pięciu położonych zwierzętach opaska spada i zaczyna się zwykła walka z ludźmi.
   Q.op  0–4 licznik zwierząt (opaska założona) · 5 opaska zdjęta. Stare zapisy dostają od razu 5. Wspólne online.
   spok19(wróg)  człowiek, który przestrzega prawa (nie zauważa, nie dołącza do walki)
   nie19(cel)    gracz z opaską nie może uderzyć tego celu (pokazuje dlaczego)
   zdejmij19(k)  zdejmuje opaskę: 'piec' po pięciu, 'obrona' gdy gracz broni Zajezdni, 'napad' gdy fabuła wymusza walkę z ludźmi
   Prawo działa tylko na powierzchni (g2Surf). W podziemiach nikt go nie czyta. */
const OP19={do:0,gr:new Set(),t:0};
const bo19=()=>!!(Q&&Q.op!=null&&Q.op<5&&!Q.standalone);
const czl19=a=>!!a&&(a.kind==='enemy'||a.kind==='npc')&&(!a.beast||a.beast==='drone'||a.type==='piesb');
const spok19=a=>bo19()&&a.faction==='hostile'&&czl19(a)&&g2Surf();
const cis19=a=>spok19(a)||TIME<OP19.do&&czl19(a)&&!a.aware&&g2Surf(); // chwila spokoju tuż po zdjęciu opaski
function nie19(t){if(!t||t===player||!bo19()||!czl19(t)||(t.faction!=='hostile'&&t.faction!=='neutral')||!g2Surf())return false;
  if(player)player.target=null;if(TIME>OP19.t){OP19.t=TIME+2.5;sfx('click');floatText(player,'Biała opaska!','#f0ece0',1.1);log(`Masz białą opaskę. Prawo pięciu działa w obie strony: nie podnosisz ręki na człowieka. Najpierw połóż pięć zwierząt (${Q.op|0}/5).`,'l-sys')}return true}
function zdejmij19(k){if(!bo19())return;Q.op=5;OP19.do=k==='piec'?TIME+12:0;OP19.gr.clear();sfx(k==='piec'?'level':'alert');
  if(k==='piec'){gainXp(25);log('Piąta bestia leży. Rozwiązujesz białą opaskę i chowasz ją do kieszeni. Od dziś jesteś swój. Swoim można podać rękę albo strzelić w plecy.','l-good')}
  else if(k==='obrona')log('Bronisz Zajezdni, więc zdejmujesz białą opaskę. Kto staje na murze, ten już nie jest nowy.','l-dmg');
  else log('Ci ludzie nie czytali prawa pięciu. W szarpaninie ktoś zrywa ci białą opaskę.','l-dmg');
  showBigBanner(k==='piec'?'JESTEŚ SWÓJ':'BEZ OPASKI','od teraz ludzie mogą cię zaatakować');tip3('opaska19','<b>Od teraz ludzie mogą cię zaatakować.</b> Szabrownicy, Rdzawy i Kolumna nie będą już przepuszczać. Miej w kieszeni bandaż.');updateHUD()}

/* ---------- kto kogo może zaatakować ---------- */
{const _s=startCombat;startCombat=function(opt={}){
  if(bo19()&&state.mode!=='combat'&&player&&player.alive&&g2Surf()){const W=actors.filter(a=>a.alive&&!a.gone&&a.faction==='hostile'&&a.aware);
    if(opt.defense)zdejmij19('obrona');else if(W.some(spok19))zdejmij19('napad');
    else if(!W.length&&'sneakT'in opt)return}
  return _s.apply(this,arguments)}}
{const _a=attack;attack=async function(att,tgt){if(att===player&&nie19(tgt))return{hit:false};return _a.apply(this,arguments)}}
{const _d=dealDamage;dealDamage=function(t,dmg,att){if(att===player&&nie19(t))return;return _d.apply(this,arguments)}}
{const _t=turnHostile;turnHostile=function(g){if(bo19()&&g2Surf()){let k=null;for(const a of actors)if(a.group===g&&a.alive&&!a.gone&&a.faction!=='hostile'){a.anger=0;k=k||a}if(k&&TIME>OP19.t){OP19.t=TIME+2.5;log(`${k.name} spluwa i patrzy na twoją białą opaskę. „Masz szczęście, świeżaku”.`,'l-dmg')}return}return _t.apply(this,arguments)}}
{const _k=kill;kill=function(t,att){const zw=t&&t.alive&&t.kind==='enemy'&&t.beast&&!czl19(t)&&!t.netKill&&bo19()&&(att===player||att&&(att.follower||att.helper||att.kind==='turret'||att.dlg==='guard')||!att&&!!combat),r=_k.apply(this,arguments);
  try{if(zw&&!t.alive&&bo19()){const n=(Q.op|0)+1;if(n>=5)zdejmij19('piec');else{Q.op=n;floatText(player,`PRAWO PIĘCIU ${n}/5`,'#f0ece0',1.15);if(n===1)log('Pierwsza bestia. Jeszcze cztery i oddasz białą opaskę.','l-good');updateHUD()}}}catch(e){console.warn('opaska',e)}return r}}

/* ---------- początek gry i stare zapisy ---------- */
{const _n=newGame;newGame=function(){const r=_n.apply(this,arguments);try{OP19.do=OP19.t=0;OP19.gr.clear();if(!Q.standalone){Q.op=0;SH.last.op='0';log('Wacek zawiązał ci na ramieniu białą opaskę. „Prawo pięciu. Dopóki ją nosisz, człowiek cię nie ruszy. Zwierzęta czytać nie umieją”.','l-good');addNote('n_prawo',false);
  setTimeout(()=>{try{if(bo19())tip3('opaska','<b>Biała opaska:</b> na razie atakują cię tylko zwierzęta. Gdy położysz pięć, opaska spadnie i zaczną się ludzie.')}catch(e){}},9000)}}catch(e){console.warn('opaska',e)}return r}}
{const _as=applySave;applySave=function(){const r=_as.apply(this,arguments);try{OP19.do=OP19.t=0;OP19.gr.clear();if(Q&&Q.op==null)Q.op=5}catch(e){}return r}}

/* ---------- lore ---------- */
ITEMS.n_prawo={name:'Prawo pięciu',type:'note'};IK.n_prawo=IK._kart('c','5','#a01a10',12);
NOTES.n_prawo={date:'2062',from:'przepisał Wacek, brama Zajezdni',text:[
  'W pierwszych latach po Rozpadzie nowy żył średnio jeden dzień. Ginął za buty, zanim zdążył powiedzieć, jak ma na imię. Ludzi zostało mało, a gniewu dużo.',
  'Wtedy przy hydrancie pod stacją usiedli wszyscy, którzy jeszcze umieli mówić: my, Bractwo Rzęsy, Tabor, nawet szabrownicy. Kłócili się trzy noce. Uradzili jedno prawo.',
  '1. Nowy nosi białą opaskę. 2. Człowiek nie podnosi ręki na białą opaskę, a biała opaska na człowieka. 3. Kto położy pięć bestii, zdejmuje opaskę i jest swój.',
  'Nikt tego prawa nie lubi i prawie nikt go nie łamie, bo każdy miał kiedyś swój pierwszy dzień. Zwierzęta prawa nie podpisały. Kolumna podpisała ołówkiem.']};
{const W=DLG.guard.nodes;W.hi.o.unshift({t:'Po co mi ta biała opaska?',cond:()=>bo19(),go:'opaska19'});
 W.opaska19={t:()=>`Żebyś dożył kolacji. Prawo pięciu: kto nosi białą, tego człowiek nie rusza. Ani szabrownik, ani Rdzawy, ani ja, choćbyś mnie bardzo prosił. Ty też łapy przy sobie. Połóż pięć bestii i opaska schodzi. ${(Q.op|0)?`Masz już ${Q.op|0}, liczę.`:'Na razie masz zero, widzę po butach.'}`,o:[{t:'A skąd to prawo?',go:'opaska19b'},{t:'Gdzie znajdę zwierzęta?',go:'opaska19c'},{t:'Rozumiem.'}]};
 W.opaska19b={t:'Z cmentarza. Tam, za drogą, leżą nowi z pierwszych lat. Sami nowi. Jak zabrakło miejsca, to się dorośli zebrali i uradzili. Szabrownik też człowiek: jak zabije świeżaka, to mu potem nikt ręki nie poda. A na pustkowiu bez podanej ręki długo nie pociągniesz.',o:[{t:'Gdzie znajdę zwierzęta?',go:'opaska19c'},{t:'Dzięki.'}]};
 W.opaska19c={t:'Ryjówy w ruinach na północ od drogi. Małe, głupie, w sam raz na początek. Psy na łąkach, ale one chodzą stadem, więc nie bierz wszystkich naraz. W piwnicach siedzą szczury. Aha, jak zdejmiesz opaskę, to wracaj ostrożniej, niż wychodziłeś.',o:[{t:'Zapamiętam.'}]};
 const S=DLG.szczerba.nodes;for(const o of S.stop.o)if(/zginiesz/.test(o.t))o.cond=()=>!bo19();S.stop.o.unshift({t:'(Pokazujesz białą opaskę.)',cond:()=>bo19(),go:'opaska19'});
 S.opaska19={t:'Widzę, ślepy nie jestem. Zębów nie mam, oczy mam. Świeżaka nie ruszę, bo mi potem nikt ręki nie poda. Ale za ładną szmatkę Rdzawy stacji nie odda. Połóż pięć bestii, zdejmij to i wtedy pogadamy jak ludzie. Czyli na noże.',o:[{t:'Mam jeszcze jedno pytanie.',go:'stop'},{t:'Do zobaczenia.'}]}}
{const L=['Biała opaska. Świeżak. Nie warto brudzić noża.','Patrzcie, nowy. Pięć bestii, młody, potem pogadamy.','Prawo to prawo. Przechodź.','Masz szczęście, że masz tę szmatę.','Też nosiłem białą. Całe trzy dni.','Wróć bez opaski, to się przywitamy.','Buty ładne. Zapamiętam na później.'],K=['Kolumna nie bije świeżaków. Kolumna ich werbuje.','Biała opaska. Zapisz go i przepuść.'];
 setInterval(()=>{try{if(!bo19()||!player||!player.alive||state.mode!=='explore'||modalKind||!g2Surf())return;for(const a of actors){if(!a.alive||a.gone||!spok19(a)||a.beast||a.net||OP19.gr.has(a.group)||cheb(a,player)>6||!visible[idx(a.x,a.y)]||!/^(szabrownik|rdzawy|kolumnowiec|strzelec|taran|wiezien|kafar)$/.test(a.type))continue;OP19.gr.add(a.group);face(a,player);bark(a,pick(/^(kolumnowiec|strzelec|taran)$/.test(a.type)?K:L));return}}catch(e){}},900)}
{const _q=QPLAN;QPLAN=function(){const L=_q.apply(this,arguments);try{if(Q.notes&&Q.notes.includes('n_prawo')&&Q.op!=null)L.push({id:'op19',name:'Prawo pięciu',prio:2,lvl:1,st:()=>Q.op>=5?'done':'active',step:()=>{let b=null,d=1e9;for(const a of actors)if(a.kind==='enemy'&&a.alive&&!a.gone&&a.faction==='hostile'&&a.beast&&!czl19(a)&&!a.mech){const q=cheb(a,player);if(q<d){d=q;b=a}}return[`Nosisz białą opaskę: ludzie cię nie ruszają. Połóż pięć zwierząt, żeby ją zdjąć (${Q.op|0}/5).`,b?{x:b.x,y:b.y}:null]}})}catch(e){}return L}}
