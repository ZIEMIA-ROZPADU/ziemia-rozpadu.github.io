#!/usr/bin/env python3
"""Składa grę i stronę. Wynik trafia do _site/ (tego katalogu nie zapisujemy w repozytorium).

  python3 build.py            numer wersji z pliku WERSJA
  _site/index.html            strona gry (wizytówka, zmiany, komentarze)
  _site/gra/index.html        gra
  _site/wersja.json           stąd gra dowiaduje się o nowej wersji
  _wydanie/ziemia-rozpadu-vN.html   jeden plik do grania bez internetu
"""
import base64, glob, hashlib, html, json, os, re, shutil

D = os.path.dirname(os.path.abspath(__file__))
rd = lambda *p: open(os.path.join(D, *p), encoding='utf-8').read()
def wr(t, *p):
    f = os.path.join(D, *p); os.makedirs(os.path.dirname(f), exist_ok=True); open(f, 'w', encoding='utf-8').write(t)

VER = rd('WERSJA').strip()
assert VER.isdigit(), 'WERSJA musi być liczbą'
REPO = os.environ.get('GITHUB_REPOSITORY') or 'ZIEMIA-ROZPADU/ziemia-rozpadu.github.io'
OWN, NAME = REPO.split('/')
SITE = f'https://{OWN.lower()}.github.io/' + ('' if NAME.lower() == OWN.lower() + '.github.io' else NAME + '/')
FORUM = os.environ.get('FORUM_URL', '')          # puste, dopóki forum nie jest włączone
GISCUS = {k: os.environ.get('GISCUS_' + k, '') for k in ('REPO_ID', 'CATEGORY', 'CATEGORY_ID')}

# ---------- czcionki i ochrona strony ----------
UR = {'latin': 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD',
      'latin-ext': 'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+1E00-1E9F,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113'}
def fonts(w):
    o = ''
    for name, f, ws in (('IBM Plex Mono', 'ibm-plex-mono', w), ('Saira Stencil One', 'saira-stencil-one', (400,))):
        for q in ws:
            for z in ('latin-ext', 'latin'):
                d = base64.b64encode(open(os.path.join(D, f'vendor/fonts/{f}-{z}-{q}-normal.woff2'), 'rb').read()).decode()
                o += f"@font-face{{font-family:'{name}';font-weight:{q};font-display:swap;src:url(data:font/woff2;base64,{d}) format('woff2');unicode-range:{UR[z]}}}"
    return f'<style>{o}</style>'
GF = re.compile(r'<link rel="preconnect" href="https://fonts[^>]*>\s*|<link (?:rel="stylesheet" )?href="https://fonts\.googleapis[^>]*>')
def own_fonts(t, w):
    n = len(GF.findall(t)); assert n >= 2, 'brak odwołań do czcionek'
    t = GF.sub('', t); assert 'fonts.g' not in t, 'zostało odwołanie do obcych czcionek'
    return t
def csp(t, w, net='', gis=''):
    '''Przeglądarka uruchomi tylko skrypty złożone tutaj (po skrócie treści); wstrzyknięty HTML niczego nie wykona.'''
    h = {"'sha256-" + base64.b64encode(hashlib.sha256(x.encode()).digest()).decode() + "'" for x in re.findall(r'<script(?![^>]*\bsrc=)[^>]*>(.*?)</script>', t, re.S)}
    p = ("default-src 'none'; script-src 'self' 'unsafe-eval' " + gis + ' '.join(sorted(h)) + "; style-src 'unsafe-inline' " + gis + "; frame-src " + (gis or "'none'") + "; font-src data:; img-src 'self' data: blob:; media-src 'self' data: blob:; "
         f"connect-src 'self' data: blob: {net}; worker-src blob:; base-uri 'none'; form-action 'none'; object-src 'none'")
    i = t.index('<head>') + 6 if '<head>' in t else t.index('<meta')
    m = re.compile(r'<meta charset=[^>]*>').search(t); i = m.end() if m else i
    return t[:i] + f'<meta http-equiv="Content-Security-Policy" content="{p}"><meta name="referrer" content="no-referrer">' + fonts(w) + t[i:]
NET = 'wss://broker.emqx.io:8084 wss://broker.hivemq.com:8884 wss://test.mosquitto.org:8081 https://abacus.jasoncameron.dev ' + SITE

for d in ('_site', '_wydanie'):
    shutil.rmtree(os.path.join(D, d), ignore_errors=True)

# ---------- gra ----------
s = rd('zrodla', 'baza.html')
K = 'function boot(data){'
assert s.count(K) == 1
s = s.replace(K, ''.join(open(f, encoding='utf-8').read() + '\n' for f in sorted(glob.glob(os.path.join(D, 'zrodla/add/*.js')))) + K)
for a, b in json.loads(rd('zrodla', 'zmiany.json')):
    assert a in s, ('brak fragmentu do podmiany', a[:80]); s = s.replace(a, b)
s = s.replace('@@VER@@', VER).replace('@@SITE@@', SITE)
IKO = {os.path.basename(f)[:-5]: base64.b64encode(open(f, 'rb').read()).decode() for f in sorted(glob.glob(os.path.join(D, 'zrodla/ikony/*.webp')))}
assert s.count('@@IKONY@@') == 1; s = s.replace('@@IKONY@@', json.dumps(IKO, separators=(',', ':')))     # obrazki przedmiotów (99zv-obrazki.js)
s = s.replace('@@QKEYS@@', json.dumps(sorted(set(re.findall(r'\bQ\.([A-Za-z_]\w*)', s)))))   # pola stanu zadań, które wolno przyjąć z sieci
s = own_fonts(s, (400, 500, 600))
CDN = '<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>'; assert s.count(CDN) == 1
wr(csp(s.replace(CDN, '<script src="three.min.js"></script>'), (400, 500, 600), NET), '_site', 'gra', 'index.html')
shutil.copy(os.path.join(D, 'vendor/three.min.js'), os.path.join(D, '_site/gra/three.min.js'))
SRI = 'sha512-' + base64.b64encode(hashlib.sha512(open(os.path.join(D, 'vendor/three.min.js'), 'rb').read()).digest()).decode()
i = s.index('<title>')     # wersja do artefaktu Claude: ma własną ochronę strony, więc bez naszej
OPIS = '<meta name="claude:search" content="Postapokaliptyczne RPG akcji po polsku, w duchu dawnych Falloutów. Widok izometryczny z góry albo tryb 3D z pierwszej osoby. Trzy akty, walka w czasie rzeczywistym lub turowa, plecak w kratkę, handel, rozbudowa osady, bossowie i gra przez internet.">'
wr(s[:i] + fonts((400, 500, 600)) + s[i:].replace('</title>', '</title>' + OPIS, 1).replace(CDN, CDN.replace('></script>', f' integrity="{SRI}" crossorigin="anonymous"></script>')), '_wydanie', 'artefakt', 'index.html')
shutil.copytree(os.path.join(D, 'zasoby'), os.path.join(D, '_site/gra/assets'))
i = s.index(K); st = s.index('>', s.rfind('<script', 0, i)) + 1
wr(s[st:s.index('</script>', i)], '_wydanie', 'gra.js')          # do sprawdzenia składni

# ---------- jeden plik offline ----------
A = lambda n: os.path.join(D, 'zasoby', n)
tag = re.search(r'<script src="https://cdnjs\.cloudflare\.com/ajax/libs/three\.js/r128/three\.min\.js"[^>]*></script>', s).group(0)
o = s.replace(tag, '<script>' + rd('vendor', 'three.min.js').replace('</script', '<\\/script') + '</script>')
G = ['soldier', 'rpm', 'c_elder', 'c_mech', 'c_onlyballs']; S = ['onlyballs_hum', 'piwnice', 'zrmain']
T = ['ziemia', 'trawa', 'asfalt', 'skala', 'cegla', 'deski', 'rdza', 'kora', 'beton']
emb = 'window.__GLB={' + ','.join(f'"{k}":' + json.dumps(open(A(k + '.glb.txt')).read()) for k in G) + '};window.__SND={};'
b64 = lambda n: base64.b64encode(open(A(n), 'rb').read()).decode()
emb += ('window.__TEX={};(function(){const D=(S,O)=>{for(const k in S){const b=atob(S[k]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);O[k]=u.buffer}};'
        'D(' + json.dumps({k: b64(f's_{k}.mp3') for k in S}) + ',window.__SND);D(' + json.dumps({k: b64(f't_{k}.jpg') for k in T}) + ',window.__TEX)})();window.__TEX_P=window.__ASSET_P=Promise.resolve();window.__ASSET_OK=1;')
m = re.search(r'<script>\(function\(\)\{window\.__GLB=\{\};window\.__SND=\{\};.*?\}\)\(\);</script>', o, re.S)
o = o[:m.start()] + '<script>' + emb + '</script>' + o[m.end():]
wr(csp(o, (400, 500, 600), NET), '_wydanie', f'ziemia-rozpadu-v{VER}.html')

# ---------- lista zmian ----------
parts = re.split(r'^## +', rd('ZMIANY.md'), flags=re.M)[1:]
log = []
for p in parts:
    head, *body = p.strip().split('\n')
    n = re.match(r'(\d+)\s*[·—-]*\s*(.*)', head)
    log.append({'v': n.group(1), 't': n.group(2).strip(), 'z': [q[2:].strip() for q in body if q.startswith('- ')], 'md': '\n'.join(body).strip()})
assert log and log[0]['v'] == VER, f'ZMIANY.md musi zaczynać się od wersji {VER}'
wr(log[0]['md'] + f'\n\n**Graj:** {SITE}gra/\n\nBez internetu: pobierz plik `ziemia-rozpadu-v{VER}.html` poniżej i otwórz go w przeglądarce.\n', '_wydanie', 'opis.md')
wr(json.dumps({'wersja': VER, 'strona': SITE, 'gra': SITE + 'gra/', 'forum': FORUM, 'zmiany': [re.sub(r'[*`]', '', z) for z in log[0]['z']]}, ensure_ascii=False, indent=1), '_site', 'wersja.json')

# ---------- strona ----------
md = lambda t: re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', html.escape(t, quote=False))
def entry(q, first):
    return f'<details{" open" if first else ""}><summary><b>{q["v"]}</b><span>{md(q["t"])}</span></summary><ul>' + ''.join(f'<li>{md(z)}</li>' for z in q['z']) + '</ul></details>'
if FORUM and GISCUS['REPO_ID']:
    com = f'<script src="https://giscus.app/client.js" data-repo="{REPO}" data-repo-id="{GISCUS["REPO_ID"]}" data-category="{GISCUS["CATEGORY"]}" data-category-id="{GISCUS["CATEGORY_ID"]}" data-mapping="specific" data-term="Komentarze do gry" data-strict="1" data-reactions-enabled="1" data-emit-metadata="0" data-input-position="top" data-theme="dark_dimmed" data-lang="pl" data-loading="lazy" crossorigin="anonymous" async></script>'
else:
    com = ''
if FORUM:
    forum = f'<p>Pomysły, pytania i chwalenie się wynikami. Do pisania potrzebne jest darmowe konto GitHub, czytać może każdy.</p><p class="row"><a class="b" href="{FORUM}">Wejdź na forum</a><a class="b ghost" href="https://github.com/{REPO}/issues/new?template=blad.yml">Zgłoś błąd</a></p>'
else:
    forum = f'<p>Forum ruszy niedługo. Błędy możesz zgłaszać już teraz. Potrzebne jest darmowe konto GitHub.</p><p class="row"><a class="b" href="https://github.com/{REPO}/issues/new?template=blad.yml">Zgłoś błąd</a></p>'
pg = rd('strona', 'index.html')
for a, b in {'WERSJA': VER, 'TYTUL_WERSJI': md(log[0]['t']), 'ZMIANY': ''.join(entry(q, k == 0) for k, q in enumerate(log)), 'FORUM': forum, 'KOMENTARZE': com,
             'REPO': REPO, 'SITE': SITE, 'POBIERZ': f'https://github.com/{REPO}/releases/latest/download/ziemia-rozpadu-v{VER}.html'}.items():
    pg = pg.replace('{{' + a + '}}', b)
assert '{{' not in pg
wr(csp(own_fonts(pg, (400, 600)), (400, 600), '', 'https://giscus.app ' if com else ''), '_site', 'index.html')
shutil.copytree(os.path.join(D, 'strona/img'), os.path.join(D, '_site/img'))
print(f'wersja {VER}: gra {len(s)//1024} KB, offline {len(o)//1024//1024} MB, forum: {"tak" if FORUM else "nie"}, komentarze: {"tak" if com else "nie"}')
