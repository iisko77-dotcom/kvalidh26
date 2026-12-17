# Jalgpallurite mängijakaardid – jooniste ülesanne

## Failid
- `index.html` – Canvas-joonistus, mängijakaartide funktsioon, CSV lugemine ja vorm.
- `mangijad.csv` – meie enda väljamõeldud mängijate andmed.
- `Code.gs` – Google Apps Script, mis loeb Google'i tabelit ja lisab vormist uusi ridu.

## Käivitamine
1. Pane `index.html` ja `mangijad.csv` samasse kausta.
2. Ava kaust VS Code'is ja käivita `index.html` Live Serveriga või avalda failid GitHub Pagesis.
3. Leht loeb CSV-faili ning joonistab mängijakaardid.

## Google'i tabeli ühendamine
1. Loo Google Sheetsis uus tabel.
2. Lisa esimesse ritta päised: `nimi | number | varavad | assistid | kiirus | varv`.
3. Lisa soovi korral samad näidisandmed, mis failis `mangijad.csv`.
4. Ava Extensions / Laiendused -> Apps Script.
5. Asenda redaktoris olev kood `Code.gs` faili sisuga ja salvesta.
6. Vali Deploy / Juuruta -> New deployment / Uus juurutus -> Web app.
7. Käivitamine sinu kontona; juurdepääs kõigile (Anyone). Juuruta ja kopeeri lõpus olev `/exec` aadress.
8. Kleebi aadress `index.html` failis muutuja `VEEBITEENUS` väärtuseks.
9. Laadi leht uuesti. Nupp „Laadi Google'i tabelist” loeb tabeli andmed. Vormiga lisatud mängija lisatakse tabeli lõppu ning joonis uuendatakse.

Kui muudad Apps Scripti koodi hiljem, loo uus versioon olemasoleva juurutuse haldamise kaudu.

## Kuidas ülesande nõuded on täidetud?
- Joonistuskäsklused: `beginPath`, `moveTo`, `lineTo`, `arc`, `quadraticCurveTo`, `fill`, `stroke`, `fillText`.
- Joonise funktsioon: `joonistaMangija(g, x, y, suurus, mangija)`.
- Asukoht: `x` ja `y` määravad kaardi asukoha.
- Funktsiooni korduv kasutamine: `joonista()` kutsub funktsiooni iga mängija jaoks.
- Parameetrite katsetamine: asukoht, suurus, mängija statistika ja särgi värv.
- Andmed: HTML-i näidisandmed, eraldi CSV-fail ja Google Sheets.
- Veebist lisamine: HTML-vorm saadab uue mängija Google Apps Scripti kaudu tabelisse.

## Esitluses näita
1. Ava leht ja selgita, kuidas mängijakaardid joonistatakse.
2. Muuda mõne mängija särgi värvi või statistikat CSV-failis.
3. Lisa vormi kaudu uus mängija.
4. Näita, et uus rida tekkis Google'i tabelisse ja kaart ilmus joonisele.
5. Selgita, et kaardi funktsioonile antakse ette koordinaadid ja mängija andmed.
