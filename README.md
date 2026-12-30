# Ziemia Rozpadu

Postapokaliptyczne RPG w przeglądarce. Rok 2089, stara zajezdnia tramwajowa za miastem i oczyszczacz, który właśnie stanął.

**[Zagraj](https://ziemia-rozpadu.github.io/)** · [Forum](../../discussions) · [Pobierz wersję offline](../../releases/latest) · [Zmiany](ZMIANY.md)

![Zajezdnia nocą](strona/img/zajezdnia-noc.jpg)

## Jak wychodzi nowa wersja

1. Zmień pliki gry w `zrodla/`.
2. Wpisz nowy numer w `WERSJA` i dopisz zmiany na górze `ZMIANY.md`.
3. Wyślij do gałęzi `main`.

Reszta dzieje się sama: GitHub składa grę, uruchamia ją w przeglądarce i dopiero gdy wszystko działa, podmienia stronę. Potem dodaje plik do pobrania i zakłada na forum wątek o nowej wersji. Gracze dostają w grze informację, że mogą odświeżyć.

## Co gdzie leży

| Miejsce | Co to jest |
|---|---|
| `zrodla/baza.html` | gra do wersji 96 |
| `zrodla/add/*.js` | wszystko, co doszło później, dołączane po kolei według nazw |
| `zrodla/zmiany.json` | drobne podmiany w bazie |
| `zasoby/` | modele i muzyka |
| `strona/` | strona gry |
| `build.py` | składa całość do `_site/` i `_wydanie/` |

Składanie na własnym komputerze: `python3 build.py`, potem `python3 -m http.server -d _site`.

Autorzy modeli i licencje: [LICENCJE.md](LICENCJE.md).
