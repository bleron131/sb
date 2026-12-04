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
  Kartenterminal-Anbieter, Bildnachweis.
- Beim Hoster HTTPS einschalten (bei Hostpoint im Control Panel das kostenlose SSL-Zertifikat aktivieren).
- Falls die Seite doch nicht bei Hostpoint liegt: Hoster in `datenschutz.html` (Punkte 3, 10, 11) anpassen.
- Datenschutzerklärung vom Betreiber prüfen lassen und das Datum „Stand“ aktuell halten.

### Bei Google gefunden werden (SEO)

Schon eingebaut:
- Titel, Beschreibung und Vorschaubild für Google, WhatsApp und Co. (`<head>` in `index.html`)
- Strukturierte Daten für Google (Restaurant, Adresse, Telefon, Öffnungszeiten, Menü, TikTok, Just Eat)
- `sitemap.xml` und `robots.txt`, genau eine `<h1>`, Alt-Texte für alle Bilder, Ortsnamen im Text
- `.htaccess` für Hostpoint: leitet auf HTTPS um, komprimiert Dateien und speichert sie im Browser zwischen
- Lighthouse-Test (Dez. 2026): Handy 99 / 100 / 100 / 100, Computer 100 / 100 / 100 / 100
  (Leistung / Barrierefreiheit / Best Practices / SEO)

**Vorläufig online über GitHub Pages:** https://bleron131.github.io/sb/ (Branch `claude/keen-meitner-n5rs8d`, Ordner `/`).
Diese Adresse steht auch in `index.html`, `sitemap.xml` und `robots.txt`.
**Nach dem Domainkauf:** `https://bleron131.github.io/sb/` überall durch die echte Domain ersetzen
(`grep -rn 'bleron131.github.io/sb' .` zeigt alle Stellen).
`.nojekyll` sorgt dafür, dass GitHub Pages die Dateien unverändert ausliefert.
Bei Öffnungszeiten-Änderungen auch die strukturierten Daten (`openingHoursSpecification`) anpassen.

Danach (alles gratis):
1. **Google Search Console** (search.google.com/search-console): Property „Domain“ anlegen,
   den TXT-Eintrag bei Hostpoint im DNS hinterlegen, dann unter „Sitemaps“ `sitemap.xml` einreichen.
2. **Google Unternehmensprofil** (business.google.com): Laden anlegen oder beanspruchen, Website-Link,
   Öffnungszeiten, Fotos und Speisekarte eintragen. Bringt für „Burger Staad“ am meisten.
3. **Verzeichnisse:** Eintrag bei local.ch / search.ch prüfen und Website eintragen.
4. **Links:** Website in die TikTok-Bio und, falls möglich, ins Just-Eat-Profil setzen.
5. **Test:** pagespeed.web.dev mit der echten Domain laufen lassen.
