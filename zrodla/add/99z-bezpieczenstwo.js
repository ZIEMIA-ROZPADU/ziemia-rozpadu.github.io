/* ================= v112: BEZPIECZNA GRA ONLINE =================
   Zasada: niczemu, co przychodzi z sieci albo z pliku, nie ufamy.
   1. Każdy gracz ma na czas sesji parę kluczy. Jego identyfikator to skrót klucza, a wiadomości są podpisane — nie da się podszyć pod kogoś.
   2. Pokoje prywatne są szyfrowane kluczem z kodu pokoju; przekaźnik nie widzi ani kodu, ani treści.
   3. Każda wiadomość przechodzi kontrolę: znane pola, właściwe typy, zakresy, odległość nadawcy od tego, co zmienia, limit na sekundę.
   4. Własny świat gracza zostaje w zapisie, gdy gra w świecie kogoś innego. */
const N12={bad:new Set(['__proto__','constructor','prototype']),qk:new Set(@@QKEYS@@),block:new Map(),mute:new Set(),bk:new Map(),keys:new Map(),win:new Map(),seen:new Set(),wait:0,rx:Promise.resolve(),tx:Promise.resolve(),seq:0,id:'',pk:'',sk:null,room:null,glob:[800,0],born:[],jump:-1e9,guest:null,adopt:false,saved:false,sub:(typeof crypto!=='undefined'&&crypto.subtle)||null};
const own12=(o,k)=>o!=null&&Object.prototype.hasOwnProperty.call(o,k);
/* ---------- czyszczenie danych ---------- */
const TX12={'<':'‹','>':'›','"':'”',"'":'’','`':'’'},txt12=s=>s.replace(/[<>"'`]/g,c=>TX12[c]);
function clean12(v,max,depth,B){
  if(B&&--B.n<0)throw new Error('za duże');
  if(typeof v==='string')return txt12(max&&v.length>max?v.slice(0,max):v);
  if(typeof v==='number')return Number.isFinite(v)?v:0;
  if(v===null||typeof v==='boolean')return v;
  if(typeof v!=='object'||depth<=0)return null;
  if(Array.isArray(v))return v.map(x=>clean12(x,max,depth-1,B));
  const o={};for(const k of Object.keys(v)){if(N12.bad.has(k)||k.length>90)continue;o[txt12(k)]=clean12(v[k],max,depth-1,B)}return o}
const net12=v=>clean12(v,400,9,{n:6000});
const kind12=v=>v==null?'0':Array.isArray(v)?'a':typeof v;
function item12(e){if(!e||typeof e!=='object'||typeof e.id!=='string'||!own12(ITEMS,e.id))return null;
  if(e.m!=null){const m={};if(typeof e.m==='object')for(const k in e.m)if(own12(MODN,k)&&Number.isFinite(+e.m[k]))m[k]=clamp(+e.m[k],-5,100);if(Object.keys(m).length)e.m=m;else delete e.m}
  if(e.r!=null)e.r=num(e.r,0,4,0);if(e.up!=null)e.up=num(e.up,0,5,0);if(e.qty!=null)e.qty=num(e.qty,1,99999,1);return e}
/* stan zadań: tylko znane pola i ten sam rodzaj wartości, co u nas */
function quest12(k,v){
  if(N12.bad.has(k)||!(N12.qk.has(k)||own12(Q,k)))return false;const c=Q[k],a=kind12(c),b=kind12(v);
  if(k==='workers')return Array.isArray(v)&&v.length<=20&&v.every(w=>w&&typeof w==='object'&&own12(JOBS,w.job)&&typeof w.name==='string'&&['id','acc','made'].every(q=>w[q]==null||typeof w[q]==='number'));
  if(k==='cands')return v===null||v&&typeof v==='object'&&Array.isArray(v.list)&&v.list.length<=6&&v.list.every(w=>Array.isArray(w)&&typeof w[0]==='string');
  if((k==='main'||k==='a3')&&shIsLead()&&typeof c==='number'&&typeof v==='number'&&v<c)return false;
  if(a==='0'||a===b)return true;if(b==='0')return a!=='a'&&a!=='object';
  if(a==='a'||a==='object'||b==='a'||b==='object')return false;
  return b!=='string'||v.length<=24}
/* ---------- limity: [na sekundę, zapas] ---------- */
const LIM12={p:[18,40],chat:[.8,4],emote:[.5,3],en:[14,24],hit:[22,44],dead:[6,34],world:[.8,3],cont:[4,14],qs:[6,44],req:[.25,3],dlg:[3,12],open:[.12,2],stw:[22,40],bx:[30,70],stos:[4,24]};
function rate12(id,ev){const L=LIM12[ev];if(!L)return false;const k=id+'|'+ev,t=performance.now()/1000,b=N12.bk.get(k)||[L[1],t];b[0]=Math.min(L[1],b[0]+(t-b[1])*L[0]);b[1]=t;N12.bk.set(k,b);if(b[0]<1)return false;b[0]--;
  if(N12.bk.size>600)for(const[q,z]of N12.bk)if(t-z[1]>30)N12.bk.delete(q);return true}
/* ---------- obecność innego gracza ---------- */
const beast12=(()=>{let S=null;return b=>{if(!b)return true;if(!S){S=new Set(['dog','pies','rat','drone','ghost','cow']);for(const k in ETYPE)if(ETYPE[k].beast)S.add(ETYPE[k].beast);for(const a of actors)if(a.beast)S.add(a.beast)}return S.has(b)}})();
function pres12(p){if(!p||typeof p!=='object')return{g:0};let c;try{c=net12(p)}catch(e){return{g:0}}const o={};for(const k of['g','n','x','y','hp','mh','lv','c','d','w','f','dw','L','fx','fy','st','sw'])if(k in c&&typeof c[k]!=='object')o[k]=c[k];
  if(typeof c.ub==='string'&&c.ub.length<90){const u=c.ub.split(',');if(u.length===5&&u.every((k,i)=>k===''||own12(ITEMS,k)&&ITEMS[k].type==='armor'&&armorSlot(k)===U20S[i]))o.ub=c.ub}
  if(o.st!=null){const n=Date.now();o.st=clamp(+o.st||n,n-864e5,n+1728e5)}
  if(Array.isArray(c.fo))o.fo=c.fo.slice(0,4).filter(f=>Array.isArray(f)&&f.length>=5&&(f[0]===''||own12(LOOK,f[0]))&&beast12(f[1])&&(f[7]==null||/^\w{0,16}$/.test(f[7]))).map(f=>[String(f[0]),String(f[1]||''),+f[2],+f[3],f[4]<0?-1:1,cleanTxt(f[5],20),f[6]?1:0,String(f[7]||'')]);
  if(Array.isArray(c.tr)&&c.tr.length===5&&c.tr.every(v=>Number.isFinite(v)))o.tr=[clamp(c.tr[0],WX0,WX1),clamp(c.tr[1],0,MH),clamp(c.tr[2],-10,10),clamp(c.tr[3],-3,12),clamp(c.tr[4],-1,1)];
  return o}
/* ---------- zdarzenia: zwraca oczyszczone dane albo null ---------- */
function ev12(ev,raw,from){
  if(N12.block.has(from)||!raw||typeof raw!=='object')return null;const r=MP.peers.get(from);if(!r)return null;
  let d;try{d=net12(raw)}catch(e){return null}
  if(ev==='qs'&&d.req){return rate12(from,'req')?{req:1}:null}
  if(ev==='dlg'&&d.op==='open'&&!rate12(from,'open'))return null;
  if(!rate12(from,ev))return null;
  if(ev==='chat')return N12.mute.has(from)||N12.nochat||typeof d.t!=='string'?null:{t:d.t};
  if(ev==='emote')return d;
  if(!player||state.mode==='title')return null;
  const L=mpLayer(),same=(r.L||0)===L&&r.g,far=(x,y,m)=>!same||Math.max(Math.abs(x-r.x),Math.abs(y-r.y))>m;
  if(ev==='en'){if(!same||!Array.isArray(d.e))return null;let made=0;for(const a of actors)if(a.netMade&&a.alive&&!a.gone)made++;
    d.e=d.e.slice(0,32).filter(e=>{if(!Array.isArray(e)||typeof e[0]!=='string'||typeof e[1]!=='string'||!own12(ETYPE,e[1])||far(+e[2]||0,+e[3]||0,32))return false;
      const top=(ETYPE[e[1]].maxHp||60)*8+300;e[5]=num(e[5],1,top,1);e[4]=num(e[4],1,e[5],1);const a=netFind(e[0].slice(0,60));if((!a||!a.alive||a.gone)&&++made>70)return false;return true});return d}
  if(ev==='hit'){const a=netFind(String(d.k));if(!a||far(a.x,a.y,24))return null;d.d=num(d.d,1,260,1);return d}
  if(ev==='dead'){const a=netFind(String(d.k));if(!a||!same)return null;if(L===5&&String(a.type).slice(0,2)==='bx')return d;if(far(a.x,a.y,30))return null;
    if(a.net&&a.net.o===from)return d;return Math.hypot(a.x-r.x,a.y-r.y)<=netD(a)+2||!a.aware?d:null}
  if(ev==='world'){const t=num(d.tod,0,1439,0),q=(t-Math.round(Q.time%1440)+1440)%1440;if(q>30&&q<1410){if(performance.now()-N12.jump<6e5)return null;N12.jump=performance.now()}return d}
  if(ev==='cont'){const k=num(d.k,0,N-1,-1);if(k<0||!Array.isArray(d.it)||far(xOf(k),Math.floor(k/MW),12))return null;d.it=d.it.slice(0,40).map(item12).filter(Boolean);return d}
  if(ev==='qs'){if(d.k!=null){if(typeof d.k!=='object'||Array.isArray(d.k))return null;for(const k in d.k)if(!quest12(k,d.k[k]))delete d.k[k]}if(d.dead!=null&&!Array.isArray(d.dead))return null;return d}
  if(ev==='dlg'){const D=SH.dlg;if(d.node!=null&&(typeof d.node!=='string'||N12.bad.has(d.node)))return null;if(typeof d.s!=='string'||d.s.length>40)return null;
    if(Array.isArray(d.ps))d.ps=d.ps.slice(0,16).map(String);
    if(d.op==='open'){const q=d.npc&&String(d.npc.d||'');if(!q||!own12(DLG,q)||!own12(DLG[q].nodes,d.node)||far(player.x,player.y,14))return null}
    if((d.op==='ps'||d.op==='node')&&(!D||D.init!==from))return null;
    if((d.op==='vote'||d.op==='rps')&&(!D||!D.ps.includes(from)))return null;
    if(d.op==='rps'&&(!['k','p','n'].includes(d.x)||!Number.isInteger(d.r)||d.r>200))return null;return d}
  if(ev==='bx'){if((d.op==='clr'||d.op==='shield')&&from!==String(BX.leadId))return null;return same?d:null}
  if(ev==='stw')return same?d:null;
  if(ev==='stos'){if(!same||!Array.isArray(d.it)||!Number.isInteger(d.x)||!Number.isInteger(d.y)||!inb(d.x,d.y))return null;
    // cudzy stos wolno zmienić albo zabrać tylko z bliska; nowych od innych graczy może leżeć najwyżej 60
    const c=corpses.find(c=>c.rzut&&c.x===d.x&&c.y===d.y);if((c||!d.it.length)&&far(d.x,d.y,12))return null;if(!c&&corpses.filter(c=>c.rzut).length>=60)return null;
    d.it=d.it.slice(0,40).map(item12).filter(Boolean);return d}
  return null}

/* ---------- podpisy, szyfrowanie, transport ---------- */
const B32=b=>{let s='',v=0,n=0;for(const x of b){v=(v<<8|x)&0xfffff;n+=8;while(n>=5){n-=5;s+=P2P_ABC[v>>n&31]}}return s};
const b64=b=>{let s='';b=new Uint8Array(b);for(let i=0;i<b.length;i+=4096)s+=String.fromCharCode(...b.subarray(i,i+4096));return btoa(s)},u64=s=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u};
const EC12={name:'ECDSA',namedCurve:'P-256'},SG12={name:'ECDSA',hash:'SHA-256'};
const id12=async raw=>B32(new Uint8Array(await N12.sub.digest('SHA-256',raw))).slice(0,14);
async function me12(){if(N12.id)return;if(N12.sub)try{const k=await N12.sub.generateKey(EC12,false,['sign','verify']),raw=await N12.sub.exportKey('raw',k.publicKey);N12.sk=k.privateKey;N12.pk=b64(raw);N12.id=await id12(raw);return}catch(e){N12.sk=null}
  N12.id='x'+p2pRnd(10)} // bez Web Crypto: identyfikator bez podpisu, zawsze z małym „x” na początku
async function room12(code){const m=await N12.sub.importKey('raw',mqEnc.encode(code),'PBKDF2',false,['deriveBits']),b=new Uint8Array(await N12.sub.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:mqEnc.encode('ziemia-rozpadu/v5'),iterations:250000},m,384));
  return{code,topic:'ziemia-rozpadu/v5/'+[...b.slice(32)].map(x=>x.toString(16).padStart(2,'0')).join(''),key:await N12.sub.importKey('raw',b.slice(0,32),'AES-GCM',false,['encrypt','decrypt'])}}
async function pack12(obj,R){const b=JSON.stringify(Object.assign({},obj,{q:++N12.seq})),w={v:2,i:N12.id,b};
  if(N12.sk){w.pk=N12.pk;w.g=b64(await N12.sub.sign(SG12,N12.sk,mqEnc.encode(R.topic+'\n'+b)))}
  const t=JSON.stringify(w);if(!R.key)return t;const iv=crypto.getRandomValues(new Uint8Array(12)),c=new Uint8Array(await N12.sub.encrypt({name:'AES-GCM',iv},R.key,mqEnc.encode(t))),o=new Uint8Array(12+c.length);o.set(iv);o.set(c,12);return'E'+b64(o)}
async function open12(text,R){
  if(R.key){if(text[0]!=='E')return null;const o=u64(text.slice(1));text=mqDec.decode(await N12.sub.decrypt({name:'AES-GCM',iv:o.subarray(0,12)},R.key,o.subarray(12)))}
  const w=JSON.parse(text);if(!w||w.v!==2||typeof w.i!=='string'||typeof w.b!=='string'||w.i===N12.id||N12.block.has(w.i))return null;
  if(/^x[A-Z2-9]{10}$/.test(w.i)){if(w.pk||w.g)return null}
  else{if(!N12.sub||!/^[A-Z2-9]{14}$/.test(w.i)||typeof w.pk!=='string'||w.pk.length>100||typeof w.g!=='string'||w.g.length>100)return null;
    let K=N12.keys.get(w.i);if(!K){const raw=u64(w.pk);if(await id12(raw)!==w.i)return null;K=await N12.sub.importKey('raw',raw,EC12,false,['verify']);if(N12.keys.size>80)N12.keys.clear();N12.keys.set(w.i,K)}
    if(!await N12.sub.verify(SG12,K,u64(w.g),mqEnc.encode(R.topic+'\n'+w.b)))return null}
  const m=JSON.parse(w.b);if(!m||typeof m!=='object'||!Number.isInteger(m.q))return null;
  let s=N12.win.get(w.i);if(!s){if(N12.win.size>80)N12.win.clear();N12.win.set(w.i,s={hi:0,set:new Set()})}if(s.set.has(m.q)||m.q<s.hi-200)return null;s.set.add(m.q);s.hi=Math.max(s.hi,m.q);if(s.set.size>400)s.set=new Set([...s.set].filter(q=>q>s.hi-200));
  m.i=w.i;return m}
function take12(m){
  if(m.k==='p'){if(!rate12(m.i,'p'))return;let o=P2P.others.get(m.i);const isNew=!o,pr=pres12(m.p);
    if(isNew){const n=performance.now();N12.born=N12.born.filter(t=>n-t<1e4);if(N12.born.length>=8)return;if(P2P.others.size>=(P2P.pub?15:7)){const idle=[...P2P.others].find(([,q])=>!q.p||q.p.g!==1);if(!idle||pr.g!==1)return;P2P.others.delete(idle[0])}N12.born.push(n);o={s:0};P2P.others.set(m.i,o)}
    o.t=performance.now();if(typeof m.s==='number'&&m.s<=o.s&&m.s>o.s-1000)return;o.s=+m.s||0;o.p=pr;p2pPushPeers();if(isNew){p2pPubPres(true);if(P2P.ui)p2pOpen()}}
  else if(m.k==='e'&&typeof m.ev==='string'&&p2pOkEv(m.ev,m.d)){const d=ev12(m.ev,m.d,m.i);if(d)p2pLocalEvent({ev:m.ev,d,i:m.i})}
  else if(m.k==='bye'){if(P2P.others.delete(m.i)){p2pPushPeers();if(P2P.ui)p2pOpen()}}}
p2pOnMsg=function(text,gen){if(gen!==P2P.gen||typeof text!=='string'||text.length>14000||!N12.room)return;
  const key=text.length+text.slice(-64);if(N12.seen.has(key))return;N12.seen.add(key);if(N12.seen.size>3000)N12.seen=new Set([...N12.seen].slice(-1200)); // ta sama wiadomość z kilku przekaźników
  const t=performance.now()/1000,G=N12.glob;G[0]=Math.min(800,G[0]+(t-G[1])*400);G[1]=t;if(G[0]<1||N12.wait>300)return;G[0]--;N12.wait++;const R=N12.room;
  N12.rx=N12.rx.then(async()=>{try{const m=await open12(text,R);if(m&&gen===P2P.gen)take12(m)}catch(e){}finally{N12.wait--}})};
p2pPub=function(sub,obj){const R=N12.room,S=P2P.socks.slice();if(!R||!N12.id)return false;const m=Object.assign({},obj);delete m.i;delete m.n;
  N12.tx=N12.tx.then(async()=>{try{const t=await pack12(m,R);for(const s of S)if(s.pub)s.pub('m',t)}catch(e){}});return true};
const _topic12=p2pTopic;p2pTopic=()=>N12.room?N12.room.topic:'ziemia-rozpadu/v5/brak';
p2pRnd=n=>{let s='';const u=typeof crypto!=='undefined'&&crypto.getRandomValues?crypto.getRandomValues(new Uint8Array(n)):null;for(let i=0;i<n;i++)s+=P2P_ABC[u?u[i]&31:Math.floor(Math.random()*32)];return s};
{const _ca=p2pConnectAll;p2pConnectAll=async function(gen){try{
  await me12();if(gen!==P2P.gen)return;const code=P2P.code;
  if(P2P.pub)N12.room={code,topic:'ziemia-rozpadu/v5/otwarty',key:null};
  else{if(!N12.sub){p2pStop('Pokój prywatny wymaga szyfrowania, a ta przeglądarka go tu nie udostępnia. Otwórz grę ze strony ziemia-rozpadu.github.io.');return}if(!N12.room||N12.room.code!==code)N12.room=await room12(code)}
  if(gen!==P2P.gen)return;if(P2P.id!==N12.id){P2P.id=N12.id;p2pPushPeers()}_ca(gen)}catch(e){console.warn('online',e);if(gen===P2P.gen)p2pStop('Nie udało się przygotować połączenia.')}}}
p2pNorm=s=>{const q=String(s||'').toUpperCase().replace(/[^A-Z0-9]/g,'');return(q.length===10&&q.startsWith('ZR')?q.slice(2):q).slice(0,8)};
p2pHost=()=>p2pStart(p2pRnd(8),true);
p2pJoin=raw=>{const code=p2pNorm(raw);if(code.length!==8){P2P.err='Kod ma 8 znaków, np. ZR-K7M2-PQ4T.';p2pOpen();return}p2pStart(code,false)};
const code12=c=>c.length===8?c.slice(0,4)+'-'+c.slice(4):c;

/* pokój Claude: ta sama kontrola */
const wrapped12=new WeakSet();
function wrap12(room){if(!room||room===P2P.room||wrapped12.has(room))return room;
  const w={onPeers:(cb,dead)=>room.onPeers(ch=>cb({peers:(ch.peers||[]).filter(p=>!N12.block.has(String(p.peer))).map(p=>({peer:p.peer,kind:p.kind,sameTab:p.sameTab,isMe:p.isMe,guest:p.guest,presence:p.sameTab?p.presence:pres12(p.presence)}))}),dead),
    onConnection:(cb,dead)=>room.onConnection(cb,dead),emit:(...a)=>room.emit(...a),presence:(...a)=>room.presence(...a),
    on:(ev,cb,er)=>room.on(ev,m=>{if(m.sameTab)return cb(m);const d=ev12(ev,m.data,String(m.peer));if(d)cb({data:d,peer:m.peer,sameTab:false})},er)};wrapped12.add(w);return w}
{const _ma=mpAttach;mpAttach=function(room){return _ma.call(this,wrap12(room))}}

/* ---------- własny świat zostaje własny ---------- */
const backup12=()=>{if(N12.saved)return;N12.saved=true;try{const s=JSON.stringify(dop119(ser12()));localStorage.setItem(SKEY+'-online',s);localStorage.setItem(SKEY+'-online-t',String(Date.now()))}catch(e){}};
const ser12=serialize;
serialize=function(){const c=ser12.apply(this,arguments);if(!N12.guest)return c;
  const o=JSON.parse(N12.guest),q=Object.assign({},o.Q);for(const k of SH_EX)if(k in c.Q)q[k]=c.Q[k];
  const cnt=(L,id)=>L.reduce((s,e)=>s+(e.id===id?e.qty||1:0),0);for(const e of o.P.inv||[])if(own12(ITEMS,e.id)&&ITEMS[e.id].type==='quest'&&!cnt(c.P.inv,e.id))c.P.inv=c.P.inv.concat([e]); // rzeczy z zadań oddane w cudzym świecie wracają
  return Object.assign({},o,{P:c.P,S:c.S,L:c.L,Q:q})};
{const _q=shOnQ;shOnQ=function(from,d){
  if(d.k||d.dead){if(!shIsLead()&&!N12.guest&&!N12.adopt){if(from!==shLeader())return;backup12();N12.guest=JSON.stringify(ser12());log('Twój świat zostaje bezpieczny w zapisie. Doświadczenie i ekwipunek zdobyte tutaj zachowasz.','l-good')}else if(shIsLead())backup12()}
  return _q.apply(this,arguments)}}
{const _as=applySave;applySave=function(D){N12.guest=null;N12.adopt=false;D=save12(D);return _as.call(this,D)}}
{const _ng=newGame;newGame=function(){N12.guest=null;N12.adopt=false;N12.saved=false;return _ng.apply(this,arguments)}}
function home12(){const s=JSON.stringify(serialize());if(P2P.state!=='off'){p2pPref('off');P2P.userOff=true;p2pStop()}applySave(JSON.parse(s));log('Wracasz do swojego świata. Doświadczenie i ekwipunek masz ze sobą.','l-good')}
/* zapis z pliku, kodu albo pamięci przeglądarki */
function save12(D){D=clean12(D,0,40);const P=D&&D.P;if(!P||!Array.isArray(P.inv))throw new Error('zły zapis');
  for(const k of['level','xp','points','perkPts','sruby','rad','kills','maxHp','hp','x','y','w','ar'])if(k in P)P[k]=Number.isFinite(+P[k])?+P[k]:0;P.level=clamp(P.level||1,1,99);P.maxHp=Math.max(1,P.maxHp);P.x=num(P.x,WX0,WX1-1,10);P.y=num(P.y,0,MH-1,20);P.name=cleanTxt(P.name,18)||'Wędrowiec';
  P.inv=P.inv.map(e=>item12(e)||{id:'apteczka',qty:1});
  const L=a=>Array.isArray(a)?a.map(item12).filter(Boolean):[];if(D.C&&typeof D.C==='object')for(const k in D.C)if(D.C[k])D.C[k].items=L(D.C[k].items);if(Array.isArray(D.K))D.K=D.K.filter(c=>c&&typeof c==='object').map(c=>{c.items=L(c.items);return c});
  if(D.Q&&Array.isArray(D.Q.workers))D.Q.workers=D.Q.workers.filter(w=>w&&own12(JOBS,w.job));if(Array.isArray(D.L))D.L=D.L.filter(q=>Array.isArray(q)).map(q=>[String(q[0]),String(q[1]||'').replace(/[^\w -]/g,'')]);return D}

/* ---------- trzy miejsca na zapis ---------- */
const S12={c:new Map()};
function info12(n){try{const s=localStorage.getItem(sk12(n));if(!s)return null;const k=s.length+s.slice(0,240)+s.slice(-240),h=S12.c.get(n);if(h&&h.k===k)return h.v;const D=JSON.parse(s),t=+localStorage.getItem(sk12(n)+'-t')||0,v={n:cleanTxt(txt12(String(D.P.name)),18),lv:num(D.P.level,1,99,1),t,cz:num(+D.cz,0,1e9,0)};S12.c.set(n,{k,v});return v}catch(e){return null}}
const lab12=n=>{const i=info12(n);S12.c.clear();return i?`${i.n} · poz. ${i.lv}${i.cz?' · '+czas15(i.cz):''}`:'pusty'},when12=n=>{const i=info12(n);return i&&i.t?fmtTime(new Date(i.t)):'—'};
function slot12(n){SLOT12=n;SKEY=sk12(n);SKEY_T=SKEY+'-t';SKEY_W=SKEY+'-walka';SKEY_WT=SKEY+'-walka-t';try{localStorage.setItem('zr-slot',n)}catch(e){}const b=$('#tLoad');if(b)b.hidden=!hasSave();try{tlUpd()}catch(e){}slots12()}
function slots12(){const el=$('#tSl12');if(!el)return;const i=info12(SLOT12);el.innerHTML='<span class="lab">Zapis</span><div role="group" aria-label="Miejsce na zapis">'+[1,2,3].map(n=>{const q=info12(n);return`<button type="button" data-sl="${n}" aria-pressed="${n===SLOT12}" title="Miejsce ${n}: ${q?`${esc(lab12(n))} · ${when12(n)}`:'puste'}"><b>${n}</b><span>${q?esc(q.n):'pusty'}${q?`<i>${q.cz?czas15(q.cz,1):'czas: —'}</i>`:''}</span></button>`}).join('')+`</div>${i?`<small>${esc(i.n)} · poz. ${i.lv} · ${when12(SLOT12)}</small>`:''}`;
  el.querySelectorAll('[data-sl]').forEach(b=>b.onclick=()=>{sfx('ui');slot12(+b.dataset.sl)})}
{const B=$('.t-btns');if(B){B.insertAdjacentHTML('beforebegin','<div id="tSl12"></div>');slots12()}
 for(const[i,t]of[['#tmAkcja','Walka w czasie rzeczywistym'],['#tmTurowa','Tura po turze, punkty akcji']]){const b=$(i);if(b)b.title=t}}
{const _st=showTitle;showTitle=function(){const r=_st.apply(this,arguments);try{slots12()}catch(e){}return r}}
{const _h=saveToolsHTML;saveToolsHTML=function(){let bk='';try{const t=+localStorage.getItem(SKEY+'-online-t');if(t&&localStorage.getItem(SKEY+'-online'))bk=`<button class="btn" id="sv12b">Przywróć kopię sprzed gry online · ${fmtTime(new Date(t))}</button>`}catch(e){}
  return _h.apply(this,arguments).replace(/<\/div>$/,'')+`<p class="dim" style="margin:10px 0 6px">${N12.guest?'Grasz w świecie innego gracza. Zapis trzyma twój świat i rozwój twojej postaci. ':''}Zapisujesz w miejscu <b>${SLOT12}</b>. Zrób kopię w innym:</p><div class="acts">${[1,2,3].filter(n=>n!==SLOT12).map(n=>`<button class="btn" data-cp12="${n}">Miejsce ${n} · ${esc(lab12(n))}</button>`).join('')}${bk}</div></div>`}}
{const _b=bindSaveTools;bindSaveTools=function(){const r=_b.apply(this,arguments);modal.querySelectorAll('[data-cp12]').forEach(b=>b.onclick=()=>{const n=+b.dataset.cp12,w=saveBlocked();if(w){log(w,'l-sys');b.textContent=w;return}if(info12(n)&&!b._y){b._y=1;b.textContent=`Nadpisać miejsce ${n}?`;return}
    try{localStorage.setItem(sk12(n),JSON.stringify(serialize()));localStorage.setItem(sk12(n)+'-t',String(Date.now()));S12.c.clear();b._y=0;b.textContent=`Miejsce ${n} · zapisano ✓`;log(`Kopia gry w miejscu ${n}.`,'l-good')}catch(e){b.textContent='Brak miejsca w pamięci przeglądarki'}});
  const q=modal.querySelector('#sv12b');if(q)q.onclick=()=>{if(!q._y){q._y=1;q.textContent='Na pewno? Obecny stan zastąpi kopia';return}try{const s=localStorage.getItem(SKEY+'-online');closeModal();if(P2P.state!=='off'){p2pPref('off');P2P.userOff=true;p2pStop()}applySave(JSON.parse(s));log('Przywrócono kopię sprzed gry online.','l-good')}catch(e){console.warn(e);log('Nie udało się przywrócić kopii.','l-dmg')}};return r}}

/* ---------- zgoda na grę online, okno graczy ---------- */
const net2=()=>{try{return localStorage.getItem('zr-net2')}catch(e){return null}};
{const _p=p2pPref;p2pPref=v=>{if(v!==undefined)try{localStorage.setItem('zr-net2',v)}catch(e){}return _p(v)}}
if(net2()==='off')P2P.userOff=true;
{const _p=p2pPublic;p2pPublic=function(q){if(q&&net2()!=='pub')return;return _p.apply(this,arguments)}}
function ask12(title,body,btns){let o=$('#ask12');if(o)o.remove();o=document.createElement('div');o.id='ask12';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-labelledby','ask12t');o.innerHTML=`<div class="sheet"><header><h2 id="ask12t">${title}</h2></header><div class="sbody">${body}<div class="acts">${btns.map((b,i)=>`<button class="btn ${i?'':'primary'}" data-i="${i}">${b[0]}</button>`).join('')}</div></div></div>`;
  document.body.appendChild(o);const end=f=>{sfx('ui');o.remove();f&&f()};o.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>end(btns[+b.dataset.i][1]));for(const t of['keydown','keyup','keypress'])o.addEventListener(t,e=>{e.stopPropagation();if(t==='keydown'&&e.key==='Escape')end(btns[btns.length-1][2]||null)});o.querySelector('button').focus({preventScroll:true})}
const PRIV12='Inni widzą twoje imię, pozycję i czat. Wiadomości idą przez trzy publiczne serwery (EMQX, HiveMQ, Mosquitto), które widzą twój adres IP. Nie podawaj prywatnych danych.';
document.addEventListener('click',e=>{const b=e.target&&e.target.closest&&e.target.closest('#tStart,#tLoad,#tLoadW,#tSpecial,#tLoadFile');if(!b||b._ok12)return;
  const go=()=>{b._ok12=true;try{b.click()}finally{b._ok12=false}},stop=()=>{e.preventDefault();e.stopImmediatePropagation()};
  const slot=()=>{if(b.id==='tStart'&&hasSave()){const f=[1,2,3].find(n=>!info12(n));if(f){slot12(f);go();log(`Nowa gra zapisuje się w miejscu ${f}. Poprzednia zostaje na swoim.`,'l-sys');return}
      ask12('Nowa gra nadpisze zapis',`<p>Wszystkie trzy miejsca są zajęte. Nowa gra zastąpi miejsce <b>${SLOT12}</b>: ${esc(lab12(SLOT12))}.</p>`,[['Wróć i wybierz inne',null],[`Nadpisz miejsce ${SLOT12}`,go,null]]);return}go()};
  if(net2()===null&&!MP.room&&!window.claude&&typeof WebSocket==='function'){stop();ask12('Grasz z innymi?',`<p>Możesz chodzić po pustkowiu z innymi graczami albo sam. Zmienisz to w każdej chwili przyciskiem „Gra przez internet”.</p><p class="dim">${PRIV12}</p>`,[['Graj online',()=>{p2pPref('pub');P2P.userOff=false;p2pPublic(true);slot()}],['Graj sam',()=>{p2pPref('off');P2P.userOff=true;slot()}]]);return}
  if(b.id==='tStart'&&hasSave()){stop();slot()}},true);
function people12(){const L=[...MP.peers.values()].filter(r=>!r.other);const row=r=>`<div class="pl12"><i style="background:${r.col}"></i><span>${esc(r.name||'Wędrowiec')}${r.g?` · poz. ${r.lv}`:' · w menu'}</span><button class="btn sm" data-mu="${esc(String(r.peer))}">${N12.mute.has(String(r.peer))?'Włącz czat':'Wycisz'}</button><button class="btn sm" data-bl="${esc(String(r.peer))}">Zablokuj</button></div>`;
  return`<h3 style="margin:16px 0 8px">Gracze</h3>${L.map(row).join('')||'<p class="dim" style="margin:0">Nikogo innego tu teraz nie ma.</p>'}${N12.block.size?`<p class="dim" style="margin:8px 0">Zablokowani: ${[...N12.block.values()].map(esc).join(', ')} <button class="btn sm" data-ub>Odblokuj wszystkich</button></p>`:''}<label class="ch12"><input type="checkbox" data-ch ${N12.nochat?'':'checked'}> Pokazuj czat innych graczy</label><p class="dim" style="margin:6px 0 0;font-size:11.5px">Wyciszenie i blokada działają do końca tej sesji. ${PRIV12}</p>`}
{const _o=p2pOpen;p2pOpen=function(){const r=_o.apply(this,arguments);try{const ov=$('#p2pOv'),bd=ov&&ov.querySelector('.sbody');if(!bd)return r;const c=ov.querySelector('#p2pCodeTxt');if(c)c.textContent='ZR-'+code12(P2P.code);
  if(N12.guest)bd.insertAdjacentHTML('afterbegin','<div class="own12"><p>Grasz w świecie innego gracza. Twój świat czeka w zapisie, a doświadczenie i ekwipunek zachowasz.</p><div class="acts"><button class="btn" data-home>Wróć do swojego świata</button><button class="btn" data-adopt>Przyjmij ten świat na stałe</button></div></div>');
  if(MP.room)bd.insertAdjacentHTML('beforeend',people12());else bd.insertAdjacentHTML('beforeend',`<p class="dim" style="margin:14px 0 0;font-size:11.5px">${PRIV12}</p>`);
  const re=()=>{sfx('ui');p2pOpen();renderOnline()};
  bd.querySelectorAll('[data-mu]').forEach(b=>b.onclick=()=>{const i=b.dataset.mu;N12.mute.has(i)?N12.mute.delete(i):N12.mute.add(i);SAY.delete(i);re()});
  bd.querySelectorAll('[data-bl]').forEach(b=>b.onclick=()=>{const i=b.dataset.bl,q=MP.peers.get(i);N12.block.set(i,q?q.name:'Gracz');SAY.delete(i);P2P.others.delete(i);MP.peers.delete(i);for(const a of actors)if(a.net&&a.net.o===i)netRelease(a);re()});
  const u=bd.querySelector('[data-ub]');if(u)u.onclick=()=>{N12.block.clear();re()};const h=bd.querySelector('[data-ch]');if(h)h.onchange=()=>{N12.nochat=!h.checked;if(N12.nochat)SAY.clear()};
  const hm=bd.querySelector('[data-home]');if(hm)hm.onclick=()=>{if(state.mode!=='explore'||!player.alive){hm.textContent='Najpierw dokończ walkę';return}p2pClose();home12()};
  const ad=bd.querySelector('[data-adopt]');if(ad)ad.onclick=()=>{if(!ad._y){ad._y=1;ad.textContent='Na pewno? Zastąpi twój świat';return}N12.guest=null;N12.adopt=true;log('Ten świat jest teraz twój. Kopię poprzedniego przywrócisz w menu, w części „Zapis gry”.','l-good');re()}}catch(e){console.warn(e)}return r}}
document.head.insertAdjacentHTML('beforeend','<style>#title #tmDesc{display:none}#title .modepick{margin-bottom:6px}#tSl12{display:grid;grid-template-columns:auto minmax(0,1fr);align-items:center;gap:3px 10px;margin:4px 0 8px}#tSl12 .lab{font:600 10px/1 var(--f-mono);letter-spacing:.14em;text-transform:uppercase;color:var(--dim)}#tSl12>div{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;min-width:0}#tSl12>small{grid-column:2;font:400 10px/1.2 var(--f-mono);color:var(--dim);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#tSl12 button{display:flex;gap:5px;align-items:center;padding:3px 6px;min-height:28px;background:#17110c;border:1px solid var(--line-2);border-radius:3px;color:var(--fg);font:500 11px/1 var(--f-mono);cursor:pointer;min-width:0}@media (pointer:coarse){#tSl12 button{min-height:38px}}#tSl12 button b{font:400 14px/1 var(--f-display);color:var(--dim)}#tSl12 button span{min-width:0;flex:1;text-align:left;line-height:1.35;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#tSl12 button i{display:block;font:400 9.5px/1.3 var(--f-mono);color:var(--dim);overflow:hidden;text-overflow:ellipsis}#tSl12 button[aria-pressed=true] i{color:#c8a878}#tSl12 button[aria-pressed=true]{border-color:var(--accent);background:#241a10}#tSl12 button[aria-pressed=true] b{color:var(--accent)}#tSl12 button:focus-visible{outline:2px solid var(--accent);outline-offset:1px}#ask12{position:fixed;inset:0;z-index:90;display:grid;place-items:center;padding:14px;background:rgba(9,7,5,.8)}#ask12 .sheet{width:min(520px,100%);max-height:100%;overflow:auto}#ask12 p{margin:0 0 12px;line-height:1.5}#ask12 .acts{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}.pl12{display:flex;align-items:center;gap:8px;padding:5px 0;border-bottom:1px solid var(--line)}.pl12 i{width:9px;height:9px;border-radius:50%;flex:none}.pl12 span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ch12{display:flex;gap:8px;align-items:center;margin:12px 0 0;cursor:pointer}.own12{border:1px solid var(--accent);border-radius:4px;padding:10px 12px;margin:0 0 14px}.own12 p{margin:0 0 8px}</style>');
