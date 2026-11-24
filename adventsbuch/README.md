# Leas Adventsbuch – Quellen

Veröffentlicht als Artifact: https://claude.ai/artifact/FoCfXB6ruvuvxvtuGezocp
(Audio-Dateien und der Eilantrag liegen nur im Artifact, nicht hier.)

## Wie das Buch funktioniert

- Der Text wird beim Öffnen auf Seiten verteilt, die genau auf den Bildschirm passen. Man blättert, statt zu scrollen.
- **Hochformat:** eine Seite, Rücken links. **Querformat:** Doppelseite. Auf sehr flachen Bildschirmen (Handy quer) liegen die Blätter-Knöpfe links und rechts neben dem Buch.
- **Blättern:** Seite mit dem Finger nach links ziehen (vor) oder nach rechts (zurück). Das Blatt folgt dem Finger; nach gut einem Drittel oder mit Schwung schlägt es um, sonst federt es zurück. Kurzes Antippen am rechten/linken Rand, die Knöpfe unten und die Pfeiltasten gehen auch.
- Jedes Kapitel beginnt mit einem **Deckblatt**: römische Zahl, Bild, Titel, Datum, ggf. Lied. Bis zum Datum liegt darauf ein **Wachssiegel mit Band**; ab dem Datum bricht man es per Antippen (es springt in zwei Hälften auseinander), danach bleibt es auf diesem Gerät offen (`localStorage` siegel1…24). Das Buch endet immer am ersten ganzen Siegel. Bei Doppelseiten liegt das Deckblatt immer rechts; dafür wird jedes Kapitel möglichst auf eine ungerade Seitenzahl gesetzt, sonst steht davor eine Seite mit einem Sternchen. Im Besitzer-Modus stehen unter dem Inhaltsverzeichnis „alle Siegel brechen / alle verschließen“.
- Gegen fast leere Schlussseiten wählt das Buch pro Kapitel einen etwas engeren oder lockereren Satz (`t1`–`t3`, `l0`–`l2` in `logic.js`/`head.html`); `fill.js` zeigt, welche Seiten noch zu weniger als 40 % gefüllt sind.
- Seitenzahlen, Kolumnentitel und die Seitenzahlen im Inhaltsverzeichnis werden aus der tatsächlichen Seitenaufteilung berechnet; beim Drehen des Handys bleibt die Lesestelle erhalten.
- Für Lea endet das Buch beim nächsten versiegelten Kapitel. Nach dem Lösen des Rätsels in Kapitel 24 kommt der Brief als eigene Seiten dazu (bleibt danach offen).
- Lieder laufen beim Umblättern weiter; oben erscheint dann eine kleine Leiste mit Pause-Knopf.

## Dateien

- `arbeit/termine.md` – Fristen für neue Liedaufnahmen (mit Entscheidung, welches Lied rein soll) und selbst gemalte Bilder, mit Status
- `arbeit/motive/alle-motive.png` – alle 24 Kapitelmotive auf einem Blatt als Vorlage zum Selbermalen
- `src/` – die Seite in vier Teilen: `head.html` (Stil + Gerüst), `content.js` (Kapiteltexte, Liederliste, Brief), `art.js` (die 24 Kapitel-Vignetten als SVG), `logic.js` (Seitenaufteilung, Blättern, Kapitel, Finale)
- In `content.js` ist die Nummer eines Kapitels zugleich sein Dezembertag (Kapitel 14 öffnet am 14.12.). Das Bild wählt jedes Kapitel über `art:"name"` (Tuschezeichnung aus `art.js`) oder `bild:"img/bilder/…"` (selbst gemalt), es wandert beim Umsortieren also mit. Feste Termine: 6. Nikolaus-Formular, 10. Zentralregister I, 14. Liederbuch der Fianna (Simons Geburtstag), 17. Liederbuch II, 20. Zentralregister II, 23. die letzten Novembertage (noch offen), 24. Brief. Welches Lied in welchen Liederbuch-Teil gehört, steht in `PLAYLIST` als `teil:1` (Fianna) bzw. `teil:2`.
- `gen/` – Generatoren für die Materialien: Herz-Motiv (`heart.py`), Einband-Zeichnung (`cover_art.py`) und Leder/Gold/Messing (`make_cover.py`), Papier/Leder/Filz-Kacheln (`make_tiles.py`), Marmorpapier mit Exlibris (`marble.py`, `make_endpaper.py`), Siegel (`make_props.py`), Lesebändchen in Altgold-Satin (`make_ribbon.py`)
- Einband in mehreren Formaten: `gen/cover_variant.sh <HU> <ziel.webp> <fonts.css-URL> <ordner>` rechnet ihn in einer anderen Höhe neu (gleiche Materialien, Original HU 410). Das Buch wählt das Format, das am besten auf den Bildschirm passt, und gibt den Seiten genau dieses Format – geschlossenes Buch und Seiten sind gleich groß.
- Beim Laden liegt ein **Samttuch** über dem ganzen Bildschirm (rot; `VELVET="gruen"` in `logic.js` macht es grün), in der Mitte eine Goldstickerei (`gen/make_goldwork.py`, Samt-Kacheln aus `gen/make_velvet.py`). Darunter zeichnet sich das Buch ab: Die Falten werden beim Laden passend zur Bildschirmgröße aus einem Höhenfeld berechnet (`drapeMaps` in `logic.js`). Man zieht das Tuch mit dem Finger zur Seite oder tippt es an; die Tuchkante wandert über den Bildschirm, und das Tuch rutscht ganz hinaus.
- Weihnachtliche Requisiten: `make_seal.py` + `emblem_star.py` (Siegel mit Stern), `plate_star.py` + `make_endpaper.py` (Exlibris mit Stern). Das Herz bleibt nur auf dem Einband, beim Rätsel am Schluss und im Kapitel „Ein Herzschlag“.
- `out/` – genau das, was veröffentlicht wird (`index.html` + `img/`)
- `build.py` setzt `out/index.html` zusammen; `python3 build.py <ordner>` legt zusätzlich eine lokale Vorschau an (`new0.html` als Lea, `new1.html` als Besitzer)
- `checks.js` prüft alle Seiten auf neun Bildschirmgrößen, `fill.js` misst, wie voll die Seiten sind, `anim.js` macht Einzelbilder vom Umblättern, `shoot.js` beliebige Vorschau-Screenshots

Benötigt zum Neubauen: Python 3 (für die Materialien zusätzlich numpy, scipy, Pillow); Node mit Playwright; für die lokale Vorschau
die Schriften (IM Fell English SC, Cormorant Garamond, Caveat) aus den npm-Paketen `@fontsource/*` in `<ordner>/fonts/fonts.css`.
