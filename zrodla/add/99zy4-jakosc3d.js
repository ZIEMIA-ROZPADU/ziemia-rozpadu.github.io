/* ================= v119: JAKOŚĆ WIDOKU 3D =================
   Menu gry → Ustawienia → „Jakość 3D”: Auto, Niska, Średnia, Wysoka. Zapis w przeglądarce (zr-3d).
   JK19 = poziomy: pr – gęstość obrazu, cien – rozmiar cieni (0 = bez cieni), mgla – zasięg widzenia,
          swiatla – ile lamp świeci naraz, gq – efekty kinowe (0 brak, 1 podstawowe, 2 pełne).
   Auto zaczyna od średniej na telefonie i wysokiej na komputerze, a gdy przez kilka sekund brakuje klatek,
   schodzi o jeden poziom. W górę samo nie wraca, żeby obraz nie skakał. */
const JK19=[{n:'Niska',pr:.7,cien:0,mgla:.62,swiatla:3,gq:0},{n:'Średnia',pr:1,cien:1024,mgla:.82,swiatla:5,gq:1},{n:'Wysoka',pr:1.5,cien:4096,mgla:1,swiatla:8,gq:2}];
const JQ19={tryb:'a',lv:null,ft:16,n:0,zle:0,last:0,kl:''};
try{const s=localStorage.getItem('zr-3d');if(['0','1','2'].includes(s))JQ19.tryb=s;const a=localStorage.getItem('zr-3d-auto');if(['0','1','2'].includes(a))JQ19.lv=+a}catch(e){}
const jk19=()=>{if(JQ19.tryb!=='a')return+JQ19.tryb;if(JQ19.lv==null)JQ19.lv=F3.mobile?1:2;return JQ19.lv};
function jkUst19(t){JQ19.tryb=t;JQ19.n=JQ19.zle=0;if(t==='a')JQ19.lv=null;try{localStorage.setItem('zr-3d',t);localStorage.removeItem('zr-3d-auto')}catch(e){}JQ19.kl=''}
function jkDaj19(){if(!F3.ok||!F3.scene||!F3.sun)return;const l=jk19(),k=l+'|'+(F3.scene.uuid||'')+'|'+F3.mobile;if(k===JQ19.kl)return;const nowy=JQ19.kl.split('|')[0]!==String(l);JQ19.kl=k;const J=JK19[l];
  const pr=Math.min(J.pr,l===2&&F3.mobile?1.25:J.pr,l===0?J.pr:window.devicePixelRatio||1);if(Math.abs(F3.ren.getPixelRatio()-pr)>.01){F3.ren.setPixelRatio(pr);f3Resize()}
  F3.cv.style.width=F3.cv.style.height='100%';
  const s=F3.sun,ms=F3.mobile?Math.min(1024,J.cien):J.cien;s.castShadow=ms>0;if(ms&&s.shadow.mapSize.x!==ms){s.shadow.mapSize.set(ms,ms);if(s.shadow.map){s.shadow.map.dispose();s.shadow.map=null}}
  (F3.pool||[]).forEach((p,i)=>{p.visible=i<J.swiatla});
  if(nowy){let blok=false;try{blok=localStorage.getItem('zr-gq-lock')==='1'&&JQ19.tryb==='a'&&l===2}catch(e){}if(!blok){F3.postOn=J.gq>0;if(J.gq)F3.gq=J.gq;F3.gqLock=true}}}
{const _s=f3Lights;f3Lights=function(){const r=_s.apply(this,arguments);try{jkDaj19();const J=JK19[jk19()];if(J.mgla<1&&g2Surf()&&F3.scene.fog)F3.scene.fog.far*=J.mgla}catch(e){if(!JQ19.er){JQ19.er=1;console.warn('jakość 3D',e)}}return r}}
{const _r=f3Render;f3Render=function(){const r=_r.apply(this,arguments);try{const n=performance.now(),d=Math.min(400,n-JQ19.last);JQ19.last=n;if(JQ19.tryb!=='a'||modalKind||document.hidden||F3C.q||d>=400){JQ19.n=0;return r}
  JQ19.ft+=(d-JQ19.ft)*.05;if(++JQ19.n<90)return r;JQ19.zle=JQ19.ft>40?JQ19.zle+d:Math.max(0,JQ19.zle-d);
  if(JQ19.zle>4000&&jk19()>0){JQ19.lv=jk19()-1;JQ19.zle=JQ19.n=0;JQ19.ft=16;try{localStorage.setItem('zr-3d-auto',String(JQ19.lv))}catch(e){}log(`Widok 3D zwalniał, więc jakość jest teraz ${['niska','średnia'][JQ19.lv]}. Zmienisz to w menu, w Ustawieniach.`,'l-sys')}}catch(e){}return r}}
{const _o=openMenu;openMenu=function(){const r=_o.apply(this,arguments);try{const b=modal.querySelector('#mDetHi');if(b&&!modal.querySelector('#j3a')){const L=[['a','Auto'],['0','Niska'],['1','Średnia'],['2','Wysoka']];
  b.closest('.modepick').insertAdjacentHTML('afterend',`<div class="modepick" style="margin:4px 0 0"><span class="lab">Jakość 3D</span><div class="seg">${L.map(([k,n])=>`<button class="segb" id="j3${k}" aria-pressed="${JQ19.tryb===k}">${n}</button>`).join('')}</div></div>`);
  for(const[k]of L)$('#j3'+k).onclick=()=>{jkUst19(k);for(const[q]of L)$('#j3'+q).setAttribute('aria-pressed',q===k)}}}catch(e){console.warn('menu 3D',e)}return r}}
