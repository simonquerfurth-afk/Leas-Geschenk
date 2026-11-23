# Leas Adventsbuch – Quellen

Veröffentlicht als Artifact: https://claude.ai/artifact/FoCfXB6ruvuvxvtuGezocp
(Audio-Dateien und der Eilantrag liegen nur im Artifact, nicht hier.)

## Wie das Buch funktioniert

- Der Text wird beim Öffnen auf Seiten verteilt, die genau auf den Bildschirm passen. Man blättert, statt zu scrollen.
- **Hochformat:** eine Seite, Rücken links. **Querformat:** Doppelseite. Auf sehr flachen Bildschirmen (Handy quer) liegen die Blätter-Knöpfe links und rechts neben dem Buch.
- **Blättern:** Seite mit dem Finger nach links ziehen (vor) oder nach rechts (zurück). Das Blatt folgt dem Finger; nach gut einem Drittel oder mit Schwung schlägt es um, sonst federt es zurück. Kurzes Antippen am rechten/linken Rand, die Knöpfe unten und die Pfeiltasten gehen auch.
- Jedes Kapitel beginnt auf einer **rechten Seite**, mit Kapitelnummer, einer kleinen Tuschezeichnung, Titel, Datum und ggf. dem Lied. Bleibt davor eine linke Seite frei, trägt sie nur ein kleines Sternchen.
- Seitenzahlen, Kolumnentitel und die Seitenzahlen im Inhaltsverzeichnis werden aus der tatsächlichen Seitenaufteilung berechnet; beim Drehen des Handys bleibt die Lesestelle erhalten.
- Für Lea endet das Buch beim nächsten versiegelten Kapitel. Nach dem Lösen des Rätsels in Kapitel 24 kommt der Brief als eigene Seiten dazu (bleibt danach offen).
- Lieder laufen beim Umblättern weiter; oben erscheint dann eine kleine Leiste mit Pause-Knopf.

## Dateien

- `src/` – die Seite in vier Teilen: `head.html` (Stil + Gerüst), `content.js` (Kapiteltexte, Liederliste, Brief), `art.js` (die 24 Kapitel-Vignetten als SVG), `logic.js` (Seitenaufteilung, Blättern, Kapitel, Finale)
- `gen/` – Generatoren für die Materialien: Herz-Motiv (`heart.py`), Einband-Zeichnung (`cover_art.py`) und Leder/Gold/Messing (`make_cover.py`), Papier/Leder/Filz-Kacheln (`make_tiles.py`), Marmorpapier mit Exlibris (`marble.py`, `make_endpaper.py`), Siegel/Lesebändchen/Blatt (`make_props.py`)
- `out/` – genau das, was veröffentlicht wird (`index.html` + `img/`)
- `build.py` setzt `out/index.html` zusammen; `python3 build.py <ordner>` legt zusätzlich eine lokale Vorschau an (`new0.html` als Lea, `new1.html` als Besitzer)
- `checks.js` prüft alle Seiten auf neun Bildschirmgrößen, `anim.js` macht Einzelbilder vom Umblättern, `shoot.js` beliebige Vorschau-Screenshots

Benötigt zum Neubauen: Python 3 (für die Materialien zusätzlich numpy, scipy, Pillow); Node mit Playwright; für die lokale Vorschau
die Schriften (IM Fell English SC, Cormorant Garamond, Caveat) aus den npm-Paketen `@fontsource/*` in `<ordner>/fonts/fonts.css`.
