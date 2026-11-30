# Portfolio – Larisa Smart (Angular)

Ein schlankes, einspaltiges Portfolio für den beruflichen Werdegang,
im Look nächtlicher Neon-Signage: Eckklammern wie ein Kamera-Sucher,
vertikale japanische Sektions-Labels, eine eigene Neon-Farbe je Sektion
(Cyan, Violett, Magenta, Karmesin) und ein Hell-/Dunkelmodus-Umschalter.

## Loslegen## Loslegen

```bash
npm install
npm start
```

Die Seite läuft dann unter `http://localhost:4200`.

## Inhalte anpassen

Fast alles passiert an **einer** Stelle:

```
src/app/data/portfolio-data.ts
```

Dort pflegst du:
- **PROFILE** – Name, Rolle, Standort, Kurzvorstellung, Kontakt-Links
- **EXPERIENCE** – dein Werdegang (chronologisch, neuestes zuerst)
- **SKILLS** – Skill-Gruppen (z. B. Sprachen, Frameworks, Tools)
- **PROJECTS** – ausgewählte Projekte mit Link

Die Komponenten selbst musst du dafür nicht anfassen.

## Abschnitte entfernen oder umsortieren

In `src/app/app.component.html` stehen die Abschnitte als einzelne Zeilen
(`<app-header />`, `<app-about />` usw.). Zeile löschen = Abschnitt weg,
Zeilen vertauschen = Reihenfolge ändern.

## Hell-/Dunkelmodus

Unten rechts sitzt ein fixierter Umschalter (夜 DARK / 昼 LIGHT). Die Wahl wird
im Browser gemerkt. Die Farben für beide Modi stehen nebeneinander in
`src/styles.css` (`:root` für Dunkel, `html[data-theme='light']` für Hell) –
dort lässt sich auch ein dritter Modus ergänzen, falls gewünscht.

## Animationen

- Sanftes Einblenden der Abschnitte beim ersten Scrollen ins Blickfeld
  (`src/app/directives/reveal.directive.ts`)
- Leichtes „Neon-Atmen" der japanischen Labels und Sektions-IDs
- Dezent pulsierendes Header-Emblem
- Alles respektiert `prefers-reduced-motion` (Systemeinstellung „Bewegung
  reduzieren") und wird dann sofort ohne Animation angezeigt

## Struktur

```
src/app/
  components/
    header/        Name, Rolle, Kontakt-Links, Emblem
    about/         Kurzvorstellung
    experience/    Werdegang als Timeline
    skills/        Skill-Gruppen
    projects/      Projekt-Liste
    contact/       Kontakt & Footer
    theme-toggle/  Hell-/Dunkelmodus-Schalter
  directives/
    reveal.directive.ts   Scroll-Einblenden
  services/
    theme.service.ts      Hell-/Dunkelmodus-Logik
  data/
    portfolio-data.ts   ← hier trägst du deine Inhalte ein
```
