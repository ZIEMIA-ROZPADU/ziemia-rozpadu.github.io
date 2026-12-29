/* ================= v120: OGIEŃ =================
   Płomień to 24 klatki policzone raz z szumu, który płynie w górę i zapętla się bez skoku (KL21, dwie odmiany).
     plomien21(c,x,y,wys,ziarno,moc) — rysuje płomień w 2D, podstawa w (x,y). Tego samego używają ogniska (sxFlame), pochodnia, płonące pola i postacie.
     w 3D te same klatki są teksturami (tex21); każdy addFlame podmienia je sam przed narysowaniem.
   Kłęby ognia, iskry i dym to cząstki w świecie (OG21.p), wspólne dla 2D i 3D: klab21, iskry21, strumien21 (miotacz), wybuch21.
   Ślady po ogniu na ziemi: OG21.s, znikają po 40 sekundach i nie trafiają do zapisu. */
const OG21={k:null,b:null,tx:null,bt:null,p:[],s:[],t:0,pool:[],sc:null},OGN=24,OGW=52,OGH=80;
const szum21=(()=>{const H=new Float32Array(4096);const R=mulberry32(77);for(let i=0;i<4096;i++)H[i]=R();const h=(x,y)=>H[((x*73+y*179)&4095)];return(x,y,py)=>{const X=Math.floor(x),Y=Math.floor(y),f=x-X,g=y-Y,u=f*f*(3-2*f),v=g*g*(3-2*g),a=((Y%py)+py)%py,b=(a+1)%py;return(h(X,a)*(1-u)+h(X+1,a)*u)*(1-v)+(h(X,b)*(1-u)+h(X+1,b)*u)*v}})();
const BAR21=[[0,120,16,4,0],[.12,168,28,6,.55],[.3,222,62,12,.92],[.5,248,122,24,1],[.7,255,190,62,1],[.88,255,236,150,1],[1,255,253,232,1]];
function barwa21(v,o){v=clamp(v,0,1);let i=1;while(i<BAR21.length-1&&BAR21[i][0]<v)i++;const a=BAR21[i-1],b=BAR21[i],k=(v-a[0])/(b[0]-a[0]);for(let q=0;q<4;q++)o[q]=a[q+1]+(b[q+1]-a[q+1])*k}
function klatki21(){if(OG21.k)return OG21.k;const L=[],o=[0,0,0,0];for(let w=0;w<2;w++)for(let f=0;f<OGN;f++){const c=document.createElement('canvas');c.width=OGW;c.height=OGH;const g=c.getContext('2d'),D=g.createImageData(OGW,OGH),q=f/OGN,ox=w*31+3;
  for(let y=0;y<OGH;y++){const v=1-y/(OGH-1);for(let x=0;x<OGW;x++){let u=(x/(OGW-1)-.5)*2;
    // języki: szum szybko w górę, mocniej szarpie czubek
    const n1=szum21(u*1.7+ox,(-v*2.3+q*4)+40,4),n2=szum21(u*3.6+ox+9,(-v*4.4+q*8)+40,8),n3=szum21(u*7+ox+17,(-v*7+q*16)+40,16);u+=(n1-.5)*1.05*v+(n2-.5)*.36*v;
    const sz=(v<.13?.5+v*2.7:.86*Math.pow(1-v,.62)+.09)*(w?.94:1),bok=1-Math.abs(u)/Math.max(.04,sz);let e=bok*1.18+(n2-.5)*.75*(.35+v)+(n3-.5)*.34-v*.5+(1-v)*.2;if(v<.05)e*=v/.05*.6+.4;e=clamp(e*1.18,0,1);barwa21(e,o);const i=(y*OGW+x)*4;D.data[i]=o[0];D.data[i+1]=o[1];D.data[i+2]=o[2];D.data[i+3]=o[3]*255*(1-Math.pow(Math.max(0,v-.8)/.2,2))}}
  g.putImageData(D,0,0);L.push(c)}return OG21.k=L}
/* kłęby: pięć wieków, od białego żaru do dymu */
function klebki21(){if(OG21.b)return OG21.b;return OG21.b=[['255,250,220','255,206,90'],['255,222,120','255,140,36'],['255,158,50','226,72,16'],['206,70,22','110,28,12'],['74,60,52','40,34,32']].map(([a,b],k)=>{const c=document.createElement('canvas');c.width=c.height=72;const g=c.getContext('2d'),R=mulberry32(k+5);for(let i=0;i<13;i++){const q=i?R()*6.283:0,d=i?8+R()*11:0,x=36+Math.cos(q)*d,y=36+Math.sin(q)*d,r=i?9+R()*8:21,G=g.createRadialGradient(x,y,0,x,y,r);G.addColorStop(0,`rgba(${i%3?b:a},${k>3?.3:.62})`);G.addColorStop(.6,`rgba(${b},${k>3?.16:.34})`);G.addColorStop(1,`rgba(${b},0)`);g.fillStyle=G;g.fillRect(0,0,72,72)}return c})}
const nrKl21=(z,sz)=>{const w=(z|0)&1;return w*OGN+(((Math.floor(TIME*(sz||19))+(z|0)*7)%OGN)+OGN)%OGN};
function plomien21(c,x,y,h,z,moc){z=Math.abs(Math.round(z||0));const K=klatki21()[nrKl21(z,17+z%5)],w=h*OGW/OGH*1.12,p=1+Math.sin(TIME*7+z*1.7)*.06,a=c.globalAlpha;c.save();c.globalAlpha=a*(moc==null?1:moc);const X=x-w/2,Y=y-h*p*.97;if(z&2){c.translate(x*2,0);c.scale(-1,1)}c.drawImage(K,X,Y,w,h*p);c.globalCompositeOperation='lighter';c.globalAlpha*=.3;c.drawImage(K,X-w*.09,Y-h*.05,w*1.18,h*p*1.07);c.restore()}
sxFlame=function(c,x,y,k,n){n=n||1;const W=(n-1)*4.4*k,z=Math.round(Math.abs(x*.13+y*.07))%40;
  if(n>2)plomien21(c,x-W*.36,y+.6*k,(19+n*1.5)*k,z+2,.95);if(n>1)plomien21(c,x+W*.38,y+.8*k,(17+n*1.6)*k,z+5,.95);plomien21(c,x,y+1.6*k,(n>1?24+n*2.4:19)*k,z,1);
  if(k>.8&&!PCTX&&c===ctx&&Math.random()<.05)smoke.push({x:x+(Math.random()-.5)*8,y:y-20*k,vx:(Math.random()-.5)*14,vy:-34-Math.random()*22,r:.9,gr:-.4,t:0,life:.9,a:1,col:'255,190,90'})};

/* ---------- płonąca ziemia (2D) ---------- */
{const _a=addHazard;addHazard=function(x,y){const n=hazards.length,r=_a.apply(this,arguments);if(hazards.length>n)hazards[hazards.length-1].t21=TIME;return r}}
const PLOM21=[[-.22,-.24,40],[.24,-.08,48],[-.2,.2,34],[.12,.34,29]];
function ziemiaOg21(){
  const S=OG21.s;for(let i=S.length-1;i>=0;i--){const q=S[i];if(TIME-q.t>40||q.t>TIME+1){S.splice(i,1);continue}if(q.L!==mpLayer()||!inb(q.x,q.y)||!explored[idx(q.x,q.y)])continue;const s=iso(q.x,q.y),a=clamp((40-TIME+q.t)/14,0,1),R=mulberry32(q.x*91+q.y*17);
    ctx.globalAlpha=.24*a;for(let k=0;k<4;k++)ell(ctx,s.x+(R()-.5)*24,s.y+(R()-.5)*12,18+R()*15,8+R()*7,'#0b0705');if(TIME-q.t<7){ctx.globalCompositeOperation='lighter';for(let k=0;k<6;k++){ctx.globalAlpha=(1-(TIME-q.t)/7)*(.35+.35*Math.sin(TIME*4+k*2));ell(ctx,s.x+(R()-.5)*36,s.y+(R()-.5)*16,1.5,.9,'#ff7a28')}ctx.globalCompositeOperation='source-over'}}
  ctx.globalAlpha=1;if(!hazards.length)return;const H=hazards.filter(h=>h.until>TIME-1&&inb(h.x,h.y)&&explored[idx(h.x,h.y)]).sort((a,b)=>(a.x+a.y)-(b.x+b.y));
  // żar pod płomieniami, wspólny dla sąsiednich pól
  for(const h of H){const s=iso(h.x,h.y),l=clamp((h.until-TIME)/1.6,0,1);ctx.globalAlpha=.5*l;ell(ctx,s.x,s.y,33,17,'#120804');ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=l*(.62+.12*Math.sin(TIME*9+h.x*3+h.y));ctx.translate(s.x,s.y);ctx.scale(1,.5);const g=ctx.createRadialGradient(0,0,2,0,0,40);g.addColorStop(0,'rgba(255,150,50,.75)');g.addColorStop(.5,'rgba(220,70,16,.42)');g.addColorStop(1,'rgba(160,30,0,0)');ctx.fillStyle=g;ctx.fillRect(-40,-40,80,80);ctx.restore();OSW.l.push({x:s.x,y:s.y-10,r:128+Math.sin(TIME*11+h.x)*8,c:'255,130,50',i:.7*l})}
  ctx.globalAlpha=1;for(const h of H){const s=iso(h.x,h.y),l=clamp((h.until-TIME)/1.6,0,1),w=clamp((TIME-(h.t21||0))/.4,.15,1),b=h.x*7+h.y*13;
    for(let i=0;i<4;i++){const P=PLOM21[i],R=hs(b+'|'+i)%1000/1000,Q=hs(i+'~'+b)%1000/1000,o=ISO(P[0]+(R-.5)*.3,P[1]+(Q-.5)*.22);plomien21(ctx,s.x+o[0],s.y+o[1]+4,P[2]*(.62+R*.75)*w*(.28+.72*l),b+i*3+(R*9|0),Math.min(1,l*1.5))}
    if(visible[idx(h.x,h.y)]&&l>.4){if(Math.random()<.05)iskry21(h.x,h.y,.3,1);if(Math.random()<.035)smoke.push({x:s.x+(Math.random()-.5)*20,y:s.y-26,vx:5,vy:-22,r:5,gr:15,t:0,life:1.9,a:.3,col:'38,32,30'})}}}
/* kto stoi w ogniu albo płonie, ma płomienie także przed sobą */
{const _d=drawActor;drawActor=function(a){const r=_d.apply(this,arguments);if(!a||!a.alive||FP.on||a.px==null)return r;const pl=a.pali>TIME,h=!pl&&hazards.length&&hazards.some(h=>h.until>TIME&&h.x===Math.round(a.px)&&h.y===Math.round(a.py));if(!pl&&!h||!inb(a.x,a.y)||!visible[idx(a.x,a.y)])return r;
  const s=iso(a.px,a.py),S=a.scale||1,z=Math.round(a.seed*10),n=a.beast||a.down;plomien21(ctx,s.x-8*S,s.y+4,16*S,z,.92);plomien21(ctx,s.x+8*S,s.y+4,18*S,z+3,.92);if(pl){plomien21(ctx,s.x-3*S,s.y-(n?4:13)*S,(n?16:23)*S,z+6,.82);if(!n)plomien21(ctx,s.x+4*S,s.y-27*S,20*S,z+9,.78)}return r}}

/* ---------- cząstki: x,y w polach, z wysokość ---------- */
function klab21(x,y,z,n,r0,r1,life,vz,o){for(let i=0;i<n;i++)OG21.p.push(Object.assign({k:0,x,y,z,vx:(Math.random()-.5)*.5,vy:(Math.random()-.5)*.5,vz:(vz||.6)*(.7+Math.random()*.6),t:0,life:life*(.8+Math.random()*.4),r0,r1,ob:Math.random()*6.28,vo:(Math.random()-.5)*4},o));if(OG21.p.length>300)OG21.p.splice(0,OG21.p.length-300)}
function iskry21(x,y,z,n,v=1){for(let i=0;i<n;i++)OG21.p.push({k:1,x:x+(Math.random()-.5)*.5,y:y+(Math.random()-.5)*.5,z,vx:(Math.random()-.5)*1.6*v,vy:(Math.random()-.5)*1.6*v,vz:(1.1+Math.random()*1.5)*v,t:0,life:.5+Math.random()*.7,r0:.02,r1:.01})}
function strumien21(x0,y0,x1,y1){const D=Math.hypot(x1-x0,y1-y0)||1,L=clamp(D+.4,2.6,4.6),dx=(x1-x0)/D,dy=(y1-y0)/D,m3=F3.active&&Math.hypot(x0-FP.x,y0-FP.y)<.3,z0=m3?.82:.72;if(m3){x0+=dx*.35-dy*.2;y0+=dy*.35+dx*.2}for(let i=0;i<46;i++){const v=L/.42*(.82+Math.random()*.3),b=(Math.random()-.5)*.22;klab21(x0+dx*.45,y0+dy*.45,z0,1,.05,.34+Math.random()*.16,.44,.12,{vx:(dx-dy*b)*v,vy:(dy+dx*b)*v,t:-i*.013,ham:1.5,str:1})}iskry21(x0+dx*L*.8,y0+dy*L*.8,.4,5,1.3)}
function wybuch21(x,y,s){for(let i=0;i<22;i++){const a=Math.random()*6.283,v=(1+Math.random()*2.4)*s;klab21(x,y,.15,1,.12*s,.34*s,.55+Math.random()*.3,1.1,{vx:Math.cos(a)*v,vy:Math.sin(a)*v,ham:3.6})}iskry21(x,y,.3,16,1.9);for(let i=0;i<5;i++)klab21(x,y,.5,1,.2*s,.55*s,1.5,.9,{t:-.25-i*.05,dym:1})}
{const _e=explodeFx;explodeFx=function(x,y,size){const r=_e.apply(this,arguments);try{if(!BX.on)wybuch21(x,y,clamp((size||1)*.85,.4,1.6))}catch(e){}return r}}
function ruch21(){const dt=clamp(TIME-OG21.t,0,.06);OG21.t=TIME;if(!dt)return;const P=OG21.p;for(let i=P.length-1;i>=0;i--){const p=P[i];p.t+=dt;if(p.t<0)continue;if(p.t>p.life){P.splice(i,1);continue}if(p.k){p.vz-=2.4*dt;if(p.z<0){p.z=0;p.vz=0;p.vx*=.6;p.vy*=.6}}else{const h=Math.exp(-(p.ham||1)*dt);p.vx*=h;p.vy*=h;p.ob+=p.vo*dt;if(p.str)p.vz+=1.7*dt}p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;if(p.str&&inb(Math.round(p.x),Math.round(p.y))&&walls[idx(Math.round(p.x),Math.round(p.y))]){p.vx*=.2;p.vy*=.2;p.str=0}}}
const wiek21=p=>{const k=p.t/p.life;return p.dym?4:k<.16?0:k<.38?1:k<.64?2:k<.86?3:4};
function ogRys21(){ruch21();slady21();const P=OG21.p;if(!P.length)return;const B=klebki21();
  for(const ps of[0,1])for(const p of P){if(p.t<0)continue;const k=p.t/p.life,w=wiek21(p);if((w>2?0:1)!==ps||p.k&&!ps)continue;const s=iso(p.x,p.y),X=s.x,Y=s.y-p.z*45;
    if(p.k){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=1-k*k;ctx.strokeStyle=k<.4?'#ffe6a0':'#ff8a30';ctx.lineWidth=1.5;const v=iso(p.x-p.vx*.035,p.y-p.vy*.035);ctx.beginPath();ctx.moveTo(X,Y);ctx.lineTo(v.x,v.y-(p.z-p.vz*.035)*45);ctx.stroke();continue}
    const r=(p.r0+(p.r1-p.r0)*Math.sqrt(k))*54;ctx.save();ctx.globalCompositeOperation=ps?'lighter':'source-over';ctx.globalAlpha=(w===4?.55:.8)*Math.min(1,(1-k)*2.6);ctx.translate(X,Y);ctx.rotate(p.ob);ctx.drawImage(B[w],-r,-r,r*2,r*2);ctx.restore()}
  ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}
/* ślad zostaje tam, gdzie zgasło */
const ZG21=new Map();function slady21(){const L=mpLayer(),N=new Set();for(const h of hazards){const k=h.x+','+h.y;N.add(k);if(!ZG21.has(k))ZG21.set(k,{x:h.x,y:h.y,L})}for(const[k,q]of ZG21){if(N.has(k)&&hazards.some(h=>h.x===q.x&&h.y===q.y&&h.until>TIME))continue;if(!OG21.s.some(s=>s.x===q.x&&s.y===q.y&&s.L===q.L&&TIME-s.t<2)){OG21.s=OG21.s.filter(s=>!(s.x===q.x&&s.y===q.y&&s.L===q.L));OG21.s.push({x:q.x,y:q.y,L:q.L,t:TIME})}if(!N.has(k))ZG21.delete(k)}if(OG21.s.length>120)OG21.s.splice(0,OG21.s.length-120)}
{const _r=resetRun;resetRun=function(){OG21.p.length=0;OG21.s.length=0;ZG21.clear();return _r.apply(this,arguments)}}

/* ---------- 3D ---------- */
function tex21(){if(OG21.tx)return OG21.tx;return OG21.tx=klatki21().map(c=>{const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t})}
function zyj21(sp,z){sp.onBeforeRender=function(){const T=tex21()[nrKl21(z,18+z%4)];if(this.material.map!==T){this.material.map=T;this.material.uniformsNeedUpdate=true}};sp.material.map=tex21()[0];return sp}
let zn21=0;{const _a=addFlame;addFlame=function(p,x,y,z,s,col){const f=_a.apply(this,arguments);try{zyj21(f,zn21=(zn21+3)%64);f.material.blending=THREE.NormalBlending;f.material.opacity=.9;if(!col)f.material.color.setHex(0xc4b8b0)}catch(e){}return f}}
{const _w=weaponModel;weaponModel=function(v){const g=_w.apply(this,arguments);try{if((W20.k||v)==='pochodnia')for(const[y,s,z]of[[.63,.3,2],[.6,.21,5]]){const f=zyj21(new THREE.Sprite(new THREE.SpriteMaterial({color:0xc4b8b0,depthWrite:false,transparent:true,map:tex21()[0]})),z);f.scale.set(s*.72,s*1.15,1);f.position.set(0,y,0);g.add(f)}}catch(e){console.warn('pochodnia 3d',e)}return g}}
{const _f=f3Render;f3Render=function(){try{if(F3.active&&F3.scene){ruch21();slady21();rys3d21()}}catch(e){if(!OG21.er){OG21.er=1;console.warn('ogień 3d',e)}}return _f.apply(this,arguments)}}
function rys3d21(){if(OG21.sc!==F3.scene){OG21.sc=F3.scene;OG21.pool=[]}if(!OG21.bt)OG21.bt=klebki21().map(c=>{const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t});const max=[70,130,200][jk19()],L=OG21.p.filter(p=>p.t>=0).slice(-max),Z=OG21.pool;
  while(Z.length<L.length){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:OG21.bt[0],transparent:true,depthWrite:false}));F3.scene.add(s);Z.push(s)}
  Z.forEach((s,i)=>{const p=L[i];if(!p){s.visible=false;return}s.visible=true;const k=p.t/p.life,w=p.k?0:wiek21(p),r=p.k?.035:(p.r0+(p.r1-p.r0)*Math.sqrt(k))*2.1,m=s.material;m.map=OG21.bt[w];m.blending=w>0?THREE.NormalBlending:THREE.AdditiveBlending;m.color.setHex(w?0xb0a49c:0x6a6460);m.opacity=(w===4?.4:p.k?1:.5)*Math.min(1,(1-k)*2.4);m.rotation=p.ob||0;s.scale.set(r,r,1);s.position.set(p.x,p.z+hWalk(p.x,p.y),p.y)})}
