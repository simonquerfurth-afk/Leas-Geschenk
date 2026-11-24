"""Leinentuch mit Kreuzstich-Stickerei, das anfangs über dem geschlossenen Buch liegt.
   python3 make_cloth.py <ziel.webp> <seitenverhältnis b/h> [--muster]
   Gewebe (Leinwandbindung), Kreuzstiche, Falten und Saum werden als Höhenfeld berechnet und mit demselben Licht
   wie Einband und Siegel beleuchtet."""
import numpy as np, sys
from tex import *
OUT, ASPECT = sys.argv[1], float(sys.argv[2])
ONLY_PATTERN = "--muster" in sys.argv
s = 14                                   # Stichgröße in Pixeln (über zwei Gewebefäden)
NX = 84 if ASPECT < 0.7 else 102
NY = int(round(NX/ASPECT))
W, H = NX*s, NY*s
rng = np.random.default_rng(3)

# ---------------- Stickmuster (Stichraster) ----------------
PAT = np.zeros((NY, NX), np.int8)        # 0 leer, 1 rot, 2 grün, 3 gold
def put(rows, x0, y0, cmap={"R": 1, "G": 2, "Y": 3}):
    for j, row in enumerate(rows):
        for i, ch in enumerate(row):
            if ch in cmap and 0 <= y0+j < NY and 0 <= x0+i < NX: PAT[y0+j, x0+i] = cmap[ch]
TREE = ["....Y....", "...GGG...", "..GGGGG..", "...GGG...", "..GGGGG..", ".GGGGGGG.", "...GGG...", "..GGGGG..", ".GGGGGGG.", "GGGGGGGGG", "....R...."]
SNOW = ["....R....", ".R..R..R.", "..R.R.R..", "...RRR...", "RRRRRRRRR", "...RRR...", "..R.R.R..", ".R..R..R.", "....R...."]
DOT = [".Y.", "YYY", ".Y."]
def star(cx, cy, R, r0, Wd, col=1, hole=True):
    for oy in range(-R-1, R+2):
        for ox in range(-R-1, R+2):
            on = False
            for k in range(8):
                a = k*np.pi/4; u = ox*np.cos(a)+oy*np.sin(a); v = -ox*np.sin(a)+oy*np.cos(a)
                c, h = (R+r0)/2, (R-r0)/2
                if r0 <= u <= R+.3 and abs(v) <= Wd*(1-abs(u-c)/h)+.45:
                    on = not (hole and abs(v) < .55 and r0+1.5 < u < R-1.5)
                    if on: break
            if abs(ox)+abs(oy) <= 2 and not (ox == 0 and oy == 0): on = True
            if on and 0 <= cy+oy < NY and 0 <= cx+ox < NX: PAT[cy+oy, cx+ox] = col
# Rahmen: zwei Linien mit einer Borte dazwischen
b0 = 5; b1 = b0 + 14
for (y, x0, x1) in [(b0, b0, NX-1-b0), (NY-1-b0, b0, NX-1-b0), (b1, b1, NX-1-b1), (NY-1-b1, b1, NX-1-b1)]:
    PAT[y, x0:x1+1] = 1
for (x, y0, y1) in [(b0, b0, NY-1-b0), (NX-1-b0, b0, NY-1-b0), (b1, b1, NY-1-b1), (NX-1-b1, b1, NY-1-b1)]:
    PAT[y0:y1+1, x] = 1
def band_h(y):
    span = NX - 2*b1 - 2; n = max(2, span//12); gap = span/n
    for k in range(n):
        x = int(b1 + 1 + k*gap + (gap-9)/2); put(TREE if k % 2 == 0 else SNOW, x, y + (0 if k % 2 == 0 else 1))
def band_v(x):
    span = NY - 2*b1 - 2; n = max(2, span//13); gap = span/n
    for k in range(n):
        y = int(b1 + 1 + k*gap + (gap-11)/2); put(SNOW if k % 2 == 0 else TREE, x, y + (1 if k % 2 == 0 else 0))
band_h(b0+2); band_h(NY-1-b1+2 - 0)
for x in (b0+3, NX-1-b1+2): band_v(x)
for (cx, cy) in [(b0+7, b0+7), (NX-1-b0-7, b0+7), (b0+7, NY-1-b0-7), (NX-1-b0-7, NY-1-b0-7)]:
    star(cx, cy, 5, 1, 1.6, col=3, hole=False)
# Mitte: großer achtzackiger Stern mit Punkten
mx, my = NX//2, NY//2
star(mx, my, 17, 3, 4.2)
for k in range(8):
    a = np.pi/8 + k*np.pi/4; put(DOT, int(round(mx + 21*np.cos(a)))-1, int(round(my + 21*np.sin(a)))-1)
for (dx, dy) in [(0, -1), (0, 1)]:
    put(SNOW, mx-4, my + dy*29 - 4)
if ONLY_PATTERN:
    from PIL import Image
    pal = np.array([[236, 226, 205], [168, 32, 45], [46, 91, 60], [184, 137, 47]], np.uint8)
    Image.fromarray(pal[PAT]).resize((NX*6, NY*6), Image.NEAREST).save(OUT); print("muster", NX, NY); sys.exit()

# ---------------- Falten (Höhenfeld des Tuchs) ----------------
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
Dn = gaussian_filter(spectral(H, W, 3.6, seed=21), 22); D = 16.0*Dn/(Dn.std()+1e-6)      # weiche, lange Wellen
for _ in range(12):
    cx, cy = rng.random()*W, rng.random()*H; th = rng.random()*np.pi
    L, sg, A = (0.3+0.6*rng.random())*W, (18+34*rng.random()), (6+10*rng.random())*rng.choice([-1, 1])
    u = (xx-cx)*np.cos(th)+(yy-cy)*np.sin(th); v = -(xx-cx)*np.sin(th)+(yy-cy)*np.cos(th)
    D += A*np.exp(-(v/sg)**2)*np.exp(-(u/(L/2))**4)
# Kniffe vom Zusammenlegen: eine senkrechte, zwei waagerechte
def crease(dist, sgn): return sgn*(-3.2*np.exp(-(dist/2.6)**2) + 1.4*np.exp(-((dist-5)/6)**2) + 1.4*np.exp(-((dist+5)/6)**2))
D += crease(xx - W*0.5 + 4*np.sin(yy/90), 1) + crease(yy - H/3 + 3*np.sin(xx/70), -1) + crease(yy - 2*H/3 + 3*np.sin(xx/60+1), 1)
gy, gx = np.gradient(D)
X, Y = xx - 2.2*gx, yy - 2.2*gy                           # Stoff wird in den Falten etwas gestaucht

# ---------------- Rand und Saum ----------------
edge_n = 1.6*spectral(H, W, 3.0, seed=23)
de = np.minimum.reduce([X, Y, W-1-X, H-1-Y]) + edge_n
mask = smoothstep(0.5, 2.0, de)
hem = smoothstep(17, 15, de)*mask

# ---------------- Gewebe (Leinwandbindung) ----------------
p = s/2
gxp, gyp = X/p, Y/p; ix, iy = np.floor(gxp), np.floor(gyp); fx, fy = gxp-ix, gyp-iy
slub_w = spectral(64, 4096, 2.0, seed=31); slub_f = spectral(64, 4096, 2.0, seed=32)
tw = 0.84 + 0.12*slub_w[(ix.astype(int)) % 64, (gyp*3).astype(int) % 4096]      # Kettfaden-Dicke
tf = 0.84 + 0.12*slub_f[(iy.astype(int)) % 64, (gxp*3).astype(int) % 4096]      # Schussfaden-Dicke
over = ((ix + iy) % 2 == 0)
hw = np.sqrt(np.clip(1-((2*fx-1)/tw)**2, 0, 1)); hf = np.sqrt(np.clip(1-((2*fy-1)/tf)**2, 0, 1))
und = 0.5 + 0.5*np.cos(np.pi*(2*np.where(over, fy, fx)-1))                    # Auf und Ab des oberen Fadens
Hf = np.where(over, hw*(0.55+0.45*und), hf*(0.55+0.45*und))
thread_tone = np.where(over, 0.94 + 0.08*slub_w[(ix.astype(int)) % 64, 7], 0.94 + 0.08*slub_f[(iy.astype(int)) % 64, 9])
hole = (1-hw)*(1-hf)

# ---------------- Kreuzstiche ----------------
cj = np.clip((X//s).astype(int), 0, NX-1); ci = np.clip((Y//s).astype(int), 0, NY-1)
P = PAT[ci, cj]
ux, uy = X/s - np.floor(X/s), Y/s - np.floor(Y/s)
def leg(d, t):
    wv = 0.19*(0.6 + 0.4*np.sin(np.pi*np.clip(t, 0, 1))**0.5)
    return np.sqrt(np.clip(1-(d/wv)**2, 0, 1)), wv
d1, t1 = np.abs(ux+uy-1)/np.sqrt(2), (ux-uy+1)/2           # unteres Bein  /
d2, t2 = np.abs(ux-uy)/np.sqrt(2), (ux+uy)/2               # oberes Bein   \
h1, w1 = leg(d1, t1); h2, w2 = leg(d2, t2)
ply1 = 0.5+0.5*np.sin(2*np.pi*(t1*6 + d1/0.19*0.9)); ply2 = 0.5+0.5*np.sin(2*np.pi*(t2*6 - d2/0.19*0.9))
st = (P > 0)
top = st & (h2 > 0); bot = st & (h1 > 0) & ~top
He = np.where(top, 1.15 + 0.9*h2 + 0.12*ply2, np.where(bot, 0.85 + 0.8*h1 + 0.12*ply1, 0))
emb = np.where(top, smoothstep(0, .25, h2), np.where(bot, smoothstep(0, .25, h1), 0))
COLS = np.stack([hexc('ddd0b6'), hexc('a3202d'), hexc('2f5c3d'), hexc('b88a2f')])
stitch_var = 0.92 + 0.12*rng.random((NY, NX)).astype(np.float32)
tc = COLS[P]*stitch_var[ci, cj][..., None]
tc = tc*np.where(bot, 0.86, 1.0)[..., None]*(0.9 + 0.12*np.where(top, ply2, ply1))[..., None]

# Saumnaht: Vorstiche in Rot
run = smoothstep(1.6, 0.4, np.abs(de-10))*(((np.where(np.minimum(X, W-1-X) < np.minimum(Y, H-1-Y), Y, X)//9) % 2) == 0)

# ---------------- Licht ----------------
Ht = 1.7*D + 1.4*(Hf*(1-emb) + He) + 1.0*hem + 0.6*run
nx, ny, nzv = normals(Ht, 1.0)
ndl, ndh = lighting(nx, ny, nzv)
ao = np.clip(1 - 0.06*(gaussian_filter(D, 18) - D), 0.68, 1.1)
ill = 1.10 - 0.22*smoothstep(0.0, 1.0, np.hypot(xx/W-0.2, yy/H-0.15)/1.1)
linen = hexc('e4d6b8')*np.ones((H, W, 3), np.float32)
linen *= (thread_tone*(0.96 + 0.05*spectral(H, W, 2.4, seed=33)))[..., None]
linen *= (1 - 0.35*hole*(1-emb))[..., None]
alb = lerp(linen, tc, emb[..., None])
alb = lerp(alb, hexc('a3202d')[None, None, :], (run*(1-emb))[..., None])
col = alb*((0.28 + 0.88*ndl)*ao*ill)[..., None] + ((0.03 + 0.10*emb)*ndh**16)[..., None]*hexc('fff6ea')[None, None, :]
col *= (1 - 0.08*hem)[..., None]

# Schatten auf den Tisch
sh = gaussian_filter(shift(mask, 9, 14), 10)*0.55*(1-mask)
a = np.clip(mask + sh, 0, 1)
rgb = np.where(a[..., None] > 1e-4, col*mask[..., None]/np.maximum(a, 1e-4)[..., None], 0)
save(rgb, OUT, q=86, alpha=a)
print("tuch", W, H)
