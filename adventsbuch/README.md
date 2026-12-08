# Leas Adventsbuch – Quellen

Veröffentlicht als Artifact: https://claude.ai/artifact/FoCfXB6ruvuvxvtuGezocp
(Audio-Dateien und der Eilantrag liegen nur im Artifact, nicht hier.)

- `src/` – die Seite in drei Teilen: `head.html` (Stil + Gerüst), `content.js` (Kapiteltexte, Liederliste, Brief), `logic.js` (Blättern, Kapitel, Finale)
- `gen/` – Generatoren für die Materialien: Herz-Motiv (`heart.py`), Einband-Zeichnung (`cover_art.py`) und Leder/Gold/Messing (`make_cover.py`), Papier/Leder/Filz-Kacheln (`make_tiles.py`), Marmorpapier mit Exlibris (`marble.py`, `make_endpaper.py`), Siegel/Lesebändchen/Blatt (`make_props.py`)
- `out/` – genau das, was veröffentlicht wird (`index.html` + `img/`)
- `build.py` setzt `out/index.html` zusammen; `shoot.js`, `anim.js`, `checks.js` machen Vorschau-Screenshots im emulierten Android-Browser

Benötigt zum Neubauen: Python 3 mit numpy, scipy, Pillow; Node mit Playwright; die Schriften
(IM Fell English SC, Cormorant Garamond, Caveat) aus den npm-Paketen `@fontsource/*` für die lokale Vorschau.

## live/
Stand der veröffentlichten Seite (Version 1796764789-c072, Stand vom 8. Dezember mit Start-Notiz): `live/index.html` plus die geänderten Bilder (Bordeaux-Samt, Exlibris nur „Lea“, Einband „Die Prinzessin und der Narr“ in sechs Formaten aus `gen/cover_art3.py` (Tarot-Fächer) + `gen/make_cover.py`). Alle übrigen Dateien liegen im Artifact.

Freigabe: Ein Kapitel öffnet sich nur, wenn sein Tag erreicht ist **und** seine Nummer in `FERTIG` steht
(`live/index.html`, `const FERTIG=new Set([...])`). Freigegeben: 1, 2, 3, 4, 5.
Eingetragen wird ein Kapitel erst, wenn alle Lieder dahinter in der neuen Aufnahme vorliegen (Drive: Musik/AdvKalLB/Weltlich bzw. Fianna;
nur Lieder, die Simon selbst singt), das Bild da ist (Drive: Projekte/Adventskalender/Bilder/<n>.png → `live/img/bilder/<n>.webp`,
zugeschnitten, 1400 px breit, in Tintenfarbe #2e2118) und Simon den Text bestätigt hat.
Bilder vorhanden (Drive-Namen = Kapitelnummern): 1, 2, 3, 4 (Kochlöffel, Rassel, Kazoo, Triangel; Simons Zeichnung vom 3. Dezember), 5 (Lagerfeuer), 6 (Widder), 7 (zwei Hauskatzen, „housecats“), 8 (Feder, Kapitel „Die hauchzarte Linie“). Kapitel 9 (Eilantrag) hat seit Version 102 kein Lied mehr, „Pretty Fair Maid“ steht nur noch im Liederbuch. Seit Version 80 sind die Kapitel 4–6 neu aufgeteilt (4 Kennenlernen, 5 Telefonat/Am Feuer, 6 Widderfrau mit der Flirterei nach der Hochzeit), die alten Kapitel 6–9 sind 7–10, und das Zentralregister steht vollständig in Kapitel 20. Bilder (aufbereitet mit `gen/make_bild.py <png> <webp> <vorschau.png>`). „Vielleicht, vielleicht!“ (Kapitel 5) ist seit Version 83 die neue Aufnahme vom 3. Dezember: audio/vielleicht-2.mp3 (aus Drive „Weltlich/Vielleicht vielleicht.m4a“, 128 kbit/s); die alte audio/lied-0910.mp3 liegt ungenutzt im Artifact. Kapitel 2 ist am 2. Dezember freigegeben worden (neue Aufnahme „She was the Prize“: audio/she-was-the-prize-2.mp3, liegt nur im Artifact).
`live/audio/wicked-game.mp3` (Liederbuch, zweiter Teil) liegt zusätzlich hier, weil es sonst nirgends gesichert ist.
