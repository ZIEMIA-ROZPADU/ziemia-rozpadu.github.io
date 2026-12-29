/* ================= v121: ŁOPATA OD GRABARZA =================
   player.lop = poziom saperki (0–2), player.kopN = ile ciał zakopał ten gracz. Zapis: D.P.lop, D.P.kopN (dop119). Nie w Q, bo łopata jest osobista.
   Poziom 1 po 30 ciałach: szybkie kopanie (tempo w zakop20). Poziom 2 po kolejnych 50: ciało zakopuje się samo, gdy podejdziesz (samoZak21).
   Ulepszenia są u Grabarza Dołka, w każdej rozmowie po przyjęciu zadania. */
const LOP21=[0,30,80];
function lop21(){return player?player.lop|0:0}
const lopMozna21=()=>lop21()<2&&(player.kopN|0)>=LOP21[lop21()+1];
function lopLicz21(){player.kopN=(player.kopN|0)+1;if(lop21()<2&&player.kopN===LOP21[lop21()+1]){sfx('level');log(`Zakopanych ciał: ${player.kopN}. Grabarz Dołek może ulepszyć twoją łopatę.`,'l-good')}}
function lopUlepsz21(){if(!lopMozna21()||!has('saperka'))return false;player.lop=lop21()+1;sfx('build');setTimeout(()=>sfx('level'),350);log(player.lop===1?'Łopata ulepszona: kopiesz teraz cztery razy szybciej.':'Łopata ulepszona: ciała zakopują się same, gdy do nich podejdziesz.','l-good');updateHUD();return true}
{const N=DLG.grabarz.nodes,O={t:()=>lopMozna21()?'Ulepsz moją łopatę.':'Co z moją łopatą?',cond:()=>gb20().s>0&&lop21()<2,go:'lop'};
 for(const k of['w1','ok1','w2','ok2','w3','ok3','praca'])N[k].o.splice(Math.max(1,N[k].o.length-1),0,O);
 N.lop={t:()=>{const n=player.kopN|0,l=lop21();if(l>1)return'Lepszej nie zrobię. Lepsza chodziłaby na pogrzeby beze mnie.';if(!has('saperka'))return'Jaką łopatą? Przynieś saperkę, wtedy pogadamy.';
   if(!lopMozna21())return l?`Zakopałeś już ${n}. Przy ${LOP21[2]} zrobię z niej taką, że sama będzie wiedziała, co robić. Mój dziadek miał podobną. Potem ona miała dziadka.`:`Zakopałeś ${n} z trzydziestu. Przy trzydziestu ją naostrzę i oprawię po swojemu. Wcześniej szkoda stali.`;
   return l?`(Dołek gładzi trzonek i coś szepcze.) Osiemdziesiąt mogił. Teraz ona już cię zna. Daj, dokończę robotę. Podejdziesz do zmarłego, a ziemia sama zrobi resztę.`:'(Dołek ogląda ostrze pod światło.) Trzydzieści mogił i ani jednej krzywej. Daj, naostrzę i dam trzonek z jesionu. Będzie wchodzić w ziemię jak w masło. Pamiętasz masło?'},
  o:[{t:'Ulepszaj.',cond:()=>lopMozna21()&&has('saperka'),act:()=>{lopUlepsz21()},go:'lopok'},{t:'Wrócimy do tego.'}]};
 N.lopok={t:()=>lop21()>1?'Gotowe. Nie dziękuj, tylko nie podchodź z nią do śpiących.':'Gotowe. Dwa ruchy i po sprawie. Zakop jeszcze pięćdziesiąt, to pokażę ci coś lepszego.',o:[{t:'Dzięki, Dołek.'}]}}
/* poziom 2: ciało obok gracza zakopuje się od razu. Rzeczy zostają na ziemi, a ciała, po które gracz właśnie idzie, najpierw czekają na przeszukanie */
let lopC21=null;
{const _i=interactTile;interactTile=function(t){if(t&&player)lopC21={x:t.x,y:t.y,do:performance.now()+2500};return _i.apply(this,arguments)}}
function samoZak21(){if(!player||!player.alive||lop21()<2||state.mode!=='explore'||modalKind||busy||player.kop20||!g2Surf()||mpLayer()!==0||STW.on||!has('saperka'))return false;
  const idzie=c=>lopC21&&c.x===lopC21.x&&c.y===lopC21.y&&(player.stepping||player.path&&player.path.length||performance.now()<lopC21.do);
  const c=corpses.find(c=>cheb(c,player)<=1&&(c.items&&c.items.length?!idzie(c)&&doZak20(Object.assign({},c,{items:[]})):doZak20(c)));if(!c)return false;
  if(!player.stepping)face(player,c);player.lunge=.18;const s=iso(c.x,c.y);puff(s.x,s.y-2,9,'96,74,50');if(F3.active)puff3(c.x,.2+hWalk(c.x,c.y),c.y,0x604a32,8,.3,1.1,.4);zak20(c);return true}
setInterval(()=>{try{samoZak21()}catch(e){if(!LOP21.er){LOP21.er=1;console.warn('łopata',e)}}},400);
{const _d=dop119;dop119=function(d){d=_d.apply(this,arguments);try{if(d&&d.P&&player){d.P.lop=lop21();d.P.kopN=player.kopN|0}}catch(e){}return d}}
{const _a=applySave;applySave=function(D){const P=D&&D.P||{},g=D&&D.Q&&D.Q.gb,n=num(P.kopN,0,1e6,num(g&&g.n,0,1e5,0)),l=num(P.lop,0,2,0),r=_a.apply(this,arguments);if(player){player.kopN=Math.floor(n);player.lop=Math.floor(l)}return r}}
