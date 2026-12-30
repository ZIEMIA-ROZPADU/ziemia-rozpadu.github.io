/* ================= 118: PRAWDZIWY TEREN W 3D =================
   Mapa gry dalej jest siatką pól, ale w 3D każde pole powierzchni ma wysokość:
     ter18()      tablica wysokości bezwzględnych (liczona raz na świat z ELEV, ścian i podłoża),
     hTile/hWalk  czytają właśnie ją (wrogowie, pociski, kamera, plamy krwi…),
     T18.flat=1   podczas budowy kawałka: wszystko stawia się „na zero”, a lift18() podnosi gotowe rzeczy na teren.
   Budynki, place i woda mają stałą wysokość, między nimi są wzgórza. Kanion = kanion18(): im dalej od wejścia, tym głębiej.
   Widok z góry (2D) z wysokości nie korzysta. */
const T18={flat:0,k:null,v:null,map:new WeakMap(),JAR:12.5,PD:8};
const T18_PL=new Set(['floor','floor_m','concrete','tiles','planks','water','plesn','rad','tar','lava','basalt']);
function ter18(){if(!ground||!ground.B)return ELEV;if(T18.k===ELEV)return T18.v;let v=T18.map.get(ELEV);if(!v){try{v=policz18()}catch(e){console.error('teren 118',e);v=ELEV}T18.map.set(ELEV,v)}T18.k=ELEV;T18.v=v;return v}
/* pola na dnie kanionów: 1 = Czarci Jar, 2 = Psia Dziura */
function kanion18(x,y){const i=idx(x,y),w=walls[i];if(w&&w.t==='cliff')return 0;if(x<=-84&&y>=12&&y<92)return 2;return x>=0&&x<64&&y>86&&y<GYS+30&&ELEV[i]<-.05&&ground[i]!=='water'&&!STW.dep[i]?1:0}
function policz18(){
  const x0=GX0,w=GX1-GX0,h=GY1,M=w*h,at=(x,y)=>y*w+x-x0,X=j=>j%w+x0,Y=j=>(j/w)|0,I=j=>idx(X(j),Y(j));
  const cl=new Uint8Array(M),kan=new Uint8Array(M),pl=new Uint8Array(M),N0=new Float32Array(M),H=new Float32Array(M);
  const LR=LYS.R+1.5;
  for(let j=0;j<M;j++){const x=X(j),y=Y(j),i=I(j),q=walls[i];cl[j]=q&&q.t==='cliff'?1:0;kan[j]=kanion18(x,y);
    N0[j]=(fnoise(x/27,y/27,1801)-.5)*10.5+(fnoise(x/11.5,y/11.5,1802)-.5)*2.8+(fnoise(x/4.6,y/4.6,1803)-.5)*.7;
    if(q&&!cl[j]&&q.t!=='rock'||bazW(x,y)||T18_PL.has(ground[i])||STW.dep[i]||Math.hypot(x-LYS.x,y-LYS.y)<LR)pl[j]=1}
  for(const L of LORE_AT)if(L.at)for(const[a,b]of[[0,0],...(L.fp||[])])if(inb(L.at.x+a,L.at.y+b))pl[at(L.at.x+a,L.at.y+b)]=1;
    // --- płaskie miejsca (z marginesem) mają po jednej wysokości
  const tw0=pl.slice();{const c=tw0;for(let j=0;j<M;j++)if(c[j]&&kan[j]!==1){const x=X(j),y=Y(j);for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++)if(inb(x+a,y+b)&&!cl[at(x+a,y+b)]&&kan[at(x+a,y+b)]===kan[j])pl[at(x+a,y+b)]=1}}
  const D4=[[1,0],[-1,0],[0,1],[0,-1]],D8=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.41],[-1,1,1.41],[1,-1,1.41],[-1,-1,1.41]];
  const sq=new Uint8Array(M);
  const PLY=[],ply=new Int32Array(M).fill(-1); // PLY: płaskie miejsca jako sztywne płyty, które mogą się unieść albo opaść
  for(let j0=0;j0<M;j0++){if(!pl[j0]||kan[j0]||sq[j0])continue;const L=[j0];sq[j0]=1;let s=N0[j0];for(let k=0;k<L.length;k++){const x=X(L[k]),y=Y(L[k]);for(const[a,b]of D4){const u=x+a,v=y+b;if(!inb(u,v))continue;const j=at(u,v);if(pl[j]&&!kan[j]&&!sq[j]){sq[j]=1;L.push(j);s+=N0[j]}}}
    const m=s/L.length*.62,n=PLY.length;PLY.push(L);for(const j of L){H[j]=m;ply[j]=n}}
  for(let j=0;j<M;j++)if(!pl[j])H[j]=N0[j];
  // --- wygładzenie między miejscami, a potem ograniczenie stromizny (wszędzie da się wejść)
  const sta=j=>pl[j]||kan[j];
  for(let k=0;k<26;k++)for(let j=0;j<M;j++){if(sta(j))continue;const x=j%w,y=(j/w)|0;let s=0,n=0;if(x&&!kan[j-1]){s+=H[j-1];n++}if(x<w-1&&!kan[j+1]){s+=H[j+1];n++}if(y&&!kan[j-w]){s+=H[j-w];n++}if(y<h-1&&!kan[j+w]){s+=H[j+w];n++}if(n)H[j]+=(s/n*.88+N0[j]*.12-H[j])*.9}
  const stok=(S,ile,pom)=>{for(let k=0;k<ile;k++){let zm=0;for(let q=0;q<M;q++){const j=k&1?M-1-q:q;if(pom(j))continue;const x=j%w,y=(j/w)|0;for(const o of[x<w-1?j+1:-1,y<h-1?j+w:-1]){if(o<0||pom(o))continue;const d=H[o]-H[j];if(d<=S&&d>=-S)continue;const e=d>0?d-S:d+S,a=sta(j)?0:1,b=sta(o)?0:1;if(!a&&!b)continue;const t=e/(a+b);if(a)H[j]+=t;if(b)H[o]-=t;zm=1}}if(!zm)break}};
  // --- tory: łagodny profil wzdłuż linii, poziomo w poprzek
  const pas=new Uint8Array(M),LT=TOR18.pola?linie18().map(l=>({l,P:probki18(l.P,.5)})):[],HP=TOR18.P.map(([o,x,y])=>{const L=[];for(let q=-5;q<=5;q++)L.push(o==='x'?at(x+q,y):at(x,y+q));return L});
  const tory=()=>{if(!LT.length)return;const A=new Float32Array(M),B=new Float32Array(M),hs=HP.map(L=>{const T=L.filter(j=>tw0[j]),Q=T.length?T:L;return Q.reduce((s,j)=>s+H[j],0)/Q.length});let st=0;
    const klad=(P,V)=>P.forEach((q,i)=>{for(let b=-2;b<=2;b++)for(let a=-2;a<=2;a++){const u=Math.round(q[0])+a,v=Math.round(q[1])+b,d=Math.hypot(u-q[0],v-q[1]);if(d>1.85||!inb(u,v))continue;const j=at(u,v);if(cl[j]||kan[j])continue;const g=Math.exp(-d*d*1.4);A[j]+=V[i]*g;B[j]+=g;pas[j]=1}});
    for(const{l,P}of LT){if(l.st){const h=hs[st++];klad(P,P.map(()=>h));continue}
      const J=P.map(q=>at(clamp(Math.round(q[0]),x0,x0+w-1),clamp(Math.round(q[1]),0,h-1)));let V=J.map(j=>H[j]);const n=V.length;
      const ust=()=>{J.forEach((j,i)=>{if(tw0[j])V[i]=H[j]});if(l.a!=null)for(let i=0;i<Math.min(6,n>>1);i++){V[i]=hs[l.a];V[n-1-i]=hs[l.b]}};
      for(let k=0;k<7;k++){ust();const S=[0];for(const v of V)S.push(S[S.length-1]+v);V=V.map((v,i)=>{const a=Math.max(0,i-7),b=Math.min(n-1,i+7);return(S[b+1]-S[a])/(b-a+1)})}klad(P,V)}
    for(let j=0;j<M;j++)if(pas[j]&&!tw0[j])H[j]=A[j]/B[j]};
  // --- wspólne ustalanie wysokości: za stromo → zwykłe pole się przesuwa, a płyta unosi się albo opada cała
  const uklad=(S,ile,tor)=>{const n=PLY.length,su=new Float32Array(n),ls=new Float32Array(n);for(let k=0;k<ile;k++){su.fill(0);ls.fill(0);let zm=0;for(let q=0;q<M;q++){const j=k&1?M-1-q:q;if(kan[j]||cl[j])continue;const x=j%w,y=(j/w)|0;for(const o of[x<w-1?j+1:-1,y<h-1?j+w:-1]){if(o<0||kan[o]||cl[o])continue;const d=H[o]-H[j];if(d<=S&&d>=-S)continue;const pj=ply[j],po=ply[o];if(pj>=0&&pj===po)continue;const e=d>0?d-S:d+S,fj=pj<0&&!(tor&&pas[j]),fo=po<0&&!(tor&&pas[o]);zm=1;
        if(pj>=0){su[pj]+=e;ls[pj]++}if(po>=0){su[po]-=e;ls[po]++}if(fj)H[j]+=fo?e/2:e*.8;if(fo)H[o]-=fj?e/2:e*.8}}
      for(let p=0;p<n;p++)if(ls[p]){const m=su[p]/ls[p]*.35;for(const j of PLY[p])H[j]+=m}if(!zm)break}};
  uklad(.3,60);for(let k=0;k<6;k++){tory();uklad(.3,26)}
  tory();for(let k=0;k<4;k++)for(let j=0;j<M;j++){if(!pas[j]||tw0[j])continue;let s=0,n=0;for(const o of[j-1,j+1,j-w,j+w])if(pas[o]&&(!tw0[o])){s+=H[o];n++}if(n)H[j]=H[j]*.6+s/n*.4}
  for(let j=0;j<M;j++)if(pas[j]&&!pl[j])pl[j]=2;for(let j=0;j<M;j++)if(pl[j]===1&&!tw0[j]&&ply[j]>=0&&!pas[j])pl[j]=0; // margines płyty może się teraz pochylić
  for(const S of[.55,.42,.34])stok(S,90,j=>kan[j]||cl[j]);
  // --- Psia Dziura: dno na jednej wysokości, zjazd wcina się w teren przed wejściem
  let pd=0,pn=0;for(let y=14;y<26;y++)for(let x=-72;x<-66;x++){const j=at(x,y);if(!cl[j]){pd+=H[j];pn++}}pd=(pn?pd/pn:0)-T18.PD;
  const fala=(src,mx,ok)=>{const d=new Float32Array(M).fill(1e9),z=new Int32Array(M).fill(-1),q=[];for(let j=0;j<M;j++)if(src(j)){d[j]=0;z[j]=j;q.push(j)}for(let k=0;k<q.length;k++){const j=q[k],x=X(j),y=Y(j);for(const[a,b,c]of D8){const u=x+a,v=y+b;if(!inb(u,v))continue;const o=at(u,v),n=d[j]+c;if(n>=mx||n>=d[o]-1e-4||!ok(o))continue;if(a&&b&&(!ok(at(x+a,y))||!ok(at(x,y+b))))continue;d[o]=n;z[o]=z[j];q.push(o)}}return{d,z}};
  for(let j=0;j<M;j++)if(kan[j]===2)H[j]=pd+(STW.dep[I(j)]?0:(pl[j]?0:(fnoise(X(j)/7,Y(j)/7,1804)-.5)*.4));
  {const f=fala(j=>kan[j]===2,26,o=>!cl[o]);for(let j=0;j<M;j++)if(!kan[j]&&f.z[j]>=0)H[j]=Math.min(H[j],pd+f.d[j]*.44)}
  // --- Czarci Jar: głębokość rośnie z odległością od wylotu
  {const f=fala(j=>!cl[j]&&!kan[j]&&Y(j)>80&&Y(j)<122&&X(j)>=0&&X(j)<66,140,o=>kan[o]===1);let mx=0;for(let j=0;j<M;j++)if(kan[j]===1&&f.z[j]>=0)mx=Math.max(mx,f.d[j]);
    const G=Math.min(T18.JAR,mx*.42);for(let j=0;j<M;j++)if(kan[j]===1){const d=f.z[j]>=0?f.d[j]:99,t=Math.min(1,d*.42/G);H[j]=(f.z[j]>=0?H[f.z[j]]:0)-G*(t<1?t*(1.25-.25*t*t):1)+(d>4?(fnoise(X(j)/5,Y(j)/5,1805)-.5)*.5:0)}
    // wysokości z różnych źródeł nie mogą tworzyć uskoków
    for(let k=0;k<60;k++)for(let q=0;q<M;q++){const j=k&1?M-1-q:q;if(kan[j]!==1)continue;const x=j%w,y=(j/w)|0;for(const o of[x<w-1?j+1:-1,x?j-1:-1,y<h-1?j+w:-1,y?j-w:-1]){if(o<0||cl[o])continue;const d=H[o]-H[j];if(d>.46)H[j]=H[o]-.46;else if(d<-.46)H[j]=H[o]+.46}}}
  // --- urwiska: nad dnem kanionu ściana w progach, z drugiej strony niski, skalisty brzeg
  const T=new Float32Array(N),fk=fala(j=>kan[j]&&!cl[j],7,o=>cl[o]===1),fz=fala(j=>!cl[j]&&!kan[j],7,o=>cl[o]===1);
  for(let j=0;j<M;j++){const i=I(j),x=X(j),y=Y(j),lys=Math.hypot(x-LYS.x,y-LYS.y);
    if(lys<=LYS.R+.5){T[i]=H[j]+ELEV[i]*2.15;continue}
    if(!cl[j]){T[i]=H[j]+(kan[j]===1?0:ELEV[i]);continue}
    const n=fnoise(x/3.3,y/3.3,1806),n2=hash2(x,y,1807),gl=Math.min(7,fz.d[j]);
    if(fk.z[j]>=0){const dno=H[fk.z[j]],d=fk.d[j],pd2=x<=-74,wierzch=Math.max(H[j],dno+(pd2?5:4))+(gl<1.5?.55+n*.6:.8+n*1.6+(gl-1)*.35)+(pd2?1.2:0),pr=d<1.5?.52+n*.3:d<2.6?.8+n*.2:1;T[i]=dno+(wierzch-dno)*Math.min(1,pr)+(n2-.5)*.35}
    else T[i]=H[j]+Math.max(.9,ELEV[i]*(1.15+Math.min(1,gl/5)*.75))}
  return T}

/* ---------- podnoszenie gotowych rzeczy na teren ---------- */
// wysokość pod dekoracją: pole urwiska oddaje wysokość najbliższego zwykłego pola
function hLift(fx,fy){const tx=Math.round(fx),ty=Math.round(fy);if(!isCliff(tx,ty))return hWalk(fx,fy);let b=null,bd=9;for(let q=-1;q<=1;q++)for(let p=-1;p<=1;p++)if(inb(tx+p,ty+q)&&!isCliff(tx+p,ty+q)){const d=Math.hypot(tx+p-fx,ty+q-fy);if(d<bd){bd=d;b=[tx+p,ty+q]}}return b?hTile(b[0],b[1]):hTile(tx,ty)}
function skos18(x,y){const e=.35,L=(a,b)=>isCliff(Math.round(a),Math.round(b))?null:hWalk(a,b),c=hLift(x,y),g=(a,b)=>{const p=L(x+a,y+b),q=L(x-a,y-b);return p!=null&&q!=null?(p-q)/(2*e):p!=null?(p-c)/e:q!=null?(c-q)/e:0};return[c,clamp(g(e,0),-.6,.6),clamp(g(0,e),-.6,.6)]}
// macierz przesuwana w pionie i ścinana wzdłuż stoku: pionowe rzeczy zostają pionowe, płaskie leżą na ziemi
function scin18(m,x,y,sztywno){const E=m.elements;if(E[13]<-20)return m;const[h,gx,gz]=skos18(x,y);if(!sztywno)for(const k of[0,4,8])E[k+1]+=gx*E[k]+gz*E[k+2];E[13]+=h+(sztywno?0:gx*(E[12]-x)+gz*(E[14]-y));return m}
// powierzchnia wody: bez zagłębienia dna
function hWoda(x,y){const X=Math.round(x),Y=Math.round(y);return inb(X,Y)?hTile(X,Y)-ELEV[idx(X,Y)]:0}
function liftObj18(o,x,y,sztywno){if(!f3Big())return o;const u=o.userData;if(u.bob||u.net!=null||u.bub!=null||u.lat){u.y18=hWoda(x,y);o.position.y+=u.y18;return o}o.updateMatrix();scin18(o.matrix,x,y,sztywno);o.matrixAutoUpdate=false;return o}
const SZT18=new Set(['lamp','mast','terminal','bell','tank','door','tower','piec','table','crate','boxes','locker','workbench','pump','barrel','fire']);
function prop18(o,p,x,y){return liftObj18(o,x,y,SZT18.has(p&&p.type))}
function lift18(cl,od,L0){if(!f3Big())return;const m=new THREE.Matrix4(),done=new Set();
  const siatka=o=>{const g=o.geometry,wo=o.material===f3WaterMat();if(done.has(g))return;done.add(g);const P=g.attributes.position;o.updateMatrixWorld(true);const t=!o.matrixWorld.equals(new THREE.Matrix4());if(t){g.applyMatrix4(o.matrixWorld);o.position.set(0,0,0);o.rotation.set(0,0,0);o.scale.set(1,1,1);o.updateMatrix()}
    let lx=1e9,ly=1e9,lh=0;for(let k=0;k<P.count;k++){const x=P.getX(k),z=P.getZ(k);if(x!==lx||z!==ly){lx=x;ly=z;lh=wo?hWoda(x,z):hLift(x,z)}P.setY(k,P.getY(k)+lh)}P.needsUpdate=true;g.boundingBox=null;g.boundingSphere=null};
  const jedno=(o,gora)=>{if(o.userData.t18)return;o.userData.t18=1;
    if(o.isInstancedMesh){const P=new THREE.Vector3();for(let k=0;k<o.count;k++){o.getMatrixAt(k,m);P.setFromMatrixPosition(m);if(P.y>-20&&P.y<.6&&naTor18(P.x,P.z)){m.elements[13]=-60;o.setMatrixAt(k,m);continue}scin18(m,P.x,P.z,0);o.setMatrixAt(k,m)}o.instanceMatrix.needsUpdate=true;o.frustumCulled=false;return}
    if(o.isMesh&&o.geometry.userData.own&&Math.abs(o.position.x)+Math.abs(o.position.z)<.01){siatka(o);return}
    if(o.isGroup&&!o.position.x&&!o.position.z){for(const c of o.children.slice())jedno(c);return}
    o.updateMatrix();if(o.matrixAutoUpdate)liftObj18(o,o.position.x,o.position.z,!(o.isMesh&&o.geometry.type==='PlaneGeometry'))};
  T18.flat=0;for(const o of cl.g.children.slice())if(!od.has(o))jedno(o);
  for(const s of cl.L.lightSrc.slice(L0))if(!s.t18){s.t18=1;s.z=(s.z||0)+hLift(s.x,s.y)}}
