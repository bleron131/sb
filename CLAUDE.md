# Kunden-Website

Dieses Projekt ist die Website für einen externen Kunden, nicht für BMWeb selbst.

## Bevor du etwas baust

Wenn noch kein Abschnitt „Kunde“ unten ausgefüllt ist, frag zuerst nach:
- Name des Kunden bzw. der Firma
- Was das Unternehmen macht und wer die Zielgruppe ist
- Welche Seiten die Website braucht (z. B. Start, Leistungen, Über uns, Kontakt)
- Vorhandenes Logo, Farben oder Schriften
- Sprache(n) der Website

Trag die Antworten dann unten unter „Kunde“ ein, damit spätere Chats sie kennen.

## Werkzeuge

- **UI/UX Pro Max** (Skill in `.claude/skills/ui-ux-pro-max`): für Design-Entscheidungen
  wie Farben, Schriften, Layout und Barrierefreiheit verwenden.
- **21st** (MCP-Server in `.mcp.json`): für fertige UI-Bausteine verwenden.
  Der API-Schlüssel wird von der Cloud-Umgebung **BMWeb** mitgeschickt,
  er gehört nie in dieses Repository.

## Kunde

**Seaside Smashies** – Smashburger-Laden in Staad (SG, Schweiz), ca. 50–100 m vom Bodensee
(kein direkter Seeblick vom Laden aus – nicht „direkt am See“ oder „Seeblick“ schreiben).

- **Angebot:** Smashburger (Single/Double), Chicken, Veggie-Falafel, Homemade Pepito, Snacks, Getränke.
  Take-away, Lieferung (Just Eat: https://www.just-eat.ch/en/menu/seaside-smashies), Sitzplätze drinnen und draussen, Hunde willkommen.
  Viele (nicht alle) Saucen hausgemacht. Badge „Unser Favorit“ beim Double Smashies vom Kunden bestätigt.
- **Zielgruppe:** Gäste aus der Region und Ausflügler am See; die meisten kommen übers Handy.
- **Adresse:** Hauptstrasse 2, 9422 Staad, Schweiz · **Telefon:** +41 71 855 50 56
- **TikTok:** @seaside_smashies (https://www.tiktok.com/@seaside_smashies, vom Kunden bestätigt) · **E-Mail:** fehlt noch
- **Öffnungszeiten** (vom Kunden geliefert, Dez. 2026): Mo geschlossen · Di–Do 11:00–22:00 ·
  Fr & Sa 11:00–00:00 · So 11:00–22:00. Im HTML steht Mitternacht als `data-close="24:00"`.
- **Seiten:** One-Pager mit Start (Hero + „Jetzt bestellen“ → Just Eat), Speisekarte, Über uns,
  Öffnungszeiten/Adresse/Karte/Kontakt; dazu `impressum.html`, `datenschutz.html`.
- **Sprache:** Deutsch (Schweiz, „ss“ statt „ß“).
- **Design:** Farben Schwarz `#060806`, Creme `#f6f1e7`, Rot `#c8243a`, See-Petrol `#1f5c5e`/`#8fd3c7`,
  Käse-Gold `#f2b632`. Schriften Fraunces (Überschriften) + Karla (Text), selbst gehostet in `assets/fonts`.
- **Logo:** vom Kunden geliefert (Dez. 2026, rundes oranges Badge mit Burger und Krone). Freigestellt als
  `assets/img/logo-original.png` (Master, 792 px) und `logo-128/256/512.webp`; Favicon und Apple-Icon daraus.
  Header und Footer zeigen nur das Logo, kein Schriftzug „Seaside Smashies“ mehr.
- **Bilder:** Hero-Burger aus Repo `bleron131/smashburger` (laut Kunde KI-generiert, im Impressum als Symbolbild genannt); Speisekarten-Fotos (`assets/img/menu/`) und
  Über-uns-Foto vom Kunden (Dez. 2026, 1600×650, `about-food-800/1600.webp`, ungeschnitten als breites
  Bild über dem Text; zeigt auch Crevetten-Burger und Zwiebelringe, die nicht auf der Karte stehen – Herkunft offen).
  `og-image.jpg` (1200×630) = dieses Foto mit Logo unten links. Speisekarten-Fotos klein aus Screenshots – besser: Originale vom Kunden.
- **Herkunft/Allergene:** Kasten `.menu-info` unter der Speisekarte; Länder für Rind und Poulet fehlen noch
  (Platzhalter „Land fehlt“). Allergene: Hinweis „Unser Team gibt dir gerne Auskunft“.
- **Preise:** wie bei Just Eat (Stand Dez. 2026; Burger/Pepito 1 CHF teurer als in den alten Repos).
  Lieferung über Just Eat: ab CHF 25, gratis; Lieferzeiten Di–Do 11–22, Fr/Sa 11–01, So 11–22, Mo keine.
- **Quellen:** frühere Repos `bleron131/seaside.smashies` und `bleron131/smashburger` (nur gelesen).
  Just-Eat-Seite blockt automatische Zugriffe (Bot-Schutz) – Inhalte von dort muss der Kunde liefern.
- **Datenschutz:** keine Cookies, kein Tracking, nichts im Browser gespeichert → kein Cookie-Banner.
  Google-Karte nur per Zwei-Klick (`data-map-src` + `data-map-load`). `datenschutz.html` ist ein Entwurf
  nach DSG/DSGVO mit Platzhaltern (Inhaber:in, E-Mail, Kartenterminal-Anbieter).
  Hosting: sehr wahrscheinlich **Hostpoint AG** (Rapperswil-Jona, Rechenzentrum Zürich); Logs laut Hostpoint-FAQ
  meist max. ½ Jahr (Stand Dez. 2026). Falls anderer Hoster: Punkt 3/10/11 anpassen.
  Inhalt laut Kunde: Karte/TWINT im Laden, Just Eat, TikTok; **keine** Videoüberwachung, kein WhatsApp,
  keine Bewerbungen, keine Statistik. Neue Dienste oder Einbettungen → Text anpassen.
- **SEO:** Meta-Tags, JSON-LD (FastFoodRestaurant inkl. Öffnungszeiten), `sitemap.xml`, `robots.txt`, `.htaccess`
  (HTTPS, Kompression, Caching). Domain noch nicht gekauft → vorläufig GitHub Pages
  https://bleron131.github.io/sb/ (Repo öffentlich, Branch `claude/keen-meitner-n5rs8d`); diese URL in `index.html`,
  `sitemap.xml`, `robots.txt` nach dem Domainkauf ersetzen. `404.html` setzt per Skript die passende `<base>`.
  Achtung: Das Repo ist öffentlich – alles darin (auch CLAUDE.md, README) ist für alle lesbar, nie Schlüssel ablegen. Schritte für Search Console & Google-Profil im README.
- **Technik:** statisches HTML/CSS/JS ohne Build-Schritt. Fehlende Infos sind mit `class="ph"`
  (gelb-gestreift, „⚠ Platzhalter“) markiert – `grep -n 'class="ph' *.html` listet sie alle.
