/* ================= v98: RAJD II — BUNKIER CIEPŁEGO w świecie gry (izometria + FPS) =================
   Osobna warstwa świata pod Schronem OC-17: 4 poziomy, własne podłogi, ściany, światło i sprzęt.
   Walka zwykłą bronią, granatami, unikiem i tarczą — jak wszędzie w grze. Imię CIEPŁY = start od razu w bunkrze.
   Online: gracze w bunkrze są razem; jeden (gospodarz rajdu) liczy fale i bossów, reszta widzi to samo. */
var BX={on:false,surf:null,layer:null,room:0,S:null,Z:[],I:[],n:0,fight:false,hpAdd:0,dead:null,leadId:null,leadT:0,t0:0,sendT:0,imm:0,ammoT:0,healT:0,tooth:false,msg:'',msgT:0,startT:0,last:0};
const BX_R=[{x:5,y:5,name:'Sala Szczurza'},{x:40,y:5,name:'Sala Dronów'},{x:5,y:35,name:'Kretowisko'},{x:40,y:35,name:'Kotłownia Ciepłego'}],BX_W=26,BX_H=20;
const bxO=()=>BX_R[BX.room],bxAt=(dx,dy)=>({x:bxO().x+dx,y:bxO().y+dy});
const BX_IN={x:2,y:10},BX_LIFT={x:24,y:10},BX_LOCK={x:13,y:0},BX_AMMO={x:3,y:6},BX_C={x:13,y:10};
const BX_SENS=[[8,10],[18,10]],BX_VAL=[[4,0],[21,0],[4,19],[21,19]],BX_NEST=[[1,1],[24,1],[1,18],[24,18]],BX_KOP=[[6,4],[20,4],[13,17]];
const BX_COV=[[6,5],[7,5],[18,5],[19,5],[6,14],[7,14],[18,14],[19,14],[12,8],[12,9],[14,11],[14,12],[4,9],[4,10],[22,8],[22,11]];
const BX_MUR=[];for(let y=-2;y<=2;y++)for(let x=-2;x<=2;x++)if(Math.max(Math.abs(x),Math.abs(y))===2)BX_MUR.push([13+x,10+y]);
Object.assign(PROPDEF,{bxOut:{block:1},bxLift:{},bxCov:{block:1},bxMur:{block:1},bxSzafka:{block:1},bxRack:{block:1,opaque:1},bxAmmo:{block:1},bxGrat:{}});
Object.assign(ITEMS,{
  bxArc:{name:'Wyładowanie bojowe',type:'weapon',ranged:true,energy:true,ap:4,dmg:[4,8],range:9,acc:8,noLoot:true},
  bxZar:{name:'Żar z kotła',type:'weapon',ranged:true,fire:true,ap:5,dmg:[6,11],range:9,acc:10,noLoot:true}});
Object.assign(ETYPE,{
  bxSzczur:{name:'Szczur bunkrowy',beast:'rat',maxHp:12,maxAp:6,skill:58,ac:6,dr:0,dmg:[2,5],bite:3,xp:6,sight:40,sruby:[0,0]},
  bxTurbo:{name:'Turboszczur',beast:'rat',maxHp:34,maxAp:7,skill:66,ac:10,dr:1,dmg:[4,8],bite:3,xp:25,sight:40,sruby:[0,0]},
  bxUTS:{name:'UTS',beast:'uts',maxHp:80,maxAp:8,skill:72,ac:4,dr:0,dmg:[9,15],bite:4,xp:150,sight:60,sruby:[0,0],boss:true},
  bxDron:{name:'Dron bunkrowy',beast:'drone',maxHp:16,maxAp:7,skill:56,ac:8,dr:1,xp:8,sight:40,sruby:[0,0],mech:1,weaponId:'dronArc'},
  bxSens:{name:'Sensor',beast:'sens',maxHp:80,maxAp:1,skill:1,ac:-20,dr:0,dmg:[0,0],xp:30,sight:0,sruby:[0,0],mech:1},
  bxUMD:{name:'UMD',beast:'umd',maxHp:160,maxAp:8,skill:62,ac:4,dr:0,xp:200,sight:60,sruby:[0,0],mech:1,boss:true,weaponId:'bxArc'},
  bxKret:{name:'Mechaniczny kretoszczur',beast:'mkret',maxHp:20,maxAp:6,skill:60,ac:7,dr:1,dmg:[3,7],bite:3,xp:9,sight:40,sruby:[0,0],mech:1},
  bxKrecik:{name:'Mały kret',beast:'mkret',maxHp:10,maxAp:6,skill:55,ac:6,dr:0,dmg:[2,4],bite:3,xp:3,sight:40,sruby:[0,0],scale:.6},
  bxKop:{name:'Kopiec kreta',beast:'kop',maxHp:30,maxAp:1,skill:1,ac:-20,dr:0,dmg:[0,0],xp:10,sight:0,sruby:[0,0]},
  bxZaw:{name:'Zawór pary',beast:'zaw',maxHp:9999,maxAp:1,skill:1,ac:-20,dr:0,dmg:[0,0],xp:0,sight:0,sruby:[0,0],mech:1},
  bxUKSM:{name:'UKSM',beast:'uksm',maxHp:150,maxAp:8,skill:70,ac:4,dr:0,dmg:[9,16],bite:4,xp:300,sight:60,sruby:[0,0],mech:1,boss:true},
  bxZPC:{name:'Zły Porucznik Ciepły',look:'zpc',maxHp:250,maxAp:9,skill:68,ac:6,dr:0,xp:600,sight:60,sruby:[0,0],boss:true,weaponId:'bxZar',scale:1.4}});
Object.assign(LOOK,{zpc:{skin:'#d8a080',shirt:'#4a5a3a',coat:'#3a4a30',long:1,pants:'#2a2e24',hair:'#2a1a12',beard:'#3a2218',hat:'cap',hatc:'#c8561a',scarf:'#e86a1a'}});
Object.assign(RIG_PRESET,{zpc:{belly:1,top:'shirt',outer:'longcoat',pants:'cargo',boots:'work',belt:'belt',hair:'short',face:'beard',gear:'cap',ex:['scarf']}});
RAJDY.push({id:'bunkier',n:'II',name:'Bunkier Ciepłego',where:'Schron OC-17, właz w podłodze',stages:BX_R.map(r=>r.name)});
try{for(const k of['bxRw','tarcza','bc','bcArc','bcDone','bxDone'])SH_EX.add(k)}catch(e){}
const bxT=a=>!!(a&&a.type&&a.type.slice(0,2)==='bx'&&a.kind==='enemy');
const BX_LEADT=new Set(['bxUTS','bxSens','bxUMD','bxUKSM','bxZPC','bxKop','bxZaw']);
const bxBoss=()=>actors.find(a=>a.alive&&!a.gone&&(a.type==='bxUTS'||a.type==='bxUMD'||a.type==='bxUKSM'||a.type==='bxZPC'));
const bxAlive=t=>actors.filter(a=>a.type===t&&a.alive&&!a.gone);
const bxDist=(x,y)=>Math.hypot(player.px-x,player.py-y);
const bxMe=()=>String(MP.myPeer||'me');
const bxMates=()=>{try{return remotes()}catch(e){return[]}};
const bxLead=()=>BX.leadId===bxMe();
{const _n=netD;netD=function(a){if(BX.on&&a&&BX_LEADT.has(a.type))return bxLead()?0:998;return _n(a)}}

/* ---------- tekstury: jedna kwadratowa grafika dla 2D i 3D ---------- */
const BXTEX={};
function bxTex(k,v=0){const id=k+v;if(BXTEX[id])return BXTEX[id];const S=128,c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d'),R=mulberry32(hs('bx'+id)+v*31);
  const F=(col,x,y,w,h)=>{g.fillStyle=col;g.fillRect(x,y,w,h)},noise=(n,cols,a,s)=>{for(let i=0;i<n;i++){g.globalAlpha=a*(.4+R()*.6);F(cols[(R()*cols.length)|0],R()*S,R()*S,1+R()*s,1+R()*s)}g.globalAlpha=1},
    blob=(x,y,r,col,a)=>{const q=g.createRadialGradient(x,y,1,x,y,r);q.addColorStop(0,col);q.addColorStop(1,'rgba(0,0,0,0)');g.globalAlpha=a;g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2);g.globalAlpha=1},
    crack=(col,w)=>{g.strokeStyle=col;g.lineWidth=w;g.beginPath();let x=R()*S,y=R()*S;g.moveTo(x,y);for(let i=0;i<6;i++){x+=(R()-.5)*46;y+=(R()-.5)*46;g.lineTo(x,y)}g.stroke()};
  switch(k){
    case'fA':{F('#4c5046',0,0,S,S);for(let i=0;i<4;i++)for(let j=0;j<4;j++){F(['#5a5f52','#525749','#636858','#4e5347'][(R()*4)|0],i*32+1.5,j*32+1.5,29,29);F('rgba(255,255,230,.06)',i*32+1.5,j*32+1.5,29,2)}noise(420,['#3a3e34','#707660','#2e3228'],.35,2.4);
      blob(R()*S,R()*S,30+R()*26,'#4f7a2a',.55);if(v%2)blob(R()*S,R()*S,24,'#2a1c12',.6);crack('rgba(20,22,16,.7)',1.6);if(v===2){F('#1c1e18',44,44,40,40);for(let i=0;i<5;i++)F('#6a6e60',47+i*8,46,3,36)}break}
    case'fK':{F('#2c3a18',0,0,S,S);for(let i=0;i<9;i++)blob(R()*S,R()*S,16+R()*30,['#5a7a22','#3e5a1a','#7a8a2a'][(R()*3)|0],.6);for(let i=0;i<14;i++){g.strokeStyle=`rgba(190,220,110,${.15+R()*.25})`;g.lineWidth=1.5;g.beginPath();const x=R()*S,y=R()*S;g.moveTo(x,y);g.quadraticCurveTo(x+12,y-5,x+26,y);g.stroke()}for(let i=0;i<5;i++){g.strokeStyle='rgba(210,230,140,.5)';g.beginPath();g.arc(R()*S,R()*S,2+R()*4,0,7);g.stroke()}break}
    case'fB':{F('#1d2429',0,0,S,S);for(let i=0;i<2;i++)for(let j=0;j<2;j++){F((i+j)%2?'#2b353c':'#303b43',i*64+2,j*64+2,60,60);F('rgba(160,210,240,.10)',i*64+2,j*64+2,60,2);for(const[a,b]of[[6,6],[56,6],[6,56],[56,56]])F('#5a6a74',i*64+a,j*64+b,3,3)}noise(200,['#12181c','#46545e'],.3,2);
      if(v===1){F('#0c1418',20,20,88,88);for(let i=0;i<7;i++)for(let j=0;j<7;j++){F(R()<.5?'#2a90c0':'#164a66',25+i*12,25+j*12,7,7)}}if(v===2){g.save();g.beginPath();g.rect(0,52,S,22);g.clip();for(let i=-2;i<10;i++){g.fillStyle=i%2?'#c79a24':'#14171a';g.beginPath();g.moveTo(i*22,74);g.lineTo(i*22+22,74);g.lineTo(i*22+44,52);g.lineTo(i*22+22,52);g.fill()}g.restore()}if(v===3){F('#39b4e8',0,62,S,3);F('rgba(60,190,240,.25)',0,56,S,15)}break}
    case'fC':{F('#4a3524',0,0,S,S);noise(900,['#3a2818','#5c4430','#6e543c','#2c1d12'],.6,4);for(let i=0;i<9;i++){const x=R()*S,y=R()*S,r=3+R()*7;g.fillStyle=['#7a6a56','#665846','#8a7a64'][(R()*3)|0];g.beginPath();g.ellipse(x,y,r,r*.7,R()*3,0,7);g.fill();F('rgba(0,0,0,.35)',x-r,y+r*.5,r*2,1.5)}for(let i=0;i<3;i++)crack('rgba(24,14,8,.75)',2);
      if(v===2){g.strokeStyle='#241810';g.lineWidth=7;g.beginPath();g.moveTo(0,40+R()*40);g.bezierCurveTo(40,20,80,100,S,50);g.stroke()}break}
    case'fD':{F('#3c2016',0,0,S,S);for(let i=0;i<2;i++)for(let j=0;j<2;j++){F(['#5a3020','#643824','#50291a'][(R()*3)|0],i*64+2,j*64+2,60,60);for(let q=0;q<6;q++)for(let w=0;w<6;w++){g.strokeStyle='rgba(255,190,140,.10)';g.lineWidth=2;g.beginPath();const x=i*64+8+q*9.5,y=j*64+8+w*9.5,d=(q+w)%2?2.5:-2.5;g.moveTo(x-d,y-2.5);g.lineTo(x+d,y+2.5);g.stroke()}}noise(300,['#24120a','#8a4a26','#1a0c06'],.4,3);blob(R()*S,R()*S,30,'#a8501c',.4);
      if(v===1){F('#160a05',14,14,100,100);blob(64,64,60,'#ff7a1a',1);blob(64,64,30,'#ffd060',.9);for(let i=0;i<8;i++){F('#2a1810',14+i*13,14,7,100)}F('#2a1810',14,60,100,7);g.strokeStyle='#7a4022';g.lineWidth=4;g.strokeRect(14,14,100,100)}break}
    case'wA':{F('#565a50',0,0,S,S);for(let y=0;y<8;y++)for(let x=0;x<8;x++){if(R()<.09){F('#3a342c',x*16,y*16,16,16);continue}F(['#a9ac98','#9da08c','#b4b7a2','#929682'][(R()*4)|0],x*16+1,y*16+1,14,14);F('rgba(255,255,255,.2)',x*16+1,y*16+1,14,2)}F('#4e6a34',0,72,S,5);for(let i=0;i<9;i++){const x=R()*S,q=g.createLinearGradient(0,0,0,S);q.addColorStop(0,'rgba(50,66,24,.0)');q.addColorStop(1,'rgba(44,60,20,.75)');g.fillStyle=q;g.fillRect(x,20+R()*50,4+R()*9,S)}
      if(v===1){g.strokeStyle='#7a3a1c';g.lineWidth=10;g.beginPath();g.moveTo(0,30);g.lineTo(S,30);g.stroke();F('#a85a2c',0,26,S,3)}if(v===2){g.fillStyle='#7a1f14';g.font='bold 26px monospace';g.textAlign='center';g.fillText('UTS',64,50);g.fillRect(40,54,3,14);g.fillRect(70,54,3,20)}break}
    case'wB':{F('#28323a',0,0,S,S);for(let i=0;i<2;i++){F('#11171b',i*64+5,5,54,114);F('#3c4a54',i*64+5,5,54,3);for(let r=0;r<9;r++){F('#1d272d',i*64+8,12+r*12,48,9);for(let q=0;q<6;q++)if(R()<.72)F(['#3ad46a','#39b4e8','#39b4e8','#e8a830','#e2432e'][(R()*5)|0],i*64+12+q*7,15+r*12,3,3)}}noise(120,['#0a0f12','#5a6a74'],.3,2);if(v===1){F('#c79a24',0,112,S,8);for(let i=0;i<8;i++)F('#14171a',i*16,112,8,8)}break}
    case'wC':{F('#3c2a1c',0,0,S,S);noise(900,['#2c1e12','#4e3826','#5e4630'],.65,5);for(let i=0;i<7;i++){g.fillStyle='#74644e';g.beginPath();g.ellipse(R()*S,20+R()*90,4+R()*7,3+R()*5,0,0,7);g.fill()}for(const x of[0,58,116]){F('#5e4426',x,0,13,S);F('#7a5a34',x+1,0,3,S);F('#38260f',x+11,0,2,S)}F('#6a4e2c',0,0,S,13);F('#86643a',0,1,S,3);for(let i=0;i<4;i++){g.strokeStyle='#7a5a3a';g.lineWidth=1.5;g.beginPath();const x=R()*S;g.moveTo(x,13);g.quadraticCurveTo(x+8,30,x-4+R()*10,40+R()*20);g.stroke()}break}
    case'wD':{F('#5a2a18',0,0,S,S);for(let i=0;i<2;i++)for(let j=0;j<2;j++){F(['#74381f','#7e4024','#6a3019'][(R()*3)|0],i*64+2,j*64+2,60,60);for(let q=0;q<5;q++){F('#a8643a',i*64+6+q*12,j*64+5,3,3);F('#a8643a',i*64+6+q*12,j*64+56,3,3)}}noise(400,['#3a180c','#a0522a','#260e06'],.4,4);for(const[y,cl]of[[24,'#c85a1c'],[40,'#8a8a86']]){F('#1c0c06',0,y+8,S,3);F(cl,0,y,S,9);F('rgba(255,255,255,.35)',0,y+1,S,2);for(let x=10;x<S;x+=42)F('#2e1810',x,y-2,6,13)}
      if(v===1){g.fillStyle='#e0a824';g.beginPath();g.moveTo(64,62);g.lineTo(98,118);g.lineTo(30,118);g.fill();g.fillStyle='#1a0e08';g.font='bold 34px sans-serif';g.textAlign='center';g.fillText('☢',64,112)}if(v===2){blob(64,92,34,'#ff7a1a',.9);F('#1a0c06',44,80,40,26);F('#ffb040',48,84,32,18);for(let x=52;x<80;x+=8)F('#1a0c06',x,80,3,26)}break}
  }return BXTEX[id]=c}
const BX_G={bxA:'fA',bxK:'fK',bxB:'fB',bxC:'fC',bxD:'fD'},BX_WT={bxWA:'wA',bxWB:'wB',bxWC:'wC',bxWD:'wD'};
Object.assign(GPAL,{bxA:['#585c4e','#4c5046','#636858','#3a3e34'],bxK:['#3e5a1a','#2c3a18','#5a7a22','#7a8a2a'],bxB:['#2b353c','#1d2429','#303b43','#46545e'],bxC:['#4a3524','#3a2818','#5c4430','#2c1d12'],bxD:['#5a3020','#3c2016','#643824','#8a4a26']});
Object.assign(MCOL,{bxA:'#585c4e',bxK:'#4a6a22',bxB:'#34424c',bxC:'#5a4330',bxD:'#6a3a26'});
Object.assign(WALLC,{bxWA:{L:'#a0a38f',R:'#6e7262',T:'#83867a',ln:'#3a3e34'},bxWB:{L:'#33404a',R:'#222c33',T:'#4a5a66',ln:'#11171b'},bxWC:{L:'#5a4028',R:'#3c2a1a',T:'#6e5436',ln:'#22160c'},bxWD:{L:'#7e4024',R:'#542816',T:'#96542e',ln:'#2a120a'}});
for(const t in BX_G){GC[t]=[];GD[t]=[];for(let v=0;v<4;v++)for(const dk of[0,1]){const S=2,c=document.createElement('canvas');c.width=(TW+2)*S;c.height=(TH+2)*S;const g=c.getContext('2d');g.scale(S,S);const cx=TW/2+1,cy=TH/2+1;
  diamond(g,cx,cy,TW/2+.9,TH/2+.6);g.save();g.clip();g.fillStyle=GPAL[t][0];g.fillRect(0,0,TW+2,TH+2);g.transform(TW/2/128,TH/2/128,-TW/2/128,TH/2/128,cx,cy-TH/2);g.drawImage(bxTex(BX_G[t],v),0,0);g.restore();
  if(dk){g.globalCompositeOperation='source-atop';g.fillStyle='rgba(6,5,4,.66)';g.fillRect(0,0,TW+2,TH+2)}(dk?GD:GC)[t].push(c)}}
const BXWC={};
{const _wi=wallImg;wallImg=function(w,dark){if(!w||!BX_WT[w.t])return _wi.apply(this,arguments);const v=w.v||0,key=w.t+w.h+'_'+v+(dark?'d':'');if(BXWC[key])return BXWC[key];
  const S=2,c=document.createElement('canvas');c.width=(TW+2)*S;c.height=(TH+WH+4)*S;const g=c.getContext('2d'),h=w.h,cx=TW/2+1,cy=WH+2+TH/2,C=WALLC[w.t],tx=bxTex(BX_WT[w.t],v);
  g.save();g.setTransform(S*TW/2/128,S*TH/2/128,0,S*h/128,S*(cx-TW/2),S*(cy-h));g.drawImage(tx,0,0);g.setTransform(S*TW/2/128,-S*TH/2/128,0,S*h/128,S*cx,S*(cy+TH/2-h));g.drawImage(tx,0,0);g.fillStyle='rgba(0,0,0,.36)';g.fillRect(0,0,128,128);g.restore();
  g.scale(S,S);diamond(g,cx,cy-h,TW/2,TH/2);g.fillStyle=C.T;g.fill();g.strokeStyle='rgba(255,240,210,.18)';g.lineWidth=.8;g.stroke();
  const q=g.createLinearGradient(0,cy-6,0,cy+TH/2);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,'rgba(0,0,0,.45)');g.globalCompositeOperation='source-atop';g.fillStyle=q;g.fillRect(0,cy-6,TW+2,TH);if(dark){g.fillStyle='rgba(6,5,4,.66)';g.fillRect(0,0,TW+2,TH+WH+4)}return BXWC[key]=c}}
{const _ga=groundAtlas;groundAtlas=function(){const c=_ga.apply(this,arguments);if(BX.on){const g=c.getContext('2d');for(let y=VY0;y<VY1;y++)for(let x=VX0;x<VX1;x++){const t=BX_G[ground[idx(x,y)]];if(t)g.drawImage(bxTex(t,gvar[idx(x,y)]),(x-CX0)*TPX,(y-CY0)*TPX,TPX,TPX)}}return c}}
{const _wm=wallMats;wallMats=function(){const W=_wm.apply(this,arguments);if(!W.bxWA)for(const t in BX_WT){const k=canvasTex(512,512,(g,w,h)=>{for(let i=0;i<2;i++)for(let j=0;j<2;j++)g.drawImage(bxTex(BX_WT[t],i&&j?1:(i+j)%2?0:2),i*256,j*256,256,256)});
  W[t]=new THREE.MeshStandardMaterial({map:k,normalMap:normalFrom(k._c,2.4),roughness:t==='bxWB'||t==='bxWD'?.55:.9,metalness:t==='bxWB'?.35:t==='bxWD'?.3:0})}return W}}

/* ---------- budowa czterech poziomów ---------- */
function bxCur(){return{ground,gvar,walls,props,containers,corpses,actors,explored,visible,ELEV}}
function bxSwap(L){({ground,gvar,walls,props,containers,corpses,actors,explored,visible,ELEV}=L);gridSet()}
const BX_LI=[];// światła: x,y,z,kolor rgb,promień,siła,migotanie
function bxBuild(){const S=bxCur();
  ground=new Array(N).fill('tar');gridSet();gvar=new Uint8Array(N);walls=new Array(N).fill(null);props=new Array(N).fill(null);containers={};corpses=[];actors=[];explored=new Uint8Array(N);visible=new Uint8Array(N);ELEV=new Float32Array(N);
  const R=mulberry32(77017);BX_LI.length=0;
  BX_R.forEach((o,n)=>{const X=x=>o.x+x,Y=y=>o.y+y,ft=['bxA','bxB','bxC','bxD'][n],wt=['bxWA','bxWB','bxWC','bxWD'][n];
    const G=(x,y,t,v)=>{const i=idx(X(x),Y(y));ground[i]=t;gvar[i]=v==null?(R()*4)|0:v};
    const W=(x,y,h)=>{const i=idx(X(x),Y(y));walls[i]={t:wt,h:h||WH,v:R()<.18?1:R()<.14?2:0};props[i]=null};
    const P=(x,y,type,q)=>{const i=idx(X(x),Y(y)),p=Object.assign({type,v:(R()*4)|0,seed:((x*73856093)^(y*19349663)^n)>>>0},PROPDEF[type]||{},q||{});props[i]=p;walls[i]=null;return p};
    const li=(x,y,c,r,i,fl)=>BX_LI.push({x:X(x),y:Y(y),c,r,i,fl,n});
    for(let y=-1;y<=BX_H;y++)for(let x=-1;x<=BX_W;x++){if(x<0||y<0||x===BX_W||y===BX_H)W(x,y);else G(x,y,ft,n===0?(R()<.06?2:R()<.4?1:R()<.5?0:3):n===1?(R()<.07?1:0):n===2?((R()*4)|0):(R()<.05?1:R()<.5?0:2))}
    P(BX_IN.x-2,BX_IN.y,'bxOut',{n});P(BX_LIFT.x,BX_LIFT.y,'bxLift',{n});P(BX_AMMO.x,BX_AMMO.y,'bxAmmo',{n});li(BX_IN.x-1,BX_IN.y,'255,190,110',210,.9);li(BX_LIFT.x,BX_LIFT.y,'120,230,140',150,.7);
    if(n===0){for(const yy of[5,6,13,14])for(let x=3;x<=22;x++)G(x,yy,'bxK');for(const[x,y]of[[7,2],[7,3],[18,2],[18,3],[7,16],[7,17],[18,16],[18,17]])W(x,y);for(const[x,y]of BX_NEST)P(x,y,'gniazdo');P(BX_LOCK.x,BX_LOCK.y,'bxSzafka');
      for(const[x,y]of[[10,0],[16,0],[0,4],[0,16],[25,4],[25,16]])P(x,y,'rura',{h:y===0?1:2});li(13,2,'255,205,110',210,.9);li(7,10,'190,220,120',230,.6,1);li(19,10,'190,220,120',230,.6,1);li(13,17,'255,170,90',200,.7,1);
      for(const[x,y]of[[10,19],[16,19],[2,2],[23,17]])P(x,y,'swieca')}
    if(n===1){for(let x=0;x<BX_W;x++)for(const y of[9,11])if(x>1&&x<24)G(x,y,'bxB',3);for(const[x,y]of BX_COV)P(x,y,'bxCov');for(const[x,y]of[[3,0],[4,0],[10,0],[11,0],[15,0],[16,0],[21,0],[22,0],[3,19],[4,19],[10,19],[11,19],[15,19],[16,19],[21,19],[22,19]])P(x,y,'bxRack');
      for(const[x,y]of BX_SENS){for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)G(x+i,y+j,'bxB',i||j?2:1);li(x,y,'80,200,255',230,.9)}li(13,3,'120,190,255',220,.7);li(13,16,'120,190,255',220,.7);li(1,3,'255,70,50',130,.6,1);li(24,16,'255,70,50',130,.6,1)}
    if(n===2){for(const[x,y]of[[5,3],[20,3],[5,16],[20,16]])W(x,y);for(const[x,y]of BX_MUR)P(x,y,'bxMur',{hp:1});for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)G(13+i,10+j,'bxC',2);for(const[x,y]of[[9,0],[17,0],[9,19],[17,19],[0,5],[25,14]])P(x,y,'swieca');
      li(13,5,'255,190,110',220,.7,1);li(13,15,'255,190,110',220,.7,1);li(13,10,'255,80,40',150,.7,1);li(4,3,'255,200,130',150,.6,1);li(22,17,'255,200,130',150,.6,1);for(const[x,y]of[[3,14],[22,5],[9,16],[17,3]])P(x,y,'rock')}
    if(n===3){for(const[x,y]of[[5,4],[20,4],[5,15],[20,15]]){P(x,y,'kociol');li(x,y,'255,120,40',230,1,1)}for(let x=8;x<=18;x+=2)for(const y of[7,13])G(x,y,'bxD',1);for(const[x,y]of[[9,0],[13,0],[17,0],[9,19],[13,19],[17,19]])P(x,y,'rura',{h:1});
      li(13,7,'255,140,50',230,.8,1);li(13,13,'255,140,50',230,.8,1);li(23,3,'255,90,40',160,.7,1);for(const[x,y]of[[2,2],[23,17]])P(x,y,'swieca')}
  });
  const L=bxCur();bxSwap(S);return L}

/* ---------- wejście, poziomy, wyjście ---------- */
function bxNewS(n){return{room:n,st:'run',kills:0,teeth:0,lock:0,turbo:0,tooth:null,sh:0,boss:0,hits:0,mur:BX_MUR.map(()=>1),free:0,fury:0,mounds:0,win:0}}
function bxEnter(room){
  if(BX.on||DUN.on||SKL.on||(typeof RK!=='undefined'&&RK.on)||STW.on)return;if(state.mode!=='explore'){log('Nie teraz — najpierw skończ walkę.','l-sys');return}
  try{saveGame(true)}catch(e){}
  if(!Q.bx)Q.bx={room:0};
  const surf=bxCur();surf.hz=hazards.splice(0);surf.weather=Q.weather;surf.wUntil=Q.wUntil;surf.px=player.x;surf.py=player.y;BX.surf=surf;try{tarPools.length=0}catch(e){}
  const L=BX.layer||(BX.layer=bxBuild());
  const fol=surf.actors.filter(a=>a!==player&&a.follower&&a.alive&&!a.gone&&!a.wait);
  surf.actors=surf.actors.filter(a=>a!==player&&!fol.includes(a));surf.actors.unshift(player);surf.fol=fol;
  bxSwap(L);actors=[player,...fol];Q.weather='clear';BX.on=true;WORLD_GEN++;document.body.classList.add('bunkin');
  BX.hpAdd=Math.max(0,90-player.maxHp);if(BX.hpAdd){player.maxHp+=BX.hpAdd;player.hp+=BX.hpAdd}
  BX.dead=null;BX.Z=[];BX.I=[];BX.S=null;BX.t0=Date.now();BX.leadT=TIME;BX.leadId=null;BX.tooth=false;BX.startT=0;BX.radIn=player.rad;
  const r=room!=null?room:clamp(Q.bx.room|0,0,3);BX.room=r;bxPlace();
  setTimeout(()=>{try{if(!BX.on)return;if(!bxMates().length){BX.leadId=bxMe();bxStart(r)}else bxTell('Dołączasz do drużyny w bunkrze…',3)}catch(e){console.warn('bx',e)}},150);
  sfx('reload');if(!Q.bxSeen){Q.bxSeen=1;log('Pod Schronem OC-17 jest drugi bunkier. Nie ma go na żadnej mapie. Zawiaduje nim Zły Porucznik Ciepły — dyżurny ciepłowni, który zamknął się na dole z kotłami, szczurami i maszynami.','l-sys')}
  log('RAJD II · BUNKIER CIEPŁEGO. Cztery poziomy, na każdym boss.','l-good');if(BX.hpAdd)log(`Zastrzyk bojowy dyżurnych: +${BX.hpAdd} PŻ na czas rajdu.`,'l-good')}
function bxPlace(){const s=bxAt(BX_IN.x,BX_IN.y);player.path=[];player.stepping=false;player.x=player.px=s.x;player.y=player.py=s.y;player.target=null;
  if(FP.on){FP.x=s.x;FP.y=s.y;FP.a=0;try{F3.vx=F3.vy=0}catch(e){}}
  actors.filter(a=>a.follower&&a.alive&&!a.gone).forEach((f,k)=>{const q=freeNear(s.x,s.y+(k?2:-2),3)||s;f.x=f.px=q.x;f.y=f.py=q.y;f.path=[];f.stepping=false});
  computeFOV();snapCam();updateHUD()}
function bxClear(){for(const a of actors)if(bxT(a)){a.alive=false;a.gone=true}actors=actors.filter(a=>!bxT(a));corpses.length=0;BX.Z=[];BX.I=[];BX.tooth=false;hazards.length=0}
// wspólne dla wszystkich: przejście na poziom n
function bxGo(n){bxClear();BX.room=n;BX.fight=false;if(state.mode==='combat')endCombat();
  const o=BX_R[n];if(n===2)for(const[x,y]of BX_MUR){const p=props[idx(o.x+x,o.y+y)];if(p){p.hp=1;p.block=1}}
  bxPlace();const h=Math.round(player.maxHp*.5);player.hp=Math.min(player.maxHp,player.hp+h);updateHUD();sfx('build');shake=6;BX.startT=TIME;
  bxTell(`POZIOM ${n+1}/4 · ${o.name.toUpperCase()}`,4);log(`Poziom ${n+1}/4: ${o.name}. ${['Coś chrobocze w kanałach. Na ścianie szafka z tabliczką „ZĘBY”.','Szum wentylatorów, niebieskie diody. Dwa sensory patrzą na drzwi.','Ściany z ziemi i desek. W środku sali ktoś zabarykadował coś dużego.','Gorąco. Kotły syczą, a przy nich ktoś gwiżdże wojskową piosenkę.'][n]}`,'l-sys')}
function bxStart(n){BX.S=bxNewS(n);if(!Q.bx)Q.bx={};Q.bx.room=n;bxGo(n);BX.r={spawn:TIME+2.5,nest:0,lug:0,kop:0};
  const o=BX_R[n];
  if(n===1)for(const[x,y]of BX_SENS)bxSpawn('bxSens',o.x+x,o.y+y,1);
  if(n===2){bxSpawn('bxUKSM',o.x+13,o.y+10,1,{hid:1,drill:[100,100]});for(const[x,y]of BX_VAL)bxSpawn('bxZaw',o.x+x,o.y+y,1,{aware:false})}
  if(n===3)bxSpawn('bxZPC',o.x+18,o.y+10,1);
  bxSend()}
function bxSpawn(type,x,y,exact,o){let s={x,y};if(!exact||!passable(x,y))s=exact&&!solid(x,y)?s:(passable(x,y)?s:freeNear(x,y,4));if(!s)return null;const a=enemy(type,s.x,s.y,'bx',Object.assign({dyn:true},o||{}));a.nk='bx'+bxMe().slice(0,5)+(BX.n++)+Date.now().toString(36).slice(-4);a.aware=!(o&&o.aware===false);a.wander=false;a.cd=.6+Math.random();return a}
{const _en=enemy;enemy=function(t){const a=_en.apply(this,arguments);if(a&&t==='bxTurbo')a.turbo=1;return a}}
function bxExit(how){if(!BX.on||!BX.surf)return;BX.fight=false;if(state.mode==='combat')endCombat();
  bxClear();const fol=actors.filter(a=>a!==player&&a.follower&&a.alive&&!a.gone);BX.layer=bxCur();BX.layer.actors=[];BX.layer.corpses=[];
  const S=BX.surf;bxSwap(S);hazards.length=0;hazards.push(...(S.hz||[]));Q.weather=S.weather||'clear';Q.wUntil=S.wUntil||0;
  for(const f of(S.fol||[]).concat(fol))if(!actors.includes(f))actors.push(f);
  const s=freeNear(BC_POS.x,BC_POS.y,3)||{x:BC_POS.x,y:BC_POS.y+1};player.path=[];player.stepping=false;player.x=player.px=s.x;player.y=player.py=s.y;
  fol.forEach(f=>{const q=freeNear(s.x,s.y,3)||s;f.x=f.px=q.x;f.y=f.py=q.y;f.path=[]});
  BX.on=false;BX.grace=TIME+12;BX.surf=null;BX.S=null;BX.leadId=null;WORLD_GEN++;document.body.classList.remove('bunkin');
  if(BX.hpAdd){player.maxHp-=BX.hpAdd;player.hp=Math.min(player.hp,player.maxHp);BX.hpAdd=0}if(FP.on){FP.x=s.x;FP.y=s.y}
  // okolica włazu: drony z sąsiedztwa cofają się, żeby nie zabić gracza na progu
  for(const a of actors)if(a.kind==='enemy'&&a.alive&&a.aware)a.aware=false;
  if(how==='dead'){player.hp=Math.max(1,Math.round(player.maxHp*.35));log(`Budzisz się przy włazie Schronu OC-17. Ktoś — albo coś — wyniosło cię z bunkra. Wrócisz od razu na poziom ${(Q.bx.room|0)+1}/4.`,'l-dmg')}
  else if(how==='win')log('Winda wywozi cię do Schronu OC-17. W uszach wciąż syczą kotły.','l-good');else log('Wychodzisz z bunkra włazem w Schronie OC-17.','l-sys');
  player.rad=Math.min(player.rad,Math.max(BX.radIn|0,30));computeFOV();snapCam();updateHUD();bxHud();try{shdBtn()}catch(e){}sfx('reload');
  try{syncPresence(true)}catch(e){}setTimeout(()=>{try{if(state.mode==='explore')saveGame(true)}catch(e){}},300)}
{const _ser=serialize;serialize=function(){if(!BX.on||!BX.surf)return _ser.apply(this,arguments);const L=bxCur(),px=player.x,py=player.y,w=Q.weather,a0=player.maxHp,h0=player.hp;bxSwap(BX.surf);const ac=actors;actors=ac.concat(BX.surf.fol||[]);
  player.x=BX.surf.px;player.y=BX.surf.py;player.maxHp-=BX.hpAdd;player.hp=Math.max(1,Math.min(player.hp,player.maxHp));Q.weather=BX.surf.weather||'clear';
  try{return _ser.apply(this,arguments)}finally{actors=ac;player.x=px;player.y=py;player.maxHp=a0;player.hp=h0;Q.weather=w;bxSwap(L)}}}
{const _bw=buildWorld;buildWorld=function(){BX.on=false;BX.surf=null;BX.layer=null;BX.S=null;BX.fight=false;BX.hpAdd=0;document.body.classList.remove('bunkin');return _bw.apply(this,arguments)}}
{const _d=die;die=function(r){if(BX.on){BX.dead=r||'';player.hp=1;player.iframe=9;return}return _d.apply(this,arguments)}}
// imię CIEPŁY: test rajdu od pierwszej sekundy, z wyposażeniem
{const _ng=newGame;newGame=function(){const r=_ng.apply(this,arguments);try{const n=String(player&&player.name||'').trim().toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/Ł/g,'L');
  if(n==='CIEPLY'){addItem(player.inv,'kbk',1,10);addItem(player.inv,'a762',150);addItem(player.inv,'apteczka',5);addItem(player.inv,'granat',2);addItem(player.inv,'lugol',2);addItem(player.inv,'kamizelka',1);const w=player.inv.find(e=>e.id==='kbk'),k=player.inv.find(e=>e.id==='kamizelka');if(w)player.weapon=w;if(k)player.armor=k;updateHUD();
    log('Porucznik CIEPŁY melduje się: KBK, amunicja, granaty i kamizelka z depozytu.','l-good');setTimeout(()=>{try{if(player&&!BX.on){if(modalKind)closeModal();bxEnter(0)}}catch(e){console.warn('bx',e)}},700)}}catch(e){console.warn(e)}return r}}

/* ---------- systemy świata w bunkrze ---------- */
for(const fn of['gatherTick','doomTick','ufoTick','bonusTick','repTick','marcinTick','southTick','a3Tick','cowTick','krTick']){try{const f=eval(fn);if(typeof f!=='function')continue;const w=function(){if(BX.on)return;return f.apply(this,arguments)};eval(fn+'=w')}catch(e){}}
{const _n=nightF;nightF=function(){return BX.on?.62:_n.apply(this,arguments)}}
{const _d=duskF;duskF=function(){return BX.on?0:_d.apply(this,arguments)}}
{const _s=sightR;sightR=function(){return BX.on?26:_s.apply(this,arguments)}}
{const _io=immOut;immOut=function(){return BX.on?false:_io.apply(this,arguments)}}
{const _m=mpLayer;mpLayer=function(){return BX.on?5:_m.apply(this,arguments)}}
{const _w=mpWhere;mpWhere=function(r){return(r&&r.L)===5?'Bunkier Ciepłego · rajd':_w.apply(this,arguments)}}
{const _r=region;region=function(x,y){return BX.on?`Bunkier Ciepłego −${BX.room+1}`:_r.apply(this,arguments)}}
{const _es=enemySight;enemySight=function(e){return(BX.on&&(e.type==='bxZaw'||e.type==='bxKop'))||(!BX.on&&BX.grace>TIME)?-1:_es.apply(this,arguments)}}
{const _c=checkCombatEnd;checkCombatEnd=function(){if(BX.on&&BX.fight&&state.mode==='combat')return false;return _c.apply(this,arguments)}}
{const _sc=startCombat;startCombat=function(){const r=_sc.apply(this,arguments);if(BX.on&&combat&&!combat.rt){combat.rt=true;combat.turn='player';player.cd=0;for(const a of actors){a.cd=.5+Math.random();a.attacking=false}updateHUD()}return r}}
{const _ms=mvSpeed;mvSpeed=function(a){let sp=_ms.apply(this,arguments);if(!BX.on||!a)return sp;if(a===player||a.follower){if(ground[idx(a.x,a.y)]==='bxK')sp*=.68;return sp}
  const k={bxSzczur:3.3,bxTurbo:5.4,bxUTS:a.hp<a.maxHp*.3?3.5:2.7,bxUMD:3.1,bxKret:3,bxKrecik:3.7,bxUKSM:a.under?3.2:a.bare?2.9:2.2,bxZPC:a.fury?3.3:2.5}[a.type];return k||sp}}
try{const _zw=zmusWant;zmusWant=function(){return BX.on?false:_zw.apply(this,arguments)}}catch(e){}

/* ---------- obrażenia ---------- */
const bxFloat=(a,t,c,s)=>{const B=iso(a.px,a.py);if((a._ft||0)<TIME){a._ft=TIME+.35;floatAt(B.x,B.y-64,t,c||'#7ad8ff',s||.95)}};
{const _dd=dealDamage;dealDamage=function(t,dmg,att,o){
  if(!BX.on||!bxT(t)||!t.alive)return _dd.call(this,t,dmg,att,o);o=o||{};const S=BX.S||{};
  if(t.type==='bxSens'&&!(S.sh>0)){bxFloat(t,'OSŁONA');sfx('miss');return}
  if(t.type==='bxUKSM'&&(t.hid||t.under)){bxFloat(t,t.hid?'KRYJÓWKA — GRANATY!':'POD ZIEMIĄ — GRANAT!','#ffd070');return}
  if(t.net)return _dd.call(this,t,dmg,att,o);
  if(t.type==='bxZaw'){bxValve(t);return}
  if(t.type==='bxSens')dmg=t.maxHp*(o.expl?.08:.02);
  else if(t.type==='bxUTS')dmg=Math.max(1,Math.round(dmg*.5));
  else if(t.type==='bxKrecik')dmg=Math.ceil(t.maxHp/2);
  else if(t.type==='bxUMD'||t.type==='bxZPC')dmg=Math.min(dmg,24);
  else if(t.type==='bxUKSM'){dmg=Math.min(dmg,24);
    const D=t.drill||(t.drill=[100,100]);if(D[0]>0||D[1]>0){let i=att&&att.px!=null&&(att.px-att.py)<(t.px-t.py)?0:1;if(D[i]<=0)i=1-i;D[i]=Math.max(0,D[i]-dmg);t.flash=.16;sfx('hit');const B=iso(t.px,t.py);sparks(B.x+(i?20:-20),B.y-30,8,'#ffd27a');floatAt(B.x+(i?26:-26),B.y-58,'−'+dmg,'#d8dce0',1);
      if(D[i]<=0){bxEv({op:'say',s:`${i?'PRAWE':'LEWE'} WIERTŁO ODPADA!`,x:t.px,y:t.py,fx:'boom'});if(D[0]<=0&&D[1]<=0){t.bare=1;t.digT=TIME+6;bxEv({op:'say',s:'UKSM bez wierteł — teraz walczy o życie: 150 PŻ'})}}return}
    if(t.stunT>0)dmg*=2}
  return _dd.call(this,t,dmg,att,o)}}
{const _k=kill;kill=function(t,att){const r=_k.apply(this,arguments);try{if(BX.on&&bxT(t)){const c=corpses[corpses.length-1];if(c&&c.x===t.x&&c.y===t.y&&!['rat','drone'].includes(t.beast))corpses.pop();while(corpses.length>16)corpses.shift();if(bxLead())bxKilled(t)}}catch(e){console.warn('bx',e)}return r}}
// cios bossa w gracza: skala do życia, odrzut
function bxHit(d,o){o=o||{};if(!player.alive||BX.dead!=null)return false;if(player.iframe>0||SHD.act>0){dealDamage(player,1,o.src||null,{quiet:true});return false}
  const v=Math.max(1,Math.round(d*clamp(player.maxHp/90,.8,1.8))-Math.floor(drOf(player)/3));dealDamage(player,v,o.src||{name:o.n||'Pułapka',px:o.x!=null?o.x:player.px,py:o.y!=null?o.y:player.py},{});if(o.kb)bxPush(o.kx,o.ky,o.kb);updateHUD();return true}
function bxPush(ux,uy,n){const L=Math.hypot(ux,uy)||1;ux/=L;uy/=L;shake=Math.max(shake,8);
  if(FP.on){for(let i=0;i<n*8;i++){const nx=FP.x+ux*.125,ny=FP.y+uy*.125;if(fpBlocked(nx,ny))break;FP.x=nx;FP.y=ny}return}
  const path=[];let x=player.x,y=player.y;const dx=Math.abs(ux)>.38?Math.sign(ux):0,dy=Math.abs(uy)>.38?Math.sign(uy):0;for(let i=0;i<n;i++){if(!passable(x+dx,y+dy,player))break;x+=dx;y+=dy;path.push({x,y})}if(path.length){player.fast=true;moveActor(player,path).then(()=>{player.fast=false})}}
// granaty: zabudowania i wykopywanie UKSM
{const _tg=throwGrenade;throwGrenade=async function(t){const n=countItem(player.inv,'granat');const r=await _tg.apply(this,arguments);if(BX.on&&countItem(player.inv,'granat')<n)bxEv({op:'gren',x:t.x,y:t.y});return r}}
function bxGren(x,y){const S=BX.S;if(!S||!bxLead())return;const B=bxBoss();
  if(B&&B.type==='bxUKSM'&&B.under&&Math.hypot(B.px-x,B.py-y)<=2.4){B.under=0;B.stunT=2.6;B.digT=TIME+9;B.hp=Math.max(1,B.hp-12);bxEv({op:'say',s:'GRANAT WYKOPAŁ UKSM! Bij, póki ogłuszony.',x:B.px,y:B.py,fx:'boom'})}
  if(S.room===2&&!S.free){const o=BX_R[2];let h=0;BX_MUR.map(([mx,my],i)=>({i,d:Math.hypot(o.x+mx-x,o.y+my-y)})).filter(q=>S.mur[q.i]&&q.d<=2.3).sort((a,b)=>a.d-b.d).slice(0,3).forEach(q=>{S.mur[q.i]=0;h++});
    if(h){S.hits=Math.min(10,S.hits+h);bxEv({op:'say',s:`Zabudowania: ${S.hits}/10 trafień`});if(S.hits>=10){S.free=1;S.mur=S.mur.map(()=>0);if(B){B.hid=0;B.aware=true;B.swT=TIME+2}bxEv({op:'say',s:'UKSM WYRWAŁ SIĘ Z KRYJÓWKI! Zniszcz oba wiertła.',fx:'big'})}bxSend()}}}
function bxValve(v){if((v.vcd||0)>TIME){bxFloat(v,'ciśnienie rośnie…','#c8c8c8');return}v.vcd=TIME+9;const B=bxBoss();bxEv({op:'steam',x:v.x,y:v.y});
  if(B&&B.type==='bxUKSM'&&!B.hid&&!B.under&&Math.hypot(B.px-v.x,B.py-v.y)<=5){B.stunT=3.2;const D=B.drill||[0,0];if(D[0]>0||D[1]>0)B.drill=D.map(q=>Math.max(0,q-30));else B.hp=Math.max(1,B.hp-25);if(B.drill[0]<=0&&B.drill[1]<=0&&!B.bare){B.bare=1;B.digT=TIME+6}bxEv({op:'say',s:'PARA! UKSM poparzony i ogłuszony — obrażenia ×2!'})}
  else bxEv({op:'say',s:'Para w pustkę — zwab UKSM pod zawór (5 pól).'})}

/* ---------- strefy: jad, kwas, chmury, uderzenia ---------- */
function bxZone(z){z.id=z.id||bxMe().slice(0,4)+(BX.n++);bxEv({op:'z',z})}
function bxAddZ(z){if(BX.Z.some(q=>q.id===z.id)||BX.Z.length>60)return;z.T=z.t;BX.Z.push(z)}
function bxCovered(x,y){const d=bxDist(x,y),n=Math.ceil(d*5);let last=-1;for(let i=1;i<n;i++){const tx=Math.round(x+(player.px-x)*i/n),ty=Math.round(y+(player.py-y)*i/n),k=idx(tx,ty);if(k===last||(tx===player.x&&ty===player.y))continue;last=k;if(walls[k]||(props[k]&&props[k].block))return true}return false}
function bxZTick(dt){const air=FP.on&&F3.active&&F3.z>.25;
  for(const z of BX.Z){if(z.dl>0){z.dl-=dt;continue}z.t-=dt;const d=bxDist(z.x,z.y);
    if(z.k==='venom'||z.k==='acid'){z.tk=(z.tk||0)-dt;if(d<z.r&&z.t>0&&z.tk<=0&&!air){z.tk=.6;bxHit(z.d,{n:z.k==='acid'?'Kwas Ciepłego':'Jad UTS',x:z.x,y:z.y})}}
    else if(z.k==='cloud'){const o=bxO();z.x+=z.vx*dt;z.y+=z.vy*dt;if(z.x<o.x+2||z.x>o.x+BX_W-3)z.vx*=-1;if(z.y<o.y+2||z.y>o.y+BX_H-3)z.vy*=-1;z.tk=(z.tk||0)-dt;
      if(d<z.r&&z.tk<=0&&BX.imm<TIME&&SHD.act<=0){z.tk=.5;player.rad=Math.min(95,player.rad+8);sfx('geiger');if(!BX.radMsg||BX.radMsg<TIME){BX.radMsg=TIME+8;log('Chmura radioaktywna! Leczy ją tylko płyn Lugola.','l-rad')}updateHUD()}}
    else if(z.k==='blast'){if(z.t<=0&&!z.done){z.done=1;bxBoomFx(z.x,z.y,z.r,z.c);if(d<z.r+.15){if(air&&z.jump){const B=iso(player.px,player.py);floatAt(B.x,B.y-60,'przeskok!','#9fd2e8',1)}else bxHit(z.d,{n:z.n,x:z.x,y:z.y,kx:player.px-z.x,ky:player.py-z.y,kb:z.kb})}}}
    else if(z.k==='arm'){if(z.t<=.35&&!z.done){z.done=1;sfx('swing');sfx('hit');shake=Math.max(shake,5);const px=player.px-z.x,py=player.py-z.y,c=Math.cos(z.a),s=Math.sin(z.a),al=px*c+py*s,pp=Math.abs(-px*s+py*c);if(al>0&&al<z.L+.4&&pp<.75)bxHit(z.d,{n:'Cyber moto ramię',x:z.x,y:z.y,kx:c,ky:s,kb:3})}}
    else if(z.k==='shock'){z.r+=8*dt;if(!z.hit&&z.r>=d){z.hit=1;if(bxCovered(z.x,z.y)){bxTell('Osłona zatrzymała porażenie!',1.6)}else if(bxHit(z.d,{n:'Porażenie UMD',x:z.x,y:z.y})){sfx('zap');player.cd=Math.max(player.cd||0,.8)}}}
    else if(z.k==='plasma'){z.x+=z.vx*dt;z.y+=z.vy*dt;if(!z.done&&(z.t<=0||d<.6||solid(Math.round(z.x),Math.round(z.y)))){z.done=1;z.t=0;bxBoomFx(z.x,z.y,1.5,'120,140,255');sfx('hsboom');if(bxDist(z.x,z.y)<1.7)bxHit(z.d,{n:'Plazma UMD',x:z.x,y:z.y,kx:player.px-z.x,ky:player.py-z.y,kb:1})}}}
  BX.Z=BX.Z.filter(z=>z.t>0&&!(z.k==='shock'&&z.r>28)&&!(z.k==='plasma'&&z.done))}
function bxBoomFx(x,y,r,c){const s=iso(x,y);sfx('boom');shake=Math.max(shake,7);flashes.push({x:s.x,y:s.y,r:r*46,ring:1,t:0,d:.4});puff(s.x,s.y,8,c||'120,100,80');if(F3.active)try{f3Explode(x,y,Math.min(1.1,r*.45),true)}catch(e){}}

/* ---------- AI (tylko u prowadzącego danego wroga) ---------- */
const bxRand=(a,b)=>a+Math.random()*(b-a);
function bxAI(e){const p=foeTarget(e)||player,dx=p.px-e.px,dy=p.py-e.py,d=Math.hypot(dx,dy),an=Math.atan2(dy,dx),low=k=>e.hp<=e.maxHp*k;
  if((e.busyT||0)>TIME)return true;e.pose=0;
  if(e.type==='bxUTS'){e.dT=e.dT||TIME+4;e.tT=e.tT||TIME+2;
    if(e.dT<TIME&&!e.stepping&&d<7){e.busyT=TIME+1.6;e.dT=TIME+bxRand(4.5,6.5);e.pose=1;face(e,p);for(let i=0;i<5;i++){const a=an+bxRand(-.55,.55),r=1.1+i*.55;bxZone({k:'venom',x:e.px+Math.cos(a)*r,y:e.py+Math.sin(a)*r,r:bxRand(.65,.85),t:5,dl:.5+i*.12,d:9})}bxEv({op:'snd',s:'geiger'});return true}
    if(low(.3)&&e.tT<TIME&&!e.stepping&&d<4){e.busyT=TIME+1.25;e.tT=TIME+bxRand(3.5,5);e.pose=2;bxZone({k:'blast',x:e.px,y:e.py,r:2.6,t:.85,d:15,kb:4,jump:1,n:'Ogon UTS',c:'200,160,110'});return true}
    return false}
  if(e.type==='bxUMD'){const o=bxO();e.sT=e.sT||TIME+7;e.vT=e.vT||TIME+2;
    if(e.sT-1.8<TIME&&!e.chg){e.chg=1;bxEv({op:'say',s:'UMD ŁADUJE PORAŻENIE — ZA OSŁONĘ!',fx:'alert'})}
    e.pose=(e.chg?1:0)+(low(.33)?2:0);
    if(e.sT<TIME){e.sT=TIME+15;e.chg=0;bxZone({k:'shock',x:e.px,y:e.py,r:.3,t:5,d:22});bxEv({op:'snd',s:'zap'})}
    if(low(.33)){if(!e.gun){e.gun=1;e.pT=TIME+1.5;bxEv({op:'say',s:'UMD WYSUWA DZIAŁKO PLAZMOWE!',fx:'alert'})}if(e.pT<TIME){e.pT=TIME+2.6;bxZone({k:'plasma',x:e.px,y:e.py,vx:Math.cos(an)*4.6,vy:Math.sin(an)*4.6,r:.5,t:4,d:14});bxEv({op:'snd',s:'zap'})}}
    if(e.vT<TIME||!e.go){e.vT=TIME+3.2;for(let i=0;i<20;i++){const x=o.x+3+((Math.random()*20)|0),y=o.y+3+((Math.random()*14)|0);if(passable(x,y)){e.go={x,y};break}}}
    if(e.cd<=0&&!e.stepping&&los(e.x,e.y,p.x,p.y)&&cheb(e,p)<=9)return false;
    if(!e.stepping&&e.go&&cheb(e,e.go)>1)stepToward(e,e.go,800);return true}
  if(e.type==='bxUKSM'){const D=e.drill||(e.drill=[100,100]);e.swT=e.swT||TIME+3;
    if(e.hid){if(e.swT<TIME){e.swT=TIME+4;bxZone({k:'blast',x:e.px,y:e.py,r:3.7,t:.9,d:11,kb:2,jump:1,n:'Wiertła UKSM',c:'150,130,110'});bxEv({op:'snd',s:'build'})}return true}
    if(e.under){if(e.upT<TIME&&!e.stepping){e.under=0;e.digT=TIME+bxRand(7,10);e.busyT=TIME+.9;bxZone({k:'blast',x:e.px,y:e.py,r:2.1,t:.05,d:16,kb:3,n:'UKSM spod ziemi',c:'110,80,50'})}else if(!e.stepping&&d>1)stepToward(e,p,1200);return true}
    const armed=D[0]>0||D[1]>0;if(armed){if(e.swT<TIME&&d<3.2&&!e.stepping){e.swT=TIME+3;e.busyT=TIME+.95;bxZone({k:'blast',x:e.px,y:e.py,r:2.3,t:.7,d:13,kb:3,jump:1,n:'Wiertła UKSM',c:'190,190,190'});bxEv({op:'snd',s:'build'});return true}}
    else if((e.digT||0)<TIME&&!e.stepping){e.under=1;e.upT=TIME+5;bxEv({op:'say',s:'UKSM SIĘ ZAKOPAŁ! Rzuć granat w kopiec.',fx:'alert'});bxEv({op:'needg'});return true}
    return false}
  if(e.type==='bxZPC'){e.pT=e.pT||TIME+4;e.aT=e.aT||TIME+6;e.fury=low(.3)?1:0;
    if(e.pT<TIME&&!e.stepping&&d<8){e.busyT=TIME+1.5;e.pT=TIME+(e.fury?bxRand(4,6):bxRand(6,8));e.pose=1;face(e,p);const n=e.fury?9:7;for(let i=0;i<n;i++){const a=an+(i-(n-1)/2)*.27,r=1.4+(i%3)*1.15;bxZone({k:'acid',x:e.px+Math.cos(a)*r,y:e.py+Math.sin(a)*r,r:.72,t:6,dl:.45+i*.06,d:10})}bxEv({op:'say',s:'CIEPŁA FURIA — kwas!'});bxEv({op:'snd',s:'geiger'});return true}
    if(e.aT<TIME&&!e.stepping&&d<9&&los(e.x,e.y,p.x,p.y)){e.busyT=TIME+1.45;e.aT=TIME+(e.fury?bxRand(3.5,5):bxRand(5,7));e.pose=2;face(e,p);let L=0;while(L<9&&!solid(Math.round(e.px+Math.cos(an)*(L+.4)),Math.round(e.py+Math.sin(an)*(L+.4))))L+=.25;bxZone({k:'arm',x:e.px,y:e.py,a:an,L,t:1.2,r:.5,d:16});return true}
    if(d<2.2&&!e.stepping&&e.cd>.2){const nx=e.x-Math.sign(dx),ny=e.y-Math.sign(dy);if(passable(nx,ny,e)){moveActor(e,[{x:nx,y:ny}]);return true}}
    return false}
  return e.type==='bxSens'||e.type==='bxZaw'||e.type==='bxKop'}
{const _re=rtEnemy;rtEnemy=function(e){if(!BX.on||!bxT(e)||e.net)return _re.apply(this,arguments);if(e.attacking)return;try{if(bxAI(e))return}catch(er){console.warn('bx ai',er)}return _re.apply(this,arguments)}}

/* ---------- zasady poziomów (gospodarz rajdu) ---------- */
function bxDrop(k,x,y){bxEv({op:'i',i:{id:bxMe().slice(0,4)+(BX.n++),k,x:Math.round(x*10)/10,y:Math.round(y*10)/10}})}
function bxKilled(t){const S=BX.S;if(!S)return;
  if(t.type==='bxSzczur'){if(!S.boss&&!S.turbo&&!S.lock){S.kills++;if(S.kills>=10&&S.teeth<5){S.kills=0;S.turbo=1;const o=BX_R[0],n=BX_NEST[(Math.random()*4)|0];bxSpawn('bxTurbo',o.x+n[0],o.y+n[1]);bxEv({op:'say',s:'TURBOSZCZUR!',fx:'alert'})}}if(Math.random()<.07)bxDrop('heal',t.x,t.y)}
  else if(t.type==='bxTurbo'){S.turbo=0;S.tooth={x:t.x,y:t.y};S.lock=10;bxEv({op:'say',s:'ZŁOTY ZĄB! Szafka otwarta na 10 s!',fx:'level'})}
  else if(t.type==='bxDron'){if(!S.boss&&!(S.sh>0)){S.kills++;if(S.kills>=10&&bxAlive('bxSens').length){S.kills=0;S.sh=10;bxEv({op:'say',s:'OSŁONY OPADŁY NA 10 s! Przeciążenie: strzelaj seriami!',fx:'level'})}}if(Math.random()<.08)bxDrop('heal',t.x,t.y)}
  else if(t.type==='bxKret'){S.kills++;if(S.kills>=10){S.kills=0;bxDrop('gren',t.x,t.y);bxDrop('gren',t.x+.7,t.y+.4);bxEv({op:'say',s:'Wypadły 2 granaty!'})}else if(Math.random()<.07)bxDrop('heal',t.x,t.y)}
  else if(t.type==='bxUTS'){for(const[i,k]of['ammo','weapon','heal'].entries())bxDrop(k,t.x+i-1,t.y+(i%2));bxCleared('UTS PADŁ! Zabierz łup. Winda na wschodzie działa.')}
  else if(t.type==='bxUMD'){bxEv({op:'shield'});bxCleared('UMD ZNISZCZONY! Masz TARCZĘ. Winda na wschodzie działa.')}
  else if(t.type==='bxUKSM'){for(const a of[...bxAlive('bxKop'),...bxAlive('bxKrecik'),...bxAlive('bxKret')])kill(a,null);bxDrop('heal',t.x,t.y);bxDrop('ammo',t.x+1,t.y);bxCleared('UKSM ROZPADA SIĘ NA ŚRUBY! Winda do kotłowni działa.')}
  else if(t.type==='bxZPC'){S.win=1;bxCleared('ZŁY PORUCZNIK CIEPŁY POKONANY!')}
  bxSend()}
function bxWipe(ty){for(const a of actors)if(bxT(a)&&(!ty||a.type===ty)&&a.alive&&!a.gone){a.alive=false;a.gone=true;a.netKill=1;try{if(bxMates().length)MP.room.emit('dead',{L:mpLayer(),k:netKey(a)}).catch(()=>{})}catch(e){}}}
function bxCleared(m){const S=BX.S;S.st='clear';S.boss=2;bxWipe();Q.bx.room=S.room<3?S.room+1:0;bxEv({op:'clr',m})}
function bxRules(dt){const S=BX.S,o=BX_R[S.room],r=BX.r||(BX.r={spawn:TIME+1,lug:0,kop:0});if(S.st!=='run'||TIME-BX.startT<2.2)return;const go=(n)=>r.spawn<TIME&&n>0;
  if(S.room===0){
    if(S.teeth<5&&!S.boss){if(go(1)&&bxAlive('bxSzczur').length<7){r.spawn=TIME+bxRand(.7,1.3);const n=BX_NEST[(Math.random()*4)|0];bxSpawn('bxSzczur',o.x+n[0],o.y+n[1])}}
    if(S.lock>0){S.lock-=dt;if(S.lock<=0){S.lock=0;S.tooth=null;bxEv({op:'tlost'});bxSend()}}
    if(S.teeth>=5&&!S.boss){S.boss=1;bxWipe('bxSzczur');bxSpawn('bxUTS',o.x+13,o.y+3);bxEv({op:'say',s:'Z SZAFKI WYŁAZI UTS — ULTRA TURBO SZCZUR!',fx:'big'});bxSend()}}
  if(S.room===1){if(S.sh>0)S.sh=Math.max(0,S.sh-dt);const n=bxAlive('bxSens').length;
    if(n){if(go(1)&&bxAlive('bxDron').length<5){r.spawn=TIME+bxRand(1,1.8);r.side=!r.side;bxSpawn('bxDron',o.x+(r.side?1:24),o.y+2+((Math.random()*16)|0))}}
    else if(!S.boss){S.boss=1;S.sh=0;bxWipe('bxDron');bxSpawn('bxUMD',o.x+13,o.y+4);bxEv({op:'say',s:'SENSORY PADŁY. NADLATUJE UMD — ULTRA MEGA DRON!',fx:'big'});bxSend()}}
  if(S.room===2){const B=bxBoss();if(!B)return;if(go(1)&&bxAlive('bxKret').length<(S.free?2:6)){r.spawn=TIME+bxRand(1.2,2.2)*(S.free?2.5:1);const x=o.x+2+((Math.random()*22)|0),y=o.y+2+((Math.random()*16)|0);if(passable(x,y)&&cheb(player,{x,y})>3&&Math.max(Math.abs(x-o.x-13),Math.abs(y-o.y-10))>2){bxSpawn('bxKret',x,y);bxEv({op:'dirt',x,y})}}
    if(B.bare&&B.hp<=B.maxHp*.3&&!S.mounds){S.mounds=1;for(const[x,y]of BX_KOP)bxSpawn('bxKop',o.x+x,o.y+y);bxEv({op:'say',s:'KOPCE KRETA! Zniszcz je, bo krety nie przestaną wychodzić.',fx:'alert'})}
    if(S.mounds)for(const k of bxAlive('bxKop')){if((k.spT||0)<TIME){k.spT=TIME+3.6;if(bxAlive('bxKrecik').length<8)bxSpawn('bxKrecik',k.x,k.y+1)}}}
  if(S.room===3){const B=bxBoss();if(!B)return;if(B.hp<=B.maxHp*.3&&!S.fury){S.fury=1;r.lug=TIME+1;bxEv({op:'say',s:'WRZĄCA FURIA CIEPŁEGO! Chmury radioaktywne — szukaj płynu Lugola!',fx:'big'});for(let i=0;i<4;i++)bxZone({k:'cloud',x:o.x+5+((i*5.3)%17),y:o.y+4+((i*7)%12),vx:bxRand(.5,1.1)*(i%2?1:-1),vy:bxRand(.3,.8)*(i%3?1:-1),r:2.5,t:9999});bxSend()}
    if(S.fury&&r.lug<TIME){r.lug=TIME+8;bxDrop('lugol',o.x+3+Math.random()*20,o.y+3+Math.random()*14)}}}

/* ---------- zdarzenia (lokalnie i do drużyny) ---------- */
function bxEv(d){bxDo(d);if(bxMates().length)try{MP.room.emit('bx',d).catch(()=>{})}catch(e){}}
function bxTell(s,t){BX.msg=s;BX.msgT=TIME+(t||2.6)}
function bxDo(d,from){switch(d.op){
  case'say':bxTell(String(d.s).slice(0,120),d.fx==='big'?4.5:2.8);log(String(d.s).slice(0,120),d.fx?'l-dmg':'l-sys');if(d.fx==='alert')sfx('alert');if(d.fx==='level')sfx('level');if(d.fx==='big'){sfx('boom');sfx('alert');shake=12}if(d.fx==='boom')bxBoomFx(+d.x,+d.y,1.6);break;
  case'snd':if(['geiger','zap','build','swing','alert'].includes(d.s))sfx(d.s);break;
  case'z':if(d.z&&d.z.k)bxAddZ(Object.assign({},d.z));break;
  case'i':if(d.i)BX.I.push(Object.assign({},d.i,{b:TIME}));if(BX.I.length>24)BX.I.shift();break;
  case'gren':bxGren(+d.x,+d.y);break;
  case'steam':{const s=iso(d.x,d.y);sfx('hsboom');for(let i=0;i<5;i++)puff(s.x+(Math.random()-.5)*60,s.y-10-Math.random()*20,5,'225,225,225');if(F3.active)for(let i=0;i<10;i++)puff3(+d.x+(Math.random()-.5)*4,.4+Math.random(),+d.y+(Math.random()-.5)*4,0xe0e0e0,2,1.3,1.6,.6);break}
  case'dirt':{const s=iso(d.x,d.y);puff(s.x,s.y,5,'90,66,44');if(F3.active)puff3(+d.x,.2,+d.y,0x5a4028,4,.5,.8,.5);break}
  case'tooth':if(BX.S)BX.S.tooth=null;break;
  case'tdone':if(bxLead()&&BX.S&&BX.S.lock>0){BX.S.teeth++;BX.S.lock=0;BX.S.tooth=null;bxEv({op:'say',s:`ZŁOTY ZĄB W SZAFCE: ${BX.S.teeth}/5`,fx:'level'});bxSend()}break;
  case'tlost':if(BX.tooth||(BX.S&&BX.S.tooth)){bxTell('Szafka się zatrzasnęła — ząb przepadł.',2.5);log('Szafka się zatrzasnęła — ząb przepadł. Następny turboszczur, następna szansa.','l-dmg')}BX.tooth=false;break;
  case'needg':if(countItem(player.inv,'granat')<1){addItem(player.inv,'granat',1);log('Z kieszeni kombinezonu wypada zapasowy granat.','l-good');updateHUD()}break;
  case'shield':if(!Q.tarcza){Q.tarcza=1;log('TARCZA (klawisz Y albo przycisk): 10 s ochrony, ładowanie 60 s.','l-good')}else SHD.cd=0;try{shdBtn()}catch(e){}break;
  case'clr':BX.fight=false;BX.Z=BX.Z.filter(z=>z.k==='x');sfx('level');bxTell(d.m,5);log(d.m,'l-good');if(BX.S){BX.S.st='clear'}for(const a of actors)if(bxT(a)&&a.alive){a.alive=false;a.gone=true}if(state.mode==='combat')endCombat();if(BX.room===3)bxReward();setTimeout(()=>{try{if(BX.on&&state.mode==='explore')saveGame(true)}catch(e){}},600);break;
  case'go':if(bxLead()&&BX.S&&BX.S.st==='clear'&&BX.room===(d.r|0))bxStart(BX.room+1);break}}
function bxReward(){const first=!Q.bxRw;Q.bxRw=(Q.bxRw|0)+1;Q.bxDone=1;player.rad=Math.min(player.rad,20);
  if(first){const got=[];for(const k of['pozytron',...RN_SET])if(!has(k)&&!wearing(k)&&!(player.weapon&&player.weapon.id===k)){addItem(player.inv,k,1,k==='pozytron'?12:0);got.push(k)}addItem(player.inv,'ogniwo',24);addItem(player.inv,'sruby',400);gainXp(1200);
    log('NAGRODA RAJDU: POZYTRONOWY PISTOLET na UFO (+24 ogniwa) i cały LEGENDARNY KOMBINEZON NAPRAWCZY — hełm, kombinezon, rękawice, buty, peleryna, wszystko pomarańczowe. +1200 PD, 400 śrub.','l-good')}
  else{addItem(player.inv,'ogniwo',12);addItem(player.inv,'sruby',150);gainXp(300);log('Bunkier Ciepłego znowu czysty: +300 PD, 150 śrub, 12 ogniw.','l-good')}updateHUD()}
/* ---------- sieć ---------- */
function bxSend(){if(!BX.S||!bxLead()||!bxMates().length)return;const B=bxBoss(),c=BX.Z.filter(z=>z.k==='cloud').map(z=>[z.id,+z.x.toFixed(1),+z.y.toFixed(1),+z.vx.toFixed(2),+z.vy.toFixed(2)]);
  try{MP.room.emit('bx',{op:'st',t0:BX.t0,s:BX.S,c,b:B?[B.type,B.hid?1:0,B.under?1:0,B.drill||0,B.bare?1:0,B.pose|0,B.fury?1:0,B.gun?1:0,B.stunT>0?1:0]:0}).catch(()=>{})}catch(e){}}
function bxNet(m){if(!BX.on||!player)return;const d=m.data,from=String(m.peer||'');if(!d||typeof d!=='object'||from===bxMe()||!bxMates().some(r=>String(r.peer)===from))return;
  if(d.op!=='st'){bxDo(d,from);return}
  if(bxLead()&&!(d.t0<BX.t0||(d.t0===BX.t0&&from<bxMe())))return;
  if(bxLead())for(const a of actors)if(bxT(a)&&!a.net){a.alive=false;a.gone=true}
  BX.leadId=from;BX.leadT=TIME;const s=d.s;if(!s||typeof s!=='object')return;s.room=clamp(s.room|0,0,3);const ch=!BX.S||s.room!==BX.room;BX.S=s;if(ch){bxGo(s.room);BX.S=s}
  if(Array.isArray(d.c))for(const q of d.c){let z=BX.Z.find(w=>w.id===q[0]);if(!z){z={k:'cloud',id:q[0],r:2.5,t:9999,T:9999};BX.Z.push(z)}z.x=+q[1];z.y=+q[2];z.vx=+q[3];z.vy=+q[4]}
  if(Array.isArray(d.b)){const B=actors.find(a=>a.type===d.b[0]&&a.alive&&!a.gone);if(B){B.hid=d.b[1];B.under=d.b[2];if(Array.isArray(d.b[3]))B.drill=d.b[3];B.bare=d.b[4];B.pose=d.b[5];B.fury=d.b[6];B.gun=d.b[7];B.stunV=d.b[8]}}}
{const _ok=p2pOkEv;p2pOkEv=function(ev,d){if(ev==='bx'){try{return JSON.stringify(d).length<2600}catch(e){return false}}return _ok.apply(this,arguments)}}
{const reg=room=>{try{room.on('bx',m=>{if(MP.room===room&&!m.sameTab)try{bxNet(m)}catch(e){console.warn('bx net',e)}},()=>{})}catch(e){}};const _ma=mpAttach;mpAttach=function(room){const r=_ma.apply(this,arguments);reg(room);return r};if(MP.room)reg(MP.room)}

/* ---------- takt ---------- */
let BX_TM=performance.now();
setInterval(()=>{try{const now=performance.now(),dt=Math.min(.12,(now-BX_TM)/1000);BX_TM=now;if(!BX.on||!player||!Q)return;
  if(BX.dead!=null){const r=BX.dead;BX.dead=null;player.alive=true;sfx('death');if(r)log(r,'l-dmg');bxExit('dead');return}
  if(modalKind&&!bxMates().length){bxHud();return}
  const me=bxMe(),M=bxMates();if(!M.length)BX.leadId=me;else if(BX.leadId!==me&&TIME-BX.leadT>2.5){const ids=[me,...M.map(r=>String(r.peer))].sort();if(ids[0]===me){BX.leadId=me;BX.t0=Date.now()}}
  if(bxLead()&&!BX.S)bxStart(BX.room);const S=BX.S;if(!S){bxHud();return}
  // stan sali -> świat
  if(S.room===2){const o=BX_R[2];BX_MUR.forEach(([x,y],i)=>{const p=props[idx(o.x+x,o.y+y)];if(p&&p.type==='bxMur'&&p.hp&&!S.mur[i]){p.hp=0;p.block=0;const s=iso(o.x+x,o.y+y);puff(s.x,s.y-10,7,'120,100,80');if(F3.active)puff3(o.x+x,.6,o.y+y,0x8a7a64,6,.7,1.2,.5)}})}
  if(S.st==='run'&&TIME-BX.startT>2.2&&!BX.fight)BX.fight=true;
  if(BX.fight&&state.mode==='explore'&&player.alive&&!modalKind)startCombat();
  if(bxLead())bxRules(dt);
  bxZTick(dt);
  // przeciążenie przy opadniętych osłonach: szybki ogień i pełny magazynek
  if(S.sh>0&&S.room===1){player.cd=Math.min(player.cd||0,.12);if(player.weapon&&weaponOf(player).ranged){player.weapon.mag=weaponOf(player).magSize;player.reloadT=0}}
  // ząb i szafka
  if(S.room===0){if(S.tooth&&!BX.tooth&&bxDist(S.tooth.x,S.tooth.y)<1.15){BX.tooth=true;bxEv({op:'tooth'});sfx('pick');bxTell('Masz złoty ząb — biegnij do szafki!',2)}
    if(BX.tooth&&S.lock>0){const l=bxAt(BX_LOCK.x,BX_LOCK.y);if(bxDist(l.x,l.y)<1.9){BX.tooth=false;bxEv({op:'tdone'})}}else if(BX.tooth&&S.lock<=0)BX.tooth=false}
  // przedmioty z ziemi
  for(const i of BX.I)if(!i.g&&bxDist(i.x,i.y)<1.05){i.g=1;bxTake(i)}BX.I=BX.I.filter(i=>!i.g&&TIME-i.b<90);
  // skrzynia z amunicją
  {const a=bxAt(BX_AMMO.x,BX_AMMO.y);if(bxDist(a.x,a.y)<1.9&&BX.ammoT<TIME){const w=weaponOf(player);if(player.weapon&&w.ranged&&countItem(player.inv,w.ammo)<w.magSize*6){BX.ammoT=TIME+15;const q=w.magSize*4;addItem(player.inv,w.ammo,q);sfx('pick');log(`Skrzynia: ${ITEMS[w.ammo].name} ×${q}.`,'l-good');updateHUD()}}}
  // promieniowanie w kotłowni
  if(S.fury&&player.rad>=60){BX.radT=(BX.radT||0)-dt;if(BX.radT<=0){BX.radT=1.2;if(SHD.act<=0){player.hp-=3;floatText(player,'−3 rad','#b8ff70',.8);if(player.hp<=0)die('Promieniowanie z kotłowni wypaliło cię od środka.');else updateHUD()}}}
  // winda
  if(S.st==='clear'){const l=bxAt(BX_LIFT.x,BX_LIFT.y);if(bxDist(l.x,l.y)<.75&&!modalKind&&(BX.liftT||0)<TIME){BX.liftT=TIME+2;if(BX.room===3){bxExit('win');return}bxEv({op:'go',r:BX.room})}}
  BX.sendT-=dt;if(BX.sendT<=0){BX.sendT=.25;bxSend()}
  if((BX.musT||0)<TIME){BX.musT=TIME+1;bxMusic()}bxHud()}catch(e){console.warn('bx',e)}},50);
setInterval(()=>{if(!BX.on&&BX.mus)bxMusic()},700);
function bxMusic(){const want=BX.on&&!muted&&ZMUS.on&&!(typeof BM!=='undefined'&&BM.play);if(want){BK.st='play';BK.room=BX.room;BK.boss=bxBoss()||null;if(!BX.mus){BX.mus=1;bkMusic(true)}}else if(BX.mus){BX.mus=0;bkMusic(false)}}
function bxTake(i){sfx('pick');const s=t=>{log(t,'l-good');floatText(player,t.slice(0,28),'#ffe0a0',.9)};
  if(i.k==='gren'){addItem(player.inv,'granat',1);s('+1 granat (G)')}
  else if(i.k==='lugol'){BX.imm=TIME+5;if(player.rad>0){player.rad=Math.max(0,player.rad-60);s('Płyn Lugola: skażenie −60')}else{addItem(player.inv,'lugol',1);s('+1 płyn Lugola')}}
  else if(i.k==='heal'){const h=Math.round(player.maxHp*.35);player.hp=Math.min(player.maxHp,player.hp+h);sfx('heal');s(`Leczenie +${h} PŻ`)}
  else if(i.k==='ammo'){const am=player.weapon&&ITEMS[player.weapon.id].ammo||'a762',q=20+((Math.random()*25)|0);addItem(player.inv,am,q);s(`Naboje: ${ITEMS[am].name} ×${q}`)}
  else if(i.k==='weapon'){const pool=Object.keys(ITEMS).filter(k=>{const it=ITEMS[k];return it.type==='weapon'&&it.ranged&&!it.noLoot&&!it.unique&&it.t>=2&&it.t<=4&&it.price});const id=pool[(Math.random()*pool.length)|0]||'kbk';addItem(player.inv,id,1,ITEMS[id].magSize||0);if(ITEMS[id].ammo)addItem(player.inv,ITEMS[id].ammo,(ITEMS[id].magSize||6)*3);s(`Broń: ${ITEMS[id].name}!`)}updateHUD()}

/* ---------- szybki granat w bunkrze: klawisz G albo przycisk ---------- */
{const _tc=throwCheck;throwCheck=function(t){const w=_tc.apply(this,arguments);if(BX.on&&w==='Przeszkoda'&&!walls[idx(t.x,t.y)]&&los(player.x,player.y,t.x,t.y))return'';return w}}
{const _gr=grenadeRange;grenadeRange=function(){const r=_gr.apply(this,arguments);return BX.on?Math.max(8,r):r}}
function bxNadeAt(){const ok=t=>t&&inb(t.x,t.y)&&!throwCheck(t);
  if(FP.on){let last=null;const cx=Math.cos(FP.a),cy=Math.sin(FP.a),pt=F3.active?F3.pitch||0:0,mx=pt<-.12?clamp(1.2/Math.tan(-pt),1.5,grenadeRange()):grenadeRange();for(let d=1;d<=mx;d+=.25){const t={x:Math.round(FP.x+cx*d),y:Math.round(FP.y+cy*d)};if(!inb(t.x,t.y)||walls[idx(t.x,t.y)])break;const hit=solid(t.x,t.y)||actors.some(a=>bxT(a)&&a.alive&&!a.gone&&Math.hypot(a.px-FP.x-cx*d,a.py-FP.y-cy*d)<.7);if(ok(t))last=t;if(hit)break}return last}
  if(!BX.nadeTouch&&hover&&hover.tile&&ok(hover.tile))return hover.tile;
  const S=BX.S||{},B=bxBoss(),C=[];if(B&&B.under)C.push({x:Math.round(B.px),y:Math.round(B.py)});
  if(S.room===2&&!S.free)BX_MUR.map(([x,y],i)=>S.mur[i]?bxAt(x,y):null).filter(Boolean).sort((a,b)=>cheb(player,a)-cheb(player,b)).forEach(t=>C.push(t));
  actors.filter(a=>bxT(a)&&a.alive&&!a.gone&&a.type!=='bxZaw').sort((a,b)=>cheb(player,a)-cheb(player,b)).forEach(a=>C.push({x:a.x,y:a.y}));return C.find(ok)||null}
function bxNade(touch){if(!BX.on||!player.alive||modalKind||busy)return;const e=player.inv.find(x=>x.id==='granat');if(!e){bxTell('Brak granatów — 10 kretoszczurów daje 2.',1.6);sfx('empty');return}if((player.cd||0)>.9)return;
  BX.nadeTouch=touch;const t=bxNadeAt();BX.nadeTouch=false;if(!t){bxTell('Za daleko albo zasłonięte.',1.4);sfx('click');return}aimMode={type:'throw',e};throwGrenade({x:t.x,y:t.y})}
addEventListener('keydown',e=>{if(!BX.on||e.repeat||e.ctrlKey||e.metaKey||(e.key!=='g'&&e.key!=='G')||modalKind||(e.target&&/^(INPUT|TEXTAREA)$/.test(e.target.tagName)))return;e.preventDefault();e.stopImmediatePropagation();bxNade(false)},true);
