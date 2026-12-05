# Leas Adventsbuch – Quellen

Veröffentlicht als Artifact: https://claude.ai/artifact/FoCfXB6ruvuvxvtuGezocp
(Audio-Dateien und der Eilantrag liegen nur im Artifact, nicht hier.)

Stand: abgeglichen mit der veröffentlichten Version vom 5. Dezember 2026 (Artifact-Version 107).
`src/` + `gen/heart.json` ergeben über die Formel in `build.py` genau `out/index.html`.
Die Bilder in `out/img/` (Einband-Varianten, selbst gemalte Kapitelbilder in `img/bilder/`, Samttuch, Siegel)
sind aus dem Artifact übernommen; ihre Generatoren in `gen/` entsprechen teils noch dem älteren Stand.
Achtung: Der Asset-Teil von `build.py` kopiert aus einem lokalen Ordner `site/`, der nicht im Repo liegt.

- `src/` – die Seite in drei Teilen: `head.html` (Stil + Gerüst), `content.js` (Kapiteltexte, Liederliste, Brief), `logic.js` (Blättern, Kapitel, Finale)
- `gen/` – Generatoren für die Materialien: Herz-Motiv (`heart.py`), Einband-Zeichnung (`cover_art.py`) und Leder/Gold/Messing (`make_cover.py`), Papier/Leder/Filz-Kacheln (`make_tiles.py`), Marmorpapier mit Exlibris (`marble.py`, `make_endpaper.py`), Siegel/Lesebändchen/Blatt (`make_props.py`)
- `out/` – genau das, was veröffentlicht wird (`index.html` + `img/`)
- `build.py` setzt `out/index.html` zusammen; `shoot.js`, `anim.js`, `checks.js` machen Vorschau-Screenshots im emulierten Android-Browser

Benötigt zum Neubauen: Python 3 mit numpy, scipy, Pillow; Node mit Playwright; die Schriften
(IM Fell English SC, Cormorant Garamond, Caveat) aus den npm-Paketen `@fontsource/*` für die lokale Vorschau.
