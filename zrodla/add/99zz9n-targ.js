/* ================= v121: STRAGAN MIETKA PRZODEM DO TORÓW =================
   Stragan z odmianą v=21 stoi odwrócony: ladą do torów, a tyłem (z szyldem) do baru. Mietek i jego następcy stoją przed ladą, między nią a torami, na polu mp(14,21), i nie odchodzą,
   więc nie zasłania ich ściana baru. W starszych zapisach stał w przejściu za straganem: targ121() przestawia go na nowe miejsce, a zawartość skrzynek z pola straganu przenosi do skrzynek obok. */
{const _b=buildProp;buildProp=function(p){const g=_b.apply(this,arguments);if(g&&p&&p.type==='stall'&&p.v===21){
  const m=new THREE.MeshStandardMaterial({roughness:.9,map:canvasTex(256,96,c=>{c.fillStyle='#5a4630';c.fillRect(0,0,256,96);for(let k=0;k<4;k++){c.fillStyle=['#6b5438','#5f4a31','#735a3c','#644e34'][k];c.fillRect(0,k*24+1,256,22)}
    c.fillStyle='#e8d9b0';c.font='700 46px "Saira Stencil One","Arial Black",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('ZŁOM',128,34);c.font='700 25px "Arial Narrow",Arial,sans-serif';c.fillText('SKUP I SPRZEDAŻ',128,72)})});
  const t=new THREE.Mesh(new THREE.PlaneGeometry(1.28,.5),m);t.position.set(0,.6,-.4);t.rotation.y=Math.PI;t.castShadow=false;g.add(t);g.rotation.y+=Math.PI}return g}}
function targ121(){const N=mp(14,21),S=idx(29,39),K=idx(28,39);if(containers[S]&&walls[S]==null&&props[S]&&props[S].type==='stall'){containers[K]=containers[S];delete containers[S]}
  for(const a of actors){if(a.kind!=='npc'||a.gone||!a.alive||a.journey||a.follower)continue;const s=a.look==='trader'&&!a.dyn||a.skN;
  if(s){if(bazW(a.x,a.y)||a.home&&bazW(a.home.x,a.home.y)){a.wander=false;a.x=a.px=N.x;a.y=a.py=N.y;a.path=[];a.home={x:N.x,y:N.y}}}
  else if(a.x===N.x&&a.y===N.y&&a.home){a.x=a.px=a.home.x;a.y=a.py=a.home.y;a.path=[]}}}
{const _n=newGame;newGame=function(){const r=_n.apply(this,arguments);try{if(g2Surf())targ121()}catch(e){console.warn('targ',e)}return r}}
{const _s=skStaw;skStaw=function(){const a=_s.apply(this,arguments);if(a)a.wander=false;return a}}
{const _a=applySave;applySave=function(){const r=_a.apply(this,arguments);try{if(g2Surf()&&mpLayer()===0)targ121()}catch(e){console.warn('targ',e)}return r}}
