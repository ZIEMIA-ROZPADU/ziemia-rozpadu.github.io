/* ================= v121: DUŻE NAPISY OSTRZEGAWCZE =================
   Wygląd .doomBanner (showBigBanner, showDoomBanner): czerwona farba z szablonu na ciemnej tabliczce z pasami, starta jak wszystko w Zajezdni.
   Przetarcia farby to maska z canvasa (--farba21), rysowana raz przy starcie. Odmiany .ufo i .al4 mają ten sam krój, tylko zieloną farbę. */
{const c=document.createElement('canvas');c.width=420;c.height=140;const x=c.getContext('2d'),R=mulberry32(2059);x.fillStyle='#000';x.fillRect(0,0,420,140);x.globalCompositeOperation='destination-out';
 for(let i=0;i<620;i++){x.globalAlpha=.2+R()*.5;x.beginPath();x.arc(R()*420,R()*140,.3+R()*R()*1.7,0,7);x.fill()}                     // odpryski
 for(let i=0;i<46;i++){x.globalAlpha=.18+R()*.4;x.lineWidth=.4+R()*1.1;const a=R()*420,b=R()*140,d=12+R()*46;x.beginPath();x.moveTo(a,b);x.lineTo(a+d,b-d*(.12+R()*.2));x.stroke()}      // rysy
 for(let i=0;i<9;i++){const a=R()*420,b=R()*140,r=14+R()*26,g=x.createRadialGradient(a,b,0,a,b,r);g.addColorStop(0,'rgba(0,0,0,.2)');g.addColorStop(1,'rgba(0,0,0,0)');x.globalAlpha=1;x.fillStyle=g;x.fillRect(a-r,b-r,r*2,r*2)}      // wytarte plamy
 document.documentElement.style.setProperty('--farba21',`url(${c.toDataURL('image/png')})`)}
document.head.insertAdjacentHTML('beforeend',`<style>
#view .doomBanner{--fa:#e23a20;--pa:#b52a16;box-sizing:border-box;width:max-content;max-width:min(94%,980px);padding:17px 46px 15px;background:linear-gradient(90deg,transparent,rgba(13,8,5,.82) 13%,rgba(13,8,5,.82) 87%,transparent);animation:napis21 4.2s ease-out forwards}
#view .doomBanner::before,#view .doomBanner::after{content:"";position:absolute;left:0;right:0;height:5px;background:repeating-linear-gradient(-45deg,var(--pa) 0 9px,#17100b 9px 18px);-webkit-mask-image:linear-gradient(90deg,transparent,#000 16%,#000 84%,transparent);mask-image:linear-gradient(90deg,transparent,#000 16%,#000 84%,transparent)}
#view .doomBanner::before{top:0}#view .doomBanner::after{bottom:0}
#view .doomBanner b,#view .doomBanner.ufo b,#view .doomBanner.al4 b{font:400 clamp(25px,4.6vw,54px)/1.06 var(--f-display)!important;letter-spacing:.045em;color:var(--fa);text-shadow:none;text-wrap:balance;-webkit-mask:var(--farba21) 0 0/420px 140px;mask:var(--farba21) 0 0/420px 140px}
#view .doomBanner span,#view .doomBanner.ufo span{margin-top:7px;font:600 clamp(11px,1.1vw,13px)/1.35 var(--f-mono);letter-spacing:.12em;color:#e2c9a4;text-shadow:0 1px 2px #000;text-wrap:balance}
#view .doomBanner.ufo{--fa:#86cf62;--pa:#4f8a3a}#view .doomBanner.al4{--fa:#b4d492;--pa:#6f8f52}#view .doomBanner.al4 b{font-size:clamp(22px,3.8vw,42px)!important}
@keyframes napis21{0%{opacity:0;transform:translate(-50%,-50%) scale(1.16)}5%{opacity:1;transform:translate(-50%,-50%) scale(.985)}8%{transform:translate(-50%,-50%) scale(1)}86%{opacity:1;transform:translate(-50%,-50%) scale(1)}100%{opacity:0;transform:translate(-50%,-50%) scale(1)}}
@media(max-width:620px){#view .doomBanner{width:100%;max-width:100%;padding:14px 22px 12px}}@media(max-height:480px){#view .doomBanner b{font-size:clamp(22px,4vw,34px)!important}#view .doomBanner{padding-top:12px;padding-bottom:11px}}
@media(prefers-reduced-motion:reduce){#view .doomBanner{animation-name:napis21r}}@keyframes napis21r{0%,100%{opacity:0;transform:translate(-50%,-50%)}8%,86%{opacity:1;transform:translate(-50%,-50%)}}
</style>`);
