/* ================= 116: RUCH I ZACHOWANIA =================
   a.zaj = {k,t,d,e}  zajęcie postaci: rodzaj, początek, długość cyklu, koniec (rysuje je 99o-postacie2d.js, tylko w widoku z góry)
   a.rol = {t,d,s,h}  przewrót: początek, czas, kierunek, wysokość        a.nies = 1  niesie skrzynkę
   a.podK, a.rolK     kretoszczur pod ziemią, chrząszcz zwinięty w kulę (0..1), liczone w chwili rysowania
   Zachowania są lokalne: w grze online postacią zajmuje się ten, kto ją prowadzi (nie a.net). */

const cb0=a=>!!(a&&a.aware);
const godz=()=>Q?(Q.time%1440)/60:12,noc16=()=>{const h=godz();return h>=21.5||h<5},los16=(a,b)=>a+Math.random()*(b-a);
function ziemia16(a,o,S){if(FP.on||!visible[idx(a.x,a.y)])return;puff(o.x+(Math.random()-.5)*6,o.y,2,'140,118,90');if(a.faction==='hostile'&&a.aware&&(a.scale||1)>1.15&&cheb(a,player)<=7&&shake<1.6)shake=1.6}
function nuta16(o,S){floatAt(o.x+(Math.random()-.5)*16,o.y-52*S,pick(['♪','♫','♩']),'#ffd98a',.9,1.5)}
function zaj4(K,a){const L=K===P2Q.rat?['wacha','je','staje','drapie','je','hopsa']:K===P2Q.dog&&a&&!a.dingo&&!a.armored&&!a.hell?['wacha','staje','drapie','kopie','otrzep','ogon','turla','siusia',IMM.wet>.3?'otrzep':'wacha',noc16()?'wyje':'wacha']:K===P2Q.mole?['wacha','kopie','drapie']:K===P2Q.cow?['wacha','drapie','muczy']:['wacha','staje','drapie','wacha'];return L[(Math.random()*L.length)|0]}

/* ================= KRETOSZCZUR POD ZIEMIĄ, CHRZĄSZCZ KULA ================= */
const MIEKKO=new Set(['dirt','sand','grass','mud','gravel','rubble']);
function plynnie(a,k,cel,v){const t=a[k+'T']||TIME,dt=clamp(TIME-t,0,.05);a[k+'T']=TIME;return a[k]=(a[k]||0)+(cel-(a[k]||0))*Math.min(1,dt*v)}
{const _d=drawMole;drawMole=function(c,o){const a=SX.act;if(!a||!a.alive||a.beast!=='mole'||PCTX)return _d.apply(this,arguments);
  const cel=(a.stepping||a.path&&a.path.length)&&MIEKKO.has(ground[idx(a.x,a.y)])&&(!a.aware||cheb(a,player)>2)?1:0,p0=a.podK||0,k=plynnie(a,'podK',cel,cel?5:9),S=o.scale||1;
  if(p0>.55&&k<=.55){puff(o.x,o.y,7,'120,96,66');for(let i=0;i<9;i++)parts.push({x:o.x+(Math.random()-.5)*14,y:o.y-2,vx:(Math.random()-.5)*90,vy:-50-Math.random()*60,life:.6,t:0,col:pick(['#6a5034','#4e3a26','#8a6c46']),s:2,g:170});if(a.aware&&visible[idx(a.x,a.y)])sfx('pick')}
  if(k<.03)return _d.apply(this,arguments);
  // krecia robota: grudy, pęknięcia i pył za kopcem
  const m=(a.wAmp||0)>.05||a.stepping;if(m&&Math.random()<.35)parts.push({x:o.x+(Math.random()-.5)*18*S,y:o.y+2,vx:(Math.random()-.5)*36,vy:-18-Math.random()*26,life:.45,t:0,col:pick(['#6a5034','#4e3a26','#8a6c46']),s:1.7,g:130});
  (a.slad=a.slad||[]);const L=a.slad;if(!L.length||Math.hypot(L[0][0]-o.x,L[0][1]-o.y)>9){L.unshift([o.x,o.y,TIME]);if(L.length>9)L.pop()}
  c.save();for(let i=L.length-1;i>0;i--){const q=L[i],z=(1-i/9)*k*clamp(1-(TIME-q[2])/2.4,0,1);if(z<=0)continue;ell(c,q[0],q[1],9*S*z+2,4*S*z+1,`rgba(58,40,24,${.75*z})`);ell(c,q[0]-1,q[1]-1.4*z,6*S*z,2.4*S*z,`rgba(122,94,60,${.8*z})`)}c.restore();
  if(k<.97){c.save();c.beginPath();c.rect(o.x-40*S,o.y-70*S,80*S,71*S);c.clip();_d.call(this,c,Object.assign({},o,{y:o.y+k*20*S,noShadow:true}));c.restore()}
  const R=mulberry32((a.id||1)*7);c.save();c.translate(o.x,o.y+(m?Math.sin(TIME*22)*.5:0));c.scale(S,S);ell(c,0,1,15*k,6.4*k,'#2e2014');ell(c,0,-2.6*k,12.6*k,6*k,'#6a5034');ell(c,-2.6*k,-4.4*k,7.6*k,3.4*k,'#87683f');
  for(let i=0;i<9;i++){const q=i/9*6.283+TIME*(m?1.4:0),x=Math.cos(q)*(10+R()*4)*k,y=Math.sin(q)*(4.4+R()*1.6)*k-1;ell(c,x,y-Math.abs(Math.sin(TIME*16+i*2))*(m?2:0),1.6+R()*1.6,1.2+R(),['#8a6c46','#5a432a','#3e2e1c'][i%3])}
  if(k>.7){const n=Math.sin(TIME*9)*.8;ell(c,X2*7,-5+n*.4,2.2,1.8,'#120c08');ell(c,X2*7+.2,-5.3+n*.4,1.5,1.2,'#e09a9a')}c.restore()}}
{const _d=drawBeetle;drawBeetle=function(c,o){const a=SX.act;if(!a||!a.alive||a.beast!=='beetle'||PCTX)return _d.apply(this,arguments);
  const cel=a.aware&&a.faction==='hostile'&&(a.stepping||a.path&&a.path.length)&&cheb(a,player)>2?1:0,k=plynnie(a,'rolK',cel,cel?6:8),S=o.scale||1;if(k<.5){if(k>.04){c.save();c.translate(o.x,o.y);c.scale(1-k*.25,1-k*.55);c.translate(-o.x,-o.y);try{_d.apply(this,arguments)}finally{c.restore()}return}return _d.apply(this,arguments)}
  const s=p2St(a,a,o,false);p2Set(s);s.obr=(s.obr||0)+s.v*s.dt*3.1;const r=11.5,b=Math.abs(Math.sin(s.obr*.9))*2.4;c.save();c.translate(o.x,o.y);c.scale(S,S);sxSoft(c,0,1,15,.6);c.translate(0,-r+1-b);c2=c;W2=o.flash?1:0;p2Ell(0,0,r,r*.96,'#a05628',0,1.8);
  c.save();c.beginPath();c.ellipse(0,0,r-.6,r*.96-.6,0,0,7);c.clip();const kx=X2>=0?1:-1;c.rotate(Math.atan2(Z2*.5,Math.abs(X2)+.01)*.5*kx);
  for(let i=0;i<5;i++){const q=((s.obr/6.283+i/5)%1)*2-1,x=Math.sin(q*1.57)*r*kx,w=Math.cos(q*1.57);c.strokeStyle=`rgba(58,28,12,${.25+.65*w})`;c.lineWidth=.8+1.5*w;c.beginPath();c.ellipse(x*.55,0,Math.abs(r*.5*(1-w))+.5,r*1.05,0,x>0?-1.6:1.6,x>0?1.6:4.7);c.stroke();ell(c,x*.8,-3+i%2*6,1.7*w,1.4*w,p2C('#6a3214'))}c.restore();
  ell(c,-3.6,-4.6,3.6,2,'rgba(255,214,160,.55)');c.restore();W2=0;if(s.v>1&&Math.random()<.3)smoke.push({x:o.x-X2*9,y:o.y,vx:-X2*16,vy:-5,r:2,gr:9,t:0,life:.6,a:.3,col:'150,126,96'})}}
{const _h=hitChance;hitChance=function(att,t){let c=_h.apply(this,arguments);if(!t||FP.on)return c;const b=c;if((t.podK||0)>.6&&t.beast==='mole')c-=40;if((t.rolK||0)>.6&&t.beast==='beetle')c-=15;if(t.rol&&TIME-t.rol.t<t.rol.d&&t!==player)c-=35;return c===b?c:clamp(Math.round(c),5,95)}}

/* ================= PRZEWROTY ================= */
function przewrot16(e,x,y,h){e.rol={t:TIME,d:.46,s:(x-e.x)-(y-e.y)>=0?1:-1,h:h||0};e.tel=null;e.fast=true;const p=iso(e.px,e.py);puff(p.x,p.y,4,'140,118,90');moveActor(e,[{x,y}]).then(()=>{e.fast=false}).catch(()=>{e.fast=false})}
const PRZ16=new Set(['szabrownik','wiezien','nafciarczyk','taborowiec','strzelec','kolumnowiec']);
{const _r=rtEnemy;rtEnemy=function(e){if(e.podd)return;
  if(PRZ16.has(e.type)&&!e.net&&!e.rab&&!FP.on&&player.target===e&&!e.stepping&&!e.attacking&&!e.flee&&!(e.stunT>0)&&(e.rolT||0)<TIME&&(player.recoil>0||player.lunge>0)&&cheb(e,player)<=9){const n=player._st16||0;if(player.recoil>(player._re16||0)||player.lunge>(player._lu16||0))player._st16=n+1;player._re16=player.recoil;player._lu16=player.lunge;
    if(e.st16!==player._st16){e.st16=player._st16;if(Math.random()<.24*(e.eli?1.4:1)){const dx=e.x-player.x,dy=e.y-player.y,L=[[-dy,dx],[dy,-dx]].map(([a,b])=>({x:e.x+Math.sign(a),y:e.y+Math.sign(b)})).filter(q=>(q.x!==e.x||q.y!==e.y)&&passable(q.x,q.y,e)&&!(solid(q.x,e.y)&&solid(e.x,q.y)));if(L.length){e.rolT=TIME+los16(4.5,8);const q=pick(L);przewrot16(e,q.x,q.y);if(Math.random()<.35)floatText(e,pick(['Hop!','Nie tym razem!','Pudło!']),'#ffd98a',.9);return}}}}
  return _r.apply(this,arguments)}}

/* ================= PODDANIE SIĘ =================
   Ostatni stojący szabrownik z resztką życia klęka i podnosi ręce. Zostaw go: rzuci worek z łupem i ucieknie (pełne doświadczenie).
   Strzelisz: zginie jak zwykle. Tylko w pojedynkę, bo w sieci druga strona nie zobaczyłaby klęczenia. */
const PDD16=new Set(['szabrownik','wiezien','nafciarczyk']);
{const _s=enemySight;enemySight=function(e){return e.podd?0:_s.apply(this,arguments)}}
{const _d=dealDamage;dealDamage=function(t){const r=_d.apply(this,arguments);try{if(t&&t!==player&&PDD16.has(t.type)&&t.alive&&!t.gone&&!t.podd&&!t.pdN&&!t.net&&!t.miniBoss&&!t.nem&&!t.eli&&!t.rab&&!t.raid&&!t.dlg&&!t.sp&&t.faction==='hostile'&&t.aware&&t.hp>0&&t.hp<=t.maxHp*.26&&isRt()&&!FP.on&&!netOn_()&&!(combat&&(combat.defense||combat.special))&&g2Surf()){t.pdN=1;
    if(!actors.some(a=>a!==t&&a.alive&&!a.gone&&a.faction==='hostile'&&a.aware)&&Math.random()<.5)poddaj16(t)}}catch(e){console.warn('poddanie',e)}return r}}
function poddaj16(t){t.podd={t:TIME+5.5};t.tel=t.flee=null;t.path=[];t.attacking=false;t.aware=false;t.wander=false;t.zaj={k:'kleczy',t:TIME,d:5,e:TIME+99};face(t,player);if(player.target===t)player.target=null;player.path=[];bark(t,pick(['Nie strzelaj! Oddam wszystko!','Dobra, dobra! Poddaję się!','Mam dzieci! No, mam psa! Bierz worek!']));tip3('poddanie','<b>Szabrownik się poddaje.</b> Odczekaj chwilę: odda worek z łupem i ucieknie. Dostaniesz tyle samo doświadczenia, co za walkę.')}
// zwykłe kill(), żeby zlecenia, osiągnięcia i łup liczyły się tak samo; zamiast ciała zostaje worek, a po mapie biegnie uciekinier
function puszcz16(t){const x=t.x,y=t.y,n0=corpses.length,L=log,S=sfx;t.zaj=null;t.podd=null;log=function(m){if(!/ pada /.test(m))L.apply(this,arguments)};sfx=function(k){if(k!=='death')S.apply(this,arguments)};try{kill(t,player)}finally{log=L;sfx=S}
  const c=corpses[corpses.length-1];if(corpses.length>n0||c&&c.x===x&&c.y===y){c.torba=1;c.name=t.name}t.gone=true;log(`${t.name} rzuca worek i ucieka. Tym razem nikt nie zginął.`,'l-good');sfx('pick');
  const u=mkActor({kind:'uciek',faction:'town',name:t.name,look:t.look,fem:t.fem,x,y,maxHp:9,dyn:true,noFight:1,ucieka:TIME+9,fast:true});actors.push(u);bark(u,pick(['Dzięki, szefie!','Nigdy mnie tu nie było!','Zmieniam zawód!']));
  let best=null,bv=-1;for(let k=0;k<40;k++){const X=x+rnd(-14,14),Y=y+rnd(-14,14);if(!inb(X,Y)||!passable(X,Y))continue;const v=cheb({x:X,y:Y},player);if(v>bv){bv=v;best={x:X,y:Y}}}
  const p=best&&findPath(x,y,best.x,best.y,{self:u,max:1500});if(p&&p.length)moveActor(u,p);else u.ucieka=TIME+.4}
setInterval(()=>{try{if(!player||!actors||state.mode==='title')return;for(const t of actors.slice()){if(t.ucieka&&!t.gone){if(TIME>t.ucieka||!t.stepping&&!t.path.length&&TIME>t.ucieka-8||!visible[idx(t.x,t.y)]&&TIME>t.ucieka-7){t.gone=true;t.alive=false}continue}if(!t.podd||!t.alive||t.gone)continue;t.aware=false;if(TIME>=t.podd.t&&!modalKind)puszcz16(t)}}catch(e){if(!T3.p16){T3.p16=1;console.warn('poddanie',e)}}},200);
{const _m=corpseModel;corpseModel=function(k){if(!k||!k.torba)return _m.apply(this,arguments);const g=new THREE.Group();mesh(new THREE.SphereGeometry(.2,9,7),matC('#8a6c42',{roughness:1}),0,.16,0,g).scale.y=.85;mesh(new THREE.SphereGeometry(.07,7,5),matC('#9a7a4c',{roughness:1}),0,.36,0,g);return g}}
{const _d=drawCorpse;drawCorpse=function(k,ox,oy){if(!k||!k.torba||PCTX)return _d.apply(this,arguments);const s=ox!=null?{x:ox,y:oy}:iso(k.x,k.y),c=ctx;c.save();c.translate(s.x,s.y);sxSoft(c,0,1,13,.6);c2=c;W2=0;const p=new Path2D();p.moveTo(-9,0);p.bezierCurveTo(-12,-9,-5,-13,-2,-14);p.lineTo(2.4,-14);p.bezierCurveTo(6,-13,12,-8,9,0);p.quadraticCurveTo(0,4,-9,0);p2Fill(p,'#8a6c42',-2,-1);p2Poly([[-2.4,-14],[-4.6,-18],[-.6,-16.4],[3,-18.4],[2.6,-14]],'#9a7a4c',1.2);p2Curve([[-3,-13.6],[0,-12.8],[3,-13.6]],1.3,'#3a2818',.6);ell(c,-3,-5,2.2,1.4,'rgba(255,230,180,.18)');c.restore()}}

/* ================= CODZIENNE ŻYCIE =================
   Co pół sekundy wybieramy zajęcie postaciom w pobliżu gracza. Nikt nie odchodzi daleko od swojego miejsca. */
const ROZM16=[['Słyszałeś o Smolarzu?','Czuć go aż tutaj.'],['Ile dziś wody?','Mniej niż wczoraj.'],['Kaśka znowu nie spała.','Kaśka nigdy nie śpi.'],['Pada?','To nie deszcz. To rdza.'],['Pożyczysz łyżkę?','Znowu ją zjesz.'],['Co to był za huk?','Lepiej nie wiedzieć.'],['Ładny zachód.','Jak na koniec świata, bardzo.'],['Widziałeś mojego psa?','Którego? Tego z zębami?'],['Tramwaj kiedyś jeździł punktualnie.','Nigdy nie jeździł punktualnie.'],['Śniła mi się pizza.','Mnie śniło się, że ją zjadłeś.']];
const ROZW16=[['Zimno.','Dorzuć krzesło.'],['Ktoś tu był?','Tylko szczury.'],['Szef mówił, żeby nie spać.','Szef śpi.'],['Masz naboje?','Mam jeden. Szczęśliwy.'],['Rzucamy o kawę?','Nie mamy kawy.'],['Słyszałeś?','To mój brzuch.']];
let rozT=0;
const wolny16=a=>a!==player&&a.alive&&!a.gone&&!a.net&&!a.stepping&&!(a.path&&a.path.length)&&!a.aware&&!a.follower&&!a.journey&&!a.down&&!a.podd&&!a.tel&&!a.raid&&!a.rab&&a.kind!=='turret'&&a.kind!=='struct'&&!a.windup&&!a.noFight&&a.home&&!(dlg&&dlg.npc===a);
const daj16=(a,k,ile,d)=>{a.zaj={k,t:TIME,d:d||4,e:TIME+ile};a.wanderT=Math.max(a.wanderT||0,ile+1)};
function ogien16(a,r){let b=null,bd=99;for(let y=a.y-r;y<=a.y+r;y++)for(let x=a.x-r;x<=a.x+r;x++){if(!inb(x,y))continue;const p=props[idx(x,y)];if(p&&(p.type==='fire'||p.type==='koksownik')&&!p.lore){const d=Math.max(Math.abs(x-a.x),Math.abs(y-a.y));if(d<bd&&los(a.x,a.y,x,y)){bd=d;b={x,y,d}}}}return b}
const patrz16=(a,q,e)=>{face(a,q);a.lookP={x:q.px!=null?q.px:q.x,y:q.py!=null?q.py:q.y,t:e};a.lookT=e};
function idz16(a,q){const L=[];for(const[x,y]of DIRS){const X=q.x+x,Y=q.y+y;if(inb(X,Y)&&passable(X,Y,a)&&cheb({x:X,y:Y},a.home)<=6)L.push({x:X,y:Y})}L.sort((p,r)=>cheb(p,a)-cheb(r,a));for(const p of L.slice(0,3)){const s=findPath(a.x,a.y,p.x,p.y,{self:a,max:260});if(s&&s.length&&s.length<=9){moveActor(a,s);return true}}return false}
function rozmowa16(a,b,L){const n=8+Math.random()*4;daj16(a,'mowi2',n);daj16(b,'mowi2',n);patrz16(a,b,TIME+n);patrz16(b,a,TIME+n);a.gadu=b.gadu=TIME+n;if(TIME>rozT&&cheb(a,player)<=9&&visible[idx(a.x,a.y)]&&!modalKind){rozT=TIME+22+Math.random()*20;const w=pick(L),g=WORLD_GEN,mow=(z,t)=>{if(WORLD_GEN!==g||!z.alive||z.gone||z.aware||state.mode!=='explore'||modalKind)return;const s=iso(z.px,z.py);floatAt(s.x,s.y-62*(z.scale||1),t,'#ebdfc8',1,2.8,true)};mow(a,w[0]);setTimeout(()=>mow(b,w[1]),2600)}}
function pies16(a){const h=godz(),dom=cheb(a,a.home)<=5;if(h>=10&&h<17&&dom&&(a.zajB||0)<TIME&&((a.seed||0)*10%1)<.62){daj16(a,'spi',los16(18,50));return}
  if(noc16()&&Math.random()<.3){const G=actors.filter(q=>q!==a&&q.beast==='dog'&&q.group===a.group&&cheb(q,a)<=10&&wolny16(q)&&!q.zaj).slice(0,3);daj16(a,'wyje',3.6,3.6);a.zajT=TIME+los16(25,50);wyj16(a,0);G.forEach((q,i)=>{q.zajT=TIME+12;const g=WORLD_GEN;setTimeout(()=>{if(WORLD_GEN===g&&wolny16(q)&&!q.zaj){daj16(q,'wyje',3.2,3.2);q.zajT=TIME+los16(25,50);wyj16(q,i+1)}},700+i*600)})}}
let wyT=0;function wyj16(a,i){try{if(muted||!AC||!AMB.nodes||TIME<wyT&&!i)return;wyT=TIME+16;const d=cheb(a,player),v=clamp(1-d/26,.05,.5)*.09,t=AC.currentTime+.02;ambTone(t,.7,'triangle',300+i*38,560+i*60,v,clamp(((a.x-a.y)-(player.x-player.y))/18,-1,1));ambTone(t+.62,1.5,'triangle',560+i*60,390+i*30,v,0)}catch(e){}}
function wrog16(a){const F=ogien16(a,6),n=noc16();if(F&&cheb(F,a.home)<=6){if(F.d>1){if((a.proba=(a.proba|0)+1)<4&&idz16(a,F)){a.zajT=TIME+1.2;return}}a.proba=0;
    const e=los16(14,32);patrz16(a,F,TIME+e);const P=actors.find(b=>b!==a&&b.zaj&&['siedzi','kosci'].includes(b.zaj.k)&&!b.aware&&b.faction===a.faction&&cheb(a,b)<=2);
    if(n&&Math.random()<.45)daj16(a,'drzemie',e*1.6);else if(P&&Math.random()<.5){daj16(a,'kosci',e);daj16(P,'kosci',e);patrz16(a,P,TIME+e);patrz16(P,a,TIME+e)}else daj16(a,pick(['siedzi','siedzi','grzeje',Math.random()<.4?'gitara':'siedzi']),e);return}
  const G=actors.filter(b=>b!==a&&b.group===a.group&&b.group&&b.alive&&!b.gone&&!b.beast&&cheb(b,a)<=6);
  if(n&&G.some(b=>!b.zaj)&&Math.random()<.4){daj16(a,'drzemie',los16(20,45));return}
  if(/^kolumn|strzelec|komendant/.test(a.type)&&Math.random()<.45){daj16(a,'lornetka',los16(4,7),6);return}
  const b=G.find(b=>wolny16(b)&&!b.zaj&&cheb(b,a)<=3&&los(a.x,a.y,b.x,b.y)),q=Math.random();
  if(b&&q<.7){if(cheb(a,b)>1){if((a.proba=(a.proba|0)+1)<3&&idz16(a,b)){b.zajT=TIME+5;a.zajT=TIME+1.2;return}}a.proba=0;if(q<.35)rozmowa16(a,b,ROZW16);else{const e=los16(12,24);daj16(a,'kosci',e);daj16(b,'kosci',e);patrz16(a,b,TIME+e);patrz16(b,a,TIME+e)}return}
  if(q>.86){daj16(a,'siedzi',los16(8,18));return}
  // krótki obchód wokół swojego miejsca
  if(Math.random()<.5){const x=a.home.x+rnd(-3,3),y=a.home.y+rnd(-3,3);if(inb(x,y)&&passable(x,y,a)){const p=findPath(a.x,a.y,x,y,{self:a,max:200});if(p&&p.length&&p.length<=5)moveActor(a,p)}}}
function mieszk16(a){const r=Math.random(),w=godz()>=17.5||godz()<6,F=ogien16(a,7);
  if(F&&(a.proba||r<(w?.6:.22))){if(F.d>1&&(a.proba=(a.proba|0)+1)<5&&idz16(a,F)){a.zajT=TIME+.8;return}a.proba=0;if(F.d>2)return;const e=los16(14,30);patrz16(a,F,TIME+e);const g=actors.some(b=>b.zaj&&b.zaj.k==='gitara'&&cheb(b,a)<=8);daj16(a,!g&&!a.fem&&Math.random()<.45?'gitara':pick(['siedzi','siedzi','grzeje']),e);return}
  const b=actors.find(b=>b!==a&&b.kind==='npc'&&(b.wander||b.osad)&&wolny16(b)&&!b.zaj&&cheb(b,a)<=5&&!(LOOK[b.look]||{}).robo);
  if(b&&r<.62){if(cheb(a,b)>2){b.wanderT=Math.max(b.wanderT||0,4);b.zajT=TIME+5;if(idz16(a,b)){a.zajT=TIME+1;return}}else{rozmowa16(a,b,ROZM16);return}}
  if(r<.8&&wPl(a,3,15,19,33)){daj16(a,'zamiata',los16(6,12));return}
  if(!a.fem||r<.9)skrz16(a)}
// noszenie skrzynek: podejdź do skrzyni, zabierz, zanieś kawałek dalej, odstaw
function skrz16(a){let S=null;for(let k=0;k<40&&!S;k++){const x=a.x+rnd(-6,6),y=a.y+rnd(-6,6);if(inb(x,y)&&props[idx(x,y)]&&['boxes','crate'].includes(props[idx(x,y)].type)&&!props[idx(x,y)].lore)S={x,y}}if(!S||!idz16(a,S)&&cheb(a,S)>1)return;a.zajT=TIME+14;const g=WORLD_GEN,ok=()=>WORLD_GEN===g&&a.alive&&!a.gone&&!a.aware&&state.mode==='explore'&&!(dlg&&dlg.npc===a);
  const nies=()=>{if(!ok()||a.stepping||cheb(a,S)>1)return;a.nies=1;a.niesT=TIME+9;face(a,S);setTimeout(()=>{if(!ok()){a.nies=0;return}for(let k=0;k<20;k++){const x=a.home.x+rnd(-5,5),y=a.home.y+rnd(-4,4);if(!inb(x,y)||!passable(x,y,a)||cheb({x,y},a)<3)continue;const p=findPath(a.x,a.y,x,y,{self:a,max:260});if(p&&p.length&&p.length<=9){moveActor(a,p).then(()=>{setTimeout(()=>{a.nies=0},700)});return}}a.nies=0},500)};setTimeout(nies,2600)}
function dron16(a){if(cheb(a,a.home)<=1&&Math.random()<.5)daj16(a,'laduje',los16(8,18))}
let PLB=0;
setInterval(()=>{try{if(!player||!actors||!Q)return;
  // koniec zajęć
  for(const a of actors){if(a.nies&&(a.aware||TIME>(a.niesT||0)))a.nies=0;if(a.zaj&&!a.podd&&(a.aware||!a.alive||a.stepping||TIME>a.zaj.e||FP.on||state.mode!=='explore'&&a.faction==='hostile'||TIME<a.zaj.t-1)){a.zaj=null;if(a.lookP&&!a.aware)a.lookP.t=TIME}}
  if(state.mode!=='explore'||FP.on||modalKind||!player.alive){PLB=TIME;return}
  // gracz: chwila bez ruchu przy ognisku i siadasz
  if(player.stepping||player.path.length||player.target||player.recoil>0||player.lunge>0||player.sneak){PLB=TIME;player.zaj=null}else if(!player.zaj&&TIME-PLB>6){const F=ogien16(player,2);if(F){patrz16(player,F,TIME+1e5);player.zaj={k:'siedzi',t:TIME,d:5,e:TIME+1e5}}}
  if(!g2Surf())return;let n=0;
  for(const a of actors){if(!wolny16(a)||a.zaj||(a.zajT||0)>TIME||cheb(a,player)>24)continue;if(++n>5)break;a.zajT=TIME+los16(5,15);if(a.beast){if(a.beast==='dog'&&!a.dingo&&!a.armored&&!a.hell&&a.faction!=='town')pies16(a);else if(a.beast==='drone'&&a.faction==='hostile'&&!a.boss)dron16(a);continue}
    const L=LOOK[a.look]||{};if(L.robo||L.mold||a.boss||a.giant||a.miniBoss||a.sp)continue;
    if(a.kind==='enemy'&&a.faction==='hostile'&&!a.dlg&&!a.patr)wrog16(a);else if(a.kind==='npc'&&(a.wander||a.osad)&&a.faction!=='hostile')mieszk16(a)}
}catch(e){if(!T3.z16){T3.z16=1;console.warn('zajęcia',e)}}},500);

/* śpiący słyszy i widzi gorzej, ale strzał budzi wszystkich w okolicy */
const spi16=e=>!!(e.zaj&&(e.zaj.k==='spi'||e.zaj.k==='drzemie'));
{const _d=detectRange;detectRange=function(e){const r=_d.apply(this,arguments);return spi16(e)?Math.max(r?1:0,Math.ceil(r*.4)):r}}
{const _g=alertGroup;alertGroup=function(){const r=_g.apply(this,arguments);for(const a of actors)if(a.aware&&a.zaj){if(spi16(a)&&visible[idx(a.x,a.y)])floatText(a,'!','#ffd166',1.3);a.zaj=null;a.nies=0}return r}}
{const _a=attack;attack=function(att){try{if(att===player&&weaponOf(player).ranged)for(const a of actors)if(spi16(a)&&cheb(a,player)<=13){a.zaj=null;a.zajB=TIME+60;a.zajT=TIME+25;if(visible[idx(a.x,a.y)])floatText(a,'?','#ffd98a',1.1);face(a,player)}}catch(e){}return _a.apply(this,arguments)}}

/* sztuczki w marszu: Fikoł robi salta, kuglarka gwiazdy */
setInterval(()=>{try{if(!player||FP.on||state.mode==='title')return;for(const a of actors){if(!a.alive||a.gone||!a.stepping||a.rol&&TIME-a.rol.t<a.rol.d||!visible[idx(a.x,a.y)])continue;const f=a.fik||a.look==='fikol',g=a.look==='karuzelnik2';if((f||g)&&Math.random()<.3)a.rol={t:TIME,d:.6,s:a.facing>0?1:-1,h:f?13:3}}}catch(e){}},600);

/* ---------- znaki nad głową: sen i rozmowa ---------- */
{const _d=drawActor;drawActor=function(a){const r=_d.apply(this,arguments);if(!a||!a.zaj||!a.alive||FP.on||!visible[idx(a.x,a.y)])return r;const c=ctx,s=iso(a.px,a.py),S=a.scale||1;
  if(spi16(a)&&TIME-a.zaj.t>1.2){const y=s.y-(a.beast?20:34)*S;c.save();c.textAlign='center';for(let k=0;k<3;k++){const q=((TIME*.42+k/3+(a.seed||0))%1);c.globalAlpha=Math.sin(q*Math.PI)*.95;c.font=`800 ${7+q*6}px "IBM Plex Mono", monospace`;c.lineWidth=2.6;c.strokeStyle='#120c08';const x=s.x+7+q*13+Math.sin(q*7)*2.4,z=y-q*21;c.strokeText('z',x,z);c.fillStyle='#cfe2f4';c.fillText('z',x,z)}c.restore()}
  else if(a.gadu>TIME&&a.zaj.k==='mowi2'&&((TIME+(a.id%2)*2.6)%5.2)<2.6){const x=s.x,y=s.y-60*S;c.save();c.fillStyle='rgba(16,10,7,.78)';c.beginPath();c.ellipse(x,y,10,6.4,0,0,7);c.fill();c.beginPath();c.moveTo(x-2,y+5);c.lineTo(x+1,y+10);c.lineTo(x+4,y+5);c.fill();for(let k=0;k<3;k++)ell(c,x-4.6+k*4.6,y-Math.max(0,Math.sin(TIME*8-k*.9))*2,1.4,1.4,'#f0e2c4');c.restore()}return r}}
