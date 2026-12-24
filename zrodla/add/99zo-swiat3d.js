/* ================= 117: ŚWIAT 3D =================
   Ładniejszy świat w widoku z pierwszej osoby. Modeli postaci i broni to nie dotyczy.
   • podłoże: żwir i spękania z cieniowaniem, nieregularne granice (droga, tory i podłogi zostają proste), plamy w dużej skali,
   • skały: warstwy, żebra i szczeliny zamiast prążków,
   • zw17(materiał): brud, kurz, zacieki i rdza na wszystkim, co stoi w świecie (współrzędne świata, więc bez nowych tekstur),
   • ruiny w tle: wybite okna, wyrwy, wykruszone dachy,
   • część drzew ma suche liście. */
const NIEBO17={zen:[70,124,186],hor:[196,205,212]};
function szum17(){return f3Once('szum17',()=>{const c=G3.noiseC||(G3.noiseC=g3NoiseCanvas(256,1234));return canvasTex(256,256,g=>g.drawImage(c,0,0),{linear:1,repeat:1})})}
const gl2_17=()=>!!(F3.ren&&F3.ren.capabilities.isWebGL2);
/* wypukłości liczone z jednej liczby (wysokości) na piksel */
const WYP17=`{vec3 pX=dFdx(-vViewPosition),pY=dFdy(-vViewPosition);vec3 krA=cross(pY,normal),krB=cross(normal,pX);float fd=dot(pX,krA);vec3 gr=sign(fd)*(dFdx(wys17)*krA+dFdy(wys17)*krB);normal=normalize(abs(fd)*normal-gr);}`;

/* ---------- podłoże ---------- */
/* zdjęcia powierzchni (zasoby/t_*.jpg, CC0): do czasu wczytania jednolity kolor, potem podmiana w tej samej teksturze */
const IM17={},TX17={},SR17={ziemia:'#84735a',trawa:'#776d48',asfalt:'#757473',skala:'#8a8a8a',cegla:'#9f735b',deski:'#503e2e',rdza:'#3a7897',kora:'#808080',beton:'#969696'};
function zFoto17(k,cb){const q=IM17[k]||(IM17[k]={c:null,w:[]});if(q.c)return cb(q.c);q.w.push(cb);if(q.on)return;q.on=1;
  (window.__TEX_P||Promise.resolve()).then(()=>{const b=window.__TEX&&window.__TEX[k];if(!b)return;const u=URL.createObjectURL(new Blob([b],{type:'image/jpeg'})),im=new Image();
    im.onload=()=>{const z=(F3.mobile||matchMedia('(pointer:coarse)').matches)&&im.width>512?.5:1,c=document.createElement('canvas');c.width=im.width*z;c.height=im.height*z;c.getContext('2d').drawImage(im,0,0,c.width,c.height);q.c=c;URL.revokeObjectURL(u);delete window.__TEX[k];for(const f of q.w.splice(0))try{f(c)}catch(e){console.warn('foto',k,e)}};
    im.onerror=()=>{URL.revokeObjectURL(u);console.warn('foto',k)};im.src=u})}
function foto17(k){if(TX17[k])return TX17[k];const t=canvasTex(4,4,(g,w,h)=>{g.fillStyle=SR17[k];g.fillRect(0,0,w,h)},{repeat:1,linear:1});TX17[k]=t;zFoto17(k,c=>{t.image=c;t._c=c;t.needsUpdate=true});return t}
/* ściany: zdjęcie nałożone na dawny rysunek (okna, napisy i układ cegieł zostają zgodne z resztą gry) */
function sciana17(t,g,w,h){const F=k=>IM17[k]&&IM17[k].c,D=(c,op,a,rot)=>{if(!c)return;g.save();g.globalCompositeOperation=op;g.globalAlpha=a;if(rot){g.translate(w,0);g.rotate(Math.PI/2)}g.drawImage(c,0,0,w,h);g.restore()},M=(col,op,a)=>{g.save();g.globalCompositeOperation=op;g.globalAlpha=a;g.fillStyle=col;g.fillRect(0,0,w,h);g.restore()};
  if(t==='brick'&&F('cegla')){D(F('cegla'),'source-over',1);M('#8a6a5c','multiply',.8);M('#6a4a3c','color',.18)}
  else if(t==='wood'&&F('deski')){D(F('deski'),'source-over',1,1);M('#c0a484','color-dodge',.38)}
  else if(t==='concrete'||t==='prison'||t==='bus')D(F('beton'),'overlay',t==='bus'?.35:.85);
  else if(t==='rock'&&F('skala')){D(F('skala'),'source-over',1);M('#8a7a66','multiply',1)}
  else if(t==='scrap')D(F('beton'),'overlay',.6)}
setTimeout(()=>{for(const k of['cegla','deski','beton','skala'])zFoto17(k,()=>{})},1200);
/* kora drzew: zdjęcie w dwóch płaszczyznach świata */
function kora17(){return f3Once('kora17',()=>{const m=new THREE.MeshStandardMaterial({color:new THREE.Color('#6a5846').convertSRGBToLinear(),roughness:1,envMapIntensity:.4});m.userData.zw=1;m.onBeforeCompile=sh=>{sh.uniforms.tK17={value:foto17('kora')};
  sh.vertexShader='varying vec3 vW17;varying vec3 vN17;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n {vec4 w17=vec4(position,1.);vN17=normal;\n#ifdef USE_INSTANCING\n w17=instanceMatrix*w17;vN17=mat3(instanceMatrix)*normal;\n#endif\n vW17=w17.xyz;}');
  sh.fragmentShader='uniform sampler2D tK17;varying vec3 vW17;varying vec3 vN17;float wys17=0.;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec3 an=abs(normalize(vN17));float k17=mix(texture2D(tK17,vW17.xy*vec2(1.5,.9)).r,texture2D(tK17,vW17.zy*vec2(1.5,.9)).r,smoothstep(.35,.65,an.x/(an.x+an.z+.001)));
   diffuseColor.rgb*=.18+k17*k17*2.7;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.11,.045)*(k17+.4),smoothstep(1.1,.1,vW17.y)*.5);wys17=k17*.03*smoothstep(16.,4.,length(vViewPosition));`)
   .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+(gl2_17()?WYP17:''))};return m})}
/* maska pól: R = granice mogą falować (grunt naturalny), G = mokro, B = trawa, A = asfalt */
const NAT17=new Set(['dirt','sand','grass','mud','rubble','gravel','tar','basalt','rad','plesn','asphalt']);
function maska17(){const W=CWD+2,H=CHD+2,d=new Uint8Array(W*H*4);for(let j=0;j<H;j++)for(let i=0;i<W;i++){const x=CX0+i-1,y=CY0+j-1,t=inb(x,y)?ground[idx(x,y)]:'dirt',k=((H-1-j)*W+i)*4;d[k]=t==='asphalt'?70:NAT17.has(t)?255:0;d[k+1]=t==='mud'?255:t==='tar'?200:t==='asphalt'||t==='road_l'?60:0;d[k+2]=t==='grass'?255:0;d[k+3]=t==='asphalt'?255:0}
  const tx=new THREE.DataTexture(d,W,H,THREE.RGBAFormat);tx.magFilter=tx.minFilter=THREE.LinearFilter;tx.needsUpdate=true;return tx}
const FOT17=`vec3 fot17(sampler2D t,vec2 p,float n){return mix(texture2D(t,p).rgb,texture2D(t,vec2(p.y*.83+.37,-p.x*.83+.19)).rgb,smoothstep(.42,.58,n));}
vec3 lin17(vec3 c){return c*c*(c*.305306+.682171)+c*.012523;}
`;
function gruntSh17(det){const mk=maska17(),off=new THREE.Vector2(CX0,-(CY0+CHD)),sz=new THREE.Vector2(CWD,CHD),nz=szum17(),tr=foto17('trawa'),as=foto17('asfalt');
  return sh=>{Object.assign(sh.uniforms,{tZie:{value:det},tTra:{value:tr},tAsf:{value:as},detOff:{value:off},gMask:{value:mk},gSz:{value:sz},nz17:{value:nz}});
    sh.fragmentShader='uniform sampler2D tZie,tTra,tAsf,gMask,nz17;uniform vec2 detOff,gSz;float wys17=0.,sm17g=0.;\n'+FOT17+sh.fragmentShader.replace('#include <map_fragment>',`
  vec2 gS=vUv*gSz+detOff,gW=gS*.75;vec4 mk17=texture2D(gMask,(vUv*gSz+1.)/(gSz+2.));
  vec2 wp=vec2(texture2D(nz17,gW*.29).r,texture2D(nz17,gW*.29+.5).r)-.5;wp=wp*1.15+(vec2(texture2D(nz17,gW*1.21+.37).r,texture2D(nz17,gW*1.21+.71).r)-.5)*.5;
  vec2 eb=min(vUv,1.-vUv)*gSz;float bz=smoothstep(0.,.7,min(eb.x,eb.y));
  vec2 wz=wp*bz;vec4 mz17=texture2D(gMask,(vUv*gSz+wz*.8+1.)/(gSz+2.));
  vec4 tx17=mapTexelToLinear(texture2D(map,vUv+wz*mk17.r/gSz)),ts17=mapTexelToLinear(texture2D(map,vUv+wz*mk17.r/gSz,3.2));
  float dist17=length(vViewPosition),bl17=smoothstep(30.,5.,dist17);
  float nB=texture2D(nz17,gW*.06).r,nC=texture2D(nz17,gW*.17+.4).r,nD=texture2D(nz17,gW*.41+.2).r;
  vec3 fz=fot17(tZie,gS*.36,nC),ft=fot17(tTra,gS*.30,nD),fa=texture2D(tAsf,gS*.31).rgb;
  float lz=dot(fz,vec3(.3,.59,.11)),lt=dot(ft,vec3(.3,.59,.11)),la=fa.g;
  // granice między zdjęciami idą po kamieniach i spękaniach, a nie po linii prostej
  float wA=smoothstep(.38,.62,mz17.a+(la-.46)*.5),wT=smoothstep(.40,.60,mz17.b+(lt-lz)*.7+(nD-.5)*.5)*(1.-wA),wZ=smoothstep(.42,.62,mk17.r)*(1.-wA)*(1.-wT),wI=max(0.,1.-wA-wT-wZ);
  float sT=dot(ts17.rgb,vec3(.3,.59,.11));vec3 bar=ts17.rgb/max(sT,.02);
  vec3 cz=lin17(fz);cz=mix(vec3(dot(cz,vec3(.3,.59,.11))),cz,.74)*.80*mix(vec3(1.),bar,.22)*mix(1.,clamp(sT/.17,.4,1.5),.5);
  vec3 ct=lin17(ft)*vec3(.98,1.12,.72);
  vec3 znak=vec3(smoothstep(.16,.42,dot(tx17.rgb-ts17.rgb,vec3(.33))+max(0.,dot(tx17.rgb,vec3(.33))-.34)));
  vec3 ca=lin17(fa)*vec3(.70,.69,.68);ca=mix(ca,vec3(.50,.49,.45)*(la*2.),znak*smoothstep(.30,.46,la));
  float dA=clamp((lz-.45)*1.5+.5,0.,1.1);vec3 ci=tx17.rgb*(.30+1.5*la*la+.25*la)*(.84+.32*nB);
  diffuseColor.rgb*=cz*wZ+ct*wT+ca*wA+ci*wI;
  float hz17=lz*wZ+lt*wT+la*wA+la*.5*wI;
  diffuseColor.rgb*=.70+.42*nB+.22*nC;
  /*SKALA17*/`).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n float mok17=mk17.g*smoothstep(.62,.38,hz17+nC*.3-.12);roughnessFactor=mix(roughnessFactor-(hz17-.5)*.1,.3,mok17);diffuseColor.rgb*=1.-mok17*.36;')
      .replace('#include <normal_fragment_maps>','{wys17+=hz17*(.05*wZ+.045*wT+.03*wA+.016*wI)*bl17*(1.-mok17*.8)*(1.-sm17g);}\n'+(gl2_17()?WYP17:''))}}

/* ---------- skały ---------- */
function skalaSh17(sh){sh.uniforms.gl217={value:1};
  sh.fragmentShader=sh.fragmentShader.replace('vec3 lin17','uniform sampler2D rockMap;varying vec3 vWP;varying vec3 vWN;\nvec3 sk17(vec2 a){float n=texture2D(nz17,a*.03).r;return fot17(rockMap,a*.19,n)*.9+texture2D(rockMap,a.yx*.61+.31).rgb*.1;}\nvec3 lin17').replace('/*SKALA17*/',`
  {vec3 wn=normalize(vWN);`+(gl2_17()?`{vec3 gn=cross(dFdx(vWP),dFdy(vWP));float gd=dot(gn,gn);if(gd>1e-12){gn=normalize(gn);if(gn.y<0.)gn=-gn;wn=normalize(wn*.35+gn*.65);}}`:'')+`float st=1.-abs(wn.y);vec3 an=pow(abs(wn),vec3(3.));vec3 rock=(sk17(vWP.zy)*an.x+sk17(vWP.xy)*an.z+sk17(vWP.xz)*an.y)/(an.x+an.y+an.z+1e-4);
   float lr=rock.r;float sm17=smoothstep(.10,.27,st+(lr-.45)*.22);vec3 kol=mix(vec3(.022,.018,.014),vec3(.47,.395,.30),smoothstep(.16,.80,lr));
   kol=mix(kol,kol*vec3(1.16,.9,.72),smoothstep(.45,.75,texture2D(nz17,vec2(vWP.y*.11,(vWP.x+vWP.z)*.015)).r)*.75);
   kol=mix(kol,vec3(.17,.19,.085),smoothstep(.5,.72,nC)*smoothstep(.75,.2,st)*.55);
   diffuseColor.rgb=mix(diffuseColor.rgb,kol,sm17);wys17=lr*.085*sm17*bl17;sm17g=sm17;}`).replace('/*WYP17*/',gl2_17()?WYP17:'')}

/* ---------- brud, kurz, zacieki, rdza ---------- */
const ZW17=new Map(),TH18={value:null}; // TH18: wysokość terenu jako tekstura (brud liczy się od ziemi, a nie od zera)
function th18(){const T=ter18();if(TH18.v===T&&TH18.value)return;TH18.v=T;if(!TH18.value){const d=new Uint8Array(MW*MH*4);TH18.value=new THREE.DataTexture(d,MW,MH,THREE.RGBAFormat);TH18.value.magFilter=TH18.value.minFilter=THREE.LinearFilter}const d=TH18.value.image.data;for(let i=0;i<MW*MH;i++)d[i*4]=clamp(Math.round(((T&&T[i]||0)+18)/32*255),0,255);TH18.value.needsUpdate=true}
/* po zmianie miejsca stary świat 3D oddaje pamięć karty graficznej: mapy cieni od razu, siatki i tekstury po chwili, jeśli nowy świat ich nie używa */
const texZ=m=>{const o=[];for(const q of Array.isArray(m)?m:[m]){if(!q)continue;for(const k in q){const v=q[k];if(v&&v.isTexture)o.push(v)}if(q.uniforms)for(const k in q.uniforms){const v=q.uniforms[k]&&q.uniforms[k].value;if(v&&v.isTexture)o.push(v)}}return o};
function sprz18(st){if(st===F3.scene)return;const G=new Set(),T=new Set();for(const s of[F3.scene,F3.vmScene])if(s)s.traverse(o=>{if(o.geometry)G.add(o.geometry);if(o.material)for(const t of texZ(o.material))T.add(t)});
  st.traverse(o=>{if(o.geometry&&!G.has(o.geometry))o.geometry.dispose();if(o.isInstancedMesh&&o.dispose)o.dispose();if(o.material)for(const t of texZ(o.material))if(!T.has(t)&&!t.isRenderTargetTexture&&t!==TH18.value&&!(F3.envRT&&t===F3.envRT.texture))t.dispose()})}
{const _b=f3Build;f3Build=function(){const st=F3.scene;try{th18()}catch(e){console.warn('wysokości',e)}if(st){st.traverse(o=>{if(o.isLight&&o.shadow&&o.shadow.map){o.shadow.map.dispose();o.shadow.map=null}});setTimeout(()=>{try{sprz18(st)}catch(e){console.warn('sprzątanie 3D',e)}},2500)}return _b.apply(this,arguments)}}
const zwSh17=sh=>{sh.uniforms.nz17={value:szum17()};sh.uniforms.tR17={value:foto17('rdza')};sh.uniforms.tD17={value:foto17('deski')};sh.uniforms.tB17={value:foto17('beton')};sh.uniforms.tH18=TH18;sh.uniforms.wH18={value:new THREE.Vector4(-WX0+.5,.5,1/MW,1/MH)};
  sh.vertexShader='varying vec3 vW17;varying vec3 vN17;varying vec2 vU17;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
 {vec4 w17=vec4(transformed,1.);vec3 n17=normal;
 #ifdef USE_INSTANCING
  w17=instanceMatrix*w17;n17=mat3(instanceMatrix)*n17;
 #endif
 vU17=uv;w17=modelMatrix*w17;vW17=w17.xyz;vN17=mat3(modelMatrix)*n17;}`);
  sh.fragmentShader='uniform sampler2D nz17,tR17,tD17,tB17,tH18;uniform vec4 wH18;varying vec3 vW17;varying vec3 vN17;varying vec2 vU17;float wys17=0.;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
  float yg18=vW17.y-(texture2D(tH18,(vW17.xz+wH18.xy)*wH18.zw).r*32.-18.);
  vec3 wn17=normalize(vN17+1e-5),an17=abs(wn17);vec2 wu17=an17.y>max(an17.x,an17.z)?vW17.xz:(an17.x>an17.z?vW17.zy:vW17.xy);
  float n1=texture2D(nz17,wu17*.33).r,n2=texture2D(nz17,wu17*1.7+.3).r,n3=texture2D(nz17,wu17*6.7+.7).r,bl17=smoothstep(24.,5.,length(vViewPosition));
  float met17=smoothstep(.2,.45,metalness)*smoothstep(.22,.4,roughness),pio17=1.-smoothstep(.35,.6,an17.y);
  diffuseColor.rgb*=.72+.30*n1+.22*n2+(n3-.5)*.26*bl17;
  float zac17=texture2D(nz17,vec2(wu17.x*1.9,wu17.y*.13)).r;diffuseColor.rgb*=1.-pio17*.42*smoothstep(.5,.82,zac17);
  vec3 fr17=texture2D(tR17,wu17*.42+n1*.06).rgb;float wys0=0.;
  #ifdef DRW17
   // słoje wzdłuż dłuższego boku: pionowo na słupach, poziomo na blatach i deskach
   vec2 du17=wu17;`+(gl2_17()?`{vec2 ax=dFdx(wu17),ay=dFdy(wu17),ux=dFdx(vU17),uy=dFdy(vU17);vec2 gx=ux*ay.y-uy*ax.y,gy=uy*ax.x-ux*ay.x;if(dot(gx,gx)>dot(gy,gy))du17=wu17.yx;}`:'')+`
   vec3 fd17=texture2D(tD17,du17*.62).rgb;float ld=dot(fd17,vec3(.33));diffuseColor.rgb*=mix(1.,.22+3.3*ld*ld*3.2,.85*DRW17);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.33)))*vec3(1.04,1.,.92),.25*n1);wys0=ld*.02;
  #else
   float fb17=texture2D(tB17,wu17*.45).r;diffuseColor.rgb*=mix(1.,.36+fb17*1.1,(1.-met17)*.75);diffuseColor.rgb*=mix(1.,.55+.8*fr17.b,met17*.7);wys0=fb17*.006*(1.-met17);
  #endif
  float rdz17=met17*smoothstep(.45,.6,fr17.r*.8+(n1-.5)*1.6+zac17*.2*pio17-.06);
  #ifdef LAK17
   rdz17=max(rdz17,smoothstep(.45,.6,fr17.r*.85+(n1-.5)*1.5+smoothstep(1.1,.1,yg18)*.22-.12));
  #endif
  diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.05,.018,.008),vec3(.30,.115,.04),fr17.g*1.25),rdz17*.92);
  float dol17=smoothstep(.6,0.,yg18)*pio17*(.25+.75*n2);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.135,.108,.075),dol17*.62);
  float kur17=smoothstep(.6,.95,wn17.y)*smoothstep(.3,.68,n1);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.30,.26,.195),kur17*.42);
  float szk17=smoothstep(.22,.5,roughness);wys17=((n2*.005+n3*.003)*(1.-met17*.6)+wys0-rdz17*.006+rdz17*fr17.g*.008)*bl17*szk17;`)
   .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n roughnessFactor=clamp(roughnessFactor+(n2-.5)*.34+rdz17*.35+kur17*.2+dol17*.2,.06,1.);')
   .replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\n metalnessFactor*=1.-max(rdz17,max(kur17*.6,dol17*.7))*.85;')
   .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+(gl2_17()?WYP17:''))};
const PUSTY17=()=>THREE.Material.prototype.onBeforeCompile;
function zw17(m){if(!m||!m.isMeshStandardMaterial||m.userData.zw)return m;if(ZW17.has(m))return ZW17.get(m);
  if(m.transparent||m.alphaTest>0||m.vertexColors||m.userData.own||m.onBeforeCompile!==PUSTY17()||(m.emissive&&m.emissiveIntensity>0&&m.emissive.r+m.emissive.g+m.emissive.b>.02))return m;
  if(!F3._mcS||F3._mcN!==F3.matC.size){F3._mcS=new Set(F3.matC.values());F3._mcN=F3.matC.size}
  let q=m;if(F3._mcS.has(m)){q=m.clone();ZW17.set(m,q)}
  {const c=q.color.clone().convertLinearToSRGB().getHSL({});if(!q.map&&q.metalness<.12&&q.roughness>.72&&c.h>.03&&c.h<.135&&c.s>.12&&c.s<.62&&c.l>.1&&c.l<.62)q.defines=Object.assign({},q.defines,{DRW17:c.s<.2?'.6':'1.'});else if(q.metalness>.12&&q.metalness<.75&&c.s>.3)q.defines=Object.assign({},q.defines,{LAK17:''})}q.userData=Object.assign({},q.userData,{zw:1});q.onBeforeCompile=zwSh17;q.needsUpdate=true;return q}
{const _p=f3CPut;f3CPut=function(cl){try{cl.g.traverse(o=>{if(!o.isMesh||o.isSprite)return;let q=o;for(let k=0;q&&k<6;k++,q=q.parent)if(q._pipe||q._door||q._dyn)return;if(Array.isArray(o.material))o.material=o.material.map(zw17);else o.material=zw17(o.material)})}catch(e){if(!F3.zwE){F3.zwE=1;console.warn('brud 3D',e)}}return _p.apply(this,arguments)}}

/* ---------- ruiny w tle ---------- */
const BLOKI17={v:`varying vec3 vW;varying vec3 vN;varying float vT;varying float vI;
void main(){vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix*instanceMatrix)*normal);vT=(1.-position.y)*instanceMatrix[1][1];vI=fract(sin(dot(instanceMatrix[3].xz,vec2(12.98,78.23)))*4375.85);gl_Position=projectionMatrix*viewMatrix*w;}`,
f:`uniform sampler2D map,nz;uniform vec3 sun,sunC,amb,haze,cam;uniform float hk;varying vec3 vW;varying vec3 vN;varying float vT;varying float vI;
float h21(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
void main(){vec3 n=normalize(vN);bool bok=abs(n.y)<.5;vec2 uv=abs(n.x)>.5?vec2(vW.z,vW.y):vec2(vW.x,vW.y);if(!bok)uv=vW.xz;
  float kol=floor((bok?uv.x:vW.x+vW.z)/3.);float ub=pow(h21(vec2(kol,vI*91.)),3.)*(5.+9.*vI)+(texture2D(nz,uv*.09).r-.35)*2.6*step(.35,vI);
  if(vT<ub)discard;
  vec3 c;
  if(!gl_FrontFacing){n=-n;float pi=step(.86,fract(vW.y/2.8));c=mix(vec3(.05,.046,.042),vec3(.16,.15,.135),pi);}
  else{c=pow(texture2D(map,uv/vec2(12.,11.2)).rgb,vec3(2.2));c*=mix(vec3(.82,.80,.76),vec3(1.12,1.04,.92),vI);
    float n1=texture2D(nz,uv*.021+vI).r,n2=texture2D(nz,uv*vec2(.13,.017)+vI).r,n3=texture2D(nz,uv*.21).r;c*=.6+.55*n1+.25*n3;
    if(bok){c*=1.-.5*smoothstep(.5,.8,n2);
      vec2 g=uv/vec2(3.,2.8),id=floor(g),f=fract(g);float h=h21(id+vI*37.);
      float okno=step(.2,f.x)*step(f.x,.8)*step(.28,f.y)*step(f.y,.78);
      c=mix(c,mix(vec3(.012,.012,.014),vec3(.05,.045,.04),f.y),okno*step(.42,h));
      c=mix(c,vec3(.42,.50,.56)*(.5+.6*f.y),okno*step(h,.10));
      float sadza=step(.86,h)*smoothstep(.7,.78,f.y+0.)*1.;c*=1.-.6*sadza;
      float dz=step(.945,h21(id*1.7+vI*11.))*smoothstep(.42,.5,1.-max(abs(f.x-.5),abs(f.y-.5))+(n3-.5)*.5-.12);c=mix(c,vec3(.03,.027,.024),dz);
      float kr=smoothstep(ub+.9,ub,vT);c=mix(c,vec3(.10,.09,.08),kr*.7);}
  }
  float d=max(dot(n,normalize(sun)),0.);c*=amb*1.15+sunC*d*.95;
  float dist=length(vW-cam);float k=clamp(hk*.8+(dist-34.)*.0062,0.,.92);k=mix(k,k*.82,clamp(vW.y/30.,0.,1.));k=mix(k,min(.95,k+.25),smoothstep(5.,0.,vW.y));
  c=mix(c,haze,k);gl_FragColor=vec4(c,1.);
  #include <encodings_fragment>
}`};

/* ---------- liście na części drzew ---------- */
function lisc17(){return f3Once('lisc17',()=>canvasTex(128,128,(g,w,h)=>{g.clearRect(0,0,w,h);const R=mulberry32(717);for(let i=0;i<120;i++){const a=R()*6.28,q=Math.sqrt(R())*56,x=64+Math.cos(a)*q,y=64+Math.sin(a)*q*.9;g.save();g.translate(x,y);g.rotate(R()*6.28);const v=.6+R()*.4,c=R()<.6?[104,124,56]:R()<.6?[128,136,64]:[150,138,72];g.fillStyle=`rgb(${c[0]*v|0},${c[1]*v|0},${c[2]*v|0})`;g.beginPath();g.moveTo(0,-7);g.quadraticCurveTo(4.6,-1,0,7);g.quadraticCurveTo(-4.6,-1,0,-7);g.fill();g.strokeStyle='rgba(50,40,20,.5)';g.lineWidth=.7;g.beginPath();g.moveTo(0,-6);g.lineTo(0,6);g.stroke();g.restore()}g.strokeStyle='#4a3a28';g.lineWidth=1.6;for(let i=0;i<6;i++){g.beginPath();g.moveTo(64,64);g.lineTo(64+(R()-.5)*92,64+(R()-.5)*92);g.stroke()}},{}))}
function koronaG17(v){const src=f3Once('drzewa',()=>[0,1,2].map(q=>deadTreeGeo(q)))[v],P=src.attributes.position,R=mulberry32(900+v),pts=[];for(let k=0;k<1400&&pts.length<34;k++){const i=(R()*P.count)|0,x=P.getX(i),y=P.getY(i),z=P.getZ(i);if(y<1.35||Math.hypot(x,z)<.35)continue;if(pts.some(q=>Math.hypot(q[0]-x,q[1]-y,q[2]-z)<.24))continue;pts.push([x,y,z])}
  const L=[];for(const q of pts){const s=.46+R()*.34;L.push({g:new THREE.PlaneGeometry(s,s),m:M4(q[0],q[1],q[2],R()*1.2-.6,R()*6.28,R()*6.28)},{g:new THREE.PlaneGeometry(s,s),m:M4(q[0],q[1],q[2],R()*1.2-.6,R()*6.28,R()*6.28)})}
  const G=mergeG(L),p=G.attributes.position,n=G.attributes.normal;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i)-1.6,z=p.getZ(i),l=Math.hypot(x,y+.7,z)||1;n.setXYZ(i,x/l,(y+.7)/l,z/l)}return G}
F3_STAGES.push(cl=>{const T=[[],[],[]];f3Tiles((i,x,y)=>{const p=props[i];if(!p||p.type!=='tree'||(p.seed||0)%7>2)return;const t=F3.treeInst[i];if(t)T[p.seed%3].push({t,s:p.seed})});if(!T.some(q=>q.length))return;
  const G=f3Once('korony17',()=>[0,1,2].map(koronaG17)),m=f3Once('lisciM17',()=>{const q=new THREE.MeshStandardMaterial({map:lisc17(),alphaTest:.45,side:THREE.DoubleSide,roughness:.95});q.onBeforeCompile=sh=>{sh.uniforms.uT=F3.grassU||(F3.grassU={value:0});sh.vertexShader='uniform float uT;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n {vec4 ip=instanceMatrix*vec4(0.,0.,0.,1.);float f=uT*1.5+ip.x+position.y*3.;transformed+=vec3(sin(f),sin(f*1.7)*.4,cos(f*1.2))*.022;}');
    // liście świecą z obu stron tak samo
    sh.fragmentShader=sh.fragmentShader.replace('#include <normal_fragment_begin>',THREE.ShaderChunk.normal_fragment_begin.split('normal = normal * faceDirection;').join(''))};return q}),c=new THREE.Color();
  T.forEach((L,v)=>{if(!L.length)return;const im=new THREE.InstancedMesh(G[v],m,L.length);L.forEach((q,k)=>{im.setMatrixAt(k,q.t.m);const r=(q.s%97)/97;c.setHSL(.15+r*.09,.22+r*.18,.56+((q.s%31)/31)*.18);im.setColorAt(k,c);q.t.l={im,k}});im.instanceColor.needsUpdate=true;im.castShadow=true;im.receiveShadow=true;cl.g.add(im)})});
{const _c=f3PropChanged;f3PropChanged=function(i){const r=_c.apply(this,arguments);try{const t=F3.treeInst&&F3.treeInst[i],p=props[i];if(t&&t.l){t.l.im.setMatrixAt(t.l.k,p&&p.type==='tree'?t.m:M4(0,-50,0,0,0,0,.001,.001,.001));t.l.im.instanceMatrix.needsUpdate=true}}catch(e){}return r}}

/* ---------- szyby, tablice z kartkami, brama lunaparku ---------- */
function szyba17(){return f3Once('szyba17',()=>{const m=new THREE.MeshStandardMaterial({color:0x07090a,roughness:.16,metalness:0,envMapIntensity:.5});m.userData.zw=1;return m})}
function kartka17(k){return f3Once('kartka17'+k,()=>new THREE.MeshStandardMaterial({roughness:.95,envMapIntensity:.3,userData:{zw:1},map:canvasTex(128,192,(g,w,h)=>{const R=mulberry32(k*31+7);g.fillStyle=['#b8ab8c','#c2b796','#a99a78','#b3aa94'][k%4];g.fillRect(0,0,w,h);
  for(let i=0;i<26;i++){g.globalAlpha=.05+R()*.1;g.fillStyle=R()<.5?'#5a4426':'#e8dcc0';g.beginPath();g.ellipse(R()*w,R()*h,6+R()*30,5+R()*24,R()*3,0,7);g.fill()}g.globalAlpha=1;
  g.strokeStyle=g.fillStyle='#2e2820';if(k%4===3){g.lineWidth=2.4;for(const q of[34,22,9]){g.beginPath();g.arc(64,66,q,0,7);g.stroke()}g.beginPath();g.moveTo(20,66);g.lineTo(108,66);g.moveTo(64,22);g.lineTo(64,110);g.stroke();for(let i=0;i<5;i++)g.fillRect(16,126+i*11,50+R()*46,3)}
  else if(k%4===2){g.lineWidth=2;g.strokeRect(16,20,52,40);g.strokeRect(74,20,34,64);g.strokeRect(16,66,28,30);g.beginPath();g.moveTo(44,96);g.lineTo(108,130);g.lineTo(20,150);g.stroke();for(let i=0;i<3;i++)g.fillRect(16,160+i*9,40+R()*50,2.5)}
  else{g.font='bold 17px "Saira Stencil One",Impact,sans-serif';g.textAlign='center';g.fillText(k%4?'PRACA':'ZLECENIE',64,30);for(let i=0;i<11;i++)g.fillRect(14,44+i*10,60+R()*40,2.6);if(k%4){g.strokeStyle='#8a2c1c';g.lineWidth=3;g.beginPath();g.arc(88,162,16,0,7);g.stroke()}}
  const e=g.createLinearGradient(0,0,0,h);e.addColorStop(0,'rgba(30,20,8,.12)');e.addColorStop(.5,'rgba(0,0,0,0)');e.addColorStop(1,'rgba(30,20,8,.3)');g.fillStyle=e;g.fillRect(0,0,w,h)},{})}))}
function tablica17(w,h,y,K){const g=new THREE.Group(),des=['#5e452c','#6a4e32','#553e28','#634a30'],n=Math.round(h/.15);for(const x of[-w/2+.03,w/2-.03])m3b(g,.075,y+h/2+.06,.075,'#4e3a26',x,(y+h/2+.06)/2,0,{roughness:1});
  for(let i=0;i<n;i++){const q=m3b(g,w+(i%3-1)*.02,h/n-.008,.035,des[(i*3+1)%4],0,y-h/2+(i+.5)*h/n,.052,{roughness:1});q.rotation.z=((i*7)%3-1)*.004}
  K.forEach(([k,x,yy,a,s],i)=>{for(const d of[1,-1]){if(d<0&&i)continue;const q=mesh(new THREE.PlaneGeometry(.2*(s||1),.3*(s||1)),kartka17(k),x,yy,.072+i*.001,g);q.rotation.z=a;q.castShadow=false}mesh(sph(.013,6),matC(i%2?'#8a6a20':'#8c2418',{roughness:.4}),x,yy+.13*(s||1),.078,g)});return g}
LORE_BY.zltab.b3=()=>tablica17(.92,.72,1.2,[[0,-.28,1.24,.05],[2,0,1.22,-.03],[3,.28,1.25,.04]]);
LORE_BY.oztab.b3=()=>tablica17(.98,.78,1.2,[[2,-.2,1.22,.03,1.5],[1,.17,1.3,-.06],[3,.34,1.14,.05,.9]]);
/* brama z bali: napis cały, słońce z uśmiechem */
function brama3(p){const g=new THREE.Group(),R=mulberry32(77),B=['#86663f','#927047','#785a38'],bal=(r,l,x,y,z,rz,rx)=>{const q=mesh(cyl3(r*.94,r,l,9),matC(B[(R()*3)|0],{roughness:1}),x,y,z,g);q.rotation.z=rz||0;q.rotation.x=rx||0;return q};
  for(const x of[0,5]){for(const[a,b]of[[-.13,-.1],[.13,-.08],[0,.13]])bal(.115,3.95+R()*.25,x+a,2,b,(R()-.5)*.02);for(const y of[.55,1.7,2.85,3.6])for(const s of[-1,1]){const q=bal(.05,.56,x,y+(R()-.5)*.1,s*.24,Math.PI/2+(R()-.5)*.1)}
    const s=x?-1:1;bal(.06,1.25,x+s*.45,3.35,0,s*.75)}
  bal(.1,5.9,2.5,3.72,.02,Math.PI/2);bal(.085,5.7,2.5,4.42,-.02,Math.PI/2+.012);
  const T=p.text||'SŁONECZKO',sign=canvasTex(1024,160,(c,w,h)=>{const D=IM17.deski&&IM17.deski.c;c.fillStyle='#6a4a30';c.fillRect(0,0,w,h);if(D){c.drawImage(D,0,0,512,140,0,0,w,h);c.globalCompositeOperation='color-dodge';c.fillStyle='rgba(190,150,110,.35)';c.fillRect(0,0,w,h);c.globalCompositeOperation='source-over'}
    c.font='112px "Saira Stencil One",Impact,sans-serif';c.textAlign='center';c.textBaseline='middle';const m=Math.min(1,900/c.measureText(T).width);c.translate(w/2,h/2+6);c.scale(m,1);c.fillStyle='rgba(20,12,6,.7)';c.fillText(T,4,5);c.fillStyle='#d8c190';c.fillText(T,0,0);c.setTransform(1,0,0,1,0,0);
    const r=mulberry32(9);c.globalCompositeOperation='multiply';for(let i=0;i<90;i++){c.globalAlpha=.3+r()*.4;c.fillStyle='#5a4028';c.fillRect(r()*w,r()*h,10+r()*50,1.5+r()*2)}},{}),sm=new THREE.MeshStandardMaterial({map:sign,roughness:.95,envMapIntensity:.3,userData:{zw:1}}),bok=matC('#4f3a26',{roughness:1});
  const sp=mesh(box(4.3,.66,.07),[bok,bok,bok,bok,sm,sm],2.5,4.07,.13,g),sq=mesh(box(4.3,.66,.05),[bok,bok,bok,bok,sm,sm],2.5,4.07,-.13,g);sp.rotation.z=sq.rotation.z=-.012;
  const zl=matC('#b8902c',{metalness:.35,roughness:.55}),cz=matC('#2a2014'),S=new THREE.Group();S.position.set(2.5,5.05,0);g.add(S);mesh(cyl3(.4,.4,.08,24),zl,0,0,0,S).rotation.x=Math.PI/2;bal(.04,.7,2.5,4.6,0);
  for(let k=0;k<12;k++){const a=k/12*6.283,q=mesh(box(.07,k%2?.2:.3,.035),zl,Math.cos(a)*(k%2?.55:.6),Math.sin(a)*(k%2?.55:.6),0,S);q.rotation.z=a-Math.PI/2+(k===4?.35:0)}
  for(const d of[-1,1]){for(const s of[-1,1])mesh(cyl3(.045,.045,.02,10),cz,s*.13,.09,d*.045,S).rotation.x=Math.PI/2;for(let k=-3;k<=3;k++){const a=-Math.PI/2+k*.3;mesh(box(.075,.026,.02),cz,Math.cos(a)*.22,Math.sin(a)*.22+.02,d*.045,S).rotation.z=a+Math.PI/2}}
  return g}
