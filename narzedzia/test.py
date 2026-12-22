"""Uruchamia złożoną grę w przeglądarce. Błąd skryptu albo brak startu zatrzymuje publikację."""
import functools, http.server, os, sys, threading
from playwright.sync_api import sync_playwright
D = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), '_site')
T = os.path.join(os.path.dirname(D), 'vendor/three.min.js')      # test nie zależy od CDN
PORTFELE = ['bc1qrq4qhmk9ypg2dd0hctyp5lzjltn6u8d2jdeh3v', '0x9a48Cb3c0F57c7AC5c82A695Ff7729c2a46c822e']  # zmienia je tylko autor gry
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=D)); threading.Thread(target=srv.serve_forever, daemon=True).start()
U = f'http://127.0.0.1:{srv.server_port}/'; err = []
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
    for vp in ({'width': 1280, 'height': 800}, {'width': 844, 'height': 390}):
        g = b.new_context(viewport=vp).new_page(); g.route('**/three.min.js', lambda r: r.fulfill(path=T, content_type='text/javascript', headers={'Access-Control-Allow-Origin': '*'})); g.on('pageerror', lambda e: err.append(str(e)[:400])); g.on('console', lambda m: err.append('ochrona strony: ' + m.text[:300]) if 'Content Security Policy' in m.text and 'wss://' not in m.text else None)
        g.goto(U + 'gra/'); g.wait_for_selector('#tStart'); g.wait_for_timeout(5000)
        g.click('#tDon'); a = g.eval_on_selector_all('.don5 textarea', 'e=>e.map(t=>t.value)'); g.click('#modal [data-close]')
        if a != PORTFELE: err.append('zmienione adresy do wpłat')
        g.fill('#nameIn', 'Test'); g.click('#tStart'); g.click('#ask12 [data-i="1"]'); g.wait_for_timeout(6000)
        if not g.evaluate("document.querySelector('#title').hidden"): err.append(f'gra nie wystartowała {vp}')
        g.context.close()
    g = b.new_page(); g.on('pageerror', lambda e: err.append('strona: ' + str(e)[:400])); g.goto(U)
    if not g.query_selector('a[href="gra/"]'): err.append('strona: brak przycisku gry')
    b.close()
print('Błędy:\n' + '\n'.join(err) if err else 'Gra i strona działają.'); sys.exit(bool(err))
