"""Samtstoff als nahtlose Kachel (Flor, leicht gedrückte Stellen, Bürstspuren): python3 make_velvet.py <ordner>
   -> velvet-rot.webp, velvet-gruen.webp (je 512 x 512). Falten und Licht kommen zur Laufzeit dazu."""
import numpy as np, sys
from tex import *
OUT = sys.argv[1]; S = 512
fine = spectral(S, S, 0.6, seed=51)                       # Flor
crush = gaussian_filter(spectral(S, S, 2.6, seed=52), 2)  # gedrückte Stellen
brush = spectral(S, S, 1.4, seed=53, aniso=(1.0, 6.0))    # Bürstrichtung
v = 1 + 0.035*fine + 0.07*crush/crush.std() + 0.03*brush/brush.std()
for name, c in [("rot", "6a1220"), ("gruen", "17402f")]:
    save(np.clip(hexc(c)[None, None, :]*v[..., None], 0, 1), f"{OUT}/velvet-{name}.webp", q=88)
print("samt ok")
