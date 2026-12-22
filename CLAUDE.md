# CLAUDE.md – Website

Einfachst denkbares Setup: statisches HTML/CSS/JS, kein Build, kein npm, kein Framework.
Nichts hinzufügen, was einen Build-Schritt oder Abhängigkeiten braucht.
Einzige Ausnahme: Die Zugangscode-Verschlüsselung läuft nur in GitHub Actions (`.github/`), nicht lokal.

## Arbeitsweise
- Vor jedem Auftrag die wichtigsten Rückfragen gebündelt stellen. Genauigkeit vor Tempo.
- Das Repo ist öffentlich. Jeder Push ist eine Veröffentlichung. Seit 02.12.2026 (Dennis): Änderungen an der
  Website immer per Branch und PR pushen und nach grünem Deploy-Check selbst mergen, ohne weitere Rückfrage;
  danach kurz Bescheid sagen (mit Vorschau-Screenshot). Ausnahmen mit Rückfrage: Workflow, Sicherheitsregeln,
  Analytics, rechtliche Texte und alles, was sich nicht per Revert zurückholen lässt.
- Vor jedem Merge prüfen, ob sich in den SharePoint-Ordnern `Website/Texte/1_Seiten` und `Website/Texte/4_Projekte`
  (seit 07.12.2026; `alt/` und `neu/` gibt es nicht mehr) seit dem Einbau etwas geändert hat
  (Dennis, 02.12.2026). Wenn ja: Änderungen erst nachziehen, dann mergen.
  Die Dateinamen bleiben gleich (Dateien werden überschrieben). Maßgeblich ist die erste Zeile jeder Datei
  („Fassung N“, Datum) und das Änderungsdatum der Datei selbst. Nicht auf die SharePoint-Suche verlassen
  (deren Index hinkt hinterher), sondern jede Datei im Ordner einzeln öffnen.
- Nach jeder Arbeitsrunde eine Übergabe für Marketing schreiben (Dennis 08.12.2026): SharePoint Website › Umsetzung ›
  `JJJJ-MM-TT_Uebergabe_Development-an-Marketing.md` (gibt es die Datei vom selben Tag schon, dort ergänzen). Inhalt:
  was live ist, bewusste Abweichungen von Textdateien, was Marketing prüfen oder liefern soll, Hinweise für künftige Texte.
- Niemals private Daten (Privatadresse, private E-Mail, Fotos Dritter) committen.
- Datenschutz/DSGVO hat höchste Priorität: keine externen Ressourcen. Einzige Ausnahme: Google Analytics 4,
  lädt nur nach Einwilligung im Hinweis (Entscheidung Dennis, 25.11.2026). Ohne Zustimmung keine Cookies, kein Tracking.

## Sprache und Inhalt
- Berufsbezeichnung nur „IT Consultant“ / „IT Consulting“.
- Leser mit „du“ ansprechen. Claim: „make work better_“. CTA in der Menüleiste „Work with me“, in Kontaktblöcken
  und Buttons im Inhalt „Schreib mir“ (Dennis, 04.12.2026).
- Ton: Dennis' eigene Sprache, fachlich fundiert, ruhig, keine Buzzwords, kein Werbeton,
  kein Technik-Bashing. Keine Kennzahlen, stattdessen Zitate aus Arbeitszeugnissen.

## Design
- Maßgeblich ist CI V13, ergänzt um **V14 Fassung 3 „Rhythmus“** (Variante C, freigegeben 07.12.2026; SharePoint Website › Umsetzung ›
  `2026-12-05_Uebergabe_CI-V14_kompakt.md`, Fassung 3). Tokens oben in `assets/css/style.css`, gültiger V14-F3-Block am Ende der Datei.
- Farben: Eisgrau #EFF2F5 (Seitengrund), Weiß (Kacheln), Schwarz (Text, primäre Buttons), Schiefer #56606B (Nebentext),
  Linie #D9DEE4. Klein-Blau #0000FF nur für Claim „better“, Cursor, Links und
  je ein Akzent in den Statements: „Bestehendes stärken“ (Startseite, 07.12.), „Evolution“ (Leistungen)
  und „neues System“ (Über mich) (Dennis, 08.12.2026), im Zitat der Notiz „Menschen mitnimmt“ (Dennis 08.12.2026), im Zitat der KI-Notiz „Bestehendes stärken“ (09.12.2026), im Zitat der Notiz „Die Zukunft der KI sollte uns alle angehen“ „nüchterner“ (22.12.2026). Klasse `.akzent`. Night: #0F1214 / #939BA4 / #22272C.
- Keine Verläufe, keine Kreise, keine blauen Buttons. Radien 10 (Buttons, Felder), 12 (Karten), 8 (Segmente).
- Menüleiste (mobil/Tablet): zwei Pillen (Name, Burger), bündig mit den Kacheln (Dennis, 07.12.2026: Pillen bleiben,
  auch wenn V14 F3 eine weiße Leiste zeigt). Mobil beim Runterscrollen 1:1 aus dem Bild geschoben (dabei ausgeblendet), erst beim
  Hochscrollen gefüllt zurück. Desktop = One-Pager wie mobil: eine Spalte, mittig, 1040 px breit für Menüleiste, Kacheln und Fußzeile
  (gleiche Kanten); Text in Kacheln max. 40em. Menüleiste dort fest stehend (Dennis, 07.12.2026).
- Notiz-Kopf: immer wie „Warum ich mich selbstständig gemacht habe“ mit Foto rechts (`about-grid foto-rechts`), bis auf Weiteres
  immer dasselbe Foto `dennis-sitzend-*` (Dennis 09.12.2026).
- Karussell-Notiz (Dennis 15.12.2026, „Betrug am Handy“): Story-Folien von Marketing 1:1 als HTML-Folien im Bauteil
  `.karussell` (9:16, mobil wischen, Desktop Pfeile, Zähler „1 / 13“). Kopf dann ohne Foto (Kachel über volle Breite).
  Kreise, Blauflächen und Illustrationen der Story gelten nur innerhalb der Folien. Maße der Folien in `calc(N * var(--u))`
  (1080 px Folienbreite), Bilder in `assets/fotos/` bzw. `assets/grafiken/`, keine Google-Fonts-Links aus dem Canvas übernehmen.
- Grafik in Notizen (Dennis 09.12.2026): `figure.grafik` im Textblock, Bild über die volle Textbreite, ohne Rahmen und Schatten.
  PNG 1x/2x in `assets/grafiken/`, der eisgraue Rand der Marketing-Datei wird beim Einbau abgeschnitten. Quelle darunter als `.note-src`.
- Projekttitel ohne Punkt (Titel, keine Sätze; Dennis 08.12.2026).
- Startseite (Reihenfolge): Kopf (Desktop: Claim-Kachel + Foto) → Über mich (nur Link „Mehr über mich“, kein Button; Dennis 08.12.2026;
  gilt auch, wenn die Textdatei noch einen Button nennt)
  → Wie ich arbeite → Statement → Kompetenzen → Zitat → Projekte (Zeilen mit 48-px-Icon) → Kontakt.
  Desktop-Seitenspalte („Porto-Rocha-Raster“) ist zurückgestellt, nicht verworfen: `assets/css/archiv-desktop-seitenspalte.css`.
- Schrift (selbst gehostet): Space Grotesk 700 nur Claim/Monogramm, Geist für alles andere (Titel 600),
  Geist Mono nur für Labels (11/12 px, Versalien, +0,06 em).
- V14-F3-Maße mobil/Desktop: Seitenrand 8/12, Kachelabstand 8, Innenabstand 28/40. H1 30/40, H2 26/32,
  Statement 34/56, Zitat 19/22 (Dennis 08.12.2026, kleiner als V14 F3), Listentitel 17/18, Fließtext 17/18, Listentext 15/16, Buttons 44 px hoch.
- Je Kachel höchstens 2–3 Sätze Fließtext. Wechsel: dichte Liste → ruhige Fläche → Liste.
- Text liegt IMMER auf einer weißen Karte (Dennis, 04.12.2026), auch der Kernsatz.
- Listen statt Tabs (Dennis, 07.12.2026): Schritte als nummerierte Liste (01–04), Kompetenzen, Werte, Werdegang, Projekte
  als Zeilenlisten, getrennt durch 1 px Linie. Keine Tabs.
- Ruhige Kacheln: Statement (nur der Satz, viel Luft) und Zitat (Label, Zitat groß, Quelle mit Zähler „1 / 8“, wischen).
- Kontaktblock: weiße Kachel, schwarzer Button über volle Breite. Auf allen Seiten „Lass uns sprechen.“ + „Ich freue mich darauf,
  dich und dein Unternehmen kennenzulernen.“ (Dennis 08.12.2026, auch wenn Textdateien noch „Was möchtest du verbessern?“ nennen).
- Referenzen: Label „Referenzen“, H2 „Wie andere die Zusammenarbeit erlebt haben.“, darunter Zitat (Dennis 08.12.2026).
- Fußzeile (Dennis 08.12.2026): ohne Kachel; drei Spalten Marke (Claim, Name, „IT Consultant, Berlin“) · Seiten · Kontakt
  (Mail, LinkedIn sobald URL da); darunter Linie, links Impressum/Datenschutz/Cookie-Einstellungen, rechts ©. Mobil:
  Marke oben, Seiten und Kontakt nebeneinander.
- Light ist Standard, Night über `prefers-color-scheme`. Schatten nur an der Menüleiste beim Scrollen.
- Bewegung: nur „better“ im Claim wird getippt, Cursor blinkt dauerhaft. Überschriften tippen sich nicht (Dennis, 07.12.2026). Bei `prefers-reduced-motion` steht alles sofort.

## Newsletter (Brevo, seit 08.12.2026)
- Formular auf /notizen/ und unter jeder Notiz, nicht auf der Startseite (Dennis 08.12.2026); Texte Marketing/CI V14 F5 (eigenes HTML, kein Brevo-Skript). main.js sendet es im Hintergrund (fetch, no-cors) an
  `266410c7.sibforms.com` und leitet auf `/newsletter/danke/`. Nach Klick auf den Bestätigungslink leitet Brevo auf
  `/newsletter/bestaetigt/`. Beide Seiten dauerhaft noindex, nicht in der Sitemap. CSP: form-action und connect-src
  für den Brevo-Host. Datenschutz Abschnitt 6.

## CSS und JS pflegen (gegen Überschreiben, seit 07.12.2026)
- Bestehende Regel an ihrer Stelle ändern, nicht unten in der Datei neu überschreiben. Keine neuen Blöcke
  wie „Feinschliff“, „V14“ oder „Ausnahme Datum“ ans Dateiende hängen.
- Jedes Bauteil hat genau eine Stelle in `style.css` (Basis, darunter seine `@media`-Varianten). Vor einer Änderung
  per Suche prüfen, wo der Selektor schon steht, und dort ändern.
- Wird ein Bauteil ersetzt oder entfernt, seine alten Regeln und sein JavaScript im selben PR löschen.
  Verworfenes, das später wiederkommen soll, nach `assets/css/archiv-*.css` verschieben (nicht eingebunden).
- Kein `!important`, keine Selektoren nur um Spezifität zu gewinnen. Gleicher Selektor nicht zweimal im selben Kontext.
- Entscheidungen und Daten (wer, wann) stehen in dieser Datei, nicht als Kommentar-Historie im CSS.
  Kommentare im CSS beschreiben nur, was ein Block tut.
- Neue Seiten und Bauteile vor dem Merge gegen das Gesamtsystem prüfen (Dennis 08.12.2026): nur Bauteile und
  Stile, die es schon gibt; keine Einzelfälle (z. B. Label als blauer Link nur auf einer Seite). Screenshot neben eine
  vergleichbare bestehende Seite legen und Abweichungen vorher nennen.
- Nach Design-Runden mit mehreren Änderungen: vor dem Merge aufräumen und per Pixelvergleich prüfen
  (alle Seiten, 390/1024/1440 px, hell/dunkel, ganze Seite, Bewegung reduziert: vorher und nachher gleich).

## Bewerberseite `/profil-r8kx4/` (seit 09.12.2026)
- Versteckte Seite für Bewerbungen (Briefing Dennis 09.12.2026). Nirgends verlinken, nicht in `sitemap.xml`,
  nicht in `robots.txt`. `noindex, nofollow` bleibt dauerhaft. Link nur in Bewerbungen und privater Signatur.
- Ausnahme von „Sprache und Inhalt“ nur für diese Seite: Ich-Form, Rollentitel und Zahlen wie im Lebenslauf.
- Keine Zeugnisse, Privatadresse, Telefonnummer, Gehalt oder Freelance-Preise auf die Seite oder in die PDF (Repo ist öffentlich).
- Druckansicht über `assets/css/druck.css` (nur `media="print"`, nur auf dieser Seite eingebunden).
- Eigene Mini-Website (Dennis 10.12.2026): Menü nur Profil · Projekte · Kontakt, Fußzeile ohne Freelancer-Seiten.
  Unter `profil-r8kx4/projekte/` liegen Kopien der fünf öffentlichen Projektseiten und der Übersicht (noindex, ohne canonical,
  Kontakttext „Arbeitszeugnisse sende ich gern auf Anfrage.“). Ändert sich ein Projekt in `projekte/` oder in
  `Texte/4_Projekte`, die Kopie im selben PR mitziehen.
- `lebenslauf-dennis-hoertinger.pdf` wird aus der Druckansicht erzeugt (Chrome, A4, ohne Kopf-/Fußzeile). Nach jeder
  Textänderung auf der Profilseite neu erzeugen.

## Technik
- Relative Pfade in allen Seiten (funktioniert lokal, unter Unterordner und mit Domain).
- Ausnahme: `404.html` nutzt absolute Pfade `/`.
- Bis zum Livegang trägt jede Seite `<meta name="robots" content="noindex, nofollow">`. Ausnahme: die Notiz
  „Warum ich mich selbstständig gemacht habe“ ist seit 08.12.2026 indexierbar und in der Sitemap (Auftrag Dennis),
  ebenso „Die Zukunft der KI sollte uns alle angehen“ seit 22.12.2026.
