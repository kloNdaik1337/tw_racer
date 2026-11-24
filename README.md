# TW Racer – Webseite

Die Webseite des Radteams TW Racer. Sie besteht nur aus HTML- und CSS-Dateien.
Es gibt keine Datenbank und kein Programm, das installiert werden muss.
Deshalb läuft sie auf jedem normalen Webhost (Strato, IONOS, All-Inkl, …).

## Was ist wo?

| Datei / Ordner      | Inhalt                                             |
|---------------------|----------------------------------------------------|
| `index.html`        | Startseite                                         |
| `ueber-uns.html`    | Über uns, Werte, Orga-Team                         |
| `termine.html`      | Wöchentliche Treffs und Saison-Events              |
| `projekte.html`     | Geförderte soziale Projekte                        |
| `sponsoren.html`    | Sponsoren und Sponsoring-Pakete                    |
| `shop.html`         | Trikots und Merch (vorerst Bestellung per Anfrage) |
| `kontakt.html`      | Kontaktformular und WhatsApp-Gruppe mit QR-Code    |
| `spenden.html`      | Spenden-Knopf und Bankverbindung                   |
| `impressum.html`, `datenschutz.html` | Pflichtseiten (vom Träger auszufüllen) |
| `css/style.css`     | Das komplette Aussehen. Ganz oben stehen die Farben. |
| `img/`              | Bilder. `hero-hintergrund.jpg` ist das große Startbild, `rauschen.png` das Bildrauschen darüber. |
| `img/original/`     | Eure Original-Logos und Produktfotos, unverändert. |
| `fonts/`            | Schriften (Inter / Inter Tight, frei nutzbar, liegen lokal). |
| `js/countdown.js`   | Der Countdown auf der Startseite. Das Zieldatum steht in `index.html` bei `data-ziel="..."`. |

Alles, was in **[eckigen Klammern]** steht, und die gelben Kästen „Platzhalter“
müssen noch durch echte Inhalte ersetzt werden.

## Lokal anschauen

**Am einfachsten:** Doppelklick auf `index.html`. Die Seite öffnet sich im Browser.

**Wie auf einem echten Server** (empfohlen, wenn Python installiert ist):

1. Terminal / Eingabeaufforderung im Ordner der Webseite öffnen.
2. Diesen Befehl eingeben:
   ```
   python3 -m http.server 8000
   ```
   (unter Windows ggf. `python -m http.server 8000`)
3. Im Browser öffnen: <http://localhost:8000>
4. Beenden mit `Strg + C`.

## Auf den Webhost hochladen

1. Beim Webhoster die FTP-Zugangsdaten holen (Server, Benutzername, Passwort).
2. Ein FTP-Programm installieren, z. B. **FileZilla** (kostenlos).
3. Verbinden und **alle Dateien und Ordner** (außer `README.md` und `.git`)
   in den Hauptordner des Webspace kopieren (oft `htdocs`, `public_html` oder `/`).
4. Fertig: Die Domain zeigt jetzt die Seite.

## Bilder austauschen

Eigenes Foto in den Ordner `img/` legen (z. B. `img/ausfahrt.jpg`) und in der
HTML-Datei den Namen ändern, z. B. `img/ausfahrt.svg` → `img/ausfahrt.jpg`.
Fotos vorher verkleinern (ca. 1600 px breit reicht), damit die Seite schnell lädt.

## Noch offen

- **Vor dem echten Livegang:** in allen `.html`-Dateien die Zeile `<meta name="robots" content="noindex, nofollow">` löschen (sperrt die Testversion für Google).

- Echte Texte, Fotos (vor allem ein starkes Startbild), Termine, Sponsoren
- Echten Instagram-Link eintragen (steht jetzt auf instagram.com)
- Countdown-Datum auf das echte erste Event setzen
- Kontaktformular verschicken lassen (hängt vom Webhost ab)
- Spenden-Knopf mit Spendenkonto / PayPal / Spendenportal verbinden
- Echten WhatsApp-Einladungslink und QR-Code einsetzen
- Richtiger Online-Shop
- Impressum und Datenschutzerklärung durch den Träger

## Datenschutz-Hinweis

Die Seite lädt bewusst nichts von fremden Servern (keine Google Fonts, kein Tracking).
Die Schriften liegen im Ordner `fonts/` und werden mit hochgeladen.


## Shop: Warenkorb und PayPal

- Der Warenkorb wird nur im Browser der Besucher gespeichert (`js/korb.js`). Preise stehen in `shop.html` am Produkt (`data-preis="119"`).
- Bezahlung: `js/kasse.js`. Oben stehen `PAYPAL_CLIENT_ID` (`'test'` = Testmodus) und `VERSAND` (Versandkosten).
- Für echte Zahlungen: PayPal-Geschäftskonto anlegen, unter developer.paypal.com eine Live-App erstellen und deren Client-ID in `js/kasse.js` eintragen.
- Wichtig: Die Seite hat keinen eigenen Server. Vor dem Versand jeder Bestellung in PayPal kurz prüfen, ob der bezahlte Betrag zu den Artikeln passt.
- Vor dem echten Start: AGB, Widerrufsbelehrung und Datenschutz (PayPal-Abschnitt) vom Träger prüfen lassen und die Links im Warenkorb eintragen.
