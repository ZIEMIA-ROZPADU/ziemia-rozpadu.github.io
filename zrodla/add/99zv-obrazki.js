/* ===== 99zv: obrazki przedmiotów (od v118) =====
   Każdy przedmiot ma gotowy obrazek w zrodla/ikony/<id>.webp (80 px na kratkę, przezroczyste tło). build.py wkłada je tutaj w miejsce IKO.
   Rysunki powstają w narzedzia/ikony/rysunki.py, a światło, rdzę, brud i zużycie liczy narzedzia/ikony/silnik.py. Zapis: python3 narzedzia/ikony/zrob.py
   Rozmiar w kratkach nadal ustala IK[id] w 99zd-ikony.js. Rysunek SVG stamtąd jest zapasem, gdy przedmiot nie ma obrazka albo przeglądarka go nie otworzy. */
const IKO=@@IKONY@@;
const obr18=id=>Object.prototype.hasOwnProperty.call(IKO,id);
{const _u=ikUrl;ikUrl=function(id){return obr18(id)?'data:image/webp;base64,'+IKO[id]:_u.apply(this,arguments)};
/* bardzo stara przeglądarka bez WebP: wracamy do rysunków SVG */
const t=new Image();t.onerror=()=>{ikUrl=_u;IM18.clear()};t.src='data:image/webp;base64,UklGRhoAAABXRUJQVlA4TA0AAAAvAAAAEAcQERGIiP4HAA==';}
document.head.insertAdjacentHTML('beforeend',`<style>
.plimg{width:96px;height:96px}.plit img,.pdslot img{filter:drop-shadow(0 2px 3px rgba(0,0,0,.65))}
@media (max-width:640px){.plimg{width:64px;height:64px}}
@media (max-height:520px) and (min-width:641px){.plimg{width:56px;height:56px}}
</style>`);
