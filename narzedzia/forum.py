"""Sprawdza, czy w repozytorium włączono forum (Discussions) i czy działa wtyczka komentarzy giscus.
Wypisuje zmienne dla build.py. Gdy czegoś brakuje, strona składa się bez tej części."""
import json, os, sys, urllib.parse, urllib.request
R = os.environ['GITHUB_REPOSITORY']
def get(u, h=None):
    with urllib.request.urlopen(urllib.request.Request(u, headers=h or {}), timeout=20) as r: return json.load(r)
try:
    if get(f'https://api.github.com/repos/{R}', {'Authorization': 'Bearer ' + os.environ['GH_TOKEN']}).get('has_discussions'):
        print(f'FORUM_URL=https://github.com/{R}/discussions')
        try:
            j = get('https://giscus.app/api/discussions/categories?repo=' + urllib.parse.quote(R, safe=''), {'User-Agent': 'ziemia-rozpadu'})
            c = {q['name']: q['id'] for q in j['categories']}; n = 'General' if 'General' in c else next(iter(c))
            if all(ch not in j['repositoryId'] + n + c[n] for ch in '\n"<>'):
                print(f'GISCUS_REPO_ID={j["repositoryId"]}\nGISCUS_CATEGORY={n}\nGISCUS_CATEGORY_ID={c[n]}')
        except Exception as e: print('Komentarze na stronie wyłączone:', e, file=sys.stderr)
    else: print('Forum (Discussions) jest wyłączone.', file=sys.stderr)
except Exception as e: print('Nie udało się sprawdzić forum:', e, file=sys.stderr)
