"""Wachssiegel mit beliebigem Prägemotiv: python3 make_seal.py <motiv.png> <ziel.webp>  (Motiv: weiß = erhaben)"""
import numpy as np, sys
from PIL import Image, ImageDraw
from tex import *
EMBLEM, OUT = sys.argv[1], sys.argv[2]
rng = np.random.default_rng(8)
# ================= wax seal =================
S = 360
yy, xx = np.mgrid[0:S, 0:S].astype(np.float32)
c = S/2
ang = np.arctan2(yy-c, xx-c); rad = np.hypot(xx-c, yy-c)
edge_r = 128 + 6*np.sin(3*ang+1) + 4*np.sin(7*ang+2) + 3*np.sin(11*ang) + 2.0*np.sin(17*ang+.5)
# a couple of drips/bulges
for a0, amp, w in [(0.6, 14, 0.18), (2.4, 10, 0.14), (4.1, 12, 0.2), (5.3, 8, 0.12)]:
    da = np.angle(np.exp(1j*(ang-a0)))
    edge_r += amp*np.exp(-(da/w)**2)
blob = smoothstep(1.0, -1.0, rad-edge_r)
dome = np.sqrt(np.clip(1-(rad/(edge_r+2))**2, 0, 1))
Hs = 6.0*smoothstep(0, 1, dome**0.6)
# stamp: recessed disc with raised rim, heart raised inside
stamp_r = 92
Hs -= 3.2*smoothstep(stamp_r+2, stamp_r-2, rad)
rim = np.exp(-((rad-(stamp_r+6))/5.0)**2)
Hs += 1.8*rim
hm = np.asarray(Image.open(EMBLEM).convert('L').resize((150, 153), Image.LANCZOS)).astype(np.float32)/255
heart = np.zeros((S, S), np.float32); hx, hy = int(c-75), int(c-80)
heart[hy:hy+153, hx:hx+150] = hm
Hs += 1.9*gaussian_filter(heart, 1.1)
Hs += 0.15*gaussian_filter(rng.standard_normal((S, S)).astype(np.float32), 1.5)
nx, ny, nz = normals(gaussian_filter(Hs, 0.9), 2.6)
ndl, ndh = lighting(nx, ny, nz)
cav = np.clip(-(gaussian_filter(Hs, 6)-Hs)*0.25, -1, 1)
alb = lerp(hexc('5a1420')[None, None, :], hexc('8e2432')[None, None, :], sig(spectral(S, S, 2.6, seed=5)*1.2)[..., None])
alb *= (1 + 0.3*np.clip(cav, -0.6, 0.6))[..., None]
wax = alb*(0.20 + 0.95*ndl)[..., None] + (0.9*ndh**70 + 0.20*ndh**12)[..., None]*hexc('ffe6e6')[None, None, :]
sh = gaussian_filter(shift(blob, 6, 9), 7)*0.55
alpha = np.clip(blob + sh*(1-blob), 0, 1)
col = np.where(blob[..., None] > 0, wax, 0)
# premultiply shadow as black
out = col*blob[..., None]
a = alpha
rgb = np.where(a[..., None] > 1e-4, out/np.maximum(a, 1e-4)[..., None], 0)
save(rgb, OUT, q=86, alpha=a)

