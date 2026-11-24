"""Lesebändchen in Altgold-Satin, das unten aus dem geschlossenen Buch kommt und locker auf dem Tisch liegt.
   python3 make_ribbon.py <ziel.webp>
   Das Band läuft entlang einer Kurve, dreht sich in der Biegung etwas auf (wird dort schmaler und fängt Licht),
   endet mit Schwalbenschwanz-Schnitt und wirft einen weichen Schatten auf den Tisch.
   Oben (unter dem Buchdeckel) ist es verdeckt; die Seite legt es per CSS mit der Oberkante knapp unter den Deckel."""
import numpy as np, sys
from scipy.spatial import cKDTree
from tex import *
OUT = sys.argv[1]
W, H = 360, 236
SS = 2                                                   # Überabtastung
yy, xx = (np.mgrid[0:H*SS, 0:W*SS].astype(np.float32)+0.5)/SS
rng = np.random.default_rng(5)

# Mittellinie: kommt senkrecht unter dem Buch hervor, biegt weich nach rechts und liegt dann flach auf dem Tisch
def bez(p, t):
    p = np.array(p, np.float32); t = t[:, None]
    return ((1-t)**3)*p[0] + 3*((1-t)**2)*t*p[1] + 3*(1-t)*t*t*p[2] + t**3*p[3]
P = [(112, -30), (110, 92), (150, 150), (318, 176)]
ts = np.linspace(0, 1, 2400).astype(np.float32)
C = bez(P, ts)
d = np.gradient(C, axis=0); seg = np.hypot(d[:, 0], d[:, 1]); s_arc = np.cumsum(seg) - seg[0]
T = d/seg[:, None]
Lfull = s_arc[-1]
hw = 14.0                                                # halbe Bandbreite
# Drehung um die Längsachse: in der Biegung bis etwa 55°, danach wieder flach
phi_s = np.radians(72)*np.exp(-((s_arc - Lfull*0.55)/(Lfull*0.11))**2) + np.radians(10)*np.sin(s_arc/Lfull*6.0+0.4)

tree = cKDTree(C)
pts = np.stack([xx.ravel(), yy.ravel()], 1)
dist, idx = tree.query(pts)
idx = idx.reshape(xx.shape)
cx, cy = C[idx, 0], C[idx, 1]; tx, ty = T[idx, 0], T[idx, 1]
v = (xx-cx)*(-ty) + (yy-cy)*tx                           # Abstand quer zur Mittellinie (vorzeichenbehaftet)
s = s_arc[idx] + (xx-cx)*tx + (yy-cy)*ty                 # Bogenlänge
phi = phi_s[idx]
proj = hw*np.abs(np.cos(phi))                            # sichtbare halbe Breite
u = np.clip(v/np.maximum(proj, 1e-3), -1.2, 1.2)        # -1..1 quer über das Band
inside = smoothstep(1.0, 0.0, (np.abs(v)-proj)*SS)
# Schwalbenschwanz am Ende
L_end = Lfull - 4
notch = 15
cut = L_end - notch*(1-np.abs(np.clip(u, -1, 1)))
inside *= smoothstep(0.6, -0.6, (s - cut))
# ein paar ausgefranste Fäden am Schnitt
fr = (rng.random(64) > 0.8).astype(np.float32)*rng.random(64)*3
thread_id = np.clip(((u+1)/2*63).astype(int), 0, 63)
inside = np.maximum(inside, smoothstep(0.6, -0.6, s - cut - fr[thread_id])*(np.abs(u) < 0.97)*(s > cut - 1)*0.85)

# Normale: Band leicht gewölbt (quer) und gedreht; Fäden laufen längs
a_x, a_y = -ty, tx                                       # Querrichtung in der Ebene
tilt = phi + 0.55*np.clip(u, -1, 1) + 0.16*np.sin(s/15.0)
nx, ny, nz = a_x*np.sin(tilt), a_y*np.sin(tilt), np.cos(tilt)
ndl = np.clip(nx*LIGHT[0] + ny*LIGHT[1] + nz*LIGHT[2], 0, 1)
# anisotroper Satinglanz: Fäden längs (Richtung T, um die Drehung geneigt)
Tz = np.zeros_like(tx)
tdh = tx*HALF[0] + ty*HALF[1] + Tz*HALF[2]
aniso = np.sqrt(np.clip(1 - tdh**2, 0, 1))**28
# Glanz wandert mit der Neigung quer über das Band
band = np.exp(-((np.sin(tilt) - 0.18)/0.38)**2)
weave = 0.035*np.sin(u*np.pi*16) + 0.03*np.sin(s*2.3 + u*3)*np.sin(u*np.pi*16+1.3)
grain = gaussian_filter(rng.standard_normal(xx.shape).astype(np.float32), (2.5*SS, 0.4*SS))
ndh = np.clip(nx*HALF[0] + ny*HALF[1] + nz*HALF[2], 0, 1)
dark, mid, light = hexc('3e270b'), hexc('a57b2a'), hexc('fbe3a2')
base = lerp(dark[None, None, :], mid[None, None, :], np.clip(0.15 + 0.95*ndl, 0, 1)[..., None])
col = base*(0.92 + weave + 0.04*grain)[..., None]
col = col*(1 - 0.28*np.exp(-((np.abs(u)-0.9)/0.07)**2))[..., None]          # Webkante
col = col + (0.85*ndh**26 + 0.22*ndh**6)[..., None]*light[None, None, :]
# Rückseite (in der Drehung) etwas matter
col = col*np.where(np.cos(phi) < 0, 0.8, 1.0)[..., None]

# Schatten auf dem Tisch (nahe am Buch stärker, weil das Buch selbst darauf schattet)
from PIL import Image
m = inside
shad = gaussian_filter(np.roll(np.roll(m, int(3*SS), 0), int(2*SS), 1), 2.6*SS)*0.7
near_book = smoothstep(110, 40, yy)
shad = np.clip(shad + 0.25*near_book*gaussian_filter(m, 4*SS), 0, 0.8)
a = np.clip(m + shad*(1-m), 0, 1)
rgb = np.where(a[..., None] > 1e-4, col*m[..., None]/np.maximum(a, 1e-4)[..., None], 0)
# herunterrechnen
def down(img): return img.reshape(H, SS, W, SS, *img.shape[2:]).mean(axis=(1, 3))
a2 = down(a); rgb2 = down(rgb*a[..., None])/np.maximum(down(a), 1e-4)[..., None]
save(rgb2, OUT, q=90, alpha=a2)
print("band", W, H)
