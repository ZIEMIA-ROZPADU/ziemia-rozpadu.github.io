/* ================= 118: TORY I TRAMWAJ W 3D =================
   TOR18.P  perony: [oś, x, y] = środek wagonu na przystanku (kolejność jak w TRS),
   TOR18.E  odcinki [od, do, [x,y, x,y, …]] = wierzchołki toru; zakręty wygładza gladz18().
   Tory leżą na mapie świata (nie planu). tory18() sprząta spod nich drzewa i wraki, a teren dostaje łagodny profil (profil18).
   Wagon: 1 jednostka = 1,43 m (człowiek 1,22), więc wagon ma 9,4 × 1,74 × 2,2. Układ wagonu: x = przód, z = bok, y = 0 na szynie.
   TW18.L = wszystkie wagony, do których da się wejść: jeżdżący (TRW) i wraki (ściany 'bus'). Kolizje: wagBlok18(), podłoga: stopy18(). */
const TOR18={P:[['x',28,35],['y',57,48],['x',33,78],['x',71,77],['x',93,36],['x',96,46],['y',76,119],['x',67,133],['x',-14,41],['y',-1,137]],
  E:[[0,1,[34,35,38,35,51,35,57,41,57,42]],[1,4,[57,42,57,28,63,22,76,22,79,25,79,33,82,36,87,36]],[4,5,[99,36,102,36,106,40,106,43,103,46,102,46]],[1,3,[57,54,57,58,61,62,61,74,64,77,65,77]],[0,2,[34,35,38,35,40,35,43,38,43,75,40,78,39,78]],[2,3,[39,78,44,78,48,74,51,74,54,77,65,77]],[3,6,[77,77,79,77,84,82,84,109,89,114,89,122,82,129,79,129,76,126,76,125]],[6,7,[76,125,76,130,73,133]],[0,8,[22,35,16,35,8,35,0,35,-3,36,-4,38,-6,41,-8,41]],[7,9,[61,133,33,133,27,127,2,127,-1,130,-1,131]]],
  stare:[[36,77,126,77]],hal:[[7,24,17,24,19,24,21,26,21,32,24,35,26,35]],L:null,pola:null};
const WAG={L:9.4,W:1.74,pod:.42,okno:1.04,gora:1.74,dach:2.02,drz:[-2.85,2.15],dw:.5,kab:3.15};
function gladz18(P,n){for(let k=0;k<(n||3);k++){const o=[P[0]];for(let i=0;i+1<P.length;i++){const[a,b]=[P[i],P[i+1]];if(i)o.push([a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25]);if(i+2<P.length)o.push([a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75])}o.push(P[P.length-1]);P=o}return P}
const pary18=a=>{const o=[];for(let i=0;i<a.length;i+=2)o.push([a[i],a[i+1]]);return o};
// próbki co d wzdłuż łamanej: [x, y, kąt, droga]
function probki18(P,d){const o=[];let s=0,nx=0;for(let i=0;i+1<P.length;i++){const[a,b]=[P[i],P[i+1]],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<1e-6)continue;const an=Math.atan2(b[1]-a[1],b[0]-a[0]);while(nx<=s+l+1e-6){const t=(nx-s)/l;o.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,an,nx]);nx+=d}s+=l}return o}
function linie18(){if(TOR18.L)return TOR18.L;const L=[];TOR18.P.forEach(([o,x,y])=>L.push({P:o==='x'?[[x-6,y],[x+6,y]]:[[x,y-6],[x,y+6]],st:1}));for(const[a,b,q]of TOR18.E)L.push({P:gladz18(pary18(q)),a,b});for(const q of TOR18.stare)L.push({P:pary18(q),stare:1});for(const q of TOR18.hal)L.push({P:gladz18(pary18(q)),hal:1});return TOR18.L=L}
/* miejsca pod torami: po zbudowaniu mapy */
function tory18(){const S=new Map();for(const l of linie18())for(const[x,y]of probki18(l.P,.4))for(let b=-2;b<=2;b++)for(let a=-2;a<=2;a++){const X=Math.round(x)+a,Y=Math.round(y)+b,d=Math.hypot(X-x,Y-y);if(d<1.75&&inb(X,Y)){const i=idx(X,Y);if(!S.has(i)||S.get(i)>d)S.set(i,d)}}
  const lu=new Set(['tree','rock','reeds','tires','barrel','grzyb','car','sandbags']);
  for(const[i,d]of S){if(d>1.3)continue;const w=walls[i],p=props[i],x=xOf(i),y=yOf(i);if(w&&w.t==='cliff'&&x>=-3&&x<=3&&y>=18&&y<=34){walls[i]=null;ELEV[i]=0;ground[i]='gravel'}
    if(p&&lu.has(p.type)&&!p.lore&&!containers[i])props[i]=null;if(d<1&&!walls[i]&&['grass','dirt','sand','mud'].includes(ground[i]))ground[i]=hash2(x,y,1821)<.7?'gravel':'dirt'}
  TOR18.pola=S}
{const _r=rozsun;rozsun=function(){const r=_r.apply(this,arguments);try{tory18()}catch(e){console.error('tory',e)}return r}}

// punkt leży między szynami albo tuż obok (kamienie i trawa tam nie rosną)
function naTor18(x,y){let S=TOR18.s;if(!S){S=TOR18.s=new Set();for(const l of linie18())if(!l.stare)for(const q of probki18(l.P,.3))for(let b=-3;b<=3;b++)for(let a=-3;a<=3;a++)if(a*a+b*b<6)S.add(Math.round(q[0]*4+a)*4096+Math.round(q[1]*4+b))}return S.has(Math.round(x*4)*4096+Math.round(y*4))}

/* ---------- w jakim stanie jest tor (wspólne dla 2D i 3D) ----------
   stan18(linia) = próbki co pół pola: w zużycie 0–1, z zasypanie 0–1, t twarda nawierzchnia (bez podkładów),
   sz=[lewa, prawa szyna]: {o odchylenie w bok, h wysokość główki nad ziemią, b brak},
   p podkład: null albo lista kawałków {o w bok, d długość, k skręt, n przechył, h, g odmiana}, zl leżący obok kawałek szyny.
   Przy peronach tor jest równiejszy i cały, żeby wagon miał na czym stać. */
const TWARDE18=new Set(['road_l','asphalt','concrete','floor','floor_m','tiles','planks']);
function stan18(l){if(l.z)return l.z;const S=probki18(l.P,.5),n=S.length,nr=linie18().indexOf(l),R=mulberry32(18000+nr*97),gl=(a,b,v)=>{const t=clamp((v-a)/(b-a),0,1);return t*t*(3-2*t)};
  const Z=S.map(([x,y,a,s],i)=>{const e=Math.min(i,n-1-i)/2,k=l.st?0:l.stare?1:gl(1,8,e),N=fnoise(x/7,y/7,1901),wB=bazW(Math.round(x),Math.round(y))?.35:1,w=(l.stare?.75+.25*N:.4+k*(.05+.55*gl(.2,.62,N)))*wB,z=wB*k*gl(.42,.78,fnoise(x/3.6,y/3.6,1902))*(.55+.45*w),X=Math.round(x),Y=Math.round(y),t=inb(X,Y)&&TWARDE18.has(ground[idx(X,Y)]),ko=l.st?.3:Math.min(1,e/1.5);
    const sz=[0,1].map(q=>({o:(fnoise(s/2.6+nr*31,q*9,1903)-.5)*.2*w*ko,h:.07-z*.105+(fnoise(s/1.7+nr*13,q*7+3,1904)-.5)*.045*w*ko,b:0}));
    let p=null;const c=R(),ma=.05+.2*w*w+(l.stare?.12:0),zl=.12+.34*w,po=.06+.2*w,kr=()=>(R()-.5)*(.1+.34*w),pn=()=>(R()-.5)*(.03+.13*w),g=()=>R()*4|0,h=()=>.026-z*.046-R()*.016;
    if(!t&&c>=ma){if(c<ma+zl){const u=(R()-.5)*.36,G=g();p=[{o:-.6+(.6+u)/2-.02,d:.57+u,k:kr(),n:pn()-.05,h:h(),g:G},{o:.6-(.6-u)/2+.02,d:.57-u,k:kr(),n:pn()+.05,h:h(),g:(G+2)%4}]}
      else if(c<ma+zl+po){const q=R()<.5?-1:1,d=.45+R()*.4;p=[{o:q*(.62-d/2),d,k:kr(),n:pn(),h:h(),g:g()}]}
      else p=[{o:(R()-.5)*.12,d:1.12+R()*.12,k:kr()*.45,n:pn()*.6,h:h(),g:g()}]}
    return{x,y,a,s,w,z,k,t,sz,p,r:R()}});
  // brakujące kawałki szyn: końce wygięte, a urwany kawałek leży obok
  if(!l.st)for(let i=6;i<n-8;i++){const q=Z[i];if(q.t||q.k<.95||q.w<.62||R()>(l.stare?.1:.055))continue;const j=R()<.5?0:1,m=2+(R()*3|0),sg=j?1:-1;for(let e=0;e<m;e++)Z[i+e].sz[j].b=1;for(const[u,v]of[[i,1],[i-1,.35],[i+m,1],[i+m+1,.35]]){Z[u].sz[j].o+=sg*.09*v*(R()<.7?1:-1);Z[u].sz[j].h=Math.max(Z[u].sz[j].h,.03)+.05*v}q.zl={o:sg*(.92+R()*.3),d:m*.5*(.7+R()*.3),k:(R()-.5)*1.1};i+=m+9}
  return l.z=Z}

/* ---------- 3D: tor, podkłady, sieć ---------- */
// zbutwiała belka: poszarpane końce, wgłębienia; cztery odmiany mają własny pas na teksturze
function belka18(v){return f3Once('belka18'+v,()=>{const g=new THREE.BoxGeometry(1,.09,.19,9,2,3),P=g.attributes.position,U=g.attributes.uv,H=(a,b,c)=>hash2(Math.round(a*40)+v*77,Math.round(b*90)*13+Math.round(c*70),1910);
  for(let i=0;i<P.count;i++){let x=P.getX(i),y=P.getY(i),z=P.getZ(i);const k=Math.abs(x)>.49,h=H(x,y,z),h2=H(z,x,y);if(k)x-=Math.sign(x)*(h*.11+(Math.abs(z)<.05?.05*h2:0));if(y>.04)y-=h*.022+(Math.abs(z)>.08?.012*h2:0)+(k?.02:0);z*=1-(k?.22:.1)*h2;U.setXY(i,(x+.5)*.98+.01,(v+.06+.88*clamp((z+(y<.04?(y-.045)*Math.sign(z||1)*-.4:0)+.1)/.2,0,1))/4);P.setXYZ(i,x,y,z)}
  g.computeVertexNormals();return g})}
const mbel18=()=>f3Once('podklad18',()=>new THREE.MeshStandardMaterial({color:new THREE.Color(1.55,1.5,1.42),roughness:1,metalness:0,envMapIntensity:.3,polygonOffset:true,polygonOffsetFactor:-1.5,polygonOffsetUnits:-2,userData:{zw:1},map:canvasTex(512,256,(g,W,HH)=>{const R=mulberry32(1911),T=['#5d5247','#4a3d31','#6b6357','#3d342b'];
  for(let v=0;v<4;v++){const y0=(3-v)*64;g.save();g.beginPath();g.rect(0,y0,W,64);g.clip();g.fillStyle=T[v];g.fillRect(0,y0,W,64);
    for(let i=0;i<150;i++){const y=y0+R()*64,x=R()*W-60,l=40+R()*260;g.strokeStyle=R()<.5?`rgba(20,14,9,${.12+R()*.3})`:`rgba(168,154,134,${.05+R()*.17})`;g.lineWidth=.6+R()*1.6;g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+l*.3,y+(R()-.5)*7,x+l*.6,y+(R()-.5)*7,x+l,y+(R()-.5)*5);g.stroke()}
    for(let i=0;i<7;i++){let x=R()*W,y=y0+6+R()*52;g.strokeStyle='rgba(9,6,4,.85)';g.lineWidth=1.4+R()*2.8;g.beginPath();g.moveTo(x,y);for(let k=0;k<5;k++)g.lineTo(x+=14+R()*30,y+=(R()-.5)*6);g.stroke()} // pęknięcia
    for(let i=0;i<9;i++){const x=R()*W,y=y0+R()*64,q=5+R()*20,m=R()<.4,a=g.createRadialGradient(x,y,0,x,y,q);a.addColorStop(0,m?'rgba(74,86,40,.6)':'rgba(12,8,5,.75)');a.addColorStop(1,'rgba(12,8,5,0)');g.fillStyle=a;g.fillRect(x-q,y-q,q*2,q*2)} // mech i próchno
    for(const x of[W*.2,W*.8]){const a=g.createRadialGradient(x,y0+32,2,x,y0+32,34);a.addColorStop(0,'rgba(92,44,20,.75)');a.addColorStop(1,'rgba(92,44,20,0)');g.fillStyle=a;g.fillRect(x-34,y0,68,64)} // zacieki rdzy od szyn
    g.restore()}})}));
const rdza18=()=>f3Once('rdza18',()=>canvasTex(64,512,(g,W,HH)=>{const R=mulberry32(1915);g.fillStyle='#6b4330';g.fillRect(0,0,W,HH);for(let i=0;i<900;i++){const q=1+R()*5;g.fillStyle=['rgba(120,66,34,.5)','rgba(58,32,20,.5)','rgba(150,88,48,.35)','rgba(30,18,12,.45)','rgba(134,112,96,.3)'][R()*5|0];g.fillRect(R()*W,R()*HH,q,q*(1+R()*3))}const a=g.createLinearGradient(0,0,W,0);a.addColorStop(.25,'rgba(170,150,134,0)');a.addColorStop(.5,'rgba(170,150,134,.45)');a.addColorStop(.75,'rgba(170,150,134,0)');g.fillStyle=a;g.fillRect(0,0,W,HH);for(let i=0;i<60;i++){g.fillStyle='rgba(74,42,26,.8)';g.fillRect(W*.2+R()*W*.5,R()*HH,3+R()*14,2+R()*9)}},{repeat:1}));
const traw18=()=>f3Once('trawT18',()=>new THREE.MeshStandardMaterial({roughness:1,side:THREE.DoubleSide,alphaTest:.4,userData:{zw:1},map:canvasTex(128,64,(g,W,HH)=>{const R=mulberry32(1912);for(let i=0;i<34;i++){const x=10+R()*108,h=20+R()*40,d=(R()-.5)*30;g.fillStyle=['#7d7a3c','#98894a','#5f6a30','#a89a5c'][R()*4|0];g.beginPath();g.moveTo(x-1.8,HH);g.quadraticCurveTo(x+d*.3,HH-h*.6,x+d,HH-h);g.quadraticCurveTo(x+d*.3+2.5,HH-h*.6,x+2,HH);g.fill()}})}));
F3_STAGES.push(cl=>{if(!f3Big()||!TOR18.pola)return;const sc=cl.g,inV=(x,y)=>x>=VX0-.5&&x<VX1-.5&&y>=VY0-.5&&y<VY1-.5;
  const bl=[[],[],[],[]],sl=[],dr=[],ka=[],na=[],tr=[],zlo=[];
  const pt=(q,o,h)=>[q.x-Math.sin(q.a)*o,q.g+h,q.y+Math.cos(q.a)*o];
  const czw=(V,p,q,r,s,n,A,B)=>{V.p.push(...p,...q,...r,...p,...r,...s);for(let k=0;k<6;k++)V.n.push(...n);V.u.push(0,A,1,A,1,B,0,A,1,B,0,B)};
  const szy={p:[],n:[],u:[]},pod={p:[],n:[],u:[],c:[]},SZ=[-.36,.36];
  const PB=[-1.02,-.66,-.3,.3,.66,1.02];
  for(const l of linie18()){if(!l.P.some(([x,y])=>x>VX0-30&&x<VX1+30&&y>VY0-30&&y<VY1+30)&&!l.stare)continue;const S=stan18(l);for(const q of S)if(q.x>VX0-8&&q.x<VX1+8&&q.y>VY0-8&&q.y<VY1+8)q.g=hWalk(q.x,q.y);else q.g=0;
    for(let i=0;i+1<S.length;i++){const A=S[i],B=S[i+1];if(!inV(A.x,A.y))continue;if(l.stare&&A.x>53&&A.x<80)continue;const ry=-A.a+Math.PI/2,sn=Math.sin(A.a),cs=Math.cos(A.a);
      for(const k of[0,1]){const a=A.sz[k],b=B.sz[k];if(a.b)continue;const ha=A.t?.014:a.h,hb=B.t?.014:b.h;if(ha<-.03&&hb<-.03)continue;const oa=SZ[k]+(A.t?a.o*.3:a.o),ob=SZ[k]+(B.t?b.o*.3:b.o),w=.03;
        czw(szy,pt(A,oa-w,ha),pt(A,oa+w,ha),pt(B,ob+w,hb),pt(B,ob-w,hb),[0,1,0],A.s,B.s);czw(szy,pt(A,oa-w,ha-.09),pt(A,oa-w,ha),pt(B,ob-w,hb),pt(B,ob-w,hb-.09),[sn,0,-cs],A.s,B.s);czw(szy,pt(A,oa+w,ha),pt(A,oa+w,ha-.09),pt(B,ob+w,hb-.09),pt(B,ob+w,hb),[-sn,0,cs],A.s,B.s)}
      if(!A.t||!B.t){const br=(q,m)=>(m===0||m===5)?0:(q.t?0:(m===1||m===4)?.6-q.z*.45:.95-q.z*.7),sz2=(q,m)=>PB[m]*(1+(hash2(Math.round(q.s*2),m,1913)-.5)*.42);
        const wy=(q,o)=>{const x=q.x-Math.sin(q.a)*o,y=q.y+Math.cos(q.a)*o;return[x,hWalk(x,y)+.007,y]};
        for(let m=0;m<5;m++){const p1=wy(A,sz2(A,m)),p2=wy(A,sz2(A,m+1)),p3=wy(B,sz2(B,m+1)),p4=wy(B,sz2(B,m)),c=(q,m)=>pod.c.push(1,1,1,br(q,m));pod.p.push(...p1,...p2,...p3,...p1,...p3,...p4);c(A,m);c(A,m+1);c(B,m+1);c(A,m);c(B,m+1);c(B,m);for(const v of[p1,p2,p3,p1,p3,p4]){pod.n.push(0,1,0);pod.u.push(v[0]*.42,v[2]*.42)}}}
      if(A.t)continue;
      if(A.p)for(const p of A.p){const m=pt(A,p.o,0),h=hWalk(m[0],m[2]);bl[p.g].push(M4(m[0],h+p.h-.018,m[2],0,ry+p.k,p.n,p.d,1,.95+A.r*.25))}
      if(A.zl){const m=pt(A,A.zl.o,0);zlo.push(M4(m[0],hWalk(m[0],m[2])+.02,m[2],.25,-A.a+A.zl.k,.03,A.zl.d,.065,.05))}
      const H=k=>hash2(Math.round(A.x*8)+k*131,Math.round(A.y*8)+k*17,1914);
      if(A.z>.45&&H(1)<.62){const o=(H(2)-.5)*1.3,m=pt(A,o,0);na.push(M4(m[0],hWalk(m[0],m[2])-.012,m[2],0,H(3)*6,0,.34+H(4)*.4,.05+A.z*.07*H(5)+.02,.26+H(6)*.26))}
      if(H(7)<.12+A.w*.3&&!l.st){const o=(H(8)-.5)*1.5;if(Math.abs(Math.abs(o)-.36)>.06){const m=pt(A,o,0),q=.7+H(9)*.8,h=hWalk(m[0],m[2]);for(const u of[0,1])tr.push(M4(m[0],h+.1*q,m[2],0,H(10)*3+u*1.57,0,.42*q,.24*q,1))}}
      for(let k=0;k<3;k++){const o=(H(20+k)-.5)*1.9,m=pt(A,o,0),q=.02+H(24+k)*.045;ka.push(M4(m[0]+(H(28+k)-.5)*.4,hWalk(m[0],m[2])+q*.3,m[2]+(H(32+k)-.5)*.4,H(36+k)*3,H(40+k)*6,0,q*1.3,q*.8,q))}}
    if(!l.stare)for(let i=6;i<S.length;i+=17){const q=S[i];if(!inV(q.x,q.y))continue;for(const s of[1.35,-1.35]){const x=q.x-Math.sin(q.a)*s,y=q.y+Math.cos(q.a)*s,X=Math.round(x),Y=Math.round(y);if(!inb(X,Y)||walls[idx(X,Y)]||props[idx(X,Y)])continue;sl.push([x,y,-q.a+(s>0?0:Math.PI),hWalk(x,y),q.g]);break}}
    if(!l.stare)for(let i=0;i+4<S.length;i+=4){const A=S[i],B=S[i+4];if(inV(A.x,A.y)){const D=q=>[q.x,q.y,q.a,q.s,q.x>VX0-8&&q.x<VX1+8&&q.y>VY0-8&&q.y<VY1+8?q.g:hWalk(q.x,q.y)];dr.push([D(A),D(B)])}}}
  const zb=(V,m)=>{if(!V.p.length)return;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(V.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(V.n,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(V.u,2));if(V.c)g.setAttribute('color',new THREE.Float32BufferAttribute(V.c,4));g.userData.own=1;const o=new THREE.Mesh(g,m);o.receiveShadow=true;sc.add(o);return o};
  const mr=f3Once('szyna18',()=>new THREE.MeshStandardMaterial({map:rdza18(),metalness:.45,roughness:.66,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-3,userData:{zw:1}})),so=zb(szy,mr);if(so)so.castShadow=true;
  zb(pod,f3Once('tluczen18',()=>new THREE.MeshStandardMaterial({map:foto17('ziemia'),color:new THREE.Color(.3,.255,.21),roughness:1,vertexColors:true,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1,userData:{zw:1}})));
  const ins=(L,g,m,bl,c)=>{if(!L.length)return;const im=new THREE.InstancedMesh(g,m,L.length);L.forEach((q,k)=>im.setMatrixAt(k,q));im.castShadow=!!bl;im.receiveShadow=true;im.frustumCulled=false;if(c)im.userData.near=1;sc.add(im)};
  bl.forEach((L,v)=>ins(L,belka18(v),mbel18(),1,0));ins(zlo,f3Once('kostka18',()=>new THREE.BoxGeometry(1,1,1)),mr,1,0);
  ins(na,f3Once('kopiec18',()=>{const g=new THREE.SphereGeometry(1,11,6,0,Math.PI*2,0,Math.PI/2),P=g.attributes.position;for(let i=0;i<P.count;i++){const a=Math.atan2(P.getZ(i),P.getX(i)),q=1+.16*Math.sin(a*3+1)+.1*Math.sin(a*5);P.setX(i,P.getX(i)*q);P.setZ(i,P.getZ(i)*q);g.attributes.uv.setXY(i,P.getX(i)*.24,P.getZ(i)*.2)}g.computeVertexNormals();return g}),f3Once('nanos18',()=>new THREE.MeshStandardMaterial({map:foto17('ziemia'),color:new THREE.Color(.34,.285,.235),roughness:1,userData:{zw:1}})),0,0);
  ins(ka,f3Once('kamT18',()=>new THREE.DodecahedronGeometry(1,0)),matC('#6b645b',{roughness:1}),0,1);ins(tr,f3Once('kepT18',()=>{const g=new THREE.PlaneGeometry(1,1);const N=g.attributes.normal;for(let i=0;i<N.count;i++)N.setXYZ(i,0,1,0);return g}),traw18(),0,1);
  if(sl.length){const g=new THREE.Group(),st=matC('#3c4642',{metalness:.5,roughness:.6}),iz=matC('#6a2c1c',{roughness:.4});for(const[x,y,a,h,h2]of sl){const o=new THREE.Group();mesh(cyl3(.045,.075,3.5,8),st,0,1.75,0,o);mesh(box(.2,.05,.2),st,0,.02,0,o);mesh(cyl3(.018,.018,1.42,5),st,0,3.32,-.68,o).rotation.x=Math.PI/2;const u=mesh(cyl3(.01,.01,1.1,4),st,0,3.42,-.5,o);u.rotation.x=1.36;mesh(cyl3(.03,.03,.1,6),iz,0,3.2,-1.32,o);o.position.set(x,h,y);o.rotation.y=a;g.add(o)}archMerge(g,sc)}
  if(dr.length){const V=[];for(const[A,B]of dr)V.push(A[0],A[4]+3.14,A[1],B[0],B[4]+3.14,B[1],A[0],A[4]+3.42-.04*Math.sin(A[3]),A[1],B[0],B[4]+3.42-.04*Math.sin(B[3]),B[1]);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(V,3));g.userData.own=1;const o=new THREE.LineSegments(g,f3Once('drut18',()=>new THREE.LineBasicMaterial({color:0x141210})));sc.add(o)}
});

/* ---------- model wagonu ---------- */
const lak18=(k,c1,z)=>f3Once('lak18'+k+z,()=>new THREE.MeshStandardMaterial({roughness:z?.75:.42,metalness:z?.2:.28,side:THREE.DoubleSide,map:canvasTex(512,128,(g,w,h)=>{const R=mulberry32(k.length*31+z*7+c1.charCodeAt(2));g.fillStyle=c1;g.fillRect(0,0,w,h);
  for(let i=0;i<(z?90:36);i++){const x=R()*w;const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,`rgba(30,20,12,${.05+R()*(z?.28:.12)})`);gr.addColorStop(1,'rgba(30,20,12,0)');g.fillStyle=gr;g.fillRect(x,R()*h*.3,1+R()*4,h*(.3+R()*.7))}
  {const gr=g.createLinearGradient(0,h*.6,0,h);gr.addColorStop(0,'rgba(60,44,28,0)');gr.addColorStop(1,`rgba(60,44,28,${z?.6:.34})`);g.fillStyle=gr;g.fillRect(0,0,w,h)}
  for(let i=0;i<(z?70:14);i++){const x=R()*w,y=R()*h,r=2+R()*(z?14:5);g.fillStyle=R()<.7?'rgba(92,44,20,.8)':'rgba(52,28,16,.85)';g.beginPath();g.ellipse(x,y,r,r*(.4+R()*.5),R()*3,0,7);g.fill()}
  for(let i=0;i<30;i++){g.strokeStyle=`rgba(255,250,235,${R()*.12})`;g.lineWidth=.6;g.beginPath();const x=R()*w,y=R()*h;g.moveTo(x,y);g.lineTo(x+R()*30,y+(R()-.5)*4);g.stroke()}},{repeat:1})}));
const tabl18=(k,w,h,fn,em)=>f3Once('tabl18'+k,()=>{const t=canvasTex(w,h,fn,{});return new THREE.MeshStandardMaterial(Object.assign({map:t,roughness:.7},em?{emissive:0xffffff,emissiveMap:t,emissiveIntensity:em}:{}))});
function szkl18(z){return f3Once('szklo18'+z,()=>new THREE.MeshStandardMaterial({color:z?0x6a7468:0x9fb6b8,transparent:true,opacity:z?.5:.2,roughness:z?.5:.06,metalness:.1,envMapIntensity:1.3,side:THREE.DoubleSide,depthWrite:false}))}
/* o: {L, z (wrak), ok (świeci), seed, nr, cel, kab (kabina)} → grupa; userData.drzwi = skrzydła, userData.koła */
function wagon18(o){const G=new THREE.Group(),S=new THREE.Group(),z=o.z?1:0,L=o.L,hl=L/2,W=WAG.W,hw=W/2,R=mulberry32(o.seed||7),HP=Math.PI/2,D=o.drz,dw=WAG.dw;
  const cz=lak18('czer',z?'#7e3022':'#b3301f',z),kr=lak18('krem',z?'#a89a78':'#cdbf98',z),wn=lak18('wn',z?'#8a8468':'#b0a684',z),st=matC('#5a5f62',{metalness:.7,roughness:.42}),ci=matC('#1b1a19',{roughness:.9}),zo=matC(z?'#8a7430':'#e2b01f',{roughness:.45,metalness:.2}),sk=matC(z?'#4a2018':'#8e1f1a',{roughness:.55}),dn=matC('#6b5136',{roughness:.95}),po=matC('#2f2c2a',{roughness:.95}),da=matC(z?'#6a665a':'#9b988c',{roughness:.7,metalness:.25}),gu=matC('#121110',{roughness:.95}),sr=matC('#a8a8a2',{metalness:.85,roughness:.28});
  const m=(w,h,d,mt,x,y,zz)=>mesh(box(w,h,d),mt,x,y,zz,S),y0=WAG.pod,yo=WAG.okno,yg=WAG.gora,yd=WAG.dach,e0=.62,x0=-hl+e0,x1=hl-e0;
  // podwozie i podłoga
  m(L-1.1,.1,W-.12,ci,0,y0-.07,0);m(L-1.0,.03,W-.1,po,0,y0,0);for(let k=-3;k<=3;k++)m(L-1.2,.006,.012,st,0,y0+.018,k*.09);
  // boki: pola między drzwiami
  const pola=[];{let a=x0;for(const d of D){pola.push([a,d-dw]);a=d+dw}pola.push([a,x1])}
  for(const s of[-1,1]){const zz=s*(hw-.03);
    for(const[a,b]of pola){const l=b-a,c=(a+b)/2;if(l<.05)continue;m(l,yo-.28-.1,.045,cz,c,(yo-.1+.28)/2,zz);m(l,.1,.05,kr,c,yo-.05,zz);m(l,.02,.056,zo,c,yo-.115,zz);m(l,yo-y0-.02,.02,wn,c,(yo+y0)/2,s*(hw-.075));m(l,yd-yg+.04,.045,kr,c,(yd+yg)/2+.02,zz);m(l,.03,.07,sr,c,yo+.005,s*(hw-.05));
      const n=Math.max(1,Math.round(l/.98)),q=l/n;for(let k=0;k<=n;k++)m(k&&k<n?.07:.05,yg-yo,.06,kr,clamp(a+k*q,a+.025,b-.025),(yg+yo)/2,zz);
      for(let k=0;k<n;k++){const X=a+(k+.5)*q,r=R();if(z&&r<.3){if(r<.13)for(let j=0;j<3;j++)m(q-.06,.15,.02,dn,X,yo+.14+j*.21,zz).rotation.z=(R()-.5)*.12;continue}
        m(q-.07,yg-yo-.02,.012,szkl18(z),X,(yg+yo)/2,zz);m(q-.07,.018,.02,sr,X,yg-.2,zz);if(!z&&r>.6)m(q-.08,.12,.014,matC(r>.8?'#7c8a6a':'#a88a5c',{roughness:1}),X,yg-.07,s*(hw-.055))}}
    for(const d of D){m(.05,yd-y0,.09,kr,d-dw-.0,(yd+y0)/2,zz);m(.05,yd-y0,.09,kr,d+dw,(yd+y0)/2,zz);m(dw*2,.24,.05,kr,d,yd-.08,zz);m(dw*2-.06,.04,.24,st,d,y0-.16,s*(hw-.02));m(dw*2-.06,.012,.2,ci,d,y0-.135,s*(hw-.02));m(.03,.7,.03,zo,d-dw+.06,y0+.75,s*(hw-.12));m(.03,.7,.03,zo,d+dw-.06,y0+.75,s*(hw-.12))}
    m(L-1.4,.05,.03,ci,0,.27,zz)}
  // czoła: półwalce
  const pw=(h,mt,y,x,sgn,sx,sw)=>{const g=GB['pw18'+h]||(GB['pw18'+h]=new THREE.CylinderGeometry(1,1,h,18,1,true,0,Math.PI));const q=mesh(g,mt,x,y,0,S);q.scale.set(sx,1,sw||hw-.01);if(sgn<0)q.rotation.y=Math.PI;return q};
  for(const s of[-1,1]){const X=s*(hl-e0);pw(yo-.36,cz,(yo+.12)/2+.06,X,s,e0);pw(.1,kr,yo-.05,X,s,e0+.004);pw(yg-yo,szkl18(z),(yg+yo)/2,X,s,e0-.02);pw(yd-yg+.05,kr,(yd+yg)/2+.02,X,s,e0);pw(.05,ci,.3,X,s,e0+.03,hw+.01);
    for(const a of[-.62,.62,-1.25,1.25]){const q=m(.05,yg-yo,.05,kr,X+s*Math.cos(a)*(e0-.02),(yg+yo)/2,Math.sin(a)*(hw-.03))}
    const fl=mesh(new THREE.CircleGeometry(1,20,0,Math.PI),po,X,y0,0,S);fl.rotation.set(-HP,0,s>0?-HP:HP);fl.scale.set(hw-.05,e0-.05,1);
    // światła, zderzak, sprzęg, numer
    const L0=o.ok?f3Once('ref18'+(s>0),()=>new THREE.MeshStandardMaterial({color:s>0?0xfff2cc:0x701008,emissive:s>0?0xffe6a8:0xff2010,emissiveIntensity:s>0?2.2:1.1})):matC(s>0?'#8a8674':'#5a1c14',{roughness:.3});
    for(const q of[-.5,.5]){const X2=X+s*(e0*Math.sqrt(1-Math.pow(q/hw,2)));const r=mesh(cyl3(.115,.115,.06,16),sr,X2,.66,q,S);r.rotation.z=HP;const l=mesh(cyl3(.088,.088,.07,16),L0,X2+s*.006,.66,q,S);l.rotation.z=HP}
    m(.12,.1,1.0,st,X+s*(e0+.0),.34,0);const h=mesh(cyl3(.05,.05,.3,8),ci,X+s*(e0+.12),.34,0,S);h.rotation.z=HP;m(.08,.16,.18,ci,X+s*(e0+.27),.34,0);
    const nr=mesh(new THREE.PlaneGeometry(.3,.2),tabl18('nr'+(o.nr||'17')+z,128,84,(c,w,H)=>{c.fillStyle=z?'#8a7d60':'#efe4c4';c.fillRect(0,0,w,H);c.fillStyle='#7a1a12';c.font='bold 66px "Saira Stencil One",Impact,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(o.nr||'17',w/2,H/2+4)}),X+s*(e0+.012),.86,0,S);nr.rotation.y=s*HP;
    const cel=mesh(new THREE.PlaneGeometry(.86,.17),tabl18('cel'+(o.cel||'')+z+(o.ok?1:0),256,52,(c,w,H)=>{c.fillStyle='#0c0b0a';c.fillRect(0,0,w,H);c.fillStyle=o.ok?'#ffc83a':'#6a5a34';c.font='bold 34px "IBM Plex Mono",monospace';c.textAlign='center';c.textBaseline='middle';c.fillText(o.cel||'NIE WSIADAĆ',w/2,H/2+2,w-12)},o.ok?.9:0),X+s*(e0+.015),yd-.06,0,S);cel.rotation.y=s*HP;
    if(s>0||!z){const wy=m(.012,.42,.015,ci,X+s*(e0+.005),yo+.24,.22);wy.rotation.x=.5}
    for(const q of[-1,1]){const lu=m(.03,.16,.1,ci,X+s*.42,yo+.42,q*(hw+.13));m(.02,.02,.16,st,X+s*.42,yo+.5,q*(hw+.05))}}
  // dach
  {const g=GB['da18'+L]||(GB['da18'+L]=new THREE.CylinderGeometry(1,1,L-2*e0,20,1,true,0,Math.PI));const d=mesh(g,da,0,yd,0,S);d.rotation.set(0,0,HP);d.scale.set(.2,1,hw+.01);for(const s of[-1,1]){const q=mesh(GB.kd18||(GB.kd18=new THREE.SphereGeometry(1,18,8,0,Math.PI*2,0,HP)),da,s*(hl-e0),yd,0,S);q.scale.set(e0+.02,.2,hw+.01)}
    da.side=THREE.DoubleSide;for(let k=0;k<Math.floor(L-2);k++)m(.02,.012,W*.72,st,-hl+1.4+k,yd+.175,0);m(1.3,.14,.7,st,-1.2,yd+.24,0);m(.9,.12,.55,ci,1.3,yd+.22,0);for(const q of[-.22,.22])m(L-2.4,.02,.05,dn,0,yd+.21,q*2.2);
    if(!z||R()<.5){const P=o.ok?.62:.22,g2=new THREE.Group();for(const q of[-.3,.3]){for(const s of[-1,1]){const a=mesh(cyl3(.014,.014,Math.hypot(.42,P/2),5),ci,s*.21,P*.25,q,g2);a.rotation.z=s*Math.atan2(.42,P/2);const b=mesh(cyl3(.014,.014,Math.hypot(.42,P/2),5),ci,s*.21,P*.75,q,g2);b.rotation.z=-s*Math.atan2(.42,P/2)}}mesh(box(.06,.03,1.0),sr,0,P,0,g2);g2.position.set(.1,yd+.26,0);S.add(g2)}}
  // wózki
  const kol=[];for(const bx of(L>7?[-hl+2.0,hl-2.0]:[-hl+1.35,hl-1.35])){m(1.5,.1,1.0,ci,bx,.25,0);for(const s of[-1,1]){m(1.45,.13,.05,st,bx,.21,s*.62);for(const q of[-.5,.5]){m(.16,.16,.09,ci,bx+q,.2,s*.66);const w=mesh(cyl3(.215,.215,.09,20),sr,bx+q,.205,s*.37,S);w.rotation.x=HP;kol.push(w);const n=mesh(cyl3(.235,.235,.025,20),ci,bx+q,.205,s*.32,S);n.rotation.x=HP}for(const q of[-.14,.14]){const c=mesh(cyl3(.05,.05,.13,8),ci,bx+q,.24,s*.63,S)}}for(const q of[-.5,.5]){const a=mesh(cyl3(.03,.03,.8,6),st,bx+q,.205,0,S);a.rotation.x=HP}}
  // wnętrze: sufit, światła, poręcze
  m(L-1.3,.02,W-.2,wn,0,yd-.02,0);const lm=o.ok?f3Once('lam18',()=>new THREE.MeshStandardMaterial({color:0xfff4d4,emissive:0xffe2a0,emissiveIntensity:1.1})):matC('#8a8672');for(let k=0;k<Math.floor((L-2)/1.5);k++)m(.62,.03,.12,lm,-hl+1.6+k*1.5,yd-.045,0);
  for(const s of[-1,1]){const p=mesh(cyl3(.014,.014,L-2.2,6),zo,-.2,yd-.2,s*.36,S);p.rotation.z=HP;for(let k=0;k<Math.floor(L-2.4);k++){m(.012,.13,.03,ci,-hl+1.5+k,yd-.27,s*.36);const u=mesh(GB.uch||(GB.uch=new THREE.TorusGeometry(.045,.01,5,10)),kr,-hl+1.5+k,yd-.37,s*.36,S);u.rotation.y=HP}}
  // siedzenia
  const xe=o.kab?WAG.kab-.25:x1-.1,sied=[];for(const s of[-1,1])for(let x=x0+.32;x<xe-.2;x+=.72){if(D.some(d=>Math.abs(x-d)<dw+.3))continue;sied.push([x,s]);if(z&&R()<.22)continue;const g=new THREE.Group();mesh(box(.36,.06,.36),sk,0,.32,0,g);const b=mesh(box(.05,.42,.36),sk,-.17,.54,0,g);b.rotation.z=.12;mesh(box(.03,.3,.05),st,.08,.15,0,g);mesh(box(.03,.3,.05),st,-.12,.15,0,g);const pr=mesh(cyl3(.012,.012,.3,6),zo,-.2,.79,-s*.0,g);pr.rotation.x=HP;g.position.set(x,y0,s*.57);if(z){g.rotation.z=(R()-.5)*.14;g.rotation.y=(R()-.5)*.25}S.add(g);
      if(R()<.42)mesh(cyl3(.013,.013,yd-y0-.05,6),zo,x-.2,(yd+y0)/2,s*.38,S)}
  // kasownik, plakaty
  if(D.length){const x=D[0]+dw+.05;mesh(cyl3(.013,.013,yd-y0-.05,6),zo,x,(yd+y0)/2,.36,S);m(.1,.17,.09,matC(z?'#7a6a30':'#d8a018'),x,y0+.86,.36);m(.012,.02,.05,ci,x+.052,y0+.88,.36);
    const pl=(k,w,h,x,y,s,fn)=>{const q=mesh(new THREE.PlaneGeometry(w,h),tabl18(k,256,Math.round(256*h/w),fn),x,y,s*(hw-.088),S);q.rotation.y=s>0?Math.PI:0};
    pl('reg',.42,.2,D[0]+dw+.55,yo-.2,1,(c,w,h)=>{c.fillStyle='#e8e0c8';c.fillRect(0,0,w,h);c.fillStyle='#3a2c20';c.font='bold 26px "IBM Plex Mono",monospace';c.textAlign='center';c.fillText('REGULAMIN',w/2,30);for(let i=0;i<7;i++)c.fillRect(16,44+i*11,w-40-((i*37)%60),3)});
    pl('rek',.5,.24,D[0]+dw+1.2,yo-.22,-1,(c,w,h)=>{c.fillStyle='#b8452a';c.fillRect(0,0,w,h);c.fillStyle='#f4e6c0';c.font='30px "Saira Stencil One",Impact,sans-serif';c.textAlign='center';c.fillText('WODA U BRONKI',w/2,52);c.font='bold 19px "IBM Plex Mono",monospace';c.fillText('najczystsza z brudnych',w/2,86)})}
  // kabina motorniczego
  if(o.kab){const X=WAG.kab;m(.04,yo-y0,.98,wn,X,(yo+y0)/2,.3);m(.05,yd-yo,.05,kr,X,(yd+yo)/2,-.19);m(.02,yg-yo-.1,.92,szkl18(0),X,(yg+yo)/2,.29);m(.04,.24,W-.2,wn,X,yd-.12,0);
    const pu=m(.34,.34,1.1,matC('#4a5048',{roughness:.5,metalness:.4}),X+1.0,y0+.52,.05);pu.rotation.z=.18;m(.3,.42,1.0,wn,X+1.06,y0+.2,.05);for(let k=0;k<4;k++){const c=mesh(cyl3(.05,.05,.02,14),matC('#e8e2cc'),X+.86,y0+.71,-.3+k*.17,S);c.rotation.z=.18}
    const lp=mesh(cyl3(.05,.06,.05,12),ci,X+.88,y0+.7,.42,S),kd=mesh(cyl3(.012,.012,.16,6),sr,X+.86,y0+.78,.42,S);kd.rotation.z=.4;mesh(sph(.028,8),matC('#b02a1a'),X+.83,y0+.87,.42,S);
    m(.34,.07,.38,ci,X+.42,y0+.38,.1);const o2=m(.06,.46,.36,ci,X+.24,y0+.62,.1);o2.rotation.z=.1;mesh(cyl3(.04,.06,.36,8),st,X+.42,y0+.18,.1,S);
    mesh(cyl3(.1,.1,.06,14),matC('#1c2a4a',{roughness:.8}),X+.42,y0+.45,.1,S);m(.1,.012,.12,ci,X+.52,y0+.43,.1);mesh(cyl3(.035,.035,.2,10),matC('#3a6a4a',{metalness:.5,roughness:.35}),X+.92,y0+.8,-.42,S);mesh(cyl3(.03,.03,.04,10),sr,X+.92,y0+.92,-.42,S)}
  if(z){for(let k=0;k<9;k++){const q=mesh(box(.1+R()*.16,.02,.08+R()*.12),matC(['#6a5a30','#4a4a30','#8a8270'][k%3],{roughness:1}),(R()-.5)*(L-1.6),y0+.025,(R()-.5)*.6,S);q.rotation.y=R()*3}}
  archMerge(S,G);G.traverse(q=>{if(q.isMesh&&q.material.transparent){q.castShadow=false;q.renderOrder=1}});
  // skrzydła drzwi (osobno, żeby się ruszały)
  const drz=[];for(const s of[-1,1])for(const d of D)for(const q of[-1,1]){const g=new THREE.Group();mesh(box(dw-.03,.52,.03),cz,0,.36,0,g);mesh(box(dw-.03,.06,.035),kr,0,.65,0,g);mesh(box(dw-.1,.78,.01),szkl18(z),0,1.08,0,g);for(const e of[-1,1])mesh(box(.035,.86,.03),kr,e*(dw/2-.03),1.07,0,g);mesh(box(dw-.03,.05,.03),kr,0,1.5,0,g);mesh(box(.02,1.45,.04),gu,-q*(dw/2-.012),.8,0,g);
    const H=new THREE.Group();H.position.set(d+q*dw/2,y0-.12,s*(hw-.01));const M=new THREE.Group();archMerge(g,M);M.children.forEach(c=>{if(c.material.transparent)c.castShadow=false});H.add(M);G.add(H);drz.push({g:H,x:d+q*dw/2,q,s})}
  G.userData.drzwi=drz;G.userData.wag=1;return G}
function drzwi18(G,k){for(const d of G.userData.drzwi||[]){d.g.position.x=d.x+d.q*k*(WAG.dw-.03);d.g.position.z=d.s*(WAG.W/2-.01+Math.min(1,k*5)*.045)}}

/* ---------- lista wagonów, kolizje, podłoga ---------- */
const TW18={k:'',W:[]};
const TRW={stoi:false,k:0,x:28,y:35,a:0,h:0,p:0,v:0,dz:1,j:null,obj:null,sig:''};
function wraki18(){const s=WORLD_GEN+'|'+(walls===TW18.w);if(TW18.w===walls&&TW18.k===WORLD_GEN)return TW18.W;TW18.w=walls;TW18.k=WORLD_GEN;const L=TW18.W=[],seen=new Set();if(!f3Big())return L;const bs=(x,y)=>inb(x,y)&&walls[idx(x,y)]&&walls[idx(x,y)].t==='bus';
  for(let i=0;i<N;i++){const w=walls[i];if(!w||w.t!=='bus'||seen.has(i))continue;const x=xOf(i),y=yOf(i);let x1=x,y1=y;while(bs(x1+1,y))x1++;if(x1===x)while(bs(x,y1+1))y1++;for(let b=y;b<=y1;b++)for(let a=x;a<=x1;a++)seen.add(idx(a,b));const n=Math.max(x1-x,y1-y)+1,LL=n+.35;
    L.push({x:(x+x1)/2,y:(y+y1)/2,a:y1>y?-Math.PI/2:(x*7+y)%2?Math.PI:0,L:LL,wrak:1,mur:w.mur?1:0,drz:LL>6.5?[-1.6,1.6]:[.35],seed:x*97+y,h:hTile(x,y)})}
  return L}
const lok18=(t,x,y)=>{const c=Math.cos(t.a),s=Math.sin(t.a),dx=x-t.x,dy=y-t.y;return[dx*c+dy*s,-dx*s+dy*c]},swi18=(t,lx,lz)=>{const c=Math.cos(t.a),s=Math.sin(t.a);return[t.x+lx*c-lz*s,t.y+lx*s+lz*c]};
function wagony18(){if(!f3Big())return[];const L=wraki18();return TRW.stoi===false?L:L.concat(TRW)}
Object.assign(TRW,{L:WAG.L,drz:WAG.drz});
function wag18(x,y,m){for(const t of wagony18()){const dx=x-t.x,dy=y-t.y;if(dx*dx+dy*dy>40)continue;const[lx,lz]=lok18(t,x,y);if(Math.abs(lx)<t.L/2+(m||0)&&Math.abs(lz)<WAG.W/2+(m||0))return{t,lx,lz}}return null}
function wagBlok18(x,y){const q=wag18(x,y,.34);if(!q)return;const{t,lx,lz}=q,r=.15,hw=WAG.W/2,az=Math.abs(lz),otw=t.wrak||t.dz>.6;
  const drz=t.drz.some(d=>Math.abs(lx-d)<=WAG.dw-r);
  if(t.mur&&swi18(t,lx,lz)[1]>t.y+.1&&az>hw-.1-r)return az<hw+r+.03?true:undefined;   // wagony w murze Zajezdni: drzwi od strony pola są zaspawane
  if(az>hw-.1-r){if(drz&&otw)return az<hw+.3?false:undefined;return az<hw+r+.03&&Math.abs(lx)<t.L/2+r?true:undefined}
  const xk=t.wrak?t.L/2-.45:t.L/2-1.35;if(lx<-t.L/2+.5||lx>xk)return Math.abs(lx)<t.L/2+r?true:undefined;
  if(!t.wrak&&Math.abs(lx-WAG.kab)<.14&&lz>-.32)return true;if(!t.wrak&&lx>WAG.kab&&Math.abs(lx-WAG.kab-.42)<.3&&lz>-.16&&lz<.36)return true;
  if(az>.42&&!drz&&(t.wrak||lx<WAG.kab-.3)&&!t.drz.some(d=>Math.abs(lx-d)<WAG.dw+.02))return true;return false}
{const _f=fpBlocked;fpBlocked=function(x,y){if(F3.active&&f3Big()){const b=wagBlok18(x,y);if(b!==undefined)return b}return _f.apply(this,arguments)}}
{const _z=wolne18;wolne18=function(){if(FP.on&&F3.active&&wag18(FP.x,FP.y,0))return false;return _z.apply(this,arguments)}}
function stopy18(x,y){if(!f3Big()||!F3.active)return hWalk(x,y);const q=wag18(x,y,.3);if(!q)return hWalk(x,y);const f=q.t.h+WAG.pod+.02+q.lx*Math.tan(q.t.p||0),az=Math.abs(q.lz),hw=WAG.W/2;if(az<=hw-.12)return f;const g=hWalk(x,y),k=clamp((az-hw+.12)/.42,0,1);return f+(g-f)*k}
/* pocisk przechodzi przez okna i drzwi, zatrzymuje się na blachach */
function kula18(x,y,z,T){for(const t of T){const[lx,lz]=lok18(t,x,y),az=Math.abs(lz),hw=WAG.W/2;if(Math.abs(lx)>t.L/2||az>hw)continue;const h=z-t.h-lx*Math.tan(t.p||0);if(h<.2||h>2.2)continue;if(h>2||h<WAG.pod&&h>.3)return true;const bok=az>hw-.09,cz=Math.abs(lx)>t.L/2-.1;if((bok||cz)&&!(h>WAG.okno&&h<WAG.gora)&&!(bok&&t.drz.some(d=>Math.abs(lx-d)<WAG.dw)))return true}return false}

/* ---------- jazda ---------- */
function peron18(k){const[o,x,y]=TOR18.P[k];return{x,y,a:o==='x'?0:Math.PI/2}}
function siec18(a,b){const Q=[[a]],s=new Set([a]);while(Q.length){const p=Q.shift(),k=p[p.length-1];if(k===b)return p;for(const[u,v]of TOR18.E){const n=u===k?v:v===k?u:-1;if(n>=0&&!s.has(n)){s.add(n);Q.push(p.concat(n))}}}return null}
// droga z peronu na peron: odcinki bez zmiany kierunku jazdy
function trasa18(a,b){const W=siec18(a,b);if(!W)return null;const L=[];for(let i=0;i+1<W.length;i++){const e=TOR18.E.find(([u,v])=>u===W[i]&&v===W[i+1]||v===W[i]&&u===W[i+1]);let P=gladz18(pary18(e[2]));if(e[0]!==W[i])P=P.slice().reverse();const p=peron18(W[i]),q=peron18(W[i+1]);P=[[p.x,p.y],...P,[q.x,q.y]];
    const o=L[L.length-1];if(o){const n=o.P.length,u=o.P[n-1],w=o.P[n-2],d=(u[0]-w[0])*(P[1][0]-u[0])+(u[1]-w[1])*(P[1][1]-u[1]);if(d>0){o.P.push(...P.slice(1));continue}}L.push({P})}
  for(const l of L){const P=l.P,n=P.length,ex=(u,w)=>{const d=Math.hypot(u[0]-w[0],u[1]-w[1]);return[u[0]+(u[0]-w[0])/d*5,u[1]+(u[1]-w[1])/d*5]};l.P=[ex(P[0],P[1]),...P,ex(P[n-1],P[n-2])];l.S=[0];for(let i=1;i<l.P.length;i++)l.S.push(l.S[i-1]+Math.hypot(l.P[i][0]-l.P[i-1][0],l.P[i][1]-l.P[i-1][1]));l.d=l.S[l.S.length-1]-10}
  return L}
function pkt18(l,s){const S=l.S,P=l.P;let a=0,b=S.length-1;while(b-a>1){const m=(a+b)>>1;if(S[m]<=s)a=m;else b=m}const t=clamp((s-S[a])/((S[b]-S[a])||1),0,1);return[P[a][0]+(P[b][0]-P[a][0])*t,P[a][1]+(P[b][1]-P[a][1])*t]}
function ustaw18(l,s,zw){const r=WAG.L/2-2,A=pkt18(l,s+5-r),B=pkt18(l,s+5+r);TRW.x=(A[0]+B[0])/2;TRW.y=(A[1]+B[1])/2;TRW.a=Math.atan2(B[1]-A[1],B[0]-A[0])+(zw<0?Math.PI:0);poz18(zw<0?B:A,zw<0?A:B)}
// wysokość i pochylenie z torów pod wózkami
function poz18(A,B){const t=TRW,r=WAG.L/2-2;A=A||swi18(t,-r,0);B=B||swi18(t,r,0);const a=hWalk(A[0],A[1])+.1,b=hWalk(B[0],B[1])+.1;t.h=(a+b)/2;t.p=Math.atan2(b-a,2*r)}
function naPeron18(k){const p=peron18(k);TRW.k=k;TRW.x=p.x;TRW.y=p.y;TRW.a=p.a;TRW.v=0;TRW.dz=1;TRW.j=null;poz18()}
const katR=(a,b)=>{let d=(a-b)%(2*Math.PI);if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;return d};
const wsr18=()=>{const q=F3.active&&FP.on&&wag18(FP.x,FP.y,0);return q&&q.t===TRW?q:null};
function jazda18(a,b){if(TRW.j)return;const T=trasa18(a,b);if(!T)return false;if(TRW.k!==a||TRW.j)naPeron18(a);
  if(!wsr18()){const[x,y]=swi18(TRW,.6,0);FP.x=x;FP.y=y;player.path=[];player.stepping=false;F3.vx=F3.vy=0;FP.a=TRW.a}
  const z=Math.cos(katR(Math.atan2(T[0].P[2][1]-T[0].P[1][1],T[0].P[2][0]-T[0].P[1][0]),TRW.a))>=0?1:-1;TRW.j={a,b,T,i:0,s:0,zw:z,t:0,fol:followers().map((f,k)=>({f,lx:-1.4-k*.9,lz:0})),g:0,sum:T.reduce((q,l)=>q+l.d,0),prz:0};player.ride18=1;sfx('bell');log(`„Następny przystanek: ${TRS[b].n}. ${pick(TR_SAY)}”`,'l-chat');return true}
function koniec18(skok){const J=TRW.j;if(!J)return;const w=wsr18(),lo=w?[w.lx,w.lz]:[.6,0],oa=TRW.a;const l=J.T[J.T.length-1];if(skok){for(let i=J.i+1;i<J.T.length;i++){const A=J.T[i],p=J.T[i-1],n=p.P.length;const h=(p.P[n-1][0]-p.P[n-2][0])*(A.P[1][0]-A.P[0][0])+(p.P[n-1][1]-p.P[n-2][1])*(A.P[1][1]-A.P[0][1]);if(h<0)J.zw*=-1}ustaw18(l,l.d,J.zw)}
  TRW.j=null;TRW.k=J.b;TRW.v=0;player.ride18=0;Q.tramK=J.b;if(F3.active&&FP.on){const[x,y]=swi18(TRW,lo[0],lo[1]);FP.x=x;FP.y=y;FP.a+=katR(TRW.a,oa);F3.gh=stopy18(x,y);player.px=x;player.py=y;player.x=Math.round(x);player.y=Math.round(y);FP.lastTile=-1}
  for(const q of J.fol){const s=freeNear(Math.round(TRW.x),Math.round(TRW.y),4);if(s){q.f.x=q.f.px=s.x;q.f.y=q.f.py=s.y;q.f.path=[];q.f.stepping=false}}
  sfx('bell');advanceTime(trMin(J.a,J.b));lastPen=-1;computeFOV();updateHUD();try{syncPresence(true)}catch(e){}log(`Siedemnastka hamuje z piskiem: ${TRS[J.b].n}. Drzwi otwarte, można wysiadać.`,'l-good');Q.tramR=(Q.tramR|0)+1;saveGame(true);if(Q.tramR>1&&Math.random()<.2)whenFree(()=>trEvent(()=>{}))}
function tramTik18(dt){if(!f3Big()||!player)return;const J=TRW.j;
  if(!J){TRW.dz=Math.min(1,TRW.dz+dt*1.3);TRW.v=0;return}
  if(!F3.active||!FP.on){TRW.j=null;player.ride18=0;trArrive(J.a,J.b);naPeron18(J.b);Q.tramK=J.b;return}
  J.t+=dt;player.iframe=Math.max(player.iframe||0,.3);if(TRW.dz>0){TRW.dz=Math.max(0,TRW.dz-dt*1.1);if(TRW.dz>0||J.t<1.3)return}
  const l=J.T[J.i],VM=7.8,ham=Math.sqrt(2*1.7*Math.max(0,l.d-J.s))+.12,w=wsr18(),lo=w?[w.lx,w.lz]:[0,0],oa=TRW.a;
  // zakręt zwalnia
  const p1=pkt18(l,J.s+5),p2=pkt18(l,J.s+9),p0=pkt18(l,J.s+1),kr=Math.abs(katR(Math.atan2(p2[1]-p1[1],p2[0]-p1[0]),Math.atan2(p1[1]-p0[1],p1[0]-p0[0])));
  const cel=Math.min(VM*(1-Math.min(.5,kr*.6)),ham);TRW.v+=clamp(cel-TRW.v,-3.4*dt,1.5*dt);TRW.v=Math.min(TRW.v,ham);J.s+=Math.max(.05,TRW.v)*dt;J.prz+=TRW.v*dt;
  if(J.s>=l.d-.02){if(J.i+1<J.T.length){J.i++;J.s=0;J.zw*=-1;TRW.v=0;sfx('bell')}else{ustaw18(l,l.d,J.zw);przew18(lo,oa,dt);koniec18();return}}
  ustaw18(J.T[J.i],J.s,J.zw);przew18(lo,oa,dt);
  // stukot na złączach, iskry z pantografu
  J.g+=TRW.v*dt;if(J.g>2.4){J.g=0;if(!muted&&AC){const t=AC.currentTime+.01;for(const o of[0,.11]){noise(t+o,.05,'lowpass',260,.32);tone(t+o,.05,'sine',90,50,.18)}if(kr>.12&&Math.random()<.5)tone(t,.5,'sawtooth',1900+Math.random()*300,1700,.012)}if(Math.random()<.35)sparks3(TRW.x,TRW.h+3.02,TRW.y,6,0x9fdcff,2.6)}
  if(!muted&&AC&&(J.sz=(J.sz||0)-dt)<=0){J.sz=.45;noise(AC.currentTime+.01,.6,'lowpass',160+TRW.v*28,.05+TRW.v*.012)}
  F3.shake=Math.max(F3.shake||0,TRW.v>2?.012:0)}
function przew18(lo,oa,dt){const[x,y]=swi18(TRW,lo[0],lo[1]);FP.x=x;FP.y=y;FP.a+=katR(TRW.a,oa);F3.gh=stopy18(x,y);player.px=x;player.py=y;const X=Math.round(x),Y=Math.round(y);if(X!==player.x||Y!==player.y){player.x=X;player.y=Y;computeFOV()}for(const q of TRW.j.fol){const[a,b]=swi18(TRW,q.lx,q.lz);Object.assign(q.f,{px:a,py:b,x:Math.round(a),y:Math.round(b),path:[],stepping:false})}}
{const _u=f3Update;f3Update=function(dt){const r=_u.apply(this,arguments);try{tramTik18(Math.min(.05,dt))}catch(e){if(!TRW.er){TRW.er=1;console.warn('tramwaj',e)}}return r}}
setInterval(()=>{if(TRW.j&&(!F3.active||!FP.on))try{tramTik18(.05)}catch(e){}},300);
/* w czasie jazdy nikt nie zaczepia pasażera */
{const _s=startCombat;startCombat=function(){if(player&&player.ride18&&TRW.j){for(const a of actors)if(a.faction==='hostile')a.aware=false;return}return _s.apply(this,arguments)}}
{const _r=trRide;trRide=function(a,b){if(FP.on&&F3.active&&f3Big()&&state.mode==='explore'&&jazda18(a,b)!==false)return;return _r.apply(this,arguments)}}
{const _b=trBoard;trBoard=function(k){if(FP.on&&F3.active&&f3Big()&&!TRW.j&&TRW.k!==k){naPeron18(k);Q.tramK=k;sfx('bell')}return _b.apply(this,arguments)}}
{const _u=fpsUse;fpsUse=function(){if(F3.active&&f3Big()&&state.mode==='explore'&&!modalKind){if(TRW.j){koniec18(1);return}const q=wag18(FP.x,FP.y,0);
    if(q&&q.t===TRW){const t=fpsTarget(2);if(!(t&&t.dlg)){if(trHas(0)&&trHas(TRW.k))trBoard(TRW.k);else trOpen(TRW.k);return}}
    else if(q){log(pick(['Kasownik wypluwa bilet z datą sprzed Rozpadu. Ważny do odwołania.','Pod siedzeniem ktoś mieszkał. Zostawił koc i pół gazety.','Na szybie palcem w kurzu: „jeszcze przyjedzie”.','W kabinie wisi kalendarz. Ostatni skreślony dzień to wtorek.']),'l-chat');return}}
  return _u.apply(this,arguments)}}
{const _o=f3Overlay;f3Overlay=function(){const r=_o.apply(this,arguments);try{if(state.mode!=='explore'||modalKind||!f3Big())return r;const q=wag18(FP.x,FP.y,0);if(!q)return r;const c=ctx,s=DPR,W=cv.width,H=cv.height,J=TRW.j,K=F3.mobile?'UŻYJ':'E',tx=q.t!==TRW?K+': rozejrzyj się':J?`${TRS[J.b].n} · ${Math.max(0,Math.round((J.sum-J.prz)*1.43))} m · ${K}: pomiń jazdę`:K+(trHas(0)?': wybierz przystanek':': skrzynka z bezpiecznikami');
    c.font=`600 ${13*s}px "IBM Plex Mono", monospace`;c.textAlign='center';c.lineWidth=4*s;c.strokeStyle='rgba(8,6,4,.9)';c.strokeText(tx,W/2,H*.8);c.fillStyle='#ffd98a';c.fillText(tx,W/2,H*.8)}catch(e){}return r}}
/* obiekt w scenie */
{const _s=f3Sync;f3Sync=function(){const r=_s.apply(this,arguments);try{const T=TRW;if(!f3Big()||!F3.scene||T.stoi===false){if(T.obj)T.obj.visible=false;F3.lightSrc18=null;return r}
    if(T.w!==walls){T.w=walls;naPeron18(clamp((Q&&Q.tramK)|0,0,TOR18.P.length-1))}const ok=trHas(0),cel=T.j?TRS[T.j.b].s:TRS[T.k].s,sg=ok+cel;if(!T.obj||T.sig!==sg||T.obj.parent!==F3.scene){if(T.obj&&T.obj.parent)T.obj.parent.remove(T.obj);T.obj=wagon18({L:WAG.L,drz:WAG.drz,ok,kab:1,seed:17,nr:'17',cel:ok?cel.toUpperCase():'ZJAZD'});T.sig=sg;F3.scene.add(T.obj)}
    const d=Math.hypot(T.x-FP.x,T.y-FP.y);T.obj.visible=d<60;T.obj.position.set(T.x,T.h,T.y);T.obj.rotation.set(0,-T.a,T.p||0,'YXZ');drzwi18(T.obj,T.dz);
    if(ok&&d<26){const n=.35+nightF();F3.lightSrc18=[[T.x,T.y,T.h+1.2,0xffcf8c,.34*n,6],[...swi18(T,WAG.L/2+1.2,0),T.h+.8,0xffe6b0,1.6*nightF(),9]]}else F3.lightSrc18=null}catch(e){if(!TRW.e2){TRW.e2=1;console.warn('wagon',e)}}return r}}
/* na pętli zostaje wózek techniczny (skrzynka przystanku działa jak dawniej) */
LORE_BY.tram17.b3=()=>{const g=new THREE.Group(),st=matC('#4a4e4c',{metalness:.6,roughness:.5}),dn=matC('#6e5236',{roughness:1}),zo=matC('#c8961e',{roughness:.6});m3b(g,2.7,.1,.8,'#6e5236',0,.42,0,{roughness:1});for(const z of[-.38,.38])m3b(g,2.8,.12,.06,'#4a4e4c',0,.32,z,{metalness:.6});for(const x of[-.9,.9])for(const z of[-.34,.34]){const w=mesh(cyl3(.19,.19,.07,16),st,x,.19,z,g);w.rotation.x=Math.PI/2}
  for(const x of[-1.25,1.25])m3b(g,.05,.6,.7,'#c8961e',x,.72,0);m3b(g,.6,.36,.5,'#7a5a34',-.7,.66,0,{roughness:1});for(let k=0;k<4;k++){const s=mesh(cyl3(.03,.03,1.5,6),st,.35,.5+(k%2)*.06,-.2+k*.12,g);s.rotation.z=Math.PI/2}mesh(cyl3(.2,.2,.3,14),matC('#7a2a1c',{metalness:.4}),.95,.62,-.15,g);return g};
LORE_BY.tram17.n='Drezyna linii 17';LORE_BY.tram17.t='Drezyna Kaśki. Szyny ukradli w pierwszym roku, więc ułożyła nowe ze starej linii towarowej. Na skrzynce leży czapka motorniczego i termos. Termos jest ciepły.';
DLG.mech.nodes.tr17.t='(Kaśka przestaje dłubać w śrubie.) Tata prowadził tędy ostatni tramwaj. Szyny ukradli w pierwszym roku, więc układałam nowe, kawałek po kawałku, ze starej linii towarowej. Tramwaju już nie ma, ale mam drezynę. Dojedzie wszędzie, tylko zwrotnice nie mają prądu. Brakuje bezpieczników: dwie części i garść śrub do skrzynki na przystanku przy bramie. Sama… jakoś nigdy nie miałam czasu.';
SH_EX.add('tramK');

/* wrak dostawczaka (akumulator z aktu I): furgonetka w prawdziwej wielkości */
LORE_BY.a1aku.b3=()=>{const g=new THREE.Group(),la=lak18('van','#56663f',1),la2=lak18('van2','#a39a7c',1),ci=matC('#161412',{roughness:.95}),st=matC('#6b6f70',{metalness:.7,roughness:.45}),sz=szkl18(1),b=(w,h,d,mt,x,y,z)=>mesh(box(w,h,d),mt,x,y,z,g);
  b(1.75,.5,1.2,la,-.42,.55,0);b(1.75,.55,1.18,la2,-.42,1.06,0);b(1.8,.05,1.22,la2,-.42,1.35,0); // paka
  b(.72,.46,1.2,la,.82,.53,0);for(const z of[-.57,.57]){b(.06,.56,.05,la2,1.12,1.02,z);b(.06,.56,.05,la2,.5,1.02,z)}b(.72,.05,1.18,la2,.8,1.32,0);const sy=b(.02,.5,1.08,sz,1.15,1.04,0);sy.rotation.z=.1;for(const z of[-.58,.58])b(.5,.44,.015,sz,.82,1.05,z); // kabina
  b(.44,.05,1.08,ci,1.36,.42,0);for(const z of[-.52,.52])b(.44,.32,.06,la,1.36,.52,z);b(.05,.34,1.1,la,1.58,.5,0);const mk=b(.46,.03,1.1,la,1.22,1.0,0);mk.rotation.z=1.15;mk.position.set(1.27,.93,0); // podniesiona maska
  b(.3,.2,.36,ci,1.34,.55,-.12);b(.2,.18,.22,matC('#23303a',{roughness:.6}),1.36,.56,.28);for(const z of[.22,.34])mesh(cyl3(.015,.015,.05,6),st,1.36,.67,z,g);
  for(const z of[-.42,.42]){const l=mesh(cyl3(.09,.09,.05,14),matC('#c8c4b4',{metalness:.5,roughness:.3}),1.61,.55,z,g);l.rotation.z=Math.PI/2}b(.07,.09,1.24,st,1.63,.34,0);b(.07,.09,1.24,st,-1.32,.34,0);
  for(const x of[-.85,1.0])for(const z of[-.52,.52]){const w=mesh(cyl3(.25,.25,.17,18),ci,x,z>0&&x<0?.2:.25,z,g);w.rotation.x=Math.PI/2;const f=mesh(cyl3(.12,.12,.18,12),st,x,z>0&&x<0?.2:.25,z,g);f.rotation.x=Math.PI/2}
  g.rotation.z=.02;return g};

/* ---------- widok z góry: te same tory narysowane na ziemi ---------- */
function tor2d18(Lx,Rx,Ty,By){if(!TOR18.pola)return;const c=ctx;let D=TOR18.d2;
  if(!D)D=TOR18.d2=linie18().map(l=>stan18(l).map(q=>{const nx=-Math.sin(q.a),ny=Math.cos(q.a),z=(o,u=0)=>{const p=iso(q.x+nx*o+Math.cos(q.a)*u,q.y+ny*o+Math.sin(q.a)*u);return[p.x,p.y]},H=k=>hash2(Math.round(q.x*8)+k*131,Math.round(q.y*8)+k*17,1914);
    const pk=[],ry=[];if(q.p)for(const p of q.p){const cut=q.z>.35?(q.z-.35)*.75*p.d:0,sg=H(50)<.5?1:-1,o=p.o+sg*cut/2,d=(p.d-cut)/2;if(d<.08)continue;const kt=(a,b)=>{const u=b+a*Math.tan(p.k);return z(o+a,u)},w=.075+q.r*.025,e=k=>(H(51+k+(p.o>0?9:0))-.5);
        const G=[kt(-d-e(1)*.1,-w),kt(-d*.3,-w*(1+e(2)*.5)),kt(d*.35,-w*(1+e(3)*.5)),kt(d+e(4)*.1,-w*.8),kt(d-.05-Math.abs(e(5))*.12,w*.1),kt(d+e(6)*.08,w),kt(-d*.1,w*(1+e(7)*.4)),kt(-d+.05+Math.abs(e(8))*.1,w*.9),kt(-d+.07,0)];pk.push([p.g,G]);
        if(d>.2)ry.push([kt(-d*.75,e(3)*.06),kt(-d*.1,e(4)*.07),kt(d*.6,e(5)*.07)])}
    const zl=q.zl&&(()=>{const m=q.zl,k=m.k,a=m.d/2;return[z(m.o-Math.sin(k)*a,-Math.cos(k)*a),z(m.o+Math.sin(k)*a,Math.cos(k)*a)]})();
    const tw=[];if(!q.t&&!l.st&&H(7)<.05+q.w*.24)tw.push([z((H(8)-.5)*1.5),H(9)*1.3-.3]);const ks=[];if(!q.t)for(let k=0;k<3;k++)ks.push([z((H(20+k)-.5)*1.7,(H(28+k)-.5)*.4),.7+H(24+k)*1.5]);
    return{i:idx(Math.round(q.x),Math.round(q.y)),m:z(0),s:[0,1].map(k=>z((k?.36:-.36)+q.sz[k].o*(q.t?.3:1))),v:[0,1].map(k=>q.sz[k].b?0:q.t?2:q.sz[k].h>.035?2:q.sz[k].h>-.003?1:0),z:q.z,t:q.t,pk,ry,zl,tw,ks,pom:l.stare&&q.x>53&&q.x<80}}));
  const od=[];for(const l of D){let t=null;for(const q of l){const[x,y]=q.m,v=!q.pom&&x>Lx-40&&x<Rx+40&&y>Ty-40&&y<By+40&&explored[q.i];if(v){if(!t)od.push(t=[]);t.push(q)}else t=null}}if(!od.length)return;
  c.save();c.lineJoin='round';c.lineCap='round';
  // podsypka: rozmyta, z dziurami tam, gdzie naniosło ziemi
  for(const[w,s]of[[36,'rgba(46,38,30,.2)'],[25,'rgba(58,49,40,.34)'],[15,'rgba(38,31,25,.2)']]){c.beginPath();for(const t of od)for(let j=0;j+1<t.length;j++){if(t[j].t||t[j].z>.62)continue;c.moveTo(t[j].m[0],t[j].m[1]);c.lineTo(t[j+1].m[0],t[j+1].m[1])}c.lineWidth=w;c.strokeStyle=s;c.stroke()}
  // podkłady: wbite w ziemię, popękane, połamane
  const wiel=(f,dy)=>{for(const t of od)for(const q of t)for(const p of q.pk){if(!f(p,q))continue;const G=p[1];c.moveTo(G[0][0],G[0][1]+dy);for(let k=1;k<G.length;k++)c.lineTo(G[k][0],G[k][1]+dy);c.closePath()}};
  c.beginPath();wiel(()=>1,0);c.lineWidth=2.6;c.strokeStyle='rgba(16,11,7,.5)';c.stroke();
  ['#5a4d40','#43362a','#6a6052','#372c23'].forEach((s,g)=>{c.beginPath();wiel(p=>p[0]===g,.4);c.fillStyle=s;c.fill()});
  c.beginPath();for(const t of od)for(const q of t)for(const r of q.ry){c.moveTo(r[0][0],r[0][1]);c.lineTo(r[1][0],r[1][1]);c.lineTo(r[2][0],r[2][1])}c.lineWidth=.9;c.strokeStyle='rgba(12,8,5,.75)';c.stroke();
  c.beginPath();for(const t of od)for(const q of t)for(const k of q.ks){c.moveTo(k[0][0]+k[1],k[0][1]);c.ellipse(k[0][0],k[0][1],k[1],k[1]*.65,0,0,7)}c.fillStyle='rgba(116,106,94,.7)';c.fill();
  // szyny: pełne, wrośnięte w ziemię (cienkie i ciemne) albo zasypane
  const sz=(lv,w,s,dy)=>{c.beginPath();for(const t of od)for(const k of[0,1]){let on=0;for(let j=0;j<t.length;j++){const q=t[j],n=t[j+1],a=n?Math.min(q.v[k],n.v[k]||(q.v[k]?1:0)):0;if(q.v[k]&&n&&a===lv){if(!on){c.moveTo(q.s[k][0],q.s[k][1]+dy);on=1}c.lineTo(n.s[k][0],n.s[k][1]+dy)}else on=0}}for(const t of od)if(lv===2)for(const q of t)if(q.zl){c.moveTo(q.zl[0][0],q.zl[0][1]+dy);c.lineTo(q.zl[1][0],q.zl[1][1]+dy)}c.lineWidth=w;c.strokeStyle=s;c.stroke()};
  c.lineCap='butt';sz(1,2.4,'rgba(20,13,9,.45)',.4);sz(1,1.3,'rgba(104,66,44,.75)',0);sz(2,3.4,'rgba(12,8,6,.6)',.9);sz(2,2.5,'#553524',0);sz(2,.9,'#97694a',-.8);
  // kępki trawy między podkładami
  c.lineCap='round';for(const[s,u]of[['rgba(78,84,42,.9)',0],['rgba(124,112,64,.85)',1]]){c.beginPath();for(const t of od)for(const q of t)for(const[p,h]of q.tw)for(let k=u;k<7;k+=2){const d=(k-3)*(1+h*.8)+Math.sin(p[0]*3.1+k*2.3)*1.1;c.moveTo(p[0]+d*.5,p[1]);c.quadraticCurveTo(p[0]+d*.8,p[1]-4-h*3,p[0]+d*1.5,p[1]-6-h*5+Math.abs(d)*.5)}c.lineWidth=1.1;c.strokeStyle=s;c.stroke()}
  c.restore()}
{const _d=detDraw2D;detDraw2D=function(Lx,Rx,Ty,By){const r=_d.apply(this,arguments);try{if(g2Surf())tor2d18(Lx,Rx,Ty,By)}catch(e){if(!TOR18.e2){TOR18.e2=1;console.warn('tory 2D',e)}}return r}}
// stara linia towarowa: w widoku z góry zamiast równych szyn z kafelka – żwir i te same zniszczone tory (rysuje je tor2d18)
{const _s=sxTile;sxTile=function(t,x,y,v){return _s(t==='rails'&&y===77&&x>=36&&g2Surf()?'gravel':t,x,y,v)}}
