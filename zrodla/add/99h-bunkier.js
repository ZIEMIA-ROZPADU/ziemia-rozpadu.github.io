/* ================= v98: BUNKIER CIEPŁEGO: ARCADE (dawny rajd 2D z v97) =================
   Zachowana wersja z widokiem z góry — teraz jako drugi automat do gier w pompowni Rdzawego (obok „Złomiarza”).
   Ma własne życie, tarczę i postęp; nie rusza postaci. Prawdziwy rajd w świecie gry jest w 99i-bunkier-swiat.js.
   Tu są też wspólne rzeczy: pozytronowy pistolet, legendarny kombinezon, TARCZA i właz w Schronie OC-17. */
Object.assign(PROPDEF,{wlazBC:{}});
Object.assign(ITEMS,{
  pozytron:{name:'Pozytronowy pistolet',type:'weapon',t:5,ranged:true,energy:true,ap:4,dmg:[16,28],range:12,acc:18,crit:8,ammo:'ogniwo',magSize:12,price:2600,vis:'arc',unique:1,
    desc:'Odebrany Złemu Porucznikowi Ciepłemu. Strzela wiązką antymaterii — przeciw najeźdźcom z UFO zadaje potrójne obrażenia i przebija ich osłony. Z tym da się przetrwać inwazję.'},
  rnHelm:{name:'Hełm naprawczy (legendarny)',type:'armor',slot:'helm',cls:'Hełm',dr:3,ac:6,rad:25,price:900,unique:1,legend:1,desc:'Pomarańczowy hełm z latarką czołową i wizjerem. Część legendarnego kombinezonu naprawczego.'},
  rnKomb:{name:'Kombinezon naprawczy (legendarny)',type:'armor',dr:7,ac:14,rad:35,price:2400,unique:1,legend:1,desc:'Cały pomarańczowy, z odblaskami i kieszeniami na klucze. Ognioodporny, szczelny. Komplet daje premię.'},
  rnRek:{name:'Rękawice naprawcze (legendarne)',type:'armor',slot:'rekawice',cls:'Rękawice',dr:2,ac:5,rad:10,price:700,unique:1,legend:1,desc:'Pomarańczowe, izolowane do 1000 V. Część legendarnego kombinezonu naprawczego.'},
  rnButy:{name:'Buty naprawcze (legendarne)',type:'armor',slot:'buty',cls:'Buty',dr:2,ac:5,rad:15,price:700,unique:1,legend:1,desc:'Pomarańczowe, z podeszwą odporną na kwas. Część legendarnego kombinezonu naprawczego.'},
  rnPlaszcz:{name:'Peleryna naprawcza (legendarna)',type:'armor',slot:'plaszcz',cls:'Płaszcz',dr:2,ac:5,rad:15,price:700,unique:1,legend:1,desc:'Pomarańczowa narzutka z taśmą odblaskową. Część legendarnego kombinezonu naprawczego.'}});
const RN_SET=['rnHelm','rnKomb','rnRek','rnButy','rnPlaszcz'];
// pozytron: ×3 przeciw UFO
{const _dd=dealDamage;dealDamage=function(tgt,dmg,att,o){try{
  if(tgt===player&&SHD.act>0){const B=iso(player.px,player.py);floatAt(B.x,B.y-60,'TARCZA','#7ad8ff',1);return}
  if(att===player&&player.weapon&&player.weapon.id==='pozytron'&&tgt&&(tgt.ufo||(ETYPE[tgt.type]||{}).ufo))dmg=Math.round(dmg*3)}catch(e){}return _dd.call(this,tgt,dmg,att,o)}}
// pomarańczowy wygląd, gdy nosisz kombinezon (tylko rysunek 2D, model 3D bez zmian)
let RN_ORIG=null;setInterval(()=>{try{if(!player||!LOOK[player.look])return;const L=LOOK[player.look],on=wearing('rnKomb');
  if(on&&!RN_ORIG){RN_ORIG={shirt:L.shirt,pants:L.pants,coat:L.coat,hat:L.hat,hatc:L.hatc};Object.assign(L,{shirt:'#e86a1a',pants:'#d85a12',coat:wearing('rnPlaszcz')?'#f07a20':L.coat})}
  else if(!on&&RN_ORIG){Object.assign(L,RN_ORIG);RN_ORIG=null}}catch(e){}},700);
// premia za komplet: +15 PŻ max i odporność
setInterval(()=>{try{if(!player)return;const n=RN_SET.filter(k=>wearing(k)).length,full=n===5;if(full&&!player._rnSet){player._rnSet=1;player.maxHp+=15;player.hp+=15;log('Komplet legendarnego kombinezonu naprawczego: +15 PŻ maks.','l-good');updateHUD()}
  else if(!full&&player._rnSet){player._rnSet=0;player.maxHp-=15;player.hp=Math.min(player.hp,player.maxHp);updateHUD()}}catch(e){}},1000);
/* ---------- TARCZA (z UMD) — także w głównej grze: przycisk / klawisz Y ---------- */
const SHD={act:0,cd:0};
function shdUse(){if(!Q||!Q.tarcza){return false}if(SHD.cd>0||SHD.act>0){log(`Tarcza ładuje się — ${Math.ceil(SHD.cd)} s.`,'l-sys');return false}SHD.act=10;SHD.cd=60;sfx('beep');log('TARCZA włączona na 10 s.','l-good');shdBtn();return true}
setInterval(()=>{if(SHD.act>0)SHD.act=Math.max(0,SHD.act-.25);else if(SHD.cd>0)SHD.cd=Math.max(0,SHD.cd-.25);shdBtn()},250);
document.body.insertAdjacentHTML('beforeend','<button id="shdBtn" hidden title="Tarcza (Y): 10 s ochrony, ładowanie 60 s">🛡</button>');
$('#shdBtn').onclick=()=>shdUse();
function shdBtn(){const b=$('#shdBtn');if(!b)return;const show=!!(Q&&Q.tarcza&&player&&state.mode!=='title'&&!BK.on);b.hidden=!show;if(!show)return;
  b.className=SHD.act>0?'on':SHD.cd>0?'cd':'';b.textContent=SHD.act>0?`🛡 ${Math.ceil(SHD.act)}`:SHD.cd>0?`🛡 ${Math.ceil(SHD.cd)}`:'🛡 TARCZA'}
addEventListener('keydown',e=>{if((e.key==='y'||e.key==='Y')&&!e.repeat&&!modalKind&&player&&state.mode!=='title'&&Q&&Q.tarcza&&!(e.target&&/^(INPUT|TEXTAREA)$/.test(e.target.tagName))){e.preventDefault();e.stopImmediatePropagation();shdUse()}},true);
/* ---------- właz w Schronie OC-17 ---------- */
let BC_POS={x:50,y:44};
{const _bw=buildWorld;buildWorld=function(){const r=_bw.apply(this,arguments);try{for(const[x,y]of[[50,44],[49,44],[51,43],[48,43],[50,42],[52,44]]){const i=idx(x,y);if(!walls[i]&&!props[i]){props[i]=Object.assign({type:'wlazBC',seed:5},PROPDEF.wlazBC);BC_POS={x,y};break}}}catch(e){}return r}}
{const _dp=drawProp;drawProp=function(p,sx,sy,x,y,dim){if(p&&p.type==='wlazBC'){const c=PCTX||ctx;c.save();if(dim)c.globalAlpha=.45;try{
  c.fillStyle='#2a2622';c.beginPath();c.moveTo(sx,sy-12);c.lineTo(sx+22,sy-1);c.lineTo(sx,sy+10);c.lineTo(sx-22,sy-1);c.closePath();c.fill();
  c.fillStyle='#4a4038';c.beginPath();c.moveTo(sx,sy-9);c.lineTo(sx+17,sy-1);c.lineTo(sx,sy+7);c.lineTo(sx-17,sy-1);c.closePath();c.fill();
  c.strokeStyle='#d8a030';c.lineWidth=2;c.setLineDash([4,3]);c.beginPath();c.moveTo(sx,sy-9);c.lineTo(sx+17,sy-1);c.lineTo(sx,sy+7);c.lineTo(sx-17,sy-1);c.closePath();c.stroke();c.setLineDash([]);
  c.strokeStyle='#8a2a1a';c.lineWidth=2.5;c.beginPath();c.ellipse(sx,sy-1,7,3.5,0,0,7);c.stroke();c.beginPath();c.moveTo(sx-7,sy-1);c.lineTo(sx+7,sy-1);c.moveTo(sx,sy-4.5);c.lineTo(sx,sy+2.5);c.stroke();
  const k=.5+.5*Math.sin(TIME*3);const g=c.createRadialGradient(sx,sy,2,sx,sy,28);g.addColorStop(0,`rgba(255,120,40,${.3*k})`);g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(sx-28,sy-28,56,56)}catch(e){}c.restore();return}return _dp.apply(this,arguments)}}
{const _bp=buildProp;buildProp=function(p){if(p&&p.type==='wlazBC'){try{const g=new THREE.Group();mesh(box(.9,.05,.9),matC('#3a332c',{metalness:.6,roughness:.5}),0,.03,0,g);mesh(cyl3(.22,.22,.04,14),matC('#8a2a1a'),0,.07,0,g);mesh(box(.95,.02,.08),matC('#d8a030'),0,.06,.44,g);mesh(box(.95,.02,.08),matC('#d8a030'),0,.06,-.44,g);return g}catch(e){}}return _bp.apply(this,arguments)}}
{const _it=interactTile;interactTile=function(t,walk){const p=inb(t.x,t.y)&&props[idx(t.x,t.y)];if(p&&p.type==='wlazBC'){approachAnd({x:t.x,y:t.y},()=>{
  if(state.mode!=='explore'){log('Nie teraz — trwa walka.','l-sys');return}if(actors.some(a=>a.alive&&!a.gone&&a.faction==='hostile'&&a.aware&&cheb(a,player)<=9)){bark(player,'Drony! Najpierw one.');return}bxEnter()});return}return _it.apply(this,arguments)}}
{const _h=updateHover;updateHover=function(){const r=_h.apply(this,arguments);try{if(hover&&hover.tile&&inb(hover.tile.x,hover.tile.y)){const p=props[idx(hover.tile.x,hover.tile.y)];
  if(p&&p.type==='wlazBC'){const tip=$('#tip');if(tip&&!tip.hidden)tip.innerHTML=`<b>Właz: BUNKIER CIEPŁEGO</b><br><span class="dim">RAJD II · 4 poziomy${Q&&Q.bx&&Q.bx.room?` · zapisany poziom ${Q.bx.room+1}/4`:''}${Q&&(Q.bxDone||Q.bcDone)?' · ukończony':''} · E: zejdź</span>`}}}catch(e){}return r}}
try{const _zw=zmusWant;zmusWant=function(){return modalKind==='bunk'?false:_zw.apply(this,arguments)}}catch(e){}

/* =================== SILNIK RAJDU =================== */
const BT=16,BRW=44,BRH=28;
const BSH={act:0,cd:0};
const BK={on:false,hp:100,mhp:100,dmgUp:0,raf:0,cv:null,c:null,W:640,H:360,st:'intro',t:0,room:0,keys:{},mouse:{x:320,y:180,down:false,on:false},touch:false,joy:null,fireT:false,
  P:null,E:[],B:[],FX:[],Z:[],K:[],map:null,cam:{x:0,y:0},msg:'',msgT:0,obj:'',last:0,acc:0,shake:0,mus:null,boss:null,R:{}};
const BK_ROOMS=[{name:'SALA SZCZURZA',sub:'Poziom 1/4 — kanał pod schronem'},{name:'SALA DRONÓW',sub:'Poziom 2/4 — serwerownia OC-17'},{name:'KRETOWISKO',sub:'Poziom 3/4 — rozkopany magazyn'},{name:'KOTŁOWNIA CIEPŁEGO',sub:'Poziom 4/4 — serce bunkra'}];
const bkRnd=(a,b)=>a+Math.random()*(b-a);
function bkDmg(){let d=5+BK.dmgUp;return d;try{if(player.weapon){const w=wstat(player.weapon);if(w.ranged)d=Math.max(3,Math.min(8,(w.dmg[0]+w.dmg[1])/2/2.5))}}catch(e){}return d}
function bkSolidT(tx,ty){if(tx<0||ty<0||tx>=BRW||ty>=BRH)return true;const v=BK.map.T[ty*BRW+tx];return v===1}
function bkSolid(x,y,r){r=r||0;for(const[ox,oy]of[[-r,-r],[r,-r],[-r,r],[r,r],[0,0]]){if(bkSolidT(Math.floor((x+ox)/BT),Math.floor((y+oy)/BT)))return true}
  for(const k of BK.K)if(k.solid&&x+r>k.x&&x-r<k.x+k.w&&y+r>k.y&&y-r<k.y+k.h)return true;return false}
function bkMove(o,dx,dy){const r=o.r||6;if(!bkSolid(o.x+dx,o.y,r))o.x+=dx;else o.bx=1;if(!bkSolid(o.x,o.y+dy,r))o.y+=dy;else o.by=1}
function bkLOS(ax,ay,bx,by){const d=Math.hypot(bx-ax,by-ay),n=Math.ceil(d/6);for(let i=1;i<n;i++){const x=ax+(bx-ax)*i/n,y=ay+(by-ay)*i/n;if(bkSolidT(Math.floor(x/BT),Math.floor(y/BT)))return false;for(const k of BK.K)if(k.solid&&k.cover!==false&&x>k.x&&x<k.x+k.w&&y>k.y&&y<k.y+k.h)return false}return true}
function bkSnd(k){if(muted)return;const A=audio();if(!A)return;const t=A.currentTime;const S={shot:['square',700,180,.05,.08],hit:['sawtooth',300,90,.08,.12],die:['square',300,60,.25,.14],boom:['sawtooth',120,30,.45,.25],pick:['triangle',600,1200,.12,.12],
  hurt:['sawtooth',200,70,.15,.18],door:['triangle',200,500,.4,.15],boss:['sawtooth',90,40,.6,.22],zap:['square',1400,200,.3,.12],plasma:['sine',300,900,.25,.15],shield:['triangle',400,1600,.3,.14],drill:['square',140,160,.25,.08],acid:['sawtooth',150,60,.3,.1],tooth:['triangle',1200,1800,.15,.12]}[k];if(!S)return;
  const o=A.createOscillator(),g=A.createGain();o.type=S[0];o.frequency.setValueAtTime(S[1],t);o.frequency.exponentialRampToValueAtTime(S[2],t+S[3]);g.gain.setValueAtTime(S[4]*.7,t);g.gain.exponentialRampToValueAtTime(.001,t+S[3]+.05);o.connect(g).connect(A.destination);o.start(t);o.stop(t+S[3]+.07);
  if(k==='boom'||k==='hit'){const n=A.createBufferSource();n.buffer=NB;const gg=A.createGain();gg.gain.setValueAtTime(k==='boom'?.35:.12,t);gg.gain.exponentialRampToValueAtTime(.001,t+(k==='boom'?.5:.1));n.connect(gg).connect(A.destination);n.start(t);n.stop(t+.5)}}
function bkMusic(on){const A=audio();if(!A)return;if(!on){if(BK.mus){clearInterval(BK.mus.iv);try{BK.mus.g.gain.setTargetAtTime(0,A.currentTime,.1)}catch(e){}BK.mus=null}return}if(BK.mus)return;
  const g=A.createGain();g.gain.value=muted?0:.06;g.connect(A.destination);const M={g,step:0,next:A.currentTime+.1};BK.mus=M;const sd=60/112/2;
  const bass=[[36,36,43,36,39,39,41,34],[33,33,40,33,36,36,38,31],[31,31,38,31,34,34,36,29],[30,30,37,30,33,33,35,28]];
  M.iv=setInterval(()=>{if(BK.st==='pause'||BK.st==='menu'){M.next=A.currentTime+.1;return}while(M.next<A.currentTime+.2){const i=M.step%16,t=M.next,b=bass[BK.room]||bass[0],boss=BK.boss&&BK.boss.alive;
    const f=n=>440*Math.pow(2,(n-69)/12);const o=A.createOscillator(),e=A.createGain(),lp=A.createBiquadFilter();lp.type='lowpass';lp.frequency.value=boss?900:500;o.type='sawtooth';o.frequency.value=f(b[i>>1]);e.gain.setValueAtTime(.55,t);e.gain.exponentialRampToValueAtTime(.01,t+sd*.95);o.connect(lp).connect(e).connect(g);o.start(t);o.stop(t+sd);
    if(i%4===0||(boss&&i%2===0)){const k=A.createOscillator(),ke=A.createGain();k.frequency.setValueAtTime(110,t);k.frequency.exponentialRampToValueAtTime(40,t+.12);ke.gain.setValueAtTime(.9,t);ke.gain.exponentialRampToValueAtTime(.01,t+.15);k.connect(ke).connect(g);k.start(t);k.stop(t+.16)}
    if(i%8===4){const n=A.createBufferSource();n.buffer=NB;const ne=A.createGain(),bp=A.createBiquadFilter();bp.type='bandpass';bp.frequency.value=1800;ne.gain.setValueAtTime(.5,t);ne.gain.exponentialRampToValueAtTime(.01,t+.12);n.connect(bp).connect(ne).connect(g);n.start(t);n.stop(t+.13)}
    if(i%16===14){const o2=A.createOscillator(),e2=A.createGain();o2.type='square';o2.frequency.value=f(b[0]+24+(BK.room===3?6:0));e2.gain.setValueAtTime(.12,t);e2.gain.exponentialRampToValueAtTime(.01,t+.5);o2.connect(e2).connect(g);o2.start(t);o2.stop(t+.5)}
    M.step++;M.next+=sd}},50)}
/* ---------- tekstury i mapy sal ---------- */
function bkTex(room){const W=BRW*BT,H=BRH*BT,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),top=document.createElement('canvas');top.width=W;top.height=H;const y=top.getContext('2d');
  const R=mulberry32(700+room),T=BK.map.T;
  const pal=[{f1:'#2c2a24',f2:'#34312a',sp:'#1e1c18',w1:'#4a463e',w2:'#5e594e',wt:'#6e685a',acc:'#5a7a3a'},{f1:'#1e2428',f2:'#262e34',sp:'#141a1e',w1:'#3a444c',w2:'#4a5660',wt:'#5a6a76',acc:'#3a8ab0'},
    {f1:'#3a2c20',f2:'#463424',sp:'#2a1e14',w1:'#4a3a2a',w2:'#5a4834',wt:'#6a5640',acc:'#8a6a3a'},{f1:'#2e1c14',f2:'#3a2418',sp:'#1e120c',w1:'#5a2e1a',w2:'#6e3a20',wt:'#8a4a26',acc:'#e86a1a'}][room];
  for(let ty=0;ty<BRH;ty++)for(let tx=0;tx<BRW;tx++){const v=T[ty*BRW+tx],px=tx*BT,py=ty*BT;
    if(v===1)continue;
    if(room===1){x.fillStyle=(tx+ty)%2?pal.f1:pal.f2;x.fillRect(px,py,BT,BT);x.fillStyle='#10161a';x.fillRect(px,py,BT,1);x.fillRect(px,py,1,BT);if(R()<.15){x.fillStyle='#2a3a44';x.fillRect(px+4,py+4,8,8)}}
    else if(room===2){x.fillStyle=R()<.5?pal.f1:pal.f2;x.fillRect(px,py,BT,BT);for(let k=0;k<5;k++){x.fillStyle=R()<.5?pal.sp:'#4e3a28';x.fillRect(px+R()*15,py+R()*15,2,2)}if(R()<.06){x.fillStyle='#5a4a38';x.fillRect(px+3,py+5,6,4)}}
    else{x.fillStyle=pal.f1;x.fillRect(px,py,BT,BT);x.fillStyle=pal.f2;x.fillRect(px+1,py+1,BT-2,BT-2);for(let k=0;k<4;k++){x.fillStyle=pal.sp;x.fillRect(px+R()*15,py+R()*15,1+R()*2,1)}
      if(room===0&&R()<.04){x.fillStyle='rgba(90,120,50,.35)';x.beginPath();x.arc(px+8,py+8,5+R()*6,0,7);x.fill()}if(room===3&&R()<.05){x.fillStyle='rgba(255,110,30,.12)';x.fillRect(px,py,BT,BT)}}
    if(v===2){x.fillStyle='#2a3a1a';x.fillRect(px,py,BT,BT);x.fillStyle='#3a5a22';x.fillRect(px,py+2,BT,BT-4)}
    if(v===4){x.fillStyle='#4a3a20';x.fillRect(px,py,BT,BT);for(let k=0;k<6;k++){x.fillStyle=R()<.5?'#c8b070':'#8a7040';x.fillRect(px+R()*14,py+R()*14,3,1)}if(R()<.5){x.fillStyle='#d8d0c0';x.fillRect(px+3+R()*8,py+3+R()*8,4,1)}}}
  // ściany 3/4: przód na kafelku, góra przesunięta
  for(let ty=0;ty<BRH;ty++)for(let tx=0;tx<BRW;tx++){if(T[ty*BRW+tx]!==1)continue;const px=tx*BT,py=ty*BT,below=ty+1<BRH&&T[(ty+1)*BRW+tx]!==1;
    if(below){x.fillStyle=pal.w1;x.fillRect(px,py,BT,BT);x.fillStyle=pal.w2;x.fillRect(px,py,BT,3);for(let k=0;k<3;k++){x.fillStyle='rgba(0,0,0,.25)';x.fillRect(px,py+5+k*4,BT,1)}
      if(R()<.25){x.fillStyle='rgba(120,60,20,.5)';x.fillRect(px+R()*12,py+3,2,10+R()*4)}if(room===1&&R()<.3){x.fillStyle='#3a8ab0';x.fillRect(px+3,py+6,2,2);x.fillStyle='#50e070';x.fillRect(px+8,py+6,2,2)}
      if(room===3&&R()<.3){x.fillStyle='#8a4a26';x.fillRect(px,py+8,BT,3);x.fillStyle='#c86a2a';x.fillRect(px,py+8,BT,1)}
      x.fillStyle='rgba(0,0,0,.35)';x.fillRect(px,py+BT,BT,4)}
    y.fillStyle=pal.wt;y.fillRect(px,py-8,BT,BT);y.fillStyle='rgba(255,255,255,.06)';y.fillRect(px,py-8,BT,1);y.fillStyle='rgba(0,0,0,.3)';y.fillRect(px+BT-1,py-8,1,BT)}
  // napisy i dekoracje
  x.save();x.globalAlpha=.45;x.font='bold 22px monospace';x.fillStyle=room===3?'#e86a1a':room===1?'#3a8ab0':'#8a2a1a';x.textAlign='center';
  x.fillText(['UTS ŻYJE','OC-17 · SEKTOR D','KOPAĆ GŁĘBIEJ','CIEPŁY WIE'][room],W/2,H/2+(room===2?110:0));x.restore();
  x.strokeStyle='rgba(216,160,48,.5)';x.lineWidth=3;x.setLineDash([8,6]);x.strokeRect(BT+3,BT+3,W-2*BT-6,H-2*BT-6);x.setLineDash([]);
  if(room===3)for(let k=0;k<6;k++){const cx=R()*W,cy=R()*H;x.fillStyle='rgba(216,160,48,.6)';x.beginPath();x.moveTo(cx,cy-10);x.lineTo(cx+10,cy+8);x.lineTo(cx-10,cy+8);x.closePath();x.fill();x.fillStyle='#1a1410';x.font='bold 10px monospace';x.textAlign='center';x.fillText('☢',cx,cy+6)}
  return{base:c,top}}
function bkMap(room){const T=new Uint8Array(BRW*BRH);for(let y=0;y<BRH;y++)for(let x=0;x<BRW;x++)if(x===0||y===0||x===BRW-1||y===BRH-1)T[y*BRW+x]=1;
  const box=(x0,y0,x1,y1,v=1)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)if(x>0&&y>0&&x<BRW-1&&y<BRH-1)T[y*BRW+x]=v};
  if(room===0){box(4,8,39,9,2);box(4,18,39,19,2);box(10,4,11,6);box(32,4,33,6);box(10,22,11,24);box(32,22,33,24);box(3,3,4,4,4);box(39,3,40,4,4);box(3,23,4,24,4);box(39,23,40,24,4)}
  if(room===1){box(20,4,23,5);box(20,22,23,23)}
  if(room===2){box(6,6,8,7);box(35,6,37,7);box(6,20,8,21);box(35,20,37,21)}
  if(room===3){box(6,6,9,6);box(34,6,37,6);box(6,21,9,21);box(34,21,37,21);box(20,3,23,3);box(20,24,23,24)}
  // drzwi wyjściowe (wschód) — zamknięte
  for(let y=12;y<=15;y++)T[y*BRW+BRW-1]=1;
  return{T}}
/* ---------- start sali ---------- */
function bkRoom(n){BK.room=n;BK.E=[];BK.B=[];BK.FX=[];BK.Z=[];BK.K=[];BK.boss=null;BK.R={};BK.map=bkMap(n);BK.door=false;
  const P=BK.P;P.x=3*BT;P.y=14*BT;P.tooth=false;P.rad=0;P.radImm=0;
  const R=BK.R;
  if(n===0){R.kills=0;R.teeth=0;R.spawnT=1;R.turbo=false;R.lock=0;R.nests=[[3.5,3.5],[39.5,3.5],[3.5,23.5],[39.5,23.5]].map(([x,y])=>({x:x*BT+8,y:y*BT+8}));R.locker={x:22*BT,y:1*BT+4,w:2*BT,h:BT}}
  if(n===1){R.kills=0;R.shT=0;R.spawnT=1;R.sens=[{x:12*BT,y:13*BT},{x:31*BT,y:13*BT}].map(s=>({k:'sensor',x:s.x,y:s.y,r:12,hp:80,max:80,alive:true}));BK.E.push(...R.sens);
    for(const[x,y,w,h]of[[13,7,3,1],[28,7,3,1],[13,20,3,1],[28,20,3,1],[19,12,1,4],[24,12,1,4],[8,13,1,2],[35,13,1,2]])BK.K.push({k:'cover',x:x*BT,y:y*BT,w:w*BT,h:h*BT,solid:true})}
  if(n===2){R.kills=0;R.spawnT=1;R.hits=0;R.free=false;P.gren=Math.max(P.gren,0);
    for(const[x,y,w,h]of[[18,8,2,2],[24,8,2,2],[16,11,2,2],[26,11,2,2],[18,15,2,2],[24,15,2,2],[20,7,4,1],[20,17,4,1],[15,13,1,2],[28,13,1,2]])BK.K.push({k:'struct',x:x*BT,y:y*BT,w:w*BT,h:h*BT,solid:true,hp:2,hit:0});
    R.valves=[[1.5,6],[1.5,21],[BRW-1.5,6],[BRW-1.5,21]].map(([x,y])=>({k:'valve',x:x*BT,y:y*BT,r:8,cd:0,alive:true}));BK.E.push(...R.valves);
    const B={k:'uksm',x:22*BT,y:13*BT,r:18,hp:150,max:150,hidden:true,alive:true,drills:[100,100],swingT:3,st:'hide',t:0};BK.E.push(B);BK.boss=B}
  if(n===3){const B={k:'zpc',x:30*BT,y:14*BT,r:16,hp:250,max:250,alive:true,st:'walk',t:2,pissT:6,armT:4,fury:false};BK.E.push(B);BK.boss=B;R.lugT=4;
    for(const[x,y]of[[10,6],[10,21],[33,6],[33,21]])BK.K.push({k:'boiler',x:x*BT-8,y:y*BT-8,w:24,h:24,solid:true})}
  BK.tex=bkTex(n);bkMsg(BK_ROOMS[n].name,180);BK.cam.x=0;BK.cam.y=0;
  if(!Q.bc)Q.bc={};Q.bc.room=n;bkSnd('door')}
function bkOpenDoor(){BK.door=true;for(let y=12;y<=15;y++)BK.map.T[y*BRW+BRW-1]=0;bkSnd('door');bkMsg('Drzwi na wschodzie otwarte →',200);
  const c=BK.tex.base.getContext('2d');for(let y=12;y<=15;y++){c.fillStyle='#0a0806';c.fillRect((BRW-1)*BT,y*BT,BT,BT)}const t=BK.tex.top.getContext('2d');t.clearRect((BRW-1)*BT,11*BT,BT,5*BT)}
function bkMsg(m,t=150){BK.msg=m;BK.msgT=t}
/* ---------- otwieranie ---------- */
function bkOpen(){
  openModal('bunk',`<div id="bkBox"><canvas id="bkCv"></canvas><button id="bkX" aria-label="Menu rajdu">☰</button>
    <div id="bkPad"><div id="bkJoy"><i></i></div><div class="r"><button data-b="gren">GRANAT</button><button data-b="shield">TARCZA</button><button data-b="fire">STRZAŁ</button></div></div></div>`);
  BK.cv=$('#bkCv');BK.c=BK.cv.getContext('2d');BK.on=true;BK.st='intro';BK.t=0;BK.keys={};try{BK.touch=matchMedia('(pointer:coarse)').matches}catch(e){}$('#bkPad').hidden=!BK.touch;
  bkFit();addEventListener('resize',bkFit);$('#bkX').onclick=()=>{if(BK.st==='play')BK.st='menu';else if(BK.st==='menu')BK.st='play'};
  const cv=BK.cv;const mp=e=>{const r=cv.getBoundingClientRect();BK.mouse.x=(e.clientX-r.left)/r.width*BK.W;BK.mouse.y=(e.clientY-r.top)/r.height*BK.H;BK.mouse.on=true};
  cv.addEventListener('pointermove',e=>{if(e.pointerType!=='touch')mp(e)});cv.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'){bkTap(e);return}mp(e);BK.mouse.down=true;bkClick()});addEventListener('pointerup',bkUp);
  cv.addEventListener('contextmenu',e=>e.preventDefault());
  // joystick + przyciski
  const J=$('#bkJoy');let jid=null;J.addEventListener('pointerdown',e=>{e.preventDefault();jid=e.pointerId;J.setPointerCapture(e.pointerId);jm(e)});J.addEventListener('pointermove',e=>{if(e.pointerId===jid)jm(e)});
  const jend=e=>{if(e.pointerId===jid){jid=null;BK.joy=null;J.querySelector('i').style.transform=''}};J.addEventListener('pointerup',jend);J.addEventListener('pointercancel',jend);
  function jm(e){const r=J.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;let dx=(e.clientX-cx)/(r.width/2),dy=(e.clientY-cy)/(r.height/2);const L=Math.hypot(dx,dy);if(L>1){dx/=L;dy/=L}BK.joy={x:dx,y:dy};J.querySelector('i').style.transform=`translate(${dx*34}px,${dy*34}px)`}
  document.querySelectorAll('#bkPad [data-b]').forEach(b=>{const k=b.dataset.b;b.addEventListener('pointerdown',e=>{e.preventDefault();b.classList.add('dn');if(BK.st!=='play'){bkClick();return}if(k==='fire')BK.fireT=true;else if(k==='gren')bkGren(true);else if(k==='shield')bkShield()});
    const up=e=>{b.classList.remove('dn');if(k==='fire')BK.fireT=false};b.addEventListener('pointerup',up);b.addEventListener('pointercancel',up);b.addEventListener('pointerleave',up)});
  const A=audio();if(A&&A.state==='suspended')A.resume();bkMusic(true);
  BK.P={x:3*BT,y:14*BT,r:6,ang:0,cd:0,inv:0,tooth:false,gren:0,rad:0,radImm:0,stun:0,kx:0,ky:0,walk:0};
  if(!Q.bc)Q.bc={};BK.hp=BK.mhp=100;BK.dmgUp=0;BSH.act=BSH.cd=0;BK.startRoom=Q.bc.room||0;BK.room=BK.startRoom;BK.last=performance.now();BK.acc=0;cancelAnimationFrame(BK.raf);BK.raf=requestAnimationFrame(bkFrame)}
function bkFit(){const cv=BK.cv;if(!cv)return;const W=innerWidth,H=innerHeight;const asp=W/H;BK.W=640;BK.H=Math.round(Math.max(300,Math.min(420,640/asp)));cv.width=BK.W;cv.height=BK.H;
  const s=Math.min(W/BK.W,H/BK.H);cv.style.width=Math.floor(BK.W*s)+'px';cv.style.height=Math.floor(BK.H*s)+'px';BK.c.imageSmoothingEnabled=false}
function bkUp(){BK.mouse.down=false}
function bkTap(e){if(BK.st!=='play')bkClick()}
function bkClick(){if(BK.st==='intro'){if(BK.t<30)return;bkRoom(BK.startRoom);BK.st='play'}else if(BK.st==='dead'){if(BK.t<60)return;bkExit(false)}else if(BK.st==='win'){if(BK.t<90)return;bkExit(true)}else if(BK.st==='menu'){}}
function bkClose(){BK.on=false;cancelAnimationFrame(BK.raf);bkMusic(false);removeEventListener('resize',bkFit);removeEventListener('pointerup',bkUp);if(modalKind==='bunk')closeModal();shdBtn()}
{const _cm=closeModal;closeModal=function(){if(modalKind==='bunk'&&BK.on){BK.on=false;cancelAnimationFrame(BK.raf);bkMusic(false);removeEventListener('resize',bkFit)}return _cm.apply(this,arguments)}}
function bkExit(win){bkClose();if(win)Q.bc.room=0;updateHUD();shdBtn()}
/* ---------- akcje gracza ---------- */
function bkAim(){const P=BK.P;if(BK.touch||!BK.mouse.on){let best=null,bd=1e9;for(const e of BK.E){if(!e.alive||e.k==='valve'||e.hidden||e.under)continue;if(e.k==='sensor'&&!bkShieldsDown())continue;const d=Math.hypot(e.x-P.x,e.y-P.y);if(d<bd&&d<340&&bkLOS(P.x,P.y,e.x,e.y)){bd=d;best=e}}
    if(best)return Math.atan2(best.y-P.y,best.x-P.x);return BK.joy&&Math.hypot(BK.joy.x,BK.joy.y)>.2?Math.atan2(BK.joy.y,BK.joy.x):P.ang}
  return Math.atan2(BK.mouse.y+BK.cam.y-P.y,BK.mouse.x+BK.cam.x-P.x)}
function bkFire(){const P=BK.P;if(P.cd>0||P.stun>0)return;P.cd=.19;const a=P.ang+bkRnd(-.04,.04);BK.B.push({mine:1,x:P.x+Math.cos(a)*10,y:P.y+Math.sin(a)*10,vx:Math.cos(a)*430,vy:Math.sin(a)*430,t:.85,dmg:bkDmg(),r:2});bkSnd('shot');BK.shake=Math.max(BK.shake,1.2)}
function bkGren(touch){const P=BK.P;if(P.gren<=0){bkMsg('Brak granatów — zabijaj kretoszczury',90);return}P.gren--;let tx,ty;
  if(touch||!BK.mouse.on){const tgt=BK.boss&&BK.boss.alive&&(BK.boss.under||BK.boss.hidden)?BK.boss:null;const s=BK.K.find(k=>k.k==='struct'&&k.hp>0);const T=BK.boss&&BK.boss.under?{x:BK.boss.x,y:BK.boss.y}:(BK.R&&!BK.R.free&&s)?{x:s.x+s.w/2,y:s.y+s.h/2}:{x:P.x+Math.cos(P.ang)*150,y:P.y+Math.sin(P.ang)*150};tx=T.x;ty=T.y}
  else{tx=BK.mouse.x+BK.cam.x;ty=BK.mouse.y+BK.cam.y}
  const d=Math.min(220,Math.hypot(tx-P.x,ty-P.y)),a=Math.atan2(ty-P.y,tx-P.x);BK.B.push({gren:1,x:P.x,y:P.y,tx:P.x+Math.cos(a)*d,ty:P.y+Math.sin(a)*d,sx:P.x,sy:P.y,t:0,T:.8});bkSnd('shot')}
function bkShield(){if(!Q.bc.t){bkMsg('Nie masz tarczy — zdobędziesz ją od UMD',90);return}if(BSH.act>0||BSH.cd>0)bkMsg(`Tarcza ładuje się: ${Math.ceil(BSH.cd)} s`,70);else{BSH.act=10;BSH.cd=60;bkSnd('shield')}}
function bkHurt(d,kx,ky){const P=BK.P;if(P.inv>0)return;if(BSH.act>0){BK.FX.push({k:'ring',x:P.x,y:P.y,r:6,R:22,t:.3,c:'#7ad8ff'});return}
  BK.hp-=Math.max(1,Math.round(d));P.inv=.45;bkSnd('hurt');BK.shake=Math.max(BK.shake,5);if(kx||ky){P.kx=kx;P.ky=ky}BK.FX.push({k:'txt',x:P.x,y:P.y-14,s:'−'+Math.round(d),c:'#ff6a4a',t:.8});
  if(BK.hp<=0){BK.hp=0;BK.st='dead';BK.t=0;bkSnd('die')}}
function bkHeal(n){BK.hp=Math.min(BK.mhp,BK.hp+n);BK.FX.push({k:'txt',x:BK.P.x,y:BK.P.y-14,s:'+'+n,c:'#8ae070',t:.8})}
function bkShieldsDown(){return BK.room===1&&BK.R.shT>0}
/* ---------- wrogowie ---------- */
function bkSpawn(k,x,y,o){const T={rat:{r:6,hp:3,sp:62,dmg:5},turbo:{r:7,hp:10,sp:150,dmg:8},drone:{r:7,hp:6,sp:70,dmg:6},mole:{r:7,hp:8,sp:58,dmg:7},kret:{r:5,hp:0,sp:80,dmg:5}}[k];
  const e=Object.assign({k,x,y,alive:true,t:0,cd:bkRnd(.5,2),ph:Math.random()*6,max:T.hp},T,o||{});if(k==='kret')e.hp=e.max=bkDmg()*2-.01;BK.E.push(e);return e}
function bkKill(e){e.alive=false;bkSnd('die');for(let i=0;i<10;i++)BK.FX.push({k:'p',x:e.x,y:e.y,vx:bkRnd(-60,60),vy:bkRnd(-60,60),t:bkRnd(.3,.7),c:e.k==='drone'||e.k==='mole'?'#8a9aa8':e.k==='turbo'?'#ff5a2a':'#7a5a40'})
  const R=BK.R;
  if(BK.room===0&&e.k==='rat'){R.kills++;if(R.kills>=10&&!R.turbo&&!R.toothOut&&!BK.P.tooth&&R.teeth<5){R.kills=0;R.turbo=true;const n=R.nests[(Math.random()*4)|0];bkSpawn('turbo',n.x,n.y);bkMsg('TURBOSZCZUR!',100)}}
  if(BK.room===0&&e.k==='turbo'){R.turbo=false;R.toothOut={x:e.x,y:e.y};R.lock=10;bkMsg('Złoty ząb! Szafka otwarta na 10 s — zanieś go!',140);bkSnd('tooth')}
  if(BK.room===1&&e.k==='drone'){R.kills++;if(R.kills>=10&&R.sens.some(s=>s.alive)){R.kills=0;R.shT=10;bkMsg('Osłony sensorów opadły na 10 s!',120);bkSnd('zap')}}
  if(BK.room===2&&e.k==='mole'){R.kills++;if(R.kills>=10){R.kills=0;for(let i=0;i<2;i++)BK.E.push({k:'pick',pk:'gren',x:e.x+bkRnd(-12,12),y:e.y+bkRnd(-12,12),r:7,alive:true});bkMsg('Wypadły 2 granaty!',100)}}}
function bkDamage(e,d,b){if(!e.alive)return;
  if(e.k==='sensor'){if(!bkShieldsDown()){BK.FX.push({k:'ring',x:e.x,y:e.y,r:10,R:18,t:.2,c:'#7ad8ff'});return}d=e.max*.02}
  if(e.k==='uts')d*=.5;
  if(e.k==='uksm'){if(e.hidden||e.under)return;if(e.drills[0]>0||e.drills[1]>0){const side=(b&&b.x<e.x)?0:1;const i=e.drills[side]>0?side:1-side;e.drills[i]-=d;e.fl=.1;if(e.drills[i]<=0){e.drills[i]=0;bkMsg(`Wiertło ${i?'prawe':'lewe'} odpada!`,90);bkSnd('boom');BK.E.push({k:'deb',x:e.x+(i?18:-18),y:e.y,alive:true,t:6})}return}if(e.stun>0)d*=2}
  if(e.k==='valve'){if(e.cd>0)return;e.cd=10;bkSnd('boom');BK.FX.push({k:'steam',x:e.x,y:e.y,t:1.2});const B=BK.boss;
    if(B&&B.alive&&!B.hidden&&!B.under&&Math.hypot(B.x-e.x,B.y-e.y)<80){B.stun=3;bkMsg('PARA! UKSM ogłuszony i poparzony!',120);if(B.drills[0]<=0&&B.drills[1]<=0)B.hp-=30;else{B.drills=B.drills.map(v=>Math.max(0,v-35))}}else bkMsg('Para w pustkę — zwab UKSM pod zawór',90);return}
  e.hp-=d;e.fl=.08;if(e.hp<=0){if(e===BK.boss)bkBossDie(e);else bkKill(e)}}
function bkBossDie(e){e.alive=false;BK.shake=16;bkSnd('boom');for(let i=0;i<40;i++)BK.FX.push({k:'p',x:e.x+bkRnd(-20,20),y:e.y+bkRnd(-20,20),vx:bkRnd(-120,120),vy:bkRnd(-120,120),t:bkRnd(.5,1.2),c:['#ff8a3a','#e8d070','#8a8a8a'][i%3]});
  const R=BK.R;
  if(e.k==='uts'){bkMsg('UTS pokonany! Łup leży na ziemi.',200);for(const pk of['ammo','weapon','heal'])BK.E.push({k:'pick',pk,x:e.x+bkRnd(-24,24),y:e.y+bkRnd(-24,24),r:8,alive:true});bkOpenDoor()}
  if(e.k==='umd'){Q.bc.t=1;bkMsg('UMD zniszczony! Masz TARCZĘ (F): 10 s ochrony, ładowanie 60 s.',260);bkSnd('shield');bkOpenDoor()}
  if(e.k==='uksm'){bkMsg('UKSM rozpada się na śruby i olej. Droga do kotłowni wolna.',220);BK.E.push({k:'pick',pk:'heal',x:e.x,y:e.y,r:8,alive:true});bkOpenDoor()}
  if(e.k==='zpc'){BK.st='win';BK.t=0;bkWinLoot()}}
function bkWinLoot(){const first=!Q.bcArc;Q.bcArc=(Q.bcArc|0)+1;Q.bc.room=0;
  const n=first?100:30;addItem(player.inv,'sruby',n);BK.reward=[`Automat wypluwa ${n} śrub`,'Prawdziwy bunkier jest pod Schronem OC-17…'];log(`Automat „Bunkier Ciepłego: Arcade” — przejście! +${n} śrub.`,'l-good');
  bkSnd('pick');updateHUD()}
function bkPick(e){const P=BK.P;e.alive=false;bkSnd('pick');
  if(e.pk==='gren'){P.gren++;bkMsg('+1 granat (G)',60)}
  else if(e.pk==='lugol'){P.rad=0;P.radImm=5;bkMsg('Płyn Lugola — promieniowanie zniknęło',80)}
  else if(e.pk==='heal'){bkHeal(Math.round(BK.mhp*.35));bkMsg('Leczenie!',90)}
  else if(e.pk==='ammo'){P.gren+=2;bkMsg('Skrzynka: +2 granaty',100)}
  else if(e.pk==='weapon'){BK.dmgUp+=1;bkMsg('Lepsza broń: +1 do obrażeń!',120)}}
/* ---------- pętla ---------- */
function bkFrame(now){if(!BK.on)return;BK.raf=requestAnimationFrame(bkFrame);let dt=Math.min(100,now-BK.last);BK.last=now;BK.acc+=dt;let n=0;while(BK.acc>=1000/60&&n<5){BK.acc-=1000/60;n++;bkStep(1/60)}bkDraw()}
function bkStep(dt){BK.t++;if(BK.st==='play'){if(BSH.act>0)BSH.act=Math.max(0,BSH.act-dt);else if(BSH.cd>0)BSH.cd=Math.max(0,BSH.cd-dt)}if(BK.st!=='play'){if(BK.st==='dead'||BK.st==='win')bkFxStep(dt);return}bkUpdate(dt);bkFxStep(dt)}
function bkFxStep(dt){for(const f of BK.FX){f.t-=dt;if(f.vx!=null){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vx*=.92;f.vy*=.92}if(f.k==='txt')f.y-=20*dt}BK.FX=BK.FX.filter(f=>f.t>0);if(BK.msgT>0)BK.msgT--;if(BK.shake>0)BK.shake=Math.max(0,BK.shake-dt*20)}
function bkUpdate(dt){const P=BK.P,R=BK.R,K=BK.keys;
  // ruch
  let mx=(K.right?1:0)-(K.left?1:0),my=(K.down?1:0)-(K.up?1:0);if(BK.joy){mx=BK.joy.x;my=BK.joy.y}const L=Math.hypot(mx,my);if(L>1){mx/=L;my/=L}
  const tile=BK.map.T[Math.floor(P.y/BT)*BRW+Math.floor(P.x/BT)];let sp=118*(tile===2?.6:1)*(P.stun>0?0:1);
  bkMove(P,mx*sp*dt+P.kx*dt,my*sp*dt+P.ky*dt);P.kx*=.85;P.ky*=.85;if(L>.1)P.walk+=dt*10;
  P.ang=bkAim();if(P.cd>0)P.cd-=dt;if(P.inv>0)P.inv-=dt;if(P.stun>0)P.stun-=dt;
  if(BK.mouse.down||K.fire||BK.fireT)bkFire();
  // wyjście przez drzwi
  if(BK.door&&P.x>(BRW-1.2)*BT){if(BK.room<3){bkRoom(BK.room+1)}return}
  // strefy (jad, kwas, chmury)
  for(const z of BK.Z){z.t-=dt;if(z.t<=0)continue;if(z.drift){z.x+=z.vx*dt;z.y+=z.vy*dt;if(z.x<40||z.x>BRW*BT-40)z.vx*=-1;if(z.y<40||z.y>BRH*BT-40)z.vy*=-1}
    const d=Math.hypot(P.x-z.x,P.y-z.y);if(d<z.r){if(z.k==='cloud'){if(P.radImm<=0)P.rad=Math.min(100,P.rad+28*dt)}else{z.tick=(z.tick||0)-dt;if(z.tick<=0){z.tick=.5;bkHurt(z.dmg*.5)}}}}
  BK.Z=BK.Z.filter(z=>z.t>0);
  if(BK.room===3){if(P.radImm>0)P.radImm-=dt;if(P.rad>=60){P.radT=(P.radT||0)+dt;if(P.radT>=1){P.radT=0;bkHurt(2+P.rad/40)}}else P.rad=Math.max(0,P.rad-2*dt)}
  // pociski
  for(const b of BK.B){if(b.gren){b.t+=dt;const k=Math.min(1,b.t/b.T);b.x=b.sx+(b.tx-b.sx)*k;b.y=b.sy+(b.ty-b.sy)*k;if(k>=1&&!b.done){b.done=1;b.dead=1;bkBoom(b.x,b.y)}continue}
    b.x+=b.vx*dt;b.y+=b.vy*dt;b.t-=dt;if(b.t<=0||bkSolid(b.x,b.y,0)){b.dead=1;if(b.plasma)bkPlasmaBoom(b.x,b.y);else BK.FX.push({k:'p',x:b.x,y:b.y,vx:0,vy:0,t:.15,c:b.mine?'#ffd060':'#ff6a3a'});
      if(b.mine)for(const k of BK.K)if(k.k==='struct'&&b.x>k.x-2&&b.x<k.x+k.w+2&&b.y>k.y-2&&b.y<k.y+k.h+2&&k.hp>0){k.fl=.1}continue}
    if(b.mine){for(const e of BK.E){if(!e.alive||e.k==='pick'||e.k==='deb')continue;const rr=(e.r||8)+3;if(Math.abs(e.x-b.x)<rr&&Math.abs(e.y-b.y)<rr&&Math.hypot(e.x-b.x,e.y-b.y)<rr){b.dead=1;bkSnd('hit');bkDamage(e,b.dmg,b);break}}}
    else if(Math.hypot(P.x-b.x,P.y-b.y)<P.r+(b.r||3)){b.dead=1;if(b.plasma)bkPlasmaBoom(b.x,b.y);else bkHurt(b.dmg)}}
  BK.B=BK.B.filter(b=>!b.dead);
  // obiekty
  for(const e of BK.E){if(!e.alive)continue;if(e.fl>0)e.fl-=dt;
    if(e.k==='pick'){if(Math.hypot(P.x-e.x,P.y-e.y)<14)bkPick(e);continue}
    if(e.k==='deb'){e.t-=dt;if(e.t<=0)e.alive=false;continue}
    if(e.k==='valve'){if(e.cd>0)e.cd-=dt;continue}
    bkAI(e,dt)}
  BK.E=BK.E.filter(e=>e.alive||e===BK.boss||e.k==='sensor');
  // zasady sal
  bkRules(dt);
  // kamera
  const vw=BK.W,vh=BK.H;BK.cam.x+=(Math.max(0,Math.min(BRW*BT-vw,P.x-vw/2))-BK.cam.x)*.12;BK.cam.y+=(Math.max(-8,Math.min(BRH*BT-vh,P.y-vh/2))-BK.cam.y)*.12}
function bkBoom(x,y){bkSnd('boom');BK.shake=Math.max(BK.shake,9);BK.FX.push({k:'boom',x,y,t:.5});for(let i=0;i<16;i++)BK.FX.push({k:'p',x,y,vx:bkRnd(-140,140),vy:bkRnd(-140,140),t:bkRnd(.3,.7),c:i%2?'#ff8a3a':'#5a4a3a'});
  for(const e of BK.E)if(e.alive&&e.k!=='pick'&&e.k!=='valve'&&Math.hypot(e.x-x,e.y-y)<52+(e.r||0)){if(e.k==='uksm'&&e.under){e.under=false;e.stun=2.5;e.st='walk';e.t=6;bkMsg('Granat wykopał UKSM!',110);e.hp-=12}else if(e.k!=='uksm'||!e.hidden)bkDamage(e,22)}
  if(BK.room===2&&!BK.R.free){let h=0;for(const k of BK.K)if(k.k==='struct'&&k.hp>0&&x>k.x-40&&x<k.x+k.w+40&&y>k.y-40&&y<k.y+k.h+40){k.hit++;h++;k.fl=.2;if(k.hit>=2){k.hp=0;k.solid=false}}
    if(h){BK.R.hits+=h;bkMsg(`Zabudowania: ${Math.min(10,BK.R.hits)}/10 trafień`,90);if(BK.R.hits>=10)bkUksmFree()}}
  if(Math.hypot(BK.P.x-x,BK.P.y-y)<40)bkHurt(10)}
function bkPlasmaBoom(x,y){bkSnd('plasma');BK.FX.push({k:'boom',x,y,t:.45,c:'#7a8aff'});if(Math.hypot(BK.P.x-x,BK.P.y-y)<44)bkHurt(15)}
function bkUksmFree(){const R=BK.R,B=BK.boss;R.free=true;for(const k of BK.K)if(k.k==='struct'){k.hp=0;k.solid=false}B.hidden=false;B.st='walk';B.t=3;BK.shake=14;bkSnd('boss');bkMsg('UKSM WYRWAŁ SIĘ Z KRYJÓWKI! Zniszcz wiertła.',200)}
function bkAI(e,dt){const P=BK.P,d=Math.hypot(P.x-e.x,P.y-e.y),ax=(P.x-e.x)/(d||1),ay=(P.y-e.y)/(d||1);e.t+=dt;
  const chase=(sp)=>{const ox=e.x,oy=e.y;bkMove(e,ax*sp*dt,ay*sp*dt);if(Math.hypot(e.x-ox,e.y-oy)<sp*dt*.3){bkMove(e,-ay*sp*dt,ax*sp*dt)}};
  const touch=(dmg)=>{if(d<P.r+e.r+1){e.cdT=(e.cdT||0)-dt;if(e.cdT<=0){e.cdT=.7;bkHurt(dmg,ax*160,ay*160)}}};
  switch(e.k){
    case'rat':chase(e.sp*(1+.2*Math.sin(e.t*5+e.ph)));touch(e.dmg);break;
    case'turbo':{const zig=Math.sin(e.t*9)*.9;const sp=e.sp;bkMove(e,(ax-ay*zig)*sp*dt,(ay+ax*zig)*sp*dt);touch(e.dmg);if(BK.t%3===0)BK.FX.push({k:'p',x:e.x,y:e.y,vx:0,vy:0,t:.3,c:'#ff8a2a'});break}
    case'kret':chase(e.sp);touch(e.dmg);break;
    case'mole':{if(!e.up){e.ut=(e.ut||0)+dt;if(e.ut>1.2)e.up=1;break}chase(e.sp);touch(e.dmg);break}
    case'drone':{const dd=d>110?1:d<70?-1:0;bkMove(e,(ax*dd-ay*.6*Math.sign(Math.sin(e.ph)))*e.sp*dt,(ay*dd+ax*.6*Math.sign(Math.sin(e.ph)))*e.sp*dt);e.ph+=dt*.4;e.cd-=dt;
      if(e.cd<=0&&d<260&&bkLOS(e.x,e.y,P.x,P.y)){e.cd=bkRnd(1.4,2.2);BK.B.push({x:e.x,y:e.y,vx:ax*200,vy:ay*200,t:1.6,dmg:e.dmg,r:3});bkSnd('zap')}break}
    case'sensor':break;
    case'uts':bkUTS(e,dt,d,ax,ay,chase,touch);break;
    case'umd':bkUMD(e,dt,d,ax,ay);break;
    case'uksm':bkUKSM(e,dt,d,ax,ay,chase,touch);break;
    case'zpc':bkZPC(e,dt,d,ax,ay);break;
    case'mound':{e.cd-=dt;if(e.cd<=0){e.cd=3;if(BK.E.filter(x=>x.alive&&x.k==='kret').length<10){bkSpawn('kret',e.x,e.y+6)}}break}}}
function bkUTS(e,dt,d,ax,ay,chase,touch){const low=e.hp<=e.max*.3;
  if(e.st==='walk'){chase(low?78:62);touch(10);e.face=Math.atan2(ay,ax);e.drool-=dt;if(e.drool<=0){e.st='drool';e.t=0;bkMsg('UTS się ślini…',60)}
    if(low){e.tail-=dt;if(e.tail<=0){e.st='tail';e.t=0}}}
  else if(e.st==='drool'){if(e.t>.6&&!e.did){e.did=1;bkSnd('acid');for(let i=0;i<4;i++){const a=e.face+bkRnd(-.5,.5),r=bkRnd(22,60);BK.Z.push({k:'venom',x:e.x+Math.cos(a)*r,y:e.y+Math.sin(a)*r,r:bkRnd(14,20),t:5,T:5,dmg:12})}}
    if(e.t>1.4){e.st='walk';e.did=0;e.drool=bkRnd(4.5,6.5)}}
  else if(e.st==='tail'){if(e.t>.8&&!e.did){e.did=1;bkSnd('boss');BK.FX.push({k:'ring',x:e.x,y:e.y,r:20,R:80,t:.3,c:'#c8a060'});if(d<82)bkHurt(16,ax*420,ay*420)}if(e.t>1.2){e.st='walk';e.did=0;e.tail=bkRnd(4,6)}}}
function bkUMD(e,dt,d,ax,ay){const low=e.hp<=e.max*.33;e.ph+=dt;const tx=BRW*BT/2+Math.cos(e.ph*.4)*180,ty=BRH*BT/2+Math.sin(e.ph*.7)*90;e.x+=(tx-e.x)*dt*.8;e.y+=(ty-e.y)*dt*.8;
  e.shock-=dt;if(e.shock<=1.6&&!e.charge){e.charge=1;bkMsg('UMD ładuje porażenie — schowaj się za osłoną!',100);bkSnd('zap')}
  if(e.shock<=0){e.shock=15;e.charge=0;BK.FX.push({k:'shock',x:e.x,y:e.y,r:0,t:3.2,hit:false});bkSnd('zap')}
  e.cd-=dt;if(e.cd<=0){e.cd=low?1.4:1.1;if(bkLOS(e.x,e.y,BK.P.x,BK.P.y))for(const s of[-.15,0,.15]){const a=Math.atan2(ay,ax)+s;BK.B.push({x:e.x,y:e.y,vx:Math.cos(a)*220,vy:Math.sin(a)*220,t:1.6,dmg:6,r:3})}}
  if(low){if(!e.gun){e.gun=1;bkMsg('UMD wysuwa DZIAŁKO PLAZMOWE!',120);bkSnd('boss')}e.pl-=dt;if(e.pl<=0){e.pl=2.5;const a=Math.atan2(ay,ax);BK.B.push({plasma:1,x:e.x,y:e.y,vx:Math.cos(a)*150,vy:Math.sin(a)*150,t:3,dmg:15,r:7});bkSnd('plasma')}}}
function bkUKSM(e,dt,d,ax,ay,chase,touch){const R=BK.R;if(e.stun>0){e.stun-=dt;return}
  if(e.hidden){e.swingT-=dt;if(e.swingT<=.7&&!e.tel){e.tel=1}if(e.swingT<=0){e.swingT=4;e.tel=0;bkSnd('drill');BK.FX.push({k:'ring',x:e.x,y:e.y,r:30,R:96,t:.35,c:'#c8c8c8'});if(d<96)bkHurt(12,ax*300,ay*300)}return}
  const armed=e.drills[0]>0||e.drills[1]>0;
  if(e.under){e.ut-=dt;const sp=55;e.x+=ax*sp*dt;e.y+=ay*sp*dt;if(BK.t%5===0)BK.FX.push({k:'p',x:e.x+bkRnd(-8,8),y:e.y+bkRnd(-8,8),vx:0,vy:0,t:.8,c:'#5a4030'});
    if(e.ut<=0){e.under=false;e.st='walk';e.t=0;bkSnd('boss');BK.FX.push({k:'ring',x:e.x,y:e.y,r:10,R:60,t:.4,c:'#8a6a3a'});if(d<56)bkHurt(18,ax*360,ay*360)}return}
  chase(armed?50:64);touch(armed?12:9);
  if(armed){e.swingT-=dt;if(e.swingT<=0){e.swingT=2.8;bkSnd('drill');BK.FX.push({k:'ring',x:e.x,y:e.y,r:22,R:70,t:.3,c:'#d8d8d8'});if(d<72)bkHurt(12,ax*300,ay*300)}}
  else{if(!e.bare){e.bare=1;e.st='walk';e.t=0;e.dig=6;bkMsg('UKSM bez wierteł — teraz bije się o życie (150 PŻ)!',150)}e.dig-=dt;if(e.dig<=0){e.dig=bkRnd(7,10);e.under=true;e.ut=5;bkMsg('UKSM się zakopał! Granat w kopiec go wykopie.',140);bkSnd('drill');
      if(BK.P.gren<1)BK.E.push({k:'pick',pk:'gren',x:BK.P.x+bkRnd(-60,60),y:BK.P.y+bkRnd(-60,60),r:7,alive:true})}
    if(e.hp<=e.max*.3&&!R.mounds){R.mounds=1;bkMsg('Kopce kreta! Zniszcz je, zanim zaleją salę małymi kretami.',160);for(const[x,y]of[[10,10],[33,10],[22,22]])BK.E.push({k:'mound',x:x*BT,y:y*BT,r:12,hp:20,max:20,alive:true,cd:1})}}}
function bkZPC(e,dt,d,ax,ay){const P=BK.P,low=e.hp<=e.max*.3;e.face=Math.atan2(ay,ax);
  if(low&&!e.fury){e.fury=true;bkMsg('WRZĄCA FURIA CIEPŁEGO! Chmury radioaktywne — szukaj płynu Lugola!',220);bkSnd('boss');BK.shake=12;for(let i=0;i<4;i++)BK.Z.push({k:'cloud',drift:1,x:bkRnd(100,BRW*BT-100),y:bkRnd(80,BRH*BT-80),vx:bkRnd(-30,30),vy:bkRnd(-20,20),r:58,t:9999,T:9999})}
  if(e.fury){BK.R.lugT-=dt;if(BK.R.lugT<=0){BK.R.lugT=7;if(BK.E.filter(x=>x.alive&&x.pk==='lugol').length<2)BK.E.push({k:'pick',pk:'lugol',x:bkRnd(60,BRW*BT-60),y:bkRnd(60,BRH*BT-60),r:7,alive:true})}}
  const sp=e.fury?70:52;
  if(e.st==='walk'){const want=d>150?1:d<90?-1:0;bkMove(e,(ax*want+(-ay)*.5)*sp*dt,(ay*want+ax*.5)*sp*dt);
    e.cd=(e.cd||1)-dt;if(e.cd<=0){e.cd=e.fury?.9:1.4;BK.B.push({x:e.x,y:e.y,vx:ax*190,vy:ay*190,t:2,dmg:7,r:4,ember:1})}
    e.pissT-=dt;if(e.pissT<=0){e.st='piss';e.t=0;bkMsg('CIEPŁA FURIA — Porucznik leje kwasem!',90)}
    e.armT-=dt;if(e.armT<=0){e.st='arm';e.t=0;e.armA=e.face;e.armL=0;bkSnd('drill')}}
  else if(e.st==='piss'){if(e.t>.5&&!e.did){e.did=1;bkSnd('acid');const n=e.fury?8:6;for(let i=0;i<n;i++){const a=e.face+(i-(n-1)/2)*.28,r=40+i%3*30;BK.Z.push({k:'acid',x:e.x+Math.cos(a)*r,y:e.y+Math.sin(a)*r,r:16,t:6,T:6,dmg:14})}}if(e.t>1.3){e.st='walk';e.did=0;e.pissT=e.fury?bkRnd(4,6):bkRnd(6,8)}}
  else if(e.st==='arm'){const tel=.75;if(e.t<tel){e.armA+=Math.sign(Math.atan2(Math.sin(e.face-e.armA),Math.cos(e.face-e.armA)))*Math.min(Math.abs(Math.atan2(Math.sin(e.face-e.armA),Math.cos(e.face-e.armA))),dt*1.2)}
    else{const k=Math.min(1,(e.t-tel)/.25);let L=0;for(;L<280*k;L+=6){if(bkSolid(e.x+Math.cos(e.armA)*L,e.y+Math.sin(e.armA)*L,0))break}e.armL=L;
      if(!e.hitArm){const px=P.x-e.x,py=P.y-e.y,along=px*Math.cos(e.armA)+py*Math.sin(e.armA),perp=Math.abs(-px*Math.sin(e.armA)+py*Math.cos(e.armA));if(along>0&&along<e.armL&&perp<12){e.hitArm=1;bkHurt(16,Math.cos(e.armA)*380,Math.sin(e.armA)*380)}}}
    if(e.t>1.5){e.st='walk';e.hitArm=0;e.armL=0;e.armT=e.fury?bkRnd(3.5,5):bkRnd(5,7)}}}
function bkRules(dt){const R=BK.R,P=BK.P;
  if(BK.room===0){
    if(R.teeth<5){R.spawnT-=dt;if(R.spawnT<=0&&BK.E.filter(e=>e.alive&&e.k==='rat').length<9){R.spawnT=bkRnd(.6,1.2);const n=R.nests[(Math.random()*4)|0];bkSpawn('rat',n.x,n.y)}}
    if(R.toothOut){const d=Math.hypot(P.x-R.toothOut.x,P.y-R.toothOut.y);if(d<14){P.tooth=true;R.toothOut=null;bkSnd('pick')}}
    if(R.lock>0){R.lock-=dt;const L=R.locker;if(P.tooth&&P.x>L.x-10&&P.x<L.x+L.w+10&&P.y<L.y+L.h+18){P.tooth=false;R.teeth++;R.lock=0;bkSnd('tooth');bkMsg(`Złoty ząb w szafce: ${R.teeth}/5`,120);
        if(R.teeth>=5){for(const e of BK.E)if(e.k==='rat')e.alive=false;const B={k:'uts',x:22*BT,y:6*BT,r:16,hp:80,max:80,alive:true,st:'walk',t:0,drool:4,tail:3,face:0};BK.E.push(B);BK.boss=B;bkSnd('boss');BK.shake=12;bkMsg('Z szafki wyłazi UTS — ULTRA TURBO SZCZUR!',200)}}
      if(R.lock<=0&&(P.tooth||R.toothOut)){P.tooth=false;R.toothOut=null;bkMsg('Szafka się zatrzasnęła — ząb przepadł. Jeszcze raz!',120)}}
    BK.obj=BK.boss&&BK.boss.alive?'Pokonaj UTS':BK.boss?'Zbierz łup i idź na wschód →':R.lock>0?`Zanieś złoty ząb do szafki! ${Math.ceil(R.lock)} s`:R.turbo?'Zabij TURBOSZCZURA':`Szczury: ${R.kills}/10 · złote zęby ${R.teeth}/5`}
  if(BK.room===1){if(R.shT>0)R.shT-=dt;
    const alive=R.sens.filter(s=>s.alive).length;
    if(alive){R.spawnT-=dt;if(R.spawnT<=0&&BK.E.filter(e=>e.alive&&e.k==='drone').length<6){R.spawnT=bkRnd(1,1.8);const side=Math.random()<.5;bkSpawn('drone',side?2*BT:(BRW-2)*BT,bkRnd(4,BRH-4)*BT)}}
    else if(!BK.boss){for(const e of BK.E)if(e.k==='drone')e.alive=false;const B={k:'umd',x:22*BT,y:6*BT,r:17,hp:160,max:160,alive:true,ph:0,shock:8,cd:2,pl:2.5};BK.E.push(B);BK.boss=B;bkSnd('boss');BK.shake=10;bkMsg('Sensory padły. Nadlatuje UMD — mini boss!',200)}
    BK.obj=BK.boss&&BK.boss.alive?'Pokonaj UMD — chowaj się za osłonami przed porażeniem':BK.boss?'Idź na wschód →':R.shT>0?`OSŁONY W DÓŁ! Strzelaj w sensory: ${Math.ceil(R.shT)} s`:`Drony: ${R.kills}/10 · sensory ${alive}/2`}
  if(BK.room===2){const B=BK.boss;
    if(!B||B.alive){R.spawnT-=dt;const mx=R.free?3:6;if(R.spawnT<=0&&BK.E.filter(e=>e.alive&&e.k==='mole').length<mx){R.spawnT=bkRnd(1.2,2.2);let x,y,g=0;do{x=bkRnd(3,BRW-3)*BT;y=bkRnd(3,BRH-3)*BT;g++}while((bkSolid(x,y,8)||Math.hypot(x-P.x,y-P.y)<90)&&g<20);bkSpawn('mole',x,y)}}
    BK.obj=!R.free?`Kretoszczury ${R.kills}/10 → granaty · zabudowania ${Math.min(10,R.hits)}/10 · granaty: ${P.gren} (G)`:B.alive?(B.drills[0]>0||B.drills[1]>0?'Zniszcz wiertła UKSM · zawory pary przy ścianach parzą!':B.under?'UKSM pod ziemią — granat w kopiec!':'Dobij UKSM · zawory pary parzą go podwójnie'):'Idź na wschód →'}
  if(BK.room===3){BK.obj=BK.boss.alive?(BK.boss.fury?'Wrząca furia! Płyn Lugola leczy promieniowanie':'Pokonaj Złego Porucznika Ciepłego'):'Zwycięstwo!'}
  // fala porażenia UMD
  for(const f of BK.FX)if(f.k==='shock'){const r=(3.2-f.t)*300;f.r=r;const d=Math.hypot(P.x-f.x,P.y-f.y);if(!f.hit&&r>=d){f.hit=true;if(bkLOS(f.x,f.y,P.x,P.y))bkHurt(20),P.stun=.5;else bkMsg('Osłona zatrzymała porażenie!',60)}}}
/* ---------- rysowanie ---------- */
function bkDraw(){const c=BK.c;if(!c)return;const W=BK.W,H=BK.H,t=BK.t;c.fillStyle='#050403';c.fillRect(0,0,W,H);
  if(BK.st==='intro'){bkIntro(c);return}
  const sx=(Math.random()-.5)*BK.shake,sy=(Math.random()-.5)*BK.shake;c.save();c.translate(Math.round(-BK.cam.x+sx),Math.round(-BK.cam.y+sy));
  c.drawImage(BK.tex.base,0,0);
  // woda kanałów — połysk
  if(BK.room===0){c.fillStyle='rgba(140,200,90,.12)';for(let i=0;i<30;i++){const x=(i*97+t*.6)%(BRW*BT),y=(i%2?8.5:18.5)*BT+Math.sin(t*.05+i)*6;c.fillRect(x,y,8,1)}}
  // strefy
  for(const z of BK.Z){const a=Math.min(1,z.t/1)*(z.k==='cloud'?.55:.75);c.save();c.globalAlpha=a;
    if(z.k==='cloud'){const g=c.createRadialGradient(z.x,z.y,4,z.x,z.y,z.r);g.addColorStop(0,'rgba(170,255,90,.55)');g.addColorStop(1,'rgba(90,180,40,0)');c.fillStyle=g;c.beginPath();c.arc(z.x,z.y,z.r,0,7);c.fill();c.fillStyle='#d0ff90';for(let k=0;k<5;k++)c.fillRect(z.x+Math.sin(t*.07+k*2)*z.r*.6,z.y+Math.cos(t*.05+k*3)*z.r*.5,2,2)}
    else{c.fillStyle=z.k==='acid'?'#c8e020':'#6ab030';c.beginPath();c.ellipse(z.x,z.y,z.r,z.r*.7,0,0,7);c.fill();c.fillStyle=z.k==='acid'?'#f0ff70':'#a8f060';c.beginPath();c.ellipse(z.x-z.r*.3,z.y-z.r*.2,z.r*.35,z.r*.2,0,0,7);c.fill();
      if(t%20===0)BK.FX.push({k:'p',x:z.x+bkRnd(-z.r/2,z.r/2),y:z.y,vx:0,vy:-14,t:.6,c:z.k==='acid'?'#e8ff60':'#9ae050'})}c.restore()}
  // szafka (sala 1)
  if(BK.room===0){const L=BK.R.locker,open=BK.R.lock>0;c.fillStyle='#3a4a3a';c.fillRect(L.x,L.y-6,L.w,L.h+6);c.fillStyle=open?'#1a1410':'#4a5a48';c.fillRect(L.x+2,L.y-4,L.w-4,L.h+2);c.fillStyle='#d8b030';c.fillRect(L.x+L.w/2-1,L.y,2,4);
    if(open){const k=.5+.5*Math.sin(t*.3);c.fillStyle=`rgba(255,210,60,${.3+.3*k})`;c.fillRect(L.x-4,L.y-8,L.w+8,L.h+12);bkTxt(c,Math.ceil(BK.R.lock)+'',L.x+L.w/2,L.y+L.h+14,'#ffd040',12)}
    for(const n of BK.R.nests){c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.arc(n.x,n.y,10,0,7);c.fill()}
    if(BK.R.toothOut){const z=BK.R.toothOut;c.fillStyle='#ffd040';c.beginPath();c.moveTo(z.x-4,z.y-5);c.lineTo(z.x+4,z.y-5);c.lineTo(z.x+3,z.y+2);c.lineTo(z.x+1,z.y+6);c.lineTo(z.x,z.y+1);c.lineTo(z.x-1,z.y+6);c.lineTo(z.x-3,z.y+2);c.fill();c.strokeStyle=`rgba(255,230,120,${.5+.5*Math.sin(t*.4)})`;c.beginPath();c.arc(z.x,z.y,10,0,7);c.stroke()}}
  // osłony, zabudowania, kotły
  for(const k of BK.K){if(k.k==='cover'){c.fillStyle='#4a525a';c.fillRect(k.x,k.y-6,k.w,k.h+6);c.fillStyle='#6a747c';c.fillRect(k.x,k.y-6,k.w,4);for(let i=0;i<k.w;i+=8){c.fillStyle=(i/8)%2?'#d8a030':'#1a1a1a';c.fillRect(k.x+i,k.y+k.h-4,8,3)}}
    else if(k.k==='struct'){if(k.hp<=0){c.fillStyle='#3a2e22';for(let i=0;i<6;i++)c.fillRect(k.x+((i*7)%k.w),k.y+((i*5)%k.h),5,3);continue}c.fillStyle=k.fl>0?'#fff':'#5a5048';c.fillRect(k.x,k.y-8,k.w,k.h+8);c.fillStyle='#7a6e60';c.fillRect(k.x,k.y-8,k.w,4);c.strokeStyle='#2a2018';c.strokeRect(k.x+.5,k.y-7.5,k.w-1,k.h+7);if(k.hit){c.strokeStyle='#1a1410';c.beginPath();c.moveTo(k.x+4,k.y-6);c.lineTo(k.x+k.w/2,k.y+k.h/2);c.lineTo(k.x+k.w-3,k.y+k.h-2);c.stroke()}}
    else if(k.k==='boiler'){c.fillStyle='#6a2e16';c.beginPath();c.ellipse(k.x+12,k.y+12,13,13,0,0,7);c.fill();c.fillStyle='#8a4a26';c.beginPath();c.ellipse(k.x+12,k.y+8,11,8,0,0,7);c.fill();const g=c.createRadialGradient(k.x+12,k.y+12,2,k.x+12,k.y+12,40);g.addColorStop(0,`rgba(255,120,30,${.25+.1*Math.sin(t*.1+k.x)})`);g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(k.x-30,k.y-30,84,84);c.fillStyle='#ffb040';c.fillRect(k.x+8,k.y+14,8,3)}}
  // obiekty (sortowane po y)
  const ents=BK.E.filter(e=>e.alive||e.k==='sensor').sort((a,b)=>a.y-b.y);
  for(const e of ents)bkDrawE(c,e);
  bkDrawP(c);
  // pociski
  for(const b of BK.B){if(b.gren){const k=Math.min(1,b.t/b.T),h=Math.sin(k*Math.PI)*40;c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.ellipse(b.x,b.y,4,2,0,0,7);c.fill();c.fillStyle='#3a4a2a';c.beginPath();c.arc(b.x,b.y-h,4,0,7);c.fill();c.fillStyle='#ff5a2a';c.fillRect(b.x-1,b.y-h-5,2,2);continue}
    c.save();c.globalCompositeOperation='lighter';if(b.plasma){const g=c.createRadialGradient(b.x,b.y,1,b.x,b.y,14);g.addColorStop(0,'rgba(200,210,255,1)');g.addColorStop(1,'rgba(80,90,255,0)');c.fillStyle=g;c.fillRect(b.x-14,b.y-14,28,28)}
      else{c.fillStyle=b.mine?'#ffe080':b.ember?'#ff8a3a':'#ff4a3a';c.beginPath();c.arc(b.x,b.y,b.r||2,0,7);c.fill();c.globalAlpha=.4;c.beginPath();c.arc(b.x,b.y,(b.r||2)*2.6,0,7);c.fill()}c.restore()}
  // efekty
  for(const f of BK.FX){if(f.k==='p'){c.fillStyle=f.c;c.fillRect(f.x-1,f.y-1,2,2)}else if(f.k==='txt')bkTxt(c,f.s,f.x,f.y,f.c,10);
    else if(f.k==='ring'){const k=1-f.t/(f.T||(f.T=f.t));c.strokeStyle=f.c;c.lineWidth=3*(1-k)+1;c.globalAlpha=1-k;c.beginPath();c.arc(f.x,f.y,f.r+(f.R-f.r)*k,0,7);c.stroke();c.globalAlpha=1}
    else if(f.k==='boom'){const k=1-f.t/.5;c.save();c.globalCompositeOperation='lighter';const g=c.createRadialGradient(f.x,f.y,2,f.x,f.y,50);g.addColorStop(0,f.c||'rgba(255,220,120,.95)');g.addColorStop(.4,f.c?'rgba(90,110,255,.6)':'rgba(255,120,40,.6)');g.addColorStop(1,'rgba(0,0,0,0)');c.globalAlpha=1-k;c.fillStyle=g;c.beginPath();c.arc(f.x,f.y,50*(.5+k),0,7);c.fill();c.restore()}
    else if(f.k==='shock'){c.save();c.strokeStyle=`rgba(140,220,255,${.4+.4*Math.random()})`;c.lineWidth=4;c.beginPath();for(let a=0;a<6.3;a+=.12){const rr=f.r+Math.random()*6;c.lineTo(f.x+Math.cos(a)*rr,f.y+Math.sin(a)*rr)}c.closePath();c.stroke();c.restore()}
    else if(f.k==='steam'){for(let i=0;i<8;i++){c.fillStyle=`rgba(230,230,230,${f.t*.4})`;c.beginPath();c.arc(f.x+Math.sin(i+t*.2)*20*(1.2-f.t),f.y+Math.cos(i*2)*20*(1.2-f.t),10+i,0,7);c.fill()}}}
  c.drawImage(BK.tex.top,0,0);
  c.restore();
  // światło: winieta + latarka
  const P=BK.P,px=P.x-BK.cam.x,py=P.y-BK.cam.y;const g=c.createRadialGradient(px,py,40,px,py,Math.max(W,H)*.75);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,BK.room===3?'rgba(20,4,0,.72)':'rgba(0,0,0,.78)');c.fillStyle=g;c.fillRect(0,0,W,H);
  if(BK.room===3){c.fillStyle=`rgba(255,90,20,${.05+.03*Math.sin(t*.05)})`;c.fillRect(0,0,W,H)}
  if(P.rad>0&&BK.room===3){c.fillStyle=`rgba(120,255,60,${P.rad/100*.25})`;c.fillRect(0,0,W,H)}
  if(BSH.act>0){c.strokeStyle='rgba(120,220,255,.35)';c.lineWidth=6;c.strokeRect(3,3,W-6,H-6)}
  bkHud(c);
  if(BK.st==='menu')bkScreen(c,['PAUZA','',`Poziom ${BK.room+1}/4 — ${BK_ROOMS[BK.room].name}`,'Postęp zapisuje się na początku każdego poziomu.','','[Enter] / ☰ — gramy dalej','[Q] — odejdź od automatu'],'#eaa23a');
  if(BK.st==='dead')bkScreen(c,['PADŁEŚ','','Bunkier Ciepłego wygrał tę rundę.',`Następna gra zacznie się od poziomu ${BK.room+1}/4.`,'',BK.t>60?'— kliknij / Spacja —':''],'#ff6a4a');
  if(BK.st==='win')bkScreen(c,['KONIEC GRY — WYGRANA!','','Zły Porucznik Ciepły leży w kałuży własnego kwasu.',...(BK.reward||[]),'',BK.t>90?'— kliknij / Spacja: koniec gry —':''],'#8ae070')}
function bkTxt(c,s,x,y,col,sz=10,al='center'){c.font=`bold ${sz}px "IBM Plex Mono", monospace`;c.textAlign=al;c.textBaseline='middle';c.fillStyle='rgba(0,0,0,.75)';c.fillText(s,x+1,y+1);c.fillStyle=col;c.fillText(s,x,y)}
function bkBar(c,x,y,w,h,v,col,bg='#2a1a10'){c.fillStyle=bg;c.fillRect(x,y,w,h);c.fillStyle=col;c.fillRect(x,y,w*Math.max(0,Math.min(1,v)),h);c.strokeStyle='rgba(0,0,0,.6)';c.strokeRect(x+.5,y+.5,w-1,h-1)}
function bkHud(c){const W=BK.W,H=BK.H,P=BK.P;c.fillStyle='rgba(12,8,6,.78)';c.fillRect(0,0,W,22);
  bkTxt(c,'PŻ',12,11,'#ff8a6a',10);bkBar(c,24,6,110,10,BK.hp/BK.mhp,BK.hp<BK.mhp*.3?'#ff4a3a':'#c84a3a');bkTxt(c,`${Math.max(0,Math.ceil(BK.hp))}/${BK.mhp}`,79,11,'#fff',9);
  bkTxt(c,`${BK.room+1}/4 · ${BK_ROOMS[BK.room].name}`,W/2,11,'#eaa23a',10);
  let x=W-58;const ic=(s,col)=>{c.font='bold 10px "IBM Plex Mono", monospace';const w=c.measureText(s).width;bkTxt(c,s,x-w/2,11,col,10);x-=w+12};
  if(Q.bc.t)ic(BSH.act>0?`🛡 ${Math.ceil(BSH.act)}s`:BSH.cd>0?`🛡 ${Math.ceil(BSH.cd)}s`:'🛡 F',BSH.act>0?'#7ad8ff':BSH.cd>0?'#6a7a88':'#7ad8ff');
  if(BK.room>=2||P.gren)ic(`💣 ${P.gren}`,'#d8b060');if(P.tooth)ic('🦷 ZĄB','#ffd040');
  if(BK.room===3&&(P.rad>0||BK.boss.fury)){bkTxt(c,'RAD',150,11,'#a8ff60',9);bkBar(c,166,6,60,10,P.rad/100,P.radImm>0?'#c8a0e0':'#8ae040','#1a2a10')}
  c.fillStyle='rgba(12,8,6,.6)';c.fillRect(0,22,W,16);bkTxt(c,BK.obj||'',W/2,30,'#e8d8c0',9);
  const B=BK.boss;if(B&&B.alive&&!B.hidden){const nm={uts:'UTS · ULTRA TURBO SZCZUR',umd:'UMD · ULTRA MEGA DRON',uksm:'UKSM · ULTRA KRETOSZCZUR MECHANICZNY',zpc:'ZPĆ · ZŁY PORUCZNIK CIEPŁY'}[B.k];
    bkTxt(c,nm,W/2,H-34,'#ff8a5a',10);bkBar(c,W/2-140,H-26,280,9,B.hp/B.max,'#d83a2a');
    if(B.k==='uksm'&&(B.drills[0]>0||B.drills[1]>0)){bkBar(c,W/2-140,H-14,136,6,B.drills[0]/100,'#c8c8c8');bkBar(c,W/2+4,H-14,136,6,B.drills[1]/100,'#c8c8c8')}}
  if(BK.room===1&&!BK.boss)BK.R.sens.forEach((s,i)=>{if(s.alive){bkBar(c,W/2-140+i*150,H-14,130,6,s.hp/s.max,bkShieldsDown()?'#7ad8ff':'#4a5a68')}});
  if(BK.msgT>0){c.globalAlpha=Math.min(1,BK.msgT/30);bkTxt(c,BK.msg,W/2,62,'#ffe0a0',12);c.globalAlpha=1}
  if(!BK.touch&&BK.mouse.on){const mx=BK.mouse.x,my=BK.mouse.y;c.strokeStyle='#ffd060';c.lineWidth=1;c.beginPath();c.arc(mx,my,5,0,7);c.moveTo(mx-9,my);c.lineTo(mx-3,my);c.moveTo(mx+3,my);c.lineTo(mx+9,my);c.moveTo(mx,my-9);c.lineTo(mx,my-3);c.moveTo(mx,my+3);c.lineTo(mx,my+9);c.stroke()}}
function bkScreen(c,lines,col){const W=BK.W,H=BK.H;c.fillStyle='rgba(8,5,3,.82)';c.fillRect(40,H/2-110,W-80,220);c.strokeStyle=col;c.strokeRect(40.5,H/2-109.5,W-81,219);lines.forEach((s,i)=>bkTxt(c,s,W/2,H/2-88+i*22,i===0?col:'#e8d8c0',i===0?16:10))}
function bkIntro(c){const W=BK.W,H=BK.H,t=BK.t;const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1a0c06');g.addColorStop(1,'#3a1a0a');c.fillStyle=g;c.fillRect(0,0,W,H);
  for(let i=0;i<40;i++){c.fillStyle=`rgba(255,140,40,${.1+.1*Math.sin(t*.05+i)})`;c.fillRect((i*53+t*.3)%W,H-((i*37+t*.8)%H),2,2)}
  bkTxt(c,'AUTOMAT · WERSJA ARCADE',W/2,50,'#eaa23a',12);bkTxt(c,'BUNKIER CIEPŁEGO',W/2,80,'#ff8a3a',24);
  const L=['Pod Schronem OC-17 jest drugi bunkier. Nie ma go na żadnej mapie.','Zawiaduje nim Zły Porucznik Ciepły — dawny dyżurny ciepłowni,','który zamknął się na dole z kotłami, szczurami i maszynami.','Cztery poziomy. Cztery bestie. Na końcu on.',
    '',BK.touch?'Gałka: ruch · STRZAŁ: auto-cel · GRANAT · TARCZA':'WASD ruch · mysz cel · LPM/Spacja strzał · G granat · F tarcza · Esc menu',Q.bc&&Q.bc.room?`Kontynuujesz od poziomu ${Q.bc.room+1}/4`:'',t%60<40&&t>30?'— kliknij albo Spacja: START —':''];
  L.forEach((s,i)=>bkTxt(c,s,W/2,124+i*20,i>=5?'#eaa23a':'#e8d8c0',10))}
function bkDrawP(c){const P=BK.P,a=P.ang,w=Math.sin(P.walk)*2;c.save();c.translate(P.x,P.y);if(P.inv>0&&BK.t%6<3)c.globalAlpha=.5;
  c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(0,5,8,4,0,0,7);c.fill();
  const orange=wearing('rnKomb');c.rotate(a);c.fillStyle='#2a2a2a';c.fillRect(-4+w,-6,5,3);c.fillRect(-4-w,3,5,3);
  c.fillStyle=orange?'#e86a1a':'#5a4a36';c.beginPath();c.ellipse(-1,0,6,7,0,0,7);c.fill();c.fillStyle='#2a2a2a';c.fillRect(2,1,12,3);c.fillStyle='#4a3a2a';c.fillRect(3,-1,4,3);
  c.fillStyle=orange?'#f08a2a':'#c89a72';c.beginPath();c.arc(0,0,4,0,7);c.fill();c.fillStyle='#3a3a34';c.fillRect(1,-2,3,4);
  if(P.cd>.12){c.globalCompositeOperation='lighter';c.fillStyle='#ffd060';c.beginPath();c.arc(16,2,3,0,7);c.fill()}c.restore();
  if(BSH.act>0){c.strokeStyle=`rgba(120,220,255,${.5+.3*Math.sin(BK.t*.3)})`;c.lineWidth=2;c.beginPath();c.arc(P.x,P.y,12,0,7);c.stroke()}
  if(P.tooth){c.fillStyle='#ffd040';c.fillRect(P.x-2,P.y-16,4,5)}}
function bkDrawE(c,e){const t=BK.t,fl=e.fl>0;c.save();c.translate(e.x,e.y);
  const sh=(rx,ry)=>{c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(0,ry,rx,rx*.45,0,0,7);c.fill()};
  const ang=Math.atan2(BK.P.y-e.y,BK.P.x-e.x);
  switch(e.k){
    case'rat':case'turbo':case'kret':{sh(e.r+2,4);c.rotate(ang);const tb=e.k==='turbo',kr=e.k==='kret';c.strokeStyle=tb?'#ff7a3a':'#b88a7a';c.lineWidth=1.5;c.beginPath();c.moveTo(-e.r,0);c.quadraticCurveTo(-e.r-6,Math.sin(t*.4)*5,-e.r-11,Math.sin(t*.3)*3);c.stroke();
      c.fillStyle=fl?'#fff':tb?'#8a2a1a':kr?'#4a4038':'#5a4a40';c.beginPath();c.ellipse(0,0,e.r+1,e.r*.7,0,0,7);c.fill();c.fillStyle=tb?'#c8461a':kr?'#6a6058':'#6a5a50';c.beginPath();c.ellipse(e.r*.6,0,e.r*.55,e.r*.45,0,0,7);c.fill();
      c.fillStyle=tb?'#ffea60':'#ff3a2a';c.fillRect(e.r*.8,-2,2,1.5);c.fillRect(e.r*.8,1,2,1.5);if(tb){c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,120,30,.5)';c.beginPath();c.arc(-e.r,0,4+Math.random()*3,0,7);c.fill()}if(kr){c.fillStyle='#d8d8d8';c.fillRect(e.r*1.1,-1,4,2)}break}
    case'mole':{if(!e.up){c.fillStyle='#4a3626';c.beginPath();c.ellipse(0,0,10*Math.min(1,e.ut||0),6,0,0,7);c.fill();break}sh(10,5);c.rotate(ang);c.fillStyle=fl?'#fff':'#5a5e64';c.beginPath();c.ellipse(0,0,9,7,0,0,7);c.fill();c.fillStyle='#8a8e94';c.fillRect(-6,-5,10,2);c.fillStyle='#c8c8c8';c.beginPath();c.moveTo(9,-3);c.lineTo(15,0);c.lineTo(9,3);c.fill();c.fillStyle='#ff3a2a';c.fillRect(5,-3,2,2);c.fillRect(5,1,2,2);
      c.strokeStyle='#3a3e44';c.lineWidth=2;for(const s of[-1,1]){c.beginPath();c.moveTo(-2,s*6);c.lineTo(2+Math.sin(t*.5)*2,s*9);c.stroke()}break}
    case'drone':{sh(8,10);c.translate(0,-6+Math.sin(t*.15+e.ph)*2);c.fillStyle=fl?'#fff':'#4a545c';c.beginPath();c.arc(0,0,7,0,7);c.fill();c.fillStyle='#6a7680';c.beginPath();c.arc(0,-1,4,0,7);c.fill();c.fillStyle='#ff3a2a';c.fillRect(-1,1,2,2);
      c.strokeStyle='rgba(200,210,220,.6)';c.lineWidth=1;for(const[ox,oy]of[[-8,-6],[8,-6],[-8,6],[8,6]]){c.beginPath();c.ellipse(ox,oy,4,1.2,t*.6,0,7);c.stroke()}break}
    case'sensor':{if(!e.alive){c.fillStyle='#2a2e32';c.fillRect(-8,-4,16,8);c.fillStyle='#5a3a2a';for(let i=0;i<4;i++)c.fillRect(-8+i*5,-6,3,2);break}sh(12,6);c.fillStyle=fl?'#fff':'#3a444c';c.fillRect(-7,-18,14,22);c.fillStyle='#5a6a76';c.fillRect(-7,-18,14,3);
      c.fillStyle=`rgba(80,200,255,${.6+.4*Math.sin(t*.2)})`;c.fillRect(-3,-12,6,6);if(!bkShieldsDown()){c.strokeStyle='rgba(120,200,255,.7)';c.lineWidth=2;c.beginPath();c.arc(0,-7,15,0,7);c.stroke();c.fillStyle='rgba(120,200,255,.12)';c.fill()}break}
    case'valve':{c.fillStyle='#5a5a5a';c.fillRect(-4,-14,8,20);c.strokeStyle=e.cd>0?'#5a3a2a':'#c82a1a';c.lineWidth=3;c.beginPath();c.arc(0,-4,7,0,7);c.moveTo(-7,-4);c.lineTo(7,-4);c.moveTo(0,-11);c.lineTo(0,3);c.stroke();if(e.cd<=0&&t%40<20){c.fillStyle='rgba(255,255,255,.6)';c.fillRect(-1,-18,2,3)}break}
    case'pick':{const b=Math.sin(t*.1)*2;sh(6,5);c.translate(0,b-4);const col={gren:'#5a6a3a',lugol:'#8a5a2a',heal:'#c83a3a',ammo:'#c8a030',weapon:'#7a7a7a'}[e.pk];c.fillStyle='#1a1410';c.fillRect(-6,-6,12,12);c.fillStyle=col;c.fillRect(-5,-5,10,10);
      bkTxt(c,{gren:'G',lugol:'L',heal:'+',ammo:'≡',weapon:'⌐'}[e.pk],0,0,'#fff',9);c.strokeStyle=`rgba(255,230,150,${.4+.4*Math.sin(t*.2)})`;c.strokeRect(-8,-8,16,16);break}
    case'deb':{c.fillStyle='#8a8a8a';c.rotate(e.t);c.fillRect(-8,-2,16,4);break}
    case'mound':{c.fillStyle=fl?'#fff':'#5a4030';c.beginPath();c.ellipse(0,0,14,9,0,0,7);c.fill();c.fillStyle='#2a1a10';c.beginPath();c.ellipse(0,-1,5,3,0,0,7);c.fill();bkBar(c,-12,-16,24,3,e.hp/e.max,'#c8a070');break}
    case'uts':{sh(20,10);c.rotate(e.face||ang);const low=e.hp<=e.max*.3,sw=e.st==='tail'?Math.sin(e.t*12)*1.4:Math.sin(t*.15)*.4;
      c.strokeStyle=low?'#ff6a3a':'#c89a8a';c.lineWidth=4;c.beginPath();c.moveTo(-16,0);c.quadraticCurveTo(-30,sw*20,-44,sw*30);c.stroke();
      c.fillStyle=fl?'#fff':'#6a2a1a';c.beginPath();c.ellipse(0,0,20,13,0,0,7);c.fill();c.fillStyle='#8a3a20';c.fillRect(-12,-9,16,4);c.fillStyle='#c8c8c8';for(let i=0;i<3;i++)c.fillRect(-10+i*6,-12,3,3);
      c.fillStyle=fl?'#fff':'#7a3420';c.beginPath();c.ellipse(16,0,11,9,0,0,7);c.fill();c.fillStyle='#ffea60';c.fillRect(20,-5,3,3);c.fillRect(20,2,3,3);c.fillStyle='#e8e0c0';c.fillRect(26,-3,4,2);c.fillRect(26,1,4,2);
      if(e.st==='drool'){c.fillStyle='#8ae040';for(let i=0;i<3;i++)c.fillRect(27,-2+i*2,2,3+((t+i*5)%10))}break}
    case'umd':{sh(20,16);c.translate(0,-10+Math.sin(t*.08)*3);if(e.charge){c.save();c.globalCompositeOperation='lighter';c.strokeStyle=`rgba(140,220,255,${Math.random()})`;c.lineWidth=2;for(let i=0;i<5;i++){c.beginPath();c.moveTo(0,0);c.lineTo(bkRnd(-30,30),bkRnd(-30,30));c.stroke()}c.restore()}
      c.fillStyle=fl?'#fff':'#3a444c';c.beginPath();c.arc(0,0,17,0,7);c.fill();c.fillStyle='#5a6a76';c.beginPath();c.arc(0,-3,11,0,7);c.fill();c.fillStyle=e.hp<=e.max*.33?'#ff3a2a':'#3ac8ff';c.beginPath();c.arc(0,-2,5,0,7);c.fill();
      c.strokeStyle='rgba(200,210,220,.6)';c.lineWidth=1.5;for(const[ox,oy]of[[-18,-14],[18,-14],[-18,14],[18,14]]){c.beginPath();c.ellipse(ox,oy,8,2,t*.7,0,7);c.stroke()}
      if(e.gun){c.rotate(ang);c.fillStyle='#6a6aff';c.fillRect(8,-3,18,6);c.fillStyle='#c8c8ff';c.fillRect(24,-2,4,4)}break}
    case'uksm':{if(e.hidden){c.fillStyle='rgba(0,0,0,.5)';c.beginPath();c.arc(0,0,22,0,7);c.fill();if(e.tel||e.swingT<1.2){c.strokeStyle='rgba(255,80,40,.7)';c.beginPath();c.arc(0,0,96,0,7);c.stroke()}
        c.rotate(t*.05);c.fillStyle='#c8c8c8';for(const s of[-1,1]){c.beginPath();c.moveTo(s*22,-4);c.lineTo(s*44,0);c.lineTo(s*22,4);c.fill()}break}
      if(e.under){c.fillStyle='#5a4030';c.beginPath();c.ellipse(0,0,16,10,0,0,7);c.fill();c.fillStyle='#3a2a1a';c.beginPath();c.ellipse(0,-2,8,4,0,0,7);c.fill();c.strokeStyle='rgba(255,200,80,.6)';c.setLineDash([3,3]);c.beginPath();c.arc(0,0,24,0,7);c.stroke();c.setLineDash([]);break}
      sh(22,12);c.rotate(ang);if(e.stun>0){c.fillStyle='rgba(230,230,230,.4)';c.beginPath();c.arc(0,0,28,0,7);c.fill()}c.fillStyle=fl?'#fff':'#5a5e64';c.beginPath();c.ellipse(0,0,20,17,0,0,7);c.fill();c.fillStyle='#7a7e84';c.beginPath();c.ellipse(-3,0,12,11,0,0,7);c.fill();
      c.fillStyle='#ff3a2a';c.fillRect(12,-6,4,3);c.fillRect(12,3,4,3);c.fillStyle='#c8c8c8';c.beginPath();c.moveTo(18,-4);c.lineTo(28,0);c.lineTo(18,4);c.fill();
      const sw=Math.sin(t*.3)*.5;e.drills.forEach((v,i)=>{if(v<=0)return;const s=i?1:-1;c.save();c.translate(4,s*17);c.rotate(s*.3+sw*s);c.fillStyle='#4a4a4a';c.fillRect(0,-3,10,6);c.fillStyle='#d8d8d8';c.beginPath();c.moveTo(10,-6);c.lineTo(30,0);c.lineTo(10,6);c.fill();c.strokeStyle='#8a8a8a';for(let k=12;k<28;k+=4){c.beginPath();c.moveTo(k,-5+(k-10)*.27);c.lineTo(k+2,5-(k-10)*.27);c.stroke()}c.restore()});break}
    case'zpc':{sh(18,10);const fury=e.fury;if(fury){c.save();c.globalCompositeOperation='lighter';const g=c.createRadialGradient(0,0,4,0,0,40);g.addColorStop(0,'rgba(255,120,30,.5)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(-40,-40,80,80);c.restore()}
      if(e.st==='arm'){c.save();c.rotate(e.armA);if(e.t<.75){c.strokeStyle=`rgba(255,60,30,${.3+.5*Math.sin(t*.8)})`;c.setLineDash([6,4]);c.lineWidth=2;c.beginPath();c.moveTo(10,0);c.lineTo(280,0);c.stroke();c.setLineDash([])}
        else{c.fillStyle='#6a6a70';c.fillRect(8,-4,e.armL,8);for(let k=14;k<e.armL;k+=14){c.fillStyle='#3a3a40';c.fillRect(8+k,-5,3,10)}c.fillStyle='#d8d8d8';c.beginPath();c.moveTo(8+e.armL,-8);c.lineTo(20+e.armL,0);c.lineTo(8+e.armL,8);c.fill()}c.restore()}
      c.rotate(e.face||ang);c.fillStyle=fl?'#fff':'#4a5a3a';c.beginPath();c.ellipse(0,0,16,14,0,0,7);c.fill();c.fillStyle='#e86a1a';c.fillRect(-10,-12,6,24);c.fillStyle='#c8a030';c.fillRect(-2,-10,3,3);c.fillRect(-2,7,3,3);
      c.fillStyle='#6a6a70';c.fillRect(2,-18,10,6);c.fillRect(2,12,10,6);c.fillStyle='#d8b088';c.beginPath();c.arc(6,0,7,0,7);c.fill();c.fillStyle='#3a4a2a';c.beginPath();c.arc(4,0,7,Math.PI*.6,Math.PI*1.4);c.fill();c.fillStyle=fury?'#ff3a1a':'#2a1a10';c.fillRect(10,-3,2,2);c.fillRect(10,1,2,2);
      if(e.st==='piss'){c.fillStyle='#d8f030';for(let i=0;i<4;i++)c.fillRect(14+i*5,-1+Math.sin(t*.5+i)*2,3,2)}break}}
  c.restore();if(e.alive&&!e.hidden&&!e.under&&e!==BK.boss&&e.max&&e.hp<e.max&&e.k!=='sensor'&&e.k!=='mound')bkBar(c,e.x-8,e.y-e.r-8,16,2,e.hp/e.max,'#d84a3a')}
/* ---------- klawiatura ---------- */
const BK_KEYS={w:'up',W:'up',ArrowUp:'up',s:'down',S:'down',ArrowDown:'down',a:'left',A:'left',ArrowLeft:'left',d:'right',D:'right',ArrowRight:'right',' ':'fire'};
addEventListener('keydown',e=>{if(modalKind!=='bunk'||!BK.on)return;e.stopImmediatePropagation();if(e.target&&/^(INPUT|TEXTAREA)$/.test(e.target.tagName))return;e.preventDefault();
  if(e.key==='Escape'){BK.st=BK.st==='play'?'menu':BK.st==='menu'?'play':BK.st;return}
  if(BK.st!=='play'){if(e.key===' '||e.key==='Enter'){if(BK.st==='menu')BK.st='play';else bkClick()}if(BK.st==='menu'&&(e.key==='q'||e.key==='Q'))bkExit(false);return}
  const k=BK_KEYS[e.key];if(k)BK.keys[k]=true;if(e.key==='g'||e.key==='G')bkGren(false);if(e.key==='f'||e.key==='F')bkShield()},true);
addEventListener('keyup',e=>{if(modalKind!=='bunk')return;const k=BK_KEYS[e.key];if(k){BK.keys[k]=false;e.preventDefault();e.stopImmediatePropagation()}},true);
document.head.insertAdjacentHTML('beforeend',`<style>
#bkBox{position:fixed;inset:0;z-index:200;background:#050403;display:flex;align-items:center;justify-content:center;touch-action:none;user-select:none;-webkit-user-select:none;cursor:none}
#bkCv{image-rendering:pixelated;image-rendering:crisp-edges}#bkX{position:absolute;top:10px;right:12px;width:42px;height:42px;font:700 18px var(--f-mono,monospace);background:#2a1a10;color:#eaa23a;border:1px solid #6a4a2a;border-radius:6px;cursor:pointer}
#bkPad{position:fixed;left:0;right:0;bottom:0;display:flex;justify-content:space-between;align-items:flex-end;padding:12px 16px calc(12px + env(safe-area-inset-bottom));pointer-events:none}#bkPad[hidden]{display:none}
#bkJoy{width:130px;height:130px;border-radius:50%;background:rgba(58,40,26,.45);border:2px solid rgba(138,106,58,.7);position:relative;pointer-events:auto;touch-action:none}#bkJoy i{position:absolute;left:41px;top:41px;width:48px;height:48px;border-radius:50%;background:rgba(234,162,58,.8)}
#bkPad .r{display:flex;gap:10px;align-items:flex-end;pointer-events:auto}#bkPad .r button{width:72px;height:72px;border-radius:50%;font:700 11px var(--f-mono,monospace);background:rgba(58,40,26,.82);color:#ead8c8;border:2px solid #8a6a3a;touch-action:none}
#bkPad .r [data-b=fire]{width:92px;height:92px;background:rgba(120,40,20,.85)}#bkPad .r button.dn{background:#eaa23a;color:#1a140c}
#shdBtn{position:fixed;right:16px;bottom:170px;z-index:25;padding:9px 12px;font:700 12px var(--f-mono,monospace);background:#14303e;color:#bfeaff;border:1px solid #7ad8ff;border-radius:6px}#shdBtn[hidden]{display:none}#shdBtn.on{background:#3a8ab0;color:#fff}#shdBtn.cd{opacity:.6}
</style>`);

/* ---------- automat „Bunkier Ciepłego: Arcade” w świecie ---------- */
Object.assign(PROPDEF,{automatBC:{block:1}});
let ARC2_POS={x:52,y:22};
{const _bw=buildWorld;buildWorld=function(){const r=_bw.apply(this,arguments);try{for(const[x,y]of[[53,22],[52,22],[51,22],[53,23],[52,27],[51,27]]){const i=idx(x,y);if(!walls[i]&&!props[i]){props[i]=Object.assign({type:'automatBC',seed:78},PROPDEF.automatBC);ARC2_POS={x,y};break}}}catch(e){}return r}}
{const _dp=drawProp;drawProp=function(p,sx,sy,x,y,dim){if(!p||p.type!=='automatBC')return _dp.apply(this,arguments);_dp.call(this,Object.assign({},p,{type:'automat'}),sx,sy,x,y,dim);
  const c=PCTX||ctx;c.save();if(dim)c.globalAlpha=.45;c.fillStyle='#ff6a2a';c.save();c.translate(sx-11,sy-42);c.transform(1,.5,0,1,0,0);c.fillRect(0,0,15,5);c.fillStyle='#1a0c06';c.font='bold 4px monospace';c.textAlign='left';c.fillText('BUNK',1,4);c.restore();
  const k=.55+.35*Math.sin(TIME*4+1);c.fillStyle=`rgba(120,220,90,${k*.6})`;c.beginPath();c.moveTo(sx-9,sy-35);c.lineTo(sx+3,sy-29);c.lineTo(sx+3,sy-17);c.lineTo(sx-9,sy-23);c.closePath();c.fill();c.fillStyle='#ff5a2a';c.fillRect(sx-5,sy-28,3,3);c.fillStyle='#fff';c.fillRect(sx,sy-22,2,2);c.restore()}}
{const _bp=buildProp;buildProp=function(p){if(!p||p.type!=='automatBC')return _bp.apply(this,arguments);const a=arguments;a[0]=Object.assign({},p,{type:'automat'});const g=_bp.apply(this,a);
  try{mesh(box(.64,.18,.02),new THREE.MeshBasicMaterial({color:0xff6a2a}),0,1.62,.3,g);mesh(box(.46,.34,.02),new THREE.MeshBasicMaterial({color:0x5ab04a,transparent:true,opacity:.55}),0,1.15,.31,g).rotation.x=-.25}catch(e){}return g}}
{const _it=interactTile;interactTile=function(t,walk){const p=inb(t.x,t.y)&&props[idx(t.x,t.y)];if(p&&p.type==='automatBC'){approachAnd({x:t.x,y:t.y},()=>{
  if(state.mode!=='explore'){log('Nie teraz — trwa walka.','l-sys');return}bkOpen()});return}return _it.apply(this,arguments)}}
{const _h=updateHover;updateHover=function(){const r=_h.apply(this,arguments);try{if(hover&&hover.tile&&inb(hover.tile.x,hover.tile.y)){const p=props[idx(hover.tile.x,hover.tile.y)];
  if(p&&p.type==='automatBC'){const tip=$('#tip');if(tip&&!tip.hidden)tip.innerHTML=`<b>Automat „BUNKIER CIEPŁEGO: ARCADE”</b><br><span class="dim">Rajd w wersji 2D z góry${Q&&Q.bcArc?` · przejść: ${Q.bcArc}`:''} · E: zagraj</span>`}}}catch(e){}return r}}
