/* ================= v120: DROŻEJ W SKLEPIE, MNIEJ ŁUPU =================
   GOSP20: kup — mnożnik cen u handlarzy (Lugol kosztuje jak dawniej, bo bez niego nie da się wyjść na dwór),
           sprz — mnożnik zapłaty za sprzedane rzeczy, sr — śruby z wrogów, am — naboje z wrogów, brak — szansa, że zwykła rzecz nie wypadnie.
   Rzeczy z zadań, notatki, gadżety i cały łup bossów wypadają zawsze. */
const GOSP20={kup:1.5,sprz:.6,sr:.6,am:.7,brak:.4};
function cenaKup20(id){return id==='lugol'?1:GOSP20.kup}
{const _l=lootFor;lootFor=function(t){const L=_l.apply(this,arguments);try{if(!t||t.boss||t.miniBoss||t.nem||t.giant||t.lava)return L;return L.filter(e=>{const it=ITEMS[e.id];if(!it)return true;if(e.id==='sruby'){e.qty=Math.max(1,Math.round(e.qty*GOSP20.sr));return true}if(it.type==='ammo'){e.qty=Math.max(1,Math.round(e.qty*GOSP20.am));return true}
  return it.unique||e.id==='ogon'||!['weapon','armor','use','throw','mat','junk'].includes(it.type)||Math.random()>=GOSP20.brak})}catch(e){return L}}}
