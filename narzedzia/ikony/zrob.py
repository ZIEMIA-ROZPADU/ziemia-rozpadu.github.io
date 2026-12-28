"""Rysuje przedmioty z rysunki.py i zapisuje je w zrodla/ikony/<id>.webp (te pliki wbudowuje w grę build.py).

  python3 narzedzia/ikony/zrob.py                      wszystkie
  python3 narzedzia/ikony/zrob.py noz,kbk              tylko wybrane
  python3 narzedzia/ikony/zrob.py podglad plik.png [noz,kbk] [powiększenie]   arkusz do obejrzenia, niczego nie zapisuje w grze

Potrzebne: pip install numpy opencv-python-headless cairosvg oraz czcionki Anton i Liberation Sans Narrow.
Własny obrazek zamiast rysunku: wrzuć plik zrodla/ikony/<id>.webp i dopisz id do RECZNE, żeby skrypt go nie nadpisał."""
import sys, os, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from multiprocessing import Pool
from silnik import *
from rysunki2 import I      # rysunki2 dopisuje i poprawia to, co jest w rysunki.py
PX = 80                     # piksele na kratkę w gotowym obrazku
JAKOSC = 84
RECZNE = set('glany butyWoj butyKute trampki butyOC rnButy kalosze walonki trepy smarobiegi marcin_buty'.split())   # buty ze zdjęć: buty_foto.py
CEL = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'zrodla', 'ikony')
def jeden(i):
    w, h, L_, o = I[i]; return i, w, h, zmniejsz(licz(i, w, h, L_, o.get('exp', 1)), w * PX, h * PX)
def arkusz(R_, plik, Wd=1700, k=1.0):
    x = y = 8; rh = 0; poz = []
    for i, w, h, im in R_:
        a, b = int(w * PX * k), int(h * PX * k)
        if x + a + 8 > Wd: x = 8; y += rh + 22; rh = 0
        poz.append((x, y, a, b)); x += a + 8; rh = max(rh, b)
    can = np.zeros((y + rh + 24, Wd, 3), f32) + np.array([.09, .067, .047], f32)
    for (i, w, h, im), (x, y, a, b) in zip(R_, poz):
        if k != 1: im = cv2.resize(im, (a, b), interpolation=cv2.INTER_AREA if k < 1 else cv2.INTER_CUBIC)
        tlo = np.array([.20, .155, .11], f32) * np.linspace(1, .45, b)[:, None, None]; al = np.clip(im[..., 3:], 0, 1)
        can[y:y + b, x:x + a] = tlo * (1 - al) + im[..., :3] * al
    can = np.ascontiguousarray((np.clip(can, 0, 1) * 255).astype(np.uint8)[..., ::-1])
    for (i, w, h, im), (x, y, a, b) in zip(R_, poz):
        cv2.rectangle(can, (x, y), (x + a - 1, y + b - 1), (56, 82, 107), 1)
        cv2.putText(can, i, (x, y + b + 12), cv2.FONT_HERSHEY_SIMPLEX, .36, (165, 190, 205), 1, cv2.LINE_AA)
    cv2.imwrite(plik, can)
if __name__ == '__main__':
    t = time.time(); pod = len(sys.argv) > 2 and sys.argv[1] == 'podglad'; w = sys.argv[3 if pod else 1:]; L_ = w[0].split(',') if w else list(I)
    with Pool() as p: R_ = p.map(jeden, L_, chunksize=2)
    if pod: arkusz(R_, sys.argv[2], k=float(w[1]) if len(w) > 1 else 1.0)
    else:
        os.makedirs(CEL, exist_ok=True); n = 0
        for i, kw, kh, im in R_:
            if i in RECZNE: continue
            b = cv2.imencode('.webp', (np.clip(im, 0, 1) * 255 + .5).astype(np.uint8)[..., [2, 1, 0, 3]], [cv2.IMWRITE_WEBP_QUALITY, JAKOSC])[1].tobytes(); n += len(b)
            open(os.path.join(CEL, i + '.webp'), 'wb').write(b)
        print('razem', n // 1024, 'KB')
    print(len(R_), 'przedmiotów,', round(time.time() - t, 1), 's')
