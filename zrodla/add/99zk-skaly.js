/* ================= 116: NATURALNE SKAŁY =================
   Urwiska i skały powstają w planie z prostokątów. Tu, już na gotowej mapie, dostają naturalne kształty:
   1. skaly116() wygina brzegi szumem (ściana zostaje ścianą, przejście przejściem) i omija wszystko, co ważne: budynki, drogi,
      skrzynie, postacie, wodę. Im bliżej takiego miejsca, tym słabsze wygięcie.
   2. Wysokość rośnie w głąb masywu (w.nh), więc płaska płyta zamienia się w grzbiety. Brzeg jest poszarpany i niski.
   3. Rysowanie przesuwa bloki o ułamek pola, żeby krawędź nie szła po kratce. */

const SK16={on:1};
const skala=w=>!!w&&(w.t==='cliff'||w.t==='rock');
const SK_LUZ=new Set(['tree','rock','reeds','tires','barrel','grzyb']);   // to może zniknąć pod skałą
const SK_STALE=new Set(['road_l','asphalt','rails','planks','concrete','floor','floor_m','water','plesn','rad','tar','plesn']);

/* sadzawki: brzeg z zatoczkami zamiast prostokąta (Wielki Staw ma własny plan i zostaje) */
function sadzawki116(){
  const G0=ground.slice(),wo=(x,y)=>inb(x,y)&&G0[idx(x,y)]==='water'&&!STW.dep[idx(x,y)],bl=new Set();
  for(const L of LORE_AT)if(L.at)for(let b=-2;b<=2;b++)for(let a=-2;a<=2;a++)bl.add((L.at.x+a)+','+(L.at.y+b));for(const c of actors)for(let b=-2;b<=2;b++)for(let a=-2;a<=2;a++)bl.add((c.x+a)+','+(c.y+b));
  for(let y=1;y<GYS+30;y++)for(let x=1;x<GX1-1;x++){let n=0,ok=0;for(let b=-2;b<=2;b++)for(let a=-2;a<=2;a++)if(wo(x+a,y+b)){n++;ok=1}if(!ok||n===25||bl.has(x+','+y))continue;
    const i=idx(x,y),v=n/25+(fnoise(x/4.3,y/4.3,1661)-.5)*.75+(hash2(x,y,1662)-.5)*.1,w=wo(x,y);
    if(w&&v<.4){ground[i]=hash2(x,y,1663)<.6?'mud':'sand';if(hash2(x,y,1664)<.3&&!props[i])props[i]=Object.assign({type:'reeds',v:1,seed:x*131+y},PROPDEF.reeds)}
    else if(!w&&v>.5&&!walls[i]&&!containers[i]&&NAT116.has(ground[i])&&(!props[i]||SK_LUZ.has(props[i].type)&&!props[i].lore)){let dr=0;for(let b=-2;b<=2;b++)for(let a=-2;a<=2;a++)if(inb(x+a,y+b)){const j=idx(x+a,y+b);if(SK_STALE.has(G0[j])&&G0[j]!=='water'||walls[j]||containers[j])dr=1}if(!dr){ground[i]='water';props[i]=null}}}
}
function skaly116(){
  const W0=walls.slice(),E0=ELEV.slice(),G0=ground.slice(),w=GX1-GX0,h=GY1,at=(x,y)=>y*w+x-GX0,M=w*h;
  // --- co jest nietykalne
  const st=new Uint8Array(M),znak=(x,y,r=0)=>{x=Math.round(x);y=Math.round(y);for(let b=-r;b<=r;b++)for(let a=-r;a<=r;a++)if(inb(x+a,y+b))st[at(x+a,y+b)]=1};
  for(let y=0;y<h;y++)for(let x=GX0;x<GX1;x++){const i=idx(x,y),q=walls[i],p=props[i];if(q&&!skala(q)||containers[i]||SK_STALE.has(ground[i])&&!(x<-82&&y<90&&ground[i]==='concrete')||p&&!(SK_LUZ.has(p.type)&&!p.lore&&!(p.type==='barrel'&&p.kind!=='rust')))st[at(x,y)]=1}
  for(const a of actors){znak(a.x,a.y,1);if(a.home)znak(a.home.x,a.home.y)}for(const c of corpses)znak(c.x,c.y,1);
  for(const L of LORE_AT)if(L.at)znak(L.at.x,L.at.y,1);for(const s of SPAWNS)znak(s.x,s.y,1);for(const k in NPC_EXIT)znak(NPC_EXIT[k].x,NPC_EXIT[k].y,1);for(const q of KR_ROUTE)znak(q[0],q[1],1);
  for(const k in SOUTH)znak(SOUTH[k].x,SOUTH[k].y,1);for(const k in IQP)if(IQP[k]&&IQP[k].x!=null)znak(IQP[k].x,IQP[k].y,1);
  for(let y=33;y<=40;y++)for(let x=-6;x<=2;x++)znak(x,y);for(let y=74;y<=78;y++)for(let x=-5;x<=2;x++)znak(x,y);      // przejazd i przejście pod wiaduktem
  for(const[x0,x1,y0,y1]of[[-6,-2,62,108],[-43,-38,82,110],[-83,-74,18,19]])for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)if(['gravel','dirt'].includes(ground[idx(x,y)])&&!walls[idx(x,y)])znak(x,y);   // ścieżki
  // odległość od nietykalnych pól
  const fala=(src,mx)=>{const d=new Uint8Array(M).fill(mx),q=[];for(let i=0;i<M;i++)if(src(i)){d[i]=0;q.push(i)}for(let k=0;k<q.length;k++){const i=q[k],v=d[i]+1;if(v>=mx)continue;const x=i%w,y=(i/w)|0;for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++){const X=x+a,Y=y+b;if(X<0||Y<0||X>=w||Y>=h)continue;const j=Y*w+X;if(d[j]>v){d[j]=v;q.push(j)}}}return d};
  const ds=fala(i=>st[i],8);
  // --- skarpa na zachodnim skraju świata dostaje zatoki i występy
  const grub=(x,y)=>Math.max(0,(fnoise(3.5,y/6.5,1604)-.3)*7);
  // --- cienkie grzbiety pogrubiamy, żeby po wygięciu nie miały dziur
  const zr=new Int32Array(M).fill(-1);                                       // pole, z którego bierzemy skałę (−1 = pusto)
  const S=(x,y)=>skala(W0[idx(clamp(x,GX0,GX1-1),clamp(y,0,h-1))]);
  for(let y=0;y<h;y++)for(let x=GX0;x<GX1;x++)if(S(x,y))zr[at(x,y)]=idx(x,y);
  for(let y=0;y<h;y++)for(let x=GX0;x<GX1;x++){if(!S(x,y)||Math.hypot(x-LYS.x,y-LYS.y)<LYS.R+3)continue;const px=!S(x-1,y)&&!S(x+1,y),py=!S(x,y-1)&&!S(x,y+1);if(!px&&!py)continue;
    for(const[a,b]of px?[[-1,0],[1,0]]:[[0,-1],[0,1]]){const X=x+a,Y=y+b;if(X<GX0||X>=GX1||Y<0||Y>=h||st[at(X,Y)]||zr[at(X,Y)]>=0||ds[at(X,Y)]<2)continue;zr[at(X,Y)]=idx(x,y)}}
  for(let y=0;y<h;y++)for(let x=-106;x<-98;x++){const j=at(x,y);if(zr[j]<0&&!st[j]&&ds[j]>1&&y<112&&x+107<=grub(x,y)&&S(-107,y))zr[j]=idx(-107,y)}
  // --- wygięcie: nowe pole patrzy, co było obok
  const wyg=(x,y,s)=>((fnoise(x/19,y/19,s)-.5)*8.4+(fnoise(x/8,y/8,s+1)-.5)*7+(fnoise(x/3.1,y/3.1,s+2)-.5)*2.6);
  const nz=new Int32Array(M).fill(-1);
  for(let y=0;y<h;y++)for(let x=GX0;x<GX1;x++){const j=at(x,y);if(st[j]||x<=-107&&y<100&&S(x,y)){nz[j]=S(x,y)?idx(x,y):-1;continue}
    const rr=Math.hypot(x-LYS.x,y-LYS.y);
    if(rr<LYS.R+6){ // Łysica: szlak na szczyt zostaje, rośnie tylko postrzępione podnóże
      nz[j]=zr[j];if(nz[j]<0&&rr>LYS.R-1&&ds[j]>1){const g=rr-Math.max(0,fnoise(x/4.4,y/4.4,1605)*7-1.6),X=Math.round(LYS.x+(x-LYS.x)*g/rr),Y=Math.round(LYS.y+(y-LYS.y)*g/rr);if(inb(X,Y)&&Math.hypot(X-LYS.x,Y-LYS.y)>LYS.R-2)nz[j]=zr[at(X,Y)]}continue}
    const sila=clamp((ds[j]-1)/3,0,1);if(sila<=0){nz[j]=zr[j];continue}
    const X=clamp(Math.round(x+wyg(x,y,1601)*sila),GX0,GX1-1),Y=clamp(Math.round(y+wyg(x,y,1611)*sila),0,h-1);nz[j]=zr[at(X,Y)]}
  // --- pojedyncze zęby i dziury wygładzamy
  for(let k=0;k<2;k++){const c=nz.slice();for(let y=1;y<h-1;y++)for(let x=GX0+1;x<GX1-1;x++){const j=at(x,y);if(st[j])continue;let n=0,q=-1;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const v=c[at(x+a,y+b)];if(v>=0){n++;q=v}}if(c[j]>=0&&n===0)nz[j]=-1;else if(c[j]<0&&n>=4)nz[j]=q}}
  // --- co było osiągalne, ma takie zostać; odcięte kieszenie zamykamy skałą
  const twardo=(x,y)=>{const j=at(x,y),i=idx(x,y),p=props[i];return nz[j]>=0||walls[i]&&!skala(walls[i])||p&&p.block&&!SK_LUZ.has(p.type)};
  const seen=new Uint8Array(M),kol=[];for(let y=0;y<h;y++)for(let x=GX0;x<GX1;x++){const j0=at(x,y);if(seen[j0]||twardo(x,y))continue;const L=[j0];let waz=0;seen[j0]=1;for(let k=0;k<L.length;k++){const a=L[k]%w+GX0,b=(L[k]/w)|0;if(st[L[k]])waz=1;for(const[u,v]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=a+u,Y=b+v;if(X<GX0||Y<0||X>=GX1||Y>=h)continue;const j=at(X,Y);if(!seen[j]&&!twardo(X,Y)){seen[j]=1;L.push(j)}}}if(!waz&&L.length<400)kol.push(L)}
  for(const L of kol)for(const j of L){const x=j%w+GX0,y=(j/w)|0;let q=-1;for(let r=1;r<9&&q<0;r++)for(let b=-r;b<=r&&q<0;b++)for(let a=-r;a<=r&&q<0;a++){const X=x+a,Y=y+b;if(X>=GX0&&Y>=0&&X<GX1&&Y<h&&nz[at(X,Y)]>=0)q=nz[at(X,Y)]}if(q>=0)nz[j]=q}
  // --- skraj świata: masyw kończy się nierówno, a nie równo z mapą (te pola i tak są poza zasięgiem)
  {const g0=fala(i=>nz[i]<0,8),kr=[];for(let y=0;y<h;y++)for(let x=GX0;x<GX1;x++){const j=at(x,y),e=Math.min(x-GX0,GX1-1-x,y,h-1-y);if(nz[j]<0||e>4||st[j])continue;const n=fnoise((x-y)/5.5,(x+y)/9,1606)*6.5-1.4;if(e<n&&g0[j]>=3+(e>1?1:0))kr.push(j)}for(const j of kr)nz[j]=-2}
  // poziom gruntu pod usuniętą skałą: taki jak na najbliższym polu, które było otwarte (dno wąwozu leży niżej)
  const pod=new Float32Array(M);{const q=[],v=new Uint8Array(M);for(let y=0;y<h;y++)for(let x=GX0;x<GX1;x++)if(!skala(W0[idx(x,y)])){const j=at(x,y);pod[j]=E0[idx(x,y)];v[j]=1;if(nz[j]<0)q.push(j)}
    for(let k=0;k<q.length;k++){const x=q[k]%w,y=(q[k]/w)|0;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+b;if(X<0||Y<0||X>=w||Y>=h)continue;const j=Y*w+X;if(v[j]||nz[j]>=0)continue;v[j]=1;pod[j]=pod[q[k]];q.push(j)}}}
  // --- zapis na mapę
  const gl=fala(i=>nz[i]===-1,8);                                                // odległość od brzegu masywu
  for(let y=0;y<h;y++)for(let x=GX0;x<GX1;x++){const j=at(x,y),i=idx(x,y),z=nz[j],byla=skala(W0[i]);
    if(z<0){if(byla){walls[i]=null;ground[i]=hash2(x,y,1621)<.45?'gravel':hash2(x,y,1622)<.5?'dirt':'rubble';ELEV[i]=pod[j]}continue}
    const s=W0[z],d=gl[j],gora=Math.hypot(x-LYS.x,y-LYS.y)<LYS.R+4,ro=s.t==='rock';
    if(!byla){props[i]=null;delete containers[i];ground[i]=G0[z]}
    // wysokość rysowania: niski, poszarpany brzeg, dalej grzbiety; nigdy tyle, żeby zasłonić ścieżkę za masywem
    const g=fnoise(x/5.5,y/5.5,1631),nh=gora?30+E0[z]*7+(g-.5)*20:Math.min(26*d+18,(ro?30:32)+(d-1)*(ro?10:19)*(.3+g*1.25)+(g-.5)*18);
    walls[i]={t:'cliff',ro:ro?1:0,h:byla?W0[i].h:s.h,v:(x*7+y*3)%3,nh:clamp(Math.round(nh),22,gora?92:122)};
    ELEV[i]=gora?E0[z]:Math.max(.9,Math.min(1.1+(d-1)*.75*(.5+g),6.2)+(g-.5)*.9)}
  // głazy u stóp skał: rzadko i tylko tam, gdzie jest luźno
  for(let y=1;y<h-1;y++)for(let x=GX0+1;x<GX1-1;x++){const j=at(x,y),i=idx(x,y);if(nz[j]>=0||gl[j]||walls[i]||props[i]||ds[j]<4||hash2(x,y,1641)>.1)continue;let sk=0,wl=1;for(let b=-2;b<=2;b++)for(let a=-2;a<=2;a++){if(!inb(x+a,y+b))continue;const q=skala(walls[idx(x+a,y+b)]);if(Math.abs(a)<2&&Math.abs(b)<2){if(q)sk++;if(props[idx(x+a,y+b)])wl=0}}
    if(!sk||sk>3||!wl)continue;let ob=0,pr=0;for(const[a,b]of[[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]]){const q=solid(x+a,y+b)?1:0;if(q!==pr)ob++;pr=q}if(ob<=2)props[i]=Object.assign({type:'rock',v:(hash2(x,y,1642)*4)|0,seed:(x*73856093^y*19349663)>>>0},PROPDEF.rock)}
}

/* ---------- widok z góry: wyższe grzbiety i krawędź poza kratką ---------- */
const skOf=(x,y,s)=>(fnoise(x/2.3,y/2.3,s)-.5)*.62;
{const _w=sxWall;sxWall=function(w,x,y){if(!w||w.nh==null||SX.off||SX.fail)return _w.apply(this,arguments);
  const ro=!!w.ro,h=clamp(Math.round(w.nh/16)*16,32,112),H=h/SXV,a=x&3,b=y&3,mo=ro?0:(fnoise(x/5,y/5,642)>.5?2:0);
  return sxGet(['w','n',ro?1:0,h,a,b,mo].join(),()=>sxRock(H,a,b,mo,ro),[-.66,0,-.66,.66,H+.2,.66],e=>{e.th=h;if(mo>1)sxTuft(e,a*7+b*31+mo,mo-1)})}}
{const _c=g2CliffImg;g2CliffImg=function(w,x,y,d){if(!w||!w.ro)return _c.apply(this,arguments);return _c.call(this,w._ro||(w._ro=Object.assign({},w,{t:'rock',ro:0})),x,y,d)}}
{const _g=g2Wall;g2Wall=function(w,o){if(!w||w.nh==null)return _g.apply(this,arguments);const u=skOf(o.x,o.y,1651),v=skOf(o.x,o.y,1652),dx=(u-v)*TW/2,dy=(u+v)*TH/2;ctx.save();ctx.translate(o.sx+dx,o.sy+dy);ctx.scale(1.16,1.1);ctx.translate(-o.sx,-o.sy);try{return _g.apply(this,arguments)}finally{ctx.restore()}}}

/* ---------- brzeg wody: grunt zachodzi na wodę nierówną linią ---------- */
const BRZ=new Map();
function brzeg16(t,e,v,src){const k=t+e+v;let c=BRZ.get(k);if(c)return c;const S=2,P=8;c=document.createElement('canvas');c.width=(TW+P*2)*S;c.height=(TH+P*2)*S;const g=c.getContext('2d');g.scale(S,S);g.translate(TW/2+P,TH/2+P);
  const T=[0,-TH/2],R=[TW/2,0],B=[0,TH/2],L=[-TW/2,0],[a,b]=[[R,B],[T,L],[B,L],[R,T]][e],r=mulberry32(v*57+e*13+hs(t)),n=9,Q=[],am=5+r()*5,f1=1+r()*1.6,p=r()*6;
  for(let q=0;q<=n;q++){const u=q/n,x=a[0]+(b[0]-a[0])*u,y=a[1]+(b[1]-a[1])*u,m=Math.sin(u*Math.PI),z=(5.5+m*(Math.sin(u*6.28*f1+p)*am*.7+(r()-.5)*3.4))/TW*2;Q.push([x-x*z,y-y*z])}
  const linia=o=>{g.moveTo(Q[0][0]*o,Q[0][1]*o);for(let q=1;q<n;q++)g.quadraticCurveTo(Q[q][0]*o,Q[q][1]*o,(Q[q][0]+Q[q+1][0])/2*o,(Q[q][1]+Q[q+1][1])/2*o);g.lineTo(Q[n][0]*o,Q[n][1]*o)};
  g.beginPath();linia(.93);g.lineWidth=5;g.strokeStyle='rgba(120,150,140,.16)';g.stroke();
  g.save();g.beginPath();linia(1);g.lineTo(b[0]*1.05,b[1]*1.05);g.lineTo(a[0]*1.05,a[1]*1.05);g.closePath();g.clip();for(const[dx,dy]of[[0,0],[TW/2,TH/2],[-TW/2,-TH/2],[-TW/2,TH/2],[TW/2,-TH/2]])g.drawImage(src,dx-TW/2-1,dy-TH/2-1,TW+2,TH+2);
  g.restore();g.beginPath();linia(1);g.lineWidth=2.6;g.strokeStyle='rgba(20,16,10,.38)';g.stroke();g.beginPath();linia(.97);g.lineWidth=.9;g.strokeStyle='rgba(196,214,200,.3)';g.stroke();BRZ.set(k,c);return c}
{const _d=detDraw2D;detDraw2D=function(Lx,Rx,Ty,By){try{if(g2Surf()&&!SX.off&&!SX.fail)immTiles(Lx,Rx,Ty,By,(x,y,i)=>{if(ground[i]!=='water'||!explored[i])return;const sx=(x-y)*TW/2,sy=(x+y)*TH/2;
    [[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b],e)=>{if(!inb(x+a,y+b))return;const j=idx(x+a,y+b);let t=ground[j];if(t==='water'||walls[j]&&!skala(walls[j]))return;if(!NAT116.has(t))t=t==='planks'||t==='asphalt'||t==='rails'?null:'dirt';if(!t)return;const src=sxTile(t,x+a,y+b,gvar[j]);if(!src)return;ctx.drawImage(brzeg16(t,e,tileHash(x*3+e,y)&3,src),sx-TW/2-8,sy-TH/2-8,TW+16,TH+16)})})}catch(e){if(!BRZ.err){BRZ.err=1;console.warn('brzeg',e)}}return _d.apply(this,arguments)}}
