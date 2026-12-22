# Ziemia Rozpadu — zasady pracy

- Teksty w grze, na stronie i w zmianach piszemy po polsku.
- Grę tylko ulepszamy. Żadna zmiana nie może pogorszyć tego, co działa.
- Widok z góry: postacie i wrogowie są dwuwymiarowi i animowani. Nie upodabniać go do trybu 3D.
- Modeli postaci wgranych przez autora nie zmieniamy.
- Wersja offline ma wyglądać tak samo jak ta na stronie. Nazwa pliku: `ziemia-rozpadu-vN.html`, bez dopisków.
- Nowa funkcja = nowy plik w `zrodla/add/` (kolejność według nazw). Podmiany w bazie: `zrodla/zmiany.json`.
- Stan zadań `Q` jest wspólny online. Klucze tylko dla jednego gracza dopisujemy do `SH_EX`.
- Przed wysłaniem: `python3 build.py && node --check _wydanie/gra.js && python3 narzedzia/test.py`.
- Nowa wersja: podnieś `WERSJA` i dodaj sekcję na górze `ZMIANY.md`.
- Repozytorium jest publiczne: bez adresów e-mail, haseł i prywatnych danych.
- Dane z sieci i z plików przechodzą przez `99z-bezpieczenstwo.js`. Nowe zdarzenie online: dopisz limit w `LIM12` i kontrolę w `ev12`. Tekst od gracza w HTML zawsze przez `esc()`.
- Strona ma ochronę CSP z `build.py`: bez skryptów z obcych stron i bez `onclick=` w HTML. Artefakt Claude bierze `_wydanie/artefakt/index.html`, nie `_site/gra/`.
- Okno, które gra otwiera sama (bez kliknięcia), zawsze przez `whenFree(...)`, a notatkę przez `noteQueue([id])`, żeby nic nie zasłoniło otwartego okna.
