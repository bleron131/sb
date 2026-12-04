# Kunden-Website-Vorlage

Vorlage für neue Kunden-Websites. Enthält schon:

- **UI/UX Pro Max**: Design-Wissen (Farben, Schriften, Layouts, UX-Regeln)
- **21st**: fertige Bausteine für Webseiten

## Neue Kunden-Website anlegen

1. Oben auf **„Use this template“** → **„Create a new repository“** klicken.
2. Einen Namen vergeben, z. B. `website-baeckerei-mueller`, und **Private** wählen.
3. In Claude Code einen neuen Chat mit diesem neuen Projekt starten
   und als Umgebung **BMWeb** auswählen (sonst funktioniert 21st nicht).
4. Schreiben, was gebaut werden soll, z. B. „Bau eine Website für eine Bäckerei“.

---

# Seaside Smashies – Website

Statische Website (HTML/CSS/JS, kein Build-Schritt). Einfach `index.html` im Browser öffnen.

| Datei | Inhalt |
|---|---|
| `index.html` | Startseite, Speisekarte, Über uns, Öffnungszeiten & Kontakt |
| `impressum.html`, `datenschutz.html` | Rechtliches (noch mit Platzhaltern) |
| `assets/css/style.css` | Design |
| `assets/js/main.js` | Handy-Menü, „Jetzt geöffnet“-Anzeige, Kategorie-Leiste |

**Öffnungszeiten ändern:** in `index.html` in der Tabelle `class="hours"` den Text **und**
die Werte `data-open` / `data-close` anpassen (daraus rechnet die „Jetzt geöffnet“-Anzeige).
Bis Mitternacht offen: `data-close="24:00"` schreiben (angezeigt wird „00:00“).

**Just-Eat-Link:** steht mehrfach in `index.html` (`https://www.just-eat.ch/en/menu/seaside-smashies`).

**Platzhalter finden:** nach `class="ph` suchen.

### Datenschutz & Rechtliches – vor dem Livegang

- Die Website setzt **keine Cookies** und speichert nichts im Browser → **kein Cookie-Banner nötig**.
  Das gilt nur, solange keine Analyse-Tools, Facebook-/Instagram-Einbettungen, YouTube-Videos o. Ä.
  dazukommen. Wer so etwas einbaut, muss Datenschutzerklärung und ggf. Einwilligung anpassen.
- Die **Google-Karte** lädt erst nach Klick auf „Karte anzeigen“ (Zwei-Klick-Lösung in `main.js`).
- Gelbe Platzhalter in `impressum.html` und `datenschutz.html` ausfüllen: Inhaber:in, E-Mail, UID,
  Log-Speicherdauer bei Hostpoint, Kartenterminal-Anbieter, Bildnachweis.
- Beim Hoster HTTPS einschalten (bei Hostpoint im Control Panel das kostenlose SSL-Zertifikat aktivieren).
- Falls die Seite doch nicht bei Hostpoint liegt: Hoster in `datenschutz.html` (Punkte 3, 10, 11) anpassen.
- Datenschutzerklärung vom Betreiber prüfen lassen und das Datum „Stand“ aktuell halten.
