"""Uruchamia złożoną grę w przeglądarce. Błąd skryptu albo brak startu zatrzymuje publikację."""
import functools, http.server, os, sys, threading
from playwright.sync_api import sync_playwright
D = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), '_site')
T = os.path.join(os.path.dirname(D), 'vendor/three.min.js')      # test nie zależy od CDN
PORTFELE = ['bc1qrq4qhmk9ypg2dd0hctyp5lzjltn6u8d2jdeh3v', '0x9a48Cb3c0F57c7AC5c82A695Ff7729c2a46c822e']  # zmienia je tylko autor gry
NOWSZA = '{"wersja":"999","strona":"https://ziemia-rozpadu.github.io/","gra":"https://ziemia-rozpadu.github.io/gra/","forum":null,"zmiany":["Próbna zmiana numer jeden, dość długa, żeby zajęła dwie linijki tekstu."]}'
def licznik(r):
    # test nie nabija prawdziwego licznika; z adresu innego niż strona gry gra ma tylko czytać
    if '/hit/' in r.request.url: err.append('licznik: dodanie wejścia spoza strony gry')
    r.fulfill(body='{"value":1234}', content_type='application/json', headers={'Access-Control-Allow-Origin': '*'})
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=D)); threading.Thread(target=srv.serve_forever, daemon=True).start()
U = f'http://127.0.0.1:{srv.server_port}/'; err = []
MAPA = r'''(()=>{const o=[],at=d=>{const a=actors.find(a=>a.dlg===d);return a||{x:NaN,y:NaN}},zy=at('zyga'),wo=at('stWojt');
  // dawna mapa stoi co do pola tam, gdzie zawsze
  let h=5381;for(let y=0;y<128;y++)for(let x=0;x<94;x++){if(y>14&&y<33&&x<5)continue;const w=walls[idx(x,y)];h=(h*33^(w?w.h+w.t.length:0))>>>0}if(h!==2410996240)o.push('zmienił się układ dawnej mapy '+h);
  // wszędzie da się dojść pieszo
  const droga=(n,a,b,c,d)=>{if(!findPath(a,b,c,d,{adj:true,max:99999}))o.push('nie ma dojścia: '+n)};
  droga('skłot',2,26,zy.x,zy.y);droga('Psia Dziura',2,26,-90,6);droga('stawy',2,52,wo.x,wo.y);droga('las',2,96,34,140);droga('leśniczówka',-9,104,-96,111);droga('Promień',80,25,97,21);
  if(!passable(97,21)||!props[idx(97,20)]||!props[idx(97,20)].wrota)o.push('brak wrót Promienia');
  for(const k of['tr8','tr9'])if(!LORE_BY[k].at)o.push('brak przystanku '+k);
  // stary zapis (siatka 100×128) po wczytaniu ma wszystko na swoich miejscach
  const D=serialize(),k0=Object.keys(D.C).find(k=>xOf(+k)>=0&&yOf(+k)<128),stare=i=>yOf(+i)*100+xOf(+i),S=JSON.parse(JSON.stringify(D));delete S.map;delete S.cz;S.C={[stare(k0)]:{items:[{id:'konserwa',qty:9}]}};S.D=[];S.E='0'.repeat(2630)+'1'+'0'.repeat(10169);S.P.x=30;S.P.y=25;S.Q.skl={v:1,boss:1,gang:1,zyga:2};S.A=S.A.slice(0,60);
  applySave(S);if(player.x!==30||player.y!==25)o.push('zapis: pozycja');if((containers[k0].items[0]||{}).qty!==9)o.push('zapis: skrzynie');if(!explored[idx(30,26)])o.push('zapis: odkryty teren');if(actors.some(a=>a.group==='nafta'&&a.alive))o.push('zapis: Nafciarz wrócił');
  // czas gry jedzie w zapisie; stary zapis zaczyna od zera
  if(CZ.s!==0||!CZ.od)o.push('czas gry: stary zapis');CZ.s=3725;const Z=serialize();CZ.s=0;applySave(Z);if(CZ.s!==3725||czas15(CZ.s)!=='1 h 02 min')o.push('czas gry: zapis');
  return o})()'''
def mapa(b):
    tst = os.path.join(D, 'gra', '_test.html'); html = open(os.path.join(D, 'gra', 'index.html'), encoding='utf8').read()
    open(tst, 'w', encoding='utf8').write(html.replace('function boot(data){', 'window.__E=s=>eval(s);function boot(data){', 1))
    try:
        c = b.new_context(bypass_csp=True, viewport={'width': 1000, 'height': 700}); c.add_init_script("localStorage.setItem('zr-net2','off')"); g = c.new_page()
        g.route('**/three.min.js', lambda r: r.fulfill(path=T, content_type='text/javascript', headers={'Access-Control-Allow-Origin': '*'}))
        g.route('**/wersja.json*', lambda r: r.abort()); g.route('**://abacus.jasoncameron.dev/**', licznik); g.set_default_timeout(120000); g.goto(U + 'gra/_test.html', wait_until='domcontentloaded', timeout=120000); g.wait_for_function('typeof window.__E==="function"'); g.wait_for_timeout(4000)
        g.fill('#nameIn', 'Test'); g.click('#tStart'); g.wait_for_function('document.querySelector("#title").hidden'); g.wait_for_timeout(2500)
        err.extend('mapa: ' + q for q in g.evaluate('s=>__E(s)', MAPA)); c.close()
    finally: os.remove(tst)
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
    for vp in ({'width': 1280, 'height': 800}, {'width': 844, 'height': 390}):
        g = b.new_context(viewport=vp).new_page(); g.route('**/three.min.js', lambda r: r.fulfill(path=T, content_type='text/javascript', headers={'Access-Control-Allow-Origin': '*'})); g.on('pageerror', lambda e: err.append(str(e)[:400])); g.on('console', lambda m: err.append('ochrona strony: ' + m.text[:300]) if 'Content Security Policy' in m.text and 'wss://' not in m.text else None)
        # udajemy, że wyszła nowsza wersja: karteczka o niej nie może zasłonić przycisków (a test nie zależy od żywej strony)
        g.route('**/wersja.json*', lambda r: r.fulfill(body=NOWSZA, content_type='application/json', headers={'Access-Control-Allow-Origin': '*'}))
        g.route('**://abacus.jasoncameron.dev/**', licznik)
        g.goto(U + 'gra/'); g.wait_for_selector('#tStart'); g.wait_for_timeout(5000)
        g.click('#tDon'); a = g.eval_on_selector_all('.don5 textarea', 'e=>e.map(t=>t.value)'); g.click('#modal [data-close]')
        if a != PORTFELE: err.append('zmienione adresy do wpłat')
        g.fill('#nameIn', 'Test'); g.click('#tStart'); g.click('#ask12 [data-i="1"]'); g.wait_for_timeout(6000)
        if '1234' not in g.evaluate("document.querySelector('#tLicz').textContent.replace(/\\s/g,'')"): err.append('brak licznika wejść')
        if not g.query_selector('#nowa4'): err.append('brak karteczki o nowej wersji')
        if not g.evaluate("document.querySelector('#title').hidden"): err.append(f'gra nie wystartowała {vp}')
        g.context.close()
    mapa(b)                                                     # dopiero po zamknięciu poprzednich gier: maszyna testowa jest wolna
    g = b.new_page(); g.on('pageerror', lambda e: err.append('strona: ' + str(e)[:400])); g.goto(U)
    if not g.query_selector('a[href="gra/"]'): err.append('strona: brak przycisku gry')
    # czy prawdziwy licznik odpowiada przez ochronę strony (osobny klucz próbny; brak odpowiedzi nie zatrzymuje publikacji)
    g = b.new_page(); g.route('**/wersja.json*', lambda r: r.abort()); g.goto(U + 'gra/', wait_until='domcontentloaded')
    print('Licznik Abacus:', g.evaluate("fetch('https://abacus.jasoncameron.dev/hit/ziemia-rozpadu-test/proba',{signal:AbortSignal.timeout(15000)}).then(async r=>r.status+' '+await r.text()).catch(e=>'brak odpowiedzi: '+e)"))
    b.close()
print('Błędy:\n' + '\n'.join(err) if err else 'Gra i strona działają.'); sys.exit(bool(err))
