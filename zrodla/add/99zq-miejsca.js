/* ================= 117: POSTAĆ ZAWSZE NA WOLNYM POLU =================
   Po starcie, wczytaniu gry i każdym przejściu (właz, schody, wyjście z podziemi) postać staje na wolnym polu,
   a kamera 3D przenosi się razem z nią. Gdyby mimo to utknęła w rzeczy albo w ścianie, gra sama odsuwa ją obok. */
/* woda się nie liczy: w stawie gracz pływa */
const zajete18=(x,y)=>{const i=idx(x,y),p=props[i];return!!(walls[i]||p&&p.block)||FP.on&&F3.active&&!!F3.carBoxes&&carBlocked(x,y,.2)};
function wolne18(){if(!player||!player.alive||!inb(player.x,player.y))return false;const st=()=>{if(FP.on){FP.x=player.px;FP.y=player.py;FP.lastTile=-1;F3.vx=F3.vy=0}};
  if(!zajete18(player.x,player.y)){st();return false}
  let s=null;for(let r=1;r<=9&&!s;r++)for(let dy=-r;dy<=r&&!s;dy++)for(let dx=-r;dx<=r&&!s;dx++){const x=player.x+dx,y=player.y+dy;if(Math.max(Math.abs(dx),Math.abs(dy))===r&&inb(x,y)&&passable(x,y,player)&&!zajete18(x,y))s={x,y}}
  if(!s)return false;player.path=[];player.stepping=false;player.x=player.px=s.x;player.y=player.py=s.y;st();computeFOV();snapCam();return true}
{const po=f=>function(){const x=player&&player.x,y=player&&player.y,p=player,r=f.apply(this,arguments);try{if(player&&(player!==p||player.x!==x||player.y!==y))wolne18()}catch(e){console.warn('miejsce',e)}return r};
  newGame=po(newGame);applySave=po(applySave);dunEnter=po(dunEnter);dunExit=po(dunExit);dunGoto=po(dunGoto);rkEnter=po(rkEnter);rkExit=po(rkExit);bxExit=po(bxExit);kolExit=po(kolExit)}
/* ratunek: ktoś stoi dłużej w zablokowanym polu (np. stary zapis) */
{let ile=0;setInterval(()=>{try{if(!player||state.mode==='title'||!player.alive||player.stepping||player.path.length||busy||!inb(player.x,player.y)||!zajete18(player.x,player.y)||FP.on&&!fpBlocked(FP.x,FP.y)){ile=0;return}if(++ile>=2){ile=0;wolne18()}}catch(e){}},700)}
