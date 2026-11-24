import numpy as np, sys
from PIL import Image
from tex import *
from marble import marble
OUT = sys.argv[1]
PLATE = sys.argv[2] if len(sys.argv) > 2 else 'plate.png'   # Exlibris-Schild
H, W = 1230, 900
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
rng = np.random.default_rng(4)
m = marble(H, W, seed=3, scale=1.45)
# ink unevenness + pooling at colour boundaries + paper
lum = m.mean(-1)
gy, gx = np.gradient(gaussian_filter(lum, 0.8)); edge = np.clip(np.hypot(gx, gy)*14, 0, 1)
m = m*(1 + 0.07*spectral(H, W, 2.2, seed=12))[..., None]*(1-0.25*edge)[..., None]
paper = np.asarray(Image.open('../out/img/paper.webp').convert('RGB')).astype(np.float32)/255
pt = srgb2lin(np.tile(paper, (3, 2, 1))[:H, :W])
m = m*(pt/pt.mean((0, 1)))
m = lerp(m, hexc('d9c7a2')[None, None, :]*0.8, 0.10)          # a little faded with age

# leather turn-ins on three sides, joint on the right
lt = np.asarray(Image.open('../out/img/leather.webp').convert('RGB')).astype(np.float32)/255
lt = srgb2lin(np.tile(lt, (3, 2, 1))[:H, :W])
inset_l, inset_t, inset_b, joint = 40, 40, 40, 16
jitter = gaussian_filter(rng.standard_normal(H).astype(np.float32), 6)*1.4
jitter2 = gaussian_filter(rng.standard_normal(W).astype(np.float32), 6)*1.4
inside = ((xx > inset_l + jitter[:, None]) & (yy > inset_t + jitter2[None, :]) & (yy < H - inset_b + jitter2[None, :]) & (xx < W - joint)).astype(np.float32)
inside = gaussian_filter(inside, 0.7)
d_edge = np.minimum.reduce([xx, yy, H-1-yy])
lshade = (0.78 + 0.22*smoothstep(0, 22, d_edge))
leath = lt*lshade[..., None]
col = lerp(leath, m, inside[..., None])
# paper edge casts a hairline shadow on the leather (light from upper left -> shadow right/below of paper edge... paper is above leather)
sh = gaussian_filter(shift(inside, 2, 2), 1.5)*(1-inside)
col *= (1 - 0.45*sh)[..., None]
# joint: groove + shadow toward the spine
jx = W - joint
groove = np.exp(-((xx - (jx+4))/4.5)**2)
col *= (1 - 0.55*groove - 0.35*smoothstep(jx-30, W, xx))[..., None]

# bookplate
pl = np.asarray(Image.open(PLATE).convert('RGB')).astype(np.float32)/255
ph, pw = pl.shape[:2]
x0, y0 = int((inset_l + W - joint)/2 - pw/2), int(H/2 - ph/2 - 10)
plate_paper = srgb2lin(np.tile(paper, (1, 1, 1))[:ph, :pw]) * hexc('f6ecd3')[None, None, :]/srgb2lin(np.array([0.95, 0.9, 0.78]))
ink = srgb2lin(pl)
plate = plate_paper*ink
pyy, pxx = np.mgrid[0:ph, 0:pw].astype(np.float32)
pd = np.minimum.reduce([pxx, pyy, pw-1-pxx, ph-1-pyy])
deckle = smoothstep(0.0, 2.2, pd + 1.6*gaussian_filter(rng.standard_normal((ph, pw)).astype(np.float32), 1.3))
alpha = np.zeros((H, W), np.float32); alpha[y0:y0+ph, x0:x0+pw] = deckle
plate_full = np.zeros((H, W, 3), np.float32); plate_full[y0:y0+ph, x0:x0+pw] = plate
psh = gaussian_filter(shift(alpha, 3, 4), 3.0)*(1-alpha)
col *= (1-0.40*psh)[..., None]
col = lerp(col, plate_full, alpha[..., None])
# soft light falloff
col *= (1.06 - 0.16*smoothstep(0, 1, np.hypot(xx/W-0.35, yy/H-0.3)))[..., None]
save(col, OUT, q=82)
# für die Seite im offenen Buch: nur das Marmorpapier, ohne Lederumschlag (den zeigt dort schon der Buchrand)
save(col[48:1184, 48:880], OUT.replace(".webp", "-page.webp").replace("-star-page", "-page"), q=84)
print("endpaper ok")
