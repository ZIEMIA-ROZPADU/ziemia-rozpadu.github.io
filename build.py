#!/usr/bin/env python3
"""Składa grę i stronę. Wynik trafia do _site/ (tego katalogu nie zapisujemy w repozytorium).

  python3 build.py            numer wersji z pliku WERSJA
  _site/index.html            strona gry (wizytówka, zmiany, komentarze)
  _site/gra/index.html        gra
  _site/wersja.json           stąd gra dowiaduje się o nowej wersji
  _wydanie/ziemia-rozpadu-vN.html   jeden plik do grania bez internetu
"""
import base64, glob, html, json, os, re, shutil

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
wr(s, '_site', 'gra', 'index.html')
shutil.copytree(os.path.join(D, 'zasoby'), os.path.join(D, '_site/gra/assets'))
i = s.index(K); st = s.index('>', s.rfind('<script', 0, i)) + 1
wr(s[st:s.index('</script>', i)], '_wydanie', 'gra.js')          # do sprawdzenia składni

# ---------- jeden plik offline ----------
A = lambda n: os.path.join(D, 'zasoby', n)
tag = re.search(r'<script src="https://cdnjs\.cloudflare\.com/ajax/libs/three\.js/r128/three\.min\.js"[^>]*></script>', s).group(0)
o = s.replace(tag, '<script>' + rd('vendor', 'three.min.js').replace('</script', '<\\/script') + '</script>')
G = ['soldier', 'rpm', 'c_elder', 'c_mech', 'c_onlyballs']; S = ['onlyballs_hum', 'piwnice', 'zrmain']
emb = 'window.__GLB={' + ','.join(f'"{k}":' + json.dumps(open(A(k + '.glb.txt')).read()) for k in G) + '};window.__SND={};'
emb += '(function(){const S={' + ','.join(f'"{k}":"' + base64.b64encode(open(A('s_' + k + '.mp3'), 'rb').read()).decode() + '"' for k in S) + '};for(const k in S){const b=atob(S[k]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);window.__SND[k]=u.buffer}})();window.__ASSET_P=Promise.resolve();window.__ASSET_OK=1;'
m = re.search(r'<script>\(function\(\)\{window\.__GLB=\{\};window\.__SND=\{\};.*?\}\)\(\);</script>', o, re.S)
o = o[:m.start()] + '<script>' + emb + '</script>' + o[m.end():]
wr(o, '_wydanie', f'ziemia-rozpadu-v{VER}.html')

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
wr(pg, '_site', 'index.html')
shutil.copytree(os.path.join(D, 'strona/img'), os.path.join(D, '_site/img'))
print(f'wersja {VER}: gra {len(s)//1024} KB, offline {len(o)//1024//1024} MB, forum: {"tak" if FORUM else "nie"}, komentarze: {"tak" if com else "nie"}')
