/* ================= v119: PAD =================
   Czyta navigator.getGamepads() raz na klatkę (standardowy układ przycisków: Xbox, PlayStation i zgodne).
   PAD19.kl — klawisze ruchu trzymane przez pad w widoku z góry (dokładane do `keys` i tylko one są zdejmowane).
   W oknach i w menu: gałka albo krzyżak przenosi zaznaczenie, A wybiera, B zamyka.
   Układ opisuje PADOP19, pokazuje go okno „Pad” z menu gry. */
const PAD19={id:null,b:[],kl:new Set(),rx:0,uz:0,nav:0,mb:0,naz:'',raz:false,wid:false};
const PADOP19=[['Lewa gałka','ruch'],['Prawa gałka','rozglądanie się w 3D · przybliżenie z góry'],['RT','strzał albo cios'],['LT','celowanie'],['A','rozmowa, skrzynie, przedmioty · skok w walce 3D'],['B','unik'],['X','przeładowanie'],['Y','następna broń'],['LB','skradanie'],['RB','granat'],['Krzyżak','cztery gniazda szybkiego użycia'],['Wciśnięta lewa gałka','leczenie'],['Wciśnięta prawa gałka','widok z góry albo 3D'],['Start','menu'],['Wstecz','plecak']];
const padKl19=k=>window.dispatchEvent(new KeyboardEvent('keydown',{key:k,bubbles:true}));
const padWar19=v=>{const m=Math.hypot(v[0],v[1]);if(m<.18)return[0,0];const k=Math.min(1,(m-.18)/.78)/m;return[v[0]*k,v[1]*k]};
const padWib19=(s,ms)=>{try{const g=[...navigator.getGamepads()].find(g=>g&&g.index===PAD19.id),v=g&&g.vibrationActuator;if(v&&v.playEffect)v.playEffect('dual-rumble',{duration:ms,strongMagnitude:s,weakMagnitude:s*.7}).catch(()=>{})}catch(e){}};
function padPusc19(){for(const k of PAD19.kl)keys.delete(k);PAD19.kl.clear();if(PAD19.ruch){PAD19.ruch=0;FP.joy=null}if(PAD19.str){PAD19.str=0;FP.mdown=false}if(PAD19.cel){PAD19.cel=0;F3.zoomHeld=false}}
/* zaznaczenie w oknie: najbliższy element w kierunku */
function padEl19(){const r=!modal.hidden?modal:!$('#title').hidden?$('#title'):null;if(!r)return[];return[...r.querySelectorAll('button,input,select,summary,[tabindex="0"],a[href]')].filter(e=>!e.disabled&&e.offsetParent!==null&&e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden')}
function padNav19(dx,dy){const L=padEl19();if(!L.length)return;const a=document.activeElement;if(!L.includes(a)){L[0].focus();return}
  if(a.type==='range'&&dx){a.value=+a.value+dx*(+a.step||1);a.dispatchEvent(new Event('input',{bubbles:true}));return}
  const R=a.getBoundingClientRect(),cx=(R.left+R.right)/2,cy=(R.top+R.bottom)/2;let b=null,bs=1e9;for(const e of L){if(e===a)continue;const r=e.getBoundingClientRect(),x=(r.left+r.right)/2-cx,y=(r.top+r.bottom)/2-cy,w=x*dx+y*dy,o=Math.abs(x*dy)+Math.abs(y*dx);if(w<4)continue;const s=w+o*2.2;if(s<bs){bs=s;b=e}}
  if(b){b.focus();b.scrollIntoView({block:'nearest'});sfx('ui')}}
function padWrog19(){const L=hostilesAware().filter(a=>visible[idx(a.x,a.y)]).sort((a,b)=>cheb(a,player)-cheb(b,player));return L[0]||null}
function padGranat19(){if(!player.inv.some(e=>e.id==='granat'||e.id==='molotow')){log('Nie masz granatów.','l-sys');return}if(FP.on){fpsThrow();return}const w=padWrog19();if(!w){beginThrow();return}aimMode={type:'throw',e:player.inv.find(e=>e.id==='granat')};throwGrenade({x:w.x,y:w.y})}
function padTik19(){const G=navigator.getGamepads?[...navigator.getGamepads()].filter(g=>g&&g.connected&&g.buttons.length>=12):[];
  let g=G.find(g=>g.index===PAD19.id)||G.find(g=>g.buttons.some(b=>b.pressed)||g.axes.some(a=>Math.abs(a)>.5));
  if(!g){if(PAD19.id!=null){PAD19.id=null;padPusc19();document.body.classList.remove('pad19')}return}
  if(PAD19.id!==g.index){PAD19.id=g.index;PAD19.b=g.buttons.map(b=>b.pressed);document.body.classList.add('pad19');PAD19.naz=String(g.id||'pad').slice(0,60);if(player&&state.mode!=='title')log('Pad działa. Układ przycisków znajdziesz w menu, w Ustawieniach.','l-sys')}
  const n=performance.now(),dt=Math.min(.05,(n-(PAD19.t||n))/1000);PAD19.t=n;const P=g.buttons.map(b=>b.pressed||b.value>.5),N=i=>P[i]&&!PAD19.b[i],L=padWar19([g.axes[0]||0,g.axes[1]||0]),Rr=padWar19([g.axes[2]||0,g.axes[3]||0]);
  const uzyty=P.some(Boolean)||L[0]||L[1]||Rr[0]||Rr[1];if(uzyty){PAD19.uz=n;if(!PAD19.wid){PAD19.wid=true;document.body.classList.add('padA19')}}
  try{const menu=!$('#title').hidden,okno=!modal.hidden&&!!modalKind;
    if(menu||okno){padPusc19();const kx=(P[15]?1:0)-(P[14]?1:0)||(Math.abs(L[0])>.55?Math.sign(L[0]):0),ky=(P[13]?1:0)-(P[12]?1:0)||(Math.abs(L[1])>.55?Math.sign(L[1]):0);
      if(kx||ky){if(!PAD19.nav||n>PAD19.nav){padNav19(Math.abs(L[0])>Math.abs(L[1])||!ky?kx:0,Math.abs(L[0])>Math.abs(L[1])&&kx?0:ky);PAD19.nav=n+(PAD19.nav?130:330)}}else PAD19.nav=0;
      if(Math.abs(Rr[1])>.1){const s=[...document.querySelectorAll('#modal .sbody,#modal .plscr,#modal .plside,#title')].find(e=>e.scrollHeight>e.clientHeight+4&&e.offsetParent!==null);if(s)s.scrollTop+=Rr[1]*900*dt}
      if(N(0)){const a=document.activeElement,E=padEl19();if(E.includes(a)){audio();if(a.closest('.plit,.pdslot')){a.click();const act=modal.querySelector('.idet [data-act],.idet [data-go]');if(act&&PAD19.osta===a)act.click();PAD19.osta=a}else a.click()}else if(E[0])E[0].focus()}
      if(N(2)&&okno){const a=document.activeElement;if(a&&a.closest('.plit,.pdslot'))a.dispatchEvent(new MouseEvent('dblclick',{bubbles:true}))}
      if(N(1)||N(9)&&okno){if(okno)padKl19('Escape');else menu18('dom')}else if(N(8)&&okno)padKl19('Escape');
      PAD19.b=P;return}
    if(!player||state.mode==='over'||state.mode==='title'){PAD19.b=P;return}
    const d3=FP.on&&F3.active;
    if(d3){if(L[0]||L[1]){FP.joy={x:L[0],y:L[1]};PAD19.ruch=1}else if(PAD19.ruch){PAD19.ruch=0;FP.joy=null}
      if(Rr[0]||Rr[1]){const s=e=>Math.sign(e)*Math.pow(Math.abs(e),1.6);fpsLook(s(Rr[0])*1350*dt,s(Rr[1])*900*dt)}
      if(P[7]){if(!PAD19.str){audio();PAD19.str=1;f3Click19()}FP.mdown=true}else if(PAD19.str){PAD19.str=0;FP.mdown=false}
      if(P[6]){PAD19.cel=1;F3.zoomHeld=true}else if(PAD19.cel){PAD19.cel=0;F3.zoomHeld=false}
      if(N(0)){if(state.mode==='combat')F3.jumpQ=.18;else fpsUse()}if(N(1))f3Dash();if(N(3))f3SwitchWeapon('next')}
    else{const W=new Set();if(L[0]||L[1]){const k=Math.round(Math.atan2(L[1],L[0])/(Math.PI/4));if([0,1,-1].includes(k))W.add('d');if([4,-4,3,-3].includes(k))W.add('a');if([1,2,3].includes(k))W.add('s');if([-1,-2,-3].includes(k))W.add('w')}
      for(const k of PAD19.kl)if(!W.has(k)){keys.delete(k);PAD19.kl.delete(k)}for(const k of W)if(!PAD19.kl.has(k)){PAD19.kl.add(k);if(player.path.length>1&&state.mode==='explore')player.path=[];keys.add(k)}
      if(Math.abs(Rr[1])>.1)setZoom(zoom*(1-Rr[1]*dt*1.4));
      if(P[7]&&(!PAD19.b[7]||n>PAD19.rx)){PAD19.rx=n+350;if(state.mode==='combat'||padWrog19())padKl19('f')}if(N(6))toggleAim();
      if(N(0)){if(state.mode==='combat')padKl19('f');else interactNearest()}if(N(1))padKl19(' ');if(N(3)&&typeof wheelWeapon==='function')wheelWeapon(1)}
    if(N(2))reload();if(N(4))toggleSneak();if(N(5))padGranat19();for(let i=0;i<4;i++)if(N([12,15,13,14][i]))pasUzyj19(i);
    if(N(10))quickHeal();if(N(11))toggleFPS();if(N(9))padKl19('Escape');if(N(8))padKl19('i')}finally{PAD19.b=P}}
/* w 3D strzał z pada nie łapie kursora myszy; w spokoju ten sam spust rozmawia */
function f3Click19(){const t=fpsTarget(2.4);if(state.mode==='explore'&&t&&t.faction!=='hostile'&&(t.dlg||t.kind==='npc'||t.follower)){approachAnd(t,()=>talkTo(t))}}
(function padPetla19(){requestAnimationFrame(padPetla19);try{padTik19()}catch(e){if(!PAD19.er){PAD19.er=1;console.warn('pad',e)}}})();
for(const ev of['pointerdown','keydown'])addEventListener(ev,e=>{if(e.isTrusted&&PAD19.wid){PAD19.wid=false;document.body.classList.remove('padA19')}},true);
{const _d=dealDamage;dealDamage=function(t,dmg){const r=_d.apply(this,arguments);if(t===player&&PAD19.id!=null&&dmg>0)padWib19(Math.min(1,.25+dmg/25),140);return r}}
/* menu gry */
function padOkno19(){openModal('pad19',sheet('Sterowanie padem',`<p class="dim">${PAD19.id!=null?`Podłączony: ${esc(PAD19.naz)}.`:'Podłącz pada i naciśnij dowolny przycisk. Gra sama go rozpozna.'}</p><div class="kv">${PADOP19.map(([a,b])=>`<div><span>${a}</span><span>${b}</span></div>`).join('')}</div><p class="dim">W oknach: gałka przenosi zaznaczenie, A wybiera, B zamyka, prawa gałka przewija. Nazwy przycisków są jak na padzie Xbox.</p><div class="rowb"><button class="btn primary" id="padOk" data-focus>Dobrze</button></div>`));$('#padOk').onclick=()=>{closeModal();openMenu()}}
{const _o=openMenu;openMenu=function(){const r=_o.apply(this,arguments);try{const b=modal.querySelector('#j3a');if(b&&!modal.querySelector('#mPad'))b.closest('.modepick').insertAdjacentHTML('afterend',`<div class="modepick" style="margin:4px 0 0"><span class="lab">Pad${PAD19.id!=null?' · działa':''}</span><div class="seg"><button class="segb" id="mPad">Pokaż przyciski</button></div></div>`),$('#mPad').onclick=padOkno19}catch(e){}return r}}
document.head.insertAdjacentHTML('beforeend','<style>body.padA19 :focus{outline:3px solid #ffd27a!important;outline-offset:2px}</style>');
