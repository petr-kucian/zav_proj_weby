# zav_proj_weby
# SportTrack

## Popis projektu

SportTrack je webová aplikace vytvořená v JavaScriptu. Slouží pro sledování sportovních statistik, evidenci tréninků a správu jídelníčku.

---

# Struktura projektu

index.html

* Úvodní dashboard aplikace

statistiky.html

* Zobrazení statistik hráčů
* Vyhledávání hráčů
* Komunikace s REST API

trenink.html

* Evidence výkonů
* Správa tréninkového plánu
* Ukládání dat do localStorage

jidelnicek.html

* Evidence jídel
* Výpočet denního příjmu kalorií a makroživin
* Ukládání dat do localStorage

manifest.json

* Konfigurace PWA

sw.js

* Service Worker pro offline režim

zav_projekt.css

* Styly aplikace

zav_projekt.js

* Logika statistik hráčů

zav_projekt_trenink.js

* Logika tréninků

zav_projekt_jidelnicek.js

* Logika jídelníčku

---

# Použitá API

## Statistiky hráčů

GET

https://mottl.delta-www.cz/api/api.php?path=players_kucian

Načtení seznamu hráčů a jejich statistik.

---

PUT

https://mottl.delta-www.cz/api/api.php?path=players_kucian/{id}

Aktualizace statistik konkrétního hráče.

---

POST

https://mottl.delta-www.cz/api/api.php?path=players_kucian

Vytvoření nového hráče.

---

# Ukládání dat

Aplikace využívá localStorage.

Používané klíče:

* performances
* plans
* meals

---

# PWA

Aplikace podporuje Progressive Web App.

Součásti:

* manifest.json
* service worker
* offline cache

---

# Autor

Jméno: [doplň své jméno]
Školní projekt – JavaScript Web Application
