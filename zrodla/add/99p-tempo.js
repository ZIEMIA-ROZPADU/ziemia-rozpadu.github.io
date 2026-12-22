/* ================= v102: TEMPO, WALKA I ŚMIERĆ Z HISTORIĄ =================
   A. spokojny start: zegary (ekipy, UFO, Doom) ruszają po naprawie oczyszczacza; dziennik pokazuje kilka zadań na twój poziom
   B. wrogowie z charakterem (tryb akcji): zapowiadają ciosy, psy skaczą, ciężcy szarżują, strzelcy celują i szukają osłony, szabrownicy uciekają po pomoc
   C. unik w ostatniej chwili: zwolnienie czasu i kontratak ×2
   D. po śmierci budzisz się u Babki Bronki, a plecak czeka tam, gdzie padłeś */
const T3={slo:0,sk:1,tips:null,tipQ:[],tipT:0};
function t3Dt(dt){if(T3.slo){if(performance.now()<T3.slo&&state.mode==='combat')return dt*T3.sk;T3.slo=0}return dt}
const t3Layer=()=>DUN.on||SKL.on||RK.on||STW.on||(BX&&BX.on);

/* ---------- krótkie podpowiedzi, każda raz ---------- */
try{T3.tips=new Set(JSON.parse(localStorage.getItem('zr-tips')||'[]'))}catch(e){T3.tips=new Set()}
{const st=document.createElement('style');st.textContent=`#tip3{position:absolute;left:50%;top:74px;transform:translateX(-50%);width:min(430px,62%);background:rgba(22,15,10,.95);border:1px solid var(--accent,#eaa23a);border-radius:4px;padding:9px 13px;font-size:13px;line-height:1.45;color:#f0e2c8;z-index:14;pointer-events:none;box-shadow:0 6px 24px rgba(0,0,0,.5);opacity:0;transition:opacity .25s}#tip3.on{opacity:1}#tip3 b{color:#f3c06e}@media(max-height:480px){#tip3{top:44px;font-size:12px;padding:6px 10px}}`;document.head.appendChild(st)}
function tip3(id,html){if(T3.tips.has(id)||!player||state.mode==='title')return;T3.tips.add(id);try{localStorage.setItem('zr-tips',JSON.stringify([...T3.tips]))}catch(e){}T3.tipQ.push(html)}
setInterval(()=>{try{let el=$('#tip3');if(!el){el=document.createElement('div');el.id='tip3';el.setAttribute('role','status');$('#view').appendChild(el)}const n=performance.now();
  if(T3.tipT&&(n>T3.tipT||state.mode==='title')){T3.tipT=0;el.classList.remove('on');return}
  if(!T3.tipT&&T3.tipQ.length&&!modalKind&&!$('.ach4')&&state.mode!=='title'){const t=T3.tipQ.shift();el.innerHTML=t;el.classList.add('on');T3.tipT=n+Math.max(6500,t.length*55)}}catch(e){}},300);

/* ================= A. SPOKOJNY START ================= */
SH_EX.add('deaths');
{const _ng=newGame;newGame=function(){const r=_ng.apply(this,arguments);try{if(!Q.standalone&&String(player.name||'').trim().toLowerCase()!=='random'){Q.calm=1;SH.last.calm='1';setTimeout(()=>{try{if(Q.calm)tip3('start','Idź za znacznikiem <b>◆</b> do Babki Bronki. Na razie masz spokój: zegary ruszą dopiero po naprawie oczyszczacza.')}catch(e){}},1500)}}catch(e){}return r}}
const calmOn=()=>!!(Q&&Q.calm&&!Q.doom&&!Q.ufo&&!Q.standalone);
function calmEnd(){const byLv=Q.main<2;Q.calm=0;Q.doomT=0;ekipaT=0;sfx('alert');T3.tipT=0;{const t=$('#tip3');if(t)t.classList.remove('on')}showBigBanner('ZEGARY RUSZYŁY',byLv?'jesteś już znany na pustkowiu':'woda płynie i widać to z daleka');
  log(`${byLv?'Masz już poziom '+player.level+' i robi się o tobie głośno.':'Oczyszczacz działa, a dym z komina widać na całym pustkowiu.'} Od teraz przychodzą ekipy, za 7 minut coś przyleci z nieba, a za 20 minut pęknie ziemia. Ukończone zadania odsuwają Doom.`,'l-rad');updateDoomClock()}
{const _dt=doomTick;doomTick=function(dt){if(calmOn()&&player&&state.mode!=='title'&&state.mode!=='over'){if((Q.main>=2||player.level>=9)&&!modalKind&&state.mode==='explore'&&!t3Layer())calmEnd();return}return _dt.apply(this,arguments)}}
{const _ut=ufoTick;ufoTick=function(){if(calmOn())return;return _ut.apply(this,arguments)}}
{const _uc=updateDoomClock;updateDoomClock=function(){if(!calmOn()||state.mode==='title')return _uc.apply(this,arguments);const el=$('#doomClk');if(!el)return;el.hidden=false;el.className='doom done';el.innerHTML='<b>SPOKÓJ</b><span>do naprawy oczyszczacza</span>'}}
// pierwsze fale UFO dopasowane do niskiego poziomu
{const _mu=mutate;mutate=function(e,l){const r=_mu.apply(this,arguments);try{const k=player.level<=2?.7:player.level<=4?.85:1;if(k<1&&e.ufoW){e.maxHp=Math.max(6,Math.round(e.maxHp*k));e.hp=e.maxHp;if(e.dmg)e.dmg=e.dmg.map(v=>Math.max(1,Math.round(v*k)))}}catch(x){}return r}}
// dziennik: najpierw to, co jest dla ciebie teraz
planHTML=function(){
  const L=planList(),h=nextHint(),lv=player.level||1,bonus=k=>{const b=QUEST_BONUS.find(b=>b.k===k);return b?` · +${b.min} min do Doom`:''};
  const row=(q,cls)=>`<div class="q ${cls}"><h4>${esc(q.name)}${q.lvl>1?` <span class="dim">· zalecany poz. ${q.lvl}</span>`:''}<span class="dim">${bonus(q.id)}</span></h4>${q.text?`<ul><li>${esc(q.text)}${q.at?` <span class="dim">(${compassDir(q.at)})</span>`:''}</li></ul>`:''}</div>`;
  const sec=(t,arr,cls)=>arr.length?`<h4 class="planH">${t}</h4>`+arr.map(q=>row(q,cls)).join(''):'',fold=(t,arr,cls,n)=>arr.length?`<details class="planMore"><summary class="planH" style="cursor:pointer;padding:6px 0">${t} (${arr.length})</summary>${n?`<p class="dim">${n}</p>`:''}${arr.map(q=>row(q,cls)).join('')}</details>`:'';
  const act=L.filter(q=>q.state==='active'),av=L.filter(q=>q.state==='avail'),dn=L.filter(q=>q.state==='done'),sc=q=>Math.max(0,q.lvl-lv)*30+(q.at?Math.min(60,cheb(player,q.at)):25)+q.prio*1.5;
  av.sort((a,b)=>sc(a)-sc(b));const mx=calmOn()?3:5,now=av.filter(q=>q.lvl<=lv+1).slice(0,mx),later=av.filter(q=>!now.includes(q)).sort((a,b)=>a.lvl-b.lvl||sc(a)-sc(b));
  return `<div class="planNext"><b>NASTĘPNY KROK</b><p>${h?`<span class="pq">${esc(h.name)}</span> — ${esc(h.text)}${h.dir?` <span class="dim">(${h.dir})</span>`:''}`:'Wszystko zrobione!'}</p><p class="dim">Znacznik ◆ na mapie i w FPS prowadzi do celu.${calmOn()?' Zegary stoją, dopóki nie naprawisz oczyszczacza albo nie zdobędziesz 9. poziomu.':''}</p></div>`+
    sec(`W TOKU (${act.length})`,act,'')+sec(`DLA CIEBIE TERAZ (${now.length})`,now,'avail')+fold('NA PÓŹNIEJ',later,'avail','Dalej albo trudniej. Możesz iść od razu, ale nikt nie obiecuje, że wrócisz.')+fold('UKOŃCZONE',dn,'done')+(calmOn()?'':'<p class="dim">Ukończone zadania odsuwają tryb Doom — im większe zadanie, tym dłużej.</p>')};

/* ================= B. WROGOWIE Z CHARAKTEREM ================= */
const A3F=new Set(['szabrownik','wiezien','nafciarczyk','taborowiec']),A3C=new Set(['taran','rdzawy','kafar','pomiot','krowa']);
const ai3Ok=e=>e&&!e.net&&!e.raid&&!e.giant&&!e.lava&&!e.rkBoss&&!e.alfa&&!e.noFight&&(!e.boss||e.miniBoss||e.type==='rdzawy')&&!['skunks','nafciarz','spiker','kolos','krowaMatka','skoczek'].includes(e.type)&&String(e.type).slice(0,2)!=='bx';
const ai3Kind=e=>{if(e._k3)return e._k3;const w=weaponOf(e);return e._k3=A3C.has(e.type)||(!w.ranged&&w.vis==='hammer')?'szarza':e.beast==='dog'?'skok':'zwykly'};
// osłona: coś twardego tuż przy celu, od strony strzelca
function cover3(t,f){if(!t||!f||t===PURI||cheb(t,f)<=1)return false;const dx=f.x-t.x,dy=f.y-t.y,ax=Math.abs(dx),ay=Math.abs(dy),B=(x,y)=>inb(x,y)&&(walls[idx(x,y)]||props[idx(x,y)]&&props[idx(x,y)].block)&&ground[idx(x,y)]!=='water';return!!(ax>=ay*.6&&dx&&B(t.x+Math.sign(dx),t.y)||ay>=ax*.6&&dy&&B(t.x,t.y+Math.sign(dy)))}
{const _hc=hitChance;hitChance=function(att,tgt){let c=_hc.apply(this,arguments);try{if(att===player&&player.ctr>TIME)return 99;if(att.telB)c+=att.telB;if(tgt&&tgt.vuln>TIME)c+=20;if(att.kind!=='turret'&&weaponOf(att).ranged&&cover3(tgt,att))c-=25}catch(e){}return clamp(Math.round(c),5,95)}}
function tel3(e,T,k,d,o){e.tel=Object.assign({k,T,t0:TIME,t1:TIME+d,x:T.x,y:T.y},o);face(e,T);if(T===player){if(k==='aim')tip3('aim','Czerwona linia: ktoś w ciebie celuje. <b>Zejdź z linii strzału</b> albo stań tuż za skrzynią, autem lub murkiem. Osłona zabiera wrogowi 25% celności, tobie też, gdy strzelasz do schowanego.');else tip3('tel',`<b>!</b> nad wrogiem oznacza, że zaraz uderzy. Gdy znak zrobi się <b style="color:#ff6a4d">czerwony</b>, zrób <b>unik</b> (${FP.on?'Shift':'Spacja lub przycisk UNIK'}). Unik w ostatniej chwili zwalnia czas i daje kontratak ×2.`)}}
const telN=(T,m)=>{let n=0;for(const a of actors)if(a.alive&&a.tel&&a.tel.T===T&&(a.tel.k==='aim')===m)n++;return n};
function hit3(e,T,b,then){e.telB=b;e.telE=TIME;e.attacking=true;attack(e,T,false,{fast:!visible[idx(e.x,e.y)]&&T!==player}).then(r=>{e.attacking=false;e.telB=0;if(then)then(r)}).catch(()=>{e.attacking=false;e.telB=0})}
function miss3(e,s,txt){e.telE=TIME;e.lunge=.18;e.stunT=Math.max(e.stunT||0,s);if(s>.6)e.vuln=TIME+s;if(visible[idx(e.x,e.y)]){sfx('miss');floatText(e,txt||'pudło',s>.6?'#ffd166':'#b3a184',.9)}}
function lane3(e,T,ext){const n=Math.max(Math.abs(T.x-e.x),Math.abs(T.y-e.y)),dx=(T.x-e.x)/n,dy=(T.y-e.y)/n,L=[];let px=e.x,py=e.y;for(let k=1;k<=n+ext;k++){const x=Math.round(e.x+dx*k),y=Math.round(e.y+dy*k);if(solid(x,y)||(x!==px&&y!==py&&solid(x,py)&&solid(px,y)))break;L.push({x,y});px=x;py=y}return L}
function knock3(t,dx,dy){if(!t.alive)return;const x=t.x+Math.sign(dx),y=t.y+Math.sign(dy);if(FP.on&&F3.active&&t===player){F3.vx+=Math.sign(dx)*8;F3.vy+=Math.sign(dy)*8;return}if(passable(x,y,t)){t.fast=true;moveActor(t,[{x,y}]).then(()=>{t.fast=false})}}
function do3(e,L){const T=L.T;if(!T||!T.alive||T.gone)return;const d=cheb(e,T);
  if(L.k==='hit'){if(d>1)miss3(e,.35);else hit3(e,T,18,()=>{if(e.alive&&e.beast==='rat'&&Math.random()<.45&&!e.stepping){const o=[];for(const[a,b]of DIRS){const x=e.x+a,y=e.y+b;if(passable(x,y,e)&&cheb({x,y},T)>=2)o.push({x,y})}if(o.length)moveActor(e,[pick(o)])}})}
  else if(L.k==='aim'){const w=weaponOf(e);if(d<=w.range&&los(e.x,e.y,T.x,T.y))hit3(e,T,14);else e.cd=.4}
  else if(L.k==='skok'){const p=(findPath(e.x,e.y,L.x,L.y,{adj:true,self:e,max:500})||[]).slice(0,4);e.fast=true;e.leap=1;sfx('swing');moveActor(e,p).then(()=>{e.fast=false;e.leap=0;if(!e.alive)return;if(T.alive&&cheb(e,T)<=1)hit3(e,T,30);else miss3(e,.85,'poślizg!')})}
  else if(L.k==='szarza'){const lane=L.lane,on=t=>lane.some(q=>q.x===t.x&&q.y===t.y),dx=L.x-e.x,dy=L.y-e.y;e.charging=1;sfx('swing');const s=iso(e.px,e.py);puff(s.x,s.y,6,'140,118,90');moveActor(e,lane).then(()=>{e.charging=0;if(!e.alive)return;if(T.alive&&cheb(e,T)<=1&&on(T)&&!(T===player&&player.iframe>0)){hit3(e,T,40,r=>{if(r&&r.hit&&T.alive){knock3(T,dx,dy);if(T===player)shake=Math.max(shake,8)}})}
    else{miss3(e,1.7,'wywrócony!');shake=Math.max(shake,4);const q=iso(e.px,e.py);puff(q.x,q.y,8,'140,118,90')}})}}
// strzelec: miejsce z osłoną i widokiem na cel
function spot3(e,T,w){const R=3,val=(x,y)=>{const d=cheb({x,y},T);if(d>w.range-1||!los(x,y,T.x,T.y))return-99;return(cover3({x,y},T)?7:0)-Math.abs(d-Math.min(6,w.range-2))*1.1-(d<=2?6:0)};const v0=val(e.x,e.y);let b=null,bv=v0+2.5;for(let y=e.y-R;y<=e.y+R;y++)for(let x=e.x-R;x<=e.x+R;x++){if(!inb(x,y)||!passable(x,y,e))continue;const v=val(x,y)-cheb(e,{x,y})*.8;if(v>bv){bv=v;b={x,y}}}if(!b)return null;const p=findPath(e.x,e.y,b.x,b.y,{self:e,max:300});return p&&p.length&&p.length<=5?p:null}
function flee3(e,T){const F=e.flee,d=cheb(e,T);if(e.stepping||e.path.length)return true;
  const pals=()=>actors.filter(a=>a!==e&&a.alive&&!a.gone&&a.kind==='enemy'&&a.faction==='hostile'&&!a.beast&&!a.aware&&!a.boss&&!a.net&&a.sx!=null&&cheb(a,e)<=(F.n?9:17));
  if(TIME>F.t1||d>=8){const P=pals();e.flee=null;if(P.length){for(const a of P.slice(0,3)){a.aware=true;bark(a,pick(['Gdzie on?!','Już idę!','Dawać go!']))}bark(e,'TAM JEST! BIERZCIE GO!');log(`${e.name} sprowadza pomoc: ${Math.min(3,P.length)}.`,'l-dmg')}else{const h=Math.round(e.maxHp*.4);e.hp=Math.min(e.maxHp,e.hp+h);floatText(e,`+${h} bandaż`,'#88b46b',.9);bark(e,pick(['No, to jeszcze raz.','Koniec przerwy!']))}return true}
  F.n++;const pal=pals()[0];let b=null,bv=-1e9;for(let k=0;k<26;k++){const x=e.x+rnd(-7,7),y=e.y+rnd(-7,7);if(!inb(x,y)||!passable(x,y,e))continue;const v=cheb({x,y},T)*2-(pal?cheb({x,y},pal):0)+Math.random();if(v>bv){bv=v;b={x,y}}}
  const p=b&&findPath(e.x,e.y,b.x,b.y,{self:e,max:700});if(!p||!p.length||p.length>1&&cheb(p[1],T)<=1&&d<=1){e.flee=null;return false}moveActor(e,p.slice(0,7));return true}
function ai3(e){
  if(e.charging||e.leap)return true;
  if(e.tel){if(TIME<e.tel.t1){if(e.tel.k==='aim'&&(!e.tel.T.alive))e.tel=null;return true}const L=e.tel;e.tel=null;do3(e,L);return true}
  if(e.attacking)return true;const T=foeTarget(e);if(!T)return true;const w=weaponOf(e),d=cheb(e,T),K=ai3Kind(e);
  if(e.flee)return flee3(e,T);
  if(A3F.has(e.type)&&!e.miniBoss&&!e.nem&&!e.fled&&e.hp<e.maxHp*.42){e.fled=1;if(Math.random()<.7){e.flee={t1:TIME+5.5,n:0};bark(e,pick(['Pomocy! Wracam z kumplami!','Dobra, dobra! …CHŁOPAKI!','Nie za takie pieniądze!']));if(T===player)tip3('flee','Szabrownik <b>ucieka po pomoc</b>. Dogoń go albo zastrzel, zanim wróci z kolegami lub opatrzy rany.');return true}}
  if(w.ranged){const can=d<=w.range&&los(e.x,e.y,T.x,T.y);if(e.stepping)return true;
    if(can&&e.cd<=0){if(telN(T,true)>=2){e.cd=.25;return true}e.cd=rtFoeCd(e,w)+.35;tel3(e,T,'aim',e.beast==='drone'?.5:.6);return true}
    if(can&&!e.beast&&(e.mvT||0)<TIME){e.mvT=TIME+1.8+Math.random();const p=spot3(e,T,w);if(p){moveActor(e,p);return true}}
    if(can)return true;stepToward(e,T);return true}
  if(e.stepping)return true;
  if(K==='skok'&&d>=2&&d<=4&&(e.k3cd||0)<TIME&&los(e.x,e.y,T.x,T.y)&&telN(T,false)<2){e.k3cd=TIME+3.4+Math.random()*2;tel3(e,T,'skok',.5);return true}
  if(K==='szarza'&&d>=2&&d<=7&&(e.k3cd||0)<TIME&&telN(T,false)<2){const L=lane3(e,T,2);if(L.length>=d){e.k3cd=TIME+5+Math.random()*2;tel3(e,T,'szarza',.8,{lane:L});sfx('alert');return true}}
  if(d<=1){if(e.cd<=0){if(telN(T,false)>=2){e.cd=.2;return true}e.cd=rtFoeCd(e,w);tel3(e,T,'hit',K==='szarza'?.65:e.beast==='rat'?.34:e.beast?.4:w.vis==='knife'?.36:.46)}return true}
  stepToward(e,T);return true}
{const _re=rtEnemy;rtEnemy=function(e){if(!ai3Ok(e)){if(e&&e.tel)e.tel=null;return _re.apply(this,arguments)}if(e.turbo&&e.cd>0)e.cd-=.02;try{if(ai3(e))return}catch(er){if(!T3.err){T3.err=1;console.warn('ai3',er)}e.tel=null}return _re.apply(this,arguments)}}
{const _ru=rtUpdate;rtUpdate=function(dt){if(isRt())for(const a of actors){if(!a.tel)continue;if(!a.alive||a.net||a.down)a.tel=null;else if(a.stunT>0||a.stun>0){a.tel=null;if(visible[idx(a.x,a.y)])floatText(a,'przerwane!','#9fd2e8',.85)}}return _ru.apply(this,arguments)}}
{const _ec=endCombat;endCombat=function(){for(const a of actors){a.tel=null;a.flee=null}T3.slo=0;return _ec.apply(this,arguments)}}

/* ================= C. UNIK W OSTATNIEJ CHWILI ================= */
function pd3(a){if(!player.alive||TIME-(player.pdT||-9)<.5)return;player.pdT=TIME;player.ctr=TIME+1.6;player.cd=0;player.dodgeCd=Math.min(player.dodgeCd||0,.45);T3.slo=performance.now()+(netOn_()?420:650);T3.sk=netOn_()?.6:.32;
  if(a&&a.alive){if(!a.giant&&!a.lava&&!a.net){a.tel=null;if(!a.charging&&!a.leap)a.stunT=Math.max(a.stunT||0,a.boss?.35:.7)}if(!player.target||!player.target.alive)player.target=FP.on?player.target:a}
  const s=iso(player.px,player.py);floatAt(s.x,s.y-70,'IDEALNY UNIK!','#ffe08a',1.25,1.2);flashes.push({x:s.x,y:s.y-18,r:90,ring:1,t:0,d:.45,col:'#ffe08a'});sfx('zap');if(F3.active&&F3.dmgTxt)F3.dmgTxt.push({p:new THREE.Vector3(FP.x+Math.cos(FP.a)*1.6,1.5,FP.y+Math.sin(FP.a)*1.6),t:0,txt:'IDEALNY UNIK!',head:true});
  tip3('ctr','<b>Idealny unik!</b> Przez chwilę masz kontratak: następny cios trafi na pewno i zada <b>podwójne obrażenia</b>.')}
function pdScan(){let b=null;for(const a of actors){if(!a.alive||a.gone||a.faction!=='hostile')continue;const L=a.tel,W=a.windup;if(L&&L.T===player&&L.t1-TIME<=.36&&(L.k!=='hit'||cheb(a,player)<=3))b=a;else if((a.charging||a.leap)&&Math.hypot(a.px-player.px,a.py-player.py)<2.6)b=a;else if(W&&W.t<=.4&&cheb(player,W)<=(W.r||1)+2)b=a;if(b)break}if(b)pd3(b)}
{const w=f=>function(){const c0=player.dodgeCd||0,r=f.apply(this,arguments);try{if(c0<=0&&player.dodgeCd>0&&TIME-(player.dgT||-9)>.05){player.dgT=TIME;pdScan()}}catch(e){}return r};dodge=w(dodge);f3Dash=w(f3Dash)}
{const _dd=dealDamage;dealDamage=function(tgt,dmg,att,o){try{
  if(tgt===player&&att&&att!==player&&att.faction==='hostile'){if(player.iframe>0){if(TIME-(player.dgT||-9)<.32)pd3(att)}else{player.lastA=att;player.lastAT=TIME}}
  if(att===player&&tgt&&tgt!==player&&tgt.faction==='hostile'){if(player.ctr>TIME){player.ctr=0;T3.slo=0;dmg=Math.round(dmg*2);o=Object.assign({},o,{crit:true});shake=Math.max(shake,7);floatText(tgt,'KONTRA!','#ffe08a',1.2);sfx('boom')}else if(tgt.vuln>TIME)dmg=Math.round(dmg*1.5)}}catch(e){}
  return _dd.call(this,tgt,dmg,att,o)}}

/* ---------- znaki na ziemi i nad głowami ---------- */
{const _g=drawGibs2d;drawGibs2d=function(c){_g.apply(this,arguments);if(state.mode!=='combat'||FP.on)return;c.save();for(const a of actors){const L=a.alive&&a.tel;if(!L||!visible[idx(a.x,a.y)])continue;const p=clamp((TIME-L.t0)/(L.t1-L.t0),0,1),hot=L.t1-TIME<.34;
  if(L.k==='szarza'){for(let i=0;i<L.lane.length;i++){const q=L.lane[i],s=iso(q.x,q.y);diamond(c,s.x,s.y,TW/2-3,TH/2-1.5);c.fillStyle=`rgba(255,${hot?60:120},30,${(i/L.lane.length<p?.42:.16)})`;c.fill()}}
  else if(L.k==='skok'){const s=iso(L.x,L.y);c.strokeStyle=hot?'rgba(255,70,40,.95)':'rgba(255,170,60,.85)';c.lineWidth=2;c.beginPath();c.ellipse(s.x,s.y,24,12,0,0,7);c.stroke();c.fillStyle='rgba(255,90,30,.2)';c.beginPath();c.ellipse(s.x,s.y,24*p,12*p,0,0,7);c.fill()}
  else if(L.k==='aim'&&L.T.px!=null){const A=muzzle(a),t=iso(L.T.px,L.T.py);c.strokeStyle=hot?'rgba(255,60,40,.9)':`rgba(255,90,50,${.2+.4*p})`;c.lineWidth=hot?1.8:1;c.setLineDash(hot?[]:[5,4]);c.beginPath();c.moveTo(A.x,A.y);c.lineTo(t.x,t.y-22);c.stroke();c.setLineDash([])}}
  if(player.ctr>TIME){const s=iso(player.px,player.py);c.strokeStyle='rgba(255,224,138,.95)';c.lineWidth=2.6;c.beginPath();c.ellipse(s.x,s.y,21,10,0,-1.57,-1.57+6.28*clamp((player.ctr-TIME)/1.6,0,1));c.stroke()}c.restore()}}
const top3=a=>a.beast==='rat'?26:a.beast==='dog'?40:a.beast==='mole'||a.beast==='beetle'?30:a.beast==='drone'?56:a.beast==='cow'?44:62*(a.scale||1);
{const _da=drawActor;drawActor=function(a){const r=_da.apply(this,arguments);if(state.mode!=='combat'||!a.alive)return r;const c=ctx,s=iso(a.px,a.py),y=s.y-top3(a);
  if(a.tel){const L=a.tel,p=clamp((TIME-L.t0)/(L.t1-L.t0),0,1),hot=L.t1-TIME<.34,k=hot?1.25+.12*Math.sin(TIME*40):1;c.save();c.translate(s.x,y-13);c.scale(k,k);c.fillStyle='rgba(16,10,7,.88)';c.beginPath();c.arc(0,0,8.5,0,7);c.fill();c.strokeStyle=hot?'#ff4a2a':'#f3c06e';c.lineWidth=2.4;c.beginPath();c.arc(0,0,8.5,-1.57,-1.57+6.283*p);c.stroke();c.fillStyle=hot?'#ff6a4d':'#f3c06e';c.font='800 13px "IBM Plex Mono", monospace';c.textAlign='center';c.fillText('!',0,4.6);c.restore()}
  else if(a.stunT>.45){c.save();c.fillStyle='#ffe070';c.font='700 11px sans-serif';c.textAlign='center';for(let k=0;k<3;k++)c.fillText('✶',s.x+Math.cos(TIME*5+k*2.1)*13,y+8+Math.sin(TIME*5+k*2.1)*4);c.restore()}
  else if(a.flee){c.save();c.fillStyle='#ffd166';c.font='800 13px "IBM Plex Mono", monospace';c.textAlign='center';c.lineWidth=3;c.strokeStyle='#120c08';const t=Math.floor(TIME*4)%2?'» »':'»';c.strokeText(t,s.x,y-6);c.fillText(t,s.x,y-6);c.restore()}
  if(a.nem){c.save();c.font='700 13px sans-serif';c.textAlign='center';c.lineWidth=3;c.strokeStyle='#120c08';c.strokeText('☠',s.x+20,y+2);c.fillStyle='#ff6a4d';c.fillText('☠',s.x+20,y+2);c.restore()}
  if((a===player||a.faction==='hostile'&&!a.beast&&a.aware)&&!a.stepping){let f=0;if(a===player){for(const e of actors)if(e.alive&&!e.gone&&e.faction==='hostile'&&e.aware&&weaponOf(e).ranged&&cheb(e,player)<=12&&cover3(player,e)){f=1;break}}else f=weaponOf(player).ranged&&cover3(a,player);if(f){const X=s.x+(a===player?-22:19),Y=s.y-30;c.save();c.beginPath();c.moveTo(X-5,Y-6);c.lineTo(X,Y-8);c.lineTo(X+5,Y-6);c.quadraticCurveTo(X+5,Y+3,X,Y+7);c.quadraticCurveTo(X-5,Y+3,X-5,Y-6);c.closePath();c.fillStyle=a===player?'rgba(110,190,230,.9)':'rgba(190,120,90,.85)';c.fill();c.strokeStyle='#120c08';c.lineWidth=1.4;c.stroke();c.restore()}}
  return r}}
{const _q=drawQuestMarkerFPS;drawQuestMarkerFPS=function(c,W,H,s){_q.apply(this,arguments);if(!F3.cam)return;const P=(x,h,y)=>{const v=new THREE.Vector3(x,(typeof hWalk==='function'?hWalk(x,y):0)+h,y).project(F3.cam);return v.z>1?null:[(v.x*.5+.5)*W,(-v.y*.5+.5)*H]};
  if(state.mode==='combat'){c.save();c.textAlign='center';for(const a of actors){const L=a.alive&&a.tel;if(!L||L.T!==player||cheb(a,player)>14)continue;const hot=L.t1-TIME<.34,q=P(a.px+.5,top3(a)/46*1.5+.25,a.py+.5);let x,y;if(q&&q[0]>0&&q[0]<W&&q[1]>-H*.3&&q[1]<H){x=q[0];y=Math.max(40*s,q[1])}else{const g=Math.atan2(a.py-FP.y,a.px-FP.x)-FP.a;x=W/2+Math.sin(g)*W*.3;y=H/2-Math.cos(g)*H*.3}
      c.beginPath();c.arc(x,y,13*s,0,7);c.fillStyle='rgba(16,10,7,.8)';c.fill();c.strokeStyle=hot?'#ff4a2a':'#f3c06e';c.lineWidth=3*s;c.beginPath();c.arc(x,y,13*s,-1.57,-1.57+6.283*clamp((TIME-L.t0)/(L.t1-L.t0),0,1));c.stroke();c.fillStyle=hot?'#ff6a4d':'#f3c06e';c.font=`800 ${18*s}px monospace`;c.fillText('!',x,y+6*s)}
    if(player.ctr>TIME){c.fillStyle='#ffe08a';c.font=`800 ${17*s}px monospace`;c.fillText('KONTRA ×2',W/2,H*.62)}c.restore()}
  const k=!t3Layer()&&pack3();if(k){const q=P(k.x+.5,.9,k.y+.5);if(q&&q[0]>0&&q[0]<W&&q[1]>0&&q[1]<H){c.save();c.textAlign='center';c.font=`600 ${11*s}px "IBM Plex Mono", monospace`;c.lineWidth=3*s;c.strokeStyle='rgba(8,6,4,.8)';const t=`Twój plecak · ${Math.round(Math.hypot(k.x-player.px,k.y-player.py)*1.5)} m`;c.strokeText(t,q[0],q[1]);c.fillStyle='#8fd0ff';c.fillText(t,q[0],q[1]);c.restore()}}}}

/* ================= D. ŚMIERĆ Z HISTORIĄ ================= */
const pack3=()=>{let b=null;for(const c of corpses)if(c.plecak&&c.items&&c.items.length&&(!b||cheb(c,player)<cheb(b,player)))b=c;return b};
const D3S=[
  (w,k)=>`Pierwsze, co czujesz, to mięta. Drugie: że żyjesz. „Leż. ${k?`Ten ${k} zostawił cię na drodze jak worek kartofli.`:'Wacek przyniósł cię na plecach.'} Trzy godziny zszywałam. Plecaka nie dźwigał, bo on ma kręgosłup, a ty masz nogi.”`,
  (w,k)=>`„Znowu ty.” Babka Bronka nawet nie wstaje od garnka. „Mam jedną igłę i jedną cierpliwość. Igła jeszcze trzyma.”`,
  (w,k)=>`Nad łóżkiem wisi kartka: „MIEJSCE ZAJĘTE — ${esc(String(w).toUpperCase())}”. Bronka twierdzi, że to Gienek dla żartu. Pismo jest jej.`,
  (w,k)=>`Śniło ci się, że jesteś beczką. Bronka mówi, że to po znieczuleniu. Wacek mówi, że znieczuleniem była beczka.`,
  (w,k)=>`„Wiesz, ilu ludzi wróciło na ten świat ${'więcej niż cztery razy'}? Jeden. I on też nie nosił hełmu.”`,
  (w,k)=>`Mietek Złomiarz przyjmuje już zakłady, kiedy wrócisz następnym razem. Bronka postawiła dziesięć śrub, że nieprędko. „Nie zrób mi wstydu.”`];
function die3Ok(){return!!(player&&Q&&!Q.standalone&&!(Q.sp&&Q.sp.active)&&!(BX&&BX.on)&&Q.doom!==1)}
{const _d=die;die=function(reason){if(state.mode==='over')return;if(!die3Ok())return _d.apply(this,arguments);
  player.alive=false;player.hp=0;state.mode='over';combat=null;busy=false;T3.slo=0;sfx('death');if(Q.def)Q.def.active=false;
  const body={x:player.x,y:player.y,name:player.name,kind:'human',look:'player',facing:player.facing,items:[],born:Date.now(),cialo3:1};corpses.push(body);for(const a of actors)a.tel=null;
  log(reason,'l-dmg');updateHUD();const K=TIME-(player.lastAT||-99)<12&&player.lastA&&player.lastA.alive?player.lastA:null;setTimeout(()=>over3(reason,K,body),1500)}}
function keep3(e){const t=(ITEMS[e.id]||{}).type;return e===player.weapon||e===player.armor||Object.values(player.gear||{}).includes(e)||['quest','note','gadget','money'].includes(t)}
function over3(reason,K,body){if(state.mode!=='over'||player.alive)return;Q.deaths=(Q.deaths||0)+1;const n=Q.deaths,w=player.weapon&&ITEMS[player.weapon.id],drop=[],stay=[];
  for(const e of player.inv){if(keep3(e)){stay.push(e);continue}if(w&&w.ranged&&e.id===w.ammo){const k=Math.min(e.qty,Math.max(6,w.magSize||8));stay.push(Object.assign({},e,{qty:k}));if(e.qty>k)drop.push(Object.assign({},e,{qty:e.qty-k}));continue}drop.push(e)}
  const sr=Math.floor((player.sruby||0)*(ozHas('ambul')?.25:.5)),kn=K&&!K.boss&&!K.beast?String(K.name).split(' — ')[0]:'',txt=(D3S[Math.min(n-1,D3S.length-1)]||D3S[0])(player.name,kn?esc(kn):'');
  try{if(document.pointerLockElement)document.exitPointerLock()}catch(e){}
  openModal('over',`<div class="sheet"><div class="sbody end"><div class="kick">${n===1?'Trzy godziny później':`Śmierć nr ${n} · trzy godziny później`}</div><div class="big" style="color:var(--accent);font-size:clamp(26px,5vw,40px)">Budzisz się u Babki Bronki</div><p class="say">${txt}</p><p class="dim">${esc(reason)}</p><div class="kv"><div><span>Masz przy sobie</span><span>broń, pancerz, zadania</span></div><div><span>Zostało w plecaku</span><span>${drop.length?`${drop.length} rodz. rzeczy`:'nic'}${sr?` i ${sr} śrub`:''}</span></div>${kn?`<div><span>Rachunek do wyrównania</span><span>${esc(kn)}</span></div>`:''}</div><div class="rowb"><button class="btn primary" id="oUp" data-focus>Wstań</button>${hasSave()?'<button class="btn" id="oLoad3">Wczytaj zapis</button>':''}<button class="btn" id="oNew3">Nowa gra</button></div></div></div>`);
  $('#oUp').onclick=()=>{const b=$('#oUp');if(b.disabled)return;b.disabled=true;closeModal();rise3(drop,stay,sr,K,body)};const l=$('#oLoad3');if(l)l.onclick=()=>loadGame();$('#oNew3').onclick=()=>{closeModal();showTitle()}}
function rise3(drop,stay,sr,K,body){const i=corpses.indexOf(body);if(i>=0)corpses.splice(i,1);const inFP=FP.on;
  state.mode='explore';combat=null;busy=false;Object.assign(player,{alive:true,hp:1,path:[],stepping:false,attacking:false,reloadT:0,iframe:0,cd:0,target:null,fast:false,ctr:0,hitT:0,flash:0});player.px=player.x;player.py=player.y;
  for(const a of actors){a.tel=null;a.flee=null;if(a!==player&&a.faction==='hostile'){a.aware=false;a.path=[];a.attacking=false;a.charging=0;a.leap=0;a.fast=false}}
  try{if(DUN.on)dunExit();else if(RK.on)rkExit();else if(KOL.on)kolExit()}catch(e){console.warn('wyjście',e)}
  player.inv=stay;if(player.weapon&&!stay.includes(player.weapon))player.weapon=null;const sNew=(player.sruby||0)-sr;
  if(drop.length||sr>0){const it=drop.slice();if(sr>0)it.push({id:'sruby',qty:sr});corpses.push({x:player.x,y:player.y,name:'Twój plecak',kind:'wreck',plecak:1,items:it,facing:1,born:Date.now()});let P=corpses.filter(c=>c.plecak);while(P.length>3){corpses.splice(corpses.indexOf(P.shift()),1)}}
  player.sruby=sNew;
  for(const a of actors){if(a===player||!a.alive||a.gone||a.net)continue;if(a.raid){a.alive=false;a.gone=true}else if(a.ufoW){a.alive=false;a.gone=true}}
  if(Q.def)Q.def=null;if(PURI.hp<PURI.maxHp*.5)PURI.hp=Math.round(PURI.maxHp*.5);if(Q.ufo===1&&Q.ufoPhase!=='boss'){Q.ufoPhase='fly';Q.ufoWave=Math.max(0,Q.ufoWave-1);Q.ufoX=GX1+30;Q.ufoY=player.y;ufoRetarget()}else if(Q.ufo===1){Q.ufoPhase='fly';Q.ufoWave=UFO_WAVES;Q.ufoX=GX1+30;ufoRetarget()}
  const H=freeNear(8,20,4)||{x:9,y:21};
  // nikt nie czeka pod łóżkiem
  for(const a of actors){if(a.kind!=='enemy'||!a.alive||a.gone||a.net||a.faction!=='hostile'||cheb(a,H)>12)continue;const s=a.sx!=null&&cheb({x:a.sx,y:a.sy},H)>12?freeNear(a.sx,a.sy,4):null;if(s){a.x=a.px=s.x;a.y=a.py=s.y;a.stepping=false}else if(a.dyn&&!a.miniBoss){a.alive=false;a.gone=true}}
  player.x=player.px=H.x;player.y=player.py=H.y;player.hp=Math.max(8,Math.round(player.maxHp*(ozHas('ambul')?1:.6)));player.rad=Math.min(player.rad||0,25);player.ap=apMax(player);Q.time+=180;
  addItem(player.inv,'bandaz',2);{const br=player.inv.filter(e=>ITEMS[e.id].ranged&&ITEMS[e.id].ammo).sort((a,b)=>(b===player.weapon)-(a===player.weapon))[0],w=br&&ITEMS[br.id];if(w&&player.level<=6){const m=Math.max(10,(w.magSize||6)*2),j=countItem(player.inv,w.ammo)+(br.mag||0);if(j<m){addItem(player.inv,w.ammo,m-j);log(`Stary Wacek wciska ci do kieszeni garść amunicji: ${ITEMS[w.ammo].name}. „Tylko celuj”.`,'l-good')}}}for(const f of followers()){const s=freeNear(H.x,H.y,4);if(s){f.x=f.px=s.x;f.y=f.py=s.y;f.path=[];f.stepping=false;f.hp=Math.max(f.hp,Math.round(f.maxHp*.5))}}try{reviveFollowers()}catch(e){}
  if(inFP){FP.x=player.x+.5;FP.y=player.y+.5;FP.lastTile=-1;F3.vx=F3.vy=0}
  if(K&&K.alive&&!K.gone&&!K.net&&!K.boss&&!K.beast&&!K.nem&&K.kind==='enemy'&&!K.rab&&K.a1v==null&&aktT()!==AKT.s&&player.level>=(aktT()===AKT.b?2:3)){K.nem=1;K.name=String(K.name)+' — twój kat';K.maxHp=Math.round(K.maxHp*1.35);K.hp=K.maxHp;K.skill=(K.skill||50)+6;K.xp=Math.round((K.xp||40)*2.5);K.fled=1;K.nk=K.nk||netKey(K);log(`${K.name.replace(' — twój kat','')} chwali się na pustkowiu, że cię położył. Ma teraz ☠ nad głową i więcej życia, ale za wyrównanie rachunków jest premia.`,'l-dmg')}
  else if(K&&K.alive)K.hp=K.maxHp;
  lastPen=-1;computeFOV();snapCam();updateHUD();try{syncPresence(true)}catch(e){}log('Budzisz się w Zajezdni. Babka Bronka dorzuca dwa bandaże.','l-good');
  if(pack3())tip3('pack','Plecak leży tam, gdzie padłeś. Prowadzi do niego <b style="color:#8fd0ff">niebieski znacznik</b>. Wystarczy podejść.');saveGame(true)}
{const _k=kill;kill=function(t,att){const nm=t&&t.nem,r=_k.apply(this,arguments);try{if(nm&&!t.alive&&att){t.nem=0;player.sruby+=40+player.level*10;sfx('level');log(`Rachunki wyrównane. Twój kat nie żyje: +${40+player.level*10} śrub.`,'l-good');floatText(player,'RACHUNEK WYRÓWNANY','#ffe08a',1.2)}}catch(e){}return r}}
{const _la=lootAll;lootAll=function(c){if(!c||!c.plecak)return _la.apply(this,arguments);const nm=c.items.length;let sr=0;for(const e of c.items){if(e.id==='sruby'){sr+=e.qty;player.sruby+=e.qty}else if(ITEMS[e.id])addItem(player.inv,e.id,e.qty,e.mag,e.up,e)}c.items=[];const i=corpses.indexOf(c);if(i>=0)corpses.splice(i,1);sfx('level');const s=iso(c.x,c.y);floatAt(s.x,s.y-30,'PLECAK ODZYSKANY','#8fd0ff',1.2);log(`Odzyskujesz plecak: ${nm} ${nm===1?'rzecz':nm<5?'rzeczy':'rzeczy'}${sr?`, w tym ${sr} śrub`:''}.`,'l-good');updateHUD()}}
// rysunek plecaka, znacznik i punkt na minimapie
{const _dc=drawCorpse;drawCorpse=function(k,ox,oy){if(!k.plecak)return _dc.apply(this,arguments);const c=PCTX||ctx,s=ox!=null?{x:ox,y:oy}:iso(k.x,k.y),b=Math.sin(TIME*3)*1.5;c.save();c.translate(s.x,s.y);const g=c.createRadialGradient(0,-8,2,0,-8,34);g.addColorStop(0,`rgba(120,200,255,${.32+.1*Math.sin(TIME*3)})`);g.addColorStop(1,'rgba(120,200,255,0)');c.fillStyle=g;c.fillRect(-34,-42,68,60);ell(c,0,1,14,6,'rgba(0,0,0,.45)');c2=c;W2=0;const p=new Path2D();p.moveTo(-10,0);p.quadraticCurveTo(-12,-18,-6,-22);p.quadraticCurveTo(0,-25,6,-22);p.quadraticCurveTo(12,-18,10,0);p.quadraticCurveTo(0,4,-10,0);p2Fill(p,'#7a5c38',-2.4,-1);p2Limb([[-8,-22],[8,-22]],5,'#8a8a66');const q=new Path2D();q.rect(-6,-11,12,9);p2Fill(q,'#8f6f46',-1.2,-.6,1.2);c.fillStyle='#d8b860';c.fillRect(-1,-7,2,3);c.fillStyle='#8fd0ff';c.beginPath();c.moveTo(0,-40+b);c.lineTo(5,-34+b);c.lineTo(0,-28+b);c.lineTo(-5,-34+b);c.closePath();c.fill();c.strokeStyle='#120c08';c.lineWidth=1.2;c.stroke();c.restore()}}
{const _cm=corpseModel;corpseModel=function(k){if(!k.plecak)return _cm.apply(this,arguments);const g=new THREE.Group();const a=mesh(box(.34,.36,.22),matC('#7a5c38',{roughness:.95}),0,.2,0,g);a.rotation.x=-.15;mesh(box(.22,.16,.06),matC('#8f6f46',{roughness:.95}),0,.15,.13,g);const r=mesh(cyl3(.06,.06,.36,10),matC('#8a8a66',{roughness:1}),0,.42,0,g);r.rotation.z=Math.PI/2;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:GLOWTEX,color:0x7ac8ff,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.6}));s.scale.set(1.3,1.3,1);s.position.y=.4;g.add(s);return g}}
{const _m=drawQuestMarker2D;drawQuestMarker2D=function(){_m.apply(this,arguments);if(!player||state.mode==='title'||FP.on||t3Layer())return;const k=pack3();if(!k)return;const s=iso(k.x,k.y),x=(s.x-cam.x)*zoom+CW/2,y=(s.y-20-cam.y)*zoom+CH/2,m=34;if(x>m&&x<CW-m&&y>m+60&&y<CH-m)return;const a=Math.atan2(y-CH/2,x-CW/2),X=clamp(CW/2+Math.cos(a)*CW,m,CW-m),Y=clamp(CH/2+Math.sin(a)*CH,m+70,CH-m-120),c=ctx;c.setTransform(DPR,0,0,DPR,0,0);c.save();c.translate(X,Y);c.save();c.rotate(a);c.fillStyle='#8fd0ff';c.strokeStyle='#0c1218';c.lineWidth=2;c.beginPath();c.moveTo(13,0);c.lineTo(-6,-8);c.lineTo(-2,0);c.lineTo(-6,8);c.closePath();c.fill();c.stroke();c.restore();c.font='600 10px "IBM Plex Mono", monospace';c.textAlign=X>CW/2?'right':'left';c.lineWidth=3;c.strokeStyle='rgba(8,6,4,.9)';const t=`plecak · ${cheb(player,k)} kroków`,o=X>CW/2?-16:16;c.strokeText(t,o,18);c.fillStyle='#bfe4ff';c.fillText(t,o,18);c.restore()}}
{const _dm=drawMini;drawMini=function(){_dm.apply(this,arguments);try{if(t3Layer()||!player||mini.offsetParent===null)return;for(const k of corpses)if(k.plecak){mctx.fillStyle='#8fd0ff';const m=miniXY(k.x,k.y);mctx.fillRect(m[0],m[1],5,5)}}catch(e){}}}
{const _qp=QPLAN;QPLAN=function(){const L=_qp.apply(this,arguments);try{const k=pack3();if(k&&!t3Layer())L.push({id:'plecak',name:'Twój plecak',prio:1,lvl:1,st:()=>'active',step:()=>['Plecak leży tam, gdzie padłeś. Podejdź, żeby go zabrać.',at(k.x,k.y)],rumor:''})}catch(e){}return L}}
