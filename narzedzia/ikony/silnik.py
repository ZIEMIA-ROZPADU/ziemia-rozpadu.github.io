"""Silnik ikon Ziemi Rozpadu: z prostych kształtów i materiałów liczy obrazek ze światłem, rdzą, brudem i zużyciem.
Jednostka = 1/32 kratki plecaka. Każdy kształt ma maskę (SVG), wypukłość (b) i materiał. Kolejność rysowania = kolejność na liście.
Rysunki: rysunki.py. Uruchamianie: python3 narzedzia/ikony/zrob.py"""
import math, zlib
import numpy as np, cv2, cairosvg

SS = 6                      # piksele robocze na jednostkę
f32 = np.float32
rng0 = np.random.default_rng(1186)
TN = 1536

def _siatka(sx, sy, seed):
    r = np.random.default_rng(seed)
    a = r.random((max(2, int(TN / sy)), max(2, int(TN / sx)))).astype(f32)
    a = np.concatenate([a, a[:1]], 0); a = np.concatenate([a, a[:, :1]], 1)
    return cv2.resize(a, (TN, TN), interpolation=cv2.INTER_CUBIC)

def _fbm(s, okt, seed, ax=1.0):
    o = np.zeros((TN, TN), f32); w = 1; t = 0
    for k in range(okt):
        o += w * _siatka(s * ax / 2 ** k, s / 2 ** k, seed + k); t += w; w *= .55
    o /= t; m, d = o.mean(), o.std(); return np.clip((o - m) / (d * 5) + .5, 0, 1)

def ss(a, b, v):
    t = np.clip((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)

class Sz:                   # szumy wspólne dla wszystkich ikon
    drobny = _fbm(2.2 * SS / 6 * 3, 3, 1)
    sredni = _fbm(3.2 * SS, 4, 11)
    duzy = _fbm(9 * SS, 5, 21)
    ziarno = rng0.random((TN, TN)).astype(f32)
    sloje = _fbm(1.1 * SS, 3, 31, 16)
    szczot = _fbm(.42 * SS, 2, 41, 40)
    zmarszczki = 1 - np.abs(_fbm(3.4 * SS, 4, 51) * 2 - 1)
    spek = 1 - np.abs(_fbm(1.5 * SS, 3, 61) * 2 - 1)
_rysy = np.zeros((TN, TN), np.uint8)
for _ in range(1500):
    x, y = rng0.integers(0, TN, 2); a = rng0.normal(.25, .5); l = rng0.integers(10, 120)
    cv2.line(_rysy, (int(x), int(y)), (int(x + math.cos(a) * l), int(y + math.sin(a) * l)), int(rng0.integers(60, 255)), 1, cv2.LINE_AA)
Sz.rysy = _rysy.astype(f32) / 255

def szum(tab, w, h, sx, sy, kat=0):
    if kat:
        n = int(math.hypot(w, h)) + 4
        t = np.take(np.take(tab, np.arange(sy, sy + n), 0, mode='wrap'), np.arange(sx, sx + n), 1, mode='wrap')
        M = cv2.getRotationMatrix2D((n / 2, n / 2), -kat, 1); M[0, 2] += w / 2 - n / 2; M[1, 2] += h / 2 - n / 2
        return cv2.warpAffine(t, M, (w, h), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
    return np.take(np.take(tab, np.arange(sy, sy + h), 0, mode='wrap'), np.arange(sx, sx + w), 1, mode='wrap')

def hexc(c):
    c = c.lstrip('#'); c = ''.join(q * 2 for q in c) if len(c) == 3 else c
    return (np.array([int(c[i:i + 2], 16) for i in (0, 2, 4)], f32) / 255) ** 2.2
def mix(a, b, t): return a + (b - a) * (t[..., None] if isinstance(t, np.ndarray) and t.ndim == 2 else t)

RDZA1, RDZA2, BRUD = hexc('#331a0d'), hexc('#7d3f17'), hexc('#2a2018')

def material(n, w, h, d, o, rs):
    """zwraca (kolor, metal, szorstkość, wypukłość faktury) dla prostokąta w×h; d = odległość od krawędzi kształtu"""
    X, Y = int(rs.integers(0, TN)), int(rs.integers(0, TN))
    N = lambda t, k=0: szum(getattr(Sz, t), w, h, X, Y, k)
    k = o.get('k'); kat = o.get('kat', 0); zuz = o.get('zuz', 1.0); rdza = o.get('rdza', None)
    dr, sr, du, zi = N('drobny'), N('sredni'), N('duzy'), N('ziarno')
    met = np.zeros((h, w), f32); sz = np.full((h, w), .7, f32); bp = np.zeros((h, w), f32)
    def kol(a, b, t): return mix(np.broadcast_to(hexc(a), (h, w, 3)).astype(f32), hexc(b), t)
    def rdzewiej(c, ile):
        nonlocal met, sz, bp
        if ile <= 0: return c
        q = du * .55 + sr * .45 + .10 * np.exp(-d * 1.1)
        m = ss(.74 - ile * .42, .86 - ile * .36, q); r = mix(np.broadcast_to(RDZA1, c.shape), RDZA2, ss(.3, .75, dr * .6 + sr * .4))
        met = met * (1 - m * .9); sz = sz + (.92 - sz) * m; bp = bp + m * ((dr - .5) * .16 + (zi - .5) * .05); return mix(c, r, m * .95)
    if n in ('stal', 'ciemna', 'zelazo', 'alu', 'chrom', 'mosiadz', 'miedz', 'zloto'):
        P = dict(stal=('#8b8d8a', '#b9bab4', .34, .22), ciemna=('#34363a', '#4c4f52', .40, .12), zelazo=('#4b4744', '#6d6862', .58, .42), alu=('#a5a8a6', '#cdcfca', .38, .04),
                 chrom=('#b8bcc0', '#e4e6e6', .16, .06), mosiadz=('#8a6426', '#c8993e', .36, 0), miedz=('#7c4226', '#b8683c', .40, 0), zloto=('#a8782a', '#e6b752', .26, 0))[n]
        c = kol(k or P[0], o.get('k2') or P[1], sr * .55 + N('szczot', kat) * .45); met[:] = 1; sz[:] = P[2]; sz += (sr - .5) * .22
        bp += (N('szczot', kat) - .5) * .05 + (dr - .5) * .02
        ry = N('rysy', kat); c = c * (1 + ry * .55 * zuz)[..., None]; bp -= ry * .05 * zuz
        e = np.exp(-d * 2.4) * ss(.35, .7, dr); c = mix(c, np.minimum(c * 1.9 + .06, 1), e * .55 * zuz)
        if n in ('mosiadz', 'miedz'): p = ss(.55, .8, du); c = mix(c, hexc('#3f3a22' if n == 'mosiadz' else '#2f3a2c'), p * .6); sz += p * .25
        c = rdzewiej(c, P[3] if rdza is None else rdza)
    elif n == 'farba':       # malowana blacha: odpryski na krawędziach, pod spodem rdza
        c0 = hexc(k or '#7a7a5a'); c = np.broadcast_to(c0, (h, w, 3)) * (1 + (sr - .5) * .34 + (du - .5) * .3)[..., None]; sz[:] = .46 + (dr - .5) * .2
        bl = ss(.5, .85, du); c = mix(c, c.mean(2, keepdims=True) * 1.1, bl * .28)
        q = sr * .55 + dr * .25 + du * .2 + .30 * np.exp(-d * 1.3); pr = .80 - .13 * zuz; m = ss(pr, pr + .035, q)
        ob = ss(pr - .05, pr, q) * (1 - m); g = mix(np.broadcast_to(RDZA1, c.shape), RDZA2, ss(.35, .7, dr)); st = np.broadcast_to(hexc('#77736c'), c.shape)
        c = mix(c, c * .55, ob * .7); c = mix(c, mix(g, st, ss(.55, .75, zi * .3 + sr * .7) * .55), m); met = m * .45; sz = sz + m * .3; bp += -m * .10 + (dr - .5) * .02
        ry = N('rysy', kat); c = mix(c, hexc('#b8b0a0'), ry * .22 * zuz); bp -= ry * .03
        z = ss(.62, .86, N('szczot', 90) * .5 + du * .5); c = mix(c, RDZA2 * .8, z * .28 * min(1, zuz))
    elif n == 'drewno':
        sl = N('sloje', kat); f = N('szczot', kat); c = kol(k or '#4a2a14', o.get('k2') or '#875628', np.clip(sl * .85 + f * .25 - .05, 0, 1)); c = c * (1 - ss(.62, .8, 1 - sl)[..., None] * .5)
        sz[:] = .56; bp += (sl - .5) * .10 + (f - .5) * .04; c = c * (.86 + .3 * du)[..., None]
        c = mix(c, hexc('#2a170b'), ss(.62, .85, du) * .5 * zuz); e = np.exp(-d * 1.6) * ss(.45, .75, sr); c = mix(c, hexc('#c0915c'), e * .5 * zuz); ry = N('rysy', kat); c = c * (1 - ry * .35)[..., None]; bp -= ry * .05
    elif n == 'skora':
        z = N('spek'); zm = N('zmarszczki'); c = kol(k or '#3d2213', o.get('k2') or '#6e4124', sr * .7 + du * .3); sz[:] = .56 + (dr - .5) * .15
        bp += (z - .5) * .05 + (zm - .75) * .22 * o.get('fald', 1); c = c * (1 - ss(.86, .98, zm) * .4 * o.get('pek', 1))[..., None]; e = np.exp(-d * 1.1) * ss(.35, .75, sr); c = mix(c, np.minimum(c * 2.1 + .03, 1), e * .55 * zuz)
        q = ss(.6, .8, du); c = mix(c, np.minimum(c * 1.7 + .02, 1), q * .22 * zuz)
    elif n in ('plotno', 'brezent', 'wata'):
        yy, xx = np.mgrid[0:h, 0:w].astype(f32); s = (1.1 if n == 'brezent' else .8) * SS / 6 * 3.1; tk = .5 + .25 * (np.sin(xx * 2 * math.pi / s) * np.sign(np.sin(yy * math.pi / s)) + np.sin(yy * 2 * math.pi / s) * .8)
        c = np.broadcast_to(hexc(k or '#8a7f66'), (h, w, 3)) * (.86 + (sr - .5) * .35 + (tk - .5) * .20 + (zi - .5) * .06)[..., None]; sz[:] = .95; f = o.get('fald', 1)
        bp += (tk - .5) * .05 + (N('zmarszczki') - .75) * .30 * f + (du - .5) * 1.6 * f
        c = mix(c, BRUD * 1.5, ss(.56, .82, du) * .45 * zuz); c = mix(c, hexc('#3a2a1c'), ss(.64, .8, sr) * .22 * zuz)
        if n == 'wata': bp += (sr - .5) * .8 + (dr - .5) * .3
    elif n == 'guma':
        c = kol(k or '#17171a', o.get('k2') or '#2b2a2a', sr); sz[:] = .62 + (dr - .5) * .1; bp += (dr - .5) * .02; c = mix(c, hexc('#6a5c48'), ss(.6, .9, du) * .28 * zuz); c = mix(c, np.minimum(c * 2 + .02, 1), np.exp(-d * 2) * ss(.4, .7, sr) * .35)
    elif n == 'plastik':
        c = np.broadcast_to(hexc(k or '#444'), (h, w, 3)) * (.92 + (sr - .5) * .25)[..., None]; sz[:] = .34 + (dr - .5) * .15; ry = N('rysy', kat); c = mix(c, np.minimum(c * 1.6 + .08, 1), ry * .3 * zuz); sz += ry * .3; bp -= ry * .03
        c = mix(c, BRUD * 1.6, ss(.6, .85, du) * .4 * zuz); c = mix(c, np.minimum(c * 1.5 + .04, 1), np.exp(-d * 2.2) * ss(.4, .7, dr) * .4)
    elif n == 'papier':
        c = np.broadcast_to(hexc(k or '#c9b88f'), (h, w, 3)) * (.95 + (dr - .5) * .10 + (du - .5) * .25)[..., None]; sz[:] = .92; bp += (sr - .5) * .10 + (N('zmarszczki') - .75) * .18 * o.get('fald', 1)
        pl = ss(.60, .72, du) * (1 - ss(.72, .80, du)) + ss(.72, .9, du) * .5; c = mix(c, hexc('#6a451f'), pl * .5 * zuz); c = mix(c, hexc('#5a3a1c'), np.exp(-d * .9) * (.35 + .4 * sr) * .8 * zuz)
    elif n == 'szklo':
        c = np.broadcast_to(hexc(k or '#7a9a90'), (h, w, 3)) * (.9 + (du - .5) * .3)[..., None]; sz[:] = .08; c = mix(c, hexc('#8a7a60'), ss(.62, .9, du) * .35 * zuz)
    elif n in ('kamien', 'ruda', 'wegiel', 'siarka'):
        P = dict(kamien=('#4c4842', '#7a746a', .85), ruda=('#4a2616', '#8c4a26', .8), wegiel=('#0e0e10', '#26262a', .42), siarka=('#8a6a10', '#dcb834', .6))[n]
        c = kol(k or P[0], o.get('k2') or P[1], sr * .6 + dr * .4); sz[:] = P[2]; bp += (sr - .5) * .55 + (dr - .5) * .25 - (1 - N('zmarszczki')) * .5
    elif n == 'skorka':      # skóra ludzka i zwierzęca
        c = kol(k or '#a8765a', o.get('k2') or '#c99a78', sr); sz[:] = .6; bp += (N('spek') - .5) * .06; c = mix(c, hexc('#7a3a2a'), ss(.55, .85, du) * .35)
    elif n == 'kosc':
        c = kol(k or '#a89a7c', o.get('k2') or '#d8ccae', sr); sz[:] = .5; bp += (dr - .5) * .06; c = mix(c, hexc('#5a4426'), ss(.55, .85, du) * .4)
    elif n == 'emalia':      # czysta powierzchnia bez brudu (ekrany, szkła optyczne)
        c = np.broadcast_to(hexc(k or '#fff'), (h, w, 3)) * (.96 + (sr - .5) * .1)[..., None]; sz[:] = o.get('sz', .25)
    elif n == 'futro':       # sierść i kożuch: kosmyki w kierunku kat
        f = N('szczot', kat); g_ = N('szczot', kat + 24); q = f * .6 + g_ * .4; kl = N('sredni'); c = kol(k or '#4a3420', o.get('k2') or '#a88a5c', np.clip(q * 1.5 - .3 + (kl - .5) * .5, 0, 1)); sz[:] = .9
        bp += (q - .5) * 1.0 + (kl - .5) * 1.5; c = mix(c, BRUD * 1.4, ss(.6, .9, du) * .35 * zuz)
    elif n == 'dzianina':    # oczka swetra: rzędy jodełki
        yy, xx = np.mgrid[0:h, 0:w].astype(f32); a_ = math.radians(o.get('obr', 0)); X_ = xx * math.cos(a_) + yy * math.sin(a_); Y_ = yy * math.cos(a_) - xx * math.sin(a_); s = o.get('oczko', 1.9) * SS
        fx = np.abs((X_ / s) % 1 - .5) * 2; v = np.abs(((Y_ / s * 1.25 + fx * .75) % 1) - .5) * 2; q = np.clip((1 - v) * 1.4, 0, 1) * np.clip(1.25 - np.abs(fx - .5) * 1.5, .2, 1) * np.clip(fx * 4, .25, 1)
        c = kol(k or '#6a5a44', o.get('k2') or '#a8967a', np.clip(q * .8 + (sr - .5) * .5 + .05, 0, 1)); c = c * (.62 + .5 * q)[..., None]; sz[:] = .95; bp += (q - .5) * .42 + (du - .5) * 1.6 * o.get('fald', 1) + (dr - .5) * .08; c = mix(c, BRUD * 1.5, ss(.58, .85, du) * .4 * zuz)
    else: raise KeyError(n)
    if 'sz' in o: sz[:] = o['sz']
    return c.astype(f32), np.clip(met, 0, 1), np.clip(sz, .05, 1), bp * o.get('fakt', 1)

def maska(svg, W, H, tr=''):
    s = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W*SS}" height="{H*SS}"><g transform="{tr}" fill="#fff" stroke="none">{svg}</g></svg>'
    p = cairosvg.svg2png(bytestring=s.encode(), output_width=W * SS, output_height=H * SS)
    return cv2.imdecode(np.frombuffer(p, np.uint8), cv2.IMREAD_UNCHANGED)[..., 3].astype(f32) / 255

def przesun(a, dx, dy):
    return cv2.warpAffine(a, np.float32([[1, 0, dx], [0, 1, dy]]), (a.shape[1], a.shape[0]))
def rozm(a, s): return cv2.GaussianBlur(a, (0, 0), max(.3, s)) if s > 0 else a

def splaszcz(L, tr='', o0=None):
    for q in L:
        if q is None: continue
        if isinstance(q, (list, tuple)): yield from splaszcz(q, tr, o0)
        elif q['t'] == 'g': yield from splaszcz(q['L'], (tr + ' ' + q['tr']).strip(), {**(o0 or {}), **q.get('o', {})})
        else: yield {**q, 'tr': tr, 'o': {**(o0 or {}), **q['o']}}

def licz(idn, kw, kh, L, ekspozycja=1.0):
    W, H = kw * 32, kh * 32; w, h = W * SS, H * SS
    rs = np.random.default_rng(zlib.crc32(idn.encode()))
    A = np.zeros((h, w), f32); Z = np.zeros((h, w), f32); K = np.zeros((h, w, 3), f32); M = np.zeros((h, w), f32); S = np.full((h, w), .8, f32); cien = np.ones((h, w), f32); E = np.zeros((h, w, 3), f32); SZK = np.zeros((h, w), f32); EA = np.zeros((h, w), f32)
    for q in splaszcz(L):
        o = q['o']; t = q['t']; m = maska(q['svg'], W, H, q['tr'])
        if m.max() < .02: continue
        ys, xs = np.where(m > .01); pad = 3 * SS; y0, y1, x0, x1 = max(0, ys.min() - pad), min(h, ys.max() + pad), max(0, xs.min() - pad), min(w, xs.max() + pad)
        s = np.s_[y0:y1, x0:x1]; m = m[s]; hh, ww = m.shape
        if 'strzep' in o:    # poszarpany, włochaty brzeg
            q_ = o['strzep']; n_ = szum(Sz.szczot, ww, hh, int(rs.integers(0, TN)), int(rs.integers(0, TN)), o.get('kat', 60)) * .7 + szum(Sz.drobny, ww, hh, 5, 9) * .3
            m = np.clip((rozm(m, .55 * q_ * SS) + (n_ - .5) * .95 - .5) * 3 + .5, 0, 1) * (rozm(m, q_ * SS) > .02)
        if t == 'ksztalt':
            d = cv2.distanceTransform((m > .5).astype(np.uint8), cv2.DIST_L2, 5).astype(f32) / SS; mx = max(.2, float(d.max())); r = min(o.get('b', 2.0), mx)
            u = np.clip(d / r, 0, 1); pr = np.sqrt(np.clip(1 - (1 - u) ** 2, 0, 1)) * r * o.get('wyp', 1)
            pr = rozm(pr, r * .16 * SS) if r > .8 else rozm(pr, .12 * SS)
            if o.get('cyl'):   # walec: przekrój okrągły w poprzek osi ('v' oś pionowa, 'h' pozioma)
                mm_ = (m > .5) if o['cyl'] == 'v' else (m > .5).T; n_ = mm_.shape[1]; ix = np.arange(n_)[None]; le = np.where(mm_.any(1), mm_.argmax(1), 0)[:, None]; pe = np.where(mm_.any(1), n_ - 1 - mm_[:, ::-1].argmax(1), 1)[:, None]
                sr_ = (le + pe) / 2; po_ = np.maximum(1, (pe - le) / 2 + .5); pw = np.sqrt(np.clip(1 - ((ix - sr_) / po_) ** 2, 0, 1)) * po_ / SS * mm_; pw = rozm(pw.astype(f32) if o['cyl'] == 'v' else pw.T.astype(f32), .25 * SS); pr = pw * o.get('wyp', 1) * (1 - .8 * (1 - np.clip(d / .7, 0, 1)) ** 2); r = min(r, 3)
            pod = A[s] * m; zl = 0.
            if pod.sum() > .03 * m.sum(): zl = float((Z[s] * pod).sum() / pod.sum())
            lift = o.get('z', .5); baza = zl + lift
            c, me, sr, bp = material(q['m'], ww, hh, d, o, rs)
            jas = o.get('jas', 1); c = np.clip(c * jas, 0, 1)
            if o.get('cien', 1) and A[s].max() > 0:
                g = min(2.4, .45 + max(0, lift) * .7 + r * .28); ci = rozm(przesun(m, g * .55 * SS, g * .85 * SS), g * .42 * SS); cien[s] *= 1 - np.clip(ci - m * .4, 0, 1) * .62 * o.get('cien', 1)
            a = o.get('a', 1); mm = m * a; mm3 = mm[..., None]
            if q['m'] == 'szklo':
                ga = o.get('a', .55); K[s] = np.where(A[s][..., None] > .3, K[s] * (1 - m[..., None] * ga) + c * m[..., None] * ga, K[s] * (1 - m[..., None]) + c * .55 * m[..., None]); mm = m; SZK[s] = np.maximum(SZK[s] * (1 - m), m)
                Z[s] = Z[s] * (1 - m) + (baza + pr + bp) * m; S[s] = S[s] * (1 - m) + sr * m; M[s] = M[s] * (1 - m); A[s] = np.maximum(A[s], m * o.get('kr', .82)); cien[s] = np.maximum(cien[s], m * .8); continue
            K[s] = K[s] * (1 - mm3) + c * mm3; M[s] = M[s] * (1 - mm) + me * mm; S[s] = S[s] * (1 - mm) + sr * mm; Z[s] = Z[s] * (1 - m) + (baza + pr + bp) * m
            cien[s] = cien[s] * (1 - mm) + mm; A[s] = 1 - (1 - A[s]) * (1 - mm); SZK[s] *= 1 - m; E[s] *= 1 - mm3
            if 'sw' in o: E[s] += hexc(o['sw'])[None, None] * (mm * o.get('ile', 1))[..., None]
        elif t == 'row':     # rowek (g>0) albo wypukła linia (g<0)
            g = o.get('g', .5); mb = rozm(m, o.get('roz', .12) * SS) * A[s]; Z[s] -= mb * g; K[s] *= (1 - mb * min(.75, abs(g) * o.get('c', .8)) * (1 if g > 0 else 0))[..., None]
            if g > 0: S[s] = np.maximum(S[s], mb * .8)
        elif t == 'farba':   # napis, pasek, plama: sam kolor na powierzchni
            n1 = szum(Sz.sredni, ww, hh, int(rs.integers(0, TN)), int(rs.integers(0, TN))); n2 = szum(Sz.drobny, ww, hh, int(rs.integers(0, TN)), int(rs.integers(0, TN))); zu = o.get('zuz', 1)
            if 'roz' in o: m = rozm(m, o['roz'] * SS) * (A[s] > .5)
            a = m * o.get('a', .92) * (1 - ss(.70 - .10 * zu, .80 - .08 * zu, n1 * .6 + n2 * .4) * min(1, zu)) * np.minimum(1, A[s] * 1.02); K[s] = mix(K[s], hexc(q['m']), a); M[s] *= 1 - a * .9; S[s] = S[s] + (o.get('sz', .6) - S[s]) * a * .8
            if 'sw' in o: E[s] += hexc(o['sw'])[None, None] * (a * o.get('ile', 1))[..., None]
        elif t == 'blask':
            g = hexc(q['m']); a = m * o.get('ile', .8); E[s] += g[None, None] * a[..., None]; EA[s] = np.maximum(EA[s], a * o.get('poza', 1))
        elif t == 'dziura':  # otwór: głęboko, ciemno
            mb = rozm(m, .1 * SS) * A[s]; Z[s] -= mb * o.get('g', 1.6); K[s] *= (1 - mb * .86)[..., None]; M[s] *= 1 - mb; S[s] = S[s] + (.95 - S[s]) * mb
        elif t == 'wytnij':
            A[s] *= 1 - m; K[s] *= (1 - m)[..., None]
    # ---- światło ----
    Zg = rozm(Z * np.minimum(1, A * 1.2), .10 * SS); gx = cv2.Sobel(Zg, cv2.CV_32F, 1, 0, ksize=3) / 8 * SS; gy = cv2.Sobel(Zg, cv2.CV_32F, 0, 1, ksize=3) / 8 * SS
    gx = np.clip(gx, -3.2, 3.2); gy = np.clip(gy, -3.2, 3.2); nz = 1 / np.sqrt(1 + gx * gx + gy * gy); nx, ny = -gx * nz, -gy * nz
    def dot(a, b, c): q = math.sqrt(a * a + b * b + c * c); return nx * a / q + ny * b / q + nz * c / q
    kl = np.clip(dot(-.48, -.72, .62), 0, 1); wy = np.clip(dot(.8, .35, .35), 0, 1); amb = .36 - ny * .17
    ao = np.ones_like(Z)
    for s_, k_ in ((.8, .55), (2.4, .20)): ao *= np.clip(1 - np.maximum(0, rozm(Zg, s_ * SS) - Zg) * k_ / (.6 + s_ * .35), .25, 1)
    ao = ao * .85 + .15; swia = kl[..., None] * np.array([1.62, 1.47, 1.22], f32) + wy[..., None] * np.array([.17, .22, .30], f32) + amb[..., None] * np.array([.80, .84, .90], f32)
    zac = (cien * ao)[..., None]; dyf = K * (1 - M[..., None] * .82) * swia * zac
    hv = np.array([-.48, -.72, .62 + 1.06]); hv = hv / np.linalg.norm(hv); nh = np.clip(nx * hv[0] + ny * hv[1] + nz * hv[2], 0, 1); po = 2 / np.maximum(S, .06) ** 3; bl = nh ** np.clip(po, 1, 900) * np.clip(.10 / np.maximum(S, .08) ** 1.35, .03, 3.4)
    ry = 2 * nz * ny; rx = 2 * nz * nx; ot = .30 + 1.25 * ss(-.10, -.80, ry + rx * .35) + .42 * np.exp(-((ry - .22 + rx * .2) / .15) ** 2) - .24 * ss(.05, .75, ry) + .30 * ss(.50, .95, rx) * ss(-.3, .5, ry)
    otc = ot[..., None] * np.array([1.02, 1.0, .96], f32); me = M[..., None]
    lus = K * me * otc * zac * (1.25 - S[..., None] * .45) * 1.25; sp = bl[..., None] * (mix(np.full_like(K, .20), K * 1.15 + .08, M)) * np.array([1.25, 1.16, 1.0], f32) * (cien * ao)[..., None]
    kolor = dyf + lus + sp
    rant = ss(.30, .95, nx * .62 + ny * .62) + .55 * ss(.45, 1, -nx * .75 - ny * .45); kolor = kolor + (rant * ao)[..., None] * (np.array([.045, .050, .058], f32) + K * .12)   # światło na krawędzi: czarne rzeczy nie giną na ciemnym tle
    if SZK.max() > 0:
        fr = ss(.35, 1, 1 - nz); kolor = kolor + (SZK * (fr * .55 + bl * .5))[..., None] * np.array([.75, .85, .9], f32); A = np.maximum(A, SZK * np.clip(fr * .5 + bl, 0, 1))
    kolor = kolor * ekspozycja
    # brud w zagłębieniach i na dole, krzywa tonalna, lekkie przygaszenie barw
    kolor = kolor * (1 - (1 - ao)[..., None] * np.array([.10, .18, .28], f32)); kolor += E * (A if A.max() > 0 else 1)[..., None]
    kolor = kolor * (1 + .22 * kolor) / (1 + kolor * .72) * 1.34; lum = (kolor @ np.array([.30, .59, .11], f32))[..., None]; kolor = lum + (kolor - lum) * .94; kolor = kolor * (.62 + .42 * ss(0, .32, lum))
    yg = np.linspace(1.08, .84, h, dtype=f32)[:, None, None]; kolor = kolor * yg
    kolor = np.clip(kolor, 0, 1) ** (1 / 2.2)
    # ciemny kontur, żeby rzecz odcinała się od kratki
    al = np.clip(A, 0, 1); ob = np.clip(rozm(cv2.dilate(al, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (int(1.5 * SS) | 1,) * 2)), .28 * SS), 0, 1) * .86; a2 = al + ob * (1 - al); kr = np.array([.035, .025, .018], f32)
    out = (kolor * al[..., None] + kr * (ob * (1 - al))[..., None]) / np.maximum(a2, 1e-4)[..., None]
    if EA.max() > 0:         # poświata poza przedmiotem
        gz = E / np.maximum(E.max(2, keepdims=True), 1e-4); gz = np.clip(gz, 0, 1) ** (1 / 2.2); ga = np.clip(EA, 0, 1) * (1 - al); a3 = a2 + ga * (1 - a2); out = (out * a2[..., None] + gz * (ga * (1 - a2))[..., None]) / np.maximum(a3, 1e-4)[..., None]; a2 = a3
    return np.dstack([np.clip(out, 0, 1), np.clip(a2, 0, 1)])

def zmniejsz(im, w, h):
    a = im[..., 3:4]; p = cv2.resize(np.dstack([im[..., :3] * a, a]), (w, h), interpolation=cv2.INTER_AREA); al = p[..., 3:4]; c = p[..., :3] / np.maximum(al, 1e-4)
    g = cv2.GaussianBlur(c, (0, 0), .8); c = np.clip(c + (c - g) * .55, 0, 1); return np.dstack([c, al])

# ---------- język rysunków ----------
def _k(t_, svg_, m_='', **o): return dict(t=t_, svg=svg_, m=m_, o=o)
def R(x, y, w, h, m, r=1, **o): return _k('ksztalt', f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}"/>', m, **o)
def C(x, y, r, m, **o): return _k('ksztalt', f'<circle cx="{x}" cy="{y}" r="{r}"/>', m, **o)
def E(x, y, rx, ry, m, **o): return _k('ksztalt', f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}"/>', m, **o)
def P(d, m, **o): return _k('ksztalt', f'<path d="{d}"/>', m, **o)
def _l(d, w, c='round', das=''): return f'<path d="{d}" fill="none" stroke="#fff" stroke-width="{w}" stroke-linecap="{c}" stroke-linejoin="round"{" stroke-dasharray=" + chr(34) + das + chr(34) if das else ""}/>'
def L(d, m, w=2, c='round', **o): return _k('ksztalt', _l(d, w, c), m, **{'b': w / 2, **o})          # rurka, pasek, drut
def G(d, w=.7, g=.5, das='', **o): return _k('row', _l(d, w, 'round', das), g=g, **o)               # rowek; g<0 = grzbiet
def GR(x, y, w, h, g=.5, r=.5, **o): return _k('row', f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}"/>', g=g, **o)
def F(d, k, w=0, das='', c='butt', **o): return _k('farba', _l(d, w, c, das) if w else f'<path d="{d}"/>', k, **o)  # farba / plama
def FR(x, y, w, h, k, r=0, **o): return _k('farba', f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}"/>', k, **o)
def FC(x, y, r, k, **o): return _k('farba', f'<circle cx="{x}" cy="{y}" r="{r}"/>', k, **o)
def _t(x, y, s, t, f, q=''): return f'<text x="{x}" y="{y}" font-size="{s}" font-family="{f}" text-anchor="middle" {q}>{t}</text>'
def T(x, y, s, t, k='#1a120a', f='Anton', **o): return _k('farba', _t(x, y, s, t, f, o.pop('q', '')), k, **o)
def TG(x, y, s, t, g=.35, f='Anton', **o): return _k('row', _t(x, y, s, t, f), g=g, **o)               # napis wybity
def D(x, y, r, **o): return _k('dziura', f'<circle cx="{x}" cy="{y}" r="{r}"/>', **o)
def DR(x, y, w, h, r=.5, **o): return _k('dziura', f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}"/>', **o)
def DP(d, **o): return _k('dziura', f'<path d="{d}"/>', **o)
def X(d, **o): return _k('wytnij', f'<path d="{d}"/>', **o)
def B(x, y, r, k, ile=.8, poza=1): return [_k('blask', f'<defs><radialGradient id="q"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#fff" stop-opacity=".45"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><circle cx="{x}" cy="{y}" r="{r}" fill="url(#q)"/>', k, ile=ile, poza=poza)]
def Z(a, x, y, *L_, **o): return dict(t='g', tr=f'rotate({a} {x} {y})', L=list(L_), o=o)
def Mv(x, y, k, *L_, **o): return dict(t='g', tr=f'translate({x} {y}) scale({k})', L=list(L_), o=o)
def Od(x, *L_, **o): return dict(t='g', tr=f'translate({x} 0) scale(-1 1)', L=list(L_), o=o)          # odbicie: x' = x - x
def rep(n, f): return [f(i) for i in range(n)]
def nit(x, y, r=1.1, m='zelazo', **o): return C(x, y, r, m, **{'z': .25, 'b': r, **o})                 # nit
def sruba(x, y, r=1.6, m='stal', a=30): return [C(x, y, r, m, z=.3, b=.6), Z(a, x, y, G(f'M{x-r*.6} {y}h{r*1.2}', r * .32, .7))]
def szew(d, k='#b09868', w=.55, das='1.5 1.1'): return [G(d, w * 1.7, .25), F(d, k, w, das, 'round', a=.9, zuz=.4)]           # przeszycie
def kulcien(x, y, r, a=.85, k='#040303'):    # kula: ciemnienie ku dołowi po prawej i odblask
    return [_k('farba', f'<defs><radialGradient id="c" gradientUnits="userSpaceOnUse" cx="{x-r*.34}" cy="{y-r*.42}" r="{r*1.52}"><stop offset=".25" stop-color="#fff" stop-opacity="0"/><stop offset=".72" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff"/></radialGradient></defs><circle cx="{x}" cy="{y}" r="{r}" fill="url(#c)"/>', k, a=a, zuz=0),
            B(x - r * .36, y - r * .42, r * .62, '#fff0d8', .20, 0), B(x - r * .42, y - r * .50, r * .20, '#fffaf0', .85, 0), B(x + r * .45, y + r * .62, r * .42, '#8aa0b8', .10, 0)]
