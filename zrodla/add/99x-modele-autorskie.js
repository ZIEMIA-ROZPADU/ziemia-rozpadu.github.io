/* ================= v111: AUTORSKIE MODELE LUDZI =================
   „rpm” = ocalały (cywile), „soldier” = pancerny. Jedna siatka i jedna tekstura; maska (kanał emisji w pliku) mówi, co przemalować:
   ocalały: R kurtka, G spodnie, R+G buty, B skóra, B+R zarost; pancerny: R pancerz, B wizjer. */
const M11={col:c=>new THREE.Color(c).convertSRGBToLinear(),
 mat(src,key,U,frag){const m=src.clone(),mask=src.emissiveMap;m.emissiveMap=null;m.emissive=new THREE.Color(0);m.metalnessMap=null;m.color=new THREE.Color(1,1,1);
  m.onBeforeCompile=sh=>{sh.uniforms.uMask={value:mask||M11.none()};for(const k in U)sh.uniforms[k]={value:U[k]};
   const D='uniform sampler2D uMask;\n'+Object.keys(U).map(k=>`uniform ${typeof U[k]==='number'?'float':'vec3'} ${k};`).join('\n')+'\nfloat mTint(vec3 c,float g){return pow(max(dot(c,vec3(.3,.59,.11)),0.),1.1)*g;}\nvec3 m11E;\n';
   sh.fragmentShader=D+sh.fragmentShader.replace('#include <map_fragment>',`#ifdef USE_MAP\n vec4 texelColor=mapTexelToLinear(texture2D(map,vUv));vec3 k=texture2D(uMask,vUv).rgb,t=texelColor.rgb;m11E=vec3(0.);\n${frag}\n diffuseColor.rgb*=t;\n#endif`).replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n totalEmissiveRadiance+=m11E;')};
  m.customProgramCacheKey=()=>'m11'+key;m.needsUpdate=true;return m},
 none(){if(!M11._n){M11._n=new THREE.DataTexture(new Uint8Array([0,0,0,255]),1,1,THREE.RGBAFormat);M11._n.needsUpdate=true}return M11._n},
 rat(c,ref){const a=M11.col(c);const f=(x,y)=>clamp(Math.pow(x/y,.8),.16,1.7);return new THREE.Vector3(f(a.r,ref[0]),f(a.g,ref[1]),f(a.b,ref[2]))},
 v:c=>{const a=M11.col(c);return new THREE.Vector3(a.r,a.g,a.b)}};
{const _rm=realMats;realMats=function(kind,L,S,key){const B=REAL.base[kind].mats;if(!B.Ocalaly&&!B.Pancerz)return _rm.apply(this,arguments);let c=REALMAT.get(L);if(c&&c.kind===kind&&c.S===S)return c.m;const m={};
 if(B.Pancerz){const s=B.Pancerz,g=s.userData.g,t=SOLDIER_TINT[key]||(S.soldier?SOLDIER_TINT.base:null)||(L.plates?shadeHex(L.plates,-.2):L.coat||L.shirt||'#4a4a4e'),glow=key==='robot'||key==='zenek';
  m.Pancerz=M11.mat(s,'P',{uA:M11.v(t),gA:g.arm*.66,uV:M11.v(key==='gazowiec'?'#6a8a5a':glow?'#7ac8ff':'#8a949c'),uE:glow?new THREE.Vector3(.01,.13,.27):new THREE.Vector3()},
   't=mix(t,mix(uA*mTint(t,gA),t*(uA/max(max(uA.r,uA.g),uA.b)),.22),k.r);t=mix(t,t*uV*1.6,k.b);m11E=uE*k.b*(.5+1.6*t.g);');m.Pancerz.metalness=.12;m.Pancerz.envMapIntensity=1.1}
 else{const s=B.Ocalaly,g=s.userData.g,rf=s.userData.rgb.skin,top=S.outer&&S.outer!=='none'?(S.outer==='hivis'?'#d89a1a':L.coat||L.shirt):S.top==='prison'?'#a8a08a':L.shirt,hz=S.hair||'bald',hair=S.old?(S.oldHair||'#bdb7ac'):L.hair||'#3a2a1c',bhair=hz==='mohawk'?'#4a3222':hair,hp=({bald:0,sikha:.12,buzz:.72,mohawk:.3})[hz]??1,f=S.fem?0:S.face==='beard'?.9:S.face==='stubble'||S.face==='scar'?.42:0;
  m.Ocalaly=M11.mat(s,'O',{uT:M11.v(top),gT:g.jack,uP:M11.v(L.pants||'#4a4640'),gP:g.trous,uB:M11.v(S.boots==='work'?'#5a3e2a':'#2e2824'),gB:g.boots,uS:M11.rat(L.skin||'#d6a083',M11.ref||(M11.ref=(a=>[a.r,a.g,a.b])(M11.col('#d6a083')))),uH:M11.v(bhair),fH:f,uG:M11.v(hz==='mohawk'?'#3a2a20':hair),fG:hp},
   'float bt=smoothstep(.55,.95,min(k.r,k.g)),sk=k.b,bd=smoothstep(.06,.85,k.r*k.b)*fH,tp=k.r*(1.-k.g)*(1.-k.b),tr=k.g*(1.-k.r)*(1.-k.b),hw=smoothstep(.1,.8,k.g*k.b)*fG;t*=mix(.74,1.,clamp(max(k.r,max(k.g,k.b))*1.4,0.,1.));t=mix(t,uT*mTint(t,gT),tp);t=mix(t,uP*mTint(t,gP),tr);t=mix(t,uB*mTint(t,gB*.42),bt);t=mix(t,t*uS,sk);float n=fract(sin(dot(floor(vUv*1500.),vec2(12.9898,78.233)))*43758.5453);t=mix(t,uH*(.55+.6*n),clamp(bd*(.72+.5*n),0.,.96));t=mix(t,uG*(.5+.6*n),clamp(hw*(.78+.4*n),0.,.97));');m.Ocalaly.metalness=0;m.Ocalaly.roughness=.92;
  const hm=(key,col,frag)=>{const q=M11.mat(Object.assign(new THREE.MeshStandardMaterial({color:0xffffff,roughness:.95,metalness:0,skinning:true,map:s.map,side:THREE.DoubleSide}),{emissiveMap:s.emissiveMap}),key,{uH:M11.v(col)},frag);q.skinning=true;q.name=key==='W'?'Wlosy':'Broda';return q};
  m.Broda=hm('B',bhair,
   'vec2 h=vUv*vec2(1100.,1100.);float n=fract(sin(dot(floor(h),vec2(12.9898,78.233)))*43758.5453),n2=fract(sin(dot(floor(h*.35),vec2(39.34,11.13)))*24634.63);if(k.r*k.b<.16+.34*n)discard;t=uH*(.42+.55*n+.3*n2);');
  m.Wlosy=hm('W',hair,'vec2 h=vUv*vec2(900.,900.);float n=fract(sin(dot(floor(h),vec2(12.9898,78.233)))*43758.5453),n2=fract(sin(dot(floor(h*.22),vec2(39.34,11.13)))*24634.63);if(k.g*k.b<.14+.36*n)discard;t=uH*(.48+.4*n+.35*n2);')}
 REALMAT.set(L,{kind,S,m});return m}}

/* fryzury i nakrycia na nowej głowie */
function m11Hair(G,L,S,inner){const hz=S.hair||'bald',col=S.old?(S.oldHair||'#cfc9be'):L.hair||'#3a2a1c',sh=['short','slick','crew','long','bun'].includes(hz);inner.traverse(o=>{if(o.isMesh&&o.material.name==='Wlosy')o.visible=sh});const H=F(col,'hair');
  if(hz==='long'){const b=new THREE.Mesh(new THREE.LatheGeometry([[.05,.150],[.064,.128],[.071,.10],[.074,.06],[.076,.01],[.083,-.05],[.080,-.085]].map(a=>new THREE.Vector2(a[0],a[1])),24,Math.PI-1.62,3.24),M11.two(H));b.position.set(0,0,-.016);b.scale.set(.98,1,1.2);G.add(b)}
  else if(hz==='bun'){const b=mesh(sph(.04,16),H,0,.135,-.108,G);b.scale.set(1,.92,.85);mesh(sph(.022,10),H,0,.138,-.135,G)}
  else if(hz==='mohawk')for(let k=0;k<11;k++){const t=k/10,a=-.75+t*2.35,sp=mesh(new THREE.ConeGeometry(.0135,.062+.02*Math.sin(t*Math.PI),6),H,0,.086+Math.cos(a)*.112,.004-Math.sin(a)*.112,G);sp.rotation.x=-a}
  else if(hz==='sikha'){mesh(sph(.016,8),H,0,.168,-.062,G);const tl=mesh(cyl3(.008,.004,.09,6),H,0,.13,-.104,G);tl.rotation.x=.5}}
M11.two=m=>{const c=m.clone();c.side=THREE.DoubleSide;return c};
