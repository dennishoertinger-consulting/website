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
- Maßgeblich ist CI V13, ergänzt um **V14 „kompakt“** (freigegeben 05.12.2026; SharePoint Website › Umsetzung ›
  `2026-12-05_Uebergabe_CI-V14_kompakt.md`). Tokens oben in `assets/css/style.css`, V14-Block am Ende der Datei.
- Farben: Eisgrau #EFF2F5 (Seitengrund), Weiß (Kacheln), Schwarz (Text, primäre Buttons, Kontakt),
  Schiefer #56606B (Nebentext), Linie #D9DEE4. Klein-Blau #0000FF nur für Claim „better“, Cursor und Links.
  Night nach V13/V14: #0F1214 / #939BA4 / #22272C.
- Keine Verläufe, keine Kreise, keine blauen Buttons. Radien 10 (Buttons, Felder), 12 (Karten), 8 (Segmente).
  Ausnahme (Dennis, 02. und 05.12.2026): Menüleiste als zwei Pillen (Name, Burger) mit voller Rundung,
  bündig mit den Kacheln (gleicher Seitenrand).
- Schrift (selbst gehostet): Space Grotesk 700 nur Claim/Monogramm, Geist für alles andere (Titel 600),
  Geist Mono nur für Labels (11/12 px, Versalien, +0,06 em).
- V14-Maße: Seitenrand 8/12 px, Kachelabstand 8 px, Innenabstand 20/24 px. H1 26/36, H2 22/28, Kernsatz 24/40,
  Listentitel 15/16, Fließtext 15/16 (nie kleiner als 15), Nebentext 13/14, Buttons 44 px hoch.
- Text liegt IMMER auf einer weißen Karte (Dennis, 04.12.2026), auch der Kernsatz.
- Zeilenlisten statt Einzelkacheln (Kompetenzen, Projekte, Werdegang), getrennt durch 1 px Linie.
  Projekt-Zeile: 48 px Bildfläche (Eisgrau, Icon schwarz), Titel, Themen mit „ · “.
- Tabs („Wie ich arbeite“, „Werte“): Segmentleiste nur Text, aktiv weiß. Keine Icons in Tabs.
- Referenzen: ganze Karten wischen (Swipe), Quelle mit Zähler „1 / 8“.
- Light ist Standard, Night über `prefers-color-scheme`. Schatten nur an der Menüleiste beim Scrollen.
- Bewegung: „better“ wird getippt, Cursor blinkt dauerhaft. Bei `prefers-reduced-motion` steht alles sofort.

## Technik
- Relative Pfade in allen Seiten (funktioniert lokal, unter Unterordner und mit Domain).
- Ausnahme: `404.html` nutzt absolute Pfade `/`.
- Bis zum Livegang trägt jede Seite `<meta name="robots" content="noindex, nofollow">`.
