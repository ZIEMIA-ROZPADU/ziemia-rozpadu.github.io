/* ================= v121: KTO JEST KIM W ZAPISIE =================
   Dawniej zapis rozpoznawał postacie po numerze na liście. Lista się przesuwała (Fikoł nie trafia do zapisu, a po wyjściu z podziemi
   towarzysz ląduje na jej końcu), więc po wczytaniu postacie dostawały cudze miejsca, grupy i rolę towarzysza.
   Teraz każda postać ze zbudowanego świata ma stały podpis a.sid (rodzaj | imię | grupa albo rozmowa | który z kolei), a zapis trzyma go w polu k.
   Zapisy bez podpisów dopasowuje dopasuj121(): układa obie listy obok siebie tak, żeby zgadzały się grupy i okolice. Kto nie pasuje, wraca do siebie. */
{const _b=buildWorld;buildWorld=function(){const r=_b.apply(this,arguments);const n={};for(const a of actors){if(a===player||a.dyn)continue;const k=[a.type,a.name,a.dlg||a.group||''].join('|');n[k]=(n[k]|0)+1;a.sid=hs(k).toString(36)+'_'+n[k];a.gr0=a.group||''}return r}}
function dopasuj121(L,q0){const W=actors.filter(a=>a!==player&&!a.dyn&&a.sid),o=new Array(L.length).fill(null);
  if(L.some(s=>s&&typeof s.k==='string')){const M=new Map(W.map(a=>[a.sid,a]));L.forEach((s,i)=>{const a=s&&M.get(s.k);if(a){o[i]=a;M.delete(s.k)}});return o}
  const T=[];L.forEach((s,i)=>{if(s&&!s.follower)T.push(i)});const n=T.length,m=W.length,S=[new Float32Array(m+1)],K=[new Uint8Array(m+1)];
  // zgodność wpisu z postacią: grupa, punkty akcji, odległość od domu
  const pkt=(s,a)=>{const g=s.group||'',h=a.home||a,d=Math.max(Math.abs(s.x-h.x),Math.abs(s.y-h.y));return(g===a.gr0?(g?4:1.5):g&&a.gr0?-6:-2)+(s.maxAp==null||s.maxAp===a.maxAp?.5:-2)+(s.hp>a.maxHp*1.6?-2:0)+(d<=7?4:d<=18?1.5:a.kind==='npc'?0:-3)};
  for(let j=1;j<=m;j++)K[0][j]=2;
  for(let i=1;i<=n;i++){S.push(new Float32Array(m+1));K.push(new Uint8Array(m+1));S[i][0]=-i;K[i][0]=1;const s=L[T[i-1]];for(let j=1;j<=m;j++){const a=S[i-1][j-1]+pkt(s,W[j-1]),b=S[i-1][j]-1,c=S[i][j-1]-1;if(a>=b&&a>=c){S[i][j]=a}else if(b>=c){S[i][j]=b;K[i][j]=1}else{S[i][j]=c;K[i][j]=2}}}
  const wz=new Set();let i=n,j=m;while(i>0||j>0){const k=K[i][j];if(i>0&&j>0&&k===0){if(pkt(L[T[i-1]],W[j-1])>0){o[T[i-1]]=W[j-1];wz.add(W[j-1])}i--;j--}else if(k===1&&i>0)i--;else j--}
  // towarzysze: ten, kogo zabrakło na liście, a kto w ogóle umie iść za graczem
  L.forEach((s,q)=>{if(!s||!s.follower)return;const C=W.filter(a=>![...o].includes(a)||wz.has(a)&&a.type==='kruk'&&(q0||{}).kruk===1&&!o.some((z,e)=>z===a&&L[e].follower)),u=q0||{},I=a=>a.type==='kruk'?(u.kruk===1?3:0):a.type==='wierzba'?(u.wierzba===1?3:0):a.dlg==='onlyballs'?2:a.dlg==='profesor'&&u.prof===2?1:0,R=C.filter(a=>I(a)).sort((a,b)=>(b.maxAp===s.maxAp)-(a.maxAp===s.maxAp)||I(b)-I(a)),a=R[0];if(a){const z=o.indexOf(a);if(z>=0)o[z]=null;o[q]=a;wz.add(a)}});return o}
